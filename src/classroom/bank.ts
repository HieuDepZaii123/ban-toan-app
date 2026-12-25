import { dangOf } from "../grades/dangTable.ts";
import { gradePractice, type GradeQuestion } from "../grades/practiceBank.ts";
import { originalPracticeId } from "../grades/practiceId.ts";
import { displayOrder } from "../lib/prng.ts";
import { encodeAssignment, type Assignment } from "./codec.ts";

/** Ngân hàng câu luyện lớp 1–12 có sẵn. Bài giao chỉ ghi mã câu, nên đáp án không nằm trong đường dẫn. */
export const bankById = new Map<string, GradeQuestion>(gradePractice.map((item) => [item.id, item]));

export const knownQuestion = (id: string) => bankById.has(id);

/** Câu của một lớp, lọc theo các dạng đã chọn (rỗng là mọi dạng). */
export function questionsFor(grade: number, dangs: readonly string[]): GradeQuestion[] {
  const wanted = new Set(dangs);
  return gradePractice.filter((item) => item.grade === grade && (wanted.size === 0 || wanted.has(dangOf(grade, item.id)?.id ?? "")));
}

/** Đường dẫn gửi học sinh. Dữ liệu bài đứng sau dấu # nên không đi lên máy chủ. */
export function assignmentLink(item: Assignment, origin: string): string {
  return `${origin}/lam-bai#${encodeAssignment(item)}`;
}

/** Thứ tự hiện các phương án, giống trang Luyện theo lớp, để đáp án không luôn nằm ở A. */
export function shownOrder(id: string): number[] {
  return displayOrder(originalPracticeId(id), 4);
}

/** Chữ cái học sinh thấy trên màn hình cho phương án gốc `choice`. */
export function shownLetter(id: string, choice: number): string {
  return String.fromCharCode(65 + Math.max(0, shownOrder(id).indexOf(choice)));
}
