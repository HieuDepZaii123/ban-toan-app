import { expect, test } from "vitest";
import { businessScenario } from "./business.ts";

test("sample cash, profit and operating cash reconcile independently", () => {
  const result = businessScenario(0, 0, 0);
  expect(result.cash).toBe(101);
  expect(result.sheet.periodProfit).toBe(20);
  expect(result.flow.operating).toBe(-21);
  expect(result.flow.total).toBe(result.cash);
  expect(result.cashCoverage).toBe(101 / 32);
});

test("working-capital transactions change cash without recognizing profit", () => {
  const result = businessScenario(20, 15, 10);
  expect(result.cash).toBe(96);
  expect(result.sheet.periodProfit).toBe(20);
  expect(result.flow.operating).toBe(-26);
  expect(result.flow.total).toBe(result.cash);
  expect(result.sheet.totals.assets).toBe(result.sheet.totals.liabilitiesAndEquity);
  expect(result.ratios.quick).toBe(96 / 22);
});

test("allows a modeled shortfall, rounds amounts and rejects impossible collections", () => {
  expect(businessScenario(0, 200, 0).cash).toBe(-99);
  expect(businessScenario(0.123, 0, 0).cash).toBe(101.12);
  for (const input of [[21, 0, 0], [0, -1, 0], [0, 0, 21], [NaN, 0, 0], [0, Infinity, 0]]) {
    expect(() => businessScenario(input[0]!, input[1]!, input[2]!)).toThrow(RangeError);
  }
});
