import { DataReview } from "./DataReview.tsx";
import { AccountingMath } from "./accountingMath/AccountingMath.tsx";
import { UiDesign } from "./uiDesign/UiDesign.tsx";
import { PersonalFinance } from "./personalFinance/PersonalFinance.tsx";
import { DcfStreams } from "./appliedFinance/DcfStreams.tsx";
import { InterestComparison } from "./appliedFinance/InterestComparison.tsx";
import { MmEasyProof } from "./MmEasyProof.tsx";
import { VietnamTax } from "./VietnamTax.tsx";
import { MmTheoremLab } from "./MmTheoremLab.tsx";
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
import { scienceLessons, type ScienceLayer } from "./lessons.ts";
import { MathText } from "../ui/MathText.tsx";
import { CodeTrace } from "./CodeTrace.tsx";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { FinanceLab } from "./FinanceLab.tsx";
import { scienceFoundations } from "./scienceFoundations.ts";
import { EconomicsMathLab } from "./EconomicsMathLab.tsx";
import { BookFairLab } from "./BookFairLab.tsx";
import { PositionLab } from "./PositionLab.tsx";
import { DataLab } from "./DataLab.tsx";
import { ScienceFieldwork } from "./Fieldwork.tsx";
import { ScienceChuyenDe } from "./ScienceChuyenDe.tsx";
import { MlAtlas } from "./mlAtlas/MlAtlas.tsx";
import { PyLibraries } from "./pyLibs/PyLibraries.tsx";
import { MathlibLessons } from "./mathlib/MathlibLessons.tsx";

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
  const reading = useReading("science");
  const intro = <Everyday id={id} reading={reading} />;
  if (id === "python") return <>{intro}<ProgrammingDesk translate={reading.translate} lang={lang} levels={LAYERS} /><PyLibraries lang={lang} /><MathlibLessons lang={lang} /><ScienceFieldwork id={id} /></>;
  return (
    <section className="sang-tao" aria-label={uiText(reading.language, "Bài luyện", "Practice")}>
      {intro}
      {id === "du-lieu" && <DataReview />}
      {(id === "tai-chinh" || id === "dinh-gia") && <>
        <InterestComparison lang={reading.comparing ? "en" : reading.language} />
        <DcfStreams lang={reading.comparing ? "en" : reading.language} />
      </>}
      {id === "tai-chinh" && <PersonalFinance lang={lang} />}
      {id === "ke-toan" && <AccountingMath lang={reading.comparing ? "en" : reading.language} />}
      {id === "lap-trinh-web" && <UiDesign lang={reading.comparing ? "en" : reading.language} />}
      {id === "cau-truc-von" && <MmEasyProof lang={lang} />}
      {id === "cau-truc-von" && <VietnamTax lang={reading.comparing ? "en" : reading.language} />}
      {id === "cau-truc-von" && <MmTheoremLab lang={lang} />}
      {editions && foundation ? (
        <section className="policy" aria-labelledby={`science-foundations-${id}`}>
          <h2 id={`science-foundations-${id}`}>{reading.translate(foundation.title)}</h2>
          <p>{reading.translate(foundation.introduction)}</p>
          <ul>
            {foundation.concepts.map((concept, index) => (
              <li key={concept.title}>
                <strong>{reading.translate(concept.title)}:</strong> {reading.translate(concept.description)}
                <ConceptPractice name={reading.translate(concept.title)} exercises={foundations[id]?.[editions.vi.concepts[index]!.title]} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <ScienceModels area={id} lang={lang} />
      {id === "du-lieu" && <DataLab lang={lang} />}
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
      {id === "ke-toan" && layer === "adv" && <NotebookLab lang={lang} />}
      {id === "tai-chinh" ? <><FinanceLab /><RegressionLab /><PositionLab lang={lang} /></> : null}
      {id === "may-hoc" && <MlAtlas lang={lang} />}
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
