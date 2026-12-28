open Lean.Grind Std
set_option maxHeartbeats 1000000
set_option linter.unusedSectionVars false
variable {R : Type} [Field R] [IsCharP R 0] [LE R] [LT R] [LawfulOrderLT R] [IsLinearOrder R] [OrderedRing R]

theorem squareLe {x y : R} (hy : 0 ≤ y) (h : x^2 ≤ y^2) : x ≤ y := by
  by_cases ht : y < x
  · have hp : 0 < x - y := by grind
    have hq : 0 < x + y := by grind
    have hpos := OrderedRing.mul_pos hp hq
    have he : (x-y)*(x+y) = x^2-y^2 := by grind
    grind
  · grind

theorem ptBound (x y z k q p : R) (hx : 0 ≤ x) (hy : 0 ≤ y) (hz : 0 ≤ z)
    (hq : q = z^2 - x^2 - y^2) (hp : p = 2*x*y)
    (h : q^2 + k^2 = p^2) :
    z ≤ x + y ∧ (z = x + y ↔ k = 0 ∧ 0 ≤ q) := by
  have hp0 : 0 ≤ p := by
    have hxy := OrderedRing.mul_nonneg hx hy
    have he : p = x*y + x*y := by grind
    grind
  have hk : 0 ≤ k^2 := OrderedRing.sq_nonneg
  have h1 : q ≤ p := squareLe hp0 (by grind)
  have he : (x+y)^2 = x^2 + y^2 + p := by grind
  have h2 : z ≤ x+y := squareLe (by grind) (by grind)
  refine ⟨h2, ?_⟩
  constructor
  · intro heq
    have hqp : q = p := by grind
    have hk0 : k^2 = 0 := by grind
    exact ⟨by grind, by grind⟩
  · rintro ⟨hk0,hq0⟩
    have h3 : p ≤ q := squareLe hq0 (by
      have h0 : p^2 = q^2 := by grind
      rw [h0]
      grind)
    have h4 : x + y ≤ z := squareLe hz (by grind)
    grind

theorem productIdentity (a b c d e f : R) :
    (((c^2+d^2)*((a-e)^2+(b-f)^2) - (a^2+b^2)*((c-e)^2+(d-f)^2) - (e^2+f^2)*((a-c)^2+(b-d)^2))^2 +
    (2*((a^2+b^2)*(c*f-d*e) - (c^2+d^2)*(a*f-b*e) + (e^2+f^2)*(a*d-b*c)))^2 =
    4*((a^2+b^2)*((c-e)^2+(d-f)^2))*((e^2+f^2)*((a-c)^2+(b-d)^2))) := by grind -linarith

theorem turnIdentity (a b c d e f : R) :
    ((c^2+d^2)*((a-e)^2+(b-f)^2) - (a^2+b^2)*((c-e)^2+(d-f)^2) - (e^2+f^2)*((a-c)^2+(b-d)^2)) * (c*f-d*e) =
    2*(a*d-b*c)*(e^2+f^2)*((c-e)^2+(d-f)^2) +
    (c*e+d*f-e^2-f^2)*(2*((a^2+b^2)*(c*f-d*e) - (c^2+d^2)*(a*f-b*e) + (e^2+f^2)*(a*d-b*c))) := by grind -linarith

theorem posBranch (q s t m n : R)
    (ho : 0 < s*t) (hm : 0 ≤ m) (hn : 0 ≤ n)
    (he : q*t = 2*s*m*n) : 0 ≤ q := by
  have hst := OrderedRing.mul_nonneg (Preorder.le_of_lt ho) (OrderedRing.mul_nonneg hm hn)
  have ht : t ≠ 0 := by
    intro h0
    rw [h0, Semiring.mul_zero] at ho
    grind
  have hp : q*t^2 = s*t*(m*n) + s*t*(m*n) := by grind
  by_cases h : q < 0
  · have := OrderedRing.mul_neg_of_neg_of_pos h (OrderedRing.sq_pos ht)
    grind
  · grind

theorem sumSq (a b : R) : 0 ≤ a^2+b^2 := by
  have ha : 0 ≤ a^2 := OrderedRing.sq_nonneg
  have hb : 0 ≤ b^2 := OrderedRing.sq_nonneg
  grind

theorem ptFinal (x y z q k s t m n r : R)
    (hx : 0 ≤ x) (hy : 0 ≤ y) (hz : 0 ≤ z)
    (hq : q = z^2-x^2-y^2) (h : q^2+k^2 = 4*x^2*y^2)
    (ht : q*t = 2*s*m*n + r*k) (hm : 0 ≤ m) (hn : 0 ≤ n) :
    z ≤ x+y ∧ (z = x+y ↔ k = 0 ∧ 0 ≤ q) ∧ (0 < s*t → (z = x+y ↔ k = 0)) := by
  have h0 := ptBound x y z k q (2*x*y) hx hy hz hq rfl (by rw [h]; grind)
  refine ⟨h0.1, h0.2, fun ho => ⟨fun he => (h0.2.mp he).1, fun hk => ?_⟩⟩
  exact h0.2.mpr ⟨hk, posBranch q s t m n ho hm hn (by rw [ht, hk]; grind)⟩

