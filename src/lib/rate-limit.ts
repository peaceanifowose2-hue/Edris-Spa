import { geminiConfig } from "./gemini-config";

/**
 * Lightweight in-memory sliding-window rate limiter for abuse protection.
 * Works cleanly on serverless/Node runtimes with automatic stale-entry cleanup.
 */

interface IpBucket {
  timestamps: number[];
}

const buckets = new Map<string, IpBucket>();
const MAX_TRACKED_IPS = 2_000;
let lastCleanupAt = Date.now();

function cleanupStaleBuckets(now: number) {
  const cutoff = now - geminiConfig.rateLimit.hourWindowMs;
  for (const [ip, bucket] of buckets.entries()) {
    const fresh = bucket.timestamps.filter((t) => t > cutoff);
    if (fresh.length === 0) {
      buckets.delete(ip);
    } else {
      bucket.timestamps = fresh;
    }
  }

  // Cap total memory usage under heavy distributed traffic.
  if (buckets.size > MAX_TRACKED_IPS) {
    const overflow = buckets.size - MAX_TRACKED_IPS;
    let removed = 0;
    for (const key of buckets.keys()) {
      buckets.delete(key);
      removed += 1;
      if (removed >= overflow) break;
    }
  }

  lastCleanupAt = now;
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  return "anonymous";
}

export interface RateLimitResult {
  allowed: boolean;
  retryAfterSeconds: number;
  remainingMinute: number;
}

export function checkRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const { maxPerMinute, minuteWindowMs, maxPerHour, hourWindowMs } =
    geminiConfig.rateLimit;

  if (now - lastCleanupAt > 5 * 60_000 || buckets.size > MAX_TRACKED_IPS) {
    cleanupStaleBuckets(now);
  }

  const bucket = buckets.get(ip) ?? { timestamps: [] };
  const hourCutoff = now - hourWindowMs;
  bucket.timestamps = bucket.timestamps.filter((t) => t > hourCutoff);

  const minuteCutoff = now - minuteWindowMs;
  const recentMinute = bucket.timestamps.filter((t) => t > minuteCutoff);

  if (recentMinute.length >= maxPerMinute) {
    const oldestInMinute = recentMinute[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInMinute + minuteWindowMs - now) / 1000)
    );
    buckets.set(ip, bucket);
    return { allowed: false, retryAfterSeconds, remainingMinute: 0 };
  }

  if (bucket.timestamps.length >= maxPerHour) {
    const oldestInHour = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldestInHour + hourWindowMs - now) / 1000)
    );
    buckets.set(ip, bucket);
    return { allowed: false, retryAfterSeconds, remainingMinute: 0 };
  }

  bucket.timestamps.push(now);
  buckets.set(ip, bucket);

  return {
    allowed: true,
    retryAfterSeconds: 0,
    remainingMinute: Math.max(0, maxPerMinute - (recentMinute.length + 1)),
  };
}
