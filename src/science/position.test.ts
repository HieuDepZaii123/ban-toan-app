import { expect, test } from "vitest";
import { ladder, leverageSteps, liquidation, positionDefaults, scenario, sizePosition, type PositionInputs } from "./position.ts";

const base = positionDefaults;
const make = (delta: Partial<PositionInputs>): PositionInputs => ({ ...base, ...delta });

/** Equity of the position minus maintenance margin, from first principles. */
function slack(i: PositionInputs, price: number, mode: "isolated" | "cross") {
  const s = sizePosition(i);
  const l = liquidation(i, s, i.leverage, mode);
  return l.margin - l.feeOpen + s.sign * s.qty * (price - i.entry) - i.mmrPct / 100 * s.qty * price;
}

test("a filled stop loses exactly the planned risk, fees included", () => {
  const s = sizePosition(base);
  expect(s.qty).toBeCloseTo(1.96174, 4);
  expect(s.notional).toBeCloseTo(196.174, 2);
  expect(s.stop).toBeCloseTo(95, 10);
  const loss = s.qty * (base.entry - s.stop) + s.feeRate * s.qty * (base.entry + s.stop);
  expect(loss).toBeCloseTo(10, 9);
  const short = sizePosition(make({ side: "short" }));
  expect(short.stop).toBeCloseTo(105, 10);
  expect(short.qty * (short.stop - 100) + short.feeRate * short.qty * (100 + short.stop)).toBeCloseTo(10, 9);
});

test("closed form: isolated liquidation is E(1 - 1/L + fee)/(1 - mmr) for a long", () => {
  const s = sizePosition(base);
  expect(liquidation(base, s, 10, "isolated").price).toBeCloseTo(90.5025, 3);
  expect(liquidation(base, s, 20, "isolated").price).toBeCloseTo(95.5276, 3);
  const sh = sizePosition(make({ side: "short" }));
  expect(liquidation(make({ side: "short" }), sh, 10, "isolated").price).toBeCloseTo(109.403, 3);
});

test("the liquidation price is where equity meets maintenance margin, and only there", () => {
  for (const side of ["long", "short"] as const) for (const mode of ["isolated", "cross"] as const) {
    for (const leverage of [1.5, 3, 5, 10, 25, 50]) for (const otherLossPct of [0, 30, 60]) {
      for (const mmrPct of [0.2, 0.5, 1]) {
        const i = make({ side, mode, leverage, otherLossPct, mmrPct, wallet: 500, riskPct: 2, stopPct: 3 });
        const s = sizePosition(i);
        const l = liquidation(i, s, leverage, mode);
        if (l.instant || l.price === null) continue;
        expect(Math.abs(slack(i, l.price, mode))).toBeLessThan(1e-7);
        // Toward the entry price is safe, beyond the liquidation price is not.
        const inside = l.price + s.sign * 0.01;
        const outside = l.price - s.sign * 0.01;
        expect(slack(i, inside, mode)).toBeGreaterThan(0);
        expect(slack(i, outside, mode)).toBeLessThan(0);
      }
    }
  }
});

test("leverage never changes the loss at a safe stop, only how close liquidation is", () => {
  const afterStop = new Set<string>();
  let safe = 0;
  for (const side of ["long", "short"] as const) {
    for (const leverage of leverageSteps) {
      const sized = sizePosition(make({ side }));
      const move = -sized.sign * base.stopPct;
      const run = scenario(make({ side, leverage, movePct: move }));
      if (run.liq.affordable && run.liq.stopSafe) {
        safe++;
        expect(run.liquidated).toBe(false);
        expect(run.accountAfter).toBeCloseTo(base.wallet - sized.risk, 8);
        afterStop.add(side + run.accountAfter.toFixed(8));
      }
      if (run.liq.affordable && !run.liq.stopSafe) expect(run.liquidated).toBe(true);
    }
  }
  expect(safe).toBeGreaterThan(6);
  expect(afterStop.size).toBe(2);
});

test("higher leverage moves liquidation toward the entry price", () => {
  for (const side of ["long", "short"] as const) {
    const rows = ladder(make({ side })).filter(row => row.isolated.price !== null);
    for (let k = 1; k < rows.length; k++) {
      expect(rows[k]!.isolated.distancePct!).toBeLessThan(rows[k - 1]!.isolated.distancePct!);
      expect(rows[k]!.isolated.initial).toBeLessThan(rows[k - 1]!.isolated.initial);
    }
  }
});

