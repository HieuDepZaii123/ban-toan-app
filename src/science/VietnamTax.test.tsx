import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { VietnamTax } from "./VietnamTax.tsx";
import { cappedShield, millerGain, monthlyPit, progressiveTax } from "./vnTax.ts";
import { mmWithTax } from "./mmTheorem.ts";

test("quoted figures match the model", () => {
  expect(progressiveTax(14.5)).toBeCloseTo(0.95, 12);
  expect(monthlyPit(30, 0).tax).toBeCloseTo(0.95, 12);
  expect(monthlyPit(50, 1).taxable).toBeCloseTo(28.3, 12);
  expect(monthlyPit(50, 1).tax).toBeCloseTo(2.33, 12);
  expect(monthlyPit(150, 0).tax).toBeCloseTo(32.575, 12);
  expect(monthlyPit(150, 0).average).toBeCloseTo(0.2172, 3);
  expect(monthlyPit(10, 0)).toMatchObject({ taxable: 0, tax: 0, marginal: 0 });
  expect(cappedShield(240, 1000).shield).toBeCloseTo(48, 12);
  expect(cappedShield(400, 1000).shield).toBeCloseTo(60, 12);
  expect(cappedShield(400, 1000).lost).toBeCloseTo(20, 12);
  expect(cappedShield(10, -5).deductible).toBe(0);
  expect(millerGain(0.2, 0.05, 0.05)).toBeCloseTo(0.2, 12);
  expect(millerGain(0.2, 0.05, 0.35)).toBeCloseTo(1 - 0.8 * 0.95 / 0.65, 12);
  expect(mmWithTax(1000, 300, 0.12, 0.06, 0.2)!.leveredValue).toBe(1060);
  expect(() => progressiveTax(-1)).toThrow();
  expect(() => monthlyPit(10, 1.5)).toThrow();
  expect(() => millerGain(1, 0, 0)).toThrow();
});

test.each(["vi", "en"] as const)("renders tables, caveat and sources (%s)", lang => {
  render(<VietnamTax lang={lang} />);
  expect(screen.getAllByRole("table")).toHaveLength(2);
  expect(screen.getAllByRole("link").length).toBeGreaterThanOrEqual(6);
  expect(screen.getAllByText(lang === "vi" ? /không phải tư vấn thuế/ : /not tax advice/).length).toBeGreaterThan(0);
});

test("progressive graph and figures agree with the model", () => {
  expect(monthlyPit(31, 0).tax - monthlyPit(30, 0).tax).toBeCloseTo(0.1, 12);
  expect(progressiveTax(100)).toBeCloseTo(20.5, 12);
  expect(monthlyPit(25.5, 0).tax).toBeCloseTo(0.5, 12);
  expect(monthlyPit(1000000, 0).average).toBeLessThan(0.35);
  render(<VietnamTax lang="en" />);
  expect(screen.getAllByRole("img").length).toBe(1);
});
