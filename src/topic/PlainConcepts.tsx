import { useEffect, useState } from "react";
import { hasPlain, loadPlain } from "../content/plain/load.ts";
import type { PlainConcept, Pair } from "../content/plain/types.ts";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import "./hook.css";
import "./plain.css";

/**
 * Hiểu dễ: khái niệm trọng tâm của bài, kể theo một nhịp cố định. Ý chính bằng lời thường,
 * một chuyện ngoài đời, cách áp dụng, một bài làm thử (lời giải ẩn tới khi bấm),
 * lỗi hay gặp, và một câu tự kiểm mà lý do chỉ hiện sau khi chọn.
 */
export function PlainConcepts({ topicId }: { topicId: string }) {
  const lang = useLang();
  const [loaded, setLoaded] = useState<{ id: string; items: PlainConcept[] } | null>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (!hasPlain(topicId)) return;
    let live = true;
    loadPlain(topicId).then(
      (items) => { if (live) setLoaded({ id: topicId, items }); },
      () => { if (live) setLoaded({ id: topicId, items: [] }); },
    );
    return () => { live = false; };
  }, [topicId]);

  const items = loaded?.id === topicId ? loaded.items : [];
  if (items.length === 0) return null;
  const pick = (text: Pair) => (lang === "en" ? text.en : text.vi);
  const index = Math.min(at, items.length - 1);
  const concept = items[index]!;
  const headingId = `plain-${topicId}`;

  return (
    <section className="plain-card" aria-labelledby={headingId}>
      <h3 id={headingId}>{t(lang, "Hiểu dễ trước đã", "Understand it simply first")}</h3>
      <p className="plain-lead">
        {t(
          lang,
          "Mỗi ý gồm lời giải thích thường ngày, một ví dụ ngoài đời, cách áp dụng, một bài làm thử và một câu tự kiểm.",
          "Each idea comes in everyday words, with a real-life example, how to use it, a worked problem and a quick self-check.",
        )}
      </p>
      {items.length > 1 ? (
        <div className="read-switch plain-pick" role="group" aria-label={t(lang, "Chọn khái niệm", "Choose an idea")}>
          {items.map((item, i) => (
            <button key={item.id} type="button" aria-pressed={i === index} onClick={() => setAt(i)}>
              {i + 1}. {pick(item.name)}
            </button>
          ))}
        </div>
      ) : null}
      <PlainBody key={`${topicId}:${concept.id}`} concept={concept} pick={pick} />
    </section>
  );
}

function PlainBody({ concept, pick }: { concept: PlainConcept; pick: (text: Pair) => string }) {
  const lang = useLang();
  const [solved, setSolved] = useState(false);
  const [guess, setGuess] = useState<number | null>(null);
  const { worked, check } = concept;
  return (
    <article className="plain-body">
      <h4>{pick(concept.name)}</h4>
      <div className="plain-part plain-idea">
        <b>{t(lang, "Ý chính", "The idea")}</b>
        <p><MathText text={pick(concept.idea)} /></p>
      </div>
      <div className="plain-part plain-life">
        <b>{t(lang, "Ngoài đời", "In real life")}</b>
        <p><MathText text={pick(concept.life)} /></p>
      </div>
      <div className="plain-part">
        <b>{t(lang, "Áp dụng thế nào", "How to use it")}</b>
        <ol>
          {concept.use.map((step) => <li key={step.vi}><MathText text={pick(step)} /></li>)}
        </ol>
      </div>
      <div className="plain-part plain-worked">
        <b>{t(lang, "Làm thử", "Try one")}</b>
        <p><MathText text={pick(worked.ask)} /></p>
        {solved ? (
          <>
            <ol>
              {worked.steps.map((step) => <li key={step.vi}><MathText text={pick(step)} /></li>)}
            </ol>
            <p className="plain-answer"><MathText text={pick(worked.answer)} /></p>
          </>
        ) : (
          <button type="button" className="plain-btn" onClick={() => setSolved(true)}>
            {t(lang, "Xem lời giải", "Show the solution")}
          </button>
        )}
      </div>
      <div className="plain-part plain-trap">
        <b>{t(lang, "Lỗi hay gặp", "Common mistake")}</b>
        <p><MathText text={pick(concept.trap)} /></p>
      </div>
      <div className="plain-part plain-check">
        <b>{t(lang, "Tự kiểm tra", "Check yourself")}</b>
        <p><MathText text={pick(check.ask)} /></p>
        <div className="hook-options" role="group" aria-label={t(lang, "Câu trả lời của bạn", "Your answer")}>
          {check.options.map((option, i) => (
            <button
              key={option.vi}
              type="button"
              aria-pressed={guess === i}
              disabled={guess !== null}
              className={guess === null ? undefined : i === check.answer ? "is-answer" : guess === i ? "is-wrong" : undefined}
              onClick={() => setGuess(i)}
            >
              <MathText text={pick(option)} />
              {guess !== null && i === check.answer ? <span className="plain-mark"> ✓ {t(lang, "Đáp án đúng", "Right answer")}</span> : null}
              {guess === i && i !== check.answer ? <span className="plain-mark"> ✗ {t(lang, "Bạn chọn", "Your pick")}</span> : null}
            </button>
          ))}
        </div>
        {guess !== null ? (
          <>
            <p className="plain-verdict" role="status">
              {guess === check.answer
                ? t(lang, "Đúng rồi.", "That's right.")
                : t(lang, "Chưa đúng, xem lý do bên dưới.", "Not quite, see why below.")}
            </p>
            <p><MathText text={pick(check.why)} /></p>
            <button type="button" className="plain-btn" onClick={() => setGuess(null)}>
              {t(lang, "Chọn lại", "Try again")}
            </button>
          </>
        ) : null}
      </div>
    </article>
  );
}
