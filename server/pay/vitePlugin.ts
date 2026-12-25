import type { IncomingMessage, ServerResponse } from "node:http";
import { loadEnv, type Connect, type Plugin } from "vite";
import { adaptChat } from "../chat/nodeAdapter.ts";
import { healthHandler } from "../http/health.ts";
import { adaptNode } from "./nodeAdapter.ts";

type Route = { prefix: string; handle: (req: IncomingMessage, res: ServerResponse) => void | Promise<void> };

const ROUTES: Route[] = [
  { prefix: "/api/chat", handle: adaptChat },
  { prefix: "/api/premium", handle: adaptNode },
  { prefix: "/api/health", handle: healthHandler },
];

/** Đường API nào xử lý `path`, hoặc null nếu không phải API. */
export function routeFor(path: string): Route | null {
  const [pathname, query] = path.split(/\?(.*)/s, 2);
  const target = pathname === "/api/chat" && new URLSearchParams(query).get("do") === "health"
    ? "/api/health" : pathname;
  return ROUTES.find(({ prefix }) => target === prefix
    || (prefix !== "/api/health" && target?.startsWith(prefix + "/"))) ?? null;
}

/**
 * Chép biến từ `.env*` vào `process.env` cho phía server. Vite chỉ đưa `VITE_*` cho trình duyệt,
 * nên thiếu bước này thì khóa AI, ADMIN_TOKEN, BANK_* trong `.env` không tới API khi chạy local.
 * Biến đã đặt trong shell được giữ nguyên, giống thứ tự ưu tiên của Vite.
 */
export function mergeServerEnv(target: NodeJS.ProcessEnv, loaded: Record<string, string>): string[] {
  const added: string[] = [];
  for (const [key, value] of Object.entries(loaded)) {
    if (target[key] !== undefined) continue;
    target[key] = value;
    added.push(key);
  }
  return added;
}

function middleware(): Connect.NextHandleFunction {
  return (req, res, next) => {
    const path = req.url ?? "/";
    const route = routeFor(path);
    if (!route) {
      // A mistyped probe must not see the SPA fallback with status 200.
      if (path.startsWith("/api/health")) {
        res.writeHead(404, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        res.end(JSON.stringify({ error: "not_found" }));
        return;
      }
      next();
      return;
    }
    void Promise.resolve(route.handle(req, res)).catch(next);
  };
}

/** Phục vụ /api/chat (cả chấm bài qua ?do=check), /api/premium và /api/health trên Vite dev và preview. Production dùng các hàm trong `api/`. */
export function payApi(): Plugin {
  return {
    name: "ban-toan-api",
    configResolved(config) {
      if (config.command !== "serve") return;
      mergeServerEnv(process.env, loadEnv(config.mode, config.envDir || config.root, ""));
    },
    configureServer(server) {
      server.middlewares.use(middleware());
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware());
    },
  };
}
