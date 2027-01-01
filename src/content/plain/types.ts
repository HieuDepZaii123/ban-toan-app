/**
 * Hiểu dễ: mỗi khái niệm trọng tâm được kể theo cùng một nhịp, để người học
 * nắm ý trước khi gặp công thức và biết ngay lúc nào thì dùng nó.
 * Mọi con số trong ví dụ, lỗi hay gặp và câu tự kiểm có phép kiểm sympy
 * trong scripts/plain.test.ts.
 */
export type Pair = { vi: string; en: string };

export type PlainConcept = {
  id: string;
  /** Tên khái niệm, viết như một câu ngắn nói ra được. */
  name: Pair;
  /** Ý chính bằng lời thường, một hai câu, chưa cần biết gì thêm. */
  idea: Pair;
  /** Một tình huống quen thuộc ở Việt Nam mang đúng khái niệm này. */
  life: Pair;
  /** Cách áp dụng: các bước làm khi gặp khái niệm trong bài. */
  use: Pair[];
  /** Một bài làm mẫu, lời giải chỉ hiện khi người học bấm xem. */
  worked: { ask: Pair; steps: Pair[]; answer: Pair };
  /** Lỗi hay gặp, kèm cách nhận ra. */
  trap: Pair;
  /** Một câu tự kiểm ba lựa chọn, lý do hiện sau khi chọn. */
  check: { ask: Pair; options: [Pair, Pair, Pair]; answer: 0 | 1 | 2; why: Pair };
  checks: { expr: string; expect: string }[];
};
