import { expect, test } from "vitest";
import { mmInactionBand, mmNoTaxFrictionBand, mmPerfect, mmTradeoff, mmWithTax } from "./mmTheorem.ts";

const Vu = 1000;
const Ku = 0.12;
const Kd = 0.06;

test("perfect markets: V_L = V_U, cost of equity rises, WACC stays at K_U", () => {
  const p = mmPerfect(Vu, 300, Ku, Kd);
  expect(p).not.toBeNull();
  expect(p!.leveredValue).toBe(Vu);
  expect(p!.equity).toBe(700);
  expect(p!.costOfEquity).toBeCloseTo(0.1457142857, 8);
  expect(p!.wacc).toBeCloseTo(Ku, 12);
  for (const d of [0, 100, 500, 699]) {
    const v = mmPerfect(Vu, d, Ku, Kd)!;
    expect(v.leveredValue).toBe(Vu);
    expect(v.wacc).toBeCloseTo(Ku, 12);
  }
  expect(mmPerfect(Vu, Vu, Ku, Kd)).toBeNull();
  expect(mmPerfect(Vu, -1, Ku, Kd)).toBeNull();
  expect(mmPerfect(Vu, 300, Ku, 0.2)).toBeNull();
});

test("corporate tax: V_L = V_U + T_c D and WACC matches its closed form", () => {
  const t = mmWithTax(Vu, 300, Ku, Kd, 0.2);
  expect(t).not.toBeNull();
  expect(t!.taxShield).toBe(60);
  expect(t!.leveredValue).toBe(1060);
  expect(t!.equity).toBe(760);
  expect(t!.costOfEquity).toBeCloseTo(0.1389473684, 8);
  expect(t!.wacc).toBeCloseTo(Ku * (1 - 60 / 1060), 12);
  expect(t!.wacc).toBeCloseTo(t!.waccClosedForm, 12);
  expect(mmWithTax(Vu, 300, Ku, Kd, 1)).toBeNull();
  expect(mmWithTax(Vu, 1300, Ku, Kd, 0.2)).toBeNull();
});

test("transaction costs turn proposition I into a no-arbitrage band", () => {
  const zero = mmNoTaxFrictionBand(Vu, 300, 0);
  expect(zero!.lower).toBeCloseTo(Vu, 10);
  expect(zero!.upper).toBeCloseTo(Vu, 10);
  const band = mmNoTaxFrictionBand(Vu, 300, 0.01);
  expect(band!.lower).toBeCloseTo(980.1980198, 5);
  expect(band!.upper).toBeCloseTo(1017.1717172, 5);
  expect(band!.lower).toBeLessThan(Vu);
  expect(band!.upper).toBeGreaterThan(Vu);
  expect(mmNoTaxFrictionBand(Vu, 1200, 0.01)).toBeNull();
  expect(mmNoTaxFrictionBand(Vu, 300, 1)).toBeNull();
});

test("trade-off and inaction band shrink to a single optimum when fees vanish", () => {
  const v = mmTradeoff(Vu, 300, Ku, Kd, 0.2, 0.2);
  expect(v).not.toBeNull();
  expect(v!.distressCost).toBeCloseTo(18);
  expect(v!.leveredValue).toBeCloseTo(1042);
  expect(v!.optimalDebt).toBeCloseTo(500);
  expect(v!.wacc).toBeCloseTo(Ku * Vu / v!.leveredValue, 12);
  expect(v!.costOfEquity).toBeGreaterThan(mmWithTax(Vu, 300, Ku, Kd, 0.2)!.costOfEquity);

  const band = mmInactionBand(Vu, 0.2, 0.2, 0.01);
  expect(band!.center).toBeCloseTo(500);
  expect(band!.lower).toBeCloseTo(475);
  expect(band!.upper).toBeCloseTo(525);
  const noFee = mmInactionBand(Vu, 0.2, 0.2, 0);
  expect(noFee!.lower).toBeCloseTo(noFee!.upper);
  expect(mmInactionBand(Vu, 0.2, 0, 0.01)).toBeNull();
  expect(mmInactionBand(Vu, 0.2, 0.2, 1)).toBeNull();
});
