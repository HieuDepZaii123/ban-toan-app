import { useEffect, useState, type ReactNode } from "react";
import { dangOf, gradeDangs } from "../../grades/dangTable.ts";
import { questionsForGrade, type GradeQuestion } from "../../grades/practiceBank.ts";
import { originalPracticeId } from "../../grades/practiceId.ts";
import {
  GRADE_PRACTICE_KEY,
  answerGrade,
  gradeIndex,
  gradePickKey,
  parseGradeBag,
  rememberGrade,
  type GradePracticeBag,
} from "../../grades/practiceStore.ts";
import { A } from "../../lib/route.tsx";
import { displayOrder } from "../../lib/prng.ts";
import { t } from "../../lib/text.ts";
import { MathText } from "../../ui/MathText.tsx";
import { PageFrame } from "../../ui/PageFrame.tsx";
import { CardNav, PracticeBar } from "../../ui/PracticeBar.tsx";
import { useLang } from "../../ui/useLang.ts";

const PRIMARY = [1, 2, 3, 4, 5];
const LOWER = [6, 7, 8, 9];
const UPPER = [10, 11, 12];

function loadBag(): GradePracticeBag {
  try { return parseGradeBag(localStorage.getItem(GRADE_PRACTICE_KEY)); } catch { return parseGradeBag(null); }
}

function saveBag(bag: GradePracticeBag) {
  try {
    const value = JSON.stringify(bag);
    if (localStorage.getItem(GRADE_PRACTICE_KEY) !== value) localStorage.setItem(GRADE_PRACTICE_KEY, value);
  } catch { /* In-memory practice still works without storage. */ }
}

export function GradePracticePage({ path }: { path: string }) {
  const lang = useLang();
  const grade = Number(path.slice("/luyen-lop/".length));
  const known = Number.isInteger(grade) && grade >= 1 && grade <= 12 && questionsForGrade(grade).length > 0;
  const pageTitle =
    path === "/luyen-lop" ? t(lang, "Luyện lớp 1–12", "Grades 1–12")
    : known ? t(lang, `Luyện lớp ${grade}`, `Grade ${grade} practice`)
    : t(lang, "Không thấy lớp này", "This grade is missing");
  useEffect(() => {
    document.title = `${pageTitle} · Bàn Toán`;
  }, [pageTitle]);
  if (path === "/luyen-lop") return <Picker />;
  if (!Number.isInteger(grade) || grade < 1 || grade > 12) {
    return <Picker missing />;
  }
  return <GradeRun key={grade} grade={grade} />;
}

function Picker({ missing = false }: { missing?: boolean }) {
  const lang = useLang();
  return (
    <PageFrame
      kicker={t(lang, "Luyện theo lớp", "Practice by grade")}
      title={missing ? t(lang, "Không thấy lớp này", "This grade is missing") : t(lang, "Luyện lớp 1–12", "Practice, grades 1–12")}
      lead={t(lang, "Tiểu học, THCS và THPT, mỗi lớp có hơn trăm câu trắc nghiệm có lời giải. Lớp 10–12 cũng có phần Luyện THPT riêng với đề thi thử theo chủ đề.", "Primary, lower and upper secondary, over a hundred worked multiple-choice questions per grade. Grades 10–12 also have a separate upper-secondary practice with topic-based mock exams.")}
    >
      <Band title={t(lang, "Tiểu học 1–5", "Primary 1–5")} grades={PRIMARY} />
      <Band title={t(lang, "THCS 6–9", "Lower secondary 6–9")} grades={LOWER} />
      <Band title={t(lang, "THPT 10–12", "Upper secondary 10–12")} grades={UPPER} />
      <p><A href="/luyen-thpt">{t(lang, "Luyện THPT theo chủ đề và đề thi thử", "Upper-secondary topic practice and mock exams")}</A>{" · "}<A href="/kien-thuc">{t(lang, "Mở bài học lớp 1–12", "Open the grade lessons")}</A></p>
    </PageFrame>
  );
}

function Band({ title, grades }: { title: string; grades: number[] }) {
  const lang = useLang();
  return (
    <section className="stream">
      <h2>{title}</h2>
      <div className="read-switch">
        {grades.map((grade) => (
          <A key={grade} href={`/luyen-lop/${grade}`}>{t(lang, `Lớp ${grade}`, `Grade ${grade}`)}</A>
        ))}
      </div>
    </section>
  );
}

