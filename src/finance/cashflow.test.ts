import { describe, expect, test } from "vitest";
import {
  CASHFLOW_STORAGE_KEY,
  MAX_ENTRY_AMOUNT,
  buildCsv,
  categoryName,
  emergencyPosition,
  isIncomeCategory,
  isValidMonth,
  parseAmount,
  parseLedgerSnapshot,
  parseLedgerState,
  parseOpening,
  parseReserve,
  projectMonths,
  reviewBudget,
  sampleLedgerState,
  serializeLedgerState,
  summarizeCashflow,
  type LedgerEntry,
} from "./cashflow.ts";

const entry = (overrides: Partial<LedgerEntry> & Pick<LedgerEntry, "amount" | "category">): LedgerEntry => ({
  id: "e1",
  day: 1,
  label: "Item",
  ...overrides,
});

describe("summarizeCashflow", () => {
  test("sample month ends positive but dips to -4.4 on day 10", () => {
    const state = sampleLedgerState("2026-12");
    const summary = summarizeCashflow(state.entries, state.opening);
    expect(summary.opening).toBe(8);
    expect(summary.totalIn).toBe(23);
    expect(summary.totalOut).toBe(17.9);
    expect(summary.net).toBe(5.1);
    expect(summary.closing).toBe(13.1);
    expect(summary.minBalance).toBe(-4.4);
    expect(summary.minDay).toBe(10);
    expect(summary.firstNegativeDay).toBe(4);
    expect(summary.bufferNeeded).toBe(4.4);
    expect(summary.daily).toHaveLength(31);
    expect(summary.daily[0]).toEqual({ day: 1, balance: 2 });
    expect(summary.daily[2]).toEqual({ day: 3, balance: 2 });
    expect(summary.daily[3]).toEqual({ day: 4, balance: -0.5 });
    expect(summary.daily[9]).toEqual({ day: 10, balance: -4.4 });
    expect(summary.daily[11]).toEqual({ day: 12, balance: 15.6 });
    expect(summary.daily[30]).toEqual({ day: 31, balance: 13.1 });
  });

  test("changing only the payday fixes the trough without changing the close", () => {
    const state = sampleLedgerState("2026-12");
    const early = state.entries.map(item => item.id === "sample-salary" ? { ...item, day: 1 } : item);
    const summary = summarizeCashflow(early, state.opening);
    expect(summary.closing).toBe(13.1);
    // Rent is listed before the salary on day 1, so cash briefly dips to 2 before payday lands.
    expect(summary.minBalance).toBe(2);
    expect(summary.minDay).toBe(1);
    expect(summary.firstNegativeDay).toBeNull();
    expect(summary.bufferNeeded).toBe(0);
  });

  test("negative opening is flagged from day 0 and capped at the low point", () => {
    const summary = summarizeCashflow([entry({ day: 5, amount: 2, category: "salary" })], -3);
    expect(summary.firstNegativeDay).toBe(0);
    expect(summary.minBalance).toBe(-3);
    expect(summary.minDay).toBe(0);
    expect(summary.bufferNeeded).toBe(3);
    expect(summary.closing).toBe(-1);
  });

  test("same-day entries keep input order and the daily balance keeps the last one", () => {
    const entries = [
      entry({ id: "spend", day: 3, amount: 5, category: "essential" }),
      entry({ id: "earn", day: 3, amount: 10, category: "salary" }),
    ];
    const summary = summarizeCashflow(entries, 2);
    expect(summary.events.map(item => item.entry.id)).toEqual(["spend", "earn"]);
    expect(summary.events[0]!.balanceAfter).toBe(-3);
    expect(summary.events[1]!.balanceAfter).toBe(7);
    expect(summary.minBalance).toBe(-3);
    expect(summary.minDay).toBe(3);
    expect(summary.firstNegativeDay).toBe(3);
    expect(summary.daily[2]).toEqual({ day: 3, balance: 7 });
  });

  test("empty ledger reports opening as its low point with no shortfall", () => {
    const summary = summarizeCashflow([], 12.5);
    expect(summary.closing).toBe(12.5);
    expect(summary.minBalance).toBe(12.5);
    expect(summary.minDay).toBe(0);
    expect(summary.bufferNeeded).toBe(0);
    expect(summary.daily.every(item => item.balance === 12.5)).toBe(true);
  });

  test("rounding avoids floating point drift", () => {
    const entries = [
      entry({ id: "a", day: 1, amount: 0.1, category: "salary" }),
      entry({ id: "b", day: 2, amount: 0.2, category: "salary" }),
      entry({ id: "c", day: 3, amount: 0.3, category: "essential" }),
    ];
    const summary = summarizeCashflow(entries, 0);
    expect(summary.closing).toBe(0);
    expect(summary.events[1]!.balanceAfter).toBe(0.3);
    expect(summary.minBalance).toBe(0);
    expect(summary.minDay).toBe(0);
    expect(summary.firstNegativeDay).toBeNull();
  });

  test("rejects invalid input instead of guessing", () => {
    expect(() => summarizeCashflow([], NaN)).toThrow(RangeError);
    expect(() => summarizeCashflow([], 1e10)).toThrow(RangeError);
    expect(() => summarizeCashflow([entry({ amount: 0, category: "salary" })], 0)).toThrow(RangeError);
    expect(() => summarizeCashflow([entry({ amount: -1, category: "salary" })], 0)).toThrow(RangeError);
    expect(() => summarizeCashflow([entry({ day: 32, amount: 1, category: "want" })], 0)).toThrow(RangeError);
    expect(() => summarizeCashflow([{ ...entry({ amount: 1, category: "want" }), category: "gift" as never }], 0)).toThrow(RangeError);
  });
});

