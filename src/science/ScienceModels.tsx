import katex from "katex";
import { lazy, Suspense, useMemo, useState } from "react";
import { fmt } from "../lib/format.ts";
import { A } from "../lib/route.tsx";
import { MathText } from "../ui/MathText.tsx";
import { Slider } from "../ui/Slider.tsx";
import type { ScienceId } from "./catalog.ts";
import { modelLessonsFor, type ModelLesson, type Pair } from "./scienceModels.ts";
import "./scienceModels.css";

const ProjectileComparison = lazy(() => import("./ProjectileComparison.tsx"));

type Lang = "vi" | "en";
const pick = (pair: Pair, lang: Lang) => (lang === "en" ? pair[1] : pair[0]);
const num = (value: number, digits: number, lang: Lang) => {
  const text = fmt(value, digits);
  return lang === "en" ? text.replace(",", ".") : text;
};

/** Các bài "Toán trong khoa học" theo khuôn có mô phỏng của một mảng. */
export function ScienceModels({ area, lang }: { area: ScienceId; lang: Lang }) {
  const lessons = modelLessonsFor(area);
  if (lessons.length === 0) return null;
  return (
    <section className="science-models" aria-labelledby={`science-models-${area}`}>
      <h2 id={`science-models-${area}`} className="topic-anchor" tabIndex={-1}>{lang === "en" ? "Maths models with simulations" : "Mô hình toán có mô phỏng"}</h2>
      <p>{lang === "en"
        ? "Each lesson starts from a real question, builds the model, lets you move it, then ends with three questions in the graduation-exam format."
        : "Mỗi bài bắt đầu từ một câu hỏi có thật, dựng mô hình, cho bạn thử bằng thanh trượt, rồi kết thúc bằng ba câu theo cấu trúc đề thi tốt nghiệp."}</p>
      {lessons.map((lesson, index) => <Lesson key={lesson.id} lesson={lesson} lang={lang} open={index === 0} />)}
    </section>
  );
}

