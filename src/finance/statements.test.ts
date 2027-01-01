import { describe, expect, test } from "vitest";
import {
  ACCOUNTS,
  MAX_JOURNAL_AMOUNT,
  NEXT_MONTH,
  SAMPLE_JOURNAL,
  analyzeIncome,
  balanceSheet,
  cashBridge,
  entryProblem,
  incomeFromLedger,
  incomeStatement,
  marginAndMarkup,
  postLedger,
  sheetRatios,
  trialBalance,
  trialDifference,
  unitEconomics,
  type JournalEntry,
  type JournalLine,
} from "./statements.ts";

const sheetValues = (entries: readonly JournalEntry[]) =>
  Object.fromEntries(balanceSheet(postLedger(entries)).lines.map(line => [line.id, line.value]));

const line = (account: JournalLine["account"], side: JournalLine["side"], amount: number): JournalLine => ({ account, side, amount });
const two = (debit: JournalLine["account"], credit: JournalLine["account"], amount: number): JournalEntry => ({
  id: `${debit}-${credit}-${amount}`,
  day: 30,
  text: { vi: "thử", en: "test" },
  lines: [line(debit, "debit", amount), line(credit, "credit", amount)],
});

describe("sample journal", () => {
  test("every entry is postable and has a unique id", () => {
    for (const entry of SAMPLE_JOURNAL) expect(entryProblem(entry.lines), entry.id).toBeNull();
    expect(new Set(SAMPLE_JOURNAL.map(entry => entry.id)).size).toBe(SAMPLE_JOURNAL.length);
    expect(SAMPLE_JOURNAL).toHaveLength(15);
    expect(trialDifference(SAMPLE_JOURNAL)).toBe(0);
  });

  test("balances of the ledger accounts after the month", () => {
    const ledger = postLedger(SAMPLE_JOURNAL);
    const balances = Object.fromEntries(ACCOUNTS.map(item => [item.id, ledger.get(item.id)?.balance]));
    expect(balances).toEqual({
      cash: 101, receivables: 20, inventory: 15, prepaid: 40, equipment: 120, accumDep: 2,
      payables: 20, wagesPayable: 7, taxPayable: 5, loan: 100,
      capital: 150, retained: -8,
      sales: 120, cogs: 45, selling: 40, admin: 9, finance: 1, taxExpense: 5,
    });
    expect(ledger.get("cash")?.postings.map(posting => posting.entry)).toEqual([1, 2, 3, 4, 6, 8, 9, 10, 13, 15]);
    expect(trialBalance(SAMPLE_JOURNAL)).toEqual({ debit: 404, credit: 404 });
  });

  test("assets equal liabilities plus equity after every single entry", () => {
    for (let count = 0; count <= SAMPLE_JOURNAL.length; count++) {
      const { totals } = balanceSheet(postLedger(SAMPLE_JOURNAL.slice(0, count)));
      expect(totals.assets, `after ${count}`).toBe(totals.liabilitiesAndEquity);
      const trial = trialBalance(SAMPLE_JOURNAL.slice(0, count));
      expect(trial.debit, `after ${count}`).toBe(trial.credit);
    }
  });

  test("month-end balance sheet, profit and ratios", () => {
    const sheet = balanceSheet(postLedger(SAMPLE_JOURNAL));
    expect(sheetValues(SAMPLE_JOURNAL)).toEqual({
      cash: 101, receivables: 20, inventory: 15, prepaid: 40, equipmentNet: 118,
      payables: 20, wagesPayable: 7, taxPayable: 5, loan: 100, capital: 150, retained: 12,
    });
    expect(sheet.totals).toEqual({
      currentAssets: 176, longAssets: 118, currentDebt: 32, longDebt: 100, equity: 162,
      assets: 294, liabilities: 132, liabilitiesAndEquity: 294,
    });
    expect(sheet.periodProfit).toBe(20);
    const ratios = sheetRatios(sheet);
    expect(ratios.workingCapital).toBe(144);
    expect(ratios.current).toBeCloseTo(5.5, 12);
    expect(ratios.quick).toBeCloseTo(121 / 32, 12);
    expect(ratios.debtToAssets).toBeCloseTo(132 / 294, 12);
  });

  test("ratios are undefined on an empty sheet", () => {
    const ratios = sheetRatios(balanceSheet(postLedger([])));
    expect(ratios).toEqual({ workingCapital: 0, current: null, quick: null, debtToAssets: null });
  });

  test("dropping the credit side breaks the balance by exactly the debit total", () => {
    const last = SAMPLE_JOURNAL[0]!;
    const broken = [{ ...last, lines: last.lines.filter(item => item.side === "debit") }];
    const { totals } = balanceSheet(postLedger(broken));
    expect(totals.assets - totals.liabilitiesAndEquity).toBe(150);
    expect(trialDifference(broken)).toBe(150);
  });

  test("a wrong account still balances: balancing does not prove correctness", () => {
    const wrong = SAMPLE_JOURNAL.map(entry =>
      entry.id === "s3" ? { ...entry, lines: [line("selling", "debit", 120), line("cash", "credit", 120)] } : entry,
    );
    const sheet = balanceSheet(postLedger(wrong));
    expect(sheet.totals.assets).toBe(sheet.totals.liabilitiesAndEquity);
    expect(sheet.periodProfit).toBe(-100);
  });
});

