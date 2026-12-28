import { useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { Graph, Slider } from "./EconomicsMathLab.tsx";
import type { Pt } from "./EconomicsMathLab.tsx";
import { mmInactionBand, mmNoTaxFrictionBand, mmPerfect, mmTradeoff, mmWithTax } from "./mmTheorem.ts";

const MUTED = "var(--muted)";
const ACCENT = "var(--accent)";
const CLAY = "var(--clay)";
const OK = "var(--ok)";

export function MmTheoremLab({ lang }: { lang: "vi" | "en" }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const num = (v: number) => v.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: 2 });
  const pct = (v: number) => `${num(v * 100)}%`;

  const Vu = 1000;
  const Ku = 0.12;
  const Kd = 0.06;
  const [debt, setDebt] = useState(300);
  const [tc, setTc] = useState(20);
  const [tau, setTau] = useState(1);
  const [b, setB] = useState(0.2);

  const perfect = mmPerfect(Vu, debt, Ku, Kd);
  const tax = mmWithTax(Vu, debt, Ku, Kd, tc / 100);
  const friction = mmNoTaxFrictionBand(Vu, debt, tau / 100);
  const tradeoff = mmTradeoff(Vu, debt, Ku, Kd, tc / 100, b);
  const band = mmInactionBand(Vu, tc / 100, b, tau / 100);

  const perfectValue = (d: number) => mmPerfect(Vu, d, Ku, Kd);
  const taxValue = (d: number) => mmWithTax(Vu, d, Ku, Kd, tc / 100);
  const tradeoffValue = (d: number) => mmTradeoff(Vu, d, Ku, Kd, tc / 100, b);

  return (
    <section className="policy econ-lab" aria-labelledby="mm-title">
      <h2 id="mm-title">{tr("Chứng minh định lý Modigliani–Miller qua ba trường hợp", "Proving the Modigliani–Miller theorem in three cases")}</h2>
      <p>{tr(
        "M&M hỏi một câu rất thực: đổi tỉ lệ vay nợ có làm giá trị doanh nghiệp thay đổi không? Câu trả lời phụ thuộc vào những gì thị trường cho phép. Ba trường hợp dưới đây là ba mức tự do ngày càng bị thu hẹp, chứng minh bằng arbitrage chứ không bằng lập luận trừu tượng.",
        "M&M asks a practical question: does changing debt change a firm's value? The answer depends on what the market allows. The three cases below tighten the assumptions step by step, proved by arbitrage rather than hand-waving.",
      )}</p>

      <details open>
        <summary><strong>{tr("Trường hợp 1 · Thị trường hoàn hảo: V_L = V_U", "Case 1 · Perfect markets: V_L = V_U")}</strong></summary>
        <p><MathText text={tr(
          "Giả thiết: không thuế, không phí giao dịch, không chi phí phá sản, thông tin đầy đủ, doanh nghiệp và cá nhân vay cùng lãi suất $K_D$, nợ vĩnh viễn không rủi ro. Hai công ty $U$ (không nợ) và $L$ (có nợ $D$) có cùng dòng tiền kinh doanh $X$ mỗi kỳ. Đặt $V_U = E_U$ và $V_L = D + E_L$.",
          "Assumptions: no taxes, no transaction costs, no bankruptcy costs, full information, firms and individuals borrow at the same rate $K_D$, perpetual risk-free debt. Firm $U$ (no debt) and firm $L$ (debt $D$) share the same operating cash flow $X$ each period. Let $V_U = E_U$ and $V_L = D + E_L$.",
        )} /></p>
        <p><MathText text={tr(
          "Nếu $V_L > V_U$: bán $\\alpha$ cổ phần $L$ (nhận $\\alpha E_L$), vay cá nhân $\\alpha D$, mua $\\alpha$ cổ phần $U$ (trả $\\alpha V_U$). Dòng tiền mới là $\\alpha X - \\alpha K_D D = \\alpha(X - K_D D)$, y hệt cổ phần $L$ đã bán, nhưng vốn tự bỏ ra là $\\alpha(V_U - D) < \\alpha E_L$: thừa $\\alpha(V_L - V_U) > 0$ không chịu rủi ro. Nếu $V_L < V_U$: làm ngược lại, bán $\\alpha$ cổ phần $U$, mua $\\alpha$ cổ phần $L$ và $\\alpha$ trái phiếu $L$ với tổng $\\alpha V_L$, dòng tiền vẫn đúng $\\alpha X$ mà thu về $\\alpha(V_U - V_L) > 0$. Cả hai đều là arbitrage, nên bắt buộc $V_L = V_U$.",
          "If $V_L > V_U$: sell $\\alpha$ of $L$'s equity (receive $\\alpha E_L$), borrow $\\alpha D$ personally, buy $\\alpha$ of $U$'s equity (pay $\\alpha V_U$). The new cash flow is $\\alpha X - \\alpha K_D D = \\alpha(X - K_D D)$, exactly matching what was sold, yet own capital is $\\alpha(V_U - D) < \\alpha E_L$: a risk-free gain of $\\alpha(V_L - V_U) > 0$. If $V_L < V_U$: reverse it, sell $\\alpha$ of $U$ and buy $\\alpha$ of $L$'s equity plus $\\alpha$ of $L$'s debt for $\\alpha V_L$; cash flow is still $\\alpha X$ with $\\alpha(V_U - V_L) > 0$ left over. Both are arbitrage, so $V_L = V_U$.",
        )} /></p>
        <p><MathText text={tr(
          "Mệnh đề II: với dòng tiền vĩnh viễn $X = K_U V_U$ và $X - K_D D = K_L E_L$, thay $E_L = V_U - D$ được $K_L = K_U + \\dfrac{D}{E_L}(K_U - K_D)$, suy ra $WACC = \\dfrac{E_L}{V_L}K_L + \\dfrac{D}{V_L}K_D = K_U$. Vay nhiều chỉ chuyển rủi ro từ cổ đông sang chủ nợ, không đổi tổng giá trị.",
          "Proposition II: with perpetual cash flow $X = K_U V_U$ and $X - K_D D = K_L E_L$, substituting $E_L = V_U - D$ gives $K_L = K_U + \\dfrac{D}{E_L}(K_U - K_D)$, hence $WACC = \\dfrac{E_L}{V_L}K_L + \\dfrac{D}{V_L}K_D = K_U$. More debt just shifts risk from shareholders to lenders without changing total value.",
        )} /></p>
        <Slider label={tr("Nợ D", "Debt D")} min={0} max={700} step={25} value={debt} onChange={setDebt} />
        <div className="econ-pair">
          <figure className="econ-figure">
            <Graph title={tr("Giá trị doanh nghiệp không đổi theo nợ", "Firm value stays flat as debt changes")}
              xLabel={tr("Nợ D", "Debt D")} yLabel={tr("Giá trị", "Value")}
              xDomain={[0, 700]} yDomain={[0, 1100]} xTicks={[0, 200, 400, 600]} yTicks={[0, 300, 600, 900]}
              curves={[
                { points: [[0, Vu], [700, Vu]], color: ACCENT, label: tr("V_L = V_U", "V_L = V_U") },
                { points: [[0, 0], [700, 700]], color: MUTED, label: tr("Nợ D", "Debt D"), dashed: true },
                { points: [[0, Vu], [700, Vu - 700]], color: OK, label: tr("Vốn cổ phần", "Equity") },
              ]}
              guides={[[debt, Vu]]}
              markers={[{ x: debt, y: Vu, color: CLAY }]} />
            <figcaption>{tr(
              `Tại D = ${num(debt)}: nợ ${num(debt)}, vốn cổ phần ${num(perfect?.equity ?? 0)}, tổng vẫn ${num(Vu)}.`,
              `At D = ${num(debt)}: debt ${num(debt)}, equity ${num(perfect?.equity ?? 0)}, total still ${num(Vu)}.`,
            )}</figcaption>
          </figure>
          <figure className="econ-figure">
            <Graph title={tr("Chi phí vốn cổ phần tăng, WACC đứng yên", "Cost of equity rises, WACC stays put")}
              xLabel={tr("Nợ D", "Debt D")} yLabel={tr("Chi phí vốn", "Cost of capital")}
              xDomain={[0, 700]} yDomain={[0, 30]} xTicks={[0, 200, 400, 600]} yTicks={[0, 10, 20, 30]}
              curves={[
                { points: Array.from({ length: 29 }, (_, i) => [i * 25, (perfectValue(i * 25)?.costOfEquity ?? 0) * 100] as Pt), color: CLAY, label: tr("K_L", "K_L") },
                { points: [[0, Ku * 100], [700, Ku * 100]], color: ACCENT, label: tr("WACC = K_U", "WACC = K_U") },
                { points: [[0, Kd * 100], [700, Kd * 100]], color: MUTED, label: tr("K_D", "K_D"), dashed: true },
              ]}
              guides={[[debt, (perfect?.costOfEquity ?? 0) * 100]]}
              markers={[{ x: debt, y: (perfect?.costOfEquity ?? 0) * 100, color: CLAY }]} />
            <figcaption>{tr(
              `K_L = ${pct(perfect?.costOfEquity ?? 0)}, WACC = ${pct(perfect?.wacc ?? Ku)} = K_U = ${pct(Ku)}.`,
              `K_L = ${pct(perfect?.costOfEquity ?? 0)}, WACC = ${pct(perfect?.wacc ?? Ku)} = K_U = ${pct(Ku)}.`,
            )}</figcaption>
          </figure>
        </div>
      </details>

      <details>
        <summary><strong>{tr("Trường hợp 2 · Có thuế doanh nghiệp: V_L = V_U + T_c·D", "Case 2 · With corporate tax: V_L = V_U + T_c·D")}</strong></summary>
        <p><MathText text={tr(
          "Thêm thuế thu nhập doanh nghiệp $T_c$, lãi vay được trừ khi tính thuế; giả định không thuế cá nhân, không phí giao dịch hay phá sản, nợ vĩnh viễn không rủi ro và vay cùng lãi $K_D$. Công ty $U$ trả thuế $T_c X$; công ty $L$ trả thuế $T_c(X - K_D D)$ nên mỗi kỳ tiết kiệm đúng $T_c K_D D$. Hiện giá của khoản tiết kiệm thuế vĩnh viễn, chiết khấu tại $K_D$, là $T_c D$.",
          "Add corporate tax $T_c$ with deductible interest; assume no personal tax, no transaction or bankruptcy costs, perpetual risk-free debt and the same rate $K_D$. Firm $U$ pays tax $T_c X$; firm $L$ pays $T_c(X - K_D D)$, saving $T_c K_D D$ each period. The present value of that perpetual shield, discounted at $K_D$, is $T_c D$.",
        )} /></p>
        <p><MathText text={tr(
          "Chứng minh bằng arbitrage: giả sử $E_L > V_U - D(1-T_c)$. Bán $\\alpha$ cổ phần $L$, vay cá nhân $\\alpha D(1-T_c)$ (lãi cá nhân không được khấu trừ thuế), mua $\\alpha$ cổ phần $U$. Dòng tiền mỗi kỳ là $\\alpha X(1-T_c) - \\alpha K_D D(1-T_c) = \\alpha(X-K_D D)(1-T_c)$, khớp đúng cổ phần $L$ đã bán, nhưng vốn bỏ ra $\\alpha[V_U - D(1-T_c)]$ nhỏ hơn $\\alpha E_L$: arbitrage. Chiều ngược lại cho đẳng thức $E_L = V_U - D(1-T_c)$, tức $V_L = V_U + T_c D$. Suy ra $K_L = K_U + (1-T_c)\\dfrac{D}{E_L}(K_U-K_D)$ và $WACC = K_U\\left(1 - \\dfrac{T_c D}{V_L}\\right)$.",
          "Arbitrage proof: suppose $E_L > V_U - D(1-T_c)$. Sell $\\alpha$ of $L$, borrow $\\alpha D(1-T_c)$ personally (personal interest is not tax-deductible), buy $\\alpha$ of $U$. Each period's cash flow is $\\alpha X(1-T_c) - \\alpha K_D D(1-T_c) = \\alpha(X-K_D D)(1-T_c)$, matching the sold stake, yet required capital $\\alpha[V_U - D(1-T_c)]$ is smaller than $\\alpha E_L$: arbitrage. The reverse inequality forces $E_L = V_U - D(1-T_c)$, hence $V_L = V_U + T_c D$. Then $K_L = K_U + (1-T_c)\\dfrac{D}{E_L}(K_U-K_D)$ and $WACC = K_U\\left(1 - \\dfrac{T_c D}{V_L}\\right)$.",
        )} /></p>
        <Slider label={tr("Thuế doanh nghiệp T_c (%)", "Corporate tax T_c (%)")} min={0} max={40} step={5} value={tc} onChange={setTc} />
        <div className="econ-pair">
          <figure className="econ-figure">
            <Graph title={tr("Lá chắn thuế làm giá trị tăng tuyến tính", "The tax shield adds value linearly")}
              xLabel={tr("Nợ D", "Debt D")} yLabel={tr("Giá trị", "Value")}
              xDomain={[0, 700]} yDomain={[0, 1300]} xTicks={[0, 200, 400, 600]} yTicks={[0, 400, 800, 1200]}
              curves={[
                { points: [[0, Vu], [700, Vu + (tc / 100) * 700]], color: ACCENT, label: tr("V_L", "V_L") },
                { points: [[0, Vu], [700, Vu]], color: MUTED, label: tr("V_U", "V_U"), dashed: true },
                { points: [[0, 0], [700, (tc / 100) * 700]], color: OK, label: tr("T_c·D", "T_c·D"), dashed: true },
              ]}
              guides={[[debt, Vu + (tc / 100) * debt]]}
              markers={[{ x: debt, y: Vu + (tc / 100) * debt, color: CLAY }]} />
            <figcaption>{tr(
              `Tại D = ${num(debt)}: lá chắn thuế ${num(tax?.taxShield ?? 0)}, V_L = ${num(tax?.leveredValue ?? Vu)}.`,
              `At D = ${num(debt)}: tax shield ${num(tax?.taxShield ?? 0)}, V_L = ${num(tax?.leveredValue ?? Vu)}.`,
            )}</figcaption>
          </figure>
          <figure className="econ-figure">
            <Graph title={tr("WACC giảm khi nợ được ưu đãi thuế", "WACC falls with the debt tax shield")}
              xLabel={tr("Nợ D", "Debt D")} yLabel={tr("Chi phí vốn", "Cost of capital")}
              xDomain={[0, 700]} yDomain={[0, 25]} xTicks={[0, 200, 400, 600]} yTicks={[0, 5, 10, 15, 20, 25]}
              curves={[
                { points: Array.from({ length: 29 }, (_, i) => [i * 25, (taxValue(i * 25)?.wacc ?? 0) * 100] as Pt), color: ACCENT, label: "WACC" },
                { points: [[0, Ku * 100], [700, Ku * 100]], color: MUTED, label: "K_U", dashed: true },
                { points: Array.from({ length: 29 }, (_, i) => [i * 25, (taxValue(i * 25)?.costOfEquity ?? 0) * 100] as Pt), color: CLAY, label: "K_L" },
              ]}
              guides={[[debt, (tax?.wacc ?? 0) * 100]]}
              markers={[{ x: debt, y: (tax?.wacc ?? 0) * 100, color: OK }]} />
            <figcaption>{tr(
              `WACC = ${pct(tax?.wacc ?? Ku)}, khớp công thức đóng K_U(1 - T_c D/V_L) = ${pct(tax?.waccClosedForm ?? Ku)}.`,
              `WACC = ${pct(tax?.wacc ?? Ku)}, matching the closed form K_U(1 - T_c D/V_L) = ${pct(tax?.waccClosedForm ?? Ku)}.`,
            )}</figcaption>
          </figure>
        </div>
        <p className="lecture-note">{tr(
          "Giả thiết then chốt là không có thuế cá nhân. Nếu thuế thu nhập lãi trái phiếu là T_d và thuế cổ tức là T_e, lá chắn hiệu dụng theo Miller (1977) là 1 - (1-T_c)(1-T_e)/(1-T_d), nên kết luận «vay tối đa» không còn tự động.",
          "The key assumption is no personal tax. With personal tax rates T_d on interest and T_e on equity income, Miller's (1977) effective shield is 1 - (1-T_c)(1-T_e)/(1-T_d), so maximum debt is no longer automatic.",
        )}</p>
      </details>

      <details>
        <summary><strong>{tr("Trường hợp 3 · Có chi phí giao dịch và khó khăn tài chính", "Case 3 · With transaction costs and financial distress")}</strong></summary>
        <p><MathText text={tr(
          "Khi mua/bán chứng khoán chịu phí tỉ lệ $\\tau \\in [0,1)$ (vay và cho vay không phí), chiến lược đối kháng không còn miễn phí. Không thuế và $D \\le V_U$, nếu $V_L > \\dfrac{V_U(1+\\tau)-D\\tau}{1-\\tau}$ thì bán $\\alpha$ cổ phần $L$, mua $\\alpha$ cổ phần $U$, vay $\\alpha D$: dòng tiền sau đó triệt tiêu đúng $0$, còn tiền mặt lúc đầu dương. Chiều ngược lại, nếu $V_L < V_U\\dfrac{1-\\tau}{1+\\tau}$ thì bán $\\alpha$ cổ phần $U$, mua $\\alpha$ cổ phần $L$ và $\\alpha$ trái phiếu $L$. Vậy không có arbitrage chỉ khi $V_L$ nằm trong khoảng hai cận này; khi $\\tau \\to 0$ khoảng thu hẹp về $V_L = V_U$.",
          "When trading securities costs a fraction $\\tau \\in [0,1)$ (borrowing and lending remain frictionless), the offsetting position is no longer free. With no tax and $D \\le V_U$, if $V_L > \\dfrac{V_U(1+\\tau)-D\\tau}{1-\\tau}$, sell $\\alpha$ of $L$, buy $\\alpha$ of $U$ and borrow $\\alpha D$: future cash flows cancel exactly while cash today is positive. Reversing it rules out $V_L < V_U\\dfrac{1-\\tau}{1+\\tau}$. So no arbitrage only requires $V_L$ inside that band; as $\\tau \\to 0$ it collapses to $V_L = V_U$.",
        )} /></p>
        <p><MathText text={tr(
          "Thêm thuế $T_c$ và hiện giá chi phí khó khăn tài chính $B(D)$ (phá sản, chi phí đại lý), giá trị là $V_L = V_U + T_c D - B(D)$. Chọn dạng minh họa $B(D)=bD^2/V_U$ với $b>0$: đạo hàm $F'(D) = T_c - 2bD/V_U$ bằng $0$ tại $D^* = T_c V_U/(2b)$. Nếu đổi nợ từ $D$ sang $D'$ tốn phí $\\tau|D'-D|$, doanh nghiệp chỉ hành động khi $|F'(D)| > \\tau$, tức nợ nằm trong vành đai không hành động $[D^-,D^+] = [\\max(0,(T_c-\\tau)V_U/(2b)),\\ (T_c+\\tau)V_U/(2b)]$.",
          "Add corporate tax $T_c$ and the present value of distress and agency costs $B(D)$ to get $V_L = V_U + T_c D - B(D)$. Take an illustrative convex form $B(D)=bD^2/V_U$ with $b>0$: $F'(D) = T_c - 2bD/V_U$ vanishes at $D^* = T_c V_U/(2b)$. If moving debt from $D$ to $D'$ costs $\\tau|D'-D|$, the firm acts only when $|F'(D)| > \\tau$, giving an inaction band $[D^-,D^+] = [\\max(0,(T_c-\\tau)V_U/(2b)),\\ (T_c+\\tau)V_U/(2b)]$.",
        )} /></p>
        <Slider label={tr("Phí giao dịch τ (%)", "Transaction cost τ (%)")} min={0} max={10} step={0.5} value={tau} onChange={setTau} />
        <Slider label={tr("Hệ số chi phí khó khăn b", "Distress-cost factor b")} min={0.05} max={0.5} step={0.01} value={b} onChange={setB} />
        <figure className="econ-figure">
          <Graph title={tr("Đánh đổi thuế và chi phí phá sản, có vùng không hành động", "Tax shield versus distress cost, with an inaction band")}
            xLabel={tr("Nợ D", "Debt D")} yLabel={tr("Giá trị", "Value")}
            xDomain={[0, 700]} yDomain={[900, 1150]} xTicks={[0, 200, 400, 600]} yTicks={[900, 1000, 1100]}
            curves={[
              { points: Array.from({ length: 71 }, (_, i) => [i * 10, tradeoffValue(i * 10)?.leveredValue ?? 0] as Pt), color: ACCENT, label: tr("V_L = V_U + T_cD - B", "V_L = V_U + T_cD - B") },
              { points: [[0, Vu], [700, Vu]], color: MUTED, label: "V_U", dashed: true },
              { points: [[0, Vu], [700, Vu + (tc / 100) * 700]], color: OK, label: tr("Chỉ có thuế", "Tax only"), dashed: true },
            ]}
            guides={band ? [[band.lower, Vu], [band.upper, Vu]] : []}
            markers={[
              { x: debt, y: tradeoff?.leveredValue ?? Vu, color: CLAY },
              ...(band ? [
                { x: band.lower, y: tradeoffValue(band.lower)?.leveredValue ?? Vu, color: OK, label: "D⁻" },
                { x: band.upper, y: tradeoffValue(band.upper)?.leveredValue ?? Vu, color: OK, label: "D⁺" },
              ] : []),
            ]} />
          <figcaption>{band ? tr(
            `D* = ${num(tradeoff?.optimalDebt ?? band.center)}; với τ = ${num(tau)}%, vành đai không đáng đổi nợ là [${num(band.lower)}, ${num(band.upper)}]. Tại D = ${num(debt)}: V_L = ${num(tradeoff?.leveredValue ?? Vu)}.`,
            `D* = ${num(tradeoff?.optimalDebt ?? band.center)}; with τ = ${num(tau)}%, the no-rebalance band is [${num(band.lower)}, ${num(band.upper)}]. At D = ${num(debt)}: V_L = ${num(tradeoff?.leveredValue ?? Vu)}.`,
          ) : tr("Cần hệ số b > 0 để có cực đại trong miền.", "Need b > 0 for an interior optimum.")}</figcaption>
        </figure>
        <p className="lecture-note">{tr(
          `Không thuế mà chỉ có phí giao dịch τ = ${num(tau)}%: miền không arbitrage là [${num(friction?.lower ?? Vu)}, ${num(friction?.upper ?? Vu)}] thay vì một số duy nhất ${num(Vu)}. Hệ quả thực tế: không có tỉ lệ nợ tối ưu duy nhất, và nếu τ ≥ T_c thì D⁻ = 0, phí giao dịch ăn hết lợi ích thuế ở mức nợ nhỏ. Với B(D) coi là khoản trừ hiện giá, WACC = K_U V_U/V_L. Dạng B(D) = bD²/V_U chỉ là ví dụ lồi để nhìn rõ cơ chế, không phải quy luật bắt buộc.`,
          `With no tax and τ = ${num(tau)}% trading cost, the no-arbitrage band is [${num(friction?.lower ?? Vu)}, ${num(friction?.upper ?? Vu)}] instead of a single value ${num(Vu)}. In practice there is no unique optimal debt ratio, and if τ ≥ T_c then D⁻ = 0: trading costs consume the tax shield at low leverage. Treating B(D) as a present-value deduction gives WACC = K_U V_U/V_L. B(D) = bD²/V_U is an illustrative convex example, not a universal law.`,
        )}</p>
      </details>
    </section>
  );
}
