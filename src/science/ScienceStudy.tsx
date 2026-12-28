import { scienceMore } from "./more.ts";
import { scienceWorked, type ScienceWorked } from "./worked.ts";
import { extraSciences, type ExtraScienceId, type PracticeScienceId } from "./catalog.ts";
import { ConceptPractice } from "../ui/ConceptPractice.tsx";
import foundations from "../content/applications/foundations.ts";
import { uiText } from "../ui/interfaceLanguage.ts";
import { Everyday } from "../content/i18n/Everyday.tsx";
import { useReading } from "../content/i18n/useReading.ts";
import { MarketLab } from "./MarketLab.tsx";
import { PricePhysicsBridge, PricePhysicsLab } from "./PricePhysicsLab.tsx";
import { PhysicsConceptsLab } from "./PhysicsConceptsLab.tsx";
import { Exercise } from "./ScienceExercise.tsx";
import { ProgrammingDesk } from "./ProgrammingDesk.tsx";
import { ModelLab } from "./ModelLab.tsx";
import { ScienceModels } from "./ScienceModels.tsx";
import { RegressionLab } from "./RegressionLab.tsx";
import { FinanceGlossary } from "./FinanceGlossary.tsx";
import { FinanceFormulas } from "./FinanceFormulas.tsx";
import { useState } from "react";
import type { ScienceId } from "./catalog.ts";
import { extraLessons } from "./extra.ts";
import { scienceLessons, type ScienceLayer, type ScienceDrill } from "./lessons.ts";
import { MathText } from "../ui/MathText.tsx";
import { CodeTrace } from "./CodeTrace.tsx";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { FinanceLab } from "./FinanceLab.tsx";
import { scienceFoundations } from "./scienceFoundations.ts";
import { EconomicsMathLab } from "./EconomicsMathLab.tsx";
import { BookFairLab } from "./BookFairLab.tsx";
import { PositionLab } from "./PositionLab.tsx";
import { ScienceFieldwork } from "./Fieldwork.tsx";
import { ScienceChuyenDe } from "./ScienceChuyenDe.tsx";

const supplementArea: Record<ExtraScienceId, ScienceId> = {
  sinh: "sinh-hoc", "thuat-toan": "thuat-toan", "song-quang": "vat-ly", "nhiet-khi": "vat-ly",
};

const LAYERS = [
  ["basic", "Cơ bản", "Foundations"],
  ["exam", "Chuẩn thi", "Exam practice"],
  ["adv", "Nâng cao", "Advanced"],
] as const;

