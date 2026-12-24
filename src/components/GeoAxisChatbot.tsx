import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  RefreshCw,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { GEOAXIS_LOGO_SRC } from "./GeoAxisLogo";
import { sendEnquiry } from "../lib/sendEnquiry";
import { BRAND_INFO, buildWhatsAppUrl } from "../data/siteData";
import {
  advanceLead,
  answerFaq,
  detectLanguage,
  leadContactPayload,
  leadWhatsAppUrl,
  matchService,
  resolveReplyLanguage,
  startLead,
  type ChatLang,
  type ChatLeadSummary,
  type LeadState,
} from "../lib/chatKnowledge";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  /** Part of the step-by-step lead capture (never sent to the AI). */
  lead?: boolean;
  options?: string[];
  offerDirectContact?: boolean;
  leadCard?: ChatLeadSummary;
  leadStatus?: "sending" | "sent" | "error";
}

const WELCOME: Record<ChatLang, string> = {
  en: "Hello! Welcome to GeoAxis Surveys. Ask me about our survey services, deliverables or service area, or get a quote in a few quick steps.",
  kn: "ನಮಸ್ಕಾರ! GeoAxis Surveys ಗೆ ಸ್ವಾಗತ. ನಮ್ಮ ಸರ್ವೆ ಸೇವೆಗಳು, ಡ್ರಾಯಿಂಗ್‌ಗಳು ಅಥವಾ ಸೇವಾ ಪ್ರದೇಶದ ಬಗ್ಗೆ ಕೇಳಿ, ಅಥವಾ ಕೆಲವೇ ಹಂತಗಳಲ್ಲಿ ಕೊಟೇಶನ್ ಪಡೆಯಿರಿ.",
};

const SUGGESTED_PROMPTS: Record<ChatLang, string[]> = {
  en: [
    "What surveying services do you provide?",
    "I need a survey quote",
    "What deliverables do I get?",
    "Which areas do you cover?",
    "How much does a survey cost?",
    "Contact GeoAxis Surveys",
  ],
  kn: [
    "ನಿಮ್ಮ ಸರ್ವೆ ಸೇವೆಗಳು ಯಾವುವು?",
    "ಸರ್ವೆ ಕೊಟೇಶನ್ ಬೇಕು",
    "ಡ್ರಾಯಿಂಗ್ ಏನೇನು ಸಿಗುತ್ತದೆ?",
    "ನೀವು ಎಲ್ಲಿ ಸರ್ವೆ ಮಾಡುತ್ತೀರಿ?",
    "ಸರ್ವೆಗೆ ಎಷ್ಟು ಖರ್ಚು?",
    "ನಿಮ್ಮ ಫೋನ್ ನಂಬರ್ ಕೊಡಿ",
  ],
};

const UI_TEXT: Record<ChatLang, Record<string, string>> = {
  en: {
    quick: "Quick Questions",
    placeholder: "Ask about services or a quote…",
    status: "Online · Survey Support",
    summaryTitle: "Survey Request Summary",
    name: "Name",
    phone: "Phone",
    location: "Site location",
    service: "Survey type",
    land: "Land size",
    notSpecified: "Not specified",
    sendWa: "Send on WhatsApp",
    edit: "Edit details",
    sending: "Sending details to GeoAxis team…",
    sent: "Details also sent to the GeoAxis team by email.",
    sendError: "Couldn't email the team. Please use WhatsApp.",
    retry: "Retry",
    cancelled: "No problem, I've stopped collecting details. Ask me anything else.",
  },
  kn: {
    quick: "ತ್ವರಿತ ಪ್ರಶ್ನೆಗಳು",
    placeholder: "ಸೇವೆ ಅಥವಾ ಕೊಟೇಶನ್ ಬಗ್ಗೆ ಕೇಳಿ…",
    status: "ಆನ್‌ಲೈನ್ · ಸರ್ವೆ ಸಹಾಯ",
    summaryTitle: "ಸರ್ವೆ ವಿನಂತಿ ಸಾರಾಂಶ",
    name: "ಹೆಸರು",
    phone: "ಫೋನ್",
    location: "ಸೈಟ್ ಸ್ಥಳ",
    service: "ಸರ್ವೆ ಪ್ರಕಾರ",
    land: "ಜಮೀನಿನ ಗಾತ್ರ",
    notSpecified: "ನೀಡಿಲ್ಲ",
    sendWa: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ",
    edit: "ವಿವರ ಬದಲಿಸಿ",
    sending: "ವಿವರಗಳನ್ನು GeoAxis ತಂಡಕ್ಕೆ ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…",
    sent: "ವಿವರಗಳನ್ನು ಇಮೇಲ್ ಮೂಲಕವೂ GeoAxis ತಂಡಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.",
    sendError: "ಇಮೇಲ್ ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ವಾಟ್ಸಾಪ್ ಬಳಸಿ.",
    retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    cancelled: "ಸರಿ, ವಿವರ ತೆಗೆದುಕೊಳ್ಳುವುದನ್ನು ನಿಲ್ಲಿಸಿದ್ದೇನೆ. ಬೇರೆ ಏನಾದರೂ ಕೇಳಿ.",
  },
};

