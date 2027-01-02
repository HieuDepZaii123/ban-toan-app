import { useEffect, useMemo, useRef, useState } from "react";
import type { GradeBook } from "../content/grades/types.ts";
import { buildExam, itemRatio, scoreExam, type ExamItem, type ExamPaper, type ExamResponse, type ExamSources } from "../exams/build.ts";
import { examHref, titleIn, VARIANTS, type ExamDef, type PartKind } from "../exams/catalog.ts";
import { EXAM_TOPICS, loadGradeExam, loadGradeExams, loadTopicExam } from "../exams/load.ts";
import { readScores, saveScore } from "../exams/scores.ts";
import { matchesGradeAnswer } from "../grades/gradeAnswer.ts";
import { loadMisses, writeMisses, type MissRow } from "../lib/missBook.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { useLang } from "../ui/useLang.ts";
import "./deThi.css";

type Lang = "vi" | "en";
const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const LETTERS = ["A", "B", "C", "D", "E"];

function mark(lang: Lang, value: number): string {
  return lang === "vi" ? String(value).replace(".", ",") : String(value);
}

const PART_NAMES: Record<PartKind, [string, string]> = {
  tn: ["Trắc nghiệm", "Multiple choice"],
  ds: ["Đúng/Sai", "True/False"],
  tln: ["Trả lời ngắn", "Short answer"],
  tl: ["Tự luận", "Written answers"],
};

const PART_HOWTO: Record<PartKind, [string, string]> = {
  tn: ["Chọn một phương án, hoặc ghi đáp số, hoặc chọn Đúng/Sai cho từng ý.", "Pick one option, write the answer, or mark each statement true or false."],
  ds: ["Mỗi câu có bốn ý; chọn Đúng hoặc Sai cho từng ý. Đúng 1, 2, 3, 4 ý được 10%, 25%, 50%, 100% điểm của câu.", "Each question has four statements; mark each one. Getting 1, 2, 3 or 4 right earns 10%, 25%, 50% or 100% of the question."],
  tln: ["Ghi đáp số, dùng dấu phẩy cho số thập phân.", "Write the number; a comma or a point works for decimals."],
  tl: ["Làm ra giấy, trình bày lời giải. Nộp bài xong, đọc lời giải từng bước rồi tự chấm câu của mình.", "Work on paper and write out the solution. After handing in, read the step-by-step solution and mark your own answer."],
};

const ROMAN = ["I", "II", "III", "IV"];

/**
 * Thư viện đề thi: /de-thi, /de-thi/lop-7, /de-thi/lop-7/cuoi-hk1, /de-thi/lop-7/cuoi-hk1/de-2, /de-thi/chu-de/integral.
 * Mọi đề miễn phí, có lời giải, in được, không cần tài khoản.
 */
export function DeThiPage({ path }: { path: string }) {
  const rest = path.replace(/^\/de-thi\/?/, "");
  const parts = rest === "" ? [] : rest.split("/");
  const gradeMatch = /^lop-(\d{1,2})$/.exec(parts[0] ?? "");
  const variant = Number(/^de-(\d)$/.exec(parts[parts.length - 1] ?? "")?.[1] ?? 1);
  if (parts.length === 0) return <Hub />;
  if (gradeMatch) {
    const grade = Number(gradeMatch[1]);
    if (!GRADES.includes(grade)) return <NotFound />;
    if (parts.length === 1) return <GradeList grade={grade} />;
    if (parts[1]) return <PaperLoader key={path} load={() => loadGradeExam(grade, parts[1] as string)} variant={variant} />;
  }
  if (parts[0] === "chu-de" && parts[1]) return <PaperLoader key={path} load={() => loadTopicExam(parts[1] as string)} variant={variant} />;
  return <NotFound />;
}

function NotFound() {
  const lang = useLang();
  return (
    <PageFrame kicker={t(lang, "Đề thi", "Exam papers")} title={t(lang, "Không tìm thấy đề này", "This paper is not here")}>
      <p><A href="/de-thi">{t(lang, "Về thư viện đề thi", "Back to the exam papers")}</A></p>
    </PageFrame>
  );
}

