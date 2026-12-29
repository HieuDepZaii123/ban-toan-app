import { lazy, Suspense, useState } from "react";
import { bankById, shownOrder } from "../classroom/bank.ts";
import type { Lang } from "../lib/math.ts";
import { renderDoc } from "../docs/render.ts";
import "../docs/figures.css";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { readNumber, scoreBlock, type Response } from "./grade.ts";
import type { Block, Material, NumberQ, Question } from "./model.ts";
import { SimView } from "./SimView.tsx";
import { num } from "./util.ts";
import "./teach.css";

const Experiment = lazy(() => import("../simulations/Experiment.tsx").then((mod) => ({ default: mod.Experiment })));

/**
 * Cách hiện đáp án:
 * - "self": người học tự bấm Kiểm tra từng câu (đường dẫn chia sẻ, bản xem thử của giáo viên).
 * - "hidden": chưa nộp, hoặc giáo viên không cho xem lời giải.
 * - "reveal": đã nộp và được xem lời giải.
 */
export type Feedback = "self" | "hidden" | "reveal";

type Props = {
  material: Material;
  responses: Record<number, Response>;
  onRespond?: (graded: number, value: Response) => void;
  feedback: Feedback;
};

export function MaterialView({ material, responses, onRespond, feedback }: Props) {
  const lang = useLang();
  let graded = -1;
  let number = 0;
  return (
    <div className="teach-view">
      {material.blocks.map((block, at) => {
        const isQ = block.kind === "q" || block.kind === "bank" || (block.kind === "sim" && !!block.q);
        if (isQ) {
          graded += 1;
          number += 1;
        }
        const gi = graded;
        return (
          <BlockView
            key={at}
            block={block}
            number={isQ ? number : 0}
            response={isQ ? responses[gi] ?? null : null}
            onRespond={isQ && onRespond ? (value) => onRespond(gi, value) : undefined}
            feedback={feedback}
            lang={lang}
          />
        );
      })}
    </div>
  );
}

function BlockView({ block, number, response, onRespond, feedback, lang }: {
  block: Block; number: number; response: Response; onRespond?: (value: Response) => void; feedback: Feedback; lang: Lang;
}) {
  if (block.kind === "text") {
    return block.text.trim() ? <div className="doc-sheet teach-text" dangerouslySetInnerHTML={{ __html: renderDoc(block.text) }} /> : null;
  }
  if (block.kind === "image") {
    return (
      <figure className="teach-image">
        <img src={block.src} alt={block.caption || t(lang, "Ảnh minh họa", "Illustration")} loading="lazy" />
        {block.caption ? <figcaption>{block.caption}</figcaption> : null}
      </figure>
    );
  }
  if (block.kind === "lib") {
    return (
      <section className="teach-lib tool-card">
        <Suspense fallback={<p className="lecture-note">{t(lang, "Đang mở mô phỏng…", "Opening the simulation…")}</p>}>
          <Experiment id={block.id as never} />
        </Suspense>
      </section>
    );
  }
  if (block.kind === "sim") {
    return (
      <section className="teach-simcard tool-card">
        {block.title ? <h3>{block.title}</h3> : null}
        <SimView sim={block.sim} />
        {block.q ? <QuestionView q={block.q} number={number} response={response} onRespond={onRespond} feedback={feedback} lang={lang} /> : null}
      </section>
    );
  }
  if (block.kind === "bank") {
    return <BankView id={block.id} number={number} response={response} onRespond={onRespond} feedback={feedback} lang={lang} />;
  }
  return <QuestionView q={block.q} number={number} response={response} onRespond={onRespond} feedback={feedback} lang={lang} />;
}

type QProps = { number: number; response: Response; onRespond?: (value: Response) => void; feedback: Feedback; lang: Lang };

function useShown(feedback: Feedback) {
  const [checked, setChecked] = useState(false);
  return { shown: feedback === "reveal" || (feedback === "self" && checked), checked, setChecked };
}

function Verdict({ score, lang }: { score: number; lang: Lang }) {
  const text = score >= 1 ? t(lang, "Đúng", "Right") : score > 0 ? t(lang, `Đúng một phần (${num(lang, score)} điểm)`, `Partly right (${num(lang, score)} point)`) : t(lang, "Chưa đúng", "Not right");
  return <p className={`teach-verdict ${score >= 1 ? "is-right" : "is-wrong"}`} role="status">{text}</p>;
}

function CheckButton({ feedback, checked, setChecked, lang }: { feedback: Feedback; checked: boolean; setChecked: (next: boolean) => void; lang: Lang }) {
  if (feedback !== "self") return null;
  return <button type="button" className="text-btn" onClick={() => setChecked(!checked)}>{checked ? t(lang, "Ẩn đáp án", "Hide the answer") : t(lang, "Kiểm tra", "Check")}</button>;
}

