/**
 * Double-entry model behind the "reading financial statements" page.
 * Money is in million VND; sums run on integer hundredths so 0.1 + 0.2 stays 0.3.
 */
import type { FinanceLang } from "./cashflow.ts";

export type Bi = Record<FinanceLang, string>;

export type AccountType = "asset" | "liability" | "equity" | "revenue" | "expense";
export type Side = "debit" | "credit";

export type AccountId =
  | "cash" | "receivables" | "inventory" | "prepaid" | "equipment" | "accumDep"
  | "payables" | "wagesPayable" | "taxPayable" | "loan"
  | "capital" | "retained"
  | "sales" | "cogs" | "selling" | "admin" | "finance" | "taxExpense";

export type Account = { id: AccountId; type: AccountType; increase: Side; name: Bi };

export const ACCOUNTS: readonly Account[] = [
  { id: "cash", type: "asset", increase: "debit", name: { vi: "Tiền", en: "Cash" } },
  { id: "receivables", type: "asset", increase: "debit", name: { vi: "Phải thu khách hàng", en: "Accounts receivable" } },
  { id: "inventory", type: "asset", increase: "debit", name: { vi: "Hàng tồn kho", en: "Inventory" } },
  { id: "prepaid", type: "asset", increase: "debit", name: { vi: "Chi phí trả trước (chờ phân bổ)", en: "Prepaid expenses" } },
  { id: "equipment", type: "asset", increase: "debit", name: { vi: "Thiết bị (nguyên giá)", en: "Equipment (cost)" } },
  { id: "accumDep", type: "asset", increase: "credit", name: { vi: "Hao mòn lũy kế", en: "Accumulated depreciation" } },
  { id: "payables", type: "liability", increase: "credit", name: { vi: "Phải trả người bán", en: "Accounts payable" } },
  { id: "wagesPayable", type: "liability", increase: "credit", name: { vi: "Phải trả người lao động", en: "Wages payable" } },
  { id: "taxPayable", type: "liability", increase: "credit", name: { vi: "Thuế phải nộp", en: "Tax payable" } },
  { id: "loan", type: "liability", increase: "credit", name: { vi: "Vay dài hạn", en: "Long-term loan" } },
  { id: "capital", type: "equity", increase: "credit", name: { vi: "Vốn góp của chủ", en: "Owner’s capital" } },
  { id: "retained", type: "equity", increase: "credit", name: { vi: "Lợi nhuận chưa phân phối", en: "Retained earnings" } },
  { id: "sales", type: "revenue", increase: "credit", name: { vi: "Doanh thu bán hàng", en: "Sales revenue" } },
  { id: "cogs", type: "expense", increase: "debit", name: { vi: "Giá vốn hàng bán", en: "Cost of goods sold" } },
  { id: "selling", type: "expense", increase: "debit", name: { vi: "Chi phí bán hàng", en: "Selling expenses" } },
  { id: "admin", type: "expense", increase: "debit", name: { vi: "Chi phí quản lý", en: "Administrative expenses" } },
  { id: "finance", type: "expense", increase: "debit", name: { vi: "Chi phí đi vay", en: "Borrowing costs" } },
  { id: "taxExpense", type: "expense", increase: "debit", name: { vi: "Chi phí thuế TNDN", en: "Income tax expense" } },
];

export function account(id: AccountId): Account {
  const found = ACCOUNTS.find(item => item.id === id);
  if (!found) throw new RangeError(`unknown account ${id}`);
  return found;
}

export type JournalLine = { account: AccountId; side: Side; amount: number };
export type JournalEntry = { id: string; day: number; text: Bi; lines: JournalLine[]; custom?: boolean };

export const MAX_JOURNAL_AMOUNT = 1e6;

const cents = (value: number): number => Math.round(value * 100);
const money = (value: number): number => value / 100 || 0;

const dr = (accountId: AccountId, amount: number): JournalLine => ({ account: accountId, side: "debit", amount });
const cr = (accountId: AccountId, amount: number): JournalLine => ({ account: accountId, side: "credit", amount });