function Hub() {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  useEffect(() => {
    document.title = t(lang, "Đề thi theo lớp và chủ đề · Bàn Toán", "Exam papers by grade and topic · Bàn Toán");
  }, [lang]);
  return (
    <PageFrame
      kicker={t(lang, "Luyện và thi", "Practice")}
      title={t(lang, "Đề thi theo lớp và chủ đề", "Exam papers by grade and topic")}
      lead={t(
        lang,
        "Mỗi lớp từ 1 đến 12 có đề giữa kì và cuối kì của hai học kì, cùng một đề kiểm tra cho từng chương; mỗi chủ đề có một đề riêng. Mỗi đề có ba mã đề, chấm ngay, có lời giải từng câu và in được ra giấy. Đáp số đều được kiểm bằng máy.",
        "Every grade from 1 to 12 has mid-term and end-of-term papers for both terms, plus a test for each chapter; every topic has its own paper. Each paper comes in three versions, is marked at once, has a worked answer for every question and prints on paper. Every answer is machine-checked.",
      )}
    >
      <section className="tool-card de-card" aria-labelledby="de-grades">
        <h2 id="de-grades">{t(lang, "Đề theo lớp", "Papers by grade")}</h2>
        <ul className="de-grid">
          {GRADES.map((grade) => (
            <li key={grade}>
              <A className="de-tile" href={`/de-thi/lop-${grade}`}>
                <b>{t(lang, `Lớp ${grade}`, `Grade ${grade}`)}</b>
                <span>{grade <= 5 ? t(lang, "Tiểu học", "Primary") : grade <= 9 ? t(lang, "THCS", "Lower secondary") : t(lang, "THPT, cấu trúc 2025", "Upper secondary, 2025 format")}</span>
              </A>
            </li>
          ))}
        </ul>
      </section>
      <section className="tool-card de-card" aria-labelledby="de-topics">
        <h2 id="de-topics">{t(lang, "Đề theo chủ đề", "Papers by topic")}</h2>
        <ul className="de-list">
          {EXAM_TOPICS.map((topic) => (
            <li key={topic.id}>
              <A href={`/de-thi/chu-de/${topic.id}`}>{ui === "vi" ? topic.name : ui === "en" ? topic.nameEn : titleIn({ vi: topic.name, en: topic.nameEn, fr: topic.nameEn, ja: topic.nameEn }, ui)}</A>
              <small>{topic.grade === "university" ? t(lang, " · Đại học", " · University") : t(lang, ` · Lớp ${topic.grade}`, ` · Grade ${topic.grade}`)}</small>
            </li>
          ))}
        </ul>
        <p className="de-note">
          {t(lang, "Muốn một đề đủ cấu trúc thi tốt nghiệp THPT, trộn cả ba lớp? Mở ", "Want a full graduation-exam paper mixing all three grades? Open ")}
          <A href="/thi-thu">{t(lang, "Thi thử THPT", "the THPT mock exam")}</A>.
        </p>
      </section>
    </PageFrame>
  );
}

function GradeList({ grade }: { grade: number }) {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  const [state, setState] = useState<{ book: GradeBook; defs: ExamDef[] } | "loading" | "failed">("loading");
  const scores = useMemo(() => readScores(), []);
  useEffect(() => {
    document.title = t(lang, `Đề thi lớp ${grade} · Bàn Toán`, `Grade ${grade} exam papers · Bàn Toán`);
  }, [lang, grade]);
  useEffect(() => {
    let live = true;
    loadGradeExams(grade).then((found) => { if (live) setState(found ?? "failed"); }, () => { if (live) setState("failed"); });
    return () => { live = false; };
  }, [grade]);
  const row = (def: ExamDef) => (
    <li key={def.id}>
      <A href={examHref(def)}><MathText text={titleIn(def.titles, ui)} /></A>
      <small>{t(lang, ` · ${def.minutes} phút`, ` · ${def.minutes} min`)}</small>
      {scores[examHref(def)] !== undefined ? <small className="de-best">{t(lang, ` · điểm cao nhất ${mark(lang, scores[examHref(def)] as number)}`, ` · best ${scores[examHref(def)]}`)}</small> : null}
    </li>
  );
  return (
    <PageFrame kicker={<A href="/de-thi">{t(lang, "Đề thi", "Exam papers")}</A>} title={t(lang, `Đề thi lớp ${grade}`, `Grade ${grade} exam papers`)}>
      {state === "loading" ? <p>{t(lang, "Đang tải đề…", "Loading the papers…")}</p> : null}
      {state === "failed" ? <p>{t(lang, "Chưa tải được đề. Kiểm tra mạng rồi mở lại trang.", "The papers did not load. Check the connection and reopen the page.")}</p> : null}
      {typeof state === "object" ? (
        <>
          <section className="tool-card de-card" aria-labelledby="de-term">
            <h2 id="de-term">{t(lang, "Đề giữa kì và cuối kì", "Mid-term and end-of-term papers")}</h2>
            <ul className="de-list">{state.defs.filter((def) => def.kind !== "chuong").map(row)}</ul>
            {grade === 12 ? <p className="de-note">{t(lang, "Đề thi tốt nghiệp THPT đủ cấu trúc nằm ở ", "The full graduation paper is in ")}<A href="/thi-thu">{t(lang, "Thi thử THPT", "the THPT mock exam")}</A>.</p> : null}
            <p className="de-note">{t(lang, "Học kì chia theo thứ tự chương trong sách. Trường dạy khác thứ tự thì chọn đề chương bên dưới.", "Terms follow the chapter order of the book. If your school teaches in another order, use the chapter tests below.")}</p>
          </section>
          <section className="tool-card de-card" aria-labelledby="de-chapter">
            <h2 id="de-chapter">{t(lang, "Đề kiểm tra từng chương", "Chapter tests")}</h2>
            <ul className="de-list">{state.defs.filter((def) => def.kind === "chuong").map(row)}</ul>
          </section>
        </>
      ) : null}
    </PageFrame>
  );
}