function Lesson({ lesson, lang, open }: { lesson: ModelLesson; lang: Lang; open: boolean }) {
  const [compare, setCompare] = useState(false);
  const [value, setValue] = useState(lesson.slider.initial);
  const model = useMemo(() => katex.renderToString(lesson.model, { displayMode: true, throwOnError: false, output: "htmlAndMathml" }), [lesson.model]);
  return (
    <details className="model-lesson" open={open}>
      <summary>
        <small>{pick(lesson.strand, lang)}</small>
        <strong>{pick(lesson.title, lang)}</strong>
      </summary>
      <p className="model-question"><MathText text={pick(lesson.question, lang)} /></p>
      <div className="model-lab">
        <ModelChart lesson={lesson} value={value} lang={lang} />
        <div>
          <Slider label={pick(lesson.slider.label, lang)} value={value} min={lesson.slider.min} max={lesson.slider.max}
            step={lesson.slider.step} suffix={lesson.slider.unit} onChange={setValue} />
          <dl className="model-metrics">
            {lesson.metrics(value).map((metric) => (
              <div key={metric.label[0]}>
                <dt>{pick(metric.label, lang)}</dt>
                <dd>{Number.isFinite(metric.value) ? num(metric.value, metric.digits ?? 2, lang) : "—"}{metric.unit ? pick(metric.unit, lang) : ""}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {lesson.id === "nem-xien" && (
        <details className="flight-toggle" onToggle={event => setCompare(event.currentTarget.open)}>
          <summary>{lang === "en" ? "3D experiment · Compare two launches" : "Thí nghiệm 3D · So sánh hai góc ném"}</summary>
          {compare && <Suspense fallback={<p role="status">{lang === "en" ? "Loading…" : "Đang tải…"}</p>}>
            <ProjectileComparison key={value} angle={value} lang={lang} />
          </Suspense>}
        </details>
      )}
      <h3>{lang === "en" ? "The model" : "Mô hình toán"}</h3>
      <div className="model-formula" dangerouslySetInnerHTML={{ __html: model }} />
      <p><MathText text={pick(lesson.modelNote, lang)} /></p>
      <h3>{lang === "en" ? "Step by step" : "Giải từng bước"}</h3>
      <ol className="model-steps">
        {lesson.steps.map((step) => (
          <li key={step.claim[0]}>
            <MathText text={pick(step.claim, lang)} />
            <span className="why"><MathText text={pick(step.why, lang)} /></span>
          </li>
        ))}
      </ol>
      <h3>{lang === "en" ? "Where the model stops" : "Giới hạn của mô hình"}</h3>
      <p><MathText text={pick(lesson.limit, lang)} /></p>
      <ExamPractice lesson={lesson} lang={lang} />
      <p className="model-links">
        {lesson.links.map((link) => <A key={link.href} href={link.href}>{pick(link.label, lang)}</A>)}
      </p>
    </details>
  );
}

const W = 400, H = 240, L = 48, R = 14, T = 12, B = 34;

function ModelChart({ lesson, value, lang }: { lesson: ModelLesson; value: number; lang: Lang }) {
  const { xMax, xTicks, yTicks: ticks, yMax: top } = lesson.chart;
  const mark = lesson.marker(value);
  // Extend the scale in whole tick intervals so the selected point stays on the plot.
  const selected = mark && Number.isFinite(mark[1]) ? mark[1] : 0;
  const step = ticks[1]! - ticks[0]!;
  const yMin = selected < 0 ? Math.floor(selected / step) * step : 0;
  const scale = Math.max(1, Math.ceil(selected / top));
  const yMax = top * scale;
  const yTicks = ticks.map(tick => tick * scale);
  if (yMin < 0) yTicks.unshift(yMin);
  const x = (u: number) => L + ((W - L - R) * u) / xMax;
  const y = (v: number) => T + (H - T - B) * ((yMax - v) / (yMax - yMin));
  let d = "";
  let pen = false;
  for (let i = 0; i <= 240; i++) {
    const u = (xMax * i) / 240;
    const v = lesson.curve(u, value);
    if (!Number.isFinite(v) || v < yMin - 1e-9 || v > yMax) {
      pen = false;
      continue;
    }
    d += `${pen ? "L" : "M"}${x(u).toFixed(1)} ${y(v).toFixed(1)}`;
    pen = true;
  }
  const shown = mark && mark[0] >= 0 && mark[0] <= xMax && Number.isFinite(mark[1]) ? mark : null;
  const caption = lesson.metrics(value).map((metric) => `${pick(metric.label, lang)} ${num(metric.value, metric.digits ?? 2, lang)}${metric.unit ? pick(metric.unit, lang) : ""}`).join(". ");
  return (
    <svg className="model-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${pick(lesson.title, lang)}. ${caption}.`}>
      {yTicks.map((v) => (
        <g key={`y${v}`}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="grid" />
          <text x={L - 6} y={y(v) + 4} textAnchor="end">{num(v, 2, lang)}</text>
        </g>
      ))}
      {xTicks.map((u) => <text key={`x${u}`} x={x(u)} y={H - B + 18} textAnchor="middle">{num(u, 2, lang)}</text>)}
      <text x={W - R} y={H - 4} textAnchor="end" className="axis">{pick(lesson.chart.xLabel, lang)}</text>
      <text x={L} y={T - 2} className="axis">{pick(lesson.chart.yLabel, lang)}</text>
      <path d={d} className="curve" />
      {shown ? <>
        <line x1={L} x2={x(shown[0])} y1={y(shown[1])} y2={y(shown[1])} className="guide" />
        <line x1={x(shown[0])} x2={x(shown[0])} y1={y(shown[1])} y2={H - B} className="guide" />
        <circle cx={x(shown[0])} cy={y(shown[1])} r="6" className="dot" />
      </> : null}
    </svg>
  );
}

function ExamPractice({ lesson, lang }: { lesson: ModelLesson; lang: Lang }) {
  const en = lang === "en";
  const [mcq, setMcq] = useState<number | null>(null);
  const [tf, setTf] = useState<Record<number, boolean>>({});
  const [tfChecked, setTfChecked] = useState(false);
  const [typed, setTyped] = useState("");
  const [shortChecked, setShortChecked] = useState(false);
  const tfRight = lesson.tf.items.filter((item, i) => tf[i] === item.truth).length;
  const typedValue = Number(typed.replace(/\s/g, "").replace(",", "."));
  const shortRight = typed.trim() !== "" && Math.abs(typedValue - lesson.short.answer) < 1e-9;
  return (
    <section className="model-exam" aria-label={en ? "Exam-format practice" : "Luyện theo cấu trúc đề"}>
      <h3>{en ? "Practice in the graduation-exam format" : "Luyện theo cấu trúc đề thi tốt nghiệp THPT"}</h3>
      <div className="model-q">
        <p className="part">{en ? "Part I · Multiple choice" : "Phần I · Trắc nghiệm nhiều phương án"}</p>
        <p><MathText text={pick(lesson.mcq.prompt, lang)} /></p>
        <div className="model-options" role="group" aria-label={en ? "Options" : "Phương án"}>
          {lesson.mcq.options.map((option, i) => (
            <button key={i} type="button" aria-pressed={mcq === i} onClick={() => setMcq(i)}>
              {"ABCD"[i]}. <MathText text={typeof option === "string" ? option : pick(option, lang)} />
            </button>
          ))}
        </div>
        {mcq !== null ? (
          <p className={mcq === lesson.mcq.answer ? "fb good" : "fb bad"} role="status">
            {mcq === lesson.mcq.answer ? (en ? "Correct. " : "Đúng. ") : (en ? "Not quite. " : "Chưa đúng. ")}
            <MathText text={pick(mcq === lesson.mcq.answer ? lesson.mcq.why : lesson.mcq.hint, lang)} />
          </p>
        ) : null}
      </div>
      <div className="model-q">
        <p className="part">{en ? "Part II · True or false" : "Phần II · Đúng sai"}</p>
        <p><MathText text={pick(lesson.tf.context, lang)} /></p>
        {lesson.tf.items.map((item, i) => (
          <div className="model-tf" key={item.text[0]}>
            <p>{"abcd"[i]}) <MathText text={pick(item.text, lang)} /></p>
            <span role="group" aria-label={`${en ? "Statement" : "Ý"} ${"abcd"[i]}`}>
              <button type="button" aria-pressed={tf[i] === true} onClick={() => { setTf({ ...tf, [i]: true }); setTfChecked(false); }}>{en ? "True" : "Đúng"}</button>
              <button type="button" aria-pressed={tf[i] === false} onClick={() => { setTf({ ...tf, [i]: false }); setTfChecked(false); }}>{en ? "False" : "Sai"}</button>
            </span>
            {tfChecked ? <p className={tf[i] === item.truth ? "fb good" : "fb bad"}><MathText text={pick(item.why, lang)} /></p> : null}
          </div>
        ))}
        <button type="button" className="model-check" onClick={() => setTfChecked(true)} disabled={Object.keys(tf).length < lesson.tf.items.length}>
          {en ? "Check" : "Kiểm tra"}
        </button>
        {tfChecked ? <p className="fb" role="status">{en ? `${tfRight} of 4 statements right.` : `Đúng ${tfRight}/4 ý.`}</p> : null}
      </div>
      <div className="model-q">
        <p className="part">{en ? "Part III · Short answer" : "Phần III · Trả lời ngắn"}</p>
        <p><MathText text={pick(lesson.short.prompt, lang)} /></p>
        <div className="model-short">
          <input value={typed} inputMode="decimal" aria-label={en ? "Your answer" : "Đáp số của bạn"}
            onChange={(event) => { setTyped(event.target.value); setShortChecked(false); }} />
          <button type="button" className="model-check" onClick={() => setShortChecked(true)} disabled={typed.trim() === ""}>{en ? "Check" : "Kiểm tra"}</button>
        </div>
        {shortChecked ? (
          <p className={shortRight ? "fb good" : "fb bad"} role="status">
            {shortRight ? (en ? "Correct. " : "Đúng. ") : (en ? "Not yet. " : "Chưa đúng. ")}
            <MathText text={pick(shortRight ? lesson.short.why : lesson.short.hint, lang)} />
          </p>
        ) : null}
      </div>
    </section>
  );
}
