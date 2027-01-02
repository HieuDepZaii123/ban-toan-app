import { adaptBlog } from "../server/blogEndpoint.ts";
import { adaptChat } from "../server/chat/nodeAdapter.ts";
import { healthHandler } from "../server/http/health.ts";
import { keepaliveHandler } from "../server/http/keepalive.ts";
import { adaptNewsletter, isNewsletter } from "../server/news/newsletter.ts";
import { adaptUsage } from "../server/usageEndpoint.ts";
import { adaptAccount } from "../server/accountEndpoint.ts";
import { adaptLearn } from "../server/learnEndpoint.ts";
import { adaptTrial } from "../server/trialEndpoint.ts";

type Req = Parameters<typeof adaptChat>[0];
type Res = Parameters<typeof adaptChat>[1];

export default async function handler(req: Req, res: Res): Promise<void> {
  // Vercel may forward the public path or the destination of the rewrite.
  // Dispatch before adaptChat reads the body. Keep one Lean handler per instance.
  // Health, the newsletter signup and the Supabase keepalive cron also share this function to stay within Vercel Hobby's 12-function limit.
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
  if (url.pathname === "/api/keepalive" ||
      (url.pathname === "/api/chat" && url.searchParams.get("do") === "keepalive")) {
    return keepaliveHandler(req, res);
  }
  if (isNewsletter(url)) return adaptNewsletter(req, res);
  if (url.pathname === "/api/usage" || url.pathname === "/api/usage/summary" ||
      (url.pathname === "/api/chat" && url.searchParams.get("do") === "usage")) {
    return adaptUsage(req, res);
  }
  if (url.pathname === "/api/learn" ||
      (url.pathname === "/api/chat" && url.searchParams.get("do") === "learn")) {
    return adaptLearn(req, res);
  }
  if (url.pathname === "/api/account" ||
      (url.pathname === "/api/chat" && url.searchParams.get("do") === "account")) {
    return adaptAccount(req, res);
  }
  if (url.pathname === "/api/trial" ||
      (url.pathname === "/api/chat" && url.searchParams.get("do") === "trial")) {
    return adaptTrial(req, res);
  }
  if (url.pathname === "/api/blog" ||
      (url.pathname === "/api/chat" && url.searchParams.get("do") === "blog")) {
    return adaptBlog(req, res);
  }
  return adaptChat(req, res);
}
