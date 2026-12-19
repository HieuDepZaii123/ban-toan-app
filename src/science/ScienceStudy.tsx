import { Exercise } from "./ScienceExercise.tsx";
import { ProgrammingDesk } from "./ProgrammingDesk.tsx";
import { ModelLab } from "./ModelLab.tsx";
import { RegressionLab } from "./RegressionLab.tsx";
import { FinanceGlossary } from "./FinanceGlossary.tsx";
import { FinanceFormulas } from "./FinanceFormulas.tsx";
import { useState } from "react";
import type { ScienceId } from "./catalog.ts";
import { scienceLessons, type ScienceLayer } from "./lessons.ts";
import { MathText } from "../ui/MathText.tsx";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { FinanceLab } from "./FinanceLab.tsx";
import { scienceFoundations } from "./scienceFoundations.ts";

const LAYERS = [
  ["basic", "Cơ bản", "Foundations"],
  ["exam", "Chuẩn thi", "Exam practice"],
  ["adv", "Nâng cao", "Advanced"],
] as const;

export function ScienceStudy({ id }: { id: ScienceId }) {
  const lang = useLang();
  const lesson = scienceLessons[id];
  const foundation = id === "vat-ly" || id === "hoa" || id === "sinh-hoc" || id === "kinh-te" || id === "tai-chinh" || id === "ke-toan" || id === "thong-ke" ? scienceFoundations[id][lang] : null;
  const [layer, setLayer] = useState<(typeof LAYERS)[number][0]>("basic");
  if (id === "python") return <ProgrammingDesk lang={lang} levels={LAYERS} />;
  return (
    <section className="sang-tao" aria-label={t(lang, "Bài luyện", "Practice")}>
      {foundation ? (
        <section className="policy" aria-labelledby={`science-foundations-${id}`}>
          <h2 id={`science-foundations-${id}`}>{foundation.title}</h2>
          <p>{foundation.introduction}</p>
          <ul>
            {foundation.concepts.map((concept) => (
              <li key={concept.title}><strong>{concept.title}:</strong> {concept.description}</li>
            ))}
          </ul>
        </section>
      ) : null}
      <div className="read-switch" role="tablist" aria-label={t(lang, "Mức bài", "Lesson level")}>
        {LAYERS.map(([key, label, labelEn]) => (
          <button key={key} type="button" role="tab" aria-selected={layer === key} onClick={() => setLayer(key)}>
            {t(lang, label, labelEn)}
          </button>
        ))}
      </div>
      {["tai-chinh", "dinh-gia", "ke-toan", "cau-truc-von"].includes(id) && <FinanceGlossary />}
      {["tai-chinh", "dinh-gia", "ke-toan", "cau-truc-von"].includes(id) && <FinanceFormulas />}
      <LayerBody key={id + layer} layer={lesson[layer]} lang={lang} />
      {id === "ke-toan" && layer === "adv" && <NotebookLab lang={lang} />}
      {id === "tai-chinh" ? <><FinanceLab /><RegressionLab /></> : null}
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
      {layer.models && (
        <section className="policy">
          <h2>{t(lang, "Chọn chủ đề học máy", "Explore machine learning")}</h2>
          {layer.models.map(model => (
            <details key={model.title}>
              <summary><strong>{t(lang, model.title, model.titleEn)}</strong></summary>
              {(lang === "en" ? model.bitsEn : model.bits).map(bit => <p key={bit}><MathText text={bit} /></p>)}
              <ModelLab lab={model.lab} lang={lang} />
              <Exercise drill={model.drill} lang={lang} />
            </details>
          ))}
          <h2>{t(lang, "Nền tảng toán học", "Mathematical foundations")}</h2>
        </section>
      )}
      {bits.map((bit) => <p key={bit}><MathText text={bit} /></p>)}
      {layer.code ? <pre className="code-block">{layer.code}</pre> : null}
      {drills.map((drill, i) => (
        <Exercise key={drill.q} drill={drill} lang={lang} number={drills.length > 1 ? i + 1 : undefined} />
      ))}
    </>
  );
}
