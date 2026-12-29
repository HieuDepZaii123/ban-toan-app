import { useEffect, useMemo, useRef, useState } from "react";
import { loadGradeBook } from "../content/grades/load.ts";
import type { GradeBook } from "../content/grades/types.ts";
import { matchesGradeAnswer } from "../grades/gradeAnswer.ts";
import { readDone } from "../grades/progress.ts";
import {
  TEST_SPEC,
  buildTest,
  byChapter,
  chapterPlan,
  nextChapter,
  readBamLop,
  scoreAsk,
  toTen,
  toggleCovered,
  withCurrent,
  withGrade,
  withResult,
  writeBamLop,
  type BamLopState,
  type Response,
  type TestItem,
  type TestKind,
} from "../lib/bamLop.ts";
import { loadMisses, writeMisses, type MissRow } from "../lib/missBook.ts";
import { freshSeed } from "../lib/prng.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./bamLop.css";

const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

type Lang = "vi" | "en";

function kindName(lang: Lang, kind: TestKind): string {
  if (kind === "15p") return t(lang, "Kiểm tra 15 phút", "15-minute quiz");
  if (kind === "giua-ky") return t(lang, "Ôn kiểm tra giữa kỳ", "Mid-term practice test");
  return t(lang, "Ôn kiểm tra cuối kỳ", "End-of-term practice test");
}

function mark(score: number): string {
  return String(score).replace(".", ",");
}

/**
 * Bám lớp: học sinh chọn lớp và chương đang học trên trường, rồi tự học theo buổi và tự kiểm tra
 * 15 phút, giữa kỳ, cuối kỳ. Đây là những gì nhiều em tìm ở lớp học thêm, và ở đây miễn phí.
 */
export function BamLopPage() {
  const lang = useLang();
  const [state, setState] = useState<BamLopState>(readBamLop);
  const [loaded, setLoaded] = useState<{ grade: number; book: GradeBook | null; failed: boolean } | null>(null);
  const book = loaded && loaded.grade === state.grade ? loaded.book : null;
  const failed = loaded !== null && loaded.grade === state.grade && loaded.failed;
  const [test, setTest] = useState<{ kind: TestKind; items: TestItem[]; started: number } | null>(null);

  useEffect(() => {
    document.title = t(lang, "Bám lớp · Bàn Toán", "Keep up with class · Bàn Toán");
  }, [lang]);

  useEffect(() => {
    writeBamLop(state);
  }, [state]);

  useEffect(() => {
    let live = true;
    const grade = state.grade;
    if (grade === null) return;
    loadGradeBook(grade).then(
      (found) => { if (live) setLoaded({ grade, book: found, failed: found === null }); },
      () => { if (live) setLoaded({ grade, book: null, failed: true }); },
    );
    return () => { live = false; };
  }, [state.grade]);

  const start = (kind: TestKind) => {
    if (!book) return;
    const chapters = kind === "15p" ? (state.current ? [state.current] : []) : state.covered;
    const items = buildTest(book, chapters, kind, freshSeed());
    if (items.length === 0) return;
    setTest({ kind, items, started: Date.now() });
    window.scrollTo?.({ top: 0 });
  };

  if (test && book) {
    return (
      <TestRun
        key={test.started}
        lang={lang}
        book={book}
        kind={test.kind}
        items={test.items}
        onDone={(score, chapters) => setState((now) => withResult(now, { at: Date.now(), grade: book.grade, kind: test.kind, score, chapters }))}
        onClose={() => setTest(null)}
      />
    );
  }

  return (
    <PageFrame
      kicker={t(lang, "Tự học theo lớp", "Study alongside class")}
      title={t(lang, "Bám lớp", "Keep up with class")}
      lead={t(
        lang,
        "Chọn lớp và chương thầy cô đang dạy. Bàn Toán chia chương đó thành các buổi tự học, có bài kiểm tra 15 phút, ôn giữa kỳ và cuối kỳ, chấm ngay và ghi câu sai vào Sổ lỗi. Không cần tài khoản, mọi thứ lưu trên máy này.",
        "Pick your grade and the chapter your class is on. Bàn Toán splits it into self-study sessions, with a 15-minute quiz and mid-term and end-of-term practice tests, marked at once with misses saved to the Miss book. No account needed; everything stays on this device.",
      )}
    >
      <section className="tool-card bam-card" aria-labelledby="bam-grade">
        <h2 id="bam-grade">{t(lang, "1. Con đang học lớp mấy?", "1. Which grade are you in?")}</h2>
        <div className="read-switch">
          {GRADES.map((grade) => (
            <button key={grade} type="button" className="text-btn" aria-pressed={state.grade === grade} onClick={() => setState((now) => withGrade(now, grade))}>
              {t(lang, `Lớp ${grade}`, `Grade ${grade}`)}
            </button>
          ))}
        </div>
      </section>

      {state.grade !== null && failed ? <p role="alert">{t(lang, "Chưa tải được bài của lớp này. Kiểm tra mạng rồi mở lại trang.", "Could not load this grade. Check your connection and reopen the page.")}</p> : null}
      {state.grade !== null && !book && !failed ? <p>{t(lang, "Đang mở bài của lớp…", "Opening this grade…")}</p> : null}

      {book ? <Chapters lang={lang} book={book} state={state} setState={setState} /> : null}
      {book && state.current ? <Plan lang={lang} book={book} state={state} onTest={() => start("15p")} /> : null}
      {book ? <Tests lang={lang} book={book} state={state} onStart={start} /> : null}
      {state.results.length > 0 ? <History lang={lang} state={state} /> : null}

      <p className="bam-why">
        {t(lang, "Phụ huynh muốn xem con học đến đâu: ", "Parents who want to see progress: ")}
        <A href="/phu-huynh">{t(lang, "mở trang Phụ huynh", "open the Parents page")}</A>
        {t(lang, ". Thầy cô muốn giao bài cho cả lớp: ", ". Teachers who want to set work for a class: ")}
        <A href="/lop-hoc">{t(lang, "mở Giao bài", "open Assign work")}</A>.
      </p>
    </PageFrame>
  );
}

