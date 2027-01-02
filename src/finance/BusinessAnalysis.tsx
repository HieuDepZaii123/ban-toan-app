import { useId, useState } from "react";
import { t } from "../lib/text.ts";
import { parseReserve, type FinanceLang } from "./cashflow.ts";
import { fmtAmount, fmtShare } from "./format.ts";
import { businessScenario } from "./business.ts";

export function BusinessAnalysis({ lang }: { lang: FinanceLang }) {
  const uid = useId();
  const [values, setValues] = useState(["0", "0", "0"]);
  const fields = [
    { vi: "Thu hồi công nợ", en: "Collect receivables", max: 20 },
    { vi: "Mua tồn kho bằng tiền", en: "Buy inventory for cash", max: 1e6 },
    { vi: "Trả nhà cung cấp", en: "Pay suppliers", max: 20 },
  ];
  const amounts = values.map(parseReserve);
  const invalid = fields.map((field, i) => !Number.isFinite(amounts[i]) || amounts[i]! > field.max);
  const result = invalid.some(Boolean) ? null : businessScenario(amounts[0]!, amounts[1]!, amounts[2]!);
  const base = businessScenario(0, 0, 0);
  const f = (n: number | null) => n === null ? "—" : fmtAmount(lang, n);
  const rows = result ? [
    [t(lang, "Tiền cuối kỳ", "Closing cash"), f(base.cash), f(result.cash)],
    [t(lang, "Lợi nhuận sau thuế", "Profit after tax"), f(base.sheet.periodProfit), f(result.sheet.periodProfit)],
    [t(lang, "Dòng tiền kinh doanh", "Operating cash flow"), f(base.flow.operating), f(result.flow.operating)],
    [t(lang, "Thanh toán hiện hành = tài sản NH / nợ NH", "Current ratio = current assets / current liabilities"), f(base.ratios.current), f(result.ratios.current)],
    [t(lang, "Thanh toán nhanh = (tiền + phải thu) / nợ NH", "Quick ratio = (cash + receivables) / current liabilities"), f(base.ratios.quick), f(result.ratios.quick)],
    [t(lang, "Thanh toán bằng tiền = tiền / nợ NH", "Cash ratio = cash / current liabilities"), f(base.cashCoverage), f(result.cashCoverage)],
    [t(lang, "Biên lãi ròng = lãi sau thuế / doanh thu thuần", "Net margin = profit after tax / net sales"), fmtShare(lang, base.netMargin!), fmtShare(lang, result.netMargin!)],
    [t(lang, "Biên dòng tiền = dòng tiền KD / doanh thu thuần", "Operating cash margin = operating cash flow / net sales"), fmtShare(lang, base.operatingCashMargin!), fmtShare(lang, result.operatingCashMargin!)],
  ] : [];
  return <div className="fs-card">
    <p>{t(lang, "Bắt đầu từ quán cà phê mẫu: còn phải thu 20 và phải trả nhà cung cấp 20 triệu. Thử các giao dịch sau cuối tháng; mọi số tiền tính bằng triệu đồng. Mô phỏng độc lập với sổ cái phía trên, không lưu khi tải lại.", "Start from the sample shop: receivables and supplier payables are both 20 million. Try transactions after month-end; all amounts are million VND. This simulation is independent of the ledger above and resets on reload.")}</p>
    <div className="finance-input-grid">{fields.map((field, i) => <div className="cf-field" key={field.en}>
      <label htmlFor={`${uid}-${i}`}>{t(lang, field.vi, field.en)}</label>
      <input id={`${uid}-${i}`} inputMode="decimal" value={values[i]} aria-invalid={invalid[i]}
        aria-describedby={invalid[i] ? `${uid}-error-${i}` : undefined}
        onChange={event => setValues(values.map((value, index) => index === i ? event.currentTarget.value : value))} />
      {invalid[i] && <small className="cf-neg" id={`${uid}-error-${i}`}>{t(lang, `Nhập từ 0 đến ${f(field.max)}.`, `Enter 0 to ${f(field.max)}.`)}</small>}
    </div>)}</div>
    <button type="button" className="cf-btn" onClick={() => setValues(["0", "0", "0"])}>{t(lang, "Đặt lại kịch bản", "Reset scenario")}</button>
    {result && <div aria-live="polite">
      <div className="finance-table-scroll"><table className="cf-table">
        <caption>{t(lang, "Báo cáo và chỉ số trước / sau kịch bản", "Reports and ratios before / after the scenario")}</caption>
        <thead><tr><th scope="col">{t(lang, "Chỉ tiêu", "Metric")}</th><th scope="col">{t(lang, "Ban đầu", "Before")}</th><th scope="col">{t(lang, "Kịch bản", "Scenario")}</th></tr></thead>
        <tbody>{rows.map(([label, before, after]) => <tr key={label}><th scope="row">{label}</th><td>{before}</td><td>{after}</td></tr>)}</tbody>
      </table></div>
      {result.cash < 0 && <p className="cf-note cf-note-warn">{t(lang, "Kịch bản thiếu tiền mặt. Cần nguồn tài trợ hoặc giảm khoản chi trước khi thực hiện.", "This scenario has a cash shortfall. Funding or smaller payments are needed before proceeding.")}</p>}
      <p>{t(lang, "Lợi nhuận không đổi: thu nợ không phải doanh thu mới, mua tồn kho chưa phải giá vốn, trả nhà cung cấp không phải chi phí mới. Ba giao dịch này chỉ thay đổi dòng tiền kinh doanh và cơ cấu bảng cân đối.", "Profit is unchanged: collections are not new revenue, inventory purchases are not yet cost of sales, and supplier payments are not new expenses. These actions change operating cash flow and the balance-sheet composition.")}</p>
    </div>}
    <p className="cf-caption">{t(lang, "NH = ngắn hạn; hệ số tính theo lần, biên tính theo %. Dấu — nghĩa là mẫu số không dương. Chỉ số cần so với ngành và kỳ trước; tỷ lệ cao không tự động có nghĩa doanh nghiệp khỏe. Số tiền làm tròn đến 0,01 triệu; bỏ qua thuế và phí phát sinh.", "Ratios are multiples; margins are percentages. A dash means the denominator is not positive. Compare with the industry and prior periods; a high ratio alone does not establish financial health. Amounts round to 0.01 million; incremental taxes and fees are excluded.")}</p>
  </div>;
}
