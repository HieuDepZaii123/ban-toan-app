import { useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { Graph, Slider } from "./EconomicsMathLab.tsx";
import type { Pt } from "./EconomicsMathLab.tsx";
import { mean, sampleStd, spreadPnl, zScore } from "./statArb.ts";

const MUTED = "var(--muted)";
const ACCENT = "var(--accent)";
const CLAY = "var(--clay)";
const OK = "var(--ok)";

/** Chênh lệch giá Robusta nội địa trừ sàn London (USD/kg) trong 11 tuần lịch sử mô phỏng. */
const HISTORY = [-0.30, -0.24, -0.34, -0.18, -0.28, -0.22, -0.14, -0.08, -0.16, -0.26, -0.20];
const QUANTITY = 10000; // kg, quy mô minh họa
const ROUND_TRIP = 0.02; // USD/kg gồm phí, trượt giá và chênh vận chuyển

export function StatArbLab({ lang }: { lang: "vi" | "en" }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const num = (v: number, digits = 2) => v.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", {
    minimumFractionDigits: digits, maximumFractionDigits: digits,
  });
  const [current, setCurrent] = useState(0);

  const avg = mean(HISTORY) ?? 0;
  const std = sampleStd(HISTORY) ?? 0;
  const z = zScore(current, avg, std);
  const upper = avg + 2 * std;
  const lower = avg - 2 * std;
  const expectedPnl = spreadPnl(current, avg, QUANTITY, ROUND_TRIP);
  const lossCase = spreadPnl(current, current + 0.10, QUANTITY, ROUND_TRIP);
  const signal = z !== null && z > 2
    ? tr("chênh cao bất thường: bán nội địa / mua sàn, kỳ vọng chênh co lại", "unusually high spread: sell domestic / buy futures, expecting a narrowing")
    : z !== null && z < -2
      ? tr("chênh thấp bất thường: mua nội địa / bán sàn, kỳ vọng chênh mở rộng", "unusually low spread: buy domestic / sell futures, expecting a widening")
      : tr("nằm trong vùng bình thường ±2σ: chưa có tín hiệu", "inside the normal ±2σ band: no signal");

  const points: Pt[] = HISTORY.map((v, i) => [i + 1, v]);
  points.push([12, current]);

  return (
    <section className="policy econ-lab" aria-labelledby="statarb-title">
      <h2 id="statarb-title">{tr("Statistical arbitrage: khi chênh lệch có xu hướng trở về", "Statistical arbitrage: when a spread tends to revert")}</h2>
      <p><MathText text={tr(
        "Statistical arbitrage (giao dịch chênh lệch thống kê) mua một tài sản và bán một tài sản liên quan khi khoảng cách giá của chúng lệch khỏi mức trung bình quen thuộc, rồi đóng vị thế khi khoảng cách co lại. Khác với arbitrage không rủi ro trong định lý M&M, ở đây không có cam kết pháp lý nào bắt hai giá phải bằng nhau: lời chỉ là kỳ vọng thống kê, còn rủi ro chênh lệch lệch xa thêm là có thật.",
        "Statistical arbitrage buys one asset and sells a related one when their price gap departs from its usual average, then closes when the gap narrows. Unlike the risk-free arbitrage in M&M, no legal rule forces the two prices to match: profit is a statistical expectation, and the spread can widen further.",
      )} /></p>
      <p><MathText text={tr(
        "Với hai giá đã quy về cùng đơn vị, gọi chênh lệch $s_t = \\ln P_{A,t} - \\ln P_{B,t}$ (hoặc đơn giản $P_A - P_B$ nếu cùng đơn vị tuyệt đối). Từ $n$ tuần lịch sử tính trung bình $\\bar s = \\dfrac{1}{n}\\sum s_t$ và độ lệch chuẩn mẫu $\\sigma_s = \\sqrt{\\dfrac{1}{n-1}\\sum (s_t-\\bar s)^2}$ với $n \\ge 2$, $\\sigma_s > 0$. Điểm $z_t = (s_t-\\bar s)/\\sigma_s$ đo mức bất thường; quy tắc minh họa là vào khi $|z| > 2$ và thoát khi $|z| < 0{,}5$. Lãi gộp khi chênh co về $\\bar s$ là $(s_{\\text{vào}} - s_{\\text{thoát}} - c)Q$, với $c$ là tổng chi phí hai chiều trên mỗi đơn vị và $Q$ là khối lượng.",
        "For two prices converted to the same unit, let the spread be $s_t = \\ln P_{A,t} - \\ln P_{B,t}$ (or simply $P_A - P_B$ in absolute units). From $n$ past weeks compute the mean $\\bar s = \\dfrac{1}{n}\\sum s_t$ and sample standard deviation $\\sigma_s = \\sqrt{\\dfrac{1}{n-1}\\sum (s_t-\\bar s)^2}$ for $n \\ge 2$, $\\sigma_s > 0$. The z-score $z_t = (s_t-\\bar s)/\\sigma_s$ measures how unusual the gap is; an illustrative rule enters at $|z| > 2$ and exits at $|z| < 0{,}5$. Gross P&L when the spread narrows to $\\bar s$ is $(s_{\\text{vào}} - s_{\\text{thoát}} - c)Q$, with $c$ the round-trip cost per unit and $Q$ the quantity.",
      )} /></p>

      <p>{tr(
        "Ví dụ thực tế: cà phê Robusta nhân xô ở Đắk Lắk và hợp đồng Robusta trên sàn London, cùng quy về USD/kg. Hai giá cùng chịu cung cầu Robusta thế giới, nhưng không bằng nhau vì vận chuyển, bảo hiểm, độ ẩm, tỉ giá và thời điểm giao hàng. Vì thế chênh lệch thường dao động quanh một mức âm ổn định thay vì về 0. Dưới đây là 11 tuần số liệu mô phỏng để học cơ chế, không phải báo giá thật hay khuyến nghị mua bán.",
        "Real-world example: Robusta coffee beans in Dak Lak versus the Robusta contract on the London exchange, both converted to USD/kg. Both follow global Robusta supply and demand, yet they differ because of freight, insurance, moisture, exchange rates and delivery timing. So the spread tends to hover around a stable negative level rather than zero. The 11 weeks below are simulated data to teach the mechanism, not live quotes or a trading recommendation.",
      )}</p>

      <Slider label={tr("Chênh lệch tuần hiện tại (USD/kg)", "Current week spread (USD/kg)")} min={-0.45} max={0.15} step={0.01} value={current} onChange={setCurrent} />
      <figure className="econ-figure">
        <Graph title={tr("Chênh lệch giá Robusta quanh trung bình và dải ±2σ", "Robusta spread around its mean and ±2σ bands")}
          xLabel={tr("Tuần", "Week")} yLabel={tr("USD/kg", "USD/kg")}
          xDomain={[1, 12]} yDomain={[-0.55, 0.20]} xTicks={[1, 3, 5, 7, 9, 11]} yTicks={[-0.5, -0.3, -0.1, 0.1]}
          curves={[
            { points, color: ACCENT, label: tr("Chênh lệch", "Spread") },
            { points: [[1, avg], [12, avg]], color: OK, label: tr("Trung bình", "Mean"), dashed: true },
            { points: [[1, upper], [12, upper]], color: MUTED, label: "+2σ", dashed: true },
            { points: [[1, lower], [12, lower]], color: MUTED, label: "-2σ", dashed: true },
          ]}
          markers={[{ x: 12, y: current, color: CLAY, label: `z=${num(z ?? 0)}` }]} />
        <figcaption>{tr(
          `Trung bình 11 tuần ${num(avg)} USD/kg, độ lệch chuẩn ${num(std)} USD/kg, dải ±2σ là [${num(lower)}, ${num(upper)}]. Tuần hiện tại ${num(current)} USD/kg cho z = ${num(z ?? 0)}: ${signal}.`,
          `11-week mean ${num(avg)} USD/kg, sample standard deviation ${num(std)} USD/kg, ±2σ band [${num(lower)}, ${num(upper)}]. Current spread ${num(current)} USD/kg gives z = ${num(z ?? 0)}: ${signal}.`,
        )}</figcaption>
      </figure>

      <div className="econ-pair">
        <table className="econ-table">
          <thead><tr>
            <th>{tr("Tuần", "Week")}</th>
            <th>{tr("Chênh (USD/kg)", "Spread (USD/kg)")}</th>
            <th>z</th>
          </tr></thead>
          <tbody>
            {[8, 9, 10, 11, 12].map(week => {
              const value = week === 12 ? current : (HISTORY[week - 1] ?? 0);
              const zz = zScore(value, avg, std) ?? 0;
              return <tr key={week}>
                <td>{week}</td>
                <td>{num(value)}</td>
                <td>{num(zz)}</td>
              </tr>;
            })}
          </tbody>
        </table>
        <div className="econ-note">
          <p><strong>{tr("Nếu chênh co về trung bình", "If the spread reverts to the mean")}</strong></p>
          <p>{expectedPnl !== null ? tr(
            `Với Q = ${QUANTITY.toLocaleString("vi-VN")} kg và tổng phí c = ${num(ROUND_TRIP)} USD/kg: lãi gộp ${num(expectedPnl, 0)} USD (chưa trừ rủi ro vận chuyển, tồn kho và trượt giá ngoài mô hình).`,
            `At Q = ${QUANTITY.toLocaleString("en-US")} kg and round-trip cost c = ${num(ROUND_TRIP)} USD/kg: gross P&L ${num(expectedPnl, 0)} USD (excluding freight, storage and slippage beyond the model).`,
          ) : tr("Không tính được lãi.", "P&L unavailable.")}</p>
          <p><strong>{tr("Nếu chênh lệch lệch xa thêm 0,10 USD/kg", "If the spread widens a further 0.10 USD/kg")}</strong></p>
          <p>{lossCase !== null ? tr(
            `Cùng quy mô thì lỗ ${num(Math.abs(lossCase), 0)} USD trước khi kịp co lại. Đó là lý do statistical arbitrage không phải arbitrage không rủi ro: cần vốn, giới hạn lỗ và kiểm tra lại giả thiết «hai giá cùng đi» mỗi tuần.`,
            `At the same size that is a ${num(Math.abs(lossCase), 0)} USD loss before any reversion. This is why statistical arbitrage is not risk-free: it needs capital, stop-loss limits and weekly checks that the two prices still move together.`,
          ) : tr("Không tính được rủi ro.", "Risk figure unavailable.")}</p>
        </div>
      </div>
      <p className="lecture-note">{tr(
        "Điều kiện áp dụng: mẫu đủ lớn, mối liên hệ giữa hai giá ổn định, có thể mua và bán cả hai chiều, đã trừ phí và trượt giá. Khi một cú sốc cơ bản làm đứt mối liên hệ (ví dụ thay đổi chính sách thuế, tắc nghẽn vận chuyển hoặc chất lượng hàng khác đi), «trở về trung bình» có thể không xảy ra; lịch sử ngắn không chứng minh gì về tương lai. Nội dung này chỉ để học toán và quản trị rủi ro, không phải tư vấn đầu tư.",
        "Valid conditions: a large enough sample, a stable link between the two prices, ability to trade both sides, and costs and slippage accounted for. A fundamental shock that breaks the link (a tax change, a logistics bottleneck, a grade mismatch) can prevent mean reversion; a short history proves nothing about the future. This section teaches maths and risk awareness, not investment advice.",
      )}</p>
    </section>
  );
}
