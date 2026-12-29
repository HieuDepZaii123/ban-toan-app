/**
 * Mức thành thạo từng kỹ năng, tính trên máy (không cần tài khoản, chạy cả khi offline).
 *
 * Mỗi lần học sinh kiểm tra một câu luyện chấm tự động lần đầu, máy ghi một dòng: kỹ năng (mã bài),
 * câu (mã bài#chỉ số), đúng hay sai, lúc nào, và trong chế độ nào. Mức thành thạo là xác suất «đã nắm
 * kỹ năng» theo mô hình Bayesian Knowledge Tracing (Corbett và Anderson, 1994): mỗi câu đúng làm xác
 * suất tăng, câu sai làm giảm, có tính cả khả năng đoán mò (câu Đúng/Sai dễ đoán hơn câu điền số) và
 * khả năng lỡ tay. Điểm luyện tập không phải xác nhận thành thạo qua bài vận dụng độc lập.
 */
import { useSyncExternalStore } from "react";

export const LEARN_KEY = "ban-toan-learn-v1";
const MAX_ROWS = 4000;

/** l: học trong bài, a: luyện thích ứng, p: quay về kiến thức cần trước, r: làm lại. */
export type LearnMode = "l" | "a" | "p" | "r";

export type LearnRow = {
  /** mã kỹ năng (bài) */
  s: string;
  /** mã câu: "<mã bài>#<chỉ số câu>" */
  i: string;
  ok: boolean;
  /** thời điểm, ms */
  t: number;
  m: LearnMode;
  /** xác suất đoán đúng khi chưa biết (theo loại câu) */
  g: number;
  /** Đã mở gợi ý/đáp án trước lần kiểm tra đầu (nhật ký cũ có thể thiếu). */
  assisted?: boolean;
  /** Ghi cố định lúc trả lời để câu lặp không thành câu mới khi nhật ký bị cắt. */
  first?: boolean;
};

// Tham số bảo thủ thử nghiệm; cần hiệu chỉnh trên dữ liệu holdout thật.
export const BKT = { start: 0.2, learn: 0.05, slip: 0.15, minGuess: 0.15 } as const;
// Giữ tên/ngưỡng để tương thích các màn hình: từ đây chỉ có nghĩa đủ luyện tập.
export const MIN_FRESH_RIGHT = 3;
export const MASTERED = 0.95;

export type Level = "new" | "learning" | "close" | "mastered";

export function levelOf(p: number | undefined): Level {
  if (p === undefined) return "new";
  if (p >= MASTERED) return "mastered";
  if (p >= 0.6) return "close";
  return "learning";
}

/** Cập nhật một bước BKT. */
export function bktStep(p: number, ok: boolean, guess: number): number {
  const g = Math.min(Math.max(Number.isFinite(guess) ? guess : BKT.minGuess, BKT.minGuess), 0.6);
  const s = BKT.slip;
  const post = ok ? (p * (1 - s)) / (p * (1 - s) + (1 - p) * g) : (p * s) / (p * s + (1 - p) * (1 - g));
  return post + (1 - post) * BKT.learn;
}

export type SkillState = {
  /** Điểm điều hướng đã áp cổng bằng chứng; KHÔNG phải xác suất hiểu bài. */
  p: number;
  /** Ước lượng BKT từ câu lần đầu không có trợ giúp. */
  estimate: number;
  fresh: number;
  freshRight: number;
  n: number;
  right: number;
  last: number;
  recent: boolean[];
};

export function skillStates(rows: readonly LearnRow[]): Map<string, SkillState> {
  const out = new Map<string, SkillState>();
  const evidence = new Map<string, { seen: Set<string>; recent: boolean[]; needsFresh: boolean }>();
  for (const row of [...rows].sort((a, b) => a.t - b.t)) {
    const prev = out.get(row.s) ?? { p: BKT.start, estimate: BKT.start, fresh: 0, freshRight: 0, n: 0, right: 0, last: 0, recent: [] };
    let ev = evidence.get(row.s);
    if (!ev) {
      ev = { seen: new Set(), recent: [], needsFresh: false };
      evidence.set(row.s, ev);
    }
    // Không đếm lại câu đã gặp, kể cả đổi chế độ/reload. Nhật ký bài học cũ
    // không ghi việc mở đáp án; không dùng làm bằng chứng lần đầu không trợ giúp.
    const fresh = !ev.seen.has(row.i) && row.first !== false && row.m !== "r" &&
      row.assisted !== true && (row.m !== "l" || row.assisted === false);
    ev.seen.add(row.i);
    if (fresh) ev.recent = [...ev.recent, row.ok].slice(-2);
    if (!row.ok) ev.needsFresh = true;
    else if (fresh) ev.needsFresh = false;
    const estimate = fresh ? bktStep(prev.estimate, row.ok, row.g) : prev.estimate;
    const freshRight = prev.freshRight + Number(fresh && row.ok);
    // Không cho một câu duy nhất kết thúc lượt bù tiên quyết (0,8).
    // Sai ở câu quen vẫn đặt cờ cần câu mới; sửa lại không tự xóa cờ.
    const ready = freshRight >= MIN_FRESH_RIGHT && ev.recent.length === 2 &&
      ev.recent.every(Boolean) && !ev.needsFresh && estimate >= MASTERED;
    const ceiling = ready ? 1 : freshRight < 2 || ev.needsFresh ? 0.75 : 0.9;
    out.set(row.s, {
      p: Math.min(estimate, ceiling), estimate, fresh: prev.fresh + Number(fresh), freshRight,
      n: prev.n + 1,
      right: prev.right + Number(row.ok),
      last: row.t,
      recent: [...prev.recent, row.ok].slice(-5),
    });
  }
  return out;
}

