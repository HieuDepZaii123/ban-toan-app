import type { IncomingMessage, ServerResponse } from "node:http";

const BODY = JSON.stringify({ status: "ok", service: "ban-toan" });

/** Minimal liveness probe: no database, environment or configuration details. */
export function healthHandler(req: IncomingMessage, res: ServerResponse): void {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "DENY",
  };
  const method = req.method ?? "GET";
  if (method !== "GET" && method !== "HEAD") {
    res.writeHead(405, { ...headers, Allow: "GET, HEAD" });
    res.end(JSON.stringify({ error: "method_not_allowed" }));
    return;
  }
  res.writeHead(200, { ...headers, "Content-Length": Buffer.byteLength(BODY) });
  res.end(method === "HEAD" ? undefined : BODY);
}
