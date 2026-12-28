import { useState } from "react";
import { financeText, type FinanceLanguage } from "../financeLocale.ts";
import "../personalFinance/personalFinance.css";

export function InterestComparison({ lang }: { lang: FinanceLanguage }) {
  const t = financeText(lang);
  const [principal, setPrincipal] = useState(100);
  const [percent, setPercent] = useState(10);
  const [years, setYears] = useState(3);
  const r = percent / 100;
  const fmt = (x: number) => x.toLocaleString(lang, { maximumFractionDigits: 4 });
  const simple = t("Lãi đơn", "Simple interest", "Intérêts simples", "単利");
  const compound = t("Lãi kép", "Compound interest", "Intérêts composés", "複利");
  const unit = t("triệu đồng", "million VND", "millions de VND", "百万ドン");
  const rows = Array.from({length: years}, (_, i) => {
    const year = i + 1;
    const opening = principal * (1 + r) ** i;
    return {year, interest: opening * r, simple: principal * (1 + year * r), compound: opening * (1 + r)};
  });
  const last = rows[years - 1]!;
  const gap = years === 1 ? 0 : last.compound - last.simple;
  const controls = [
    [t("Vốn gốc P", "Principal P", "Capital initial P", "元本 P") + " (" + unit + ")", principal, setPrincipal, 1, 500, 1],
    [t("Lãi suất năm r (%)", "Annual rate r (%)", "Taux annuel r (%)", "年利 r（%）"), percent, setPercent, 0, 20, 0.5],
    [t("Số năm n", "Years n", "Durée en années n", "年数 n"), years, setYears, 1, 30, 1],
  ] as const;
  return <section className="pf">
    <h3>{t("Lãi đơn và lãi kép khác nhau ở đâu?", "How do simple and compound interest differ?", "Intérêts simples ou composés, quelle différence ?", "単利と複利の違い")}</h3>
    <p>{t(
      "Gửi 100 triệu với lãi suất 10%/năm, năm đầu cả hai cách đều cho 10 triệu tiền lãi. Sang năm thứ hai, bạn tính 10% trên 100 triệu hay 110 triệu?",
      "Deposit 100 million VND at 10% a year. Both methods earn 10 million in year one. In year two, do you earn 10% on 100 million or 110 million?",
      "Avec 100 millions de VND à 10 % par an, les deux méthodes rapportent 10 millions la première année. La deuxième année, applique-t-on les 10 % à 100 ou à 110 millions ?",
      "1億ドンを年利10%で預けると、初年度の利息はどちらも1,000万ドンです。2年目に10%を掛けるのは1億ドンでしょうか、それとも1億1,000万ドンでしょうか。"
    )}</p>
    <div className="pf-grid">
      <div className="pf-card">
        <strong>{simple} · A = P(1 + nr)</strong>
        <p>{t("Mỗi năm chỉ tính lãi trên vốn gốc P. Sau n năm, cộng n lần khoản lãi Pr vào P.", "Each year earns Pr on the original principal P. Add n payments of Pr to P.", "Chaque année rapporte Pr sur le capital initial P. On ajoute n fois Pr à P.", "毎年、当初の元本Pだけに利息が付きます。Pに利息Prをn回足します。")}</p>
        <b>100 × 10% = 10</b>
      </div>
      <div className="pf-card">
        <strong>{compound} · A = P(1 + r)ⁿ</strong>
        <p>{t("Cuối năm, lãi được nhập vào vốn. Mỗi năm số dư nhân với 1 + r. Năm thứ hai có thêm 1 triệu do 10 triệu lãi năm đầu cũng sinh lãi.", "Interest joins the principal each year, multiplying the balance by 1 + r. Year one’s interest earns an extra million in year two.", "Les intérêts sont capitalisés chaque année. Le solde est multiplié par 1 + r. Les intérêts de la première année rapportent un million de plus la deuxième année.", "年末に利息を元本に加えるため、毎年残高が1 + r倍になります。2年目には前年の利息からさらに100万ドンの利息が生じます。")}</p>
        <b>110 × 10% = 11</b>
      </div>
    </div>
    <p>{t("Thử đổi số liệu. A là tổng gốc và lãi. Trong công thức, 10% được viết là 0,1. Giả sử lãi suất cố định, không nộp thêm, không rút tiền, bỏ qua thuế và phí.", "Try different values. A includes principal and interest. Use 0.1 for 10% in the formulas. Assume a fixed rate, no deposits or withdrawals, taxes or fees.", "Modifiez les valeurs. A inclut capital et intérêts. Dans les formules, 10 % vaut 0,1. Taux fixe, sans versement supplémentaire, retrait, impôt ni frais.", "数値を変えてみましょう。Aは元利合計で、式では10%を0.1と書きます。年利は一定で、追加の入出金や税金、手数料は考えません。")}</p>
    <div className="pf-grid">
      {controls.map(([label, value, change, min, max, step]) =>
        <label key={label}>{label} · <b>{fmt(value)}</b>
          <input type="range" style={{width:"100%", accentColor:"var(--accent)"}} min={min} max={max} step={step} value={value}
            onChange={e => change(e.target.valueAsNumber)} />
        </label>)}
    </div>
    <div className="pf-out" aria-live="polite">
      <strong>{t("Chênh lệch cuối kỳ", "Final difference", "Écart final", "最終差額")} ≈ {fmt(gap)} {unit}</strong>
      <p>{simple} ≈ {fmt(last.simple)} · {compound} ≈ {fmt(last.compound)}</p>
    </div>
    <div style={{overflowX:"auto",maxHeight:"20rem"}} tabIndex={0}>
      <table style={{width:"100%",textAlign:"right"}}>
        <caption>{t("Tiền lãi từng năm và tổng cuối năm", "Annual interest and year-end totals", "Intérêts annuels et totaux de fin d’année", "各年の利息と年末の元利合計")} ({unit})</caption>
        <thead>
          <tr><th rowSpan={2}>{t("Năm", "Year", "Année", "年")}</th><th colSpan={2}>{simple}</th><th colSpan={2}>{compound}</th></tr>
          <tr>{[0,1,2,3].map(i => <th key={i} scope="col">{i%2 ? t("Tổng", "Total", "Total", "元利合計") : t("Lãi", "Interest", "Intérêts", "利息")}</th>)}</tr>
        </thead>
        <tbody>{rows.map(row => <tr key={row.year}>
          <th scope="row">{row.year}</th><td>{fmt(principal*r)}</td><td>{fmt(row.simple)}</td>
          <td>{fmt(row.interest)}</td><td>{fmt(row.compound)}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <details className="pf-out">
      <summary>{t("Tự thử · Khi nào hai cách cho cùng kết quả?", "Quiz · When are the totals equal?", "Exercice · Quand les deux totaux sont-ils égaux ?", "練習・元利合計が同じになるのはいつ？")}</summary>
      <p>{t("Thử kéo về 1 năm hoặc 0%.", "Try one year or 0%.", "Essayez un an ou 0 %.", "1年または0%にしてみましょう。")}</p>
      <details><summary>{t("Lời giải", "Solution", "Solution", "解答")}</summary>
        <p>{t("Năm đầu cả hai cùng tính trên P. Khi r = 0, cả hai luôn bằng P. Với P và r dương, từ năm thứ hai lãi kép cao hơn vì riêng phần lãi năm đầu đã sinh thêm Pr².", "Both start from P. At r = 0 both stay at P. For positive P and r, compounding leads from year two because the first year’s interest earns Pr² more.", "La première année, la base est P dans les deux cas. À taux nul, les deux totaux restent à P. Si P et r sont positifs, les intérêts composés donnent plus dès la deuxième année grâce au supplément Pr².", "初年度はどちらも元本Pが基準です。金利がゼロなら常にPです。Pとrが正なら、初年度の利息がさらにPr²を生むため、2年目から複利の方が多くなります。")}</p>
      </details>
    </details>
  </section>;
}
