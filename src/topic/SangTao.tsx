import { useState } from "react";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import { advanced, type Drill } from "./levels.ts";

export function SangTao({ topicId }: { topicId: string }) {
  const lang = useLang();
  const item = advanced[topicId];
  if (!item) return null;
  return (
    <section className="sang-tao">
      <h2>{t(lang, "Sáng tạo", "Create")} <small className="lecture-note">· {t(lang, "Nâng cao", "Further")}</small></h2>
      <DrillReveal {...item} />
    </section>
  );
}

/** Ý chính, một bài tự giải, rồi gợi ý từng bước và đáp số khi người học bấm mở. */
export function DrillReveal({ lines, drill, answer, steps, drill2, answer2, steps2 }: Drill) {
  const lang = useLang();
  const [open, setOpen] = useState(0);
  const second = drill2 !== undefined;
  return (
    <>
      {lines.map((line) => (
        <p key={line}><MathText text={line} /></p>
      ))}
      <p><b>{t(lang, "Bài tự giải.", "Try this.")}</b> <MathText text={drill} /></p>
      <div className="read-switch">
        <button type="button" onClick={() => setOpen(open >= 1 ? 0 : 1)}>{t(lang, "Gợi ý nhẹ", "Light hint")}</button>
        <button type="button" onClick={() => setOpen(open >= steps.length ? 0 : steps.length)}>
          {t(lang, "Lời giải", "Solution")}
        </button>
      </div>
      {open > 0 ? (
        <ol className="steps">
          {steps.slice(0, open).map((step) => (
            <li key={step}><MathText text={step} /></li>
          ))}
        </ol>
      ) : null}
      {open > 0 && open < steps.length ? (
        <button type="button" className="text-btn" onClick={() => setOpen(open + 1)}>{t(lang, "Bước tiếp", "Next step")}</button>
      ) : null}
      {open >= steps.length ? (
        <>
          <p><b>{t(lang, "Đáp số:", "Answer:")}</b> <MathText text={answer} /></p>
          {second && (
            <>
              <p><b>{t(lang, "Bài tự giải thêm.", "One more to try.")}</b> <MathText text={drill2} /></p>
              <div className="read-switch">
                <button type="button" onClick={() => setOpen(open >= steps.length + 1 ? steps.length : steps.length + 1)}>{t(lang, "Gợi ý nhẹ", "Light hint")}</button>
                <button type="button" onClick={() => setOpen(open >= steps.length + steps2.length ? steps.length : steps.length + steps2.length)}>
                  {t(lang, "Lời giải", "Solution")}
                </button>
              </div>
              {open > steps.length ? (
                <ol className="steps">
                  {steps2?.slice(0, open - steps.length).map((step) => (
                    <li key={step}><MathText text={step} /></li>
                  ))}
                </ol>
              ) : null}
              {open > steps.length && open < steps.length + (steps2?.length ?? 0) ? (
                <button type="button" className="text-btn" onClick={() => setOpen(open + 1)}>{t(lang, "Bước tiếp", "Next step")}</button>
              ) : null}
              {open >= steps.length + (steps2?.length ?? 0) ? <p><b>{t(lang, "Đáp số:", "Answer:")}</b> <MathText text={answer2} /></p> : null}
            </>
          )}
        </>
      ) : null}
    </>
  );
}
