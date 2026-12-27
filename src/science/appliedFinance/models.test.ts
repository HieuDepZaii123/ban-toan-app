import { expect, test } from "vitest";
import { loan } from "../decisionMath.ts";
import { debtPlan, examples, MAX_YEARS, parseField, projectPlan, savingsPlan } from "./models.ts";
import { example, ledgerCsv, readDraft } from "./reports.ts";
import { translator } from "./copy.ts";

test("Vietnamese and English decimal notation are explicit and bounded", () => {
  for (const raw of ["2,4", "2.40", " 2,400 "]) expect(parseField("monthly", raw)).toBe(2.4);
  expect(parseField("flow", "−12,1")).toBe(-12.1);
  expect(parseField("priceRise", "-10")).toBe(-10);
  expect(parseField("budget", ".5")).toBe(0.5);
  for (const bad of ["", " ", "0xFF", "NaN", "0.1.2", "1e6", "12%", "-1", "1,000.20", "2 000", "0.1234", "100001"]) {
    expect(parseField("initial", bad), bad).toBeNull();
  }
  for (const raw of ["-1", "0", "0,5", "360.1", "361", "1e2", "∞"]) expect(parseField("months", raw)).toBeNull();
  expect(parseField("months", "360")).toBe(360);
});

test("invalid assumptions cannot reach a financial calculation", () => {
  for (const value of [-1, NaN, Infinity, -Infinity]) {
    expect(() => savingsPlan({ ...examples.savings, monthly: value })).toThrow(RangeError);
    expect(() => debtPlan({ ...examples.debt, loanRate: value })).toThrow(RangeError);
    expect(() => projectPlan({ ...examples.project, cost: value }, [10])).toThrow(RangeError);
  }
  expect(() => savingsPlan({ ...examples.savings, months: 0 })).toThrow();
  expect(() => debtPlan({ ...examples.debt, months: 1.5 })).toThrow();
  expect(() => projectPlan(examples.project, [])).toThrow();
  expect(() => projectPlan(examples.project, Array(MAX_YEARS + 1).fill(0))).toThrow();
  expect(() => projectPlan(examples.project, [NaN])).toThrow();
  expect(() => projectPlan({ ...examples.project, reduction: 101 }, [1])).toThrow();
  const draft = example("project", "vi");
  draft.flows[1] = "";
  expect(readDraft("project", draft).report(translator("vi"), "vi")).toBeNull();
});

test("a deposit earns interest only after its deposit month, and price growth is annual", () => {
  const result = savingsPlan({ initial: 12, monthly: 2, months: 2, savingRate: 12, tuition: 16.3, priceRise: 0 });
  expect(result.rows[1]!.balance).toBeCloseTo(14.12, 10);
  expect(result.end.balance).toBeCloseTo(16.2612, 10);
  expect(result.gap).toBeCloseTo(-0.0388, 10);
  expect(result.end.earlyBalance).toBeCloseTo(16.3014, 10);
  expect(result.earlyGap).toBeCloseTo(0.0014, 10);
  expect(((12 + 2) * 1.01 + 2) * 1.01 - 16.3).toBeCloseTo(0.0014, 10);
  const inflation = savingsPlan({ ...examples.savings, months: 6, priceRise: 10 });
  expect(inflation.end.price).toBeCloseTo(72 * Math.sqrt(1.1), 10);
  expect(inflation.purchasingPower).toBeCloseTo(inflation.end.balance / Math.sqrt(1.1), 10);
});

test("zero rates, deflation, exact affordability and full initial funding", () => {
  const input = { initial: 0, monthly: 1, months: 12, savingRate: 0, tuition: 12, priceRise: 0 };
  expect(savingsPlan(input)).toMatchObject({ deposit: 1, gap: 0, end: { interest: 0 } });
  expect(savingsPlan({ ...input, tuition: 12.001 }).deposit).toBe(1.001);
  expect(savingsPlan({ ...input, priceRise: -10 }).deposit).toBe(0.9);
  expect(savingsPlan({ ...input, initial: 12 }).deposit).toBe(0);
  expect(savingsPlan({ ...input, months: 1, initial: 10, savingRate: 12, monthly: 1.9 }))
    .toMatchObject({ deposit: 1.9, gap: 0 });
});

