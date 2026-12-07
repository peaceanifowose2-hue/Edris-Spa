import { GoogleGenAI, type Content } from "@google/genai";
import { NextResponse } from "next/server";
import { buildSystemInstruction } from "@/config/ai-knowledge";
import { businessConfig } from "@/config/business";
import {
  geminiConfig,
  getGeminiApiKey,
  getModelChain,
} from "@/lib/gemini-config";
import {
  parseGeminiError,
  shouldTryNextModel,
  type ParsedGeminiError,
} from "@/lib/gemini-errors";
import { checkRateLimit, extractClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface IncomingHistoryItem {
  role: unknown;
  content: unknown;
}

interface IncomingPayload {
  message?: unknown;
  history?: unknown;
}

function buildFallbackPayload(
  code:
    | "AI_UNAVAILABLE"
    | "RATE_LIMITED"
    | "INVALID_REQUEST"
    | "PAYLOAD_TOO_LARGE"
    | "AI_ERROR",
  message: string,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(
    {
      ok: false,
      code,
      message,
      whatsappUrl: businessConfig.whatsappUrl,
      phone: businessConfig.phoneDisplay,
    },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        ...extraHeaders,
      },
    }
  );
}

interface AttemptLog {
  model: string;
  ok: boolean;
  status?: number;
  reason?: string;
  detail?: string;
}

/**
 * Calls Gemini, automatically falling back to alternative models when the
 * primary model is unavailable for this key or temporarily overloaded.
 */
async function generateWithFallback(
  apiKey: string,
  contents: Content[],
  signal: AbortSignal,
  withSystemInstruction = true
): Promise<
  | { ok: true; text: string; model: string; attempts: AttemptLog[] }
  | { ok: false; error: ParsedGeminiError; attempts: AttemptLog[] }
> {
  const ai = new GoogleGenAI({ apiKey });
  const attempts: AttemptLog[] = [];
  let lastError: ParsedGeminiError = {
    reason: "UNKNOWN",
    detail: "No model attempted",
  };

  for (const model of getModelChain()) {
    if (signal.aborted) {
      lastError = { reason: "TIMEOUT", detail: "Request timed out" };
      break;
    }
    try {
      const response = await ai.models.generateContent({
        model,
        contents,
        config: {
          ...(withSystemInstruction
            ? { systemInstruction: buildSystemInstruction() }
            : {}),
          maxOutputTokens: geminiConfig.maxOutputTokens,
          abortSignal: signal,
        },
      });
      const text = response.text?.trim();
      if (text) {
        attempts.push({ model, ok: true });
        return { ok: true, text, model, attempts };
      }
      const finishReason = String(
        response.candidates?.[0]?.finishReason ?? "EMPTY"
      );
      lastError = { reason: "UNKNOWN", detail: `Empty reply (${finishReason})` };
      attempts.push({ model, ok: false, reason: "EMPTY", detail: finishReason });
      // An empty reply is model-specific; try the next model.
      continue;
    } catch (error: unknown) {
      const parsed = parseGeminiError(error);
      lastError = parsed;
      attempts.push({
        model,
        ok: false,
        status: parsed.status,
        reason: parsed.reason,
        detail: parsed.detail,
      });
      console.error("[api/chat] Gemini attempt failed", {
        model,
        status: parsed.status,
        googleStatus: parsed.googleStatus,
        reason: parsed.reason,
        detail: parsed.detail,
      });
      if (!shouldTryNextModel(parsed.reason)) break;
    }
  }

  return { ok: false, error: lastError, attempts };
}

/**
 * Lightweight status probe (never reveals or touches the API key value).
 * Append `?diagnose=1` to run a tiny live Gemini test that reports which
 * model works and a redacted upstream error reason if none do.
 */
