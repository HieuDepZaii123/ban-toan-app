export function roundValues(k: number, r: number, h: number, f: number) {
  const b = Math.PI * r * r,
    l = Math.hypot(r, h),
    z = r * (2 * f - 1),
    cap = r + z;
  const V = [b * h, (b * h) / 3, (4 * b * r) / 3][k]!;
  return {
    V,
    S: [2 * b + 2 * Math.PI * r * h, b + Math.PI * r * l, 4 * b][k]!,
    l,
    radius: [r, r * (1 - f), Math.sqrt(Math.max(0, r * r - z * z))][k]!,
    below: [V * f, V * (1 - (1 - f) ** 3), Math.PI * cap ** 2 * (r - cap / 3)][
      k
    ]!,
  };
}

// Each partially opened lateral surface is a sector of a cone with the
// original slant length l. The rim is a circular arc of radius b, length 2πr.
export function coneOpening(r: number, h: number, fraction: number) {
  const l = Math.hypot(r, h);
  const b = fraction === 1 ? l : r + (l - r) * fraction;
  const z = fraction === 0 ? h : Math.sqrt(Math.max(0, (l - b) * (l + b)));
  const angle = 2 * Math.PI * r / b;
  return { b, z, angle };
}
