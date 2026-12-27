import { useEffect, useId, useRef, useState } from "react";
import type { InterfaceLanguage } from "../../ui/interfaceLanguage.ts";
import type { Translate } from "./copy.ts";
import type { Report } from "./reports.ts";

const lineStyles = [
  { color: "var(--accent)", dash: undefined },
  { color: "var(--clay)", dash: "9 5" },
  { color: "var(--ink-soft)", dash: "2 4" },
] as const;

export function Timeline({ plot, locale, t }: { plot: Report["plot"]; locale: InterfaceLanguage; t: Translate }) {
  const id = useId();
  const figure = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(496);
  // Match drawing units to CSS pixels so phone screens keep readable axes.
  useEffect(() => {
    const element = figure.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([box]) => {
      if (box && box.contentRect.width > 0) setWidth(Math.round(box.contentRect.width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const [cursor, setCursor] = useState<number>();
  const { lines, start, title } = plot;
  const size = lines[0]![1].length;
  const last = start + size - 1;
  const period = Math.min(cursor ?? (start === 1 ? start : last), last);
  const index = period - start;
  const unit = t(title === "projectGraph" ? "year" : "month");
  const all = lines.flatMap(([, values]) => values);
  const lo = Math.min(...all), hi = Math.max(...all);
  // Payment curves can differ very little. Label the actual vertical range.
  const nearlyFlat = hi - lo <= Math.max(Math.abs(lo), Math.abs(hi)) * 0.01;
  const min = nearlyFlat ? Math.min(0, lo) : lo;
  const max = hi === 0 && lo === 0 ? 1 : nearlyFlat ? Math.max(0, hi) : hi;
  const y = (value: number) => 165 - 150 * (value - min) / (max - min);
  const axis = (v: number) => v.toLocaleString(locale, {
    useGrouping: false, maximumSignificantDigits: 4, notation: Math.abs(v) > 9999 || (v !== 0 && Math.abs(v) < 0.01) ? "scientific" : "standard",
  });
  const amount = (v: number) => v.toLocaleString(locale,
    v !== 0 && Math.abs(v) < 0.001 ? { maximumSignificantDigits: 3 } : { maximumFractionDigits: 3 });
  const ticks = min < 0 && max > 0
    ? [min, 0, max].filter(v => v === 0 || Math.abs(y(v) - y(0)) > 17)
    : [min, (min + max) / 2, max];
  const left = 11 + 8 * Math.max(...ticks.map(tick => axis(tick).length));
  const right = width - 17;
  const x = (i: number) => left + (right - left) * (size === 1 ? 0.5 : i / (size - 1));
  const periods = size <= 6 ? Array.from({ length: size }, (_, i) => i)
    : [0, Math.round((size - 1) / 3), Math.round(2 * (size - 1) / 3), size - 1];
  const values = lines.map(([key, data]) => [t(key), amount(data[index]!)] as const);
  const summary = unit + " " + period + ". " + values.map(([key, value]) => key + " " + value).join(", ");
  return (
    <figure ref={figure} className="af-time">
      <figcaption id={id}>{t(title)}</figcaption>
      <svg role="img" viewBox={"0 0 " + width + " 194"} aria-label={t(title) + ". " + t("unit") + ". " + summary}>
        {ticks.map(tick => <g key={tick}>
          <line x1={left} y1={y(tick)} x2={right} y2={y(tick)} stroke={tick === 0 ? "var(--muted)" : "var(--line)"} />
          <text x={left - 8} y={y(tick) + 5} textAnchor="end">{axis(tick)}</text>
        </g>)}
        {periods.map(i => <g key={i}>
          <line x1={x(i)} y1="15" x2={x(i)} y2="165" stroke="var(--line)" strokeDasharray="3 4" />
          <text x={x(i)} y="188" textAnchor="middle">{i + start}</text>
        </g>)}
        <line x1={x(index)} y1="11" x2={x(index)} y2="168" stroke="currentColor" strokeWidth="1.5" />
        {lines.map(([key, data], i) => {
          const { color, dash } = lineStyles[i]!;
          return <g key={key} stroke={color}>
            <polyline points={data.map((v, k) => x(k) + "," + y(v)).join(" ")} strokeWidth="2.7" strokeDasharray={dash}
              strokeLinejoin="round" fill="none" vectorEffect="non-scaling-stroke" />
            <circle cx={x(index)} cy={y(data[index]!)} r={7 - i * 2} fill="var(--sheet)" strokeWidth="2.5" />
          </g>;
        })}
      </svg>
      <div className="af-scrub">
        <strong>{unit} {period}</strong>
        {size > 1 && <input type="range" min={start} max={last} step="1" value={period} aria-label={unit}
          aria-describedby={id} aria-valuetext={summary}
          onChange={e => setCursor(Number(e.currentTarget.value))} />}
      </div>
      <dl className="af-values">
        {values.map(([key, value], i) =>
          <div key={key}><dt><i aria-hidden="true" style={{ borderColor: lineStyles[i]!.color }} />{key}</dt><dd>{value}</dd></div>)}
      </dl>
    </figure>
  );
}
