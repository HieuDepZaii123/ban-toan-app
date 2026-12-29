/- Tâm tỉ cự, ba điểm thẳng hàng, hình bình hành. Lean 4.24 lõi, không cần Mathlib. Chạy: npm run check:content-lean. -/
namespace BanToan.VectoHinhBinhHanh

theorem sqNn (x : Rat) : 0 ≤ x*x := by
  rcases @Rat.le_total 0 x with h | h
  · exact Rat.mul_nonneg h h
  · have h' : 0 ≤ -x := by grind
    have := Rat.mul_nonneg h' h'; grind

/-! Tâm tỉ cự: định lý tổng quát (một tọa độ; mặt phẳng là hai tọa độ độc lập) -/
-- Nếu s·I = aA + bB + cC với s = a + b + c thì a(A − M) + b(B − M) + c(C − M) = s(I − M) với mọi M.
theorem reduce (a b c A B C I M : Rat) (hI : (a+b+c)*I = a*A + b*B + c*C) :
    a*(A-M) + b*(B-M) + c*(C-M) = (a+b+c)*(I-M) := by grind
-- Tổng bình phương: aMA² + bMB² + cMC² = s·MI² + (aIA² + bIB² + cIC²), từng tọa độ.
theorem sumSq (a b c A B C I M : Rat) (hI : (a+b+c)*I = a*A + b*B + c*C) :
    a*(M-A)^2 + b*(M-B)^2 + c*(M-C)^2 = (a+b+c)*(M-I)^2 + (a*(I-A)^2 + b*(I-B)^2 + c*(I-C)^2) := by grind
-- Hệ quả: với s > 0, tổng nhỏ nhất tại M = I.
theorem sumSqMin (a b c A B C I M : Rat) (hI : (a+b+c)*I = a*A + b*B + c*C) (hs : 0 < a+b+c) :
    a*(I-A)^2 + b*(I-B)^2 + c*(I-C)^2 ≤ a*(M-A)^2 + b*(M-B)^2 + c*(M-C)^2 := by
  have h1 := sqNn (M-I)
  have h2 : 0 ≤ (a+b+c)*((M-I)*(M-I)) := Rat.mul_nonneg (by grind) h1
  rw [sumSq a b c A B C I M hI]; grind
-- Tổng hệ số bằng 0: tổng vectơ không phụ thuộc M.
theorem zeroSum (a b c A B C M : Rat) (h : a+b+c = 0) :
    a*(A-M) + b*(B-M) + c*(C-M) = a*A + b*B + c*C := by grind

/-! Các ví dụ và bài luyện (hoành độ, tung độ) -/
-- I với IA + 2IB = 0, A(1;2), B(7;5): I = (5;4) và thử lại.
example : ((1:Rat)+2*7)/3 = 5 ∧ ((2:Rat)+2*5)/3 = 4 := by grind
example : ((1:Rat)-5) + 2*(7-5) = 0 ∧ ((2:Rat)-4) + 2*(5-4) = 0 := by grind
-- 2IA − IB = 0, A(1;1), B(3;5): I = (−1;−3).
example : (2:Rat)*(1-(-1)) - (3-(-1)) = 0 ∧ (2:Rat)*(1-(-3)) - (5-(-3)) = 0 := by grind
-- Ba điểm A(0;0), B(6;0), C(0;6), hệ số 1, 2, 3: I = (2;3); hệ số 1, 1, 2: I = (3/2;3).
example : ((0:Rat)+2*6+3*0)/6 = 2 ∧ ((0:Rat)+2*0+3*6)/6 = 3 := by grind
example : ((0:Rat)+6+2*0)/4 = 3/2 ∧ ((0:Rat)+0+2*6)/4 = 3 := by grind
-- Độ dài nhỏ nhất: |MA + MB + MC| tại M(2;0) bằng 6 (bình phương 36); |MA + 2MB + 3MC| tại M(0;3) bằng 12 (bình phương 144).
example : (((0:Rat)-2)+(6-2)+(0-2))^2 + ((0-0)+(0-0)+(6-0))^2 = 6^2 := by grind
example : (((0:Rat)-0)+2*(6-0)+3*(0-0))^2 + ((0-3)+2*(0-3)+3*(6-3))^2 = 12^2 := by grind
-- Với M chạy trên trục hoành, |MA + MB + MC|² = 9((x − 2)² + 4) ≥ 36, mọi x.
theorem minOnAxis (x : Rat) : 36 ≤ ((0-x)+(6-x)+(0-x))^2 + ((0:Rat)+0+6)^2 := by
  have := sqNn (x-2); grind
