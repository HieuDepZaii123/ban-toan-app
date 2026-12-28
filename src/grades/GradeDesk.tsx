import { pictures } from "../content/grades/pictures.ts";
import { LessonPicture } from "./LessonPicture.tsx";
import { DangView } from "./GradeDang.tsx";
import { ChapterInsight } from "./ChapterInsight.tsx";
import { Speak } from "../ui/Speak.tsx";
import { ThinkView } from "./GradeThink.tsx";
import { matchesGradeAnswer } from "./gradeAnswer.ts";
import { applicationFor } from "../content/grades/applications.ts";
import { realWorldFor } from "../content/grades/realWorld.ts";
import { RealWorldCard } from "../ui/RealWorldCard.tsx";
import { Everyday } from "../content/i18n/Everyday.tsx";
import { useReading } from "../content/i18n/useReading.ts";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { cards } from "../content/cards.ts";
import { findLesson, lessonsOf } from "../content/grades/lessons.ts";
import { GRADES, hasGrade, loadGradeBook } from "../content/grades/load.ts";
import type { GradeAsk, GradeBook, GradeDrill, GradeExample, GradeLesson } from "../content/grades/types.ts";
import { localizeGradeBook } from "../content/i18n/en.ts";
import { useGradeEn } from "../content/i18n/useEn.ts";
import { routePath } from "../lib/langPath.ts";
import { A } from "../lib/route.tsx";
import { uiText as t, useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { useRoute } from "../lib/useRoute.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { Recall } from "../study/Recall.tsx";
import { lessonSolids } from "./lessonSolids.ts";
import { SpaceFigure } from "./SpaceFigure.tsx";
import { allSpaceFigures } from "../content/grades/spaceAll.ts";
import { GradeFigure } from "./GradeFigure.tsx";
import { ApplicationFigure } from "./illustrations/ApplicationFigure.tsx";
import { GradeWidgetView } from "./GradeWidgets.tsx";
import { doneCount, markDone, readDone } from "./progress.ts";
import { gradeSimulation, titleFor } from "../simulations/catalog.ts";
import "../simulations/links.css";

const PathView = lazy(() => import("./GradePath.tsx").then((mod) => ({ default: mod.PathView })));
const SimulationDesk = lazy(() => import("../simulations/SimulationDesk.tsx"));
const LessonSolid = lazy(() => import("../workshop/SolidBench.tsx").then(module => ({ default: module.LessonSolid })));

/**
 * The books a screen needs, loaded on demand: the grade list needs all twelve (titles and lesson counts),
 * a grade or a lesson needs only its own book. Null while loading.
 */
function useGradeBooks(grades: readonly number[]): GradeBook[] | null {
  const key = grades.join(",");
  const [loaded, setLoaded] = useState<{ key: string; books: GradeBook[] } | { key: string; error: unknown } | null>(null);
  useEffect(() => {
    let live = true;
    const wanted = key ? key.split(",").map(Number) : [];
    Promise.all(wanted.map(loadGradeBook)).then(
      (books) => { if (live) setLoaded({ key, books: books.filter((book): book is GradeBook => book !== null) }); },
      (error: unknown) => { if (live) setLoaded({ key, error }); },
    );
    return () => { live = false; };
  }, [key]);
  if (loaded?.key !== key) return null;
  // Let the app's offline recovery boundary handle a missing chunk.
  if ("error" in loaded) throw loaded.error;
  return loaded.books;
}

function setPageTitle(title: string): void {
  document.title = title;
}

export function GradeDesk() {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  const { path, search } = useRoute();
  const parsed = parseGradePath(routePath(path));
  const sim = parsed.grade && parsed.lesson && new URLSearchParams(search).get("tab") === "mo-phong"
    ? gradeSimulation(parsed.grade, parsed.lesson) : undefined;
  const books = useGradeBooks(parsed.grade ? (hasGrade(parsed.grade) ? [parsed.grade] : []) : GRADES);
  const english = useGradeEn(parsed.grade !== undefined && hasGrade(parsed.grade) ? parsed.grade : null, lang);
  const reading = useReading(parsed.grade ? `grade-${parsed.grade}` : "", english);
  const enDict = reading.dict;
  const [edition, setEdition] = useState<typeof import("../content/grades/en/index.ts") | null>();
  useEffect(() => {
    if (ui !== "en" || !parsed.grade || edition !== undefined) return;
    let live = true;
    void import("../content/grades/en/index.ts").then(module => {
      if (live) setEdition(module);
    }).catch(() => {
      // The per-grade dictionary may still be available when offline.
      if (live) setEdition(null);
    });
    return () => { live = false; };
  }, [ui, parsed.grade, edition]);
  const rawBook = parsed.grade ? books?.[0] : undefined;
  const book = useMemo(
    () => {
      if (!rawBook || !enDict) return rawBook;
      const translated = localizeGradeBook(rawBook, enDict);
      if (ui !== "en" || !edition) return translated;
      return { ...translated, chapters: translated.chapters.map(ch => ({
        ...ch, lessons: ch.lessons.map(lesson => edition.lessonInEnglish(translated.grade, lesson) ?? lesson),
      })) };
    },
    [rawBook, enDict, ui, edition],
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

  if (!books) return <p className="lecture-note">{t(ui, "Đang mở sách…", "Opening the book…")}</p>;
  if (lang === "en" && parsed.grade !== undefined && hasGrade(parsed.grade) && (!enDict || (ui === "en" && edition === undefined))) {
    return <p className="lecture-note">{t(ui, "Đang mở sách…", "Opening the book…")}</p>;
  }
  if (!parsed.grade) return <GradeHome books={books} />;
  if (!book) {
    return (
      <PageFrame kicker={t(ui, "Chương trình 2018", "2018 curriculum")} title={t(ui, "Không thấy lớp này", "This grade is missing")} lead={t(ui, "Chọn một lớp từ 1 đến 12.", "Choose a grade from 1 to 12.")}>
        <A href="/kien-thuc">{t(ui, "Về danh sách lớp", "Back to grades")}</A>
      </PageFrame>
    );
  }
  if (!parsed.lesson) return <GradeIndex book={book} />;
  if (parsed.lesson === "lo-trinh") return <Suspense fallback={null}><PathView book={book} /></Suspense>;
  if (parsed.lesson === "tu-duy") return <ThinkView book={book} />;
  if (parsed.lesson === "dang") return <DangView book={book} />;
  if (!found) {
    return (
      <PageFrame kicker={t(ui, `Lớp ${book.grade}`, `Grade ${book.grade}`)} title={t(ui, "Không thấy bài này", "This lesson is missing")} lead={t(ui, "Bài không nằm trong danh sách của lớp.", "This lesson is not in the grade list.")}>
        <A href={`/kien-thuc/${book.grade}`}>{t(ui, `Về các bài lớp ${book.grade}`, `Back to grade ${book.grade}`)}</A>
      </PageFrame>
    );
  }
  if (sim) return (
    <PageFrame kicker={t(ui, `Lớp ${book.grade}`, `Grade ${book.grade}`)} title={<MathText text={tr(lang, found.lesson)}/>}>
      <Suspense fallback={<p>{t(ui, "Đang mở mô phỏng…", "Opening simulation…")}</p>}>
        <SimulationDesk id={sim} lesson={`/kien-thuc/${book.grade}/${found.lesson.id}`}/>
      </Suspense>
    </PageFrame>
  );
  return <LessonView reading={reading} key={found.lesson.id} book={book} chapterId={found.chapter.id} chapterTitle={tr(lang, found.chapter)} lesson={found.lesson} />;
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
  const ui = useInterfaceLanguage();
  const ratio = total === 0 ? 0 : done / total;
  return (
    <div className="grade-progress-wrap">
      <div className="grade-progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}>
        <span style={{ width: `${Math.round(ratio * 100)}%` }} />
      </div>
      <p className="lecture-note">{t(ui, `${done}/${total} bài đã xong`, `${done}/${total} lessons done`)}</p>
    </div>
  );
}

function GradeHome({ books }: { books: GradeBook[] }) {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  const done = useDone();
  const bands = [
    { id: "tieu-hoc", title: t(ui, "Tiểu học 1–5", "Primary 1–5") },
    { id: "thcs", title: t(ui, "THCS 6–9", "Lower secondary 6–9") },
    { id: "thpt", title: t(ui, "THPT 10–12", "Upper secondary 10–12") },
  ] as const;
  return (
    <PageFrame
      kicker={t(ui, "Chương trình GDPT 2018", "2018 curriculum")}
      title={t(ui, "Kiến thức lớp 1–12", "Grades 1–12")}
      lead={t(ui, "Tiểu học lớp 1–5, THCS lớp 6–9, THPT lớp 10–12. Mỗi bài có ví dụ tính được và bài luyện.", "Primary grades 1–5, lower secondary 6–9, upper secondary 10–12. Each lesson has a worked example and practice.")}
    >
      <p><A href="/luyen-lop">{t(ui, "Luyện nhanh lớp 1–9", "Quick practice, grades 1–9")}</A>{" · "}<A href="/luyen-thpt">{t(ui, "Luyện THPT lớp 10–12", "Upper-secondary practice, 10–12")}</A>{lang === "vi" ? <>{" · "}<a href="/en/kien-thuc" lang="en">English edition</a></> : null}</p>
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
                    <strong>{t(ui, `Lớp ${book.grade}`, `Grade ${book.grade}`)}</strong>
                    <small className="lecture-note">{tr(lang, book)}</small>
                    <ProgressBar done={count} total={ids.length} label={t(ui, `Tiến độ lớp ${book.grade}`, `Grade ${book.grade} progress`)} />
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
  const ui = useInterfaceLanguage();
  const done = useDone();
  const lessons = lessonsOf(book).map(item => item.lesson);
  const ids = lessons.map(lesson => lesson.id);
  const next = lessons.find(lesson => !done.includes(`${book.grade}/${lesson.id}`));
  const count = doneCount(book.grade, ids, done);
  return (
    <PageFrame kicker={t(ui, "Kiến thức lớp 1–12", "Grades 1–12")} title={t(ui, `Lớp ${book.grade}`, `Grade ${book.grade}`)} lead={tr(lang, book)}>
      <p><A href="/kien-thuc">{t(ui, "Tất cả các lớp", "All grades")}</A>{" · "}{book.grade <= 9 ? <A href={`/luyen-lop/${book.grade}`}>{t(ui, "Luyện nhanh lớp này", "Quick practice")}</A> : <A href="/luyen-thpt">{t(ui, "Luyện THPT", "Upper-secondary practice")}</A>}{" · "}<A href={`/kien-thuc/${book.grade}/tu-duy`}>{t(ui, "Bài tư duy", "Thinking problems")}</A>{" · "}<A href={`/kien-thuc/${book.grade}/dang`}>{t(ui, "Dạng bài và phương pháp", "Problem types and methods")}</A>{lang === "vi" ? <>{" · "}<a href={`/en/kien-thuc/${book.grade}`} lang="en">English edition</a></> : null}</p>
      <p><A className="pay-btn" href={`/kien-thuc/${book.grade}/lo-trinh`}>{t(ui, "Lộ trình lớp này", "This grade’s learning path")}</A></p>
      <ProgressBar done={count} total={ids.length} label={t(ui, `Tiến độ lớp ${book.grade}`, `Grade ${book.grade} progress`)} />
      {next ? (
        <A className="grade-continue" href={`/kien-thuc/${book.grade}/${next.id}`}>
          <span>{count ? t(ui, "Học tiếp", "Continue studying") : t(ui, "Bắt đầu học", "Start studying")}</span>
          <strong><MathText text={tr(lang, next)} /></strong>
          <span aria-hidden="true">→</span>
        </A>
      ) : <p className="grade-complete">{t(ui, "Đã hoàn thành tất cả bài học trong lớp.", "All lessons in this grade are complete.")}</p>}
      {book.chapters.map((chapter) => (
        <section key={chapter.id} className="stream">
          <h2><MathText text={tr(lang, chapter)} /></h2>
          <p><A href={`/nghien-cuu?lop=${book.grade}&muc=c-${chapter.id}`}>{t(ui, "Dự án nghiên cứu của chương", "Chapter research project")}</A></p>
          <ChapterInsight book={book} chapterId={chapter.id} />
          <div className="study-list">
            {chapter.lessons.map((lesson) => {
              const ready = done.includes(`${book.grade}/${lesson.id}`);
              return (
                <A key={lesson.id} className="study-card" href={`/kien-thuc/${book.grade}/${lesson.id}`}>
                  <span>
                    <strong><MathText text={tr(lang, lesson)} /></strong>
                    {lesson.topicId ? <small className="lecture-note">{t(ui, "Nối sang chuyên đề đã có", "Links to an existing topic")}</small> : null}
                  </span>
                  {ready ? <span aria-label={t(ui, "Đã xong", "Done")}>✓</span> : null}
                </A>
              );
            })}
          </div>
        </section>
      ))}
    </PageFrame>
  );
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

function LessonView({ book, chapterId, chapterTitle, lesson, reading }: { chapterId: string; reading: ReturnType<typeof useReading>; book: GradeBook; chapterTitle: string; lesson: GradeBook["chapters"][number]["lessons"][number] }) {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  const lab = gradeLabs[lesson.id as keyof typeof gradeLabs];
  const solid = lessonSolids[`${book.grade}/${lesson.id}`];
  const sim = gradeSimulation(book.grade, lesson.id);
  const topic = lesson.topicId ? cards.find((card) => card.id === lesson.topicId) : undefined;
  const [finished, setFinished] = useState<boolean[]>(() => lesson.drills.map(() => false));
  const [saved, setSaved] = useState<boolean | null>(null);
  const graded = lesson.drills.filter(drill => drill.ask).length;
  const reviewed = lesson.drills.length - graded;
  const right = lesson.drills.filter((drill, index) => drill.ask && finished[index]).length;
  const checked = finished.filter(Boolean).length - right;
  const ordered = lessonsOf(book);
  const position = ordered.findIndex(item => item.lesson.id === lesson.id);
  const previous = ordered[position - 1]?.lesson;
  const next = ordered[position + 1]?.lesson;
  const [applied, setApplied] = useState(false);
  const application = ui === "vi" ? applicationFor(book.grade, lesson.id) : undefined;
  const realWorld = ui === "vi" ? realWorldFor(book.grade, lesson.id) : undefined;
  function finishDrill(index: number) {
    if (finished[index]) return;
    const updated = finished.map((done, i) => done || i === index);
    setFinished(updated);
    if (updated.every(Boolean)) setSaved(markDone(book.grade, lesson.id));
  }
  return (
    <PageFrame kicker={<MathText text={`${t(ui, `Lớp ${book.grade}`, `Grade ${book.grade}`)} · ${chapterTitle}`} />} title={<MathText text={tr(lang, lesson)} />}>
      <p><A href={`/kien-thuc/${book.grade}`}>{t(ui, `Về các bài lớp ${book.grade}`, `Back to grade ${book.grade} lessons`)}</A>{lang === "vi" ? <>{" · "}<a href={`/en/kien-thuc/${book.grade}/${lesson.id}`} lang="en">English edition</a></> : null}</p>
      <Everyday id={lesson.id} reading={reading} />
      <Recall key={book.grade + "/" + lesson.id} path={`/kien-thuc/${book.grade}/${lesson.id}`}
        title={lesson.title} titleEn={lesson.titleEn} answer={lesson.summary} trap={lesson.pitfalls}
        example={lesson.examples[0]?.prompt} solution={lesson.examples[0]?.ket} />
      <article className="tool-card">
        <h2>{t(ui, "Tóm tắt", "Summary")}</h2>
        <Speak speech={lang === "en" ? "en" : "vi"} text={[lesson.summary, lesson.whyTrue, lesson.pitfalls].filter(Boolean).join(". ")} />
        {lesson.dataNote ? <p className="lecture-note">{lesson.dataNote}</p> : null}
        <p><MathText text={lesson.summary} /></p>
        {sim && <A className="sim-link" href={`/kien-thuc/${book.grade}/${lesson.id}?tab=mo-phong`}>
          {t(ui, "Mô phỏng", "Simulate")} · {titleFor(sim, lang)} <span aria-hidden="true">→</span>
        </A>}
        {lesson.whyTrue ? (
          <>
            <h3>{t(ui, "Vì sao đúng", "Why it works")}</h3>
            <p><MathText text={lesson.whyTrue} /></p>
          </>
        ) : null}
        {lesson.pitfalls ? (
          <>
            <h3>{t(ui, "Lỗi hay gặp", "Common mistake")}</h3>
            <p><MathText text={lesson.pitfalls} /></p>
          </>
        ) : null}
        {solid ? (
          <Suspense fallback={null}><LessonSolid key={lesson.id} model={solid} /></Suspense>
        ) : lesson.figure ? <GradeFigure kind={lesson.figure} lang={lang} /> : null}
        {pictures[`${book.grade}/${lesson.id}`] ? <LessonPicture spec={pictures[`${book.grade}/${lesson.id}`]!} english={lang === "en"} /> : null}
        {allSpaceFigures[`${book.grade}/${lesson.id}`] ? <SpaceFigure spec={allSpaceFigures[`${book.grade}/${lesson.id}`]!} english={lang === "en"} /> : null}
        {lesson.widget ? <GradeWidgetView kind={lesson.widget} lang={lang} /> : null}
        {topic ? <p><A href={`/t/${topic.id}`}>{t(ui, `Mở chuyên đề ${topic.title}`, `Open the topic: ${topic.titleEn}`)}</A></p> : null}
      </article>
      {realWorld && <RealWorldCard example={realWorld} id="thuc-te"
        more={application ? { href: "#van-dung", label: "Tự làm một bài vận dụng khác" } : undefined} />}
      {lab && <Suspense fallback={null}><ModelLab key={lesson.id} lab={lab} lang={lang} /></Suspense>}
      {lesson.examples.map((example, index) => (
        <ExampleBlock key={example.prompt} example={example} index={index} />
      ))}
      <ChapterInsight book={book} chapterId={chapterId} lessonId={lesson.id} comparing={reading.comparing} />
      <article className="tool-card">
        <h2>{t(ui, "Tự luyện", "Practice")}</h2>
        <div className="grade-tally" aria-live="polite">
          {graded > 0 && <span>{t(ui, "Chấm đúng", "Marked correct")} <strong>{right}/{graded}</strong></span>}
          {reviewed > 0 && <span>{t(ui, "Đã tự đối chiếu", "Self-reviewed")} <strong>{checked}/{reviewed}</strong></span>}
        </div>
        {lesson.drills.map((drill, index) => (
          <DrillBlock
            key={drill.prompt}
            lesson={lesson}
            drill={drill}
            index={index}
            correct={finished[index] ?? false}
            onCorrect={() => finishDrill(index)}
          />
        ))}
        {saved !== null && <p className="grade-complete" role="status">
          {saved ? t(ui, "Đã hoàn thành và lưu tiến độ bài học.", "Lesson complete. Progress saved.")
            : t(ui, "Đã hoàn thành. Trình duyệt chỉ giữ tiến độ trong lần mở này.", "Lesson complete. Progress is available only for this visit.")}
        </p>}
      </article>
      {application && <article className="tool-card" id="van-dung">
        <h2>Bài tập vận dụng</h2>
        <p className="lecture-note">Nhập kết quả bằng số, không kèm đơn vị. Bài này không tính vào điểm tự luyện.</p>
        <DrillBlock drill={application} lesson={lesson} index={lesson.drills.length} correct={applied} onCorrect={() => setApplied(true)}
          illustration={book.grade + "/" + lesson.id} />
      </article>}
      <nav className="grade-nav" aria-label={t(ui, "Chuyển bài", "Lesson navigation")}>
        {previous && <A href={`/kien-thuc/${book.grade}/${previous.id}`}>
          <span>← {t(ui, "Bài trước", "Previous lesson")}</span>
          <strong><MathText text={tr(lang, previous)} /></strong>
        </A>}
        {next ? <A href={`/kien-thuc/${book.grade}/${next.id}`}>
          <span>{t(ui, "Bài tiếp theo", "Next lesson")} →</span>
          <strong><MathText text={tr(lang, next)} /></strong>
        </A> : <A href={`/kien-thuc/${book.grade}`}>{t(ui, `Về các bài lớp ${book.grade}`, `Back to grade ${book.grade} lessons`)}</A>}
      </nav>
    </PageFrame>
  );
}

function ExampleBlock({ example, index }: { example: GradeExample; index: number }) {
  const ui = useInterfaceLanguage();
  const speech = useLang() === "en" ? "en" : "vi";
  const [shown, setShown] = useState(0);
  const done = shown >= example.steps.length;
  return (
    <article className="tool-card">
      <h2>{t(ui, `Ví dụ ${index + 1}`, `Example ${index + 1}`)}</h2>
      <Speak speech={speech} text={[example.prompt, ...example.steps.slice(0, shown).map((step) => `${step.claim}. ${speech === "en" ? "Why" : "Lý do"}: ${step.why}`)].join(". ")} />
      <p><MathText text={example.prompt} /></p>
      <ol className="steps">
        {example.steps.slice(0, shown).map((step) => (
          <li key={step.claim}>
            <MathText text={step.claim} />
            <span className="lecture-note"> {t(ui, "Lý do:", "Why:")} <MathText text={step.why} /></span>
          </li>
        ))}
      </ol>
      {done ? <p><b>{t(ui, "Kết luận.", "Conclusion.")}</b> <MathText text={example.ket} /></p> : (
        <button type="button" className="text-btn" aria-expanded={false} onClick={() => setShown((value) => value + 1)}>
          {t(ui, `Hiện bước ${shown + 1}`, `Show step ${shown + 1}`)}
        </button>
      )}
    </article>
  );
}

function DrillBlock({ drill, lesson, index, correct, onCorrect, illustration }: { drill: GradeDrill; lesson: GradeLesson; index: number; correct: boolean; onCorrect: () => void; illustration?: string }) {
  const ui = useInterfaceLanguage();
  const speech = useLang() === "en" ? "en" : "vi";
  const [open, setOpen] = useState(false);
  const [hints, setHints] = useState(0);
  const [note, setNote] = useState("");
  // Bài không có gợi ý viết sẵn thì gợi ý hai bậc lấy từ chính bài học: ý chính, rồi bước đầu của ví dụ.
  const idea = lesson.summary.split(/(?<=[.!?])\s+/)[0] ?? "";
  const firstStep = lesson.examples[0]?.steps[0];
  const hintList = drill.hints?.length ? drill.hints : [
    ...(idea ? [t(ui, `Ý chính của bài: ${idea}`, `Main idea of the lesson: ${idea}`)] : []),
    ...(firstStep ? [t(ui, `Bước đầu trong ví dụ của bài: ${firstStep.claim} ${firstStep.why}`, `First step of the lesson example: ${firstStep.claim} ${firstStep.why}`)] : []),
  ];
  return (
    <div className="fitem">
      <p>
        <b>{t(ui, `Bài ${index + 1}.`, `Exercise ${index + 1}.`)}</b> {drill.stars ? <span aria-label={t(ui, `Độ khó ${drill.stars} trên 3`, `Difficulty ${drill.stars} of 3`)}>{"★".repeat(drill.stars)} </span> : null}
        <MathText text={drill.prompt} />
      </p>
      <Speak speech={speech} text={drill.prompt} />
      {illustration && <ApplicationFigure lesson={illustration} />}
      {drill.ask ? <AskForm ask={drill.ask} index={index} correct={correct} onCorrect={onCorrect} pitfall={lesson.pitfalls} onNote={setNote} /> :
        <p className="lecture-note">{correct ? t(ui, "Đã tự đối chiếu", "Self-reviewed")
          : t(ui, "Thử giải rồi mở đáp án để tự đối chiếu.", "Try it first, then reveal the answer to check your work.")}</p>}
      {note ? <p role="status"><MathText text={note} /></p> : null}
      {hints < hintList.length ? (
        <button type="button" className="text-btn" aria-expanded={hints > 0} onClick={() => setHints((value) => value + 1)}>
          {t(ui, `Gợi ý ${hints + 1}`, `Hint ${hints + 1}`)}
        </button>
      ) : null}
      {hintList.slice(0, hints).map((hint) => <p key={hint} className="lecture-note">{t(ui, "Gợi ý:", "Hint:")} <MathText text={hint} /></p>)}
      <button type="button" className="text-btn" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? t(ui, "Ẩn đáp án", "Hide the answer") : t(ui, "Xem đáp án", "Show the answer")}
      </button>
      {open ? (
        <>
          <p><b>{t(ui, "Đáp án.", "Answer.")}</b> <MathText text={drill.answer} /></p>
          {drill.why ? <p className="lecture-note">{t(ui, "Lý do:", "Why:")} <MathText text={drill.why} /></p> : null}
          {!drill.ask && !correct && <button type="button" className="text-btn" onClick={onCorrect}>
            {t(ui, "Tôi đã đối chiếu lời giải", "I checked my work")}
          </button>}
        </>
      ) : null}
    </div>
  );
}

function AskForm({ ask, index, correct, onCorrect, onNote, pitfall }: { ask: GradeAsk; index: number; correct: boolean; onCorrect: () => void; onNote: (text: string) => void; pitfall?: string | undefined }) {
  const ui = useInterfaceLanguage();
  const [text, setText] = useState("");
  const [choice, setChoice] = useState(-1);
  const [marks, setMarks] = useState<(boolean | null)[]>(() => (ask.kind === "truefalse" ? ask.statements.map(() => null) : []));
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
      if (all) onCorrect();
      return;
    }
    const ok = ask.kind === "choice" ? choice === ask.correct : matchesGradeAnswer(text, ask);
    onNote(ok ? t(ui, "Đúng.", "Correct.") : pitfall
      ? t(ui, `Chưa đúng. Lỗi hay gặp ở bài này: ${pitfall}`, `Not quite. A common slip in this lesson: ${pitfall}`)
      : t(ui, "Chưa đúng. Hãy thử lại.", "Not quite. Try again."));
    if (ok) onCorrect();
  }
  if (ask.kind === "truefalse") {
    return (
      <fieldset className="grade-ask grade-tf">
        <legend>{t(ui, `Chọn Đúng hoặc Sai cho từng ý của bài ${index + 1}`, `Choose True or False for each statement of exercise ${index + 1}`)}</legend>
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
        <legend>{t(ui, `Chọn một kết luận cho bài ${index + 1}`, `Choose a conclusion for exercise ${index + 1}`)}</legend>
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
        {t(ui, `Nhập đáp số cho bài ${index + 1}`, `Enter the answer to exercise ${index + 1}`)}
        <input inputMode={ask.kind === "reducedFraction" || ask.value < 0 || !Number.isInteger(ask.value) ? "text" : "decimal"} aria-label={t(ui, `Đáp số bài ${index + 1}`, `Answer to exercise ${index + 1}`)} value={text} readOnly={correct} onChange={(event) => { setText(event.target.value); onNote(""); }} />
      </label>
      <button type="submit" className="text-btn" disabled={correct}>{t(ui, "Kiểm tra", "Check")}</button>
    </form>
  );
}

/** The English title when the language is English and one exists, else the Vietnamese one. */
function tr(lang: "vi" | "en", item: { title: string; titleEn?: string }): string {
  return lang === "en" && item.titleEn ? item.titleEn : item.title;
}

/** A title for the browser tab, where formulas cannot render: "$y=ax^2$" becomes "y=ax^2". */
function plainMath(text: string): string {
  return text.replace(/\$([^$]*)\$/g, "$1").replace(/\\circ/g, "°").replace(/\^°/g, "°");
}



function parseGradePath(path: string): { grade?: number; lesson?: string } {
  if (path === "/kien-thuc") return {};
  if (!path.startsWith("/kien-thuc/")) return {};
  const [gradeText, lesson] = path.slice("/kien-thuc/".length).split("/");
  const grade = Number(gradeText);
  if (!Number.isInteger(grade)) return {};
  return { grade, lesson };
}
