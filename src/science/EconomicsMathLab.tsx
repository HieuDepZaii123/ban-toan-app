import { useState } from "react";
import { economicsStories } from "./economicsStories.ts";
import { MathText } from "../ui/MathText.tsx";
import {
  emergencyFundMonths,
  installmentPayment,
  monthsToTarget,
  onlineProfit,
  onlineTargetPrices,
  paybackMonths,
  realSavings,
  savingsAfter,
} from "./economicsMath.ts";

export type Pt = [number, number];
type Domain = [number, number];
type Curve = { points: Pt[]; color: string; label: string; dashed?: boolean };
type Marker = { x: number; y: number; color: string; label?: string };

const INK = "var(--ink)";
const MUTED = "var(--muted)";
const ACCENT = "var(--accent)";
const CLAY = "var(--clay)";
const OK = "var(--ok)";

/** Cắt một đoạn thẳng về hộp nhìn thấy, để đường không vẽ vượt khung đồ thị. */
function clipSegment(x1: number, y1: number, x2: number, y2: number, xd: Domain, yd: Domain): [Pt, Pt] | null {
  const dx = x2 - x1;
  const dy = y2 - y1;
  let t0 = 0;
  let t1 = 1;
  const limits: [number, number][] = [[-dx, x1 - xd[0]], [dx, xd[1] - x1], [-dy, y1 - yd[0]], [dy, yd[1] - y1]];
  for (const [p, q] of limits) {
    if (p === 0) {
      if (q < 0) return null;
      continue;
    }
    const r = q / p;
    if (p < 0) { if (r > t1) return null; if (r > t0) t0 = r; }
    else { if (r < t0) return null; if (r < t1) t1 = r; }
  }
  return [[x1 + t0 * dx, y1 + t0 * dy], [x1 + t1 * dx, y1 + t1 * dy]];
}

/** Cắt một đường cong lấy mẫu thành các đoạn liên tiếp nằm trong khung. */
function clipCurve(samples: Pt[], xd: Domain, yd: Domain): Pt[][] {
  const runs: Pt[][] = [];
  let current: Pt[] = [];
  for (const [x, y] of samples) {
    if (x >= xd[0] && x <= xd[1] && y >= yd[0] && y <= yd[1] && Number.isFinite(x) && Number.isFinite(y)) {
      current.push([x, y]);
    } else if (current.length > 0) {
      if (current.length > 1) runs.push(current);
      current = [];
    }
  }
  if (current.length > 1) runs.push(current);
  return runs;
}

