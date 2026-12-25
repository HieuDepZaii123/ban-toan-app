import { matchesGradeAnswer } from "./gradeAnswer.ts";
import { gradeTitle } from "../content/grades/titlesEn.ts";
import { lessonInEnglish } from "../content/grades/en/index.ts";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { cards } from "../content/cards.ts";
import { findLesson, lessonsOf } from "../content/grades/lessons.ts";
import { GRADES, hasGrade, loadGradeBook } from "../content/grades/load.ts";
import type { GradeAsk, GradeBook, GradeDrill, GradeExample, GradeLesson } from "../content/grades/types.ts";
import { localizeGradeBook } from "../content/i18n/en.ts";
import { useGradeEn } from "../content/i18n/useEn.ts";
import { plainMath } from "../lib/plainMath.ts";
import { routePath } from "../lib/langPath.ts";
import { A } from "../lib/route.tsx";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { Speak } from "../ui/Speak.tsx";
import { useLang } from "../ui/useLang.ts";
import { Recall } from "../study/Recall.tsx";
import { lessonSolids } from "./lessonSolids.ts";
import { GradeFigure } from "./GradeFigure.tsx";
import { DangView } from "./GradeDang.tsx";
import { ThinkView } from "./GradeThink.tsx";
const PathView = lazy(() => import("./GradePath.tsx").then((mod) => ({ default: mod.PathView })));
import { LessonPicture } from "./LessonPicture.tsx";
import { SpaceFigure } from "./SpaceFigure.tsx";
import { allSpaceFigures as spaceFigures } from "../content/grades/spaceAll.ts";
import { pictures } from "../content/grades/pictures.ts";
import { GradeWidgetView } from "./GradeWidgets.tsx";
import { doneCount, markDone, readDone } from "./progress.ts";
import { gradeSimulation, titleFor } from "../simulations/catalog.ts";
import "../simulations/links.css";

const SimulationDesk = lazy(() => import("../simulations/SimulationDesk.tsx"));
const LessonSolid = lazy(() => import("../workshop/SolidBench.tsx").then(module => ({ default: module.LessonSolid })));

/**
 * The books a screen needs, loaded on demand: the grade list needs all twelve (titles and lesson counts),
 * a grade or a lesson needs only its own book. Null while loading.
 */
function useGradeBooks(grades: readonly number[]): GradeBook[] | null {
  const key = grades.join(",");
  const [loaded, setLoaded] = useState<{ key: string; books: GradeBook[] } | null>(null);
  useEffect(() => {
    let live = true;
    const wanted = key ? key.split(",").map(Number) : [];
    Promise.all(wanted.map(loadGradeBook)).then(
      (books) => { if (live) setLoaded({ key, books: books.filter((book): book is GradeBook => book !== null) }); },
      () => { if (live) setLoaded({ key, books: [] }); },
    );
    return () => { live = false; };
  }, [key]);
  return loaded?.key === key ? loaded.books : null;
}

function setPageTitle(title: string): void {
  document.title = title;
}

