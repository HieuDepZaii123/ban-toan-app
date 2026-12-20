import { expect, test } from "vitest";
import { band, circleCuts, commonTile, cutBox, dice, geometric, gradient, groupedSpread, intersections, motion, projection, sampleMeans, transform } from "./math.ts";
import { rad, series } from "./plot.ts";

test("the largest integer tile is the last common divisor", () => {
  for (let w = 8; w <= 24; w++) for (let h = 6; h <= 16; h++) {
    const divisors = series(Math.min(w, h)).map(i => i + 1).filter(k => w % k === 0 && h % k === 0);
    expect(commonTile(w, h)).toBe(divisors.at(-1));
  }
});

test("geometric totals agree with direct addition, even for ratios −1, 0 and 1", () => {
  for (let i = -11; i <= 11; i++) {
    const q = i / 10, { sums, limit } = geometric(q, 18);
    let sum = 0;
    for (let j = 0; j < 18; j++) {
      sum += q ** j;
      expect(sums[j]).toBeCloseTo(sum, 10);
    }
    if (Math.abs(q) >= 1) expect(limit).toBeNull();
    else expect(limit! * (1 - q)).toBeCloseTo(1, 12);
  }
});

test("strict epsilon band excludes points on its boundary", () => {
  for (let i = 5; i <= 50; i += 5) {
    const { first } = band(i, 1);
    expect(band(i, first - 1).inside).toBe(false);
    expect(band(i, first).inside).toBe(true);
    for (let j = first; j <= 24; j++) expect(1 / j).toBeLessThan(i / 100);
  }
  expect(band(10, 10)).toEqual({ first: 11, inside: false });
});

test("the box maximum beats all other available cuts, including both zero-volume endpoints", () => {
  for (const side of [12, 18, 24]) {
    const optimum = cutBox(side, side / 6);
    expect(optimum.volume).toBe(2 * side ** 3 / 27);
    expect(optimum.derivative).toBe(0);
    expect(cutBox(side, 0).volume).toBe(0);
    expect(cutBox(side, side / 2).volume).toBe(0);
    for (let x = 0; x <= side / 2; x += .5) {
      const { volume, derivative } = cutBox(side, x);
      expect(derivative).toBeCloseTo(side ** 2 - 8 * side * x + 12 * x ** 2, 12);
      if (x !== optimum.best) expect(volume).toBeLessThan(optimum.volume);
    }
  }
});

test("the cubic counts distinct roots once at tangencies and substitutes each result", () => {
  for (let i = -16; i <= 16; i++) {
    const k = i / 4, roots = intersections(k);
    expect(roots).toHaveLength(Math.abs(k) < 2 ? 3 : Math.abs(k) === 2 ? 2 : 1);
    expect(new Set(roots).size).toBe(roots.length);
    for (const x of roots) expect(x ** 3 - 3 * x).toBeCloseTo(k, 10);
  }
  expect(intersections(-2)).toEqual([-2, 1]);
  expect(intersections(2)).toEqual([-1, 2]);
});

test("distance adds absolute displacement over monotone subintervals", () => {
  for (let c = 1; c <= 3; c += .5) {
    const position = (t: number) => t ** 2 / 2 - c * t;
    let distance = 0;
    for (let t = 0; t <= 6; t += .25) {
      if (t > 0) distance += Math.abs(position(t) - position(t - .25));
      expect(motion(t, c)).toMatchObject({ displacement: position(t), distance });
    }
  }
  expect(motion(4, 2)).toEqual({ negative: 2, positive: 2, distance: 4, displacement: 0 });
});

test("orthogonal projection gives an on-axis foot and a perpendicular residual", () => {
  for (const [x, y] of [[0, 0], [2, -2], [1, 3], [-3, -3]] as const) {
    for (let a = 0; a <= 180; a += 5) {
      const r = a * rad, { dot, foot: [u, v], zero } = projection(x, y, r);
      expect(u * Math.sin(r) - v * Math.cos(r)).toBeCloseTo(0, 10);
      expect((x - u) * Math.cos(r) + (y - v) * Math.sin(r)).toBeCloseTo(0, 10);
      expect(Math.hypot(u, v)).toBeCloseTo(Math.abs(dot), 10);
      expect(zero).toBe(x === 0 && y === 0);
    }
  }
});

