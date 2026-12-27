import { useState } from "react";
import type { Comparison } from "./backtest.ts";
import type { Tr } from "./reading.ts";

export function EquityChart({ report, t, locale }: { report: Comparison; t: Tr; locale: string }) {
  const { strategy, benchmark } = report;
  const count = strategy.rows.length;
  const [cursor, setCursor] = useState<number | null>(null);
  const point = Math.min(cursor ?? (strategy.drawdown.trough || count), count);
  const numbers = (v: number) => v.toLocaleString(locale, { maximumFractionDigits: 2 });
  const percent = (v: number) => numbers(100 * v) + "%";
  const valueAt = (pos: number) => pos === 0 ? t("Ban đầu", "Start") : strategy.rows[pos - 1]!.date;
  const min = Math.min(...strategy.equity, ...benchmark.equity);
  const max = Math.max(...strategy.equity, ...benchmark.equity);
  const room = Math.max((max - min) * 0.07, max * 0.001);
  const height = max - min + 2 * room;
  const x = (i: number) => 4 + 692 * i / count;
  const y = (v: number) => 8 + 160 * (max + room - v) / height;
  const yLoss = (v: number) => 186 + 55 * v / (strategy.drawdown.maximum || 1);
  const points = (values: number[], scale: (v: number) => number) =>
    values.map((v, i) => x(i).toFixed(2) + "," + scale(v).toFixed(2)).join(" ");
  const title = t("Vốn chiến lược và mua giữ, bên dưới là mức giảm từ đỉnh của chiến lược", "Strategy and buy-and-hold equity with strategy drawdown below");
  return <figure className="trade-chart">
    <figcaption>
      <span>{t("Đường vốn", "Equity")}</span>
      <span className="trade-key">{t("Chiến lược", "Strategy")}</span>
      <span className="trade-key trade-key-alt">{t("Mua và giữ", "Buy and hold")}</span>
    </figcaption>
    <div className="trade-plot">
      <div aria-hidden="true" className="trade-axis">
        <span>{numbers(max)}</span><span>{numbers(min)}</span>
        <span>0%</span><span>{percent(strategy.drawdown.maximum)}</span>
      </div>
      <svg viewBox="0 0 700 248" preserveAspectRatio="none" role="img" aria-label={title}
        onClick={event => {
          const box = event.currentTarget.getBoundingClientRect();
          if (box.width > 0) setCursor(Math.min(count, Math.max(0, Math.round(((event.clientX - box.left) / box.width * 700 - 4) / 692 * count))));
        }}>
        <title>{title}</title>
        {[0, 0.25, 0.5, 0.75, 1].map(p => <line key={p} x1={x(p * count)} x2={x(p * count)} y1="7" y2="241" className="trade-gridline" />)}
        {[y(max), y(min), 186, 241].map((h, i) => <line key={i} x1="4" x2="696" y1={h} y2={h} className="trade-gridline" />)}
        <line x1="4" x2="696" y1={y(strategy.equity[0]!)} y2={y(strategy.equity[0]!)} className="trade-startline" />
        <polygon points={"4,186 " + points(strategy.drawdown.path, yLoss) + " 696,186"} className="trade-drop" />
        <polyline points={points(strategy.drawdown.path, yLoss)} className="trade-line trade-line-loss" />
        <polyline points={points(benchmark.equity, y)} className="trade-line trade-line-alt" />
        <polyline points={points(strategy.equity, y)} className="trade-line" />
        <line x1={x(point)} x2={x(point)} y1="6" y2="241" className="trade-marker" />
        <circle cx={x(point)} cy={y(strategy.equity[point]!)} r="4" className="trade-dot" />
        <circle cx={x(point)} cy={yLoss(strategy.drawdown.path[point]!)} r="4" className="trade-dot trade-dot-loss" />
      </svg>
    </div>
    <div className="trade-spread"><span>{t("Mức giảm từ đỉnh", "Drawdown")} ↓</span><span>{valueAt(1)} → {valueAt(count)}</span></div>
    <label className="trade-cursor">{t("Kéo để đọc một phiên", "Inspect a session")} · {valueAt(point)}
      <input type="range" min={0} max={count} value={point} aria-valuetext={valueAt(point)} onChange={e => setCursor(e.currentTarget.valueAsNumber)} />
    </label>
    <output>{t("Chiến lược", "Strategy")} <b>{numbers(strategy.equity[point]!)}</b> · {t("Mua và giữ", "Buy and hold")} <b>{numbers(benchmark.equity[point]!)}</b> · {t("Giảm", "Drawdown")} <b>{percent(strategy.drawdown.path[point]!)}</b></output>
    {strategy.drawdown.maximum > 0 && <p className="trade-fine">
      {t("Đỉnh", "Peak")} {valueAt(strategy.drawdown.peak)} → {t("đáy", "trough")} {valueAt(strategy.drawdown.trough)} · {strategy.drawdown.recovery < 0
        ? t("Chưa hồi đỉnh trong đoạn này.", "Not recovered in this segment.")
        : t("Hồi đỉnh", "Recovered") + " " + valueAt(strategy.drawdown.recovery)}
    </p>}
  </figure>;
}
