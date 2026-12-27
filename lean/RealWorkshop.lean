import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Ring.Basic

namespace BanToan

noncomputable def sqDist (x y a b : ℝ) := (x-a)^2 + (y-b)^2

-- A common displacement leaves distances unchanged.
theorem translation (x y a b u v : ℝ) :
    sqDist (x+u) (y+v) (a+u) (b+v) = sqDist x y a b := by
  unfold sqDist
  ring1

-- The reflection axis contains (a,b) and the perpendicular foot (h,k).
theorem reflection (x y h k a b : ℝ)
    (normal : (x-h)*(a-h)+(y-k)*(b-k) = 0) :
    sqDist (2*h-x) (2*k-y) a b = sqDist x y a b := by
  calc
    _ = sqDist x y a b + 4*((x-h)*(a-h)+(y-k)*(b-k)) := by unfold sqDist; ring1
    _ = _ := by rw [normal, mul_zero, add_zero]

-- Compose the two constructions, with the same translation on both images.
theorem reflectedThenTranslated (x y h k a b u v : ℝ)
    (normal : (x-h)*(a-h)+(y-k)*(b-k) = 0) :
    sqDist (2*h-x+u) (2*k-y+v) (a+u) (b+v) = sqDist x y a b := by
  rw [translation, reflection x y h k a b normal]

-- For a genuine angle, the two arms must be nonzero.
theorem diameter (x y u v a b : ℝ)
    (radius : sqDist a b ((x+u)/2) ((y+v)/2) = sqDist x y ((x+u)/2) ((y+v)/2)) :
    (x-a)*(u-a)+(y-b)*(v-b) = 0 := by
  calc
    _ = sqDist a b ((x+u)/2) ((y+v)/2) - sqDist x y ((x+u)/2) ((y+v)/2) := by
      unfold sqDist
      ring1
    _ = 0 := by rw [radius, sub_self]

end BanToan
