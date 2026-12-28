import { useState } from "react";
import { financeText, type FinanceLanguage } from "../financeLocale.ts";
import { valueStream } from "./dcf.ts";
import { MoneyTrees } from "./MoneyTrees.tsx";
import "../personalFinance/personalFinance.css";

export function DcfStreams({ lang }: { lang: FinanceLanguage }) {
  const t = financeText(lang);
  const [inputs, setInputs] = useState(["10", "8", "5", "0"]);
  const [due, setDue] = useState(false);
  const fields = [
    [t("Khoản đầu C (triệu đồng)", "First payment C (million VND)", "Premier versement C (millions de VND)", "初回受取額 C（百万ドン）"), 0.01, 1000000],
    [t("Chiết khấu r (%/kỳ)", "Discount r (% per period)", "Actualisation r (% par période)", "割引率 r（%／期）"), -50, 100],
    [t("Số khoản n", "Payments n", "Nombre de versements n", "受取回数 n"), 1, 100],
    [t("Tăng trưởng g (%/kỳ)", "Growth g (% per period)", "Croissance g (% par période)", "成長率 g（%／期）"), -50, 100],
  ] as const;
  const values = inputs.map(s => /^-?(?:\d+([.,]\d*)?|[.,]\d+)$/.test(s.trim()) ? Number(s.replace(",", ".")) : NaN);
  const valid = fields.map(([, lo, hi], i) => {
    const x = values[i] ?? NaN;
    return x >= lo && x <= hi && (i !== 2 || Number.isInteger(x));
  });
  const [c = NaN, rate = NaN, n = NaN, growth = NaN] = values;
  const r = rate / 100, g = growth / 100;
  const pv = valid.every(Boolean) ? valueStream(c, r, n, g, due) : null;
  const fmt = (x: number) => x.toLocaleString(lang, { maximumSignificantDigits: 8 });
  return <section className="pf">
    <h3>{t("DCF · Niên kim và dòng tiền vĩnh viễn", "DCF · Annuities and perpetuities", "DCF · Annuités et rentes perpétuelles", "DCF法・有限年金と永久年金")}</h3>
    <MoneyTrees lang={lang} />
    <p>{t(
      "Nếu hôm nay gửi PV với lãi kép r mỗi kỳ, sau k kỳ ta có PV × (1 + r)ᵏ. Đảo phép tính để quy từng khoản tương lai về hôm nay, rồi cộng lại. Đó là phương pháp chiết khấu dòng tiền (DCF).",
      "An amount PV today grows to PV × (1 + r)ᵏ in k periods. Reverse this operation for each payment and add the present values. This is discounted cash flow (DCF).",
      "Un capital PV devient PV × (1 + r)ᵏ après k périodes. Inverser ce calcul pour chaque flux puis additionner les valeurs actuelles donne la valeur par actualisation des flux (DCF).",
      "現在の金額PVは複利でk期後にPV × (1 + r)ᵏになります。逆算して各入金を現在価値に割り引き、合計するのがDCF法です。"
    )}</p>
    <p>{t("Ví dụ giả định, nhận 10 triệu cuối mỗi năm với r = 8%. Nhận 5 lần thì hiện giá khoảng 39,93 triệu. Nhận mãi mãi thì hiện giá là 125 triệu.", "Example at 8% annually, 10 million VND each year-end is worth about 39.93 million for five payments or 125 million forever.", "À 8 % par an, 10 millions de VND en fin d’année valent environ 39,93 millions sur cinq ans ou 125 millions à perpétuité.", "年率8%で毎年末に1,000万ドンを受け取る例では、現在価値は5回なら約3,993万ドン、永久なら1億2,500万ドンです。")}</p>
    <details className="pf-card">
      <summary>{t("Chứng minh bằng cấp số nhân", "Proof by geometric series", "Démonstration par série géométrique", "等比級数による証明")}</summary>
      <p>{t("Giả sử C > 0, n nguyên dương, r > −1 cố định. Nhận C cuối mỗi kỳ, lần đầu tại t = 1. Đặt q = 1/(1 + r).", "Take C > 0, positive integer n and constant r > −1. Receive C at each period-end starting at t = 1. Set q = 1/(1 + r).", "Soient C > 0, n entier positif et r > −1 constant. On reçoit C en fin de période dès t = 1. Posons q = 1/(1 + r).", "C > 0、nは正の整数、r > −1は一定とし、初回をt = 1として毎期末にCを受け取ります。q = 1/(1 + r)と置きます。")}</p>
      <p>PVₙ = Cq + Cq² + … + Cqⁿ<br/>qPVₙ = Cq² + Cq³ + … + Cqⁿ⁺¹</p>
      <p>{t("Lấy dòng trên trừ dòng dưới, các số hạng ở giữa triệt tiêu.", "Subtract the second line from the first. The middle terms cancel.", "Soustraire la seconde ligne de la première élimine les termes communs.", "上の式から下の式を引くと、途中の項が消えます。")}</p>
      <p>(1 − q)PVₙ = Cq(1 − qⁿ)</p>
      <p>r ≠ 0 ⇒ q/(1 − q) = 1/r ⇒ <strong>PVₙ = C[1 − (1 + r)⁻ⁿ]/r</strong><br/>r = 0 ⇒ q = 1 ⇒ PVₙ = nC</p>
      <p>{t("Cho n tiến tới vô cùng. Nếu r > 0 thì 0 < q < 1 nên qⁿ → 0. Nếu −1 < r ≤ 0, từng khoản hiện giá ít nhất bằng C nên tổng phân kỳ.", "Let n tend to infinity. For r > 0, 0 < q < 1 so qⁿ → 0. For −1 < r ≤ 0 each term is at least C, so the sum diverges.", "Quand n tend vers l’infini, si r > 0 alors 0 < q < 1 et qⁿ → 0. Pour −1 < r ≤ 0 chaque terme vaut au moins C et la somme diverge.", "nを無限大にすると、r > 0なら0 < q < 1なのでqⁿ → 0です。−1 < r ≤ 0では各項がC以上なので発散します。")}</p>
      <strong>r &gt; 0 ⇒ PV∞ = C/r</strong>
      <h4>{t("Nếu khoản nhận tăng đều", "Growing payments", "Versements croissants", "受取額が一定率で増える場合")}</h4>
      <p>{t("Với g > −1 cố định, khoản thứ k là C(1 + g)ᵏ⁻¹. Sau chiết khấu, số hạng đầu là A = C/(1 + r), công bội mới là Q = (1 + g)/(1 + r). Trừ như trên.", "With constant g > −1, payment k is C(1 + g)ᵏ⁻¹. Discounting gives first term A = C/(1 + r) and ratio Q = (1 + g)/(1 + r). Repeat the subtraction.", "Avec g > −1 constant, le versement k vaut C(1 + g)ᵏ⁻¹. Après actualisation, le premier terme vaut A = C/(1 + r) et la raison Q = (1 + g)/(1 + r). Même soustraction.", "一定のg > −1で第k回の受取額はC(1 + g)ᵏ⁻¹です。割引後は初項A = C/(1 + r)、公比Q = (1 + g)/(1 + r)となり、同じ引き算が使えます。")}</p>
      <p>r ≠ g ⇒ PVₙ = A(1 − Qⁿ)/(1 − Q) = C(1 − Qⁿ)/(r − g)<br/>r = g ⇒ Q = 1 ⇒ PVₙ = nA<br/>Q &lt; 1 ⇔ r &gt; g ⇒ PV∞ = C/(r − g)</p>
      <p>{t("Nhận đầu kỳ dịch mọi khoản sớm một kỳ nên nhân cả hai hiện giá hữu hạn và vĩnh viễn (nếu hội tụ) với 1 + r.", "Beginning-of-period payments move every flow one period earlier. Multiply either finite present value or convergent perpetuity value by 1 + r.", "En début de période, chaque versement avance d’une période. Multiplier chaque valeur actuelle finie par 1 + r.", "期首払いでは各入金が1期早まるので、有限年金も収束する永久年金も現在価値を1 + r倍します。")}</p>
    </details>
    <p>{t("Dùng cùng đơn vị kỳ cho r và g. Đặt g = 0 để nhận số tiền cố định.", "Use the same period for r and g. Set g = 0 for level payments.", "Utiliser la même période pour r et g. Fixer g = 0 pour des versements constants.", "rとgの期間をそろえます。定額の場合はg = 0です。")}</p>
    <div className="pf-grid">{fields.map(([label, lo, hi], i) =>
      <label key={i} className="pf-field">{label}
        <input value={inputs[i]} aria-invalid={!valid[i]} onChange={e => setInputs(inputs.map((v,j) => i === j ? e.target.value : v))}/>
        {!valid[i] && <small role="alert">{i === 2 ? "n ∈ {1, 2, …, 100}" : `${lo} ≤ x ≤ ${hi}`}</small>}
      </label>)}</div>
    <label><input type="checkbox" checked={due} onChange={e => setDue(e.target.checked)}/> {t("Nhận đầu kỳ (lần đầu ngay hôm nay)", "Beginning of period (first payment today)", "Début de période (premier versement aujourd’hui)", "期首払い（初回は今日）")}</label>
    <div className="pf-out" aria-live="polite">{pv && <>
      <strong>{t("Hiện giá (triệu đồng)", "Present value (million VND)", "Valeur actuelle (millions de VND)", "現在価値（百万ドン）")}</strong>
      <p>{t("Hữu hạn","Finite","Durée limitée","有限")} · PV({n}) ≈ {fmt(pv.finite)}</p>
      <p>{t("Vĩnh viễn","Perpetual","À perpétuité","永久")} · {pv.perpetual === null ? t("Không hội tụ vì r ≤ g", "Diverges because r ≤ g", "Divergence car r ≤ g", "r ≤ g のため発散") : "PV∞ ≈ " + fmt(pv.perpetual)}</p>
    </>}</div>
    <details><summary>{t("Tự thử · Nhận 10 triệu mỗi cuối năm mãi mãi, r = 8%. Nếu chỉ nhận từ cuối năm 3 thì hôm nay đáng giá bao nhiêu?", "Try it · At 8%, what is 10 million every year forever starting at the end of year 3 worth today?", "Exercice · À 8 %, combien valent aujourd’hui 10 millions par an à perpétuité dès la fin de l’année 3 ?", "練習・年率8%で3年目末から毎年1,000万ドンを永久に受け取る場合の現在価値は？")}</summary>
      <p>{t("Gợi ý · Định giá một kỳ trước lần nhận đầu tiên.", "Hint · Value it one period before the first payment.", "Indice · Évaluer une période avant le premier versement.", "ヒント・初回受取の1期前で評価します。")}</p>
      <details><summary>{t("Lời giải", "Solution", "Solution", "解答")}</summary>PV₂ = 10/0.08 = 125 ⇒ PV₀ = 125/1.08² ≈ {fmt(125/1.08**2)}</details>
    </details>
  </section>;
}