describe("reviewBudget and emergency fund", () => {
  test("50/30/20 shares come from the sample ledger", () => {
    const budget = reviewBudget(sampleLedgerState().entries);
    expect(budget.income).toBe(23);
    expect(budget.essential).toBe(11.6);
    expect(budget.debt).toBe(2);
    expect(budget.wants).toBe(4.3);
    expect(budget.needs).toBe(13.6);
    expect(budget.expenses).toBe(17.9);
    expect(budget.saved).toBe(5.1);
    expect(budget.shares).not.toBeNull();
    expect(budget.shares!.needs).toBeCloseTo(13.6 / 23, 12);
    expect(budget.shares!.wants).toBeCloseTo(4.3 / 23, 12);
    expect(budget.shares!.saving).toBeCloseTo(5.1 / 23, 12);
    expect(budget.shares!.needs + budget.shares!.wants + budget.shares!.saving).toBeCloseTo(1, 12);
  });

  test("no income leaves shares null and overspending shows negative saving", () => {
    expect(reviewBudget([]).shares).toBeNull();
    const spending = reviewBudget([entry({ amount: 5, category: "want" })]);
    expect(spending.shares).toBeNull();
    expect(spending.saved).toBe(-5);
    const over = reviewBudget([
      entry({ id: "i", amount: 10, category: "salary" }),
      entry({ id: "w", amount: 12, category: "want" }),
    ]);
    expect(over.saved).toBe(-2);
    expect(over.shares!.saving).toBeCloseTo(-0.2, 12);
  });

  test("emergency position covers needs and reports gap to three months", () => {
    const covered = emergencyPosition(45, 13.6);
    expect(covered.months).toBeCloseTo(45 / 13.6, 12);
    expect(covered.gapTo3).toBe(0);
    expect(emergencyPosition(24, 13.6).gapTo3).toBe(16.8);
    expect(emergencyPosition(0, 0)).toEqual({ months: null, gapTo3: 0 });
    expect(emergencyPosition(10, 0)).toEqual({ months: null, gapTo3: 0 });
    expect(() => emergencyPosition(-1, 10)).toThrow(RangeError);
    expect(() => emergencyPosition(1, -1)).toThrow(RangeError);
  });
});