describe("cash bridge", () => {
  test("indirect method explains the closing cash of the sample month", () => {
    const bridge = cashBridge(SAMPLE_JOURNAL);
    expect(Object.fromEntries(bridge.steps.map(step => [step.id, step.amount]))).toEqual({
      profit: 20, depreciation: 2, receivables: -20, inventory: -15, prepaid: -40,
      payables: 20, wagesPayable: 7, taxPayable: 5,
      equipment: -120, loan: 100, capital: 150, distributions: -8,
    });
    expect([bridge.operating, bridge.investing, bridge.financing, bridge.total]).toEqual([-21, -120, 242, 101]);
  });

  test("steps add up to ledger cash after every entry", () => {
    for (let count = 0; count <= SAMPLE_JOURNAL.length; count++) {
      const posted = SAMPLE_JOURNAL.slice(0, count);
      expect(cashBridge(posted).total, `after ${count}`).toBe(postLedger(posted).get("cash")?.balance);
    }
  });
});

describe("journal entry checks", () => {
  test("rejects single lines, bad amounts, repeated accounts and unbalanced entries", () => {
    expect(entryProblem([line("cash", "debit", 1)])).toBe("lines");
    expect(entryProblem([line("cash", "debit", 0), line("capital", "credit", 0)])).toBe("amount");
    expect(entryProblem([line("cash", "debit", 0.001), line("capital", "credit", 0.001)])).toBe("amount");
    expect(entryProblem([line("cash", "debit", Number.NaN), line("capital", "credit", 1)])).toBe("amount");
    expect(entryProblem([line("cash", "debit", MAX_JOURNAL_AMOUNT * 2), line("capital", "credit", MAX_JOURNAL_AMOUNT * 2)])).toBe("amount");
    expect(entryProblem([line("cash", "debit", 5), line("cash", "credit", 5)])).toBe("account");
    expect(entryProblem([line("cash", "debit", 5), line("capital", "credit", 4)])).toBe("unbalanced");
    expect(entryProblem([line("cash", "debit", 0.1), line("receivables", "debit", 0.2), line("sales", "credit", 0.3)])).toBeNull();
  });

  test("cents arithmetic keeps decimal amounts exact", () => {
    const entries = [two("cash", "capital", 0.1), two("cash", "capital", 0.2)];
    expect(postLedger(entries).get("cash")?.balance).toBe(0.3);
  });
});

