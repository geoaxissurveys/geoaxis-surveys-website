/**
 * Shared, dependency-free chatbot knowledge used by BOTH the browser chat widget
 * and the server/serverless chat handler.
 *
 * - Language detection (English vs Kannada script / Kannada-in-English "Kanglish")
 * - Built-in rule-based FAQ answers drawn from src/data/siteData.ts
 *   (used when GEMINI_API_KEY is missing or Gemini fails)
 * - Deterministic step-by-step lead capture (name → phone → location → survey type → land size)
 *
 * Rules: never invent prices, never mention taxes, quotes are given after site details.
 */
import { BRAND_INFO, CORE_SERVICES_CATALOG } from "../data/siteData.js";

export type ChatLang = "en" | "kn";

export interface ChatLeadSummary {
  name?: string;
  phone?: string;
  email?: string;
  location?: string;
  landArea?: string;
  service?: string;
  requirements?: string;
}

/* ------------------------------------------------------------------ */
/* Language detection                                                  */
/* ------------------------------------------------------------------ */

const KANNADA_SCRIPT = /[\u0C80-\u0CFF]/;

// Common Kannada words typed in Latin script ("Kanglish"). Kept to words that are
// not ordinary English words, so English messages are not misdetected.
const KANGLISH_WORDS = [
  "beku", "bekku", "beda", "bekagide", "bekittu", "eshtu", "estu", "yeshtu", "yelli", "elli",
  "yenu", "enu", "yenri", "enri", "hege", "hegey", "yaake", "yake", "yaavaga", "yavaga",
  "yaaru", "yaru", "madbeku", "maadbeku", "madbekku", "maadi", "madi", "madtira", "maadtira",
  "madthira", "maadthira", "madthini", "maadteera", "madtiri", "nimma", "nimdu", "nimge",
  "nimage", "nanage", "nange", "nanna", "namma", "nam", "nandu", "idhe", "ide", "idya",
  "idiya", "illa", "ilva", "haudu", "howdu", "houdu", "agutte", "aagutte", "aguthe",
  "aagatte", "agatte", "bele", "kodi", "kodthira", "kodtira", "helu", "heli", "helthira",
  "jaaga", "jaga", "bhoomi", "jameenu", "jamin", "jameen", "ondu", "yavdu", "yavudu",
  "banni", "barthira", "bartira", "namaskara", "namaskaara", "kelsa", "kelasa", "gottilla",
  "sigutte", "sigatte", "swalpa", "tumba", "chennagide", "olle", "alathe", "alate",
  "alatha", "alteya", "aldu", "saku", "saku", "naale", "ivattu", "iwattu", "dayavittu",
  "dhanyavada", "dhanyavadagalu", "thanks-ri", "guntu", "gunte", "ekre", "yekre",
  "sarvey", "maadsbeku", "madsbeku", "madskodi", "maadskodi", "madkodi", "maadkodi",
  "hogbeku", "barbeku", "kalsi", "kalisi", "nodi", "nodbeku", "gothu", "ella",
  "yella", "adre", "aadre", "matte", "mathe", "ansutte", "bekadre", "aste", "ashte",
];
const KANGLISH_SET = new Set(KANGLISH_WORDS);

const ENGLISH_HINT_WORDS = new Set([
  "the", "what", "which", "how", "need", "want", "please", "do", "does", "you", "your",
  "is", "are", "can", "provide", "services", "service", "price", "cost", "quote",
  "quotation", "where", "when", "much", "i", "my", "for", "and", "with", "about", "hello",
]);

