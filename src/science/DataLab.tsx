import type { InterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { useId, useState } from "react";
import {
  analyzeCleaning,
  analyzeRegression,
  analyzeSeries,
  dataPresets,
  parsePairsInput,
  parseSeriesInput,
  type DataLabMode,
  type RegressionSummary,
  type SeriesSummary,
} from "./dataLab.ts";
import "./dataLab.css";

type Mode = DataLabMode | "simpson";
const MODES: { id: Mode; vi: string; en: string }[] = [
  { id: "series", vi: "1. Thống kê & Ngoại lệ", en: "1. Summary & Outliers" },
  { id: "regression", vi: "2. Hồi quy & Phần dư", en: "2. Regression & Residuals" },
  { id: "cleaning", vi: "3. Làm sạch & Độ phủ", en: "3. Cleaning & Coverage" },
  { id: "simpson", vi: "4. Nghịch lý Simpson", en: "4. Simpson’s paradox" },
];

type LabProps = {
  lang: "vi" | "en";
  language?: InterfaceLanguage;
  translate?: (english: string) => string;
};

type Label = (vi: string, en: string, ...values: (string | number)[]) => string;

export function DataLab({ lang, language = lang, translate = s => s }: LabProps) {
  const vi = lang === "vi";
  const t: Label = (a, b, ...values) =>
    (vi ? a : translate(b)).replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)]));
  const fmt = (v: number, digits = 3) =>
    v.toLocaleString(language, v !== 0 && (Math.abs(v) < 10 ** -digits || Math.abs(v) >= 1e9)
      ? { notation: "scientific", maximumFractionDigits: digits }
      : { maximumFractionDigits: digits });

  const [mode, setMode] = useState<Mode>("series");
  const [rawByMode, setRawByMode] = useState<Record<DataLabMode, string>>({
    series: dataPresets.find((p) => p.id === "delivery")!.raw,
    regression: dataPresets.find((p) => p.id === "route")!.raw,
    cleaning: dataPresets.find((p) => p.id === "orders")!.raw,
  });

  const inputId = useId();
  const modePresets = dataPresets.filter((p) => p.mode === mode);
  const raw = mode === "simpson" ? "" : rawByMode[mode];
  const activePreset = modePresets.find((p) => p.raw === raw);

  function applyPreset(id: string) {
    const found = dataPresets.find((p) => p.id === id);
    if (!found) return;
    setMode(found.mode);
    setRawByMode((prev) => ({ ...prev, [found.mode]: found.raw }));
  }

  function updateRaw(nextRaw: string) {
    setRawByMode((prev) => ({ ...prev, [mode]: nextRaw }));
  }

  return (
    <section className="data-lab" aria-label={t("Thực hành phân tích dữ liệu", "Data analysis workbench")}>
      <div className="data-lab-head">
        <b>{t("Thực hành · dữ liệu mẫu & tự nhập", "Workbench · sample & custom data")}</b>
        {mode !== "simpson" && <button
          type="button"
          className="text-btn"
          onClick={() => applyPreset(modePresets[0]!.id)}
        >
          {t("Khôi phục mẫu", "Reset sample")}
        </button>}
      </div>
      <h2>{t("Xưởng phân tích dữ liệu trực tiếp", "Interactive data analysis lab")}</h2>
      <p className="data-lab-intro">
        {t(
          "Chọn một bộ dữ liệu mẫu hoặc sửa trực tiếp ô dữ liệu bên dưới để xem chỉ số, biểu đồ và cảnh báo sai lệch cập nhật theo thời gian thực.",
          "Pick a sample dataset or edit the data box below to see statistics, plots and quality warnings update live.",
        )}
      </p>

      <div className="read-switch" role="group" aria-label={t("Chế độ phân tích", "Analysis mode")}>
        {MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            {t(item.vi, item.en)}
          </button>
        ))}
      </div>

      {mode === "simpson" ? <SimpsonPanel fmt={fmt} t={t} /> : <>
      <div className="data-lab-presets" role="group" aria-label={t("Dữ liệu mẫu", "Sample datasets")}>
        <span className="data-lab-label">{t("Dữ liệu mẫu:", "Samples:")}</span>
        {modePresets.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="text-btn"
            aria-pressed={activePreset?.id === preset.id}
            onClick={() => applyPreset(preset.id)}
          >
            {t(...preset.label)}
          </button>
        ))}
      </div>

      {activePreset && <small>{t("Đơn vị", "Units")} · {t(...activePreset.unit)}</small>}
      <div className="data-lab-editor">
        <label htmlFor={inputId}>
          <strong>
            {mode === "series"
              ? t("Dãy số quan sát (tự nhập hoặc sửa mẫu)", "Observed numbers (enter or edit)")
              : mode === "regression"
                ? t("Các cặp (x, y), mỗi cặp một dòng", "Paired (x, y) rows, one pair per line")
                : t("Bảng mã và giá trị (id, giá trị), mỗi dòng một bản ghi", "Table rows (id, value), one record per line")}
          </strong>
          <small className="lecture-note">
            {mode === "series"
              ? t("Tách các số bằng khoảng trắng. Với dấu phẩy thập phân, dùng dấu chấm phẩy giữa các số (ví dụ 1,5; 2,5).", "Separate numbers with spaces. For decimal commas, separate values with semicolons (e.g. 1,5; 2,5).")
              : mode === "regression"
                ? t("Dùng dấu phẩy hoặc khoảng trắng giữa x và y; có thể có dòng tiêu đề x, y.", "Separate x and y by a comma or space; an optional header row x, y is allowed.")
                : t("Ô trống sau dấu phẩy được hiểu là dữ liệu thiếu; số 0 được giữ nguyên là giá trị hợp lệ.", "A blank after the comma means missing data; 0 is kept as a valid observation.")}
          </small>
        </label>
        {mode === "cleaning" && <small>{t("Cũng có thể dán bảng dự án với tiêu đề order_id,area,on_time và kết quả 1, 0 hoặc trống.", "You can also paste project data with the header order_id,area,on_time and outcomes 1, 0 or blank.")}</small>}
        <textarea
          id={inputId}
          maxLength={20000}
          rows={mode === "series" ? 3 : 6}
          value={raw}
          spellCheck={false}
          onChange={(e) => updateRaw(e.currentTarget.value)}
        />
      </div>

      {mode === "series" && <SeriesPanel raw={raw} fmt={fmt} t={t} />}
      {mode === "regression" && <RegressionPanel raw={raw} fmt={fmt} t={t} />}
      {mode === "cleaning" && <CleaningPanel raw={raw} fmt={fmt} t={t} />}
      </>}
    </section>
  );
}

