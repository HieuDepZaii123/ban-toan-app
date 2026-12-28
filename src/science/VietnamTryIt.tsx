import { financeText, type FinanceLanguage } from "./financeLocale.ts";
import { useId, useState } from "react";
import { parseNumber as parseInput } from "./personalFinance/PersonalFinance.tsx";
import "./personalFinance/personalFinance.css";
import { cappedShield, monthlyPit } from "./vnTax.ts";

function parseNumber(value: string) {
  const x = parseInput(value);
  return Number.isFinite(x) && Math.abs(x) <= Number.MAX_SAFE_INTEGER ? x : NaN;
}

function Field({ label, value, set, error }: { label: string; value: string; set: (v: string) => void; error?: string }) {
  const id = useId();
  return <div className="pf-field">
    <label htmlFor={id}>{label}</label>
    <input id={id} type="text" inputMode="decimal" autoComplete="off" value={value}
      aria-invalid={Boolean(error)} aria-describedby={error ? id + "-e" : undefined}
      onChange={e => set(e.currentTarget.value)} />
    {error && <small id={id + "-e"} role="alert">{error}</small>}
  </div>;
}

const fmt = (n: number, lang: FinanceLanguage, d = 2) => {
  const s = n.toLocaleString(lang, { maximumFractionDigits: d });
  return s;
};

