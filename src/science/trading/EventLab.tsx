import { useState } from "react";
import type { Tr } from "./reading.ts";

const times = ["08:29", "08:30", "08:31", "08:35"] as const;
const events = [
  { eps: 2.4, revenue: 200, profit: 24, closes: [99, 102, 105], quotes: [[104.9, 105.1], [106, 109], [106.8, 107.2], [107.4, 107.6]], exit: 107.5 },
  { eps: 2.2, revenue: 250, profit: 22, closes: [105, 102, 99], quotes: [[98.9, 99.1], [97, 101], [97.5, 97.9], [96.8, 97]], exit: 96.3 },
  { eps: 1.9, revenue: 180, profit: 19, closes: [99, 100, 101], quotes: [[100.9, 101.1], [98, 101], [99.3, 99.7], [100.3, 100.5]], exit: 102.4 },
] as const;

export function EventLab({ t, locale }: { t: Tr; locale: string }) {
  const [caseIndex, setCaseIndex] = useState(0);
  const [minute, setMinute] = useState(2);
  const [revealed, setRevealed] = useState(false);
  const event = events[caseIndex]!;
  const [bid, ask] = event.quotes[minute]!;
  const spread = Math.round(100 * (ask - bid)) / 100;
  const publicNow = minute > 0;
  const sma = event.closes.reduce((a, b) => a + b, 0) / 3;
  const margin = event.profit / event.revenue * 100;
  const surprise = event.eps - 2;
  const fmt = (v: number) => v.toLocaleString(locale, { maximumFractionDigits: 3 });
  const checks = [
    { label: t("Giá đóng hôm trước > SMA(3)", "Prior close > SMA(3)"), value: event.closes[2] + " / " + fmt(sma), pass: event.closes[2] > sma },
    { label: t("EPS công bố > 2", "Reported EPS > 2"), value: publicNow ? fmt(event.eps) : "?", pass: publicNow ? surprise > 0 : null },
    { label: t("Biên ròng ≥ 10%", "Net margin ≥ 10%"), value: publicNow ? fmt(margin) + "%" : "?", pass: publicNow ? margin >= 10 : null },
    { label: t("Spread ≤ 0,5", "Spread ≤ 0.5"), value: fmt(spread), pass: spread <= 0.5 },
  ];
  const trade = checks.every(check => check.pass);
  const net = 10 * (event.exit - ask) - 2;
  return <section className="trade-panel" aria-labelledby="trade-event-heading">
    <h3 id="trade-event-heading">{t("Tin lúc 08:30 · Có đủ điều kiện vào lệnh?", "08:30 release · Are the entry conditions met?")}</h3>
    <p>{t("Ba công ty giả định báo kết quả cùng múi giờ. Dự báo EPS trước tin là 2. Nếu đủ bốn điều kiện, mua thử 10 đơn vị ở ask tại giờ chọn và bán ở bid lúc 08:45. Phí cố định 1 mỗi chiều. Giả sử đủ thanh khoản và nhận tin tức thì.",
      "Three fictional firms report in the same time zone. Consensus EPS is 2. When all four checks pass, buy 10 at the selected ask and sell at the 08:45 bid. Each order costs 1. Assume enough liquidity and instant receipt.")}</p>
    <div className="trade-options" role="group" aria-label={t("Doanh nghiệp giả định", "Fictional company")}>
      {events.map((_, i) => <button type="button" key={i} aria-pressed={caseIndex === i} onClick={() => { setCaseIndex(i); setRevealed(false); }}>{t("Công ty", "Company")} {"ABC"[i]}</button>)}
    </div>
    <p>{t("Ba giá đóng trước tin", "Three pre-release closes")} · {event.closes.join(" → ")}</p>
    <div className="trade-options trade-times" role="group" aria-label={t("Thời điểm quyết định", "Decision time")}>
      {times.map((time, i) => <button type="button" key={time} aria-pressed={i === minute} onClick={() => { setMinute(i); setRevealed(false); }}>{time}</button>)}
    </div>
    <p><b>Bid / Ask</b> {fmt(bid)} / {fmt(ask)} · {publicNow
      ? <>{t("Doanh thu", "Revenue")} {event.revenue} · {t("Lãi ròng", "Net income")} {event.profit} · {t("Bất ngờ EPS", "EPS surprise")} {surprise > 0 ? "+" : ""}{fmt(surprise)}</>
      : t("Chưa công bố báo cáo. Các số liệu sau 08:29 vẫn ẩn.", "Report not yet released. Later figures are hidden.")}</p>
    <table>
      <caption>{t("Điều kiện đã đặt trước", "Predefined conditions")}</caption>
      <thead><tr><th>{t("Tiêu chí", "Check")}</th><th>{t("Số liệu", "Data")}</th><th>{t("Kết quả", "Result")}</th></tr></thead>
      <tbody>{checks.map(row => <tr key={row.label}>
        <td>{row.label}</td><td>{row.value}</td>
        <td><b className={row.pass ? "trade-yes" : "trade-no"}>{row.pass === null ? t("Chờ tin", "Pending") : row.pass ? t("Đạt", "Pass") : t("Trượt", "Fail")}</b></td>
      </tr>)}</tbody>
    </table>
    <div className="trade-receipt" aria-live="polite">
      <strong>{trade ? t("Quy tắc cho phép mua thử 10 đơn vị.", "Rule permits a paper buy of 10 units.") : t("Đứng ngoài. Ghi lại lý do trong nhật ký.", "Stay out. Log the reason.")}</strong>
      {revealed && <p>{t("Bid lúc 08:45", "08:45 bid")} {fmt(event.exit)} · {trade
        ? <>{t("Lãi lỗ ròng", "Net result")} = 10 × ({fmt(event.exit)} − {fmt(ask)}) − 2 = <b>{fmt(net)}</b></>
        : t("Không có lệnh nên lãi lỗ bằng 0. Biết giá cuối không làm thay đổi điều kiện ban đầu.", "No trade, so the result is zero. Hindsight does not change the original conditions.")}</p>}
    </div>
    <button type="button" className="trade-primary" aria-expanded={revealed} onClick={() => setRevealed(!revealed)}>
      {revealed ? t("Ẩn giá sau tin", "Hide later quote") : t("Xem kết quả lúc 08:45", "Reveal the 08:45 outcome")}
    </button>
    <p className="trade-fine">{t("Thử công ty A lúc 08:30, 08:31 rồi 08:35. Điều kiện nào thay đổi? Đây là bài tập đọc dữ liệu, không phải ba lần kiểm định độc lập.",
      "Try company A at 08:30, 08:31 and 08:35. Which check changes? These are readings of one event, not independent tests.")}</p>
  </section>;
}