/** One month of a small coffee shop, million VND. Ignores VAT; income tax assumed 20% for illustration. */
export const SAMPLE_JOURNAL: readonly JournalEntry[] = [
  { id: "s1", day: 1, lines: [dr("cash", 150), cr("capital", 150)], text: { vi: "Chủ quán góp vốn bằng tiền", en: "The owner puts cash into the shop" } },
  { id: "s2", day: 2, lines: [dr("cash", 100), cr("loan", 100)], text: { vi: "Vay ngân hàng, gốc trả sau 3 năm, lãi 12%/năm", en: "Bank loan, principal due in 3 years, 12% a year" } },
  { id: "s3", day: 3, lines: [dr("equipment", 120), cr("cash", 120)], text: { vi: "Mua máy pha cà phê công nghiệp, trả tiền ngay", en: "Buy a commercial espresso machine, paid in cash" } },
  { id: "s4", day: 3, lines: [dr("prepaid", 60), cr("cash", 60)], text: { vi: "Trả trước tiền thuê mặt bằng 3 tháng", en: "Pay three months of rent in advance" } },
  { id: "s5", day: 5, lines: [dr("inventory", 60), cr("payables", 60)], text: { vi: "Nhập cà phê, sữa, ly; chưa trả tiền", en: "Receive coffee, milk and cups, not yet paid" } },
  { id: "s6", day: 25, lines: [dr("cash", 90), dr("receivables", 30), cr("sales", 120)], text: { vi: "Bán hàng cả tháng: thu ngay 90, một công ty đặt nước cho sự kiện còn nợ 30", en: "Month’s sales: 90 in cash, 30 still owed by a company that ordered for an event" } },
  { id: "s7", day: 25, lines: [dr("cogs", 45), cr("inventory", 45)], text: { vi: "Nguyên liệu đã dùng cho đồ uống đã bán", en: "Ingredients used in the drinks sold" } },
  { id: "s8", day: 28, lines: [dr("selling", 18), dr("admin", 9), cr("cash", 20), cr("wagesPayable", 7)], text: { vi: "Quỹ lương tháng này 27 (pha chế 18, quản lý 9): đã trả 20, còn nợ 7", en: "Wages for the month, 27 (baristas 18, manager 9): 20 paid, 7 owed" } },
  { id: "s9", day: 28, lines: [dr("payables", 40), cr("cash", 40)], text: { vi: "Trả bớt nhà cung cấp", en: "Pay the supplier part of the bill" } },
  { id: "s10", day: 29, lines: [dr("cash", 10), cr("receivables", 10)], text: { vi: "Công ty đó trả bớt nợ", en: "That company pays part of what it owes" } },
  { id: "s11", day: 30, lines: [dr("selling", 20), cr("prepaid", 20)], text: { vi: "Phân bổ tiền thuê của tháng này (60 ÷ 3)", en: "Charge this month’s share of the rent (60 ÷ 3)" } },
  { id: "s12", day: 30, lines: [dr("selling", 2), cr("accumDep", 2)], text: { vi: "Khấu hao thiết bị (120 ÷ 60 tháng)", en: "Depreciate the equipment (120 ÷ 60 months)" } },
  { id: "s13", day: 30, lines: [dr("finance", 1), cr("cash", 1)], text: { vi: "Trả lãi vay tháng (100 × 12% ÷ 12)", en: "Pay the month’s loan interest (100 × 12% ÷ 12)" } },
  { id: "s14", day: 30, lines: [dr("taxExpense", 5), cr("taxPayable", 5)], text: { vi: "Thuế TNDN tạm tính 20% × lãi trước thuế 25, chưa nộp", en: "Estimated income tax, 20% of 25 pre-tax profit, unpaid" } },
  { id: "s15", day: 30, lines: [dr("retained", 8), cr("cash", 8)], text: { vi: "Chủ quán rút 8 từ lợi nhuận", en: "The owner draws 8 out of the profit" } },
];

export type EntryProblem = "lines" | "amount" | "account" | "unbalanced";

/** A postable entry names each account once, uses positive amounts and balances. */
export function entryProblem(lines: readonly JournalLine[]): EntryProblem | null {
  if (lines.length < 2) return "lines";
  if (lines.some(line => !Number.isFinite(line.amount) || line.amount <= 0 || line.amount > MAX_JOURNAL_AMOUNT || cents(line.amount) === 0)) return "amount";
  if (new Set(lines.map(line => line.account)).size !== lines.length) return "account";
  return trialDifference([{ id: "", day: 1, text: { vi: "", en: "" }, lines: [...lines] }]) === 0 ? null : "unbalanced";
}

/** Total debits minus total credits; zero whenever every entry balances. */
export function trialDifference(entries: readonly JournalEntry[]): number {
  let total = 0;
  for (const entry of entries) {
    for (const line of entry.lines) total += line.side === "debit" ? cents(line.amount) : -cents(line.amount);
  }
  return money(total);
}

export type Posting = { entry: number; side: Side; amount: number };
export type AccountBalance = {
  account: Account;
  postings: Posting[];
  debit: number;
  credit: number;
  /** Positive when the balance sits on the account's increase side. */
  balance: number;
};

