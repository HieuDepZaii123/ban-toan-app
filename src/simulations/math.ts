import { binom, det2, geomInfinite, geomPartial } from "../lib/math.ts";
import { DEFAULT_PARAMS, moments, rng, sample as drawSample, theory, type DistributionId } from "../labs/simulation.ts";
import type { Point } from "./model.ts";

export function commonTile(width: number, height: number) {
  let a = width, b = height;
  while (b > 0) [a, b] = [b, a % b];
  return a;
}

export function geometric(q: number, count: number) {
  const sums = Array.from({ length: count }, (_, i) => geomPartial(1, q, i + 1));
  return { sums, last: sums[count - 1]!, limit: geomInfinite(1, q) };
}

// For uₙ = 1 + (−1)ⁿ/n, 1/n < percent/100 iff n·percent > 100.
// Compare integers so points on the strict boundary stay outside the band.
export function band(percent: number, n: number) {
  return { first: Math.floor(100 / percent) + 1, inside: n * percent > 100 };
}

export function cutBox(side: number, cut: number) {
  const base = side - 2 * cut;
  return { base, volume: cut * base ** 2, derivative: base * (side - 6 * cut), best: side / 6 };
}

export function intersections(level: number): number[] {
  // For |level| ≤ 4, all real roots lie in [−3,3]. Split at both stationary points.
  if (level === 2) return [-1, 2];
  if (level === -2) return [-2, 1];
  const offset = (x: number) => x ** 3 - 3 * x - level;
  const roots: number[] = [];
  for (const [lo, hi] of [[-3, -1], [-1, 1], [1, 3]] as const) {
    if (offset(lo) * offset(hi) > 0) continue;
    let left: number = lo, right: number = hi;
    for (let i = 0; i < 50; i++) {
      const mid = (left + right) / 2;
      if (offset(left) * offset(mid) <= 0) right = mid;
      else left = mid;
    }
    roots.push((left + right) / 2);
  }
  return roots;
}

export function motion(time: number, turn: number) {
  const negative = Math.min(time, turn) * (turn - Math.min(time, turn) / 2);
  const positive = Math.max(0, time - turn) ** 2 / 2;
  return { negative, positive, displacement: positive - negative, distance: positive + negative };
}

export function projection(x: number, y: number, theta: number) {
  const c = Math.cos(theta), s = Math.sin(theta);
  const dot = x * c + y * s;
  return { dot, foot: [dot * c, dot * s] as Point, zero: x === 0 && y === 0 };
}

export function circleCuts(r: number, d: number) {
  const h2 = r * r - d * d;
  return { count: h2 < 0 ? 0 : h2 === 0 ? 1 : 2, half: h2 < 0 ? null : Math.sqrt(h2) };
}

export function transform(a: number, b: number, c: number, d: number) {
  const determinant = det2(a, b, c, d);
  const apply = (x: number, y: number): Point => [a * x + b * y, c * x + d * y];
  return { determinant, area: Math.abs(determinant), apply };
}

export function gradient(x: number, y: number, a: number) {
  return { z: x * x + a * y * y, dx: 2 * x, dy: 2 * a * y };
}

export function dice(condition: number, sum: number, rolls: number, seed: number) {
  const cells = Array.from({ length: 36 }, (_, i) => {
    const x = i % 6 + 1, y = Math.floor(i / 6) + 1;
    const eligible = condition === 0 || x === 6 || (condition === 1 && y === 6);
    return { x, y, eligible, match: eligible && x + y === sum, count: 0 };
  });
  const draw = rng(seed);
  let kept = 0, hits = 0, last = -1;
  for (let i = 0; i < rolls; i++) {
    last = Math.floor(draw() * 6) + 6 * Math.floor(draw() * 6);
    const cell = cells[last]!;
    cell.count++;
    if (cell.eligible) kept++;
    if (cell.match) hits++;
  }
  return {
    cells, kept, hits, last, estimate: kept === 0 ? null : hits / kept,
    possible: cells.filter(c => c.eligible).length, favourable: cells.filter(c => c.match).length,
  };
}

export function groupedSpread(tail: number) {
  // The five equal-width classes have midpoints 1, 3, 5, 7 and 9.
  const frequencies = [tail, 2, 16 - 2 * tail, 2, tail];
  const size = frequencies.reduce((a, b) => a + b, 0);
  const mean = frequencies.reduce((s, n, i) => s + n * (2 * i + 1), 0) / size;
  const variance = frequencies.reduce((s, n, i) => s + n * (2 * i + 1 - mean) ** 2, 0) / size;
  return { frequencies, size, mean, variance, deviation: Math.sqrt(variance) };
}

export function distributionRun(id: DistributionId, repeats: number, seed: number, overrides: Partial<typeof DEFAULT_PARAMS> = {}) {
  const params = { ...DEFAULT_PARAMS, ...overrides };
  const draw = rng(seed);
  const values = Array.from({ length: repeats }, () => drawSample(id, params, draw));
  const { mean, variance } = moments(values);
  return { values, mean, variance, theory: theory(id, params) };
}

export function sampleMeans(n: number, p: number, repeats: number, seed: number) {
  const draw = rng(seed);
  const counts = Array<number>(n + 1).fill(0);
  const means = Array.from({ length: repeats }, () => {
    let successes = 0;
    for (let i = 0; i < n; i++) if (draw() < p) successes++;
    counts[successes]!++;
    return successes / n;
  });
  const { mean, variance } = moments(means);
  const probabilities = counts.map((_, i) => binom(n, i, p));
  return { counts, probabilities, mean, deviation: Math.sqrt(variance), theory: Math.sqrt(p * (1 - p) / n) };
}
