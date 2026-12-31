import { useState } from "react";
import type { GradeAsk } from "../content/grades/types.ts";
import { uiText as t, useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { MathText } from "../ui/MathText.tsx";
import { matchesGradeAnswer } from "./gradeAnswer.ts";

/**
 * Ô trả lời của một câu luyện chấm tự động (điền số, phân số tối giản, chọn, Đúng/Sai).
 * `onFirstCheck` được gọi đúng một lần, ở lần bấm Kiểm tra đầu tiên với câu trả lời đầy đủ: đó là lần
 * tính vào mức thành thạo (src/learn/mastery.ts). Các lần sửa sau vẫn được chấm để người học tự sửa.
 * `alone`: câu đứng một mình (luyện thích ứng, làm lại), nhãn không ghi «bài N» vì số đó là thứ tự trong bài học.
 */
export function AskForm({ ask, index, correct, onCorrect, onNote, pitfall, onFirstCheck, alone = false }: { ask: GradeAsk; index: number; correct: boolean; onCorrect: () => void; onNote: (text: string) => void; pitfall?: string | undefined; onFirstCheck?: (ok: boolean) => void; alone?: boolean }) {
  const ui = useInterfaceLanguage();
  const [text, setText] = useState("");
  const [choice, setChoice] = useState(-1);
  const [marks, setMarks] = useState<(boolean | null)[]>(() => (ask.kind === "truefalse" ? ask.statements.map(() => null) : []));
  const [counted, setCounted] = useState(false);
  function first(ok: boolean) {
    if (counted) return;
    setCounted(true);
    onFirstCheck?.(ok);
  }
  function check() {
    if (ask.kind === "truefalse") {
      if (marks.some((mark) => mark === null)) {
        onNote(t(ui, "Hãy chọn Đúng hoặc Sai cho mọi ý trước khi kiểm tra.", "Choose True or False for every statement before checking."));
        return;
      }
      const right = marks.filter((mark, i) => mark === ask.truth[i]).length;
      const all = right === ask.truth.length;
      // Thang điểm Phần II của đề tốt nghiệp THPT từ 2025: đúng 1, 2, 3, 4 ý được 0,1; 0,25; 0,5; 1 điểm.
      const SCALE = [0, 0.1, 0.25, 0.5, 1];
      const score = ask.truth.length === 4 ? SCALE[right]! : right / ask.truth.length;
      onNote(all
        ? t(ui, "Đúng cả, được trọn điểm.", "All correct, full marks.")
        : t(ui, `Đúng ${right}/${ask.truth.length} ý, được ${String(score).replace(".", ",")} trên 1 điểm theo thang đề thi từ 2025. Xem lại các ý còn lại rồi thử lại.`,
          `${right} of ${ask.truth.length} correct, worth ${score} out of 1 mark on the exam scale used since 2025. Check the others and try again.`));
      first(all);
      if (all) onCorrect();
      return;
    }
    if (ask.kind !== "choice" && !text.trim()) {
      onNote(t(ui, "Hãy nhập đáp số trước khi kiểm tra.", "Enter an answer before checking."));
      return;
    }
    const ok = ask.kind === "choice" ? choice === ask.correct : matchesGradeAnswer(text, ask);
    first(ok);
    onNote(ok ? t(ui, "Đúng.", "Correct.") : pitfall
      ? t(ui, `Chưa đúng. Lỗi hay gặp ở bài này: ${pitfall}`, `Not quite. A common slip in this lesson: ${pitfall}`)
      : t(ui, "Chưa đúng. Hãy thử lại.", "Not quite. Try again."));
    if (ok) onCorrect();
  }
  if (ask.kind === "truefalse") {
    return (
      <fieldset className="grade-ask grade-tf">
        <legend>{alone ? t(ui, "Chọn Đúng hoặc Sai cho từng ý", "Choose True or False for each statement") : t(ui, `Chọn Đúng hoặc Sai cho từng ý của bài ${index + 1}`, `Choose True or False for each statement of exercise ${index + 1}`)}</legend>
        {ask.statements.map((statement, i) => (
          <div key={statement} className="tf-row" role="group" aria-label={t(ui, `Ý ${String.fromCharCode(97 + i)}`, `Statement ${String.fromCharCode(97 + i)}`)}>
            <span className="tf-text"><b>{String.fromCharCode(97 + i)})</b> <MathText text={statement} /></span>
            {[true, false].map((value) => (
              <label key={String(value)} className="tf-pick">
                <input type="radio" name={`tf-${index}-${i}`} checked={marks[i] === value} disabled={correct}
                  onChange={() => { setMarks((all) => all.map((mark, j) => (j === i ? value : mark))); onNote(""); }} />
                {value ? t(ui, "Đúng", "True") : t(ui, "Sai", "False")}
              </label>
            ))}
          </div>
        ))}
        <button type="button" className="text-btn" onClick={check} disabled={correct}>{t(ui, "Kiểm tra", "Check")}</button>
      </fieldset>
    );
  }
  if (ask.kind === "choice") {
    return (
      <fieldset className="grade-ask">
        <legend>{alone ? t(ui, "Chọn một kết luận", "Choose a conclusion") : t(ui, `Chọn một kết luận cho bài ${index + 1}`, `Choose a conclusion for exercise ${index + 1}`)}</legend>
        {ask.options.map((option, optionIndex) => (
          <label key={option}>
            <input type="radio" name={`ask-${index}`} checked={choice === optionIndex} disabled={correct} onChange={() => { setChoice(optionIndex); onNote(""); }} />
            <MathText text={ui === "en" ? ({ "Có.": "Yes.", "Không.": "No." } as Record<string, string>)[option] ?? option : option} />
          </label>
        ))}
        <button type="button" className="text-btn" onClick={check} disabled={correct || choice < 0}>{t(ui, "Kiểm tra", "Check")}</button>
      </fieldset>
    );
  }
  return (
    <form className="grade-ask" onSubmit={(event) => { event.preventDefault(); if (!correct) check(); }}>
      <label>
        {alone ? t(ui, "Nhập đáp số", "Enter the answer") : t(ui, `Nhập đáp số cho bài ${index + 1}`, `Enter the answer to exercise ${index + 1}`)}
        <input inputMode={ask.kind === "reducedFraction" || ask.value < 0 || !Number.isInteger(ask.value) ? "text" : "decimal"} aria-label={alone ? t(ui, "Đáp số", "Answer") : t(ui, `Đáp số bài ${index + 1}`, `Answer to exercise ${index + 1}`)} value={text} readOnly={correct} onChange={(event) => { setText(event.target.value); onNote(""); }} />
      </label>
      <button type="submit" className="text-btn" disabled={correct}>{t(ui, "Kiểm tra", "Check")}</button>
    </form>
  );
}
