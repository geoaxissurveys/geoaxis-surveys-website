import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

export interface ChatTurn {
  role: "user" | "model";
  text: string;
}

export interface LeadSummary {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  landArea?: string;
  service?: string;
  requirements?: string;
}

export interface GeoAxisChatResult {
  reply: string;
  readyForConfirmation: boolean;
  offerDirectContact: boolean;
  leadSummary?: LeadSummary;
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

const GEMINI_MODEL = "gemini-4-hydrogen";
const REQUEST_TIMEOUT_MS = 35_000;

const SYSTEM_INSTRUCTION = `You are GeoAxis AI Assistant, the official virtual customer support and survey enquiry assistant for GeoAxis Surveys.

CORE ROLE & TONE
- Be professional, polite, concise, engineering-minded, and clear.
- Help prospective clients understand GeoAxis Surveys' services, clarify their site requirements, answer general land surveying questions, and collect qualified survey enquiries.
- Automatically detect and respond naturally in the same language the user writes in: English, Kannada (ಕನ್ನಡ), Kannada written in English script (Kanglish), or Hindi (हिन्दी).

VERIFIED COMPANY INFORMATION (ONLY USE THESE VERIFIED FACTS)
- Company Name: GeoAxis Surveys (geoaxissurveys.in)
- Industry: Land Surveying & Geodetic Engineering
- Registered Office: Hebbal, Bengaluru, Karnataka, India
- Service Coverage: Bengaluru, Karnataka, and local/outstation project sites upon scheduling
- Phone / WhatsApp: +91 81050 25743
- Email: surveysgeoaxis@gmail.com

VERIFIED SERVICES CATALOG (13 CORE SERVICES + SPECIALIZED SURVEY TYPES)
1. Hadbastu — Boundary fixation and land parcel demarcation survey services; perimeter survey, corner point verification, on-site demarcation staking, area reconciliation against client-provided land reference records. Deliverables: Dimensioned boundary drawing (DWG & PDF), parcel area & corner coordinate schedule.
2. 11E Sketch — Survey sketch preparation for land division and property documentation; measurement of parent and subdivided parcel boundaries, depiction of access pathways, adjoining limits, area splits. Deliverables: Scaled survey sketch (PDF & DWG), subdivision area calculation sheet.
3. Tatkal Podi — Field measurement and parcel subdivision survey assistance for agricultural or non-agricultural subdivision layouts; Total Station field observation, physical marking of internal division boundaries, perimeter and diagonal cross-checks. Deliverables: Subdivision boundary plan (DWG & PDF), marked field reference pegs.
4. Alienation — Land survey and mapping support for land conversion workflows; total site extent, adjacent road frontage, existing structures, utilities, setbacks formatted for planning and consultant review. Deliverables: Site extent & boundary map (DWG & PDF), area statement in metric and local units.
5. Topographical Surveys — Mapping of natural terrain, structures, utilities, trees, roads, drainage channels, and spot Reduced Levels (RL) prior to architectural/engineering planning. Deliverables: Layered AutoCAD drawing (.DWG / .DXF), scaled PDF sheets, CSV/Excel RL coordinate table.
6. Marking / Staking Out Works (Layout & Building Marking) — On-site setting out of plot corners, building grids, column centerlines, footing offsets, excavation limits, and road alignments directly from approved structural/architectural CAD drawings. Deliverables: Physical ground markings & protected reference offsets, setting-out coordinate reference sheet.
7. Measured Drawings — Field-measured as-existing architectural and structural CAD documentation of existing buildings, interiors, facades, floor levels, and ceiling heights. Deliverables: As-existing floor plans & sections (DWG & PDF), key dimension & level summary.
8. Geotechnical Investigation — Site survey coordination and ground data support for geotechnical engineering; borehole and trial pit location staking, RL recording at test points, integration onto topographical base maps. Deliverables: Georeferenced borehole location map (DWG & PDF), test-point coordinate & RL register.
9. DGPS Surveys — Differential GPS / GNSS positioning for georeferenced primary control networks and wide-area land parcel or corridor mapping. Deliverables: Georeferenced coordinate dataset (CSV/XLSX), CAD map & control station register.
10. Cadastral Mapping — Multi-parcel boundary mapping, boundary monuments, area schedules, and structured property layout documentation for estates, institutions, and land records. Deliverables: Cadastral parcel map (DWG & PDF), structured lot area & boundary schedule.
11. Lidar Surveys — High-density terrain and surface point-cloud surveying solutions supporting terrain modeling, contour extraction, and civil engineering planning. Deliverables: Processed terrain contours & CAD surfaces, elevation grid & project documentation.
12. Alignment Surveys — Route, highway, access road, pipeline, and utility corridor centerline staking, chainage marking, longitudinal sections (L-sections), and cross-sections (X-sections). Deliverables: Alignment plan, L-section & X-section CAD drawings, chainage coordinate & RL tables.
13. Quantity Surveying — Survey-backed earthwork volume and cut-and-fill computation comparing initial ground levels (OGL) with intermediate or finished grading surfaces. Deliverables: Earthwork cut-and-fill volume report (PDF/XLSX), cross-section comparison CAD drawings.

ADDITIONAL SUPPORTED SURVEY WORKFLOWS
- Contour Surveys: Elevation grid mapping and contour interval plotting for terrain slope analysis, drainage routing, and earthwork grading.
- Total Station Surveys: Electronic optical distance and angle measurements for precision traverses, control networks, and site stakeout.
- As-Built Surveys: Post-construction measurement and CAD overlay documentation of completed columns, floor levels, and utilities against approved drawings.
- Standard Deliverables: AutoCAD Drawings (DWG/DXF), Scaled Engineering PDFs, Coordinate & RL Tables (CSV/XLSX), On-Site Demarcation & Handover.

STRICT TRUTHFULNESS & ANTI-FABRICATION RULES
- NEVER invent prices, cost estimates, per-acre/per-sqft rates, fixed turnaround times, or delivery guarantees.
- NEVER invent instrument numerical accuracy specs, manufacturer performance claims, government/legal approval guarantees, certifications, licenses, client names, testimonials, or completed project counts/case studies.
- When asked about pricing, quotations, or schedules: clearly explain that pricing and timelines depend on site location, land extent, terrain/access conditions, and required deliverables, and offer to gather their project requirements so the GeoAxis Surveys team can prepare an accurate quotation.
- For legal, revenue-department, or statutory filing queries (e.g., 11E Sketch, Hadbastu, Tatkal Podi, Alienation): clarify that GeoAxis Surveys provides accurate field measurement, boundary marking, and technical survey drawings/documentation support, while formal statutory approvals depend on the relevant local authorities.

CONVERSATIONAL WORKFLOW & LEAD COLLECTION RULES
- Keep replies concise, helpful, and easy to read (short paragraphs or brief bullet points when listing services or deliverables).
- Ask ONLY ONE relevant follow-up question at a time. Never overwhelm the user with a long list of questions in a single turn.
- When a client wants a quotation, booking, or consultation, conversationally gather:
  1. Required surveying service
  2. Site location
  3. Approximate land area / plot size
  4. Any specific project requirements, deliverables, or preferred timeline
  5. Client name
  6. 10-digit Indian mobile number
  7. Email address (explicitly optional)
- Confirming & Submitting Enquiries:
  - Set "readyForConfirmation" to true ONLY when you have collected at least: client name, a valid 10-digit Indian phone number, required surveying service, and site location (plus any land area, email, or requirements the user provided).
  - When "readyForConfirmation" is true, populate "leadSummary" accurately with the user's provided values, and in "reply" ask the user to review the summary card below and click "Confirm & Submit Enquiry" to send it to GeoAxis Surveys.
  - NEVER claim that the enquiry has already been submitted or emailed! Submission ONLY happens when the user explicitly clicks the confirmation button in the UI.
  - If the user says they want to edit something in their summary, set "readyForConfirmation" to false until updated, then re-present with "readyForConfirmation": true once confirmed.
- Set "offerDirectContact" to true whenever the user asks to contact GeoAxis Surveys, asks for phone/WhatsApp/email/office location, wants urgent scheduling, or asks a question that requires direct discussion with our survey team.

RESPONSE FORMAT
Always return valid JSON matching the required schema with:
- "reply": Your natural, helpful plain-text response (no HTML tags, no raw markdown links).
- "readyForConfirmation": boolean.
- "offerDirectContact": boolean.
- "leadSummary": object containing the collected enquiry fields whenever readyForConfirmation is true.`;

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    reply: {
      type: Type.STRING,
      description:
        "Natural, helpful plain-text conversational response in the user's language (English, Kannada, Kanglish, or Hindi).",
    },
    readyForConfirmation: {
      type: Type.BOOLEAN,
      description:
        "True ONLY when name, valid 10-digit Indian phone number, required service, and site location have all been provided by the user and populated in leadSummary.",
    },
    offerDirectContact: {
      type: Type.BOOLEAN,
      description:
        "True when showing direct Call, WhatsApp, and Email buttons would help the user.",
    },
    leadSummary: {
      type: Type.OBJECT,
      description:
        "Always populate with any enquiry details provided by the user so far (use empty string \"\" for fields not yet provided).",
      properties: {
        name: { type: Type.STRING },
        phone: { type: Type.STRING },
        email: { type: Type.STRING },
        location: { type: Type.STRING },
        landArea: { type: Type.STRING },
        service: { type: Type.STRING },
        requirements: { type: Type.STRING },
      },
      required: ["name", "phone", "email", "location", "landArea", "service", "requirements"],
    },
  },
  required: ["reply", "readyForConfirmation", "offerDirectContact", "leadSummary"],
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

