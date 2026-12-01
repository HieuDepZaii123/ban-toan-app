import { useMemo, useState } from "react";
import { fmt } from "../lib/format.ts";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { BoxPlot, DotPlot, Histogram, ScatterPlot } from "./ThongKeModels.tsx";
import { fiveNumber } from "./thongKeStats.ts";

type Model = "dot" | "histogram" | "box" | "scatter";

const MODELS: { id: Model; vi: string; en: string }[] = [
  { id: "dot", vi: "Dot plot + độ lệch", en: "Dot plot + deviations" },
  { id: "histogram", vi: "Histogram tần số", en: "Frequency histogram" },
  { id: "box", vi: "Box-and-whisker", en: "Box-and-whisker" },
  { id: "scatter", vi: "Scatter + Pearson", en: "Scatter + Pearson" },
];

function parseNumbers(text: string): number[] {
  return text.split(/[,\s]+/).flatMap((part) => {
    if (!part.trim()) return [];
    const value = Number(part);
    return Number.isFinite(value) ? [value] : [];
  });
}

function mean(values: readonly number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function pearson(xs: readonly number[], ys: readonly number[]): number | null {
  const count = Math.min(xs.length, ys.length);
  if (count < 2) return null;
  const pairs = Array.from({ length: count }, (_, index) => ({ x: xs[index] ?? 0, y: ys[index] ?? 0 }));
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
  return xDenominator > 1e-12 && yDenominator > 1e-12 ? numerator / Math.sqrt(xDenominator * yDenominator) : null;
}

/** Lab thống kê mô tả với các mô hình trực quan dùng chung dữ liệu nhập. */
export function ThongKeLab() {
  const lang = useLang();
  const [values, setValues] = useState("2, 4, 4, 6, 8");
  const [yValues, setYValues] = useState("3, 6, 9, 12, 15");
  const [model, setModel] = useState<Model>("dot");

  const result = useMemo(() => {
    const xs = parseNumbers(values);
    const ys = parseNumbers(yValues);
    if (xs.length === 0) return null;
    const center = mean(xs);
    const variance = xs.reduce((sum, value) => sum + (value - center) ** 2, 0) / xs.length;
    const summary = fiveNumber(xs);
    return {
      xs,
      ys,
      n: xs.length,
      mean: center,
      variance,
      deviation: Math.sqrt(variance),
      median: summary.median,
      q1: summary.q1,
      q3: summary.q3,
      min: summary.min,
      max: summary.max,
      r: pearson(xs, ys),
      pairCount: Math.min(xs.length, ys.length),
    };
  }, [values, yValues]);

  return (
    <section className="lab-card" aria-label={t(lang, "Thống kê mô tả", "Descriptive statistics")}>
      <h2>{t(lang, "Thống kê mô tả", "Descriptive statistics")}</h2>
      <label>
        {t(lang, "Dữ liệu, cách nhau bằng dấu phẩy", "Data, separated by commas")}
        <input value={values} onChange={(event) => setValues(event.target.value)} />
      </label>
      {model === "scatter" ? (
        <label>
          {t(lang, "Dữ liệu y, cùng thứ tự với x", "y data, same order as x")}
          <input value={yValues} onChange={(event) => setYValues(event.target.value)} />
        </label>
      ) : null}

      <div className="chips" role="group" aria-label={t(lang, "Mô hình minh họa", "Illustrative models")}>
        {MODELS.map((item) => (
          <button key={item.id} type="button" aria-pressed={model === item.id} onClick={() => setModel(item.id)}>
            {lang === "en" ? item.en : item.vi}
          </button>
        ))}
      </div>

      {!result ? <p>{t(lang, "Nhập ít nhất một số hợp lệ để vẽ mô hình.", "Enter at least one valid number to draw a model.")}</p> : null}
      {result ? (
        <>
          {model === "dot" ? <DotPlot values={result.xs} /> : null}
          {model === "histogram" ? <Histogram values={result.xs} /> : null}
          {model === "box" ? <BoxPlot values={result.xs} /> : null}
          {model === "scatter" ? <ScatterPlot xs={result.xs} ys={result.ys} /> : null}

          {model === "scatter" ? (
            <p>
              {t(lang, `Số cặp ${result.pairCount} · Pearson r`, `Pairs ${result.pairCount} · Pearson r`)}{" "}
              <strong>{result.r === null ? "—" : fmt(result.r, 3)}</strong>
            </p>
          ) : (
            <p>
              n <strong>{result.n}</strong> · {t(lang, "trung bình", "mean")} <strong>{fmt(result.mean)}</strong> ·
              {t(lang, "phương sai", "variance")} <strong>{fmt(result.variance)}</strong> ·
              {t(lang, "độ lệch chuẩn", "standard deviation")} <strong>{fmt(result.deviation)}</strong>
            </p>
          )}
          {model === "box" ? (
            <p className="model-note">
              min {fmt(result.min, 1)} · Q1 {fmt(result.q1, 1)} · {t(lang, "trung vị", "median")} {fmt(result.median, 1)} · Q3 {fmt(result.q3, 1)} · max {fmt(result.max, 1)}
            </p>
          ) : null}
          {model === "scatter" && result.pairCount < Math.max(result.n, result.ys.length) ? (
            <p className="model-note">{t(lang, "Danh sách dài khác nhau: chỉ dùng số cặp chung.", "Lists have different lengths: only paired entries are used.")}</p>
          ) : null}
        </>
      ) : null}
    </section>
  );
}

/** Dots stacked where values repeat, so every value stays visible and draggable. */
function stackDots(xs: readonly number[]): number[] {
  const seen = new Map<number, number>();
  return xs.map((x) => {
    const level = seen.get(x) ?? 0;
    seen.set(x, level + 1);
    return level;
  });
}

function axisLine(ctx: CanvasRenderingContext2D, map: ReturnType<typeof makeMap>, x0: number, x1: number, y: number, step: number, colors: PlotColors) {
  ctx.save();
  ctx.strokeStyle = colors.axis;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(map.x(x0), map.y(y));
  ctx.lineTo(map.x(x1), map.y(y));
  ctx.stroke();
  ctx.fillStyle = colors.ink;
  ctx.font = "11px 'Be Vietnam Pro', sans-serif";
  ctx.textAlign = "center";
  for (let v = Math.ceil(x0 / step) * step; v <= x1 + 1e-9; v += step) {
    ctx.beginPath();
    ctx.moveTo(map.x(v), map.y(y) - 4);
    ctx.lineTo(map.x(v), map.y(y) + 4);
    ctx.stroke();
    ctx.fillText(String(Math.round(v * 10) / 10), map.x(v), map.y(y) + 16);
  }
  ctx.restore();
}

function drawCentre(ctx: CanvasRenderingContext2D, width: number, height: number, xs: readonly number[], colors: PlotColors, lang: "vi" | "en"): Hit {
  const pad = 28;
  const map = makeMap(width, height, pad, -1, 21, 0, 10);
  paintBase(ctx, width, height, colors);
  axisLine(ctx, map, 0, 20, 2, 2, colors);
  const levels = stackDots(xs);
  const dots = xs.map((x, i) => {
    const px = map.x(x);
    const py = map.y(2) - 16 - (levels[i] ?? 0) * 18;
    dot(ctx, px, py, colors.curve, colors.bg, 7);
    return { key: KEYS[i] ?? "v1", px, py };
  });
  const mean = meanOfList(xs);
  const median = medianOfList(xs);
  dashed(ctx, map.x(median), map.y(9), map.x(median), map.y(2), colors.alt);
  halo(ctx, t(lang, `trung vị ${fmt(median)}`, `median ${fmt(median)}`), map.x(median), map.y(9.4), colors.alt, colors.bg);
  // The mean as a balance point under the axis.
  ctx.save();
  ctx.fillStyle = colors.ink;
  ctx.beginPath();
  ctx.moveTo(map.x(mean), map.y(2) + 22);
  ctx.lineTo(map.x(mean) - 8, map.y(2) + 36);
  ctx.lineTo(map.x(mean) + 8, map.y(2) + 36);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  halo(ctx, t(lang, `trung bình ${fmt(mean)}`, `mean ${fmt(mean)}`), map.x(mean), map.y(2) + 48, colors.ink, colors.bg);
  return { dots, to: (px) => snap(map.toX(px), 1, 0, 20) };
}

function drawSpread(ctx: CanvasRenderingContext2D, width: number, height: number, base: readonly number[], data: readonly number[], colors: PlotColors, lang: "vi" | "en"): Hit {
  const pad = 28;
  const lo = Math.min(0, ...base, ...data) - 1;
  const hi = Math.max(20, ...base, ...data) + 1;
  const step = hi - lo > 40 ? 10 : 5;
  const map = makeMap(width, height, pad, lo, hi, 0, 10);
  paintBase(ctx, width, height, colors);
  // Original data, faint, on the lower line.
  axisLine(ctx, map, lo, hi, 1.5, step, colors);
  const lowLevels = stackDots(base);
  base.forEach((x, i) => dot(ctx, map.x(x), map.y(1.5) - 12 - (lowLevels[i] ?? 0) * 12, colors.soft, colors.bg, 4.5));
  halo(ctx, t(lang, "ban đầu", "original"), map.x(lo) + 4, map.y(3.2), colors.soft, colors.bg, "left");
  // New data with its box plot and the band x̄ ± s.
  const row = 6;
  const levels = stackDots(data);
  data.forEach((x, i) => dot(ctx, map.x(x), map.y(row) - 12 - (levels[i] ?? 0) * 14, colors.curve, colors.bg, 6));
  const { q1, q2, q3 } = quartilesOfList(data);
  const top = map.y(row) + 6;
  const bottom = map.y(row) + 26;
  ctx.save();
  ctx.strokeStyle = colors.curve;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(map.x(q1), top, Math.max(1, map.x(q3) - map.x(q1)), bottom - top);
  ctx.beginPath();
  ctx.moveTo(map.x(q2), top);
  ctx.lineTo(map.x(q2), bottom);
  ctx.moveTo(map.x(Math.min(...data)), (top + bottom) / 2);
  ctx.lineTo(map.x(q1), (top + bottom) / 2);
  ctx.moveTo(map.x(q3), (top + bottom) / 2);
  ctx.lineTo(map.x(Math.max(...data)), (top + bottom) / 2);
  ctx.stroke();
  ctx.restore();
  const mean = meanOfList(data);
  const sd = sdOfList(data);
  ctx.save();
  ctx.strokeStyle = colors.alt;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(map.x(mean - sd), map.y(9));
  ctx.lineTo(map.x(mean + sd), map.y(9));
  ctx.stroke();
  ctx.restore();
  halo(ctx, t(lang, `trung bình ± s = ${fmt(mean)} ± ${fmt(sd)}`, `mean ± s = ${fmt(mean)} ± ${fmt(sd)}`), map.x(mean), map.y(9.6), colors.alt, colors.bg);
  return { dots: [], to: () => 0 };
}