function SeriesPanel({
  raw,
  fmt,
  t,
}: {
  raw: string;
  fmt: (v: number, digits?: number) => string;
  t: Label;
}) {
  const { values, invalid } = parseSeriesInput(raw);
  const summary = analyzeSeries(values);

  return (
    <div className="data-lab-results">
      {invalid.length > 0 && (
        <p className="data-lab-warn" role="alert">
          {t("Bỏ qua giá trị chưa hợp lệ:", "Ignored invalid tokens:")} <code>{invalid.join(", ")}</code>
        </p>
      )}
      {!summary ? (
        <output className="data-lab-output" aria-live="polite">
          {t("Nhập ít nhất 1 số hợp lệ để tính thống kê.", "Enter at least 1 valid number to compute statistics.")}
        </output>
      ) : (
        <>
          <div className="data-lab-cards">
            <div><span>n</span><strong>{summary.count}</strong></div>
            <div><span>{t("Trung bình x̄", "Mean x̄")}</span><strong>{fmt(summary.mean)}</strong></div>
            <div><span>{t("Trung vị Q₂", "Median Q₂")}</span><strong>{fmt(summary.median)}</strong></div>
            <div><span>{t("Khoảng [min; max]", "Min – Max")}</span><strong>{fmt(summary.min)} – {fmt(summary.max)}</strong></div>
            <div><span>{t("Độ lệch chuẩn (n)", "Pop. SD (n)")}</span><strong>{fmt(summary.popStd)}</strong></div>
            <div><span>{t("Độ lệch chuẩn (n−1)", "Sample SD (n−1)")}</span><strong>{summary.sampleStd !== null ? fmt(summary.sampleStd) : "—"}</strong></div>
            {summary.iqr !== null && (
              <>
                <div><span>Q₁ / Q₃</span><strong>{fmt(summary.q1!)} / {fmt(summary.q3!)}</strong></div>
                <div><span>IQR</span><strong>{fmt(summary.iqr)}</strong></div>
              </>
            )}
          </div>
          <SeriesPlot summary={summary} fmt={fmt} t={t} />
          <Histogram summary={summary} fmt={fmt} t={t} />
          <output className="data-lab-output" aria-live="polite">
            {summary.count < 4
              ? t(
                  "Đang có {0} số. Cần ít nhất 4 số để tính tứ phân vị và hàng rào ngoại lệ theo quy ước tách hai nửa.",
                  "Currently {0} values. At least 4 values are needed for half-split quartiles and outlier fences.",
                  summary.count,
                )
              : summary.outliers.length > 0
                ? t(
                    "Hàng rào Tukey [{0}; {1}]. Điểm bị gắn cờ rà soát: {2}. Trung bình lệch {3} so với trung vị.",
                    "Tukey fences [{0}, {1}]. Flagged for review: {2}. Mean differs from median by {3}.",
                    fmt(summary.lowerFence!), fmt(summary.upperFence!), summary.outliers.map((v) => fmt(v)).join(", "), fmt(summary.mean - summary.median),
                  )
                : t(
                    "Hàng rào Tukey [{0}; {1}]. Không có điểm nào vượt hàng rào. Trung bình lệch {2} so với trung vị.",
                    "Tukey fences [{0}, {1}]. No points exceed the fences. Mean differs from median by {2}.",
                    fmt(summary.lowerFence!), fmt(summary.upperFence!), fmt(summary.mean - summary.median),
                  )}
          </output>
        </>
      )}
    </div>
  );
}

