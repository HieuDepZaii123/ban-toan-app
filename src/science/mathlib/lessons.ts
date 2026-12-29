/**
 * Mathlib của Lean: chứng minh toán mà máy kiểm từng bước.
 * Mọi đoạn mã ở đây được CI biên dịch bằng Lean 4.24 và Mathlib cố định trong lean/lake-manifest.json:
 * npm run check:mathlib-lessons. Bài luyện được kiểm cả với đáp số đúng (phải qua) và đáp số sai (phải bị từ chối).
 */
type Pair = readonly [vi: string, en: string];

export type LeanExample = {
  id: string;
  title: Pair;
  note: Pair;
  code: string;
  lesson: { href: string; label: Pair };
};
export type LeanDrill = {
  id: string;
  q: string; qEn: string;
  steps: string[]; stepsEn: string[];
  /** Số tự nhiên điền vào chỗ ___ trong đoạn mã. */
  answer: string;
  /** Đoạn mã có đúng một chỗ ___. */
  template: string;
};

const code = (text: string) => text.replace(/^\n/, "").replace(/\s+$/, "");

export const BLANK = "___";

/** Bảng chiến thuật (tactic) hay dùng: tên, việc làm, ví dụ. */
export const tactics: { name: string; what: Pair }[] = [
  { name: "norm_num", what: ["Tính và so sánh các biểu thức chỉ có số, kể cả phân số và kiểm tra số nguyên tố.", "Evaluates and compares purely numeric expressions, fractions and primality included."] },
  { name: "ring", what: ["Chứng minh đẳng thức đại số đúng với mọi giá trị của biến, như các hằng đẳng thức.", "Proves algebraic identities that hold for every value of the variables."] },
  { name: "linarith, nlinarith", what: ["Suy ra bất đẳng thức từ các giả thiết bằng cách cộng và nhân chúng; nlinarith nhận thêm gợi ý như sq_nonneg.", "Derives inequalities by adding and multiplying hypotheses; nlinarith also takes hints such as sq_nonneg."] },
  { name: "simp", what: ["Rút gọn mục tiêu bằng một kho quy tắc biến đổi có sẵn, như đạo hàm của $x^n$.", "Simplifies the goal with a large stock of rewrite rules, such as the derivative of $x^n$."] },
  { name: "induction", what: ["Chứng minh bằng quy nạp: làm trường hợp 0, rồi từ k suy ra k + 1.", "Proof by induction: settle 0, then pass from k to k + 1."] },
  { name: "rw, exact", what: ["rw thay một vế bằng vế kia của đẳng thức đã biết; exact đưa ra đúng định lý cần dùng.", "rw replaces one side of a known equation by the other; exact supplies the exact theorem needed."] },
];

