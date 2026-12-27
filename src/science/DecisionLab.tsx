import { useState } from "react";
import { MathText } from "../ui/MathText.tsx";
import { cases, type Field, type Level } from "./decisionMath.ts";
import { applications } from "./decisionApplications.ts";
import "./decisionLab.css";

const readings = {
  "tai-chinh": {
    basic: "https://www.consumerfinance.gov/documents/10038/cfpb_creating-cash-flow-budget_tool_2021-08.pdf#page=1",
    exam: "https://www.consumerfinance.gov/ask-cfpb/what-is-amortization-and-how-could-it-affect-my-auto-loan-en-771/",
    adv: "principles-managerial-accounting/pages/11-4-use-discounted-cash-flow-models-to-make-capital-investment-decisions",
  },
  "kinh-te": {
    basic: "principles-economics-3e/pages/2-2-the-production-possibilities-frontier-and-social-choices",
    exam: "principles-microeconomics-3e/pages/5-3-elasticity-and-pricing",
    adv: "principles-economics-3e/pages/9-2-how-a-profit-maximizing-monopoly-chooses-output-and-price",
  },
};

export function DecisionLab({ field, level, lang, onPractice }: {
  field: Field; level: Level; lang: "vi" | "en"; onPractice: () => void;
}) {
  const i = lang === "vi" ? 0 : 1;
  const lab = cases[field][level];
  const reading = readings[field][level];
  const source = reading.startsWith("https:") ? "CFPB" : "OpenStax";
  const initial = () => lab.controls.map(control => control[4]);
  const [values, setValues] = useState(initial);
  const [choice, setChoice] = useState<number | null>(null);
  const scenario = applications[field][level];
  function loadValues(next: number[]) {
    setChoice(null);
    setValues(next);
  }
  const fmt = (x: number) => (Math.abs(x) < 1e-9 ? 0 : x).toLocaleString(lang, { maximumFractionDigits: 3 });
  const result = lab.compute(values[0]!, values[1] ?? 0, fmt);
  const feedback = scenario.assess(values[0]!, values[1] ?? 0, fmt);
  const data = result.rows.map(row => row[1]);
  const min = Math.min(0,...data);
  const span = Math.max(0,...data) - min || 1;
  const zero = -min * 100 / span;
  return <section className="decision-lab" aria-label={lab.title[i]}>
    <div className="decision-head">
      <b>{i ? "Simulation · illustrative data" : "Mô phỏng · số liệu giả định"}</b>
      <button type="button" className="text-btn" onClick={() => loadValues(initial())}>
        {i ? "Reset data" : "Đặt lại số liệu"}
      </button>
    </div>
    <h2>{lab.title[i]}</h2>
    <p>{lab.premise[i]}</p>
    <div className="decision-grid">
      <div>
        {lab.controls.map(([label, low, high, step], k) =>
          <label key={label[0]}>
            <span>{label[i]} <strong>{fmt(values[k]!)}</strong></span>
            <input type="range" min={low} max={high} step={step} value={values[k]} aria-label={label[i]}
              onChange={e => {
                const value = e.currentTarget.valueAsNumber;
                loadValues(values.map((v,j) => j === k ? value : v));
              }} />
          </label>)}
      </div>
      <div className="decision-plot">
        <strong>{lab.unit[i]}</strong>
        {result.rows.map(([label, value], k) =>
          <div key={k}>
            <span>{label[i]} <b>{fmt(value)}</b></span>
            <div aria-hidden="true" className="decision-track">
              <i style={{ left: zero + "%" }} />
              <div style={{ left: (Math.min(0, value) - min) * 100 / span + "%",
                width: Math.abs(value) * 100 / span + "%", background: value < 0 ? "#c95e37" : "var(--accent)" }} />
            </div>
          </div>)}
      </div>
    </div>
    <output aria-live="polite">{result.note[i]}</output>
    <div className="decision-case" role="group" aria-label={scenario.title[i]}>
      <div className="decision-head">
        <b>{i ? "Real-world application" : "Ứng dụng thực tế"}</b>
        <button type="button" className="text-btn" onClick={() => loadValues(initial())}>
          {i ? "Start over" : "Làm lại từ đầu"}
        </button>
      </div>
      <h3>{scenario.title[i]}</h3>
      <p>{scenario.question[i]}</p>
      <small>{lab.controls.map(([label], k) => label[i] + " " + fmt(values[k]!)).join(" · ")}</small>
      <div className="decision-options">
        {scenario.choices.map((option, k) => (
          <button key={option[0]} type="button" aria-pressed={choice === k} onClick={() => setChoice(k)}>
            {option[i]}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {choice !== null && <p className="decision-feedback">
          <strong>{feedback.correct.includes(choice)
            ? (i ? "Correct." : "Chính xác.")
            : (i ? "Try again." : "Thử lại nhé.")}</strong>{" "}
          {feedback.explanation[i]}
          {feedback.correct.length > 1 && <b>{" "}{i ? "Tied options" : "Các phương án đồng hạng"} ·{" "}
            {feedback.correct.map(k => scenario.choices[k]![i]).join(" / ")}
          </b>}
        </p>}
      </div>
      <button type="button" className="text-btn" onClick={() => loadValues(scenario.experiment[1])}>
        {scenario.experiment[0][i]} ↗
      </button>
    </div>
    <details>
      <summary>{i ? "Method and worked example" : "Cách tính và ví dụ mẫu"}</summary>
      <p><MathText text={lab.rule[i]} /></p>
      <p><b>{i ? "Example. " : "Ví dụ. "}</b>{lab.example[i]}</p>
      <a href={source === "CFPB" ? reading : "https://openstax.org/books/" + reading}>
        {i ? "Further reading · " + source : "Đọc thêm · " + source + " (tiếng Anh)"}
      </a>
    </details>
    <button type="button" className="text-btn" onClick={onPractice}>
      {i ? "Try the two exercises ↓" : "Làm 2 bài vận dụng ↓"}
    </button>
  </section>;
}