describe("projectMonths", () => {
  const entries = sampleLedgerState().entries;

  test("baseline repeats the month for three months and keeps each month's low point", () => {
    const forecast = projectMonths(13.1, entries);
    expect(forecast.months.map(item => item.net)).toEqual([5.1, 5.1, 5.1]);
    expect(forecast.months.map(item => item.balance)).toEqual([18.2, 23.3, 28.4]);
    expect(forecast.months.map(item => item.low)).toEqual([0.7, 5.8, 10.9]);
    expect(forecast.ending).toBe(28.4);
    expect(forecast.lowest).toBe(0.7);
    expect(forecast.firstNegativeMonth).toBeNull();
  });

  test("income loss and cost rise are caught inside the month, not only at month end", () => {
    const half = projectMonths(13.1, entries, { months: 3, incomeDrop: 0.5 });
    expect(half.months.map(item => item.net)).toEqual([-6.4, -6.4, -6.4]);
    expect(half.months.map(item => item.balance)).toEqual([6.7, 0.3, -6.1]);
    expect(half.months.map(item => item.low)).toEqual([0.7, -5.7, -12.1]);
    expect(half.firstNegativeMonth).toBe(2);
    expect(half.lowest).toBe(-12.1);
    expect(half.ending).toBe(-6.1);

    const none = projectMonths(13.1, entries, { incomeDrop: 1 });
    expect(none.firstNegativeMonth).toBe(1);
    expect(none.months.map(item => item.balance)).toEqual([-4.8, -22.7, -40.6]);
    expect(none.lowest).toBe(-40.6);

    // Month 1 ends at +14.62 but is negative before payday.
    const costs = projectMonths(13.1, entries, { expenseRise: 0.2 });
    expect(costs.months[0]!.net).toBeCloseTo(1.52, 9);
    expect(costs.months[0]!.balance).toBeCloseTo(14.62, 9);
    expect(costs.months[0]!.low).toBeCloseTo(-1.78, 9);
    expect(costs.firstNegativeMonth).toBe(1);
    expect(costs.lowest).toBeCloseTo(-1.78, 9);
  });

  test("a negative starting balance is reported as month 0", () => {
    const forecast = projectMonths(-2, [
      entry({ id: "s", day: 1, amount: 5, category: "salary" }),
      entry({ id: "w", day: 2, amount: 1, category: "want" }),
    ]);
    expect(forecast.firstNegativeMonth).toBe(0);
    expect(forecast.months.map(item => item.balance)).toEqual([2, 6, 10]);
    expect(forecast.lowest).toBe(-2);
  });

  test("rejects out-of-range scenarios and damaged entries", () => {
    expect(() => projectMonths(0, entries, { months: 0 })).toThrow(RangeError);
    expect(() => projectMonths(0, entries, { months: 61 })).toThrow(RangeError);
    expect(() => projectMonths(0, entries, { months: 1.5 })).toThrow(RangeError);
    expect(() => projectMonths(0, entries, { incomeDrop: 1.1 })).toThrow(RangeError);
    expect(() => projectMonths(0, entries, { expenseRise: -0.1 })).toThrow(RangeError);
    expect(() => projectMonths(0, entries, { expenseRise: 6 })).toThrow(RangeError);
    expect(() => projectMonths(NaN, entries)).toThrow(RangeError);
    expect(() => projectMonths(0, [entry({ amount: -1, category: "salary" })])).toThrow(RangeError);
  });
});

describe("buffer rule on random ledgers", () => {
  test("opening + bufferNeeded covers every balance, and 0.1 less does not", () => {
    let seed = 20261230;
    const random = (limit: number): number => {
      seed = (seed * 48271) % 2147483647;
      return seed % limit;
    };
    const categories = ["salary", "other-income", "essential", "debt", "want"] as const;
    let shortfalls = 0;
    for (let run = 0; run < 300; run++) {
      const list = Array.from({ length: 1 + random(8) }, (_, index) => entry({
        id: `r${index}`,
        day: 1 + random(31),
        amount: (1 + random(200)) / 10,
        category: categories[random(categories.length)]!,
      }));
      const opening = (random(201) - 100) / 10;
      const { bufferNeeded } = summarizeCashflow(list, opening);
      expect(summarizeCashflow(list, opening + bufferNeeded).bufferNeeded).toBe(0);
      if (bufferNeeded > 0) {
        shortfalls++;
        expect(summarizeCashflow(list, opening + bufferNeeded - 0.1).bufferNeeded).toBeCloseTo(0.1, 9);
      }
    }
    expect(shortfalls).toBeGreaterThan(50);
  });
});

