import { useEffect, useState } from "react";
import { A } from "../lib/route.tsx";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { CURRICULA, UI, findCurriculum, findLesson, isRight, readAnswer } from "./curricula.ts";
import type { Curriculum, Exercise, Lesson } from "./types.ts";
import "./intl.css";

/** Bài đã giải đúng, lưu trên máy này. */
const KEY = "ban-toan-quoc-te";
function readSolved(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string").slice(0, 1000) : [];
  } catch {
    return [];
  }
}
function saveSolved(ids: string[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {
    // Bộ nhớ bị chặn: vẫn học được, chỉ không nhớ.
  }
}

/** Chữ của trang mục lục, theo ngôn ngữ giao diện người đọc chọn. */
const HUB = {
  vi: {
    kicker: "Toán thế giới", title: "Toán theo chương trình các nước",
    lead: "Bài học và bài tập bám theo chương trình phổ thông chính thức của Pháp, Nhật, Mỹ, Anh và Úc, viết thẳng bằng tiếng Pháp, tiếng Nhật và tiếng Anh. Hợp để học toán bằng ngoại ngữ hoặc chuẩn bị du học.",
    count: (l: number, e: number) => `${l} bài, ${e} bài tập`, open: "Mở chương trình", doc: "Toán theo chương trình các nước · Bàn Toán",
  },
  en: {
    kicker: "Maths around the world", title: "Maths from other countries' curricula",
    lead: "Lessons and exercises that follow the official school curricula of France, Japan, the United States, England and Australia, written in French, Japanese and English.",
    count: (l: number, e: number) => `${l} lessons, ${e} exercises`, open: "Open", doc: "Maths from other curricula · Bàn Toán",
  },
  fr: {
    kicker: "Les maths dans le monde", title: "Les mathématiques selon les programmes d’autres pays",
    lead: "Des leçons et des exercices qui suivent les programmes officiels de la France, du Japon, des États-Unis, de l’Angleterre et de l’Australie, rédigés en français, en japonais et en anglais.",
    count: (l: number, e: number) => `${l} leçons, ${e} exercices`, open: "Ouvrir", doc: "Programmes d’autres pays · Bàn Toán",
  },
  ja: {
    kicker: "世界の数学", title: "各国のカリキュラムで学ぶ数学",
    lead: "フランス、日本、アメリカ、イギリス（イングランド）、オーストラリアの公式カリキュラムに沿った単元と練習問題。フランス語、日本語、英語で書かれています。",
    count: (l: number, e: number) => `${l} 単元、${e} 問`, open: "開く", doc: "各国のカリキュラム · Bàn Toán",
  },
};

const exerciseCount = (c: Curriculum) => c.lessons.reduce((n, lesson) => n + lesson.exercises.length, 0);

export function IntlPage({ path }: { path: string }) {
  const [, , curriculumId, lessonId] = path.split("/");
  const curriculum = findCurriculum(curriculumId);
  if (!curriculumId || !curriculum) return <Hub />;
  if (!lessonId) return <CurriculumView curriculum={curriculum} />;
  const lesson = findLesson(curriculum, lessonId);
  return lesson ? <LessonView curriculum={curriculum} lesson={lesson} /> : <Missing curriculum={curriculum} />;
}

function Hub() {
  const language = useInterfaceLanguage();
  const text = HUB[language];
  useEffect(() => {
    document.title = text.doc;
  }, [text]);
  return (
    <PageFrame kicker={text.kicker} title={text.title} lead={text.lead}>
      <ul className="intl-grid">
        {CURRICULA.map((c) => (
          <li key={c.id} lang={c.lang} className="intl-card">
            <A href={`/quoc-te/${c.id}`}>
              <span className="intl-country">{c.country.native}</span>
              <strong>{c.name}</strong>
            </A>
            <p>{c.levels.map((level) => level.name).join(" · ")}</p>
            <p className="intl-count" lang={language}>{text.count(c.lessons.length, exerciseCount(c))}</p>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}

function CurriculumView({ curriculum: c }: { curriculum: Curriculum }) {
  const ui = UI[c.lang];
  useEffect(() => {
    document.title = `${c.name} · Bàn Toán`;
  }, [c]);
  const solved = readSolved();
  return (
    <PageFrame kicker={<span lang={c.lang}>{c.country.native}</span>} title={<span lang={c.lang}>{c.name}</span>}>
      <div lang={c.lang} className="intl-body">
        <p className="lead">{c.summary}</p>
        <p><A href="/quoc-te">{ui.back}</A></p>
        {c.levels.map((level) => {
          const lessons = c.lessons.filter((lesson) => lesson.level === level.id);
          if (!lessons.length) return null;
          return (
            <section key={level.id} className="intl-level" aria-labelledby={`lv-${level.id}`}>
              <h2 id={`lv-${level.id}`}>{level.name}</h2>
              <p className="intl-note">{level.note}</p>
              <ul className="intl-lessons">
                {lessons.map((lesson) => {
                  const done = lesson.exercises.filter((ex) => solved.includes(ex.id)).length;
                  return (
                    <li key={lesson.id}>
                      <A href={`/quoc-te/${c.id}/${lesson.id}`}>{lesson.title}</A>
                      <span className="intl-note"><MathText text={lesson.summary} /></span>
                      {done ? <span className="intl-done">{ui.solved(done, lesson.exercises.length)}</span> : null}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        <Sources curriculum={c} />
      </div>
    </PageFrame>
  );
}

function Sources({ curriculum: c }: { curriculum: Curriculum }) {
  return (
    <section className="intl-sources" aria-labelledby="intl-sources">
      <h2 id="intl-sources">{UI[c.lang].sources}</h2>
      <ul>
        {c.sources.map((s) => (
          <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
        ))}
      </ul>
    </section>
  );
}

function Missing({ curriculum: c }: { curriculum: Curriculum }) {
  const ui = UI[c.lang];
  return (
    <PageFrame kicker={<span lang={c.lang}>{c.name}</span>} title={<span lang={c.lang}>{ui.missing}</span>}>
      <p lang={c.lang}><A href={`/quoc-te/${c.id}`}>{ui.all}</A></p>
    </PageFrame>
  );
}

function LessonView({ curriculum: c, lesson }: { curriculum: Curriculum; lesson: Lesson }) {
  const ui = UI[c.lang];
  const [solved, setSolved] = useState(readSolved);
  useEffect(() => {
    document.title = `${lesson.title} · ${c.name} · Bàn Toán`;
  }, [c, lesson]);
  const level = c.levels.find((l) => l.id === lesson.level);
  const index = c.lessons.indexOf(lesson);
  const prev = c.lessons[index - 1];
  const next = c.lessons[index + 1];
  const done = lesson.exercises.filter((ex) => solved.includes(ex.id)).length;
  const solve = (id: string) => {
    setSolved((list) => {
      if (list.includes(id)) return list;
      const updated = [...list, id];
      saveSolved(updated);
      return updated;
    });
  };
  return (
    <PageFrame kicker={<span lang={c.lang}>{level?.name ?? c.name}</span>} title={<span lang={c.lang}>{lesson.title}</span>}>
      <div lang={c.lang} className="intl-body">
        <p className="intl-crumbs">
          <A href="/quoc-te">{c.country.native}</A>{" / "}<A href={`/quoc-te/${c.id}`}>{c.name}</A>
        </p>
        <p className="intl-ref"><MathText text={lesson.ref} /></p>
        <p className="lead"><MathText text={lesson.summary} /></p>
        {lesson.sections.map((section) => (
          <section key={section.heading} className="intl-section">
            <h2>{section.heading}</h2>
            {section.body.map((paragraph, i) => <p key={i}><MathText text={paragraph} /></p>)}
          </section>
        ))}
        <section className="intl-example" aria-labelledby="intl-example">
          <h2 id="intl-example">{ui.example}</h2>
          <p><MathText text={lesson.example.ask} /></p>
          <ol>{lesson.example.steps.map((step, i) => <li key={i}><MathText text={step} /></li>)}</ol>
        </section>
        <section aria-labelledby="intl-exercises">
          <h2 id="intl-exercises">{ui.exercises}</h2>
          <p className="intl-note" role="status">{ui.solved(done, lesson.exercises.length)}</p>
          {lesson.exercises.map((exercise, i) => (
            <ExerciseCard key={exercise.id} n={i + 1} exercise={exercise} lang={c.lang} solved={solved.includes(exercise.id)} onSolve={() => solve(exercise.id)} />
          ))}
        </section>
        <nav className="intl-pager">
          {prev ? <A href={`/quoc-te/${c.id}/${prev.id}`}>{ui.prev}</A> : <span />}
          {next ? <A href={`/quoc-te/${c.id}/${next.id}`}>{ui.next}</A> : <A href={`/quoc-te/${c.id}`}>{ui.all}</A>}
        </nav>
      </div>
    </PageFrame>
  );
}

function ExerciseCard({ n, exercise, lang, solved, onSolve }: { n: number; exercise: Exercise; lang: keyof typeof UI; solved: boolean; onSolve: () => void }) {
  const ui = UI[lang];
  const [text, setText] = useState("");
  const [tries, setTries] = useState(0);
  const [state, setState] = useState<"idle" | "right" | "wrong" | "unread">(solved ? "right" : "idle");
  const [hint, setHint] = useState(false);
  const [reveal, setReveal] = useState(solved);
  const titleId = `ex-${exercise.id}`;
  const submit = () => {
    const value = readAnswer(text);
    if (value === null) return setState("unread");
    setTries((t) => t + 1);
    if (isRight(exercise, value)) {
      setState("right");
      setReveal(true);
      onSolve();
    } else setState("wrong");
  };
  return (
    <article className="intl-exercise" aria-labelledby={titleId}>
      <h3 id={titleId}>{ui.item(n)}</h3>
      <p><MathText text={exercise.ask} /></p>
      <form className="intl-answer" onSubmit={(event) => { event.preventDefault(); submit(); }}>
        <label>
          <span>{ui.answer}</span>
          <input inputMode="decimal" autoComplete="off" value={text} onChange={(event) => setText(event.target.value)} disabled={state === "right"} />
        </label>
        <button type="submit" className="text-btn" disabled={state === "right"}>{ui.check}</button>
      </form>
      <p className="intl-verdict" role="status">
        {state === "right" ? ui.right : state === "wrong" ? ui.wrong : state === "unread" ? ui.unread : null}
      </p>
      <div className="intl-tools">
        {!hint && !reveal ? <button type="button" className="text-btn" onClick={() => setHint(true)}>{ui.hint}</button> : null}
        {!reveal && tries > 0 ? <button type="button" className="text-btn" onClick={() => setReveal(true)}>{ui.reveal}</button> : null}
      </div>
      {hint && !reveal ? <p className="intl-hint"><MathText text={exercise.hint} /></p> : null}
      {reveal ? (
        <div className="intl-solution">
          <h4>{ui.solution}</h4>
          {exercise.solution.map((line, i) => <p key={i}><MathText text={line} /></p>)}
        </div>
      ) : null}
    </article>
  );
}
