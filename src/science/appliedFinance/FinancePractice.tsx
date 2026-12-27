import { useId, useState } from "react";
import type { InterfaceLanguage } from "../../ui/interfaceLanguage.ts";
import { formatValue, matchesCheckpoint } from "../fieldwork/checkpoint.ts";
import { translator, type Translate } from "./copy.ts";
import { examples, limits, MAX_YEARS, parseField, type Field, type Mode } from "./models.ts";
import { example, fieldList, inputText, ledgerCsv, readDraft, sources, type Draft, type Quiz, type Report } from "./reports.ts";
import { Timeline } from "./Timeline.tsx";
import "./practice.css";

type Props = { locale: InterfaceLanguage };
type Local = Props & { t: Translate };
type Attempt = { answer: string; checked: boolean };
type Sheet = { data: Draft; attempts: Attempt[] };
type Scenario = Sheet & { previous?: Sheet; revision: number; reset: number };
const modes = Object.keys(examples) as Mode[];
const intros = { savings: "savingsIntro", debt: "debtIntro", project: "projectIntro" } as const;
const drills = { savings: "practiceSavings", debt: "practiceDebt", project: "practiceProject" } as const;
const methods = { savings: "savingsMethod", debt: "debtMethod", project: "projectMethod" } as const;

function Assumptions({ mode, data, errors, change, practice, togglePractice, reset, t, locale }: Local & {
  practice: boolean; togglePractice: () => void; reset: () => void;
  mode: Mode; data: Draft; errors: Set<string>; change: (data: Draft) => void;
}) {
  const prefix = useId();
  const field = (key: Field, year?: number) => {
    const name = key + (year ?? "");
    const id = prefix + name;
    const [min, max] = limits[key];
    const error = errors.has(name);
    const value = year === undefined ? data.values[key] : data.flows[year];
    return <div className="af-field" key={name}>
      <label htmlFor={id}>{t(key, (year ?? 0) + 1)}</label>
      <input type="text" inputMode={key === "months" ? "numeric" : min < 0 ? "text" : "decimal"}
        autoComplete="off" id={id} aria-invalid={error} aria-describedby={error ? id + "-err" : undefined}
        value={value ?? ""} onChange={e => {
          const next = e.currentTarget.value;
          if (year === undefined) change({ ...data, values: { ...data.values, [key]: next } });
          else change({ ...data, flows: data.flows.map((v, i) => i === year ? next : v) });
        }} />
      {error && <small id={id + "-err"}>{key === "months" ? t("invalidMonths")
        : t("invalid", inputText(min, locale), inputText(max, locale))}</small>}
    </div>;
  };
  return <div className="af-entry">
    <div className="af-fields">{fieldList(mode).map(key => field(key))}</div>
    {mode === "project" && <fieldset>
      <legend>{t("operating")}</legend>
      <div className="af-fields af-years">
        {Array.from({ length: data.years }, (_, i) => field("flow", i))}
      </div>
      <div className="af-tools">
        <button type="button" disabled={data.years >= MAX_YEARS} onClick={() => change({ ...data, years: data.years + 1,
          flows: data.flows.length > data.years ? data.flows : [...data.flows, "0"] })}>{t("add")}</button>
        <button type="button" disabled={data.years <= 1} onClick={() => change({ ...data, years: data.years - 1 })}>{t("remove")}</button>
      </div>
      <p>{t("flowHelp")}</p>
    </fieldset>}
    <p>{t("entry")}</p>
    <div className="af-tools">
      <button type="button" onClick={togglePractice}>{t(practice ? "restore" : drills[mode])}</button>
      <button type="button" className="af-link" onClick={reset}>{t("reset")}</button>
    </div>
    {practice && <p>{t("practiceActive")}</p>}
  </div>;
}

