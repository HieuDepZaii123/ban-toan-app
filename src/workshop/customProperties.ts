import type { Pt } from "./plane.ts";
import { det, diff, distance, dot, norm, polygon } from "./planarMeasures.ts";

const near = (a: number, b: number) => Math.abs(a - b) <= 1e-8 * Math.max(Math.abs(a), Math.abs(b));
const right = (angle: number) => Math.abs(angle - 90) < 1e-6;

export type SymmetryAxis = { nx: number; ny: number; c: number };
export type Circumcircle = { center: Pt; radius: number };

function pointInsideStrict(p: Pt, points: Pt[], tol: number) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const a = points[i]!, b = points[j]!;
    const abx = b.x - a.x, aby = b.y - a.y;
    const edge = Math.hypot(abx, aby);
    const cross = Math.abs(abx * (p.y - a.y) - aby * (p.x - a.x));
    if (cross <= tol * Math.max(1, edge) &&
        p.x >= Math.min(a.x, b.x) - tol && p.x <= Math.max(a.x, b.x) + tol &&
        p.y >= Math.min(a.y, b.y) - tol && p.y <= Math.max(a.y, b.y) + tol) return false;
    if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x)
      inside = !inside;
  }
  return inside;
}

function segmentsTouch(a: Pt, b: Pt, c: Pt, d: Pt, tol: number) {
  const orient = (p: Pt, q: Pt, r: Pt) => {
    const value = det(diff(p, q), diff(p, r));
    return Math.abs(value) <= tol * Math.max(1, distance(p, q)) ? 0 : Math.sign(value);
  };
  const on = (p: Pt, q: Pt, r: Pt) =>
    r.x >= Math.min(p.x, q.x) - tol && r.x <= Math.max(p.x, q.x) + tol &&
    r.y >= Math.min(p.y, q.y) - tol && r.y <= Math.max(p.y, q.y) + tol;
  const o1 = orient(a, b, c), o2 = orient(a, b, d), o3 = orient(c, d, a), o4 = orient(c, d, b);
  return (o1 * o2 < 0 && o3 * o4 < 0) ||
    (!o1 && on(a, b, c)) || (!o2 && on(a, b, d)) ||
    (!o3 && on(c, d, a)) || (!o4 && on(c, d, b));
}

function circumcircleOf(points: Pt[], scale: number): Circumcircle | null {
  const n = points.length;
  if (n < 3) return null;
  let ia = 0, ib = 1, farthest = -1;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const d2 = (points[i]!.x - points[j]!.x) ** 2 + (points[i]!.y - points[j]!.y) ** 2;
    if (d2 > farthest) { farthest = d2; ia = i; ib = j; }
  }
  if (!(farthest > 0)) return null;
  const a = points[ia]!, b = points[ib]!;
  let ic = -1, bestArea = -1;
  for (let k = 0; k < n; k++) {
    if (k === ia || k === ib) continue;
    const area = Math.abs(det(diff(a, b), diff(a, points[k]!)));
    if (area > bestArea) { bestArea = area; ic = k; }
  }
  if (ic < 0 || bestArea <= 1e-10 * Math.max(1, farthest)) return null;
  const u = diff(a, b), v = diff(a, points[ic]!);
  const denom = 2 * det(u, v);
  if (Math.abs(denom) <= 1e-18) return null;
  const u2 = dot(u, u), v2 = dot(v, v);
  const center = {
    x: a.x + (u2 * v.y - u.y * v2) / denom,
    y: a.y + (u.x * v2 - u2 * v.x) / denom,
  };
  const radiusRaw = Math.hypot(a.x - center.x, a.y - center.y);
  if (!Number.isFinite(radiusRaw) || radiusRaw <= 0) return null;
  const tol = 1e-7 * Math.max(radiusRaw, Math.sqrt(farthest), 1e-9);
  if (points.some(p => Math.abs(Math.hypot(p.x - center.x, p.y - center.y) - radiusRaw) > tol))
    return null;
  return { center, radius: radiusRaw / scale };
}

// Every reflection symmetry of a finite polygon is either a line through two
// vertices or the perpendicular bisector of a swapped pair of vertices.
// Checking those candidates is exact for small n and stays fast up to 20.
function symmetryAxesOf(points: Pt[]): SymmetryAxis[] | null {
  const n = points.length;
  if (n > 20) return null;
  const diameter = Math.max(1, ...points.map(p => distance(points[0]!, p)));
  const tol = 1e-7 * diameter;
  const axes: SymmetryAxis[] = [];
  const add = (nx: number, ny: number, c: number) => {
    const length = Math.hypot(nx, ny);
    if (length <= 1e-15) return;
    nx /= length; ny /= length; c /= length;
    if (nx < -1e-12 || (Math.abs(nx) <= 1e-12 && ny < 0)) { nx = -nx; ny = -ny; c = -c; }
    if (axes.some(a => Math.abs(a.nx * nx + a.ny * ny - 1) < 1e-9 &&
      Math.abs(a.c - c) <= 1e-6 * Math.max(1, Math.abs(a.c), Math.abs(c), diameter))) return;
    axes.push({ nx, ny, c });
  };
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const a = points[i]!, b = points[j]!;
    const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy);
    if (length <= tol) continue;
    const ux = dx / length, uy = dy / length;
    add(ux, uy, ux * (a.x + b.x) / 2 + uy * (a.y + b.y) / 2);
    add(-uy, ux, -uy * a.x + ux * a.y);
  }
  return axes.filter(({ nx, ny, c }) => {
    const mapped: number[] = [];
    for (const p of points) {
      const d = nx * p.x + ny * p.y - c;
      const rx = p.x - 2 * d * nx, ry = p.y - 2 * d * ny;
      const j = points.findIndex(q => Math.hypot(q.x - rx, q.y - ry) <= tol);
      if (j < 0) return false;
      mapped.push(j);
    }
    // Matching vertex positions is not enough for a concave polygon: the
    // reflection must also reverse boundary order, so every edge lands on an edge.
    return mapped.every((to, i) => mapped[(i + 1) % n] === (to + n - 1) % n);
  });
}

