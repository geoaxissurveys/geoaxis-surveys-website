import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquare,
  Minus,
  Phone,
  RefreshCw,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { GEOAXIS_LOGO_SRC } from "./GeoAxisLogo";
import { BRAND_INFO, buildWhatsAppUrl } from "../data/siteData";

interface LeadSummary {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  landArea?: string;
  service?: string;
  requirements?: string;
}

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  readyForConfirmation?: boolean;
  offerDirectContact?: boolean;
  leadSummary?: LeadSummary;
  enquiryStatus?: "idle" | "submitting" | "submitted" | "error";
  enquiryError?: string;
}

const WELCOME_MESSAGE =
  "Hello! Welcome to GeoAxis Surveys. I'm your virtual survey assistant. I can help you explore our surveying services, understand project requirements and connect with our team.";

const SUGGESTED_PROMPTS = [
  "What surveying services do you provide?",
  "I need a topographical survey.",
  "I need land boundary marking.",
  "I need building layout marking.",
  "How can I get a quotation?",
  "Contact GeoAxis Surveys.",
];

const MAX_INPUT_LENGTH = 1200;
const MAX_HISTORY_TO_SEND = 14;

function createWelcomeMessage(): ChatMessage {
  return {
    id: "welcome-msg",
    role: "model",
    text: WELCOME_MESSAGE,
  };
}

