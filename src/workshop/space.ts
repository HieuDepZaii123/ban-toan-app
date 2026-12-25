export type Pt3 = { x: number; y: number; z: number };

const sub = (a: Pt3, b: Pt3): Pt3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const cross = (a: Pt3, b: Pt3): Pt3 => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x,
});
const dot = (a: Pt3, b: Pt3) => a.x * b.x + a.y * b.y + a.z * b.z;
const scale = (a: Pt3, k: number): Pt3 => ({ x: a.x * k, y: a.y * k, z: a.z * k });
const add = (a: Pt3, b: Pt3): Pt3 => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
const norm = (a: Pt3) => Math.sqrt(dot(a, a));

export type Plane = { point: Pt3; normal: Pt3 };

// All points entered by the user are integers in [-1000,1000]. The dot,
// cross and scalar triple products below then stay exact in a JS number.
export function fourPoints(a: Pt3, b: Pt3, c: Pt3, d: Pt3) {
  if (![a, b, c, d].every((p) => [p.x, p.y, p.z].every((x) => Number.isInteger(x) && Math.abs(x) <= 1000)))
    return null;
  const u = sub(b, a),
    v = sub(d, c),
    ac = sub(c, a);
  if (!norm(u) || !norm(v)) return null;
  const n = cross(u, v),
    normal = cross(u, ac);
  const mixed = dot(normal, sub(d, a));
  const ad = sub(d, a);
  const vectorRelation = !norm(sub(u, v))
    ? "equal"
    : !norm(add(u, v))
      ? "opposite"
      : norm(n)
        ? "independent"
        : dot(u, v) > 0
          ? "aligned"
          : "reversed";
  const circle = !norm(normal)
    ? "flat"
    : mixed
      ? "outsidePlane"
      : !norm(ad) || !norm(sub(d, b)) || !norm(sub(d, c))
        ? "duplicate"
        : onCircumcircle(u, ac, ad)
          ? "on"
          : "off";
  const relation = norm(n) === 0 ? (norm(normal) ? "parallel" : "same") : mixed === 0 ? "intersecting" : "skew";
  return {
    u,
    v,
    n,
    normal,
    mixed,
    relation,
    dot: dot(u, v),
    equal: dot(u, u) === dot(v, v),
    vectorRelation,
    circle,
    normalSquared: dot(normal, normal),
    altitudeAtA: !!mixed && !dot(ad, u) && !dot(ad, ac),
  };
}

// w = (s u + t v)/g in the base plane. Its circle through 0,u,v
// satisfies g |w|² = s |u|² + t |v|². Products here may exceed 2^53.
function onCircumcircle(u: Pt3, v: Pt3, w: Pt3) {
  const a = BigInt(dot(u, u)),
    b = BigInt(dot(u, v)),
    c = BigInt(dot(v, v));
  const p = BigInt(dot(u, w)),
    q = BigInt(dot(v, w));
  return (a * c - b * b) * BigInt(dot(w, w)) === (p * c - q * b) * a + (q * a - p * b) * c;
}

// Ordered strictly convex quadrilateral base. Check each turn against
// the same normal before adding the two tetrahedra along AC.
export function pyramid(a: Pt3, b: Pt3, c: Pt3, d: Pt3, s: Pt3) {
  if (![a, b, c, d, s].every((p) => [p.x, p.y, p.z].every((x) => Number.isInteger(x) && Math.abs(x) <= 1000)))
    return null;
  const n = cross(sub(b, a), sub(c, a));
  if (!norm(n)) return { issue: "flat" } as const;
  if (dot(n, sub(d, a))) return { issue: "plane" } as const;
  const base = [a, b, c, d];
  for (let i = 0; i < 4; i++) {
    const p = base[i]!,
      q = base[(i + 1) % 4]!,
      r = base[(i + 2) % 4]!;
    if (dot(n, cross(sub(q, p), sub(r, q))) <= 0) return { issue: "order" } as const;
  }
  const h = sub(s, a),
    first = Math.abs(dot(n, h));
  if (!first) return { issue: "apex" } as const;
  const second = Math.abs(dot(cross(sub(c, a), sub(d, a)), h));
  const centered = add(sub(a, b), sub(c, d));
  const regular =
    !norm(centered) &&
    !dot(sub(b, a), sub(d, a)) &&
    dot(sub(b, a), sub(b, a)) === dot(sub(d, a), sub(d, a)) &&
    base.every((p) => dot(sub(p, s), sub(p, s)) === dot(h, h));
  return { issue: null, first, second, regular } as const;
}

export const inPlane = (plane: Plane, point: Pt3) => dot(plane.normal, sub(point, plane.point)) === 0;

/** Mặt phẳng qua ba điểm không thẳng hàng. Pháp tuyến là tích vector của hai cạnh. */
export function planeFrom3(a: Pt3, b: Pt3, c: Pt3): Plane | null {
  const normal = cross(sub(b, a), sub(c, a));
  if (norm(normal) < 1e-9) return null;
  return { point: a, normal };
}

/** Giao tuyến của hai mặt phẳng; null khi hai mặt phẳng song song. */
export function planeIntersection(p: Plane, q: Plane): { point: Pt3; dir: Pt3 } | null {
  const dir = cross(p.normal, q.normal);
  if (norm(dir) < 1e-9) return null;
  const det = dot(dir, dir);
  const alpha = dot(p.normal, p.point);
  const beta = dot(q.normal, q.point);
  const point = add(scale(cross(q.normal, dir), alpha / det), scale(cross(dir, p.normal), beta / det));
  return { point, dir };
}

/** Giao điểm của đường thẳng qua a theo phương d với mặt phẳng p. */
export function linePlane(a: Pt3, d: Pt3, p: Plane): Pt3 | null {
  const den = dot(p.normal, d);
  if (Math.abs(den) < 1e-9) return null;
  const t = dot(p.normal, sub(p.point, a)) / den;
  return add(a, scale(d, t));
}
