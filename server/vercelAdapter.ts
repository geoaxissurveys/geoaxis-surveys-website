import type { IncomingMessage, ServerResponse } from "node:http";
import { getClientIp, type ApiResult } from "./apiHandlers.js";

/** Vercel's Node runtime adds a parsed `body` to the request. */
export type VercelLikeRequest = IncomingMessage & { body?: unknown };

async function readBody(req: VercelLikeRequest): Promise<unknown> {
  if (req.body !== undefined) return req.body;
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = typeof chunk === "string" ? Buffer.from(chunk) : (chunk as Buffer);
    size += buf.length;
    if (size > 64 * 1024) throw new Error("Payload too large");
    chunks.push(buf);
  }
  return Buffer.concat(chunks).toString("utf8");
}

function send(res: ServerResponse, result: ApiResult) {
  res.statusCode = result.status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(result.body));
}

/** Wrap a framework-agnostic handler as a Vercel Node.js serverless function (POST only). */
export function vercelPostHandler(handler: (body: unknown, ip: string) => Promise<ApiResult>) {
  return async function (req: VercelLikeRequest, res: ServerResponse) {
    if (req.method === "OPTIONS") {
      res.statusCode = 204;
      res.setHeader("Allow", "POST, OPTIONS");
      res.end();
      return;
    }
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST, OPTIONS");
      send(res, { status: 405, body: { error: "Method not allowed." } });
      return;
    }
    let body: unknown;
    try {
      body = await readBody(req);
    } catch {
      send(res, { status: 413, body: { error: "Request too large." } });
      return;
    }
    const ip = getClientIp(req.headers, req.socket?.remoteAddress);
    send(res, await handler(body, ip));
  };
}
