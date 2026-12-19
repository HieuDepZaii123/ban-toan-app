import type { Point as P } from "./cubeGeometry.ts";
export const sub = ([x, y, z]: P, [a, b, c]: P): P => [x - a, y - b, z - c];
export const mul = ([x, y, z]: P, t: number): P => [x * t, y * t, z * t];
export const add = (a: P, b: P) => sub(a, mul(b, -1));
export const dot = ([x, y, z]: P, [a, b, c]: P) => x * a + y * b + z * c;
export const cross = ([x, y, z]: P, [a, b, c]: P): P => [
  y * c - z * b,
  z * a - x * c,
  x * b - y * a,
];
export const len = (p: P) => Math.hypot(...p);
export const unit = (p: P) => mul(p, 1 / len(p));
export const mean = (ps: P[]) => mul(ps.reduce(add, [0, 0, 0]), 1 / ps.length);
export function normal(f: P[]) {
  return cross(sub(f[1]!, f[0]!), sub(f[2]!, f[0]!));
}
export function pairs(f: P[]) {
  return f.map((p, i) => [p, f[(i + 1) % f.length]!] as const);
}
export function area(f: P[]) {
  return f.length < 3
    ? 0
    : len(
        pairs(f)
          .map(([a, b]) => cross(a, b))
          .reduce(add, [0, 0, 0]),
      ) / 2;
}
// Convex faces, shared vertex references. Base lies in z=0.
export function solid(kind: number, a: number, height: number) {
  const tri = kind === 3 || kind === 4,
    pyramid = kind === 2 || kind === 4;
  const h = kind === 0 ? a : kind === 4 ? a * Math.sqrt(2 / 3) : height;
  const base: P[] = tri
    ? [
        [0, 0, 0],
        [a, 0, 0],
        [a / 2, (a * Math.sqrt(3)) / 2, 0],
      ]
    : [
        [0, 0, 0],
        [a, 0, 0],
        [a, a, 0],
        [0, a, 0],
      ];
  const tip = add(mean(base), [0, 0, h]);
  const top = pyramid ? [tip] : base.map((p) => add(p, [0, 0, h]));
  const sides = pairs(base).map(([p, q], i) =>
    pyramid ? [p, q, tip] : [p, q, top[(i + 1) % base.length]!, top[i]!],
  );
  const faces = [base, ...sides, ...(pyramid ? [] : [top])];
  const vertices = base.concat(top);
  const net = [
    base,
    ...pairs(base).map(([p, q]) => {
      const out = unit(cross(sub(q, p), [0, 0, 1]));
      const mid = mean([p, q]);
      return pyramid
        ? [p, q, add(mid, mul(out, len(sub(tip, mid))))]
        : [p, q, add(q, mul(out, h)), add(p, mul(out, h))];
    }),
  ];
  if (!pyramid) net.push(base.map(([x, y]): P => [x, -h - y, 0]));
  return {
    vertices,
    faces,
    net,
    h,
    volume: (area(base) * h) / (pyramid ? 3 : 1),
  };
}
export function slice(body: ReturnType<typeof solid>, n: P, d: number) {
  if (!len(n)) throw new Error("zero normal");
  const z = unit(n),
    u = unit(cross(z, Math.abs(z[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])),
    v = cross(z, u);
  const eps = 1e-9;
  function value(p: P) {
    const s = dot(z, p) - d / len(n);
    return Math.abs(s) < eps ? 0 : s;
  }
  const cut: P[] = [];
  function push(p: P) {
    if (!cut.some((q) => len(sub(p, q)) < eps)) cut.push(p);
  }
  const clipped = body.faces.map((f) => {
    const out: P[] = [];
    for (const [a, b] of pairs(f)) {
      const x = value(a),
        y = value(b);
      if (x <= 0) out.push(a);
      if (x === 0) push(a);
      if (x * y < 0) {
        const p = add(a, mul(sub(b, a), x / (x - y)));
        push(p);
        out.push(p);
      }
    }
    return out;
  });
  const c: P = cut.length ? mean(cut) : [0, 0, 0];
  const xy = (p: P): P => [dot(sub(p, c), u), dot(sub(p, c), v), 0];
  const angle = (p: P) => Math.atan2(xy(p)[1], xy(p)[0]);
  cut.sort((a, b) => angle(a) - angle(b));
  // Sum pyramids from an interior point to each clipped face and the cap.
  const vals = body.vertices.map(value);
  const parts = clipped.concat([cut]);
  const inside = parts.flat();
  const center = inside.length ? mean(inside) : c;
  const volume =
    Math.max(...vals) <= 0
      ? body.volume
      : Math.min(...vals) >= 0
        ? 0
        : parts.reduce((s, f) => {
            if (f.length < 3) return s;
            return (
              s +
              Math.abs(
                dot(
                  sub(f[0]!, center),
                  pairs(f)
                    .map(([a, b]) => cross(a, b))
                    .reduce(add, [0, 0, 0]),
                ),
              ) /
                6
            );
          }, 0);
  return {
    cut,
    flat: cut.map(xy),
    volume,
    area: area(cut),
    lengths: cut.length < 3 ? [] : pairs(cut).map(([p, q]) => len(sub(p, q))),
  };
}
export function unfold(body: ReturnType<typeof solid>, f: number) {
  const [base, ...sides] = body.faces;
  const count = base!.length;
  const turn = (p: P, q: P, a: number, x: P) => {
    const u = unit(sub(q, p)),
      v = sub(x, p);
    return add(
      p,
      add(
        mul(v, Math.cos(a)),
        add(
          mul(cross(u, v), Math.sin(a)),
          mul(u, dot(u, v) * (1 - Math.cos(a))),
        ),
      ),
    );
  };
  return [
    base!,
    ...sides.map((face, i) => {
      if (i === count) {
        const beta = (f * Math.PI) / 2;
        return face.map((x) =>
          turn(base![0]!, base![1]!, beta, turn(face[0]!, face[1]!, beta, x)),
        );
      }
      const [p, q, v] = face as [P, P, P];
      const angle =
        face.length === 4
          ? Math.PI / 2
          : Math.PI - Math.atan2(body.h, len(sub(mean(base!), mean([p, q]))));
      return [
        p,
        q,
        ...[v, ...face.slice(3)].map((x) => turn(p, q, angle * f, x)),
      ];
    }),
  ];
}
