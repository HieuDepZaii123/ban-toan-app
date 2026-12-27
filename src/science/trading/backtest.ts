import { randomStream, type Bar } from "./series.ts";

export type Rules = {
  capital: number;
  window: number;
  side: "trend" | "reversal";
  feeBp: number;
  frictionBp: number;
};
export const defaults: Rules = { capital: 10000, window: 10, side: "trend", feeBp: 5, frictionBp: 5 };
export type Period = { start: number; end: number }; // end is exclusive
export type Fill = {
  date: string;
  when: "open" | "close";
  side: "buy" | "sell";
  price: number;
  quantity: number;
  cost: number;
  cash: number;
};
export type Observation = {
  date: string;
  previous: number;
  sma: number;
  target: boolean;
  shares: number;
  cash: number;
  value: number;
  change: number;
};

export function mean(xs: number[]) {
  if (!xs.length) throw new RangeError("empty sample");
  return xs.reduce((s, v) => s + v, 0) / xs.length;
}

// Per observation, no annualisation. Input must already be excess returns.
export function sharpe(excess: number[]) {
  if (excess.length < 2) return null;
  const avg = mean(excess);
  const sd = Math.sqrt(excess.reduce((s, x) => s + (x - avg) ** 2, 0) / (excess.length - 1));
  return sd <= Number.EPSILON * Math.max(1, Math.abs(avg)) * 8 ? null : avg / sd;
}

export function drawdowns(equity: number[]) {
  if (!equity.length || equity.some(v => !Number.isFinite(v) || v <= 0)) throw new RangeError("positive equity required");
  let top = 0;
  let peak = 0;
  let trough = 0;
  let maximum = 0;
  const path = equity.map((value, i) => {
    if (value >= equity[top]!) top = i;
    const drop = 1 - value / equity[top]!;
    if (drop > maximum) {
      maximum = drop;
      peak = top;
      trough = i;
    }
    return drop;
  });
  const recovery = maximum ? equity.findIndex((v, i) => i > trough && v >= equity[peak]!) : -1;
  return { path, maximum, peak, trough, recovery };
}

export function simulate(bars: Bar[], period: Period, rules: Rules, benchmark = false) {
  const { start, end } = period;
  const { capital, window, feeBp, frictionBp, side } = rules;
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < window || start >= end || end > bars.length ||
      !Number.isInteger(window) || window < 2 || !Number.isFinite(capital) || capital <= 0 ||
      ![feeBp, frictionBp].every(v => Number.isFinite(v) && v >= 0) || feeBp + frictionBp >= 10000)
    throw new RangeError("invalid simulation settings");
  const rate = (feeBp + frictionBp) / 10000;
  let cash = capital;
  let shares = 0;
  let costs = 0;
  let invested = 0;
  let tooSmall = 0;
  let beyondVolume = 0;
  let tradedToday = 0;
  const fills: Fill[] = [];
  const rows: Observation[] = [];
  const equity = [capital];

  function trade(bar: Bar, when: Fill["when"], quantity: number) {
    const price = bar[when];
    const amount = quantity * price;
    const cost = Math.abs(amount) * rate;
    cash -= amount + cost;
    if (cash < 0 && -cash <= 8 * Number.EPSILON * Math.abs(amount)) cash = 0;
    shares += quantity;
    costs += cost;
    tradedToday += Math.abs(quantity);
    fills.push({ date: bar.date, when, side: quantity > 0 ? "buy" : "sell", price, quantity: Math.abs(quantity), cost, cash });
  }
  for (let i = start; i < end; i++) {
    const bar = bars[i]!;
    tradedToday = 0;
    const previous = bars[i - 1]!.close;
    // Sum in millionths so equality does not create a spurious signal on decimal prices.
    const total = bars.slice(i - window, i).reduce((s, b) => s + Math.round(b.close * 1e6), 0);
    const sma = total / (window * 1e6);
    const difference = Math.round(previous * 1e6) * window - total;
    const target = benchmark || (side === "trend" ? difference > 0 : difference < 0);
    if (target && !shares) {
      const affordable = cash / (bar.open * (1 + rate));
      const quantity = Math.floor(affordable + 2 * Number.EPSILON * affordable);
      if (quantity > 0) trade(bar, "open", quantity);
      else tooSmall++;
    } else if (!target && shares) trade(bar, "open", -shares);
    if (shares) invested++;
    if (i === end - 1 && shares) trade(bar, "close", -shares);
    if (tradedToday > bar.volume) beyondVolume++;
    const value = cash + shares * bar.close;
    if (!Number.isSafeInteger(shares) || cash < 0 || !Number.isFinite(value) || value <= 0 || value > 1e13)
      throw new RangeError("check units and corporate actions");
    const change = value / equity[equity.length - 1]! - 1;
    rows.push({ date: bar.date, previous, sma, target, shares, cash, value, change });
    equity.push(value);
  }
  const returns = rows.map(row => row.change);
  return {
    rows, equity, returns, fills, costs, invested, tooSmall, beyondVolume, final: cash,
    net: cash / capital - 1, drawdown: drawdowns(equity), sharpe: sharpe(returns),
    roundTrips: fills.filter(f => f.side === "sell").length,
  };
}

