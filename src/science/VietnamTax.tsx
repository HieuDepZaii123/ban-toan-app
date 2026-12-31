import { financeText, type FinanceLanguage } from "./financeLocale.ts";
import { Graph } from "./EconomicsMathLab.tsx";
import type { Pt } from "./EconomicsMathLab.tsx";
import { VietnamTryIt } from "./VietnamTryIt.tsx";
import { CAPITAL_INCOME_RATE, CIT_STANDARD, DEPENDANT_DEDUCTION, PERSONAL_DEDUCTION, SECURITIES_TRANSFER_RATE, cappedShield, millerGain, monthlyPit } from "./vnTax.ts";

const f = (n: number, lang: FinanceLanguage, d = 2) => {
  const s = d === 0 ? n.toFixed(0) : n.toFixed(d).replace(/\.?0+$/, "");
  return lang === "vi" || lang === "fr" ? s.replace(".", ",") : s;
};
const pct = (x: number, lang: FinanceLanguage) => `${f(x * 100, lang, 1)}%`;

const grossGrid = Array.from({ length: 301 }, (_, i) => i / 2);
const avgCurve: Pt[] = grossGrid.map(g => [g, monthlyPit(g, 0).average * 100]);
const margCurve: Pt[] = [[0, 0]];
for (const [x, rate] of [[15.5, 5], [25.5, 10], [45.5, 20], [75.5, 30], [115.5, 35], [150, 35]] as const) {
  margCurve.push([x, margCurve[margCurve.length - 1]![1]], [x, rate]);
}

const sources: readonly (readonly [string, string])[] = [
  ["192/VBHN-VPQH · 2026", "https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/12/192-vbhn-vpqh.signed.pdf#page=9"],
  ["132/2020/NĐ-CP · 16.3", "https://datafiles.chinhphu.vn/cpp/files/vbpq/2020/11/132.signed.pdf#page=22"],
  ["PwC Vietnam, PIT Law newsbrief", "https://www.pwc.com/vn/en/publications/2025/251212-new-personal-income-tax-law.pdf"],
  ["KPMG, PIT regulations", "https://kpmg.com/vn/en/insights/2026/07/vietnam-issue-the-new-personal-income-tax-regulations.html"],
  ["Vietnam Briefing, PIT law", "https://www.vietnam-briefing.com/news/vietnams-personal-income-tax-law.html/"],
  ["PwC Tax Summaries, group taxation (interest cap)", "https://taxsummaries.pwc.com/Vietnam/Corporate/Group-taxation"],
  ["Deloitte, Decree 20/2025 on transfer pricing", "https://www.deloitte.com/southeast-asia/en/services/tax/perspectives/decree-20-tp-en.html"],
  ["Vanzbon, CIT guide 2026", "https://www.vanzbon.vn/en/vietnam-corporate-income-tax-guide-2026/"],
];

