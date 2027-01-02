import { lazy, Suspense, useId, useEffect, useRef, useState, type ComponentProps, type ComponentType, type LazyExoticComponent, type ReactNode } from "react";
import { ConceptPractice } from "../ui/ConceptPractice.tsx";
import foundations from "../content/applications/foundations.ts";
import { uiText } from "../ui/interfaceLanguage.ts";
import { Everyday } from "../content/i18n/Everyday.tsx";
import { useReading } from "../content/i18n/useReading.ts";
import { Exercise } from "./ScienceExercise.tsx";
import { ScienceModels } from "./ScienceModels.tsx";
import type { ScienceId } from "./catalog.ts";
import { scienceLessons, type ScienceLayer } from "./lessons.ts";
import { MathText } from "../ui/MathText.tsx";
import { CodeTrace } from "./CodeTrace.tsx";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { scienceFoundations } from "./scienceFoundations.ts";
import { ScienceFieldwork } from "./Fieldwork.tsx";
import { registerToolPreload } from "./toolPreload.ts";

// Each area's tools load on their own, so a phone on a slow network downloads only the area it opens.
// A tool that has already loaded renders at once; otherwise it suspends until its file arrives.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function named<M extends Record<K, ComponentType<any>>, K extends keyof M>(load: () => Promise<M>, key: K): ComponentType<ComponentProps<M[K]>> {
  let ready: M[K] | null = null;
  const fetch = () => load().then((mod) => { ready = mod[key]; return mod; });
  const Lazy: LazyExoticComponent<M[K]> = lazy(() => fetch().then((mod) => ({ default: mod[key] })));
  registerToolPreload(fetch);
  function Tool(props: ComponentProps<M[K]>) {
    const [Loaded] = useState(() => ready);
    const C = (Loaded ?? Lazy) as ComponentType<ComponentProps<M[K]>>;
    return <C {...props} />;
  }
  return Tool;
}
const AccountingMath = named(() => import("./accountingMath/AccountingMath.tsx"), "AccountingMath");
const UiDesign = named(() => import("./uiDesign/UiDesign.tsx"), "UiDesign");
const PersonalFinance = named(() => import("./personalFinance/PersonalFinance.tsx"), "PersonalFinance");
const DcfStreams = named(() => import("./appliedFinance/DcfStreams.tsx"), "DcfStreams");
const InterestComparison = named(() => import("./appliedFinance/InterestComparison.tsx"), "InterestComparison");
const MmEasyProof = named(() => import("./MmEasyProof.tsx"), "MmEasyProof");
const VietnamTax = named(() => import("./VietnamTax.tsx"), "VietnamTax");
const MmTheoremLab = named(() => import("./MmTheoremLab.tsx"), "MmTheoremLab");
const MarketLab = named(() => import("./MarketLab.tsx"), "MarketLab");
const PricePhysicsBridge = named(() => import("./PricePhysicsLab.tsx"), "PricePhysicsBridge");
const PricePhysicsLab = named(() => import("./PricePhysicsLab.tsx"), "PricePhysicsLab");
const PhysicsConceptsLab = named(() => import("./PhysicsConceptsLab.tsx"), "PhysicsConceptsLab");
const ProgrammingDesk = named(() => import("./ProgrammingDesk.tsx"), "ProgrammingDesk");
const ModelLab = named(() => import("./ModelLab.tsx"), "ModelLab");
const RegressionLab = named(() => import("./RegressionLab.tsx"), "RegressionLab");
const FinanceGlossary = named(() => import("./FinanceGlossary.tsx"), "FinanceGlossary");
const FinanceFormulas = named(() => import("./FinanceFormulas.tsx"), "FinanceFormulas");
const FinanceLab = named(() => import("./FinanceLab.tsx"), "FinanceLab");
const EconomicsMathLab = named(() => import("./EconomicsMathLab.tsx"), "EconomicsMathLab");
const BookFairLab = named(() => import("./BookFairLab.tsx"), "BookFairLab");
const PositionLab = named(() => import("./PositionLab.tsx"), "PositionLab");
const ScienceChuyenDe = named(() => import("./ScienceChuyenDe.tsx"), "ScienceChuyenDe");
const MlAtlas = named(() => import("./mlAtlas/MlAtlas.tsx"), "MlAtlas");
const PyLibraries = named(() => import("./pyLibs/PyLibraries.tsx"), "PyLibraries");
const MathlibLessons = named(() => import("./mathlib/MathlibLessons.tsx"), "MathlibLessons");
const DataLab = named(() => import("./DataLab.tsx"), "DataLab");

/** A visible line while a tool's code arrives, then a jump to a #link that points inside the tool. */
function Lab({ lang, children }: { lang: "vi" | "en"; children: ReactNode }) {
  return (
    <Suspense fallback={<p className="lab-loading" role="status"><span className="page-preview-dot" aria-hidden="true" />{t(lang, "Đang tải công cụ…", "Loading the tool…")}</p>}>
      {children}
      <ScrollToHash />
    </Suspense>
  );
}

