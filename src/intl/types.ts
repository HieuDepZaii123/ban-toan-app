/**
 * Toán theo chương trình quốc tế: mỗi chương trình (Pháp, Nhật, Mỹ, Anh, Úc) viết thẳng bằng
 * ngôn ngữ của nước đó, không dịch từ bản tiếng Việt. Công thức viết trong $...$ cho KaTeX.
 */
export type IntlLang = "fr" | "ja" | "en";

export type CurriculumId = "phap" | "nhat" | "my" | "anh" | "uc";

export type Exercise = {
  id: string;
  /** Đề bài, có thể chứa $...$. */
  ask: string;
  /** Đáp số dạng số; ô trả lời nhận cả phân số như 5/16 và dấu phẩy thập phân. */
  answer: number;
  /** Sai số chấp nhận; mặc định 1e-6 (đáp số đúng tuyệt đối). */
  tol?: number;
  hint: string;
  solution: string[];
  /** Tính lại đáp số độc lập với con số đã ghi; test so hai giá trị. */
  verify: () => number;
};

export type Lesson = {
  id: string;
  level: string;
  title: string;
  /** Một câu: bài này thuộc phần nào của chương trình chính thức. */
  ref: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
  example: { ask: string; steps: string[] };
  exercises: Exercise[];
};

export type Curriculum = {
  id: CurriculumId;
  lang: IntlLang;
  /** Tên chương trình bằng ngôn ngữ của nước đó. */
  name: string;
  country: { vi: string; en: string; native: string };
  summary: string;
  /** Tài liệu chính thức đã đối chiếu khi chọn chủ đề và thứ tự. */
  sources: { label: string; url: string }[];
  levels: { id: string; name: string; note: string }[];
  lessons: Lesson[];
};

export const R = String.raw;
