// Vercel serverless function: POST /api/contact
import { handleContact } from "../server/apiHandlers.js";
import { vercelPostHandler } from "../server/vercelAdapter.js";

export default vercelPostHandler(handleContact);
