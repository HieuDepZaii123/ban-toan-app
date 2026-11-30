import type { Question } from "../types.ts";
import { fixedVary, type Vary } from "./types.ts";

/** Thống kê mô tả: giữ nguyên đề đã soạn, không đổi số, để ví dụ và công thức khớp nhau. */
export function thongKeVary(questions: readonly Question[]): Vary[] {
  return questions.map(fixedVary);
}
