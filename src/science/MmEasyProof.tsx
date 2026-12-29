import { MathText } from "../ui/MathText.tsx";
import { Graph } from "./EconomicsMathLab.tsx";
import type { Pt } from "./EconomicsMathLab.tsx";
import { mmPerfect, mmTradeoff, mmWithTax } from "./mmTheorem.ts";
import { arbitrageProfit } from "./mmEasy.ts";

const ACCENT = "var(--accent)";
const MUTED = "var(--muted)";
const CLAY = "var(--clay)";
const OK = "var(--ok)";

type Pair2 = readonly [string, string];
const barriers: readonly (readonly [Pair2, Pair2, Pair2])[] = [
  [["Không có thuế", "No taxes"],
   ["Thuế doanh nghiệp cho phép trừ lãi vay; thuế cá nhân đánh lên lãi trái phiếu và cổ tức có thể bù một phần (Miller, 1977).", "Corporate tax lets firms deduct interest; personal taxes on interest and equity income can offset part of it (Miller, 1977)."],
   ["Giá trị tăng khoảng T_c·D khi nợ vĩnh viễn; WACC giảm khi D tăng.", "Value rises by about T_c·D for perpetual debt; WACC falls as D rises."]],
  [["Không chi phí phá sản và khó khăn tài chính", "No bankruptcy or distress costs"],
   ["Phí pháp lý, bán tài sản gấp, mất khách hàng và nhân tài khi nợ cao.", "Legal fees, fire sales, lost customers and staff when debt is high."],
   ["Trừ vào giá trị khi D lớn; tạo ra điểm D* tối ưu và WACC dạng chữ U.", "Subtracts value at high D; creates an optimum D* and a U-shaped WACC."]],
  [["Không phí giao dịch, thông tin đầy đủ", "No transaction costs, full information"],
   ["Phí mua bán, chênh lệch giá mua bán, hạn mức ký quỹ và giới hạn bán khống.", "Trading fees, bid–ask spreads, margin limits and short-selling limits."],
   ["Arbitrage không còn miễn phí nên V_L chỉ cần nằm trong một dải quanh V_U, không phải đúng bằng V_U.", "Arbitrage is no longer free, so V_L only needs to lie in a band around V_U, not equal it."]],
  [["Công ty và cá nhân vay cùng lãi suất, nợ không rủi ro", "Firms and individuals borrow at one rate; debt is risk-free"],
   ["Cá nhân thường vay đắt hơn công ty; lãi vay của công ty tăng theo mức nợ do rủi ro tín dụng.", "Individuals usually borrow dearer than firms; a firm's rate rises with leverage because of credit risk."],
   ["Vay hộ bằng công ty không còn tương đương vay cá nhân; K_D thay đổi theo D nên công thức K_L đơn giản không còn đúng.", "Corporate borrowing is no longer equivalent to personal borrowing; K_D varies with D, so the simple K_L formula no longer holds."]],
  [["Không xung đột lợi ích, thông tin đối xứng", "No agency conflicts, symmetric information"],
   ["Ban quản lý biết nhiều hơn nhà đầu tư; cổ đông và chủ nợ có lợi ích khác nhau (Jensen–Meckling, 1976).", "Managers know more than investors; shareholders and lenders have different interests (Jensen–Meckling, 1976)."],
   ["Nợ có thể kỷ luật quản lý (tăng giá trị) hoặc kích thích chuyển rủi ro sang chủ nợ (giảm giá trị). Thông tin bất cân xứng dẫn đến thứ tự ưu tiên nguồn vốn (Myers–Majluf, 1984).", "Debt can discipline managers (adds value) or encourage shifting risk to lenders (subtracts value). Information gaps give a financing pecking order (Myers–Majluf, 1984)."]],
  [["Cách tài trợ không đổi chính sách đầu tư", "Financing does not change investment policy"],
   ["Công ty nợ nặng có thể bỏ dự án tốt vì lợi ích rơi vào chủ nợ (nợ đè, Myers, 1977).", "A heavily indebted firm may skip good projects because the gains go to lenders (debt overhang, Myers, 1977)."],
   ["Dòng tiền hoạt động X giảm khi D tăng, nên V_L < V_U + T_c·D.", "Operating cash flow X falls as D rises, so V_L < V_U + T_c·D."]],
];

