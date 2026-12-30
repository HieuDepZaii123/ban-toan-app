/**
 * /ban-do-kien-thuc: bản đồ khái niệm lớp 1–12. Mỗi khái niệm (chương) hiện mức vững của các kỹ năng
 * (bài) trong đó, khái niệm cần trước và khái niệm dùng tới nó. Chọn một khái niệm để thấy đường đi từ
 * nền tảng tới đó và chỗ còn hổng.
 */
import { useEffect, useMemo, useState } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { STRANDS, allNeeds, usedBy } from "./conceptMap.ts";
import { CONCEPTS, conceptById, conceptOfSkill, conceptProgress, lessonHref, weakNeeds, type Concept } from "./graph.ts";
import { levelOf, skillStates, useLearnLog, type Level, type SkillState } from "./mastery.ts";
import { dueItems } from "./retry.ts";
import { levelText } from "./levels.ts";
import { ShareToggle } from "./ShareToggle.tsx";
import "./learn.css";

const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

function name(concept: Concept, lang: "vi" | "en"): string {
  return lang === "en" && concept.titleEn ? concept.titleEn : concept.title;
}

function ConceptChip({ id, lang, states }: { id: string; lang: "vi" | "en"; states: ReadonlyMap<string, SkillState> }) {
  const concept = conceptById.get(id);
  if (!concept) return null;
  const progress = conceptProgress(concept, states);
  const level: Level = progress.started === 0 ? "new" : progress.mastered === progress.total ? "mastered" : progress.mean >= 0.6 ? "close" : "learning";
  return (
    <A href={`/ban-do-kien-thuc?k=${encodeURIComponent(id)}`} className={`concept-chip is-${level}`}>
      <span className="concept-grade">{t(lang, `Lớp ${concept.grade}`, `Grade ${concept.grade}`)}</span> <MathText text={name(concept, lang)} />
    </A>
  );
}

function ConceptCard({ concept, lang, states, open }: { concept: Concept; lang: "vi" | "en"; states: ReadonlyMap<string, SkillState>; open: boolean }) {
  const progress = conceptProgress(concept, states);
  const weak = weakNeeds(concept, states);
  const next = usedBy(concept.id);
  const pct = progress.total ? Math.round((progress.mastered / progress.total) * 100) : 0;
  return (
    <article className={open ? "tool-card concept-card is-open" : "tool-card concept-card"} id={`k-${concept.id}`}>
      <h3><A href={`/ban-do-kien-thuc?k=${encodeURIComponent(concept.id)}`}><MathText text={name(concept, lang)} /></A></h3>
      <div className="concept-bar" role="img" aria-label={t(lang, `Đủ luyện tập ${progress.mastered} trên ${progress.total} kỹ năng`, `${progress.mastered} of ${progress.total} skills practice-ready`)}>
        <i style={{ width: `${pct}%` }} />
      </div>
      <p className="lecture-note">
        {t(lang, `Đủ luyện tập ${progress.mastered}/${progress.total} kỹ năng`, `${progress.mastered}/${progress.total} skills practice-ready`)}
        {progress.started > progress.mastered ? t(lang, ` · đang học ${progress.started - progress.mastered}`, ` · ${progress.started - progress.mastered} in progress`) : ""}
      </p>
      {concept.needs.length > 0 ? (
        <p className="concept-links"><b>{t(lang, "Cần trước:", "Needs first:")}</b> {concept.needs.map((id) => <ConceptChip key={id} id={id} lang={lang} states={states} />)}</p>
      ) : null}
      {weak.length > 0 && progress.mastered < progress.total ? (
        <p className="concept-warn">
          {weak.some((item) => !item.untried)
            ? t(lang, "Kiến thức cần trước còn yếu. Luyện thích ứng sẽ đưa bạn về đó khi cần.", "A prerequisite is still weak. Adaptive practice takes you back there when you need it.")
            : t(lang, "Bạn chưa làm bài nào ở phần cần trước. Nếu thấy khó, hãy xem lại phần đó.", "You have not tried the prerequisites yet. If this feels hard, review them first.")}
        </p>
      ) : null}
      {open ? (
        <>
          <ul className="skill-list">
            {concept.lessons.map((lesson) => {
              const state = states.get(lesson.id);
              const level = levelOf(state?.p);
              return (
                <li key={lesson.id} className={`is-${level}`}>
                  <span className="skill-dot" aria-hidden="true" />
                  <A href={lessonHref(lesson.id)}><MathText text={lang === "en" && lesson.titleEn ? lesson.titleEn : lesson.title} /></A>
                  <span className="skill-level">{levelText(level, lang)}{state ? t(lang, ` · đúng ${state.freshRight} câu mới không trợ giúp`, ` · ${state.freshRight} unseen unassisted answers right`) : ""}</span>
                  {lesson.auto.length > 0 ? <A className="text-btn" href={`/luyen-thich-ung?bai=${encodeURIComponent(lesson.id)}`}>{t(lang, "Luyện", "Practise")}</A> : null}
                </li>
              );
            })}
          </ul>
          {next.length > 0 ? (
            <p className="concept-links"><b>{t(lang, "Mở đường tới:", "Leads to:")}</b> {next.map((id) => <ConceptChip key={id} id={id} lang={lang} states={states} />)}</p>
          ) : null}
        </>
      ) : null}
      {progress.total > 0 ? <p><A className="pay-btn" href={`/luyen-thich-ung?k=${encodeURIComponent(concept.id)}`}>{t(lang, "Luyện thích ứng chương này", "Adaptive practice for this chapter")}</A></p> : null}
    </article>
  );
}

