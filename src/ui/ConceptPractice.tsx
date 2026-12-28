import { useId, useState } from "react";
import type { Application } from "../content/applications/types.ts";
import { parseNumericAnswer } from "../lib/parseNumericAnswer.ts";
import { uiText as t, useInterfaceLanguage } from "./interfaceLanguage.ts";
import { MathText } from "./MathText.tsx";
import "./conceptPractice.css";

export function ConceptPractice({ exercise, name }: { exercise?: Application; name: string }) {
  return exercise ? <Practice key={exercise.vi[0]} exercise={exercise} name={name} /> : null;
}

function Practice({ exercise, name }: { exercise: Application; name: string }) {
  const ui = useInterfaceLanguage();
  const lang = ui === "vi" ? "vi" : "en";
  const [question, hint, solution] = exercise[lang];
  const choices = exercise.choices?.[lang];
  const [open, setOpen] = useState(false);
  const [raw, setRaw] = useState("");
  const [checked, setChecked] = useState(false);
  const [help, setHelp] = useState<"hint" | "solution" | null>(null);
  const id = useId();
  const value = parseNumericAnswer(raw);
  // Accept recurring decimals to six places, without accepting zero for a small probability.
  const tolerance = choices ? 0 : Math.min(1e-6, Math.abs(exercise.answer) * 1e-4);
  const correct = checked && value !== null && Math.abs(value - exercise.answer) <= tolerance;
  const label = t(ui, "Bài tập vận dụng", "Apply it");
  function edit(next: string) {
    setRaw(next);
    setChecked(false);
    if (help === "solution") setHelp(null);
  }

  return <div className="concept-practice">
    <button type="button" className="concept-toggle" aria-expanded={open} aria-label={label + " · " + name}
      onClick={() => setOpen(!open)}>
      <span aria-hidden="true">{open ? "−" : "+"}</span> {label}
      {correct && <span aria-hidden="true">✓</span>}
    </button>
    {open && <form className="concept-task" aria-labelledby={id} onSubmit={event => {
      event.preventDefault();
      setChecked(true);
    }}>
      <p id={id} lang={lang}><MathText text={question} /></p>
      {choices ? (
        <div role="radiogroup" aria-labelledby={id} lang={lang} className="concept-choices">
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
        <button type="button" aria-expanded={help === "hint"} onClick={() => setHelp(help === "hint" ? null : "hint")}>
          {t(ui, "Gợi ý", "Hint")}
        </button>
        <button type="button" aria-expanded={help === "solution"} onClick={() => setHelp(help === "solution" ? null : "solution")}>
          {help === "solution" ? t(ui, "Ẩn lời giải", "Hide solution") : t(ui, "Lời giải", "Solution")}
        </button>
        {(checked || help === "solution") && <button type="button" onClick={() => { edit(""); setHelp(null); }}>
          {t(ui, "Làm lại", "Reset")}
        </button>}
      </div>
      <p role="status" id={id + "-feedback"} className={correct ? "concept-right" : "concept-error"}>
        {checked && (correct ? t(ui, "Chính xác!", "Correct!") : value !== null
          ? t(ui, "Chưa đúng. Thử lại nhé.", "Not quite. Try again.")
          : choices ? t(ui, "Hãy chọn một đáp án.", "Choose an answer.")
          : t(ui, "Nhập một số hoặc phân số có mẫu khác 0, chẳng hạn 3/4.", "Enter a number or a fraction with a nonzero denominator, such as 3/4."))}
      </p>
      {help && <p className="concept-help" lang={lang}>
        <MathText text={help === "hint" ? hint : solution} />
      </p>}
    </form>}
  </div>;
}
