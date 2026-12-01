import { useEffect } from "react";
import { UNI_TOPICS } from "../content/university.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { DrillReveal } from "../topic/SangTao.tsx";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

/** Cấp Đại học: các chủ đề vượt chương trình lớp 1–12, mỗi chủ đề một thẻ có bài tự giải. */
export function UniversityPage() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Toán đại học · Bàn Toán", "University maths · Bàn Toán");
  }, [lang]);
  return (
    <PageFrame
      kicker={t(lang, "Đại học", "University")}
      title={t(lang, "Toán đại học", "University maths")}
      lead={
        <>
          {t(
            lang,
            "Những chủ đề nằm ngoài chương trình lớp 1–12, dành cho bạn muốn đi xa hơn. Mỗi chủ đề có ý chính, một bài tự giải và lời giải từng bước.",
            "Topics beyond the grade 1–12 curriculum, for anyone who wants to go further. Each one has the key ideas, a problem to try and a step-by-step solution.",
          )}{" "}
          <A href="/kien-thuc">{t(lang, "Kiến thức lớp 1–12", "Grades 1–12")}</A>
        </>
      }
    >
      <div className="uni-grid">
        {UNI_TOPICS.map((topic) => (
          <article key={topic.id} id={topic.id} className="uni-card" aria-labelledby={`uni-${topic.id}`}>
            <h2 id={`uni-${topic.id}`}>{t(lang, topic.title, topic.titleEn)}</h2>
            <p className="lecture-note"><MathText text={t(lang, topic.blurb, topic.blurbEn)} /></p>
            <DrillReveal
              lines={lang === "en" ? topic.linesEn : topic.lines}
              drill={t(lang, topic.drill, topic.drillEn)}
              answer={t(lang, topic.answer, topic.answerEn)}
              steps={lang === "en" ? topic.stepsEn : topic.steps}
            />
          </article>
        ))}
      </div>
    </PageFrame>
  );
}