function ScrollToHash() {
  const done = useRef(false);
  useEffect(() => {
    if (done.current || typeof window === "undefined" || !window.location.hash) return;
    done.current = true;
    let id = "";
    try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    if (target && target.getBoundingClientRect().top > window.innerHeight) target.scrollIntoView?.({ block: "start" });
  }, []);
  return null;
}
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
  type Level = (typeof LAYERS)[number][0];
  const levelKey = "ban-toan:science:level:" + id;
  const [layer, selectLayer] = useState<Level>(() => {
    try {
      const saved = localStorage.getItem(levelKey);
      return LAYERS.find(([key]) => key === saved)?.[0] ?? "basic";
    } catch { return "basic"; }
  });
  function setLayer(next: Level) {
    selectLayer(next);
    try { localStorage.setItem(levelKey, next); } catch { /* Continue in memory. */ }
  }
  const levelId = useId();
  const reading = useReading("science");
  const intro = <Everyday id={id} reading={reading} />;
  if (id === "python") return (
    <>
      {intro}
      <ScienceModels area={id} lang={lang} />
      <Lab lang={lang}>
        <ProgrammingDesk translate={reading.translate} lang={lang} levels={LAYERS} />
        <PyLibraries lang={lang} />
        <MathlibLessons lang={lang} />
      </Lab>
      <ScienceFieldwork id={id} />
    </>
  );
  return (
    <section className="sang-tao" aria-label={uiText(reading.language, "Bài luyện", "Practice")}>
      {intro}
      <ScienceModels area={id} lang={lang} />
      {(id === "tai-chinh" || id === "dinh-gia") && <Lab lang={lang}>
        <InterestComparison lang={reading.comparing ? "en" : reading.language} />
        <DcfStreams lang={reading.comparing ? "en" : reading.language} />
        {id === "tai-chinh" && <PersonalFinance lang={lang} />}
      </Lab>}
      {id === "ke-toan" && <Lab lang={lang}><AccountingMath lang={reading.comparing ? "en" : reading.language} /></Lab>}
      {id === "lap-trinh-web" && <Lab lang={lang}><UiDesign lang={reading.comparing ? "en" : reading.language} /></Lab>}
      {id === "cau-truc-von" && <Lab lang={lang}>
        <MmEasyProof lang={lang} />
        <VietnamTax lang={reading.comparing ? "en" : reading.language} />
        <MmTheoremLab lang={lang} />
      </Lab>}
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
      {id === "du-lieu" && <Lab lang={lang}><DataLab lang={lang} /></Lab>}
      {id === "kinh-te" && <Lab lang={lang}>
        <EconomicsMathLab lang={lang} />
        <BookFairLab lang={lang} />
      </Lab>}
      {id === "vat-ly" && <Lab lang={lang}>
        <PhysicsConceptsLab lang={lang} />
        <PricePhysicsBridge lang={lang} />
      </Lab>}
      <div id="muc-bai" className="read-switch topic-anchor" role="tablist" aria-label={uiText(reading.language, "Mức bài", "Lesson level")}>
        {LAYERS.map(([key, label, labelEn], i) => (
          <button key={key} type="button" role="tab" aria-selected={layer === key}
            id={levelId + key} aria-controls={levelId + "panel"} tabIndex={layer === key ? 0 : -1}
            onKeyDown={event => {
              const n = LAYERS.length;
              const next = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[event.key];
              if (next === undefined) return;
              event.preventDefault();
              setLayer(LAYERS[next]![0]);
              event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
            }} onClick={() => setLayer(key)}>
            {uiText(reading.language, label, labelEn)}
          </button>
        ))}
      </div>
      <div role="tabpanel" tabIndex={0} id={levelId + "panel"} aria-labelledby={levelId + layer}>
      {["tai-chinh", "dinh-gia", "ke-toan", "cau-truc-von"].includes(id) && <Lab lang={lang}>
        <FinanceGlossary />
        <FinanceFormulas />
      </Lab>}
      {id === "tai-chinh" && <Lab lang={lang}>
        <MarketLab key={layer} level={layer} lang={lang} />
        <PricePhysicsLab lang={lang} />
      </Lab>}
      <LayerBody language={reading.language} key={id + layer} layer={translateLayer(lesson[layer], reading.translate)} lang={lang} />
      {id === "ke-toan" && layer === "adv" && <NotebookLab lang={lang} />}
      </div>
      {id === "tai-chinh" ? <Lab lang={lang}><FinanceLab /><RegressionLab /><PositionLab lang={lang} /></Lab> : null}
      {id === "may-hoc" && <Lab lang={lang}><MlAtlas lang={lang} /></Lab>}
      <Suspense fallback={null}><ScienceChuyenDe area={id} lang={lang} /><ScrollToHash /></Suspense>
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
              <Lab lang={lang}><ModelLab lab={model.lab} lang={lang} /></Lab>
              <Exercise drill={model.drill} lang={lang} />
            </details>
          ))}
          <h2>{uiText(language, "Nền tảng toán học", "Mathematical foundations")}</h2>
        </section>
      )}
      {bits.map((bit) => <p key={bit}><MathText text={bit} /></p>)}
      {layer.code ? <CodeTrace code={layer.code} lang={lang} /> : null}
      <div id="bai-luyen" className="topic-anchor" tabIndex={-1}>
        {drills.map((drill, i) => (
          <Exercise key={drill.q} drill={drill} lang={lang} number={drills.length > 1 ? i + 1 : undefined} />
        ))}
      </div>
    </>
  );
}
