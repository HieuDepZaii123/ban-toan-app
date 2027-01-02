import Mathlib.Data.Real.Basic
import Mathlib.Tactic.Ring.Basic

namespace CircleSteps

-- O is the origin. The diameter endpoints are (-r,0) and (r,0).
theorem thales (r x y : ℝ) (onCircle : x^2+y^2=r^2) :
    (-r-x)*(r-x) + (0-y)*(0-y) = 0 := by
  calc
    _ = x^2+y^2-r^2 := by ring1
    _ = 0 := by rw [onCircle, sub_self]

-- The dot product of the midpoint vector and the chord is zero.
theorem chord (x y u v : ℝ) (same : x^2+y^2=u^2+v^2) :
    ((x+u)/2)*(u-x) + ((y+v)/2)*(v-y) = 0 := by
  calc
    _ = ((u^2+v^2)-(x^2+y^2))/2 := by ring1
    _ = 0 := by rw [same, sub_self, zero_div]

-- P=(d,0), T=(x,y). OT is normal to PT.
theorem tangent (r d x y : ℝ) (onCircle : x^2+y^2=r^2)
    (normal : x*(d-x)+y*(0-y)=0) :
    (d-x)^2+y^2 = d^2-r^2 := by
  calc
    _ = d^2-(x^2+y^2)-2*(x*(d-x)+y*(0-y)) := by ring1
    _ = _ := by rw [onCircle, normal, mul_zero, sub_zero]

-- h is the half chord, m the distance from P to its midpoint, k the apothem.
theorem crossed (r d h m k : ℝ) (radius : h^2+k^2=r^2)
    (point : m^2+k^2=d^2) :
    (h-m)*(h+m) = r^2-d^2 := by
  calc
    _ = (h^2+k^2)-(m^2+k^2) := by ring1
    _ = _ := by rw [radius, point]

theorem secant (r d h m k : ℝ) (radius : h^2+k^2=r^2)
    (point : m^2+k^2=d^2) :
    (m-h)*(m+h) = d^2-r^2 := by
  calc
    _ = (m^2+k^2)-(h^2+k^2) := by ring1
    _ = _ := by rw [radius, point]

theorem altitude (r x y : ℝ) (onCircle : x^2+y^2=r^2) :
    y^2 = (r+x)*(r-x) := by
  calc
    _ = (x^2+y^2)-x^2 := by ring1
    _ = _ := by rw [onCircle]; ring1

theorem projection (r x y : ℝ) (onCircle : x^2+y^2=r^2) :
    (r+x)^2+y^2 = (2*r)*(r+x) := by
  calc
    _ = r^2+2*r*x+(x^2+y^2) := by ring1
    _ = _ := by rw [onCircle]; ring1

theorem product (r x y : ℝ) (onCircle : x^2+y^2=r^2) :
    ((r+x)^2+y^2)*((r-x)^2+y^2) = (2*r*y)^2 := by
  have h : (r-x)^2+y^2 = (2*r)*(r-x) := by
    calc
      _ = r^2-2*r*x+(x^2+y^2) := by ring1
      _ = _ := by rw [onCircle]; ring1
  rw [projection r x y onCircle, h]
  calc
    _ = (2*r)^2*((r+x)*(r-x)) := by ring1
    _ = _ := by rw [← altitude r x y onCircle]; ring1

theorem contact (r d x y : ℝ) (onCircle : x^2+y^2=r^2)
    (normal : x*(d-x)+y*(0-y)=0) : d*x = r^2 := by
  calc
    _ = (x^2+y^2)+(x*(d-x)+y*(0-y)) := by ring1
    _ = _ := by rw [onCircle, normal, add_zero]

theorem locus (d x y : ℝ) (normal : x*(d-x)+y*(0-y)=0) :
    (x-d/2)^2+y^2=(d/2)^2 := by
  calc
    _ = (d/2)^2-(x*(d-x)+y*(0-y)) := by ring1
    _ = _ := by rw [normal, sub_zero]

theorem reverseChord (r d x y u v k : ℝ)
    (inside : d^2 < r^2)
    (small : (x-d/2)^2+y^2=(d/2)^2)
    (direction : (u=d-x ∧ v= -y) ∨ (x=d ∧ y=0 ∧ u=0 ∧ v=1))
    (size : (k*u)^2+(k*v)^2=r^2-(x^2+y^2)) :
    x*(d-x)+y*(0-y)=0 ∧
    (x+k*u)^2+(y+k*v)^2=r^2 ∧ (x-k*u)^2+(y-k*v)^2=r^2 ∧
    ((x+k*u)+(x-k*u))/2=x ∧ ((y+k*v)+(y-k*v))/2=y ∧
    (k*u)*(0-y)-(k*v)*(d-x)=0 ∧
    (d-x)^2+(0-y)^2 < (k*u)^2+(k*v)^2 := by
  have h : x*(d-x)+y*(0-y)=0 := by
    calc
      _ = (d/2)^2-((x-d/2)^2+y^2) := by ring1
      _ = 0 := by rw [small, sub_self]
  have perp : x*u+y*v=0 := by
    rcases direction with ⟨hu,hv⟩ | ⟨_,hy,hu,hv⟩
    · rw [hu,hv]
      simpa only [zero_sub] using h
    · rw [hy,hu,hv]; ring1
  refine ⟨h, ?_, ?_, by ring1, by ring1, ?_, ?_⟩
  · calc
      _ = x^2+y^2+((k*u)^2+(k*v)^2)+2*k*(x*u+y*v) := by ring1
      _ = r^2 := by rw [size,perp]; ring1
  · calc
      _ = x^2+y^2+((k*u)^2+(k*v)^2)-2*k*(x*u+y*v) := by ring1
      _ = r^2 := by rw [size,perp]; ring1
  · rcases direction with ⟨hu,hv⟩ | ⟨hx,hy,_,_⟩
    · rw [hu,hv]; ring1
    · rw [hx,hy]; ring1
  · calc
      _ = d^2-(x^2+y^2)-2*(x*(d-x)+y*(0-y)) := by ring1
      _ = d^2-(x^2+y^2) := by rw [h,mul_zero,sub_zero]
      _ < r^2-(x^2+y^2) := sub_lt_sub_right inside _
      _ = _ := size.symm

#print axioms reverseChord
#print axioms altitude
#print axioms projection
#print axioms product
#print axioms contact
#print axioms locus
#print axioms thales
#print axioms chord
#print axioms tangent
#print axioms crossed
#print axioms secant
end CircleSteps
