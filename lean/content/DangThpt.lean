/- Dạng bài THPT mới: hàm bậc hai, dãy số, tổ hợp, thống kê ghép nhóm. Lean 4.24 lõi, không cần Mathlib. Chạy: npm run check:content-lean. -/
namespace BanToan.DangThpt

def choose : Nat → Nat → Nat
  | _, 0 => 1
  | 0, _+1 => 0
  | n+1, k+1 => choose n k + choose n (k+1)

/-! Hàm bậc hai -/
-- Vi-ét: biểu thức đối xứng qua S và P, đúng với mọi hai số.
theorem vieta_sq (a b : Rat) : a^2 + b^2 = (a+b)^2 - 2*(a*b) := by grind
theorem vieta_cube (a b : Rat) : a^3 + b^3 = (a+b)^3 - 3*(a*b)*(a+b) := by grind
-- Ví dụ x² − 5x + 3: S = 5, P = 3.
example : (5:Rat)^2 - 2*3 = 19 ∧ (5:Rat)^3 - 3*3*5 = 80 := by grind
-- Luyện: S = 3, P = −5.
example : (3:Rat)^2 - 2*(-5) = 19 ∧ (3:Rat)/(-5) = -3/5 := by grind
-- Trùng phương: phân tích nhân tử, mọi x.
theorem biquad (x : Rat) : x^4 - 5*x^2 + 4 = (x-1)*(x+1)*(x-2)*(x+2) := by grind
theorem biquad2 (x : Rat) : x^4 - x^2 - 12 = (x-2)*(x+2)*(x^2+3) := by grind
-- GTLN, GTNN trên đoạn: x² − 4x + 1 trên [0;3] có GTNN −3 tại 2, GTLN 1 tại 0.
theorem minQ (x : Rat) : x^2 - 4*x + 1 = (x-2)^2 - 3 := by grind
theorem maxQ (x : Rat) (h0 : 0 ≤ x) (h3 : x ≤ 3) : x^2 - 4*x + 1 ≤ 1 := by
  have : 0 ≤ x*(4-x) := Rat.mul_nonneg h0 (by grind)
  grind
-- Luyện −x² + 2x + 3 trên [2;4]: GTLN 3 tại 2, GTNN −5 tại 4.
theorem maxL (x : Rat) (h2 : 2 ≤ x) : -x^2 + 2*x + 3 ≤ 3 := by
  have : 0 ≤ x*(x-2) := Rat.mul_nonneg (by grind) (by grind)
  grind
theorem minL (x : Rat) (h2 : 2 ≤ x) (h4 : x ≤ 4) : -5 ≤ -x^2 + 2*x + 3 := by
  have : 0 ≤ (4-x)*(x+2) := Rat.mul_nonneg (by grind) (by grind)
  grind

/-! Dãy số -/
def sumTo (f : Nat → Nat) : Nat → Nat
  | 0 => 0
  | n+1 => sumTo f n + f (n+1)
-- Quy nạp: 1 + 3 + … + (2n − 1) = n², và 2(1 + 2 + … + n) = n(n + 1).
theorem sumOdd (n : Nat) : sumTo (fun k => 2*k-1) n = n*n := by
  induction n with
  | zero => rfl
  | succ n ih => simp only [sumTo, ih]; grind
theorem sumNat (n : Nat) : 2 * sumTo (fun k => k) n = n*(n+1) := by
  induction n with
  | zero => rfl
  | succ n ih => simp only [sumTo]; grind
example : sumTo (fun k => 2*k-1) 50 = 2500 := by decide
example : sumTo (fun k => 5 + 3*(k-1)) 20 = 670 := by decide
-- Lãi kép: 100·1,06⁵ ≈ 133,82; gửi 10 mỗi năm, lãi 5%, sau 3 năm ≈ 33,10.
example : (13381.5:Rat) ≤ 10000*(106/100)^5 ∧ 10000*(106/100:Rat)^5 < 13382.5 := by native_decide
example : (3309.5:Rat) ≤ 1000*(105/100 + (105/100)^2 + (105/100)^3) ∧
    1000*((105:Rat)/100 + (105/100)^2 + (105/100)^3) < 3310.5 := by native_decide

/-! Tổ hợp -/
-- Chia kẹo Euler: nghiệm nguyên không âm của x + y + z = 10 có C(12,2) = 66; luyện C(9,3) = 84.
example : choose 12 2 = 66 ∧ choose 9 3 = 84 := by decide
-- Đếm trực tiếp số bộ (x, y, z) không âm có tổng 10.
example : ((List.range 11).flatMap fun x => (List.range 11).filter fun y => x + y ≤ 10).length = 66 := by decide
-- Bao hàm loại trừ, đếm trực tiếp: từ 1 đến 100 chia hết cho 2 hoặc 3; từ 1 đến 1000 chia hết cho 3 hoặc 5.
example : ((List.range 101).filter fun n => n ≥ 1 && (n % 2 == 0 || n % 3 == 0)).length = 67 := by decide
set_option maxRecDepth 100000 in
example : ((List.range 1001).filter fun n => n ≥ 1 && (n % 3 == 0 || n % 5 == 0)).length = 467 := by decide
-- Số hạng không chứa x: (x + 2/x²)⁶ ứng với k = 2 (6 − 3k = 0), (x² − 1/x)⁹ ứng với k = 6 (18 − 3k = 0).
example : 6 - 3*2 = 0 ∧ choose 6 2 * 2^2 = 60 := by decide
example : 18 - 3*6 = 0 ∧ choose 9 6 = 84 := by decide

/-! Thống kê ghép nhóm -/
example : (10:Rat) + (12-5)/((12-5)+(12-8))*10 = 180/11 := by grind
example : (60:Rat) + (15-9)/((15-9)+(15-6))*10 = 64 := by grind
example : (10:Rat) + (25/2-5)/12*10 = 65/4 := by grind
example : (60:Rat) + (33/2-12)/15*10 = 63 := by grind
-- Khoảng tứ phân vị và ngoại lai: Q1 = 4, Q3 = 9, ngưỡng 9 + 1,5·5 = 16,5 < 30; luyện IQR = 6, ngưỡng 27,5 < 40.
example : (9:Rat) + 3/2*(9-4) = 33/2 ∧ (33/2:Rat) < 30 := by grind
example : (37:Rat)/2 - 25/2 = 6 ∧ (37:Rat)/2 + 3/2*6 = 55/2 ∧ (55/2:Rat) < 40 := by grind

end BanToan.DangThpt
