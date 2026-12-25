import { useState } from "react";
import { markets } from "./markets.ts";

const sources = {
  basic: [
    ["Investor.gov · Stop / stop-limit", "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15"],
    ["OANDA · AUD/JPY", "https://www.oanda.com/us-en/trading/instruments/aud-jpy/"],
  ],
  exam: [
    ["CME · Futures", "https://www.cmegroup.com/education/courses/introduction-to-futures/calculating-futures-contract-profit-or-loss"],
    ["CME · Margin", "https://www.cmegroup.com/education/courses/introduction-to-futures/margin-know-what-is-needed"],
    ["Investor.gov · Options", "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-63"],
  ],
  adv: [
    ["CFA Institute · Backtesting", "https://www.cfainstitute.org/insights/professional-learning/refresher-readings/2026/backtesting-and-simulation"],
    ["Investor.gov · NAV", "https://www.investor.gov/introduction-investing/investing-basics/glossary/net-asset-value"],
  ],
} as const;

export function MarketLab({ level, lang }: { level: keyof typeof markets; lang: "vi" | "en" }) {
  const i = lang === "vi" ? 0 : 1;
  const tr = (vi: string, en: string) => i ? en : vi;
  const fmt = (n: number) => n.toLocaleString(lang, { maximumFractionDigits: 2 });
  const [bid, setBid] = useState(94);
  const [spot, setSpot] = useState(104);
  const [slip, setSlip] = useState(3);
  const [budget, setBudget] = useState(200);
  const [weight, setWeight] = useState(60);
  const count = Math.floor(budget / 44);
  const loss = count * (44 + 5 * slip);
  const stock = 100 * weight;
  const slider = (label: string, min: number, max: number, value: number, set: (v: number) => void) =>
    <label>{label} · {fmt(value)}
      <input type="range" aria-label={label} style={{ width: "100%" }} min={min} max={max} value={value}
        onChange={e => set(e.currentTarget.valueAsNumber)} />
    </label>;
  return <section className="policy">
    <h2>{tr("Thị trường và quản lý vốn", "Markets and capital management")}</h2>
    <p>{tr("Cơ bản · báo giá và lệnh. Chuẩn thi · phái sinh và rủi ro. Nâng cao · định lượng và quỹ.",
      "Foundations · quotes and orders. Exam practice · derivatives and risk. Advanced · quantitative analysis and funds.")}</p>
    <p>{tr("Số liệu giả định để học toán. Kiểm tra quy cách hợp đồng và quy tắc từng sàn trước khi áp dụng.",
      "Hypothetical data for learning. Check contract specifications and venue rules before applying these models.")}</p>
    {markets[level].map((topic, n) => <details key={topic.title[0]}>
      <summary><strong>{topic.title[i]}</strong> · {tr("Bài luyện", "Practice")} {n + 3}</summary>
      <p>{topic.theory[i]}</p>
      <p className="lecture-note"><strong>{tr("Ví dụ", "Example")}</strong> · {topic.example[i]}</p>
    </details>)}
    {level === "basic" && <fieldset>
      <legend>{tr("Khi giá nhảy qua ngưỡng", "When price gaps through a stop")}</legend>
      <p>{tr("Giá trước là 100. Giả sử giao dịch mới nhất bằng bid mới, đủ bên mua ở giá đó. So sánh hai lệnh bán độc lập, stop 98, giới hạn 97.",
        "Previous price 100. Assume the new trade equals the new bid with sufficient depth. Compare independent sell orders with stop 98 and limit 97.")}</p>
      {slider(tr("Giá bid mới", "New bid"), 90, 100, bid, setBid)}
      <output>{bid > 98 ? tr("Cả hai chưa kích hoạt", "Neither triggered") :
        `Stop-market → ${bid} · Stop-limit → ${bid >= 97 ? bid : tr("đã kích hoạt, chưa khớp", "triggered, unfilled")}`}</output>
    </fieldset>}
    {level === "exam" && <>
      <fieldset>
        <legend>{tr("Mua call hoặc put khi K = 100", "Long call or put at K = 100")}</legend>
        <p>{tr("Hai phương án riêng, mỗi phương án trả phí 6 USD mỗi đơn vị. Bỏ qua lãi vay và chi phí khác.",
          "Two separate alternatives, each costing USD 6 per unit. Ignore financing and other costs.")}</p>
        {slider(tr("Giá đáo hạn (USD)", "Expiry price (USD)"), 60, 140, spot, setSpot)}
        <output>{tr("Lãi lỗ mỗi đơn vị", "Profit per unit")} · Call {Math.max(spot-100,0)-6} USD · Put {Math.max(100-spot,0)-6} USD</output>
      </fieldset>
      <fieldset>
        <legend>{tr("Futures · thử sức chịu lỗ", "Futures · loss stress test")}</legend>
        <p>{tr("Stop cách 8 tick, 5 USD/tick, phí hai chiều 4 USD mỗi hợp đồng. Chỉ xét ngân sách lỗ, chưa xét ký quỹ.",
          "Stop 8 ticks away, USD 5 per tick, USD 4 round-trip fees per contract. Loss budget only, excluding margin constraints.")}</p>
        {slider(tr("Ngân sách lỗ (USD)", "Loss budget (USD)"), 0, 500, budget, setBudget)}
        {slider(tr("Trượt thêm (tick)", "Extra slippage (ticks)"), 0, 15, slip, setSlip)}
        <output>{count} {tr("hợp đồng", "contracts")} · {tr("Dự tính", "Planned")} {count*44} USD · {tr("Kịch bản", "Scenario")} {loss} USD
          {loss > budget && <strong> · {tr("Vượt", "Over by")} {loss-budget} USD</strong>}</output>
      </fieldset>
    </>}
    {level === "adv" && <fieldset>
      <legend>{tr("Quỹ · cú sốc thị trường", "Fund · market shock")}</legend>
      <p>{tr("Quỹ 10.000 USD, 100 chứng chỉ, không nợ, không phí hay dòng tiền. Cổ phiếu giảm 20%, trái phiếu tăng 5% trong kỳ.",
        "USD 10,000 fund, 100 units, no liabilities, fees or flows. Stocks fall 20% and bonds gain 5% over the period.")}</p>
      {slider(tr("Tỷ trọng cổ phiếu (%)", "Stock weight (%)"), 0, 100, weight, setWeight)}
      <output>{tr("Trái phiếu", "Bonds")} {100-weight}% · {tr("Lãi lỗ", "Profit")} {fmt(500-stock/4)} USD · {tr("NAV mỗi chứng chỉ", "NAV per unit")} {fmt(105-weight/4)} USD</output>
    </fieldset>}
    <details><summary>{tr("Nguồn tham khảo", "References")}</summary>
      <ul>{sources[level].map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
    </details>
  </section>;
}
