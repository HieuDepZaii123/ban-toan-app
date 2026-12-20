import { useMemo, useState } from "react";
import { decimalComma, fmt } from "../lib/format.ts";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { BoxPlot, DotPlot, Histogram, ScatterPlot } from "./ThongKeModels.tsx";
import { fiveNumber } from "./thongKeStats.ts";
import { DEFAULT_PARAMS, DISTRIBUTIONS, moments, simulate, theory, type DistributionId, type Params } from "./simulation.ts";

type Model = "dot" | "histogram" | "box" | "scatter" | "simulation";

const MODELS: { id: Model; vi: string; en: string }[] = [
  { id: "dot", vi: "Dot plot + độ lệch", en: "Dot plot + deviations" },
  { id: "histogram", vi: "Histogram tần số", en: "Frequency histogram" },
  { id: "box", vi: "Box-and-whisker", en: "Box-and-whisker" },
  { id: "scatter", vi: "Scatter + Pearson", en: "Scatter + Pearson" },
  { id: "simulation", vi: "Mô phỏng phân phối", en: "Distribution simulation" },
];

type NumberField = { min: number; max: number; integer?: boolean };
type Parameter = NumberField & { key: keyof Params; label: string };
const PARAMETERS: Record<DistributionId, readonly Parameter[]> = {
  binomial: [
    { key: "n", label: "n", min: 0, max: 10000, integer: true },
    { key: "p", label: "p", min: 0, max: 1 },
  ],
  poisson: [{ key: "lambda", label: "λ", min: 0, max: 1000 }],
  normal: [
    { key: "mu", label: "μ", min: -100, max: 100 },
    { key: "sigma", label: "σ", min: 0.01, max: 100 },
  ],
  uniform: [
    { key: "a", label: "a", min: -1000, max: 1000 },
    { key: "b", label: "b", min: -1000, max: 1000 },
  ],
  exponential: [{ key: "rate", label: "λ", min: 0.01, max: 100 }],
};
const TRIALS = { min: 1, max: 100000, integer: true };
const SEED = { min: 0, max: 0xffffffff, integer: true };

function formatMoment(value: number, lang: "vi" | "en"): string {
  const options: Intl.NumberFormatOptions = value !== 0 && Math.abs(value) < 0.001
    ? { notation: "scientific", maximumSignificantDigits: 4 }
    : { maximumFractionDigits: 3, useGrouping: false };
  return new Intl.NumberFormat(lang, options).format(value);
}

function readNumber(raw: string, field: NumberField): number | null {
  const text = raw.trim().replaceAll("−", "-");
  const normalized = field.integer ? text : text.replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(normalized)) return null;
  const value = Number(normalized);
  if (!Number.isFinite(value) || value < field.min || value > field.max) return null;
  return field.integer && !Number.isInteger(value) ? null : value;
}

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
  const [dist, setDist] = useState<DistributionId>("binomial");
  const [paramInputs, setParamInputs] = useState<Partial<Record<keyof Params, string>>>({});
  const [countInput, setCountInput] = useState("500");
  const [seedInput, setSeedInput] = useState("1");
  const seed = readNumber(seedInput, SEED);
  const count = readNumber(countInput, TRIALS);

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

  const simulation = useMemo(() => {
    if (model !== "simulation" || count === null || seed === null) return null;
    const params = { ...DEFAULT_PARAMS };
    for (const field of PARAMETERS[dist]) {
      const value = readNumber(paramInputs[field.key] ?? String(params[field.key]), field);
      if (value === null) return null;
      params[field.key] = value;
    }
    if (dist === "uniform" && params.a >= params.b) return null;
    const values = simulate(dist, params, count, seed);
    return { values, ...moments(values), theory: theory(dist, params) };
  }, [model, dist, paramInputs, count, seed]);

  function numberInput(label: string, field: NumberField, value: string, onChange: (value: string) => void) {
    return <label key={label}>
      {label}
      <input type={field.integer ? "number" : "text"} inputMode={field.integer ? "numeric" : "decimal"}
        min={field.integer ? field.min : undefined} max={field.integer ? field.max : undefined}
        required value={value} aria-invalid={readNumber(value, field) === null}
        onChange={(event) => onChange(event.target.value)} />
    </label>;
  }

  return (
    <section className="lab-card" aria-label={t(lang, "Thống kê mô tả", "Descriptive statistics")}>
      <h2>{t(lang, "Thống kê mô tả", "Descriptive statistics")}</h2>
      {model !== "simulation" ? (
        <label>
          {t(lang, "Dữ liệu, cách nhau bằng dấu phẩy", "Data, separated by commas")}
          <input value={values} onChange={(event) => setValues(event.target.value)} />
        </label>
      ) : null}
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

      {model !== "simulation" && !result ? <p>{t(lang, "Nhập ít nhất một số hợp lệ để vẽ mô hình.", "Enter at least one valid number to draw a model.")}</p> : null}
      {model !== "simulation" && result ? (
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
      {model === "simulation" ? (
        <div className="simulation">
          <div className="chips" role="group" aria-label={t(lang, "Phân phối", "Distribution")}>
            {DISTRIBUTIONS.map(item => (
              <button key={item.id} type="button" aria-pressed={dist === item.id}
                onClick={() => setDist(item.id)}>{lang === "en" ? item.en : item.vi}</button>
            ))}
          </div>
          <div className="simulation-params">
            {PARAMETERS[dist].map(field => numberInput(field.label, field,
              paramInputs[field.key] ?? decimalComma(DEFAULT_PARAMS[field.key], lang),
              value => setParamInputs(current => ({ ...current, [field.key]: value }))))}
          </div>
          <div className="simulation-params">
            {numberInput(t(lang, "Số lần lặp", "Trials"), TRIALS, countInput, setCountInput)}
            {numberInput(t(lang, "Hạt giống", "Seed"), SEED, seedInput, setSeedInput)}
            <button className="text-btn" type="button" disabled={!simulation || seed === null}
              onClick={() => { if (seed !== null) setSeedInput(String((seed + 1) >>> 0)); }}>
              {t(lang, "Mẫu mới", "New sample")}
            </button>
          </div>
          <p className="model-note">{t(lang, "Giữ nguyên hạt giống và các tham số để tái tạo mẫu.", "Use the same seed and settings to reproduce a sample.")}</p>
          {simulation ? (
            <>
              <Histogram values={simulation.values} />
              <p className="model-note">
                {t(lang, "Mô phỏng", "Simulated")} · n <strong>{simulation.n}</strong> ·{" "}
                {t(lang, "trung bình", "mean")} <strong>{formatMoment(simulation.mean, lang)}</strong> ·{" "}
                {t(lang, "phương sai", "variance")} <strong>{formatMoment(simulation.variance, lang)}</strong>
              </p>
              <p className="model-note">
                {t(lang, "Lý thuyết", "Theory")} · {t(lang, "kỳ vọng", "expected value")} <strong>{formatMoment(simulation.theory.mean, lang)}</strong> ·{" "}
                {t(lang, "phương sai", "variance")} <strong>{formatMoment(simulation.theory.variance, lang)}</strong>
              </p>
            </>
          ) : (
            <p className="model-note" role="status">
              {dist === "uniform"
                ? t(lang, "Nhập các giá trị hợp lệ và bảo đảm a < b.", "Enter valid values and make sure a < b.")
                : t(lang, "Nhập các giá trị hợp lệ để chạy mô phỏng.", "Enter valid values to run the simulation.")}
            </p>
          )}
        </div>
      ) : null}
    </section>
  );
}