function Ledger({ mode, tables, t, locale }: Local & { mode: Mode; tables: Report["tables"] }) {
  const [which, setWhich] = useState(0);
  const table = tables[which]!;
  const format = new Intl.NumberFormat(locale, { maximumFractionDigits: 6 });
  const id = useId();
  return <div className="af-ledger">
    <div className="af-tools">
      {tables.length > 1 && tables.map((item, i) => <button type="button" key={item.name}
        aria-pressed={which === i} onClick={() => setWhich(i)}>{t(item.name)}</button>)}
      <a download={"ban-toan-" + mode + ".csv"}
        href={"data:text/csv;charset=utf-8," + encodeURIComponent(ledgerCsv(tables, t))}>{t("csv")}</a>
    </div>
    {table.total !== undefined && <p>{t("paid")} <strong>{format.format(table.total)}</strong></p>}
    <div tabIndex={0} role="region" aria-labelledby={id} className="af-scroll">
      <table>
        <caption id={id}>{t(table.name)} · {t("unit")}</caption>
        <thead><tr>{table.columns.map(key => <th key={key} scope="col">{t(key)}</th>)}</tr></thead>
        <tbody>{table.rows.map(([period, ...cells]) =>
          <tr key={period}><th scope="row">{period}</th>{cells.map((value, i) =>
            <td key={table.columns[i + 1]}>{format.format(value === 0 || Math.abs(value) < 0.0000005 ? 0 : value)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  </div>;
}

function Question({ t, locale, task, number, attempt, change }: Local & {
  task: Quiz; number: number; attempt?: Attempt; change: (a: Attempt) => void;
}) {
  const id = useId();
  const { answer = "", checked } = attempt ?? {};
  // Remove binary noise around decimal ties before formatting and grading the same number.
  const expected = Number(task.answer.toPrecision(14));
  const correct = checked && matchesCheckpoint(answer, expected, 0, { unit: ["triệu đồng", "million VND"], decimalPlaces: 2 });
  const rounded = Number(formatValue(expected, "en", 0, 2)) || 0;
  const display = rounded.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: false });
  return <form className="af-question" aria-labelledby={id}
    onSubmit={e => { e.preventDefault(); change({ answer, checked: true }); }}>
    <p id={id}><b>{number}.</b> {t(task.prompt)}</p>
    <div className="af-tools">
      <input aria-label={t("response", number)} aria-describedby={id + "-feedback"} autoComplete="off"
        value={answer} maxLength={80} aria-invalid={checked && !correct}
        onChange={e => change({ answer: e.currentTarget.value, checked: false })} />
      <button type="submit">{t("judge")}</button>
    </div>
    <p id={id + "-feedback"} role="status" className={correct ? "af-good" : "af-warn"}>
      {checked && t(!answer.trim() ? "empty" : correct ? "right" : "retry")}
    </p>
    <details><summary>{t("hint")}</summary><p>{t(task.hint)}</p></details>
    <details><summary>{t("solution")}</summary><p>{t(task.hint)}</p>
      <p>{task.calculation} ≈ <strong>{display}</strong></p></details>
  </form>;
}

function Experiment({ experiment, data, change, t, locale }: Local & {
  experiment: Report["experiment"]; data: Draft; change: (data: Draft) => void;
}) {
  const { title, description, field, choices } = experiment;
  const current = parseField(field, data.values[field] ?? "");
  return <div className="af-experiment">
    <h4>{t(title)}</h4>
    <p>{description}</p>
    {field === "monthly" && choices.length === 0 && <p className="af-warn">{t("exceeds")}</p>}
    {choices.length > 0 && <div className="af-tools">
      {choices.map(([value, label]) => <button key={value} type="button" aria-pressed={current === value}
        onClick={() => {
          if (current !== value) change({ ...data, values: { ...data.values, [field]: inputText(value, locale) } });
        }}>{label}</button>)}
    </div>}
  </div>;
}

function Result({ report, t, locale }: Local & { report: Report }) {
  const { facts, message, warning, plot } = report;
  return <div className="af-result">
    <div role="status" aria-atomic="true" className={"af-message " + (warning ? "af-warn" : "af-good")}>{message}</div>
    <dl className="af-facts">{facts.map(([name, value]) => <div key={name}>
      <dt>{t(name)}</dt><dd className={value === t("unavailable") ? "af-long" : undefined}>{value}</dd>
    </div>)}</dl>
    {plot.title === "savingsGraph" && <small className="af-rounding">{t("roundUp")}</small>}
    <Timeline plot={plot} locale={locale} t={t} />
  </div>;
}

export function FinancePractice({ locale }: Props) {
  const id = useId();
  const t = translator(locale);
  const [open, setOpen] = useState(true);
  const [mode, setMode] = useState<Mode>("savings");
  const [showLedger, setShowLedger] = useState(false);
  const [scenarios, setScenarios] = useState<Record<Mode, Scenario>>(() => ({
    savings: { data: example("savings", locale), attempts: [], revision: 0, reset: 0 },
    debt: { data: example("debt", locale), attempts: [], revision: 0, reset: 0 },
    project: { data: example("project", locale), attempts: [], revision: 0, reset: 0 },
  }));
  const { data, attempts, previous, revision, reset } = scenarios[mode];
  const { errors, report: calculate } = readDraft(mode, data);
  const report = calculate(t, locale);
  // An exercise is a temporary worksheet. Returning restores even a partial
  // draft and its quiz attempts, without persisting financial inputs.
  const replace = (sheet: Sheet, previous?: Sheet) => setScenarios(prev => ({
    ...prev, [mode]: { ...sheet, previous, revision: revision + 1, reset: reset + 1 },
  }));
  const togglePractice = () => previous ? replace(previous)
    : replace({ data: example(mode, locale, true), attempts: [] }, { data, attempts });
  const update = (data: Draft) => setScenarios(prev => ({
    ...prev, [mode]: { ...prev[mode], data, attempts: [], revision: revision + 1 },
  }));
  const [name, url] = sources[mode];
  return <section className="af" lang={locale} aria-labelledby={id}>
    <div className="af-header">
      <h2 id={id}>{t("title")}</h2>
      <button type="button" className="af-link" aria-expanded={open} aria-controls={id + "-body"}
        onClick={() => setOpen(!open)}>
        <span>{t(open ? "close" : "open")}</span>
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <path d="M4 7L10 13L16 7" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
    </div>
    <div id={id + "-body"} hidden={!open}>
      <div role="group" aria-label={t("modes")} className="af-modes">
        {modes.map((item, i) => <button type="button" key={item} aria-pressed={item === mode}
          onClick={() => setMode(item)}><span aria-hidden="true">0{i + 1}</span>{t(item)}</button>)}
      </div>
      <div className="af-brief">
        <h3>{t(intros[mode])}</h3><b>{t("unit")}</b>
      </div>
      <div className="af-grid">
        <div className="af-work">
          <Assumptions mode={mode} data={data} errors={errors} change={update} t={t} locale={locale}
            practice={!!previous} togglePractice={togglePractice}
            reset={() => replace({ data: example(mode, locale, !!previous), attempts: [] }, previous)} />
          {report && <Experiment experiment={report.experiment} data={data} change={update} t={t} locale={locale} />}
        </div>
        {report ? <Result key={mode + reset} report={report} t={t} locale={locale} />
          : <p role="alert" className="af-warn af-message">{t("fix")}</p>}
      </div>
      <div className="af-notes">
        {report && <details open={showLedger} onToggle={e => setShowLedger(e.currentTarget.open)}>
          <summary>{t("ledger")}</summary>
          {showLedger && <Ledger key={mode} mode={mode} tables={report.tables} t={t} locale={locale} />}
        </details>}
        <details>
          <summary>{t("method")}</summary>
          <p>{t(methods[mode])}</p>
          {mode === "savings" && <p>{t("depositMethod")} {t("earlyMethod")}</p>}
          <p>{t("reference")} · <a href={url} target="_blank" rel="noopener noreferrer">{name}</a></p>
        </details>
        {report && <details>
          <summary>{t("quiz")}</summary>
          <p>{t("quizNote")}</p>
          <div className="af-quiz">
            {report.questions.map((q, i) => <Question key={q.prompt + revision} task={q} number={i + 1}
              attempt={attempts[i]} t={t} locale={locale} change={a => {
                const next = attempts.slice();
                next[i] = a;
                setScenarios(prev => ({ ...prev, [mode]: { ...prev[mode], attempts: next } }));
              }} />)}
          </div>
        </details>}
      </div>
      <p className="af-disclaimer">{t("disclaimer")}</p>
    </div>
  </section>;
}