/** Plain-language proof of Modigliani–Miller with one running numeric example (all amounts hypothetical). */
export function MmEasyProof({ lang }: { lang: "vi" | "en" }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const Vu = 1000, Ku = 0.12, Kd = 0.06, D = 300, Tc = 0.2, b = 0.2;
  const perfect = mmPerfect(Vu, D, Ku, Kd);
  const tax = mmWithTax(Vu, D, Ku, Kd, Tc);
  const alpha = 0.1;
  const overpriced = 1100;
  const profit = arbitrageProfit(Vu, overpriced, D, alpha);
  const steps = Array.from({ length: 29 }, (_, i) => i * 25);
  const wacc = (f: (d: number) => { wacc: number } | null): Pt[] =>
    steps.flatMap(d => { const r = f(d); return r ? [[d, r.wacc * 100] as Pt] : []; });
  const star = mmTradeoff(Vu, 0, Ku, Kd, Tc, b)?.optimalDebt ?? 500;
  const starWacc = (mmTradeoff(Vu, star, Ku, Kd, Tc, b)?.wacc ?? Ku) * 100;
  return (
    <section className="policy econ-lab" aria-labelledby="mm-easy-title">
      <h2 id="mm-easy-title">{tr("Chứng minh M&M bằng logic đơn giản", "The M&M proof in plain logic")}</h2>
      <p>{tr(
        "Ví dụ giả định xuyên suốt: công ty tạo ra dòng tiền hoạt động X = 120 mỗi năm, mãi mãi. Nếu không vay, giá trị V_U = 1.000 (chi phí vốn K_U = 12%). Nếu vay D = 300 với lãi K_D = 6%, phần còn lại thuộc cổ đông.",
        "Running hypothetical example: the firm produces operating cash flow X = 120 a year, forever. With no debt its value is V_U = 1,000 (cost of capital K_U = 12%). If it borrows D = 300 at K_D = 6%, shareholders own the rest.",
      )}</p>
      <ol>
        <li><strong>{tr("Giá trị đến từ dòng tiền, không từ cách chia.", "Value comes from cash flow, not from how it is split.")}</strong> {tr(
          "Dòng tiền 120/năm là chiếc bánh. Chủ nợ nhận 6% × 300 = 18. Cổ đông nhận 120 − 18 = 102. Tổng vẫn 120. Cắt bánh khác đi không làm bánh to hơn.",
          "The 120 a year is the pie. Lenders receive 6% × 300 = 18. Shareholders receive 120 − 18 = 102. The total is still 120. Slicing the pie differently does not make it bigger.")}</li>
        <li><strong>{tr("Nhà đầu tư tự vay được, nên không trả thêm tiền cho việc công ty vay hộ.", "Investors can borrow themselves, so they will not pay extra for the firm doing it.")}</strong> {tr(
          "Thị trường hoàn hảo: không thuế, không phí, ai cũng vay với lãi 6%. Vay ở công ty hay tự vay đều cho cùng kết quả, nên giá phải bằng nhau.",
          "Perfect market: no tax, no fees, everyone borrows at 6%. Borrowing inside the firm or on your own gives the same result, so prices must match.")}</li>
        <li><strong>{tr("Thử nếu công ty có nợ được định giá cao hơn: V_L = 1.100.", "Test an overpriced levered firm: V_L = 1,100.")}</strong> {tr(
          `Vốn cổ phần của L khi đó là 1.100 − 300 = 800. Bạn đang giữ 10% cổ phần L (giá 80, nhận 10% × 102 = 10,2 mỗi năm). Bán đi, vay cá nhân 10% × 300 = 30, rồi mua 10% cổ phần công ty không nợ U giá 100. Dòng tiền mới: 10% × 120 − 6% × 30 = 12 − 1,8 = 10,2 mỗi năm, y hệt trước. Bạn còn dư 80 + 30 − 100 = ${profit} tiền mặt, không rủi ro thêm. Lãi tức thì đó làm giá L bị đẩy xuống.`,
          `L's equity is then 1,100 − 300 = 800. You hold 10% of L (cost 80, receiving 10% × 102 = 10.2 a year). Sell it, borrow 10% × 300 = 30 personally, and buy 10% of the unlevered firm U for 100. New cash flow: 10% × 120 − 6% × 30 = 12 − 1.8 = 10.2 a year, identical. You keep 80 + 30 − 100 = ${profit} in cash, with no added risk. That instant gain pushes L's price down.`)}</li>
        <li><strong>{tr("Nếu L rẻ hơn (V_L < 1.000) thì làm ngược lại.", "If L is cheaper (V_L < 1,000), do the reverse.")}</strong> {tr(
          "Mua cổ phần và nợ của L, bán U: cũng thu về lãi không rủi ro. Vậy chỉ còn một giá không có lãi tức thì:",
          "Buy L's shares and debt and sell U: again a risk-free gain. The only price with no instant gain is")} <MathText text="$V_L = V_U$." /> {tr("(Mệnh đề I.)", "(Proposition I.)")}</li>
        <li><strong>{tr("Vì sao WACC không đổi?", "Why WACC stays put")}</strong> {tr(
          `Vì tổng dòng tiền 120 và tổng giá trị 1.000 không đổi, chi phí vốn bình quân vẫn 120 ÷ 1.000 = 12%. Cổ đông L nhận 102 trên vốn 700, tức K_L ≈ ${((perfect?.costOfEquity ?? 0) * 100).toFixed(2).replace(".", ",")}% cao hơn 12% vì gánh thêm rủi ro đòn bẩy. Công thức: K_L = K_U + (D/E)(K_U − K_D). Phần nợ rẻ hơn bù đúng phần vốn cổ phần đắt hơn. (Mệnh đề II.)`,
          `Total cash flow 120 and total value 1,000 do not change, so the average cost of capital is still 120 ÷ 1,000 = 12%. L's shareholders get 102 on equity of 700, so K_L ≈ ${((perfect?.costOfEquity ?? 0) * 100).toFixed(2)}%, above 12% because they carry the leverage risk. Formula: K_L = K_U + (D/E)(K_U − K_D). Cheaper debt exactly offsets costlier equity. (Proposition II.)`)}</li>
        <li><strong>{tr("Thêm thuế: Nhà nước nhường một phần.", "Add tax: the state gives something back.")}</strong> {tr(
          `Lãi vay được trừ khi tính thuế, nên mỗi năm công ty tiết kiệm T_c × lãi = 20% × 18 = 3,6. Giá trị hiện tại của khoản tiết kiệm vĩnh viễn, chiết khấu tại K_D = 6%, là 3,6 ÷ 0,06 = 60 = T_c·D. Do đó V_L = 1.000 + 60 = ${tax?.leveredValue.toLocaleString("vi-VN")}.`,
          `Interest is deductible, so each year the firm saves T_c × interest = 20% × 18 = 3.6. The present value of that perpetual saving, discounted at K_D = 6%, is 3.6 ÷ 0.06 = 60 = T_c·D. So V_L = 1,000 + 60 = ${tax?.leveredValue.toLocaleString("en-US")}.`)}</li>
        <li><strong>{tr("Thực tế không vay vô hạn.", "Real firms do not borrow without limit.")}</strong> {tr(
          "Nợ quá cao làm tăng chi phí khó khăn tài chính (phá sản, mất khách, mất nhân tài). Giá trị = V_U + T_c·D − B(D) đạt cực đại ở mức nợ vừa phải, còn WACC thấp nhất ở đúng điểm đó. Dạng B(D) dưới đây chỉ để minh họa.",
          "Too much debt raises distress costs (bankruptcy, lost customers, lost staff). Value = V_U + T_c·D − B(D) peaks at a moderate debt level, and WACC is lowest at the same point. The form of B(D) below is only illustrative.")}</li>
      </ol>
      <div className="econ-pair">
        <figure className="econ-figure">
          <Graph title={tr("Lãi không rủi ro khi V_L lệch khỏi V_U (dấu − là chiều ngược lại)", "Risk-free gain when V_L departs from V_U (negative = the reverse trade)")}
            xLabel="V_L" yLabel={tr("Lãi cho α = 10%", "Gain for α = 10%")}
            xDomain={[900, 1100]} yDomain={[-10, 10]} xTicks={[900, 950, 1000, 1050, 1100]} yTicks={[-10, 0, 10]}
            curves={[
              { points: [[900, arbitrageProfit(Vu, 900, D, alpha)], [1100, arbitrageProfit(Vu, 1100, D, alpha)]], color: CLAY, label: tr("Lãi chênh lệch", "Arbitrage gain") },
              { points: [[900, 0], [1100, 0]], color: MUTED, label: "0", dashed: true },
            ]}
            guides={[[Vu, 0]]}
            markers={[{ x: Vu, y: 0, color: OK, label: "V_U" }, { x: overpriced, y: profit, color: CLAY }]} />
          <figcaption>{tr(
            "Lãi chỉ bằng 0 khi V_L = V_U = 1.000. Ở V_L = 1.100, mỗi 10% cổ phần cho lãi 10.",
            "The gain is zero only at V_L = V_U = 1,000. At V_L = 1,100, each 10% stake earns 10.")}</figcaption>
        </figure>
        <figure className="econ-figure">
          <Graph title={tr("WACC theo mức nợ: đứng yên, giảm, rồi đánh đổi", "WACC by debt level: flat, falling, then the trade-off")}
            xLabel={tr("Nợ D", "Debt D")} yLabel="WACC (%)"
            xDomain={[0, 700]} yDomain={[6, 13]} xTicks={[0, 200, 400, 600]} yTicks={[6, 8, 10, 12]}
            curves={[
              { points: wacc(d => mmPerfect(Vu, d, Ku, Kd)), color: MUTED, label: tr("Không thuế", "No tax"), dashed: true },
              { points: wacc(d => mmWithTax(Vu, d, Ku, Kd, Tc)), color: ACCENT, label: tr("Có thuế", "With tax") },
              { points: wacc(d => mmTradeoff(Vu, d, Ku, Kd, Tc, b)), color: CLAY, label: tr("Thuế + khó khăn tài chính", "Tax + distress") },
            ]}
            guides={[[star, starWacc]]}
            markers={[{ x: star, y: starWacc, color: OK, label: "D*" }]} />
          <figcaption>{tr(
            `Không thuế: WACC = 12% với mọi D. Có thuế: WACC giảm liên tục. Với b = 0,2 và T_c = 20%, WACC thấp nhất khi D* = ${star} (≈ ${starWacc.toFixed(2).replace(".", ",")}%).`,
            `No tax: WACC = 12% at any D. With tax: WACC keeps falling. With b = 0.2 and T_c = 20%, WACC is lowest at D* = ${star} (≈ ${starWacc.toFixed(2)}%).`)}</figcaption>
        </figure>
      </div>
      <h3>{tr("Thị trường hoàn hảo: các giả thiết và rào cản thực tế", "The perfect market: assumptions and real-world barriers")}</h3>
      <p>{tr(
        "Định lý M&M là phép so sánh có điều kiện, không phải lời mô tả thị trường. Nó cho biết nếu mọi rào cản biến mất thì cách vay nợ không tạo giá trị. Vì vậy mỗi rào cản thực tế là một lý do cụ thể để cấu trúc vốn quan trọng.",
        "M&M is a conditional comparison, not a description of markets. It says that if every barrier disappears, how a firm borrows creates no value. Each real barrier is therefore a specific reason capital structure can matter.")}</p>
      <div role="region" tabIndex={0} aria-label={tr("Bảng giả thiết và rào cản", "Assumptions and barriers table")} style={{ overflowX: "auto" }}>
        <table>
          <caption>{tr("Giả thiết của mô hình, thực tế và tác động", "Model assumption, reality and effect")}</caption>
          <thead><tr>
            <th scope="col">{tr("Giả thiết hoàn hảo", "Perfect-market assumption")}</th>
            <th scope="col">{tr("Rào cản thực tế", "Real-world barrier")}</th>
            <th scope="col">{tr("Tác động lên giá trị và WACC", "Effect on value and WACC")}</th>
          </tr></thead>
          <tbody>{barriers.map(([a, r, e]) => <tr key={a[0]}>
            <th scope="row">{tr(...a)}</th><td>{tr(...r)}</td><td>{tr(...e)}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <p>{tr(
        "Kết luận: các rào cản chia thành hai nhóm. Thuế và lãi suất ưu đãi nghiêng về vay thêm. Chi phí khó khăn tài chính, chi phí đại diện và thông tin bất cân xứng nghiêng về vay ít đi. Mức nợ hợp lý nằm ở nơi hai lực cân bằng và khác nhau theo ngành, độ ổn định dòng tiền và tài sản có thể thế chấp. Không có một tỷ lệ nợ chuẩn cho mọi công ty.",
        "Conclusion: the barriers fall into two groups. Taxes and cheap interest push toward more debt. Distress costs, agency costs and information gaps push toward less. A sensible debt level sits where the forces balance, and it differs by industry, cash-flow stability and collateral. There is no single correct debt ratio for every firm.")}</p>
      <p className="lecture-note">{tr(
        "Giả thiết cần nhớ: thị trường hoàn hảo, nợ vĩnh viễn không rủi ro, cùng lãi suất vay cho công ty và cá nhân, không thuế cá nhân. Khi giả thiết nới lỏng, kết quả thay đổi như các trường hợp bên dưới. Số liệu là giả định để học, không phải lời khuyên đầu tư.",
        "Assumptions to remember: perfect markets, perpetual risk-free debt, the same borrowing rate for firms and individuals, no personal tax. Relax them and the result changes as in the cases below. The numbers are hypothetical for learning, not investment advice.")}</p>
    </section>
  );
}
