import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Contact Form Submission
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, phone, email, service, message } = req.body;

      console.log(`[Contact API] Received request with payload:`, { name, phone, email, service, message });

      // Basic validation
      if (!name || !phone || !service || !message) {
        console.warn(`[Contact API] Validation failed. Missing fields.`);
        return res.status(400).json({ error: "Missing required fields" });
      }

      // We use FormSubmit's AJAX API to securely forward the email
      // This hides the email address and avoids CORS issues from the frontend
      const TARGET_EMAIL = "surveysgeoaxis@gmail.com";
      console.log(`[Contact API] Preparing to send to FormSubmit (${TARGET_EMAIL})...`);
      
      const emailResponse = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Origin": process.env.APP_URL || "https://geoaxissurveys.com",
          "Referer": process.env.APP_URL || "https://geoaxissurveys.com/"
        },
        body: JSON.stringify({
          name: name,
          phone: phone,
          email: email || "No email provided",
          service_requested: service,
          message: message,
          _subject: `New Survey Enquiry from ${name}`,
        })
      });

      console.log(`[Contact API] FormSubmit responded with status: ${emailResponse.status} ${emailResponse.statusText}`);
      
      const responseText = await emailResponse.text();
      console.log(`[Contact API] FormSubmit response body:`, responseText);

      if (!emailResponse.ok) {
        console.error(`[Contact API] FormSubmit returned error status: ${emailResponse.status}`);
        throw new Error(`Failed to forward email: ${emailResponse.status} - ${responseText}`);
      }

      try {
        const responseData = JSON.parse(responseText);
        if (responseData.success === "false" || responseData.success === false) {
           console.warn("[Contact API] FormSubmit returned success: false. Message:", responseData.message);
           // We throw an error if it's a real failure, but if it's an activation message, we log it and proceed.
           if (!responseData.message.includes("Activation")) {
             throw new Error(responseData.message || "FormSubmit rejected the request");
           }
        }
      } catch (e) {
        // If it's not JSON, ignore parsing errors
      }

      console.log(`[Contact API] Request completed successfully.`);
      return res.status(200).json({ success: true, formSubmitStatus: emailResponse.status });
    } catch (error) {
      console.error("[Contact API] Email submission error:", error);
      return res.status(500).json({ error: "Unable to send your request. Please try again or contact us directly." });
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
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
