import { FinanceGlossary } from "./FinanceGlossary.tsx";
import { FinanceFormulas } from "./FinanceFormulas.tsx";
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
      {["tai-chinh", "dinh-gia", "ke-toan", "cau-truc-von"].includes(id) && (
        <>
          <FinanceGlossary />
          <FinanceFormulas />
        </>
      )}
      <LayerBody key={id + layer} layer={lesson[layer]} lang={lang} />
      {id === "ke-toan" && layer === "adv" && <NotebookLab lang={lang} />}
      {id === "tai-chinh" ? <FinanceLab /> : null}
    </section>
  );
}

function NotebookLab({ lang }: { lang: "vi" | "en" }) {
  const key = "ban-toan:ke-toan:books";
  const [q, setQ] = useState(() => {
    try {
      const n = Number(localStorage.getItem(key) ?? 120);
      if (Number.isInteger(n) && n >= 0 && n <= 300) return n;
    } catch { /* Storage may be unavailable. */ }
    return 120;
  });
  const sales = 50 * q;
  const cost = 3000 + 30 * q;
  const fmt = (n: number) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
  return <fieldset>
    <legend>{t(lang, "Thử bán sổ tay · nghìn đồng/tháng", "Notebook sales · thousand VND/month")}</legend>
    <label>{t(lang, "Số cuốn bán được", "Books sold")} · {q}
      <input style={{width:"100%"}} type="range" min={0} max={300} value={q} onChange={e => {
        const value = e.currentTarget.valueAsNumber;
        setQ(value);
        try { localStorage.setItem(key, String(value)); } catch { /* Keep in memory. */ }
      }} />
    </label>
    {([ [t(lang,"Doanh thu","Revenue"),sales,"#087c70"], [t(lang,"Tổng chi phí","Total costs"),cost,"#ba5723"] ] as const).map(([name,value,color]) =>
      <p key={name}>{name} · {fmt(value)}
        <span style={{display:"block",background:"#8882"}}><span style={{display:"block",height:12,width:value/150+"%",background:color}} /></span>
      </p>)}
    <output>{sales === cost ? t(lang,"Hòa vốn","Break-even") : t(lang,"Lợi nhuận","Profit") + " = " + fmt(sales-cost)}</output>
    <p>{t(lang,"Thử kéo từ 149 đến 151 cuốn. Khi nào hai thanh dài bằng nhau?", "Try 149 to 151 books. When are the bars equal?")}</p>
  </fieldset>;
}

function LayerBody({ layer, lang }: { layer: ScienceLayer; lang: "vi" | "en" }) {
  const bits = lang === "en" && layer.bitsEn ? layer.bitsEn : layer.bits;
  const drills = [layer.drill, ...(layer.extraDrills ?? [])];
  return (
    <>
      {bits.map((bit) => <p key={bit}><MathText text={bit} /></p>)}
      {layer.code ? <pre className="code-block">{layer.code}</pre> : null}
      {drills.map((drill, i) => (
        <Exercise key={drill.q} drill={drill} lang={lang} number={drills.length > 1 ? i + 1 : undefined} />
      ))}
    </>
  );
}

function Exercise({ drill, lang, number }: { drill: ScienceLayer["drill"]; lang: "vi" | "en"; number?: number }) {
  const [open, setOpen] = useState(0);
  const steps = lang === "en" && drill.stepsEn ? drill.stepsEn : drill.steps;
  const label = t(lang, "Bài luyện", "Practice") + (number ? " " + number : "");
  return (
    <div role="group" aria-label={label}>
      <p><b>{label}.</b> <MathText text={lang === "en" ? drill.qEn ?? drill.q : drill.q} /></p>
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
    </div>
  );
}
