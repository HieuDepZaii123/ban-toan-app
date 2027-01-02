/**
 * Personal cash-flow maths. Amounts are in one currency unit (the page uses million VND).
 * An entry is money actually received or paid on a day of the month; categories split
 * income and outflows for the 50/30/20 review.
 */

export type FinanceLang = "vi" | "en";
export type EntryCategory = "salary" | "other-income" | "essential" | "debt" | "want";
export type LedgerEntry = {
  id: string;
  day: number;
  label: string;
  amount: number;
  category: EntryCategory;
};
export type LedgerState = {
  month: string;
  opening: number;
  reserve: number;
  entries: LedgerEntry[];
};

export const INCOME_CATEGORIES: readonly EntryCategory[] = ["salary", "other-income"];
export const EXPENSE_CATEGORIES: readonly EntryCategory[] = ["essential", "debt", "want"];
export const ALL_CATEGORIES: readonly EntryCategory[] = ["salary", "other-income", "essential", "debt", "want"];
export const CASHFLOW_STORAGE_KEY = "ban-toan:personal-finance:v1";
export const MAX_ENTRY_AMOUNT = 1e9;
export const MAX_OPENING = 1e9;
export const MAX_RESERVE = 1e12;

const CATEGORY_NAMES: Record<EntryCategory, { vi: string; en: string }> = {
  salary: { vi: "Lương", en: "Salary" },
  "other-income": { vi: "Thu nhập khác", en: "Other income" },
  essential: { vi: "Chi thiết yếu", en: "Essential spending" },
  debt: { vi: "Trả nợ bắt buộc", en: "Required debt payment" },
  want: { vi: "Chi mong muốn", en: "Wants" },
};

export function categoryName(category: EntryCategory, lang: FinanceLang): string {
  return CATEGORY_NAMES[category][lang];
}

export function isIncomeCategory(category: EntryCategory): boolean {
  return category === "salary" || category === "other-income";
}

export function isValidMonth(month: string): boolean {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(month);
}

export function isLedgerEntry(value: unknown): value is LedgerEntry {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string" && item.id.length > 0 && item.id.length <= 80
    && typeof item.label === "string" && item.label.trim().length > 0 && item.label.length <= 120
    && Number.isInteger(item.day) && (item.day as number) >= 1 && (item.day as number) <= 31
    && typeof item.amount === "number" && Number.isFinite(item.amount) && item.amount > 0 && item.amount <= MAX_ENTRY_AMOUNT
    && typeof item.category === "string" && (ALL_CATEGORIES as readonly string[]).includes(item.category);
}

/** Parses a stored ledger strictly; any damaged entry rejects the whole snapshot. */
export function parseLedgerState(raw: string | null): LedgerState | null {
  if (!raw) return null;
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  if (item.v !== 1) return null;
  if (typeof item.month !== "string" || (item.month !== "" && !isValidMonth(item.month))) return null;
  if (typeof item.opening !== "number" || !Number.isFinite(item.opening) || Math.abs(item.opening) > MAX_OPENING) return null;
  if (typeof item.reserve !== "number" || !Number.isFinite(item.reserve) || item.reserve < 0 || item.reserve > MAX_RESERVE) return null;
  if (!Array.isArray(item.entries) || item.entries.length > 500) return null;
  if (!item.entries.every(isLedgerEntry)) return null;
  const ids = new Set(item.entries.map(entry => entry.id));
  if (ids.size !== item.entries.length) return null;
  return {
    month: item.month,
    opening: item.opening,
    reserve: item.reserve,
    entries: item.entries.map(entry => ({ ...entry, label: entry.label.trim() })),
  };
}

/** Reads a saved snapshot, including the demo marker used by the page. */
export function parseLedgerSnapshot(raw: string | null): { state: LedgerState; demo: boolean } | null {
  const state = parseLedgerState(raw);
  if (!state || !raw) return null;
  let demo = false;
  try {
    const value = JSON.parse(raw) as Record<string, unknown>;
    demo = value.demo === true;
  } catch {
    return null;
  }
  return { state, demo };
}

export function serializeLedgerState(state: LedgerState, demo = false): string {
  return JSON.stringify({
    v: 1,
    month: state.month,
    opening: state.opening,
    reserve: state.reserve,
    entries: state.entries,
    demo,
  });
}

