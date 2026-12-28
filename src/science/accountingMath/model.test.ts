import { expect, test } from "vitest";
import { accruedInterest, allowance, decliningBalance, dupont, imbalance, inventoryCosting, prepaidSplit, quickRatio, currentRatio, straightLine } from "./model.ts";

test("depreciation figures in the lessons", () => {
  const sl = straightLine(120, 20, 5);
  expect(sl.map(r => r.dep)).toEqual([20, 20, 20, 20, 20]);
  expect(sl[4]!.bookValue).toBe(20);
  const db = decliningBalance(120, 20, 5);
  expect(db[0]!.dep).toBeCloseTo(48, 10);
  expect(db[1]!.dep).toBeCloseTo(28.8, 10);
  expect(db[2]!.dep).toBeCloseTo(17.28, 10);
  expect(db[3]!.dep).toBeCloseTo(5.92, 10);
  expect(db[4]!.dep).toBe(0);
  expect(db[4]!.bookValue).toBeCloseTo(20, 10);
  expect(db.reduce((a, r) => a + r.dep, 0)).toBeCloseTo(100, 10);
  expect(() => straightLine(10, 20, 3)).toThrow();
  expect(() => decliningBalance(10, 1, 0)).toThrow();
});

test("inventory costing example", () => {
  const r = inventoryCosting([{ units: 100, cost: 10 }, { units: 100, cost: 12 }, { units: 100, cost: 14 }], 150);
  expect(r.fifoCogs).toBe(1600);
  expect(r.avgCogs).toBe(1800);
  expect(r.fifoEnding).toBe(2000);
  expect(r.avgEnding).toBe(1800);
  expect(r.fifoCogs + r.fifoEnding).toBe(r.total);
  expect(() => inventoryCosting([{ units: 1, cost: 1 }], 2)).toThrow();
});

test("ratios, DuPont and adjusting entries", () => {
  expect(currentRatio(300, 150)).toBe(2);
  expect(quickRatio(300, 120, 150)).toBeCloseTo(1.2, 12);
  const d = dupont(60, 600, 400, 200);
  expect(d.margin).toBeCloseTo(0.1, 12);
  expect(d.turnover).toBeCloseTo(1.5, 12);
  expect(d.multiplier).toBeCloseTo(2, 12);
  expect(d.roe).toBeCloseTo(0.3, 12);
  expect(d.roe).toBeCloseTo(60 / 200, 12);
  expect(() => dupont(1, 0, 1, 1)).toThrow();
  expect(prepaidSplit(24, 12, 5)).toEqual({ expensed: 10, remaining: 14 });
  expect(() => prepaidSplit(24, 12, 13)).toThrow();
  expect(accruedInterest(100, 0.09, 30)).toBeCloseTo(0.7397, 4);
  expect(allowance(200, 0.03)).toBeCloseTo(6, 12);
});

test("balance check and transposition error divisible by 9", () => {
  expect(imbalance([{ debit: 100, credit: 0 }, { debit: 0, credit: 100 }])).toBe(0);
  expect(imbalance([{ debit: 54, credit: 0 }, { debit: 0, credit: 45 }])).toBe(9);
  for (const [a, b] of [[54, 45], [721, 271], [830, 380]] as [number, number][]) expect((a - b) % 9).toBe(0);
  expect(3 * Number((100 / 3).toFixed(2))).toBeCloseTo(99.99, 10);
});
