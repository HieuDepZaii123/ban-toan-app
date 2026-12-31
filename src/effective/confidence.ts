/**
 * Chắc hay đoán: trước khi chọn đáp án, người học nói mình chắc hay đang đoán.
 *
 * - Chắc mà sai: chỗ hiểu sai thật sự. Nghiên cứu về «hiệu ứng siêu sửa lỗi» (hypercorrection) cho
 *   thấy lỗi tự tin, khi được chỉ ra và đọc lời giải, lại được sửa bền nhất; nên trang nói rõ.
 * - Đoán mà đúng: chưa phải đã biết. Ở Ôn lỗi sai, câu đó không lên hộp sau mà gặp lại ngày mai.
 * Thống kê ghi lại để người học thấy cảm giác «chắc» của mình đáng tin đến đâu.
 */
import { isRecord } from "../lib/isRecord.ts";
import { t } from "../lib/text.ts";

export type Sureness = "sure" | "guess";
export type SureRow = { id: string; sure: boolean; right: boolean; at: number };

export const SURE_KEY = "ban-toan-chac-hay-doan-v1";
const MAX_ROWS = 500;

export function readSure(raw: unknown): SureRow[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((row): row is SureRow => isRecord(row) && typeof row.id === "string" && typeof row.sure === "boolean" && typeof row.right === "boolean" && typeof row.at === "number" && Number.isFinite(row.at))
    .map((row) => ({ id: row.id, sure: row.sure, right: row.right, at: row.at }))
    .slice(0, MAX_ROWS);
}

export function loadSure(storage: Pick<Storage, "getItem"> = localStorage): SureRow[] {
  try {
    return readSure(JSON.parse(storage.getItem(SURE_KEY) || "null"));
  } catch {
    return [];
  }
}

export function saveSure(rows: readonly SureRow[], storage: Pick<Storage, "setItem"> = localStorage): void {
  try {
    storage.setItem(SURE_KEY, JSON.stringify(rows.slice(0, MAX_ROWS)));
  } catch {
    /* storage full or blocked */
  }
}

export function noteSure(rows: readonly SureRow[], row: SureRow): SureRow[] {
  return [row, ...rows].slice(0, MAX_ROWS);
}

export type Calibration = { sure: { right: number; total: number }; guess: { right: number; total: number }; sureWrong: number };

/** Tỉ lệ đúng khi chắc và khi đoán, trong `days` ngày gần đây. */
export function calibration(rows: readonly SureRow[], now: number, days = 30): Calibration {
  const since = now - days * 86_400_000;
  const out: Calibration = { sure: { right: 0, total: 0 }, guess: { right: 0, total: 0 }, sureWrong: 0 };
  for (const row of rows) {
    if (row.at < since) continue;
    const bucket = row.sure ? out.sure : out.guess;
    bucket.total += 1;
    if (row.right) bucket.right += 1;
    else if (row.sure) out.sureWrong += 1;
  }
  return out;
}

/** Một câu sau khi trả lời, theo mức chắc chắn đã chọn. */
export function sureNote(lang: "vi" | "en", sure: Sureness | null, right: boolean, inReview: boolean): string {
  if (sure === "sure" && !right) {
    return t(lang,
      "Bạn chắc mà vẫn sai: đây là chỗ hiểu sai, đáng sửa nhất. Đọc kỹ lời giải và tìm bước bạn nghĩ khác.",
      "You were sure and still missed it: this is a real misconception and the most worth fixing. Read the solution and find the step where you thought differently.");
  }
  if (sure === "guess" && right) {
    return inReview
      ? t(lang, "Đúng nhưng còn đoán, nên câu này gặp lại ngày mai thay vì giãn ra.", "Right, but a guess, so it comes back tomorrow instead of later.")
      : t(lang, "Đúng nhưng còn đoán: xem lời giải để lần sau chắc hơn.", "Right, but a guess: read the solution so you are sure next time.");
  }
  return "";
}
