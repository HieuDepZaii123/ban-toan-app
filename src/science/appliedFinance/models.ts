import { loan } from "../decisionMath.ts";

// Amounts in millions of VND. Rates entered as annual percentages.
export const limits = {
  initial: [0, 100_000], monthly: [0, 100_000], savingRate: [0, 24],
  months: [1, 360], tuition: [0.001, 100_000], priceRise: [-10, 20],
  principal: [0.001, 100_000], loanRate: [0, 36], budget: [0, 100_000],
  cost: [0.001, 100_000], discount: [0, 60], resale: [-100_000, 100_000],
  reduction: [0, 100], flow: [-100_000, 100_000],
} as const;

export type Field = keyof typeof limits;
export const MAX_YEARS = 12;
export const examples = {
  savings: { initial: 10, monthly: 2.4, savingRate: 6, months: 24, tuition: 72, priceRise: 3 },
  debt: { principal: 120, loanRate: 12, months: 12, budget: 11 },
  project: { cost: 120, discount: 10, resale: 8, reduction: 20 },
};
export type Mode = keyof typeof examples;
export const exampleFlows = [32, 42, 50, 45];

// Numeric assumptions from the three additional exercises, in the same units
// as the worksheet (the 1% monthly rate is 12% nominal per year).
export const practiceExamples: typeof examples = {
  savings: { initial: 12, monthly: 2, savingRate: 12, months: 2, tuition: 16.3, priceRise: 0 },
  debt: { principal: 20, loanRate: 12, months: 4, budget: 5.15 },
  project: { cost: 100, discount: 10, resale: 84.7, reduction: 25 },
};
export const practiceFlows = [55, -12.1];

function inRange(field: Field, value: number) {
  const [min, max] = limits[field];
  return Number.isFinite(value) && min <= value && value <= max && (field !== "months" || Number.isInteger(value));
}

export function parseField(field: Field, raw: string) {
  const text = raw.trim().replace("−", "-").replace(",", ".");
  // No grouping separators, silent truncation, exponent or JS literals.
  const valid = field === "months" ? /^\d{1,3}$/ : /^-?(?:\d{1,6}(?:\.\d{1,3})?|\.\d{1,3})$/;
  if (!valid.test(text)) return null;
  const value = Number(text);
  return inRange(field, value) ? (value === 0 ? 0 : value) : null;
}

function check(values: Partial<Record<Field, number>>) {
  for (const [key, value] of Object.entries(values)) {
    if (!inRange(key as Field, value)) throw new RangeError("Invalid " + key);
  }
}

// Suppress floating-point noise at ties without rounding the periods themselves.
export function difference(a: number, b: number, scale = 1) {
  const eps = 64 * Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b), scale);
  return Math.abs(a - b) <= eps ? 0 : a - b;
}

export function savingsPlan({ initial, monthly, savingRate, months, tuition, priceRise }: typeof examples.savings) {
  check({ initial, monthly, savingRate, months, tuition, priceRise });
  const r = savingRate / 1200;
  // End-of-month deposits. At r=0 the geometric sum is exactly t.
  const factor = (t: number) => r === 0 ? t : Math.expm1(t * Math.log1p(r)) / r;
  const rows = Array.from({ length: months + 1 }, (_, month) => {
    const contributed = initial + monthly * month;
    const price = tuition * (1 + priceRise / 100) ** (month / 12);
    const balance = initial * Math.exp(month * Math.log1p(r)) + monthly * factor(month);
    // Paying each instalment one month earlier earns one extra period on
    // the contributions only. Both balances are measured at month-end.
    const earlyBalance = balance + r * monthly * factor(month);
    return { month, contributed, interest: difference(balance, contributed), balance, earlyBalance, price };
  });
  const end = rows[months]!;
  const fromInitial = initial * Math.exp(months * Math.log1p(r));
  const needed = Math.max(0, difference(end.price, fromInitial) / factor(months));
  // A proposed deposit is usable in the form, in steps of 1,000 VND.
  // Recheck affordability in balance units. Subtracting two large balances
  // can otherwise round an exact 1,000 VND shortfall up to 2,000 VND.
  const steps = Math.floor(needed * 1000);
  const covers = difference(fromInitial + (steps / 1000) * factor(months), end.price) >= 0;
  const deposit = (covers ? steps : steps + 1) / 1000;
  return { rows, end, deposit, gap: difference(end.balance, end.price),
    earlyGap: difference(end.earlyBalance, end.price),
    purchasingPower: end.balance / (1 + priceRise / 100) ** (months / 12) };
}