test("chord endpoints satisfy the circle on both sides of the centre", () => {
  for (let r = 1; r <= 4; r += .5) for (let d = -5; d <= 5; d += .25) {
    const { count, half } = circleCuts(r, d);
    expect(count).toBe(Math.abs(d) > r ? 0 : Math.abs(d) === r ? 1 : 2);
    if (half === null) expect(Math.abs(d)).toBeGreaterThan(r);
    else expect(Math.hypot(half, d)).toBeCloseTo(r, 12);
  }
});

test("matrix area equals signed polygon area in all 6,561 slider combinations", () => {
  const entries = series(9).map(i => i / 2 - 2);
  for (const a of entries) for (const b of entries) for (const c of entries) for (const d of entries) {
    const { apply, area, determinant } = transform(a, b, c, d);
    const corners = [apply(0, 0), apply(1, 0), apply(1, 1), apply(0, 1)];
    const signed = corners.reduce((acc, [x, y], i) => {
      const [u, v] = corners[(i + 1) % 4]!;
      return acc + x * v - y * u;
    }, 0) / 2;
    if (area !== Math.abs(signed) || determinant !== signed) throw new Error(String([a,b,c,d]));
  }
  expect(transform(1, 2, 1, 2).area).toBe(0);
  expect(transform(0, 1, 1, 0).determinant).toBe(-1);
});

test("gradient matches centred differences, including the stationary point", () => {
  for (let a = -3; a <= 3; a += .5) for (const [x, y] of [[0, 0], [-1, 2], [1, 1], [1.5, -.5]] as const) {
    const z = (u: number, v: number) => u ** 2 + a * v ** 2;
    const g = gradient(x, y, a), h = .125;
    expect(g.dx).toBeCloseTo((z(x + h, y) - z(x - h, y)) / (2 * h), 12);
    expect(g.dy).toBeCloseTo((z(x, y + h) - z(x, y - h)) / (2 * h), 12);
    expect(g.z).toBe(z(x, y));
  }
});

test("dice use ordered outcomes and a conditional denominator, even when no rolls qualify", () => {
  for (const [condition, possible] of [[0, 36], [1, 11], [2, 6]] as const) {
    const before = dice(condition, 12, 0, 42);
    expect(before).toMatchObject({ possible, favourable: 1, hits: 0, kept: 0, estimate: null });
    const counts = series(11).map(i => dice(condition, i + 2, 1000, 42));
    const sample = counts[0]!;
    expect(counts.reduce((sum, r) => sum + r.favourable, 0)).toBe(possible);
    expect(counts.reduce((sum, r) => sum + r.hits, 0)).toBe(sample.kept);
    expect(sample.cells.reduce((sum, c) => sum + c.count, 0)).toBe(1000);
    expect(sample.kept).toBe(sample.cells.filter(c => c.eligible).reduce((sum, c) => sum + c.count, 0));
    expect(counts[10]!.estimate).toBe(counts[10]!.hits / sample.kept);
  }
  expect(dice(2, 7, 1, 42).estimate).toBeNull();
  expect(dice(1, 7, 30, 7).cells).toEqual(dice(1, 7, 30, 7).cells);
  expect(dice(1, 7, 30, 8).cells).not.toEqual(dice(1, 7, 30, 7).cells);
  expect(dice(1, 7, 30, 7).favourable).toBe(2);
});

test("grouped variance uses n with constant mean and nonnegative class counts", () => {
  for (let i = 0; i <= 8; i++) {
    const { size, mean, variance, frequencies } = groupedSpread(i);
    expect(frequencies.every(v => v >= 0)).toBe(true);
    expect(size).toBe(20);
    expect(mean).toBe(5);
    expect(variance).toBeCloseTo(.8 + i * 1.6, 10);
  }
});

test("exact sample-mean distribution has the stated expectation and standard error", () => {
  for (const n of [1, 2, 10, 25, 30]) for (const p of [0, .05, .5, .85, 1]) {
    const r = sampleMeans(n, p, 500, 17);
    const prob = r.probabilities;
    expect(r.counts.reduce((sum, count) => sum + count, 0)).toBe(500);
    expect(prob.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12);
    expect(prob.reduce((sum, mass, k) => sum + mass * k / n, 0)).toBeCloseTo(p, 12);
    const variance = prob.reduce((sum, mass, k) => sum + mass * (k / n - p) ** 2, 0);
    expect(r.theory ** 2).toBeCloseTo(variance, 12);
    expect(r.mean).toBeCloseTo(r.counts.reduce((sum, count, k) => sum + count * k, 0) / (n * 500), 12);
    if (p === 0 || p === 1) expect([r.mean, r.deviation]).toEqual([p, 0]);
  }
});
