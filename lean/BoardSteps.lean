import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Ring.Basic

namespace BoardSteps

-- Apply scalar coordinate equalities to both x and y.
theorem midline (a b c : ℝ) :
    (a+c)/2 - (a+b)/2 = (c-b)/2 := by ring1

theorem centroid (a b c : ℝ) :
    (a+b+c)/3 - a = 2 * ((b+c)/2 - (a+b+c)/3) ∧
    (a+b+c)/3 - b = 2 * ((c+a)/2 - (a+b+c)/3) ∧
    (a+b+c)/3 - c = 2 * ((a+b)/2 - (a+b+c)/3) := by
  constructor
  · ring1
  constructor <;> ring1

-- P = midpoint(A,B) + t times a quarter turn of AB.
theorem bisector (a b u v t : ℝ) :
    let x := (a+u)/2 - t*(v-b)
    let y := (b+v)/2 + t*(u-a)
    (x-a)^2 + (y-b)^2 = (x-u)^2 + (y-v)^2 := by
  dsimp
  ring1

theorem varignon (a b c d : ℝ) :
    (b+c)/2 - (a+b)/2 = (c-a)/2 ∧
    (c+d)/2 - (d+a)/2 = (c-a)/2 ∧
    (d+a)/2 - (a+b)/2 = (d-b)/2 ∧
    (c+d)/2 - (b+c)/2 = (d-b)/2 := by
  constructor
  · ring1
  constructor
  · ring1
  constructor <;> ring1

theorem bimedians (a b c d : ℝ) :
    ((a+b)/2 + (c+d)/2)/2 = (a+b+c+d)/4 ∧
    ((b+c)/2 + (d+a)/2)/2 = (a+b+c+d)/4 ∧
    ((a+c)/2 + (b+d)/2)/2 = (a+b+c+d)/4 := by
  constructor
  · ring1
  constructor <;> ring1

#print axioms midline
#print axioms centroid
#print axioms bisector
#print axioms varignon
#print axioms bimedians
end BoardSteps
