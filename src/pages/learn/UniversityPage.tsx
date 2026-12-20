import { useEffect } from "react";
import { cards } from "../../content/cards.ts";
import { UNI_TOPICS } from "../../content/university.ts";
import { simulationHref, titleFor } from "../../simulations/catalog.ts";
import "../../simulations/links.css";
import { A } from "../../lib/route.tsx";
import { t } from "../../lib/text.ts";
import { DrillReveal } from "../../topic/SangTao.tsx";
import { PageFrame } from "../../ui/PageFrame.tsx";
import { useLang } from "../../ui/useLang.ts";

/** Chủ đề cấp Đại học, theo thứ tự trong cards.ts. */
const UNIVERSITY = cards.filter((card) => card.grade === "university");

/** Cấp Đại học: mục lục các chủ đề vượt chương trình lớp 1–12, mỗi thẻ dẫn vào chủ đề và có một bài khởi động. */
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
            "Những chủ đề nằm ngoài chương trình lớp 1–12, dành cho bạn muốn đi xa hơn. Mở một chủ đề để học đủ bài, làm câu hỏi và nghiên cứu; hoặc thử ngay bài khởi động bên dưới.",
            "Topics beyond the grade 1–12 curriculum, for anyone who wants to go further. Open a topic for the full lesson, questions and investigations, or try the warm-up below.",
          )}{" "}
          <A href="/kien-thuc">{t(lang, "Kiến thức lớp 1–12", "Grades 1–12")}</A>
        </>
      }
    >
      <div className="uni-grid">
        {UNIVERSITY.map((card) => {
          const warm = UNI_TOPICS.find((topic) => topic.id === card.id);
          return (
            <article key={card.id} id={card.id} className="uni-card" aria-labelledby={`uni-${card.id}`}>
              <h2 id={`uni-${card.id}`}>{t(lang, card.title, card.titleEn)}</h2>
              <p className="lecture-note">{t(lang, card.blurb, card.blurbEn)}</p>
              <p>
                <A className="uni-open" href={`/t/${card.id}`}>{t(lang, "Mở chủ đề", "Open the topic")} →</A>
              </p>
              <A className="sim-link" href={simulationHref(card.id)}>
                {t(lang, "Mô phỏng", "Simulate")} · {titleFor(card.id, lang)} <span aria-hidden="true">→</span>
              </A>
              {warm ? (
                <>
                  <h3 className="uni-warm">{t(lang, "Bài khởi động", "Warm-up")}</h3>
                  <DrillReveal
                    lines={lang === "en" ? warm.linesEn : warm.lines}
                    drill={t(lang, warm.drill, warm.drillEn)}
                    answer={t(lang, warm.answer, warm.answerEn)}
                    steps={lang === "en" ? warm.stepsEn : warm.steps}
                  />
                </>
              ) : null}
            </article>
          );
        })}
      </div>
    </PageFrame>
  );
}
