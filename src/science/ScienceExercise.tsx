import { useReading } from "../content/i18n/useReading.ts";
import { useState, type ReactNode } from "react";
import type { ScienceLayer } from "./lessons.ts";
import { MathText } from "../ui/MathText.tsx";
import { uiText as t, useInterfaceLanguage } from "../ui/interfaceLanguage.ts";

export function Exercise({ drill, lang, number, children }: { drill: ScienceLayer["drill"]; lang: "vi" | "en"; number?: number; children?: ReactNode }) {
  const ui = useInterfaceLanguage();
  const [open, setOpen] = useState(0);
  const { translate } = useReading("sciencePractice");
  const steps = lang === "en" && drill.stepsEn ? drill.stepsEn.map(translate) : drill.steps;
  const label = t(ui, "Bài luyện", "Practice") + (number ? " " + number : "");
  return (
    <div role="group" aria-label={label}>
      <p><b>{label}.</b> <MathText text={lang === "en" ? translate(drill.qEn ?? drill.q) : drill.q} /></p>
      {children}
      <div className="read-switch">
        <button type="button" aria-expanded={open > 0} onClick={() => setOpen(open > 0 ? 0 : 1)}>{t(ui, "Gợi ý", "Hint")}</button>
        <button type="button" aria-expanded={open === steps.length} onClick={() => setOpen(open === steps.length ? 0 : steps.length)}>
          {open === steps.length ? t(ui, "Ẩn lời giải", "Hide solution") : t(ui, "Lời giải", "Solution")}
        </button>
      </div>
      {open > 0 ? (
        <ol className="steps">
          {steps.slice(0, open).map((step) => <li key={step}><MathText text={step} /></li>)}
        </ol>
      ) : null}
      {open > 0 && open < steps.length ? (
        <button type="button" className="text-btn" onClick={() => setOpen(open + 1)}>{t(ui, "Bước tiếp", "Next step")}</button>
      ) : null}
      {open >= steps.length ? <p><b>{t(ui, "Đáp số:", "Answer:")}</b> <MathText text={lang === "en" ? translate(drill.answerEn ?? drill.answer) : drill.answer} /></p> : null}
    </div>
  );
}