export function GradeDesk() {
  const lang = useLang();
  const { path, search } = useRoute();
  const parsed = parseGradePath(routePath(path));
  const sim = parsed.grade && parsed.lesson && new URLSearchParams(search).get("tab") === "mo-phong"
    ? gradeSimulation(parsed.grade, parsed.lesson) : undefined;
  const books = useGradeBooks(parsed.grade ? (hasGrade(parsed.grade) ? [parsed.grade] : []) : GRADES);
  const enDict = useGradeEn(parsed.grade !== undefined && hasGrade(parsed.grade) ? parsed.grade : null, lang);
  const rawBook = parsed.grade ? books?.[0] : undefined;
  const book = useMemo(
    () => (rawBook && enDict ? localizeGradeBook(rawBook, enDict) : rawBook),
    [rawBook, enDict],
  );
  const found = book && parsed.lesson ? findLesson(book, parsed.lesson) : undefined;
  const lesson = found?.lesson; // stable reference; `found` itself is a new object every render
  useEffect(() => {
    const gradeWord = lang === "en" ? "Grade" : "Lớp";
    if (sim && lesson) {
      setPageTitle(`${titleFor(sim, lang, search)} · ${gradeWord} ${parsed.grade}`);
      return;
    }
    setPageTitle(lesson ? `${plainMath(tr(lang, lesson))} · ${gradeWord} ${parsed.grade}` : book ? `${gradeWord} ${book.grade}` : (lang === "en" ? "Grades 1–12" : "Kiến thức lớp 1–12"));
  }, [lesson, book, parsed.grade, lang, sim, search]);

  if (!books) return <p className="lecture-note">{t(lang, "Đang mở sách…", "Opening the book…")}</p>;
  if (lang === "en" && parsed.grade !== undefined && hasGrade(parsed.grade) && !enDict) {
    return <p className="lecture-note">{t(lang, "Đang mở sách…", "Opening the book…")}</p>;
  }
  if (!parsed.grade) return <GradeHome books={books} />;
  if (!book) {
    return (
      <PageFrame kicker={t(lang, "Chương trình 2018", "2018 curriculum")} title={t(lang, "Không thấy lớp này", "This grade is missing")} lead={t(lang, "Chọn lớp để xem danh sách bài học của lớp đó.", "Choose a grade from 1 to 12.")}>
        <A href="/kien-thuc">{t(lang, "Về danh sách lớp", "Back to grades")}</A>
      </PageFrame>
    );
  }
  if (!parsed.lesson) return <GradeIndex book={book} />;
  if (parsed.lesson === "dang") return <DangView book={book} />;
  if (parsed.lesson === "tu-duy") return <ThinkView book={book} />;
  if (parsed.lesson === "lo-trinh") return <Suspense fallback={<p className="loading">…</p>}><PathView book={book} /></Suspense>;
  if (!found) {
    return (
      <PageFrame kicker={t(lang, `Lớp ${book.grade}`, `Grade ${book.grade}`)} title={t(lang, "Không thấy bài này", "This lesson is missing")} lead={t(lang, "Bài không nằm trong danh sách của lớp.", "This lesson is not in the grade list.")}>
        <A href={`/kien-thuc/${book.grade}`}>{t(lang, `Về các bài lớp ${book.grade}`, `Back to grade ${book.grade}`)}</A>
      </PageFrame>
    );
  }
  if (sim) return (
    <PageFrame kicker={t(lang, `Lớp ${book.grade}`, `Grade ${book.grade}`)} title={<MathText text={tr(lang, found.lesson)}/>}>
      <Suspense fallback={<p>{t(lang, "Đang mở mô phỏng…", "Opening simulation…")}</p>}>
        <SimulationDesk id={sim} lesson={`/kien-thuc/${book.grade}/${found.lesson.id}`}/>
      </Suspense>
    </PageFrame>
  );
  return <LessonView key={found.lesson.id} book={book} chapterId={found.chapter.id} chapterTitle={tr(lang, found.chapter)} lesson={found.lesson} />;
}

