/**
 * Framework-agnostic API logic shared by:
 *  - the local Express dev server (server.ts, `npm run dev`)
 *  - the Vercel serverless functions (api/chat.ts, api/contact.ts)
 *
 * Rate limits are in-memory (per server process / per serverless instance).
 */
import {
  ChatConfigError,
  ChatTimeoutError,
  ChatUpstreamError,
  generateGeoAxisChatReply,
  type ChatTurn,
} from "./geoAxisChat.js";
import {
  answerFaq,
  detectLeadIntent,
  resolveReplyLanguage,
  type ChatLang,
} from "../src/lib/chatKnowledge.js";

export interface ApiResult {
  status: number;
  body: Record<string, unknown>;
}

const TARGET_EMAIL = "surveysgeoaxis@gmail.com";

const MAX_CHAT_HISTORY_TURNS = 16;
const MAX_USER_MESSAGE_LENGTH = 1200;
const MAX_MODEL_MESSAGE_LENGTH = 3200;

interface RateEntry {
  timestamps: number[];
  recentMessages: { hash: string; at: number }[];
}

const chatRateMap = new Map<string, RateEntry>();
const contactRateMap = new Map<string, number[]>();

function isNonEmptyString(val: unknown, maxLen = 2000): val is string {
  return typeof val === "string" && val.trim().length > 0 && val.trim().length <= maxLen;
}

type HeaderValue = string | string[] | undefined;

export function getClientIp(headers: Record<string, HeaderValue>, remoteAddress?: string): string {
  const forwarded = headers["x-forwarded-for"];
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (typeof value === "string" && value.trim().length > 0) {
    return value.split(",")[0].trim().slice(0, 64);
  }
  const realIp = headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) return realIp.trim().slice(0, 64);
  return (remoteAddress || "unknown").slice(0, 64);
}

function pruneMapIfLarge<T>(map: Map<string, T>, maxSize = 2000) {
  if (map.size > maxSize) {
    const firstKey = map.keys().next().value;
    if (firstKey !== undefined) map.delete(firstKey);
  }
}

function checkChatRateLimit(ip: string, latestText: string): { allowed: boolean; reason?: string } {
  const now = Date.now();
  const window5Min = now - 5 * 60_000;
  const window15Sec = now - 15_000;
  const window30Sec = now - 30_000;

  pruneMapIfLarge(chatRateMap);

  const entry = chatRateMap.get(ip) ?? { timestamps: [], recentMessages: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > window5Min);
  entry.recentMessages = entry.recentMessages.filter((m) => m.at > window30Sec);

  const burstCount = entry.timestamps.filter((t) => t > window15Sec).length;
  if (burstCount >= 6) {
    chatRateMap.set(ip, entry);
    return { allowed: false, reason: "You are sending messages too quickly. Please wait a few seconds and try again." };
  }

  if (entry.timestamps.length >= 25) {
    chatRateMap.set(ip, entry);
    return {
      allowed: false,
      reason: "You have reached the temporary chat limit. Please wait a few minutes or contact our team directly.",
    };
  }

  const normalized = latestText.trim().toLowerCase();
  const identicalCount = entry.recentMessages.filter((m) => m.hash === normalized).length;
  if (identicalCount >= 3) {
    chatRateMap.set(ip, entry);
    return {
      allowed: false,
      reason: "That same message was already sent several times. Please wait a moment or ask a new question.",
    };
  }

  entry.timestamps.push(now);
  entry.recentMessages.push({ hash: normalized, at: now });
  chatRateMap.set(ip, entry);
  return { allowed: true };
}

function checkContactRateLimit(ip: string): boolean {
  const now = Date.now();
  const window10Min = now - 10 * 60_000;
  pruneMapIfLarge(contactRateMap);

  const timestamps = (contactRateMap.get(ip) ?? []).filter((t) => t > window10Min);
  if (timestamps.length >= 8) {
    contactRateMap.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  contactRateMap.set(ip, timestamps);
  return true;
}

/** Test helper: clear in-memory rate limits. */
export function __resetRateLimits() {
  chatRateMap.clear();
  contactRateMap.clear();
}

function parseBody(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === "object" && !Array.isArray(raw)) return raw as Record<string, unknown>;
  if (typeof raw === "string" && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") return parsed as Record<string, unknown>;
    } catch {
      /* fallthrough */
    }
  }
  return {};
}