export function customProperties(points: Pt[], scale: number, vi: boolean) {
  const metrics = polygon(points, scale);
  if (metrics.issue) return metrics;
  const t = (vn: string, en: string) => vi ? vn : en;
  const n = points.length;
  const edges = points.map((p, i) => diff(p, points[(i + 1) % n]!));
  const lengths = edges.map(e => norm(e) / scale);
  const winding = Math.sign(points.reduce((s, p, i) => s + det(diff(points[0]!, p), edges[i]!), 0));
  const angles = edges.map((v, i) => {
    const u = edges[(i + n - 1) % n]!;
    return 180 - winding * Math.atan2(det(u, v), dot(u, v)) * 180 / Math.PI;
  });
  const equal = (i: number, j: number) => near(lengths[i]!, lengths[j]!);
  const parallel = (i: number, j: number) => Math.abs(det(edges[i]!, edges[j]!)) <= 1e-8 * norm(edges[i]!) * norm(edges[j]!);
  const same = near(Math.min(...lengths), Math.max(...lengths));
  const regular = metrics.convex && same && near(Math.min(...angles), Math.max(...angles));
  let title = regular ? t("Đa giác đều", "Regular polygon") : metrics.convex ? t("Đa giác lồi", "Convex polygon") : t("Đa giác lõm", "Concave polygon");
  if (n === 3) {
    const iso = equal(0, 1) || equal(1, 2) || equal(2, 0);
    const kind = angles.some(right) ? t("vuông", "Right") : Math.max(...angles) > 90 ? t("tù", "Obtuse") : t("nhọn", "Acute");
    title = same ? t("Tam giác đều", "Equilateral triangle") :
      vi ? "Tam giác " + kind + (iso ? " cân" : "") : kind + (iso ? " isosceles" : " scalene") + " triangle";
  }
  if (n === 4 && metrics.convex) {
    const p = parallel(0, 2), q = parallel(1, 3);
    const rect = angles.every(right);
    if (rect) title = same ? t("Hình vuông", "Square") : t("Hình chữ nhật", "Rectangle");
    else if (same) title = t("Hình thoi", "Rhombus");
    else if (p && q) title = t("Hình bình hành", "Parallelogram");
    else if (p || q) title = (p ? equal(1, 3) : equal(0, 2)) ? t("Hình thang cân", "Isosceles trapezoid") :
      angles.some(right) ? t("Hình thang vuông", "Right trapezoid") : t("Hình thang", "Trapezoid");
    else if ((equal(0, 1) && equal(2, 3)) || (equal(0, 3) && equal(1, 2))) title = t("Hình diều", "Kite");
    else title = t("Tứ giác lồi", "Convex quadrilateral");
  }
  function relations(i: number) {
    const matches = (test: (a: number, b: number) => boolean) =>
      edges.flatMap((_, j) => j !== i && test(i, j) ? [j] : []);
    return {
      equal: matches(equal),
      parallel: matches(parallel),
      perpendicular: matches((a, b) => Math.abs(dot(edges[a]!, edges[b]!)) <= 1e-8 * norm(edges[a]!) * norm(edges[b]!)),
    };
  }
  const extent = Math.max(1e-9, ...points.map(p => distance(points[0]!, p)));
  const rawTol = 1e-9 * extent;
  function diagonal(i: number, j: number) {
    const a = points[i]!, b = points[j]!;
    const length = distance(a, b) / scale;
    if (metrics.convex) return { to: j, length, inside: true };
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    if (!pointInsideStrict(mid, points, rawTol)) return { to: j, length, inside: false };
    for (let k = 0; k < n; k++) {
      const l = (k + 1) % n;
      if (k === i || l === i || k === j || l === j) continue;
      if (segmentsTouch(a, b, points[k]!, points[l]!, rawTol)) return { to: j, length, inside: false };
    }
    return { to: j, length, inside: true };
  }
  function diagonalsFrom(i: number) {
    const list: ReturnType<typeof diagonal>[] = [];
    for (let j = 0; j < n; j++) {
      if (j === i || j === (i + 1) % n || j === (i + n - 1) % n) continue;
      list.push(diagonal(i, j));
    }
    return list;
  }
  let diagonalRelations: { equal: boolean; perpendicular: boolean; bisect: boolean } | null = null;
  if (n === 4) {
    const d1 = diff(points[0]!, points[2]!), d2 = diff(points[1]!, points[3]!);
    const l1 = norm(d1), l2 = norm(d2);
    const m1 = { x: (points[0]!.x + points[2]!.x) / 2, y: (points[0]!.y + points[2]!.y) / 2 };
    const m2 = { x: (points[1]!.x + points[3]!.x) / 2, y: (points[1]!.y + points[3]!.y) / 2 };
    diagonalRelations = {
      equal: near(l1, l2),
      perpendicular: Math.abs(dot(d1, d2)) <= 1e-8 * l1 * l2,
      bisect: distance(m1, m2) <= 1e-6 * Math.max(extent, l1, l2, 1e-9),
    };
  }
  return {
    ...metrics, title, lengths, angles, relations, diagonal, diagonalsFrom, diagonalRelations,
    circumcircle: circumcircleOf(points, scale),
    symmetryAxes: symmetryAxesOf(points),
  };
}
