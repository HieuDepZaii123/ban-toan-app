import { describe, expect, test } from "vitest";
import { orderFlow, previewOrder, type Ticket } from "./book.ts";
import { demoBars, parseSeries, serializeBars, splitSeries, type Bar } from "./series.ts";
import { bootstrap, compare, defaults, drawdowns, ledgerCsv, screen, sharpe, simulate } from "./backtest.ts";

const ticket: Ticket = { side: "buy", quantity: 70, kind: "limit", limit: 100.1, duration: "day", stop: 102 };
const sample = demoBars();

describe("Paper exchange", () => {
  test("resting orders and initiated trades are distinct", () => {
    const flow = orderFlow("calm");
    expect(flow.imbalance).toBe(0);
    expect(flow.spread).toBeCloseTo(0.2);
    expect(flow.trades.map(t => t.cvd)).toEqual([30, -20, -10]);
    expect(orderFlow("drop").cvd).toBe(-50);
  });
  test("depth, limit and time-in-force control partial fills", () => {
    expect(previewOrder("calm", ticket)).toMatchObject({ filled: 30, working: 40, cancelled: 0, shares: 150 });
    expect(previewOrder("calm", { ...ticket, duration: "ioc" })).toMatchObject({ filled: 30, working: 0, cancelled: 40 });
    expect(previewOrder("calm", { ...ticket, duration: "fok" })).toMatchObject({ filled: 0, cancelled: 70, cash: 20000, average: null });
    const market = previewOrder("calm", { ...ticket, kind: "market" });
    expect(market.fills).toEqual([{ price: 100.1, size: 30 }, { price: 100.2, size: 40 }]);
    expect(market.average).toBeCloseTo(7011 / 70);
    expect(market.cash).toBeCloseTo(20000 - 7011 - 7.011);
  });
  test("a stop can trigger across a gap without filling a limit", () => {
    const sell = { ...ticket, side: "sell", kind: "stopLimit", stop: 98, limit: 97 } as const;
    expect(previewOrder("calm", sell)).toMatchObject({ awaitingTrigger: true, working: 70 });
    expect(previewOrder("drop", sell)).toMatchObject({ awaitingTrigger: false, working: 70, filled: 0 });
    expect(previewOrder("drop", { ...sell, kind: "stop" })).toMatchObject({ filled: 45, cancelled: 25, shares: 75 });
    expect(previewOrder("rally", { ...ticket, kind: "stop", quantity: 5 })).toMatchObject({ filled: 5, average: 106.3 });
  });
  test("invalid size, price step, stop, leverage and short sales are rejected", () => {
    expect(previewOrder("calm", { ...ticket, quantity: 0.5 }).error).toBe("quantity");
    expect(previewOrder("calm", { ...ticket, limit: 100.01 }).error).toBe("price");
    expect(previewOrder("calm", { ...ticket, kind: "stop", stop: 100 }).error).toBe("stop");
    expect(previewOrder("calm", { ...ticket, quantity: 200 }).error).toBe("cash");
    expect(previewOrder("calm", { ...ticket, side: "sell", quantity: 121 }).error).toBe("shares");
  });
});

describe("Input and time boundaries", () => {
  test("CSV round trip, deterministic samples and calendar split", () => {
    expect(parseSeries("\uFEFF" + serializeBars(demoBars()).replaceAll("\n", "\r\n"))).toEqual({ bars: sample });
    expect(splitSeries(380)).toEqual({ development: { start: 20, end: 236 }, validation: { start: 236, end: 308 }, test: { start: 308, end: 380 } });
    expect(() => splitSeries(119)).toThrow();
    expect(() => splitSeries(3001)).toThrow();
    expect(parseSeries(serializeBars(sample.slice(0, 119)))).toEqual({ issue: "count" });
    expect(parseSeries("a".repeat(500001))).toEqual({ issue: "size" });
  });
  test("bad records are located rather than sorted or silently dropped", () => {
    const bad = (changes: Partial<Bar>) => parseSeries(serializeBars([sample[0]!, { ...sample[1]!, ...changes }, ...sample.slice(2)]));
    expect(bad({ date: sample[0]!.date })).toEqual({ issue: "sequence", line: 3 });
    expect(bad({ date: "2024-02-30" })).toEqual({ issue: "date", line: 3 });
    expect(bad({ date: "0000-01-01" })).toEqual({ issue: "date", line: 3 });
    expect(bad({ high: 1 })).toEqual({ issue: "prices", line: 3 });
    expect(bad({ low: 0 })).toEqual({ issue: "prices", line: 3 });
    expect(bad({ volume: 0 })).toEqual({ issue: "volume", line: 3 });
  });
  test("altering current close or future data cannot affect entry at today's open", () => {
    const period = splitSeries(sample.length).development;
    const before = simulate(sample, period, defaults);
    const changed = sample.map((b,i) => i < 50 ? b : { ...b, close: 150, high: 200 });
    const after = simulate(changed, period, defaults);
    expect(after.rows.slice(0, 30)).toEqual(before.rows.slice(0, 30));
    expect(after.rows[30]!.target).toBe(before.rows[30]!.target);
    expect(after.rows[30]!.shares).toBe(before.rows[30]!.shares);
    expect(simulate(sample.slice(0, period.end), period, defaults)).toEqual(before);
  });
});