function PaperLoader({ load, variant }: { load: () => Promise<{ def: ExamDef; sources: ExamSources } | null>; variant: number }) {
  const lang = useLang();
  const [state, setState] = useState<{ paper: ExamPaper } | "loading" | "missing" | "failed">("loading");
  const loadRef = useRef(load);
  useEffect(() => {
    let live = true;
    loadRef.current().then(
      (found) => { if (live) setState(found ? { paper: buildExam(found.def, found.sources, Math.min(VARIANTS, Math.max(1, variant))) } : "missing"); },
      () => { if (live) setState("failed"); },
    );
    return () => { live = false; };
  }, [variant]);
  if (state === "missing") return <NotFound />;
  if (typeof state === "object") return <PaperView key={`${state.paper.def.id}:${state.paper.variant}`} paper={state.paper} />;
  return (
    <PageFrame kicker={<A href="/de-thi">{t(lang, "Đề thi", "Exam papers")}</A>} title={t(lang, "Đề thi", "Exam paper")}>
      <p>{state === "loading" ? t(lang, "Đang ráp đề…", "Putting the paper together…") : t(lang, "Chưa tải được đề. Kiểm tra mạng rồi mở lại trang.", "The paper did not load. Check the connection and reopen the page.")}</p>
    </PageFrame>
  );
}

function sourceText(lang: Lang, item: ExamItem): string {
  const where = item.source.grade === null ? item.source.chapterTitle : t(lang, `Lớp ${item.source.grade} · ${item.source.chapterTitle}`, `Grade ${item.source.grade} · ${item.source.chapterTitle}`);
  return item.source.lessonTitle ? `${where} · ${item.source.lessonTitle}` : where;
}