-- Translate A to the origin and write B=(a,b), C=(c,d), D=(e,f).
-- x=AB·CD, y=AD·BC and z=AC·BD are defined by nonnegative square roots.
-- k is twice the circle determinant. No division or distinctness assumption.
-- The final implication uses opposite sides of AC (in particular convex order).
theorem ptolemy (a b c d e f x y z : R)
    (hx : 0 ≤ x) (hy : 0 ≤ y) (hz : 0 ≤ z)
    (hx2 : x^2 = (a^2+b^2)*((c-e)^2+(d-f)^2))
    (hy2 : y^2 = (e^2+f^2)*((a-c)^2+(b-d)^2))
    (hz2 : z^2 = (c^2+d^2)*((a-e)^2+(b-f)^2)) :
    let k := 2*((a^2+b^2)*(c*f-d*e) - (c^2+d^2)*(a*f-b*e) + (e^2+f^2)*(a*d-b*c))
    z ≤ x+y ∧ (z = x+y ↔ k = 0 ∧ 0 ≤ z^2-x^2-y^2) ∧
    (0 < (a*d-b*c)*(c*f-d*e) → (z = x+y ↔ k = 0)) := by
  intro k
  refine ptFinal x y z (z^2-x^2-y^2) k (a*d-b*c) (c*f-d*e) (e^2+f^2)
    ((c-e)^2+(d-f)^2) (c*e+d*f-e^2-f^2) hx hy hz rfl ?_ ?_ (sumSq e f) (sumSq (c-e) (d-f))
  · rw [hz2,hx2,hy2]
    exact productIdentity a b c d e f
  · rw [hz2,hx2,hy2]
    exact turnIdentity a b c d e f

#print axioms ptolemy

-- A = 0, B = (a,b,c), C = (d,e,f), D = (g,h,i).
-- The scalar circle determinant is replaced by the vector
-- |B|²(C × D) - |C|²(B × D) + |D|²(B × C).
set_option maxRecDepth 8192 in
set_option maxHeartbeats 4000000 in
theorem spaceIdentity (a b c d e f g h i : R) :
    let u := a^2+b^2+c^2
    let v := d^2+e^2+f^2
    let w := g^2+h^2+i^2
    let s := u*((d-g)^2+(e-h)^2+(f-i)^2)
    let t := w*((a-d)^2+(b-e)^2+(c-f)^2)
    let r := v*((a-g)^2+(b-h)^2+(c-i)^2)
    (r-s-t)^2 + (2*(u*(e*i-f*h)-v*(b*i-c*h)+w*(b*f-c*e)))^2 +
      (2*(u*(f*g-d*i)-v*(c*g-a*i)+w*(c*d-a*f)))^2 +
      (2*(u*(d*h-e*g)-v*(a*h-b*g)+w*(a*e-b*d)))^2 = 4*s*t := by
  dsimp
  grind -linarith

private theorem sumBound (r l m n p : R) (h : r+l^2+m^2+n^2 = p) : r ≤ p := by
  have hl : 0 ≤ l^2 := OrderedRing.sq_nonneg
  have hm : 0 ≤ m^2 := OrderedRing.sq_nonneg
  have hn : 0 ≤ n^2 := OrderedRing.sq_nonneg
  grind

theorem ptolemy3D (a b c d e f g h i x y z : R)
    (hx : 0 ≤ x) (hy : 0 ≤ y) (hz : 0 ≤ z)
    (hx2 : x^2 = (a^2+b^2+c^2)*((d-g)^2+(e-h)^2+(f-i)^2))
    (hy2 : y^2 = (g^2+h^2+i^2)*((a-d)^2+(b-e)^2+(c-f)^2))
    (hz2 : z^2 = (d^2+e^2+f^2)*((a-g)^2+(b-h)^2+(c-i)^2)) :
    let q := z^2-x^2-y^2
    z ≤ x+y ∧ (z = x+y ↔ q^2 = 4*x^2*y^2 ∧ 0 ≤ q) := by
  intro q
  have bound : q^2 ≤ 4*x^2*y^2 := by
    unfold q
    rw [hx2, hy2, hz2]
    exact sumBound _ _ _ _ _ (spaceIdentity a b c d e f g h i)
  clear hx2 hy2 hz2 a b c d e f g h i
  have hp : 0 ≤ 2*x*y := by
    have hxy := OrderedRing.mul_nonneg hx hy
    have h : 2*x*y = x*y + x*y := by grind
    grind
  have hp2 : (2*x*y)^2 = 4*x^2*y^2 := by grind
  have hq := squareLe hp (x := q) (by rw [hp2]; exact bound)
  have he : (x+y)^2 = x^2 + y^2 + 2*x*y := by grind
  have defq : q = z^2-x^2-y^2 := rfl
  have upper : z ≤ x+y := squareLe (by grind) (by grind)
  refine ⟨upper, ?_⟩
  constructor
  · intro eq
    have h : q = 2*x*y := by grind
    exact ⟨by rw [h, hp2], by grind⟩
  · rintro ⟨h, h0⟩
    have h1 := squareLe h0 (x := 2*x*y) (by rw [hp2,h]; grind)
    have h2 : x+y ≤ z := squareLe hz (by grind)
    grind

#print axioms ptolemy3D
