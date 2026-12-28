export type Curve = "ellipse" | "hyperbola" | "parabola";
export type XY = [number, number];
export const settings = {
  ellipse: { min: 1, max: 4, initial: 3 },
  hyperbola: { min: 4, max: 6, initial: 5 },
  parabola: { min: 1, max: 3, initial: 2 },
};
export function locus(curve: Curve, c: number, t: number, left = false) {
  const { min, max } = settings[curve];
  if (!Number.isFinite(c) || c < min || c > max || !(t >= 0 && t <= 1))
    throw new RangeError("Invalid conic parameters");
  const ellipse = curve === "ellipse",
    parabola = curve === "parabola";
  const b2 = ellipse ? 25 - c * c : c * c - 9;
  const theta = 2 * Math.PI * t;
  const y = ellipse
    ? Math.sqrt(b2) * Math.sin(theta)
    : (t * 2 - 1) * (parabola ? 5.5 : 4.5);
  const x = ellipse
    ? 5 * Math.cos(theta)
    : parabola
      ? (y * y) / (4 * c)
      : (left ? -3 : 3) * Math.sqrt(1 + (y * y) / b2);
  return measure(curve, c, [x, y]);
}

function measure(curve: Curve, c: number, m: XY) {
  const [x, y] = m;
  const parabola = curve === "parabola";
  const b2 = parabola ? 0 : curve === "ellipse" ? 25 - c * c : c * c - 9;
  const f: XY = [parabola ? c : -c, 0],
    g: XY = parabola ? [-c, y] : [c, 0];
  const u = Math.hypot(x - f[0], y - f[1]),
    v = Math.hypot(x - g[0], y - g[1]);
  return { m, f, g, u, v, b2 };
}

// X, Y are integer tenths. Clear denominators before comparing the two sides.
// Even the largest intermediate on this board is below 200,000.
export function probe(curve: Curve, c: number, [X, Y]: XY) {
  const { min, max } = settings[curve];
  if (![X, Y, c].every(Number.isInteger) || Math.abs(X) > 80 || Math.abs(Y) > 60 || c < min || c > max)
    throw new RangeError("Invalid grid point or focus");
  const data = measure(curve, c, [X / 10, Y / 10]);
  const a2 = curve === "ellipse" ? 25 : 9;
  const lhs = curve === "parabola" ? Y * Y
    : data.b2 * X * X + (curve === "ellipse" ? 1 : -1) * a2 * Y * Y;
  const rhs = curve === "parabola" ? 40 * c * X : 100 * a2 * data.b2;
  return { ...data, lhs, rhs, onCurve: lhs === rhs };
}

export function position(curve: Curve, c: number, [x, y]: XY) {
  if (curve === "ellipse") {
    const phase = Math.atan2(y / Math.sqrt(25 - c * c), x / 5) / (2 * Math.PI);
    return phase < 0 ? phase + 1 : phase;
  }
  return Math.min(1, Math.max(0, 0.5 + y / (curve === "parabola" ? 11 : 9)));
}