/* ------------------------------------------------------------------ */
/* POST /api/chat                                                      */
/* ------------------------------------------------------------------ */

export async function handleChat(rawBody: unknown, clientIp: string): Promise<ApiResult> {
  try {
    const body = parseBody(rawBody);

    if (typeof body._hp === "string" && body._hp.trim().length > 0) {
      return { status: 400, body: { error: "Invalid request." } };
    }

    const rawMessages = body.messages;
    if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
      return { status: 400, body: { error: "Please enter a message to continue." } };
    }
    if (rawMessages.length > MAX_CHAT_HISTORY_TURNS) {
      return { status: 400, body: { error: "Conversation history limit exceeded. Please start a fresh chat." } };
    }

    const validatedMessages: ChatTurn[] = [];
    for (const item of rawMessages) {
      if (!item || typeof item !== "object") {
        return { status: 400, body: { error: "Invalid message format." } };
      }
      const role = (item as Record<string, unknown>).role;
      const text = (item as Record<string, unknown>).text;
      if (role !== "user" && role !== "model") {
        return { status: 400, body: { error: "Invalid message role." } };
      }
      const maxLen = role === "user" ? MAX_USER_MESSAGE_LENGTH : MAX_MODEL_MESSAGE_LENGTH;
      if (!isNonEmptyString(text, maxLen)) {
        return {
          status: 400,
          body: {
            error:
              role === "user"
                ? `Messages must be between 1 and ${MAX_USER_MESSAGE_LENGTH} characters.`
                : "Invalid conversation history content.",
          },
        };
      }
      validatedMessages.push({ role, text: text.trim() });
    }

    // Gemini requires the conversation to start with a user turn.
    while (validatedMessages.length && validatedMessages[0].role !== "user") validatedMessages.shift();

    const latestTurn = validatedMessages[validatedMessages.length - 1];
    if (!latestTurn || latestTurn.role !== "user") {
      return { status: 400, body: { error: "The latest message must be from the user." } };
    }

    const rateResult = checkChatRateLimit(clientIp, latestTurn.text);
    if (!rateResult.allowed) {
      return { status: 429, body: { error: rateResult.reason } };
    }

    const preferred: ChatLang | null = body.lang === "kn" ? "kn" : body.lang === "en" ? "en" : null;
    const language = resolveReplyLanguage(latestTurn.text, preferred);

    try {
      const ai = await generateGeoAxisChatReply(validatedMessages, language);
      return {
        status: 200,
        body: {
          reply: ai.reply,
          startLead: ai.startLead || detectLeadIntent(latestTurn.text),
          offerDirectContact: ai.offerDirectContact,
          language,
          source: "ai",
        },
      };
    } catch (error) {
      if (error instanceof ChatConfigError) {
        // Expected when GEMINI_API_KEY is not set: answer from the built-in FAQ.
      } else if (error instanceof ChatTimeoutError || error instanceof ChatUpstreamError) {
        console.error("[Chat API] Gemini unavailable, using FAQ fallback:", error.message);
      } else {
        console.error("[Chat API] Unexpected Gemini error, using FAQ fallback:", error);
      }
      const faq = answerFaq(latestTurn.text, language);
      return {
        status: 200,
        body: {
          reply: faq.reply,
          startLead: faq.startLead,
          offerDirectContact: faq.offerDirectContact,
          language: faq.language,
          source: "faq",
        },
      };
    }
  } catch (error) {
    console.error("[Chat API] Unexpected error:", error);
    return {
      status: 500,
      body: { error: "Something went wrong while contacting the assistant. Please try again or reach our team directly." },
    };
  }
}

