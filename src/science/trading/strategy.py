"""Paper backtest. Python 3.10+, standard library only. No broker or network.
python strategy.py prices.csv          # development + validation
python strategy.py prices.csv --test   # open holdout AFTER freezing the rules

Use a single instrument, chronological daily bars, the same price basis and
validated corporate actions. Currency is the input price currency. No interest,
leverage, partial fills or separate dividends. All fees are basis points per side.
"""
import csv
import json
import math
import re
import sys
from datetime import date
from statistics import mean, stdev

# The web lab substitutes the selected parameters here.
CAPITAL, WINDOW, RULE, FEE_BP, DRAG_BP, BLOCK, MAX_DD = 10000, 10, "trend", 5, 5, 5, 0.12
SEED, PATHS = 2112, 1000
FIELDS = ["date", "open", "high", "low", "close", "volume"]


def load_bars(path):
    rows = []
    with open(path, encoding="utf-8-sig", newline="") as source:
        reader = csv.reader(source)
        if next(reader, []) != FIELDS:
            raise ValueError(",".join(FIELDS))
        for line, fields in enumerate(reader, 2):
            fields = [s.strip() for s in fields]
            if len(fields) != 6:
                raise ValueError(f"Expect six columns at line {line}")
            day, *prices, volume = fields
            if date.fromisoformat(day).isoformat() != day or (rows and day <= rows[-1][0]):
                raise ValueError(f"Check date or duplicate at line {line}")
            if not all(re.fullmatch(r"[0-9]+(?:\.[0-9]{1,6})?", p) and 0.01 <= float(p) <= 1e8 for p in prices):
                raise ValueError(f"Check prices at line {line}")
            opening, high, low, close = map(float, prices)
            if not low <= min(opening, close) <= max(opening, close) <= high:
                raise ValueError(f"Impossible candle at line {line}")
            if not re.fullmatch(r"[0-9]+", volume) or not 0 < int(volume) < 2**53:
                raise ValueError(f"Check volume at line {line}")
            rows.append((day, opening, close, int(volume)))
    if not 120 <= len(rows) <= 3000:
        raise ValueError("Expected 120 to 3000 sessions")
    return rows


def simulate(rows, start, end, hold=False, multiplier=1):
    cash, quantity, total_cost, trades = float(CAPITAL), 0, 0.0, 0
    rate = multiplier * (FEE_BP + DRAG_BP) / 10000
    equity, returns = [cash], []
    too_small, beyond_volume = 0, 0
    for i in range(start, end):
        day, opening, close, volume = rows[i]
        traded = 0
        # Only completed bars are available at this open. Compare in millionths.
        history = [round(r[2] * 1_000_000) for r in rows[i-WINDOW:i]]
        delta = history[-1] * WINDOW - sum(history)
        target = hold or (delta > 0 if RULE == "trend" else delta < 0)
        if target and not quantity:
            affordable = cash / (opening * (1 + rate))
            quantity = math.floor(affordable + 2 * sys.float_info.epsilon * affordable)
            traded += quantity
            if quantity == 0:
                too_small += 1
            amount = quantity * opening
            total_cost += amount * rate
            cash -= amount + amount * rate
            if cash < 0 and -cash <= 8 * sys.float_info.epsilon * amount:
                cash = 0.0
        # Sell at the next open on exit, or at the predeclared final close.
        if quantity and (not target or i == end-1):
            traded += quantity
            amount = quantity * (opening if not target else close)
            total_cost += amount * rate
            cash += amount - amount * rate
            quantity = 0
            trades += 1
        if traded > volume:
            beyond_volume += 1
        value = cash + quantity * close
        if cash < 0 or not 0 < value <= 1e13:
            raise ValueError(f"Check units at {day}")
        returns.append(value / equity[-1] - 1)
        equity.append(value)
    peak, mdd = equity[0], 0.0
    for value in equity:
        peak = max(peak, value)
        mdd = max(mdd, 1 - value / peak)
    # Per-session sample Sharpe. Cash and risk-free returns are set to zero.
    sd = stdev(returns) if len(returns) >= 2 else 0.0
    ratio = mean(returns) / sd if sd > 8 * sys.float_info.epsilon * max(1, abs(mean(returns))) else None
    return dict(final=cash, net=cash/CAPITAL-1, costs=total_cost, roundTrips=trades,
                mdd=mdd, sharpe=ratio, returns=returns, equity=equity,
                tooSmall=too_small, beyondVolume=beyond_volume)


