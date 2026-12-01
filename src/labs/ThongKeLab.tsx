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
