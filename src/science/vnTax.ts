/** Vietnam tax illustrations. Rates come from secondary (advisory) sources and may change: verify official texts. */

/** Monthly employment-income brackets reported for Law 109/2025/QH15: [upper edge in million VND, rate]. */
export const PIT_BRACKETS: readonly (readonly [number, number])[] = [
  [10, 0.05], [30, 0.10], [60, 0.20], [100, 0.30], [Infinity, 0.35],
];
export const PERSONAL_DEDUCTION = 15.5; // million VND / month
export const DEPENDANT_DEDUCTION = 6.2; // million VND / month / dependant
export const CIT_STANDARD = 0.2;
export const INTEREST_CAP_EBITDA = 0.3;
export const CAPITAL_INCOME_RATE = 0.05;
export const SECURITIES_TRANSFER_RATE = 0.001;

/** Progressive tax on monthly taxable income (million VND). */
export function progressiveTax(taxable: number): number {
  if (!Number.isFinite(taxable) || taxable < 0) throw new RangeError("taxable income must be a finite number >= 0");
  let tax = 0, lo = 0;
  for (const [hi, rate] of PIT_BRACKETS) {
    if (taxable > lo) tax += (Math.min(taxable, hi) - lo) * rate;
    lo = hi;
  }
  return tax;
}

/** Monthly PIT for employment income; deductions in million VND, rounded to the nearest dong. */
export function monthlyPit(gross: number, dependants: number, deductions = 0) {
  if (!Number.isFinite(gross) || gross < 0 || !Number.isInteger(dependants) || dependants < 0 || !Number.isFinite(deductions) || deductions < 0 || deductions > gross) throw new RangeError("invalid input");
  const taxable = Math.max(0, Math.round((gross - PERSONAL_DEDUCTION - DEPENDANT_DEDUCTION * dependants - deductions) * 1e6) / 1e6);
  const tax = progressiveTax(taxable);
  return { taxable, tax, average: gross > 0 ? tax / gross : 0, marginal: taxable === 0 ? 0 : (PIT_BRACKETS.find(([hi]) => taxable <= hi)?.[1] ?? 0) };
}

/** Interest tax shield when net interest deductions are capped at a share of EBITDA. */
export function cappedShield(interest: number, ebitda: number, taxRate = CIT_STANDARD, cap: number | null = INTEREST_CAP_EBITDA) {
  if (![interest, ebitda].every(Number.isFinite) || interest < 0 || !(taxRate >= 0 && taxRate <= 1) || (cap !== null && !(cap >= 0 && cap <= 1))) throw new RangeError("invalid input");
  const limit = cap === null ? interest : Math.max(0, cap * ebitda);
  const deductible = Math.min(interest, limit);
  return { deductible, disallowed: interest - deductible, shield: taxRate * deductible, lost: taxRate * (interest - deductible) };
}

/** Miller (1977) net advantage of debt per unit of debt: 1 - (1-Tc)(1-Te)/(1-Td). */
export function millerGain(Tc: number, Te: number, Td: number): number {
  if (![Tc, Te, Td].every(t => Number.isFinite(t) && t >= 0 && t < 1)) throw new RangeError("rates must be in [0,1)");
  return 1 - (1 - Tc) * (1 - Te) / (1 - Td);
}
