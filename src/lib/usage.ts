/**
 * Đếm lượt dùng ẩn danh (server/usage/usage.ts). Chỉ gửi loại sự kiện, đoạn đầu đường dẫn, tên tính năng,
 * gói, kỳ, cách trả và mức «sẵn sàng trả». Không gửi chữ người dùng gõ, điểm, đáp án hay mã gói.
 *
 * Không gửi gì khi: người dùng tắt ở trang Chính sách, trình duyệt bật Do Not Track hoặc Global Privacy
 * Control, hoặc đang chạy dev/test.
 */
import type { TierId } from "../premium/tiers.ts";

export const USAGE_OFF_KEY = "ban-toan-usage-off";
const SESSION_KEY = "ban-toan-usage-session";

export type UsageFeature =
  | "exam" | "exam-print" | "review" | "study-pack" | "tutor" | "tutor-full" | "photo" | "check" | "classroom" | "assignment" | "lesson" | "practice" | "faded" | "mix" | "cards" | "path";

export type UsageEvent =
  | { event: "visit"; path: string }
  | { event: "feature"; feature: UsageFeature; tier?: TierId | "free" }
  | { event: "plan_view"; tier?: TierId | "free" }
  | { event: "plan_pick"; tier: TierId; plan: "month" | "year" }
  | { event: "plan_interest"; tier: TierId }
  | { event: "checkout"; tier: TierId; plan: "month" | "year"; method: "wallet" | "qr" | "bank" | "crypto" }
  | { event: "wtp"; amount: number };

type Sink = (events: Record<string, unknown>[]) => void;

let sink: Sink | null = null;
let queue: Record<string, unknown>[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let sent = 0;
const MAX_PER_PAGE_LOAD = 200;

/** Chỉ cho test: thay chỗ gửi, và bật đếm dù đang chạy test. */
export function setUsageSinkForTest(next: Sink | null): void {
  sink = next;
  queue = [];
  sent = 0;
}

export function usageOff(): boolean {
  try {
    if (localStorage.getItem(USAGE_OFF_KEY) === "1") return true;
  } catch {
    return true;
  }
  const nav = typeof navigator === "undefined" ? undefined : (navigator as Navigator & { globalPrivacyControl?: boolean });
  return nav?.doNotTrack === "1" || nav?.globalPrivacyControl === true;
}

export function setUsageOff(off: boolean): void {
  try {
    if (off) localStorage.setItem(USAGE_OFF_KEY, "1");
    else localStorage.removeItem(USAGE_OFF_KEY);
  } catch {
    /* storage blocked: usageOff() already reads that as off */
  }
  if (off) queue = [];
}

function session(): string {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved && /^[A-Za-z0-9_-]{8,32}$/.test(saved)) return saved;
    const bytes = crypto.getRandomValues(new Uint8Array(12));
    const fresh = Array.from(bytes, (byte) => byte.toString(36).padStart(2, "0")).join("").slice(0, 20);
    sessionStorage.setItem(SESSION_KEY, fresh);
    return fresh;
  } catch {
    return "";
  }
}

function lang(): string {
  const value = typeof document === "undefined" ? "" : document.documentElement.lang.slice(0, 2);
  return ["vi", "en", "fr", "ja"].includes(value) ? value : "vi";
}

function send(events: Record<string, unknown>[]): void {
  if (sink) return sink(events);
  const body = JSON.stringify({ events });
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function"
      && navigator.sendBeacon("/api/usage", new Blob([body], { type: "application/json" }))) return;
    void fetch("/api/usage", {
      method: "POST", body, keepalive: true, credentials: "omit",
      headers: { "content-type": "application/json" },
    }).catch(() => undefined);
  } catch {
    /* counting must never break the page */
  }
}

function flush(): void {
  if (timer) clearTimeout(timer);
  timer = null;
  while (queue.length > 0) send(queue.splice(0, 20));
}

let listening = false;

export function track(item: UsageEvent): void {
  if (!sink && !import.meta.env.PROD) return;
  if (usageOff() || sent >= MAX_PER_PAGE_LOAD) return;
  sent += 1;
  const id = session();
  queue.push({ ...item, ...(id ? { session: id } : {}), lang: lang() });
  if (sink) return flush();
  if (!listening && typeof window !== "undefined") {
    listening = true;
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") flush();
    });
  }
  if (queue.length >= 20) return flush();
  timer ??= setTimeout(flush, 4000);
}

/** Chỉ đoạn đầu: /t/ham-so thành /t, để không gửi mã bài hay tham số. */
export function trackVisit(path: string): void {
  const head = path.split(/[?#]/)[0]!.split("/")[1] ?? "";
  track({ event: "visit", path: `/${head}` });
}