def resample(a, b):
    # Resample matched daily pairs in circular blocks, not isolated trade winners.
    n, state = len(a), SEED
    endings, gaps, drawdowns = [], [], []
    for _ in range(PATHS):
        wealth, peak, mdd, gap = 1.0, 1.0, 0.0, 0.0
        for i in range(n):
            if i % BLOCK == 0:
                state = (1664525 * state + 1013904223) % 2**32
                j = (state * n) // 2**32
            wealth *= 1 + a[j]
            peak = max(peak, wealth)
            mdd = max(mdd, 1 - wealth / peak)
            gap += a[j] - b[j]
            j = (j + 1) % n
        if not math.isfinite(wealth) or wealth <= 0:
            raise ValueError("Path exceeds numeric range")
        endings.append(wealth - 1)
        gaps.append(gap / n)
        drawdowns.append(mdd)

    def quantile(values, p):
        return sorted(values)[math.ceil(len(values) * p) - 1]

    return dict(paths=PATHS, seed=SEED, block=BLOCK, below=sum(x < -1e-12 for x in endings),
                p05=quantile(endings, .05), median=quantile(endings, .50), p95=quantile(endings, .95),
                drawdown95=quantile(drawdowns, .95), gap05=quantile(gaps, .05), gap95=quantile(gaps, .95))


def run(rows, include_test=False, save_csv=False):
    if RULE not in ("trend", "reversal") or WINDOW not in (5, 10, 20) or BLOCK not in (1, 5, 10):
        raise ValueError("Check RULE, WINDOW or BLOCK")
    if not (0 < CAPITAL <= 1_000_000 and 0 <= FEE_BP <= 100 and 0 <= DRAG_BP <= 100 and 0 <= MAX_DD <= 1):
        raise ValueError("Check capital and per-side costs")
    n = len(rows) - 20
    cuts = [20, 20 + 3*n//5, 20 + 4*n//5, len(rows)]
    report = {}
    for i, name in enumerate(["development", "validation", "test"]):
        if name == "test" and not include_test:
            break
        start, end = cuts[i:i+2]
        a = simulate(rows, start, end)
        b = simulate(rows, start, end, hold=True)
        stress = simulate(rows, start, end, multiplier=2)
        base = simulate(rows, start, end, hold=True, multiplier=2)
        if save_csv:
            # Use a new file so a previous research log is never overwritten.
            with open(f"equity-{name}.csv", "x", encoding="utf-8", newline="") as out:
                writer = csv.writer(out)
                writer.writerow(["date", "strategy", "benchmark", "drawdown", "net_return"])
                writer.writerow(["initial", CAPITAL, CAPITAL, 0, ""])
                peak = CAPITAL
                for k in range(end-start):
                    value = a["equity"][k+1]
                    peak = max(peak, value)
                    writer.writerow([rows[start+k][0], value, b["equity"][k+1], 1-value/peak, a["returns"][k]])
        sim = resample(a["returns"], b["returns"])
        gap = mean(x-y for x, y in zip(a["returns"], b["returns"]))
        for metrics in (a, b):
            del metrics["equity"], metrics["returns"]
        # Descriptive filters, not a statistical test of an edge.
        checks = dict(executable=all(r["roundTrips"] > 0 and not r["tooSmall"] and not r["beyondVolume"]
                                     for r in (a, b, stress, base)),
                      mean=gap > 0, outperformance=a["net"] > b["net"] and stress["net"] > base["net"],
                      risk=a["mdd"] <= MAX_DD + sys.float_info.epsilon)
        report[name] = dict(strategy=a, benchmark=b, meanGap=gap, gap=a["net"]-b["net"],
                            stressedGap=stress["net"]-base["net"], bootstrap=sim, riskLimit=MAX_DD, checks=checks)
    return report


if __name__ == "__main__":
    # Optional --csv exports the equity and drawdown series for a spreadsheet.
    path = next((s for s in sys.argv[1:] if not s.startswith("--")), "prices.csv")
    result = run(load_bars(path), "--test" in sys.argv, "--csv" in sys.argv)
    print(json.dumps(result, indent=2, allow_nan=False))
