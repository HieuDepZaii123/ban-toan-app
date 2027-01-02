import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Ring.Basic

namespace SolidSteps

-- Two successive applications of the planar Pythagorean theorem.
theorem spaceDistance (x y h p d : ℝ) (base : p^2=x^2+y^2)
    (vertical : d^2=p^2+h^2) : d^2=x^2+y^2+h^2 := by
  rw [vertical, base]

-- On a pair of generators, with top scaled by k and translated by u.
-- Apply to each horizontal coordinate.
theorem parallelSlice (a b u k t : ℝ) :
    ((1-t)*b+t*(k*b+u))-((1-t)*a+t*(k*a+u)) =
    (1-t+t*k)*(b-a) := by ring1

-- For a horizontal edge (x,y,0) and rising vector (u,v,h),
-- the squared parallelogram area equals squared base times squared altitude.
theorem faceArea (x y u v h : ℝ) :
    (x^2+y^2)*(u^2+v^2+h^2)-(x*u+y*v)^2 =
    (x^2+y^2)*h^2+(x*v-y*u)^2 := by ring1

-- The sloping generator of a right circular frustum in axial coordinates.
theorem slant (a b h s : ℝ) (rightTriangle : s^2=(b-a)^2+h^2) :
    s^2=h^2+(a-b)^2 := by rw [rightTriangle]; ring1

-- Remove a smaller cone. A and B are axial heights to the common apex.
theorem coneDifference (p a b A B : ℝ) (similar : a*B=b*A) :
    p*a^2*A/3 - p*b^2*B/3 = p*(A-B)*(a^2+a*b+b^2)/3 := by
  calc
    _ = p*(A-B)*(a^2+a*b+b^2)/3 + p*(a+b)*(a*B-b*A)/3 := by ring1
    _ = _ := by rw [similar, sub_self, mul_zero, zero_div, add_zero]

#print axioms spaceDistance
#print axioms parallelSlice
#print axioms faceArea
#print axioms slant
#print axioms coneDifference
end SolidSteps
