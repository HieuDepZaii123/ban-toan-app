/**
 * Tám năng lực tư duy toán học: mỗi năng lực có lời giải thích, ví dụ mẫu và bài luyện theo ba khối lớp.
 * Chữ song ngữ {vi, en}; tên năng lực có thêm fr và ja. Số liệu qua SymPy, bài chứng minh qua Lean
 * (lean/content/NangLuc.lean). Kiểm: tsx scripts/nangluc.test.ts
 */
export type Bi = { vi: string; en: string };
export type Named = Bi & { fr: string; ja: string };

export type CompetencyId =
  | "logic"
  | "phan-bien"
  | "truu-tuong"
  | "khai-quat"
  | "phan-vi-du"
  | "chung-minh"
  | "mo-hinh"
  | "so-sanh";

export type Band = "1-5" | "6-9" | "10-12";
export const BANDS: Band[] = ["1-5", "6-9", "10-12"];
export const BAND_LABEL: Record<Band, Named> = {
  "1-5": { vi: "Lớp 1–5", en: "Grades 1–5", fr: "Classes 1 à 5", ja: "1〜5年生" },
  "6-9": { vi: "Lớp 6–9", en: "Grades 6–9", fr: "Classes 6 à 9", ja: "6〜9年生" },
  "10-12": { vi: "Lớp 10–12", en: "Grades 10–12", fr: "Classes 10 à 12", ja: "10〜12年生" },
};
export const BAND_GRADES: Record<Band, number[]> = { "1-5": [1, 2, 3, 4, 5], "6-9": [6, 7, 8, 9], "10-12": [10, 11, 12] };

/** Cách người học trả lời. */
export type Ask =
  /** Chọn một trong các phương án. */
  | { type: "choice"; options: Bi[]; correct: number }
  /** Nhập một số (hữu tỉ, như 3/4 hoặc 0,5). */
  | { type: "number"; value: string; unit?: Bi }
  /** Chỉ ra dòng sai trong lập luận ở `shown`. */
  | { type: "flaw"; correct: number }
  /**
   * Nhập một số nguyên làm mệnh đề sai. `breaks(n)` đúng khi n là phản ví dụ.
   * `model` là một phản ví dụ, `holds` là vài số mà mệnh đề vẫn đúng (để thấy nó "nghe có lý").
   */
  | { type: "counter"; breaks: (n: number) => boolean; min: number; max: number; model: number; holds: number[] }
  /** Xếp các bước chứng minh theo đúng thứ tự (các bước đã viết đúng thứ tự ở đây). */
  | { type: "order"; steps: Bi[] };

export type Method = { name: Bi; steps: Bi[] };

export type Item = {
  /** Mã duy nhất, dùng cho tiến độ và cho bản đồ kiến thức: "nl:<id>". */
  id: string;
  competency: CompetencyId;
  band: Band;
  /** Lớp gợi ý trong khối. */
  grade: number;
  title: Bi;
  prompt: Bi;
  /** Những dòng hiện ra dưới đề: các bước của một lập luận, một bảng số. */
  shown?: Bi[];
  ask: Ask;
  /** Gợi ý nhẹ, không lộ đáp án. */
  hint: Bi;
  /** Lời giải, mỗi phần tử một ý. */
  solution: Bi[];
  /** Với bài so sánh cách giải: các cách, hiện sau khi trả lời. */
  methods?: Method[];
  /** Câu hỏi thêm sau khi giải, ví dụ chọn cách hợp nhất trong một tình huống khác. */
  followUp?: { prompt: Bi; options: Bi[]; correct: number; why: Bi };
  /** Với bài mô hình hóa: mô hình đúng tới đâu và khi nào nó sai. */
  limits?: Bi;
  /** Điều rút ra cho năng lực này, một câu. */
  takeaway: Bi;
  /** Đẳng thức SymPy [biểu thức, kết quả]. */
  checks: { expr: string; expect: string }[];
  /** Tên định lý Lean trong lean/content/NangLuc.lean chứng minh đúng điều bài nói. */
  lean?: string;
};

export type Competency = {
  id: CompetencyId;
  name: Named;
  /** Một dòng ngắn cho thẻ ở trang chính. */
  short: Bi;
  /** Năng lực này là gì, bằng lời dễ hiểu. */
  what: Bi;
  /** Vì sao nó quan trọng. */
  why: Bi;
  /** Dấu hiệu bạn đang dùng năng lực này. */
  signs: Bi[];
  example: { title: Bi; prompt: Bi; steps: Bi[]; answer: Bi; checks: { expr: string; expect: string }[]; lean?: string };
  /** Những chỗ khác trong Bàn Toán đã luyện năng lực này. */
  related: { href: string; label: Bi; note: Bi }[];
};

export const b = (vi: string, en: string): Bi => ({ vi, en });
export const R = String.raw;

type Base = Omit<Item, "checks" | "competency"> & { checks?: [string, string][] };

/** Tạo nhanh các bài của một năng lực. */
export function maker(competency: CompetencyId) {
  return (item: Base): Item => ({ ...item, competency, checks: (item.checks ?? []).map(([expr, expect]) => ({ expr, expect })) });
}

export function isPrime(n: number): boolean {
  if (!Number.isInteger(n) || n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
  return true;
}
