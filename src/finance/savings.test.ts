import { expect, test } from "vitest";
import { savingsPlan } from "./savings.ts";
const input = { target: 100, initial: 10, months: 24, annualRate: 0, inflation: 0 };

test("zero interest and inflation reduce to an evenly split savings gap", () => {
  expect(savingsPlan(input)).toEqual({ futureTarget: 100, monthly: 3.75, balance: 100, interest: 0 });
});
test("inflation adjusts the target and month-end contributions reproduce it", () => {
  const result = savingsPlan({ ...input, annualRate: 6, inflation: 3 });
  expect(result.futureTarget).toBeCloseTo(106.09, 8);
  let balance = 10;
  for (let i = 0; i < 24; i++) balance = balance * 1.005 + result.monthly;
  expect(balance).toBeCloseTo(106.09, 8);
  expect(result.interest).toBeCloseTo(balance - 10 - 24 * result.monthly, 8);
});
test("one month earns interest only on initial savings", () => {
  expect(savingsPlan({ ...input, months: 1, annualRate: 12 }).monthly).toBeCloseTo(89.9, 8);
});
test("funded goals need no extra contribution and tiny rates remain stable", () => {
  expect(savingsPlan({ ...input, initial: 200 }).monthly).toBe(0);
  expect(savingsPlan({ ...input, annualRate: 1e-12 }).monthly).toBeCloseTo(3.75, 8);
});
test("rejects invalid and unbounded assumptions", () => {
  for (const patch of [{ months: 0 }, { months: 1.5 }, { months: 601 }, { target: 0 }, { initial: -1 }, { annualRate: Infinity }, { inflation: NaN }, { annualRate: -1 }, { inflation: 31 }]) {
    expect(() => savingsPlan({ ...input, ...patch })).toThrow(RangeError);
  }
});
