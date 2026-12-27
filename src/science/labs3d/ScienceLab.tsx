import { useContext, useEffect, useId, useMemo, useRef, useState } from "react";
import { A } from "../../lib/route.tsx";
import { RouteContext } from "../../lib/routeContext.ts";
import type { Lang } from "../../lib/math.ts";
import { describe, inputValue, local, parameters } from "./display.ts";
import { modelFor, specs, subjects, type Experiment, type Level, type Settings, type Subject } from "./models.ts";
import { levels, notebook } from "./study.ts";
import { SceneView } from "./SceneView.tsx";
import "./scienceLab.css";

const labName = (lang: Lang) => local(lang).text("Phòng thí nghiệm 3D", "3D science lab");

function Symbol3D({ subject }: { subject: Subject }) {
  return <svg className="bt3-symbol-drawing" aria-hidden="true" width="52" height="52" viewBox="0 0 52 52"
    fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {subject === "vat-ly" ? <>
      <path d="M5 31 C12 31 13 10 21 10 S31 42 38 42 S43 25 48 25M5 21 C12 21 13 42 21 42 S31 10 38 10 S43 27 48 27" />
      <path d="M4 26H48" strokeDasharray="2 4" />
      <circle cx="20" cy="10" r="3" fill="var(--clay)" stroke="none" />
    </> : subject === "hoa" ? <>
      <path d="M25 25 12 38M25 25 42 33M25 25 23 9M25 25 40 15" />
      <circle cx="25" cy="25" r="8" fill="var(--accent-soft)" />
      <circle cx="23" cy="8" r="4" fill="var(--sheet)" /><circle cx="12" cy="39" r="5" fill="var(--sheet)" />
      <circle cx="42" cy="34" r="5" fill="var(--sheet)" /><circle cx="40" cy="15" r="3" fill="var(--clay)" stroke="none" />
    </> : <>
      <path d="M12 37Q5 14 44 7Q42 44 12 37L6 44M12 37 37 14M22 28 21 19M28 22 36 23M18 32 30 32" />
      <path d="M5 5 12 12M5 15H9M16 5V9" stroke="var(--clay)" />
    </>}
  </svg>;
}

export function LabIndex({ lang }: { lang: Lang }) {
  const { read, text: t } = local(lang);
  return <nav className="bt3-index" aria-label={labName(lang)}>
    <h2>{labName(lang)}</h2>
    <div>{(Object.keys(subjects) as Subject[]).map(subject => <div className="bt3-pair" key={subject}>
      <Symbol3D subject={subject} />
      <div>{subjects[subject].map(id =>
        <A key={id} href={"/khoa-hoc/" + subject + "?phan=3d&mo-hinh=" + id}>
          {read(specs[id].title)}<span aria-hidden="true"> ↗</span>
        </A>)}</div>
    </div>)}</div>
    <small>{t("Chọn mô hình để xoay, thay số liệu và thử dự đoán.", "Choose a model to rotate, change parameters and test a prediction.")}</small>
  </nav>;
}

function Checkpoint({ id, level, lang }: { id: Experiment; level: Level; lang: Lang }) {
  const { options, correct, drill } = notebook[id][level];
  const { text: t, read } = local(lang);
  const [choice, setChoice] = useState<number>();
  const [open, setOpen] = useState<"hint" | "solution" | undefined>();
  const steps = lang === "vi" ? drill.steps : drill.stepsEn;
  const label = useId();
  return <div className="bt3-check" role="group" aria-labelledby={label}>
    <h4 id={label}>{t("Tự kiểm", "Check yourself")}</h4>
    <p>{t(drill.q, drill.qEn)}</p>
    <div className="bt3-options">
      {options.map((option, i) =>
        <button key={i} type="button" aria-pressed={choice === i}
          className={choice === i ? (choice === correct ? "is-right" : "is-wrong") : ""}
          onClick={() => { setChoice(i); if (open === "solution") setOpen(undefined); }}>
          {read(option)}
        </button>)}
    </div>
    <div aria-live="polite">
      {choice !== undefined && <p className={choice === correct ? "bt3-good" : "bt3-wrong"}>
        {choice === correct ? t("Đúng rồi. ", "Correct. ") + steps[2] : t("Chưa đúng. ", "Not quite. ") + steps[0]}
      </p>}
    </div>
    <div className="bt3-links">
      <button type="button" aria-expanded={open === "hint"} onClick={() => setOpen(open === "hint" ? undefined : "hint")}>
        {open === "hint" ? t("Ẩn gợi ý", "Hide clue") : t("Gợi ý 3D", "Lab hint")}
      </button>
      <button type="button" aria-expanded={open === "solution"} onClick={() => setOpen(open === "solution" ? undefined : "solution")}>
        {open === "solution" ? t("Ẩn cách giải", "Hide reasoning") : t("Xem cách giải", "Show reasoning")}
      </button>
      {choice !== undefined && <button type="button" onClick={() => { setOpen(undefined); setChoice(undefined); }}>{t("Làm lại", "Try again")}</button>}
    </div>
    {open === "hint" && <p>{steps[0]}</p>}
    {open === "solution" && <div>
      <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
      <strong>{t("Kết quả · ", "Result · ")}{read(options[correct])}</strong>
    </div>}
  </div>;
}

