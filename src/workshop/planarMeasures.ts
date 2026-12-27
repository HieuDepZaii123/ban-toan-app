import type { Pt } from "./plane.ts";

export const diff = (a: Pt, b: Pt) => ({ x: b.x - a.x, y: b.y - a.y });
export const det = (p: Pt, q: Pt) => p.x * q.y - p.y * q.x;
export const dot = (p: Pt, q: Pt) => p.x * q.x + p.y * q.y;
export const norm = (v: Pt) => Math.hypot(v.x, v.y);
export const distance = (a: Pt, b: Pt) => norm(diff(a, b));
export const eps = 1e-9;
export const sine = (p: Pt, q: Pt) => det(p, q) / (norm(p) * norm(q));
export const finite = (p: Pt) => [p.x, p.y].every((v) => Number.isFinite(v) && Math.abs(v) <= 1e50);

function intersects(a: Pt, b: Pt, c: Pt, d: Pt, tol: number) {
  const sign = (p: Pt, q: Pt, r: Pt) => {
    const v = det(diff(p, q), diff(p, r));
    return Math.abs(v) <= tol * distance(p, q) ? 0 : Math.sign(v);
  };
  const contains = (p: Pt, q: Pt, r: Pt) =>
    r.x >= Math.min(p.x, q.x) - tol &&
    r.x <= Math.max(p.x, q.x) + tol &&
    r.y >= Math.min(p.y, q.y) - tol &&
    r.y <= Math.max(p.y, q.y) + tol;
  const e = sign(a, b, c),
    f = sign(a, b, d),
    g = sign(c, d, a),
    h = sign(c, d, b);
  return (
    (e * f < 0 && g * h < 0) ||
    (!e && contains(a, b, c)) ||
    (!f && contains(a, b, d)) ||
    (!g && contains(c, d, a)) ||
    (!h && contains(c, d, b))
  );
}

// Input is an ordered boundary, never the convex hull of an unordered point cloud.
export function polygon(points: Pt[], unit: number) {
  const n = points.length;
  if (n < 3 || !points.every(finite) || !Number.isFinite(unit) || unit <= 0) return { issue: "input" } as const;
  const at = (i: number) => points[i % n]!;
  const tol = eps * Math.max(10, ...points.map((p) => distance(at(0), p)));
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) if (distance(at(i), at(j)) <= tol) return { issue: "duplicate" } as const;
  let length = 0,
    twice = 0,
    left = false,
    right = false;
  for (let i = 0; i < n; i++) {
    const a = at(i),
      b = at(i + 1),
      c = at(i + 2);
    const turn = sine(diff(a, b), diff(b, c));
    if (Math.abs(turn) <= eps) return { issue: "flat" } as const;
    if (turn < 0) left = true;
    else right = true;
    length += distance(a, b);
    twice += det(diff(at(0), a), diff(at(0), b));
    for (let j = i + 2; j < n; j++) {
      if (!i && j === n - 1) continue;
      if (intersects(a, b, at(j), at(j + 1), tol)) return { issue: "crossing" } as const;
    }
  }
  return {
    issue: null,
    convex: !(left && right),
    area: Math.abs(twice) / (2 * unit ** 2),
    perimeter: length / unit,
    sum: 180 * (n - 2),
    pairs: (n * (n - 3)) / 2,
  } as const;
}
