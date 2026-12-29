/- Diện tích hình phẳng và nguyên hàm đa thức. Lean 4.24 lõi không có tích phân trên số thực, nên với hàm đa thức
   ta chứng minh F' = f bằng số đối ngẫu (h² = 0 thì F(x + h) = F(x) + h·f(x)), xét dấu của hàm,
   rồi tính F(b) − F(a) theo định lý Newton–Leibniz. Chạy: npm run check:content-lean. -/
namespace BanToan.TichPhan

-- y = x² − 1 trên [0;2]: F = x³/3 − x; dấu âm trên [0;1], dương trên [1;2]; diện tích 2/3 + 4/3 = 2.
theorem d1 (x h : Rat) (hh : h*h = 0) : (x+h)^3/3 - (x+h) = (x^3/3 - x) + h*(x^2-1) := by grind
theorem s1a (x : Rat) (h0 : 0 ≤ x) (h1 : x ≤ 1) : x^2 - 1 ≤ 0 := by
  have : 0 ≤ (1-x)*(1+x) := Rat.mul_nonneg (by grind) (by grind); grind
theorem s1b (x : Rat) (h1 : 1 ≤ x) : 0 ≤ x^2 - 1 := by
  have : 0 ≤ (x-1)*(x+1) := Rat.mul_nonneg (by grind) (by grind); grind
example : -(((1:Rat)^3/3 - 1) - (0^3/3 - 0)) + (((2:Rat)^3/3 - 2) - (1^3/3 - 1)) = 2 := by grind
example : ((2:Rat)^3/3 - 2) - (0^3/3 - 0) = 2/3 := by grind
-- Hai đồ thị và trục tung: y = 2 − x nằm trên y = x² trên [0;1]; F = 2x − x²/2 − x³/3; diện tích 7/6.
theorem d2 (x h : Rat) (hh : h*h = 0) :
    2*(x+h) - (x+h)^2/2 - (x+h)^3/3 = (2*x - x^2/2 - x^3/3) + h*(2 - x - x^2) := by grind
theorem s2 (x : Rat) (h0 : 0 ≤ x) (h1 : x ≤ 1) : 0 ≤ 2 - x - x^2 := by
  have : 0 ≤ (1-x)*(x+2) := Rat.mul_nonneg (by grind) (by grind); grind
example : (2*(1:Rat) - 1^2/2 - 1^3/3) - 0 = 7/6 := by grind
-- Theo biến y: x = y² (trái) và x = y + 2 (phải); F = y²/2 + 2y − y³/3; diện tích 10/3 trên [0;2] và 9/2 trên [−1;2].
theorem d3 (y h : Rat) (hh : h*h = 0) :
    (y+h)^2/2 + 2*(y+h) - (y+h)^3/3 = (y^2/2 + 2*y - y^3/3) + h*(y + 2 - y^2) := by grind
theorem s3 (y : Rat) (h0 : -1 ≤ y) (h2 : y ≤ 2) : 0 ≤ y + 2 - y^2 := by
  have : 0 ≤ (2-y)*(y+1) := Rat.mul_nonneg (by grind) (by grind); grind
example : ((2:Rat)^2/2 + 2*2 - 2^3/3) - 0 = 10/3 := by grind
example : ((2:Rat)^2/2 + 2*2 - 2^3/3) - ((-1:Rat)^2/2 + 2*(-1) - (-1)^3/3) = 9/2 := by grind
-- Tiếp tuyến của y = x² tại (1;1) là y = 2x − 1; miền với trục hoành có diện tích 1/3 − 1/4 = 1/12.
theorem tangent (x : Rat) : x^2 - (2*x - 1) = (x-1)^2 := by grind
example : (1:Rat)^3/3 - (1/2)*(1/2)*1 = 1/12 := by grind
-- Tách theo x: ∫₀^{1/2} x² + ∫_{1/2}^{1} (x − 1)², với nguyên hàm x³/3 và (x − 1)³/3.
theorem d4 (x h : Rat) (hh : h*h = 0) : (x+h-1)^3/3 = (x-1)^3/3 + h*(x-1)^2 := by grind
example : (((1:Rat)/2)^3/3 - 0) + ((((1:Rat)-1)^3/3) - (((1:Rat)/2-1)^3/3)) = 1/12 := by grind
-- Luyện: tiếp tuyến tại (2;4) là y = 4x − 4, hiệu là (x − 2)²; ∫₀² (x − 2)² dx = 8/3.
theorem tangent2 (x : Rat) : x^2 - (4*x - 4) = (x-2)^2 := by grind
example : (((2:Rat)-2)^3/3) - ((0-2:Rat)^3/3) = 8/3 := by grind
-- Phân thức: (x² + 1)/x = x + 1/x với x ≠ 0 (phần logarit để SymPy kiểm).
theorem split (x : Rat) (hx : x ≠ 0) : (x^2+1)/x = x + 1/x := by
  grind
-- Tách phân thức: 1/(x² − 1) = (1/2)(1/(x − 1) − 1/(x + 1)) với x ≠ ±1.
theorem pf (x : Rat) (h1 : x - 1 ≠ 0) (h2 : x + 1 ≠ 0) :
    1/((x-1)*(x+1)) = (1/2)*(1/(x-1) - 1/(x+1)) := by
  grind

end BanToan.TichPhan
