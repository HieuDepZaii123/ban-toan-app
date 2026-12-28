/** Pure accounting maths. Amounts in any one currency unit. Methods are textbook ones; local standards may restrict them. */

export type DepRow = { year: number; dep: number; bookValue: number };

function checkAsset(cost: number, salvage: number, life: number) {
  if (![cost, salvage].every(Number.isFinite) || cost < 0 || salvage < 0 || salvage > cost) throw new RangeError("need 0 <= salvage <= cost");
  if (!Number.isInteger(life) || life < 1) throw new RangeError("life must be a whole number of years >= 1");
}

/** Straight line: equal charge (cost - salvage) / life. */
export function straightLine(cost: number, salvage: number, life: number): DepRow[] {
  checkAsset(cost, salvage, life);
  const d = (cost - salvage) / life;
  return Array.from({ length: life }, (_, i) => ({ year: i + 1, dep: d, bookValue: cost - d * (i + 1) }));
}

/** Declining balance (factor 2 = double): rate factor/life on opening book value, true up to salvage in final year. */
export function decliningBalance(cost: number, salvage: number, life: number, factor = 2): DepRow[] {
  checkAsset(cost, salvage, life);
  if (!Number.isFinite(factor) || factor <= 0) throw new RangeError("factor must be > 0");
  const rate = Math.min(1, factor / life);
  const rows: DepRow[] = [];
  let bv = cost;
  for (let y = 1; y <= life; y++) {
    const dep = Math.max(0, Math.min(y === life ? bv : bv * rate, bv - salvage));
    bv -= dep;
    rows.push({ year: y, dep, bookValue: bv });
  }
  return rows;
}

export type Layer = { units: number; cost: number };

/** FIFO and weighted-average (periodic) costing of units sold from purchase layers. */
export function inventoryCosting(layers: readonly Layer[], sold: number) {
  if (!layers.every(l => Number.isFinite(l.units) && l.units >= 0 && Number.isFinite(l.cost) && l.cost >= 0)) throw new RangeError("invalid layer");
  const units = layers.reduce((a, l) => a + l.units, 0);
  const total = layers.reduce((a, l) => a + l.units * l.cost, 0);
  if (!Number.isFinite(sold) || sold < 0 || sold > units) throw new RangeError("sold must be between 0 and units available");
  let left = sold, fifoCogs = 0;
  for (const l of layers) {
    const take = Math.min(left, l.units);
    fifoCogs += take * l.cost;
    left -= take;
  }
  const avg = units > 0 ? total / units : 0;
  return { units, total, avgCost: avg, fifoCogs, fifoEnding: total - fifoCogs, avgCogs: sold * avg, avgEnding: total - sold * avg };
}

export const currentRatio = (ca: number, cl: number) => ca / cl;
export const quickRatio = (ca: number, inventory: number, cl: number) => (ca - inventory) / cl;
export const grossMargin = (revenue: number, cogs: number) => (revenue - cogs) / revenue;
export const inventoryTurnover = (cogs: number, avgInventory: number) => cogs / avgInventory;
export const daysSalesOutstanding = (receivables: number, revenue: number, days = 365) => receivables / revenue * days;

/** DuPont: ROE = net margin x asset turnover x equity multiplier. */
export function dupont(netIncome: number, revenue: number, assets: number, equity: number) {
  if (![netIncome, revenue, assets, equity].every(Number.isFinite) || revenue <= 0 || assets <= 0 || equity <= 0) throw new RangeError("revenue, assets and equity must be > 0");
  const margin = netIncome / revenue, turnover = revenue / assets, multiplier = assets / equity;
  return { margin, turnover, multiplier, roe: margin * turnover * multiplier };
}

/** Prepaid expense: portion used so far and portion still an asset. */
export function prepaidSplit(total: number, months: number, elapsed: number) {
  if (!(total >= 0) || !Number.isInteger(months) || months < 1 || !Number.isInteger(elapsed) || elapsed < 0 || elapsed > months) throw new RangeError("invalid prepaid input");
  const expensed = total * elapsed / months;
  return { expensed, remaining: total - expensed };
}

/** Interest accrued over a number of days on an actual/365 basis (simple interest). */
export function accruedInterest(principal: number, annualRate: number, days: number, basis = 365) {
  if (!(principal >= 0) || !(annualRate >= 0) || !(days >= 0) || !(basis > 0)) throw new RangeError("invalid interest input");
  return principal * annualRate * days / basis;
}

/** Allowance for doubtful receivables as a share of the balance. */
export const allowance = (receivables: number, pct: number) => receivables * pct;

/** Debits minus credits; a ledger balances when this is 0. */
export function imbalance(lines: readonly { debit: number; credit: number }[]): number {
  return lines.reduce((a, l) => a + l.debit - l.credit, 0);
}
