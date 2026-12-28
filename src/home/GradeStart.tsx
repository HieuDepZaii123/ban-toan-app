import { useState } from "react";
import { readDone } from "../grades/progress.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { GRADE_FIRST, readMyGrade, writeMyGrade } from "./gradeStart.ts";

/**
 * Home start for someone with nothing open yet: ask the grade once, then offer that grade's first
 * lesson, so the first thing a newcomer does is a lesson at their own level.
 */
export function GradeStart() {
  const lang = useLang();
  const [grade, setGrade] = useState<number | null>(readMyGrade);
  const pick = (next: number | null) => {
    writeMyGrade(next);
    setGrade(next);
  };
  const first = GRADE_FIRST.find((row) => row.grade === grade);

  if (!first) {
    return (
      <div className="continue grade-start">
        <span>{t(lang, "Bắt đầu", "Start")}</span>
        <strong id="grade-start-q">{t(lang, "Bạn đang học lớp mấy?", "Which grade are you in?")}</strong>
        <em>{t(lang, "Chọn lớp để mở ngay một bài vừa sức, có ví dụ và bài luyện ngắn.", "Pick a grade to open a lesson at your level, with examples and short practice.")}</em>
        <div className="grade-pick" role="group" aria-labelledby="grade-start-q">
          {GRADE_FIRST.map((row) => (
            <button key={row.grade} type="button" onClick={() => pick(row.grade)} aria-label={t(lang, `Lớp ${row.grade}`, `Grade ${row.grade}`)}>
              {row.grade}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const firstDone = readDone().includes(`${first.grade}/${first.id}`);
  return (
    <div className="grade-start-wrap">
      {firstDone ? (
        <A className="continue" href={`/kien-thuc/${first.grade}`}>
          <span>{t(lang, `Lớp ${first.grade}`, `Grade ${first.grade}`)}</span>
          <strong>{t(lang, "Bạn đã xong bài đầu tiên", "You finished the first lesson")}</strong>
          <em>{t(lang, `Chọn bài tiếp theo trong lớp ${first.grade}.`, `Choose the next lesson in grade ${first.grade}.`)}</em>
          <b className="continue-go" aria-hidden="true">{t(lang, "Học tiếp", "Continue")} →</b>
        </A>
      ) : (
        <A className="continue" href={`/kien-thuc/${first.grade}/${first.id}`}>
          <span>{t(lang, `Bài đầu tiên lớp ${first.grade}`, `First lesson, grade ${first.grade}`)}</span>
          <strong>{lang === "en" ? first.titleEn : first.title}</strong>
          <em>{t(lang, "Có ví dụ giải từng bước và vài câu luyện ngắn.", "Worked examples step by step and a few short exercises.")}</em>
          <b className="continue-go" aria-hidden="true">{t(lang, "Bắt đầu học", "Start")} →</b>
        </A>
      )}
      <p className="grade-start-more">
        <A href={`/kien-thuc/${first.grade}`}>{t(lang, `Mọi bài lớp ${first.grade}`, `All grade ${first.grade} lessons`)}</A>
        {" · "}
        <button type="button" className="text-btn" onClick={() => pick(null)}>{t(lang, "Đổi lớp", "Change grade")}</button>
      </p>
    </div>
  );
}
