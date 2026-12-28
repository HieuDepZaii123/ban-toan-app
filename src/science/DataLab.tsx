import { useState } from "react";
import { analyseColumn } from "./dataAnalysis.ts";
import "./dataLab.css";

export function DataLab({lang}: {lang: "en" | "vi"}) {
  const t = (vi: string, en: string) => lang === "vi" ? vi : en;
  const examples = [
    [t("Giao hàng · phút", "Delivery · minutes"), "2 3 3 4 4 5 5 20"],
    [t("Lãi lỗ ròng · mỗi lệnh", "Net P/L · per trade"), "3 -1 2 1 -2 3 2 -15 1 2"],
    [t("Điểm kiểm tra", "Test scores"), "7 7.5 8 8 8.5 9 9.5 10 8"],
  ] as const;
  const [raw,setRaw] = useState<string>(examples[0][1]);
  const [csv,setCsv] = useState(false);
  const d = analyseColumn(raw,csv);
  const fmt = new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-GB", {maximumFractionDigits: 6});
  const f = (x: number) => fmt.format(x === 0 ? 0 : x);
  return <section className="column-lab" aria-labelledby="column-title">
    <h2 id="column-title">{t("Một điểm lạ thay đổi điều gì?", "What changes with one unusual value?")}</h2>
    <p>{t("Chọn một ví dụ giả lập hoặc dán một cột số. Các giá trị lặp lại vẫn được tính.", "Choose a simulated example or paste one numeric column. Repeated values count.")}</p>
    <div className="column-presets">{examples.map(([name,data]) =>
      <button type="button" key={data} aria-pressed={raw === data} onClick={()=>setRaw(data)}>{name}</button>)}</div>
    <label>{t("Dữ liệu", "Values")}
      <textarea rows={3} spellCheck={false} value={raw} aria-describedby={"error" in d ? "column-help column-alert" : "column-help"} aria-invalid={"error" in d || undefined} onChange={e=>setRaw(e.target.value)} />
    </label>
    <label><input type="checkbox" checked={csv} onChange={e=>setCsv(e.target.checked)} /> {t("Dùng dấu phẩy để tách số", "Use commas between values")}</label>
    <p id="column-help">{t("Nhập 4 đến 1.000 số, cách nhau bằng khoảng trắng, xuống dòng hoặc dấu chấm phẩy. Tối đa 4 chữ số lẻ, trị tuyệt đối ≤ 10⁸. ", "Enter 4 to 1,000 numbers separated by spaces, newlines or semicolons. Up to 4 decimal places, absolute value ≤ 10⁸. ")}
      {csv ? t("Dùng dấu chấm thập phân.", "Use a decimal point.") : t("Dấu phẩy và dấu chấm đều là dấu thập phân.", "Both commas and points are decimal marks.")}</p>
    {"error" in d ? <p id="column-alert" role="alert">{d.error === "invalid" ? t("Kiểm tra giá trị thứ ", "Check value number ") + d.index
      : d.error === "small" ? t("Cần ít nhất 4 số.", "Enter at least 4 values.") : t("Tối đa 1.000 số.", "At most 1,000 values.")}</p> : (()=>{
      const x = (v: number) => d.max === d.min ? 180 : 18 + 324 * (v-d.min)/(d.max-d.min);
      const metrics = [
        ["n",t("Số quan sát","Count")], ["sum",t("Tổng","Sum")], ["mean",t("Trung bình","Mean")],
        ["median",t("Trung vị","Median")], ["sd",t("Độ lệch chuẩn (σ)","Std. deviation (σ)")],
      ] as const;
      const flaggedLabel = d.flagged.length === 0 ? "" :
        t(`${d.flagged.length} điểm ngoài ngưỡng: `, d.flagged.length === 1 ? "1 value outside fences: " : `${d.flagged.length} values outside fences: `)
        + d.flagged.slice(0,5).map(p=>"#"+p.index+" = "+f(p.value)).join(", ")
        + (d.flagged.length > 5 ? t(`, và ${d.flagged.length - 5} giá trị khác`, `, and ${d.flagged.length - 5} more`) : "");
      const plotLabel = [
        t("Biểu đồ hộp","Box plot"),
        t("râu trái","left whisker") + " " + f(d.left),
        "Q1 " + f(d.q1), t("trung vị","median") + " " + f(d.all.median), "Q3 " + f(d.q3),
        t("râu phải","right whisker") + " " + f(d.right),
        t("ngưỡng","fences") + ` [${f(d.low)} … ${f(d.high)}]`,
        ...(flaggedLabel ? [flaggedLabel] : []),
      ].join(" · ");
      return <>
        <p role="status">{t("Số điểm cần kiểm tra", "Values to review")} <strong>{d.flagged.length} / {d.all.n}</strong> · {t("Ngưỡng", "Fences")} [{f(d.low)} … {f(d.high)}]</p>
        <figure>
          <svg viewBox="0 0 360 90" role="img" aria-label={plotLabel}>
            <path stroke="currentColor" d={`M${x(d.left)} 35H${x(d.right)} M${x(d.left)} 24v22 M${x(d.right)} 24v22`} />
            <rect x={x(d.q1)} width={x(d.q3)-x(d.q1)} y="17" height="36" fill="var(--sheet)" stroke="var(--accent)" strokeWidth="2" />
            <path stroke="var(--accent)" strokeWidth="4" d={`M${x(d.all.median)} 17v36`} />
            {d.flagged.map(p=><circle key={p.index} cx={x(p.value)} cy="35" r="4" fill="var(--clay)"><title>#{p.index} · {f(p.value)}</title></circle>)}
            <g fill="currentColor" fontSize="12"><text x="8" y="80">{f(d.min)}</text>{d.min !== d.max && <text x="352" textAnchor="end" y="80">{f(d.max)}</text>}</g>
          </svg>
          <figcaption>Q1 {f(d.q1)} · Q2 {f(d.all.median)} · Q3 {f(d.q3)} · IQR {f(d.iqr)}</figcaption>
        </figure>
        <p>{t("Hộp chứa 50% giữa của dãy. Vạch đậm là trung vị. Hai râu dừng tại các giá trị xa nhất trong ngưỡng. Chấm tròn chỉ điểm ngoài ngưỡng.", "The box spans the middle 50%. The thick line marks the median. Whiskers end at the most extreme values within the fences. Dots mark values outside.")}</p>
        {d.flagged.length > 0 && <details><summary>{t("Xem vị trí trong dãy gốc","Inspect original positions")}</summary>
          <p>{d.flagged.map(p=>"#"+p.index+" = "+f(p.value)).join(" · ")}</p></details>}
        <table><caption>{t("Thử tạm bỏ các điểm ngoài ngưỡng","What if we set flagged values aside?")}</caption>
          <thead><tr><th scope="col">{t("Chỉ số","Metric")}</th><th scope="col">{t("Gốc","All")}</th><th scope="col">{t("Trong ngưỡng","Within fences")}</th></tr></thead>
          <tbody>{metrics.map(([key,name])=><tr key={key}><th scope="row">{name}</th><td>{f(d.all[key])}</td><td>{f(d.clean[key])}</td></tr>)}</tbody>
        </table>
        {d.all.sum * d.clean.sum < 0 && <p><strong>{t("Tổng đổi dấu. Nếu đây là lãi lỗ, bỏ một giao dịch có thật có thể đảo ngược kết luận.", "The sum changes sign. For P/L, excluding a real trade can reverse the conclusion.")}</strong></p>}
        <details><summary>{t("Cách tính và giới hạn","Method and limits")}</summary>
          <p>{t("Sắp tăng, bỏ số giữa khi n lẻ rồi lấy trung vị mỗi nửa để có Q1 và Q3. IQR = Q3 − Q1. Chỉ gắn cờ nếu dưới Q1 − 1,5 × IQR hoặc trên Q3 + 1,5 × IQR. Khi IQR bằng 0, mọi giá trị khác Q1 đều bị gắn cờ.", "Sort and take each half’s median, excluding the centre for odd n. IQR = Q3 − Q1. Flag only values below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR. When IQR is zero, every value different from Q1 is flagged.")}</p>
          <p>{t("σ là căn của trung bình bình phương độ lệch so với trung bình từng cột, chia cho số quan sát của cột đó. Kết quả hiển thị làm tròn đến 6 chữ số lẻ. Hãy kiểm tra đơn vị và nguồn trước khi loại dữ liệu.", "σ is the square root of the mean squared deviation from each column’s mean, using that column’s count as divisor. Results are rounded to six decimal places. Check units and sources before excluding observations.")}</p>
        </details>
      </>;
    })()}
  </section>;
}
