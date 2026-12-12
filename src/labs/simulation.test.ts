import { expect, test } from "vitest";
import { DEFAULT_PARAMS, DISTRIBUTIONS, moments, rng, simulate, theory, type DistributionId } from "./simulation.ts";

test("same seed gives identical samples; different seeds differ", () => {
  expect(simulate("normal", DEFAULT_PARAMS, 50, 7)).toEqual(simulate("normal", DEFAULT_PARAMS, 50, 7));
  expect(simulate("normal", DEFAULT_PARAMS, 50, 7)).not.toEqual(simulate("normal", DEFAULT_PARAMS, 50, 8));
});

test("samples respect support", () => {
  const n = 10;
  const binomial = simulate("binomial", { ...DEFAULT_PARAMS, n, p: 0.3 }, n * 100, 2);
  expect(binomial.every(value => Number.isInteger(value) && value >= 0 && value <= n)).toBe(true);
  expect(simulate("poisson", DEFAULT_PARAMS, 500, 3).every(value => value >= 0 && Number.isInteger(value))).toBe(true);
  expect(simulate("uniform", { ...DEFAULT_PARAMS, a: -2, b: 4 }, 500, 4).every(value => value >= -2 && value <= 4)).toBe(true);
  expect(simulate("exponential", DEFAULT_PARAMS, 500, 5).every(value => value >= 0)).toBe(true);
});

test("sample moments approach theory", () => {
  const ids: DistributionId[] = DISTRIBUTIONS.map(item => item.id);
  for (const id of ids) {
    const params = { ...DEFAULT_PARAMS, lambda: 3, mu: 2, sigma: 1.5, a: -1, b: 5, rate: 0.5 };
    const values = simulate(id, params, 20000, 11);
    const observed = moments(values);
    const expected = theory(id, params);
    expect(Math.abs(observed.mean - expected.mean), `${id} mean`).toBeLessThan(0.1);
    expect(Math.abs(observed.variance / expected.variance - 1), `${id} relative variance error`).toBeLessThan(0.05);
  }
});

test("a narrow uniform range retains its variance when shifted away from zero", () => {
  const params = { ...DEFAULT_PARAMS, a: 900, b: 900.000000001 };
  const observed = moments(simulate("uniform", params, 100000, 1));
  const expected = theory("uniform", params);
  expect(Math.abs(observed.variance / expected.variance - 1)).toBeLessThan(0.02);
  expect(Math.abs(observed.mean - expected.mean)).toBeLessThan(2e-12);
});

test("Poisson sampling remains accurate at the largest supported rate", () => {
  const params = { ...DEFAULT_PARAMS, lambda: 1000 };
  const observed = moments(simulate("poisson", params, 20000, 11));
  expect(Math.abs(observed.mean - 1000)).toBeLessThan(1);
  expect(Math.abs(observed.variance - 1000)).toBeLessThan(50);
});

test("large binomial trial counts and point masses remain supported", () => {
  const params = { ...DEFAULT_PARAMS, n: 10000 };
  const observed = moments(simulate("binomial", params, 20000, 11));
  expect(Math.abs(observed.mean - 5000)).toBeLessThan(2);
  expect(Math.abs(observed.variance - 2500)).toBeLessThan(125);
  expect(simulate("binomial", { ...params, p: 0 }, 3, 1)).toEqual([0, 0, 0]);
  expect(simulate("binomial", { ...params, p: 1 }, 3, 1)).toEqual([10000, 10000, 10000]);
  expect(simulate("poisson", { ...params, lambda: 0 }, 3, 1)).toEqual([0, 0, 0]);
});

test("rng stays in [0, 1)", () => {
  const next = rng(123);
  for (let i = 0; i < 1000; i += 1) {
    const value = next();
    expect(value).toBeGreaterThanOrEqual(0);
    expect(value).toBeLessThan(1);
  }
});