function renderSafeMessageText(text: string): React.ReactNode {
  const blocks = text
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block, blockIdx) => {
    const lines = block
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    const isBulletList =
      lines.length > 1 && lines.every((line) => /^[-•*]\s+/.test(line));

    if (isBulletList) {
      return (
        <ul
          key={blockIdx}
          className="list-disc pl-[18px] space-y-[4px] my-[6px] first:mt-0 last:mb-0"
        >
          {lines.map((line, lineIdx) => (
            <li key={lineIdx}>{line.replace(/^[-•*]\s+/, "")}</li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={blockIdx}
        className="whitespace-pre-line my-[6px] first:mt-0 last:mb-0"
      >
        {lines.join("\n")}
      </p>
    );
  });
}

function DirectContactActions({ compact = false }: { compact?: boolean }) {
  const whatsappUrl = buildWhatsAppUrl(
    "Hello GeoAxis Surveys, I am reaching out from the GeoAxis AI Assistant regarding a surveying requirement."
  );

  return (
    <div
      className={`flex flex-wrap items-center gap-[8px] ${
        compact ? "mt-[8px]" : "mt-[10px]"
      }`}
    >
      <a
        href={BRAND_INFO.phoneHref}
        className="inline-flex items-center gap-[6px] px-[10px] py-[6px] rounded-[8px] bg-white/[0.06] hover:bg-[#E85D04] text-[#F5EFE9] hover:text-white group text-[12px] font-medium border border-white/[0.11] hover:border-[#FF7A1A] transition-colors duration-200"
      >
        <Phone className="w-[13px] h-[13px] text-[#FF8A3D] group-hover:text-[#F5EFE9] shrink-0" aria-hidden="true" />
        <span>Call {BRAND_INFO.phoneDisplay}</span>
      </a>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-[6px] px-[10px] py-[6px] rounded-[8px] bg-white/[0.06] hover:bg-[#25D366] text-[#F5EFE9] hover:text-[#061522] text-[12px] font-medium border border-white/[0.11] hover:border-[#25D366] transition-colors duration-200"
      >
        <MessageCircle className="w-[13px] h-[13px] text-[#25D366] shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href={`mailto:${BRAND_INFO.email}?subject=${encodeURIComponent(
          "Survey Enquiry — GeoAxis Surveys"
        )}`}
        className="inline-flex items-center gap-[6px] px-[10px] py-[6px] rounded-[8px] bg-white/[0.06] hover:bg-white/[0.08] text-[#C9BEB4] hover:text-[#F5EFE9] text-[12px] font-medium border border-white/[0.11] transition-colors duration-200"
      >
        <Mail className="w-[13px] h-[13px] text-[#FF8A3D] shrink-0" aria-hidden="true" />
        <span>Email</span>
      </a>
    </div>
  );
}

export default function GeoAxisChatbot() {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(),
  ]);
  const [inputValue, setInputValue] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const hasUserMessages = messages.some((m) => m.role === "user");

  // Auto-scroll to latest message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [messages, isLoading, apiError, isOpen, prefersReducedMotion]);

  // Focus textarea when opened
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        textareaRef.current?.focus();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Close with Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Auto-grow multiline textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 108)}px`;
  }, [inputValue]);

  async function sendMessage(rawText: string, isRetry = false) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const clipped = trimmed.slice(0, MAX_INPUT_LENGTH);
    setApiError(null);
    setLastFailedPrompt(null);

    let updatedMessages: ChatMessage[];
    if (isRetry) {
      updatedMessages = messages;
    } else {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: "user",
        text: clipped,
      };
      updatedMessages = [...messages, userMsg];
      setMessages(updatedMessages);
      setInputValue("");
    }

    setIsLoading(true);

    try {
      // Build recent valid history excluding the static welcome greeting so conversation always starts cleanly
      const conversationTurns = updatedMessages
        .filter((m) => m.id !== "welcome-msg")
        .slice(-MAX_HISTORY_TO_SEND)
        .map((m) => ({
          role: m.role,
          text: m.text,
        }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: conversationTurns,
          _hp: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        reply?: string;
        readyForConfirmation?: boolean;
        offerDirectContact?: boolean;
        leadSummary?: LeadSummary;
        error?: string;
      } | null;

      if (!response.ok || !data?.reply) {
        const errMsg =
          data?.error ||
          "Unable to reach GeoAxis AI Assistant right now. Please try again or contact our team directly.";
        setApiError(errMsg);
        setLastFailedPrompt(clipped);
        return;
      }

      const botMessage: ChatMessage = {
        id: `model-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        role: "model",
        text: data.reply,
        readyForConfirmation: Boolean(data.readyForConfirmation),
        offerDirectContact: Boolean(data.offerDirectContact),
        leadSummary: data.leadSummary,
        enquiryStatus: "idle",
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setApiError(
        "Network connection issue. Please check your connection and retry, or contact GeoAxis Surveys directly."
      );
      setLastFailedPrompt(clipped);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleConfirmEnquiry(messageId: string, summary: LeadSummary) {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === messageId
          ? { ...m, enquiryStatus: "submitting", enquiryError: undefined }
          : m
      )
    );

    const compiledDetails = [
      summary.requirements
        ? `Project Requirements: ${summary.requirements}`
        : `Survey enquiry requested via GeoAxis AI Assistant for ${summary.service || "Land Surveying"}.`,
      summary.landArea ? `Land Area: ${summary.landArea}` : null,
      summary.location ? `Site Location: ${summary.location}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: summary.name || "",
          phone: summary.phone || "",
          email: summary.email || "",
          service: summary.service || "Land Survey Enquiry",
          location: summary.location || "",
          landArea: summary.landArea || "",
          message: compiledDetails,
          source: "GeoAxis AI Assistant",
          _hp: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        error?: string;
      } | null;

      if (!response.ok || !data?.success) {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === messageId
              ? {
                  ...m,
                  enquiryStatus: "error",
                  enquiryError:
                    data?.error ||
                    "We could not submit your enquiry right now. Please try again or reach us directly.",
                }
              : m
          )
        );
        return;
      }

      setMessages((prev) => [
        ...prev.map((m) =>
          m.id === messageId
            ? { ...m, enquiryStatus: "submitted" as const, enquiryError: undefined }
            : m
        ),
        {
          id: `confirm-ack-${Date.now()}`,
          role: "model",
          text: "Thank you! Your survey enquiry has been submitted to GeoAxis Surveys. Our team will review your site details and get in touch with you shortly.",
          offerDirectContact: true,
        },
      ]);
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === messageId
            ? {
                ...m,
                enquiryStatus: "error",
                enquiryError:
                  "Network error while submitting your enquiry. Please try again or contact us directly.",
              }
            : m
        )
      );
    }
  }

  function handleResetConversation() {
    if (isLoading) return;
    setMessages([createWelcomeMessage()]);
    setApiError(null);
    setLastFailedPrompt(null);
    setInputValue("");
  }

  function handleTextareaKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(inputValue);
    }
  }

  return (
    <>
      {/* Floating Launcher Button (Bottom-Right, below Call & WhatsApp stack) */}
      <div className="fixed bottom-[max(20px,env(safe-area-inset-bottom,0px))] right-[20px] z-40 flex items-center gap-[10px]">
        {!isOpen && (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.25 }}
            aria-label="Open GeoAxis AI Assistant"
            className="hidden sm:inline-flex items-center gap-[8px] px-[14px] py-[9px] rounded-[999px] bg-white/[0.02] backdrop-blur-md text-[#F5EFE9] text-[13px] font-medium border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] hover:border-[#E85D04]/70 hover:text-[#FFA366] transition-colors duration-200 cursor-pointer"
          >
            <span className="w-[8px] h-[8px] rounded-full bg-emerald-400 shrink-0" />
            <span>GeoAxis AI Assistant</span>
          </motion.button>
        )}

        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.06 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          transition={{ duration: 0.25 }}
          aria-label={
            isOpen ? "Minimize GeoAxis AI Assistant" : "Open GeoAxis AI Assistant"
          }
          aria-expanded={isOpen}
          aria-controls="geoaxis-ai-chat-window"
          className="relative w-[56px] h-[56px] rounded-full bg-[#E85D04] hover:bg-[#FF7A1A] text-white border-2 border-[#1a0f09] shadow-[0_14px_34px_rgba(232,93,4,0.42)] flex items-center justify-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A1A] cursor-pointer"
        >
          {/* Subtle pulse ring when closed */}
          {!isOpen && !prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-2 border-[#FF7A1A] pointer-events-none"
              initial={{ scale: 1, opacity: 0.55 }}
              animate={{ scale: 1.38, opacity: 0 }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          )}

          {isOpen ? (
            <X className="w-[24px] h-[24px]" aria-hidden="true" />
          ) : (
            <MessageSquare className="w-[24px] h-[24px]" aria-hidden="true" />
          )}

          {/* Active session indicator when minimized */}
          {!isOpen && hasUserMessages && (
            <span
              aria-hidden="true"
              className="absolute -top-[2px] -right-[2px] w-[13px] h-[13px] rounded-full bg-emerald-400 border-2 border-[#1a0f09]"
            />
          )}
        </motion.button>
      </div>

      {/* Chat Window Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            id="geoaxis-ai-chat-window"
            role="dialog"
            aria-label="GeoAxis AI Assistant chat window"
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.96 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-[10px] bottom-[max(10px,env(safe-area-inset-bottom,0px))] sm:inset-auto sm:bottom-[88px] sm:right-[20px] sm:w-[404px] sm:max-w-[calc(100vw-40px)] sm:h-[min(620px,calc(100vh-112px))] z-50 flex flex-col rounded-[18px] bg-transparent border border-white/[0.11] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)] overflow-hidden"
          >
            {/* Header */}
            <header className="shrink-0 flex items-center justify-between gap-[10px] px-[16px] py-[13px] bg-white/[0.02] border-b border-white/[0.11]">
              <div className="flex items-center gap-[10px] min-w-0">
                <div className="w-[38px] h-[38px] rounded-[14px] bg-transparent border border-white/[0.11] flex items-center justify-center p-[5px] shrink-0">
                  <img
                    src={GEOAXIS_LOGO_SRC}
                    alt="GeoAxis Surveys"
                    className="w-full h-full object-contain select-none"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-heading text-[15px] font-semibold text-[#F5EFE9] leading-[1.2] truncate">
                    GeoAxis AI Assistant
                  </h2>
                  <div className="flex items-center gap-[6px] mt-[3px]">
                    <span className="w-[7px] h-[7px] rounded-full bg-emerald-400 shrink-0" />
                    <span className="text-[11.5px] text-[#A89B90] truncate">
                      Online · Survey Support
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-[4px] shrink-0">
                {hasUserMessages && (
                  <button
                    type="button"
                    onClick={handleResetConversation}
                    disabled={isLoading}
                    title="Start new conversation"
                    aria-label="Start new conversation"
                    className="w-[34px] h-[34px] rounded-[8px] text-[#A89B90] hover:text-[#F5EFE9] hover:bg-white/[0.06] flex items-center justify-center transition-colors duration-150 disabled:opacity-40 cursor-pointer"
                  >
                    <RotateCcw className="w-[15px] h-[15px]" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Minimize chat"
                  aria-label="Minimize chat"
                  className="w-[34px] h-[34px] rounded-[8px] text-[#A89B90] hover:text-[#F5EFE9] hover:bg-white/[0.06] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                >
                  <Minus className="w-[17px] h-[17px]" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close chat"
                  aria-label="Close chat"
                  className="w-[34px] h-[34px] rounded-[8px] text-[#A89B90] hover:text-[#F5EFE9] hover:bg-white/[0.06] flex items-center justify-center transition-colors duration-150 cursor-pointer"
                >
                  <X className="w-[17px] h-[17px]" aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Messages Container */}
            <div
              className="flex-1 overflow-y-auto px-[14px] py-[16px] space-y-[14px] bg-gradient-to-b from-white/[0.02] to-white/[0.04]"
              aria-live="polite"
            >
              {messages.map((msg) => {
                const isUser = msg.role === "user";
                return (
                  <motion.div
                    key={msg.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] rounded-[22px] px-[14px] py-[10px] text-[13.5px] leading-[1.55] ${
                        isUser
                          ? "bg-[#E85D04] text-white rounded-br-[4px] shadow-[0_6px_18px_rgba(232,93,4,0.22)]"
                          : "bg-white/[0.05] backdrop-blur-xl text-[#DDD3CA] border border-white/[0.11] rounded-bl-[4px]"
                      }`}
                    >
                      {renderSafeMessageText(msg.text)}

                      {/* Direct Contact Quick Links when appropriate */}
                      {!isUser && msg.offerDirectContact && (
                        <DirectContactActions />
                      )}
                    </div>

                    {/* Structured Enquiry Confirmation Card */}
                    {!isUser && msg.readyForConfirmation && msg.leadSummary && (
                      <div className="mt-[10px] w-full max-w-[94%] rounded-[22px] bg-white/[0.02] border border-[#E85D04]/45 p-[14px] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)]">
                        <div className="flex items-center justify-between gap-[8px] pb-[10px] border-b border-white/[0.11]">
                          <span className="font-heading text-[13px] font-semibold text-[#F5EFE9] tracking-[-0.01em]">
                            Confirm Enquiry Summary
                          </span>
                          <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#FF8A3D]">
                            Review Before Sending
                          </span>
                        </div>

                        <dl className="mt-[10px] space-y-[6px] text-[12.5px]">
                          {msg.leadSummary.name && (
                            <div className="flex justify-between gap-[12px]">
                              <dt className="text-[#A89B90] shrink-0">Name</dt>
                              <dd className="text-[#F5EFE9] text-right font-medium break-words">
                                {msg.leadSummary.name}
                              </dd>
                            </div>
                          )}
                          {msg.leadSummary.phone && (
                            <div className="flex justify-between gap-[12px]">
                              <dt className="text-[#A89B90] shrink-0">Phone</dt>
                              <dd className="text-[#F5EFE9] text-right font-medium">
                                {msg.leadSummary.phone}
                              </dd>
                            </div>
                          )}
                          {msg.leadSummary.email && (
                            <div className="flex justify-between gap-[12px]">
                              <dt className="text-[#A89B90] shrink-0">Email</dt>
                              <dd className="text-[#F5EFE9] text-right break-all">
                                {msg.leadSummary.email}
                              </dd>
                            </div>
                          )}
                          {msg.leadSummary.service && (
                            <div className="flex justify-between gap-[12px]">
                              <dt className="text-[#A89B90] shrink-0">Service</dt>
                              <dd className="text-[#F5EFE9] text-right font-medium">
                                {msg.leadSummary.service}
                              </dd>
                            </div>
                          )}
                          {msg.leadSummary.location && (
                            <div className="flex justify-between gap-[12px]">
                              <dt className="text-[#A89B90] shrink-0">Location</dt>
                              <dd className="text-[#F5EFE9] text-right">
                                {msg.leadSummary.location}
                              </dd>
                            </div>
                          )}
                          {msg.leadSummary.landArea && (
                            <div className="flex justify-between gap-[12px]">
                              <dt className="text-[#A89B90] shrink-0">Land Area</dt>
                              <dd className="text-[#F5EFE9] text-right">
                                {msg.leadSummary.landArea}
                              </dd>
                            </div>
                          )}
                          {msg.leadSummary.requirements && (
                            <div className="pt-[6px] border-t border-white/[0.11]">
                              <dt className="text-[#A89B90] mb-[2px]">
                                Project Notes
                              </dt>
                              <dd className="text-[#C9BEB4] leading-[1.45]">
                                {msg.leadSummary.requirements}
                              </dd>
                            </div>
                          )}
                        </dl>

                        {msg.enquiryStatus === "submitted" ? (
                          <div className="mt-[12px] flex items-center gap-[8px] px-[10px] py-[8px] rounded-[14px] bg-emerald-500/12 border border-emerald-400/35 text-emerald-300 text-[12.5px] font-medium">
                            <CheckCircle2
                              className="w-[16px] h-[16px] shrink-0"
                              aria-hidden="true"
                            />
                            <span>
                              Enquiry confirmed and sent to GeoAxis Surveys.
                            </span>
                          </div>
                        ) : (
                          <>
                            <p className="mt-[10px] text-[11.5px] text-[#A89B90] leading-[1.45]">
                              By clicking confirm, your contact and project details will
                              be sent to GeoAxis Surveys so our team can prepare your
                              quotation.
                            </p>

                            {msg.enquiryStatus === "error" && msg.enquiryError && (
                              <div className="mt-[8px] flex items-start gap-[6px] p-[8px] rounded-[8px] bg-red-500/12 border border-red-400/35 text-red-200 text-[12px]">
                                <AlertCircle
                                  className="w-[14px] h-[14px] shrink-0 mt-[2px]"
                                  aria-hidden="true"
                                />
                                <span>{msg.enquiryError}</span>
                              </div>
                            )}

                            <div className="mt-[12px] flex flex-wrap items-center gap-[8px]">
                              <button
                                type="button"
                                disabled={msg.enquiryStatus === "submitting"}
                                onClick={() =>
                                  handleConfirmEnquiry(msg.id, msg.leadSummary!)
                                }
                                className="flex-1 min-w-[165px] inline-flex items-center justify-center gap-[6px] px-[12px] py-[9px] rounded-[14px] bg-[#E85D04] hover:bg-[#FF7A1A] text-white text-[12.5px] font-semibold transition-colors duration-200 disabled:opacity-60 cursor-pointer"
                              >
                                {msg.enquiryStatus === "submitting" ? (
                                  <>
                                    <Loader2
                                      className="w-[14px] h-[14px] animate-spin"
                                      aria-hidden="true"
                                    />
                                    <span>Submitting...</span>
                                  </>
                                ) : (
                                  <span>Confirm &amp; Submit Enquiry</span>
                                )}
                              </button>

                              <button
                                type="button"
                                disabled={msg.enquiryStatus === "submitting" || isLoading}
                                onClick={() =>
                                  sendMessage(
                                    "I would like to update a few details in my enquiry summary."
                                  )
                                }
                                className="px-[12px] py-[9px] rounded-[14px] bg-white/[0.06] hover:bg-white/[0.08] text-[#C9BEB4] hover:text-[#F5EFE9] text-[12.5px] font-medium border border-white/[0.11] transition-colors duration-200 disabled:opacity-50 cursor-pointer"
                              >
                                Edit Details
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </motion.div>
                );
              })}

              {/* Suggested Initial Prompts (visible before first user message) */}
              {!hasUserMessages && !isLoading && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: 0.08 }}
                  className="pt-[4px]"
                >
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#A89B90] mb-[8px]">
                    Quick Questions
                  </p>
                  <div className="flex flex-wrap gap-[7px]">
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <motion.button
                        key={prompt}
                        type="button"
                        whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                        onClick={() => sendMessage(prompt)}
                        className="text-left px-[11px] py-[7px] rounded-[14px] bg-white/[0.05] backdrop-blur-xl hover:bg-white/[0.06] text-[#C9BEB4] hover:text-[#F5EFE9] text-[12.5px] leading-[1.3] border border-white/[0.11] hover:border-[#E85D04]/60 transition-colors duration-150 cursor-pointer"
                      >
                        {prompt}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Animated Typing Indicator */}
              {isLoading && (
                <div
                  className="flex items-start"
                  role="status"
                  aria-label="GeoAxis AI Assistant is typing"
                >
                  <div className="px-[14px] py-[11px] rounded-[22px] rounded-bl-[4px] bg-white/[0.05] backdrop-blur-xl border border-white/[0.11] inline-flex items-center gap-[6px]">
                    {prefersReducedMotion ? (
                      <span className="text-[12.5px] text-[#A89B90]">
                        GeoAxis AI Assistant is typing...
                      </span>
                    ) : (
                      [0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          className="w-[7px] h-[7px] rounded-full bg-[#FF7A1A]"
                          animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                          transition={{
                            duration: 0.9,
                            repeat: Infinity,
                            delay: dot * 0.16,
                            ease: "easeInOut",
                          }}
                        />
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* API Error Banner with Retry & Direct Contact */}
              {apiError && (
                <div
                  role="alert"
                  className="rounded-[18px] bg-[#E85D04]/12 border border-red-400/35 p-[12px] text-[12.5px] text-red-100 space-y-[8px]"
                >
                  <div className="flex items-start gap-[8px]">
                    <AlertCircle
                      className="w-[16px] h-[16px] text-red-300 shrink-0 mt-[2px]"
                      aria-hidden="true"
                    />
                    <p className="leading-[1.45]">{apiError}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-[8px]">
                    {lastFailedPrompt && (
                      <button
                        type="button"
                        onClick={() => sendMessage(lastFailedPrompt, true)}
                        className="inline-flex items-center gap-[6px] px-[10px] py-[6px] rounded-[8px] bg-[#E85D04] hover:bg-[#FF7A1A] text-white text-[12px] font-semibold transition-colors duration-150 cursor-pointer"
                      >
                        <RefreshCw className="w-[13px] h-[13px]" aria-hidden="true" />
                        <span>Retry</span>
                      </button>
                    )}
                  </div>

                  <DirectContactActions compact />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Composer & Utility Footer */}
            <div className="shrink-0 bg-white/[0.02] border-t border-white/[0.11] px-[12px] pt-[10px] pb-[10px]">
              {/* Hidden spam honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
              />

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void sendMessage(inputValue);
                }}
                className="flex items-end gap-[8px]"
              >
                <div className="relative flex-1">
                  <textarea
                    ref={textareaRef}
                    rows={1}
                    maxLength={MAX_INPUT_LENGTH}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleTextareaKeyDown}
                    disabled={isLoading}
                    placeholder="Ask about services, site requirements, or a quote..."
                    aria-label="Message GeoAxis AI Assistant"
                    className="w-full resize-none rounded-[18px] bg-transparent text-[#F5EFE9] placeholder-[#857A71] text-[13.5px] leading-[1.45] px-[12px] py-[10px] border border-white/[0.11] focus:border-[#E85D04] focus:outline-none transition-colors duration-150 max-h-[108px] disabled:opacity-60"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading || inputValue.trim().length === 0}
                  whileHover={
                    prefersReducedMotion || isLoading || inputValue.trim().length === 0
                      ? undefined
                      : { scale: 1.04 }
                  }
                  whileTap={
                    prefersReducedMotion || isLoading || inputValue.trim().length === 0
                      ? undefined
                      : { scale: 0.95 }
                  }
                  aria-label="Send message"
                  className="w-[42px] h-[42px] shrink-0 rounded-[18px] bg-[#E85D04] hover:bg-[#FF7A1A] text-white flex items-center justify-center transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <Send className="w-[17px] h-[17px]" aria-hidden="true" />
                </motion.button>
              </form>

              <div className="mt-[8px] flex items-center justify-between gap-[8px] text-[11px] text-[#A89B90] px-[2px]">
                <span className="truncate">
                  English · ಕನ್ನಡ · हिन्दी · Hebbal, Bengaluru
                </span>
                <div className="flex items-center gap-[10px] shrink-0">
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="hover:text-[#FFA366] transition-colors"
                  >
                    Call
                  </a>
                  <span aria-hidden="true" className="text-[#6E625A]">
                    |
                  </span>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#25D366] transition-colors"
                  >
                    WhatsApp
                  </a>
                  <span aria-hidden="true" className="text-[#6E625A]">
                    |
                  </span>
                  <a
                    href={`mailto:${BRAND_INFO.email}`}
                    className="hover:text-[#FFA366] transition-colors"
                  >
                    Email
                  </a>
                </div>
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
