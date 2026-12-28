import type { Pt3 } from "./space.ts";
type Point = Omit<Pt3, "z"> & { z?: number };
type Vec = [bigint, bigint, bigint];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const norm2 = (a: Vec) => dot(a, a);

// Common power of ten keeps decimal coordinates exact for this snapshot.
export function integers(values: number[]) {
  const parts = values.map((value) => {
    const [m, exp] = String(value).split("e");
    return { n: BigInt(m!.replace(".", "")), power: Number(exp ?? 0) - (m!.split(".")[1]?.length ?? 0) };
  });
  const scale = Math.min(...parts.map((p) => p.power));
  return parts.map((p) => p.n * 10n ** BigInt(p.power - scale));
}

// AC·BD = AB·CD + AD·BC iff q = 2·AB·CD·AD·BC. Keep the sign
// before squaring. This independent snapshot comparison works offline.
export function ptolemyEquality(points: Point[]) {
  const values = points.flatMap(p => [p.x,p.y,p.z ?? 0]);
  if (points.length !== 4 || !values.every(Number.isFinite)) return null;
  const xyz = integers(values);
  const d2 = (i:number,j:number) => {
    const v = [0,1,2].map(k => xyz[3*i+k]! - xyz[3*j+k]!) as Vec;
    return norm2(v);
  };
  const x2 = d2(0,1)*d2(2,3), y2 = d2(0,3)*d2(1,2);
  const q = d2(0,2)*d2(1,3) - x2 - y2;
  return q >= 0n && q*q === 4n*x2*y2;
}

export function classifyQuad(points: Point[]) {
  const values = points.flatMap((p) => [p.x, p.y, p.z ?? 0]);
  if (points.length !== 4 || !values.every(Number.isFinite)) return null;
  const xy = integers(values);
  function edge(i: number, j: number): Vec {
    const coord = (k: number) => xy[3 * j + k]! - xy[3 * i + k]!;
    return [coord(0), coord(1), coord(2)];
  }
  const a = edge(0, 1),
    b = edge(1, 2),
    c = edge(2, 3),
    d = edge(3, 0);
  const n = cross(a, b);
  if (!norm2(n) || dot(n, c) || [cross(b, c), cross(c, d), cross(d, a)].some((t) => dot(n, t) <= 0n)) return null;
  const pairs = Number(!norm2(cross(a, c))) + Number(!norm2(cross(b, d)));
  const right = dot(a, b) === 0n;
  const equal = norm2(a) === norm2(b);
  const kind =
    pairs === 0
      ? "other"
      : pairs === 1
        ? "trapezoid"
        : right
          ? equal
            ? "square"
            : "rectangle"
          : equal
            ? "rhombus"
            : "parallelogram";
  return { kind, pairs, right, equal };
}