export async function GET(request: Request) {
  const configured = getGeminiApiKey() !== null;
  const url = new URL(request.url);
  const diagnose = url.searchParams.get("diagnose") === "1";

  const base = {
    ok: true,
    service: "Edris Mobile Massage AI Receptionist",
    configured,
    model: geminiConfig.model,
    contact: {
      phone: businessConfig.phoneDisplay,
      whatsappUrl: businessConfig.whatsappUrl,
    },
  };

  if (!diagnose) {
    return NextResponse.json(base, {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    });
  }

  const rate = checkRateLimit(`diag:${extractClientIp(request)}`);
  if (!rate.allowed) {
    return NextResponse.json(
      { ...base, diagnostic: { error: "RATE_LIMITED" } },
      { status: 429, headers: { "Cache-Control": "no-store" } }
    );
  }

  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return NextResponse.json(
      { ...base, diagnostic: { live: false, reason: "MISSING_API_KEY" } },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    geminiConfig.requestTimeoutMs
  );
  try {
    const result = await generateWithFallback(
      apiKey,
      [{ role: "user", parts: [{ text: "Reply with the single word: ready" }] }],
      controller.signal,
      false
    );
    return NextResponse.json(
      {
        ...base,
        diagnostic: result.ok
          ? { live: true, workingModel: result.model, attempts: result.attempts }
          : {
              live: false,
              reason: result.error.reason,
              attempts: result.attempts,
            },
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Secure server-side Gemini chat endpoint.
 * Reads GEMINI_API_KEY exclusively from server environment variables.
 */
export async function POST(request: Request) {
  // 1. Validate content length early if provided
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (
      Number.isFinite(declaredBytes) &&
      declaredBytes > geminiConfig.limits.maxBodyBytes
    ) {
      return buildFallbackPayload(
        "PAYLOAD_TOO_LARGE",
        "Your request is too large. Please send a shorter message or contact us directly on WhatsApp.",
        413
      );
    }
  }

  // 2. Enforce per-IP sliding-window rate limiting
  const clientIp = extractClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return buildFallbackPayload(
      "RATE_LIMITED",
      `You have sent quite a few messages in a short time. Please wait ${rate.retryAfterSeconds} seconds before trying again, or reach us directly on WhatsApp at ${businessConfig.phoneDisplay}.`,
      429,
      { "Retry-After": String(rate.retryAfterSeconds) }
    );
  }

  // 3. Read and size-check raw JSON body
  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return buildFallbackPayload(
      "INVALID_REQUEST",
      "Unable to read your message. Please try again.",
      400
    );
  }

  const byteLength = Buffer.byteLength(rawBody, "utf8");
  if (byteLength === 0) {
    return buildFallbackPayload(
      "INVALID_REQUEST",
      "Please enter a message before sending.",
      400
    );
  }
  if (byteLength > geminiConfig.limits.maxBodyBytes) {
    return buildFallbackPayload(
      "PAYLOAD_TOO_LARGE",
      "Your request is too large. Please shorten your message or start a fresh chat.",
      413
    );
  }

  let parsed: IncomingPayload;
  try {
    const json = JSON.parse(rawBody);
    if (!json || typeof json !== "object" || Array.isArray(json)) {
      throw new Error("Body must be a JSON object");
    }
    parsed = json as IncomingPayload;
  } catch {
    return buildFallbackPayload(
      "INVALID_REQUEST",
      "Invalid message format received. Please try again.",
      400
    );
  }

  // 4. Validate message content
  if (typeof parsed.message !== "string") {
    return buildFallbackPayload(
      "INVALID_REQUEST",
      "Please enter a valid text message.",
      400
    );
  }

  const userMessage = parsed.message.trim();
  if (userMessage.length === 0) {
    return buildFallbackPayload(
      "INVALID_REQUEST",
      "Please enter a message before sending.",
      400
    );
  }
  if (userMessage.length > geminiConfig.limits.maxMessageChars) {
    return buildFallbackPayload(
      "INVALID_REQUEST",
      `Please keep each message under ${geminiConfig.limits.maxMessageChars} characters.`,
      400
    );
  }

  // 5. Sanitize & normalize prior conversation history into Gemini Content[]
  //    Ensures history starts on a `user` turn, alternates roles cleanly,
  //    and ends on a `user` turn (required by Gemini 3.x models).
  const normalizedHistory: Content[] = [];
  if (Array.isArray(parsed.history)) {
    const slice = parsed.history.slice(
      -geminiConfig.limits.maxHistoryMessages
    ) as IncomingHistoryItem[];

    for (const item of slice) {
      if (!item || typeof item !== "object") continue;
      const role =
        item.role === "user"
          ? "user"
          : item.role === "assistant" || item.role === "model"
            ? "model"
            : null;
      if (!role || typeof item.content !== "string") continue;

      const text = item.content
        .trim()
        .slice(0, geminiConfig.limits.maxHistoryItemChars);
      if (!text) continue;

      // Never start Gemini contents with a leading model welcome turn
      if (normalizedHistory.length === 0 && role !== "user") {
        continue;
      }

      const previous = normalizedHistory[normalizedHistory.length - 1];
      if (previous && previous.role === role && previous.parts?.[0]?.text) {
        previous.parts[0].text = `${previous.parts[0].text}\n\n${text}`.slice(
          0,
          geminiConfig.limits.maxHistoryItemChars
        );
      } else {
        normalizedHistory.push({
          role,
          parts: [{ text }],
        });
      }
    }
  }

  // Append the active user message safely so the final turn is always `user`
  const lastTurn = normalizedHistory[normalizedHistory.length - 1];
  if (lastTurn && lastTurn.role === "user" && lastTurn.parts?.[0]?.text) {
    // Avoid duplicating if the client accidentally included the current message in history
    if (lastTurn.parts[0].text !== userMessage) {
      lastTurn.parts[0].text = `${lastTurn.parts[0].text}\n\n${userMessage}`;
    }
  } else {
    normalizedHistory.push({
      role: "user",
      parts: [{ text: userMessage }],
    });
  }

  // 6. Verify GEMINI_API_KEY exists strictly on the server
  const apiKey = getGeminiApiKey();
  if (!apiKey) {
    return buildFallbackPayload(
      "AI_UNAVAILABLE",
      `Our AI Receptionist is temporarily unavailable at the moment. You can still reach ${businessConfig.name} directly on WhatsApp or call us at ${businessConfig.phoneDisplay} for enquiries and appointment requests.`,
      503
    );
  }

  // 7. Call Google Gemini via official @google/genai SDK
  //    Note: Deprecated sampling params (temperature/topP/topK) are intentionally
  //    omitted for full compatibility with Gemini 3.5+ models.
  const controller = new AbortController();
  const timeoutId = setTimeout(
    () => controller.abort(),
    geminiConfig.requestTimeoutMs
  );

  try {
    const result = await generateWithFallback(
      apiKey,
      normalizedHistory,
      controller.signal
    );

    if (!result.ok) {
      const { reason } = result.error;

      if (reason === "TIMEOUT") {
        return buildFallbackPayload(
          "AI_ERROR",
          `The AI Receptionist took too long to respond. Please try again shortly, or chat with us directly on WhatsApp at ${businessConfig.phoneDisplay}.`,
          504
        );
      }
      if (reason === "QUOTA_EXCEEDED") {
        return buildFallbackPayload(
          "RATE_LIMITED",
          `Our AI Receptionist is currently experiencing high demand. Please try again in a moment, or message us directly on WhatsApp at ${businessConfig.phoneDisplay}.`,
          429
        );
      }
      if (reason === "INVALID_API_KEY" || reason === "PERMISSION_DENIED") {
        return buildFallbackPayload(
          "AI_UNAVAILABLE",
          `Our AI Receptionist is temporarily unavailable while configuration is being finalised. Please contact ${businessConfig.name} directly on WhatsApp or call ${businessConfig.phoneDisplay}.`,
          503
        );
      }
      return buildFallbackPayload(
        "AI_ERROR",
        `Our AI Receptionist encountered a temporary issue. Please try again in a moment, or reach ${businessConfig.name} directly on WhatsApp at ${businessConfig.phoneDisplay}.`,
        502
      );
    }

    const reply = result.text;
    const suggestsWhatsApp =
      reply.toLowerCase().includes("booking enquiry summary") ||
      reply.includes("wa.me/233570515128") ||
      reply.includes(businessConfig.phoneDisplay);

    return NextResponse.json(
      {
        ok: true,
        reply,
        suggestsWhatsApp,
        timestamp: new Date().toISOString(),
        whatsappUrl: businessConfig.whatsappUrl,
        phone: businessConfig.phoneDisplay,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
          "X-RateLimit-Remaining": String(rate.remainingMinute),
        },
      }
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
