/- Cấu trúc vốn: Modigliani–Miller và lý thuyết đánh đổi. Lean 4.24 lõi, không cần Mathlib. Chạy: npm run check:content-lean. -/
namespace BanToan.CauTrucVon

theorem sqNn (x : Rat) : 0 ≤ x*x := by
  rcases @Rat.le_total 0 x with h | h
  · exact Rat.mul_nonneg h h
  · have h' : 0 ≤ -x := by grind
    have := Rat.mul_nonneg h' h'; grind

/-! Không thuế -/
-- Homemade leverage: mua tỉ lệ α cổ phần U và tự vay αD cho đúng dòng tiền của tỉ lệ α cổ phần L.
theorem homemade (α X D r : Rat) : α*X - r*(α*D) = α*(X - r*D) := by grind
-- MM II suy từ MM I: nếu E r_E + D r_D = (D + E) r_A thì E r_E = E r_A + D (r_A − r_D).
theorem mm2 (E D rE rD rA : Rat) (h : E*rE + D*rD = (D+E)*rA) : E*rE = E*rA + D*(rA - rD) := by grind
-- WACC không đổi: nếu E r_E = E r_A + D (r_A − r_D) thì (E r_E + D r_D)/(D + E) = r_A.
theorem wacc (E D rE rD rA : Rat) (hV : D + E ≠ 0) (h : E*rE = E*rA + D*(rA - rD)) :
    (E*rE + D*rD)/(D+E) = rA := by grind
-- Ví dụ: r_E = 15% + 1·5% = 20%, WACC = 15%; luyện nợ 300: r_E = 120/700, WACC = 15%.
example : (15:Rat)/100 + (500/500)*(15/100 - 10/100) = 20/100 ∧ (100:Rat)/500 = 20/100 := by grind
example : (1:Rat)/2*(20/100) + 1/2*(10/100) = 15/100 := by grind
example : (15:Rat)/100 + 300/700*(15/100-10/100) = 120/700 ∧ ((150:Rat)-30)/700 = 120/700 := by grind
example : (700:Rat)/1000*(120/700) + 300/1000*(10/100) = 15/100 := by grind
-- Homemade leverage: bỏ ra 100 − 50 = 50, nhận 15 − 5 = 10; chênh lệch giá khi cổ phần L giá 600: lãi 60 − 50 = 10.
example : (1:Rat)/10*1000 - 50 = 50 ∧ (1:Rat)/10*150 - 10/100*50 = 10 ∧ (1:Rat)/10*600 - 50 = 10 := by grind
-- Luyện chênh lệch giá khi cổ phần L giá 400: dòng tiền 10 + 5 = 15, lãi 100 − 90 = 10.
example : (1:Rat)/10*(150-50) + 1/10*50 = 15 ∧ (1:Rat)/10*1000 - (1/10*400 + 1/10*500) = 10 := by grind

/-! Có thuế -/
-- Dòng tiền cho chủ nợ và cổ đông = dòng tiền công ty không nợ + lá chắn thuế T r_D D.
theorem shield (X T rD D : Rat) : (X - rD*D)*(1-T) + rD*D = X*(1-T) + T*rD*D := by grind
-- MM II có thuế: với V_U r_U = X(1 − T), E = V_U + T D − D, E r_E = (X − r_D D)(1 − T).
theorem mm2tax (X T rD rU D VU E rE : Rat) (hU : VU*rU = X*(1-T)) (hE : E = VU + T*D - D)
    (hR : E*rE = (X - rD*D)*(1-T)) : E*rE = E*rU + D*(1-T)*(rU - rD) := by grind
-- WACC sau thuế = r_U (1 − T D/V) với V = V_U + T D.
theorem waccTax (X T rD rU D VU E rE : Rat) (hU : VU*rU = X*(1-T)) (hE : E = VU + T*D - D)
    (hR : E*rE = (X - rD*D)*(1-T)) (hV : VU + T*D ≠ 0) :
    (E*rE + D*rD*(1-T))/(VU + T*D) = rU*(1 - T*D/(VU + T*D)) := by grind
-- Ví dụ: V_U = 120/0,12 = 1000, V_L = 1100, cổ đông nhận 80, r_E = 80/600, WACC = 120/1100.
example : (120:Rat)/(12/100) = 1000 ∧ (1000:Rat) + 2/10*500 = 1100 ∧ ((150:Rat)-50)*(8/10) = 80 := by grind
example : (12:Rat)/100 + 500/600*(8/10)*(2/100) = 80/600 := by grind
example : (600:Rat)/1100*(80/600) + 500/1100*(10/100)*(8/10) = 120/1100 ∧
    (12:Rat)/100*(1 - 2/10*(500/1100)) = 120/1100 := by grind
-- Luyện nợ 800: V_L = 1160, cổ đông nhận 56, r_E = 56/360, WACC = 120/1160 < 120/1100.
example : (1000:Rat) + 2/10*800 = 1160 ∧ ((150:Rat)-80)*(8/10) = 56 := by grind
example : (12:Rat)/100 + 800/360*(8/10)*(2/100) = 56/360 := by grind
example : (360:Rat)/1160*(56/360) + 800/1160*(10/100)*(8/10) = 120/1160 ∧
    (12:Rat)/100*(1 - 2/10*(800/1160)) = 120/1160 ∧ (120:Rat)/1160 < 120/1100 := by grind

/-! Lý thuyết đánh đổi -/
-- V(D) = 1000 + 0,2D − 0,0002D² đạt lớn nhất 1050 tại D = 500, với mọi D.
theorem tradeoff (D : Rat) : 1000 + 2/10*D - 2/10000*D^2 ≤ 1050 := by
  have h1 : 1050 - (1000 + 2/10*D - 2/10000*D^2) = 2/10000*((D-500)*(D-500)) := by grind
  have h2 : 0 ≤ 2/10000*((D-500)*(D-500)) := Rat.mul_nonneg (by grind) (sqNn (D-500))
  grind
example : (1000:Rat) + 2/10*500 - 2/10000*500^2 = 1050 := by grind
example : (1000:Rat) + 2/10*300 - 2/10000*300^2 = 1042 ∧ (1000:Rat) + 2/10*800 - 2/10000*800^2 = 1032 := by grind
-- Luyện: V(D) = 1000 + 0,2D − 0,0005D² ≤ 1020, dấu bằng tại D = 200.
theorem tradeoff2 (D : Rat) : 1000 + 2/10*D - 5/10000*D^2 ≤ 1020 := by
  have h1 : 1020 - (1000 + 2/10*D - 5/10000*D^2) = 5/10000*((D-200)*(D-200)) := by grind
  have h2 : 0 ≤ 5/10000*((D-200)*(D-200)) := Rat.mul_nonneg (by grind) (sqNn (D-200))
  grind
example : (1000:Rat) + 2/10*200 - 5/10000*200^2 = 1020 := by grind

end BanToan.CauTrucVon