const CANCEL_RE = /^(cancel|stop|exit|quit|beda|bedа|ಬೇಡ|ರದ್ದು)$/i;

const MAX_INPUT_LENGTH = 1200;
const MAX_HISTORY_TO_SEND = 14;

function newId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function createWelcomeMessage(): ChatMessage {
  return { id: "welcome-msg", role: "model", text: "" };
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

function LeadSummaryCard({
  data,
  status,
  text,
  onRetry,
  onEdit,
  disabled,
}: {
  data: ChatLeadSummary;
  status?: ChatMessage["leadStatus"];
  text: Record<string, string>;
  onRetry: () => void;
  onEdit: () => void;
  disabled: boolean;
}) {
  const rows: [string, string][] = [
    [text.name, data.name ?? ""],
    [text.phone, data.phone ?? ""],
    [text.location, data.location ?? ""],
    [text.service, data.service ?? ""],
    [text.land, data.landArea || text.notSpecified],
  ];
  return (
    <div className="mt-[10px] w-full max-w-[94%] rounded-[22px] bg-white/[0.03] backdrop-blur-xl border border-[#E85D04]/45 p-[14px] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.35)]">
      <div className="flex items-center gap-[8px] pb-[10px] border-b border-white/[0.11]">
        <CheckCircle2 className="w-[15px] h-[15px] text-[#FF8A3D] shrink-0" aria-hidden="true" />
        <span className="font-heading text-[13px] font-semibold text-[#F5EFE9] tracking-[-0.01em]">
          {text.summaryTitle}
        </span>
      </div>

      <dl className="mt-[10px] space-y-[6px] text-[12.5px]">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-[12px]">
            <dt className="text-[#A89B90] shrink-0">{label}</dt>
            <dd className="text-[#F5EFE9] text-right font-medium break-words min-w-0">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-[12px] flex flex-wrap items-center gap-[8px]">
        <a
          href={leadWhatsAppUrl(data)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[170px] inline-flex items-center justify-center gap-[7px] px-[12px] py-[10px] rounded-[14px] bg-[#25D366] hover:bg-[#2EE577] text-[#061522] text-[13px] font-semibold transition-colors duration-200"
        >
          <MessageCircle className="w-[16px] h-[16px] shrink-0" aria-hidden="true" />
          <span>{text.sendWa}</span>
        </a>
        <button
          type="button"
          disabled={disabled}
          onClick={onEdit}
          className="px-[12px] py-[10px] rounded-[14px] bg-white/[0.06] hover:bg-white/[0.08] text-[#C9BEB4] hover:text-[#F5EFE9] text-[12.5px] font-medium border border-white/[0.11] transition-colors duration-200 disabled:opacity-50 cursor-pointer"
        >
          {text.edit}
        </button>
      </div>

      <div className="mt-[10px] text-[11.5px] leading-[1.45]" aria-live="polite">
        {status === "sending" && (
          <span className="inline-flex items-center gap-[6px] text-[#A89B90]">
            <Loader2 className="w-[13px] h-[13px] animate-spin" aria-hidden="true" />
            {text.sending}
          </span>
        )}
        {status === "sent" && (
          <span className="inline-flex items-center gap-[6px] text-emerald-300">
            <CheckCircle2 className="w-[13px] h-[13px]" aria-hidden="true" />
            {text.sent}
          </span>
        )}
        {status === "error" && (
          <span className="inline-flex flex-wrap items-center gap-[6px] text-red-200">
            <AlertCircle className="w-[13px] h-[13px]" aria-hidden="true" />
            {text.sendError}
            <button type="button" onClick={onRetry} className="underline underline-offset-2 hover:text-white cursor-pointer">
              {text.retry}
            </button>
          </span>
        )}
      </div>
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
  const [lang, setLang] = useState<ChatLang>("en");
  const [lead, setLead] = useState<LeadState | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const hasUserMessages = messages.some((m) => m.role === "user");
  const t = UI_TEXT[lang];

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

  async function submitLead(messageId: string, data: ChatLeadSummary) {
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, leadStatus: "sending" } : m))
    );
    let ok = false;
    try {
      const p = leadContactPayload(data, honeypot);
      const result = await sendEnquiry({
        name: p.name,
        phone: p.phone,
        email: p.email,
        service: p.service,
        location: p.location,
        landArea: p.landArea,
        message: p.message,
        source: "Website Chatbot",
        honeypot: p._hp,
      });
      ok = result.ok;
    } catch {
      ok = false;
    }
    setMessages((prev) =>
      prev.map((m) => (m.id === messageId ? { ...m, leadStatus: ok ? "sent" : "error" } : m))
    );
  }

  function beginLead(replyLang: ChatLang, seedText: string, intro?: ChatMessage) {
    const svc = matchService(seedText);
    const turn = startLead(replyLang, svc ? { service: svc.name } : undefined);
    setLead(turn.state);
    setMessages((prev) => [
      ...prev,
      ...(intro ? [intro] : []),
      { id: newId("lead"), role: "model", text: turn.reply, lead: true, options: turn.options },
    ]);
  }

  function handleLeadAnswer(state: LeadState, text: string, replyLang: ChatLang) {
    if (CANCEL_RE.test(text.trim())) {
      setLead(null);
      setMessages((prev) => [
        ...prev,
        { id: newId("lead"), role: "model", text: UI_TEXT[replyLang].cancelled, lead: true },
      ]);
      return;
    }
    const turn = advanceLead(state, text, replyLang);
    if (turn.state.step === "done") {
      setLead(null);
      const cardId = newId("leadcard");
      setMessages((prev) => [
        ...prev,
        {
          id: cardId,
          role: "model",
          text: turn.reply,
          lead: true,
          leadCard: turn.state.data,
          leadStatus: "sending",
        },
      ]);
      void submitLead(cardId, turn.state.data);
      return;
    }
    setLead(turn.state);
    setMessages((prev) => [
      ...prev,
      { id: newId("lead"), role: "model", text: turn.reply, lead: true, options: turn.options },
    ]);
  }

  async function sendMessage(rawText: string, isRetry = false) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const clipped = trimmed.slice(0, MAX_INPUT_LENGTH);
    setApiError(null);
    setLastFailedPrompt(null);

    // The user's own writing switches the chat language (Kannada script or Kanglish → ಕನ್ನಡ).
    const detected = detectLanguage(clipped);
    if (detected && detected !== lang) setLang(detected);
    const replyLang = resolveReplyLanguage(clipped, lang);

    let updatedMessages: ChatMessage[] = messages;
    if (!isRetry) {
      const userMsg: ChatMessage = {
        id: newId("user"),
        role: "user",
        text: clipped,
        lead: Boolean(lead),
      };
      updatedMessages = [...messages, userMsg];
      setMessages(updatedMessages);
      setInputValue("");
    }

    // Step-by-step lead capture runs entirely in the browser.
    if (lead) {
      handleLeadAnswer(lead, clipped, replyLang);
      return;
    }

    setIsLoading(true);

    const localFallback = () => {
      const faq = answerFaq(clipped, replyLang);
      const reply: ChatMessage = {
        id: newId("model"),
        role: "model",
        text: faq.reply,
        offerDirectContact: faq.offerDirectContact,
      };
      if (faq.startLead) beginLead(replyLang, clipped, reply);
      else setMessages((prev) => [...prev, reply]);
    };

    try {
      // Lead-capture turns (names, phone numbers) are never sent to the AI.
      const conversationTurns = updatedMessages
        .filter((m) => m.id !== "welcome-msg" && !m.lead && m.text)
        .slice(-MAX_HISTORY_TO_SEND)
        .map((m) => ({ role: m.role, text: m.text }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: conversationTurns,
          lang: replyLang,
          _hp: honeypot,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        reply?: string;
        startLead?: boolean;
        offerDirectContact?: boolean;
        error?: string;
      } | null;

      if (response.status === 429 && data?.error) {
        setApiError(data.error);
        setLastFailedPrompt(clipped);
        return;
      }

      if (!response.ok || !data?.reply) {
        // API unreachable or misconfigured: answer from the built-in FAQ instead of failing.
        localFallback();
        return;
      }

      const botMessage: ChatMessage = {
        id: newId("model"),
        role: "model",
        text: data.reply,
        offerDirectContact: Boolean(data.offerDirectContact),
      };

      if (data.startLead) beginLead(replyLang, clipped, botMessage);
      else setMessages((prev) => [...prev, botMessage]);
    } catch {
      localFallback();
    } finally {
      setIsLoading(false);
    }
  }

  function handleEditLead(data: ChatLeadSummary) {
    if (isLoading) return;
    beginLead(lang, data.service ?? "");
  }

  function handleResetConversation() {
    if (isLoading) return;
    setMessages([createWelcomeMessage()]);
    setLead(null);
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
            className="fixed inset-[10px] bottom-[max(10px,env(safe-area-inset-bottom,0px))] sm:inset-auto sm:bottom-[88px] sm:right-[20px] sm:w-[404px] sm:max-w-[calc(100vw-40px)] sm:h-[min(620px,calc(100vh-112px))] z-50 flex flex-col rounded-[22px] hk-panel overflow-hidden"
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
                      {t.status}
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
                      {renderSafeMessageText(msg.id === "welcome-msg" ? WELCOME[lang] : msg.text)}

                      {/* Direct Contact Quick Links when appropriate */}
                      {!isUser && msg.offerDirectContact && (
                        <DirectContactActions />
                      )}
                    </div>

                    {/* Quick-reply chips for the current lead step */}
                    {!isUser && msg.options && msg.options.length > 0 && lead &&
                      messages[messages.length - 1]?.id === msg.id && (
                        <div className="mt-[8px] flex flex-wrap gap-[6px] max-w-[94%]">
                          {msg.options.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => sendMessage(opt)}
                              className="px-[10px] py-[6px] rounded-[12px] bg-white/[0.05] backdrop-blur-xl hover:bg-white/[0.08] text-[#C9BEB4] hover:text-[#F5EFE9] text-[12px] leading-[1.3] border border-white/[0.11] hover:border-[#E85D04]/60 transition-colors duration-150 cursor-pointer"
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      )}

                    {/* Lead summary card */}
                    {!isUser && msg.leadCard && (
                      <LeadSummaryCard
                        data={msg.leadCard}
                        status={msg.leadStatus}
                        text={t}
                        onRetry={() => submitLead(msg.id, msg.leadCard!)}
                        onEdit={() => handleEditLead(msg.leadCard!)}
                        disabled={isLoading || Boolean(lead)}
                      />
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
                    {t.quick}
                  </p>
                  <div className="flex flex-wrap gap-[7px]">
                    {SUGGESTED_PROMPTS[lang].map((prompt) => (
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
                    placeholder={t.placeholder}
                    aria-label="Message GeoAxis AI Assistant"
                    className="w-full resize-none rounded-[18px] bg-white/[0.04] text-[#F5EFE9] placeholder-[#A89B90] text-[13.5px] leading-[1.45] px-[12px] py-[10px] border border-white/[0.11] focus:border-[#E85D04] focus:outline-none transition-colors duration-150 max-h-[108px] disabled:opacity-60"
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
                <div
                  role="group"
                  aria-label="Chat language"
                  className="flex items-center p-[2px] rounded-full bg-white/[0.04] border border-white/[0.11]"
                >
                  {(["en", "kn"] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={lang === code}
                      className={`inline-flex items-center justify-center leading-none px-[10px] h-[26px] rounded-full text-[11.5px] font-semibold transition-colors duration-150 cursor-pointer ${
                        lang === code
                          ? "bg-[#E85D04] text-white"
                          : "text-[#A89B90] hover:text-[#F5EFE9]"
                      }`}
                    >
                      {code === "en" ? "English" : "ಕನ್ನಡ"}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-[10px] shrink-0">
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="hover:text-[#FFA366] transition-colors"
                  >
                    Call
                  </a>
                  <span aria-hidden="true" className="text-[#8E8076]">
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
                  <span aria-hidden="true" className="text-[#8E8076]">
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