export const leanExamples: LeanExample[] = [
  {
    id: "lean-numbers",
    title: ["Mệnh đề và chứng minh đầu tiên", "A first statement and proof"],
    note: [
      "Mỗi dòng có dạng mệnh đề := by cách chứng minh. example là một mệnh đề không đặt tên, theorem thì có tên để dùng lại. norm_num tính hai vế và chỉ chấp nhận khi chúng bằng nhau; viết sai thành 2 ^ 10 = 1000 thì Lean báo lỗi ngay.",
      "Each line reads statement := by proof. example is an unnamed statement; theorem has a name so it can be reused. norm_num evaluates both sides and accepts only if they agree; write 2 ^ 10 = 1000 and Lean reports an error at once.",
    ],
    code: code(String.raw`
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.NormNum.Prime

example : 2 ^ 10 = 1024 := by norm_num

example : (3 : ℚ) / 4 + 1 / 6 = 11 / 12 := by norm_num

theorem prime_97 : Nat.Prime 97 := by norm_num
`),
    lesson: { href: "/khoa-hoc/python?bai=sieve", label: ["Sàng số nguyên tố", "Sieve of Eratosthenes"] },
  },
  {
    id: "lean-ring",
    title: ["Hằng đẳng thức với ring", "Algebraic identities with ring"],
    note: [
      "(a b : ℝ) nghĩa là a, b là hai số thực bất kỳ. Khác với kiểm tra bằng vài giá trị cụ thể, ring chứng minh đẳng thức đúng với mọi a, b. Đây là hai hằng đẳng thức $(a + b)^2$ và $a^3 - b^3$.",
      "(a b : ℝ) means a and b are any real numbers. Unlike testing a few values, ring proves the identity for every a and b. These are the identities for $(a + b)^2$ and $a^3 - b^3$.",
    ],
    code: code(String.raw`
import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Ring

example (a b : ℝ) : (a + b) ^ 2 = a ^ 2 + 2 * a * b + b ^ 2 := by ring

example (a b : ℝ) : a ^ 3 - b ^ 3 = (a - b) * (a ^ 2 + a * b + b ^ 2) := by ring
`),
    lesson: { href: "/t/quadratic", label: ["Hàm số bậc hai", "Quadratic functions"] },
  },
  {
    id: "lean-amgm",
    title: ["Bất đẳng thức Cô-si cho hai số", "The AM–GM inequality for two numbers"],
    note: [
      "Ý chính giống lời giải tay: $(a - b)^2 \\ge 0$ nên $a^2 + b^2 \\ge 2ab$. sq_nonneg (a - b) là định lý trong Mathlib nói bình phương không âm, ta đưa nó cho nlinarith làm gợi ý. Ở mệnh đề thứ hai, hx : 0 < x là giả thiết, và kết luận $x + \\frac{1}{x} \\ge 2$ cần nó.",
      "The key step matches the hand proof: $(a - b)^2 \\ge 0$, so $a^2 + b^2 \\ge 2ab$. sq_nonneg (a - b) is the Mathlib theorem that a square is non-negative, passed to nlinarith as a hint. In the second statement hx : 0 < x is a hypothesis, and $x + \\frac{1}{x} \\ge 2$ needs it.",
    ],
    code: code(String.raw`
import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Linarith

theorem two_mul_le_add_sq' (a b : ℝ) : 2 * a * b ≤ a ^ 2 + b ^ 2 := by
  nlinarith [sq_nonneg (a - b)]

example (x : ℝ) (hx : 0 < x) : 2 ≤ x + 1 / x := by
  have h : x * (1 / x) = 1 := mul_one_div_cancel hx.ne'
  nlinarith [sq_nonneg (x - 1), h]
`),
    lesson: { href: "/t/ineq", label: ["Bất đẳng thức", "Inequalities"] },
  },
  {
    id: "lean-induction",
    title: ["Tổng 1 + 2 + … + n bằng quy nạp", "The sum 1 + 2 + … + n by induction"],
    note: [
      "Mệnh đề là $2(0 + 1 + \\dots + n) = n(n + 1)$. Viết nhân 2 để khỏi chia trong số tự nhiên. Lean bắt làm đủ hai bước: trường hợp 0 (simp tính ngay) và bước k → k + 1, trong đó ih là giả thiết quy nạp. sum_range_succ tách số hạng cuối, rồi ring hoàn tất phần đại số.",
      "The statement is $2(0 + 1 + \\dots + n) = n(n + 1)$. Multiplying by 2 avoids division in the natural numbers. Lean insists on both steps: the case 0 (simp computes it) and the step k → k + 1, where ih is the induction hypothesis. sum_range_succ splits off the last term and ring finishes the algebra.",
    ],
    code: code(String.raw`
import Mathlib.Algebra.BigOperators.Intervals
import Mathlib.Tactic.Ring

open Finset

theorem gauss_sum (n : ℕ) : 2 * ∑ i ∈ range (n + 1), i = n * (n + 1) := by
  induction n with
  | zero => simp
  | succ k ih =>
    rw [sum_range_succ, mul_add, ih]
    ring
`),
    lesson: { href: "/t/sequence", label: ["Dãy số", "Sequences"] },
  },
  {
    id: "lean-divisible",
    title: ["Chia hết: $n^2 + n$ luôn chẵn", "Divisibility: $n^2 + n$ is always even"],
    note: [
      "$n^2 + n = n(n + 1)$ là tích hai số liên tiếp, nên một trong hai số chẵn. Mathlib đã có định lý Nat.even_mul_succ_self cho đúng ý đó. Chứng minh chỉ cần đổi dạng biểu thức bằng ring, đổi \"chẵn\" thành \"chia hết cho 2\" rồi gọi định lý.",
      "$n^2 + n = n(n + 1)$ is a product of consecutive numbers, so one factor is even. Mathlib already has Nat.even_mul_succ_self for exactly this. The proof rewrites the expression with ring, turns \"even\" into \"divisible by 2\", then cites the theorem.",
    ],
    code: code(String.raw`
import Mathlib.Algebra.Ring.Parity
import Mathlib.Tactic.Ring

example (n : ℕ) : 2 ∣ n ^ 2 + n := by
  have h : n ^ 2 + n = n * (n + 1) := by ring
  rw [h, ← even_iff_two_dvd]
  exact Nat.even_mul_succ_self n
`),
    lesson: { href: "/khoa-hoc/python?bai=modulo", label: ["Chia dư và chu kỳ", "Remainders and cycles"] },
  },
  {
    id: "lean-library",
    title: ["Dùng định lý có sẵn: √2 vô tỉ, số nguyên tố vô hạn", "Using library theorems: √2 is irrational, primes never end"],
    note: [
      "Mathlib chứa hơn 200 000 định lý đã được chứng minh. Hai định lý cổ điển này chỉ cần gọi tên: irrational_sqrt_two và Nat.exists_infinite_primes. Mệnh đề thứ hai nói: với mọi n luôn có số nguyên tố p ≥ n, tức là số nguyên tố không bao giờ hết.",
      "Mathlib holds more than 200,000 proved theorems. These two classics only need their names: irrational_sqrt_two and Nat.exists_infinite_primes. The second says that for every n there is a prime p ≥ n, so the primes never run out.",
    ],
    code: code(String.raw`
import Mathlib.RingTheory.Real.Irrational
import Mathlib.Data.Nat.Prime.Infinite

example : Irrational (√2) := irrational_sqrt_two

example (n : ℕ) : ∃ p, n ≤ p ∧ p.Prime := Nat.exists_infinite_primes n
`),
    lesson: { href: "/khoa-hoc/python?bai=sieve", label: ["Sàng số nguyên tố", "Sieve of Eratosthenes"] },
  },
  {
    id: "lean-deriv",
    title: ["Đạo hàm trên số thực", "Derivatives over the real numbers"],
    note: [
      "deriv f x là đạo hàm của f tại x, định nghĩa bằng giới hạn như trong sách. simp dùng quy tắc $(x^n)' = n x^{n-1}$ đã được chứng minh trong Mathlib. Khác SymPy: SymPy tính ra kết quả, còn Lean chứng minh kết quả đó đúng theo định nghĩa.",
      "deriv f x is the derivative of f at x, defined by a limit as in the textbook. simp uses the rule $(x^n)' = n x^{n-1}$, which Mathlib has proved. Unlike SymPy, which computes an answer, Lean proves the answer correct from the definition.",
    ],
    code: code(String.raw`
import Mathlib.Analysis.Calculus.Deriv.Pow
import Mathlib.Analysis.Normed.Field.Basic

example (x : ℝ) : deriv (fun x => x ^ 3) x = 3 * x ^ 2 := by simp
`),
    lesson: { href: "/t/derivative", label: ["Đạo hàm", "Derivatives"] },
  },
];