/** Vietnam worked example for the tax part of M&M. Amounts are hypothetical; rates come from advisory summaries. */
export function VietnamTax({ lang }: { lang: FinanceLanguage }) {
  const tr = financeText(lang);
  const ok = cappedShield(240, 1000), over = cappedShield(400, 1000);
  const persons = [
    { k: tr("Độc thân, lương 30 triệu", "Single, salary 30m"), gross: 30, dep: 0 },
    { k: tr("1 người phụ thuộc, 50 triệu", "1 dependant, 50m"), gross: 50, dep: 1 },
    { k: tr("Độc thân, 150 triệu", "Single, 150m"), gross: 150, dep: 0 },
  ].map(p => ({ ...p, r: monthlyPit(p.gross, p.dep) }));
  const same = millerGain(CIT_STANDARD, CAPITAL_INCOME_RATE, CAPITAL_INCOME_RATE);
  const hyp = millerGain(CIT_STANDARD, CAPITAL_INCOME_RATE, 0.35);
  return (
    <section aria-labelledby="vn-tax-h">
      <h3 id="vn-tax-h">{tr("Ví dụ thuế Việt Nam", "Vietnam tax example")}</h3>
      <p className="lecture-note">{tr("Ví dụ giả định cho kỳ tính thuế 2026, không phải tư vấn thuế.", "Illustrations for tax year 2026, not tax advice.", "Exemples pour 2026, sans valeur de conseil fiscal.", "2026年課税期間の計算例で、税務上の助言ではありません。")}</p>
      <h4>{tr("Giả định của ví dụ", "Assumptions of the example")}</h4>
      <ul>
        <li>{tr("Doanh nghiệp nộp thuế suất chuẩn 20%, không dùng ưu đãi hay miễn giảm, và luôn có lãi đủ để dùng hết khoản được trừ.", "The firm pays the standard 20% rate, uses no incentives or exemptions, and always has enough profit to use every deduction.")}</li>
        <li>{tr("Giả định nợ vĩnh viễn, lãi 8%, EBITDA 1.000 tỷ, doanh nghiệp thuộc diện áp trần và không có lãi tiền gửi hay cho vay.", "Assume perpetual debt at 8%, EBITDA of VND 1,000bn, a firm subject to the cap and no interest income.", "Dette perpétuelle à 8 %, EBITDA de 1 000 milliards de VND, entreprise soumise au plafond sans produits d’intérêts.", "永久債務、年利8%、EBITDAは1兆ドン、上限適用対象で受取利息なしと仮定します。")}</li>
        <li>{tr("Bỏ qua chi phí khó khăn tài chính, chi phí đại diện và phần dư chuyển sang năm sau (nên lá chắn 'mất' có thể được lấy lại một phần).", "Distress costs, agency costs and the carry-forward of the excess are ignored (so the 'lost' shield may be partly recovered later).")}</li>
        <li>{tr("Nhà đầu tư là cá nhân cư trú; ví dụ Miller chỉ dùng T_d = 35% như giả định minh họa, không phải mức thuế có thật cho lãi.", "Investors are resident individuals; the Miller example uses T_d = 35% only as an illustration, not a real rate on interest.")}</li>
        <li>{tr("Thuế lương: chỉ một nguồn thu nhập lương, tính theo tháng, không có bảo hiểm bắt buộc hay giảm trừ khác, dùng biểu 5 bậc và mức giảm trừ như các nguồn tóm tắt.", "Salary tax: one salary income, computed monthly, no mandatory insurance or other deductions, using the 5-bracket table and deductions as the summaries state.")}</li>
        <li>{tr("Thuế lương của cá nhân cư trú theo Điều 9 và 10, văn bản hợp nhất 192/VBHN-VPQH. Kiểm tra điều kiện giảm trừ khi áp dụng.", "Resident salary tax follows Articles 9 and 10 of 192/VBHN-VPQH. Check eligibility for deductions.", "Salaires des résidents selon les articles 9 et 10 du texte 192/VBHN-VPQH. Vérifiez les conditions de déduction.", "居住者の給与は統合文書192/VBHN-VPQH第9・10条に基づきます。控除要件をご確認ください。")}</li>
      </ul>
      <h4>{tr("1. Thuế doanh nghiệp: lá chắn thuế và trần lãi vay", "1. Corporate tax: the shield and the interest cap")}</h4>
      <p>{tr(
        `Thuế suất thuế thu nhập doanh nghiệp tiêu chuẩn là ${pct(CIT_STANDARD, lang)}, nên T_c = 0,2 trong công thức V_L = V_U + T_c·D. Công ty nhỏ có thể được thuế suất ưu đãi thấp hơn, nhưng các nguồn lệch nhau về ngưỡng doanh thu nên bài này không dùng.`,
        `The standard corporate income tax rate is ${pct(CIT_STANDARD, lang)}, so T_c = 0.2 in V_L = V_U + T_c·D. Small firms may get lower rates, but sources disagree on the revenue thresholds, so this page does not use them.`, "Le taux retenu est de 20 %, soit T_c = 0,2 dans V_L = V_U + T_c·D. Les taux réduits sont exclus de cet exemple.", "例では法人税率を20%とし、V_L = V_U + T_c·D の T_c は0.2です。軽減税率は考慮しません。")}</p>
      <p>{tr("Khoản 3 Điều 16 NĐ 132/2020 giới hạn lãi vay ròng với doanh nghiệp có giao dịch liên kết thuộc phạm vi áp dụng. Ví dụ dùng 30% EBITDA làm gần đúng. Phần vượt có thể chuyển tối đa 5 năm nếu đủ điều kiện.", "Article 16(3) of Decree 132/2020 caps net interest for covered firms with related-party transactions. We approximate the ceiling by 30% of EBITDA. Eligible excess may carry forward for up to five years.", "L’article 16 § 3 du décret 132/2020 limite les intérêts nets des entreprises visées ayant des transactions liées. Plafond estimé à 30 % de l’EBITDA, report possible sur cinq ans sous conditions.", "政令132/2020第16条第3項に基づく関連者取引の対象企業の純支払利息上限をEBITDAの30%で近似します。超過分は条件により最長5年繰り越せます。")}</p>
      <div role="region" tabIndex={0} aria-label={tr("EBITDA 1.000 tỷ đồng, lãi vay 8% (giả định)", "EBITDA VND 1,000bn, 8% interest (hypothetical)")} style={{ overflowX: "auto", maxWidth: "100%", minWidth: 0 }}>
      <table>
        <caption>{tr("EBITDA 1.000 tỷ đồng, lãi vay 8% (giả định)", "EBITDA VND 1,000bn, 8% interest (hypothetical)")}</caption>
        <thead><tr>
          <th scope="col">{tr("Nợ (tỷ)", "Debt (bn)")}</th><th scope="col">{tr("Lãi (tỷ)", "Interest (bn)")}</th>
          <th scope="col">{tr("Được trừ (tỷ)", "Deductible (bn)")}</th><th scope="col">{tr("Lá chắn thực (tỷ)", "Actual shield (bn)")}</th>
          <th scope="col">{tr("Lá chắn mất (tỷ)", "Shield lost (bn)")}</th>
        </tr></thead>
        <tbody>
          {([[3000, ok], [5000, over]] as const).map(([d, c]) => <tr key={d}>
            <th scope="row">{f(d, lang, 0)}</th><td>{f(d * 0.08, lang, 0)}</td><td>{f(c.deductible, lang, 0)}</td><td>{f(c.shield, lang, 0)}</td><td>{f(c.lost, lang, 0)}</td>
          </tr>)}
        </tbody>
      </table>
      </div>
      <p>{tr(
        "Nợ 3.000 tỷ: lãi 240 nằm dưới trần 300, lá chắn đủ 0,2 × 240 = 48. Nợ 5.000 tỷ: lãi 400 vượt trần, chỉ 300 được trừ, lá chắn 60 thay vì 80. Từ điểm vượt trần, vay thêm không còn cho lá chắn thuế biên, chỉ còn tăng rủi ro. Đây là lý do thực tế để D* thấp hơn mô hình thuần túy.",
        "Debt 3,000bn: interest 240 is under the 300 cap, so the shield is the full 0.2 × 240 = 48. Debt 5,000bn: interest 400 breaches the cap, only 300 is deductible, so the shield is 60 instead of 80. Past the cap, extra borrowing earns no marginal tax shield and only adds risk. That is a practical reason for D* to sit below the pure model.")}</p>
      <h4>{tr("2. Thuế cá nhân đánh lên nhà đầu tư", "2. Personal tax on investors")}</h4>
      <ul>
        <li>{tr(`Cổ tức và thu nhập từ đầu tư vốn: ${pct(CAPITAL_INCOME_RATE, lang)}. Lãi tiền gửi ngân hàng và lãi trái phiếu chính phủ được miễn. Ví dụ cổ tức 100 triệu nộp 5 triệu.`, `Dividends and capital-investment income: ${pct(CAPITAL_INCOME_RATE, lang)}. Bank deposit interest and government-bond interest are exempt. Example: a dividend of 100m bears 5m.`, "Dividendes : 5 %, soit 5 millions sur 100 millions. Les intérêts des dépôts bancaires et des obligations d’État sont exonérés.", "配当は5%で、1億ドンに対し500万ドンです。銀行預金と国債の利子は非課税です。")}</li>
        <li>{tr(`Chuyển nhượng chứng khoán: ${pct(SECURITIES_TRANSFER_RATE, lang)} trên giá bán mỗi lần, kể cả khi lỗ. Bán 1.000 triệu nộp 1 triệu.`, `Securities transfers: ${pct(SECURITIES_TRANSFER_RATE, lang)} of the sale price each time, even at a loss. Selling 1,000m bears 1m.`, "Cession de titres : 0,1 % du prix de vente, même à perte. Pour un milliard de VND, cela représente un million.", "証券譲渡は損失があっても売却額の0.1%。10億ドンなら100万ドンです。")}</li>
      </ul>
      <p>{tr(
        `Miller (1977): lợi ích ròng của nợ = 1 − (1 − T_c)(1 − T_e)/(1 − T_d). Nếu lãi trái phiếu và cổ tức cùng chịu ${pct(CAPITAL_INCOME_RATE, lang)} thì T_e = T_d và lợi ích = T_c = ${pct(same, lang)}: thuế cá nhân triệt tiêu nhau. Nếu thu nhập từ lãi bị đánh nặng hơn nhiều (giả định T_d = 35%) thì lợi ích còn ${pct(hyp, lang)}, tức nợ gây bất lợi thuế. Với người cho vay là ngân hàng (chịu thuế doanh nghiệp, không phải thuế cá nhân), phép tính trên không áp dụng trực tiếp.`,
        `Miller (1977): net gain from debt = 1 − (1 − T_c)(1 − T_e)/(1 − T_d). If bond interest and dividends both bear ${pct(CAPITAL_INCOME_RATE, lang)}, then T_e = T_d and the gain equals T_c = ${pct(same, lang)}: personal taxes cancel. If interest were taxed far more heavily (hypothetical T_d = 35%) the gain falls to ${pct(hyp, lang)}, a tax disadvantage to debt. When the lender is a bank (taxed as a company, not as a person) this calculation does not apply directly.`, "Miller (1977) : avantage net = 1 − (1 − T_c)(1 − T_e)/(1 − T_d). Si T_e = T_d = 5 %, il reste 20 %. Pour T_d = 35 % (hypothèse), il tombe à −16,9 %. Ce calcul ne vaut pas directement pour une banque.", "ミラー（1977年）の純便益は 1 − (1 − T_c)(1 − T_e)/(1 − T_d)。配当と利子がともに5%なら20%、仮に利子税率が35%なら−16.9%です。銀行には直接適用できません。")}</p>
      <h4>{tr("3. Thuế thu nhập cá nhân từ tiền lương", "3. Personal income tax on salary")}</h4>
      <p>{tr(
        `Biểu lũy tiến 5 bậc theo tháng: 5% đến 10 triệu, 10% đến 30, 20% đến 60, 30% đến 100, 35% trên 100 (triệu đồng thu nhập tính thuế). Giảm trừ bản thân ${f(PERSONAL_DEDUCTION, lang, 1)} triệu và mỗi người phụ thuộc ${f(DEPENDANT_DEDUCTION, lang, 1)} triệu mỗi tháng. Bảng bỏ qua bảo hiểm bắt buộc và khoản giảm trừ khác.`,
        `Five monthly progressive brackets: 5% up to 10, 10% up to 30, 20% up to 60, 30% up to 100, 35% above 100 (million VND of taxable income). Personal deduction ${f(PERSONAL_DEDUCTION, lang, 1)}m and ${f(DEPENDANT_DEDUCTION, lang, 1)}m per dependant per month. The table ignores mandatory insurance and other deductions.`, "Revenu mensuel imposable en millions de VND : 5 % jusqu’à 10, 10 % de 10 à 30, 20 % de 30 à 60, 30 % de 60 à 100 et 35 % au-delà. Déductions mensuelles de 15,5 millions pour le contribuable et de 6,2 par personne à charge. Tableau hors assurances et autres déductions.", "月間課税所得のうち1,000万ドンまで5%、以降3,000万まで10%、6,000万まで20%、1億まで30%、超過分は35%。月額控除は本人1,550万ドン、扶養親族1人につき620万ドン。表では保険料などの控除を省略しています。")}</p>
      <div role="region" tabIndex={0} aria-label={tr("Thuế lương theo tháng (triệu đồng)", "Monthly salary tax (million VND)")} style={{ overflowX: "auto", maxWidth: "100%", minWidth: 0 }}>
      <table>
        <caption>{tr("Thuế lương theo tháng (triệu đồng)", "Monthly salary tax (million VND)")}</caption>
        <thead><tr>
          <th scope="col">{tr("Trường hợp", "Case")}</th><th scope="col">{tr("Tính thuế", "Taxable")}</th>
          <th scope="col">{tr("Thuế", "Tax")}</th><th scope="col">{tr("Bình quân", "Average")}</th><th scope="col">{tr("Biên", "Marginal")}</th>
        </tr></thead>
        <tbody>{persons.map(p => <tr key={p.k}>
          <th scope="row">{p.k}</th><td>{f(p.r.taxable, lang)}</td><td>{f(p.r.tax, lang, 3)}</td><td>{pct(p.r.average, lang)}</td><td>{pct(p.r.marginal, lang)}</td>
        </tr>)}</tbody>
      </table>
      </div>
      <p>{tr("Lương 150 triệu chịu thuế 32,575 triệu, bình quân 21,7%. Chỉ phần thu nhập tính thuế trên 100 triệu chịu 35%.", "At 150m gross, tax is 32.575m (21.7%). Only taxable income above 100m bears 35%.", "Sur 150 millions bruts, l’impôt atteint 32,575 millions (21,7 %). Seule la fraction imposable au-delà de 100 millions est taxée à 35 %.", "月給1億5千万ドンの税額は3,257万5千ドン（21.7%）。課税所得のうち1億ドン超の部分だけに35%がかかります。")}</p>
      <h4>{tr("4. Thuế lũy tiến: hiểu qua đồ thị", "4. Progressive tax: reading the graph")}</h4>
      <figure className="econ-figure">
        <Graph title={tr("Thuế bình quân và thuế biên theo lương gộp (độc thân)", "Average and marginal rate by gross salary (single)")}
          xLabel={tr("Lương gộp (triệu/tháng)", "Gross salary (m/month)")} yLabel={tr("Thuế suất (%)", "Rate (%)")}
          xDomain={[0, 150]} yDomain={[0, 40]} xTicks={[0, 30, 60, 90, 120, 150]} yTicks={[0, 10, 20, 30, 40]}
          curves={[
            { points: margCurve, color: "var(--clay)", label: tr("Thuế biên", "Marginal rate") },
            { points: avgCurve, color: "var(--accent)", label: tr("Thuế bình quân", "Average rate") },
          ]} />
        <figcaption>{tr(
          "Thuế biên nhảy theo bậc (0%, 5%, 10%, 20%, 30%, 35%), thuế bình quân tăng mượt và luôn nằm dưới thuế biên. Dưới 15,5 triệu hai đường đều bằng 0 do giảm trừ bản thân.",
          "The marginal rate jumps by bracket (0%, 5%, 10%, 20%, 30%, 35%); the average rises smoothly and always sits below it. Under 15.5m both are 0 because of the personal deduction.")}</figcaption>
      </figure>
      <ul>
        <li>{tr("Mỗi đồng chỉ chịu thuế suất của bậc nó rơi vào. Tăng lương 30 lên 31 triệu (độc thân) chỉ nộp thêm 0,1 triệu và thực nhận tăng 0,9 triệu.", "Each dong bears only the rate of the bracket it falls in. Raising pay from 30 to 31m (single) adds only 0.1m of tax and take-home rises by 0.9m.")}</li>
        <li>{tr("Lương 30 triệu, thêm một người phụ thuộc làm thu nhập tính thuế giảm từ 14,5 xuống 8,3 triệu. Thuế giảm 0,95 − 0,415 = 0,535 triệu vì khoản giảm trừ đi qua cả bậc 10% và 5%.", "At 30m gross, one dependant reduces taxable income from 14.5m to 8.3m. Tax falls by 0.95 − 0.415 = 0.535m across the 10% and 5% brackets.", "Pour 30 millions bruts, une personne à charge ramène le revenu imposable de 14,5 à 8,3 millions. Le gain de 0,95 − 0,415 = 0,535 million couvre les tranches à 10 % et 5 %.", "月給3,000万ドンで扶養親族が1人増えると課税所得は1,450万から830万ドンへ。10%と5%の区分をまたぎ、税額は95万 − 41万5千 = 53万5千ドン減ります。")}</li>
        <li>{tr("Thuế bình quân không bao giờ vượt 35% và chỉ tiến dần tới đó khi lương rất lớn.", "The average rate never reaches 35%; it only approaches it for very high pay.")}</li>
      </ul>
      <VietnamTryIt lang={lang} />
      <p>{tr("Văn bản pháp luật và tài liệu tham khảo", "Legislation and further reading", "Textes législatifs et références", "法令・参考資料")}</p>
      <ul>{sources.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{n}</a></li>)}</ul>
    </section>
  );
}
