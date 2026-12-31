import { useId, useState } from "react";
import { knowledge, moreKnowledge, type Pair } from "./copy.ts";
import { budget, netWorth, payoff, type Debt, debtOrInvest, opportunityCost, realReturn, reserveGap, reserveMonths } from "./model.ts";
import "./personalFinance.css";

type Lang = "vi" | "en";
type Row = [string, string, string];

/** Accepts "1,5", "1.5" and "1 500,5"; returns NaN for anything else. */
export function parseNumber(text: string): number {
  const s = text.trim().replace(/\s/g, "");
  if (!/^-?\d+([.,]\d+)?$/.test(s)) return NaN;
  return Number(s.replace(",", "."));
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

export function PersonalFinance({ lang }: { lang: Lang }) {
  const i = lang === "vi" ? 0 : 1;
  const p = (pair: Pair) => pair[i];
  const num = (n: number, d = 1) => new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: d }).format(n);
  const pct = (x: number) => num(x * 100, 1) + "%";
  const bad = p(["Nhập một số hợp lệ", "Enter a valid number"]);

  const [b, setB] = useState({ income: "20", needs: "9", wants: "6", debt: "1.5", reserve: "24" });
  const [d, setD] = useState({ amount: "2", debtRate: "18", ret: "8", months: "24", infl: "4", daily: "0.05" });
  const [debts, setDebts] = useState<Row[]>([["3", "24", "0.2"], ["10", "12", "0.3"], ["6", "6", "0.2"]]);
  const [plan, setPlan] = useState("2");
  const [nw, setNw] = useState({ liquid: "25", other: "60", owed: "40" });
  const v = (s: string) => parseNumber(s);

  const income = v(b.income), needs = v(b.needs), wants = v(b.wants), debt = v(b.debt), reserve = v(b.reserve);
  const budgetOk = income > 0 && needs >= 0 && wants >= 0 && debt >= 0 && reserve >= 0 && needs + debt > 0;
  const bud = budgetOk ? budget(income, needs, wants, debt) : null;
  const months = bud ? reserveMonths(reserve, needs, debt) : null;

  const amount = v(d.amount), dr = v(d.debtRate) / 100, ret = v(d.ret) / 100, n = v(d.months), infl = v(d.infl) / 100, daily = v(d.daily);
  const decOk = amount > 0 && dr >= 0 && dr <= 1 && ret >= -0.5 && ret <= 1 && Number.isInteger(n) && n >= 1 && n <= 600;
  const dec = decOk ? debtOrInvest(amount, dr, ret, n) : null;
  const real = ret >= -0.5 && infl > -1 && Number.isFinite(infl) && Number.isFinite(ret) ? realReturn(ret, infl) : null;
  const oc = daily >= 0 && Number.isFinite(daily) && ret >= -0.5 && ret <= 1
    ? opportunityCost(daily * 30, ret, 10) : null;
  const unit = p(["triệu đồng", "million VND"]);
  const rows = debts.map(r => [v(r[0]), v(r[1]), v(r[2])] as const);
  const at = (k: number, c: 0 | 1 | 2) => rows[k]?.[c] ?? NaN;
  const debtsOk = rows.every(([bal, rate, min]) => bal > 0 && rate >= 0 && rate <= 100 && min >= 0);
  const planAmount = v(plan);
  const list: Debt[] = rows.map(([balance, rate, minimum]) => ({ balance, rate: rate / 100, minimum }));
  const minSum = debtsOk ? list.reduce((a, x) => a + x.minimum, 0) : 0;
  const planOk = debtsOk && planAmount >= 0 && minSum + planAmount > 0 && Number.isFinite(planAmount);
  const snow = planOk ? payoff(list, minSum + planAmount, "snowball") : null;
  const aval = planOk ? payoff(list, minSum + planAmount, "avalanche") : null;
  const nwOk = [nw.liquid, nw.other, nw.owed].every(x => v(x) >= 0);
  const worth = nwOk ? netWorth(v(nw.liquid), v(nw.other), v(nw.owed)) : null;

  const verdict = (() => {
    if (!bud) return "";
    const s = bud.shares;
    if (bud.saved < 0) return p(["Chi vượt thu. Cắt chi mong muốn hoặc tăng thu nhập trước, rồi mới nghĩ đến đầu tư.", "Spending exceeds income. Trim wants or raise income before thinking about investing."]);
    if (s.saving >= 0.2) return p(["Tiết kiệm đạt hoặc vượt mốc 20%.", "Saving meets or beats the 20% benchmark."]);
    return p([`Tiết kiệm ${pct(s.saving)}, dưới mốc 20%. Xem chi mong muốn (${pct(s.wants)}) trước.`, `Saving is ${pct(s.saving)}, under the 20% benchmark. Look at wants (${pct(s.wants)}) first.`]);
  })();

  return <section className="pf" aria-labelledby="pf-title">
    <h2 id="pf-title">{p(["Quản lý chi tiêu và quyết định tài chính cá nhân", "Personal spending and financial decisions"])}</h2>
    <p><a href={p(["/quan-ly-tai-chinh", "/en/quan-ly-tai-chinh"])}>{p(["Vì sao dòng tiền quan trọng: lập luận, chứng minh và sổ dòng tiền một tháng →", "Why cash flow matters: the argument, a proof and a one-month ledger →"])}</a></p>
    <ul className="pf-knowledge">
      {knowledge.map(k => <li key={k.title[0]}><strong>{p(k.title)}:</strong> {p(k.body)}</li>)}
    </ul>
    <h3>{p(["Kiến thức mở rộng", "More concepts"])}</h3>
    <ul className="pf-knowledge">
      {moreKnowledge.map(k => <li key={k.title[0]}><strong>{p(k.title)}:</strong> {p(k.body)}</li>)}
    </ul>

    <div className="pf-grid">
      <form className="pf-card" onSubmit={e => e.preventDefault()} aria-labelledby="pf-budget">
        <h3 id="pf-budget">{p(["Bảng chi tiêu một tháng", "Monthly budget"])} <span>({unit})</span></h3>
        <Field label={p(["Thu nhập ròng", "Net income"])} value={b.income} set={x => setB({ ...b, income: x })} error={income > 0 ? undefined : bad} />
        <Field label={p(["Chi thiết yếu", "Essentials"])} value={b.needs} set={x => setB({ ...b, needs: x })} error={needs >= 0 ? undefined : bad} />
        <Field label={p(["Chi mong muốn", "Wants"])} value={b.wants} set={x => setB({ ...b, wants: x })} error={wants >= 0 ? undefined : bad} />
        <Field label={p(["Trả nợ hằng tháng", "Debt payments"])} value={b.debt} set={x => setB({ ...b, debt: x })} error={debt >= 0 ? undefined : bad} />
        <Field label={p(["Quỹ khẩn cấp hiện có", "Emergency fund now"])} value={b.reserve} set={x => setB({ ...b, reserve: x })} error={reserve >= 0 ? undefined : bad} />
        <div className="pf-out" aria-live="polite">
          {bud && months !== null ? <>
            <p>{p(["Phần còn lại", "Left over"])}: <b>{num(bud.saved, 2)}</b> {unit} ({pct(bud.shares.saving)})</p>
            <p>{p(["Thiết yếu + nợ", "Essentials + debt"])}: {pct(bud.shares.needs)} · {p(["Mong muốn", "Wants"])}: {pct(bud.shares.wants)}</p>
            <p>{p(["Quỹ khẩn cấp đủ", "Fund covers"])}: <b>{num(months, 1)}</b> {p(["tháng thiết yếu", "months of essentials"])}
              {months < 3 && <> · {p(["còn thiếu để đạt 3 tháng", "short of 3 months by"])} {num(reserveGap(reserve, needs, debt, 3), 2)} {unit}</>}</p>
            <p>{verdict}</p>
          </> : <p>{p(["Nhập thu nhập > 0 và chi thiết yếu hoặc nợ > 0.", "Enter income > 0 and essentials or debt > 0."])}</p>}
        </div>
      </form>

      <form className="pf-card" onSubmit={e => e.preventDefault()} aria-labelledby="pf-decide">
        <h3 id="pf-decide">{p(["Trả nợ hay đầu tư?", "Pay debt or invest?"])}</h3>
        <Field label={p([`Số tiền dư mỗi tháng (${unit})`, `Spare amount per month (${unit})`])} value={d.amount} set={x => setD({ ...d, amount: x })} error={amount > 0 ? undefined : bad} />
        <Field label={p(["Lãi vay (%/năm)", "Loan rate (%/yr)"])} value={d.debtRate} set={x => setD({ ...d, debtRate: x })} error={dr >= 0 && dr <= 1 ? undefined : bad} />
        <Field label={p(["Lợi suất đầu tư giả định (%/năm)", "Assumed investment return (%/yr)"])} value={d.ret} set={x => setD({ ...d, ret: x })} error={ret >= -0.5 && ret <= 1 ? undefined : bad} />
        <Field label={p(["Số tháng (1–600)", "Months (1–600)"])} value={d.months} set={x => setD({ ...d, months: x })} error={Number.isInteger(n) && n >= 1 && n <= 600 ? undefined : bad} />
        <Field label={p(["Lạm phát giả định (%/năm)", "Assumed inflation (%/yr)"])} value={d.infl} set={x => setD({ ...d, infl: x })} error={infl > -1 ? undefined : bad} />
        <Field label={p([`Chi nhỏ mỗi ngày (${unit})`, `Small daily spend (${unit})`])} value={d.daily} set={x => setD({ ...d, daily: x })} error={daily >= 0 ? undefined : bad} />
        <div className="pf-out" aria-live="polite">
          {dec ? <>
            <p>{p(["Trả nợ trước hạn", "Prepay debt"])}: <b>{num(dec.prepayValue, 2)}</b> · {p(["Đầu tư", "Invest"])}: <b>{num(dec.investValue, 2)}</b> {unit}</p>
            <p>{dec.winner === "tie" ? p(["Hai phương án bằng nhau.", "Both options are equal."])
              : dec.winner === "debt"
                ? p([`Trả nợ hơn ${num(dec.gap, 2)} ${unit}, và chắc chắn hơn.`, `Prepaying is ahead by ${num(dec.gap, 2)} ${unit}, and it is certain.`])
                : p([`Đầu tư hơn ${num(dec.gap, 2)} ${unit} trong kịch bản này, nhưng không chắc chắn.`, `Investing is ahead by ${num(dec.gap, 2)} ${unit} in this scenario, but it is not certain.`])}</p>
            <p>{p(["Hòa vốn khi lợi suất đầu tư bằng lãi vay", "Break-even when the investment return equals the loan rate"])}: {pct(dec.breakEvenReturn)}</p>
          </> : <p>{p(["Kiểm tra các ô số liệu.", "Check the inputs."])}</p>}
          {real !== null && <p>{p(["Lợi suất thực", "Real return"])}: <b>{pct(real)}</b></p>}
          {oc && <p>{p(["Chi nhỏ lặp lại 30 ngày/tháng trong 10 năm: đã chi", "A small spend repeated 30 days/month for 10 years: spent"])} {num(oc.paid, 1)}; {p(["nếu đầu tư thì thành", "if invested it would reach"])} {num(oc.value, 1)} {unit} {p(["(kịch bản, không đảm bảo)", "(scenario, not guaranteed)"])}.</p>}
        </div>
      </form>

      <form className="pf-card" onSubmit={e => e.preventDefault()} aria-labelledby="pf-payoff">
        <h3 id="pf-payoff">{p(["Trả nhiều khoản nợ: snowball hay avalanche", "Several debts: snowball or avalanche"])}</h3>
        {debts.map((r, k) => <fieldset key={k} className="pf-debt">
          <legend>{p(["Khoản nợ", "Debt"])} {k + 1}</legend>
          <Field label={p([`Dư nợ (${unit})`, `Balance (${unit})`])} value={r[0]} set={x => setDebts(debts.map((q, j): Row => j === k ? [x, q[1], q[2]] : q))} error={at(k, 0) > 0 ? undefined : bad} />
          <Field label={p(["Lãi (%/năm)", "Rate (%/yr)"])} value={r[1]} set={x => setDebts(debts.map((q, j): Row => j === k ? [q[0], x, q[2]] : q))} error={at(k, 1) >= 0 && at(k, 1) <= 100 ? undefined : bad} />
          <Field label={p([`Trả tối thiểu/tháng (${unit})`, `Minimum/month (${unit})`])} value={r[2]} set={x => setDebts(debts.map((q, j): Row => j === k ? [q[0], q[1], x] : q))} error={at(k, 2) >= 0 ? undefined : bad} />
        </fieldset>)}
        <Field label={p([`Trả thêm ngoài mức tối thiểu (${unit}/tháng)`, `Extra above minimums (${unit}/month)`])} value={plan} set={setPlan} error={planAmount >= 0 ? undefined : bad} />
        <div className="pf-out" aria-live="polite">
          {snow && aval ? (snow.paidOff && aval.paidOff ? <>
            <p>Snowball ({p(["số dư nhỏ trước", "smallest balance first"])}): <b>{snow.months}</b> {p(["tháng", "months"])}, {p(["lãi", "interest"])} <b>{num(snow.interest, 2)}</b> {unit}</p>
            <p>Avalanche ({p(["lãi cao trước", "highest rate first"])}): <b>{aval.months}</b> {p(["tháng", "months"])}, {p(["lãi", "interest"])} <b>{num(aval.interest, 2)}</b> {unit}</p>
            <p>{snow.interest - aval.interest > 1e-9
              ? p([`Avalanche tiết kiệm ${num(snow.interest - aval.interest, 2)} ${unit} tiền lãi. Snowball có thể dễ giữ động lực hơn vì xong khoản nhỏ sớm.`, `Avalanche saves ${num(snow.interest - aval.interest, 2)} ${unit} in interest. Snowball may be easier to stick with because small debts clear sooner.`])
              : p(["Hai cách tốn lãi như nhau với số liệu này.", "Both orders cost the same interest with these numbers."])}</p>
          </> : <p>{p(["Mức trả hiện tại chưa đủ để xóa nợ trong 100 năm. Tăng khoản trả hằng tháng.", "This payment does not clear the debts within 100 years. Raise the monthly payment."])}</p>)
          : <p>{p(["Kiểm tra số liệu các khoản nợ.", "Check the debt inputs."])}</p>}
        </div>
      </form>

      <form className="pf-card" onSubmit={e => e.preventDefault()} aria-labelledby="pf-worth">
        <h3 id="pf-worth">{p(["Tài sản ròng", "Net worth"])} <span>({unit})</span></h3>
        <Field label={p(["Tài sản dễ chuyển thành tiền (tiền mặt, tiết kiệm)", "Liquid assets (cash, savings)"])} value={nw.liquid} set={x => setNw({ ...nw, liquid: x })} error={v(nw.liquid) >= 0 ? undefined : bad} />
        <Field label={p(["Tài sản khác (nhà, xe, đầu tư)", "Other assets (home, car, investments)"])} value={nw.other} set={x => setNw({ ...nw, other: x })} error={v(nw.other) >= 0 ? undefined : bad} />
        <Field label={p(["Tổng nợ phải trả", "Total liabilities"])} value={nw.owed} set={x => setNw({ ...nw, owed: x })} error={v(nw.owed) >= 0 ? undefined : bad} />
        <div className="pf-out" aria-live="polite">
          {worth ? <>
            <p>{p(["Tài sản ròng", "Net worth"])}: <b>{num(worth.net, 2)}</b> {unit}</p>
            <p>{p(["Tài sản dễ chuyển thành tiền", "Liquid share of assets"])}: {worth.liquidShare === null ? "—" : pct(worth.liquidShare)}</p>
            <p>{worth.net < 0 ? p(["Nợ lớn hơn tài sản. Ưu tiên giảm nợ lãi cao.", "Liabilities exceed assets. Prioritise high-rate debt."])
              : p(["Giá trị nhà, xe là ước tính và có thể không bán được đúng giá đó.", "Home and car values are estimates and may not sell at that price."])}</p>
          </> : <p>{p(["Nhập số không âm.", "Enter non-negative numbers."])}</p>}
        </div>
      </form>
    </div>
    <p className="pf-note">{p(["Bỏ qua thuế, phí và phạt trả trước. Ví dụ giả định, không phải lời khuyên tài chính.", "Ignores tax, fees and prepayment penalties. Hypothetical examples, not financial advice."])}</p>
  </section>;
}