type ReadingPair = { inputs: Settings; pin?: Settings };
type Session = ReadingPair & { beforeExample?: ReadingPair };
type Props = { subject: Subject; level: Level; choose: (level: Level) => void; lang: Lang };

export function ScienceLab({ subject, level, choose, lang }: Props) {
  const route = useContext(RouteContext);
  const { text: t, read } = local(lang);
  const root = useRef<HTMLElement>(null);
  const search = new URLSearchParams(route?.search);
  const linked = search.get("phan") === "3d";
  const requested = linked ? search.get("mo-hinh") : null;
  const choices = subjects[subject];
  const [selected, setSelected] = useState<Experiment>(choices[0]);
  const id = choices.find(item => item === requested) ?? choices.find(item => item === selected) ?? choices[0];
  const [sessions, setSessions] = useState<Partial<Record<Experiment, Session>>>({});
  const [viewReset, setViewReset] = useState(0);
  const spec = specs[id];
  const session = sessions[id] ?? { inputs: spec.defaults };
  const { inputs, pin: saved, beforeExample } = session;
  const model = useMemo(() => modelFor(id, inputs), [id, inputs]);
  const info = describe(model, lang);
  const baseline = saved && describe(modelFor(id, saved), lang);
  const unit = notebook[id][level];

  useEffect(() => {
    if (linked) root.current?.scrollIntoView?.({ block: "start" });
  }, [linked, subject]);

  function switchTo(next: Experiment) {
    setSelected(next);
    if (route) {
      for (const key of ["case", "chuyen-sau", "du-an"]) search.delete(key);
      search.set("phan", "3d");
      search.set("mo-hinh", next);
      route.go("/khoa-hoc/" + subject + "?" + search.toString(), "replace");
    }
  }
  function update(next: Session) {
    setSessions(old => ({ ...old, [id]: next }));
  }
  function change(index: number, value: number) {
    const next: [number, number, number] = [...inputs];
    next[index] = value;
    update({ ...session, inputs: next });
  }
  function loadExample() {
    const [first, second] = unit.trial;
    update({
      inputs: second ?? first, pin: second ? first : undefined,
      beforeExample: beforeExample ?? { inputs, pin: saved },
    });
    setViewReset(n => n + 1);
    root.current?.querySelector<HTMLElement>(".bt3-stage")?.focus({ preventScroll: true });
    root.current?.scrollIntoView?.({ block: "start" });
  }

  return <section className="bt3" id="phong-thi-nghiem-3d" ref={root} aria-label={labName(lang)} data-experiment={id}>
    <header className="bt3-head">
      <h2>{labName(lang)}</h2>
      <div className="bt3-switch" role="group" aria-label={t("Chọn mô hình", "Select model")}>
        {choices.map(item => <button type="button" key={item} aria-pressed={item === id} onClick={() => switchTo(item)}>
          {read(specs[item].title)}
        </button>)}
      </div>
    </header>
    <div className="bt3-bench">
      <SceneView model={model} lang={lang} viewReset={viewReset}
        description={parameters(model, inputs, lang) + ". " + info.note} legend={info.legend} />
      <div className="bt3-panel">
        <h3>{read(spec.question)}</h3>
        {spec.controls.map((control, index) => {
          if (!control) return null;
          const value = inputs[index]!;
          const name = read(control.label);
          if ("options" in control) return <div key={name} role="group" aria-label={name}>
            <div className="bt3-label">{name}</div>
            <div className="bt3-options">{control.options.map((option, i) =>
              <button type="button" key={i} aria-pressed={i === value} onClick={() => change(index, i)}>{read(option)}</button>)}</div>
          </div>;
          const display = inputValue(control, value, lang);
          return <label key={name} className="bt3-control">
            <span className="bt3-label">{name}<strong>{display}</strong></span>
            <input type="range" min={control.min} max={control.max} step={control.step} value={value}
              aria-label={name} aria-valuetext={display} onChange={event => change(index, event.currentTarget.valueAsNumber)} />
          </label>;
        })}
        <p className="bt3-formula">{info.formula}<span>{info.calculation}</span></p>
        <div className="bt3-links">
          <button type="button" aria-pressed={!!saved} onClick={() => update({ ...session, pin: saved ? undefined : inputs })}>
            {saved ? t("Bỏ mốc so sánh", "Clear reference") : t("Ghim để so sánh", "Pin for comparison")}
          </button>
          {saved && <button type="button" onClick={() => update({ ...session, pin: inputs, inputs: saved })}>
            {t("Đổi với mốc", "Swap with reference")}
          </button>}
          <button type="button" onClick={() => update({ ...session, inputs: spec.defaults })}>
            {t("Đặt lại thông số", "Reset parameters")}
          </button>
          {beforeExample && <button type="button" onClick={() => update(beforeExample)}>
            {t("Khôi phục số liệu trước ví dụ", "Restore pre-example settings")}
          </button>}
        </div>
      </div>
    </div>
    <div className="bt3-readout">
      <dl aria-live="polite" aria-label={t("Số liệu mô phỏng", "Simulation results")}>
        {info.metrics.map(([key, value], i) => <div key={key}>
          <dt>{key}</dt><dd>{value}</dd>
          {baseline && <dd className="bt3-before">{t("Mốc · ", "Pinned · ")}{baseline.metrics[i]![1]}</dd>}
        </div>)}
      </dl>
      {saved && <p className="bt3-reference">{t("Đã ghim · ", "Reference · ")}{parameters(model, saved, lang)}</p>}
      <p>{info.note}</p>
      <details key={id}>
        <summary>{t("Giả thiết và nguồn tham khảo", "Assumptions and sources")}</summary>
        <p>{info.limit}</p>
        <a target="_blank" rel="noopener noreferrer" href={spec.url}>{spec.source} ↗</a>
        {id === "helix" && <> · <a target="_blank" rel="noopener noreferrer" href="https://physics.nist.gov/cuu/Constants/Table/allascii.txt#:~:text=proton%20charge%20to%20mass%20quotient">NIST · q/m ↗</a></>}
      </details>
    </div>
    <div className="bt3-notebook">
      <div className="bt3-head">
        <h3>{t("Sổ tay thí nghiệm", "Lab notebook")}</h3>
        <div className="bt3-switch" role="group" aria-label={t("Mức thí nghiệm", "Lab level")}>
          {(Object.keys(levels) as Level[]).map(item => <button type="button" key={item} aria-pressed={level === item}
            onClick={() => choose(item)}>{read(levels[item])}</button>)}
        </div>
      </div>
      <div className="bt3-pages">
        <div>
          <h4>{t("Giải thích", "Explanation")}</h4>
          <p>{read(unit.concept)}</p>
          <h4>{t("Ví dụ", "Worked example")}</h4>
          <p>{read(unit.example)}</p>
          <button type="button" className="bt3-try" onClick={loadExample}>
            {unit.trial.length === 2 ? t("So sánh trên mô hình", "Compare on the model") : t("Thử trên mô hình", "Try on the model")}
            <span aria-hidden="true"> ↑</span>
          </button>
        </div>
        <Checkpoint key={id + level} id={id} level={level} lang={lang} />
      </div>
    </div>
  </section>;
}
