export type SavingsInput = { target: number; initial: number; months: number; annualRate: number; inflation: number };

/** Rates are annual percentages. Interest compounds monthly; deposits arrive at month-end. */
export function savingsPlan({ target, initial, months, annualRate, inflation }: SavingsInput) {
  if (![target, initial, months, annualRate, inflation].every(Number.isFinite)
    || target <= 0 || target > 1e9 || initial < 0 || initial > 1e9
    || !Number.isInteger(months) || months < 1 || months > 600
    || annualRate < 0 || annualRate > 30 || inflation < 0 || inflation > 30) throw new RangeError("Invalid savings assumptions");
  const rate = annualRate / 1200;
  const growth = Math.exp(months * Math.log1p(rate));
  const factor = rate === 0 ? months : Math.expm1(months * Math.log1p(rate)) / rate;
  const futureTarget = target * (1 + inflation / 100) ** (months / 12);
  const monthly = Math.max(0, (futureTarget - initial * growth) / factor);
  const balance = initial * growth + monthly * factor;
  return { futureTarget, monthly, balance, interest: balance - initial - monthly * months };
}