export function Graph({
  title, xLabel, yLabel, xDomain, yDomain, xTicks, yTicks, curves, markers = [], guides = [],
}: {
  title: string;
  xLabel: string;
  yLabel: string;
  xDomain: Domain;
  yDomain: Domain;
  xTicks: number[];
  yTicks: number[];
  curves: Curve[];
  markers?: Marker[];
  guides?: Pt[];
}) {
  const W = 400;
  const H = 236;
  const L = 52;
  const R = 14;
  const T = 38;
  const B = 38;
  const sx = (x: number) => L + (x - xDomain[0]) / (xDomain[1] - xDomain[0]) * (W - L - R);
  const sy = (y: number) => H - B - (y - yDomain[0]) / (yDomain[1] - yDomain[0]) * (H - T - B);
  const fmt = (v: number) => Number.isInteger(v) ? String(v) : String(Math.round(v * 10) / 10);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={title} className="econ-svg">
      {xTicks.map(v => <g key={`x${v}`}>
        <line x1={sx(v)} y1={T} x2={sx(v)} y2={H - B} stroke={MUTED} strokeOpacity="0.35" />
        <text x={sx(v)} y={H - B + 15} textAnchor="middle" fontSize="10" fill={MUTED}>{fmt(v)}</text>
      </g>)}
      {yTicks.map(v => <g key={`y${v}`}>
        <line x1={L} y1={sy(v)} x2={W - R} y2={sy(v)} stroke={MUTED} strokeOpacity="0.35" />
        <text x={L - 6} y={sy(v) + 3} textAnchor="end" fontSize="10" fill={MUTED}>{fmt(v)}</text>
      </g>)}
      <line x1={L} y1={T} x2={L} y2={H - B} stroke={INK} strokeWidth="1.2" />
      <line x1={L} y1={H - B} x2={W - R} y2={H - B} stroke={INK} strokeWidth="1.2" />
      <text x={(L + W - R) / 2} y={H - 6} textAnchor="middle" fontSize="11" fill={INK}>{xLabel}</text>
      <text x={2} y={T - 10} fontSize="11" fill={INK}>{yLabel}</text>
      {guides.map(([x, y], i) =>
        <line key={`g${i}`} x1={sx(x)} y1={sy(y)} x2={sx(x)} y2={H - B}
          stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />)}
      {curves.map(curve => {
        const p0 = curve.points[0];
        const p1 = curve.points[1];
        const segs = curve.points.length === 2 && p0 && p1
          ? (() => { const c = clipSegment(p0[0], p0[1], p1[0], p1[1], xDomain, yDomain); return c ? [[c[0], c[1]]] as Pt[][] : []; })()
          : clipCurve(curve.points, xDomain, yDomain);
        return segs.map((seg, i) =>
          <polyline key={`${curve.label}-${i}`} fill="none" stroke={curve.color}
            strokeWidth="2.2" strokeDasharray={curve.dashed ? "5 4" : undefined}
            points={seg.map(([x, y]) => `${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join(" ")} />);
      })}
      {(markers ?? []).map((m, i) => <g key={`m${i}`}>
        <circle cx={sx(m.x)} cy={sy(m.y)} r="4.5" fill={m.color} stroke={INK} strokeWidth="0.8" />
        {m.label ? <text x={Math.min(sx(m.x) + 7, W - 58)} y={Math.max(sy(m.y) - 7, T + 10)}
          fontSize="10" fill={INK}>{m.label}</text> : null}
      </g>)}
      {curves.some(c => c.label) && <g>
        {curves.map((c, i) => <g key={`leg${i}`}>
          <line x1={8 + i * 130} y1={10} x2={8 + i * 130 + 14} y2={10}
            stroke={c.color} strokeWidth="2.2" strokeDasharray={c.dashed ? "5 4" : undefined} />
          <text x={8 + i * 130 + 18} y={13} fontSize="10" fill={INK}>{c.label}</text>
        </g>)}
      </g>}
    </svg>
  );
}

export function Slider({ label, min, max, step, value, onChange }: {
  label: string; min: number; max: number; step: number; value: number; onChange: (v: number) => void;
}) {
  return <label className="econ-slider">{label} · {value}
    <input type="range" aria-label={label} min={min} max={max} step={step} value={value}
      onChange={e => onChange(e.currentTarget.valueAsNumber)} />
  </label>;
}

function StoryOpening({ chapter, lang, apply }: {
  chapter: keyof typeof economicsStories;
  lang: "vi" | "en";
  apply: (trial: boolean) => void;
}) {
  const story = economicsStories[chapter][lang];
  const showResult = (button: HTMLButtonElement, trial: boolean) => {
    apply(trial);
    button.closest("details")?.querySelector("figure")?.scrollIntoView?.({ block: "nearest" });
  };
  return (
    <div className="econ-story">
      {story.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
      <div className="econ-actions">
        <button type="button" onClick={event => showResult(event.currentTarget, true)}>{story.experiment}</button>
        <button type="button" onClick={event => showResult(event.currentTarget, false)}>{lang === "vi" ? "Về số liệu ban đầu" : "Restore original figures"}</button>
      </div>
    </div>
  );
}

export function EconomicsMathLab({ lang }: { lang: "vi" | "en" }) {
  const tr = (vi: string, en: string) => lang === "vi" ? vi : en;
  const num = (v: number) => v.toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: 2 });
  const money = (v: number) => v >= 1000
    ? `${num(Math.round(v * 1000))} ${tr("đồng", "VND")}`
    : `${num(v)} ${tr("nghìn đồng", "thousand VND")}`;

  // 1. Đặt giá bán online
  const [cost, setCost] = useState(120);
  const [fee, setFee] = useState(20);
  const [shipping, setShipping] = useState(30);
  const [target, setTarget] = useState(50);
  const priceBand = onlineTargetPrices(cost, fee / 100, shipping, target);
  const profitAt = (p: number) => onlineProfit(p, cost, fee / 100, shipping) ?? 0;

  // 2. Xe xăng hay xe điện
  const [gap, setGap] = useState(8000);
  const [mPetrol, setMPetrol] = useState(900);
  const [mElectric, setMElectric] = useState(300);
  const petrolBase = 22000;
  const payback = paybackMonths(gap, mPetrol - mElectric);
  const saved36 = 36 * (mPetrol - mElectric) - gap;

  // 3. Chờ đủ tiền hay trả góp
  const [itemPrice, setItemPrice] = useState(24000);
  const [deposit, setDeposit] = useState(2000);
  const [saveRate, setSaveRate] = useState(0.4);
  const [loanRate, setLoanRate] = useState(0.75);
  const [loanMonths, setLoanMonths] = useState(12);
  const tReady = monthsToTarget(itemPrice, deposit, saveRate / 100);
  const atReady = tReady === null ? null : savingsAfter(tReady, deposit, saveRate / 100);
  const monthlyPay = installmentPayment(itemPrice, loanRate / 100, loanMonths);
  const loanInterest = monthlyPay === null ? null : monthlyPay * loanMonths - itemPrice;

  // 4. Tiết kiệm và lạm phát
  const [principal, setPrincipal] = useState(100000);
  const [annualRate, setAnnualRate] = useState(5);
  const [inflation, setInflation] = useState(8);
  const save5 = realSavings(principal, annualRate / 100, inflation / 100, 5);

  // 5. Quỹ dự phòng
  const [income, setIncome] = useState(22000);
  const [expense, setExpense] = useState(15000);
  const [targetMonths, setTargetMonths] = useState(3);
  const fundTarget = targetMonths * expense;
  const fundMonths = emergencyFundMonths(income, expense, targetMonths);

  const priceMax = Math.max(400, Math.ceil((priceBand?.targetPrice ?? 0) / 100) * 100);
  const travelEnd = Math.max(36, Math.ceil((payback ?? 0) / 12) * 12);
  const travelMax = Math.ceil((petrolBase + gap + travelEnd * Math.max(mPetrol, mElectric)) / 10000) * 10000;
  const savingEnd = Math.max(24, tReady ?? 0);
  const savingMax = Math.max(itemPrice, atReady ?? 0, (monthlyPay ?? 0) * loanMonths) * 1.2;
  const balanceMax = Math.ceil(principal * (1 + annualRate / 100) ** 10 / 100000) * 100000;
  const fundEnd = Math.max(18, fundMonths ?? 0);
  const fundMax = Math.max(90000, fundTarget, (fundMonths ?? 0) * (income - expense));
  const ticks = (end: number, count: number) => Array.from({ length: count + 1 }, (_, i) => Math.round(end * i / count));

  return (
    <section className="policy econ-lab" aria-labelledby="econ-math-title">
      <h2 id="econ-math-title">{tr("Kinh tế bằng toán · năm quyết định tiền bạc", "Economics in maths · five money decisions")}</h2>
      <p>{tr(
        "Năm chuyện nhỏ ở tiệm may nhà An. Mở từng chuyện để đọc, thử đổi một con số rồi xem điều gì thay đổi trên đồ thị. Nhân vật và số liệu đều là ví dụ minh họa. Các thanh tiền tệ tính theo nghìn đồng.",
        "Five stories from An’s family sewing shop. Open a story, change a number and see what happens on the graph. The characters and figures are fictional. Money sliders use thousands of VND.",
      )}</p>

      <details open>
        <summary>
          <strong>1. {economicsStories.pricing[lang].title}</strong>
          <small>{tr("Bán hàng online: đặt giá bao nhiêu để lãi đúng mục tiêu?", "Selling online: what price gives the target profit?")}</small>
        </summary>
        <StoryOpening chapter="pricing" lang={lang} apply={trial => {
          setCost(trial ? 140 : 120); setFee(20); setShipping(30); setTarget(50);
        }} />
        <p><MathText text={tr(
          "Vốn hàng $C$, phí sàn $f$ tính theo phần trăm giá bán, phí giao hàng $s$. Bán với giá $p$ thì lãi ròng $\\pi(p) = (1-f)p - C - s$, với $0 \\le f < 1$, $p \\ge 0$. Hòa vốn tại $p_0 = (C+s)/(1-f)$; muốn lãi đúng $T$ thì đặt $p_T = (C+s+T)/(1-f)$.",
          "Item cost $C$, platform fee $f$ as a share of the sale price, shipping $s$. Selling at price $p$ leaves net profit $\\pi(p) = (1-f)p - C - s$, with $0 \\le f < 1$, $p \\ge 0$. Break-even is $p_0 = (C+s)/(1-f)$; to earn exactly $T$, set $p_T = (C+s+T)/(1-f)$.",
        )} /></p>
        <Slider label={tr("Vốn hàng C (nghìn đồng)", "Item cost C (thousand VND)")} min={50} max={300} step={10} value={cost} onChange={setCost} />
        <Slider label={tr("Phí sàn f (%)", "Platform fee f (%)")} min={0} max={40} step={5} value={fee} onChange={setFee} />
        <Slider label={tr("Phí giao hàng s (nghìn đồng)", "Shipping s (thousand VND)")} min={0} max={60} step={5} value={shipping} onChange={setShipping} />
        <Slider label={tr("Lãi mục tiêu T (nghìn đồng)", "Target profit T (thousand VND)")} min={0} max={150} step={10} value={target} onChange={setTarget} />
        <figure className="econ-figure">
          <Graph title={tr("Lãi ròng theo giá bán", "Net profit versus selling price")}
            xLabel={tr("Giá bán p (nghìn đồng)", "Selling price p (thousand VND)")} yLabel={tr("Lãi (nghìn đồng)", "Profit (thousand VND)")}
            xDomain={[0, priceMax]} yDomain={[-400, 400]} xTicks={ticks(priceMax, 4)} yTicks={[-400, -200, 0, 200, 400]}
            curves={[
              { points: [[0, profitAt(0)], [priceMax, profitAt(priceMax)]], color: ACCENT, label: tr("Lãi ròng", "Net profit") },
              { points: [[0, 0], [priceMax, 0]], color: MUTED, label: tr("Hòa vốn", "Break-even"), dashed: true },
              { points: [[0, target], [priceMax, target]], color: OK, label: tr("Mục tiêu", "Target"), dashed: true },
            ]}
            guides={priceBand ? [[priceBand.breakEvenPrice, 0], [priceBand.targetPrice, target]] : []}
            markers={priceBand ? [
              { x: priceBand.breakEvenPrice, y: 0, color: CLAY, label: target < 40 ? "" : `p₀=${num(priceBand.breakEvenPrice)}` },
              { x: priceBand.targetPrice, y: target, color: OK, label: `p=${num(priceBand.targetPrice)}` },
            ] : []} />
          <figcaption aria-live="polite">{priceBand ? tr(
            `Đặt giá ${money(priceBand.targetPrice)} thì lãi ròng đúng ${money(target)}. Bán dưới ${money(priceBand.breakEvenPrice)} thì lỗ.`,
            `Set the price at ${money(priceBand.targetPrice)} for net profit of ${money(target)}. Below ${money(priceBand.breakEvenPrice)}, you lose money.`,
          ) : tr("Phí sàn phải nhỏ hơn 100% thì mới có giá hòa vốn.", "The platform fee must be below 100% for a break-even price to exist.")}</figcaption>
        </figure>
        <p className="lecture-note">{tr(
          "Giả thiết: phí sàn là tỉ lệ cố định trên giá chốt, mỗi đơn hàng một món, chưa tính giảm giá, quảng cáo và hoàn hàng. Nếu có nhiều món hoặc phí cố định, thêm khoản đó vào C + s rồi áp dụng cùng công thức.",
          "Assumptions: a fixed percentage fee on the final price, one item per order, excluding discounts, ads and returns. For extra fixed costs, simply add them to C + s and use the same formula.",
        )}</p>
      </details>

      <details>
        <summary>
          <strong>2. {economicsStories.travel[lang].title}</strong>
          <small>{tr("Xe điện đắt hơn nhưng chạy rẻ hơn: bao lâu thu hồi vốn?", "Costlier to buy, cheaper to run: when does it pay back?")}</small>
        </summary>
        <StoryOpening chapter="travel" lang={lang} apply={trial => {
          setGap(8000); setMPetrol(trial ? 400 : 900); setMElectric(trial ? 200 : 300);
        }} />
        <p><MathText text={tr(
          "Xe xăng có giá mua $A_0 = 22\\,000$ nghìn đồng và tốn $m_A$ nghìn đồng mỗi tháng. Xe điện đắt thêm $\\Delta > 0$ và tốn $m_B$ nghìn đồng mỗi tháng. Tổng chi phí sau $t$ tháng là $C_A(t)=A_0+m_A t$ và $C_B(t)=A_0+\\Delta+m_B t$. Nếu $m_A > m_B$, hai đường cắt nhau tại $t^* = \\Delta/(m_A-m_B)$; sau thời điểm đó xe điện rẻ dần hơn.",
          "A petrol bike costs $A_0 = 22\\,000$ thousand VND upfront and $m_A$ thousand VND per month. An electric one costs extra $\\Delta > 0$ upfront and $m_B$ per month. After $t$ months, total spend is $C_A(t)=A_0+m_A t$ and $C_B(t)=A_0+\\Delta+m_B t$. If $m_A > m_B$, they cross at $t^* = \\Delta/(m_A-m_B)$; after that the electric option is cheaper.",
        )} /></p>
        <Slider label={tr("Đắt hơn Δ (nghìn đồng)", "Extra upfront cost Δ (thousand VND)")} min={1000} max={14000} step={500} value={gap} onChange={setGap} />
        <Slider label={tr("Xăng + bảo dưỡng/tháng m_A", "Fuel + service/month m_A")} min={400} max={1400} step={50} value={mPetrol} onChange={setMPetrol} />
        <Slider label={tr("Điện + bảo dưỡng/tháng m_B", "Power + service/month m_B")} min={100} max={600} step={50} value={mElectric} onChange={setMElectric} />
        <figure className="econ-figure">
          <Graph title={tr("Tổng chi phí đi lại theo thời gian", "Cumulative travel cost over time")}
            xLabel={tr("Số tháng t", "Months t")} yLabel={tr("Nghìn đồng", "Thousand VND")}
            xDomain={[0, travelEnd]} yDomain={[0, travelMax]} xTicks={ticks(travelEnd, 4)} yTicks={ticks(travelMax, 4)}
            curves={[
              { points: [[0, petrolBase], [travelEnd, petrolBase + travelEnd * mPetrol]], color: CLAY, label: tr("Xe xăng", "Petrol") },
              { points: [[0, petrolBase + gap], [travelEnd, petrolBase + gap + travelEnd * mElectric]], color: ACCENT, label: tr("Xe điện", "Electric") },
            ]}
            guides={payback !== null && payback <= travelEnd ? [[payback, petrolBase + payback * mPetrol]] : []}
            markers={payback !== null && payback <= travelEnd
              ? [{ x: payback, y: petrolBase + payback * mPetrol, color: OK, label: `${num(payback)} ${tr("tháng", "mo")}` }]
              : []} />
          <figcaption aria-live="polite">{payback === null
            ? tr("Điều kiện không thỏa: xe điện không đắt hơn, hoặc chi phí chạy mỗi tháng không thấp hơn xe xăng, nên không có điểm thu hồi vốn.",
              "Condition fails: the electric bike is not costlier upfront, or its monthly running cost is not lower, so there is no payback point.")
            : tr(
              `Hòa vốn sau ${num(payback)} tháng. Dùng xe điện đúng 36 tháng thì ${saved36 >= 0 ? "tiết kiệm" : "tốn thêm"} ${money(Math.abs(saved36))}.`,
              `Payback after ${num(payback)} months. Over exactly 36 months, the electric bike ${saved36 >= 0 ? "saves" : "costs extra"} ${money(Math.abs(saved36))}.`,
            )}</figcaption>
        </figure>
        <p className="lecture-note">{tr(
          "Điểm hòa vốn chỉ đúng nếu giá xăng, điện, bảo dưỡng và quãng đường đi giữ nguyên trong suốt thời gian xét. Đây là so sánh chi phí tiền mặt, chưa gồm giá trị bán lại hay khấu hao.",
          "The crossover assumes fuel, power, service costs and distance travelled stay the same over the horizon. It compares cash costs only and excludes resale value or depreciation.",
        )}</p>
      </details>

      <details>
        <summary>
          <strong>3. {economicsStories.machine[lang].title}</strong>
          <small>{tr("Chờ đủ tiền hay vay trả góp?", "Save up first or buy on instalments?")}</small>
        </summary>
        <StoryOpening chapter="machine" lang={lang} apply={trial => {
          setItemPrice(24000); setDeposit(trial ? 3000 : 2000); setSaveRate(0.4); setLoanRate(0.75); setLoanMonths(12);
        }} />
        <p><MathText text={tr(
          "Gửi đều $m$ nghìn đồng vào cuối mỗi tháng, lãi tháng $g \\ge 0$: sau $t$ tháng có $S_t = m\\dfrac{(1+g)^t-1}{g}$ (nếu $g=0$ thì $S_t = mt$). Tháng đủ mua món giá $T$ là số nguyên nhỏ nhất $t^*$ có $S_{t^*} \\ge T$. Nếu vay đúng $T$ trong $n$ tháng với lãi tháng $r$, mỗi tháng trả $A = T\\dfrac{r(1+r)^n}{(1+r)^n-1}$ (khi $r=0$ thì $A=T/n$), nên tổng lãi trả thêm là $nA - T$.",
          "Depositing $m$ thousand VND at the end of each month at monthly rate $g \\ge 0$ gives $S_t = m\\dfrac{(1+g)^t-1}{g}$ after $t$ months (or $S_t = mt$ when $g=0$). The first integer month with $S_{t^*} \\ge T$ is when you can buy an item priced $T$. Borrowing $T$ over $n$ months at monthly rate $r$ costs $A = T\\dfrac{r(1+r)^n}{(1+r)^n-1}$ per month ($A=T/n$ when $r=0$), so total extra interest is $nA - T$.",
        )} /></p>
        <Slider label={tr("Giá món đồ T (nghìn đồng)", "Item price T (thousand VND)")} min={5000} max={60000} step={1000} value={itemPrice} onChange={setItemPrice} />
        <Slider label={tr("Mỗi tháng để dành m", "Monthly deposit m")} min={500} max={6000} step={250} value={deposit} onChange={setDeposit} />
        <Slider label={tr("Lãi tiết kiệm/tháng g (%)", "Savings rate/month g (%)")} min={0} max={1.5} step={0.1} value={saveRate} onChange={setSaveRate} />
        <Slider label={tr("Lãi vay/tháng r (%)", "Loan rate/month r (%)")} min={0} max={2.5} step={0.05} value={loanRate} onChange={setLoanRate} />
        <Slider label={tr("Số tháng vay n", "Loan term n (months)")} min={3} max={24} step={3} value={loanMonths} onChange={setLoanMonths} />
        <figure className="econ-figure">
          <Graph title={tr("Tiền tích lũy và tổng tiền trả góp", "Savings balance and cumulative instalments")}
            xLabel={tr("Tháng", "Month")} yLabel={tr("Nghìn đồng", "Thousand VND")}
            xDomain={[0, savingEnd]} yDomain={[0, savingMax]} xTicks={ticks(savingEnd, 4)} yTicks={ticks(savingMax, 4)}
            curves={[
              { points: Array.from({ length: savingEnd + 1 }, (_, t) => [t, savingsAfter(t, deposit, saveRate / 100) ?? 0] as Pt), color: ACCENT, label: tr("Tiền gửi", "Savings") },
              { points: [[0, itemPrice], [savingEnd, itemPrice]], color: OK, label: tr("Giá món đồ", "Item price"), dashed: true },
              ...(monthlyPay !== null ? [{ points: Array.from({ length: savingEnd + 1 }, (_, t) => [t, Math.min(t, loanMonths) * monthlyPay]) as Pt[], color: CLAY, label: tr("Đã trả góp", "Paid on loan"), dashed: true }] : []),
            ]}
            guides={tReady !== null ? [[tReady, itemPrice]] : []}
            markers={tReady !== null ? [{ x: tReady, y: atReady ?? itemPrice, color: OK, label: `${tReady} ${tr("tháng", "mo")}` }] : []} />
          <figcaption aria-live="polite">{tReady !== null && monthlyPay !== null && loanInterest !== null ? tr(
            `Chờ đủ tiền mất ${tReady} tháng, có ${money(atReady ?? 0)}. Vay ${loanMonths} tháng trả ${money(monthlyPay)} mỗi tháng, tức thêm ${money(loanInterest)} lãi để có đồ ngay.`,
            `Saving up takes ${tReady} months and reaches ${money(atReady ?? 0)}. A ${loanMonths}-month loan costs ${money(monthlyPay)} a month, or ${money(loanInterest)} extra interest for having the item now.`,
          ) : tr("Cần mỗi tháng để dành số tiền dương và lãi tiết kiệm không âm.", "Monthly deposit must be positive and the savings rate nonnegative.")}</figcaption>
        </figure>
        <p className="lecture-note">{tr(
          "Lãi vay ở đây tính trên số dư nợ giảm dần, không phải trên tổng khoản vay. Hai phương án không có cùng dòng tiền: trả góp đổi thêm lãi lấy việc dùng món đồ ngay, nên con số chỉ giúp thấy cái giá của sự chờ đợi, không phải lệnh «luôn nên chờ».",
          "Loan interest is charged on the declining balance, not on the original principal. The two options do not have the same cash flow: instalments trade extra interest for immediate use, so the numbers show the price of waiting rather than a blanket rule to always wait.",
        )}</p>
      </details>

      <details>
        <summary>
          <strong>4. {economicsStories.basket[lang].title}</strong>
          <small>{tr("Gửi tiết kiệm có lời thật không?", "Is the savings account really gaining value?")}</small>
        </summary>
        <StoryOpening chapter="basket" lang={lang} apply={trial => {
          setPrincipal(100000); setAnnualRate(5); setInflation(trial ? 5 : 8);
        }} />
        <p><MathText text={tr(
          "Gửi $P$ với lãi năm $r$, trong khi giá cùng giỏ hàng tăng năm $i$. Sau $t$ năm, số tiền danh nghĩa là $P(1+r)^t$, còn sức mua tính theo tiền hôm nay là $P\\left(\\dfrac{1+r}{1+i}\\right)^t$. Lãi thực mỗi năm là $q = \\dfrac{1+r}{1+i}-1$ với $i > -100\\%$ và $r > -100\\%$; xấp xỉ $r-i$ chỉ gần đúng khi hai tỉ lệ nhỏ.",
          "Deposit $P$ at annual rate $r$ while the same basket of goods rises by $i$ a year. After $t$ years, nominal money is $P(1+r)^t$, while purchasing power in today's money is $P\\left(\\dfrac{1+r}{1+i}\\right)^t$. The real annual rate is $q = \\dfrac{1+r}{1+i}-1$ for $i > -100\\%$ and $r > -100\\%$; the shortcut $r-i$ is close only when both rates are small.",
        )} /></p>
        <Slider label={tr("Số tiền gửi P (nghìn đồng)", "Deposit P (thousand VND)")} min={20000} max={300000} step={10000} value={principal} onChange={setPrincipal} />
        <Slider label={tr("Lãi tiết kiệm/năm r (%)", "Savings rate/year r (%)")} min={0} max={12} step={0.5} value={annualRate} onChange={setAnnualRate} />
        <Slider label={tr("Tăng giá giỏ hàng/năm i (%)", "Basket price rise/year i (%)")} min={0} max={15} step={0.5} value={inflation} onChange={setInflation} />
        <figure className="econ-figure">
          <Graph title={tr("Số dư danh nghĩa và sức mua thực", "Nominal balance and real purchasing power")}
            xLabel={tr("Năm", "Year")} yLabel={tr("Nghìn đồng", "Thousand VND")}
            xDomain={[0, 10]} yDomain={[0, balanceMax]} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={ticks(balanceMax, 4)}
            curves={[
              { points: Array.from({ length: 11 }, (_, t) => [t, save5 ? principal * Math.pow(1 + annualRate / 100, t) : 0] as Pt), color: ACCENT, label: tr("Danh nghĩa", "Nominal") },
              { points: Array.from({ length: 11 }, (_, t) => [t, save5 ? principal * Math.pow((1 + annualRate / 100) / (1 + inflation / 100), t) : 0] as Pt), color: CLAY, label: tr("Sức mua thực", "Real value") },
              { points: [[0, principal], [10, principal]], color: MUTED, label: tr("Tiền ban đầu", "Starting value"), dashed: true },
            ]}
            guides={[[5, save5?.real ?? principal]]}
            markers={[{ x: 5, y: save5?.real ?? principal, color: CLAY, label: num(save5?.real ?? principal) }]} />
          <figcaption aria-live="polite">{save5 ? tr(
            `Sau 5 năm có ${money(save5.nominal)}, sức mua tương đương ${money(save5.real)} theo đồng tiền hôm nay, tức ${save5.realAnnualRate === 0 ? "sức mua không đổi" : `${save5.realAnnualRate > 0 ? "tăng" : "giảm"} ${num(Math.abs(save5.realAnnualRate * 100))}% mỗi năm`}.`,
            `After 5 years the balance is ${money(save5.nominal)}, and purchasing power is ${money(save5.real)} in today's money, ${save5.realAnnualRate === 0 ? "unchanged" : `${save5.realAnnualRate > 0 ? "up" : "down"} ${num(Math.abs(save5.realAnnualRate * 100))}% a year`}.`,
          ) : tr("Hệ số giá 1 + i phải dương.", "The price factor 1 + i must be positive.")}</figcaption>
        </figure>
        <p className="lecture-note">{tr(
          "Có lãi danh nghĩa chưa chắc đã có lãi thực: tiền chỉ tăng sức mua khi r > i. Lạm phát ở đây là tăng giá của cả giỏ hàng đại diện, không phải giá của một món riêng lẻ.",
          "A positive nominal rate does not guarantee a real gain: purchasing power grows only when r > i. Here inflation means the rise in a representative basket, not the price of one single item.",
        )}</p>
      </details>

      <details>
        <summary>
          <strong>5. {economicsStories.reserve[lang].title}</strong>
          <small>{tr("Lập quỹ dự phòng 3 tháng: mất bao lâu?", "Building a three-month buffer: how long?")}</small>
        </summary>
        <StoryOpening chapter="reserve" lang={lang} apply={trial => {
          setIncome(22000); setExpense(trial ? 16000 : 15000); setTargetMonths(3);
        }} />
        <p><MathText text={tr(
          "Thu nhập mỗi tháng $I$, chi phí sống $E$ với $I > E > 0$, nên mỗi tháng dư $I-E$. Muốn có quỹ bằng $k$ tháng chi phí, nghĩa là mục tiêu $kE$, thì cần $t = \\left\\lceil \\dfrac{kE}{I-E} \\right\\rceil$ tháng. Nếu $I \\le E$ thì không có khoản dư để lập quỹ.",
          "Monthly income $I$ and living costs $E$ with $I > E > 0$ leave a surplus $I-E$. A buffer covering $k$ months of costs targets $kE$, reached in $t = \\left\\lceil \\dfrac{kE}{I-E} \\right\\rceil$ months. If $I \\le E$, there is no surplus to build a buffer.",
        )} /></p>
        <Slider label={tr("Thu nhập/tháng I (nghìn đồng)", "Monthly income I (thousand VND)")} min={8000} max={50000} step={1000} value={income} onChange={setIncome} />
        <Slider label={tr("Chi phí sống/tháng E (nghìn đồng)", "Monthly costs E (thousand VND)")} min={5000} max={40000} step={1000} value={expense} onChange={setExpense} />
        <Slider label={tr("Số tháng chi phí cần dự phòng k", "Months of costs to cover k")} min={1} max={6} step={1} value={targetMonths} onChange={setTargetMonths} />
        <figure className="econ-figure">
          <Graph title={tr("Quỹ dự phòng tích lũy theo tháng", "Emergency fund over time")}
            xLabel={tr("Tháng", "Month")} yLabel={tr("Nghìn đồng", "Thousand VND")}
            xDomain={[0, fundEnd]} yDomain={[0, fundMax]} xTicks={ticks(fundEnd, 6)} yTicks={ticks(fundMax, 3)}
            curves={[
              { points: [[0, 0], [fundEnd, fundEnd * Math.max(0, income - expense)]], color: ACCENT, label: tr("Quỹ", "Fund") },
              { points: [[0, fundTarget], [fundEnd, fundTarget]], color: OK, label: tr("Mục tiêu", "Target"), dashed: true },
            ]}
            guides={fundMonths !== null ? [[fundMonths, fundTarget]] : []}
            markers={fundMonths !== null ? [{ x: fundMonths, y: fundMonths * (income - expense), color: CLAY, label: `${fundMonths} ${tr("tháng", "mo")}` }] : []} />
          <figcaption aria-live="polite">{fundMonths !== null ? tr(
            `Mỗi tháng dư ${money(income - expense)}; sau ${fundMonths} tháng đủ ${money(fundTarget)} (${targetMonths} tháng chi phí), dư thêm ${money(fundMonths * (income - expense) - fundTarget)}.`,
            `Monthly surplus is ${money(income - expense)}; after ${fundMonths} months the fund reaches ${money(fundTarget)} (${targetMonths} months of costs), with ${money(fundMonths * (income - expense) - fundTarget)} to spare.`,
          ) : tr("Thu nhập không vượt chi phí nên chưa có dư để lập quỹ; cần giảm chi phí hoặc tăng thu nhập trước.", "Income does not exceed costs, so there is no surplus to save; reduce costs or raise income first.")}</figcaption>
        </figure>
        <p className="lecture-note">{tr(
          "Mô hình giả định thu nhập, chi phí và khoản dư không đổi, chưa tính lãi tiền gửi hay chi phí bất ngờ. Làm tròn lên là bắt buộc: sau 6 tháng mà mới có 42 triệu đồng thì vẫn chưa đủ 45 triệu đồng.",
          "The model holds income, costs and surplus constant, excluding deposit interest and surprises. Rounding up matters: 42 million VND after six months is still short of the 45 million target.",
        )}</p>
      </details>
    </section>
  );
}
