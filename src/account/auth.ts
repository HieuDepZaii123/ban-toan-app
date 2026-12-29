/**
 * Đăng nhập bằng email một lần qua Supabase Auth. URL và khóa anon (công khai) lấy từ /api/account?action=config,
 * nên không cần thêm biến VITE_ nào. SDK chỉ tải khi mở trang Tài khoản.
 */
import type { Session, SupabaseClient } from "@supabase/supabase-js";

let client: Promise<SupabaseClient | null> | null = null;

export function authClient(): Promise<SupabaseClient | null> {
  client ??= fetch("/api/account?action=config", { cache: "no-store", credentials: "omit" })
    .then((res) => (res.ok ? res.json() : { ready: false }))
    .then(async (config: { ready?: boolean; url?: string; anonKey?: string }) => {
      if (!config.ready || !config.url || !config.anonKey) return null;
      const { createClient } = await import("@supabase/supabase-js");
      return createClient(config.url, config.anonKey, {
        auth: { flowType: "pkce", detectSessionInUrl: true, persistSession: true, autoRefreshToken: true },
      });
    })
    .catch(() => null);
  return client;
}

/** Chỉ cho test. */
export function resetAuthClientForTest(): void {
  client = null;
}

export type AccountView = {
  signedIn: true;
  email: string | null;
  profile: { role: "student" | "parent" | "teacher" } | null;
  tier: "plus" | "pro" | "premium" | "teacher" | null;
  entitlements: { tier: string; source: string; orderId: string | null; startsAt: number; endsAt: number }[];
};

export async function accountCall(session: Session, action: string, body?: unknown): Promise<{ ok: boolean; status: number; data: Record<string, unknown> }> {
  const res = await fetch(`/api/account${action ? `?action=${encodeURIComponent(action)}` : ""}`, {
    method: body === undefined ? "GET" : "POST",
    cache: "no-store",
    credentials: "omit",
    headers: { authorization: `Bearer ${session.access_token}`, ...(body === undefined ? {} : { "content-type": "application/json" }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  return { ok: res.ok, status: res.status, data };
}
