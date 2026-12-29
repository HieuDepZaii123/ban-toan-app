/-
Chuyên đề an ninh mạng (môn Thuật toán): số học đồng dư, Euclid mở rộng, Fermat và Euler,
RSA và Diffie–Hellman với số nhỏ, nghịch lý ngày sinh, entropy mật khẩu, mật mã cổ điển.
Định lý tổng quát chứng minh cho mọi số; ví dụ số chứng minh bằng tính toán.
Chỉ dùng lõi Lean 4, không Mathlib.
-/
set_option maxRecDepth 100000

namespace BanToan.BaoMat

/-! ## Số học đồng dư: lấy dư ở từng bước không đổi kết quả -/

theorem mulMod (a b n : Nat) : a * b % n = (a % n) * (b % n) % n := Nat.mul_mod a b n

theorem addMod (a b n : Nat) : (a + b) % n = ((a % n) + (b % n)) % n := Nat.add_mod a b n

theorem powMod (a b n : Nat) : a ^ b % n = (a % n) ^ b % n := Nat.pow_mod a b n

/-! ## Thuật toán Euclid và đẳng thức Bézout -/

example : Nat.gcd 240 46 = 2 := by decide
example : (240 : Int) * (-9) + 46 * 47 = 2 := by decide
example : Nat.gcd 252 198 = 18 := by decide
example : (252 : Int) * 4 + 198 * (-5) = 18 := by decide
/-- Các bước chia của bài nghịch đảo 17 theo mô-đun 3120. -/
example : 3120 = 183 * 17 + 9 ∧ 17 = 1 * 9 + 8 ∧ 9 = 1 * 8 + 1 := by decide
example : (2 : Int) * 3120 - 367 * 17 = 1 := by decide
example : 17 * 2753 % 3120 = 1 := by decide
example : 7 * 23 % 40 = 1 := by decide

/-- Nghịch đảo là duy nhất theo mô-đun: hai nghịch đảo của a cho cùng số dư. -/
theorem inverseUnique (a x y n : Nat) (hx : a * x % n = 1 % n) (hy : a * y % n = 1 % n) :
    x % n = y % n := by
  have h1 : x * (a * y) % n = x % n := by
    rw [Nat.mul_mod, hy, ← Nat.mul_mod, Nat.mul_one]
  have h2 : y * (a * x) % n = y % n := by
    rw [Nat.mul_mod, hx, ← Nat.mul_mod, Nat.mul_one]
  have h3 : x * (a * y) = y * (a * x) := by
    rw [← Nat.mul_assoc, ← Nat.mul_assoc, Nat.mul_comm x a, Nat.mul_comm y a,
      Nat.mul_assoc, Nat.mul_assoc, Nat.mul_comm x y]
  rw [← h1, ← h2, h3]

/-! ## Fermat nhỏ và Euler: kiểm trọn trên mọi số dư -/

/-- Fermat với p = 13: mọi a từ 1 đến 12 thỏa a^12 ≡ 1. -/
theorem fermat13 : ∀ a, a < 13 → 0 < a → a ^ 12 % 13 = 1 := by decide
/-- Fermat với p = 7, dùng ở ví dụ 3^100. -/
theorem fermat7 : ∀ a, a < 7 → 0 < a → a ^ 6 % 7 = 1 := by decide

theorem ex3pow100 : 3 ^ 100 % 7 = 4 := by
  have h : 3 ^ 100 = (3 ^ 6) ^ 16 * 3 ^ 4 := by
    rw [← Nat.pow_mul, ← Nat.pow_add]
  rw [h, Nat.mul_mod, Nat.pow_mod]

set_option exponentiation.threshold 2000 in
theorem ex2pow1000 : 2 ^ 1000 % 13 = 3 := by
  have h : 2 ^ 1000 = (2 ^ 12) ^ 83 * 2 ^ 4 := by
    rw [← Nat.pow_mul, ← Nat.pow_add]
  rw [h, Nat.mul_mod, Nat.pow_mod]

/-- Hàm phi Euler bằng định nghĩa: đếm số từ 1 đến n nguyên tố cùng nhau với n. -/
def phi (n : Nat) : Nat := ((List.range n).map (· + 1)).countP (fun k => Nat.gcd k n == 1)

example : phi 55 = 40 := by native_decide
example : phi 77 = 60 := by native_decide
example : phi 3233 = 3120 := by native_decide
/-- Định lý Euler với n = 77 cho mọi a nguyên tố cùng nhau với 77. -/
theorem euler77 : ∀ a, a < 77 → Nat.gcd a 77 = 1 → a ^ 60 % 77 = 1 := by native_decide
example : 5 ^ 242 % 77 = 25 := by native_decide