export function debtPlan({ principal, loanRate, months, budget }: typeof examples.debt) {
  check({ principal, loanRate, months, budget });
  const r = loanRate / 1200;
  const { payment } = loan(principal, r, months);
  function schedule(fixedPayment: boolean) {
    let balance = principal;
    let totalInterest = 0;
    let overBudget = 0;
    const rows = Array.from({ length: months }, (_, i) => {
      const month = i + 1;
      const opening = balance;
      const interest = opening * r;
      // Value of the remaining payments avoids accumulating subtraction
      // errors over long loans. The last row clears the entire balance.
      const left = months - month;
      balance = fixedPayment && r !== 0
        ? payment * -Math.expm1(-left * Math.log1p(r)) / r
        : principal * left / months;
      const repaid = opening - balance;
      const due = fixedPayment ? payment : principal / months + interest;
      if (difference(due, budget) > 0) overBudget++;
      totalInterest += interest;
      return { month, opening, interest, repaid, due, balance };
    });
    return { rows, first: rows[0]!.due, last: rows[months - 1]!.due, overBudget,
      totalInterest, totalPaid: principal + totalInterest };
  }
  const fixed = schedule(true);
  const declining = schedule(false);
  // For a non-negative rate the level payment is constant and equal-principal
  // payments never rise. The larger first payment therefore covers every month.
  const peak = Math.max(fixed.first, declining.first);
  const units = Math.floor(peak * 1000);
  const neededBudget = (difference(peak, units / 1000) <= 0 ? units : units + 1) / 1000;
  return { fixed, declining, neededBudget, extraInterest: difference(fixed.totalInterest, declining.totalInterest) };
}

export function projectPlan({ cost, discount, resale, reduction }: typeof examples.project, flows: number[]) {
  check({ cost, discount, resale, reduction });
  if (!flows.length || flows.length > MAX_YEARS) throw new RangeError("Invalid project length");
  const growth = 1 + discount / 100;
  let pv = 0, stressedPv = 0, positivePv = 0, scale = cost;
  const rows = [{ year: 0, operating: 0, terminal: 0, net: -cost, discounted: -cost,
    cumulative: -cost, stressedNet: -cost, stressedDiscounted: -cost, stressedCumulative: -cost }];
  for (const [i, operating] of flows.entries()) {
    check({ flow: operating });
    const year = i + 1;
    const terminal = year === flows.length ? resale : 0;
    const net = operating + terminal;
    // Only positive operating flows shrink. Costs and terminal value are unchanged.
    const positive = Math.max(0, operating);
    const stressedNet = net - positive * (reduction / 100);
    const divisor = growth ** year;
    const discounted = net / divisor;
    const stressedDiscounted = stressedNet / divisor;
    // Keep the magnitude of inputs when large receipts and costs cancel.
    scale += (Math.abs(operating) + Math.abs(terminal)) / divisor;
    pv += discounted;
    stressedPv += stressedDiscounted;
    positivePv += positive / divisor;
    rows.push({ year, operating, terminal, net, discounted, cumulative: difference(pv, cost, scale),
      stressedNet, stressedDiscounted, stressedCumulative: difference(stressedPv, cost, scale) });
  }
  const end = rows[flows.length]!;
  // If losses already occur, or even a 100% reduction leaves a surplus,
  // there is no break-even cut within the permitted interval.
  const breakEvenCut = positivePv > 0 && end.cumulative >= 0 && difference(end.cumulative, positivePv, scale) <= 0
    ? Math.min(100, 100 * end.cumulative / positivePv) : null;
  return { rows, end, npv: end.cumulative, stressedNpv: end.stressedCumulative, breakEvenCut };
}
