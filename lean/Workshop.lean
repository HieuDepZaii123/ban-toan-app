open Lean.Grind

-- First-order polynomial identity in every commutative ring, including dual numbers.
def FirstOrder (f d : R → R) [CommRing R] : Prop :=
  ∀ x h : R, h^2 = 0 → f (x+h) = f x + h * d x

-- One coordinate at a time: M and N are midpoints of AB and AC.
theorem midpoint_vector {R : Type} [CommRing R] (a b c m n : R)
    (hm : 2*m = a+b) (hn : 2*n = a+c) : 2*(n-m) = c-b := by
  grind

-- A zero determinant alone does not exclude coincident or degenerate lines.
theorem midpoint_det {R : Type} [CommRing R] (ax ay bx by' cx cy mx my nx ny : R)
    (hmx : 2*mx = ax+bx) (hmy : 2*my = ay+by')
    (hnx : 2*nx = ax+cx) (hny : 2*ny = ay+cy) :
    2*((nx-mx)*(cy-by')-(ny-my)*(cx-bx)) = 0 := by
  grind

-- The two median-length squares in Apollonius' identity, per coordinate.
theorem median_coordinate {R : Type} [CommRing R] (a b c m : R)
    (hm : 2*m = b+c) :
    2*((a-b)^2+(a-c)^2) = 4*(a-m)^2+(b-c)^2 := by
  grind

-- M bisects XY and VM = XM. Nonzero arms are checked by the board.
theorem diameter_dot {R : Type} [CommRing R] (x y u v a b m n : R)
    (hx : 2*m = x+u) (hy : 2*n = y+v)
    (radius : (a-m)^2+(b-n)^2 = (x-m)^2+(y-n)^2) :
    (x-a)*(u-a)+(y-b)*(v-b) = 0 := by
  grind

-- The displacement from C to its image D is exactly the vector AB.
theorem translate_coordinate {R : Type} [CommRing R] (a b c : R) :
    (c+b-a)-c = b-a := by
  grind

-- H = (h,k) is the foot of P = (x,y). For any A = (a,b) on the
-- axis, PH is orthogonal to AH. Q = 2H-P is the reflection.
theorem reflection_radius {R : Type} [CommRing R] (x y h k a b : R)
    (normal : (x-h)*(a-h)+(y-k)*(b-k) = 0) :
    (2*h-x-a)^2 + (2*k-y-b)^2 = (x-a)^2 + (y-b)^2 := by
  grind