describe("parsing and storage", () => {
  test("amount, opening and reserve parsers accept local decimal marks and reject junk", () => {
    expect(parseAmount("1,5")).toBe(1.5);
    expect(parseAmount("1.5")).toBe(1.5);
    expect(parseAmount(" 1 500,5 ")).toBe(1500.5);
    expect(parseAmount(String(MAX_ENTRY_AMOUNT))).toBe(MAX_ENTRY_AMOUNT);
    expect(parseAmount("0")).toBeNaN();
    expect(parseAmount("-1")).toBeNaN();
    expect(parseAmount("1e3")).toBeNaN();
    expect(parseAmount("1,2,3")).toBeNaN();
    expect(parseAmount("")).toBeNaN();
    expect(parseAmount("1000000001")).toBeNaN();

    expect(parseOpening("8")).toBe(8);
    expect(parseOpening("-1,5")).toBe(-1.5);
    expect(parseOpening("−2")).toBe(-2);
    expect(parseOpening("0")).toBe(0);
    expect(parseOpening("-")).toBeNaN();
    expect(parseOpening("abc")).toBeNaN();
    expect(parseOpening("1000000001")).toBeNaN();

    expect(parseReserve("0")).toBe(0);
    expect(parseReserve("45")).toBe(45);
    expect(parseReserve("1,5")).toBe(1.5);
    expect(parseReserve("-1")).toBeNaN();
    expect(parseReserve("")).toBeNaN();
  });

  test("month and category helpers", () => {
    expect(isValidMonth("2026-12")).toBe(true);
    expect(isValidMonth("2026-01")).toBe(true);
    expect(isValidMonth("2026-1")).toBe(false);
    expect(isValidMonth("2026-13")).toBe(false);
    expect(isValidMonth("")).toBe(false);
    expect(isIncomeCategory("salary")).toBe(true);
    expect(isIncomeCategory("other-income")).toBe(true);
    expect(isIncomeCategory("debt")).toBe(false);
    expect(categoryName("essential", "vi")).toBe("Chi thiết yếu");
    expect(categoryName("essential", "en")).toBe("Essential spending");
  });

  test("round-trips a valid snapshot and trims labels", () => {
    const state = sampleLedgerState("2026-12");
    const raw = serializeLedgerState({ ...state, entries: state.entries.map(item => ({ ...item, label: ` ${item.label} ` })) }, true);
    const snapshot = parseLedgerSnapshot(raw);
    expect(snapshot).not.toBeNull();
    expect(snapshot!.demo).toBe(true);
    expect(snapshot!.state.month).toBe("2026-12");
    expect(snapshot!.state.entries).toHaveLength(11);
    expect(snapshot!.state.entries[0]!.label).toBe("Tiền nhà");
    expect(parseLedgerSnapshot(serializeLedgerState(state))!.demo).toBe(false);
    expect(parseLedgerState(serializeLedgerState(state))).toEqual(state);
    expect(parseLedgerSnapshot(null)).toBeNull();
  });

  test("any damaged entry rejects the whole snapshot", () => {
    const base = JSON.parse(serializeLedgerState(sampleLedgerState("2026-12"))) as Record<string, unknown>;
    const withEntries = (patch: Record<string, unknown>) => JSON.stringify({ ...base, ...patch });
    expect(parseLedgerState("not json")).toBeNull();
    expect(parseLedgerState("null")).toBeNull();
    expect(parseLedgerState("[]")).toBeNull();
    expect(parseLedgerState(JSON.stringify({ ...base, v: 2 }))).toBeNull();
    expect(parseLedgerState(withEntries({ month: "2026-13" }))).toBeNull();
    expect(parseLedgerState(withEntries({ month: 12 }))).toBeNull();
    expect(parseLedgerState(withEntries({ opening: "8" }))).toBeNull();
    expect(parseLedgerState(JSON.stringify({ ...base, opening: 1e10 }))).toBeNull();
    expect(parseLedgerState(withEntries({ reserve: -1 }))).toBeNull();
    expect(parseLedgerState(withEntries({ entries: "none" }))).toBeNull();

    const entries = base.entries as LedgerEntry[];
    const badVariants: Array<Record<string, unknown>> = [
      { ...entries[0]!, amount: 0 },
      { ...entries[0]!, amount: -2 },
      { ...entries[0]!, day: 32 },
      { ...entries[0]!, day: 1.5 },
      { ...entries[0]!, category: "gift" },
      { ...entries[0]!, label: "   " },
      { ...entries[0]!, label: "x".repeat(121) },
      { ...entries[0]!, id: "" },
      { ...entries[0]!, amount: 1e10 },
    ];
    for (const bad of badVariants) {
      expect(parseLedgerState(JSON.stringify({ ...base, entries: [entries[0], bad] }))).toBeNull();
    }
    expect(parseLedgerState(JSON.stringify({ ...base, entries: [entries[0], { ...entries[0] }] }))).toBeNull();
    expect(parseLedgerState(JSON.stringify({ ...base, entries: [] }))).not.toBeNull();
  });

  test("sample ledger is a fresh copy and translates labels", () => {
    const first = sampleLedgerState("", "en");
    const second = sampleLedgerState("", "en");
    first.entries[0]!.label = "changed";
    expect(second.entries[0]!.label).toBe("Rent");
    expect(second.opening).toBe(8);
    expect(second.reserve).toBe(45);
    expect(second.entries.map(item => item.day)).toEqual([...second.entries.map(item => item.day)].sort((a, b) => a - b));
    expect(CASHFLOW_STORAGE_KEY).toBe("ban-toan:personal-finance:v1");
  });

  test("CSV has a BOM, translated headers, escaped cells and running balances", () => {
    const state = sampleLedgerState("2026-12", "en");
    const withTricky = { ...state, entries: [...state.entries, { id: "x", day: 30, label: 'Mua "quà", gói\nnhỏ', amount: 1, category: "want" as const }] };
    const csv = buildCsv(withTricky, "en");
    expect(csv.charCodeAt(0)).toBe(0xfeff);
    const lines = csv.slice(1).split("\r\n");
    expect(lines[0]).toBe("Day,Description,Category,Amount (million VND),Balance after");
    expect(lines[1]).toBe("1,Rent,Essential spending,6,2");
    expect(csv).toContain('"Mua ""quà"", gói\nnhỏ",Wants,1,');
    expect(buildCsv(state, "vi").slice(1).split("\r\n")[0]).toBe("Ngày,Mô tả,Loại,Số tiền (triệu đồng),Số dư sau");
  });
});
