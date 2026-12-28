import { expect, test } from "vitest";
import { brownianPath, geometricPath, normals, scaledWalk, variations } from "./stochastic.ts";

test("seeded normals have mean near 0 and variance near 1", () => {
  const z = normals(20000, 3);
  const mean = z.reduce((s, v) => s + v, 0) / z.length;
  const variance = z.reduce((s, v) => s + (v - mean) ** 2, 0) / z.length;
  expect(Math.abs(mean)).toBeLessThan(0.03);
  expect(Math.abs(variance - 1)).toBeLessThan(0.04);
  expect(normals(5, 3)).toEqual(normals(5, 3));
});

test("a scaled walk ends with variance near 1 whatever the number of steps", () => {
  for (const n of [4, 64, 1024]) {
    const ends = Array.from({ length: 4000 }, (_, i) => scaledWalk(n, 1000 + i).at(-1)!);
    const variance = ends.reduce((s, v) => s + v * v, 0) / ends.length;
    expect(Math.abs(variance - 1)).toBeLessThan(0.08);
    expect(scaledWalk(n, 1)).toHaveLength(n + 1);
  }
});

test("quadratic variation settles at T while total variation grows", () => {
  const path = brownianPath(4096, 1, 77);
  const coarse = variations(path, 16);
  const fine = variations(path, 4096);
  expect(Math.abs(fine.quadratic - 1)).toBeLessThan(5 * Math.sqrt(2 / 4096));
  expect(fine.total).toBeGreaterThan(coarse.total);
  expect(fine.total).toBeGreaterThan(30);
  expect(() => variations(path, 3)).toThrow(RangeError);
});

test("geometric Brownian motion has the exact median and mean", () => {
  const sigma = 0.3;
  const finals = Array.from({ length: 4000 }, (_, i) => geometricPath(brownianPath(8, 1, 4000 + i), 1, 100, 0.05, sigma).at(-1)!);
  const sorted = [...finals].sort((a, b) => a - b);
  const median = (sorted[1999]! + sorted[2000]!) / 2;
  const mean = finals.reduce((s, v) => s + v, 0) / finals.length;
  expect(Math.abs(median / (100 * Math.exp(0.05 - sigma ** 2 / 2)) - 1)).toBeLessThan(0.03);
  expect(Math.abs(mean / (100 * Math.exp(0.05)) - 1)).toBeLessThan(0.03);
  expect(geometricPath([0, 0], 1, 100, 0.05, sigma)[0]).toBe(100);
});