export function postLedger(entries: readonly JournalEntry[]): Map<AccountId, AccountBalance> {
  const ledger = new Map<AccountId, AccountBalance>();
  for (const item of ACCOUNTS) ledger.set(item.id, { account: item, postings: [], debit: 0, credit: 0, balance: 0 });
  entries.forEach((entry, index) => {
    for (const line of entry.lines) {
      const row = ledger.get(line.account);
      if (!row) throw new RangeError(`unknown account ${line.account}`);
      row.postings.push({ entry: index + 1, side: line.side, amount: line.amount });
      row[line.side] = money(cents(row[line.side]) + cents(line.amount));
    }
  });
  for (const row of ledger.values()) {
    const net = cents(row.debit) - cents(row.credit);
    row.balance = money(row.account.increase === "debit" ? net : -net);
  }
  return ledger;
}

/** Trial balance: debit balances on one side, credit balances on the other. */
export function trialBalance(entries: readonly JournalEntry[]): { debit: number; credit: number } {
  let debit = 0;
  let credit = 0;
  for (const row of postLedger(entries).values()) {
    const net = cents(row.debit) - cents(row.credit);
    if (net > 0) debit += net;
    else credit -= net;
  }
  return { debit: money(debit), credit: money(credit) };
}

/** Input lines of form B02-DN (Circular 99/2025/TT-BTC); subtotals are derived. */
export type IncomeInput = {
  c01: number; c02: number; c11: number; c21: number; c22: number; c23: number; c24: number;
  c25: number; c26: number; c31: number; c32: number; c51: number; c52: number;
};
export type IncomeCode = keyof IncomeInput | "c10" | "c20" | "c30" | "c40" | "c50" | "c60";
export type IncomeStatement = Record<IncomeCode, number>;

export function incomeStatement(input: IncomeInput): IncomeStatement {
  const c = Object.fromEntries(Object.entries(input).map(([key, value]) => [key, cents(value)])) as IncomeInput;
  const c10 = c.c01 - c.c02;
  const c20 = c10 - c.c11;
  // Line 24 is "of which" inside line 23, so it is not subtracted again.
  const c30 = c20 + c.c21 + c.c22 - (c.c23 + c.c25 + c.c26);
  const c40 = c.c31 - c.c32;
  const c50 = c30 + c40;
  const c60 = c50 - c.c51 - c.c52;
  const all = { ...c, c10, c20, c30, c40, c50, c60 };
  return Object.fromEntries(Object.entries(all).map(([key, value]) => [key, money(value)])) as IncomeStatement;
}

export function incomeFromLedger(ledger: Map<AccountId, AccountBalance>): IncomeInput {
  const of = (id: AccountId) => ledger.get(id)?.balance ?? 0;
  return {
    c01: of("sales"), c02: 0, c11: of("cogs"), c21: 0, c22: 0, c23: of("finance"), c24: of("finance"),
    c25: of("selling"), c26: of("admin"), c31: 0, c32: 0, c51: of("taxExpense"), c52: 0,
  };
}

/** A second month for comparison: more sales, yet a smaller profit. */
export const NEXT_MONTH: IncomeInput = {
  c01: 150, c02: 9, c11: 66, c21: 0, c22: 0, c23: 1, c24: 1,
  c25: 48, c26: 10, c31: 6, c32: 2, c51: 4, c52: 0,
};

export type SheetGroup = "currentAssets" | "longAssets" | "currentDebt" | "longDebt" | "equity";
export type SheetLineId =
  | "cash" | "receivables" | "inventory" | "prepaid" | "equipmentNet"
  | "payables" | "wagesPayable" | "taxPayable" | "loan"
  | "capital" | "retained";
export type SheetLine = { id: SheetLineId; group: SheetGroup; value: number; accounts: AccountId[] };

const SHEET_PLAN: ReadonlyArray<{ id: SheetLineId; group: SheetGroup; accounts: AccountId[] }> = [
  { id: "cash", group: "currentAssets", accounts: ["cash"] },
  { id: "receivables", group: "currentAssets", accounts: ["receivables"] },
  { id: "inventory", group: "currentAssets", accounts: ["inventory"] },
  { id: "prepaid", group: "currentAssets", accounts: ["prepaid"] },
  { id: "equipmentNet", group: "longAssets", accounts: ["equipment", "accumDep"] },
  { id: "payables", group: "currentDebt", accounts: ["payables"] },
  { id: "wagesPayable", group: "currentDebt", accounts: ["wagesPayable"] },
  { id: "taxPayable", group: "currentDebt", accounts: ["taxPayable"] },
  { id: "loan", group: "longDebt", accounts: ["loan"] },
  { id: "capital", group: "equity", accounts: ["capital"] },
  // Before closing, this period's revenue and expenses still sit in their own accounts.
  { id: "retained", group: "equity", accounts: ["retained", "sales", "cogs", "selling", "admin", "finance", "taxExpense"] },
];