test("cross reaches farther than isolated, and other losses shrink the cross cushion", () => {
  const i = make({ leverage: 20, wallet: 300, riskPct: 2, stopPct: 2 });
  const s = sizePosition(i);
  const iso = liquidation(i, s, 20, "isolated");
  const cross = liquidation(i, s, 20, "cross");
  expect(iso.affordable && cross.affordable).toBe(true);
  expect(cross.price === null || cross.price < iso.price!).toBe(true);
  const strained = liquidation(make({ leverage: 20, wallet: 300, riskPct: 2, stopPct: 2, otherLossPct: 80 }), s, 20, "cross");
  expect(strained.price!).toBeGreaterThan(cross.price ?? 0);
  // The isolated figure ignores other positions entirely.
  expect(liquidation(make({ leverage: 20, wallet: 300, riskPct: 2, stopPct: 2, otherLossPct: 80 }), s, 20, "isolated").price).toBeCloseTo(iso.price!, 12);
});

test("a long with plenty of margin cannot be liquidated at a positive price", () => {
  const i = make({ mode: "cross" });
  const l = liquidation(i, sizePosition(i), 10, "cross");
  expect(l).toMatchObject({ price: null, distancePct: null, stopSafe: true });
});

test("margin that cannot cover the maintenance requirement liquidates at once", () => {
  const i = make({ mmrPct: 6, leverage: 20 });
  const l = liquidation(i, sizePosition(i), 20, "isolated");
  expect(l.instant).toBe(true);
  expect(l.stopSafe).toBe(false);
  expect(scenario(i)).toMatchObject({ liquidated: true, roePct: -100 });
});

test("affordability follows the margin, not the risk", () => {
  const i = make({ riskPct: 5, stopPct: 0.5, leverage: 5 });
  const l = liquidation(i, sizePosition(i), 5, "isolated");
  expect(l.initial).toBeGreaterThan(i.wallet);
  expect(l.affordable).toBe(false);
  expect(liquidation(i, sizePosition(i), 10, "isolated").affordable).toBe(true);
});

test("scenario accounts: liquidated isolated keeps the rest, liquidated cross keeps nothing", () => {
  const down = make({ leverage: 50, movePct: -10 });
  const iso = scenario(down);
  expect(iso.liquidated).toBe(true);
  expect(iso.accountAfter).toBeCloseTo(base.wallet - iso.liq.initial, 9);
  const drained = { ...down, mode: "cross" as const, wallet: 300, riskPct: 2, stopPct: 2, otherLossPct: 95 };
  expect(scenario(drained)).toMatchObject({ liquidated: true, accountAfter: 0 });
  // With no other losses, the same fall leaves the cross account standing.
  expect(scenario({ ...drained, otherLossPct: 0 }).liquidated).toBe(false);
  const up = scenario(make({ movePct: 10 }));
  expect(up.liquidated).toBe(false);
  expect(up.pnl).toBeCloseTo(up.sized.qty * 10, 9);
  expect(up.accountAfter).toBeCloseTo(1000 - up.liq.feeOpen - up.closeFee + up.pnl, 9);
});

test("invalid inputs are rejected instead of producing numbers", () => {
  for (const bad of [{ wallet: 0 }, { riskPct: 0 }, { stopPct: 100 }, { stopPct: 0 }, { leverage: 0.5 }, { entry: -1 },
    { mmrPct: 100 }, { feePct: Number.NaN }, { otherLossPct: 100 }, { movePct: -100 }, { side: "flat" as "long" }]) {
    expect(() => sizePosition(make(bad))).toThrow(RangeError);
  }
});
test("exact maintenance at entry liquidates even if the next price is favorable", () => {
  const i = make({ wallet: 100, feePct: 0.1, mmrPct: 1.9, leverage: 50, movePct: 1 });
  expect(scenario(i).liq.instant).toBe(true);
  expect(scenario(i).liquidated).toBe(true);
  expect(scenario({ ...i, feePct: 0.09 }).liq.instant).toBe(false);
});