export const leanDrills: LeanDrill[] = [
  {
    id: "lean-drill-arith",
    q: "Điền số vào chỗ ___ để Lean chấp nhận: example : 7 * 8 - 6 = ___ := by norm_num",
    qEn: "Fill the blank so that Lean accepts it: example : 7 * 8 - 6 = ___ := by norm_num",
    steps: ["$7 \\cdot 8 = 56$.", "$56 - 6 = 50$. Điền số khác thì norm_num báo mục tiêu sai."],
    stepsEn: ["$7 \\cdot 8 = 56$.", "$56 - 6 = 50$. Any other number makes norm_num report a false goal."],
    answer: "50",
    template: "import Mathlib.Tactic.NormNum\n\nexample : 7 * 8 - 6 = ___ := by norm_num",
  },
  {
    id: "lean-drill-sum",
    q: "Điền số: example : ∑ i ∈ Finset.range 11, i ^ 2 = ___ := by simp [Finset.sum_range_succ]",
    qEn: "Fill the blank: example : ∑ i ∈ Finset.range 11, i ^ 2 = ___ := by simp [Finset.sum_range_succ]",
    steps: ["range 11 gồm 0, 1, …, 10, nên đây là $0^2 + 1^2 + \\dots + 10^2$.", "$\\frac{10 \\cdot 11 \\cdot 21}{6} = 385$, đúng với ví dụ NumPy ở trên."],
    stepsEn: ["range 11 is 0, 1, …, 10, so this is $0^2 + 1^2 + \\dots + 10^2$.", "$\\frac{10 \\cdot 11 \\cdot 21}{6} = 385$, matching the NumPy example above."],
    answer: "385",
    template: "import Mathlib.Algebra.BigOperators.Intervals\n\nexample : ∑ i ∈ Finset.range 11, i ^ 2 = ___ := by simp [Finset.sum_range_succ]",
  },
  {
    id: "lean-drill-deriv",
    q: "Điền số: example : deriv (fun x : ℝ => x ^ 4) 2 = ___ := by norm_num",
    qEn: "Fill the blank: example : deriv (fun x : ℝ => x ^ 4) 2 = ___ := by norm_num",
    steps: ["$(x^4)' = 4x^3$.", "Tại $x = 2$: $4 \\cdot 2^3 = 32$."],
    stepsEn: ["$(x^4)' = 4x^3$.", "At $x = 2$: $4 \\cdot 2^3 = 32$."],
    answer: "32",
    template: "import Mathlib.Analysis.Calculus.Deriv.Pow\nimport Mathlib.Analysis.Normed.Field.Basic\n\nexample : deriv (fun x : ℝ => x ^ 4) 2 = ___ := by norm_num",
  },
];