function SeriesPlot({
  summary,
  fmt,
  t,
}: {
  summary: SeriesSummary;
  fmt: (v: number, digits?: number) => string;
  t: Label;
}) {
  const W = 420;
  const H = 165;
  const L = 26;
  const R = 26;
  const lo = summary.min;
  const hi = summary.max;
  const span = hi - lo || 1;
  const pad = span * 0.08;
  const sx = (v: number) => hi === lo ? W / 2 : L + ((v - (lo - pad)) / (span + 2 * pad)) * (W - L - R);
  const outlierSet = new Set(summary.outliers);
  const counts = new Map<number, number>();
  for (const v of summary.sorted) counts.set(v, (counts.get(v) ?? 0) + 1);
  const spaced = summary.iqr !== null && sx(summary.median) - sx(summary.q1!) > 18 && sx(summary.q3!) - sx(summary.median) > 18;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="data-lab-svg"
      role="img"
      aria-label={t("Biểu đồ hộp và các điểm dữ liệu", "Box plot and data points")}
    >
      <line x1={L} y1={96} x2={W - R} y2={96} stroke="var(--line)" strokeWidth="1.5" />
      {summary.iqr !== null && (
        <>
          <line x1={sx(summary.whiskerLow!)} y1={48} x2={sx(summary.q1!)} y2={48} stroke="var(--ink)" strokeWidth="2" />
          <line x1={sx(summary.q3!)} y1={48} x2={sx(summary.whiskerHigh!)} y2={48} stroke="var(--ink)" strokeWidth="2" />
          <line x1={sx(summary.whiskerLow!)} y1={38} x2={sx(summary.whiskerLow!)} y2={58} stroke="var(--ink)" strokeWidth="2" />
          <line x1={sx(summary.whiskerHigh!)} y1={38} x2={sx(summary.whiskerHigh!)} y2={58} stroke="var(--ink)" strokeWidth="2" />
          <rect
            x={sx(summary.q1!)}
            y={32}
            width={Math.max(2, sx(summary.q3!) - sx(summary.q1!))}
            height={32}
            rx={4}
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="2"
          />
          <line x1={sx(summary.median)} y1={30} x2={sx(summary.median)} y2={66} stroke="var(--accent)" strokeWidth="3" />
          {spaced && <text x={sx(summary.q1!)} y={24} textAnchor="middle" fontSize="10" fill="var(--muted)">Q₁</text>}
          <text x={sx(summary.median)} y={24} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">Q₂</text>
          {spaced && <text x={sx(summary.q3!)} y={24} textAnchor="middle" fontSize="10" fill="var(--muted)">Q₃</text>}
        </>
      )}
      <line x1={sx(summary.mean)} y1={72} x2={sx(summary.mean)} y2={106} stroke="#c95e37" strokeWidth="2" strokeDasharray="3 2" />
      <text x={Math.min(W - 58, Math.max(58, sx(summary.mean)))} y={155} textAnchor="middle" fontSize="10" fill="#c95e37">x̄={fmt(summary.mean)}</text>
      {[...counts].map(([v, count]) => {
        const isOutlier = outlierSet.has(v);
        return (
          <g key={v}>
          {count > 4 && <text x={sx(v)} y={81} fontSize="11" textAnchor="middle" fill="var(--ink)">×{count}</text>}
          {Array.from({ length: count > 4 ? 1 : count }, (_, i) => <circle
            key={i}
            cx={sx(v)}
            cy={count > 4 ? 96 : 96 + 11 * (i - (count - 1) / 2)}
            r={isOutlier ? 5 : 4}
            fill={isOutlier ? "#c95e37" : "var(--accent)"}
            stroke="var(--sheet)"
            strokeWidth="1.2"
          >
            <title>{fmt(v)} × {count}</title>
          </circle>)}
          </g>
        );
      })}
      <text x={sx(summary.min)} y={134} textAnchor={hi === lo ? "middle" : "start"} fontSize="10" fill="var(--muted)">{fmt(summary.min)}</text>
      {hi !== lo && <text x={sx(summary.max)} y={134} textAnchor="end" fontSize="10" fill="var(--muted)">{fmt(summary.max)}</text>}
    </svg>
  );
}

