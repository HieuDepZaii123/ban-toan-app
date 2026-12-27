import { expect, test } from "vitest";
import { mean, sampleStd, spreadPnl, zScore } from "./statArb.ts";

test("mean and sample standard deviation use n - 1 and reject degenerate inputs", () => {
  expect(mean([-0.30, -0.24, -0.20])).toBeCloseTo(-0.2466667, 6);
  expect(mean([])).toBeNull();
  expect(sampleStd([2, 4, 4, 4, 5, 5, 7, 9])).toBeCloseTo(Math.sqrt(32 / 7), 8);
  expect(sampleStd([3])).toBeNull();
  expect(sampleStd([3, 3])).toBeNull();
  expect(mean([1, Number.NaN])).toBeNull();
});

test("z-score and spread P&L keep the domain and the loss case explicit", () => {
  const history = [-0.30, -0.24, -0.34, -0.18, -0.28, -0.22, -0.14, -0.08, -0.16, -0.26, -0.20];
  const avg = mean(history)!;
  const std = sampleStd(history)!;
  expect(avg).toBeCloseTo(-0.2181818, 6);
  expect(std).toBeCloseTo(0.07613385, 6);
  expect(zScore(0, avg, std)).toBeCloseTo(2.865766, 5);
  expect(zScore(0, avg, 0)).toBeNull();
  expect(spreadPnl(0, avg, 10000, 0.02)).toBeCloseTo(1981.81818, 4);
  expect(spreadPnl(0, 0.10, 10000, 0.02)).toBeCloseTo(-1200);
  expect(spreadPnl(0, avg, 0, 0.02)).toBeNull();
  expect(spreadPnl(0, avg, 10000, -0.01)).toBeNull();
});
