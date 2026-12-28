/- Dạng bài đại học mới: phân phối nhị thức, cực trị hai biến, đại số tuyến tính. Lean 4.24 lõi, không cần Mathlib. Chạy: npm run check:content-lean. -/
namespace BanToan.DangDaiHoc

def choose : Nat → Nat → Nat
  | _, 0 => 1
  | 0, _+1 => 0
  | n+1, k+1 => choose n k + choose n (k+1)

theorem sqNn (x : Rat) : 0 ≤ x*x := by
  rcases @Rat.le_total 0 x with h | h
  · exact Rat.mul_nonneg h h
  · have h' : 0 ≤ -x := by grind
    have := Rat.mul_nonneg h' h'; grind

/-! Phân phối nhị thức -/
example : (choose 5 2 : Rat) * (1/4)^2 * (3/4)^3 = 135/512 := by
  have : choose 5 2 = 10 := by decide
  rw [this]; grind
example : (choose 4 2 : Rat) * (1/2)^4 = 3/8 := by
  have : choose 4 2 = 6 := by decide
  rw [this]; grind
-- Kỳ vọng nhị thức E = np: n = 4, p = 1/2 cho E = 2, tính trực tiếp từ bảng phân phối.
example : (0*choose 4 0 + 1*choose 4 1 + 2*choose 4 2 + 3*choose 4 3 + 4*choose 4 4 : Rat) / 2^4 = 2 := by
  have h : (choose 4 0, choose 4 1, choose 4 2, choose 4 3, choose 4 4) = (1,4,6,4,1) := by decide
  simp only [Prod.mk.injEq] at h; obtain ⟨h0,h1,h2,h3,h4⟩ := h
  rw [h0,h1,h2,h3,h4]; grind

/-! Cực trị hàm hai biến -/
theorem twoVar (x y : Rat) : x^2 + y^2 - 2*x + 4*y = (x-1)^2 + (y+2)^2 - 5 := by grind
theorem twoVarMin (x y : Rat) : -5 ≤ x^2 + y^2 - 2*x + 4*y := by
  have hx := sqNn (x-1)
  have hy := sqNn (y+2)
  grind
-- Luyện x³ − 3x + y²: f + 2 = (x − 1)²(x + 2) + y², nên (1;0) là cực tiểu địa phương (với x > −2).
theorem cubic (x y : Rat) : x^3 - 3*x + y^2 + 2 = (x-1)^2*(x+2) + y^2 := by grind
-- Hai điểm dừng: đạo hàm riêng 3x² − 3 và 2y bằng 0 tại (1;0) và (−1;0); tại (−1;0) định thức Hessian 6x·2 = −12 < 0 nên là điểm yên ngựa.
example : 3*(1:Rat)^2 - 3 = 0 ∧ 3*(-1:Rat)^2 - 3 = 0 ∧ 6*(-1:Rat)*2 = -12 := by grind

/-! Đại số tuyến tính (tính trên số nguyên) -/
-- Định thức cấp ba theo quy tắc Sarrus.
def det3 (a b c d e f g h i : Int) : Int := a*e*i + b*f*g + c*d*h - c*e*g - a*f*h - b*d*i
example : det3 1 2 3 0 1 4 5 6 0 = 1 := by decide
example : det3 2 0 1 1 3 2 1 1 1 = 0 := by decide
-- Nhân hai ma trận cấp hai.
def mul2 (a b c d e f g h : Int) : Int × Int × Int × Int := (a*e+b*g, a*f+b*h, c*e+d*g, c*f+d*h)
-- Nghịch đảo: A·B = I và B·A = I.
example : mul2 2 1 5 3 3 (-1) (-5) 2 = (1,0,0,1) ∧ mul2 3 (-1) (-5) 2 2 1 5 3 = (1,0,0,1) := by decide
-- Luyện: [[4,7],[2,6]]·[[6,−7],[−2,4]] = 10·I, nên nghịch đảo là (1/10)[[6,−7],[−2,4]].
example : mul2 4 7 2 6 6 (-7) (-2) 4 = (10,0,0,10) ∧ mul2 6 (-7) (-2) 4 4 7 2 6 = (10,0,0,10) := by decide
-- Giá trị riêng: A v = λ v.
def app2 (a b c d x y : Int) : Int × Int := (a*x+b*y, c*x+d*y)
example : app2 4 1 2 3 1 1 = (5*1, 5*1) ∧ app2 4 1 2 3 1 (-2) = (2*1, 2*(-2)) := by decide
example : app2 2 1 1 2 1 1 = (3*1, 3*1) ∧ app2 2 1 1 2 1 (-1) = (1, -1) := by decide
-- Đa thức đặc trưng của [[4,1],[2,3]] là λ² − 7λ + 10 = (λ − 5)(λ − 2), mọi λ.
theorem charPoly (l : Int) : (4-l)*(3-l) - 1*2 = (l-5)*(l-2) := by grind

end BanToan.DangDaiHoc