export type Run = ReturnType<typeof simulate>;

export function compare(bars: Bar[], period: Period, rules: Rules) {
  const strategy = simulate(bars, period, rules);
  const benchmark = simulate(bars, period, rules, true);
  const stress = { ...rules, feeBp: 2 * rules.feeBp, frictionBp: 2 * rules.frictionBp };
  const stressed = simulate(bars, period, stress);
  const stressedBenchmark = simulate(bars, period, stress, true);
  return {
    strategy, benchmark, stressed, stressedBenchmark,
    meanGap: mean(strategy.returns.map((r, i) => r - benchmark.returns[i]!)),
    gap: strategy.net - benchmark.net, stressedGap: stressed.net - stressedBenchmark.net,
  };
}

export type Comparison = ReturnType<typeof compare>;

// Descriptive filters set before viewing a segment, never a significance test.
export function screen(report: Comparison, riskLimit: number) {
  const runs = [report.strategy, report.benchmark, report.stressed, report.stressedBenchmark];
  return {
    executable: runs.every(r => !r.beyondVolume && !r.tooSmall && r.roundTrips > 0),
    mean: report.meanGap > 0,
    outperformance: report.gap > 0 && report.stressedGap > 0,
    risk: report.strategy.drawdown.maximum <= riskLimit + Number.EPSILON,
  };
}

// Nearest-rank empirical quantile. Input must be sorted in ascending order.
function percentile(sorted: number[], p: number) {
  return sorted[Math.ceil(sorted.length * p) - 1]!;
}

export function bootstrap(a: number[], b: number[], block = 5, paths = 1000, seed = 2112) {
  const n = a.length;
  if (!n || b.length !== n || !Number.isInteger(block) || block < 1 || block > n ||
      !Number.isInteger(paths) || paths < 1 || !Number.isInteger(seed) ||
      [...a, ...b].some(r => !Number.isFinite(r) || r <= -1)) throw new RangeError("invalid paired returns");
  const next = randomStream(seed);
  const endings: number[] = [];
  const drops: number[] = [];
  const differences: number[] = [];
  let below = 0;
  for (let p = 0; p < paths; p++) {
    let wealth = 1;
    let peak = 1;
    let maxDrop = 0;
    let diff = 0;
    let j = 0;
    for (let i = 0; i < n; i++) {
      if (i % block === 0) j = Math.floor(next() * n);
      const r = a[j]!;
      wealth *= 1 + r;
      peak = Math.max(peak, wealth);
      maxDrop = Math.max(maxDrop, 1 - wealth / peak);
      diff += r - b[j]!;
      j = (j + 1) % n;
    }
    if (!Number.isFinite(wealth) || wealth <= 0) throw new RangeError("bootstrap numeric range");
    if (wealth < 1 - 1e-12) below++;
    endings.push(wealth - 1);
    drops.push(maxDrop);
    differences.push(diff / n);
  }
  const ascending = (x: number, y: number) => x - y;
  endings.sort(ascending);
  drops.sort(ascending);
  differences.sort(ascending);
  return {
    paths, seed, block, below, p05: percentile(endings, 0.05), median: percentile(endings, 0.5),
    p95: percentile(endings, 0.95), drawdown95: percentile(drops, 0.95),
    gap05: percentile(differences, 0.05), gap95: percentile(differences, 0.95),
  };
}

export function ledgerCsv({ strategy, benchmark }: Comparison, bars: Bar[], start: number) {
  const columns = "date,prior_close,sma,target,open,close,end_shares,end_cash,strategy_equity,benchmark_equity,net_return,benchmark_return,drawdown,cost,open_units,closing_liquidation_units";
  const byDay = new Map<string, Fill[]>();
  for (const fill of strategy.fills) {
    const day = byDay.get(fill.date) ?? [];
    day.push(fill);
    byDay.set(fill.date, day);
  }
  return [columns, ...strategy.rows.map((row, i) => {
    const bar = bars[start + i]!;
    const fills = byDay.get(row.date) ?? [];
    const opened = fills.find(f => f.when === "open");
    const closing = fills.find(f => f.when === "close");
    return [row.date, row.previous, row.sma, Number(row.target), bar.open, bar.close, row.shares,
      row.cash, row.value, benchmark.equity[i + 1], row.change, benchmark.returns[i],
      strategy.drawdown.path[i + 1], fills.reduce((s, f) => s + f.cost, 0),
      opened ? opened.quantity * (opened.side === "buy" ? 1 : -1) : 0, closing?.quantity ?? 0].join(",");
  })].join("\n") + "\n";
}
