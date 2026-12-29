import { useState } from "react";
import type { CardId } from "../content/cards.ts";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { hooks } from "./hooks.ts";
import "./hook.css";

/**
 * Câu đoán nhanh ở đầu bài: người học chọn một dự đoán trước, rồi mới thấy
 * đáp án và lý do. Lời giải chỉ hiện sau khi đã đoán, để việc đoán có thật.
 */
export function HookQuestion({ topicId }: { topicId: string }) {
  const lang = useLang();
  const hook = hooks[topicId as CardId];
  const [guess, setGuess] = useState<number | null>(null);
  if (!hook) return null;
  const en = lang === "en";
  const pick = (text: { vi: string; en: string }) => (en ? text.en : text.vi);
  return (
    <section className="hook-card" aria-labelledby={`hook-${topicId}`}>
      <h3 id={`hook-${topicId}`}>{t(lang, "Đoán nhanh trước khi học", "Quick guess before you start")}</h3>
      <p><MathText text={pick(hook.ask)} /></p>
      <div className="hook-options" role="group" aria-label={t(lang, "Dự đoán của bạn", "Your guess")}>
        {hook.options.map((option, i) => (
          <button
            key={option.vi}
            type="button"
            aria-pressed={guess === i}
            disabled={guess !== null}
            className={guess !== null && i === hook.answer ? "is-answer" : undefined}
            onClick={() => setGuess(i)}
          >
            <MathText text={pick(option)} />
          </button>
        ))}
      </div>
      {guess === null ? (
        <p className="hook-note">{t(lang, "Chưa cần biết công thức, cứ chọn theo cảm giác.", "No formula needed yet, just go with your gut.")}</p>
      ) : (
        <div className="hook-reveal">
          <p className="hook-verdict" role="status">
            {guess === hook.answer
              ? t(lang, "Bạn đoán đúng.", "You guessed right.")
              : <MathText text={t(lang, `Chưa đúng, đáp án là ${hook.options[hook.answer].vi}.`, `Not quite: the answer is ${hook.options[hook.answer].en}.`)} />}
          </p>
          <p><MathText text={pick(hook.why)} /></p>
          <p className="hook-note">{pick(hook.lead)}</p>
          <button type="button" className="hook-again" onClick={() => setGuess(null)}>
            {t(lang, "Đoán lại", "Guess again")}
          </button>
        </div>
      )}
    </section>
  );
}
