import { foot } from "./plane.ts";
import type { NamedPoint } from "./planeDraft.ts";
import { det, diff, distance, eps, polygon } from "./planarMeasures.ts";
import type { SegRef } from "./select.ts";

type Vertex = NamedPoint;
const cross = (a: Vertex, b: Vertex, c: Vertex) => det(diff(a, b), diff(a, c));

function triangle(a: Vertex, b: Vertex, c: Vertex, scale: number) {
  // The altitude to a longest side always lands on the segment.
  const ab = distance(a,b), bc = distance(b,c), ca = distance(c,a);
  if (bc > ab && bc >= ca) [a,b,c] = [b,c,a];
  else if (ca > ab && ca > bc) [a,b,c] = [c,a,b];
  const base = distance(a,b) / scale;
  const h = foot(a,b,c);
  const height = distance(c,h) / scale;
  return {a,b,c,h,base,height,area: Math.abs(cross(a,b,c)) / (2 * scale ** 2)};
}

export type Split = {
  parts: ReturnType<typeof triangle>[];
  diagonals: [Vertex, Vertex][];
  area: number;
};

// Clip only convex ears whose closed triangle contains no other boundary vertex.
// Rejecting points on the proposed diagonal prevents a cut through a reflex vertex.
export function splitPolygon(vertices: Vertex[], scale: number): Split | null {
  const metrics = polygon(vertices, scale);
  if (metrics.issue || !Number.isFinite(metrics.area) || metrics.area <= 0) return null;
  const first = vertices[0]!;
  const winding = Math.sign(vertices.reduce((sum, p, i) =>
    sum + cross(first, p, vertices[(i + 1) % vertices.length]!), 0));
  const tolerance = eps * Math.max(10, ...vertices.map(p => distance(first,p)));
  const ring = vertices.slice();
  const parts: Split["parts"] = [];
  const diagonals: Split["diagonals"] = [];
  while (ring.length > 3) {
    const n = ring.length;
    let found = false;
    for (let i = 0; i < n; i++) {
      const a = ring[(i+n-1)%n]!, b = ring[i]!, c = ring[(i+1)%n]!;
      if (winding * cross(a,b,c) <= tolerance * distance(a,c)) continue;
      const inside = (u: Vertex, v: Vertex, p: Vertex) =>
        winding * cross(u,v,p) >= -tolerance * distance(u,v);
      if (ring.some(p => p !== a && p !== b && p !== c &&
        inside(a,b,p) && inside(b,c,p) && inside(c,a,p))) continue;
      parts.push(triangle(a,b,c,scale));
      diagonals.push([a,c]);
      ring.splice(i,1);
      found = true;
      break;
    }
    if (!found) return null;
  }
  if (winding * cross(ring[0]!,ring[1]!,ring[2]!) <= 0) return null;
  parts.push(triangle(ring[0]!,ring[1]!,ring[2]!,scale));
  const sum = parts.reduce((s, p) => s + p.area, 0);
  if (!Number.isFinite(sum) || Math.abs(sum - metrics.area) > eps * metrics.area) return null;
  return {parts, diagonals, area:sum};
}

export function missingDiagonals(split: Split, points: Vertex[], segs: SegRef[]) {
  const indices = new Map(points.map((p,i) => [p.name,i]));
  const result: SegRef[] = [];
  for (const [p,q] of split.diagonals) {
    const i = indices.get(p.name), j = indices.get(q.name);
    if (i === undefined || j === undefined || i === j) continue;
    if (segs.some(({a,b}) => (a === i && b === j) || (a === j && b === i))) continue;
    result.push({a:Math.min(i,j), b:Math.max(i,j)});
  }
  return result;
}
