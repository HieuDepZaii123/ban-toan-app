/**
 * Làm lại bài đã làm. Mỗi câu có một ô trong hộp Leitner: sai thì về ô 0 và làm lại được ngay, đúng thì
 * lên một ô và hẹn 1, 3, 7, 14 rồi 30 ngày sau mới đến hạn. Câu sai đứng trước câu đến hạn.
 */
import type { LearnRow } from "./mastery.ts";

export const DAY_MS = 86_400_000;
export const RETRY_DAYS = [1, 3, 7, 14, 30] as const;

export type RetryItem = {
  item: string;
  skill: string;
  box: number;
  due: number;
  lastOk: boolean;
  tries: number;
  right: number;
  last: number;
};

export function retryItems(rows: readonly LearnRow[]): RetryItem[] {
  const out = new Map<string, RetryItem>();
  for (const row of rows) {
    const prev = out.get(row.i);
    const box = row.ok ? Math.min((prev?.box ?? -1) + 1, RETRY_DAYS.length - 1) : 0;
    out.set(row.i, {
      item: row.i,
      skill: row.s,
      box,
      due: row.ok ? row.t + RETRY_DAYS[box]! * DAY_MS : row.t,
      lastOk: row.ok,
      tries: (prev?.tries ?? 0) + 1,
      right: (prev?.right ?? 0) + (row.ok ? 1 : 0),
      last: row.t,
    });
  }
  return [...out.values()];
}

/** Câu đến hạn: câu đang sai trước, rồi câu đến hạn sớm nhất. */
export function dueItems(rows: readonly LearnRow[], now: number): RetryItem[] {
  return retryItems(rows)
    .filter((item) => item.due <= now)
    .sort((a, b) => Number(a.lastOk) - Number(b.lastOk) || a.due - b.due);
}

/** Số ngày kể từ lần làm trước của cùng câu (null nếu là lần đầu). */
export function gapDays(before: readonly LearnRow[], item: string, at: number): number | null {
  for (let i = before.length - 1; i >= 0; i -= 1) {
    const row = before[i]!;
    if (row.i === item) return Math.max(0, Math.floor((at - row.t) / DAY_MS));
  }
  return null;
}
