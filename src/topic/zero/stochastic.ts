import { mulberry32 } from "../../lib/prng.ts";

/** Standard normal draws from a seeded uniform stream (Box–Muller). */
export function normals(count: number, seed: number): number[] {
  const rng = mulberry32(seed);
  const out: number[] = [];
  while (out.length < count) {
    const u = 1 - rng();
    const v = rng();
    const r = Math.sqrt(-2 * Math.log(u));
    out.push(r * Math.cos(2 * Math.PI * v), r * Math.sin(2 * Math.PI * v));
  }
  return out.slice(0, count);
}

/** A scaled ±1 random walk on [0, 1] with n steps: values W(k/n) = S_k / √n, k = 0…n. */
export function scaledWalk(n: number, seed: number): number[] {
  const rng = mulberry32(seed);
  const path = [0];
  const step = 1 / Math.sqrt(n);
  for (let k = 0; k < n; k++) path.push(path[k]! + (rng() < 0.5 ? step : -step));
  return path;
}

/** One Brownian path on [0, T] sampled at `fine` equal steps. */
export function brownianPath(fine: number, T: number, seed: number): number[] {
  const z = normals(fine, seed);
  const dt = T / fine;
  const path = [0];
  for (let k = 0; k < fine; k++) path.push(path[k]! + Math.sqrt(dt) * z[k]!);
  return path;
}

/** Sum of squared and absolute increments of `path` on a coarser grid of n equal pieces (n divides path.length − 1). */
export function variations(path: number[], n: number): { quadratic: number; total: number } {
  const fine = path.length - 1;
  if (n < 1 || fine % n !== 0) throw new RangeError("grid");
  const stride = fine / n;
  let quadratic = 0;
  let total = 0;
  for (let i = 0; i < n; i++) {
    const d = path[(i + 1) * stride]! - path[i * stride]!;
    quadratic += d * d;
    total += Math.abs(d);
  }
  return { quadratic, total };
}

/** Exact geometric Brownian motion S_t = S0 exp((μ − σ²/2)t + σB_t) along a Brownian path on [0, T]. */
export function geometricPath(brown: number[], T: number, s0: number, mu: number, sigma: number): number[] {
  const steps = brown.length - 1;
  return brown.map((b, k) => s0 * Math.exp((mu - (sigma * sigma) / 2) * (T * k / steps) + sigma * b));
}
