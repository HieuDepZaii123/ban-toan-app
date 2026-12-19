import { useMemo, useState } from "react";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";

type Frequency = 1 | 4 | 12;

const FREQUENCIES: { value: Frequency; vi: string; en: string }[] = [
  { value: 1, vi: "Hằng năm", en: "Yearly" },
  { value: 4, vi: "Hằng quý", en: "Quarterly" },
  { value: 12, vi: "Hằng tháng", en: "Monthly" },
];

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function FinanceLab() {
  const lang = useLang();
  const [principal, setPrincipal] = useState(100);
  const [ratePercent, setRatePercent] = useState(6);
  const [years, setYears] = useState(10);
  const [frequency, setFrequency] = useState<Frequency>(12);
  const [inflationPercent, setInflationPercent] = useState(3);

  const results = useMemo(() => {
    const rate = ratePercent / 100;
    const inflation = inflationPercent / 100;
    const simple = principal * (1 + rate * years);
    const compound = principal * Math.pow(1 + rate / frequency, frequency * years);
    const purchasingPower = compound / Math.pow(1 + inflation, years);
    const yearly = Array.from({ length: years + 1 }, (_, year) => ({
      year,
      simple: principal * (1 + rate * year),
      compound: principal * Math.pow(1 + rate / frequency, frequency * year),
    }));
    return { simple, compound, purchasingPower, yearly };
  }, [frequency, inflationPercent, principal, ratePercent, years]);

  const money = (value: number) => new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
  const number = (value: number) => new Intl.NumberFormat(lang === "vi" ? "vi-VN" : "en-GB", {
    maximumFractionDigits: 1,
  }).format(value);

  const chart = useMemo(() => {
    const width = 560;
    const height = 220;
    const left = 54;
    const right = 544;
    const top = 16;
    const bottom = 178;
    const max = Math.max(1, ...results.yearly.flatMap((point) => [point.simple, point.compound]));
    const coords = (value: number, year: number) => ({
      x: left + (year / years) * (right - left),
      y: bottom - (value / max) * (bottom - top),
    });
    const simple = results.yearly.map(({ simple: value, year }) => {
      const point = coords(value, year);
      return `${point.x},${point.y}`;
    }).join(" ");
    const compound = results.yearly.map(({ compound: value, year }) => {
      const point = coords(value, year);
      return `${point.x},${point.y}`;
    }).join(" ");
    const final = coords(results.compound, years);
    return { width, height, left, right, top, bottom, simple, compound, final, max };
  }, [results, years]);

  const controls = [
    {
      id: "finance-principal",
      title: t(lang, "Vốn ban đầu (triệu đồng)", "Starting amount (million VND)"),
      value: principal,
      min: 10,
      max: 1000,
      step: 10,
      update: setPrincipal,
      display: `${number(principal)} ${t(lang, "triệu", "million")}`,
    },
    {
      id: "finance-rate",
      title: t(lang, "Lãi suất năm", "Annual interest rate"),
      value: ratePercent,
      min: 0,
      max: 20,
      step: 0.5,
      update: setRatePercent,
      display: `${number(ratePercent)}%`,
    },
    {
      id: "finance-years",
      title: t(lang, "Thời gian", "Time"),
      value: years,
      min: 1,
      max: 30,
      step: 1,
      update: setYears,
      display: `${years} ${t(lang, "năm", "years")}`,
    },
    {
      id: "finance-inflation",
      title: t(lang, "Lạm phát giả định mỗi năm", "Assumed annual inflation"),
      value: inflationPercent,
      min: 0,
      max: 20,
      step: 0.5,
      update: setInflationPercent,
      display: `${number(inflationPercent)}%`,
    },
  ];

  return (
    <section className="finance-lab" aria-labelledby="finance-lab-title">
      <h2 id="finance-lab-title">{t(lang, "Thử mô hình tiền theo thời gian", "Explore how money changes over time")}</h2>
      <p className="lecture-note">
        {t(lang,
          "Số tiền dùng đơn vị triệu đồng. Mô hình giả định lãi suất cố định, không nộp thêm, không rút tiền và chưa tính thuế hay phí.",
          "Amounts are in millions of VND. The model assumes a fixed rate, no deposits or withdrawals, and excludes taxes and fees.")}
      </p>
      <div className="finance-controls">
        {controls.map((control) => (
          <label key={control.id} className="finance-control" htmlFor={control.id}>
            <span>{control.title}</span>
            <b>{control.display}</b>
            <input
              id={control.id}
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={control.value}
              onChange={(event) => control.update(clamp(Number(event.currentTarget.value), control.min, control.max))}
            />
          </label>
        ))}
        <label className="finance-control" htmlFor="finance-frequency">
          <span>{t(lang, "Ghép lãi", "Compounding")}</span>
          <select
            id="finance-frequency"
            value={frequency}
            onChange={(event) => setFrequency(Number(event.currentTarget.value) as Frequency)}
          >
            {FREQUENCIES.map((option) => (
              <option key={option.value} value={option.value}>{t(lang, option.vi, option.en)}</option>
            ))}
          </select>
        </label>
      </div>
      <dl className="finance-results">
        <div>
          <dt>{t(lang, "Cuối kỳ · lãi đơn", "End balance · simple interest")}</dt>
          <dd><output aria-label={t(lang, "Số dư lãi đơn", "Simple-interest balance")} data-value={results.simple.toFixed(2)}>{money(results.simple)} {t(lang, "triệu đồng", "million VND")}</output></dd>
        </div>
        <div>
          <dt>{t(lang, "Cuối kỳ · lãi kép", "End balance · compound interest")}</dt>
          <dd><output aria-label={t(lang, "Số dư lãi kép", "Compound-interest balance")} data-value={results.compound.toFixed(2)}>{money(results.compound)} {t(lang, "triệu đồng", "million VND")}</output></dd>
        </div>
        <div>
          <dt>{t(lang, "Sức mua ước tính theo lạm phát", "Estimated purchasing power after inflation")}</dt>
          <dd><output aria-label={t(lang, "Sức mua ước tính", "Estimated purchasing power")} data-value={results.purchasingPower.toFixed(2)}>{money(results.purchasingPower)} {t(lang, "triệu đồng hiện tại", "million VND in today's money")}</output></dd>
        </div>
      </dl>
      <div className="finance-legend" aria-hidden="true">
        <span className="finance-legend-simple">{t(lang, "Lãi đơn", "Simple interest")}</span>
        <span className="finance-legend-compound">{t(lang, "Lãi kép", "Compound interest")}</span>
      </div>
      <svg
        className="finance-chart"
        viewBox={`0 0 ${chart.width} ${chart.height}`}
        role="img"
        aria-label={t(lang,
          `Biểu đồ so sánh lãi đơn và lãi kép trong ${years} năm, vốn ban đầu ${number(principal)} triệu đồng.`,
          `Chart comparing simple and compound interest over ${years} years, starting with ${number(principal)} million VND.`)}
      >
        {[0, 0.5, 1].map((fraction) => {
          const y = chart.bottom - fraction * (chart.bottom - chart.top);
          const value = chart.max * fraction;
          return (
            <g key={fraction}>
              <line x1={chart.left} y1={y} x2={chart.right} y2={y} className="finance-grid" />
              <text x={chart.left - 8} y={y + 4} textAnchor="end" className="finance-axis-label">{number(value)}</text>
            </g>
          );
        })}
        <line x1={chart.left} y1={chart.top} x2={chart.left} y2={chart.bottom} className="finance-axis" />
        <line x1={chart.left} y1={chart.bottom} x2={chart.right} y2={chart.bottom} className="finance-axis" />
        <polyline points={chart.simple} className="finance-line-simple" />
        <polyline points={chart.compound} className="finance-line-compound" />
        <circle cx={chart.final.x} cy={chart.final.y} r="5" className="finance-point" />
        <text x={chart.left} y={chart.height - 10} className="finance-axis-label">0 {t(lang, "năm", "years")}</text>
        <text x={chart.right} y={chart.height - 10} textAnchor="end" className="finance-axis-label">{years} {t(lang, "năm", "years")}</text>
      </svg>
      <p className="lecture-note">
        {t(lang,
          "Sức mua ước tính = số dư lãi kép ÷ (1 + lạm phát)^số năm. Đây là mô hình học toán, không phải dự báo hay lời khuyên đầu tư.",
          "Estimated purchasing power = compound balance ÷ (1 + inflation)^years. This is a maths model, not a forecast or investment advice.")}
      </p>
    </section>
  );
}
