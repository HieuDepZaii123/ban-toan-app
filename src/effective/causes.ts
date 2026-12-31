/**
 * Vì sao sai: khi ôn lỗi sai, người học tự gọi tên nguyên nhân. Tự nhận ra mình sai vì đâu
 * (siêu nhận thức) giúp sửa đúng chỗ: chưa hiểu cách làm thì học lại bài mẫu, tính nhầm thì
 * tập thói quen thử lại, đọc vội thì gạch chân yêu cầu của đề.
 */
import { isRecord } from "../lib/isRecord.ts";

export type CauseId = "method" | "formula" | "calc" | "reading";
export const CAUSE_IDS: readonly CauseId[] = ["method", "formula", "calc", "reading"];

export const CAUSES: Record<CauseId, { vi: string; en: string; tipVi: string; tipEn: string }> = {
  method: {
    vi: "Chưa biết cách làm",
    en: "Did not know the method",
    tipVi: "Học lại dạng này qua bài mẫu: xem lời giải mẫu, làm cùng một câu, rồi tự làm một câu.",
    tipEn: "Relearn this type with a worked example: study one solution, do one together, then one alone.",
  },
  formula: {
    vi: "Quên hoặc nhớ sai công thức",
    en: "Forgot or misremembered a formula",
    tipVi: "Viết lại công thức ra giấy, không nhìn, rồi so. Làm vậy vào ngày mai một lần nữa.",
    tipEn: "Write the formula down from memory, then compare. Do it once more tomorrow.",
  },
  calc: {
    vi: "Tính nhầm",
    en: "Calculation slip",
    tipVi: "Trước khi chọn đáp án, thay kết quả ngược vào đề hoặc tính lại bằng cách khác.",
    tipEn: "Before choosing, substitute the result back or recompute another way.",
  },
  reading: {
    vi: "Đọc đề vội, hiểu sai yêu cầu",
    en: "Misread what was asked",
    tipVi: "Gạch chân điều đề hỏi (giá trị nào, đơn vị gì, lớn nhất hay nhỏ nhất) trước khi làm.",
    tipEn: "Underline what is asked (which value, what unit, largest or smallest) before starting.",
  },
};

export const CAUSES_KEY = "ban-toan-nguyen-nhan-sai-v1";
const MAX_ROWS = 400;

export type CauseRow = { id: string; cause: CauseId; at: number };

export function readCauses(raw: unknown): CauseRow[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((row): row is CauseRow => isRecord(row) && typeof row.id === "string" && (CAUSE_IDS as readonly unknown[]).includes(row.cause) && typeof row.at === "number" && Number.isFinite(row.at))
    .map((row) => ({ id: row.id, cause: row.cause, at: row.at }))
    .slice(0, MAX_ROWS);
}

export function loadCauses(storage: Pick<Storage, "getItem"> = localStorage): CauseRow[] {
  try {
    return readCauses(JSON.parse(storage.getItem(CAUSES_KEY) || "null"));
  } catch {
    return [];
  }
}

export function saveCauses(rows: readonly CauseRow[], storage: Pick<Storage, "setItem"> = localStorage): void {
  try {
    storage.setItem(CAUSES_KEY, JSON.stringify(rows.slice(0, MAX_ROWS)));
  } catch {
    /* storage full or blocked */
  }
}

/**
 * Ghi nguyên nhân cho một lần sai. Chọn lại trong cùng lần sai (cùng câu, trong 10 phút) thì thay
 * lựa chọn cũ thay vì đếm hai lần.
 */
export function noteCause(rows: readonly CauseRow[], id: string, cause: CauseId, now: number): CauseRow[] {
  const first = rows[0];
  const rest = first && first.id === id && now - first.at < 10 * 60_000 ? rows.slice(1) : rows;
  return [{ id, cause, at: now }, ...rest].slice(0, MAX_ROWS);
}

/** Số lần mỗi nguyên nhân, nhiều nhất trước. Chỉ tính các lần trong `days` ngày gần đây. */
export function causeCounts(rows: readonly CauseRow[], now: number, days = 30): { cause: CauseId; count: number }[] {
  const since = now - days * 86_400_000;
  const counts = new Map<CauseId, number>();
  for (const row of rows) if (row.at >= since) counts.set(row.cause, (counts.get(row.cause) ?? 0) + 1);
  return [...counts.entries()].map(([cause, count]) => ({ cause, count })).sort((a, b) => b.count - a.count || CAUSE_IDS.indexOf(a.cause) - CAUSE_IDS.indexOf(b.cause));
}
