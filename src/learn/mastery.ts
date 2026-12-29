/**
 * Mức thành thạo từng kỹ năng, tính trên máy (không cần tài khoản, chạy cả khi offline).
 *
 * Mỗi lần học sinh kiểm tra một câu luyện chấm tự động lần đầu, máy ghi một dòng: kỹ năng (mã bài),
 * câu (mã bài#chỉ số), đúng hay sai, lúc nào, và trong chế độ nào. Mức thành thạo là xác suất «đã nắm
 * kỹ năng» theo mô hình Bayesian Knowledge Tracing (Corbett và Anderson, 1994): mỗi câu đúng làm xác
 * suất tăng, câu sai làm giảm, có tính cả khả năng đoán mò (câu Đúng/Sai dễ đoán hơn câu điền số) và
 * khả năng lỡ tay. Từ 0,95 trở lên coi là vững.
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
};

/**
 * start: xác suất đã biết trước khi làm câu nào; learn: xác suất học được sau mỗi câu; slip: biết mà vẫn
 * sai. Khả năng đúng mà chưa biết hẳn lấy ít nhất 0,25 cả với câu điền số (làm theo mẫu, nhớ đáp số), nên
 * cần khoảng bốn câu đúng liền mới tới mức vững, không phải hai.
 */
export const BKT = { start: 0.2, learn: 0.1, slip: 0.1 } as const;
export const MIN_GUESS = 0.25;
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
  const g = Math.min(Math.max(guess, MIN_GUESS), 0.6);
  const s = BKT.slip;
  const post = ok ? (p * (1 - s)) / (p * (1 - s) + (1 - p) * g) : (p * s) / (p * s + (1 - p) * (1 - g));
  return post + (1 - post) * BKT.learn;
}

export type SkillState = { p: number; n: number; right: number; last: number; recent: boolean[] };

/** Trạng thái mọi kỹ năng từ nhật ký, theo thứ tự thời gian. */
export function skillStates(rows: readonly LearnRow[]): Map<string, SkillState> {
  const out = new Map<string, SkillState>();
  for (const row of rows) {
    const prev = out.get(row.s) ?? { p: BKT.start, n: 0, right: 0, last: 0, recent: [] };
    out.set(row.s, {
      p: bktStep(prev.p, row.ok, row.g),
      n: prev.n + 1,
      right: prev.right + (row.ok ? 1 : 0),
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
    typeof row.t === "number" && Number.isFinite(row.t) && typeof row.g === "number" &&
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
const listeners = new Set<() => void>();

function readDisk(): LearnRow[] {
  try {
    return parseLog(localStorage.getItem(LEARN_KEY));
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
    localStorage.setItem(LEARN_KEY, JSON.stringify({ v: 1, rows: cache }));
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

/** Ghi một lần trả lời. Trả về mức thành thạo mới của kỹ năng. */
export function recordLearn(row: Omit<LearnRow, "t"> & { t?: number }): number {
  const before = learnLog();
  const full: LearnRow = { ...row, t: row.t ?? Date.now() };
  const next = [...before, full];
  write(next);
  const p = skillStates(next.filter((item) => item.s === full.s)).get(full.s)?.p ?? BKT.start;
  for (const hook of hooks) {
    try { hook(full, before, p); } catch { /* một chỗ nghe hỏng không chặn việc ghi */ }
  }
  return p;
}

/** Xóa nhật ký học trên máy (mục Dữ liệu của tôi). */
export function clearLearnLog(): void {
  write([]);
  try { localStorage.removeItem(LEARN_KEY); } catch { /* ignore */ }
}

/** Chỉ cho test. */
export function resetLearnForTest(rows: LearnRow[] = []): void {
  cache = rows;
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === LEARN_KEY || event.key === null) {
      cache = null;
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