/** Accepts "1,5", "1.5" and "1 500,5"; strips spaces. Returns NaN for anything else. */
function cleanNumberText(text: string): string {
  return text.trim().replace(/[\s\u00A0]/g, "").replace("−", "-");
}

/** Positive amount for a ledger entry (strictly greater than zero, capped at 1e9). */
export function parseAmount(text: string): number {
  const compact = cleanNumberText(text);
  if (!/^\d+(?:[.,]\d+)?$/.test(compact)) return NaN;
  const value = Number(compact.replace(",", "."));
  return Number.isFinite(value) && value > 0 && value <= MAX_ENTRY_AMOUNT ? value : NaN;
}

/** Signed opening balance: zero and negative values are allowed. */
export function parseOpening(text: string): number {
  const compact = cleanNumberText(text);
  if (!/^-?\d+(?:[.,]\d+)?$/.test(compact) || compact === "-") return NaN;
  const value = Number(compact.replace(",", "."));
  return Number.isFinite(value) && Math.abs(value) <= MAX_OPENING ? value : NaN;
}

/** Non-negative reserve: zero is allowed. */
export function parseReserve(text: string): number {
  const compact = cleanNumberText(text);
  if (!/^\d+(?:[.,]\d+)?$/.test(compact)) return NaN;
  const value = Number(compact.replace(",", "."));
  return Number.isFinite(value) && value >= 0 && value <= MAX_RESERVE ? value : NaN;
}

export type LedgerEvent = { entry: LedgerEntry; balanceAfter: number };
export type DailyBalance = { day: number; balance: number };
export type CashflowResult = {
  opening: number;
  totalIn: number;
  totalOut: number;
  net: number;
  closing: number;
  /** Lowest balance after the opening balance is counted. */
  minBalance: number;
  /** First day on which the lowest balance occurs; 0 means the opening balance is the low point. */
  minDay: number;
  /** First day the balance is below zero; 0 means the opening balance is already negative. */
  firstNegativeDay: number | null;
  /** Cash needed to keep every balance non-negative. */
  bufferNeeded: number;
  events: LedgerEvent[];
  /** Balance after each calendar day from 1 to 31. */
  daily: DailyBalance[];
};

const EPS = 1e-9;
const round = (value: number): number => (Math.round(value * 1e9) / 1e9) || 0;

/** Sorts by day and keeps input order for entries on the same day. */
export function orderedEntries(entries: readonly LedgerEntry[]): LedgerEntry[] {
  return entries
    .map((entry, index) => ({ entry, index }))
    .sort((a, b) => a.entry.day - b.entry.day || a.index - b.index)
    .map(item => item.entry);
}

export function summarizeCashflow(entries: readonly LedgerEntry[], opening: number): CashflowResult {
  if (!Number.isFinite(opening) || Math.abs(opening) > MAX_OPENING) throw new RangeError("opening must be finite and bounded");
  for (const entry of entries) {
    if (!isLedgerEntry(entry)) throw new RangeError("invalid ledger entry");
  }
  const sorted = orderedEntries(entries);
  let balance = opening;
  let totalIn = 0;
  let totalOut = 0;
  let minBalance = opening;
  let minDay: number | null = null;
  let firstNegativeDay: number | null = opening < -EPS ? 0 : null;
  const events: LedgerEvent[] = [];
  const byDay = new Map<number, number>();
  for (const entry of sorted) {
    if (isIncomeCategory(entry.category)) {
      balance += entry.amount;
      totalIn += entry.amount;
    } else {
      balance -= entry.amount;
      totalOut += entry.amount;
    }
    balance = round(balance);
    events.push({ entry, balanceAfter: balance });
    byDay.set(entry.day, balance);
    if (balance < minBalance - EPS) {
      minBalance = balance;
      minDay = entry.day;
    }
    if (firstNegativeDay === null && balance < -EPS) firstNegativeDay = entry.day;
  }
  const daily: DailyBalance[] = [];
  let running = opening;
  for (let day = 1; day <= 31; day++) {
    const atDay = byDay.get(day);
    if (atDay !== undefined) running = atDay;
    daily.push({ day, balance: running });
  }
  const roundedMin = round(minBalance);
  return {
    opening: round(opening),
    totalIn: round(totalIn),
    totalOut: round(totalOut),
    net: round(totalIn - totalOut),
    closing: round(balance),
    minBalance: roundedMin,
    // When nothing goes below the opening balance, day 0 marks the opening low point.
    minDay: minDay ?? 0,
    firstNegativeDay,
    bufferNeeded: roundedMin < -EPS ? round(-roundedMin) : 0,
    events,
    daily,
  };
}

