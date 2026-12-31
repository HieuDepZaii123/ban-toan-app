import { useId, useState } from "react";
import { t } from "../lib/text.ts";
import { parseAmount, parseReserve, type FinanceLang } from "./cashflow.ts";
import { fmtAmount, fmtShare, liveParse } from "./format.ts";
import { unitEconomics, type UnitInput, type UnitResult } from "./statements.ts";

type Key = keyof UnitInput;

const DEFAULTS: UnitInput = { price: 40, variable: 15, fixed: 50, quantity: 3000 };
const LIMIT = 1e6;
const MAX_QUANTITY = 1e7;

/** NaN marks input the model cannot use; price must be positive, the rest non-negative. */
function parseField(key: Key, text: string): number {
  if (key === "quantity") {
    const compact = text.replace(/[\s\u00A0]/g, "");
    const value = /^\d+$/.test(compact) ? Number(compact) : NaN;
    return value <= MAX_QUANTITY ? value : NaN;
  }
  const value = liveParse(text, key === "price" ? parseAmount : parseReserve);
  return value <= LIMIT ? value : NaN;
}

export function ProfitLab({ lang }: { lang: FinanceLang }) {
  const uid = useId();
  const [texts, setTexts] = useState<Record<Key, string>>(() => ({
    price: String(DEFAULTS.price),
    variable: String(DEFAULTS.variable),
    fixed: String(DEFAULTS.fixed),
    quantity: String(DEFAULTS.quantity),
  }));
  const [values, setValues] = useState<UnitInput>(DEFAULTS);
  const result = unitEconomics(values);

  function change(key: Key, text: string) {
    setTexts(current => ({ ...current, [key]: text }));
    const value = parseField(key, text);
    if (!Number.isNaN(value)) setValues(current => ({ ...current, [key]: value }));
  }

  const fields: Array<{ key: Key; label: string; unit: string }> = [
    { key: "price", label: t(lang, "Giá bán một ly", "Price per cup"), unit: t(lang, "nghìn đồng", "thousand VND") },
    { key: "variable", label: t(lang, "Chi phí biến đổi một ly", "Variable cost per cup"), unit: t(lang, "nghìn đồng", "thousand VND") },
    { key: "fixed", label: t(lang, "Chi phí cố định mỗi tháng", "Fixed cost per month"), unit: t(lang, "triệu đồng", "million VND") },
    { key: "quantity", label: t(lang, "Số ly bán trong tháng", "Cups sold per month"), unit: t(lang, "ly", "cups") },
  ];
  const invalid = fields.filter(field => Number.isNaN(parseField(field.key, texts[field.key])));
  const fmt = (value: number) => fmtAmount(lang, value);
  const money = t(lang, "triệu", "m");

  return (
    <section className="fs-card fs-lab" aria-labelledby={`${uid}-title`}>
      <p className="cf-eyebrow">{t(lang, "Thử nghiệm", "Try it")}</p>
      <h3 id={`${uid}-title`}>{t(lang, "Lãi, lỗ và điểm hòa vốn", "Profit, loss and break-even")}</h3>
      <div className="fs-inputs">
        {fields.map(field => (
          <div className="cf-field" key={field.key}>
            <label htmlFor={`${uid}-${field.key}`}>{field.label} <small>({field.unit})</small></label>
            <input
              id={`${uid}-${field.key}`}
              type="text"
              inputMode={field.key === "quantity" ? "numeric" : "decimal"}
              autoComplete="off"
              value={texts[field.key]}
              aria-invalid={invalid.some(item => item.key === field.key)}
              aria-describedby={invalid.length > 0 ? `${uid}-error` : undefined}
              onChange={event => change(field.key, event.currentTarget.value)}
            />
          </div>
        ))}
      </div>
      {invalid.length > 0 && (
        <p id={`${uid}-error`} className="cf-error" role="alert">
          {t(
            lang,
            `Chưa đọc được: ${invalid.map(field => field.label.toLowerCase()).join(", ")}. Nhập số không âm, không dùng dấu phân cách nghìn; giá phải lớn hơn 0, số ly là số nguyên. Kết quả bên dưới giữ số hợp lệ gần nhất.`,
            `Cannot read: ${invalid.map(field => field.label.toLowerCase()).join(", ")}. Use non-negative numbers without thousands separators; price must be above 0 and cups a whole number. Results keep the last valid values.`,
          )}
        </p>
      )}
      <p className="cf-hint">
        {t(
          lang,
          "Số mặc định khớp tháng mẫu: 3.000 ly × 40 nghìn = 120 triệu; giá vốn 45, chi phí cố định 50 (lương, thuê, khấu hao, lãi vay); lãi trước thuế 25.",
          "The defaults match the sample month: 3,000 cups × 40 thousand = 120 million; cost of goods 45, fixed cost 50 (wages, rent, depreciation, interest); 25 profit before tax.",
        )}
      </p>

      <div className="fs-lab-grid">
        <div>
          <dl className="cf-metrics fs-metrics">
            <div><dt>{t(lang, "Doanh thu", "Revenue")}</dt><dd>{fmt(result.revenue)} {money}</dd></div>
            <div><dt>{t(lang, "Tổng chi phí", "Total cost")}</dt><dd>{fmt(result.totalCost)} {money}</dd></div>
            <div className={result.profit < 0 ? "cf-metric-low" : "cf-metric-key"}>
              <dt>{t(lang, "Lợi nhuận trước thuế", "Profit before tax")}</dt>
              <dd>{fmt(result.profit)} {money}</dd>
            </div>
            <div><dt>{t(lang, "Lãi góp mỗi ly", "Contribution per cup")}</dt><dd>{fmt(result.unitMargin)} {t(lang, "nghìn", "k")}</dd></div>
            <div>
              <dt>{t(lang, "Điểm hòa vốn", "Break-even")}</dt>
              <dd>{result.breakEvenUnits === null ? "—" : `${fmt(result.breakEvenUnits)} ${t(lang, "ly", "cups")}`}</dd>
              <small>{result.breakEvenRevenue === null ? "" : `${fmt(result.breakEvenRevenue)} ${t(lang, "triệu doanh thu", "m revenue")}`}</small>
            </div>
            <div>
              <dt>{t(lang, "Biên an toàn", "Margin of safety")}</dt>
              <dd>{result.safety === null ? "—" : fmtShare(lang, result.safety)}</dd>
              <small>{t(lang, "phần sản lượng được phép giảm", "how far sales can fall")}</small>
            </div>
          </dl>
          <p className={`cf-note ${result.profit < 0 ? "cf-note-warn" : result.profit > 0 ? "cf-note-ok" : "cf-note-neutral"}`} aria-live="polite">
            {verdict(values, result, lang)}
          </p>
        </div>
        <BreakEvenChart values={values} result={result} lang={lang} />
      </div>

      <div className="cf-formula">
        <div>{t(lang, "Doanh thu R = p × q", "Revenue R = p × q")}</div>
        <div>{t(lang, "Tổng chi phí C = F + v × q", "Total cost C = F + v × q")}</div>
        <div>{t(lang, "Lợi nhuận Π = R − C = (p − v) × q − F", "Profit Π = R − C = (p − v) × q − F")}</div>
        <div>{t(lang, "Hòa vốn (khi p > v): q* = F ÷ (p − v)", "Break-even (when p > v): q* = F ÷ (p − v)")}</div>
        <small>
          {t(
            lang,
            "p, v tính bằng nghìn đồng mỗi ly, F bằng triệu đồng, nên q* = 1.000 × F ÷ (p − v) ly, làm tròn lên. Nếu p ≤ v thì Π = (p − v)q − F ≤ −F: chỉ cần F > 0 là chắc lỗ, bán bao nhiêu cũng không cứu được.",
            "p and v are thousand VND per cup and F is million VND, so q* = 1,000 × F ÷ (p − v) cups, rounded up. If p ≤ v then Π = (p − v)q − F ≤ −F: any F > 0 means a loss, however many cups you sell.",
          )}
        </small>
      </div>
      <p className="cf-hint">
        {t(
          lang,
          "Giả định: giá và chi phí biến đổi mỗi ly không đổi, chi phí cố định không đổi trong công suất của quán, pha bao nhiêu bán hết bấy nhiêu, cả thực đơn gộp thành một loại ly đại diện.",
          "Assumptions: price and variable cost per cup stay constant, fixed cost stays fixed within capacity, every cup made is sold, and the menu is one representative drink.",
        )}
      </p>
    </section>
  );
}