function Chapters({ lang, book, state, setState }: { lang: Lang; book: GradeBook; state: BamLopState; setState: (update: (now: BamLopState) => BamLopState) => void }) {
  return (
    <section className="tool-card bam-card" aria-labelledby="bam-chapter">
      <h2 id="bam-chapter">{t(lang, "2. Trên lớp đang học đến chương nào?", "2. Which chapter is your class on?")}</h2>
      <label className="bam-select">
        {t(lang, "Chương đang học", "Current chapter")}
        <select value={state.current ?? ""} onChange={(event) => { const id = event.target.value; if (id) setState((now) => withCurrent(now, book, id)); }}>
          <option value="">{t(lang, "Chọn chương", "Choose a chapter")}</option>
          {book.chapters.map((chapter) => (
            <option key={chapter.id} value={chapter.id}>{chapter.title.replace(/\$/g, "")}</option>
          ))}
        </select>
      </label>
      <details className="bam-covered">
        <summary>{t(lang, `Các chương đã học (${state.covered.length}/${book.chapters.length})`, `Chapters covered (${state.covered.length}/${book.chapters.length})`)}</summary>
        <p>{t(lang, "Bàn Toán coi các chương đứng trước chương đang học là đã học. Nếu thầy cô dạy khác thứ tự, bỏ chọn hoặc chọn thêm ở đây. Bài ôn giữa kỳ và cuối kỳ lấy câu từ các chương này.", "Chapters before the current one count as covered. If your teacher uses another order, adjust them here. Mid-term and end-of-term tests draw from these chapters.")}</p>
        <ul className="bam-list">
          {book.chapters.map((chapter) => (
            <li key={chapter.id}>
              <label>
                <input type="checkbox" checked={state.covered.includes(chapter.id)} onChange={() => setState((now) => toggleCovered(now, chapter.id))} />
                <MathText text={chapter.title} />
              </label>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

function Plan({ lang, book, state, onTest }: { lang: Lang; book: GradeBook; state: BamLopState; onTest: () => void }) {
  const [now] = useState(() => Date.now());
  const [done, setDone] = useState(readDone);
  useEffect(() => {
    const update = () => setDone(readDone());
    window.addEventListener("grade-progress", update);
    return () => window.removeEventListener("grade-progress", update);
  }, []);
  const chapterId = state.current ?? "";
  const steps = chapterPlan(book, chapterId, done, state.results, now);
  const chapter = book.chapters.find((item) => item.id === chapterId);
  const ahead = nextChapter(book, chapterId);
  const finished = steps.filter((step) => step.kind !== "review" && step.done).length;
  const total = steps.filter((step) => step.kind !== "review").length;
  if (!chapter) return null;
  return (
    <section className="tool-card bam-card bam-plan" aria-labelledby="bam-plan">
      <h2 id="bam-plan">{t(lang, "3. Các buổi tự học của chương này", "3. Self-study sessions for this chapter")}</h2>
      <p><b><MathText text={chapter.title} /></b>{" · "}{t(lang, `đã xong ${finished}/${total} buổi`, `${finished}/${total} sessions done`)}</p>
      <ol className="bam-steps">
        {steps.map((step, index) => {
          const n = index + 1;
          if (step.kind === "lesson") {
            return (
              <li key={step.lessonId} className={step.done ? "is-done" : ""}>
                <span className="bam-tick" role="img" aria-label={step.done ? t(lang, "Đã xong", "Done") : t(lang, "Chưa xong", "Not yet")}>{step.done ? "✓" : n}</span>
                <span>
                  {t(lang, `Buổi ${n}: `, `Session ${n}: `)}
                  <A href={`/kien-thuc/${step.grade}/${step.lessonId}`}><MathText text={step.title} /></A>
                  <small>{t(lang, ` · đọc lý thuyết, xem ví dụ, làm ${step.drills} bài tập`, ` · read, study the examples, do ${step.drills} exercises`)}</small>
                </span>
              </li>
            );
          }
          if (step.kind === "review") {
            return (
              <li key="review">
                <span className="bam-tick" aria-hidden="true">{n}</span>
                <span>{t(lang, `Buổi ${n}: `, `Session ${n}: `)}<A href="/so-loi">{t(lang, "ôn lại các câu còn sai", "go over the questions still wrong")}</A></span>
              </li>
            );
          }
          return (
            <li key="test" className={step.done ? "is-done" : ""}>
              <span className="bam-tick" role="img" aria-label={step.done ? t(lang, "Đã làm tuần này", "Done this week") : t(lang, "Chưa làm", "Not yet")}>{step.done ? "✓" : n}</span>
              <span>
                {t(lang, `Buổi ${n}: `, `Session ${n}: `)}
                <button type="button" className="text-btn" onClick={onTest}>{t(lang, "làm bài kiểm tra 15 phút của chương", "take the chapter's 15-minute quiz")}</button>
              </span>
            </li>
          );
        })}
      </ol>
      {ahead ? (
        <p className="bam-ahead">
          {t(lang, "Muốn học trước như ở lớp học thêm: ", "Want to get ahead: ")}
          {ahead.lessons[0] ? <A href={`/kien-thuc/${book.grade}/${ahead.lessons[0].id}`}><MathText text={`${ahead.title}: ${ahead.lessons[0].title}`} /></A> : <MathText text={ahead.title} />}
        </p>
      ) : null}
    </section>
  );
}

function Tests({ lang, book, state, onStart }: { lang: Lang; book: GradeBook; state: BamLopState; onStart: (kind: TestKind) => void }) {
  const covered = book.chapters.filter((chapter) => state.covered.includes(chapter.id)).length;
  return (
    <section className="tool-card bam-card" aria-labelledby="bam-tests">
      <h2 id="bam-tests">{t(lang, "4. Tự kiểm tra như trên lớp", "4. Test yourself like in class")}</h2>
      <p>{t(lang, "Mỗi lần làm là một đề mới, chấm ngay trên thang 10, xếp câu từ dễ đến khó.", "Each attempt is a new test, marked out of 10 at once, from easier to harder questions.")}</p>
      <ul className="bam-tests">
        {(["15p", "giua-ky", "cuoi-ky"] as const).map((kind) => {
          const spec = TEST_SPEC[kind];
          const ready = kind === "15p" ? state.current !== null : covered > 0;
          const scope = kind === "15p" ? t(lang, "chương đang học", "the current chapter") : t(lang, `${covered} chương đã học`, `${covered} chapters covered`);
          return (
            <li key={kind}>
              <button type="button" className="practice-link" disabled={!ready} onClick={() => onStart(kind)}>{kindName(lang, kind)}</button>
              <small>{t(lang, ` ${spec.count} câu, ${spec.minutes} phút, ${scope}`, ` ${spec.count} questions, ${spec.minutes} minutes, ${scope}`)}</small>
            </li>
          );
        })}
      </ul>
      {state.current === null ? <p className="bam-note">{t(lang, "Chọn chương đang học ở bước 2 để mở bài kiểm tra.", "Choose the current chapter in step 2 to open the tests.")}</p> : null}
    </section>
  );
}

function History({ lang, state }: { lang: Lang; state: BamLopState }) {
  const rows = [...state.results].reverse().slice(0, 8);
  return (
    <section className="tool-card bam-card" aria-labelledby="bam-history">
      <h2 id="bam-history">{t(lang, "Điểm các lần kiểm tra", "Test scores")}</h2>
      <ul className="bam-list">
        {rows.map((row) => (
          <li key={row.at}>
            {new Date(row.at).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB")}
            {" · "}{t(lang, `Lớp ${row.grade}`, `Grade ${row.grade}`)}
            {" · "}{kindName(lang, row.kind)}
            {" · "}<b>{mark(row.score)}/10</b>
          </li>
        ))}
      </ul>
    </section>
  );
}

function TestRun({ lang, book, kind, items, onDone, onClose }: { lang: Lang; book: GradeBook; kind: TestKind; items: TestItem[]; onDone: (score: number, chapters: string[]) => void; onClose: () => void }) {
  const minutes = TEST_SPEC[kind].minutes;
  const [answers, setAnswers] = useState<Record<string, Response>>({});
  const [left, setLeft] = useState(minutes * 60);
  const [submitted, setSubmitted] = useState(false);
  const parts = useMemo(
    () => items.map((item) => scoreAsk(item.drill.ask, answers[item.key], (raw) => item.drill.ask.kind === "number" || item.drill.ask.kind === "reducedFraction" ? matchesGradeAnswer(raw, item.drill.ask) : false)),
    [items, answers],
  );
  const score = toTen(parts);

  const [deadline] = useState(() => Date.now() + minutes * 60 * 1000);

  // A ref as well as state, so two timer ticks before the next render cannot hand the test in twice.
  const handedIn = useRef(false);
  const submit = () => {
    if (handedIn.current) return;
    handedIn.current = true;
    setSubmitted(true);
    onDone(score, [...new Set(items.map((item) => item.chapterId))]);
    const wrong: MissRow[] = items.flatMap((item, index) => {
      if ((parts[index] ?? 0) >= 1) return [];
      return [{
        id: `bam:${item.key}`,
        topic: t(lang, `Lớp ${book.grade} · ${item.chapterTitle}`, `Grade ${book.grade} · ${item.chapterTitle}`),
        href: `/kien-thuc/${book.grade}/${item.lessonId}`,
        prompt: item.drill.prompt,
        chosen: describe(lang, item, answers[item.key]),
        answer: item.drill.answer,
        steps: item.drill.why ? [item.drill.why] : [],
      }];
    });
    if (wrong.length > 0) {
      const ids = new Set(wrong.map((row) => row.id));
      writeMisses([...loadMisses().filter((row) => !ids.has(row.id)), ...wrong]);
    }
    window.scrollTo?.({ top: 0 });
  };

  // The timer calls the newest submit, so a test handed in when time runs out keeps every answer.
  const submitRef = useRef(submit);
  useEffect(() => {
    submitRef.current = submit;
  });
  useEffect(() => {
    if (submitted) return;
    const id = window.setInterval(() => {
      const rest = Math.max(0, Math.round((deadline - Date.now()) / 1000));
      setLeft(rest);
      if (rest === 0) submitRef.current();
    }, 1000);
    return () => window.clearInterval(id);
  }, [submitted, deadline]);

  const set = (key: string, next: Response) => setAnswers((all) => ({ ...all, [key]: { ...all[key], ...next } }));
  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;
  const answered = items.filter((item) => answers[item.key] !== undefined).length;

  return (
    <PageFrame kicker={t(lang, `Bám lớp · Lớp ${book.grade}`, `Keep up with class · Grade ${book.grade}`)} title={kindName(lang, kind)}>
      {submitted ? (
        <section className="tool-card bam-card bam-result" aria-live="polite">
          <h2>{t(lang, `Điểm: ${mark(score)}/10`, `Score: ${score}/10`)}</h2>
          <ul className="bam-list">
            {byChapter(items, parts).map((row) => (
              <li key={row.chapterId}><MathText text={row.title} />{t(lang, `: ${mark(Math.round(row.got * 100) / 100)}/${row.of} câu`, `: ${Math.round(row.got * 100) / 100}/${row.of} questions`)}</li>
            ))}
          </ul>
          <p>{parts.some((part) => part < 1) ? t(lang, "Câu chưa đúng đã được ghi vào Sổ lỗi. Xem lời giải bên dưới rồi mở lại bài học của câu đó.", "Missed questions are saved to the Miss book. Read the answers below, then reopen each question's lesson.") : t(lang, "Đúng cả. Làm tốt lắm.", "All correct. Well done.")}</p>
          <p><button type="button" className="practice-link" onClick={onClose}>{t(lang, "Về trang Bám lớp", "Back to Keep up with class")}</button>{" "}<A href="/so-loi">{t(lang, "Mở Sổ lỗi", "Open the Miss book")}</A></p>
        </section>
      ) : (
        <p className="bam-clock" role="timer" aria-live="off">
          {t(lang, `Còn ${clock}`, `${clock} left`)}{" · "}{t(lang, `đã làm ${answered}/${items.length} câu`, `${answered}/${items.length} answered`)}
        </p>
      )}
      <ol className="bam-questions">
        {items.map((item, index) => (
          <li key={item.key} className={submitted ? ((parts[index] ?? 0) >= 1 ? "is-right" : "is-wrong") : ""}>
            <p><MathText text={item.drill.prompt} /></p>
            <Ask lang={lang} item={item} index={index} value={answers[item.key]} disabled={submitted} onChange={(next) => set(item.key, next)} />
            {submitted ? (
              <div className="bam-answer">
                <p><b>{(parts[index] ?? 0) >= 1 ? t(lang, "Đúng.", "Correct.") : t(lang, "Đáp án:", "Answer:")}</b> <MathText text={item.drill.answer} /></p>
                {item.drill.why ? <p><MathText text={item.drill.why} /></p> : null}
                <p><A href={`/kien-thuc/${book.grade}/${item.lessonId}`}>{t(lang, "Mở bài học: ", "Open the lesson: ")}<MathText text={item.lessonTitle} /></A></p>
              </div>
            ) : null}
          </li>
        ))}
      </ol>
      {!submitted ? (
        <p><button type="button" className="practice-link" onClick={submit}>{t(lang, "Nộp bài", "Hand in")}</button>{" "}<button type="button" className="text-btn" onClick={onClose}>{t(lang, "Bỏ bài này", "Leave this test")}</button></p>
      ) : null}
    </PageFrame>
  );
}

function describe(lang: Lang, item: TestItem, value: Response | undefined): string {
  const ask = item.drill.ask;
  if (!value) return t(lang, "Bỏ trống", "Left blank");
  if (ask.kind === "choice") return value.choice !== undefined ? ask.options[value.choice] ?? "" : t(lang, "Bỏ trống", "Left blank");
  if (ask.kind === "truefalse") return (value.marks ?? []).map((m, i) => `${String.fromCharCode(97 + i)}) ${m === true ? t(lang, "Đúng", "True") : m === false ? t(lang, "Sai", "False") : "?"}`).join(", ");
  return value.text?.trim() || t(lang, "Bỏ trống", "Left blank");
}

function Ask({ lang, item, index, value, disabled, onChange }: { lang: Lang; item: TestItem; index: number; value: Response | undefined; disabled: boolean; onChange: (next: Response) => void }) {
  const ask = item.drill.ask;
  if (ask.kind === "choice") {
    return (
      <fieldset className="grade-ask">
        <legend>{t(lang, `Chọn đáp án câu ${index + 1}`, `Choose an answer for question ${index + 1}`)}</legend>
        {ask.options.map((option, at) => (
          <label key={option}>
            <input type="radio" name={`bam-${index}`} checked={value?.choice === at} disabled={disabled} onChange={() => onChange({ choice: at })} />
            <MathText text={option} />
          </label>
        ))}
      </fieldset>
    );
  }
  if (ask.kind === "truefalse") {
    const marks = value?.marks ?? ask.statements.map(() => null);
    return (
      <fieldset className="grade-ask grade-tf">
        <legend>{t(lang, `Chọn Đúng hoặc Sai cho từng ý của câu ${index + 1}`, `Choose True or False for each statement of question ${index + 1}`)}</legend>
        {ask.statements.map((statement, i) => (
          <div key={statement} className="tf-row" role="group" aria-label={t(lang, `Câu ${index + 1} ý ${String.fromCharCode(97 + i)}`, `Question ${index + 1} statement ${String.fromCharCode(97 + i)}`)}>
            <span className="tf-text"><b>{String.fromCharCode(97 + i)})</b> <MathText text={statement} /></span>
            {[true, false].map((truth) => (
              <label key={String(truth)} className="tf-pick">
                <input type="radio" name={`bam-${index}-${i}`} checked={marks[i] === truth} disabled={disabled} onChange={() => onChange({ marks: marks.map((m, j) => (j === i ? truth : m)) })} />
                {truth ? t(lang, "Đúng", "True") : t(lang, "Sai", "False")}
              </label>
            ))}
          </div>
        ))}
      </fieldset>
    );
  }
  return (
    <label className="grade-ask bam-input">
      {ask.kind === "reducedFraction" ? t(lang, `Đáp số câu ${index + 1} (phân số tối giản a/b)`, `Answer to question ${index + 1} (reduced fraction a/b)`) : t(lang, `Đáp số câu ${index + 1}`, `Answer to question ${index + 1}`)}
      <input type="text" inputMode="decimal" autoComplete="off" value={value?.text ?? ""} disabled={disabled} onChange={(event) => onChange({ text: event.target.value })} />
    </label>
  );
}
