/**
 * =============================================================================
 * CENTRAL SERVER-SIDE GEMINI CONFIGURATION
 * =============================================================================
 * Change the Gemini model or guardrails in this single server-side file
 * without modifying the chat UI or request logic.
 *
 * SECURITY: Import this file ONLY in server-side modules (e.g. Route Handlers).
 */

export const geminiConfig = {
  /**
   * Default stable, low-latency Gemini model (overridable via server env var
   * GEMINI_MODEL in Vercel without changing code).
   */
  model: process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite",

  /**
   * Fallback models tried in order if the primary model is unavailable for
   * this API key/region (e.g. 404 "model not found") or temporarily overloaded.
   */
  fallbackModels: [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-flash-lite-latest",
    "gemini-flash-latest",
    "gemini-2.5-flash",
  ],

  /**
   * Maximum generated tokens per AI Receptionist reply (includes internal
   * Gemini 3.x thinking tokens as well as final visible answer tokens).
   */
  maxOutputTokens: 2048,

  /** Timeout in milliseconds for upstream Gemini API requests. */
  requestTimeoutMs: 25_000,

  /** Abuse & payload validation limits. */
  limits: {
    /** Max raw JSON request body size in bytes (24 KB). */
    maxBodyBytes: 24 * 1024,
    /** Max characters in the current user message. */
    maxMessageChars: 1_000,
    /** Max prior conversation messages sent as context. */
    maxHistoryMessages: 16,
    /** Max characters per prior conversation message. */
    maxHistoryItemChars: 1_500,
  },

  /** Sliding-window IP rate limit settings (per server instance). */
  rateLimit: {
    /** Max requests per IP in the short window. */
    maxPerMinute: 12,
    /** Short window duration in ms (1 minute). */
    minuteWindowMs: 60_000,
    /** Max requests per IP in the hourly window. */
    maxPerHour: 60,
    /** Hourly window duration in ms (1 hour). */
    hourWindowMs: 60 * 60_000,
  },
} as const;

export function getGeminiApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key.length < 10) {
    return null;
  }
  return key;
}

/** Ordered, de-duplicated list of models to attempt for each request. */
export function getModelChain(): string[] {
  return Array.from(
    new Set([geminiConfig.model, ...geminiConfig.fallbackModels].filter(Boolean))
  );
}
