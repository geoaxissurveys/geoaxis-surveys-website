// Vercel serverless function: POST /api/chat
import { handleChat } from "../server/apiHandlers.js";
import { vercelPostHandler } from "../server/vercelAdapter.js";

export default vercelPostHandler(handleChat);
