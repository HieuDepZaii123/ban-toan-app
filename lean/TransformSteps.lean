import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Ring.Basic

namespace TransformSteps

-- Coordinates relative to a chosen origin. x,y and u,v are two edge vectors.
theorem shift (x y u v a b : ℝ) :
    ((u+a)-(x+a))^2 + ((v+b)-(y+b))^2 = (u-x)^2+(v-y)^2 := by ring1

theorem turn (x y c s : ℝ) (unit : c^2+s^2=1) :
    (c*x-s*y)^2+(s*x+c*y)^2 = x^2+y^2 := by
  calc
    _ = (c^2+s^2)*(x^2+y^2) := by ring1
    _ = _ := by rw [unit, one_mul]

-- Reflection in the local x axis.
theorem mirror (x y u v : ℝ) :
    x^2+(-y)^2=x^2+y^2 ∧ x*(-v)-(-y)*u = -(x*v-y*u) := by
  constructor <;> ring1

theorem dilation (x y u v k : ℝ) :
    (k*x)^2+(k*y)^2=k^2*(x^2+y^2) ∧
    (k*x)*(k*v)-(k*y)*(k*u)=k^2*(x*v-y*u) := by
  constructor <;> ring1

theorem shear (x y u v k : ℝ) :
    (x+k*y)*v-y*(u+k*v) = x*v-y*u := by ring1

#print axioms shift
#print axioms turn
#print axioms mirror
#print axioms dilation
#print axioms shear
end TransformSteps
