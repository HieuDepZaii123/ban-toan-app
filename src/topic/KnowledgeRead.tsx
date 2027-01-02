import { ConceptPractice } from "../ui/ConceptPractice.tsx";
import { loadApplications } from "../content/applications/load.ts";
import type { Applications } from "../content/applications/types.ts";
import { uiText as t, useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { Everyday } from "../content/i18n/Everyday.tsx";
import { useReading } from "../content/i18n/useReading.ts";
import { useEffect, useMemo, useState } from "react";
import { topicById } from "../content/catalog.ts";
import { localizeKnowledge } from "../content/i18n/en.ts";
import { useKnowledgeEn } from "../content/i18n/useEn.ts";
import { hasKnowledge, loadKnowledge, UNIVERSITY_IDS } from "../content/knowledge/index.ts";
import { KNOWLEDGE_STORIES } from "../content/knowledge/stories.ts";
import type { KnowKind, TopicKnowledge } from "../content/knowledge/types.ts";
import { A } from "../lib/route.tsx";

import { simulationHref, titleFor, topicSimulations } from "../simulations/catalog.ts";
import type { CardId } from "../content/cards.ts";
import { MathText } from "../ui/MathText.tsx";
import { RealWorldCard } from "../ui/RealWorldCard.tsx";
import type { RealWorld } from "../content/realWorldCalc.ts";
import { useLang } from "../ui/useLang.ts";

const KIND_LABEL: Record<KnowKind, string> = {
  "dinh-nghia": "Định nghĩa",
  "dinh-ly": "Định lí",
  "cong-thuc": "Công thức",
  "tinh-chat": "Tính chất",
  "cach-lam": "Cách làm",
  "luu-y": "Lưu ý",
  "vi-du": "Ví dụ",
};

const KIND_LABEL_EN: Record<KnowKind, string> = {
  "dinh-nghia": "Definition",
  "dinh-ly": "Theorem",
  "cong-thuc": "Formula",
  "tinh-chat": "Property",
  "cach-lam": "Method",
  "luu-y": "Note",
  "vi-du": "Example",
};

/** Tên phần suy luận theo loại mục: định lí thì chứng minh, công thức thì suy ra, còn lại là giải thích. */
const WHY_LABEL: Partial<Record<KnowKind, string>> = {
  "dinh-ly": "Chứng minh từng bước",
  "cong-thuc": "Công thức này từ đâu ra",
};

/** Thứ tự phụ thuộc kiến thức theo math-foundations.txt mục 15. */
const KNOWLEDGE_STAGE: Record<string, { stage: number; label: string }> = {
  quadratic: { stage: 2, label: "Đại số và hàm số" },
  ineq: { stage: 2, label: "Đại số và hàm số" },
  exp: { stage: 2, label: "Đại số và hàm số" },
  sequence: { stage: 2, label: "Đại số và hàm số" },
  combo: { stage: 2, label: "Đại số và hàm số" },
  trig: { stage: 3, label: "Hình học / Lượng giác" },
  vector: { stage: 3, label: "Hình học / Lượng giác" },
  analytic: { stage: 3, label: "Hình học / Lượng giác" },
  triangle: { stage: 3, label: "Hình học / Lượng giác" },
  limit: { stage: 4, label: "Giải tích và đại số tuyến tính" },
  derivative: { stage: 4, label: "Giải tích và đại số tuyến tính" },
  survey: { stage: 4, label: "Giải tích và đại số tuyến tính" },
  integral: { stage: 4, label: "Giải tích và đại số tuyến tính" },
  "linear-algebra": { stage: 4, label: "Giải tích và đại số tuyến tính" },
  "calculus-advanced": { stage: 4, label: "Giải tích và đại số tuyến tính" },
  probability: { stage: 5, label: "Xác suất / Thống kê chuyên sâu" },
  "thong-ke": { stage: 5, label: "Xác suất / Thống kê chuyên sâu" },
  distributions: { stage: 5, label: "Xác suất / Thống kê chuyên sâu" },
  "probability-advanced": { stage: 5, label: "Xác suất / Thống kê chuyên sâu" },
  linearalgebra: { stage: 4, label: "Giải tích và đại số tuyến tính" },
  calculusadvanced: { stage: 4, label: "Giải tích và đại số tuyến tính" },
  probabilityadvanced: { stage: 5, label: "Xác suất / Thống kê chuyên sâu" },
};

const STAGE_ORDER: { stage: number; label: string }[] = [
  { stage: 1, label: "Logic và số học" },
  { stage: 2, label: "Đại số và hàm số" },
  { stage: 3, label: "Hình học / Lượng giác" },
  { stage: 4, label: "Giải tích và đại số tuyến tính" },
  { stage: 5, label: "Xác suất / Thống kê chuyên sâu" },
];

/** Kiến thức tổng quát và chi tiết của một chuyên đề, đặt giữa bài giảng ngắn và phần Dạng bài. */
export function KnowledgeRead({ topicId }: { topicId: string }) {
  const uiLang = useLang();
  const lang = UNIVERSITY_IDS.includes(topicId) ? "vi" : uiLang;
  const ui = useInterfaceLanguage();
  const reading = useReading(topicId, useKnowledgeEn(topicId, lang));
  const enDict = reading.dict;
  const [loaded, setLoaded] = useState<{ id: string; data: TopicKnowledge | null } | null>(null);

  const [practice, setPractice] = useState<{ id: string; bank: Applications }>();
  const [realWorld, setRealWorld] = useState<{ id: string; of: (title: string) => RealWorld | undefined }>();

  useEffect(() => {
    if (!hasKnowledge(topicId)) return;
    let live = true;
    loadKnowledge(topicId).then(
      (data) => { if (live) setLoaded({ id: topicId, data }); },
      () => { if (live) setLoaded({ id: topicId, data: null }); },
    );
    // An unavailable exercise chunk must not prevent reading the lesson offline.
    void loadApplications(topicId).then((bank) => {
      if (live) setPractice({ id: topicId, bank });
    }).catch(() => { if (live) setPractice(undefined); });
    void import("../content/applications/realWorldTopics.ts").then(({ realWorldForSection }) => {
      if (live) setRealWorld({ id: topicId, of: (title) => realWorldForSection(topicId, title) });
    }).catch(() => { if (live) setRealWorld(undefined); });
    return () => { live = false; };
  }, [topicId]);

  const rawPack = loaded?.id === topicId ? loaded.data : null;
  function exerciseFor(section: number, at: number) {
    const original = rawPack?.sections[section];
    const item = original?.items[at];
    if (!original || !item || practice?.id !== topicId) return;
    return practice.bank[original.title]?.[item.title ?? item.text];
  }

  const pack = useMemo(
    () => (rawPack && lang === "en" && enDict ? localizeKnowledge(rawPack, enDict) : rawPack),
    [rawPack, lang, enDict],
  );
  if (!hasKnowledge(topicId)) return null;
  if (!pack) {
    return loaded?.id === topicId
      ? null
      : <p className="lecture-note">{t(ui, "Đang mở phần kiến thức…", "Opening this knowledge section…")}</p>;
  }
  if (lang === "en" && !enDict) {
    return <p className="lecture-note">{t(ui, "Đang mở phần kiến thức…", "Opening this knowledge section…")}</p>;
  }
  const kindLabel = lang === "en" ? KIND_LABEL_EN : KIND_LABEL;
  const sim = Object.hasOwn(topicSimulations, topicId) ? topicId as CardId : undefined;

  return (
    <section className="knowledge" aria-labelledby="knowledge-title">
      <h2 id="knowledge-title">{t(ui, "Kiến thức tổng quát và chi tiết", "Overview and details")}</h2>
      <Everyday id={topicId} reading={reading} />
      {KNOWLEDGE_STORIES[topicId] ? (
        <div className="kn-story">
          <h3>{t(ui, "Câu chuyện kiến thức", "The story of this topic")}</h3>
          {KNOWLEDGE_STORIES[topicId][lang].map((paragraph) => (
            <p key={paragraph}><MathText text={paragraph} /></p>
          ))}
        </div>
      ) : null}
      {lang === "vi" ? <p className="lecture-note"><a href={`/en/t/${topicId}`} lang="en">English edition</a></p> : null}
      <div className="kn-path">
        <h3>{t(ui, "Đường dẫn kiến thức", "Knowledge path")}</h3>
        <p className="lecture-note">{t(ui, "Học theo thứ tự từ trên xuống: mỗi chặng dựa vào chặng trước.", "Top to bottom: each stage builds on the one before.")}</p>
        <ol className="kn-stage-list">
          {STAGE_ORDER.map((stage) => {
            const at = stage.stage;
            const current = KNOWLEDGE_STAGE[topicId]?.stage === at;
            // Only topics that exist, once each: the table also holds old ids without hyphens for saved links.
            const members = Object.entries(KNOWLEDGE_STAGE)
              .filter(([id, info]) => info.stage === at && topicById(id))
              .map(([id]) => [id, topicById(id)] as [string, ReturnType<typeof topicById>])
              .filter(([, topic], i, all) => all.findIndex(([, other]) => (other?.title ?? other?.titleEn) === (topic?.title ?? topic?.titleEn)) === i);
            return (
              <li key={at} className={current ? "kn-stage current" : "kn-stage"}>
                <span className={`kn-stage-badge ${current ? "is-current" : ""}`}>{at}</span>
                <b>{stage.label}</b>{current ? ` ${t(ui, "(bạn đang ở đây)", "(you are here)")}` : ""}
                {members.length > 0 && !current ? (
                  <span className="kn-stage-topics">
                    {members.map(([id], i) => {
                      const topic = topicById(id);
                      return (i > 0 ? ", " : "") + (topic?.title ?? topic?.titleEn ?? id);
                    }).join("")}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
      {["combo", "probability", "thong-ke", "probability-advanced"].includes(topicId) && (
        <div className="kn-related">
          <A href="/so-cong-thuc?xstk=1">{t(lang, "Sổ tay Xác suất và thống kê · 70 mục", "Probability and statistics handbook (Vietnamese)")}</A>
          {topicId === "thong-ke" && <>
            <A href="/so-cong-thuc?xstk=14">{t(lang, "Vì sao chia cho n − 1?", "Why divide by n − 1? (Vietnamese)")}</A>
            <A href="/so-cong-thuc?xstk=20">{t(lang, "ANOVA và bậc tự do", "ANOVA and degrees of freedom (Vietnamese)")}</A>
            <A href="/so-cong-thuc?xstk=21">{t(lang, "Kiểm định F và các giả định", "F-test assumptions (Vietnamese)")}</A>
          </>}
        </div>
      )}
      <div className="kn-general">
        {lang === "vi" && pack.tuDau?.length ? (
          <div className="kn-start">
            <h3>Bắt đầu từ con số không</h3>
            {pack.tuDau.map((line) => <p key={line}><MathText text={line} /></p>)}
          </div>
        ) : null}
        <p><b>{t(ui, "Là gì.", "What it is.")}</b> <MathText text={pack.tongQuat.la} /></p>
        <p><b>{t(ui, "Dùng để làm gì.", "What it is for.")}</b> <MathText text={pack.tongQuat.dungDe} /></p>
        <p><b>{t(ui, "Nối với đâu.", "Where it connects.")}</b> <MathText text={pack.tongQuat.lienHe} /></p>
        {lang === "vi" && pack.kyHieu?.length ? (
          <details className="kn-symbols">
            <summary>Cách đọc các ký hiệu trong chuyên đề</summary>
            <dl>
              {pack.kyHieu.map((row) => (
                <div key={row.kh}>
                  <dt><MathText text={row.kh} /></dt>
                  <dd><MathText text={row.doc} /></dd>
                </div>
              ))}
            </dl>
          </details>
        ) : null}
        {pack.canBiet.length > 0 ? (
          <>
            <p className="lecture-note">{t(ui, "Nên biết trước:", "Prerequisites:")}</p>
            <ul className="kn-list">
              {pack.canBiet.map((line) => <li key={line}><MathText text={line} /></li>)}
            </ul>
          </>
        ) : null}
      </div>
      {pack.sections.map((section, index) => (
        <details key={section.title} className="kn-section" open={index === 0}>
          <summary>{section.title}</summary>
          {sim && topicSimulations[sim][2] === index && (
            <A className="sim-link" href={simulationHref(sim)}>
              {t(lang, "Mô phỏng", "Simulate")} · {titleFor(sim, lang)} <span aria-hidden="true">→</span>
            </A>
          )}
          {section.items.map((item, at) => item.question ? (
            <div key={item.question} className="kn-item kn-check">
              <p><span className="kn-tag">{t(ui, "Tự kiểm", "Self-check")}</span>{" "}
                <MathText text={item.question} />
              </p>
              <details>
                <summary>{t(ui, "Lời giải", "Solution")}</summary>
                <p><MathText text={item.text} /></p>
              </details>
            </div>
          ) : (
            <div key={`${at}-${item.title ?? item.kind}`} className={`kn-item kn-${item.kind}`}>
              <p>
                <span className="kn-tag">{t(ui, KIND_LABEL[item.kind], kindLabel[item.kind])}</span>
                {item.title ? <b> <MathText text={item.title} />.</b> : null}{" "}
                <MathText text={item.text} />
              </p>
              {lang === "vi" && item.de ? <p className="kn-plain"><b>Nói dễ hiểu.</b> <MathText text={item.de} /></p> : null}
              {lang === "vi" && item.suy && item.suy.length > 0 ? (
                <details className="kn-why">
                  <summary>{WHY_LABEL[item.kind] ?? "Vì sao đúng"}</summary>
                  <ol>
                    {item.suy.map((step) => <li key={step}><MathText text={step} /></li>)}
                  </ol>
                </details>
              ) : null}
              {lang === "vi" && item.suyKhac?.map((other) => (
                <details key={other.cach} className="kn-why kn-alt">
                  <summary><span>Cách khác:</span> <MathText text={other.cach} /></summary>
                  <ol>
                    {other.buoc.map((step) => <li key={step}><MathText text={step} /></li>)}
                  </ol>
                </details>
              ))}
              <ConceptPractice exercises={exerciseFor(index, at)} name={item.title ?? section.title + " · " + (at + 1)} />
            </div>
          ))}
          {(() => {
            const original = rawPack?.sections[index]?.title;
            const example = lang === "vi" && original && realWorld?.id === topicId ? realWorld.of(original) : undefined;
            return example ? <RealWorldCard example={example} id={`thuc-te-${index + 1}`} level={3} reveal="Xem cách dùng kiến thức của mục" /> : null;
          })()}
        </details>
      ))}
      <div className="kn-recap">
        <h3>{t(ui, "Cần nhớ", "Remember")}</h3>
        <ol className="kn-list">
          {pack.canNho.map((line) => <li key={line}><MathText text={line} /></li>)}
        </ol>
      </div>
      {pack.lienQuan.length > 0 ? (
        <div className="kn-related">
          <h3>{t(ui, "Chuyên đề liên quan", "Related topics")}</h3>
          <ul className="kn-list">
            {pack.lienQuan.map((item) => {
              const related = topicById(item.id);
              return (
                <li key={item.id}>
                  <A href={`/t/${item.id}`}>{lang === "en" ? related?.titleEn ?? related?.title ?? item.id : related?.title ?? item.id}</A>: <MathText text={item.vi} />
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
