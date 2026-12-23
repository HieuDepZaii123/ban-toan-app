import { adaptChat } from "../server/chat/nodeAdapter.ts";
import { healthHandler } from "../server/http/health.ts";

type Req = Parameters<typeof adaptChat>[0];
type Res = Parameters<typeof adaptChat>[1];

export default async function handler(req: Req, res: Res): Promise<void> {
  // Vercel may forward the public path or the destination of the rewrite.
  // Dispatch before adaptChat reads the body. Keep one Lean handler per instance.
  // Health also shares this function to stay within Vercel Hobby's 12-function limit.
  const url = new URL(req.url ?? "/", "http://localhost");
  if (url.pathname === "/api/board-lean" ||
      (url.pathname === "/api/chat" && url.searchParams.get("do") === "board-lean")) {
    const { default: handleBoard } = await import("../server/boardLeanEndpoint.ts");
    return handleBoard(req, res);
  }
  if (url.pathname === "/api/health" ||
      (url.pathname === "/api/chat" && url.searchParams.get("do") === "health")) {
    healthHandler(req, res);
    return;
  }
  return adaptChat(req, res);
}