/** Đường đi tới một khái niệm: mọi khái niệm cần trước, xếp theo lớp, chỗ còn hổng đánh dấu. */
function PathTo({ concept, lang, states }: { concept: Concept; lang: "vi" | "en"; states: ReadonlyMap<string, SkillState> }) {
  const needs = allNeeds(concept.id);
  const byGrade = new Map<number, string[]>();
  for (const id of needs) {
    const grade = conceptById.get(id)?.grade ?? 0;
    byGrade.set(grade, [...(byGrade.get(grade) ?? []), id]);
  }
  const grades = [...byGrade.keys()].sort((a, b) => b - a);
  const gaps = needs.filter((id) => {
    const other = conceptById.get(id);
    if (!other) return false;
    const progress = conceptProgress(other, states);
    return progress.started > 0 && progress.mean < 0.6;
  });
  return (
    <section className="tool-card concept-path" aria-labelledby="path-title">
      <h2 id="path-title">{t(lang, "Đường đi tới đây", "The path to here")}</h2>
      {needs.length === 0 ? <p>{t(lang, "Đây là điểm bắt đầu, không cần gì trước.", "This is a starting point with nothing before it.")}</p> : (
        <>
          <p className="lecture-note">{t(lang,
            `${needs.length} khái niệm nằm bên dưới, gần nhất ở trên. Màu cho biết tiến độ luyện tập.`,
            `${needs.length} concepts sit underneath, nearest first. The colour shows how far you have got.`)}</p>
          {gaps.length > 0 ? <p className="concept-warn">{t(lang, "Chỗ còn hổng:", "Gaps:")} {gaps.slice(0, 4).map((id) => <ConceptChip key={id} id={id} lang={lang} states={states} />)}</p> : null}
          <ol className="path-rows">
            {grades.map((grade) => (
              <li key={grade}><b>{t(lang, `Lớp ${grade}`, `Grade ${grade}`)}</b> {byGrade.get(grade)!.map((id) => <ConceptChip key={id} id={id} lang={lang} states={states} />)}</li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}

export function KnowledgeMapPage() {
  const lang = useLang();
  const { search } = useRoute();
  const params = new URLSearchParams(search);
  const log = useLearnLog();
  const states = useMemo(() => skillStates(log), [log]);
  const focus = conceptById.get(params.get("k") ?? "");
  const lastConcept = log.length ? conceptOfSkill(log[log.length - 1]!.s) : undefined;
  const asked = Number(params.get("lop"));
  const grade = GRADES.includes(asked) ? asked : focus?.grade ?? lastConcept?.grade ?? 1;
  const [now] = useState(() => Date.now());
  const due = dueItems(log, now).length;
  const mastered = [...states.values()].filter((state) => levelOf(state.p) === "mastered").length;
  const skills = CONCEPTS.reduce((n, concept) => n + concept.lessons.filter((lesson) => lesson.auto.length > 0).length, 0);

  useEffect(() => {
    document.title = focus ? `${name(focus, lang)} · ${t(lang, "Bản đồ kiến thức", "Knowledge map")} · Bàn Toán` : t(lang, "Bản đồ kiến thức · Bàn Toán", "Knowledge map · Bàn Toán");
  }, [focus, lang]);
  useEffect(() => {
    if (focus) document.getElementById(`k-${focus.id}`)?.scrollIntoView?.({ block: "start" });
  }, [focus]);

  const inGrade = CONCEPTS.filter((concept) => concept.grade === grade);
  return (
    <PageFrame
      kicker={t(lang, "Học đúng chỗ hổng", "Fill the right gap")}
      title={t(lang, "Bản đồ kiến thức", "Knowledge map")}
      lead={t(lang,
        "Mỗi chương là một khái niệm, mỗi bài là một kỹ năng. Mũi tên «cần trước» nối tới phần phải vững trước, từ lớp 1 tới lớp 12. Điểm luyện tập tính từ câu mới không mở gợi ý hoặc đáp án; chưa xác nhận khả năng vận dụng độc lập.",
        "Each chapter is a concept and each lesson a skill. «Needs first» links point to what has to be solid before, from grade 1 to grade 12. Practice evidence comes from first unassisted checks; independent transfer is not verified.")}
    >
      <ul className="review-plan learn-summary">
        <li><b>{mastered}</b><span>{t(lang, `trên ${skills} kỹ năng đủ luyện tập`, `of ${skills} skills practice-ready`)}</span></li>
        <li><b>{due}</b><span>{t(lang, "câu đến hạn làm lại", "exercises due for a retry")}</span></li>
      </ul>
      <p className="learn-actions">
        <A className="pay-btn" href="/luyen-thich-ung">{t(lang, "Luyện thích ứng", "Adaptive practice")}</A>{" "}
        <A className="text-btn" href="/lam-lai">{due > 0 ? t(lang, `Làm lại ${due} câu`, `Retry ${due} exercises`) : t(lang, "Làm lại bài đã làm", "Retry past exercises")}</A>
      </p>

      {focus ? <PathTo concept={focus} lang={lang} states={states} /> : null}

      <nav className="grade-picks" aria-label={t(lang, "Chọn lớp", "Choose a grade")}>
        {GRADES.map((value) => (
          <A key={value} href={`/ban-do-kien-thuc?lop=${value}`} className={value === grade ? "text-btn is-on" : "text-btn"} aria-current={value === grade ? "page" : undefined}>
            {t(lang, `Lớp ${value}`, `Grade ${value}`)}
          </A>
        ))}
      </nav>

      <p className="learn-legend" aria-label={t(lang, "Chú thích màu", "Colour key")}>
        {(["new", "learning", "close", "mastered"] as const).map((level) => <span key={level} className={`is-${level}`}><i aria-hidden="true" /> {levelText(level, lang)}</span>)}
      </p>

      {STRANDS.map((strand) => {
        const list = inGrade.filter((concept) => concept.strand === strand.id);
        if (list.length === 0) return null;
        return (
          <section key={strand.id} aria-labelledby={`s-${strand.id}`}>
            <h2 id={`s-${strand.id}`}>{lang === "en" ? strand.en : strand.vi}</h2>
            <div className="concept-grid">
              {list.map((concept) => <ConceptCard key={concept.id} concept={concept} lang={lang} states={states} open={focus?.id === concept.id || list.length === 1} />)}
            </div>
          </section>
        );
      })}

      <section className="tool-card" aria-labelledby="share-title">
        <h2 id="share-title">{t(lang, "Đo hiệu quả học", "Measuring learning")}</h2>
        <ShareToggle />
      </section>
    </PageFrame>
  );
}
