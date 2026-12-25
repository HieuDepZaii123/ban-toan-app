import { expect, test } from "vitest";
import {
  emergencyFundMonths,
  installmentPayment,
  monthsToTarget,
  onlineProfit,
  onlineTargetPrices,
  paybackMonths,
  realSavings,
  savingsAfter,
} from "./economicsMath.ts";

test("online pricing respects the platform fee and states break-even and target prices", () => {
  const prices = onlineTargetPrices(120, 0.2, 30, 50);
  expect(prices).toEqual({ breakEvenPrice: 187.5, targetPrice: 250 });
  expect(onlineProfit(250, 120, 0.2, 30)).toBeCloseTo(50);
  expect(onlineProfit(187.5, 120, 0.2, 30)).toBeCloseTo(0);
  expect(onlineTargetPrices(120, 1, 30, 50)).toBeNull();
  expect(onlineProfit(250, 120, -0.1, 30)).toBeNull();
});

test("payback requires a positive price gap and positive monthly saving", () => {
  expect(paybackMonths(8000, 600)).toBeCloseTo(8000 / 600);
  expect(paybackMonths(0, 600)).toBeNull();
  expect(paybackMonths(8000, 0)).toBeNull();
  expect(paybackMonths(-1000, 600)).toBeNull();
});

test("savings and instalments use consistent compound and declining-balance formulas", () => {
  expect(savingsAfter(12, 2000, 0)).toBe(24000);
  expect(savingsAfter(12, 2000, 0.004)).toBeCloseTo(24535.103767, 4);
  expect(monthsToTarget(24000, 2000, 0)).toBe(12);
  expect(monthsToTarget(24000, 2000, 0.004)).toBe(12);
  expect(monthsToTarget(24536, 2000, 0.004)).toBe(13);
  expect(monthsToTarget(24000, 0, 0.004)).toBeNull();
  expect(monthsToTarget(24000, 2000, -0.01)).toBeNull();

  const pay = installmentPayment(24000, 0.0075, 12);
  expect(pay).toBeCloseTo(2098.835442, 4);
  expect((pay ?? 0) * 12 - 24000).toBeCloseTo(1186.02531, 3);
  expect(installmentPayment(24000, 0, 12)).toBe(2000);
  expect(installmentPayment(24000, 0.0075, 0)).toBeNull();
  expect(installmentPayment(-1, 0.01, 12)).toBeNull();
});

test("real savings separate nominal balance from purchasing power", () => {
  const r = realSavings(100000, 0.05, 0.08, 5);
  expect(r).not.toBeNull();
  expect(r!.nominal).toBeCloseTo(127628.15625, 3);
  expect(r!.real).toBeCloseTo(86861.578612, 3);
  expect(r!.realAnnualRate).toBeCloseTo(-0.0277778, 6);
  expect(r!.linearApprox).toBeCloseTo(-0.03);
  expect(realSavings(100000, 0.05, -1, 5)).toBeNull();
  expect(realSavings(0, 0.05, 0.08, 5)).toBeNull();
});

test("emergency fund rounds up and refuses a nonpositive surplus", () => {
  expect(emergencyFundMonths(22000, 15000, 3)).toBe(7);
  expect(emergencyFundMonths(20000, 15000, 3)).toBe(9);
  expect(emergencyFundMonths(15000, 15000, 3)).toBeNull();
  expect(emergencyFundMonths(22000, 0, 3)).toBeNull();
});

test("An compares the same number of orders before and after allowing for labour", () => {
  const before = onlineProfit(250, 120, 0.2, 30);
  const reduced = onlineProfit(200, 120, 0.2, 30);
  expect(before).toBe(50);
  expect(reduced).toBe(10);
  expect(10 * before!).toBe(50 * reduced!);
  expect(onlineProfit(200, 140, 0.2, 30)).toBe(-10);
  expect(onlineTargetPrices(140, 0.2, 30, 50)).toEqual({ breakEvenPrice: 212.5, targetPrice: 275 });
});