/* ------------------------------------------------------------------ */
/* POST /api/contact  (legacy fallback, not called by the site: FormSubmit
   blocks server-side requests via Cloudflare, so the browser posts directly
   in src/lib/sendEnquiry.ts)                                          */
/* ------------------------------------------------------------------ */

const SOURCE_LABELS: Record<string, string> = {
  chatbot: "Website Chatbot",
  "GeoAxis AI Assistant": "Website Chatbot",
};

export async function handleContact(rawBody: unknown, clientIp: string): Promise<ApiResult> {
  const genericError = "Unable to send your request. Please try again or contact us directly.";
  try {
    const body = parseBody(rawBody);

    if (typeof body._hp === "string" && body._hp.trim().length > 0) {
      return { status: 400, body: { error: "Invalid request." } };
    }

    if (!checkContactRateLimit(clientIp)) {
      return {
        status: 429,
        body: { error: "Too many enquiries submitted recently. Please wait a few minutes or call us directly." },
      };
    }

    const { name, phone, email, service, message, location, landArea, source } = body;

    if (
      !isNonEmptyString(name, 120) ||
      !isNonEmptyString(phone, 30) ||
      !isNonEmptyString(service, 120) ||
      !isNonEmptyString(message, 2000)
    ) {
      return { status: 400, body: { error: "Please complete all required fields." } };
    }

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = typeof email === "string" ? email.trim() : "";
    const cleanService = service.trim();
    const cleanLocation = typeof location === "string" ? location.trim().slice(0, 200) : "";
    const cleanLandArea = typeof landArea === "string" ? landArea.trim().slice(0, 120) : "";
    const cleanMessage = message.trim();
    const cleanSource = (typeof source === "string" && SOURCE_LABELS[source]) || "Website Contact Form";

    const phoneRegex = /^(?:\+?91|0)?[6789]\d{9}$/;
    if (!phoneRegex.test(cleanPhone.replace(/[\s()-]+/g, ""))) {
      return { status: 400, body: { error: "Please enter a valid 10-digit Indian mobile number." } };
    }

    if (cleanEmail) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(cleanEmail) || cleanEmail.length > 200) {
        return { status: 400, body: { error: "Please enter a valid email address." } };
      }
    }

    const originHeader = process.env.APP_URL || "https://www.geoaxissurveys.in";
    const refererHeader = originHeader.endsWith("/") ? originHeader : `${originHeader}/`;

    const emailPayload: Record<string, string> = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail || "Not provided",
      service_requested: cleanService,
      site_location: cleanLocation || "Not specified",
      message: cleanMessage,
      enquiry_source: cleanSource,
      _subject:
        cleanSource === "Website Chatbot"
          ? `New Chatbot Lead from ${cleanName} — GeoAxis Surveys`
          : `New Survey Enquiry from ${cleanName} — GeoAxis Surveys`,
      _template: "table",
      _captcha: "false",
    };
    if (cleanLandArea) emailPayload.land_area = cleanLandArea;

    const emailResponse = await fetch(`https://formsubmit.co/ajax/e28d7727c801f94b2663b09f8e927a30`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: originHeader,
        Referer: refererHeader,
      },
      body: JSON.stringify(emailPayload),
    });

    const responseText = await emailResponse.text();

    if (!emailResponse.ok) {
      console.error(`[Contact API] Upstream error status: ${emailResponse.status}`);
      return { status: 502, body: { error: genericError } };
    }

    let parsed: { success?: boolean | string; message?: string } | null = null;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      parsed = null;
    }

    if (parsed && (parsed.success === false || parsed.success === "false")) {
      const msg = parsed.message || "";
      if (!msg.toLowerCase().includes("activation")) {
        console.error(`[Contact API] Upstream rejected payload: ${msg}`);
        return { status: 502, body: { error: genericError } };
      }
    }

    return { status: 200, body: { success: true } };
  } catch (error) {
    console.error("[Contact API] Submission failure:", error);
    return { status: 500, body: { error: genericError } };
  }
}
