import { useContext, useLayoutEffect, useRef, useState } from "react";
import type { Lang } from "../lib/math.ts";
import { RouteContext } from "../lib/routeContext.ts";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { Exercise } from "./ScienceExercise.tsx";
import { programTopics, programHref, type ProgramId, type ProgramLevel } from "./programmingIndex.ts";
import { programUnits } from "./programmingLessons.ts";
import { controls, runExample, trials } from "./programmingExamples.ts";
import { ProgramFigure } from "./ProgramFigure.tsx";
import "./programming.css";

type Props = { lang: Lang; levels: readonly (readonly [ProgramLevel, string, string])[] };

export function ProgrammingDesk({ lang, levels }: Props) {
  const route = useContext(RouteContext);
  const [local, setLocal] = useState<ProgramId>("sum");
  const requested = route ? new URLSearchParams(route.search).get("bai") : local;
  const topic = programTopics.find(item => item.id === requested) ?? programTopics[0];
  const group = programTopics.filter(item => item.level === topic.level);
  const tabs = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const jumpTarget = useRef<ProgramId | null>(null);
  const unit = programUnits[topic.id];
  const vi = lang === "vi";
  const order = programTopics.findIndex(item => item.id === topic.id);
  const next = programTopics[order + 1];
  const previous = programTopics[order - 1];

  function select(id: ProgramId) {
    if (route) route.go(programHref(id), "replace");
    else setLocal(id);
  }
  function selectLevel(key: ProgramLevel) {
    if (key !== topic.level) select(programTopics.find(item => item.level === key)!.id);
  }
  function jump(id: ProgramId) {
    jumpTarget.current = id;
    select(id);
  }
  useLayoutEffect(() => {
    if (jumpTarget.current !== topic.id || !heading.current) return;
    jumpTarget.current = null;
    const title = heading.current;
    // Mobile navigation can wrap. Measure it after the new lesson is in the DOM.
    const bar = title.closest(".desk")?.querySelector("header.bar");
    if (bar) title.style.scrollMarginTop = Math.ceil(bar.getBoundingClientRect().height) + 12 + "px";
    title.focus({ preventScroll: true });
    title.scrollIntoView?.({ block: "start" });
  }, [topic.id]);
  return <section className="sang-tao prog" aria-label={vi ? "Bài luyện" : "Practice"}>
    <div className="read-switch" role="tablist" aria-label={vi ? "Mức bài" : "Lesson level"} ref={tabs}>
      {levels.map(([key, vn, en], i) => (
        <button type="button" role="tab" key={key} id={"prog-tab-" + key} aria-selected={key === topic.level}
          aria-controls="prog-panel" tabIndex={key === topic.level ? 0 : -1} onClick={() => selectLevel(key)}
          onKeyDown={event => {
            const target = { ArrowLeft: (i + levels.length - 1) % levels.length, ArrowRight: (i + 1) % levels.length,
              Home: 0, End: levels.length - 1 }[event.key];
            if (target === undefined) return;
            event.preventDefault();
            selectLevel(levels[target]![0]);
            tabs.current?.querySelectorAll("button")[target]?.focus();
          }}>{t(lang, vn, en)}</button>
      ))}
    </div>
    <div className="prog-layout" role="tabpanel" id="prog-panel" aria-labelledby={"prog-tab-" + topic.level}>
      <nav aria-label={vi ? "Chọn bài lập trình" : "Programming lessons"} className="prog-nav">
        {group.map((item, i) => <button key={item.id} type="button" aria-current={item === topic ? "step" : undefined}
          onClick={() => select(item.id)}><span aria-hidden="true">0{i + 1}</span>{item[lang]}</button>)}
      </nav>
      <select className="prog-select" aria-label={vi ? "Chọn bài lập trình" : "Programming lessons"}
        value={topic.id} onChange={e => select(e.target.value as ProgramId)}>
        {group.map((item, i) => <option key={item.id} value={item.id}>{i + 1}. {item[lang]}</option>)}
      </select>
      <article className="prog-unit">
        <h2 ref={heading} tabIndex={-1}>{topic[lang]}</h2>
        <p><MathText text={(vi ? unit.bits : unit.bitsEn)[0]!} /></p>
        <Lab key={topic.id} id={topic.id} lang={lang} />
        <section className="prog-reason">
          <h3>{vi ? "Vì sao cách này đúng?" : "Why does this work?"}</h3>
          <p><MathText text={(vi ? unit.bits : unit.bitsEn)[1]!} /></p>
          <p><b>{vi ? "Lưu ý. " : "Watch out. "}</b><MathText text={unit.pitfall[vi ? 0 : 1]} /></p>
        </section>
        <Exercise key={"practice-" + topic.id} drill={unit.drill} lang={lang}>
          <CheckAnswer answer={unit.drill.answer} lang={lang} />
        </Exercise>
        <nav className="prog-neighbours" aria-label={vi ? "Chuyển bài" : "Lesson navigation"}>
          {previous && <button type="button" className="prog-link" onClick={() => jump(previous.id)}>
            ← {vi ? "Bài trước" : "Previous lesson"} · {previous[lang]}
          </button>}
          {next && <button type="button" className="prog-link prog-next" onClick={() => jump(next.id)}>
            {vi ? "Bài tiếp theo" : "Next lesson"} · {next[lang]} →
          </button>}
        </nav>
      </article>
    </div>
  </section>;
}

