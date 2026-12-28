/** First payment C, constant effective rates in decimal form. */
export function valueStream(c: number, r: number, n: number, g = 0, due = false) {
  if (![c, r, g].every(Number.isFinite) || c <= 0 || r <= -1 || g <= -1 ||
      !Number.isSafeInteger(n) || n < 1) throw new RangeError("Invalid cash flow assumptions");
  const firstPV = due ? c : c / (1 + r);
  const delta = (g - r) / (1 + r);
  // Avoid subtracting nearly equal powers when g approaches r.
  const factor = delta === 0 ? n : Math.expm1(n * Math.log1p(delta)) / delta;
  return {
    finite: firstPV * factor,
    perpetual: r > g ? (c / (r - g)) * (due ? 1 + r : 1) : null,
  };
}