export type BalanceSheet = {
  lines: SheetLine[];
  totals: Record<SheetGroup, number> & { assets: number; liabilities: number; liabilitiesAndEquity: number };
  periodProfit: number;
};

export function balanceSheet(ledger: Map<AccountId, AccountBalance>): BalanceSheet {
  // Signed as debit minus credit: assets add up positive, sources negative.
  const net = (id: AccountId) => {
    const row = ledger.get(id);
    return row ? cents(row.debit) - cents(row.credit) : 0;
  };
  const lines = SHEET_PLAN.map(plan => {
    const signed = plan.accounts.reduce((sum, id) => sum + net(id), 0);
    const assetSide = plan.group === "currentAssets" || plan.group === "longAssets";
    return { id: plan.id, group: plan.group, accounts: plan.accounts, value: money(assetSide ? signed : -signed) };
  });
  const sum = (group: SheetGroup) => lines.filter(line => line.group === group).reduce((total, line) => total + cents(line.value), 0);
  const groups = {
    currentAssets: sum("currentAssets"),
    longAssets: sum("longAssets"),
    currentDebt: sum("currentDebt"),
    longDebt: sum("longDebt"),
    equity: sum("equity"),
  };
  const profit = ACCOUNTS
    .filter(item => item.type === "revenue" || item.type === "expense")
    .reduce((total, item) => total - net(item.id), 0);
  return {
    lines,
    totals: {
      currentAssets: money(groups.currentAssets),
      longAssets: money(groups.longAssets),
      currentDebt: money(groups.currentDebt),
      longDebt: money(groups.longDebt),
      equity: money(groups.equity),
      assets: money(groups.currentAssets + groups.longAssets),
      liabilities: money(groups.currentDebt + groups.longDebt),
      liabilitiesAndEquity: money(groups.currentDebt + groups.longDebt + groups.equity),
    },
    periodProfit: money(profit),
  };
}

export type SheetRatios = {
  workingCapital: number;
  current: number | null;
  quick: number | null;
  debtToAssets: number | null;
};

export function sheetRatios(sheet: BalanceSheet): SheetRatios {
  const value = (id: SheetLineId) => sheet.lines.find(line => line.id === id)?.value ?? 0;
  const { currentAssets, currentDebt, liabilities, assets } = sheet.totals;
  return {
    workingCapital: money(cents(currentAssets) - cents(currentDebt)),
    current: currentDebt > 0 ? currentAssets / currentDebt : null,
    // Inventory and prepayments cannot pay a bill, so they are left out.
    quick: currentDebt > 0 ? (value("cash") + value("receivables")) / currentDebt : null,
    debtToAssets: assets > 0 ? liabilities / assets : null,
  };
}

export type CashStep = { id: string; amount: number; kind: "operating" | "investing" | "financing" };

/**
 * Indirect method from a zero opening sheet: rearranging Assets = Liabilities + Equity
 * gives ΔCash = ΔLiabilities + ΔEquity − Δnon-cash assets, so the steps add up exactly.
 * Classification assumes every equipment change is a cash purchase, true for the sample month.
 */
export function cashBridge(entries: readonly JournalEntry[]): { steps: CashStep[]; operating: number; investing: number; financing: number; total: number } {
  const ledger = postLedger(entries);
  const of = (id: AccountId) => cents(ledger.get(id)?.balance ?? 0);
  const profit = balanceSheet(ledger).periodProfit;
  const distributions = cents(ledger.get("retained")?.debit ?? 0) - cents(ledger.get("retained")?.credit ?? 0);
  const raw: Array<[string, number, CashStep["kind"]]> = [
    ["profit", cents(profit), "operating"],
    ["depreciation", of("accumDep"), "operating"],
    ["receivables", -of("receivables"), "operating"],
    ["inventory", -of("inventory"), "operating"],
    ["prepaid", -of("prepaid"), "operating"],
    ["payables", of("payables"), "operating"],
    ["wagesPayable", of("wagesPayable"), "operating"],
    ["taxPayable", of("taxPayable"), "operating"],
    ["equipment", -of("equipment"), "investing"],
    ["loan", of("loan"), "financing"],
    ["capital", of("capital"), "financing"],
    ["distributions", -distributions, "financing"],
  ];
  const steps = raw.map(([id, amount, kind]) => ({ id, amount: money(amount), kind }));
  const sum = (kind: CashStep["kind"]) => money(raw.filter(row => row[2] === kind).reduce((total, row) => total + row[1], 0));
  return {
    steps,
    operating: sum("operating"),
    investing: sum("investing"),
    financing: sum("financing"),
    total: money(raw.reduce((total, row) => total + row[1], 0)),
  };
}

