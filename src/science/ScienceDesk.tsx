import { useReading } from "../content/i18n/useReading.ts";
import { useContext, useEffect, useRef, useState } from "react";
import { A } from "../lib/route.tsx";
import { RouteContext } from "../lib/routeContext.ts";
import { uiText as t, useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { useLang } from "../ui/useLang.ts";
import { LectureVideos } from "../topic/LectureVideos.tsx";
import { SiteHeader } from "../ui/SiteHeader.tsx";
import { SiteFooter } from "../ui/SiteFooter.tsx";
import { scienceById, type ScienceId } from "./catalog.ts";
import { searchTerms, matchesTerms } from "../lib/text.ts";
import { modelScore, readWork } from "./modelProgress.ts";
import { MODEL_LESSONS, modelLessonsFor } from "./scienceModels.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { StudySkillsPanel } from "./Fieldwork.tsx";
import { tracks, trackTitles } from "./fieldwork/index.ts";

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

const groups = [
  { id: "tu-nhien", vi: "Khoa học tự nhiên", en: "Natural sciences", topics: ["vat-ly", "hoa", "sinh-hoc"] },
  { id: "du-lieu-ai", vi: "Khoa học dữ liệu và AI", en: "Data science and AI", topics: ["thong-ke", "du-lieu", "may-hoc"] },
  { id: "cong-nghe", vi: "Công nghệ", en: "Technology", topics: ["python", "thuat-toan", "lap-trinh-web"] },
  { id: "kinh-te-tai-chinh", vi: "Kinh tế và tài chính", en: "Economics and finance", topics: ["kinh-te", "tai-chinh", "ke-toan", "dinh-gia", "cau-truc-von", "dinh-luong"] },
  { id: "ung-dung", vi: "Toán ứng dụng", en: "Applied maths", topics: ["doi-song", "chuyen", "lien-mon"] },
] satisfies { id: string; vi: string; en: string; topics: ScienceId[] }[];

function ScienceHome() {
  const { translate } = useReading("science");
  const lang = useInterfaceLanguage();
  const contentLang = useLang();
  const route = useContext(RouteContext);
  const [query, setQuery] = useState("");
  const [progress] = useState(() => MODEL_LESSONS.map(lesson => {
    const work = readWork(lesson);
    return { lesson, updated: work.updated, complete: modelScore(lesson, work).complete };
  }));
  const recent = progress.filter(p => p.updated > 0).sort((a, b) => b.updated - a.updated)[0]?.lesson;
  const done = progress.filter(p => p.complete);
  const terms = searchTerms(query);
  const matchingModels = terms.length ? MODEL_LESSONS.filter(l =>
    matchesTerms([...l.title, ...l.question].join(" "), terms)
  ) : [];
  const filtered = groups.map(group => ({
    ...group,
    topics: group.topics.filter(id => {
      const item = scienceById(id)!;
      const models = modelLessonsFor(id).flatMap(l => [...l.title, ...l.question]);
      return matchesTerms([item.title, item.titleEn, item.blurb, item.blurbEn, ...models].join(" "), terms);
    }),
  })).filter(group => group.topics.length);
  const count = filtered.reduce((n, group) => n + group.topics.length, 0);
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
          "Chọn một lĩnh vực để tìm hiểu cách dùng Toán, luyện tập theo ba mức và thử sức với một dự án.",
          "Choose a field to explore how maths is used, practise at three levels and take on a project.",
        )}
      </p>
      <section className="science-find" aria-label={t(lang, "Tìm bài khoa học", "Find science lessons")}>
        <div className="model-result">
          <strong>{t(lang, "Mô phỏng đã đạt", "Simulations passed")} · {done.length}/{MODEL_LESSONS.length}</strong>
          {recent && <A href={"/khoa-hoc/" + recent.area + "?mo-phong=" + recent.id}>
            {t(lang, "Học tiếp", "Resume")} · {t(lang, ...recent.title)}
          </A>}
        </div>
        <small>{t(lang, "Đúng cả 6 ý để đạt một bài. Tiến độ lưu trên trình duyệt này.", "Get all six answers right to pass. Progress stays in this browser.")}</small>
        <div className="science-query">
          <input aria-label={t(lang, "Tìm theo chủ đề hoặc mô phỏng", "Search topics or simulations")} type="search"
            placeholder={t(lang, "Tìm chủ đề, mô phỏng", "Topics or simulations")}
            value={query} onChange={event => setQuery(event.target.value)} />
          {query && <button type="button" className="text-btn" onClick={() => setQuery("")}>{t(lang, "Xóa tìm kiếm", "Clear search")}</button>}
        </div>
        <span role="status">{count ? count + t(lang, " mảng", count === 1 ? " area" : " areas") : t(lang, "Không tìm thấy mảng phù hợp.", "No matching areas.")}</span>
        {matchingModels.length > 0 && (
          <nav className="science-matches" aria-label={t(lang, "Mô phỏng phù hợp", "Matching simulations")}>
            {matchingModels.map(l => (
              <A key={l.id} href={"/khoa-hoc/" + l.area + "?mo-phong=" + l.id}>{t(lang, ...l.title)}</A>
            ))}
          </nav>
        )}
      </section>
      {count > 0 && <nav className="fieldwork-track-links" aria-label={t(lang, "Nhóm chủ đề", "Topic groups")}>
        {filtered.map(group => <a key={group.id} href={"#" + group.id}>{t(lang, group.vi, group.en)}</a>)}
      </nav>}
      {filtered.map(group => (
        <section key={group.id} aria-labelledby={group.id}>
          <h2 id={group.id} className="topic-anchor" tabIndex={-1}>{t(lang, group.vi, group.en)}</h2>
          <div className="science-list">
            {group.topics.map(id => {
              const item = scienceById(id)!;
              const models = modelLessonsFor(id);
              const completed = done.filter(p => p.lesson.area === id).length;
              return (
                <A key={id} className="study-card" href={`/khoa-hoc/${id}`}>
                  <span>
                    <strong>{t(lang, item.title, translate(item.titleEn))}</strong>
                    <small className="lecture-note">{t(lang, item.blurb, translate(item.blurbEn))}</small>
                    <small className="science-count">{t(lang, "Mô phỏng đã đạt", "Simulations passed")} · {completed}/{models.length}</small>
                  </span>
                </A>
              );
            })}
          </div>
        </section>
      ))}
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

function ScienceTopic({ id, title, blurb }: { id: ScienceId; title: string; blurb: string }) {
  const lang = useInterfaceLanguage();
  return (
    <>
      <p className="kicker">{t(lang, "Khoa học", "Science")}</p>
      <h1>{title}</h1>
      <p className="lead">{blurb}</p>
      <p>
        <A href="/khoa-hoc">{t(lang, "← Các mảng Khoa học", "← Science areas")}</A>
      </p>
      <nav className="fieldwork-track-links" aria-label={t(lang, "Trong chủ đề này", "In this topic")}>
        <a href="#muc-bai">{t(lang, "Chọn mức bài", "Choose level")}</a>
        {modelLessonsFor(id).length > 0 && <a href={"#science-models-" + id}>{t(lang, "Mô phỏng", "Simulations")}</a>}
        {id !== "python" && <a href="#bai-luyen">{t(lang, "Bài luyện", "Practice")}</a>}
        <a href="#du-an">{t(lang, "Dự án", "Project")}</a>
      </nav>
      <ScienceStudy key={id} id={id} />
      <LectureVideos topicId={id} />
    </>
  );
}