function QuestionView({ q, number, response, onRespond, feedback, lang }: QProps & { q: Question }) {
  const { shown, checked, setChecked } = useShown(feedback);
  const score = scoreBlock({ kind: "q", q }, response, () => undefined)?.score ?? 0;
  const head = <h3><span className="class-num">{t(lang, `Câu ${number}.`, `Q${number}.`)}</span> <MathText text={q.prompt} /></h3>;
  let body;
  if (q.kind === "choice") {
    body = (
      <div className="choices" role="group" aria-label={t(lang, `Các lựa chọn câu ${number}`, `Choices for question ${number}`)}>
        {q.options.map((option, at) => {
          const state = !shown ? "" : at === q.answer ? " is-right" : response === at ? " is-wrong" : "";
          return (
            <button key={at} type="button" className={`choice${state}`} aria-pressed={response === at} disabled={!onRespond} onClick={() => onRespond?.(at)}>
              <span className="key">{String.fromCharCode(65 + at)}</span>
              <span className="choice-body"><MathText text={option} /></span>
            </button>
          );
        })}
      </div>
    );
  } else if (q.kind === "tf") {
    const marks = (typeof response === "string" ? response : "").padEnd(q.statements.length, "-");
    const set = (at: number, mark: "Đ" | "S") => onRespond?.(marks.slice(0, at) + (marks[at] === mark ? "-" : mark) + marks.slice(at + 1));
    body = (
      <ol className="teach-tf" type="a">
        {q.statements.map((statement, at) => {
          const truth = q.answers[at];
          const mark = marks[at];
          const state = !shown ? "" : (mark === "Đ" && truth) || (mark === "S" && !truth) ? " is-right" : " is-wrong";
          return (
            <li key={at} className={`teach-tf-row${state}`}>
              <MathText text={statement} />
              <span className="teach-tf-pick" role="group" aria-label={t(lang, `Ý ${String.fromCharCode(97 + at)}`, `Part ${String.fromCharCode(97 + at)}`)}>
                <button type="button" aria-pressed={mark === "Đ"} disabled={!onRespond} onClick={() => set(at, "Đ")}>{t(lang, "Đúng", "True")}</button>
                <button type="button" aria-pressed={mark === "S"} disabled={!onRespond} onClick={() => set(at, "S")}>{t(lang, "Sai", "False")}</button>
              </span>
              {shown ? <span className="lecture-note">{truth ? t(lang, "Đáp án: Đúng", "Answer: True") : t(lang, "Đáp án: Sai", "Answer: False")}</span> : null}
            </li>
          );
        })}
      </ol>
    );
  } else {
    body = <NumberInput q={q} response={response} onRespond={onRespond} shown={shown} number={number} lang={lang} />;
  }
  return (
    <article className="teach-q tool-card">
      {head}
      {body}
      <CheckButton feedback={feedback} checked={checked} setChecked={setChecked} lang={lang} />
      {shown ? <Verdict score={score} lang={lang} /> : null}
      {shown && q.solution ? <div className="solution doc-sheet" dangerouslySetInnerHTML={{ __html: renderDoc(q.solution) }} /> : null}
    </article>
  );
}

function NumberInput({ q, response, onRespond, shown, number, lang }: { q: NumberQ; response: Response; onRespond?: (value: Response) => void; shown: boolean; number: number; lang: Lang }) {
  const [text, setText] = useState(typeof response === "number" ? num(lang, response, 6) : "");
  const read = readNumber(text);
  return (
    <div className="teach-num">
      <label>
        <span>{t(lang, "Đáp số", "Answer")}</span>
        <input
          inputMode="decimal"
          value={text}
          disabled={!onRespond}
          aria-label={t(lang, `Đáp số câu ${number}`, `Answer to question ${number}`)}
          onChange={(event) => {
            setText(event.target.value);
            onRespond?.(readNumber(event.target.value));
          }}
        />
      </label>
      {text.trim() && read === null ? <p className="lecture-note" role="note">{t(lang, "Gõ một số, ví dụ 2,5 hoặc 3/4.", "Type a number, such as 2.5 or 3/4.")}</p> : null}
      {shown ? <p className="lecture-note">{t(lang, `Đáp án: ${num(lang, q.answer, 6)}`, `Answer: ${num(lang, q.answer, 6)}`)}{q.tol ? t(lang, ` (sai số cho phép ${num(lang, q.tol, 6)})`, ` (within ${num(lang, q.tol, 6)})`) : ""}</p> : null}
    </div>
  );
}

function BankView({ id, number, response, onRespond, feedback, lang }: QProps & { id: string }) {
  const question = bankById.get(id);
  const { shown, checked, setChecked } = useShown(feedback);
  if (!question) return null;
  const text = lang === "en" && question.en ? question.en : question;
  return (
    <article className="teach-q tool-card">
      <h3><span className="class-num">{t(lang, `Câu ${number}.`, `Q${number}.`)}</span> <MathText text={text.prompt} /></h3>
      <div className="choices" role="group" aria-label={t(lang, `Các lựa chọn câu ${number}`, `Choices for question ${number}`)}>
        {shownOrder(id).map((index, shownAt) => {
          const choice = question.choices[index] ?? "";
          const state = !shown ? "" : index === question.answer ? " is-right" : response === index ? " is-wrong" : "";
          return (
            <button key={index} type="button" className={`choice${state}`} aria-pressed={response === index} disabled={!onRespond} onClick={() => onRespond?.(index)}>
              <span className="key">{String.fromCharCode(65 + shownAt)}</span>
              <span className="choice-body"><MathText text={choice} /></span>
            </button>
          );
        })}
      </div>
      <CheckButton feedback={feedback} checked={checked} setChecked={setChecked} lang={lang} />
      {shown ? <Verdict score={response === question.answer ? 1 : 0} lang={lang} /> : null}
      {shown ? <ol className="method-steps">{text.steps.map((step) => <li key={step}><MathText text={step} /></li>)}</ol> : null}
    </article>
  );
}
