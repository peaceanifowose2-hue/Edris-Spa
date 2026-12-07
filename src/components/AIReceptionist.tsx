"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  MessageCircle,
  Minus,
  Phone,
  RotateCcw,
  SendHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { AI_WELCOME_MESSAGE } from "@/config/ai-knowledge";
import { businessConfig } from "@/config/business";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  isError?: boolean;
  errorCode?: string;
  suggestsWhatsApp?: boolean;
  whatsappPrefill?: string;
}

const SESSION_STORAGE_KEY = "edris_ai_receptionist_messages_v1";
const MAX_INPUT_CHARS = 1_000;

const QUICK_PROMPTS = [
  "What massage services do you offer?",
  "How do I book an appointment?",
  "Ask about pricing & availability",
  "Help me prepare a booking enquiry",
] as const;

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome-message",
    role: "assistant",
    content: AI_WELCOME_MESSAGE,
    timestamp: new Date().toISOString(),
  };
}

function formatMessageTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/**
 * Safely renders URLs (https://...) and the official phone number as clickable
 * links without ever using dangerouslySetInnerHTML.
 */
function renderMessageText(text: string, isUser: boolean) {
  const tokenRegex =
    /(https?:\/\/[^\s)>,]+|\+233\s?57\s?051\s?5128)/g;
  const lines = text.split("\n");

  return lines.map((line, lineIdx) => {
    const parts = line.split(tokenRegex);
    return (
      <React.Fragment key={lineIdx}>
        {parts.map((part, partIdx) => {
          if (/^https?:\/\//.test(part)) {
            const cleanUrl = part.replace(/[.,;!?]+$/, "");
            const trailing = part.slice(cleanUrl.length);
            return (
              <React.Fragment key={partIdx}>
                <a
                  href={cleanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`underline underline-offset-2 break-all ${
                    isUser
                      ? "text-gold-light hover:text-ivory"
                      : "font-medium text-forest hover:text-gold-deep"
                  }`}
                >
                  {cleanUrl}
                </a>
                {trailing}
              </React.Fragment>
            );
          }

          if (/^\+233\s?57\s?051\s?5128$/.test(part)) {
            return (
              <a
                key={partIdx}
                href={businessConfig.phoneHref}
                className={`underline underline-offset-2 whitespace-nowrap ${
                  isUser
                    ? "text-gold-light hover:text-ivory"
                    : "font-medium text-forest hover:text-gold-deep"
                }`}
              >
                {part}
              </a>
            );
          }

          return <React.Fragment key={partIdx}>{part}</React.Fragment>;
        })}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

function extractWhatsAppSummary(replyText: string): string {
  const markerIndex = replyText
    .toLowerCase()
    .indexOf("booking enquiry summary");
  if (markerIndex !== -1) {
    return `Hello ${businessConfig.name},\n\n${replyText.slice(markerIndex).trim()}`;
  }
  return `Hello ${businessConfig.name}, I was chatting with your website AI Receptionist and would like to enquire about a mobile massage appointment.`;
}

export function AIReceptionist() {
  const [status, setStatus] = useState<"closed" | "open" | "minimized">(
    "closed"
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const transcriptEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Restore active-session chat history safely after mount (prevents SSR timestamp mismatch)
  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          setHydrated(true);
          return;
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
    setMessages([createWelcomeMessage()]);
    setHydrated(true);
  }, []);

  // Persist active-session messages
  useEffect(() => {
    if (!hydrated || messages.length === 0) return;
    try {
      window.sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(messages.slice(-30))
      );
    } catch {
      // Ignore quota errors
    }
  }, [hydrated, messages]);

  // Smooth auto-scroll on new message or typing change
  useEffect(() => {
    if (status === "open") {
      transcriptEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, status]);

  // Focus input when opened + allow Escape to minimise
  useEffect(() => {
    if (status !== "open") return;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 120);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setStatus("minimized");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [status]);

  const userMessageCount = messages.filter((m) => m.role === "user").length;
  const showQuickPrompts = userMessageCount === 0 && !isTyping;

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    if (trimmed.length > MAX_INPUT_CHARS) {
      setValidationError(
        `Please keep each message under ${MAX_INPUT_CHARS} characters.`
      );
      return;
    }

    setValidationError(null);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
      timestamp: new Date().toISOString(),
    };

    // Send only clean non-error prior turns as context
    const historyPayload = messages
      .filter((m) => m.id !== "welcome-message" && !m.isError)
      .slice(-14)
      .map((m) => ({
        role: m.role,
        content: m.content,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      let data: {
        ok?: boolean;
        reply?: string;
        message?: string;
        code?: string;
        suggestsWhatsApp?: boolean;
        timestamp?: string;
      } | null = null;

      try {
        data = await response.json();
      } catch {
        data = null;
      }

      if (!response.ok || !data?.ok || !data.reply) {
        const fallbackMsg =
          data?.message ||
          `Our AI Receptionist is temporarily unavailable. Please reach ${businessConfig.name} directly on WhatsApp or call ${businessConfig.phoneDisplay}.`;

        const assistantError: ChatMessage = {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: fallbackMsg,
          timestamp: new Date().toISOString(),
          isError: true,
          errorCode: data?.code || "AI_ERROR",
          suggestsWhatsApp: true,
          whatsappPrefill: `Hello ${businessConfig.name}, ${trimmed}`,
        };

        setMessages((prev) => [...prev, assistantError]);
        return;
      }

      const assistantReply: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content: data.reply,
        timestamp: data.timestamp || new Date().toISOString(),
        suggestsWhatsApp: Boolean(data.suggestsWhatsApp),
        whatsappPrefill: data.suggestsWhatsApp
          ? extractWhatsAppSummary(data.reply)
          : undefined,
      };

      setMessages((prev) => [...prev, assistantReply]);
    } catch {
      const networkError: ChatMessage = {
        id: `net-${Date.now()}`,
        role: "assistant",
        content: `I could not connect to our receptionist service just now. Please check your internet connection and try again, or contact us directly on WhatsApp at ${businessConfig.phoneDisplay}.`,
        timestamp: new Date().toISOString(),
        isError: true,
        errorCode: "NETWORK_ERROR",
        suggestsWhatsApp: true,
        whatsappPrefill: `Hello ${businessConfig.name}, ${trimmed}`,
      };
      setMessages((prev) => [...prev, networkError]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleResetChat = () => {
    const fresh = [createWelcomeMessage()];
    setMessages(fresh);
    setValidationError(null);
    setInput("");
    try {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore
    }
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const isOpen = status === "open";
  const isMinimized = status === "minimized";

  return (
    <div className="fixed right-3 bottom-3 z-50 flex flex-col items-end sm:right-6 sm:bottom-6">
      {/* Expanded Responsive Chat Window */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="AI Receptionist chat window"
          className="chat-panel-enter flex h-[min(590px,calc(100dvh-1.5rem))] w-[min(400px,calc(100dvw-1.5rem))] max-w-[calc(100dvw-1.5rem)] flex-col overflow-hidden rounded-3xl border border-sand bg-ivory shadow-[0_28px_75px_rgba(19,42,33,0.28)]"
        >
          {/* Chat Header */}
          <header className="flex items-center justify-between border-b border-gold/25 bg-forest px-5 py-4 text-ivory">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/65 bg-forest-soft text-gold-light">
                <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
                <span
                  className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-forest bg-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-semibold tracking-[0.02em] text-ivory">
                  AI Receptionist
                </h2>
                <p className="truncate text-[0.7rem] text-gold-light/85">
                  {businessConfig.name} · Accra
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              {userMessageCount > 0 && (
                <button
                  type="button"
                  onClick={handleResetChat}
                  title="Start a new chat"
                  aria-label="Start a new chat"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ivory/75 transition-colors hover:bg-ivory/12 hover:text-ivory"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setStatus("minimized")}
                title="Minimise chat"
                aria-label="Minimise AI Receptionist"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ivory/75 transition-colors hover:bg-ivory/12 hover:text-ivory"
              >
                <Minus className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setStatus("closed")}
                title="Close chat"
                aria-label="Close AI Receptionist"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-ivory/75 transition-colors hover:bg-ivory/12 hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          {/* Subtle Informational Sub-bar */}
          <div className="flex items-center justify-between border-b border-sand/70 bg-cream/90 px-4 py-2 text-[0.68rem] text-charcoal-muted">
            <span>Enquiries confirmed directly via WhatsApp</span>
            <a
              href={buildWhatsAppUrl(
                `Hello ${businessConfig.name}, I would like to speak directly with your team.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-forest hover:text-gold-deep"
            >
              <WhatsAppIcon className="h-3 w-3" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Chat Message Transcript */}
          <div
            className="chat-scroll flex-1 space-y-4 overflow-y-auto bg-ivory px-4 py-4"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isUser ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[87%] rounded-2xl px-4 py-3 text-[0.86rem] leading-[1.6] shadow-2xs ${
                      isUser
                        ? "rounded-br-sm bg-forest text-ivory"
                        : msg.isError
                          ? "rounded-bl-sm border border-gold/60 bg-cream text-charcoal"
                          : "rounded-bl-sm border border-sand/85 bg-cream/90 text-charcoal"
                    }`}
                  >
                    {msg.isError && (
                      <div className="mb-1.5 flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.06em] text-gold-deep uppercase">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>
                          {msg.errorCode === "RATE_LIMITED"
                            ? "Please Wait a Moment"
                            : "Assistant Temporarily Unavailable"}
                        </span>
                      </div>
                    )}

                    <div className="break-words">
                      {renderMessageText(msg.content, isUser)}
                    </div>

                    {/* Direct WhatsApp & Call Handoff Actions */}
                    {msg.suggestsWhatsApp && !isUser && (
                      <div className="mt-3 flex flex-wrap gap-2 border-t border-sand/80 pt-2.5">
                        <a
                          href={buildWhatsAppUrl(msg.whatsappPrefill)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3.5 py-1.5 text-[0.72rem] font-semibold text-ivory transition-colors hover:bg-forest-light"
                        >
                          <WhatsAppIcon className="h-3 w-3 text-gold-light" />
                          <span>
                            {msg.isError
                              ? "Send on WhatsApp"
                              : "Continue on WhatsApp"}
                          </span>
                        </a>
                        <a
                          href={businessConfig.phoneHref}
                          className="inline-flex items-center gap-1 rounded-full border border-sand bg-ivory px-3 py-1.5 text-[0.72rem] font-medium text-forest transition-colors hover:border-forest/40"
                        >
                          <Phone className="h-3 w-3 text-gold-deep" />
                          <span>Call Us</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Timestamp */}
                  <time
                    dateTime={msg.timestamp}
                    className="mt-1 px-1 text-[0.65rem] text-charcoal-muted/75"
                  >
                    {isUser ? "You" : "AI Receptionist"} ·{" "}
                    {formatMessageTime(msg.timestamp)}
                  </time>
                </div>
              );
            })}

            {/* Starter Suggestion Chips */}
            {showQuickPrompts && (
              <div className="space-y-2 pt-1">
                <p className="px-1 text-[0.68rem] font-medium tracking-[0.08em] text-charcoal-muted uppercase">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="cursor-pointer rounded-full border border-sand bg-ivory px-3.5 py-1.5 text-left text-xs font-medium text-forest transition-all hover:border-gold hover:bg-cream"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Animated Typing Indicator */}
            {isTyping && (
              <div
                className="flex flex-col items-start"
                role="status"
                aria-label="AI Receptionist is typing"
              >
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-sand/85 bg-cream px-4 py-3">
                  <span className="typing-dot h-2 w-2 rounded-full bg-gold-deep" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-gold-deep" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-gold-deep" />
                </div>
                <span className="mt-1 px-1 text-[0.65rem] text-charcoal-muted/75">
                  AI Receptionist is typing…
                </span>
              </div>
            )}

            <div ref={transcriptEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleFormSubmit}
            className="border-t border-sand/85 bg-cream px-3.5 py-3"
          >
            {validationError && (
              <p className="mb-2 flex items-center gap-1 px-1 text-[0.72rem] text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{validationError}</span>
              </p>
            )}
            <div className="flex items-end gap-2 rounded-2xl border border-sand bg-ivory px-3 py-2 focus-within:border-forest">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (validationError) setValidationError(null);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Ask about services, booking, or hours..."
                aria-label="Message AI Receptionist"
                maxLength={MAX_INPUT_CHARS + 50}
                disabled={isTyping}
                className="max-h-28 min-w-0 flex-1 resize-none bg-transparent py-1 text-base leading-snug sm:text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isTyping || input.trim().length === 0}
                aria-label="Send message"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-forest text-ivory transition-colors hover:bg-forest-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SendHorizontal className="h-4 w-4 text-gold-light" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 text-[0.64rem] text-charcoal-muted/80">
              <span>Not medical advice · Direct line: {businessConfig.phoneDisplay}</span>
              {input.length > MAX_INPUT_CHARS - 200 && (
                <span
                  className={
                    input.length > MAX_INPUT_CHARS ? "font-semibold text-red-700" : ""
                  }
                >
                  {input.length}/{MAX_INPUT_CHARS}
                </span>
              )}
            </div>
          </form>
        </section>
      )}

      {/* Floating Branded Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setStatus("open")}
          aria-label={
            isMinimized
              ? "Resume AI Receptionist chat"
              : "Open AI Receptionist chat"
          }
          className="group relative inline-flex cursor-pointer items-center gap-3 rounded-full border border-gold/60 bg-forest py-3 pr-5 pl-3.5 text-ivory shadow-[0_14px_38px_rgba(19,42,33,0.34)] transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-forest-light hover:shadow-[0_20px_45px_rgba(19,42,33,0.42)]"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold/18 text-gold-light ring-1 ring-gold/50 transition-transform duration-300 group-hover:scale-105">
            <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
            <span
              className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-forest bg-emerald-400"
              aria-hidden="true"
            />
          </span>
          <span className="flex flex-col items-start leading-tight">
            <span className="text-[0.8rem] font-semibold tracking-[0.03em] text-ivory">
              AI Receptionist
            </span>
            <span className="text-[0.65rem] text-gold-light/90">
              {isMinimized && userMessageCount > 0
                ? "Resume chat"
                : "Ask & enquire"}
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