/-! ## RSA: mã hóa rồi giải mã trả lại đúng mọi tin nhắn -/

/-- RSA với n = 55, e = 7, d = 23: đúng cho mọi tin nhắn m < 55. -/
theorem rsa55 : ∀ m, m < 55 → (m ^ 7 % 55) ^ 23 % 55 = m := by native_decide

/-- Lũy thừa theo mô-đun bằng bình phương liên tiếp, như máy tính làm. -/
def powModFast (b e n : Nat) : Nat :=
  if h : e = 0 then 1 % n
  else
    let half := powModFast b (e / 2) n
    let sq := half * half % n
    if e % 2 = 0 then sq else sq * (b % n) % n
termination_by e
decreasing_by omega

/-- RSA với n = 3233, e = 17, d = 2753: đúng cho mọi tin nhắn m < 3233. -/
theorem rsa3233 : ∀ m, m < 3233 → powModFast (powModFast m 17 3233) 2753 3233 = m := by native_decide
example : 65 ^ 17 % 3233 = 2790 := by native_decide
example : 2790 ^ 2753 % 3233 = 65 := by native_decide

/-! ## Diffie–Hellman: hai người luôn ra cùng một khóa -/

/-- Với mọi p, g, a, b: (g^a mod p)^b ≡ (g^b mod p)^a, nên khóa chung trùng nhau. -/
theorem dhAgree (p g a b : Nat) : (g ^ a % p) ^ b % p = (g ^ b % p) ^ a % p := by
  rw [← Nat.pow_mod, ← Nat.pow_mod, ← Nat.pow_mul, ← Nat.pow_mul, Nat.mul_comm]

example : 5 ^ 6 % 23 = 8 ∧ 5 ^ 15 % 23 = 19 ∧ 19 ^ 6 % 23 = 2 ∧ 8 ^ 15 % 23 = 2 := by decide
example : 5 ^ 4 % 23 = 4 ∧ 5 ^ 9 % 23 = 11 ∧ 11 ^ 4 % 23 = 13 ∧ 4 ^ 9 % 23 = 13 := by decide

/-! ## Nghịch lý ngày sinh: tính đúng bằng số hữu tỉ -/

/-- Xác suất k người không ai trùng ngày sinh. -/
def noShare (k : Nat) : Rat := ((List.range k).map (fun i => ((365 - i : Nat) : Rat) / 365)).foldl (· * ·) 1

theorem birthday23 : 1 - noShare 23 > 1 / 2 := by native_decide
theorem birthday22 : 1 - noShare 22 < 1 / 2 := by native_decide
example : 1 - noShare 30 > 705 / 1000 ∧ 1 - noShare 30 < 707 / 1000 := by native_decide

/-! ## Mật khẩu: số khả năng và số bit -/

/-- 8 chữ thường có từ 37 đến 38 bit. -/
example : 2 ^ 37 < 26 ^ 8 ∧ 26 ^ 8 < 2 ^ 38 := by decide
example : 26 ^ 8 = 208827064576 := by decide
/-- 14 chữ thường mạnh hơn 10 ký tự chữ thường và chữ số. -/
example : 36 ^ 10 < 26 ^ 14 := by decide
/-- 12 ký tự từ 94 ký tự in được có từ 78 đến 79 bit. -/
example : 2 ^ 78 < 94 ^ 12 ∧ 94 ^ 12 < 2 ^ 79 := by decide

/-! ## Mật mã cổ điển -/

/-- Caesar: giải mã sau khi mã hóa trả lại đúng chữ, với mọi chữ x và mọi khóa k. -/
theorem caesarInverse (x k : Nat) (hx : x < 26) : ((x + k) % 26 + (26 - k % 26)) % 26 = x := by
  omega

/-- Affine E(x) = 5x + 8, D(y) = 21(y − 8): đúng cho cả 26 chữ. -/
theorem affineInverse : ∀ x, x < 26 → 21 * ((5 * x + 8) % 26 + 26 - 8) % 26 = x := by decide

/-- Có đúng 12 giá trị a dùng được cho mật mã affine (nguyên tố cùng nhau với 26). -/
example : ((List.range 26).filter (fun a => Nat.gcd a 26 == 1)).length = 12 := by decide

end BanToan.BaoMat