function GradeRun({ grade }: { grade: number }) {
  const lang = useLang();
  const items = questionsForGrade(grade);
  const dangs = gradeDangs(grade);
  const ids = items.map((item) => item.id);
  const [bag, setBag] = useState(() => {
    const saved = loadBag();
    const first = items[gradeIndex(ids, saved, grade)];
    return first ? rememberGrade(saved, grade, first.id) : saved;
  });
  const [dangId, setDangId] = useState("");
  const [onlyWrong, setOnlyWrong] = useState(false);
  const index = gradeIndex(ids, bag, grade);
  const pool = items.flatMap((item, at) => (!dangId || dangOf(grade, item.id)?.id === dangId ? [at] : []));
  const active = pool.includes(index) ? index : pool[0] ?? 0;
  const question = items[active] ?? items[0];
  useEffect(() => { saveBag(bag); }, [bag]);
  if (!question) return <Picker missing />;
  const picked = bag.picks[gradePickKey(grade, question.id)];
  const wrongAt = pool.filter((at) => {
    const item = items[at]!;
    const choice = bag.picks[gradePickKey(grade, item.id)];
    return choice !== undefined && choice !== item.answer;
  });
  const right = pool.filter((at) => {
    const item = items[at]!;
    return bag.picks[gradePickKey(grade, item.id)] === item.answer;
  }).length;

  const setIndex = (at: number) => {
    const next = items[at];
    if (next && next.id !== question.id) setBag(rememberGrade(bag, grade, next.id));
  };
  const choose = (choice: number) => {
    setBag(answerGrade(bag, grade, question.id, choice));
  };
  const chooseDang = (id: string) => {
    setDangId(id);
    setOnlyWrong(false);
    const first = items.findIndex((item) => !id || dangOf(grade, item.id)?.id === id);
    if (first >= 0) setIndex(first);
  };
  const move = (delta: number) => {
    const nav = onlyWrong && wrongAt.length > 0 ? wrongAt : pool;
    const place = nav.indexOf(active);
    setIndex(nav[(place + delta + nav.length) % nav.length] ?? 0);
  };
  const dang = dangOf(grade, question.id);

  return (
    <PageFrame
      kicker={t(lang, grade <= 5 ? "Tiểu học" : grade <= 9 ? "THCS" : "THPT", grade <= 5 ? "Primary" : grade <= 9 ? "Lower secondary" : "Upper secondary")}
      title={t(lang, `Luyện lớp ${grade}`, `Grade ${grade} practice`)}
      lead={t(lang, `${items.length} câu có lời giải, chia theo ${dangs.length} dạng bài. Điểm lưu trên máy này.`, `${items.length} worked questions across ${dangs.length} exercise types. Your score stays on this device.`)}
    >
      <section className="stream" aria-label={t(lang, "Dạng bài", "Exercise types")}>
        <h2>{t(lang, `Dạng bài lớp ${grade}`, `Grade ${grade} exercise types`)}</h2>
        <div className="read-switch">
          <button type="button" className="text-btn" aria-pressed={dangId === ""} onClick={() => chooseDang("")}>
            {t(lang, `Tất cả (${items.length})`, `All (${items.length})`)}
          </button>
          {dangs.map((item) => {
            const count = items.filter((entry) => dangOf(grade, entry.id)?.id === item.id).length;
            if (count === 0) return null;
            return (
              <button key={item.id} type="button" className="text-btn" aria-pressed={dangId === item.id} onClick={() => chooseDang(item.id)}>
                {t(lang, item.vi, item.en)} ({count})
              </button>
            );
          })}
        </div>
      </section>
      <PracticeBar
        total={pool.length}
        right={right}
        wrong={wrongAt.length}
        index={Math.max(0, pool.indexOf(active))}
        actions={
          <>
            <button type="button" aria-pressed={onlyWrong} disabled={wrongAt.length === 0} onClick={() => { setOnlyWrong((value) => !value); if (!onlyWrong && wrongAt[0] !== undefined) setIndex(wrongAt[0]); }}>
              {t(lang, `Ôn câu sai (${wrongAt.length})`, `Review misses (${wrongAt.length})`)}
            </button>
            <A className="practice-link" href={`/kien-thuc/${grade}`}>{t(lang, `Bài học lớp ${grade}`, `Grade ${grade} lessons`)}</A>
          </>
        }
      />
      <QuestionCard
        question={question}
        picked={picked}
        dang={dang ? t(lang, dang.vi, dang.en) : undefined}
        onChoose={choose}
        footer={<CardNav onMove={move} />}
      />
    </PageFrame>
  );
}

function QuestionCard({ question, picked, dang, onChoose, footer }: { question: GradeQuestion; picked: number | undefined; dang?: string; onChoose: (choice: number) => void; footer?: ReactNode }) {
  const lang = useLang();
  // Older saved exercises used the unprefixed ID to shuffle their answer choices.
  const shuffleId = originalPracticeId(question.id);
  const text = lang === "en" && question.en ? question.en : question;
  return (
    <article className="tool-card">
      {dang ? <p className="lecture-note">{t(lang, "Dạng bài", "Exercise type")}: {dang}</p> : null}
      <h2><MathText text={text.prompt} /></h2>
      <div className="choices" role="group" aria-label={t(lang, "Các lựa chọn", "Choices")}>
        {displayOrder(shuffleId, question.choices.length).map((choiceIndex, shownAt) => {
          const choice = question.choices[choiceIndex] ?? "";
          const state = picked === undefined ? "" : choiceIndex === question.answer ? " is-right" : picked === choiceIndex ? " is-wrong" : "";
          return (
            <button key={choice} type="button" className={`choice${state}`} disabled={picked !== undefined} onClick={() => onChoose(choiceIndex)}>
              <span className="key">{String.fromCharCode(65 + shownAt)}</span>
              <span className="choice-body"><MathText text={choice} /></span>
            </button>
          );
        })}
      </div>
      {picked !== undefined ? (
        <div className="solution">
          <p><b>{picked === question.answer ? t(lang, "Đúng.", "Right.") : t(lang, "Chưa đúng.", "Not yet.")}</b></p>
          <ol className="method-steps">{text.steps.map((step) => <li key={step}><MathText text={step} /></li>)}</ol>
        </div>
      ) : null}
      {footer}
    </article>
  );
}

