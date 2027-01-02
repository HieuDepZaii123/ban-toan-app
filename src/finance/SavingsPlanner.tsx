import { useId, useState } from "react";
import { t } from "../lib/text.ts";
import { parseReserve, type FinanceLang } from "./cashflow.ts";
import { fmtAmount } from "./format.ts";
import { savingsPlan, type SavingsInput } from "./savings.ts";

const fields = [
  { key: "target", vi: "Mục tiêu theo giá hôm nay (triệu đồng)", en: "Target at today's prices (million VND)", value: "100", min: 0.01, max: 1e9 },
  { key: "initial", vi: "Đã dành riêng cho mục tiêu (triệu đồng)", en: "Already set aside for this goal (million VND)", value: "10", min: 0, max: 1e9 },
  { key: "months", vi: "Thời hạn (tháng)", en: "Horizon (months)", value: "24", min: 1, max: 600 },
  { key: "annualRate", vi: "Lãi suất danh nghĩa (%/năm)", en: "Nominal interest rate (%/year)", value: "5", min: 0, max: 30 },
  { key: "inflation", vi: "Lạm phát giả định (%/năm)", en: "Assumed inflation (%/year)", value: "3", min: 0, max: 30 },
] as const;

export function SavingsPlanner({ lang, surplus, hasEntries, cashShortfall }: {
  lang: FinanceLang; surplus: number; hasEntries: boolean; cashShortfall: boolean;
}) {
  const uid = useId();
  const [values, setValues] = useState<Record<keyof SavingsInput, string>>(() =>
    Object.fromEntries(fields.map(field => [field.key, field.value])) as Record<keyof SavingsInput, string>);
  const input = Object.fromEntries(fields.map(field => [field.key, parseReserve(values[field.key])])) as SavingsInput;
  const invalid = fields.filter(field => !Number.isFinite(input[field.key]) || input[field.key] < field.min
    || input[field.key] > field.max || (field.key === "months" && !Number.isInteger(input.months)));
  const plan = invalid.length === 0 ? savingsPlan(input) : null;
  const f = (value: number) => fmtAmount(lang, value);
  return <section className="cf-guide" aria-labelledby={`${uid}-title`}>
    <header className="cf-guide-head">
      <h2 id={`${uid}-title`}>{t(lang, "Kế hoạch tiết kiệm theo mục tiêu", "Goal-based savings plan")}</h2>
      <p>{t(lang, "Thử kế hoạch với dòng tiền tháng hiện tại. Các giá trị ban đầu là ví dụ; phần này không lưu khi tải lại trang.", "Try a plan against this month's cash flow. Initial values are examples; this section resets on reload.")}</p>
    </header>
    <div className="cf-guide-body">
      <div className="finance-input-grid">{fields.map(field => {
        const error = invalid.includes(field);
        return <div className="cf-field" key={field.key}>
          <label htmlFor={`${uid}-${field.key}`}>{t(lang, field.vi, field.en)}</label>
          <input id={`${uid}-${field.key}`} inputMode={field.key === "months" ? "numeric" : "decimal"}
            value={values[field.key]} aria-invalid={error} aria-describedby={error ? `${uid}-${field.key}-error` : undefined}
            onChange={event => setValues({ ...values, [field.key]: event.currentTarget.value })} />
          {error && <small id={`${uid}-${field.key}-error`} className="cf-neg">{field.key === "months"
            ? t(lang, "Nhập số tháng nguyên từ 1 đến 600.", "Enter a whole number from 1 to 600.")
            : t(lang, `Nhập số từ ${f(field.min)} đến ${f(field.max)}.`, `Enter a number from ${f(field.min)} to ${f(field.max)}.`)}</small>}
        </div>;
      })}</div>
      {plan && <div aria-live="polite">
        <dl className="finance-input-grid">
          <div><dt>{t(lang, "Mục tiêu sau lạm phát", "Inflation-adjusted target")}</dt><dd>{f(plan.futureTarget)} {t(lang, "triệu đồng", "million VND")}</dd></div>
          <div><dt>{t(lang, "Cần góp mỗi tháng", "Required monthly deposit")}</dt><dd>{f(plan.monthly)} {t(lang, "triệu đồng", "million VND")}</dd></div>
          <div><dt>{t(lang, "Tổng lãi giả định", "Total assumed interest")}</dt><dd>{f(plan.interest)} {t(lang, "triệu đồng", "million VND")}</dd></div>
        </dl>
        <p className="cf-note">{!hasEntries
          ? t(lang, "Thêm giao dịch vào sổ để đối chiếu khả năng góp hàng tháng.", "Add ledger entries to compare monthly affordability.")
          : surplus < plan.monthly
            ? t(lang, `Dòng tiền ròng ${f(surplus)} triệu/tháng: còn thiếu ${f(plan.monthly - surplus)} triệu/tháng so với kế hoạch. Thử kéo dài thời hạn hoặc giảm mục tiêu.`, `Net cash flow is ${f(surplus)} million/month: ${f(plan.monthly - surplus)} million/month below the plan. Try a longer horizon or a smaller target.`)
            : t(lang, `Dòng tiền ròng ${f(surplus)} triệu/tháng đủ mức góp trong giả định; còn ${f(surplus - plan.monthly)} triệu/tháng cho việc khác.`, `Net cash flow of ${f(surplus)} million/month covers the assumed deposit, leaving ${f(surplus - plan.monthly)} million/month for other uses.`)}</p>
        {hasEntries && cashShortfall && <p className="cf-note cf-note-warn">{t(lang, "Sổ vẫn có lúc âm quỹ. Cần xử lý thời điểm thu chi trước khi chuyển tiền tiết kiệm.", "The ledger still dips below zero. Address cash-flow timing before transferring savings.")}</p>}
      </div>}
      <p className="cf-caption">{t(lang,
        "Góp cuối mỗi tháng; lãi ghép hàng tháng với lãi suất năm chia 12. Lạm phát ghép theo năm. Chưa tính thuế, phí hay biến động lãi suất; đây là mô phỏng, không cam kết lợi nhuận. Tiền dành riêng không bao gồm quỹ khẩn cấp. Dòng tiền tháng này không bảo đảm lặp lại ở các tháng sau. Kết quả làm tròn đến 0,01 triệu đồng.",
        "Deposits arrive at month-end; interest compounds monthly at the annual rate divided by 12. Inflation compounds annually. Taxes, fees and rate changes are excluded; this simulation does not guarantee returns. Set-aside savings exclude the emergency fund. This month's cash flow may not repeat. Displayed amounts round to 0.01 million VND.")}</p>
    </div>
  </section>;
}