-- Tổng bình phương nhỏ nhất: 48 tại G(2;2); luyện 6 tại (2;0); bài thực tế 102 tại (2;3).
theorem ex48 (x y : Rat) : (x^2+y^2) + ((x-6)^2+y^2) + (x^2+(y-6)^2) = 3*((x-2)^2+(y-2)^2) + 48 := by grind
theorem ex6 (x y : Rat) : (x^2+y^2) + 2*((x-3)^2+y^2) = 3*((x-2)^2+y^2) + 6 := by grind
theorem ex102 (x y : Rat) : (x^2+y^2) + 2*((x-6)^2+y^2) + 3*(x^2+(y-6)^2) = 6*((x-2)^2+(y-3)^2) + 102 := by grind
-- Tập hợp điểm: vectơ hằng BA + BC = (−12;6), độ dài bình phương 180 = 9·20, nên MG = 2√5.
example : ((0:Rat)-6) + (0-6) = -12 ∧ ((0:Rat)-0) + (6-0) = 6 ∧ (12:Rat)^2 + 6^2 = 3^2 * 20 := by grind
-- Luyện: |MA + MB| = |MA − MB| với A(0;0), B(4;0) ⇔ M thuộc đường tròn tâm (2;0) bán kính 2, mọi M.
theorem circleLocus (x y : Rat) :
    ((0-x)+(4-x))^2 + ((0-y)+(0-y))^2 = ((0-x)-(4-x))^2 + ((0-y)-(0-y))^2 ↔ (x-2)^2 + y^2 = 4 := by
  constructor <;> intro h <;> grind

/-! Ba điểm thẳng hàng -/
-- Bằng vectơ cơ sở (hệ số theo a = AB, b = AC): MP = −3·MN.
example : (-3:Rat)*(-1/2) = 3/2 ∧ (-3:Rat)*(1/3) = -1 := by grind
example : (2:Rat) - 1/2 = 3/2 ∧ (-1:Rat) - 0 = -1 := by grind
-- Luyện: BI = (5/6)·BK với AI = (1/6)(a + b), AK = (1/5) b.
example : (1:Rat)/6 - 1 = 5/6*(-1) ∧ (1:Rat)/6 = 5/6*(1/5) := by grind
-- Định lý tổng quát cho cách vectơ: MP = k·MN thì định thức tọa độ bằng 0.
theorem collinear (u v k : Rat) (p q : Rat) (hp : p = k*u) (hq : q = k*v) : u*q - v*p = 0 := by grind
-- Ví dụ tiên đề Euclid trên tọa độ: A(0;0), B(4;0), C(1;3), D = A + C − B, E = A + B − C.
example : (0:Rat)+1-4 = -3 ∧ (0:Rat)+3-0 = 3 ∧ (0:Rat)+4-1 = 3 ∧ (0:Rat)+0-3 = -3 := by grind
example : (-3:Rat)*(-3) - 3*3 = 0 := by grind
-- Luyện đường trung bình: M(0;2), N(3;2), K(1;2) với A(0;4), B(0;0), C(6;0), H(2;0).
example : ((0:Rat)+0)/2 = 0 ∧ ((4:Rat)+0)/2 = 2 ∧ ((0:Rat)+6)/2 = 3 ∧ ((4:Rat)+0)/2 = 2 ∧ ((0:Rat)+2)/2 = 1 := by grind
example : ((3:Rat)-0)*(2-2) - (2-2)*(1-0) = 0 := by grind
-- Tổng quát: trung điểm hai cạnh từ cùng đỉnh, tọa độ: MN song song BC và MK song song BH, mọi tọa độ.
theorem midline (ax ay bx by_ cx cy : Rat) :
    ((ax+cx)/2 - (ax+bx)/2) * (cy - by_) - ((ay+cy)/2 - (ay+by_)/2) * (cx - bx) = 0 := by grind

