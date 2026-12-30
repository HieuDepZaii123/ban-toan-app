import { useReading } from "../content/i18n/useReading.ts";
import { useId, useState } from "react";
import type { Application, ExerciseSet } from "../content/applications/types.ts";
import { parseNumericAnswer } from "../lib/parseNumericAnswer.ts";
import { uiText as t, useInterfaceLanguage } from "./interfaceLanguage.ts";
import { MathText } from "./MathText.tsx";
import "./conceptPractice.css";

type Attempt = { raw: string; checked: boolean; help: "hint" | "solution" | null };
const blank: Attempt = { raw: "", checked: false, help: null };

function grade(exercise: Application, attempt: Attempt) {
  if (!attempt.checked) return null;
  const value = parseNumericAnswer(attempt.raw);
  if (value === null) return "invalid";
  // Accept recurring decimals to six places, without accepting zero for a small probability.
  const tolerance = exercise.choices ? 0 : Math.min(1e-6, Math.abs(exercise.answer) * 1e-4);
  return Math.abs(value - exercise.answer) <= tolerance ? "correct" : "wrong";
}

export function ConceptPractice({ exercises, name }: { exercises?: ExerciseSet; name: string }) {
  return exercises ? <Practice key={exercises[0].vi[0]} exercises={exercises} name={name} /> : null;
}

function Practice({ exercises, name }: { exercises: ExerciseSet; name: string }) {
  const ui = useInterfaceLanguage();
  const lang = ui === "vi" ? "vi" : "en";
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [attempts, setAttempts] = useState(() => exercises.map(() => blank));
  const exercise = exercises[active]!;
  const { translate } = useReading("sciencePractice");
  const [question, hint, solution] = exercise[lang].map(translate) as [string, string, string];
  const choices = exercise.choices?.[lang].map(translate);
  const { raw, checked, help } = attempts[active]!;
  const results = exercises.map((item, index) => grade(item, attempts[index]!));
  const solved = results.filter(result => result === "correct").length;
  const correct = results[active] === "correct";
  const id = useId();
  const label = t(ui, "Bài tập vận dụng", "Apply it");

  function update(change: Partial<Attempt>) {
    setAttempts(previous => previous.map((state, i) => i === active ? { ...state, ...change } : state));
  }

  function edit(next: string) {
    update({ raw: next, checked: false, help: help === "solution" ? null : help });
  }

  return <div className="concept-practice">
    <button type="button" className="concept-toggle" aria-expanded={open} aria-label={label + " · " + name}
      aria-describedby={id + "-score"} onClick={() => setOpen(!open)}>
      <span aria-hidden="true">{open ? "−" : "+"}</span> {label}
      <span className="concept-score" id={id + "-score"} data-complete={solved === exercises.length}>
        <span className="sr-only">{t(ui, "Đã làm đúng", "Solved")} </span>
        {solved === exercises.length && "✓ "}{solved}/{exercises.length}
      </span>
    </button>
    {open && <form className="concept-task" aria-labelledby={id} onSubmit={event => {
      event.preventDefault();
      update({ checked: true });
    }}>
      <div className="concept-picker" role="group" aria-label={t(ui, "Chọn bài tập", "Choose an exercise")}>
        {exercises.map((_, i) => (
          <button type="button" key={i} aria-pressed={active === i} onClick={() => setActive(i)}>
            {t(ui, `Bài ${i + 1}`, `Exercise ${i + 1}`)}
            {results[i] === "correct" && <span role="img" aria-label={t(ui, "Đã làm đúng", "Solved")}> ✓</span>}
          </button>
        ))}
      </div>
      <p id={id} lang={ui} aria-live="polite"><MathText text={question} /></p>
      {choices ? (
        <div role="radiogroup" aria-labelledby={id} lang={ui} className="concept-choices">
          {choices.map((choice, index) => (
            <label key={index}>
              <input type="radio" name={id} checked={raw === String(index)} onChange={() => edit(String(index))} />
              <MathText text={choice} />
            </label>
          ))}
        </div>
      ) : (
        <input type="text" autoComplete="off" aria-label={t(ui, "Đáp án của bạn", "Your answer")}
          aria-invalid={checked && !correct} aria-describedby={id + "-feedback"}
          placeholder={t(ui, "Số hoặc phân số", "Number or fraction")} value={raw}
          onChange={event => edit(event.currentTarget.value)} />
      )}
      <div className="concept-actions">
        <button type="submit">{t(ui, "Kiểm tra", "Check")}</button>
        <button type="button" aria-expanded={help === "hint"} onClick={() => update({ help: help === "hint" ? null : "hint" })}>
          {t(ui, "Gợi ý", "Hint")}
        </button>
        <button type="button" aria-expanded={help === "solution"} onClick={() => update({ help: help === "solution" ? null : "solution" })}>
          {help === "solution" ? t(ui, "Ẩn lời giải", "Hide solution") : t(ui, "Lời giải", "Solution")}
        </button>
        {(checked || help === "solution") && <button type="button" onClick={() => update(blank)}>
          {t(ui, "Làm lại", "Reset")}
        </button>}
      </div>
      <p role="status" id={id + "-feedback"} className={correct ? "concept-right" : "concept-error"}>
        {checked && (correct ? t(ui, "Chính xác!", "Correct!") : results[active] === "wrong"
          ? t(ui, "Chưa đúng. Thử lại nhé.", "Not quite. Try again.")
          : choices ? t(ui, "Hãy chọn một đáp án.", "Choose an answer.")
          : t(ui, "Nhập một số hoặc phân số có mẫu khác 0, chẳng hạn 3/4.", "Enter a number or a fraction with a nonzero denominator, such as 3/4."))}
      </p>
      {help && <p className="concept-help" lang={ui}>
        <MathText text={help === "hint" ? hint : solution} />
      </p>}
    </form>}
  </div>;
}
