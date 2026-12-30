import { useReading } from "../content/i18n/useReading.ts";
import { lazy, Suspense, useContext, useEffect, useRef } from "react";
import { A } from "../lib/route.tsx";
import { RouteContext } from "../lib/routeContext.ts";
import { uiText as t, useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { useLang } from "../ui/useLang.ts";
import { LectureVideos } from "../topic/LectureVideos.tsx";
import { SiteHeader } from "../ui/SiteHeader.tsx";
import { SiteFooter } from "../ui/SiteFooter.tsx";
import { scienceById, sciences, type ScienceId } from "./catalog.ts";
import { StudySkillsPanel } from "./Fieldwork.tsx";
import { tracks, trackTitles } from "./fieldwork/index.ts";

const ScienceStudy = lazy(() => import("./ScienceStudy.tsx").then(m => ({ default: m.ScienceStudy })));

export function ScienceDesk({ path }: { path: string }) {
  const lang = useInterfaceLanguage();
  const { translate } = useReading("science");
  const id = path.startsWith("/khoa-hoc/") ? decodeURIComponent(path.slice("/khoa-hoc/".length)) : "";
  const topic = id ? scienceById(id) : undefined;

  useEffect(() => {
    document.title = topic
      ? `${t(lang, topic.title, translate(topic.titleEn))} · Bàn Toán`
      : t(lang, "Khoa học · Bàn Toán", "Science · Bàn Toán");
  }, [topic, lang, translate]);

  return (
    <div className="desk">
      <a className="skip" href="#content">{t(lang, "Vào nội dung", "Skip to content")}</a>
      <SiteHeader />
      <main id="content">
        {!id ? <ScienceHome /> : topic ? (
          <ScienceTopic
            id={topic.id}
            title={t(lang, topic.title, translate(topic.titleEn))}
            blurb={t(lang, topic.blurb, translate(topic.blurbEn))}
          />
        ) : (
          <p className="empty">
            {t(lang, "Không có mảng này.", "This area is not on the desk.")}{" "}
            <A href="/khoa-hoc">{t(lang, "Về Khoa học", "Back to Science")}</A>
          </p>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

function ScienceHome() {
  const { translate } = useReading("science");
  const lang = useInterfaceLanguage();
  const contentLang = useLang();
  const route = useContext(RouteContext);
  const skills = useRef<HTMLElement>(null);
  const search = route?.search ?? (typeof window === "undefined" ? "" : window.location.search);
  const skillsLinked = new URLSearchParams(search).get("phan") === "ky-nang";
  useEffect(() => {
    if (skillsLinked) skills.current?.scrollIntoView?.({ block: "start" });
  }, [skillsLinked]);
  return (
    <>
      <p className="kicker">{t(lang, "Khoa học", "Science")}</p>
      <h1>{t(lang, "Các mảng bên cạnh Toán.", "Areas alongside maths.")}</h1>
      <p className="lead">
        {t(
          lang,
          "Từ lập trình, dữ liệu, vật lý, hóa học và sinh học đến thống kê, tài chính, kế toán, đời sống và học máy. Mỗi mảng có nội dung theo ba mức, tình huống thực tế, dự án thực hành và kỹ năng học.",
          "From programming, data, physics, chemistry and biology to statistics, finance, accounting, everyday life and machine learning. Each area offers three levels of study, case studies, an applied project and study skills.",
        )}
      </p>
      <div className="science-list">
        {sciences.map((item) => (
          <A key={item.id} className="study-card" href={`/khoa-hoc/${item.id}`}>
            <span>
              <strong>{t(lang, item.title, translate(item.titleEn))}</strong>
              <small className="lecture-note">{t(lang, item.blurb, translate(item.blurbEn))}</small>
            </span>
          </A>
        ))}
      </div>
      <section className="fieldwork-block science-skills-home" id="ky-nang" ref={skills} aria-label={t(lang, "Kỹ năng học", "Study skills")}>
        <StudySkillsPanel lang={contentLang} />
        <nav className="fieldwork-track-links" aria-label={t(lang, "Mẹo học theo từng mảng", "Study tips by area")}>
          {tracks.map((track) => (
            <A key={track} href={`/khoa-hoc/${track}?phan=ky-nang`}>
              {t(lang, trackTitles[track][0], trackTitles[track][1])}
            </A>
          ))}
        </nav>
      </section>
    </>
  );
}

function ScienceTopic({ id, title, blurb }: { id: string; title: string; blurb: string }) {
  const lang = useInterfaceLanguage();
  return (
    <>
      <p className="kicker">{t(lang, "Khoa học", "Science")}</p>
      <h1>{title}</h1>
      <p className="lead">{blurb}</p>
      <p>
        <A href="/khoa-hoc">{t(lang, "← Các mảng Khoa học", "← Science areas")}</A>
      </p>
      <Suspense fallback={
        <div className="lesson-placeholder" role="status">
          <span>{t(lang, "Đang tải bài học…", "Loading lesson…")}</span>
          <i aria-hidden="true" className="skel skel-line" />
          <i aria-hidden="true" className="skel skel-line is-short" />
          <i aria-hidden="true" className="skel skel-card" />
        </div>
      }>
        <ScienceStudy id={id as ScienceId} />
      </Suspense>
      <LectureVideos topicId={id} />
    </>
  );
}