export function ScienceStudy({ id }: { id: ScienceId }) {
  const lang = useLang();
  const lesson = scienceLessons[id];
  const editions = id === "vat-ly" || id === "hoa" || id === "sinh-hoc" || id === "kinh-te" || id === "tai-chinh" || id === "ke-toan" || id === "thong-ke" ? scienceFoundations[id] : null;
  const foundation = editions?.[lang];
  const [layer, setLayer] = useState<(typeof LAYERS)[number][0]>("basic");
  const extra = (key: ScienceId): key is PracticeScienceId => Object.hasOwn(scienceMore, key) && !Object.hasOwn(extraLessons, key);
  const more = extra(id) ? scienceMore[id][layer] : null;
  const worked = extra(id) ? scienceWorked[id][layer] : null;
  const reading = useReading("science");
  const intro = <Everyday id={id} reading={reading} />;
  const [supplement, setSupplement] = useState("");
  const [showMore, setShowMore] = useState(false);
  if (id === "python") return <>
    {intro}
    <ProgrammingDesk translate={reading.translate} lang={lang} levels={LAYERS} />
    <details onToggle={event => setShowMore(event.currentTarget.open)}>
      <summary>{t(lang, "Bài luyện bổ sung", "Extra practice")}</summary>
      {showMore && LAYERS.map(([key, vi, en]) => <details key={key}>
        <summary>{t(lang, vi, en)}</summary>
        <PythonPractice level={key} />
      </details>)}
    </details>
    <ScienceFieldwork id={id} />
  </>;
  return (
    <section className="sang-tao" aria-label={uiText(reading.language, "Bài luyện", "Practice")}>
      {intro}
      {editions && foundation ? (
        <section className="policy" aria-labelledby={`science-foundations-${id}`}>
          <h2 id={`science-foundations-${id}`}>{reading.translate(foundation.title)}</h2>
          <p>{reading.translate(foundation.introduction)}</p>
          <ul>
            {foundation.concepts.map((concept, index) => (
              <li key={concept.title}>
                <strong>{reading.translate(concept.title)}:</strong> {reading.translate(concept.description)}
                <ConceptPractice name={reading.translate(concept.title)} exercise={foundations[id]?.[editions.vi.concepts[index]!.title]} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <ScienceModels area={id} lang={lang} />
      {id === "kinh-te" && <>
        <EconomicsMathLab lang={lang} />
        <BookFairLab lang={lang} />
      </>}
      {id === "vat-ly" && <PhysicsConceptsLab lang={lang} />}
      {id === "vat-ly" && <PricePhysicsBridge lang={lang} />}
      <div className="read-switch" role="tablist" aria-label={uiText(reading.language, "Mức bài", "Lesson level")}>
        {LAYERS.map(([key, label, labelEn]) => (
          <button key={key} type="button" role="tab" aria-selected={layer === key} onClick={() => setLayer(key)}>
            {uiText(reading.language, label, labelEn)}
          </button>
        ))}
      </div>
      {["tai-chinh", "dinh-gia", "ke-toan", "cau-truc-von"].includes(id) && <FinanceGlossary />}
      {["tai-chinh", "dinh-gia", "ke-toan", "cau-truc-von"].includes(id) && <FinanceFormulas />}
      {id === "tai-chinh" && <MarketLab key={layer} level={layer} lang={lang} />}
      {id === "tai-chinh" && <PricePhysicsLab lang={lang} />}
      <LayerBody language={reading.language} key={id + layer} layer={translateLayer(lesson[layer], reading.translate)} lang={lang} />
      {more && worked && <section key={id + layer + "-practice"} lang="vi">
        {more.bits.map(bit => <p key={bit}><MathText text={bit} /></p>)}
        {more.code && <CodeTrace code={more.code} lang={lang} />}
        <WorkedBox worked={worked} />
        {more.drills.map((drill, index) => <DrillBox key={drill.q} drill={drill} label={t(lang, "Bài luyện ", "Practice ") + (index + 1)} />)}
      </section>}
      {extraSciences.filter(item => supplementArea[item.id] === id).map(item => {
        const topic = extraLessons[item.id][layer];
        const practice = scienceMore[item.id][layer];
        const key = item.id + layer;
        return <details key={key} lang="vi" onToggle={event => {
          const open = event.currentTarget.open;
          setSupplement(current => open ? key : current === key ? "" : current);
        }}>
          <summary>{t(lang, item.title, item.titleEn)}</summary>
          {supplement === key && <>
          <LayerBody language={reading.language} layer={translateLayer(topic, reading.translate)} lang={lang} />
          {practice.bits.map(bit => <p key={bit}><MathText text={bit} /></p>)}
          {practice.code && <CodeTrace code={practice.code} lang={lang} />}
          <WorkedBox worked={scienceWorked[item.id][layer]} />
          {practice.drills.map((drill, index) => <DrillBox key={drill.q} drill={drill} label={t(lang, "Bài luyện ", "Practice ") + (index + 1)} />)}
          </>}
        </details>;
      })}
      {id === "ke-toan" && layer === "adv" && <NotebookLab lang={lang} />}
      {id === "tai-chinh" ? <><FinanceLab /><RegressionLab /><PositionLab lang={lang} /></> : null}
      <ScienceChuyenDe area={id} lang={lang} />
      <ScienceFieldwork id={id} />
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

function translateLayer(layer: ScienceLayer, translate: (s: string) => string): ScienceLayer {
  function drill(item: ScienceLayer["drill"]) {
    return {
      ...item,
      qEn: translate(item.qEn ?? item.q),
      answerEn: translate(item.answerEn ?? item.answer),
      stepsEn: (item.stepsEn ?? item.steps).map(translate),
    };
  }
  return {
    ...layer,
    drill: drill(layer.drill),
    bitsEn: (layer.bitsEn ?? layer.bits).map(translate),
    ...(layer.models ? { models: layer.models.map(model => ({
      ...model,
      titleEn: translate(model.titleEn),
      bitsEn: model.bitsEn.map(translate),
      drill: drill(model.drill),
    })) } : {}),
    ...(layer.extraDrills ? { extraDrills: layer.extraDrills.map(drill) } : {}),
  };
}

function LayerBody({ layer, lang, language }: { language: ReturnType<typeof useReading>["language"]; layer: ScienceLayer; lang: "vi" | "en" }) {
  const bits = lang === "en" && layer.bitsEn ? layer.bitsEn : layer.bits;
  const drills = [layer.drill, ...(layer.extraDrills ?? [])];
  return (
    <>
      {layer.models && (
        <section className="policy">
          <h2>{uiText(language, "Chọn chủ đề học máy", "Explore machine learning")}</h2>
          {layer.models.map(model => (
            <details key={model.title}>
              <summary><strong>{t(lang, model.title, model.titleEn)}</strong></summary>
              {(lang === "en" ? model.bitsEn : model.bits).map(bit => <p key={bit}><MathText text={bit} /></p>)}
              <ModelLab lab={model.lab} lang={lang} />
              <Exercise drill={model.drill} lang={lang} />
            </details>
          ))}
          <h2>{uiText(language, "Nền tảng toán học", "Mathematical foundations")}</h2>
        </section>
      )}
      {bits.map((bit) => <p key={bit}><MathText text={bit} /></p>)}
      {layer.code ? <CodeTrace code={layer.code} lang={lang} /> : null}
      {drills.map((drill, i) => (
        <Exercise key={drill.q} drill={drill} lang={lang} number={drills.length > 1 ? i + 1 : undefined} />
      ))}
    </>
  );
}

function WorkedBox({ worked }: { worked: ScienceWorked }) {
  const lang = useLang();
  return (
    <div className="science-drill science-worked">
      <p><b>{lang === "en" ? "Worked example." : "Ví dụ có lời giải."}</b> <MathText text={worked.q} /></p>
      <ol className="steps">
        {worked.steps.map((step) => (
          <li key={step.claim}>
            <MathText text={step.claim} />
            <br /><small><MathText text={step.why} /></small>
          </li>
        ))}
      </ol>
      <p><b>{lang === "en" ? "Answer:" : "Đáp số:"}</b> <MathText text={worked.answer} /></p>
      <p><b>{lang === "en" ? "Common mistake:" : "Lỗi hay gặp:"}</b> <MathText text={worked.pitfall} /></p>
    </div>
  );
}

function DrillBox({ drill, label }: { drill: ScienceDrill; label: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="science-drill">
      <p><b>{label}</b> <MathText text={drill.q} /></p>
      <div className="read-switch">
        <button type="button" aria-expanded={open > 0} onClick={() => setOpen(open > 0 ? 0 : 1)}>Gợi ý</button>
        <button type="button" onClick={() => setOpen(drill.steps.length)}>Lời giải</button>
      </div>
      {open > 0 ? (
        <ol className="steps">
          {drill.steps.slice(0, open).map((step) => <li key={step}><MathText text={step} /></li>)}
        </ol>
      ) : null}
      {open > 0 && open < drill.steps.length ? (
        <button type="button" className="text-btn" onClick={() => setOpen(open + 1)}>Bước tiếp</button>
      ) : null}
      {open >= drill.steps.length ? <p><b>Đáp số:</b> <MathText text={drill.answer} /></p> : null}
    </div>
  );
}

function PythonPractice({ level }: { level: keyof typeof scienceMore.python }) {
  const more = scienceMore.python[level];
  const lang = useLang();
  return <section lang="vi">
    {more.bits.map(bit => <p key={bit}><MathText text={bit} /></p>)}
    {more.code && <CodeTrace code={more.code} lang={lang} />}
    <WorkedBox worked={scienceWorked.python[level]} />
    {more.drills.map((drill, i) => <DrillBox key={drill.q} drill={drill} label={"Bài luyện " + (i + 1)} />)}
  </section>;
}