test("goal calculator agrees with a direct ledger and proposes the smallest thousand-VND step", () => {
  for (const months of [1, 2, 9, 12, 48, 120, 360]) for (const savingRate of [0, 0.001, 1, 6, 12, 24]) {
    for (const priceRise of [-10, 0, 3, 20]) {
      const input = { ...examples.savings, months, savingRate, priceRise };
      const s = savingsPlan(input);
      let balance = input.initial, early = input.initial;
      for (let i = 1; i <= months; i++) {
        balance = balance * (1 + savingRate / 1200) + input.monthly;
        early = (early + input.monthly) * (1 + savingRate / 1200);
      }
      expect(s.end.earlyBalance / early).toBeCloseTo(1, 11);
      expect(s.end.balance / balance).toBeCloseTo(1, 11);
      expect(s.rows).toHaveLength(months + 1);
      expect(savingsPlan({ ...input, monthly: s.deposit }).gap).toBeGreaterThanOrEqual(0);
      if (s.deposit > 0) expect(savingsPlan({ ...input, monthly: s.deposit - 0.001 }).gap).toBeLessThan(0);
    }
  }
});

test("a small exact saving gap on a large balance needs one thousand, not two", () => {
  const input = { initial: 99999.999, monthly: 0.001, months: 1, savingRate: 0, tuition: 100000, priceRise: 0 };
  expect(savingsPlan(input)).toMatchObject({ deposit: 0.001, gap: 0 });
  expect(savingsPlan({ ...input, monthly: 0 }).gap).toBeLessThan(0);
  expect(parseField("monthly", "-0")).toBe(0);
});

test("a large receipt and cost that cancel do not create a false project surplus", () => {
  const input = { cost: 0.001, discount: 0, reduction: 0, resale: 0 };
  expect(projectPlan(input, [100000, -99999.999])).toMatchObject({ npv: 0, stressedNpv: 0, breakEvenCut: 0 });
  expect(projectPlan(input, [100000, -99999.998]).npv).toBeCloseTo(0.001, 9);
  expect(projectPlan(input, [100000, -100000]).npv).toBeCloseTo(-0.001, 9);
});

test("a cap equal to the payment fits, with no carry from other months", () => {
  const d = debtPlan({ principal: 20, loanRate: 12, months: 4, budget: 5.15 });
  expect(d.declining.rows.map(row => row.due)).toEqual([5.2, 5.15, 5.1, 5.05]);
  expect(d.declining.overBudget).toBe(1);
  expect(d.fixed.first).toBeCloseTo(5.125621878, 8);
  expect(d.fixed.overBudget).toBe(0);
  expect(d.extraInterest).toBeCloseTo(0.00248751293, 10);
  const zero = debtPlan({ ...examples.debt, loanRate: 0, budget: 10 });
  expect(zero.fixed).toEqual(zero.declining);
  expect(zero.fixed).toMatchObject({ totalPaid: 120, overBudget: 0, last: 10, totalInterest: 0 });
  const single = debtPlan({ ...examples.debt, months: 1 });
  expect(single.extraInterest).toBe(0);
  expect(single.fixed.first).toBeCloseTo(121.2);
});

test("both schedules extinguish the debt without intermediate rounding at the term boundaries", () => {
  for (const principal of [0.001, 120, 100_000]) for (const months of [1, 2, 12, 120, 360]) {
    for (const loanRate of [0, 0.001, 1, 12, 36]) {
      const d = debtPlan({ principal, months, loanRate, budget: 0 });
      const theory = loan(principal, loanRate / 1200, months);
      expect(d.fixed.totalInterest).toBeCloseTo(theory.interest, 6);
      expect(d.declining.totalInterest).toBeCloseTo(theory.equalPrincipalInterest, 6);
      for (const schedule of [d.fixed, d.declining]) {
        expect(schedule.rows).toHaveLength(months);
        expect(schedule.rows.at(-1)!.balance).toBe(0);
        expect(schedule.overBudget).toBe(months);
        const repaid = schedule.rows.reduce((sum, row) => sum + row.repaid, 0);
        expect(repaid / principal).toBeCloseTo(1, 10);
        expect(schedule.rows.every(x => x.balance >= 0 && x.repaid > 0 &&
          Math.abs(x.due - x.interest - x.repaid) < 1e-8)).toBe(true);
      }
    }
  }
});

test("the proposed budget is the lowest allowed step covering every payment in both schedules", () => {
  for (const principal of [0.001, 1, 20, 120, 99999.999]) for (const months of [1, 2, 3, 4, 12, 360]) {
    for (const loanRate of [0, 0.001, 1.5, 12, 36]) {
      const data = { principal, months, loanRate, budget: 0 };
      const { fixed, declining, neededBudget } = debtPlan(data);
      const peak = Math.max(...fixed.rows.map(x => x.due), ...declining.rows.map(x => x.due));
      // With nonnegative interest, the first equal-principal payment is the
      // maximum across both schedules. Round P/n + P*r up in whole thousands
      // of VND, preserving even the smallest positive interest in the form.
      const units = BigInt(Math.round(principal * 1000));
      const n = BigInt(months);
      const rate = BigInt(Math.round(loanRate * 1000)); // thousandths of an annual percent
      const denominator = n * 1_200_000n;
      const numerator = units * (1_200_000n + n * rate);
      const expected = (numerator + denominator - 1n) / denominator;
      expect(neededBudget).toBe(Number(expected) / 1000);
      expect(peak).toBeCloseTo(Number(numerator) / Number(denominator) / 1000, 8);
      if (neededBudget <= 100000) {
        const fit = debtPlan({ ...data, budget: neededBudget });
        expect(fit.fixed.overBudget + fit.declining.overBudget).toBe(0);
      }
    }
  }
});

