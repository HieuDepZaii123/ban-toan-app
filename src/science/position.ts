/**
 * Position sizing, leverage and margin for a linear (cash-settled) contract.
 *
 * Simplifications, all shown to the learner: one position, trading fees are
 * taken from the margin, liquidation takes the whole margin, and there is no
 * funding rate, insurance fund, mark price or tiered maintenance margin.
 */
export type Side = "long" | "short";
export type MarginMode = "isolated" | "cross";

export interface PositionInputs {
  wallet: number;
  /** Share of the wallet lost if the stop fills, in %. */
  riskPct: number;
  entry: number;
  /** Distance from entry to stop, in % of entry. */
  stopPct: number;
  side: Side;
  leverage: number;
  /** Maintenance margin rate, in % of position value. */
  mmrPct: number;
  /** Taker fee per side, in % of position value. */
  feePct: number;
  mode: MarginMode;
  /** Floating loss of other positions, in % of the wallet. Matters in cross only. */
  otherLossPct: number;
  /** Scenario price move from entry, in %. */
  movePct: number;
}

export const positionDefaults: PositionInputs = {
  wallet: 1000, riskPct: 1, entry: 100, stopPct: 5, side: "long", leverage: 10,
  mmrPct: 0.5, feePct: 0.05, mode: "isolated", otherLossPct: 0, movePct: 0,
};

export const leverageSteps = [1, 2, 3, 5, 10, 20, 50, 100] as const;

function check(i: PositionInputs) {
  const finite = [i.wallet, i.riskPct, i.entry, i.stopPct, i.leverage, i.mmrPct, i.feePct, i.otherLossPct, i.movePct]
    .every(Number.isFinite);
  if (!finite || (i.side !== "long" && i.side !== "short") || (i.mode !== "isolated" && i.mode !== "cross")
      || i.wallet <= 0 || i.riskPct <= 0 || i.riskPct > 100 || i.entry <= 0
      || i.stopPct <= 0 || i.stopPct >= 100 || i.leverage < 1
      || i.mmrPct < 0 || i.mmrPct >= 100 || i.feePct < 0 || i.feePct >= 10
      || i.otherLossPct < 0 || i.otherLossPct >= 100 || i.movePct <= -100) {
    throw new RangeError("Invalid position inputs");
  }
}

export interface Sizing {
  sign: 1 | -1;
  stop: number;
  /** Money lost if the stop fills, fees included. */
  risk: number;
  qty: number;
  notional: number;
  feeRate: number;
}

/** Size so that a filled stop loses exactly `risk`, counting both fees. */
export function sizePosition(i: PositionInputs): Sizing {
  check(i);
  const sign = i.side === "long" ? 1 : -1;
  const stop = i.entry * (1 - sign * i.stopPct / 100);
  const feeRate = i.feePct / 100;
  const risk = i.wallet * i.riskPct / 100;
  const qty = risk / (Math.abs(i.entry - stop) + feeRate * (i.entry + stop));
  return { sign, stop, risk, qty, notional: qty * i.entry, feeRate };
}

export interface Liquidation {
  initial: number;
  feeOpen: number;
  /** Margin backing the position: the position's own in isolated, the whole pool in cross. */
  margin: number;
  affordable: boolean;
  /** Already at or below maintenance margin when opened. */
  instant: boolean;
  /** Null when the price cannot fall far enough (long with a large margin). */
  price: number | null;
  distancePct: number | null;
  /** True when the stop is reached before the liquidation price. */
  stopSafe: boolean;
}

/**
 * Margin balance M' = margin - opening fee. Equity at price P is M' + s*Q*(P-E).
 * Liquidation when equity = mmr*Q*P:
 *   long : P = (E - M'/Q) / (1 - mmr)
 *   short: P = (E + M'/Q) / (1 + mmr)
 */
export function liquidation(i: PositionInputs, sized: Sizing, leverage: number, mode: MarginMode): Liquidation {
  const { qty, notional, sign, stop, feeRate } = sized;
  const initial = notional / leverage;
  const feeOpen = feeRate * notional;
  const pool = i.wallet * (1 - i.otherLossPct / 100);
  const margin = mode === "isolated" ? initial : pool;
  const available = mode === "isolated" ? i.wallet : pool;
  const usable = margin - feeOpen;
  const mmr = i.mmrPct / 100;
  // Allow for rounding in the fee subtraction at exact maintenance.
  const tolerance = 8 * Number.EPSILON * Math.max(margin, feeOpen, mmr * notional);
  const instant = usable <= mmr * notional + tolerance;
  let price: number | null;
  if (instant) {
    price = i.entry;
  } else if (sign === 1) {
    const raw = (i.entry - usable / qty) / (1 - mmr);
    price = usable >= notional ? null : raw;
  } else {
    price = (i.entry + usable / qty) / (1 + mmr);
  }
  const stopSafe = !instant && (price === null || (sign === 1 ? price < stop : price > stop));
  return {
    initial, feeOpen, margin, instant, price, stopSafe,
    affordable: initial <= available + 1e-9,
    distancePct: price === null ? null : Math.abs(price - i.entry) / i.entry * 100,
  };
}

export interface Scenario {
  sized: Sizing;
  liq: Liquidation;
  price: number;
  pnl: number;
  closeFee: number;
  liquidated: boolean;
  /** Account value after closing at `price`, or after liquidation. */
  accountAfter: number;
  roePct: number;
}

export function scenario(i: PositionInputs): Scenario {
  const sized = sizePosition(i);
  const liq = liquidation(i, sized, i.leverage, i.mode);
  const { sign, qty, feeRate } = sized;
  const price = i.entry * (1 + i.movePct / 100);
  const pnl = price === i.entry ? 0 : sign * qty * (price - i.entry);
  const liquidated = liq.instant || (liq.price !== null && (sign === 1 ? price <= liq.price : price >= liq.price));
  const otherLoss = i.mode === "cross" ? i.wallet * i.otherLossPct / 100 : 0;
  const closeFee = liquidated ? 0 : feeRate * qty * price;
  const accountAfter = liquidated
    ? (i.mode === "isolated" ? i.wallet - liq.margin : 0)
    : i.wallet - liq.feeOpen - closeFee + pnl - otherLoss;
  return { sized, liq, price, pnl, closeFee, liquidated, accountAfter, roePct: liquidated ? -100 : pnl / liq.initial * 100 };
}

/** The same order at several leverages: the size, and so the risk, never changes. */
export function ladder(i: PositionInputs) {
  const sized = sizePosition(i);
  return leverageSteps.map(leverage => ({
    leverage,
    isolated: liquidation(i, sized, leverage, "isolated"),
    cross: liquidation(i, sized, leverage, "cross"),
  }));
}