function Lab({ id, lang }: { id: ProgramId; lang: Lang }) {
  const vi = lang === "vi";
  const defaults = () => controls[id].map(item => item[4]);
  const [values, setValues] = useState(defaults);
  const [step, setStep] = useState<number | null>(null);
  const { frames, code, output } = runExample(id, lang, values);
  const end = frames.length - 1;
  const current = step ?? end;
  const frame = frames[current]!;
  const trial = trials[id];
  const tried = values.every((value, i) => value === trial.values[i]);
  function update(inputs: number[]) {
    setValues(inputs);
    setStep(null);
  }
  return <section className="prog-lab" aria-label={vi ? "Thử thuật toán" : "Try the algorithm"}>
    <div className="prog-controls">
      {controls[id].map(([vn, en, min, max], i) => (
        <label key={vn}>
          <span>{t(lang, vn, en)} <b>{values[i]}</b></span>
          <input type="range" min={min} max={max} value={values[i]} aria-label={t(lang, vn, en)}
            onChange={e => update(values.map((v, j) => j === i ? e.currentTarget.valueAsNumber : v))} />
        </label>
      ))}
      <button type="button" className="prog-link" onClick={() => update(defaults())}>
        {vi ? "Đặt lại" : "Reset"}
      </button>
    </div>
    <div className="prog-trial">
      <p id="prog-question">{trial[lang]} <span aria-live="polite">{tried && trial.result[lang]}</span></p>
      <button type="button" className="prog-link" aria-describedby="prog-question"
        onClick={() => update(tried ? defaults() : trial.values)}>
        {tried ? vi ? "Về ví dụ" : "Back to example" : vi ? "Thử ngay" : "Try it"}
      </button>
    </div>
    <div className="prog-split">
      <div className="prog-sim">
        <div className="prog-caption"><b>{vi ? "Mô phỏng" : "Simulation"}</b>
          <span>{vi ? "Bước" : "Step"} {current + 1}/{frames.length}</span>
        </div>
        <div className="prog-paper"><ProgramFigure {...frame} lang={lang} /></div>
        <p className="prog-trace" aria-live="polite" aria-atomic="true">{frame.caption}</p>
        {end > 0 && <div className="prog-steps">
          <button type="button" disabled={!current} onClick={() => setStep(0)}>{vi ? "Từ đầu" : "First"}</button>
          <button type="button" disabled={!current} aria-label={vi ? "Bước trước" : "Previous step"}
            onClick={() => setStep(current - 1)}>←</button>
          <input type="range" min={0} max={end} value={current} aria-label={vi ? "Bước mô phỏng" : "Simulation step"}
            aria-valuetext={(current + 1) + "/" + frames.length} onChange={e => setStep(e.currentTarget.valueAsNumber)} />
          <button type="button" disabled={current === end} aria-label={vi ? "Bước sau" : "Following step"}
            onClick={() => setStep(current + 1)}>→</button>
          <button type="button" disabled={current === end} onClick={() => setStep(null)}>{vi ? "Cuối" : "Last"}</button>
        </div>}
      </div>
      <CodeSample code={code} output={output} id={id} lang={lang} key={code} />
    </div>
  </section>;
}

