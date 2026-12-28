import { render, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { MmEasyProof } from "./MmEasyProof.tsx";
import { arbitrageProfit } from "./mmEasy.ts";
import { mmPerfect, mmTradeoff, mmWithTax } from "./mmTheorem.ts";

test("numbers quoted in the proof agree with the model", () => {
  const p = mmPerfect(1000, 300, 0.12, 0.06)!;
  expect(120 - 0.06 * 300).toBe(102);
  expect(102 / 700).toBeCloseTo(p.costOfEquity, 12);
  expect(p.wacc).toBeCloseTo(0.12, 12);
  expect(0.1 * 120 - 0.06 * 30).toBeCloseTo(10.2, 12);
  expect(arbitrageProfit(1000, 1100, 300, 0.1)).toBeCloseTo(10, 12);
  expect(arbitrageProfit(1000, 900, 300, 0.1)).toBeCloseTo(-10, 12);
  expect(arbitrageProfit(1000, 1000, 300, 0.1)).toBe(0);
  expect(() => arbitrageProfit(1000, 1100, 2000, 0.1)).toThrow();
  const t = mmWithTax(1000, 300, 0.12, 0.06, 0.2)!;
  expect(0.2 * 0.06 * 300 / 0.06).toBeCloseTo(60, 12);
  expect(t.leveredValue).toBe(1060);
  const star = mmTradeoff(1000, 0, 0.12, 0.06, 0.2, 0.2)!.optimalDebt!;
  expect(star).toBe(500);
  const w = (d: number) => mmTradeoff(1000, d, 0.12, 0.06, 0.2, 0.2)!.wacc;
  expect(w(star)).toBeLessThan(w(300));
  expect(w(star)).toBeLessThan(w(700));
});

test.each(["vi", "en"] as const)("proof, two graphs and the barrier table render (%s)", lang => {
  render(<MmEasyProof lang={lang} />);
  expect(screen.getAllByRole("img")).toHaveLength(2);
  const table = screen.getByRole("table");
  expect(within(table).getAllByRole("row")).toHaveLength(7);
  expect(screen.getAllByRole("listitem")).toHaveLength(7);
});