/-! Hình bình hành -/
-- Quy tắc: AC = AB + AD, DB = AB − AD; đẳng thức đường chéo và hiệu bình phương đường chéo.
theorem diag (a1 a2 b1 b2 : Rat) :
    ((a1+b1)^2+(a2+b2)^2) + ((a1-b1)^2+(a2-b2)^2) = 2*((a1^2+a2^2)+(b1^2+b2^2)) ∧
    ((a1+b1)^2+(a2+b2)^2) - ((a1-b1)^2+(a2-b2)^2) = 4*(a1*b1+a2*b2) := by constructor <;> grind
-- Hai đường chéo cắt nhau tại trung điểm mỗi đường khi D = A + C − B, mọi tọa độ.
theorem midpoints (ax ay bx by_ cx cy : Rat) :
    (ax + cx)/2 = (bx + (ax+cx-bx))/2 ∧ (ay + cy)/2 = (by_ + (ay+cy-by_))/2 := by constructor <;> grind
-- Ví dụ AB = 5, AD = 3, góc 60°: với a·b = 15/2 thì AC² = 49, BD² = 19.
example : (25:Rat) + 9 + 2*(15/2) = 49 ∧ (25:Rat) + 9 - 2*(15/2) = 19 ∧ (49:Rat) + 19 = 2*(25+9) := by grind
-- Luyện: C = B + D − A = (5;4), diện tích |4·3 − 1·1| = 11.
example : (4:Rat)+1 = 5 ∧ (1:Rat)+3 = 4 ∧ (4:Rat)*3 - 1*1 = 11 := by grind
-- Lớp 8: góc A = 70° cho B = 110°, C = 70°; AD = 6, OA = 5; luyện A − B = 40° cho 110° và 70°.
example : (180:Rat) - 70 = 110 ∧ (28:Rat)/2 - 8 = 6 ∧ (10:Rat)/2 = 5 := by grind
example (A B : Rat) (h1 : A + B = 180) (h2 : A - B = 40) : A = 110 ∧ B = 70 := by constructor <;> grind
-- Lớp 8: A(0;0), B(4;1), C(5;5), D(1;4) là hình thoi không vuông.
example : ((0:Rat)+5)/2 = (4+1)/2 ∧ ((0:Rat)+5)/2 = (1+4)/2 := by grind
example : (4:Rat)^2+1^2 = 1^2+4^2 ∧ (5:Rat)^2+5^2 = 50 ∧ ((1:Rat)-4)^2+(4-1)^2 = 18 := by grind
-- Luyện: A(1;1), B(4;2), C(3;5), D(0;4) là hình vuông (cùng trung điểm, hai cạnh kề bằng nhau, hai đường chéo bằng nhau).
example : ((1:Rat)+3)/2 = (4+0)/2 ∧ ((1:Rat)+5)/2 = (2+4)/2 := by grind
example : ((4:Rat)-1)^2+(2-1)^2 = ((0:Rat)-1)^2+(4-1)^2 ∧ ((3:Rat)-1)^2+(5-1)^2 = ((0:Rat)-4)^2+(4-2)^2 := by grind

end BanToan.VectoHinhBinhHanh