export type BudgetReview = {
  income: number;
  essential: number;
  debt: number;
  wants: number;
  /** Essentials + required debt payments. */
  needs: number;
  expenses: number;
  /** Income minus all outflows; negative means spending more than income. */
  saved: number;
  /** Fractions of income, or null when there is no recorded income. */
  shares: { needs: number; wants: number; saving: number } | null;
};

/** Totals by category for a month's ledger; shares follow the 50/30/20 grouping. */
export function reviewBudget(entries: readonly LedgerEntry[]): BudgetReview {
  let income = 0, essential = 0, debt = 0, wants = 0;
  for (const entry of entries) {
    if (!isLedgerEntry(entry)) throw new RangeError("invalid ledger entry");
    if (entry.category === "salary" || entry.category === "other-income") income += entry.amount;
    else if (entry.category === "essential") essential += entry.amount;
    else if (entry.category === "debt") debt += entry.amount;
    else wants += entry.amount;
  }
  const needs = round(essential + debt);
  const expenses = round(needs + wants);
  const saved = round(income - expenses);
  return {
    income: round(income),
    essential: round(essential),
    debt: round(debt),
    wants: round(wants),
    needs,
    expenses,
    saved,
    shares: income > 0
      ? { needs: needs / income, wants: wants / income, saving: saved / income }
      : null,
  };
}

export type EmergencyPosition = { months: number | null; gapTo3: number };

/** Months of essential + debt payments covered by the emergency fund, and the gap to 3 months. */
export function emergencyPosition(reserve: number, monthlyNeeds: number): EmergencyPosition {
  if (!Number.isFinite(reserve) || reserve < 0) throw new RangeError("reserve must be >= 0");
  if (!Number.isFinite(monthlyNeeds) || monthlyNeeds < 0) throw new RangeError("monthly needs must be >= 0");
  return {
    months: monthlyNeeds > 0 ? reserve / monthlyNeeds : null,
    gapTo3: round(Math.max(0, 3 * monthlyNeeds - reserve)),
  };
}

export type MonthProjection = {
  month: number;
  net: number;
  /** Balance at the end of the month. */
  balance: number;
  /** Lowest balance at any moment of the month, including the one it starts with. */
  low: number;
};
export type Projection = {
  months: MonthProjection[];
  ending: number;
  /** Lowest balance at any moment of the forecast. */
  lowest: number;
  /** First month that goes below zero at any moment; 0 means the forecast starts below zero. */
  firstNegativeMonth: number | null;
};

/**
 * Replays one month's entries, on the same days, for a short forecast. Optional stress:
 * income falls by `incomeDrop` (0–1) and expenses rise by `expenseRise` (0–5, i.e. 0–500%).
 * Every entry is replayed, so a dip before payday counts even when the month ends positive.
 * Starting from the close of the current month, the first projected month is month 1.
 */
