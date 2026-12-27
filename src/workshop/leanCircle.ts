import type {prepareBoard} from "./boardRequest.ts";
import type {FigureLink} from "./linkedFigures.ts";
import type {Certificate} from "./boardCertificate.ts";

// Both certificates fix A = (0,0) and B = (1,0) by a similarity. A circle
// through them has centre (1/2, w/2). C = (x,y), D = (u,v) satisfy hc, hd.
// Select this reduction only from validated dependencies, never from a
// near-zero residual, a particular name or the current display coordinates.
function commonCircle(vertices: string[], links: FigureLink[]) {
  if (new Set(vertices).size !== 4) return false;
  const circles = new Map<string, string>();
  for (const {shape, anchors, outputs} of links) {
    if (shape !== "lineCircle") continue;
    const key = anchors.slice(2).join("|");
    for (const name of Object.values(outputs)) circles.set(name, key);
  }
  const key = circles.get(vertices[0]!);
  return key !== undefined && vertices.every(name => circles.get(name) === key);
}

export function circleCertificate({kind, path, links}: ReturnType<typeof prepareBoard>): Certificate | undefined {
  if (kind !== "collinear" && kind !== "ptolemy") return;
  let vertices = path.map(p => p.name);
  const labels: Record<string, string> = {};
  if (kind === "collinear") {
    const feet = vertices.map(name => links.find(link => link.shape === "perp" && link.outputs.H === name));
    const base = feet[0];
    if (!base) return;
    const [a,b,d] = base.anchors as [string,string,string];
    const sides = new Map<string, string>();
    const edge = (x: string, y: string) => [x,y].sort().join("|");
    const triangle = new Set<string>();
    for (const foot of feet) {
      if (!foot || foot.anchors[2] !== d) return;
      const [i,j] = foot.anchors as [string,string,string];
      if (i === j) return;
      triangle.add(i).add(j);
      sides.set(edge(i,j), foot.outputs.H!);
    }
    if (triangle.size !== 3 || sides.size !== 3) return;
    const c = [...triangle].find(n => n !== a && n !== b)!;
    vertices = [a,b,c,d];
    labels["u, 0"] = base.outputs.H!;
    labels["u + e₁, e₂"] = sides.get(edge(a,c))!;
    labels["u + g₁, g₂"] = sides.get(edge(b,c))!;
  }
  if (!commonCircle(vertices, links)) return;
  const [a,b,c,d] = vertices as [string,string,string,string];
  return {
    scope: "construction",
    source: kind === "ptolemy" ? ptolemy : simson,
    variables: {"0, 0":a, "1, 0":b, "x, y":c, "u, v":d, ...labels},
  };
}

// The foot F on AB is (u,0). The two other feet are F+e on AC and F+g
// on BC. Clear the projection denominators p = AC² and q = BC², then
// use their nonvanishing to recover the unscaled determinant.
const simson = `open Lean.Grind
set_option maxHeartbeats 1000000
theorem boardGoal {R : Type} [Field R] [IsCharP R 0]
    (x y u v w p q e₁ e₂ g₁ g₂ : R)
    (hc : x*x + y*y = x + w*y) (hd : u*u + v*v = u + w*v)
    (hp : p = x*x + y*y) (hq : q = (x-1)*(x-1) + y*y)
    (hp0 : p ≠ 0) (hq0 : q ≠ 0)
    (he₁ : p*e₁ = -u*p + (u*x + v*y)*x)
    (he₂ : p*e₂ = (u*x + v*y)*y)
    (hg₁ : q*g₁ = (1-u)*q + ((u-1)*(x-1) + v*y)*(x-1))
    (hg₂ : q*g₂ = ((u-1)*(x-1) + v*y)*y) :
    g₁*e₂ - g₂*e₁ = 0 := by
  have hm : q*p*(g₁*e₂ - g₂*e₁) = 0 := by
    rw [show q*p*(g₁*e₂ - g₂*e₁) = (q*g₁)*(p*e₂) - (q*g₂)*(p*e₁) by
          clear hc hd hp hq hp0 hq0 he₁ he₂ hg₁ hg₂
          grind, hg₁, he₂, hg₂, he₁, hp, hq]
    clear hp hq hp0 hq0 he₁ he₂ hg₁ hg₂
    grind
  clear hc hd hp hq he₁ he₂ hg₁ hg₂
  grind
#print axioms boardGoal
`;

// prepareBoard checks strict convex boundary order. ABC and ACD have the
// same orientation (horder). The strict sign of z excludes the difference
// of products that would also satisfy the squared equation.
const ptolemy = `open Lean.Grind Std
set_option maxHeartbeats 1000000
theorem boardGoal {R : Type} [Field R] [LE R] [LT R] [LawfulOrderLT R]
    [IsLinearOrder R] [OrderedRing R] (x y u v w : R)
    (hc : x*x + y*y = x + w*y) (hd : u*u + v*v = u + w*v)
    (horder : 0 < y*(x*v-y*u))
    (hs : 0 < (x*v-y*u)*(x*v-y*u))
    (had : 0 < u*u+v*v) (hcd : 0 < (u-x)*(u-x)+(v-y)*(v-y)) :
    let ac := x*x+y*y
    let ad := u*u+v*v
    let bc := (x-1)*(x-1)+y*y
    let bd := (u-1)*(u-1)+v*v
    let cd := (u-x)*(u-x)+(v-y)*(v-y)
    let z := ac*bd - cd - ad*bc
    (x*v-y*u) - ac*v + ad*y = 0 ∧ z^2 = 4 * cd * (ad*bc) ∧ 0 < z := by
  dsimp only
  refine ⟨?_, ?_, ?_⟩
  · clear horder hs had hcd
    grind
  · clear horder hs had hcd
    grind
  · apply (Field.IsOrdered.mul_lt_mul_iff_of_pos_right hs).mp
    rw [Semiring.zero_mul]
    have hp := OrderedRing.mul_pos horder (OrderedRing.mul_pos had hcd)
    apply Preorder.lt_trans hp
    have h := OrderedAdd.add_lt_left hp (y*(x*v-y*u) * ((u*u+v*v) * ((u-x)*(u-x)+(v-y)*(v-y))))
    rw [AddCommMonoid.zero_add] at h
    have heq : ((x*x+y*y)*((u-1)*(u-1)+v*v) - ((u-x)*(u-x)+(v-y)*(v-y)) -
        (u*u+v*v)*((x-1)*(x-1)+y*y)) * ((x*v-y*u)*(x*v-y*u)) =
        y*(x*v-y*u) * ((u*u+v*v) * ((u-x)*(u-x)+(v-y)*(v-y))) +
        y*(x*v-y*u) * ((u*u+v*v) * ((u-x)*(u-x)+(v-y)*(v-y))) := by
      clear horder hs had hcd hp h
      grind
    rw [heq]
    exact h
#print axioms boardGoal
`;
