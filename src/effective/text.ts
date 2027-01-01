import type { ThptQuestion } from "../thpt/bank.ts";

/** Đề và các bước theo ngôn ngữ đang chọn; câu chưa có bản tiếng Anh thì giữ tiếng Việt. */
export function promptOf(question: ThptQuestion, lang: "vi" | "en"): string {
  return lang === "en" && question.en ? question.en.prompt : question.prompt;
}

export function stepsOf(question: ThptQuestion, lang: "vi" | "en"): readonly string[] {
  return lang === "en" && question.en ? question.en.steps : question.steps;
}
