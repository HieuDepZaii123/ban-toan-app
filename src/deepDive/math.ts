/** The numbers behind the fifteen experiments, kept apart from the drawings so tests can check them. */

export const G = 9.8;

/* 1. Basketball. Assumed set-up, air resistance ignored. */
export const SHOT = { h0: 2, d: 4.2, hoop: 3.05, tolerance: 0.12 } as const;

const rad = (deg: number): number => (deg * Math.PI) / 180;

export function shotHeight(x: number, angleDeg: number, speed: number): number {
  const a = rad(angleDeg);
  return SHOT.h0 + x * Math.tan(a) - (G * x * x) / (2 * speed * speed * Math.cos(a) ** 2);
}

export function shotSlope(x: number, angleDeg: number, speed: number): number {
  const a = rad(angleDeg);
  return Math.tan(a) - (G * x) / (speed * speed * Math.cos(a) ** 2);
}

/** A basket only counts on the way down, near the height of the rim. */
export function isBasket(angleDeg: number, speed: number): boolean {
  return Math.abs(shotHeight(SHOT.d, angleDeg, speed) - SHOT.hoop) <= SHOT.tolerance && shotSlope(SHOT.d, angleDeg, speed) < 0;
}

/* 2. Four means of two positive numbers. */
export function means(a: number, b: number): { hm: number; gm: number; am: number; qm: number } {
  return { hm: (2 * a * b) / (a + b), gm: Math.sqrt(a * b), am: (a + b) / 2, qm: Math.sqrt((a * a + b * b) / 2) };
}

/* 3. Folding paper. The thickness is an assumption. */
export const PAPER_MM = 0.1;

export function foldHeight(folds: number): number {
  return (PAPER_MM * 2 ** folds) / 1000;
}

export function firstFoldAbove(metres: number): number {
  if (!Number.isFinite(metres)) throw new RangeError("Expected a finite distance");
  let folds = 0;
  while (foldHeight(folds) <= metres) folds += 1;
  return folds;
}

/* 4. A ball dropped from h that keeps the fraction r of its height at each bounce. */
export function bounceDistanceAfter(h: number, r: number, bounces: number): number {
  let total = h;
  for (let k = 1; k <= bounces; k += 1) total += 2 * h * r ** k;
  return total;
}

export function bounceDistance(h: number, r: number): number {
  return (h * (1 + r)) / (1 - r);
}

export function bounceTime(h: number, r: number): number {
  const q = Math.sqrt(r);
  return Math.sqrt((2 * h) / G) * (1 + (2 * q) / (1 - q));
}

/* 5. Ferris wheel: assumed radius, centre height and period. */
export const WHEEL = { radius: 20, centre: 22, period: 10 } as const;

export function wheelHeight(minutes: number): number {
  return WHEEL.centre - WHEEL.radius * Math.cos((2 * Math.PI * minutes) / WHEEL.period);
}

/** Share of each turn spent strictly above the height. */
export function shareAbove(height: number): number {
  const c = (WHEEL.centre - height) / WHEEL.radius;
  if (c >= 1) return 1;
  if (c <= -1) return 0;
  return 1 - Math.acos(c) / Math.PI;
}

/* 6. Compound growth of 1 at rate r split into n periods: (1 + r/n)^n. */
export function growth(rate: number, periods: number): number {
  return Math.exp(periods * Math.log1p(rate / periods));
}

/* 7. Gradient descent on f(x) = x⁴ − 4x² + x. */
export const lossAt = (x: number): number => x ** 4 - 4 * x * x + x;
export const slopeAt = (x: number): number => 4 * x ** 3 - 8 * x + 1;
/** Beyond this the path is said to have left the picture. */
export const LOSS_LIMIT = 2.3;

export function descendStep(x: number, rate: number): number {
  return x - rate * slopeAt(x);
}

export function descend(x0: number, rate: number, steps: number): number[] {
  const path = [x0];
  let x = x0;
  for (let i = 0; i < steps && Math.abs(x) <= LOSS_LIMIT; i += 1) {
    x = descendStep(x, rate);
    path.push(x);
  }
  return path;
}

/* 8. A box from a 30 × 20 cm sheet with squares of side x cut from the corners. */
export const BOX = { long: 30, short: 20 } as const;

export function boxVolume(x: number): number {
  return x * (BOX.long - 2 * x) * (BOX.short - 2 * x);
}

/** The root of V'(x) = 12x² − 200x + 600 that lies inside (0, 10). */
export const BOX_BEST = (50 - Math.sqrt(700)) / 6;

/* 9. Riemann sums of x² on [0, 1] with n equal slices. */
export function riemann(n: number): { left: number; right: number } {
  return { left: ((n - 1) * (2 * n - 1)) / (6 * n * n), right: ((n + 1) * (2 * n + 1)) / (6 * n * n) };
}

