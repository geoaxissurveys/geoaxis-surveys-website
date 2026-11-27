import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import {
  ChatConfigError,
  ChatTimeoutError,
  ChatUpstreamError,
  generateGeoAxisChatReply,
  type ChatTurn,
} from "./server/geoAxisChat";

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

function getClientIp(req: express.Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim().length > 0) {
    return forwarded.split(",")[0].trim().slice(0, 64);
  }
  return (req.socket?.remoteAddress || "unknown").slice(0, 64);
}

function pruneMapIfLarge<T>(map: Map<string, T>, maxSize = 2000) {
  if (map.size > maxSize) {
    const firstKey = map.keys().next().value;
    if (firstKey !== undefined) {
      map.delete(firstKey);
    }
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
    return {
      allowed: false,
      reason: "You are sending messages too quickly. Please wait a few seconds and try again.",
    };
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

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "64kb" }));

  // API Route for GeoAxis AI Assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const body = req.body ?? {};

      // Basic spam honeypot field — must remain empty
      if (typeof body._hp === "string" && body._hp.trim().length > 0) {
        return res.status(400).json({ error: "Invalid request." });
      }

      const rawMessages = body.messages;
      if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
        return res.status(400).json({ error: "Please enter a message to continue." });
      }

      if (rawMessages.length > MAX_CHAT_HISTORY_TURNS) {
        return res.status(400).json({
          error: "Conversation history limit exceeded. Please start a fresh chat.",
        });
      }

      const validatedMessages: ChatTurn[] = [];
      for (const item of rawMessages) {
        if (!item || typeof item !== "object") {
          return res.status(400).json({ error: "Invalid message format." });
        }
        const role = (item as Record<string, unknown>).role;
        const text = (item as Record<string, unknown>).text;

        if (role !== "user" && role !== "model") {
          return res.status(400).json({ error: "Invalid message role." });
        }

        const maxLen = role === "user" ? MAX_USER_MESSAGE_LENGTH : MAX_MODEL_MESSAGE_LENGTH;
        if (!isNonEmptyString(text, maxLen)) {
          return res.status(400).json({
            error:
              role === "user"
                ? `Messages must be between 1 and ${MAX_USER_MESSAGE_LENGTH} characters.`
                : "Invalid conversation history content.",
          });
        }

        validatedMessages.push({ role, text: text.trim() });
      }

      const latestTurn = validatedMessages[validatedMessages.length - 1];
      if (latestTurn.role !== "user") {
        return res.status(400).json({ error: "The latest message must be from the user." });
      }

      const clientIp = getClientIp(req);
      const rateResult = checkChatRateLimit(clientIp, latestTurn.text);
      if (!rateResult.allowed) {
        return res.status(429).json({ error: rateResult.reason });
      }

      const aiResult = await generateGeoAxisChatReply(validatedMessages);
      return res.status(200).json(aiResult);
    } catch (error: unknown) {
      if (error instanceof ChatConfigError) {
        console.error("[Chat API] Configuration error:", error.message);
        return res.status(503).json({
          error:
            "GeoAxis AI Assistant is temporarily unavailable while AI service configuration is being completed. You can reach our team directly via phone, WhatsApp, or email.",
        });
      }

      if (error instanceof ChatTimeoutError) {
        console.error("[Chat API] Timeout error:", error.message);
        return res.status(504).json({
          error:
            "The assistant took too long to respond. Please retry your message or reach us directly via phone or WhatsApp.",
        });
      }

      if (error instanceof ChatUpstreamError) {
        console.error(`[Chat API] Upstream error (${error.statusCode}):`, error.message);
        return res.status(error.statusCode).json({
          error: error.message,
        });
      }

      console.error("[Chat API] Unexpected error:", error);
      return res.status(500).json({
        error:
          "Something went wrong while contacting the assistant. Please try again or reach our team directly.",
      });
    }
  });

  // API Route for Contact Form & Chatbot Confirmed Enquiry Submission
  app.post("/api/contact", async (req, res) => {
    try {
      const body = req.body ?? {};

      // Basic spam honeypot check
      if (typeof body._hp === "string" && body._hp.trim().length > 0) {
        return res.status(400).json({ error: "Invalid request." });
      }

      const clientIp = getClientIp(req);
      if (!checkContactRateLimit(clientIp)) {
        return res.status(429).json({
          error: "Too many enquiries submitted recently. Please wait a few minutes or call us directly.",
        });
      }

      const { name, phone, email, service, message, location, landArea, source } = body;

      if (
        !isNonEmptyString(name, 120) ||
        !isNonEmptyString(phone, 30) ||
        !isNonEmptyString(service, 120) ||
        !isNonEmptyString(message, 2000)
      ) {
        return res.status(400).json({ error: "Please complete all required fields." });
      }

      const cleanName = name.trim();
      const cleanPhone = phone.trim();
      const cleanEmail = typeof email === "string" ? email.trim() : "";
      const cleanService = service.trim();
      const cleanLocation = typeof location === "string" ? location.trim().slice(0, 200) : "";
      const cleanLandArea = typeof landArea === "string" ? landArea.trim().slice(0, 120) : "";
      const cleanMessage = message.trim();
      const cleanSource =
        source === "GeoAxis AI Assistant" ? "GeoAxis AI Assistant" : "Website Contact Form";

      const phoneRegex = /^(?:\+?91[-\s]?)?[6789]\d{9}$/;
      if (!phoneRegex.test(cleanPhone.replace(/[\s()-]+/g, ""))) {
        return res.status(400).json({ error: "Please enter a valid 10-digit Indian mobile number." });
      }

      if (cleanEmail) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(cleanEmail) || cleanEmail.length > 200) {
          return res.status(400).json({ error: "Please enter a valid email address." });
        }
      }

      const originHeader = process.env.APP_URL || "https://geoaxissurveys.in";
      const refererHeader = originHeader.endsWith("/") ? originHeader : `${originHeader}/`;

      const emailPayload: Record<string, string> = {
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail || "Not provided",
        service_requested: cleanService,
        site_location: cleanLocation || "Not specified",
        message: cleanMessage,
        enquiry_source: cleanSource,
        _subject: `New Survey Enquiry from ${cleanName} — GeoAxis Surveys`,
      };

      if (cleanLandArea) {
        emailPayload.land_area = cleanLandArea;
      }

      const emailResponse = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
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
        return res.status(502).json({
          error: "Unable to send your request. Please try again or contact us directly.",
        });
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
          return res.status(502).json({
            error: "Unable to send your request. Please try again or contact us directly.",
          });
        }
      }

      return res.status(200).json({ success: true });
    } catch (error) {
      console.error("[Contact API] Submission failure:", error);
      return res.status(500).json({
        error: "Unable to send your request. Please try again or contact us directly.",
      });
    }
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`GeoAxis Surveys server running on http://localhost:${PORT}`);
  });
}

startServer();