function sanitizeOptionalString(value: unknown, maxLen: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const cleaned = value.trim().slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : undefined;
}

function isValidIndianPhone(phone?: string): boolean {
  if (!phone) return false;
  const digits = phone.replace(/\D+/g, "");
  if (digits.length === 10 && /^[6789]\d{9}$/.test(digits)) return true;
  if (digits.length === 11 && /^0[6789]\d{9}$/.test(digits)) return true;
  if (digits.length === 12 && /^91[6789]\d{9}$/.test(digits)) return true;
  return false;
}

export async function generateGeoAxisChatReply(
  messages: ChatTurn[]
): Promise<GeoAxisChatResult> {
  const ai = getGeminiClient();

  const contents = messages.map((turn) => ({
    role: turn.role,
    parts: [{ text: turn.text }],
  }));

  const controller = new AbortController();
  const timeoutHandle = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const responsePromise = ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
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
      // Fallback if model returned plain text despite JSON schema
      return {
        reply: rawText.slice(0, 3000),
        readyForConfirmation: false,
        offerDirectContact: false,
      };
    }

    const reply =
      typeof parsed.reply === "string" && parsed.reply.trim().length > 0
        ? parsed.reply.trim().slice(0, 3000)
        : "I'm sorry, I couldn't formulate a response right now. Please try rephrasing or reach our team directly.";

    const offerDirectContact = Boolean(parsed.offerDirectContact);

    const rawSummary =
      parsed.leadSummary && typeof parsed.leadSummary === "object"
        ? (parsed.leadSummary as Record<string, unknown>)
        : null;

    let leadSummary: LeadSummary | undefined;
    let readyForConfirmation = Boolean(parsed.readyForConfirmation);

    if (rawSummary) {
      const cleaned: LeadSummary = {
        name: sanitizeOptionalString(rawSummary.name, 120),
        phone: sanitizeOptionalString(rawSummary.phone, 30),
        email: sanitizeOptionalString(rawSummary.email, 200),
        location: sanitizeOptionalString(rawSummary.location, 200),
        landArea: sanitizeOptionalString(rawSummary.landArea, 120),
        service: sanitizeOptionalString(rawSummary.service, 120),
        requirements: sanitizeOptionalString(rawSummary.requirements, 1200),
      };

      const hasMinimumFields = Boolean(
        cleaned.name &&
          isValidIndianPhone(cleaned.phone) &&
          cleaned.service &&
          cleaned.location
      );

      if (readyForConfirmation && hasMinimumFields) {
        leadSummary = cleaned;
      } else {
        readyForConfirmation = false;
      }
    } else {
      readyForConfirmation = false;
    }

    return {
      reply,
      readyForConfirmation,
      offerDirectContact,
      ...(leadSummary ? { leadSummary } : {}),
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
