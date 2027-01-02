import { expect, test } from "vitest";
import { cards, LABS, near, readNumber, tests } from "./realMoney.ts";

test("nine cards, three per lab, and every verdict is used", () => {
  expect(cards).toHaveLength(9);
  for (const lab of LABS) expect(cards.filter(c => c.lab === lab.id)).toHaveLength(3);
  expect(new Set(cards.map(c => c.verdict)).size).toBe(4);
});

test("each card answer matches the starting point of its slider, or its stated sum", () => {
  for (const c of cards) expect(Math.abs(c.vary.value(c.vary.start) - c.answer), c.id).toBeLessThanOrEqual(c.tolerance);
});

test("pre and post answers, worked out independently", () => {
  const real = (r: number, i: number) => ((1 + r) / (1 + i) - 1) * 100;
  const expected = {
    pre: [real(0.08, 0.05), real(0.03, 0.06), 9 - 7 - 3, (5 * 10) / 12 - 3],
    post: [real(0.09, 0.06), real(0.04, 0.07), 11 - 10 - 3, (6 * 10) / 12 - 4],
  };
  for (const which of ["pre", "post"] as const)
    tests[which].forEach((q, i) => expect(Math.abs(q.answer - expected[which][i]!), which + i).toBeLessThan(0.006));
});

test("numbers in Vietnamese or English style", () => {
  expect(readNumber(" −8,8 ")).toBe(-8.8);
  expect(readNumber("1.022,4")).toBeNull();
  expect(readNumber("abc")).toBeNull();
  expect(near("-8.8", -8.8, 0.1)).toBe(true);
  expect(near("8,8", -8.8, 0.1)).toBe(false);
});
