/**
 * /luyen-thich-ung: luyện theo mức thành thạo. ?k=<khái niệm> luyện cả chương, ?bai=<kỹ năng> luyện một
 * bài. Câu dễ hay khó tùy mức hiện tại; khi một bài đang khó, máy đưa về kiến thức cần trước rồi quay lại.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { nextPick, type Pick } from "./adaptive.ts";
import { STRANDS } from "./conceptMap.ts";
import { DrillRunner } from "./DrillRunner.tsx";
import { CONCEPTS, conceptById, conceptOfSkill, conceptProgress, hasAuto, skillLesson } from "./graph.ts";
import { learnLog, levelOf, skillStates, useLearnLog } from "./mastery.ts";
import { levelText } from "./levels.ts";
import "./learn.css";

function lessonName(id: string | undefined, lang: "vi" | "en"): string {
  const lesson = id ? skillLesson(id) : undefined;
  if (!lesson) return "";
  return lang === "en" && lesson.titleEn ? lesson.titleEn : lesson.title;
}

function Reason({ pick, lang }: { pick: Pick; lang: "vi" | "en" }) {
  const here = lessonName(pick.skill, lang);
  const from = lessonName(pick.from, lang);
  const text = {
    start: "",
    same: "",
    prereq: t(lang, `«${from}» đang khó. Mình quay về «${here}», phần cần vững trước, rồi trở lại.`, `«${from}» is hard right now. Let's go back to «${here}», which comes first, then return.`),
    back: t(lang, `Đã đủ luyện tập nền tảng «${from}». Trở lại «${here}».`, `Foundation practice is sufficient for «${from}». Back to «${here}».`),
    "back-review": t(lang, `«${from}» đã hết câu mới, chưa đủ bằng chứng. Trở lại «${here}» hoặc chọn phần khác.`, `No unseen items left in «${from}»; evidence is insufficient. Return to «${here}» or choose another part.`),
    next: t(lang, `Đã đủ luyện tập «${from}». Sang «${here}».`, `Practice completed for «${from}». On to «${here}».`),
    done: t(lang, "Đã đủ luyện tập; chưa xác nhận vận dụng mới. Đây là câu ôn.", "Practice-ready; novel transfer not verified. This is a review."),
    review: t(lang, "Đã hết câu chưa gặp. Có thể ôn lại hoặc chọn phần khác; cần câu mới để xác nhận thêm.", "No unseen exercises left. Review or choose another part; more new items are needed."),
  }[pick.why];
  return text ? <p className={pick.why === "prereq" ? "concept-warn" : "learn-reason"} role="status"><MathText text={text} /></p> : null;
}

function Chooser({ lang }: { lang: "vi" | "en" }) {
  const log = useLearnLog();
  const states = useMemo(() => skillStates(log), [log]);
  const last = log.length ? conceptOfSkill(log[log.length - 1]!.s) : undefined;
  const [grade, setGrade] = useState(last?.grade ?? 6);
  const list = CONCEPTS.filter((concept) => concept.grade === grade && concept.lessons.some((lesson) => hasAuto(lesson.id)));
  return (
    <>
      {last ? (
        <p className="pay-card"><b>{t(lang, "Tiếp tục", "Continue")}</b>{" "}
          <A className="pay-btn" href={`/luyen-thich-ung?k=${encodeURIComponent(last.id)}`}><MathText text={lang === "en" && last.titleEn ? last.titleEn : last.title} /></A>
        </p>
      ) : null}
      <label className="learn-grade">{t(lang, "Lớp", "Grade")}{" "}
        <select value={grade} onChange={(event) => setGrade(Number(event.target.value))}>
          {Array.from({ length: 12 }, (_, i) => i + 1).map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      </label>
      {STRANDS.map((strand) => {
        const rows = list.filter((concept) => concept.strand === strand.id);
        if (rows.length === 0) return null;
        return (
          <section key={strand.id}>
            <h2>{lang === "en" ? strand.en : strand.vi}</h2>
            <ul className="skill-list">
              {rows.map((concept) => {
                const progress = conceptProgress(concept, states);
                return (
                  <li key={concept.id}>
                    <A href={`/luyen-thich-ung?k=${encodeURIComponent(concept.id)}`}><MathText text={lang === "en" && concept.titleEn ? concept.titleEn : concept.title} /></A>
                    <span className="skill-level">{t(lang, `đủ luyện tập ${progress.mastered}/${progress.total}`, `${progress.mastered}/${progress.total} practice-ready`)}</span>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </>
  );
}

export function AdaptivePage() {
  const lang = useLang();
  const { search } = useRoute();
  const params = new URLSearchParams(search);
  const concept = params.get("k") ?? undefined;
  const skill = params.get("bai") ?? undefined;
  const validConcept = concept && conceptById.has(concept) ? concept : undefined;
  const validSkill = skill && hasAuto(skill) ? skill : undefined;
  const key = `${validConcept ?? ""}|${validSkill ?? ""}`;
  const [session, setSession] = useState<{ key: string; pick: Pick | null; recent: string[]; count: number; right: number; round: number } | null>(null);
  const log = useLearnLog();
  const states = useMemo(() => skillStates(log), [log]);
  const top = useRef<HTMLDivElement>(null);

  const target = useMemo(() => ({ ...(validConcept ? { concept: validConcept } : {}), ...(validSkill ? { skill: validSkill } : {}) }), [validConcept, validSkill]);
  const fresh = useMemo(
    () => (target.concept || target.skill ? { key, pick: nextPick(learnLog(), target, []), recent: [] as string[], count: 0, right: 0, round: 0 } : null),
    [key, target],
  );
  const live = session?.key === key ? session : fresh;

  useEffect(() => {
    document.title = t(lang, "Luyện thích ứng · Bàn Toán", "Adaptive practice · Bàn Toán");
  }, [lang]);

  const heading = validSkill ? lessonName(validSkill, lang) : validConcept ? (lang === "en" && conceptById.get(validConcept)!.titleEn ? conceptById.get(validConcept)!.titleEn! : conceptById.get(validConcept)!.title) : "";
  const pick = live?.pick ?? null;
  const state = pick ? states.get(pick.skill) : undefined;

  function advance() {
    if (!live || !pick) return;
    const item = `${pick.skill}#${pick.index}`;
    const recent = [...live.recent, item].slice(-3);
    setSession({ ...live, recent, round: live.round + 1, pick: nextPick(learnLog(), target, pick.stack, recent) });
    top.current?.scrollIntoView?.({ block: "start" });
  }

  return (
    <PageFrame
      kicker={t(lang, "Theo bằng chứng luyện tập", "By practice evidence")}
      title={t(lang, "Luyện thích ứng", "Adaptive practice")}
      lead={t(lang,
        "Câu dễ hay khó tùy bạn đang ở đâu. Sai liền hai câu ở một bài khó thì máy đưa bạn về đúng phần còn hổng ở bên dưới, luyện cho chắc rồi trở lại.",
        "Each exercise is pitched at where you are. Miss two in a row on a hard lesson and you are taken back to the gap underneath, then brought back once it is solid.")}
    >
      <p><A href="/ban-do-kien-thuc">{t(lang, "Bản đồ kiến thức", "Knowledge map")}</A>{" · "}<A href="/lam-lai">{t(lang, "Làm lại bài đã làm", "Retry past exercises")}</A>{(validConcept || validSkill) ? <>{" · "}<A href="/luyen-thich-ung">{t(lang, "Chọn phần khác", "Pick another part")}</A></> : null}</p>
      {!validConcept && !validSkill ? <Chooser lang={lang} /> : (
        <div ref={top}>
          <h2><MathText text={heading} /></h2>
          {live && live.count > 0 ? <p className="lecture-note">{t(lang, `Phiên này: đúng ${live.right}/${live.count} câu.`, `This session: ${live.right}/${live.count} right.`)}</p> : null}
          {!pick ? <p>{t(lang, "Phần này chưa có câu chấm tự động.", "This part has no auto-marked exercises yet.")}</p> : (
            <>
              <Reason pick={pick} lang={lang} />
              <p className="learn-meter">
                <span>{lessonName(pick.skill, lang) ? <MathText text={lessonName(pick.skill, lang)} /> : null}</span>{" · "}
                <b>{levelText(levelOf(state?.p), lang)}</b>{state ? t(lang, ` · đúng ${state.freshRight} câu mới không trợ giúp`, ` · ${state.freshRight} unseen unassisted answers right`) : ""}
              </p>
              <DrillRunner key={`${pick.skill}#${pick.index}#${live?.round ?? 0}`} skill={pick.skill} index={pick.index} mode={pick.why === "prereq" || pick.stack.length > 1 ? "p" : "a"}
                onAnswered={(ok) => live && setSession({ ...live, count: live.count + 1, right: live.right + (ok ? 1 : 0) })}
                onNext={advance} />
            </>
          )}
        </div>
      )}
    </PageFrame>
  );
}
