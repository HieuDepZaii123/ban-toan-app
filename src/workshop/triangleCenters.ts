import {
  midpoint,
  foot,
  angleBisectorDirection,
  intersectLines,
  type Pt,
} from "./plane.ts";
type Line = [Pt, Pt];
export const distance = (p: Pt, q: Pt) => Math.hypot(p.x - q.x, p.y - q.y);
export function construction(x: number) {
  const a = { x: 90, y: 250 },
    b = { x: 390, y: 250 },
    c = { x, y: 60 };
  const vertex = [a, b, c];
  const lines: Line[][] = [[], [], [], []];
  for (let i = 0; i < 3; i++) {
    const p = vertex[i]!,
      q = vertex[(i + 1) % 3]!,
      r = vertex[(i + 2) % 3]!,
      m = midpoint(q, r);
    lines[0]!.push([p, m]);
    lines[1]!.push([p, foot(q, r, p)]);
    lines[2]!.push([p, angleBisectorDirection(q, p, r)!]);
    lines[3]!.push([m, { x: m.x + q.y - r.y, y: m.y + r.x - q.x }]);
  }
  const centers = lines.map((ls) => intersectLines(...ls[0]!, ...ls[1]!)!);
  return { centers, lines: lines.flat(), vertex };
}
export function grade(x: number, goal: number, ids: number[]) {
  const { centers, lines } = construction(x);
  const p =
    ids.length === 2
      ? intersectLines(...lines[ids[0]!]!, ...lines[ids[1]!]!)
      : null;
  const equal = !!p && distance(p, centers[goal]!) < 1e-6;
  return {
    p,
    equal,
    proved: equal && ids.every((i) => Math.floor(i / 3) === goal),
  };
}