/* 10. */
export function det2(a: number, b: number, c: number, d: number): number {
  return a * d - b * c;
}

/* 11. Drinking at the river y = 0: from A(1, 3) to the water, then to B(7, 5). */
export const RIVER = { a: [1, 3], b: [7, 5] } as const;

export function riverPath(x: number): number {
  const [ax, ay] = RIVER.a;
  const [bx, by] = RIVER.b;
  return Math.hypot(x - ax, ay) + Math.hypot(bx - x, by);
}

/** Where the straight line from A to the mirror image of B crosses the river. */
export const RIVER_BEST = RIVER.a[0] + ((RIVER.b[0] - RIVER.a[0]) * RIVER.a[1]) / (RIVER.a[1] + RIVER.b[1]);

/* 12. */
export function circleArea(diameter: number): number {
  return (Math.PI * diameter * diameter) / 4;
}

/* 13. Choose k different performers out of n; at most 12 in the experiment. */
export function casts(n: number, k: number) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || k < 0 || n < k || n > 12) {
    throw new RangeError("Expected 0 ≤ k ≤ n ≤ 12, with integer n and k");
  }
  let roles = 1;
  let orders = 1;
  for (let i = 0; i < k; i++) {
    roles *= n - i;
    orders *= i + 1;
  }
  return { roles, orders, groups: roles / orders };
}

/* 14. Monty Hall, under the usual rule: the host knows, and always opens a goat door you did not pick. */
export function montyRound(random: () => number, pick: number): { car: number; opened: number; other: number } {
  const car = Math.floor(random() * 3);
  const choices = [0, 1, 2].filter((door) => door !== pick && door !== car);
  const opened = choices[Math.floor(random() * choices.length)]!;
  const other = [0, 1, 2].find((door) => door !== pick && door !== opened)!;
  return { car, opened, other };
}

export function montyMany(random: () => number, games: number): { stay: number; swap: number } {
  let stay = 0;
  let swap = 0;
  for (let i = 0; i < games; i += 1) {
    const pick = Math.floor(random() * 3);
    const round = montyRound(random, pick);
    if (round.car === pick) stay += 1;
    else if (round.car === round.other) swap += 1;
  }
  return { stay, swap };
}

/* 15. Describing a list of numbers. */
export function summarize(data: readonly number[]): { mean: number; median: number; modes: number[]; sd: number } {
  if (data.length === 0) throw new RangeError("Expected at least one observation");
  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;
  const mean = sorted.reduce((sum, v) => sum + v, 0) / n;
  const mid = Math.floor(n / 2);
  const median = n % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
  const count = new Map<number, number>();
  for (const v of sorted) count.set(v, (count.get(v) ?? 0) + 1);
  const top = Math.max(...count.values());
  const modes = top > 1 ? [...count].filter(([, c]) => c === top).map(([v]) => v) : [];
  const sd = Math.sqrt(sorted.reduce((sum, v) => sum + (v - mean) ** 2, 0) / n);
  return { mean, median, modes, sd };
}

export function pearson(xs: readonly number[], ys: readonly number[]): number {
  if (xs.length !== ys.length || xs.length < 2) throw new RangeError("Expected paired data");
  const mx = summarize(xs).mean;
  const my = summarize(ys).mean;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < xs.length; i += 1) {
    const dx = xs[i]! - mx;
    const dy = ys[i]! - my;
    sxy += dx * dy;
    sxx += dx * dx;
    syy += dy * dy;
  }
  if (!sxx || !syy) throw new RangeError("Both variables need positive variance");
  return sxy / Math.sqrt(sxx * syy);
}

/** Anscombe's quartet (1973). */
const ANSCOMBE_X = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
export const ANSCOMBE: readonly { x: readonly number[]; y: readonly number[] }[] = [
  { x: ANSCOMBE_X, y: [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68] },
  { x: ANSCOMBE_X, y: [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74] },
  { x: ANSCOMBE_X, y: [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73] },
  { x: [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8], y: [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89] },
];

/* Exam: points for one true/false question of four statements, by the number answered correctly. */
export const TRUTH_POINTS = [0, 0.1, 0.25, 0.5, 1] as const;

/** Expected points when `known` statements are certain and each of the others is right with probability p. */
export function expectedTruthPoints(known: number, p: number): number {
  if (!Number.isInteger(known) || known < 0 || known > 4 || !(p >= 0 && p <= 1)) throw new RangeError("Invalid score model");
  const rest = 4 - known;
  let total = 0;
  let coeff = 1;
  for (let right = 0; right <= rest; right += 1) {
    total += coeff * p ** right * (1 - p) ** (rest - right) * TRUTH_POINTS[known + right]!;
    coeff = (coeff * (rest - right)) / (right + 1);
  }
  return total;
}
