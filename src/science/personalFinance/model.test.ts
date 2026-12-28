import { describe, expect, test } from "vitest";
import { type Debt, debtToIncome, doublingYears, effectiveAnnualRate, growth, annuityFv, budget, netWorth, payoff, debtOrInvest, opportunityCost, realReturn, reserveGap, reserveMonths } from "./model.ts";

describe("personal finance model", () => {
  test("budget shares and saving", () => {
    const b = budget(20, 9, 5, 2);
    expect(b.saved).toBe(4);
    expect(b.shares.needs).toBeCloseTo(0.55);
    expect(b.shares.wants).toBeCloseTo(0.25);
    expect(b.shares.saving).toBeCloseTo(0.2);
    expect(budget(10, 8, 4, 0).saved).toBe(-2);
    expect(() => budget(0, 1, 1, 1)).toThrow();
    expect(() => budget(10, -1, 1, 1)).toThrow();
  });
  test("reserve months and gap", () => {
    expect(reserveMonths(30, 8, 2)).toBe(3);
    expect(reserveGap(30, 8, 2, 6)).toBe(30);
    expect(reserveGap(70, 8, 2, 6)).toBe(0);
    expect(() => reserveMonths(1, 0, 0)).toThrow();
  });
  test("annuity handles zero rate and matches a ledger", () => {
    expect(annuityFv(2, 0, 12)).toBe(24);
    let bal = 0;
    for (let k = 0; k < 24; k++) bal = bal * (1 + 0.12 / 12) + 5;
    expect(annuityFv(5, 0.12, 24)).toBeCloseTo(bal, 9);
    expect(() => annuityFv(1, 0.1, 0)).toThrow();
  });
  test("debt vs invest breaks even at the debt rate", () => {
    expect(debtOrInvest(1, 0.18, 0.08, 24).winner).toBe("debt");
    expect(debtOrInvest(1, 0.05, 0.1, 24).winner).toBe("invest");
    expect(debtOrInvest(1, 0.07, 0.07, 24).winner).toBe("tie");
  });
  test("real return and opportunity cost", () => {
    expect(realReturn(0.06, 0.04)).toBeCloseTo(0.02 / 1.04, 12);
    expect(realReturn(0.03, 0.03)).toBeCloseTo(0, 12);
    expect(() => realReturn(0.05, -1)).toThrow();
    const o = opportunityCost(1, 0, 3);
    expect(o).toEqual({ paid: 36, value: 36, growth: 0 });
    expect(opportunityCost(1, 0.06, 10).growth).toBeGreaterThan(0);
  });
  test("single debt matches the closed-form payoff and ordering rules differ", () => {
    const one = payoff([{ balance: 12, rate: 0, minimum: 1 }], 3, "avalanche");
    expect(one).toEqual({ months: 4, interest: 0, paidOff: true });
    const ds = [{ balance: 10, rate: 0.24, minimum: 1 }, { balance: 30, rate: 0.06, minimum: 1 }] as [Debt, Debt];
    const snow = payoff(ds, 5, "snowball"), av = payoff(ds, 5, "avalanche");
    expect(snow.paidOff && av.paidOff).toBe(true);
    expect(av.interest).toBeLessThanOrEqual(snow.interest + 1e-9);
    expect(payoff([ds[1], ds[0]], 5, "avalanche").interest).toBeCloseTo(av.interest, 9);
  });
  test("payoff rejects bad input and reports debts that never clear", () => {
    expect(() => payoff([], 1, "snowball")).toThrow();
    expect(() => payoff([{ balance: 10, rate: 0, minimum: 5 }], 4, "snowball")).toThrow();
    expect(() => payoff([{ balance: 0, rate: 0, minimum: 0 }], 1, "snowball")).toThrow();
    expect(payoff([{ balance: 1000, rate: 0.6, minimum: 1 }], 1, "avalanche").paidOff).toBe(false);
  });
  test("net worth", () => {
    expect(netWorth(5, 15, 8)).toEqual({ assets: 20, liabilities: 8, net: 12, liquidShare: 0.25 });
    expect(netWorth(0, 0, 3)).toMatchObject({ net: -3, liquidShare: null });
    expect(() => netWorth(-1, 0, 0)).toThrow();
  });
  test("figures quoted in the lessons", () => {
    expect(effectiveAnnualRate(0.24, 12)).toBeCloseTo(0.2682, 4);
    expect(effectiveAnnualRate(0.12, 1)).toBeCloseTo(0.12, 12);
    expect(() => effectiveAnnualRate(0.1, 0)).toThrow();
    expect(doublingYears(0.06)).toBeCloseTo(11.9, 1);
    expect(72 / 6).toBe(12);
    expect(() => doublingYears(0)).toThrow();
    expect(100 * growth(0.1, 3)).toBeCloseTo(133.1, 9);
    expect(100 + 100 * 0.1 * 3).toBeCloseTo(130, 9);
    expect(growth(0.05, 30) / growth(0.06, 30)).toBeCloseTo(0.7525, 3);
    expect(debtToIncome(9, 30)).toBeCloseTo(0.3, 12);
    expect(() => debtToIncome(1, 0)).toThrow();
  });
});