test("project test cuts remain in range around integral, endpoint and missing thresholds", () => {
  for (const [cost, flow, expected] of [[100, 100, [0, 1]], [80, 100, [20, 21]], [100, 120, [16, 17]],
      [0.001, 100000, [99, 100]], [100, 0, [0, 100]], [100, -1, [0, 100]]] as const) {
    const data = { values: { cost: String(cost), resale: "0", discount: "0", reduction: "0" }, flows: [String(flow)], years: 1 };
    const report = readDraft("project", data).report(translator("vi"), "vi")!;
    expect(report.experiment.choices.map(c => c[0])).toEqual(expected);
  }
});

test("an adverse project changes positive operating receipts only, including a final maintenance cost", () => {
  const input = { cost: 100, discount: 10, reduction: 25, resale: 84.7 };
  const p = projectPlan(input, [55, -12.1]);
  expect(p.npv).toBeCloseTo(10, 10);
  expect(p.stressedNpv).toBeCloseTo(-2.5, 10);
  expect(p.breakEvenCut).toBeCloseTo(20, 10);
  expect(p.rows.map(x => x.terminal)).toEqual([0, 0, 84.7]);
  expect(p.end.stressedDiscounted).toBeCloseTo(60, 10);
  expect(projectPlan({ ...input, reduction: 20 }, [55, -12.1]).stressedNpv).toBe(0);
});

test("distinguish a unique zero-NPV threshold from none or infinitely many", () => {
  const input = { cost: 100, discount: 0, reduction: 100, resale: 0 };
  expect(projectPlan(input, [100]).breakEvenCut).toBe(0);
  expect(projectPlan(input, [80]).breakEvenCut).toBeNull();
  expect(projectPlan({ ...input, resale: 100 }, [10]).breakEvenCut).toBe(100);
  expect(projectPlan({ ...input, resale: 120 }, [10]).breakEvenCut).toBeNull();
  expect(projectPlan({ ...input, resale: 100 }, [0])).toMatchObject({ npv: 0, stressedNpv: 0, breakEvenCut: null });
  expect(projectPlan({ ...input, resale: -10 }, [-30, -5])).toMatchObject({ npv: -145, stressedNpv: -145 });
});

test("discounted tables agree with rolling future flows back one year at a time", () => {
  for (const discount of [0, 3, 10, 60]) for (const reduction of [0, 50, 100]) for (let n = 1; n <= MAX_YEARS; n++) {
    const flows = Array.from({ length: n }, (_, i) => [60, -10, 0, 30.5][i % 4]!);
    const p = projectPlan({ ...examples.project, discount, reduction }, flows);
    const pv = (cut: number) => flows.reduceRight((value, flow) =>
      (value + (flow <= 0 ? flow : flow * (1 - cut))) / (1 + discount / 100), examples.project.resale) - examples.project.cost;
    expect(p.npv).toBeCloseTo(pv(0), 9);
    expect(p.stressedNpv).toBeCloseTo(pv(reduction / 100), 9);
    expect(p.stressedNpv).toBeLessThanOrEqual(p.npv);
  }
});

test("CSV has one column per amount, consistent periods, no display rounding or untrusted text", () => {
  const t = translator("vi");
  for (const mode of ["savings", "debt", "project"] as const) {
    const result = readDraft(mode, example(mode, "vi")).report(t, "vi")!;
    const csv = ledgerCsv(result.tables, t);
    expect(csv.startsWith("\uFEFF")).toBe(true);
    const lines = csv.trim().split("\r\n");
    expect(lines.length).toBe(result.tables[0]!.rows.length + 1);
    expect(lines[0]).toContain("10^6 VND");
    expect(lines[0]!.split(",").length).toBe(lines[1]!.split(",").length);
    expect(lines.slice(1).every(line => /^\d+(,-?\d+\.\d{6})+$/.test(line))).toBe(true);
    if (mode === "debt") expect(lines[1]).toContain(",10.661855,");
    if (mode === "project") expect(lines[1]).toBe("0,-120.000000,-120.000000,-120.000000,-120.000000,-120.000000,-120.000000");
  }
});
