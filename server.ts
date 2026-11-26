import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const TARGET_EMAIL = "surveysgeoaxis@gmail.com";

function isNonEmptyString(val: unknown, maxLen = 2000): val is string {
  return typeof val === "string" && val.trim().length > 0 && val.trim().length <= maxLen;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "64kb" }));

  // API Route for Contact Form Submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, phone, email, service, message, location } = req.body ?? {};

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
      const cleanMessage = message.trim();

      const phoneRegex = /^(?:\+?91[-\s]?)?[6789]\d{9}$/;
      if (!phoneRegex.test(cleanPhone.replace(/\s+/g, ""))) {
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

      const emailResponse = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: originHeader,
          Referer: refererHeader,
        },
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          email: cleanEmail || "Not provided",
          service_requested: cleanService,
          site_location: cleanLocation || "Not specified",
          message: cleanMessage,
          _subject: `New Survey Enquiry from ${cleanName} — GeoAxis Surveys`,
        }),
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
