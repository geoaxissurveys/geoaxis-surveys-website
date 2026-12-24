import "dotenv/config";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { getClientIp, handleChat, handleContact } from "./server/apiHandlers.js";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "64kb" }));

  // Same handlers as the Vercel serverless functions in /api
  app.post("/api/chat", async (req, res) => {
    const result = await handleChat(req.body, getClientIp(req.headers, req.socket?.remoteAddress));
    res.status(result.status).json(result.body);
  });

  app.post("/api/contact", async (req, res) => {
    const result = await handleContact(req.body, getClientIp(req.headers, req.socket?.remoteAddress));
    res.status(result.status).json(result.body);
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