describe("Backtest, risk and sampling", () => {
  const bars = [9, 11, 12].map((close, i) => ({ ...sample[i]!, close, open: 10, high: 12, low: 9, volume: 15 }));
  const one = { start: 2, end: 3 };
  const rules = { ...defaults, window: 2, capital: 101, feeBp: 50, frictionBp: 50 };
  test("buy next open, pay costs on both sides, liquidate, check cumulative volume", () => {
    const r = compare(bars, one, rules);
    expect(r.strategy.fills.map(f => [f.when, f.price, f.quantity])).toEqual([["open", 10, 10], ["close", 12, 10]]);
    expect(r.strategy.final).toBeCloseTo(118.8);
    expect(r.strategy.costs).toBeCloseTo(2.2);
    expect(r.strategy.beyondVolume).toBe(1);
    expect(r.stressed.fills[0]?.quantity).toBe(9);
    expect(r.strategy.sharpe).toBeNull();
    expect(r.meanGap).toBe(0);
    expect(screen(r, .12)).toEqual({ executable: false, mean: false, outperformance: false, risk: true });
    expect(ledgerCsv(r, bars, 2).trim().split("\n")[1]).toMatch(/,10,10$/);
  });
  test("a tie is flat even on a decimal series, and cash cannot be borrowed", () => {
    const flat = sample.map(b => ({ ...b, open: 100.1, close: 100.1 }));
    for (const side of ["trend", "reversal"] as const) {
      const r = simulate(flat, splitSeries(flat.length).test, { ...defaults, side });
      expect(r.fills).toHaveLength(0);
      expect(r.net).toBe(0);
      expect(r.sharpe).toBeNull();
    }
    expect(simulate(bars, one, { ...rules, capital: 10 })).toMatchObject({ tooSmall: 1, final: 10 });
    expect(() => simulate(bars, one, defaults)).toThrow();
  });
  test("MDD is peak to later trough and Sharpe uses sample deviation", () => {
    expect(drawdowns([100, 120, 90, 110, 120])).toMatchObject({ maximum: 0.25, peak: 1, trough: 2, recovery: 4 });
    expect(drawdowns([100, 80, 90]).recovery).toBe(-1);
    expect(drawdowns([100, 101]).maximum).toBe(0);
    expect(() => drawdowns([0])).toThrow();
    expect(sharpe([0, .01, .02])).toBeCloseTo(1);
    expect(sharpe([.02, .02, .02])).toBeNull();
  });
  test("circular sampling keeps pairs, block order and a reproducible seed", () => {
    const a = [.1, -.1, 0];
    const mc = bootstrap(a, a, 3);
    expect(mc).toEqual(bootstrap(a, a, 3));
    expect(mc).toMatchObject({ paths: 1000, below: 1000, gap05: 0, gap95: 0, seed: 2112 });
    expect(mc.p05).toBeCloseTo(-.01);
    expect(mc.p95).toBeCloseTo(-.01);
    expect(mc.drawdown95).toBeCloseTo(.1);
    expect(() => bootstrap(a, [], 1)).toThrow();
    expect(() => bootstrap(a, a, 4)).toThrow();
    expect(() => bootstrap([-1], [0], 1)).toThrow();
  });
  test("outperformance at normal costs alone does not pass the predeclared screen", () => {
    const r = compare(sample, splitSeries(sample.length).development, defaults);
    expect(r.gap).toBeGreaterThan(0);
    expect(r.stressedGap).toBeLessThan(0);
    expect(screen(r, .12)).toEqual({ executable: true, mean: true, outperformance: false, risk: true });
    expect(screen(r, .05).risk).toBe(false);
  });
});