function useDone(): string[] {
  const [done, setDone] = useState<string[]>(() => readDone());
  useEffect(() => {
    const sync = () => setDone(readDone());
    window.addEventListener("grade-progress", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("grade-progress", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return done;
}

function ProgressBar({ done, total, label }: { done: number; total: number; label: string }) {
  const lang = useLang();
  const ratio = total === 0 ? 0 : done / total;
  return (
    <div className="grade-progress-wrap">
      <div className="grade-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
        <span style={{ width: `${Math.round(ratio * 100)}%` }} />
      </div>
      <p className="lecture-note">{t(lang, `${done}/${total} bài đã xong`, `${done}/${total} lessons done`)}</p>
    </div>
  );
}

function GradeHome({ books }: { books: GradeBook[] }) {
  const lang = useLang();
  const done = useDone();
  const bands = [
    { id: "tieu-hoc", title: t(lang, "Tiểu học 1–5", "Primary 1–5") },
    { id: "thcs", title: t(lang, "THCS 6–9", "Lower secondary 6–9") },
    { id: "thpt", title: t(lang, "THPT 10–12", "Upper secondary 10–12") },
  ] as const;
  return (
    <PageFrame
      kicker={t(lang, "Chương trình GDPT 2018", "2018 curriculum")}
      title={t(lang, "Kiến thức lớp 1–12", "Grades 1–12")}
      lead={t(lang, "Bài học theo chương trình giáo dục phổ thông 2018, từ lớp 1 đến lớp 12. Mỗi bài có tóm tắt, lời giải thích vì sao quy tắc đúng, lỗi hay gặp, ví dụ giải từng bước và bài tự luyện có chấm.", "Primary grades 1–5, lower secondary 6–9, upper secondary 10–12. Each lesson has a worked example and practice.")}
    >
      <p><A href="/luyen-lop">{t(lang, "Luyện nhanh lớp 1–9", "Quick practice, grades 1–9")}</A>{" · "}<A href="/luyen-thpt">{t(lang, "Luyện THPT lớp 10–12", "Upper-secondary practice, 10–12")}</A>{lang === "vi" ? <>{" · "}<a href="/en/kien-thuc" lang="en">English edition</a></> : null}</p>
      {bands.map((band) => (
        <section key={band.id} className="stream">
          <h2>{band.title}</h2>
          <div className="grade-grid">
            {books.filter((book) => book.band === band.id).map((book) => {
              const ids = lessonsOf(book).map((item) => item.lesson.id);
              const count = doneCount(book.grade, ids, done);
              return (
                <A key={book.grade} className="study-card" href={`/kien-thuc/${book.grade}`}>
                  <span>
                    <strong>{t(lang, `Lớp ${book.grade}`, `Grade ${book.grade}`)}</strong>
                    <small className="lecture-note">{gradeTitle(lang, String(book.grade), book.title)}</small>
                    <ProgressBar done={count} total={ids.length} label={t(lang, `Tiến độ lớp ${book.grade}`, `Grade ${book.grade} progress`)} />
                  </span>
                </A>
              );
            })}
          </div>
        </section>
      ))}
    </PageFrame>
  );
}

function GradeIndex({ book }: { book: GradeBook }) {
  const lang = useLang();
  const done = useDone();
  const ids = lessonsOf(book).map((item) => item.lesson.id);
  return (
    <PageFrame kicker={t(lang, "Kiến thức lớp 1–12", "Grades 1–12")} title={t(lang, `Lớp ${book.grade}`, `Grade ${book.grade}`)} lead={gradeTitle(lang, String(book.grade), book.title)}>
      <p><A href="/kien-thuc">{t(lang, "Tất cả các lớp", "All grades")}</A>{" · "}{book.grade <= 9 ? <A href={`/luyen-lop/${book.grade}`}>{t(lang, "Luyện nhanh lớp này", "Quick practice")}</A> : <A href="/luyen-thpt">{t(lang, "Luyện THPT", "Upper-secondary practice")}</A>}</p>
      <ProgressBar done={doneCount(book.grade, ids, done)} total={ids.length} label={t(lang, `Tiến độ lớp ${book.grade}`, `Grade ${book.grade} progress`)} />
      <p><A className="pay-btn" href={`/kien-thuc/${book.grade}/lo-trinh`}>{t(lang, "Lộ trình lớp này", "This grade's path")}</A></p>
      <p className="lecture-note">
        {t(lang, "Lộ trình gom bài học, thí nghiệm, dạng bài, phương pháp và bài tư duy theo từng chương. Xem riêng: ", "The path gathers lessons, labs, problem types, methods and thinking problems chapter by chapter. Or see them on their own: ")}
        <A href={`/kien-thuc/${book.grade}/dang`}>{t(lang, "dạng bài", "problem types")}</A>{" · "}
        <A href={`/kien-thuc/${book.grade}/tu-duy`}>{t(lang, "bài tư duy", "thinking problems")}</A>
      </p>
      {book.grade === 12 ? (
        <p>
          <A className="text-btn" href="/thi-thu">{t(lang, "Thi thử theo cấu trúc 2025: nhiều lựa chọn, đúng/sai, trả lời ngắn", "Mock exam in the 2025 format: multiple choice, true/false, short answer")}</A>
        </p>
      ) : null}
      {book.chapters.map((chapter) => (
        <section key={chapter.id} className="stream">
          <h2><MathText text={gradeTitle(lang, `${book.grade}/c/${chapter.id}`, chapter.title)} /></h2>
          <div className="study-list">
            {chapter.lessons.map((lesson) => {
              const ready = done.includes(`${book.grade}/${lesson.id}`);
              return (
                <A key={lesson.id} className="study-card" href={`/kien-thuc/${book.grade}/${lesson.id}`}>
                  <span>
                    <strong><MathText text={gradeTitle(lang, `${book.grade}/${lesson.id}`, lesson.title)} /></strong>
                    {lesson.topicId ? <small className="lecture-note">{topicNote(lang, lesson.topicId)}</small> : null}
                  </span>
                  {ready ? <span aria-label={t(lang, "Đã xong", "Done")}>✓</span> : null}
                </A>
              );
            })}
          </div>
        </section>
      ))}
    </PageFrame>
  );
}

function topicNote(lang: Lang, topicId: string): string {
  const topic = cards.find((card) => card.id === topicId);
  if (!topic) return "";
  return t(lang, `Có hình kéo và câu luyện trong chuyên đề ${topic.title}`, `Interactive figure and practice in the topic ${topic.titleEn}`);
}

const ModelLab = lazy(() => import("../science/ModelLab.tsx").then(({ ModelLab }) => ({ default: ModelLab })));
const gradeLabs = {
  "hoc-may-tiep-1": "forest",
  "hoc-may-tiep-2": "cnn",
  "hoc-may-tiep-3": "knn",
  "hoc-may-tiep-4": "means",
  "hoc-may-tiep-5": "matrix",
  "hoc-may-tiep-6": "cnn",
  "hoc-may-tiep-7": "rag",
  "hoc-may-tiep-8": "neural",
  "hoc-may-tiep-9": "linear",
  "hoc-may-tiep-10": "attention",
  "hoc-may-tiep-11": "attention",
  "hoc-may-tiep-12": "bayes",
  "hoc-may-1": "forest",
  "hoc-may-2": "tree",
  "hoc-may-3": "knn",
  "hoc-may-4": "means",
  "hoc-may-5": "matrix",
  "hoc-may-6": "linear",
  "hoc-may-7": "rag",
  "hoc-may-8": "linear",
  "hoc-may-9": "linear",
  "hoc-may-10": "tree",
  "hoc-may-11": "boost",
  "hoc-may-12": "tune",
} as const;

function LessonView({ book, chapterId, chapterTitle, lesson: source }: { book: GradeBook; chapterId: string; chapterTitle: string; lesson: GradeBook["chapters"][number]["lessons"][number] }) {
  const lang = useLang();
  const english = lang === "en" ? lessonInEnglish(book.grade, source) ?? source : undefined;
  const lesson = english ?? source;
  const speech = english ? "en" : "vi";
  const lab = gradeLabs[lesson.id as keyof typeof gradeLabs];
  const solid = lessonSolids[`${book.grade}/${lesson.id}`];
  const sim = gradeSimulation(book.grade, lesson.id);
  const topic = lesson.topicId ? cards.find((card) => card.id === lesson.topicId) : undefined;
  const [correct, setCorrect] = useState<boolean[]>(() => lesson.drills.map(() => false));
  useEffect(() => {
    if (correct.length === lesson.drills.length && correct.every(Boolean)) markDone(book.grade, lesson.id);
  }, [book.grade, correct, lesson.drills.length, lesson.id]);
  const allLessons = lessonsOf(book).map((item) => item.lesson);
  const at = allLessons.findIndex((item) => item.id === lesson.id);
  const nextLesson = at >= 0 ? allLessons[at + 1] : undefined;
  const score = correct.filter(Boolean).length;
  return (
    <PageFrame kicker={`${t(lang, "Lớp", "Grade")} ${book.grade} · ${gradeTitle(lang, `${book.grade}/c/${chapterId}`, chapterTitle)}`} title={gradeTitle(lang, `${book.grade}/${lesson.id}`, lesson.title)}>
      <p><A href={`/kien-thuc/${book.grade}`}>{t(lang, `Về các bài lớp ${book.grade}`, `Back to grade ${book.grade} lessons`)}</A></p>
      <Recall key={book.grade + "/" + lesson.id} path={`/kien-thuc/${book.grade}/${lesson.id}`}
        title={lesson.title} titleEn={lesson.titleEn} answer={lesson.summary} trap={lesson.pitfalls}
        example={lesson.examples[0]?.prompt} solution={lesson.examples[0]?.ket} />
      <div lang={english ? "en" : "vi"} className="lesson-body">
        <article className="tool-card">
          <h2>{t(lang, "Tóm tắt", "Summary")}</h2>
          <Speak speech={speech} text={[lesson.summary, lesson.whyTrue, lesson.pitfalls].filter(Boolean).join(". ")} />
          {lesson.dataNote ? <p className="lecture-note">{lesson.dataNote}</p> : null}
          <p><MathText text={lesson.summary} /></p>
        {sim && <A className="sim-link" href={`/kien-thuc/${book.grade}/${lesson.id}?tab=mo-phong`}>
          {t(lang, "Mô phỏng", "Simulate")} · {titleFor(sim, lang)} <span aria-hidden="true">→</span>
        </A>}
          {lesson.whyTrue ? (
            <>
              <h3>{t(lang, "Vì sao đúng", "Why it is true")}</h3>
              <p><MathText text={lesson.whyTrue} /></p>
            </>
          ) : null}
          {lesson.pitfalls ? (
            <>
              <h3>{t(lang, "Lỗi hay gặp", "Common mistakes")}</h3>
              <p><MathText text={lesson.pitfalls} /></p>
            </>
          ) : null}
          {pictures[`${book.grade}/${lesson.id}`] ? <LessonPicture spec={pictures[`${book.grade}/${lesson.id}`]!} english={Boolean(english)} /> : lesson.figure ? <GradeFigure kind={lesson.figure} /> : null}
          {spaceFigures[`${book.grade}/${lesson.id}`] ? <SpaceFigure spec={spaceFigures[`${book.grade}/${lesson.id}`]!} english={Boolean(english)} /> : null}
        {solid ? (
          <Suspense fallback={null}><LessonSolid key={lesson.id} model={solid} /></Suspense>
        ) : lesson.figure ? <GradeFigure kind={lesson.figure} lang={lang} /> : null}
          {lesson.widget ? <GradeWidgetView kind={lesson.widget} /> : null}
          {topic ? <p>{topicNote(lang, topic.id)} <A href={`/t/${topic.id}`}>{t(lang, `Mở chuyên đề ${topic.title}`, `Open the topic ${topic.titleEn}`)}</A></p> : null}
        </article>
      {lab && <Suspense fallback={null}><ModelLab key={lesson.id} lab={lab} lang={lang} /></Suspense>}
        {lesson.examples.map((example, index) => (
          <ExampleBlock key={example.prompt} example={example} index={index} lang={lang} speech={speech} />
        ))}
        <article className="tool-card">
          <h2>{t(lang, "Tự luyện", "Practice")}</h2>
          <p className="lecture-note" role="status">{t(lang, `Đã đúng ${score}/${lesson.drills.length} bài`, `${score}/${lesson.drills.length} correct`)}</p>
          {lesson.drills.map((drill, index) => (
            <DrillBlock lesson={lesson}
              key={drill.prompt}
              drill={drill}
              index={index}
              lang={lang}
              speech={speech}
              correct={correct[index] ?? false}
              onCorrect={() => setCorrect((prev) => prev.map((item, itemIndex) => itemIndex === index ? true : item))}
            />
          ))}
        </article>
      </div>
      <p className="lesson-next">
        {nextLesson ? <A className="text-btn" href={`/kien-thuc/${book.grade}/${nextLesson.id}`}><MathText text={t(lang, `Bài sau: ${nextLesson.title}`, `Next lesson: ${gradeTitle(lang, `${book.grade}/${nextLesson.id}`, nextLesson.title)}`)} /></A> : null}
        <A className="text-btn" href={book.grade <= 9 ? `/luyen-lop/${book.grade}` : "/luyen-thpt"}>{t(lang, "Luyện nhanh", "Quick practice")}</A>
      </p>
    </PageFrame>
  );
}

function ExampleBlock({ example, index, lang, speech }: { example: GradeExample; index: number; lang: Lang; speech: "vi" | "en" }) {
  const [shown, setShown] = useState(0);
  const done = shown >= example.steps.length;
  return (
    <article className="tool-card">
      <h2>{t(lang, `Ví dụ ${index + 1}`, `Example ${index + 1}`)}</h2>
      <p><MathText text={example.prompt} /></p>
      <Speak speech={speech} text={[example.prompt, ...example.steps.slice(0, shown).map((step) => `${step.claim}. ${speech === "en" ? "Why" : "Lý do"}: ${step.why}`)].join(". ")} />
      <ol className="steps" aria-live="polite">
        {example.steps.slice(0, shown).map((step) => (
          <li key={step.claim}>
            <MathText text={step.claim} />
            <span className="lecture-note step-why">{t(lang, "Lý do: ", "Why: ")}<MathText text={step.why} /></span>
          </li>
        ))}
      </ol>
      {done ? <p><b>{t(lang, "Kết luận.", "Conclusion.")}</b> <MathText text={example.ket} /></p> : (
        <button type="button" className="text-btn" onClick={() => setShown((value) => value + 1)}>
          {t(lang, `Hiện bước ${shown + 1}/${example.steps.length}`, `Show step ${shown + 1} of ${example.steps.length}`)}
        </button>
      )}
    </article>
  );
}

function DrillBlock({ drill, lesson, index, lang, speech, correct, onCorrect }: { drill: GradeDrill; lesson: GradeLesson; index: number; lang: Lang; speech: "vi" | "en"; correct: boolean; onCorrect: () => void }) {
  const [open, setOpen] = useState(false);
  const [hints, setHints] = useState(0);
  const [note, setNote] = useState("");
  const idea = lesson.summary.split(/(?<=[.!?])\s+/)[0] ?? "";
  const firstStep = lesson.examples[0]?.steps[0];
  const hintList = drill.hints?.length ? drill.hints : [
    ...(idea ? [t(lang, `Ý chính của bài: ${idea}`, `Main idea of the lesson: ${idea}`)] : []),
    ...(firstStep ? [t(lang, `Bước đầu trong ví dụ của bài: ${firstStep.claim} ${firstStep.why}`, `First step of the lesson example: ${firstStep.claim} ${firstStep.why}`)] : []),
  ];
  return (
    <div className="fitem">
      <p>
        <b>{t(lang, `Bài ${index + 1}.`, `Exercise ${index + 1}.`)}</b>{" "}
        {drill.stars ? <span role="img" aria-label={t(lang, `Độ khó ${drill.stars} trên 3`, `Difficulty ${drill.stars} of 3`)}>{"★".repeat(drill.stars)} </span> : null}
        <MathText text={drill.prompt} />
      </p>
      <Speak speech={speech} text={drill.prompt} />
      {drill.ask ? <AskForm ask={drill.ask} index={index} lang={lang} correct={correct} onCorrect={onCorrect} pitfall={lesson.pitfalls} onNote={setNote} /> : null}
      {note ? <p role="status" className={correct ? "ask-ok" : "ask-miss"}><MathText text={note} /></p> : null}
      {hintList && hints < hintList.length ? (
        <button type="button" className="text-btn" onClick={() => setHints((value) => value + 1)}>
          {t(lang, `Gợi ý ${hints + 1}`, `Hint ${hints + 1}`)}
        </button>
      ) : null}
      {hintList?.slice(0, hints).map((hint) => <p key={hint} className="lecture-note">{t(lang, "Gợi ý: ", "Hint: ")}<MathText text={hint} /></p>)}
      <button type="button" className="text-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? t(lang, "Ẩn đáp án", "Hide answer") : t(lang, "Xem đáp án", "Show answer")}
      </button>
      {open ? (
        <>
          <p><b>{t(lang, "Đáp án.", "Answer.")}</b> <MathText text={drill.answer} /></p>
          {drill.why ? <p className="lecture-note">{t(lang, "Lý do: ", "Why: ")}<MathText text={drill.why} /></p> : null}
        </>
      ) : null}
    </div>
  );
}

/** Thứ tự hiển thị cố định theo hạt giống, để đáp án đúng không luôn nằm ở vị trí đầu. */
function shownOrder(count: number, seed: string): number[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  return order;
}

function AskForm({ ask, index, lang, correct, onCorrect, onNote, pitfall }: { ask: GradeAsk; index: number; lang: Lang; correct: boolean; onCorrect: () => void; onNote: (text: string) => void; pitfall?: string | undefined }) {
  const [text, setText] = useState("");
  const [choice, setChoice] = useState(-1);
  const [marks, setMarks] = useState<(boolean | null)[]>(() => (ask.kind === "truefalse" ? ask.statements.map(() => null) : []));
  function check() {
    if (ask.kind === "truefalse") {
      if (marks.some((mark) => mark === null)) {
        onNote(t(lang, "Hãy chọn Đúng hoặc Sai cho cả bốn ý trước khi kiểm tra.", "Choose True or False for every statement before checking."));
        return;
      }
      const right = marks.filter((mark, i) => mark === ask.truth[i]).length;
      const all = right === ask.truth.length;
      const SCALE = [0, 0.1, 0.25, 0.5, 1];
      const score = ask.truth.length === 4 ? SCALE[right]! : right / ask.truth.length;
      const shown = lang === "vi" ? String(score).replace(".", ",") : String(score);
      onNote(all ? t(lang, "Đúng cả rồi, được trọn điểm.", "All correct, full marks.") : t(lang, `Đúng ${right}/${ask.truth.length} ý, tương ứng ${shown} trên 1 điểm theo thang đề thi 2025. Xem lại các ý còn lại rồi thử lại nhé.`, `${right} of ${ask.truth.length} correct, worth ${shown} out of 1 mark on the 2025 exam scale. Look at the rest again and try once more.`));
      if (all) onCorrect();
      return;
    }
    const ok = ask.kind === "choice" ? choice === ask.correct : matchesGradeAnswer(text, ask);
    onNote(ok ? t(lang, "Đúng rồi.", "Correct.") : t(lang, `Chưa đúng. Lỗi hay gặp ở bài này: ${pitfall ?? "xem gợi ý rồi thử lại nhé."}`, `Not yet. A common slip in this lesson: ${pitfall ?? "read a hint and try again."}`));
    if (ok) onCorrect();
  }
  if (ask.kind === "truefalse") {
    return (
      <fieldset className="grade-ask grade-tf">
        <legend>{t(lang, `Chọn Đúng hoặc Sai cho từng ý của bài ${index + 1}`, `Choose True or False for each statement of exercise ${index + 1}`)}</legend>
        {ask.statements.map((statement, i) => (
          <div key={statement} className="tf-row" role="group" aria-label={t(lang, `Ý ${String.fromCharCode(97 + i)}`, `Statement ${String.fromCharCode(97 + i)}`)}>
            <span className="tf-text"><b>{String.fromCharCode(97 + i)})</b> <MathText text={statement} /></span>
            {[true, false].map((value) => (
              <label key={String(value)} className="tf-pick">
                <input type="radio" name={`tf-${index}-${i}`} checked={marks[i] === value} onChange={() => setMarks((all) => all.map((mark, j) => (j === i ? value : mark)))} />
                {value ? t(lang, "Đúng", "True") : t(lang, "Sai", "False")}
              </label>
            ))}
          </div>
        ))}
        <button type="button" className="text-btn" onClick={check} disabled={correct}>{t(lang, "Kiểm tra", "Check")}</button>
      </fieldset>
    );
  }
  if (ask.kind === "choice") {
    return (
      <fieldset className="grade-ask">
        <legend>{t(lang, `Chọn một kết luận cho bài ${index + 1}`, `Choose one conclusion for exercise ${index + 1}`)}</legend>
        {shownOrder(ask.options.length, `${index}|${ask.correct}|${ask.options.length}|${ask.options.map((o) => o.length).join(",")}`).map((optionIndex) => { const option = ask.options[optionIndex] ?? ""; return (
          <label key={option}>
            <input type="radio" name={`ask-${index}`} checked={choice === optionIndex} onChange={() => setChoice(optionIndex)} />
            <MathText text={lang === "en" ? ({ "Có.": "Yes.", "Không.": "No." } as Record<string, string>)[option] ?? option : option} />
          </label>
        ); })}
        <button type="button" className="text-btn" onClick={check} disabled={correct}>{t(lang, "Kiểm tra", "Check")}</button>
      </fieldset>
    );
  }
  return (
    <form className="grade-ask" onSubmit={(event) => { event.preventDefault(); check(); }}>
      <label>
        {t(lang, `Nhập đáp số cho bài ${index + 1}`, `Type the answer to exercise ${index + 1}`)}
        {ask.kind === "reducedFraction" && t(lang, " · Nhập phân số tối giản dạng a/b.", " · Enter a fraction in lowest terms as a/b.")}
        <input inputMode={ask.kind === "reducedFraction" ? "text" : "decimal"} aria-label={t(lang, `Đáp số bài ${index + 1}`, `Answer to exercise ${index + 1}`)} value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      <button type="submit" className="text-btn" disabled={correct}>{t(lang, "Kiểm tra", "Check")}</button>
    </form>
  );
}

/** The English title when the language is English and one exists, else the Vietnamese one. */
function tr(lang: "vi" | "en", item: { title: string; titleEn?: string }): string {
  return lang === "en" && item.titleEn ? item.titleEn : item.title;
}

function parseGradePath(path: string): { grade?: number; lesson?: string } {
  if (path === "/kien-thuc") return {};
  if (!path.startsWith("/kien-thuc/")) return {};
  const [gradeText, lesson] = path.slice("/kien-thuc/".length).split("/");
  const grade = Number(gradeText);
  if (!Number.isInteger(grade)) return {};
  return { grade, lesson };
}