function wordsOf(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0C80-\u0CFF\s-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

/** Returns "kn" for Kannada script or Kanglish, "en" for clear English, null if unclear. */
export function detectLanguage(text: string): ChatLang | null {
  if (!text) return null;
  if (KANNADA_SCRIPT.test(text)) return "kn";
  const words = wordsOf(text);
  const kn = words.filter((w) => KANGLISH_SET.has(w)).length;
  const en = words.filter((w) => ENGLISH_HINT_WORDS.has(w)).length;
  if (kn > 0 && kn >= en) return "kn";
  if (en > 0) return "en";
  return null;
}

/** Decide the reply language: the user's own writing wins, then the UI toggle, then English. */
export function resolveReplyLanguage(text: string, preferred?: ChatLang | null): ChatLang {
  return detectLanguage(text) ?? (preferred === "kn" ? "kn" : "en");
}

/* ------------------------------------------------------------------ */
/* Services (from siteData) + Kannada one-liners                       */
/* ------------------------------------------------------------------ */

const SERVICE_KN: Record<string, { name: string; desc: string }> = {
  hadbastu: { name: "ಹದ್ದುಬಸ್ತು", desc: "ಜಮೀನಿನ ಗಡಿ ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ಗಡಿ ನಿಗದಿ ಸರ್ವೆ." },
  "11e-sketch": { name: "11E ಸ್ಕೆಚ್", desc: "ಜಮೀನು ವಿಭಜನೆ ಮತ್ತು ಆಸ್ತಿ ದಾಖಲೆಗಾಗಿ ಸರ್ವೆ ಸ್ಕೆಚ್ ತಯಾರಿಕೆ." },
  "tatkal-podi": { name: "ತತ್ಕಾಲ್ ಪೋಡಿ", desc: "ಜಮೀನು ಉಪವಿಭಜನೆಗೆ ಫೀಲ್ಡ್ ಅಳತೆ ಮತ್ತು ಗಡಿ ಗುರುತು." },
  alienation: { name: "ಅಲಿನೇಷನ್ (ಭೂ ಪರಿವರ್ತನೆ)", desc: "ಭೂ ಪರಿವರ್ತನೆ ಕೆಲಸಕ್ಕೆ ಸೈಟ್ ವಿಸ್ತೀರ್ಣ ಮತ್ತು ಗಡಿ ನಕ್ಷೆ." },
  "topographical-surveys": { name: "ಟೊಪೊಗ್ರಾಫಿಕಲ್ ಸರ್ವೆ", desc: "ಭೂಮಿಯ ಮಟ್ಟ (RL), ರಸ್ತೆ, ಮರ, ಕಟ್ಟಡ, ಚರಂಡಿ ಎಲ್ಲದರ ನಕ್ಷೆ." },
  "marking-staking-out-works": { name: "ಮಾರ್ಕಿಂಗ್ / ಲೇಔಟ್ ಮಾರ್ಕಿಂಗ್", desc: "ಡ್ರಾಯಿಂಗ್ ಪ್ರಕಾರ ಸೈಟ್‌ನಲ್ಲಿ ಪ್ಲಾಟ್ ಮೂಲೆ, ಕಾಲಂ, ಗ್ರಿಡ್ ಗುರುತು." },
  "measured-drawings": { name: "ಮೆಷರ್ಡ್ ಡ್ರಾಯಿಂಗ್ಸ್", desc: "ಈಗಿರುವ ಕಟ್ಟಡವನ್ನು ಅಳೆದು CAD ಡ್ರಾಯಿಂಗ್ ತಯಾರಿಕೆ." },
  "geotechnical-investigation": { name: "ಜಿಯೋಟೆಕ್ನಿಕಲ್ ಸಪೋರ್ಟ್", desc: "ಬೋರ್‌ಹೋಲ್ / ಟ್ರಯಲ್ ಪಿಟ್ ಸ್ಥಳ ಗುರುತು ಮತ್ತು RL ದಾಖಲೆ." },
  "dgps-surveys": { name: "DGPS ಸರ್ವೆ", desc: "GPS ಆಧಾರಿತ ನಿಖರ ಕೋಆರ್ಡಿನೇಟ್ ಮತ್ತು ದೊಡ್ಡ ಪ್ರದೇಶದ ನಕ್ಷೆ." },
  "cadastral-mapping": { name: "ಕ್ಯಾಡಸ್ಟ್ರಲ್ ಮ್ಯಾಪಿಂಗ್", desc: "ಹಲವು ಪ್ಲಾಟ್‌ಗಳ ಗಡಿ ಮತ್ತು ವಿಸ್ತೀರ್ಣ ಪಟ್ಟಿ ಸಹಿತ ನಕ್ಷೆ." },
  "lidar-surveys": { name: "ಲಿಡಾರ್ ಸರ್ವೆ", desc: "ಹೆಚ್ಚು ಸಾಂದ್ರತೆಯ ಪಾಯಿಂಟ್ ಕ್ಲೌಡ್‌ನಿಂದ ಭೂಮೇಲ್ಮೈ ಮಾಡೆಲ್ ಮತ್ತು ಕಾಂಟೂರ್." },
  "alignment-surveys": { name: "ಅಲೈನ್‌ಮೆಂಟ್ ಸರ್ವೆ", desc: "ರಸ್ತೆ, ಪೈಪ್‌ಲೈನ್ ಮಾರ್ಗದ ಸೆಂಟರ್‌ಲೈನ್, L-ಸೆಕ್ಷನ್, X-ಸೆಕ್ಷನ್." },
  "quantity-surveying": { name: "ಕ್ವಾಂಟಿಟಿ ಸರ್ವೆ", desc: "ಮಣ್ಣಿನ ಕಟ್ ಮತ್ತು ಫಿಲ್ ಪ್ರಮಾಣ (ವಾಲ್ಯೂಮ್) ಲೆಕ್ಕಾಚಾರ." },
};

// Keywords (lowercase, Latin + Kannada) that map a message to a catalog service.
const SERVICE_KEYWORDS: Record<string, string[]> = {
  hadbastu: ["hadbastu", "hadbast", "hadubastu", "haddubastu", "boundary", "demarcation", "gadi", "ಹದ್ದುಬಸ್ತು", "ಗಡಿ"],
  "11e-sketch": ["11e", "11 e", "e sketch", "ಸ್ಕೆಚ್"],
  "tatkal-podi": ["tatkal", "podi", "ಪೋಡಿ", "ತತ್ಕಾಲ್", "subdivision"],
  alienation: ["alienation", "conversion", "convert", "dc conversion", "ಪರಿವರ್ತನೆ", "ಅಲಿನೇಷನ್"],
  "topographical-surveys": ["topo", "topographical", "topographic", "contour", "levels", "ಟೊಪೊ", "ಕಾಂಟೂರ್"],
  "marking-staking-out-works": ["marking", "staking", "stake", "setting out", "set out", "layout", "building marking", "column", "ಮಾರ್ಕಿಂಗ್", "ಲೇಔಟ್"],
  "measured-drawings": ["measured drawing", "measured", "as built", "as-built", "existing building", "ಮೆಷರ್ಡ್"],
  "geotechnical-investigation": ["geotech", "geotechnical", "borehole", "bore hole", "trial pit", "soil", "ಬೋರ್"],
  "dgps-surveys": ["dgps", "gps", "gnss", "ಜಿಪಿಎಸ್"],
  "cadastral-mapping": ["cadastral", "multi parcel", "ಕ್ಯಾಡಸ್ಟ್ರಲ್"],
  "lidar-surveys": ["lidar", "point cloud", "ಲಿಡಾರ್"],
  "alignment-surveys": ["alignment", "road survey", "pipeline", "corridor", "l-section", "l section", "ಅಲೈನ್"],
  "quantity-surveying": ["quantity", "earthwork", "cut and fill", "cut fill", "volume", "ಕ್ವಾಂಟಿಟಿ"],
};

export interface ChatServiceOption {
  id: string;
  name: string;
  nameKn: string;
}

export const CHAT_SERVICE_OPTIONS: ChatServiceOption[] = CORE_SERVICES_CATALOG.map((s) => ({
  id: s.id,
  name: s.name,
  nameKn: SERVICE_KN[s.id]?.name ?? s.name,
}));

export function matchService(text: string): (typeof CORE_SERVICES_CATALOG)[number] | null {
  const t = ` ${text.toLowerCase()} `;
  for (const svc of CORE_SERVICES_CATALOG) {
    if (t.includes(svc.name.toLowerCase())) return svc;
  }
  for (const svc of CORE_SERVICES_CATALOG) {
    const kws = SERVICE_KEYWORDS[svc.id] ?? [];
    if (kws.some((k) => t.includes(k))) return svc;
  }
  // numeric pick from a list, e.g. "5"
  const num = text.trim().match(/^(\d{1,2})\.?$/);
  if (num) {
    const idx = Number(num[1]) - 1;
    if (idx >= 0 && idx < CORE_SERVICES_CATALOG.length) return CORE_SERVICES_CATALOG[idx];
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Phone validation                                                    */
/* ------------------------------------------------------------------ */

/** Valid Indian mobile: 10 digits starting 6-9, optional +91 / 91 / 0 prefix. */
export function normalizeIndianPhone(raw: string): string | null {
  const digits = (raw || "").replace(/\D+/g, "");
  let core = digits;
  if (digits.length === 12 && digits.startsWith("91")) core = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) core = digits.slice(1);
  if (!/^[6-9]\d{9}$/.test(core)) return null;
  return `+91 ${core.slice(0, 5)} ${core.slice(5)}`;
}

/* ------------------------------------------------------------------ */
/* Intents                                                             */
/* ------------------------------------------------------------------ */

function has(text: string, patterns: RegExp[]): boolean {
  return patterns.some((p) => p.test(text));
}

const PRICE_PATTERNS = [/\b(price|pricing|cost|costs|charge|charges|rate|rates|fee|fees|budget|how much|eshtu|estu|yeshtu|bele)\b/i, /ಎಷ್ಟು|ಬೆಲೆ|ದರ|ಖರ್ಚು|ಚಾರ್ಜ್/];
const LEAD_PATTERNS = [
  /\b(quote|quotation|estimate|book|booking|schedule|site visit|hire|enquiry|inquiry)\b/i,
  /\b(i|we)\s+(need|want|would like|require)\b/i,
  /\b(beku|bekku|bekagide|madbeku|maadbeku|madsbeku|maadsbeku|madskodi|maadskodi|madkodi|maadkodi|madtira|maadtira|madthira)\b/i,
  /ಬೇಕು|ಬೇಕಾಗಿದೆ|ಮಾಡಿಸ|ಮಾಡಿಕೊಡಿ|ಕೊಟೇಶನ್|ಕೋಟೇಶನ್|ಬುಕ್/,
];
const CONTACT_PATTERNS = [/\b(contact|phone|call|number|whatsapp|email|mail|reach|talk|office|address)\b/i, /ಸಂಪರ್ಕ|ಫೋನ್|ನಂಬರ್|ವಾಟ್ಸಾಪ್|ಇಮೇಲ್|ಕರೆ/];
const AREA_PATTERNS = [/\b(where|location|located|area|areas|cover|coverage|outstation|city|bangalore|bengaluru|yelli|elli|karnataka|district)\b/i, /ಎಲ್ಲಿ|ಸ್ಥಳ|ಬೆಂಗಳೂರು|ಊರು|ಜಿಲ್ಲೆ/];
const SERVICES_PATTERNS = [/\b(services?|what do you do|offer|provide|types?|kinds?|list|yenu|enu)\b/i, /ಸೇವೆ|ಯಾವ ಸರ್ವೆ|ಏನು ಮಾಡ|ಏನೇನು/];
const DELIVERABLE_PATTERNS = [/\b(deliverables?|output|dwg|dxf|pdf|autocad|cad|drawing|format|files?|report)\b/i, /ಡ್ರಾಯಿಂಗ್|ಫೈಲ್|ಏನು ಕೊಡ|ಏನು ಸಿಗ/];
const TIME_PATTERNS = [/\b(how long|time|days|duration|when can|turnaround|timeline|urgent|yaavaga|yavaga|eshtu dina|estu dina)\b/i, /ಎಷ್ಟು ದಿನ|ಯಾವಾಗ|ಸಮಯ/];
const EQUIPMENT_PATTERNS = [/\b(equipment|instrument|total station|leica|machine|accuracy|dgps machine)\b/i, /ಉಪಕರಣ|ಮೆಷಿನ್|ಟೋಟಲ್ ಸ್ಟೇಷನ್/];
const GREETING_PATTERNS = [/^\s*(hi|hii+|hello|hey|namaste|namaskara|namaskaara|good (morning|afternoon|evening)|hai)\b[\s!.]*$/i, /^\s*(ನಮಸ್ಕಾರ|ನಮಸ್ತೆ|ಹಾಯ್|ಹಲೋ)[\s!.]*$/];
const THANKS_PATTERNS = [/\b(thanks|thank you|thx|ok thanks|dhanyavada|dhanyavadagalu)\b/i, /ಧನ್ಯವಾದ/];

/** True when the user is asking to get a survey done / a quotation. */
export function detectLeadIntent(text: string): boolean {
  if (!text) return false;
  if (has(text, LEAD_PATTERNS)) return true;
  // "survey beku", "need survey", "I want marking" etc. already covered; plain service names are not a lead.
  return false;
}

/* ------------------------------------------------------------------ */
/* Rule-based FAQ                                                      */
/* ------------------------------------------------------------------ */

export interface FaqResult {
  reply: string;
  offerDirectContact: boolean;
  startLead: boolean;
  language: ChatLang;
}

const C = {
  phone: BRAND_INFO.phoneDisplay,
  email: BRAND_INFO.email,
};

function servicesList(lang: ChatLang): string {
  return CORE_SERVICES_CATALOG.map((s) =>
    lang === "kn" ? `- ${SERVICE_KN[s.id]?.name ?? s.name}` : `- ${s.name}`
  ).join("\n");
}

function serviceDetail(svc: (typeof CORE_SERVICES_CATALOG)[number], lang: ChatLang): string {
  if (lang === "kn") {
    const kn = SERVICE_KN[svc.id];
    return [
      `${kn?.name ?? svc.name}: ${kn?.desc ?? svc.description}`,
      `ನೀವು ಪಡೆಯುವುದು:\n${svc.deliverables.map((d) => `- ${d}`).join("\n")}`,
      "ಕೊಟೇಶನ್ ಬೇಕಾದರೆ \"ಕೊಟೇಶನ್ ಬೇಕು\" ಎಂದು ಬರೆಯಿರಿ, ನಾನು ವಿವರಗಳನ್ನು ಹಂತ ಹಂತವಾಗಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇನೆ.",
    ].join("\n\n");
  }
  return [
    `${svc.name}: ${svc.description}`,
    `What it includes:\n${svc.scopeHighlights.map((h) => `- ${h}`).join("\n")}`,
    `Deliverables:\n${svc.deliverables.map((d) => `- ${d}`).join("\n")}`,
    "Want a quote for this? Just say \"I need a quote\" and I'll take your site details.",
  ].join("\n\n");
}

export function answerFaq(text: string, preferred?: ChatLang | null): FaqResult {
  const lang = resolveReplyLanguage(text, preferred);
  const kn = lang === "kn";
  const out = (reply: string, offerDirectContact = false, startLead = false): FaqResult => ({
    reply,
    offerDirectContact,
    startLead,
    language: lang,
  });

  const svc = matchService(text);
  const leadIntent = detectLeadIntent(text);
  const priceAsk = has(text, PRICE_PATTERNS);

  if (has(text, GREETING_PATTERNS)) {
    return out(
      kn
        ? "ನಮಸ್ಕಾರ! GeoAxis Surveys ಗೆ ಸ್ವಾಗತ. ನಮ್ಮ ಸರ್ವೆ ಸೇವೆಗಳ ಬಗ್ಗೆ ಕೇಳಿ, ಅಥವಾ ಕೊಟೇಶನ್ ಬೇಕಾದರೆ ಹೇಳಿ."
        : "Hello! Welcome to GeoAxis Surveys. Ask me about our survey services, or tell me if you'd like a quote."
    );
  }

  if (has(text, THANKS_PATTERNS) && text.trim().split(/\s+/).length <= 4) {
    return out(
      kn ? "ಧನ್ಯವಾದಗಳು! ಇನ್ನೇನಾದರೂ ಬೇಕಾದರೆ ಕೇಳಿ." : "You're welcome! Anything else I can help with?",
      true
    );
  }

  // Price questions: never quote numbers.
  if (priceAsk) {
    return out(
      kn
        ? "ನಾವು ಮುಂಚಿತವಾಗಿ ದರ ಹೇಳುವುದಿಲ್ಲ. ಬೆಲೆ ಸೈಟ್ ಸ್ಥಳ, ಜಮೀನಿನ ವಿಸ್ತೀರ್ಣ, ಭೂಮಿಯ ಸ್ಥಿತಿ ಮತ್ತು ಬೇಕಾದ ಡ್ರಾಯಿಂಗ್ ಮೇಲೆ ಅವಲಂಬಿತ. ನಿಮ್ಮ ಸೈಟ್ ವಿವರ ಕೊಟ್ಟರೆ ನಮ್ಮ ತಂಡ ಸರಿಯಾದ ಕೊಟೇಶನ್ ಕೊಡುತ್ತದೆ. ಕೆಲವು ವಿವರಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತೇನೆ."
        : "We don't quote fixed rates upfront. The price depends on the site location, land size, terrain/access and the drawings you need. Share your site details and our team will send an accurate quote. Let me take a few details.",
      false,
      true
    );
  }

  if (leadIntent) {
    return out(
      kn
        ? "ಖಂಡಿತ! ಕೊಟೇಶನ್‌ಗಾಗಿ ಕೆಲವು ವಿವರಗಳನ್ನು ಹಂತ ಹಂತವಾಗಿ ತೆಗೆದುಕೊಳ್ಳುತ್ತೇನೆ."
        : "Sure! I'll take a few site details step by step so our team can prepare your quote.",
      false,
      true
    );
  }

  if (svc) return out(serviceDetail(svc, lang));

  if (has(text, CONTACT_PATTERNS)) {
    return out(
      kn
        ? `ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ:\n- ಫೋನ್ / ವಾಟ್ಸಾಪ್: ${C.phone}\n- ಇಮೇಲ್: ${C.email}\n- ಕಚೇರಿ: ಹೆಬ್ಬಾಳ, ಬೆಂಗಳೂರು`
        : `You can reach GeoAxis Surveys here:\n- Phone / WhatsApp: ${C.phone}\n- Email: ${C.email}\n- Office: Hebbal, Bengaluru`,
      true
    );
  }

  if (has(text, AREA_PATTERNS)) {
    return out(
      kn
        ? "ನಮ್ಮ ಕಚೇರಿ ಹೆಬ್ಬಾಳ, ಬೆಂಗಳೂರಿನಲ್ಲಿದೆ. ಬೆಂಗಳೂರು ಮತ್ತು ಸುತ್ತಮುತ್ತ ಸರ್ವೆ ಮಾಡುತ್ತೇವೆ; ಕರ್ನಾಟಕದ ಹೊರಗಿನ ಸೈಟ್‌ಗಳಿಗೂ ಮುಂಚಿತ ವೇಳಾಪಟ್ಟಿಯಲ್ಲಿ ಬರುತ್ತೇವೆ. ನಿಮ್ಮ ಸೈಟ್ ಎಲ್ಲಿದೆ?"
        : "We're based in Hebbal, Bengaluru and survey across Bengaluru and nearby areas. Outstation sites in Karnataka are taken up on scheduling. Where is your site?"
    );
  }

  if (has(text, TIME_PATTERNS)) {
    return out(
      kn
        ? "ಸಮಯ ಸೈಟ್ ಗಾತ್ರ ಮತ್ತು ಕೆಲಸದ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ನಿಗದಿತ ದಿನಗಳನ್ನು ಮೊದಲೇ ಹೇಳುವುದಿಲ್ಲ. ಸೈಟ್ ವಿವರ ಕೊಟ್ಟರೆ ನಮ್ಮ ತಂಡ ಸಮಯ ಮತ್ತು ಕೊಟೇಶನ್ ಎರಡನ್ನೂ ತಿಳಿಸುತ್ತದೆ."
        : "Timelines depend on the site size and type of work, so we don't promise fixed days upfront. Share your site details and our team will confirm the schedule along with the quote.",
      true
    );
  }

  if (has(text, EQUIPMENT_PATTERNS)) {
    return out(
      kn
        ? "ನಾವು Leica ಟೋಟಲ್ ಸ್ಟೇಷನ್ ಬಳಸಿ ಫೀಲ್ಡ್ ಅಳತೆ ಮಾಡುತ್ತೇವೆ, ಮತ್ತು ಡೇಟಾವನ್ನು ನೇರವಾಗಿ CAD ಡ್ರಾಯಿಂಗ್‌ಗೆ ತರುತ್ತೇವೆ."
        : "We survey with a Leica total station (prism and reflectorless measurement) and process the data straight into CAD drawings."
    );
  }

  if (has(text, DELIVERABLE_PATTERNS)) {
    return out(
      kn
        ? "ನೀವು ಪಡೆಯುವುದು:\n- AutoCAD ಡ್ರಾಯಿಂಗ್ (DWG / DXF)\n- ಸ್ಕೇಲ್ ಮಾಡಿದ PDF ಶೀಟ್‌ಗಳು\n- ಕೋಆರ್ಡಿನೇಟ್ ಮತ್ತು RL ಟೇಬಲ್ (CSV / Excel)\n- ಬೇಕಾದರೆ ಸೈಟ್‌ನಲ್ಲಿ ಗುರುತು ಮತ್ತು ಹಸ್ತಾಂತರ"
        : "Typical deliverables:\n- AutoCAD drawings (DWG / DXF)\n- Scaled PDF sheets\n- Coordinate & RL tables (CSV / Excel)\n- On-site marking and handover where needed"
    );
  }

  if (has(text, SERVICES_PATTERNS) || /\bsurvey\b/i.test(text) || /ಸರ್ವೆ/.test(text)) {
    return out(
      kn
        ? `ನಮ್ಮ ಸರ್ವೆ ಸೇವೆಗಳು:\n${servicesList("kn")}\n\nಯಾವುದರ ಬಗ್ಗೆ ಹೆಚ್ಚು ತಿಳಿಯಬೇಕು?`
        : `Our survey services:\n${servicesList("en")}\n\nWhich one would you like to know more about?`
    );
  }

  return out(
    kn
      ? `ಕ್ಷಮಿಸಿ, ಅದು ನನಗೆ ಸರಿಯಾಗಿ ಅರ್ಥವಾಗಲಿಲ್ಲ. ನಮ್ಮ ಸರ್ವೆ ಸೇವೆಗಳು, ಡ್ರಾಯಿಂಗ್‌ಗಳು ಅಥವಾ ಕೊಟೇಶನ್ ಬಗ್ಗೆ ಕೇಳಿ. ನೇರವಾಗಿ ಮಾತನಾಡಲು ${C.phone} ಗೆ ಕರೆ / ವಾಟ್ಸಾಪ್ ಮಾಡಿ.`
      : `Sorry, I didn't quite get that. Ask me about our survey services, deliverables or how to get a quote. To talk to the team directly, call or WhatsApp ${C.phone}.`,
    true
  );
}

/* ------------------------------------------------------------------ */
/* Lead capture (deterministic, step by step)                          */
/* ------------------------------------------------------------------ */

export type LeadStep = "name" | "phone" | "location" | "service" | "landArea" | "done";

export interface LeadState {
  step: LeadStep;
  data: ChatLeadSummary;
}

export interface LeadTurn {
  state: LeadState;
  reply: string;
  /** Quick-reply chips to show for this step (labels to send as the user's answer). */
  options?: string[];
  error?: boolean;
}

export const LEAD_SKIP_EN = "Skip";
export const LEAD_SKIP_KN = "ಬಿಟ್ಟುಬಿಡಿ";

function serviceOptionLabels(lang: ChatLang): string[] {
  return CHAT_SERVICE_OPTIONS.map((s) => (lang === "kn" ? s.nameKn : s.name));
}

export function leadPrompt(step: LeadStep, lang: ChatLang): { reply: string; options?: string[] } {
  const kn = lang === "kn";
  switch (step) {
    case "name":
      return { reply: kn ? "ಮೊದಲು, ನಿಮ್ಮ ಹೆಸರು ಏನು?" : "First, may I have your name?" };
    case "phone":
      return {
        reply: kn
          ? "ನಿಮ್ಮ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ನಂಬರ್ ಕೊಡಿ (ನಮ್ಮ ತಂಡ ಕರೆ ಮಾಡುತ್ತದೆ)."
          : "Your 10-digit mobile number? Our team will call you on it.",
      };
    case "location":
      return {
        reply: kn
          ? "ಸೈಟ್ ಎಲ್ಲಿದೆ? (ಏರಿಯಾ / ಹಳ್ಳಿ, ತಾಲ್ಲೂಕು ಅಥವಾ ಗೂಗಲ್ ಮ್ಯಾಪ್ ಲಿಂಕ್)"
          : "Where is the site? (area / village, taluk, or a Google Maps link)",
      };
    case "service":
      return {
        reply: kn ? "ಯಾವ ಸರ್ವೆ ಬೇಕು? ಕೆಳಗಿನಿಂದ ಆಯ್ಕೆ ಮಾಡಿ." : "Which survey do you need? Pick one below.",
        options: serviceOptionLabels(lang),
      };
    case "landArea":
      return {
        reply: kn
          ? "ಜಮೀನಿನ ಅಂದಾಜು ವಿಸ್ತೀರ್ಣ? (ಉದಾ: 30x40, 2 ಎಕರೆ, 10 ಗುಂಟೆ). ಗೊತ್ತಿಲ್ಲದಿದ್ದರೆ ಬಿಟ್ಟುಬಿಡಿ."
          : "Approximate land size? (e.g. 30x40, 2 acres, 10 guntas). Optional, you can skip.",
        options: [kn ? LEAD_SKIP_KN : LEAD_SKIP_EN],
      };
    case "done":
      return {
        reply: kn
          ? "ಧನ್ಯವಾದಗಳು! ಕೆಳಗಿನ ಸಾರಾಂಶ ನೋಡಿ. ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಕಳುಹಿಸಿ, ನಮ್ಮ ತಂಡ ಸೈಟ್ ವಿವರ ನೋಡಿ ಕೊಟೇಶನ್ ಕೊಡುತ್ತದೆ."
          : "Thank you! Here's your summary. Send it on WhatsApp and our team will review the site details and share a quote.",
      };
  }
}

export function startLead(lang: ChatLang, seed?: ChatLeadSummary): LeadTurn {
  const state: LeadState = { step: "name", data: { ...(seed ?? {}) } };
  const p = leadPrompt("name", lang);
  return { state, ...p };
}

const NEXT: Record<LeadStep, LeadStep> = {
  name: "phone",
  phone: "location",
  location: "service",
  service: "landArea",
  landArea: "done",
  done: "done",
};

function nextStepFor(state: LeadState, from: LeadStep): LeadStep {
  let s = NEXT[from];
  // skip service step if it was already known (e.g. "I need a topographical survey")
  if (s === "service" && state.data.service) s = NEXT[s];
  return s;
}

/** Advance the lead flow with the user's answer. Validates the phone. */
export function advanceLead(state: LeadState, answer: string, lang: ChatLang): LeadTurn {
  const kn = lang === "kn";
  const a = answer.trim();
  const data = { ...state.data };

  switch (state.step) {
    case "name": {
      const name = a.replace(/^(my name is|i am|i'm|this is|nanna hesaru|nan hesaru|ನನ್ನ ಹೆಸರು)\s*/i, "").trim();
      if (name.length < 2 || name.length > 80 || /\d{5,}/.test(name)) {
        return {
          state,
          reply: kn ? "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ಬರೆಯಿರಿ." : "Please type your name.",
          error: true,
        };
      }
      data.name = name;
      break;
    }
    case "phone": {
      const phone = normalizeIndianPhone(a);
      if (!phone) {
        return {
          state,
          reply: kn
            ? "ಅದು ಸರಿಯಾದ ಮೊಬೈಲ್ ನಂಬರ್ ಅಲ್ಲ. 6, 7, 8 ಅಥವಾ 9 ರಿಂದ ಶುರುವಾಗುವ 10 ಅಂಕಿಯ ನಂಬರ್ ಕೊಡಿ (ಉದಾ: 98765 43210)."
            : "That doesn't look like a valid Indian mobile number. Please enter 10 digits starting with 6, 7, 8 or 9 (e.g. 98765 43210).",
          error: true,
        };
      }
      data.phone = phone;
      break;
    }
    case "location": {
      if (a.length < 2) {
        return { state, reply: leadPrompt("location", lang).reply, error: true };
      }
      data.location = a.slice(0, 200);
      break;
    }
    case "service": {
      const byLabel = CHAT_SERVICE_OPTIONS.find(
        (o) => o.name.toLowerCase() === a.toLowerCase() || o.nameKn === a
      );
      const svc = byLabel
        ? CORE_SERVICES_CATALOG.find((s) => s.id === byLabel.id) ?? null
        : matchService(a);
      if (!svc) {
        const p = leadPrompt("service", lang);
        return {
          state,
          reply: kn
            ? "ಪಟ್ಟಿಯಲ್ಲಿರುವ ಒಂದು ಸರ್ವೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ."
            : "Please pick one of the survey types from the list.",
          options: p.options,
          error: true,
        };
      }
      data.service = svc.name;
      break;
    }
    case "landArea": {
      const skip = /^(skip|no|na|n\/a|not sure|don'?t know|dont know|gottilla|illa|ಬಿಟ್ಟುಬಿಡಿ|ಗೊತ್ತಿಲ್ಲ|ಇಲ್ಲ)$/i.test(a);
      if (!skip && a) data.landArea = a.slice(0, 120);
      break;
    }
    case "done":
      return { state, reply: leadPrompt("done", lang).reply };
  }

  const nextState: LeadState = { step: nextStepFor({ ...state, data }, state.step), data };
  const p = leadPrompt(nextState.step, lang);
  return { state: nextState, ...p };
}

/** Human readable summary used for WhatsApp and the email lead. */
export function leadSummaryText(data: ChatLeadSummary): string {
  return [
    "Hello GeoAxis Surveys, I'd like a survey quote.",
    `Name: ${data.name ?? ""}`,
    `Phone: ${data.phone ?? ""}`,
    `Site location: ${data.location ?? ""}`,
    `Survey type: ${data.service ?? ""}`,
    `Land size: ${data.landArea || "Not specified"}`,
    "(Sent from the website chatbot)",
  ].join("\n");
}

export function leadWhatsAppUrl(data: ChatLeadSummary): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(leadSummaryText(data))}`;
}

/** Lead fields for sendEnquiry (also matches the legacy /api/contact body). */
export function leadContactPayload(data: ChatLeadSummary, hp = "") {
  return {
    name: data.name ?? "",
    phone: data.phone ?? "",
    email: data.email ?? "",
    service: data.service ?? "Land Survey Enquiry",
    location: data.location ?? "",
    landArea: data.landArea ?? "",
    message: leadSummaryText(data),
    source: "chatbot",
    _hp: hp,
  };
}
