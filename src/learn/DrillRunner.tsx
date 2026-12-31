/** Một câu luyện lấy từ bài học, dùng chung cho Luyện thích ứng và Làm lại. */
import { useEffect, useMemo, useState } from "react";
import { findLesson } from "../content/grades/lessons.ts";
import { loadGradeBook } from "../content/grades/load.ts";
import type { GradeBook } from "../content/grades/types.ts";
import { localizeGradeBook } from "../content/i18n/en.ts";
import { useGradeEn } from "../content/i18n/useEn.ts";
import { AskForm } from "../grades/AskForm.tsx";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { conceptOfSkill, lessonHref } from "./graph.ts";
import { guessFor, itemId, recordLearn, type LearnMode } from "./mastery.ts";

function useBook(grade: number | undefined): GradeBook | null | undefined {
  const [book, setBook] = useState<{ grade: number; book: GradeBook | null } | null>(null);
  useEffect(() => {
    if (grade === undefined) return;
    let live = true;
    void loadGradeBook(grade).then((loaded) => { if (live) setBook({ grade, book: loaded }); }, () => { if (live) setBook({ grade, book: null }); });
    return () => { live = false; };
  }, [grade]);
  if (grade === undefined) return null;
  return book?.grade === grade ? book.book : undefined;
}

export function DrillRunner({ skill, index, mode, onAnswered, onNext, nextLabel }: {
  skill: string;
  index: number;
  mode: LearnMode;
  onAnswered?: (ok: boolean, mastery: number) => void;
  onNext: () => void;
  nextLabel?: string;
}) {
  const lang = useLang();
  const concept = conceptOfSkill(skill);
  const raw = useBook(concept?.grade);
  const dict = useGradeEn(concept?.grade ?? null, lang);
  const book = useMemo(() => (raw && lang === "en" && dict ? localizeGradeBook(raw, dict) : raw), [raw, dict, lang]);
  const lesson = book ? findLesson(book, skill)?.lesson : undefined;
  const drill = lesson?.drills[index];
  const [result, setResult] = useState<boolean | null>(null);
  const [correct, setCorrect] = useState(false);
  const [note, setNote] = useState("");
  const [open, setOpen] = useState(false);

  if (raw === undefined) return <p className="lecture-note" role="status">{t(lang, "Đang mở câu…", "Opening the exercise…")}</p>;
  if (!lesson || !drill?.ask) {
    return (
      <div className="tool-card">
        <p>{t(lang, "Câu này không còn trong bài học (bài đã được sửa).", "This exercise is no longer in the lesson (the lesson was edited).")}</p>
        <button type="button" className="pay-btn" onClick={onNext}>{nextLabel ?? t(lang, "Câu tiếp", "Next")}</button>
      </div>
    );
  }
  const ask = drill.ask;
  const title = lang === "en" && lesson.titleEn ? lesson.titleEn : lesson.title;
  return (
    <article className="tool-card learn-item" aria-live="polite">
      <p className="learn-item-head">
        <A href={lessonHref(skill)}><MathText text={title} /></A>
        {drill.stars ? <span aria-label={t(lang, `Độ khó ${drill.stars} trên 3`, `Difficulty ${drill.stars} of 3`)}> · {"★".repeat(drill.stars)}</span> : null}
      </p>
      <p><MathText text={drill.prompt} /></p>
      <AskForm key={itemId(skill, index)} alone ask={ask} index={index} correct={correct} pitfall={lesson.pitfalls} onNote={setNote}
        onCorrect={() => setCorrect(true)}
        onFirstCheck={(ok) => {
          const p = recordLearn({ s: skill, i: itemId(skill, index), ok, m: mode, g: guessFor(ask) });
          setResult(ok);
          onAnswered?.(ok, p);
        }} />
      {note ? <p role="status"><MathText text={note} /></p> : null}
      {result !== null ? (
        <>
          {result === false && !correct ? <p className="lecture-note">{t(lang, "Lần kiểm tra đầu đã được tính. Bạn vẫn có thể sửa để tự kiểm lại.", "Your first check has been counted. You can still fix it to check yourself.")}</p> : null}
          <button type="button" className="text-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? t(lang, "Ẩn lời giải", "Hide the solution") : t(lang, "Xem lời giải", "Show the solution")}
          </button>
          {open ? (
            <>
              <p><b>{t(lang, "Đáp án.", "Answer.")}</b> <MathText text={drill.answer} /></p>
              {drill.why ? <p className="lecture-note">{t(lang, "Lý do:", "Why:")} <MathText text={drill.why} /></p> : null}
            </>
          ) : null}
          <p><button type="button" className="pay-btn" onClick={onNext}>{nextLabel ?? t(lang, "Câu tiếp", "Next")}</button></p>
        </>
      ) : null}
    </article>
  );
}
