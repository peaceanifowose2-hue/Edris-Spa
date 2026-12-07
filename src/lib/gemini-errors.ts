/**
 * Server-only helpers for interpreting Google Gemini API errors safely.
 * Never returns or logs API key values.
 */

export type GeminiFailureReason =
  | "INVALID_API_KEY"
  | "PERMISSION_DENIED"
  | "MODEL_NOT_FOUND"
  | "QUOTA_EXCEEDED"
  | "OVERLOADED"
  | "BAD_REQUEST"
  | "TIMEOUT"
  | "NETWORK"
  | "UNKNOWN";

export interface ParsedGeminiError {
  status?: number;
  googleStatus?: string;
  reason: GeminiFailureReason;
  /** Short, redacted upstream message suitable for diagnostics. */
  detail: string;
}

const KEY_PATTERN = /AIza[0-9A-Za-z_-]{10,}/g;

export function redact(text: string): string {
  return text.replace(KEY_PATTERN, "[redacted]").replace(/key=[^&\s"]+/gi, "key=[redacted]");
}

export function parseGeminiError(error: unknown): ParsedGeminiError {
  const name = error instanceof Error ? error.name : "UnknownError";
  const rawMessage = error instanceof Error ? error.message : String(error ?? "");
  const status =
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    typeof (error as { status: unknown }).status === "number"
      ? (error as { status: number }).status
      : undefined;

  let googleStatus: string | undefined;
  let upstreamMessage = rawMessage;
  const jsonStart = rawMessage.indexOf("{");
  if (jsonStart !== -1) {
    try {
      const parsed = JSON.parse(rawMessage.slice(jsonStart)) as {
        error?: { message?: string; status?: string };
      };
      if (parsed?.error) {
        googleStatus = parsed.error.status;
        upstreamMessage = parsed.error.message || upstreamMessage;
      }
    } catch {
      // Message was not JSON — keep raw text.
    }
  }

  const lower = `${upstreamMessage} ${rawMessage}`.toLowerCase();
  let reason: GeminiFailureReason = "UNKNOWN";

  if (name === "AbortError" || lower.includes("aborted")) {
    reason = "TIMEOUT";
  } else if (
    lower.includes("api key not valid") ||
    lower.includes("api_key_invalid") ||
    lower.includes("api key expired") ||
    lower.includes("invalid api key")
  ) {
    reason = "INVALID_API_KEY";
  } else if (status === 404 || googleStatus === "NOT_FOUND" || /model.*(not found|not supported|is not available)/.test(lower)) {
    reason = "MODEL_NOT_FOUND";
  } else if (status === 429 || googleStatus === "RESOURCE_EXHAUSTED") {
    reason = "QUOTA_EXCEEDED";
  } else if (status === 401 || status === 403 || googleStatus === "PERMISSION_DENIED" || googleStatus === "UNAUTHENTICATED") {
    reason = "PERMISSION_DENIED";
  } else if (status === 500 || status === 503 || googleStatus === "UNAVAILABLE" || googleStatus === "INTERNAL") {
    reason = "OVERLOADED";
  } else if (status === 400 || googleStatus === "INVALID_ARGUMENT" || googleStatus === "FAILED_PRECONDITION") {
    reason = "BAD_REQUEST";
  } else if (lower.includes("fetch failed") || lower.includes("enotfound") || lower.includes("econn")) {
    reason = "NETWORK";
  }

  return {
    status,
    googleStatus,
    reason,
    detail: redact(upstreamMessage).slice(0, 280),
  };
}

/** Whether trying a different model could plausibly succeed. */
export function shouldTryNextModel(reason: GeminiFailureReason): boolean {
  return reason === "MODEL_NOT_FOUND" || reason === "BAD_REQUEST" || reason === "OVERLOADED";
}
