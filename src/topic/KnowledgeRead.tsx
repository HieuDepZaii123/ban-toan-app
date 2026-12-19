import { useEffect, useMemo, useState } from "react";
import { topicById } from "../content/catalog.ts";
import { localizeKnowledge } from "../content/i18n/en.ts";
import { useKnowledgeEn } from "../content/i18n/useEn.ts";
import { hasKnowledge, loadKnowledge, UNIVERSITY_IDS } from "../content/knowledge/index.ts";
import type { KnowKind, TopicKnowledge } from "../content/knowledge/types.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { simulationHref, titleFor, topicSimulations } from "../simulations/catalog.ts";
import type { CardId } from "../content/cards.ts";
import { MathText } from "../ui/MathText.tsx";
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

/** Kiến thức tổng quát và chi tiết của một chuyên đề, đặt giữa bài giảng ngắn và phần Dạng bài. */
export function KnowledgeRead({ topicId }: { topicId: string }) {
  const uiLang = useLang();
  const lang = UNIVERSITY_IDS.includes(topicId) ? "vi" : uiLang;
  const enDict = useKnowledgeEn(topicId, lang);
  const [loaded, setLoaded] = useState<{ id: string; data: TopicKnowledge | null } | null>(null);

  useEffect(() => {
    if (!hasKnowledge(topicId)) return;
    let live = true;
    loadKnowledge(topicId).then(
      (data) => { if (live) setLoaded({ id: topicId, data }); },
      () => { if (live) setLoaded({ id: topicId, data: null }); },
    );
    return () => { live = false; };
  }, [topicId]);

  const rawPack = loaded?.id === topicId ? loaded.data : null;
  const pack = useMemo(
    () => (rawPack && lang === "en" && enDict ? localizeKnowledge(rawPack, enDict) : rawPack),
    [rawPack, lang, enDict],
  );
  if (!hasKnowledge(topicId)) return null;
  if (!pack) {
    return loaded?.id === topicId
      ? null
      : <p className="lecture-note">{t(lang, "Đang mở phần kiến thức…", "Opening this knowledge section…")}</p>;
  }
  if (lang === "en" && !enDict) {
    return <p className="lecture-note">{t(lang, "Đang mở phần kiến thức…", "Opening this knowledge section…")}</p>;
  }
  const kindLabel = lang === "en" ? KIND_LABEL_EN : KIND_LABEL;
  const sim = Object.hasOwn(topicSimulations, topicId) ? topicId as CardId : undefined;

  return (
    <section className="knowledge" aria-labelledby="knowledge-title">
      <h2 id="knowledge-title">{t(lang, "Kiến thức tổng quát và chi tiết", "Overview and details")}</h2>
      {lang === "vi" ? <p className="lecture-note"><a href={`/en/t/${topicId}`} lang="en">English edition</a></p> : null}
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
        <p><b>{t(lang, "Là gì.", "What it is.")}</b> <MathText text={pack.tongQuat.la} /></p>
        <p><b>{t(lang, "Dùng để làm gì.", "What it is for.")}</b> <MathText text={pack.tongQuat.dungDe} /></p>
        <p><b>{t(lang, "Nối với đâu.", "Where it connects.")}</b> <MathText text={pack.tongQuat.lienHe} /></p>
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
            <p className="lecture-note">{t(lang, "Nên biết trước:", "Prerequisites:")}</p>
            <ul className="kn-list">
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
          {section.items.map((item, at) => (
            <div key={`${at}-${item.title ?? item.kind}`} className={`kn-item kn-${item.kind}`}>
              <p>
                <span className="kn-tag">{kindLabel[item.kind]}</span>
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
            </div>
          ))}
        </details>
      ))}
      <div className="kn-recap">
        <h3>{t(lang, "Cần nhớ", "Remember")}</h3>
        <ol className="kn-list">
          {pack.canNho.map((line) => <li key={line}><MathText text={line} /></li>)}
        </ol>
      </div>
      {pack.lienQuan.length > 0 ? (
        <div className="kn-related">
          <h3>{t(lang, "Chuyên đề liên quan", "Related topics")}</h3>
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