function RegressionPanel({
  raw,
  fmt,
  t,
}: {
  raw: string;
  fmt: (v: number, digits?: number) => string;
  t: Label;
}) {
  const { pairs, badLines } = parsePairsInput(raw);
  const res = analyzeRegression(pairs);

  return (
    <div className="data-lab-results">
      {badLines.length > 0 && (
        <p className="data-lab-warn" role="alert">
          {t("Bỏ qua dòng chưa đúng định dạng 2 số (dòng):", "Skipped malformed rows (line numbers):")} <code>{badLines.join(", ")}</code>
        </p>
      )}
      {!res.ok ? (
        <output className="data-lab-output" aria-live="polite">
          {res.reason === "too-few"
            ? t("Cần ít nhất 2 cặp (x, y) hợp lệ để khớp đường hồi quy.", "Enter at least 2 valid (x, y) pairs to fit a line.")
            : t("Các giá trị x đang bằng nhau; cần x thay đổi để xác định hệ số góc.", "All x values are identical; x must vary to define a slope.")}
        </output>
      ) : (
        <>
          <div className="data-lab-cards">
            <div><span>n</span><strong>{res.summary.count}</strong></div>
            <div>
              <span>{t("Phương trình", "Fitted line")}</span>
              <strong>
                ŷ = {fmt(res.summary.intercept)} {res.summary.slope < 0 ? "−" : "+"} {fmt(Math.abs(res.summary.slope))}x
              </strong>
            </div>
            <div><span>R²</span><strong>{res.summary.r2 === null ? "—" : fmt(100 * res.summary.r2, 2) + "%"}</strong></div>
            <div><span>{t("Tương quan r", "Pearson r")}</span><strong>{res.summary.r === null ? "—" : fmt(res.summary.r)}</strong></div>
            <div><span>SSE</span><strong>{fmt(res.summary.sse)}</strong></div>
            <div><span>RMSE</span><strong>{fmt(res.summary.rmse)}</strong></div>
          </div>
          {res.summary.r === null && (
            <p className="data-lab-warn">{t("Khi y không đổi, r và R² không xác định vì phương sai của y bằng 0.", "When y is constant, r and R² are undefined because the variance of y is zero.")}</p>
          )}
          <RegressionPlots summary={res.summary} fmt={fmt} t={t} />
          <div className="fieldwork-table" role="region" aria-label={t("Bảng giá trị và phần dư", "Points and residuals table")} tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">x</th>
                  <th scope="col">y</th>
                  <th scope="col">ŷ</th>
                  <th scope="col">{t("Phần dư e = y − ŷ", "Residual e = y − ŷ")}</th>
                </tr>
              </thead>
              <tbody>
                {res.summary.points.map((p, idx) => (
                  <tr key={idx}>
                    <td>{fmt(p.x)}</td>
                    <td>{fmt(p.y)}</td>
                    <td>{fmt(p.fit)}</td>
                    <td>{fmt(p.residual)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <output className="data-lab-output" aria-live="polite">
            {t(
              "Hệ số góc b = {0}: khi x tăng 1 đơn vị (trong miền quan sát), ŷ thay đổi trung bình {0} đơn vị. Kiểm tra biểu đồ phần dư: nếu các chấm uốn cong có hệ thống, đường thẳng chưa đủ mô tả dữ liệu.",
              "Slope b = {0}: a 1-unit rise in x corresponds to a {0} change in ŷ within the observed range. Inspect the residual plot: systematic curvature warns that a straight line misses a pattern.",
              fmt(res.summary.slope),
            )}
          </output>
        </>
      )}
    </div>
  );
}

function RegressionPlots({
  summary,
  fmt,
  t,
}: {
  summary: RegressionSummary;
  fmt: (v: number, digits?: number) => string;
  t: Label;
}) {
  const W = 320;
  const H = 200;
  const L = 59;
  const R = 25;
  const T = 16;
  const B = 28;
  const xs = summary.points.map((p) => p.x);
  const ys = summary.points.flatMap((p) => [p.y, p.fit]);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  const xSpan = xMax - xMin || 1;
  const yMin = Math.min(...ys);
  const yMax = Math.max(...ys);
  const ySpan = yMax - yMin || 1;
  const sx = (x: number) => L + ((x - (xMin - xSpan * 0.1)) / (xSpan * 1.2)) * (W - L - R);
  const sy = (y: number) => yMin === yMax ? (H - B + T) / 2 : H - B - ((y - (yMin - ySpan * 0.15)) / (ySpan * 1.3)) * (H - T - B);

  const resAbs = Math.max(...summary.points.map((p) => Math.abs(p.residual))) || 1;
  const syRes = (e: number) => (T + H - B) / 2 - (e / (resAbs * 1.25)) * ((H - T - B) / 2);
  const yZero = syRes(0);

  function ticks(residual: boolean) {
    const scale = residual ? syRes : sy;
    const levels = residual ? [-resAbs, 0, resAbs] : yMin === yMax ? [yMin] : [yMin, yMin + ySpan/2, yMax];
    return <g fontSize="10" fill="var(--muted)">
      {[xMin, xMin + xSpan/2, xMax].map((x, i) => <g key={i}>
        <line x1={sx(x)} x2={sx(x)} y1={H-B} y2={H-B+4} stroke="currentColor" />
        <text x={sx(x)} y={H-B+16} textAnchor="middle">{fmt(x, 2)}</text>
      </g>)}
      {levels.map((y, i) => <g key={i}>
        <line x1={L-4} x2={L} y1={scale(y)} y2={scale(y)} stroke="currentColor" />
        <text x={L-6} y={scale(y)+3} textAnchor="end">{fmt(y, 2)}</text>
      </g>)}
    </g>;
  }
  const x0 = xMin - xSpan * 0.08;
  const x1 = xMax + xSpan * 0.08;

  return (
    <div className="data-lab-plots">
      <svg viewBox={`0 0 ${W} ${H}`} className="data-lab-svg" role="img" aria-label={t("Đồ thị phân tán và đường hồi quy", "Scatter plot and regression line")}>
        <line x1={L} y1={T} x2={L} y2={H - B} stroke="var(--ink)" strokeWidth="1.2" />
        <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke="var(--ink)" strokeWidth="1.2" />
        {ticks(false)}
        <line
          x1={sx(x0)}
          y1={sy(summary.intercept + summary.slope * x0)}
          x2={sx(x1)}
          y2={sy(summary.intercept + summary.slope * x1)}
          stroke="var(--accent)"
          strokeWidth="2.2"
        />
        {summary.points.map((p, i) => (
          <g key={i}>
            <line x1={sx(p.x)} y1={sy(p.y)} x2={sx(p.x)} y2={sy(p.fit)} stroke="#c95e37" strokeDasharray="3 2" />
            <circle cx={sx(p.x)} cy={sy(p.y)} r="4" fill="var(--ink)">
              <title>({fmt(p.x)}, {fmt(p.y)}) · e={fmt(p.residual)}</title>
            </circle>
          </g>
        ))}
        <text x={W - 5} y={H - 8} textAnchor="end" fontSize="10" fill="var(--muted)">x</text>
        <text x={8} y={T + 6} fontSize="10" fill="var(--muted)">y</text>
      </svg>

      <svg viewBox={`0 0 ${W} ${H}`} className="data-lab-svg" role="img" aria-label={t("Biểu đồ phần dư theo x", "Residuals versus x")}>
        <line x1={L} y1={T} x2={L} y2={H - B} stroke="var(--ink)" strokeWidth="1.2" />
        <line x1={L} y1={H-B} x2={W-R} y2={H-B} stroke="var(--line)" />
        {ticks(true)}
        <line x1={L} y1={yZero} x2={W - R} y2={yZero} stroke="var(--accent)" strokeDasharray="4 3" />
        {summary.points.map((p, i) => (
          <g key={i}>
            <line x1={sx(p.x)} y1={yZero} x2={sx(p.x)} y2={syRes(p.residual)} stroke="#c95e37" strokeWidth="1.5" />
            <circle cx={sx(p.x)} cy={syRes(p.residual)} r="4" fill="#c95e37">
              <title>x={fmt(p.x)}, e={fmt(p.residual)}</title>
            </circle>
          </g>
        ))}
        <text x={W - 5} y={H - 8} textAnchor="end" fontSize="10" fill="var(--muted)">x</text>
        <text x={8} y={T + 6} fontSize="10" fill="var(--muted)">e</text>
      </svg>
    </div>
  );
}

function CleaningPanel({
  raw,
  fmt,
  t,
}: {
  raw: string;
  fmt: (v: number, digits?: number) => string;
  t: Label;
}) {
  const s = analyzeCleaning(raw);

  return (
    <div className="data-lab-results">
      {s.missingIdRows > 0 && (
        <p className="data-lab-warn" role="alert">{t("Số dòng bị bỏ vì thiếu mã", "Rows skipped for missing IDs")} · {s.missingIdRows} ({t("Dòng", "Lines")} {s.missingIdLines.join(", ")})</p>
      )}
      {s.invalidValueRows.length > 0 && (
        <p className="data-lab-warn" role="alert">
          {t("Kiểm tra số cột và giá trị ở dòng", "Check the columns and values on lines")} <code>{s.invalidValueRows.join(", ")}</code>
        </p>
      )}
      {s.conflicts.length > 0 && (
        <p className="data-lab-warn" role="alert">
          {t("Cùng mã nhưng khác dữ liệu. Tách cả nhóm để đối chiếu", "Conflicting records. Review the whole ID group")}{" "}
          <code>
            {s.conflicts
              .map((c) => `${c.id}: [${c.values.map((v, i) => (c.areas ? c.areas[i] + " · " : "") + (v === null ? t("trống", "blank") : fmt(v))).join(" / ")}]`)
              .join("; ")}
          </code>
        </p>
      )}
      <div className="data-lab-cards">
        <div><span>{t("Số dòng đọc", "Input rows")}</span><strong>{s.totalRows}</strong></div>
        <div><span>{t("Bản sao trùng đã bỏ", "Exact duplicates dropped")}</span><strong>{s.exactDuplicates}</strong></div>
        <div><span>{t("Xung đột giữ để rà", "Conflicting IDs")}</span><strong>{s.conflicts.length}</strong></div>
        <div><span>{t("Mã duy nhất sạch |U|", "Clean distinct IDs |U|")}</span><strong>{s.distinctIds}</strong></div>
        <div><span>{t("Có số đo |V|", "Measured |V|")}</span><strong>{s.measuredIds}</strong></div>
        <div><span>{t("Độ phủ |V|/|U|", "Coverage |V|/|U|")}</span><strong>{s.coverage !== null ? `${fmt(100 * s.coverage, 1)}%` : "—"}</strong></div>
        {!s.delivery && <>
        <div><span>{t("Trung bình quan sát", "Observed mean")}</span><strong>{s.observedMean !== null ? fmt(s.observedMean) : "—"}</strong></div>
        <div><span>{t("Nếu điền nhầm 0 cho ô trống", "If blanks imputed as 0")}</span><strong>{s.zeroImputedMean !== null ? fmt(s.zeroImputedMean) : "—"}</strong></div>
        </>}
      </div>
      {s.delivery && s.distinctIds > 0 && (s.conflicts.length || s.invalidValueRows.length || s.missingIdRows
        ? <p>{t("Sửa các dòng đã đánh dấu trước khi công bố tỉ lệ.", "Resolve flagged rows before reporting rates.")}</p>
        : <DeliveryRates s={s} fmt={fmt} t={t} />)}

      {s.cleanRows.length > 0 && (
        <div className="fieldwork-table" role="region" aria-label={t("Bảng sau khi làm sạch", "Cleaned table")} tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">{t("Mã (ID)", "ID")}</th>
                {s.delivery && <th scope="col">{t("Khu", "Area")}</th>}
                <th scope="col">{s.delivery ? t("Đúng hẹn", "On time") : t("Giá trị", "Value")}</th>
                <th scope="col">{t("Trạng thái", "Status")}</th>
              </tr>
            </thead>
            <tbody>
              {s.cleanRows.map((row) => (
                <tr key={row.id}>
                  <td>{row.id}</td>
                  {s.delivery && <td>{row.area}</td>}
                  <td>{row.value === null ? t("trống", "blank") : fmt(row.value)}</td>
                  <td>
                    {row.value === null
                      ? t("Thiếu số đo (loại khỏi mẫu số trung bình)", "Missing (excluded from mean denominator)")
                      : row.value === 0
                        ? t("Số 0 hợp lệ (giữ trong mẫu số)", "Verified 0 (kept in denominator)")
                        : t("Hợp lệ", "Valid")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <output className="data-lab-output" aria-live="polite">
        {s.distinctIds === 0
          ? t("Chưa có mã sạch hợp lệ để tổng hợp.", "No clean distinct IDs available yet.")
          : t(
              "Sau khi bỏ {0} bản sao trùng và tách {1} mã xung đột, còn {2} mã sạch ({3} có số đo, {4} ô trống, {5} số 0 hợp lệ).",
              "After dropping {0} exact duplicates and isolating {1} conflicting IDs, {2} clean IDs remain ({3} measured, {4} blank, {5} verified zeros).",
              s.exactDuplicates, s.conflicts.length, s.distinctIds, s.measuredIds, s.missingMeasureIds, s.zeroCount,
            )}
      </output>
    </div>
  );
}

function SimpsonPanel({t, fmt}: {t: Label; fmt: (value: number) => string}) {
  const [a, setA] = useState(10);
  const [b, setB] = useState(90);
  const rateA = 40 + a / 2;
  const rateB = 30 + b / 2;
  return (
    <div className="data-lab-results">
      <p>{t("Giữ nguyên tỉ lệ đúng hẹn của từng nhóm. Đội A đạt 90% ở đơn dễ và 40% ở đơn khó. Đội B đạt 80% và 30%. Thử đổi cơ cấu đơn hàng.", "Keep each success rate fixed. A delivers 90% of easy orders and 40% of hard orders on time. B delivers 80% and 30%. Change the order mix.")}</p>
      <div className="data-lab-plots">
        <label>{t("Đơn dễ của A", "Easy orders for A")} · {a}%
          <input type="range" min="0" max="100" value={a} onChange={e => setA(e.currentTarget.valueAsNumber)} />
        </label>
        <label>{t("Đơn dễ của B", "Easy orders for B")} · {b}%
          <input type="range" min="0" max="100" value={b} onChange={e => setB(e.currentTarget.valueAsNumber)} />
        </label>
      </div>
      <div className="read-switch">
        <button type="button" onClick={() => {setA(10); setB(90);}}>{t("Cơ cấu ban đầu", "Original mix")}</button>
        <button type="button" onClick={() => {setA(50); setB(50);}}>{t("Cùng cơ cấu 50/50", "Same 50/50 mix")}</button>
      </div>
      <output className="data-lab-output" aria-live="polite">
        {([["A", rateA], ["B", rateB]] as const).map(([team, rate]) => (
          <span className="data-lab-bar" key={team}>
            <b>{team} · {fmt(rate)}%</b>
            <span><span style={{width: rate + "%"}} /></span>
          </span>
        ))}
        {rateA < rateB
          ? t("Đảo chiều! A dẫn ở cả hai nhóm nhưng nhận nhiều đơn khó hơn nên tỉ lệ gộp thấp hơn B.", "Reversal! A leads in both groups but handles more hard orders and trails B overall.")
          : rateA === rateB
            ? t("Hai đội có cùng tỉ lệ gộp dù A dẫn ở từng nhóm.", "The pooled rates tie although A leads in each group.")
            : t("A dẫn ở từng nhóm và cả khi gộp.", "A leads within each group and overall.")}
      </output>
      <small>{t("Tỉ lệ gộp bằng tổng các tỉ lệ nhóm nhân với tỉ trọng tương ứng. Khi cơ cấu giống nhau, A luôn hơn B 10 điểm phần trăm.", "Weight each group rate by its share and add. With the same mix, A always leads by 10 percentage points.")}</small>
    </div>
  );
}

function Histogram({summary, fmt, t}: {summary: SeriesSummary; fmt: (value: number) => string; t: Label}) {
  const size = summary.range ? Math.min(10, Math.ceil(Math.sqrt(summary.count))) : 1;
  const counts = Array<number>(size).fill(0);
  for (const v of summary.sorted) {
    const index = summary.range ? Math.min(size - 1, Math.floor((v - summary.min) / summary.range * size)) : 0;
    counts[index] = counts[index]! + 1;
  }
  const peak = Math.max(...counts);
  const edge = (i: number) => fmt(i === size ? summary.max : summary.min + summary.range * (i / size));
  return (
    <details>
      <summary>{t("Biểu đồ tần số", "Frequency histogram")}</summary>
      <p>{t("Các khoảng rộng bằng nhau, lấy cả đầu phải ở khoảng cuối. Số bên phải là số quan sát.", "Bins have equal width. Only the last includes its right endpoint. Counts appear on the right.")}</p>
      {counts.map((n, i) => (
        <div className="data-lab-bar" key={i}>
          <span>{size === 1 ? edge(0) : "[" + edge(i) + "; " + edge(i+1) + (i === size-1 ? "]" : ")")}</span>
          <span><span style={{width: (100 * n / peak) + "%"}} /></span>
          <b>{n}</b>
        </div>
      ))}
    </details>
  );
}

function DeliveryRates({s, fmt, t}: {s: ReturnType<typeof analyzeCleaning>; fmt: (value: number, digits: number) => string; t: Label}) {
  const areas = new Map<string, {hits: number; known: number}>();
  for (const row of s.cleanRows) {
    const tally = areas.get(row.area!) ?? {hits: 0, known: 0};
    if (row.value !== null) {
      tally.known++;
      tally.hits += row.value;
    }
    areas.set(row.area!, tally);
  }
  const hits = s.measuredIds - s.zeroCount;
  const pct = (n: number, d: number) => d ? fmt(100 * n / d, 2) + "%" : "—";
  return (
    <div className="data-lab-results">
      <strong>{t("Đúng hẹn trên các đơn đã biết kết quả", "On time among known outcomes")}</strong>
      <div className="data-lab-cards">
        {[...areas].map(([area, row]) => (
          <div key={area}><span>{t("Khu", "Area")} {area}</span>
            <strong>{row.hits}/{row.known} · {pct(row.hits, row.known)}</strong></div>
        ))}
        <div><span>{t("Gộp", "Pooled")}</span><strong>{hits}/{s.measuredIds} · {pct(hits, s.measuredIds)}</strong></div>
      </div>
      {s.missingMeasureIds > 0 && <div className="data-lab-output">
        {t("Nếu các đơn chưa rõ đều muộn hoặc đều đúng hẹn, tỉ lệ trên toàn bộ đơn sạch lần lượt là {0} và {1}. Đây là hai kịch bản, không phải khoảng tin cậy.", "If all unknown orders were late or all were on time, the rates across clean orders would be {0} and {1}. These are scenarios, not a confidence interval.",
          pct(hits, s.distinctIds), pct(hits + s.missingMeasureIds, s.distinctIds))}
      </div>}
    </div>
  );
}