function verdict(values: UnitInput, result: UnitResult, lang: FinanceLang): string {
  const fmt = (value: number) => fmtAmount(lang, value);
  if (result.unitMargin < 0) {
    return t(
      lang,
      `Mỗi ly bán ra lỗ thêm ${fmt(-result.unitMargin)} nghìn: càng đông khách càng lỗ. Sửa giá hoặc chi phí biến đổi trước khi mở thêm bàn.`,
      `Each cup sold loses another ${fmt(-result.unitMargin)} thousand: more customers, bigger loss. Fix the price or variable cost before adding tables.`,
    );
  }
  if (result.unitMargin === 0) {
    return values.fixed > 0
      ? t(lang, `Mỗi ly chỉ vừa bù chi phí biến đổi, nên bán bao nhiêu cũng lỗ đúng ${fmt(values.fixed)} triệu chi phí cố định.`, `Each cup only covers its variable cost, so every volume loses exactly the ${fmt(values.fixed)} million of fixed cost.`)
      : t(lang, "Hòa vốn ở mọi sản lượng: không lãi, không lỗ, chỉ mỏi tay pha.", "Break-even at any volume: no profit, no loss, just tired baristas.");
  }
  const target = result.breakEvenUnits ?? 0;
  if (result.profit < 0) {
    return t(
      lang,
      `Đang lỗ ${fmt(-result.profit)} triệu. Cần bán thêm ${fmt(target - values.quantity)} ly nữa mới hòa vốn (${fmt(target)} ly).`,
      `Losing ${fmt(-result.profit)} million. ${fmt(target - values.quantity)} more cups are needed to break even (${fmt(target)} cups).`,
    );
  }
  if (result.profit === 0) {
    return t(lang, `Đúng điểm hòa vốn: ${fmt(values.quantity)} ly vừa đủ bù mọi chi phí.`, `Exactly break-even: ${fmt(values.quantity)} cups just cover all costs.`);
  }
  return t(
    lang,
    `Đang lãi ${fmt(result.profit)} triệu: bán ${fmt(values.quantity)} ly, trong khi hòa vốn chỉ cần ${fmt(target)} ly.`,
    `Making ${fmt(result.profit)} million: ${fmt(values.quantity)} cups sold, while break-even needs ${fmt(target)}.`,
  );
}

