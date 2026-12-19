/** Luyện nhanh lớp 1-12. Tách khỏi bài học trong /kien-thuc; lớp 10-12 dùng chung ngân hàng sinh với luyện THPT (src/thpt). */
import { generatePractice } from "./practiceGen.ts";
import { quickId } from "./practiceId.ts";

export type GradeQuestion = {
  en?: { prompt: string; steps: [string, string, string] };
  id: string;
  grade: number;
  prompt: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  steps: [string, string, string];
  check: string;
  expect: string;
};

import { handPractice } from "../content/practice.generated.ts";
export { handPractice };

/** Câu viết tay đứng trước, rồi câu sinh từ mẫu cho mỗi lớp 1–12 (lớp 1–9: 100 câu, lớp 10–12: 150 câu). */
export const gradePractice: GradeQuestion[] = [...handPractice, ...generatePractice(handPractice, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).map(item => item.grade >= 10 ? { ...item, id: quickId(item.id) } : item)];

export function questionsForGrade(grade: number): GradeQuestion[] {
  return gradePractice.filter((item) => item.grade === grade);
}