export type UnitInput = { price: number; variable: number; fixed: number; quantity: number };
export type UnitResult = {
  revenue: number;
  variableCost: number;
  totalCost: number;
  profit: number;
  unitMargin: number;
  marginRatio: number;
  breakEvenUnits: number | null;
  breakEvenRevenue: number | null;
  safety: number | null;
};

/** Price and variable cost in thousand VND per unit, fixed cost in million VND per month. */
export function unitEconomics({ price, variable, fixed, quantity }: UnitInput): UnitResult {
  if (![price, variable, fixed, quantity].every(value => Number.isFinite(value) && value >= 0) || price === 0) {
    throw new RangeError("price must be positive; other inputs non-negative");
  }
  const toMillion = (thousand: number) => Math.round(thousand * 1000) / 1e6;
  const revenue = toMillion(price * quantity);
  const variableCost = toMillion(variable * quantity);
  const unitMargin = price - variable;
  // A positive contribution per unit is needed before volume can cover fixed cost.
  const exact = unitMargin > 0 ? (fixed * 1000) / unitMargin : null;
  const breakEvenUnits = exact === null ? null : Math.ceil(exact - 1e-9);
  return {
    revenue,
    variableCost,
    totalCost: Math.round((variableCost + fixed) * 1e6) / 1e6,
    profit: Math.round((revenue - variableCost - fixed) * 1e6) / 1e6 || 0,
    unitMargin,
    marginRatio: unitMargin / price,
    breakEvenUnits,
    breakEvenRevenue: exact === null ? null : toMillion(exact * price),
    safety: exact === null || quantity === 0 ? null : (quantity - exact) / quantity,
  };
}

/** Margin divides gross profit by price; markup divides it by cost. */
export function marginAndMarkup(cost: number, price: number): { profit: number; margin: number | null; markup: number | null } {
  return {
    profit: money(cents(price) - cents(cost)),
    margin: price > 0 ? (price - cost) / price : null,
    markup: cost > 0 ? (price - cost) / cost : null,
  };
}

export type BridgeItem = { code: keyof IncomeInput | "c10"; effect: number };

export type IncomeAnalysis = {
  prev: IncomeStatement;
  curr: IncomeStatement;
  revenueGrowth: number | null;
  cogsGrowth: number | null;
  profitGrowth: number | null;
  grossMargin: [number | null, number | null];
  opexRatio: [number | null, number | null];
  netMargin: [number | null, number | null];
  /** Exact, additive explanation of curr.c60 − prev.c60, largest effect first. */
  bridge: BridgeItem[];
  interestCover: number | null;
};

const BRIDGE_SIGNS: ReadonlyArray<[BridgeItem["code"], 1 | -1]> = [
  ["c10", 1], ["c11", -1], ["c21", 1], ["c22", 1], ["c23", -1], ["c25", -1], ["c26", -1],
  ["c31", 1], ["c32", -1], ["c51", -1], ["c52", -1],
];

export function analyzeIncome(previous: IncomeInput, current: IncomeInput): IncomeAnalysis {
  const prev = incomeStatement(previous);
  const curr = incomeStatement(current);
  const growth = (a: number, b: number) => (a > 0 ? (b - a) / a : null);
  const share = (part: number, whole: number) => (whole > 0 ? part / whole : null);
  const bridge = BRIDGE_SIGNS
    .map(([code, sign]) => ({ code, effect: money(sign * (cents(curr[code]) - cents(prev[code]))) }))
    .filter(item => item.effect !== 0)
    .sort((a, b) => Math.abs(b.effect) - Math.abs(a.effect));
  return {
    prev,
    curr,
    revenueGrowth: growth(prev.c10, curr.c10),
    cogsGrowth: growth(prev.c11, curr.c11),
    profitGrowth: growth(prev.c60, curr.c60),
    grossMargin: [share(prev.c20, prev.c10), share(curr.c20, curr.c10)],
    opexRatio: [share(prev.c25 + prev.c26, prev.c10), share(curr.c25 + curr.c26, curr.c10)],
    netMargin: [share(prev.c60, prev.c10), share(curr.c60, curr.c10)],
    bridge,
    interestCover: curr.c24 > 0 ? (curr.c50 + curr.c24) / curr.c24 : null,
  };
}
