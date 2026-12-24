import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { CORE_SERVICES_CATALOG } from "../src/data/siteData.js";
import type { ChatLang } from "../src/lib/chatKnowledge.js";

const CATALOG_TEXT = CORE_SERVICES_CATALOG.map(
  (s, i) =>
    `${i + 1}. ${s.name}: ${s.description} Includes: ${s.scopeHighlights.join("; ")}. Deliverables: ${s.deliverables.join("; ")}.`
).join("\n");

export interface ChatTurn {
  role: "user" | "model";
  text: string;
}

export interface GeoAxisChatResult {
  reply: string;
  startLead: boolean;
  offerDirectContact: boolean;
}

export class ChatConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ChatConfigError";
  }
}

export class ChatTimeoutError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ChatTimeoutError";
  }
}

export class ChatUpstreamError extends Error {
  statusCode: number;
  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = "ChatUpstreamError";
    this.statusCode = statusCode;
  }
}

const GEMINI_MODEL = process.env.GEMINI_MODEL?.trim() || "gemini-4-hydrogen";
// Keep below the serverless maxDuration (vercel.json) so the FAQ fallback can still answer.
const REQUEST_TIMEOUT_MS = 18_000;

const SYSTEM_INSTRUCTION = `You are GeoAxis AI Assistant, the website assistant for GeoAxis Surveys, a land surveying company in Hebbal, Bengaluru.

TONE & LENGTH
- Friendly, professional, clear. Keep every reply SHORT: 1-4 sentences, or a brief bullet list when listing services or deliverables.
- Ask at most one follow-up question per reply.

LANGUAGE
- Reply in Kannada (Kannada script, simple everyday Kannada) when the user writes in Kannada script OR in Kannada typed in English letters (e.g. "survey beku", "eshtu aagutte", "office yelli ide").
- Otherwise reply in English.
- The server tells you the required reply language for each turn in a line "REPLY_LANGUAGE: ...". Always follow it.
- Service names and file formats (DWG, PDF, RL, DGPS) may stay in English inside Kannada replies.

VERIFIED COMPANY INFORMATION (use only these facts)
- GeoAxis Surveys (geoaxissurveys.in), office in Hebbal, Bengaluru, Karnataka.
- Service area: Bengaluru and nearby areas; outstation sites in Karnataka on scheduling.
- Phone / WhatsApp: +91 81050 25743. Email: surveysgeoaxis@gmail.com.
- Instrument: Leica total station (prism and reflectorless), data processed into CAD.

SERVICES (what each includes → deliverables)
${CATALOG_TEXT}

Standard deliverables: AutoCAD drawings (DWG/DXF), scaled PDF sheets, coordinate & RL tables (CSV/XLSX), on-site marking and handover.

STRICT RULES
- NEVER give prices, rates, per-acre/per-sqft costs, estimates, or fixed timelines. Explain that the quote is prepared after the team reviews the site details (location, land size, terrain/access, deliverables needed).
- NEVER mention or discuss taxes of any kind.
- NEVER invent accuracy figures, certifications, licences, approvals, client names, testimonials or project counts.
- For revenue/statutory work (11E sketch, Hadbastu, Tatkal Podi, Alienation): GeoAxis provides field measurement, boundary marking and technical drawings; formal approvals are by the relevant government authorities.
- Plain text only. No HTML, no markdown links.

QUOTES / LEADS
- Do NOT collect personal details yourself. When the user wants a survey done, a quotation, a site visit or a booking, set "startLead" to true and reply with one short line saying you'll take a few details. The website then collects name, phone, site location, survey type and land size step by step.
- Set "offerDirectContact" to true when the user asks for phone/WhatsApp/email/office, wants urgent help, or needs a direct discussion.

RESPONSE FORMAT
Return JSON: { "reply": string, "startLead": boolean, "offerDirectContact": boolean }.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description: "Short plain-text reply in the required reply language (English or Kannada).",
    },
    startLead: {
      type: Type.BOOLEAN,
      description:
        "True when the user wants a survey, a quotation, a site visit or a booking; the website then collects their details step by step.",
    },
    offerDirectContact: {
      type: Type.BOOLEAN,
      description: "True when showing direct Call, WhatsApp, and Email buttons would help the user.",
    },
  },
  required: ["reply", "startLead", "offerDirectContact"],
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new ChatConfigError(
      "GEMINI_API_KEY is not configured on the server."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

export async function generateGeoAxisChatReply(
  messages: ChatTurn[],
  replyLanguage: ChatLang = "en"
): Promise<GeoAxisChatResult> {
  const ai = getGeminiClient();

  const contents = messages.map((turn) => ({
    role: turn.role,
    parts: [{ text: turn.text }],
  }));

  const languageLine =
    replyLanguage === "kn"
      ? "REPLY_LANGUAGE: Kannada (write in Kannada script)."
      : "REPLY_LANGUAGE: English.";

  const controller = new AbortController();
  const timeoutHandle = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const responsePromise = ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction: `${SYSTEM_INSTRUCTION}\n\n${languageLine}`,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        thinkingConfig: {
          thinkingLevel: ThinkingLevel.LOW,
        },
        abortSignal: controller.signal,
      },
    });

    const timeoutPromise = new Promise<never>((_resolve, reject) => {
      controller.signal.addEventListener("abort", () => {
        reject(new ChatTimeoutError("Gemini API request timed out."));
      });
    });

    const response = await Promise.race([responsePromise, timeoutPromise]);
    const rawText = response.text?.trim();

    if (!rawText) {
      throw new ChatUpstreamError("Received an empty response from the AI service.", 502);
    }

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(rawText) as Record<string, unknown>;
    } catch {
      return { reply: rawText.slice(0, 3000), startLead: false, offerDirectContact: false };
    }

    const reply =
      typeof parsed.reply === "string" && parsed.reply.trim().length > 0
        ? parsed.reply.trim().slice(0, 3000)
        : "";
    if (!reply) {
      throw new ChatUpstreamError("Received an empty reply from the AI service.", 502);
    }

    return {
      reply,
      startLead: Boolean(parsed.startLead),
      offerDirectContact: Boolean(parsed.offerDirectContact),
    };
  } catch (err: unknown) {
    if (
      err instanceof ChatConfigError ||
      err instanceof ChatTimeoutError ||
      err instanceof ChatUpstreamError
    ) {
      throw err;
    }

    const maybeError = err as { status?: number; code?: number; message?: string; name?: string };
    if (maybeError?.name === "AbortError") {
      throw new ChatTimeoutError("Gemini API request timed out.");
    }

    const status = typeof maybeError?.status === "number" ? maybeError.status : 502;
    console.error(`[GeoAxisChat] Upstream Gemini error (status=${status}): ${maybeError?.message || "unknown"}`);
    if (status === 429) {
      throw new ChatUpstreamError(
        "The AI assistant is experiencing high demand right now. Please wait a moment and try again.",
        429
      );
    }

    throw new ChatUpstreamError(
      "Unable to reach the AI assistant right now. Please try again shortly.",
      502
    );
  } finally {
    clearTimeout(timeoutHandle);
  }
}
