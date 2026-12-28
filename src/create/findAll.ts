/**
 * Tìm cho hết: bài toán có nhiều đáp án đúng. Người học tìm từng đáp án, app nhận mọi đáp án
 * đúng, bỏ qua đáp án trùng, và cho biết còn thiếu bao nhiêu. Số đáp án được kiểm bằng vét cạn
 * trong scripts/create_sympy.py.
 */
export type FindAll = {
  id: string;
  title: { vi: string; en: string };
  ask: { vi: string; en: string };
  /** Tên các ô nhập. */
  fields: string[];
  total: number;
  /** Đúng hay không. Giá trị đã là số nguyên dương. */
  check: (v: number[]) => boolean;
  /** Khóa để nhận ra hai đáp án là một, ví dụ 4 × 9 và 9 × 4. */
  key: (v: number[]) => string;
  why: { vi: string; en: string };
};

const asc = (v: number[]) => [...v].sort((a, b) => a - b);

export const FIND_ALL: FindAll[] = [
  {
    id: "chu-nhat-36",
    title: { vi: "Hình chữ nhật diện tích 36", en: "Rectangles of area 36" },
    ask: {
      vi: "Tìm mọi hình chữ nhật có cạnh là số nguyên dương và diện tích 36 (xoay hình không tính là hình mới).",
      en: "Find every rectangle with whole-number sides and area 36 (turning it round is not a new one).",
    },
    fields: ["a", "b"],
    total: 5,
    check: ([a = 0, b = 0]) => a * b === 36,
    key: (v) => asc(v).join("×"),
    why: {
      vi: "Mỗi hình ứng với một cặp ước của 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. Số 36 có 9 ước, ghép cặp được 5 hình vì 6 × 6 tự ghép với chính nó.",
      en: "Each rectangle is a pair of divisors of 36: 1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6. 36 has 9 divisors, giving 5 rectangles because 6 × 6 pairs with itself.",
    },
  },
  {
    id: "tam-giac-12",
    title: { vi: "Tam giác chu vi 12", en: "Triangles with perimeter 12" },
    ask: {
      vi: "Tìm mọi tam giác có ba cạnh là số nguyên dương và chu vi bằng 12.",
      en: "Find every triangle with whole-number sides and perimeter 12.",
    },
    fields: ["a", "b", "c"],
    total: 3,
    check: (v) => {
      const [a = 0, b = 0, c = 0] = asc(v);
      return a + b + c === 12 && a + b > c;
    },
    key: (v) => asc(v).join("–"),
    why: {
      vi: "Cạnh lớn nhất phải nhỏ hơn tổng hai cạnh kia, tức nhỏ hơn 6, nhưng lại ít nhất là 4. Chỉ còn 2, 5, 5 và 3, 4, 5 và 4, 4, 4. Tam giác 3, 4, 5 là tam giác vuông.",
      en: "The longest side must be less than the other two together, so under 6, yet at least 4. That leaves 2, 5, 5 and 3, 4, 5 and 4, 4, 4. The 3, 4, 5 triangle is right-angled.",
    },
  },
  {
    id: "phan-so-ai-cap",
    title: { vi: "Chia một phần tư", en: "Splitting a quarter" },
    ask: {
      vi: "Người Ai Cập cổ viết phân số thành tổng các phân số tử số 1. Tìm mọi cặp số nguyên dương a ≤ b sao cho 1/a + 1/b = 1/4.",
      en: "Ancient Egyptians wrote fractions as sums of unit fractions. Find every pair of whole numbers a ≤ b with 1/a + 1/b = 1/4.",
    },
    fields: ["a", "b"],
    total: 3,
    check: ([a = 0, b = 0]) => 4 * (a + b) === a * b,
    key: (v) => asc(v).join(","),
    why: {
      vi: "Biến đổi được (a − 4)(b − 4) = 16. Các cặp ước của 16 là 1 · 16, 2 · 8, 4 · 4, nên (a, b) là (5, 20), (6, 12), (8, 8).",
      en: "Rearranging gives (a − 4)(b − 4) = 16. The divisor pairs of 16 are 1 · 16, 2 · 8, 4 · 4, so (a, b) is (5, 20), (6, 12), (8, 8).",
    },
  },
];
