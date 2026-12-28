import { A } from "../lib/route.tsx";
import { useEffect, useState } from "react";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { analyse, parseAnswer, samples } from "./quant.ts";
import "./quant.css";

export default function QuantPage() {
  const lang = useLang();
  const tr = (vi: string, en: string) => lang === "en" ? en : vi;
  const title = tr("Phân tích định lượng", "Quantitative analysis");
  useEffect(() => { document.title = title + " · Bàn Toán"; }, [title]);
  const [sample, setSample] = useState(0);
  const [rows, setRows] = useState(samples[0]!.data.map(String));
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [checked, setChecked] = useState(false);
  const [solved, setSolved] = useState<number[]>([]);
  const values = rows.map(Number);
  const valid = rows.every(s => /^\d{1,5}$/.test(s));
  const d = analyse(valid ? values : samples[0]!.data);
  const fmt = (n: number) => n.toLocaleString(lang === "vi" ? "vi" : "en", { maximumFractionDigits: 2, useGrouping: false });
  const minus = d.last + " − " + d.first;
  const tasks = [
    [tr("Trung bình", "Mean"), tr("Mỗi ngày trung bình là bao nhiêu?", "What is the daily average?"), d.mean,
      tr("Cộng cả năm giá trị rồi chia cho 5.", "Add all five values and divide by 5."), "(" + values.join(" + ") + ") ÷ 5"],
    [tr("Trung vị", "Median"), tr("Giá trị nào nằm giữa sau khi sắp xếp?", "Which value is in the middle after sorting?"), d.median,
      tr("Xếp từ bé đến lớn rồi lấy số thứ ba.", "Sort in ascending order and take the third value."), d.sorted.join(" · ")],
    [tr("Khoảng biến thiên", "Range"), tr("Giá trị lớn nhất hơn giá trị nhỏ nhất bao nhiêu?", "How far apart are the highest and lowest values?"), d.range,
      tr("Lấy giá trị lớn nhất trừ giá trị nhỏ nhất.", "Subtract the minimum from the maximum."), d.sorted[4] + " − " + d.sorted[0]],
    [tr("Chênh lệch", "Change"), tr("Ngày 5 thay đổi bao nhiêu so với ngày 1? Ghi số âm nếu giảm.", "How much did day 5 change from day 1? Use a negative number for a decrease."), d.delta,
      tr("Lấy số cuối trừ số đầu, giữ nguyên dấu.", "Subtract the first value from the last, keeping the sign."), minus],
    [tr("Thay đổi (%)", "Change (%)"), tr("Ngày 5 tăng hoặc giảm bao nhiêu phần trăm so với ngày 1? Ghi số âm nếu giảm.", "What is the percentage change from day 1 to day 5? Use a negative number for a decrease."), d.change,
      tr("Chia chênh lệch có dấu cho giá trị ban đầu rồi nhân 100.", "Divide the signed change by the initial value and multiply by 100."), "(" + minus + ") ÷ " + d.first + " × 100"],
    [tr("Tỉ trọng (%)", "Share (%)"), tr("Ngày 5 chiếm bao nhiêu phần trăm tổng năm ngày?", "What percentage of the five-day total comes from day 5?"), d.share,
      tr("Chia giá trị ngày 5 cho tổng năm ngày rồi nhân 100.", "Divide day 5 by the five-day total and multiply by 100."), d.last + " ÷ " + d.total + " × 100"],
  ] as const;
  const [, prompt, answer, hint, expression] = tasks[index]!;
  const isPercent = index >= 4;
  const available = tasks.filter(([, , result]) => result !== null).length;
  const input = parseAnswer(draft);
  const correct = answer !== null && input !== null && Math.abs(input - answer) <= 0.005000001;
  function choose(i: number) {
    setIndex(i);
    setDraft("");
    setChecked(false);
  }
  function update(next: string[]) {
    setRows(next);
    setSolved([]);
    choose(index);
  }
  return <PageFrame kicker={tr("Luyện tập", "Practice")} title={title}
    lead={tr("Đọc biểu đồ, chọn phép tính và kiểm tra kết luận bằng dữ liệu mô phỏng trong 5 ngày.", "Read the chart, choose a calculation and check your conclusion with five days of simulated data.")}>
    <A href="/so-cong-thuc?xstk=24">{tr("Thực hành kiểm định Chi-square, nhị thức và Z", "Practise chi-square, binomial and Z tests (Vietnamese)")} →</A>
    <div className="quant">
      <section className="tool-card">
        <h2>{tr("Dữ liệu mẫu", "Sample data")}</h2>
        <div className="read-switch">{samples.map((s, i) =>
          <button key={s.en} type="button" aria-pressed={sample === i} onClick={() => { setSample(i); update(s.data.map(String)); }}>{s[lang]}</button>)}</div>
        <figure>
          <figcaption>{samples[sample]![lang]}</figcaption>
          {rows.map((row, i) => <label key={i}>
            {tr("Ngày ", "Day ")}{i + 1}
            <span aria-hidden="true"><i style={{ width: valid ? (values[i]! / Math.max(1, ...values)) * 100 + "%" : "0%" }} /></span>
            <input inputMode="numeric" maxLength={5} value={row} onChange={e => update(rows.map((v, j) => j === i ? e.target.value : v))} />
          </label>)}
        </figure>
        <small>{tr("Sửa từng số để thử tình huống khác. Chọn lại mẫu để khôi phục.", "Edit a value to try a new scenario. Select the sample again to reset.")}</small>
        {!valid && <p role="alert">{tr("Nhập số nguyên từ 0 đến 99999 cho mỗi ngày.", "Enter a whole number from 0 to 99999 for each day.")}</p>}
      </section>
      <section className="tool-card">
        <h2>{tr("Kỹ năng", "Skills")} · {solved.length}/{available}</h2>
        <div className="read-switch">{tasks.map(([name], i) => <button key={i} aria-pressed={i === index} onClick={() => choose(i)}>{solved.includes(i) ? "✓ " : ""}{name}</button>)}</div>
        {valid && <>
          <h3>{prompt}</h3>
          {answer === null ? <p role="status">{tr("Không xác định vì mẫu số bằng 0. Hãy sửa dữ liệu hoặc chọn kỹ năng khác.", "Undefined because the denominator is zero. Edit the data or choose another skill.")}</p> :
          <form onSubmit={e => {
            e.preventDefault();
            setChecked(true);
            if (correct && !solved.includes(index)) setSolved([...solved, index]);
          }}>
            <label>{tr("Đáp án", "Answer")} {isPercent && "(%)"}
              <input value={draft} onChange={e => { setDraft(e.target.value); setChecked(false); }} />
            </label>
            <button type="submit">{tr("Kiểm tra", "Check")}</button>
            <small>{tr("Làm tròn đến 2 chữ số thập phân nếu cần. Chỉ nhập số.", "Round to two decimal places if needed. Enter only the number.")}</small>
            <div role="status">{checked && (input === null ? tr("Hãy nhập một số.", "Enter a number.") : correct ? tr("Đúng rồi!", "Correct!") : tr("Chưa đúng. ", "Try again. ") + hint)}</div>
          </form>}
          {answer !== null && <details key={rows.join("-") + index + sample} open={checked && correct}>
            <summary>{tr("Xem cách tính", "Show calculation")}</summary>
            <p>{hint}</p><strong>{expression} {Number.isInteger(answer * 100) ? "=" : "≈"} {fmt(answer)}{isPercent && "%"}</strong>
            <p>{index < 2 ? tr(
                `Trung bình là ${fmt(d.mean)}, trung vị là ${fmt(d.median)}. Nếu tăng một giá trị lớn nhất thêm 10 thì trung bình tăng 2, còn trung vị giữ nguyên.`,
                `The mean is ${fmt(d.mean)} and the median is ${fmt(d.median)}. Increase one maximum by 10. The mean rises by 2 while the median stays the same.`,
              ) :
              index === 2 ? tr("Khoảng biến thiên chỉ dùng hai cực trị, chưa cho biết các ngày còn lại phân bố ra sao.", "The range uses only two extremes and does not describe the other days.") :
              index === 5 ? tr(`Trong tổng số ${d.total}, ngày 5 đóng góp ${d.last}.`, `Day 5 accounts for ${d.last} of the total ${d.total}.`) :
              tr(`Từ ngày 1 đến ngày 5, giá trị ${d.delta === 0 ? "không đổi" : (d.delta > 0 ? "tăng " : "giảm ") + Math.abs(d.delta)}. So sánh hai ngày này chưa cho biết xu hướng từng ngày.`,
                `From day 1 to day 5 the value ${d.delta === 0 ? "stayed the same" : (d.delta > 0 ? "rose by " : "fell by ") + Math.abs(d.delta)}. These endpoints alone do not tell us how it changed each day.`)}</p>
          </details>}
          <button className="text-btn" onClick={() => choose((index + 1) % tasks.length)}>{tr("Kỹ năng tiếp theo", "Next skill")} →</button>
        </>}
      </section>
    </div>
  </PageFrame>;
}
