/** Pure personal-finance calculations. Money in any single currency unit; rates are annual fractions. */

export type Budget = {
  income: number;
  needs: number;
  wants: number;
  debt: number;
  saved: number;
  surplus: number;
  shares: { needs: number; wants: number; saving: number };
  savingRate: number;
};

/** Spending shares are relative to net income. `saving` = income − needs − wants − debt (can be negative). */
export function budget(income: number, needs: number, wants: number, debt: number): Budget {
  if (!(income > 0)) throw new RangeError("income must be positive");
  for (const x of [needs, wants, debt]) if (!(x >= 0) || !Number.isFinite(x)) throw new RangeError("expenses must be >= 0");
  const saved = income - needs - wants - debt;
  return {
    income, needs, wants, debt, saved, surplus: saved,
    shares: { needs: (needs + debt) / income, wants: wants / income, saving: saved / income },
    savingRate: saved / income,
  };
}

/** Months of essential spending (needs + debt payments) that the reserve covers. */
export function reserveMonths(reserve: number, needs: number, debt: number): number {
  const essential = needs + debt;
  if (!(reserve >= 0) || !(essential > 0)) throw new RangeError("invalid reserve inputs");
  return reserve / essential;
}

/** Amount still missing to reach `target` months of essentials (0 when already reached). */
export function reserveGap(reserve: number, needs: number, debt: number, target: number): number {
  return Math.max(0, target * (needs + debt) - reserve);
}

/** Future value of `pmt` paid at each month-end for n months at monthly rate i. */
export function annuityFv(pmt: number, annualRate: number, months: number): number {
  if (!Number.isInteger(months) || months < 1) throw new RangeError("months must be a positive integer");
  const i = annualRate / 12;
  if (i === 0) return pmt * months;
  return pmt * ((1 + i) ** months - 1) / i;
}

export type DebtOrInvest = {
  prepayValue: number;
  investValue: number;
  winner: "debt" | "invest" | "tie";
  gap: number;
  breakEvenReturn: number;
};

/**
 * Compare using the same monthly amount for n months either to prepay a debt (a guaranteed saving at the
 * debt rate, freed payments reinvested at that rate) or to invest at an assumed return.
 * Assumes the debt lasts at least n months, no prepayment penalty, no tax. The investment value is a
 * scenario, not a promise.
 */
export function debtOrInvest(amount: number, debtRate: number, investReturn: number, months: number): DebtOrInvest {
  if (!(amount > 0)) throw new RangeError("amount must be positive");
  const prepayValue = annuityFv(amount, debtRate, months);
  const investValue = annuityFv(amount, investReturn, months);
  const d = investValue - prepayValue;
  const eps = 1e-9 * Math.max(1, Math.abs(prepayValue));
  return {
    prepayValue, investValue,
    winner: Math.abs(d) <= eps ? "tie" : d > 0 ? "invest" : "debt",
    gap: Math.abs(d),
    breakEvenReturn: debtRate,
  };
}

/** Real return from nominal return and inflation (Fisher relation). */
export function realReturn(nominal: number, inflation: number): number {
  if (!(1 + inflation > 0)) throw new RangeError("inflation must exceed -100%");
  return (1 + nominal) / (1 + inflation) - 1;
}

/** Value after `years` of a small recurring cost invested instead (monthly amount, month-end deposits). */
export function opportunityCost(monthly: number, annualReturn: number, years: number): { paid: number; value: number; growth: number } {
  const months = years * 12;
  const value = annuityFv(monthly, annualReturn, months);
  const paid = monthly * months;
  return { paid, value, growth: value - paid };
}

export type Debt = { balance: number; rate: number; minimum: number };
export type Payoff = { months: number; interest: number; paidOff: boolean };

const MAX_MONTHS = 1200;

/**
 * Pay several debts with one fixed monthly budget. Each month: interest accrues, every debt gets its minimum
 * (or its remaining balance), the rest goes to the first open debt in the chosen order. Freed minimums roll over.
 * `snowball` targets the smallest balance first, `avalanche` the highest rate first.
 * Assumes monthly compounding (rate/12), month-end payments, no fees. Stops after 1200 months (paidOff=false).
 */
