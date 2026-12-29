/-
Tám năng lực tư duy toán học (trang /nang-luc): các định lý của phần Chứng minh và Khái quát hóa.
Mỗi định lý mang đúng tên mà bài tương ứng trong src/content/nangLuc ghi ở trường `lean`.
Chỉ dùng lõi Lean 4, không Mathlib.
-/
namespace BanToan.NangLuc

/-- Ví dụ mẫu: tổng hai số lẻ là số chẵn, $(2a+1)+(2b+1)=2(a+b+1)$. -/
theorem oddAddOdd (a b : Nat) : (2 * a + 1) + (2 * b + 1) = 2 * (a + b + 1) := by omega

/-- Lớp 1–5: chia hết cho 10 thì chia hết cho 5, vì $10k=5(2k)$. -/
theorem div10Div5 (k : Nat) : 10 * k = 5 * (2 * k) := by omega

/-- Lớp 1–5: tổng hai số chẵn, $2a+2b=2(a+b)$. -/
theorem evenAddEven (a b : Nat) : 2 * a + 2 * b = 2 * (a + b) := by omega

/-- Lớp 1–5: số có hai chữ số chia hết cho 3 khi tổng hai chữ số chia hết cho 3. -/
theorem twoDigitDiv3 (a b : Nat) (h : (a + b) % 3 = 0) : (10 * a + b) % 3 = 0 := by omega

/-- Lớp 6–9: tích hai số tự nhiên liên tiếp chia hết cho 2 (chia hai trường hợp chẵn, lẻ). -/
theorem consecutiveEven (n : Nat) : n * (n + 1) % 2 = 0 := by
  rw [Nat.mul_mod]
  have h : n % 2 = 0 ∨ n % 2 = 1 := by omega
  rcases h with h | h
  · rw [h]; simp
  · have h' : (n + 1) % 2 = 0 := by omega
    rw [h']; simp

/-- Lớp 6–9: bình phương của một tổng. -/
theorem sqSum (a b : Nat) : (a + b) ^ 2 = a ^ 2 + 2 * a * b + b ^ 2 := by
  simp only [Nat.pow_two, Nat.add_mul, Nat.mul_add, Nat.two_mul, Nat.mul_comm b a]
  omega

/-- Lớp 6–9: tổng ba số tự nhiên liên tiếp là $3(n+1)$. -/
theorem threeConsecutive (n : Nat) : n + (n + 1) + (n + 2) = 3 * (n + 1) := by omega

/-- Tổng $n$ số lẻ đầu tiên: $1+3+\dots+(2n-1)$. -/
def oddSum : Nat → Nat
  | 0 => 0
  | n + 1 => oddSum n + (2 * n + 1)

/-- Lớp 10–12: quy nạp, tổng $n$ số lẻ đầu tiên bằng $n^2$. -/
theorem oddSumEq (n : Nat) : oddSum n = n * n := by
  induction n with
  | zero => rfl
  | succ k ih => simp only [oddSum, ih, Nat.succ_mul, Nat.mul_succ]; omega

example : oddSum 4 = 16 := by decide

/-- Lớp 10–12: phản chứng, nếu $n^2$ chẵn thì $n$ chẵn. -/
theorem sqEvenEven (n : Nat) (h : n * n % 2 = 0) : n % 2 = 0 := by
  rw [Nat.mul_mod] at h
  have h0 : n % 2 = 0 ∨ n % 2 = 1 := by omega
  rcases h0 with h1 | h1
  · exact h1
  · rw [h1] at h; simp at h

/-- Bình phương của một số nguyên không âm. -/
theorem sqNonneg (x : Int) : 0 ≤ x * x := by
  rcases Int.le_total 0 x with h | h
  · exact Int.mul_nonneg h h
  · have h' : 0 ≤ -x := by omega
    have := Int.mul_nonneg h' h'
    rwa [Int.neg_mul_neg] at this

/-- Lớp 10–12: $a^2+b^2\ge2ab$, vì hiệu hai vế là $(a-b)^2\ge0$. -/
theorem amGmTwo (a b : Int) : 2 * a * b ≤ a ^ 2 + b ^ 2 := by
  have h := sqNonneg (a - b)
  have e : (a - b) * (a - b) = a * a + b * b - 2 * (a * b) := by
    simp only [Int.sub_mul, Int.mul_sub, Int.mul_comm b a]
    omega
  have p : a ^ 2 + b ^ 2 = a * a + b * b := by simp [Int.pow_succ]
  rw [p, Int.mul_assoc]
  omega

/-! Phản ví dụ được kiểm bằng tính toán. -/

/-- $n^2+n+41$ tại $n=40$ bằng $41^2$. -/
example : 40 ^ 2 + 40 + 41 = 41 * 41 := by decide
/-- Số Fermat thứ năm có ước $641$ (Euler, 1732). -/
example : 2 ^ 32 + 1 = 641 * 6700417 := by decide
/-- $2^3<3^2$: phản ví dụ cho $2^n>n^2$. -/
example : 2 ^ 3 < 3 ^ 2 := by decide

end BanToan.NangLuc