/** Interactive: user edits tax rate, cap, EBITDA, debt, interest rate and a salary. Defaults are plausible, hypothetical figures. */
export function VietnamTryIt({ lang }: { lang: FinanceLanguage }) {
  const tr = financeText(lang);
  const [c, setC] = useState({ tax: "20", cap: "30", ebitda: "1000", debt: "4000", rate: "9" });
  const [limit, setLimit] = useState(true);
  const [p, setP] = useState({ gross: "30", dep: "1", extra: "0" });
  const bad = tr("Nhập một số hợp lệ.", "Enter a valid number.");
  const tax = parseNumber(c.tax), cap = parseNumber(c.cap), ebitda = parseNumber(c.ebitda), debt = parseNumber(c.debt), rate = parseNumber(c.rate);
  const err = {
    tax: !(tax >= 0 && tax < 100) ? tr("Thuế suất từ 0 đến dưới 100%.", "Tax rate must be 0 to under 100%.") : undefined,
    cap: limit && !(cap >= 0 && cap <= 100) ? tr("Trần từ 0 đến 100% EBITDA.", "Cap must be 0 to 100% of EBITDA.") : undefined,
    ebitda: limit && Number.isNaN(ebitda) ? bad : undefined,
    debt: !(debt >= 0) ? tr("Nợ phải là số không âm.", "Debt must be a non-negative number.") : undefined,
    rate: !(rate >= 0 && rate <= 100) ? tr("Lãi suất từ 0 đến 100%.", "Rate must be 0 to 100%.") : undefined,
  };
  const corpOk = Object.values(err).every(e => !e);
  const corp = corpOk ? cappedShield(debt * rate / 100, limit ? ebitda : 0, tax / 100, limit ? cap / 100 : null) : null;
  const interest = debt * rate / 100;
  const afterTax = corp && interest > 0 ? rate * (1 - corp.shield / interest) : rate;

  const gross = parseNumber(p.gross), dep = parseNumber(p.dep);
  const extra = parseNumber(p.extra);
  const perr = {
    extra: !(extra >= 0) || extra > gross ? bad : undefined,
    gross: !(gross >= 0) ? tr("Lương phải là số không âm.", "Salary must be a non-negative number.") : undefined,
    dep: !(Number.isInteger(dep) && dep >= 0 && dep <= 20) ? tr("Số người phụ thuộc là số nguyên từ 0 đến 20.", "Dependants: a whole number from 0 to 20.") : undefined,
  };
  const pit = !perr.gross && !perr.dep && !perr.extra ? monthlyPit(gross, dep, extra) : null;

  return (
    <div className="pf" aria-label={tr("Thử với số liệu của bạn", "Try your own numbers")}>
      <h4>{tr("Thử với số liệu của bạn", "Try your own numbers")}</h4>
      <p className="pf-note">{tr(
        "Giá trị mặc định là giả định hợp lý cho một công ty vừa (EBITDA 1.000 tỷ, nợ 4.000 tỷ, vay 9%/năm): không phải số liệu của doanh nghiệp thật. Hãy thay bằng số của bạn.",
        "Defaults are plausible assumptions for a mid-size firm (EBITDA VND 1,000bn, debt 4,000bn, 9% a year): not a real company's data. Replace them with your own.")}</p>
      <div className="pf-grid">
        <div className="pf-card">
          <h5>{tr("Doanh nghiệp (tỷ đồng)", "Company (VND bn)")}</h5>
          <Field label={tr("Thuế suất TNDN (%)", "Corporate tax rate (%)")} value={c.tax} set={v => setC({ ...c, tax: v })} error={err.tax} />
          <label><input type="checkbox" checked={limit} onChange={e => setLimit(e.currentTarget.checked)} /> {tr("Áp trần lãi vay", "Apply interest cap", "Plafonner les intérêts", "利息に上限を適用")}</label>
          {limit && <><Field label={tr("Trần lãi vay (% EBITDA)", "Interest cap (% of EBITDA)")} value={c.cap} set={v => setC({ ...c, cap: v })} error={err.cap} />
          <Field label="EBITDA" value={c.ebitda} set={v => setC({ ...c, ebitda: v })} error={err.ebitda} /></>}
          <Field label={tr("Nợ vay", "Debt")} value={c.debt} set={v => setC({ ...c, debt: v })} error={err.debt} />
          <Field label={tr("Lãi suất vay (%/năm)", "Borrowing rate (%/yr)")} value={c.rate} set={v => setC({ ...c, rate: v })} error={err.rate} />
          <div className="pf-out" aria-live="polite">
            {corp ? <>
              <p>{tr("Lãi vay", "Interest")}: <strong>{fmt(interest, lang)}</strong> · {tr("được trừ", "deductible")}: <strong>{fmt(corp.deductible, lang)}</strong> · {tr("bị loại", "disallowed")}: <strong>{fmt(corp.disallowed, lang)}</strong></p>
              <p>{tr("Lá chắn thuế thực", "Actual tax shield")}: <strong>{fmt(corp.shield, lang)}</strong> · {tr("lá chắn mất", "shield lost")}: <strong>{fmt(corp.lost, lang)}</strong></p>
              <p>{tr("Chi phí nợ sau thuế", "After-tax cost of debt")}: <strong>{fmt(afterTax, lang)}%</strong> {tr(`(so với ${fmt(rate, lang)}% trước thuế)`, `(vs ${fmt(rate, lang)}% before tax)`, `(avant impôt : ${fmt(rate, lang)} %)`, `（税引前 ${fmt(rate, lang)}%）`)}</p>
              <p className="pf-note">{!limit ? tr("Không áp trần", "No cap", "Sans plafond", "上限なし") : corp.disallowed > 0
                ? tr("Lãi vượt trần trong kỳ.", "Interest exceeds the cap this period.", "Les intérêts dépassent le plafond de la période.", "当期の利息は上限を超えています。")
                : tr("Lãi nằm dưới trần: lá chắn đủ bằng thuế suất × lãi.", "Interest is under the cap: the shield is the full tax rate × interest.")}</p>
            </> : <p role="status">{tr("Sửa các ô lỗi để xem kết quả.", "Fix the flagged fields to see results.")}</p>}
          </div>
        </div>
        <div className="pf-card">
          <h5>{tr("Thuế lương theo tháng (triệu đồng)", "Monthly salary tax (VND m)")}</h5>
          <Field label={tr("Lương gộp tháng", "Gross monthly salary")} value={p.gross} set={v => setP({ ...p, gross: v })} error={perr.gross} />
          <Field label={tr("Số người phụ thuộc", "Dependants")} value={p.dep} set={v => setP({ ...p, dep: v })} error={perr.dep} />
          <Field label={tr("Bảo hiểm và khoản giảm trừ khác", "Insurance and other deductions", "Assurances et autres déductions", "保険料・その他の控除")} value={p.extra} set={v => setP({ ...p, extra: v })} error={perr.extra} />
          <div className="pf-out" aria-live="polite">
            {pit ? <>
              <p>{tr("Thuế giảm khi thêm một người phụ thuộc", "Tax saved with one more dependant", "Économie par personne à charge supplémentaire", "扶養親族が1人増えた場合の減税額")}: <strong>{fmt(pit.tax - monthlyPit(gross, dep+1, extra).tax, lang, 6)}</strong></p>
              <p>{tr("Thu nhập tính thuế", "Taxable income")}: <strong>{fmt(pit.taxable, lang)}</strong> · {tr("thuế", "tax")}: <strong>{fmt(pit.tax, lang, 3)}</strong></p>
              <p>{tr("Thuế bình quân", "Average rate")}: <strong>{fmt(pit.average * 100, lang, 1)}%</strong> · {tr("thuế biên", "marginal rate")}: <strong>{fmt(pit.marginal * 100, lang, 0)}%</strong></p>
              <p className="pf-note">{tr("Thuế biên tính trên đồng cuối cùng. Chỉ nhập các khoản được trừ ngoài giảm trừ gia cảnh.", "Marginal rate on the last dong. Exclude family allowances from extra deductions.", "Taux marginal sur le dernier dong. Ne comptez pas deux fois les abattements familiaux.", "限界税率は最後の1ドンに適用される税率です。本人・扶養控除は追加入力不要です。")}</p>
            </> : <p role="status">{tr("Sửa các ô lỗi để xem kết quả.", "Fix the flagged fields to see results.")}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