describe("income statement", () => {
  test("first month comes straight from the ledger", () => {
    const statement = incomeStatement(incomeFromLedger(postLedger(SAMPLE_JOURNAL)));
    expect(statement).toMatchObject({
      c01: 120, c02: 0, c10: 120, c11: 45, c20: 75, c23: 1, c24: 1, c25: 40, c26: 9,
      c30: 25, c40: 0, c50: 25, c51: 5, c60: 20,
    });
  });

  test("second month: more sales, smaller profit", () => {
    expect(incomeStatement(NEXT_MONTH)).toMatchObject({ c10: 141, c20: 75, c30: 16, c40: 4, c50: 20, c60: 16 });
  });

  test("line 24 is part of line 23 and is not subtracted twice", () => {
    const base = incomeFromLedger(postLedger(SAMPLE_JOURNAL));
    expect(incomeStatement({ ...base, c24: 0 }).c30).toBe(incomeStatement(base).c30);
  });

  test("analysis of the two months", () => {
    const analysis = analyzeIncome(incomeFromLedger(postLedger(SAMPLE_JOURNAL)), NEXT_MONTH);
    expect(analysis.revenueGrowth).toBeCloseTo(0.175, 12);
    expect(analysis.profitGrowth).toBeCloseTo(-0.2, 12);
    expect(analysis.cogsGrowth).toBeCloseTo(21 / 45, 12);
    expect(analysis.grossMargin[0]).toBeCloseTo(75 / 120, 12);
    expect(analysis.grossMargin[1]).toBeCloseTo(75 / 141, 12);
    expect(analysis.opexRatio[0]).toBeCloseTo(49 / 120, 12);
    expect(analysis.opexRatio[1]).toBeCloseTo(58 / 141, 12);
    expect(analysis.interestCover).toBeCloseTo(21, 12);
    expect(analysis.bridge).toEqual([
      { code: "c10", effect: 21 },
      { code: "c11", effect: -21 },
      { code: "c25", effect: -8 },
      { code: "c31", effect: 6 },
      { code: "c32", effect: -2 },
      { code: "c26", effect: -1 },
      { code: "c51", effect: 1 },
    ]);
    const total = analysis.bridge.reduce((sum, item) => sum + item.effect, 0);
    expect(analysis.prev.c60 + total).toBe(analysis.curr.c60);
  });

  test("growth and margins stay undefined when the base is zero or negative", () => {
    const zero = { ...NEXT_MONTH, c01: 0, c02: 0, c11: 0, c24: 0 };
    const analysis = analyzeIncome(zero, zero);
    expect(analysis.revenueGrowth).toBeNull();
    expect(analysis.profitGrowth).toBeNull();
    expect(analysis.grossMargin).toEqual([null, null]);
    expect(analysis.interestCover).toBeNull();
    expect(analysis.bridge).toEqual([]);
  });
});

describe("unit economics", () => {
  test("defaults reproduce the sample month: 120 revenue, 25 pre-tax profit", () => {
    const result = unitEconomics({ price: 40, variable: 15, fixed: 50, quantity: 3000 });
    expect(result).toMatchObject({ revenue: 120, variableCost: 45, totalCost: 95, profit: 25, unitMargin: 25, breakEvenUnits: 2000, breakEvenRevenue: 80 });
    expect(result.marginRatio).toBeCloseTo(0.625, 12);
    expect(result.safety).toBeCloseTo(1 / 3, 12);
  });

  test("break-even rounds up to whole units and profit is zero there when exact", () => {
    expect(unitEconomics({ price: 35, variable: 12, fixed: 46, quantity: 2000 }).profit).toBe(0);
    expect(unitEconomics({ price: 35, variable: 12, fixed: 47, quantity: 0 }).breakEvenUnits).toBe(Math.ceil(47000 / 23));
    expect(unitEconomics({ price: 0.3, variable: 0.1, fixed: 0.0002, quantity: 0 }).breakEvenUnits).toBe(1);
  });

  test("no break-even when price does not exceed variable cost", () => {
    const loss = unitEconomics({ price: 10, variable: 12, fixed: 5, quantity: 1000 });
    expect(loss.breakEvenUnits).toBeNull();
    expect(loss.breakEvenRevenue).toBeNull();
    expect(loss.safety).toBeNull();
    expect(loss.profit).toBe(-7);
  });

  test("rejects a non-positive price or negative inputs", () => {
    expect(() => unitEconomics({ price: 0, variable: 1, fixed: 1, quantity: 1 })).toThrow(RangeError);
    expect(() => unitEconomics({ price: 1, variable: -1, fixed: 1, quantity: 1 })).toThrow(RangeError);
    expect(() => unitEconomics({ price: 1, variable: 1, fixed: Number.POSITIVE_INFINITY, quantity: 1 })).toThrow(RangeError);
  });

  test("margin divides by price, markup by cost, and they convert into each other", () => {
    const { profit, margin, markup } = marginAndMarkup(15, 40);
    expect(profit).toBe(25);
    expect(margin).toBeCloseTo(0.625, 12);
    expect(markup).toBeCloseTo(5 / 3, 12);
    expect(margin).toBeCloseTo(markup! / (1 + markup!), 12);
    expect(markup).toBeCloseTo(margin! / (1 - margin!), 12);
    expect(marginAndMarkup(0, 10).markup).toBeNull();
  });
});