export function projectMonths(
  closing: number,
  entries: readonly LedgerEntry[],
  options: { months?: number; incomeDrop?: number; expenseRise?: number } = {},
): Projection {
  const { months = 3, incomeDrop = 0, expenseRise = 0 } = options;
  for (const value of [closing, incomeDrop, expenseRise]) {
    if (!Number.isFinite(value)) throw new RangeError("inputs must be finite");
  }
  if (!Number.isInteger(months) || months < 1 || months > 60) throw new RangeError("months must be an integer from 1 to 60");
  if (incomeDrop < 0 || incomeDrop > 1) throw new RangeError("incomeDrop must be between 0 and 1");
  if (expenseRise < 0 || expenseRise > 5) throw new RangeError("expenseRise must be between 0 and 5");
  for (const entry of entries) {
    if (!isLedgerEntry(entry)) throw new RangeError("invalid ledger entry");
  }
  const changes = orderedEntries(entries).map(entry => isIncomeCategory(entry.category)
    ? entry.amount * (1 - incomeDrop)
    : -entry.amount * (1 + expenseRise));
  const net = round(changes.reduce((sum, change) => sum + change, 0));
  let balance = round(closing);
  let lowest = balance;
  let firstNegativeMonth: number | null = balance < -EPS ? 0 : null;
  const rows: MonthProjection[] = [];
  for (let month = 1; month <= months; month++) {
    let low = balance;
    for (const change of changes) {
      balance = round(balance + change);
      low = Math.min(low, balance);
    }
    rows.push({ month, net, balance, low });
    lowest = Math.min(lowest, low);
    if (firstNegativeMonth === null && low < -EPS) firstNegativeMonth = month;
  }
  return { months: rows, ending: balance, lowest, firstNegativeMonth };
}

const SAMPLE_LEDGER: readonly LedgerEntry[] = [
  { id: "sample-rent", day: 1, label: "Tiền nhà", amount: 6, category: "essential" },
  { id: "sample-groceries", day: 4, label: "Chợ thực phẩm", amount: 2.5, category: "essential" },
  { id: "sample-utilities", day: 5, label: "Điện, nước", amount: 1.2, category: "essential" },
  { id: "sample-loan", day: 8, label: "Trả nợ khoản vay", amount: 2, category: "debt" },
  { id: "sample-phone", day: 10, label: "Điện thoại, internet", amount: 0.7, category: "essential" },
  { id: "sample-salary", day: 12, label: "Lương tháng", amount: 20, category: "salary" },
  { id: "sample-dining", day: 15, label: "Ăn uống ngoài", amount: 1.5, category: "want" },
  { id: "sample-transport", day: 20, label: "Đi lại", amount: 1.2, category: "essential" },
  { id: "sample-shopping", day: 22, label: "Mua sắm, giải trí", amount: 2, category: "want" },
  { id: "sample-freelance", day: 25, label: "Thu nhập thêm", amount: 3, category: "other-income" },
  { id: "sample-cinema", day: 28, label: "Xem phim, cà phê", amount: 0.8, category: "want" },
];

const SAMPLE_LABELS_EN: Record<string, string> = {
  "sample-rent": "Rent",
  "sample-groceries": "Groceries",
  "sample-utilities": "Electricity and water",
  "sample-loan": "Loan repayment",
  "sample-phone": "Phone and internet",
  "sample-salary": "Monthly salary",
  "sample-dining": "Eating out",
  "sample-transport": "Transport",
  "sample-shopping": "Shopping and leisure",
  "sample-freelance": "Side income",
  "sample-cinema": "Cinema and coffee",
};

export const SAMPLE_OPENING = 8;
export const SAMPLE_RESERVE = 45;

/** A fresh copy of the example ledger; opening 8 and low pay until day 12 show a cash trough. */
export function sampleLedgerState(month = "", lang: FinanceLang = "vi"): LedgerState {
  return {
    month,
    opening: SAMPLE_OPENING,
    reserve: SAMPLE_RESERVE,
    entries: SAMPLE_LEDGER.map(entry => ({
      ...entry,
      label: lang === "en" ? (SAMPLE_LABELS_EN[entry.id] ?? entry.label) : entry.label,
    })),
  };
}

function csvCell(value: string | number): string {
  const text = String(value);
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** CSV with a UTF-8 BOM, comma separators and one row per entry in day order. */
export function buildCsv(state: LedgerState, lang: FinanceLang): string {
  const summary = summarizeCashflow(state.entries, state.opening);
  const header = lang === "vi"
    ? ["Ngày", "Mô tả", "Loại", "Số tiền (triệu đồng)", "Số dư sau"]
    : ["Day", "Description", "Category", "Amount (million VND)", "Balance after"];
  const rows = summary.events.map(({ entry, balanceAfter }) => [
    entry.day,
    entry.label,
    categoryName(entry.category, lang),
    entry.amount,
    balanceAfter,
  ]);
  return "\uFEFF" + [header, ...rows].map(row => row.map(csvCell).join(",")).join("\r\n");
}