function isRow(value: unknown): value is LearnRow {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return typeof row.s === "string" && typeof row.i === "string" && typeof row.ok === "boolean" &&
    typeof row.t === "number" && Number.isFinite(row.t) && typeof row.g === "number" && Number.isFinite(row.g) &&
    (row.assisted === undefined || typeof row.assisted === "boolean") &&
    (row.first === undefined || typeof row.first === "boolean") &&
    (row.m === "l" || row.m === "a" || row.m === "p" || row.m === "r");
}

export function parseLog(raw: string | null): LearnRow[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    const list = Array.isArray(parsed) ? parsed : (parsed as { rows?: unknown })?.rows;
    return Array.isArray(list) ? list.filter(isRow).sort((a, b) => a.t - b.t) : [];
  } catch {
    return [];
  }
}

let cache: LearnRow[] | null = null;
const exposed = new Set<string>();
const encountered = new Set<string>();

function readExposures(): void {
  try {
    const raw = JSON.parse(localStorage.getItem(LEARN_KEY) ?? "null");
    if (Array.isArray(raw?.encountered)) {
      for (const id of raw.encountered) if (typeof id === "string") encountered.add(id);
    }
    if (Array.isArray(raw?.exposed)) {
      for (const id of raw.exposed) if (typeof id === "string") exposed.add(id);
    }
  } catch { /* vẫn giữ tín hiệu trong bộ nhớ khi lưu trữ bị chặn */ }
}

/** Ghi riêng việc xem lời giải, không tạo lần trả lời hay telemetry. */
export function markLearnExposure(id: string): void {
  readExposures();
  exposed.add(id);
  write(learnLog());
}
const listeners = new Set<() => void>();

function readDisk(): LearnRow[] {
  try {
    readExposures();
    const rows = parseLog(localStorage.getItem(LEARN_KEY));
    for (const row of rows) encountered.add(row.i);
    return rows;
  } catch {
    return [];
  }
}

export function learnLog(): LearnRow[] {
  cache ??= readDisk();
  return cache;
}

function write(rows: LearnRow[]): void {
  cache = rows.slice(-MAX_ROWS);
  try {
    localStorage.setItem(LEARN_KEY, JSON.stringify({ v: 1, rows: cache, exposed: [...exposed].slice(-MAX_ROWS), encountered: [...encountered].slice(-MAX_ROWS) }));
  } catch {
    /* bộ nhớ đầy hoặc bị chặn: vẫn giữ trong lần mở này */
  }
  for (const listener of listeners) listener();
}

type Hook = (row: LearnRow, before: LearnRow[], p: number) => void;
const hooks = new Set<Hook>();

/** Cho outcomes.ts nghe mỗi dòng mới (gửi đi nếu người học đã bật). */
export function onLearnRow(hook: Hook): () => void {
  hooks.add(hook);
  return () => hooks.delete(hook);
}

/** Ghi một lần trả lời. Trả về điểm điều hướng mới của kỹ năng. */
export function recordLearn(row: Omit<LearnRow, "t"> & { t?: number }): number {
  const before = learnLog();
  readExposures();
  // Chuẩn hóa nhật ký v1 còn giữ được trước khi cắt; không khôi phục được phần đã mất.
  const prior = new Set<string>();
  const normalized = before.map((item) => {
    const first = item.first ?? !prior.has(item.i);
    prior.add(item.i);
    return item.first === undefined ? { ...item, first } : item;
  });
  const first = !encountered.has(row.i) && !prior.has(row.i);
  encountered.add(row.i);
  const full: LearnRow = { ...row, first, assisted: row.assisted === true || exposed.has(row.i), t: row.t ?? Date.now() };
  const next = [...normalized, full].sort((a, b) => a.t - b.t).slice(-MAX_ROWS);
  write(next);
  const p = skillStates(next.filter((item) => item.s === full.s)).get(full.s)?.p ?? BKT.start;
  for (const hook of hooks) {
    try { hook(full, before, p); } catch { /* một chỗ nghe hỏng không chặn việc ghi */ }
  }
  return p;
}

/** Xóa nhật ký học trên máy (mục Dữ liệu của tôi). */
export function clearLearnLog(): void {
  exposed.clear();
  encountered.clear();
  write([]);
  try { localStorage.removeItem(LEARN_KEY); } catch { /* ignore */ }
}

/** Chỉ cho test. */
export function resetLearnForTest(rows: LearnRow[] = []): void {
  exposed.clear();
  encountered.clear();
  cache = rows;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === LEARN_KEY || event.key === null) {
      cache = null;
      exposed.clear();
      encountered.clear();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useLearnLog(): LearnRow[] {
  return useSyncExternalStore(subscribe, learnLog, learnLog);
}

/** Xác suất đoán đúng của một câu khi chưa biết gì, theo loại câu. */
export function guessFor(ask: { kind: string; options?: unknown[]; statements?: unknown[] }): number {
  if (ask.kind === "choice") return 1 / Math.max(ask.options?.length ?? 2, 2);
  if (ask.kind === "truefalse") return Math.max(0.5 ** (ask.statements?.length ?? 4), 0.05);
  return 0.05;
}

export function itemId(lessonId: string, index: number): string {
  return `${lessonId}#${index}`;
}
