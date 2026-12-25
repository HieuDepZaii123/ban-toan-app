import type { SupabaseClient } from "@supabase/supabase-js";
import { deviceId } from "./device.ts";
import { publicSupabase } from "./publicSupabase.ts";

const config = publicSupabase({
  url: import.meta.env.VITE_SUPABASE_URL,
  key: import.meta.env.VITE_SUPABASE_ANON_KEY,
  integrationUrl: import.meta.env.NEXT_PUBLIC_SUPABASE_URL,
  integrationKey: import.meta.env.NEXT_PUBLIC_SUPABASE_KEY,
});

/**
 * Client công khai, chỉ khóa anon; khóa quản trị không được vào bundle này.
 * SDK (~210 KB) chỉ tải ở lần ghi đầu tiên, nên mở trang Đề luyện không phải chờ nó.
 */
let client: Promise<SupabaseClient> | null = null;
function supabase(url: string, anonKey: string): Promise<SupabaseClient> {
  client ??= import("@supabase/supabase-js").then(({ createClient }) => createClient(url, anonKey));
  return client;
}

/** Ghi tiến độ luyện nếu bảng anon cho phép. Lỗi mạng hay lỗi tải SDK không chặn bài. */
export function mirrorDrill(picks: Record<string, number>, index: number): void {
  const id = deviceId();
  if (!config || !id) return;
  supabase(config.url, config.key)
    .then((db) => db.from("ban_toan_drill").upsert({
      device_id: id,
      picks,
      at: index,
      updated_at: new Date().toISOString(),
    }))
    .then(({ error }) => {
      if (error) console.warn("Supabase drill sync failed", error.code);
    })
    .catch(() => console.warn("Supabase drill sync unavailable"));
}
