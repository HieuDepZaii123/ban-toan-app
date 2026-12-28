import type { FigureLink, Named } from "./linkedFigures.ts";
import type { Relation } from "./symbolic.ts";
import { extended } from "./theoremGoals.ts";
import { integers } from "./quadrilateral.ts";

// Exact for the decimal coordinates of free points as stored, never for rounded
// projections, intersections or other dependent outputs.
export function checkSnapshot(kind: Relation, points: Named[], links: FigureLink[]) {
  if (extended(kind) || points.length !== (["circle", "collinear", "midpoint"].includes(kind) ? 3 : 4)) return;
  const derived = new Set(links.flatMap((link) => Object.values(link.outputs)));
  if (points.some((p) => derived.has(p.name) || !Number.isFinite(p.x) || !Number.isFinite(p.y))) return;
  const xy = integers(points.flatMap((p) => [p.x, p.y]));
  const delta = (i: number, j: number) => [xy[j * 2]! - xy[i * 2]!, xy[j * 2 + 1]! - xy[i * 2 + 1]!] as const;
  type V = ReturnType<typeof delta>;
  const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1];
  const det = (a: V, b: V) => a[0] * b[1] - a[1] * b[0];
  const sq = (a: V) => dot(a, a);
  const u = delta(0, 1),
    v = delta(0, 2);
  if (!sq(u)) return;
  if (kind === "circle") return sq(u) === sq(v);
  if (kind === "midpoint") return u[0] === 2n * v[0] && u[1] === 2n * v[1];
  if (kind === "collinear") return det(u, v) === 0n;
  const w = delta(2, 3);
  if (!sq(w)) return;
  if (kind === "parallel") return det(u, w) === 0n && det(u, v) !== 0n;
  if (kind === "perpendicular") return dot(u, w) === 0n;
  if (kind === "half" || kind === "equal") return (kind === "half" ? 4n : 1n) * sq(u) === sq(w);
  if (kind === "cyclic") {
    if (new Set(points.map((p) => p.x + "," + p.y)).size !== 4 || !det(u, v)) return;
    const z = delta(0, 3);
    return sq(u) * det(v, z) - sq(v) * det(u, z) + sq(z) * det(u, v) === 0n;
  }
}

export function sources(names: string[], links: FigureLink[]) {
  const required = new Set(names);
  const used: FigureLink[] = [];
  for (const link of [...links].reverse()) {
    const out = Object.values(link.outputs);
    if (!out.some((x) => required.has(x))) continue;
    used.push(link);
    out.forEach((x) => required.delete(x));
    link.anchors.forEach((x) => required.add(x));
  }
  return { inputs: [...required], used: used.reverse() };
}
