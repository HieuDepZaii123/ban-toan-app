/**
 * Góp kết quả học ẩn danh để đo hiệu quả học thật (server/learn/learn.ts, bảng learning_events).
 *
 * Mặc định TẮT. Chỉ gửi khi người học tự bật ở bản đồ kiến thức hoặc trang Chính sách. Khi bật, mỗi
 * lần trả lời gửi: mã người học ngẫu nhiên của máy này (không gắn tài khoản, tên hay email), mã kỹ năng,
 * mã câu, đúng/sai, chế độ, điểm luyện tập sau câu đó (làm tròn 5%, tối đa 90 nếu chưa kiểm chứng vận dụng), số ngày kể từ lần làm trước của câu
 * và đây là lần thứ mấy làm kỹ năng này. Không gửi chữ gõ, đáp án đã nhập, lớp hay thời gian trên trang.
 *
 * Không gửi khi trình duyệt bật Do Not Track hoặc Global Privacy Control, hay đang chạy dev/test. Câu chưa
 * gửi được (mất mạng) nằm trong hộp thư đi trên máy và gửi lại lần sau.
 */
import { onLearnRow, type LearnRow } from "./mastery.ts";
import { gapDays } from "./retry.ts";

export const SHARE_KEY = "ban-toan-learn-share";
export const LEARNER_KEY = "ban-toan-learner";
const OUTBOX_KEY = "ban-toan-learn-outbox";
const MAX_OUTBOX = 500;
const PER_REQUEST = 25;

export type OutcomeEvent = {
  skill: string;
  item: string;
  ok: boolean;
  mode: LearnRow["m"];
  mastery: number;
  gap: number | null;
  n: number;
};

type Sink = (learner: string, events: OutcomeEvent[]) => Promise<boolean>;
let sink: Sink | null = null;

/** Chỉ cho test: thay chỗ gửi và cho gửi dù đang chạy test. */
export function setOutcomeSinkForTest(next: Sink | null): void {
  sink = next;
}

function privacySignal(): boolean {
  const nav = typeof navigator === "undefined" ? undefined : (navigator as Navigator & { globalPrivacyControl?: boolean });
  return nav?.doNotTrack === "1" || nav?.globalPrivacyControl === true;
}

/** Trình duyệt đang chặn (DNT/GPC): không gửi dù người học đã bật. */
export function sharingBlocked(): boolean {
  return privacySignal();
}

export function sharingOn(): boolean {
  try {
    return localStorage.getItem(SHARE_KEY) === "1" && !privacySignal();
  } catch {
    return false;
  }
}

function newLearnerId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(15));
  return Array.from(bytes, (byte) => byte.toString(36).padStart(2, "0")).join("").slice(0, 24);
}

export function learnerId(): string | null {
  try {
    const saved = localStorage.getItem(LEARNER_KEY);
    return saved && /^[a-z0-9]{16,32}$/.test(saved) ? saved : null;
  } catch {
    return null;
  }
}

/** Bật: tạo mã người học mới nếu chưa có. Tắt: bỏ hộp thư đi; mã giữ lại để còn xin xóa dữ liệu đã gửi. */
export function setSharing(on: boolean): void {
  try {
    if (on) {
      localStorage.setItem(SHARE_KEY, "1");
      if (!learnerId()) localStorage.setItem(LEARNER_KEY, newLearnerId());
    } else {
      localStorage.removeItem(SHARE_KEY);
      localStorage.removeItem(OUTBOX_KEY);
    }
  } catch {
    /* bị chặn bộ nhớ: sharingOn() đọc là tắt */
  }
}

function readOutbox(): OutcomeEvent[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(OUTBOX_KEY) || "[]");
    return Array.isArray(parsed) ? (parsed as OutcomeEvent[]) : [];
  } catch {
    return [];
  }
}

function writeOutbox(rows: OutcomeEvent[]): void {
  try {
    if (rows.length === 0) localStorage.removeItem(OUTBOX_KEY);
    else localStorage.setItem(OUTBOX_KEY, JSON.stringify(rows.slice(-MAX_OUTBOX)));
  } catch {
    /* ignore */
  }
}

async function post(learner: string, events: OutcomeEvent[]): Promise<boolean> {
  if (sink) return sink(learner, events);
  try {
    const response = await fetch("/api/learn", {
      method: "POST", keepalive: true, credentials: "omit",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ learner, events }),
    });
    // 4xx là dữ liệu bị từ chối, gửi lại cũng vậy: bỏ. 5xx hay mất mạng: giữ để gửi lại.
    return response.ok || (response.status >= 400 && response.status < 500);
  } catch {
    return false;
  }
}

let flushing = false;

export async function flushOutcomes(): Promise<void> {
  if (flushing || !sharingOn()) return;
  const learner = learnerId();
  if (!learner) return;
  flushing = true;
  try {
    for (;;) {
      const box = readOutbox();
      if (box.length === 0) break;
      const batch = box.slice(0, PER_REQUEST);
      if (!(await post(learner, batch))) break;
      writeOutbox(readOutbox().slice(batch.length));
    }
  } finally {
    flushing = false;
  }
}

let timer: ReturnType<typeof setTimeout> | null = null;

export function outcomeFor(row: LearnRow, before: readonly LearnRow[], p: number): OutcomeEvent {
  return {
    skill: row.s,
    item: row.i,
    ok: row.ok,
    mode: row.m,
    // 95/100 dành cho kiểm chứng vận dụng độc lập (chưa triển khai).
    mastery: Math.min(90, Math.round((p * 100) / 5) * 5),
    gap: gapDays(before, row.i, row.t),
    n: Math.min(before.filter((item) => item.s === row.s).length + 1, 999),
  };
}

let started = false;

/** Gọi một lần khi app chạy. */
export function startOutcomes(): void {
  if (started) return;
  started = true;
  onLearnRow((row, before, p) => {
    if (!sharingOn() || (!sink && !import.meta.env.PROD)) return;
    writeOutbox([...readOutbox(), outcomeFor(row, before, p)]);
    if (sink) void flushOutcomes();
    else timer ??= setTimeout(() => { timer = null; void flushOutcomes(); }, 3000);
  });
  if (typeof window !== "undefined") {
    window.addEventListener("online", () => void flushOutcomes());
    if (import.meta.env.PROD) setTimeout(() => void flushOutcomes(), 5000);
  }
}

/** Xin máy chủ xóa mọi kết quả đã gửi từ máy này, rồi đổi sang mã mới. */
export async function deleteSentOutcomes(): Promise<boolean> {
  const learner = learnerId();
  if (!learner) return true;
  try {
    const response = await fetch("/api/learn", {
      method: "DELETE", credentials: "omit",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ learner }),
    });
    if (!response.ok) return false;
  } catch {
    return false;
  }
  try {
    localStorage.removeItem(OUTBOX_KEY);
    localStorage.removeItem(LEARNER_KEY);
    if (sharingOn()) localStorage.setItem(LEARNER_KEY, newLearnerId());
  } catch {
    /* ignore */
  }
  return true;
}
