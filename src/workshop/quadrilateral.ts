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