export function payoff(debts: Debt[], budgetPerMonth: number, order: "snowball" | "avalanche"): Payoff {
  if (debts.length === 0) throw new RangeError("need at least one debt");
  for (const d of debts) {
    if (!(d.balance > 0) || !(d.rate >= 0) || !(d.minimum >= 0) || ![d.balance, d.rate, d.minimum].every(Number.isFinite))
      throw new RangeError("invalid debt");
  }
  const minimums = debts.reduce((s, d) => s + d.minimum, 0);
  if (!(budgetPerMonth >= minimums) || !Number.isFinite(budgetPerMonth)) throw new RangeError("budget below minimums");
  const bal = debts.map(d => d.balance);
  const rateOf = (k: number) => debts[k]?.rate ?? 0;
  const balOf = (k: number) => debts[k]?.balance ?? 0;
  const sorted = debts.map((_, k) => k).sort((a, b) => order === "snowball"
    ? balOf(a) - balOf(b) || rateOf(b) - rateOf(a) || a - b
    : rateOf(b) - rateOf(a) || balOf(a) - balOf(b) || a - b);
  let interest = 0;
  for (let m = 1; m <= MAX_MONTHS; m++) {
    let left = budgetPerMonth;
    for (let k = 0; k < bal.length; k++) {
      const cur = bal[k] ?? 0;
      if (cur > 0) { const x = cur * rateOf(k) / 12; bal[k] = cur + x; interest += x; }
    }
    for (let k = 0; k < bal.length; k++) {
      const cur = bal[k] ?? 0;
      if (cur > 0) { const p = Math.min(debts[k]?.minimum ?? 0, cur); bal[k] = cur - p; left -= p; }
    }
    for (const k of sorted) {
      const cur = bal[k] ?? 0;
      if (left <= 0) break;
      if (cur > 0) { const p = Math.min(left, cur); bal[k] = cur - p; left -= p; }
    }
    if (bal.every(x => x <= 1e-9)) return { months: m, interest, paidOff: true };
  }
  return { months: MAX_MONTHS, interest, paidOff: false };
}

export type NetWorth = { assets: number; liabilities: number; net: number; liquidShare: number | null };

/** Net worth = assets − liabilities; liquidShare = liquid assets ÷ total assets (null when assets are 0). */
export function netWorth(liquid: number, otherAssets: number, liabilities: number): NetWorth {
  for (const x of [liquid, otherAssets, liabilities]) if (!(x >= 0) || !Number.isFinite(x)) throw new RangeError("amounts must be >= 0");
  const assets = liquid + otherAssets;
  return { assets, liabilities, net: assets - liabilities, liquidShare: assets > 0 ? liquid / assets : null };
}

/** Effective annual rate from a nominal annual rate compounded `periods` times a year. */
export function effectiveAnnualRate(nominal: number, periods: number): number {
  if (!Number.isInteger(periods) || periods < 1 || !(nominal > -1 * periods)) throw new RangeError("invalid compounding");
  return (1 + nominal / periods) ** periods - 1;
}

/** Exact years for money to double at an annual rate (compound). The "rule of 72" is only 72 / (rate in %). */
export function doublingYears(annualRate: number): number {
  if (!(annualRate > 0)) throw new RangeError("rate must be positive");
  return Math.log(2) / Math.log(1 + annualRate);
}

/** Growth of one unit over `years` at an annual rate. */
export function growth(annualRate: number, years: number): number {
  return (1 + annualRate) ** years;
}

/** Debt-to-income ratio: monthly debt payments ÷ gross monthly income. */
export function debtToIncome(monthlyDebt: number, grossIncome: number): number {
  if (!(grossIncome > 0) || !(monthlyDebt >= 0)) throw new RangeError("invalid inputs");
  return monthlyDebt / grossIncome;
}