function CodeSample({ code, output, id, lang }: { code: string; output: string; id: ProgramId; lang: Lang }) {
  const [status, setStatus] = useState<"copied" | "manual" | null>(null);
  const vi = lang === "vi";
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }
  return <div className="prog-code">
    <div className="prog-caption">
      <b>Python 3</b>
      <button className="prog-link" type="button" onClick={copy}>
        {status === "copied" ? vi ? "Đã sao chép" : "Copied" : vi ? "Sao chép" : "Copy"}
      </button>
      <a className="prog-link" download={id + ".py"} href={"data:text/plain;charset=utf-8," + encodeURIComponent(code + "\n")}>
        {vi ? "Tải .py" : "Save .py"}
      </a>
    </div>
    {status === "manual" && <p role="status">{vi ? "Hãy chọn mã để sao chép hoặc tải tệp .py." : "Select the code to copy or save the .py file."}</p>}
    <pre tabIndex={0} aria-label={vi ? "Mã Python" : "Python code"}><code>{code}</code></pre>
    <div className="prog-output"><span>{vi ? "Kết quả cuối" : "Final output"}</span><samp>{output}</samp></div>
  </div>;
}

function exactNumber(raw: string) {
  const text = raw.trim().replaceAll("−", "-");
  if (text.length > 48) return null;
  const fraction = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(text);
  if (fraction) return BigInt(fraction[2]!) === 0n ? null : [BigInt(fraction[1]!), BigInt(fraction[2]!)] as const;
  const decimal = /^([+-]?\d+)(?:[.,](\d+))?$/.exec(text);
  if (!decimal) return null;
  const tail = decimal[2] ?? "";
  return [BigInt(decimal[1]! + tail), 10n ** BigInt(tail.length)] as const;
}

function CheckAnswer({ answer, lang }: { answer: string; lang: Lang }) {
  const [value, setValue] = useState("");
  const [feedback, setFeedback] = useState<"invalid" | "right" | "wrong" | null>(null);
  const vi = lang === "vi";
  const messages = {
    invalid: vi ? "Nhập một số hoặc phân số có mẫu khác 0, ví dụ 3/4." : "Enter a number or a fraction with a nonzero denominator, such as 3/4.",
    right: vi ? "Chính xác!" : "Correct!",
    wrong: vi ? "Chưa đúng. Thử lại hoặc mở gợi ý bên dưới." : "Not quite. Try again or open the hint below.",
  };
  return <form className="prog-check" onSubmit={event => {
    event.preventDefault();
    const parsed = exactNumber(value);
    const [a, b] = exactNumber(answer.replaceAll("$", ""))!;
    setFeedback(!parsed ? "invalid" : parsed[0] * b === a * parsed[1] ? "right" : "wrong");
  }}>
    <input type="text" autoComplete="off" maxLength={48} value={value}
      aria-label={vi ? "Câu trả lời" : "Your answer"} placeholder={vi ? "Số hoặc phân số" : "Number or fraction"}
      onChange={e => { setValue(e.target.value); setFeedback(null); }} />
    <button type="submit">{vi ? "Kiểm tra" : "Check"}</button>
    <span role="status" data-result={feedback}>{feedback && messages[feedback]}</span>
  </form>;
}
