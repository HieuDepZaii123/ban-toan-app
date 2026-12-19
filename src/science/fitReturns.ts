// Fixed, non-collinear predictors. The first five outcomes stay fixed, so Y always varies.
export function fitReturns(last: number, multi: boolean) {
  const X = [-2, -1, 0, 1, 2, 3],
    Z = [1, -1, 0, 0, -1, 1],
    Y = [-1.1, -2.1, 0.5, 1.3, 2.3, last];
  const mean = (v: number[]) => v.reduce((s, x) => s + x, 0) / v.length;
  const cov = (u: number[], v: number[]) =>
    mean(u.map((x, i) => (x - mean(u)) * (v[i]! - mean(v))));
  const xx = cov(X, X),
    xz = cov(X, Z),
    zz = cov(Z, Z),
    xy = cov(X, Y),
    zy = cov(Z, Y);
  const c = multi ? (xx * zy - xz * xy) / (xx * zz - xz * xz) : 0;
  const b = (xy - c * xz) / xx,
    a = mean(Y) - b * mean(X) - c * mean(Z);
  const rows = Y.map((y, i) => ({
    x: X[i]!,
    z: Z[i]!,
    y,
    fit: a + b * X[i]! + c * Z[i]!,
  }));
  const r2 = 1 - mean(rows.map((p) => (p.y - p.fit) ** 2)) / cov(Y, Y);
  return { rows, a, b, c, r2 };
}