/** 1, 2, 2.5, 5 × 10ⁿ: the first round number at or above the value. */
function niceCeil(value: number): number {
  const power = 10 ** Math.floor(Math.log10(value));
  const step = [1, 2, 2.5, 5, 10].find(item => value <= item * power) ?? 10;
  return step * power;
}

function BreakEvenChart({ values, result, lang }: { values: UnitInput; result: UnitResult; lang: FinanceLang }) {
  const width = 420;
  const height = 250;
  const left = 46;
  const right = 16;
  const top = 14;
  const bottom = 34;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const breakEven = result.unitMargin > 0 ? (values.fixed * 1000) / result.unitMargin : null;
  const qMax = niceCeil(Math.max(values.quantity, breakEven ?? 0, 10) * 1.3);
  const revenueAt = (quantity: number) => (values.price * quantity) / 1000;
  const costAt = (quantity: number) => values.fixed + (values.variable * quantity) / 1000;
  const yMax = niceCeil(Math.max(revenueAt(qMax), costAt(qMax), 1));
  const x = (quantity: number) => left + (quantity / qMax) * plotWidth;
  const y = (value: number) => top + (1 - value / yMax) * plotHeight;
  const point = (quantity: number, value: number) => `${x(quantity).toFixed(2)},${y(value).toFixed(2)}`;
  const cut = breakEven !== null && breakEven < qMax ? breakEven : null;
  const lossArea = cut !== null
    ? [point(0, 0), point(cut, revenueAt(cut)), point(0, values.fixed)]
    : [point(0, 0), point(qMax, revenueAt(qMax)), point(qMax, costAt(qMax)), point(0, values.fixed)];
  const profitArea = cut !== null ? [point(cut, revenueAt(cut)), point(qMax, revenueAt(qMax)), point(qMax, costAt(qMax))] : null;
  const labelOnLeft = cut !== null && x(cut) > left + plotWidth * 0.55;
  const fmt = (value: number) => fmtAmount(lang, value);
  const label = t(
    lang,
    `Biểu đồ hòa vốn theo số ly. Doanh thu tăng ${fmt(values.price)} nghìn mỗi ly; tổng chi phí bắt đầu ở ${fmt(values.fixed)} triệu và tăng ${fmt(values.variable)} nghìn mỗi ly. ${result.breakEvenUnits === null ? "Không có điểm hòa vốn." : `Hòa vốn tại ${fmt(result.breakEvenUnits)} ly.`} Hiện bán ${fmt(values.quantity)} ly.`,
    `Break-even chart by cups sold. Revenue rises ${fmt(values.price)} thousand per cup; total cost starts at ${fmt(values.fixed)} million and rises ${fmt(values.variable)} thousand per cup. ${result.breakEvenUnits === null ? "There is no break-even point." : `Break-even at ${fmt(result.breakEvenUnits)} cups.`} Currently ${fmt(values.quantity)} cups.`,
  );

  return (
    <figure className="fs-figure">
      <div className="cf-chart">
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
          <polygon className="fs-loss" points={lossArea.join(" ")} />
          {profitArea && <polygon className="fs-profit" points={profitArea.join(" ")} />}
          {[0, yMax / 2, yMax].map(value => (
            <g key={value}>
              <line className="cf-grid-line" x1={left} x2={left + plotWidth} y1={y(value)} y2={y(value)} />
              <text className="cf-axis-text" x={left - 6} y={y(value) + 4} textAnchor="end">{fmt(value)}</text>
            </g>
          ))}
          {[0, qMax / 2, qMax].map(value => (
            <text key={value} className="cf-axis-text" x={x(value)} y={height - 18} textAnchor={value === qMax ? "end" : "middle"}>{fmt(value)}</text>
          ))}
          <text className="cf-axis-text" x={left + plotWidth / 2} y={height - 4} textAnchor="middle">{t(lang, "Số ly · trục dọc: triệu đồng", "Cups · vertical: million VND")}</text>
          <line className="cf-axis-line" x1={left} x2={left + plotWidth} y1={top + plotHeight} y2={top + plotHeight} />
          <line className="fs-fixed-line" x1={left} x2={left + plotWidth} y1={y(values.fixed)} y2={y(values.fixed)} />
          <line className="fs-now-line" x1={x(values.quantity)} x2={x(values.quantity)} y1={top} y2={top + plotHeight} />
          <line className="cf-curve" x1={x(0)} y1={y(0)} x2={x(qMax)} y2={y(revenueAt(qMax))} />
          <line className="fs-cost-line" x1={x(0)} y1={y(values.fixed)} x2={x(qMax)} y2={y(costAt(qMax))} />
          {cut !== null && (
            <>
              <circle className="cf-low-dot" cx={x(cut)} cy={y(revenueAt(cut))} r={4.5} />
              <text
                className="cf-low-label"
                x={x(cut) + (labelOnLeft ? -8 : 8)}
                y={Math.max(top + 11, y(revenueAt(cut)) - 8)}
                textAnchor={labelOnLeft ? "end" : "start"}
              >
                {t(lang, `Hòa vốn ${fmt(Math.ceil(cut - 1e-9))} ly`, `Break-even ${fmt(Math.ceil(cut - 1e-9))}`)}
              </text>
            </>
          )}
        </svg>
      </div>
      <figcaption className="fs-legend">
        <span><i className="fs-key-revenue" />{t(lang, "Doanh thu", "Revenue")}</span>
        <span><i className="fs-key-cost" />{t(lang, "Tổng chi phí", "Total cost")}</span>
        <span><i className="fs-key-fixed" />{t(lang, "Chi phí cố định", "Fixed cost")}</span>
        <span><i className="fs-key-now" />{t(lang, "Số ly đang bán", "Cups sold now")}</span>
      </figcaption>
    </figure>
  );
}