function PaperView({ paper }: { paper: ExamPaper }) {
  const lang = useLang();
  const ui = useInterfaceLanguage();
  const { def } = paper;
  const href = examHref(def, paper.variant);
  const title = titleIn(def.titles, ui);
  const [responses, setResponses] = useState<Record<string, ExamResponse>>({});
  const [submitted, setSubmitted] = useState(false);
  const [withKey, setWithKey] = useState(false);
  const matches = (raw: string, ask: Parameters<typeof matchesGradeAnswer>[1]) => matchesGradeAnswer(raw, ask);
  const score = useMemo(() => scoreExam(paper, responses, matchesGradeAnswer), [paper, responses]);
  const hasEssay = paper.parts.some((part) => part.kind === "tl");
  const total = paper.parts.reduce((sum, part) => sum + part.items.length, 0);
  const answered = paper.parts.reduce((sum, part) => sum + part.items.filter((item) => responses[item.key] !== undefined).length, 0);

  useEffect(() => {
    document.title = `${title} · ${t(lang, `Đề ${paper.variant}`, `Version ${paper.variant}`)} · Bàn Toán`;
  }, [lang, title, paper.variant]);

  useEffect(() => {
    if (submitted) saveScore(href, score.total);
  }, [submitted, href, score.total]);

  const set = (key: string, next: ExamResponse) => setResponses((all) => ({ ...all, [key]: { ...all[key], ...next } }));

  const submit = () => {
    setSubmitted(true);
    const wrong: MissRow[] = paper.parts.flatMap((part) =>
      part.items.flatMap((item) => {
        if (item.kind === "essay" || itemRatio(item, responses[item.key], matches) >= 1) return [];
        return [{
          id: `de:${item.key}`,
          topic: sourceText(lang, item),
          href: item.source.href,
          prompt: item.prompt,
          chosen: describe(lang, item, responses[item.key]),
          answer: item.answer,
          steps: item.kind === "truefalse" && item.reasons ? item.reasons : item.solution,
        }];
      }),
    );
    if (wrong.length > 0) {
      const ids = new Set(wrong.map((row) => row.id));
      writeMisses([...loadMisses().filter((row) => !ids.has(row.id)), ...wrong]);
    }
    window.scrollTo?.({ top: 0 });
  };

  const back = def.kind === "chu-de" ? "/de-thi" : `/de-thi/lop-${def.grade}`;
  // Câu đánh số liên tiếp qua các phần, như trên đề in.
  const starts = paper.parts.map((_, at) => paper.parts.slice(0, at).reduce((sum, part) => sum + part.items.length, 0));

  return (
    <PageFrame kicker={<A href={back}>{def.kind === "chu-de" ? t(lang, "Đề thi · Theo chủ đề", "Exam papers · By topic") : t(lang, `Đề thi · Lớp ${def.grade}`, `Exam papers · Grade ${def.grade}`)}</A>} title={<MathText text={title} />}>
      <div className={withKey ? "de-paper de-with-key" : "de-paper"}>
        <header className="de-head">
          <p>
            <b>{t(lang, `Mã đề ${paper.variant}`, `Version ${paper.variant}`)}</b>
            {" · "}{t(lang, `Thời gian làm bài ${def.minutes} phút`, `Time allowed: ${def.minutes} minutes`)}
            {" · "}{t(lang, "Thang điểm 10", "Marked out of 10")}
            {def.bo2025 ? t(lang, " · Cấu trúc đề thi tốt nghiệp THPT từ 2025", " · Graduation exam format from 2025") : null}
          </p>
          <p className="de-structure">
            {paper.parts.map((part, at) => `${t(lang, "Phần", "Part")} ${ROMAN[at]}. ${t(lang, PART_NAMES[part.kind][0], PART_NAMES[part.kind][1])}: ${part.items.length} ${t(lang, "câu", "questions")}, ${mark(lang, part.points)} ${t(lang, "điểm", "points")}`).join(" · ")}
          </p>
          <p className="de-print-only">{t(lang, "Họ và tên: ......................................  Lớp: ..........", "Name: ......................................  Class: ..........")}</p>
        </header>

        <nav className="de-tools" aria-label={t(lang, "Mã đề và in đề", "Versions and printing")}>
          <span>{t(lang, "Mã đề:", "Version:")}</span>
          {Array.from({ length: VARIANTS }, (_, at) => at + 1).map((code) => (
            <A key={code} className="text-btn" href={examHref(def, code)} aria-current={code === paper.variant ? "page" : undefined}>{code}</A>
          ))}
          <button type="button" className="text-btn" onClick={() => { setWithKey(false); window.setTimeout(() => window.print(), 0); }}>{t(lang, "In đề", "Print the paper")}</button>
          <button type="button" className="text-btn" onClick={() => { setWithKey(true); window.setTimeout(() => window.print(), 0); }}>{t(lang, "In đề kèm đáp án", "Print with answers")}</button>
        </nav>

        {submitted ? (
          <section className="exam-result de-result" aria-live="polite">
            <h2>{t(lang, `Điểm: ${mark(lang, score.total)}/10`, `Score: ${score.total}/10`)}</h2>
            <ul>
              {paper.parts.map((part, at) => (
                <li key={part.kind}>{t(lang, "Phần", "Part")} {ROMAN[at]}: {mark(lang, score.parts[at] ?? 0)}/{mark(lang, part.points)}</li>
              ))}
            </ul>
            {hasEssay ? <p>{t(lang, "Phần tự luận tính điểm theo ô tự chấm dưới mỗi câu. Đọc lời giải rồi chọn mức đúng với bài của mình.", "Written answers count by the self-mark under each question. Read the solution, then pick the level that matches your work.")}</p> : null}
            <p>{t(lang, "Câu chưa đúng ở phần chấm tự động đã ghi vào Sổ lỗi.", "Missed auto-marked questions are saved to the Miss book.")} <A href="/so-loi">{t(lang, "Mở Sổ lỗi", "Open the Miss book")}</A></p>
          </section>
        ) : (
          <p className="de-progress">{t(lang, `Đã làm ${answered}/${total} câu`, `${answered}/${total} answered`)}</p>
        )}

        {paper.parts.map((part, at) => (
          <section key={part.kind} className="exam-part de-part" aria-labelledby={`de-part-${at}`}>
            <h2 id={`de-part-${at}`}>{t(lang, "Phần", "Part")} {ROMAN[at]}. {t(lang, PART_NAMES[part.kind][0], PART_NAMES[part.kind][1])} ({mark(lang, part.points)} {t(lang, "điểm", "points")})</h2>
            <p className="exam-keys">{t(lang, PART_HOWTO[part.kind][0], PART_HOWTO[part.kind][1])} {t(lang, `Mỗi câu ${mark(lang, part.each)} điểm.`, `Each question ${part.each} points.`)}</p>
            <ol className="de-questions" start={(starts[at] ?? 0) + 1}>
              {part.items.map((item, index) => {
                const number = (starts[at] ?? 0) + index + 1;
                const ratio = itemRatio(item, responses[item.key], matches);
                const state = submitted && item.kind !== "essay" ? (ratio >= 1 ? "is-right" : "is-wrong") : "";
                return (
                  <li key={item.key} className={`exam-q ${state}`}>
                    <p><MathText text={item.prompt} /></p>
                    <Ask lang={lang} item={item} no={number} value={responses[item.key]} disabled={submitted} onChange={(next) => set(item.key, next)} />
                    {submitted ? <Solution lang={lang} item={item} ratio={ratio} value={responses[item.key]} onSelf={(self) => set(item.key, { self })} /> : null}
                    <div className="de-key-only"><Solution lang={lang} item={item} ratio={1} value={undefined} onSelf={() => undefined} printOnly /></div>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}

        {!submitted ? (
          <p className="de-submit"><button type="button" className="practice-link" onClick={submit}>{t(lang, "Nộp bài và xem lời giải", "Hand in and see the solutions")}</button></p>
        ) : (
          <p className="de-submit">
            {paper.variant < VARIANTS ? <A className="practice-link" href={examHref(def, paper.variant + 1)}>{t(lang, `Làm mã đề ${paper.variant + 1}`, `Try version ${paper.variant + 1}`)}</A> : null}{" "}
            <A href={back}>{t(lang, "Về danh sách đề", "Back to the list")}</A>
          </p>
        )}
      </div>
    </PageFrame>
  );
}

function describe(lang: Lang, item: ExamItem, value: ExamResponse | undefined): string {
  const blank = t(lang, "Bỏ trống", "Left blank");
  if (!value) return blank;
  if (item.kind === "choice") return value.choice !== undefined ? item.options[value.choice] ?? blank : blank;
  if (item.kind === "truefalse") return (value.marks ?? []).map((m, i) => `${String.fromCharCode(97 + i)}) ${m === true ? t(lang, "Đúng", "True") : m === false ? t(lang, "Sai", "False") : "?"}`).join(", ");
  return value.text?.trim() || blank;
}

function Ask({ lang, item, no, value, disabled, onChange }: { lang: Lang; item: ExamItem; no: number; value: ExamResponse | undefined; disabled: boolean; onChange: (next: ExamResponse) => void }) {
  if (item.kind === "essay") return <p className="de-paper-lines" aria-hidden="true" />;
  if (item.kind === "choice") {
    return (
      <fieldset className="grade-ask de-choices">
        <legend className="de-sr">{t(lang, `Chọn đáp án câu ${no}`, `Choose an answer for question ${no}`)}</legend>
        {item.options.map((option, at) => (
          <label key={`${at}:${option}`}>
            <input type="radio" name={`de-${item.key}`} checked={value?.choice === at} disabled={disabled} onChange={() => onChange({ choice: at })} />
            <b>{LETTERS[at]}.</b> <MathText text={option} />
          </label>
        ))}
      </fieldset>
    );
  }
  if (item.kind === "truefalse") {
    const marks = value?.marks ?? item.statements.map(() => null);
    return (
      <fieldset className="grade-ask grade-tf">
        <legend className="de-sr">{t(lang, `Chọn Đúng hoặc Sai cho từng ý của câu ${no}`, `Mark each statement of question ${no}`)}</legend>
        {item.statements.map((statement, i) => (
          <div key={`${i}:${statement}`} className="tf-row" role="group" aria-label={t(lang, `Câu ${no} ý ${String.fromCharCode(97 + i)}`, `Question ${no} statement ${String.fromCharCode(97 + i)}`)}>
            <span className="tf-text"><b>{String.fromCharCode(97 + i)})</b> <MathText text={statement} /></span>
            {[true, false].map((truth) => (
              <label key={String(truth)} className="tf-pick">
                <input type="radio" name={`de-${item.key}-${i}`} checked={marks[i] === truth} disabled={disabled} onChange={() => onChange({ marks: marks.map((m, j) => (j === i ? truth : m)) })} />
                {truth ? t(lang, "Đúng", "True") : t(lang, "Sai", "False")}
              </label>
            ))}
          </div>
        ))}
      </fieldset>
    );
  }
  return (
    <label className="grade-ask exam-short">
      {item.ask.kind === "reducedFraction" ? t(lang, "Đáp số (phân số tối giản a/b):", "Answer (reduced fraction a/b):") : t(lang, "Đáp số:", "Answer:")}
      <input type="text" inputMode="decimal" autoComplete="off" value={value?.text ?? ""} disabled={disabled} onChange={(event) => onChange({ text: event.target.value })} />
    </label>
  );
}

function Solution({ lang, item, ratio, value, onSelf, printOnly }: { lang: Lang; item: ExamItem; ratio: number; value: ExamResponse | undefined; onSelf: (self: 0 | 0.5 | 1) => void; printOnly?: boolean }) {
  return (
    <div className="bam-answer de-solution">
      {item.kind === "essay" ? (
        <>
          <p><b>{t(lang, "Lời giải:", "Solution:")}</b></p>
          <ol className="de-steps">
            {item.steps.map((step, at) => (
              <li key={at}><MathText text={step.claim} />{step.why ? <> <span className="de-why"><MathText text={step.why} /></span></> : null}</li>
            ))}
          </ol>
          <p><b>{t(lang, "Kết luận:", "Conclusion:")}</b> <MathText text={item.answer} /></p>
          {!printOnly ? (
            <fieldset className="de-self">
              <legend>{t(lang, "Tự chấm câu này", "Mark this question yourself")}</legend>
              {([[1, "Đúng và đủ", "Right and complete"], [0.5, "Đúng một phần", "Partly right"], [0, "Chưa đúng", "Not yet right"]] as const).map(([level, vi, en]) => (
                <label key={level}>
                  <input type="radio" name={`self-${item.key}`} checked={value?.self === level} onChange={() => onSelf(level)} />
                  {t(lang, vi, en)}
                </label>
              ))}
            </fieldset>
          ) : null}
        </>
      ) : (
        <>
          <p>
            <b>{printOnly ? t(lang, "Đáp án:", "Answer:") : ratio >= 1 ? t(lang, "Đúng.", "Correct.") : item.kind === "truefalse" && ratio > 0 ? t(lang, "Đúng một phần. Đáp án:", "Partly right. Answer:") : t(lang, "Đáp án:", "Answer:")}</b>{" "}
            {item.kind === "choice" ? <><b>{LETTERS[item.correct]}.</b> <MathText text={item.options[item.correct] ?? ""} /></> : <MathText text={item.answer} />}
          </p>
          {item.kind === "truefalse" && item.reasons ? (
            <ul className="de-steps">{item.reasons.map((reason, at) => <li key={at}><b>{String.fromCharCode(97 + at)})</b> {item.truth[at] ? t(lang, "Đúng.", "True.") : t(lang, "Sai.", "False.")} <MathText text={reason} /></li>)}</ul>
          ) : null}
          {item.solution.length > 0 ? <ul className="de-steps">{item.solution.map((line, at) => <li key={at}><MathText text={line} /></li>)}</ul> : null}
        </>
      )}
      {!printOnly && item.source.href ? <p className="de-source"><A href={item.source.href}>{t(lang, "Ôn lại: ", "Review: ")}<MathText text={sourceText(lang, item)} /></A></p> : null}
    </div>
  );
}
