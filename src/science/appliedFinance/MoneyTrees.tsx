import { useState } from "react";
import { financeText, type FinanceLanguage } from "../financeLocale.ts";
import { valueStream } from "./dcf.ts";

const pv = (years: number) => years === 0 ? 0 : valueStream(10, 0.1, years).finite;
const points = Array.from({ length: 101 }, (_, i) => [36 + 3 * i, 156 - 1.3 * pv(i)].join(",")).join(" ");

export function MoneyTrees({ lang }: { lang: FinanceLanguage }) {
  const t = financeText(lang);
  const [n, setN] = useState(5);
  const fmt = (x: number) => x.toLocaleString(lang, { maximumFractionDigits: 2 });
  const delayed = 100 / 1.1 ** n;
  const years = t("Số năm", "Years", "Années", "年数");
  const unit = t("triệu đồng", "million VND", "millions de VND", "百万ドン");
  return <article className="pf-card">
    <h4>{t("Hai cây hái ra tiền", "Two money trees", "Deux arbres à billets", "2本の金のなる木")}</h4>
    <p>{t(
      "Một cây cho bạn 10 triệu đồng vào cuối mỗi năm. Nếu cây chỉ cho tiền trong 5 năm, đó là niên kim (annuity). Nếu cây cho mãi, đó là dòng tiền vĩnh viễn (perpetuity). Hôm nay bạn cần gửi bao nhiêu để tự tạo ra từng dòng tiền ấy?",
      "A tree gives you 10 million VND at each year-end. Five payments make an annuity. Payments forever make a perpetuity. How much would you deposit today to reproduce each stream?",
      "Un arbre vous donne 10 millions de VND à la fin de chaque année. Cinq versements forment une rente temporaire. Des versements sans fin forment une rente perpétuelle. Quel dépôt initial produirait ces mêmes versements ?",
      "毎年末に1,000万ドンが実る木があります。5回で終わるなら有限年金、ずっと続くなら永久年金です。同じ金額を引き出すには、今日いくら預ければよいでしょうか。"
    )}</p>
    <p>{t(
      "Giả sử lãi suất cố định 10%/năm, bỏ qua thuế, phí và lạm phát. Gửi 100 triệu, mỗi năm rút đúng 10 triệu tiền lãi thì vốn vẫn còn 100 triệu. Nếu chỉ cần rút 5 lần, bạn có thể dùng cả vốn lẫn lãi nên ban đầu chỉ cần khoảng 37,91 triệu.",
      "Assume a fixed 10% annual return and ignore taxes, fees and inflation. Deposit 100 million and withdraw the 10 million interest each year. The principal stays at 100 million. For five withdrawals you can spend the principal too, so about 37.91 million suffices.",
      "Supposons un taux fixe de 10 % par an, hors impôts, frais et inflation. Avec 100 millions, retirer chaque année les 10 millions d’intérêts laisse le capital intact. Pour cinq retraits, on peut aussi utiliser le capital. Environ 37,91 millions suffisent.",
      "年利10%で一定とし、税金・手数料・物価変動は考えません。1億ドンを預けて毎年利息の1,000万ドンだけを引き出せば元本は減りません。5回だけなら元本も使えるので約3,791万ドンで足ります。"
    )}</p>
    <strong>{t("Thử kéo dài thời gian nhận tiền", "Try extending the stream", "Allonger la durée des versements", "受取期間を延ばしてみよう")}</strong>
    <label style={{display:"block"}}>{years} · {n}
      <input style={{width:"100%", accentColor:"var(--accent)"}} type="range" min="1" max="100" value={n} onChange={e => setN(e.target.valueAsNumber)} />
    </label>
    <svg viewBox="0 0 360 200" style={{width:"100%",maxWidth:600,display:"block",margin:"auto"}} role="img"
      aria-label={t("Hiện giá tiến gần 100 triệu khi số năm tăng", "Present value approaches 100 million as years increase", "La valeur actuelle tend vers 100 millions avec la durée", "年数が増すと現在価値は1億ドンに近づきます")}>
      <g fill="currentColor" fontSize="11">
        <text x="36" y="13">PV ({unit})</text>
        {[0,50,100].map(v => <g key={v}>
          <text x="30" y={160-1.3*v} textAnchor="end">{v}</text>
          <line x1="36" x2="336" y1={156-1.3*v} y2={156-1.3*v} stroke="currentColor" opacity={v===100?0.8:0.25} strokeDasharray={v===100?"5 3":undefined}/>
        </g>)}
        {[0,20,40,60,80,100].map(v => <text key={v} x={36+3*v} y="172" textAnchor="middle">{v}</text>)}
        <text x="186" y="192" textAnchor="middle">{years}</text>
      </g>
      <polyline points={points} fill="none" stroke="var(--accent)" strokeWidth="2.5"/>
      <line x1={36+3*n} x2={36+3*n} y1={156-1.3*pv(n)} y2="156" stroke="currentColor" strokeDasharray="3 3"/>
      <circle cx={36+3*n} cy={156-1.3*pv(n)} r="4" fill="currentColor"/>
    </svg>
    <p aria-live="polite">{t("Tổng tiền nhận", "Total received", "Total reçu", "受取総額")} = {fmt(10*n)} {unit}
      <br/><strong>{t("Giá trị hôm nay", "Value today", "Valeur actuelle", "現在価値")} ≈ {fmt(pv(n))} {unit}</strong></p>
    <details>
      <summary>{t("Chứng minh bằng cách trừ hai cây", "Proof by subtracting two trees", "Démonstration par différence", "2本の木の差をとる証明")}</summary>
      <p>{t("Cây A cho tiền mãi từ cuối năm 1. Cây B cũng vậy nhưng bắt đầu từ cuối năm", "Tree A pays forever from year-end 1. Tree B starts at the end of year", "L’arbre A paie à perpétuité dès la fin de l’année 1. L’arbre B commence à la fin de l’année", "木Aは1年目の末から毎年永久に支払います。同じ金額を永久に支払う木Bの初回は第")}{' '}{n+1}{lang==="ja"?"年末。":"."}</p>
      <table style={{width:"100%"}}>
        <caption>{t("Khoản nhận mỗi năm", "Annual payment", "Versement annuel", "毎年の受取額")} ({unit})</caption>
        <thead><tr><th>{years}</th><th>{n===1?"1":"1–"+n}</th><th>{n+1} → ∞</th></tr></thead>
        <tbody>{[["A",10,10],["B",0,10],["A − B",10,0]].map(row =>
          <tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td><td>{row[2]}</td></tr>)}</tbody>
      </table>
      <p>{t(
        "Trừ B khỏi A thì các khoản sau năm n triệt tiêu. Ngay cuối năm n, cây B đáng giá 100 triệu vì còn đúng một năm tới lần nhận đầu. Chiết khấu 100 triệu về hôm nay qua n năm.",
        "Subtract B from A and all payments after year n cancel. At the end of year n, B is worth 100 million because its first payment is one year away. Discount that value back n years.",
        "En retranchant B de A, les versements après l’année n s’annulent. À la fin de l’année n, B vaut 100 millions car son premier versement arrive un an plus tard. Actualiser cette somme sur n années.",
        "AからBを引くとn年目より後の入金が相殺されます。n年目の末にはBの初回入金までちょうど1年なので、Bの価値は1億ドンです。これをn年分割り引きます。"
      )}</p>
      <p>PV(B) = 100 / {fmt(1.1)}<sup>{n}</sup> ≈ {fmt(delayed)}<br/>
        PV(A − B) ≈ 100 − {fmt(delayed)} ≈ {fmt(pv(n))}</p>
      <p>r &gt; 0, C &gt; 0 · PV(A) × r = C ⇒ PV(A) = C/r<br/>
        <strong>PVₙ = C/r − (C/r)/(1 + r)ⁿ = (C/r)[1 − (1 + r)⁻ⁿ]</strong></p>
    </details>
  </article>;
}
