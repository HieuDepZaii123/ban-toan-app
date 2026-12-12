import { decimalComma, fmt } from "../lib/format.ts";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { fiveNumber, histogramBins } from "./thongKeStats.ts";

const W = 320;
const H = 156;
const PAD = 26;

function mean(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function extent(values: readonly number[]): { min: number; max: number } {
  return values.reduce(
    (range, value) => ({ min: Math.min(range.min, value), max: Math.max(range.max, value) }),
    { min: Number.POSITIVE_INFINITY, max: Number.NEGATIVE_INFINITY },
  );
}

function xScale(value: number, min: number, max: number, left = PAD, right = W - PAD): number {
  return left + ((value - min) / (max - min || 1)) * (right - left);
}

/** Các mô hình SVG nhẹ, không cần canvas; test được và đọc được bằng trình đọc màn hình. */
export function DotPlot({ values }: { values: readonly number[] }) {
  const lang = useLang();
  if (values.length === 0) return null;
  const { min, max } = extent(values);
  const center = mean(values);
  const title = t(lang, "Dot plot, đường trung bình và độ lệch", "Dot plot, mean line, and deviations");
  return (
    <svg className="thong-ke-model" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
      <title>{title}</title>
      <line x1={PAD} y1={H - 34} x2={W - PAD} y2={H - 34} className="model-axis" />
      <line x1={xScale(center, min, max)} y1={30} x2={xScale(center, min, max)} y2={H - 28} className="model-mean" />
      {values.map((value, index) => {
        const x = xScale(value, min, max);
        const y = 38 + (index % 4) * 13;
        return (
          <g key={`${value}-${index}`}>
            <line x1={x} y1={y} x2={xScale(center, min, max)} y2={y} className="model-deviation" />
            <circle cx={x} cy={y} r={5} className={index % 2 === 0 ? "model-point-a" : "model-point-b"} />
          </g>
        );
      })}
      <text x={PAD} y={H - 12} className="model-label">{fmt(min, 1)}</text>
      <text x={W - PAD} y={H - 12} textAnchor="end" className="model-label">{fmt(max, 1)}</text>
      <text x={xScale(center, min, max)} y={22} textAnchor="middle" className="model-label">
        {t(lang, "trung bình", "mean")} {fmt(center, 2)}
      </text>
    </svg>
  );
}

export function Histogram({ values }: { values: readonly number[] }) {
  const lang = useLang();
  const bins = histogramBins(values);
  if (bins.length === 0) return null;
  const maxCount = Math.max(...bins.map((bin) => bin.count));
  const left = PAD + 8;
  const right = W - PAD;
  const top = 24;
  const base = H - 36;
  const barWidth = (right - left) / bins.length;
  const constant = bins.length === 1 && values.every(value => value === values[0]);
  const ticks = constant ? [values[0]!] : [bins[0]!.start, ...bins.map(bin => bin.end)];
  const binWidth = bins[0]!.end - bins[0]!.start;
  const labelDigits = Math.min(6, Math.max(1, Math.ceil(-Math.log10(binWidth))));
  const decimal = new Intl.NumberFormat(lang, { maximumFractionDigits: labelDigits, useGrouping: false });
  const scientific = new Intl.NumberFormat(lang, { notation: "scientific", maximumSignificantDigits: 3 });
  const formatTick = (value: number) => value !== 0 && (Math.abs(value) < 1e-6 || Math.abs(value) >= 1e6)
    ? scientific.format(value)
    : decimal.format(value);
  const absoluteLabels = ticks.map(formatTick);
  const offset = new Set(absoluteLabels).size < ticks.length ? ticks[0]! : null;
  const labels = offset === null ? absoluteLabels : ticks.map(value => formatTick(value - offset));
  const title = t(lang, "Histogram tần số", "Frequency histogram");
  return (
    <svg className="thong-ke-model" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
      <title>{title}</title>
      {bins.map((bin, index) => {
        const height = (bin.count / maxCount) * (base - top);
        return (
          <g key={index}>
            <rect x={left + index * barWidth} y={base - height} width={Math.max(0, barWidth - 2)} height={height} className="model-bar" />
            <text x={left + index * barWidth + barWidth / 2} y={base - height - 4} textAnchor="middle" className="model-label">{bin.count}</text>
          </g>
        );
      })}
      <line x1={left} y1={base} x2={right} y2={base} className="model-axis" />
      <text x={PAD} y={16} className="model-label">{t(lang, "tần số", "frequency")}</text>
      <g aria-label={t(lang, "Trục giá trị", "Value axis")}>
        {labels.map((label, index) => (
          <text key={index} x={constant ? (left + right) / 2 : left + index * barWidth} y={H - 14}
            textAnchor={index === labels.length - 1 && !constant ? "end" : "middle"} className="model-label">
            {label}
          </text>
        ))}
        {offset !== null ? (
          <text x={right} y={16} textAnchor="end" className="model-label">
            {offset < 0 ? "x + " : "x − "}{decimalComma(Math.abs(offset), lang)}
          </text>
        ) : null}
      </g>
    </svg>
  );
}

export function BoxPlot({ values }: { values: readonly number[] }) {
  const lang = useLang();
  if (values.length === 0) return null;
  const summary = fiveNumber(values);
  const left = PAD;
  const right = W - PAD;
  const scale = (value: number) => xScale(value, summary.min, summary.max, left + 4, right - 4);
  const y = 68;
  const boxY = 46;
  const boxH = 44;
  const title = t(lang, "Box-and-whisker, năm số tóm tắt", "Box-and-whisker, five-number summary");
  return (
    <svg className="thong-ke-model" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
      <title>{title}</title>
      <line x1={scale(summary.min)} y1={y} x2={scale(summary.q1)} y2={y} className="model-axis" />
      <line x1={scale(summary.q3)} y1={y} x2={scale(summary.max)} y2={y} className="model-axis" />
      <line x1={scale(summary.min)} y1={boxY} x2={scale(summary.min)} y2={boxY + boxH} className="model-axis" />
      <line x1={scale(summary.max)} y1={boxY} x2={scale(summary.max)} y2={boxY + boxH} className="model-axis" />
      <rect x={scale(summary.q1)} y={boxY} width={Math.max(1, scale(summary.q3) - scale(summary.q1))} height={boxH} className="model-box" />
      <line x1={scale(summary.median)} y1={boxY} x2={scale(summary.median)} y2={boxY + boxH} className="model-median" />
      <text x={left} y={H - 16} className="model-label">min {fmt(summary.min, 1)}</text>
      <text x={W / 2} y={H - 16} textAnchor="middle" className="model-label">Q1 {fmt(summary.q1, 1)} · {t(lang, "trung vị", "median")} {fmt(summary.median, 1)} · Q3 {fmt(summary.q3, 1)}</text>
      <text x={right} y={H - 16} textAnchor="end" className="model-label">max {fmt(summary.max, 1)}</text>
    </svg>
  );
}

export function ScatterPlot({ xs, ys }: { xs: readonly number[]; ys: readonly number[] }) {
  const lang = useLang();
  const count = Math.min(xs.length, ys.length);
  const pairs = Array.from({ length: count }, (_, index) => ({ x: xs[index] ?? 0, y: ys[index] ?? 0 }));
  const title = t(lang, "Scatter plot, Pearson r và đường hồi quy", "Scatter plot, Pearson r, and regression line");
  if (pairs.length === 0) return null;

  const xRange = extent(pairs.map((point) => point.x));
  const yRange = extent(pairs.map((point) => point.y));
  const xMean = mean(pairs.map((point) => point.x));
  const yMean = mean(pairs.map((point) => point.y));
  let numerator = 0;
  let xDenominator = 0;
  let yDenominator = 0;
  for (const point of pairs) {
    const dx = point.x - xMean;
    const dy = point.y - yMean;
    numerator += dx * dy;
    xDenominator += dx * dx;
    yDenominator += dy * dy;
  }
  const hasCorrelation = pairs.length >= 2 && xDenominator > 1e-12 && yDenominator > 1e-12;
  const r = hasCorrelation ? numerator / Math.sqrt(xDenominator * yDenominator) : null;
  const hasRegression = pairs.length >= 2 && xDenominator > 1e-12;
  const slope = hasRegression ? numerator / xDenominator : 0;
  const intercept = yMean - slope * xMean;
  const sx = (value: number) => xScale(value, xRange.min, xRange.max, PAD, W - PAD);
  const sy = (value: number) => H - PAD - ((value - yRange.min) / (yRange.max - yRange.min || 1)) * (H - 2 * PAD);
  const regressionY1 = intercept + slope * xRange.min;
  const regressionY2 = intercept + slope * xRange.max;

  return (
    <svg className="thong-ke-model" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}${r === null ? "" : `; r=${fmt(r, 3)}`}`}>
      <title>{title}</title>
      <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} className="model-axis" />
      <line x1={PAD} y1={PAD} x2={PAD} y2={H - PAD} className="model-axis" />
      {pairs.map((point, index) => (
        <circle key={`${point.x}-${point.y}-${index}`} cx={sx(point.x)} cy={sy(point.y)} r={4.5} className={index % 2 === 0 ? "model-point-a" : "model-point-b"} />
      ))}
      {hasRegression ? <line x1={sx(xRange.min)} y1={sy(regressionY1)} x2={sx(xRange.max)} y2={sy(regressionY2)} className="model-regression" /> : null}
      <text x={W - PAD} y={PAD + 2} textAnchor="end" className="model-label">
        r {r === null ? "—" : fmt(r, 3)}
      </text>
    </svg>
  );
}
