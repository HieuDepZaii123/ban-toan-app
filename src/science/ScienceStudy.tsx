import { useState } from "react";
import type { ScienceId } from "./catalog.ts";
import { scienceLessons, type ScienceLayer } from "./lessons.ts";
import { MathText } from "../ui/MathText.tsx";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { FinanceLab } from "./FinanceLab.tsx";

const LAYERS = [
  ["basic", "Cơ bản", "Foundations"],
  ["exam", "Chuẩn thi", "Exam practice"],
  ["adv", "Nâng cao", "Advanced"],
] as const;

export function ScienceStudy({ id }: { id: ScienceId }) {
  const lang = useLang();
  const lesson = scienceLessons[id];
  const [layer, setLayer] = useState<(typeof LAYERS)[number][0]>("basic");
  return (
    <section className="sang-tao" aria-label={t(lang, "Bài luyện", "Practice")}>
      <div className="read-switch" role="tablist" aria-label={t(lang, "Mức bài", "Lesson level")}>
        {LAYERS.map(([key, label, labelEn]) => (
          <button key={key} type="button" role="tab" aria-selected={layer === key} onClick={() => setLayer(key)}>
            {t(lang, label, labelEn)}
          </button>
        ))}
      </div>
      <LayerBody key={layer} layer={lesson[layer]} lang={lang} />
      {id === "tai-chinh" ? <FinanceLab /> : null}
    </section>
  );
}

function LayerBody({ layer, lang }: { layer: ScienceLayer; lang: "vi" | "en" }) {
  const [open, setOpen] = useState(0);
  const bits = lang === "en" && layer.bitsEn ? layer.bitsEn : layer.bits;
  const drill = layer.drill;
  const steps = lang === "en" && drill.stepsEn ? drill.stepsEn : drill.steps;
  return (
    <>
      {bits.map((bit) => <p key={bit}><MathText text={bit} /></p>)}
      {layer.code ? <pre className="code-block">{layer.code}</pre> : null}
      <p><b>{t(lang, "Bài luyện.", "Practice.")}</b> <MathText text={lang === "en" ? drill.qEn ?? drill.q : drill.q} /></p>
      <div className="read-switch">
        <button type="button" onClick={() => setOpen(open > 0 ? 0 : 1)}>{t(lang, "Gợi ý", "Hint")}</button>
        <button type="button" onClick={() => setOpen(steps.length)}>{t(lang, "Lời giải", "Solution")}</button>
      </div>
      {open > 0 ? (
        <ol className="steps">
          {steps.slice(0, open).map((step) => <li key={step}><MathText text={step} /></li>)}
        </ol>
      ) : null}
      {open > 0 && open < steps.length ? (
        <button type="button" className="text-btn" onClick={() => setOpen(open + 1)}>{t(lang, "Bước tiếp", "Next step")}</button>
      ) : null}
      {open >= steps.length ? <p><b>{t(lang, "Đáp số:", "Answer:")}</b> <MathText text={lang === "en" ? drill.answerEn ?? drill.answer : drill.answer} /></p> : null}
    </>
  );
}
