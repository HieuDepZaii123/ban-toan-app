import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { reviewData, rowLimit } from "./dataReview.ts";
import { projects, type Project } from "./dataProjects.ts";
import { DataProject } from "./DataProject.tsx";
import "./dataReview.css";

const sample = "1; 2; 4; 5; 6; 8; 10; 30";
export function DataReview() {
  const lang = useLang();
  const t = (vi: string, en: string) => lang === "vi" ? vi : en;
  const [draft, setRaw] = useState(sample);
  const [project, setProject] = useState<Project>();
  const raw = project?.data ?? draft;
  const [line, setLine] = useState(true);
  const result = reviewData(raw);
  const stats = result?.stats;
  const fmt = (v: number) => v.toLocaleString(lang, { maximumSignificantDigits: 5 });
  const timed = project?.secondsFromZero;
  const plot = timed ? t("Tọa độ theo thời gian", "Position over time") : t("Theo thứ tự nhập", "Input order");
  const frequency = t("Tần số", "Frequency");
  const n = result?.points.length ?? 0;
  const x = (row: number) => !result || result.total <= 1 ? 200 : 16 + 368 * (row - 1) / (result.total - 1);
  const y = (v: number) => !stats || stats.max === stats.min ? 90 : 162 - 144 * (v - stats.min) / (stats.max - stats.min);
  const peak = stats ? Math.max(...stats.frequencies.values()) : 0;
  return <section className="data-review tool-card" aria-labelledby="review-heading">
    <h2 id="review-heading">{t("Đánh giá và trực quan hóa dữ liệu", "Data quality and visualization")}</h2>
    <nav className="read-switch" aria-label={t("Dự án phân tích dữ liệu", "Data analysis projects")}>
      <button aria-pressed={!project} onClick={() => setProject(undefined)}>{t("Dữ liệu của bạn", "Your data")}</button>
      {projects.map((p, i) => <button key={p.title.en} aria-pressed={project === p}
        onClick={() => { setProject(p); setLine(!p.frequency); }}>
        {t("Dự án", "Project")} {i + 1} · {p.title[lang]}
      </button>)}
    </nav>
    {project && <p><strong>{t("Dữ liệu mô phỏng", "Simulated data")} · </strong>{project.brief[lang]}</p>}
    <div className="review-layout">
      <div>
        <label htmlFor="review-data">{t("Dãy số", "Values")}</label>
        <textarea id="review-data" rows={3} readOnly={!!project} value={raw} onChange={e => setRaw(e.target.value)} spellCheck={false} />
        {!project && <><small>{t(`Dán tối đa ${rowLimit} ô. Tách bằng dấu chấm phẩy, tab hoặc xuống dòng. Dùng 2,5 hoặc 2.5 cho số thập phân.`,
          `Paste up to ${rowLimit} cells separated by semicolons, tabs or newlines. Both 2.5 and 2,5 are accepted.`)}</small>
        <div className="read-switch">
          <button onClick={() => setRaw(sample)}>{t("Mẫu thời gian chờ (phút)", "Wait time sample (min)")}</button>
          <button onClick={() => setRaw("4; 5; NA; 4; ?; 6; 5; 4; 22")}>{t("Mẫu cần làm sạch", "Messy sample")}</button>
          <button onClick={() => setRaw("")}>{t("Xóa", "Clear")}</button>
        </div></>}
        <h3>{t("Chất lượng dữ liệu", "Data quality")}</h3>
        <div aria-live="polite">
          {!result ? <p role="alert">{t("Quá 500 ô. Hãy chia nhỏ dữ liệu.", "Over 500 cells. Split the data first.")}</p> :
            !result.total ? <p>{t("Nhập số để bắt đầu.", "Enter values to start.")}</p> : <>
              <strong>{n}/{result.total} {t("ô hợp lệ", "valid cells")}</strong>
              <p>{t("Thiếu", "Missing")} · {result.missing.length}　{t("Sai định dạng", "Invalid")} · {result.invalid.length}</p>
              {!!result.missing.length && <p>{t("Ô trống hoặc NA", "Empty or NA cells")} → {result.missing.join(", ")}</p>}
              {!!result.invalid.length && <p>{t("Kiểm tra ô", "Check cells")} → {result.invalid.join(", ")}. {t("Nhập số từ −10¹² đến 10¹².", "Use numbers from −10¹² to 10¹².")}</p>}
              {n < result.total && <small>{t("Chỉ tính trên ô hợp lệ. Ô thiếu không được thay bằng 0.", "Only valid cells are used. Missing values are not set to zero.")}</small>}
            </>}
        </div>
        {stats && <p>{stats.frequencies.size} {t("giá trị khác nhau. Các lần lặp vẫn được tính.", "distinct values. Repeated observations are included.")}</p>}
      </div>
      {stats && result && <div>
        <div className="read-switch">
          <button aria-pressed={line} onClick={() => setLine(true)}>{plot}</button>
          <button aria-pressed={!line} onClick={() => setLine(false)}>{frequency}</button>
        </div>
        <figure>
          {line ? <>
            <div className="review-plot">
              <div>{stats.min === stats.max ? fmt(stats.min) : <><span>{fmt(stats.max)}</span><span>{fmt(stats.min)}</span></>}</div>
              <svg viewBox="0 0 400 180" role="img" aria-label={plot}>
                {[18, 90, 162].map(v => <path key={v} d={`M16 ${v}H384`} stroke="var(--line)" />)}
                <path d={`M16 ${y(stats.median)}H384`} stroke="currentColor" strokeDasharray="5 5" />
                <path d={result.points.map(({row, value}, i, a) =>
                  `${a[i-1]?.row === row - 1 ? "L" : "M"}${x(row)} ${y(value)}`).join(" ")}
                  stroke="var(--accent)" strokeWidth="2.5" fill="none" />
                {result.points.map(p => <circle key={p.row} cx={x(p.row)} cy={y(p.value)}
                  r={stats.flagged.includes(p) ? 7 : n > 50 ? 2 : 4} fill="var(--sheet)"
                  stroke={stats.flagged.includes(p) ? "currentColor" : "var(--accent)"} strokeWidth="3">
                  <title>{timed ? (p.row - 1) + " s · " + p.value + " m" : p.row + " · " + p.value}</title>
                </circle>)}
              </svg>
              <div className="review-axis">{result.total <= 8 ? Array.from({ length: result.total }, (_, i) =>
                <span key={i}>{timed ? i : i + 1}</span>) : <><span>{timed ? 0 : 1}</span><span>{timed ? result.total - 1 : result.total}</span></>}</div>
            </div>
            <figcaption>{timed ? t("Trục ngang là thời gian t (s), trục dọc là tọa độ x (m). Các đoạn thẳng nối số đo từng giây. Nét đứt là trung vị.", "Horizontal axis: time t (s). Vertical axis: position x (m). Lines join consecutive readings. Dashes mark the median.") : t("Trục ngang là vị trí ô. Nét đứt là trung vị, vòng lớn là điểm cần kiểm tra.", "The horizontal axis shows cell position. Dashes mark the median and larger rings flag values to check.")}</figcaption>
          </> : <>
            <div className="review-bars">{Array.from(stats.frequencies, ([value, count]) =>
              <div key={value}><span>{value}</span><i style={{ width: count / peak * 100 + "%" }} /><b>{count}</b></div>)}</div>
            <figcaption>{t("Mỗi thanh cho biết số lần xuất hiện của một giá trị.", "Each bar counts occurrences of one value.")}</figcaption>
          </>}
        </figure>
        <dl>{([[t("Trung bình", "Mean"), stats.mean], [t("Trung vị", "Median"), stats.median],
          [t("Độ lệch chuẩn tổng thể", "Population SD"), stats.sd], [t("Khoảng biến thiên", "Range"), stats.max - stats.min]
        ] as const).map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{fmt(value)}</dd></div>)}</dl>
      </div>}
    </div>
    {stats && <div className="review-note">
      <strong>{t("Kiểm tra ngoại lệ", "Outlier check")}</strong>
      {stats.fences ? <>
        <p>{stats.flagged.length ? t("Cần kiểm tra", "Review") + " · " +
          stats.flagged.map(p => `${t("ô", "cell")} ${p.row} (${p.value})`).join(", ") :
          t("Không có điểm vượt ngưỡng.", "No values outside the fences.")} {t("Đối chiếu với nguồn trước khi loại bất kỳ điểm nào.", "Check the source before removing any observation.")}</p>
        <details><summary>{t("Cách tính ngưỡng", "How the fences work")}</summary>
          <p>{t("Sắp tăng, bỏ số giữa nếu có số lượng lẻ. Lấy trung vị mỗi nửa để tìm", "Sort and omit the middle value for odd counts. The medians of the halves give")} Q₁ ≈ {fmt(stats.fences.q1)}, Q₃ ≈ {fmt(stats.fences.q3)}.</p>
          <p>IQR = Q₃ − Q₁. {t("Kiểm tra giá trị nằm ngoài khoảng", "Check values outside")} [Q₁ − 1.5 × IQR, Q₃ + 1.5 × IQR] ≈ [{fmt(stats.fences.low)}; {fmt(stats.fences.high)}].</p>
        </details>
      </> : <p>{t("Cần ít nhất 4 số hợp lệ để xét theo IQR.", "Enter at least four valid numbers for the IQR check.")}</p>}
    </div>}
    {project && <DataProject key={project.title.en} project={project} />}
  </section>;
}
