/**
 * Sends website enquiries straight from the visitor's browser to FormSubmit's
 * AJAX endpoint. FormSubmit sits behind Cloudflare, which challenges
 * server/datacenter requests (Vercel functions get a 403 "Just a moment..."),
 * so the email must be posted from the browser, which FormSubmit allows via CORS.
 */
import { BRAND_INFO } from "../data/siteData";

export const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/e28d7727c801f94b2663b09f8e927a30`;

export type EnquirySource = "Website Chatbot" | "Website Contact Form";

export interface EnquiryInput {
  name: string;
  phone: string;
  email?: string;
  service: string;
  location?: string;
  landArea?: string;
  message: string;
  source: EnquirySource;
  /** Honeypot value; non-empty means a bot filled it. */
  honeypot?: string;
}

export interface EnquiryResult {
  ok: boolean;
  error?: string;
}

const THROTTLE_KEY = "gx_enquiry_times";
const THROTTLE_WINDOW_MS = 10 * 60 * 1000;
const THROTTLE_MAX = 5;
const MIN_GAP_MS = 5 * 1000;
let memoryTimes: number[] = [];

function readTimes(): number[] {
  try {
    const raw = window.localStorage.getItem(THROTTLE_KEY);
    const arr = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(arr) ? arr.filter((n): n is number => typeof n === "number") : [];
  } catch {
    return memoryTimes;
  }
}

function writeTimes(times: number[]) {
  memoryTimes = times;
  try {
    window.localStorage.setItem(THROTTLE_KEY, JSON.stringify(times));
  } catch {
    /* storage unavailable: memory fallback is enough */
  }
}

function throttled(now: number): boolean {
  const recent = readTimes().filter((t) => now - t < THROTTLE_WINDOW_MS);
  if (recent.length >= THROTTLE_MAX) return true;
  const last = recent[recent.length - 1];
  return last !== undefined && now - last < MIN_GAP_MS;
}

const PHONE_RE = /^(?:\+?91|0)?[6789]\d{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendEnquiry(input: EnquiryInput): Promise<EnquiryResult> {
  const genericError = "Unable to send your request. Please try again, or reach us on WhatsApp.";

  // Bot filled the hidden field: pretend success, send nothing.
  if (input.honeypot && input.honeypot.trim()) return { ok: true };

  const name = input.name.trim().slice(0, 120);
  const phone = input.phone.trim().slice(0, 30);
  const email = (input.email ?? "").trim().slice(0, 200);
  const service = input.service.trim().slice(0, 120);
  const location = (input.location ?? "").trim().slice(0, 200);
  const landArea = (input.landArea ?? "").trim().slice(0, 120);
  const message = input.message.trim().slice(0, 2000);

  if (!name || !phone || !service || !message) {
    return { ok: false, error: "Please complete all required fields." };
  }
  if (!PHONE_RE.test(phone.replace(/[\s()-]+/g, ""))) {
    return { ok: false, error: "Please enter a valid 10-digit Indian mobile number." };
  }
  if (email && !EMAIL_RE.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const now = Date.now();
  if (throttled(now)) {
    return {
      ok: false,
      error: "Too many enquiries sent recently. Please wait a few minutes, or reach us on WhatsApp.",
    };
  }

  const payload: Record<string, string> = {
    name,
    phone,
    email: email || "Not provided",
    service_requested: service,
    site_location: location || "Not specified",
    message,
    enquiry_source: input.source,
    _subject:
      input.source === "Website Chatbot"
        ? `New Chatbot Lead from ${name} — GeoAxis Surveys`
        : `New Survey Enquiry from ${name} — GeoAxis Surveys`,
    _template: "table",
    _captcha: "false",
    _honey: "",
  };
  if (landArea) payload.land_area = landArea;
  if (email) payload._replyto = email;

  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => null)) as
      | { success?: boolean | string; message?: string }
      | null;
    const success = data?.success === true || data?.success === "true";
    const activation = typeof data?.message === "string" && /activat/i.test(data.message);
    if (success || activation) {
      writeTimes([...readTimes().filter((t) => now - t < THROTTLE_WINDOW_MS), now]);
      return { ok: true };
    }
    return { ok: false, error: genericError };
  } catch {
    return { ok: false, error: genericError };
  }
}
