import { useState } from "react";
import { books, initialAccount, orderFlow, previewOrder, type OrderKind, type Scenario, type Side, type Ticket } from "./book.ts";
import type { Tr } from "./reading.ts";

const initialTicket = { side: "buy", kind: "limit", duration: "day", quantity: 70, limit: 100.1, stop: 102 } as const;

export function BookLab({ t, locale }: { t: Tr; locale: string }) {
  const [scene, setScene] = useState<Scenario>("calm");
  const [ticket, setTicket] = useState<Ticket>(initialTicket);
  const [phase, setPhase] = useState<"draft" | "sent" | "cancelled">("draft");
  const { bids, asks, trades, spread, imbalance, cvd } = orderFlow(scene);
  const result = previewOrder(scene, ticket);
  const fmt = (v: number, digits = 2) => v.toLocaleString(locale, { maximumFractionDigits: digits });
  const signed = (v: number) => (v > 0 ? "+" : "") + fmt(v);
  const limited = ticket.kind === "limit" || ticket.kind === "stopLimit";
  const conditional = ticket.kind === "stop" || ticket.kind === "stopLimit";
  const buy = ticket.side === "buy";
  const change = (patch: Partial<Ticket>) => setTicket(prev => ({ ...prev, ...patch }));
  const errors = {
    quantity: t("Nhập số lượng nguyên từ 1 đến 1.000.", "Enter a whole quantity from 1 to 1,000."),
    price: t("Nhập giá từ 0,1 đến 1.000, theo bước 0,1.", "Enter a price from 0.1 to 1,000 in steps of 0.1."),
    stop: t("So với giá ban đầu 100, đặt stop mua cao hơn hoặc stop bán thấp hơn.", "Set a buy stop above the initial 100 or a sell stop below it."),
    cash: t("Vượt sức mua giả lập. Giảm lượng hoặc kiểm tra giá giới hạn.", "Insufficient paper cash. Reduce size or check the limit price."),
    shares: t("Chỉ có 120 đơn vị để bán. Mô hình không bán khống.", "Only 120 units can be sold. The model does not short."),
  };
  const numeric = (name: "quantity" | "limit" | "stop", label: string) => (
    <label>{label}<input type="number" min={name === "quantity" ? 1 : 0.1} max={1000} step={name === "quantity" ? 1 : 0.1}
      value={Number.isFinite(ticket[name]) ? ticket[name] : ""}
      onChange={event => change({ [name]: event.currentTarget.valueAsNumber })} /></label>
  );
  const remaining = "error" in result ? 0 : result.working;
  const cancelled = phase === "cancelled" ? remaining : 0;
  return <section className="trade-panel" aria-labelledby="trade-order-heading">
    <h3 id="trade-order-heading">{t("Thử khớp lệnh trên sổ giá", "Try filling an order against the book")}</h3>
    <p>{t("Bắt đầu ở giá 100. Thử mua 70 bằng limit rồi đổi sang market. So sánh lượng và giá khớp. Mỗi lượt dùng lại số dư và sổ gốc.",
      "Start at 100. Try buying 70 with a limit, then switch to market. Compare sizes and prices. Each trial starts from the original balance and book.")}</p>
    <div className="trade-options" role="group" aria-label={t("Kịch bản giá", "Quote scenario")}>
      {([["calm", t("Bình thường", "Normal")], ["drop", t("Giảm về 94", "Gap to 94")], ["rally", t("Tăng lên 106", "Gap to 106")]] as const).map(([id, label]) =>
        <button type="button" key={id} disabled={phase !== "draft"} aria-pressed={scene === id} onClick={() => setScene(id)}>{label}</button>)}
    </div>
    <div className="trade-book">
      <div>
        <table className="trade-depth">
          <caption>BTX · {t("mã giả lập", "paper symbol")} · {t("giá cuối", "last")} {books[scene].last}</caption>
          <thead><tr><th>{t("Lượng mua", "Bid size")}</th><th>Bid</th><th>Ask</th><th>{t("Lượng bán", "Ask size")}</th></tr></thead>
          <tbody>{bids.map((bid, index) => {
            const ask = asks[index]!;
            return <tr key={bid.price}>
              <td><span style={{ width: bid.size * 2 + "%" }} />{bid.size}</td><td>{fmt(bid.price)}</td>
              <td>{fmt(ask.price)}</td><td><span style={{ width: ask.size * 2 + "%" }} />{ask.size}</td>
            </tr>;
          })}</tbody>
        </table>
        <div className="trade-spread"><span>Spread <b>{fmt(spread)}</b></span><span>{t("Độ lệch sổ", "Imbalance")} <b>{signed(imbalance * 100)}%</b></span></div>
        <table>
          <caption>{t("Băng khớp gần đây · CVD bắt đầu từ 0", "Recent trade tape · CVD starts at 0")}</caption>
          <thead><tr><th>{t("Chủ động", "Aggressor")}</th><th>{t("Giá", "Price")}</th><th>Delta</th><th>CVD</th></tr></thead>
          <tbody>{trades.map((row, n) => <tr key={n}>
            <td>{row.side === "buy" ? t("Mua", "Buy") : t("Bán", "Sell")}</td>
            <td>{fmt(row.price)}</td><td>{signed(row.delta)}</td><td>{signed(row.cvd)}</td>
          </tr>)}</tbody>
        </table>
        <p className="trade-fine">{t("Delta cả đoạn", "Interval delta")} <b>{signed(cvd)}</b> · {t("Băng khớp có trước lượt thử. Sổ hiển thị ba tầng hiện tại.", "The tape precedes your trial. The book shows three current levels.")}</p>
      </div>
      <fieldset disabled={phase !== "draft"} className="trade-controls">
        <legend>{t("Phiếu lệnh ảo", "Paper ticket")}</legend>
        <label>{t("Chiều lệnh", "Side")}
          <select value={ticket.side} onChange={event => {
            const side = event.currentTarget.value as Side;
            change({ side, limit: side === "buy" ? 100.1 : 99.9, stop: side === "buy" ? 102 : 98 });
          }}>
            <option value="buy">{t("Mua", "Buy")}</option><option value="sell">{t("Bán", "Sell")}</option>
          </select>
        </label>
        <label>{t("Loại lệnh", "Order type")}
          <select value={ticket.kind} onChange={event => {
            const kind = event.currentTarget.value as OrderKind;
            change({ kind, limit: kind === "stopLimit" ? buy ? 103 : 97 : buy ? 100.1 : 99.9 });
          }}>
            <option value="market">Market</option><option value="limit">Limit</option>
            <option value="stop">Stop-market</option><option value="stopLimit">Stop-limit</option>
          </select>
        </label>
        {numeric("quantity", t("Số đơn vị", "Quantity"))}
        {ticket.kind === "limit" && <label>{t("Hiệu lực", "Time in force")}
          <select value={ticket.duration} onChange={event => change({ duration: event.currentTarget.value as Ticket["duration"] })}>
            <option value="day">DAY</option><option value="ioc">IOC</option><option value="fok">FOK</option>
          </select>
        </label>}
        {conditional && numeric("stop", t("Giá kích hoạt", "Trigger price"))}
        {limited && numeric("limit", t("Giá giới hạn", "Limit price"))}
        <p className="trade-fine trade-full">{limited
          ? buy ? t("Mua ở mức giới hạn hoặc thấp hơn.", "Buy at the limit or lower.") : t("Bán ở mức giới hạn hoặc cao hơn.", "Sell at the limit or higher.")
          : t("Ưu tiên khớp. Giá thực hiện có thể qua nhiều tầng.", "Prioritise execution. Fills may span multiple prices.")}</p>
      </fieldset>
    </div>
    <div className="trade-receipt" aria-live="polite">
      <strong>{phase === "draft" ? t("Xem trước", "Preview") : phase === "cancelled" ? t("Đã hủy phần chờ", "Working remainder cancelled") : t("Kết quả gửi thử", "Paper execution")}</strong>
      {result.error ? <p role="alert">{errors[result.error]}</p> : <>
        <p>{result.awaitingTrigger && !cancelled ? t("Chưa kích hoạt", "Not triggered") : conditional ? result.awaitingTrigger ? t("Đã hủy trước kích hoạt", "Cancelled before triggering") : t("Đã kích hoạt", "Triggered") : ticket.kind === "limit" ? ticket.duration.toUpperCase() : "Market"}
          {" · "}{t("Khớp", "Filled")} <b>{result.filled}</b> · {t("Chờ", "Working")} <b>{remaining - cancelled}</b> · {t("Hủy", "Cancelled")} <b>{result.cancelled + cancelled}</b></p>
        {result.fills.length > 0 && <p>{result.fills.map(f => f.size + " × " + fmt(f.price)).join(" + ")} = {fmt(result.amount)}
          {" · "}{t("Giá bình quân", "Average fill")} <b>{fmt(result.average!, 4)}</b></p>}
        <p>{t("Phí", "Fee")} {fmt(result.fee, 4)} · {t("Tiền sau khớp", "Cash after fills")} <b>{fmt(result.cash, 4)}</b> · {t("Đang giữ", "Holdings")} <b>{result.shares}</b></p>
        {remaining > 0 && !cancelled && !result.awaitingTrigger && <p>{t("Phần chưa khớp tiếp tục chờ. Hủy phần này vẫn giữ nguyên các khớp trước.", "The remainder is working. Cancelling it preserves previous fills.")}</p>}
      </>}
    </div>
    <div className="trade-actions">
      {phase === "draft" && <button className="trade-primary" type="button" disabled={"error" in result} onClick={() => setPhase("sent")}>{t("Gửi lệnh mô phỏng", "Submit paper order")}</button>}
      {phase === "sent" && remaining > 0 && <button type="button" className="trade-primary" onClick={() => setPhase("cancelled")}>{t("Hủy phần đang chờ", "Cancel working remainder")}</button>}
      {phase !== "draft" && <button type="button" onClick={() => setPhase("draft")}>{t("Thử lại từ sổ gốc", "Retry from original book")}</button>}
      <button type="button" onClick={() => { setTicket(initialTicket); setPhase("draft"); setScene("calm"); }}>{t("Đặt lại phiếu", "Reset ticket")}</button>
    </div>
    <details>
      <summary>{t("Giả định của sổ mô phỏng", "Book simulation assumptions")}</summary>
      <p>{fmt(initialAccount.cash)} {t("tiền ảo và 120 đơn vị BTX ban đầu. Lô 1, bước giá 0,1 và phí 0,1% giá trị khớp. Không vay. Khi mua, kiểm tra đủ tiền cho cả lượng theo giá giới hạn hoặc giá bán cao nhất hiển thị. Tiền sau khớp chưa trừ khoản giữ chỗ cho lệnh chờ.",
        "virtual cash and 120 BTX units initially. Unit lots, 0.1 tick, 0.1% fee on filled value. No borrowing. Buys must be affordable in full at the limit or the highest displayed ask. Cash after fills is shown before reservations for working orders.")}</p>
      <p>{t("Mỗi lượt chỉ xét một ảnh chụp mới so với giá gốc 100. Stop chỉ xét giá cuối của ảnh chụp. Stop-limit sau kích hoạt dùng DAY. Market hủy dư khi hết ba tầng. Không mô phỏng diễn biến tiếp theo, cạnh tranh hay độ trễ hủy.",
        "Each trial compares one snapshot to the initial 100. Stops inspect only the snapshot’s last price. Triggered stop-limits use DAY. Market remainders cancel after three levels. Later events, competing orders and cancellation latency are omitted.")}</p>
    </details>
  </section>;
}
