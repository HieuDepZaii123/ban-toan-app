import { useEffect, useMemo, useState } from "react";
import { cards, QUESTION_TOTAL, streamName, streams } from "../content/cards.ts";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { sciences } from "../science/catalog.ts";
import { countRight, useSlice } from "../lib/store.ts";
import { toggleBookmark } from "../lib/store.ts";
import { matchesTerms, searchTerms, t } from "../lib/text.ts";
import { SiteHeader } from "../ui/SiteHeader.tsx";
import { SiteFooter } from "../ui/SiteFooter.tsx";
import { useLang } from "../ui/useLang.ts";
import { RecallList } from "../study/RecallList.tsx";
import { Motion } from "../motion/Motion.tsx";
import { Room } from "./Room.tsx";
import { AdaptiveReview, DeskTools, Welcome } from "./Welcome.tsx";
import { GradeStart } from "./GradeStart.tsx";
import { WhyDifferent } from "./WhyDifferent.tsx";

export function HomeDesk() {
  const lang = useLang();
  const { search, go } = useRoute();
  const urlQuery = new URLSearchParams(search).get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  // Back/forward changes ?q=: React's documented "adjust state when a prop changes" pattern.
  const [syncedUrl, setSyncedUrl] = useState(urlQuery);
  if (syncedUrl !== urlQuery) {
    setSyncedUrl(urlQuery);
    setQuery(urlQuery);
  }
  const terms = useMemo(() => searchTerms(query), [query]);

  useEffect(() => {
    document.title = "Bàn Toán";
  }, []);

  const updateQuery = (value: string) => {
    setQuery(value);
    go(value ? `/?q=${encodeURIComponent(value)}` : "/", "replace");
  };

  const visible = useMemo(
    () =>
      cards.filter((topic) => {
        const hay = `${topic.title} ${topic.titleEn} ${topic.blurb} ${topic.blurbEn} ${streamName(topic.stream, "vi")} ${streamName(topic.stream, "en")}`;
        return matchesTerms(hay, terms);
      }),
    [terms],
  );

  const scienceRows=sciences.filter(item=>matchesTerms([item.title,item.titleEn,item.blurb,item.blurbEn,"Khoa học Science"].join(" "),terms));
  const resultCount=visible.length+scienceRows.length;
  return (
    <div className="desk app-home">
      <a className="skip" href="#content">{t(lang, "Vào nội dung", "Skip to content")}</a>
      <SiteHeader />
      <main id="content">
        <Welcome
          searching={terms.length > 0}
          start={
            <section className={`home-start${terms.length > 0 ? " is-searching" : ""}`} aria-label={t(lang, "Bắt đầu", "Start")}>

              <div className="home-find">
                <form className="search home-search" role="search" onSubmit={(event) => event.preventDefault()}>
                  <input
                    id="search" type="search"
                    value={query}
                    onChange={(event) => updateQuery(event.target.value)}
                    placeholder={t(lang, "Tìm toán và khoa học", "Search maths and science")}
                    aria-label={t(lang, "Tìm chuyên đề", "Search topics")}
                    autoComplete="off"
                  />
                </form>
                <ProgressLine />
              </div>
              {!terms.length && <StartOrContinue />}
            </section>
          }
        />
        {!terms.length && <RecallList />}
        {!terms.length && <AdaptiveReview />}
        <div id="chuyen-de" className="topic-anchor" />
        <div className="library-heading">
          <h2>{terms.length?t(lang,"Kết quả tìm kiếm","Search results"):t(lang,"Thư viện","Library")}</h2>
          <span role="status">{t(lang,resultCount+" chủ đề",resultCount+" topics")}</span>
        </div>
        {!terms.length && <nav className="library-jump" aria-label={t(lang,"Đến nhóm chủ đề","Jump to subject")}>
          {streams.map(stream=><a key={stream.id} href={"#stream-"+stream.id}>{t(lang,stream.vi,stream.en)}</a>)}
          <a href="#science-home">{t(lang,"Khoa học","Science")}</a>
        </nav>}
        {resultCount === 0 ? (
          <p className="empty">
            {t(lang, `Không thấy chủ đề nào với “${query.trim()}”.`, `No topic matches “${query.trim()}”.`)}
            {" "}
            <button type="button" className="text-btn" onClick={() => updateQuery("")}>
              {t(lang, "Xóa tìm kiếm", "Clear search")}
            </button>
          </p>
        ) : (
          <div className="library-grid">{streams.map((stream) => {
            const rows = visible.filter((topic) => topic.stream === stream.id);
            if (rows.length === 0) return null;
            return (
              <section className="stream" key={stream.id} aria-labelledby={`stream-${stream.id}`}>
                <h2 id={`stream-${stream.id}`}>{lang === "en" ? stream.en : stream.vi}</h2>
                <div className="topic-list">
                  {rows.map((topic) => (
                    <TopicRow key={topic.id} id={topic.id} />
                  ))}
                </div>
              </section>
            );
          })}</div>
        )}
        {scienceRows.length>0 && <section className="stream" aria-labelledby="science-home">
          <h2 id="science-home">{t(lang, "Khoa học", "Science")}</h2>
          <div className="science-list">
            {scienceRows.map((item) => (
              <A key={item.id} className="study-card" href={`/khoa-hoc/${item.id}`}>
                <span>
                  <strong>{t(lang, item.title, item.titleEn)}</strong>
                  <small className="lecture-note">{t(lang, item.blurb, item.blurbEn)}</small>
                </span>
              </A>
            ))}
          </div>
        </section>}
        {!terms.length && <><WhyDifferent /><DeskCorner /></>}
      </main>
      <SiteFooter />
    </div>
  );
}

const CORNER_KEY = "bt-desk-corner";

/**
 * Góc bàn: đèn, cửa sổ, đồng hồ và các tiện ích nhỏ, gập lại mặc định để trang chủ bắt đầu bằng việc học.
 * Vẫn được dựng khi gập (thẻ details), nên đèn bàn vẫn chiếu sáng trang như trước.
 */
function DeskCorner() {
  const lang = useLang();
  const [open, setOpen] = useState(() => {
    try { return localStorage.getItem(CORNER_KEY) === "1"; } catch { return false; }
  });
  return (
    <details
      className="desk-corner"
      open={open}
      onToggle={(event) => {
        const next = event.currentTarget.open;
        setOpen(next);
        try { localStorage.setItem(CORNER_KEY, next ? "1" : "0"); } catch { /* ignore */ }
      }}
    >
      <summary>
        <b>{t(lang, "Góc bàn", "Desk corner")}</b>
        <span>{t(lang, "Đèn, cửa sổ, đồng hồ, sổ tay và đường tiến độ.", "Lamp, window, clocks, notepad and your progress curve.")}</span>
      </summary>
      <DeskTools />
      <Room />
    </details>
  );
}

function ProgressLine() {
  const lang = useLang();
  const done = Math.min(useSlice((data) => countRight(data.right)), QUESTION_TOTAL);
  const streaks = useSlice((data) => data.streaks);
  return (
    <p className="progress-line">
      {done === 0 && streaks === 0
        ? t(lang, "Chưa ghi câu nào trên máy này.", "No answers saved on this device yet.")
        : t(lang, `${done}/${QUESTION_TOTAL} câu đúng, ${streaks} ngày liên tiếp.`, `${done}/${QUESTION_TOTAL} correct, ${streaks}-day streak.`)}
    </p>
  );
}

/** A newcomer picks a grade first; someone with a sheet open goes back to it. */
function StartOrContinue() {
  const lastId = useSlice((data) => data.lastId);
  return lastId ? <Continue /> : <GradeStart />;
}

function Continue() {
  const lang = useLang();
  const lastId = useSlice((data) => data.lastId);
  const topic = cards.find((item) => item.id === (lastId ?? "quadratic")) ?? cards[0];
  const params = useSlice((data) => (topic ? data.params[topic.id] : undefined));
  const paramsKey = JSON.stringify(params ?? null);
  const [summary, setSummary] = useState<{ id: string; lang: string; paramsKey: string; text: string } | null>(null);

  useEffect(() => {
    if (!topic) return;
    let live = true;
    const topicId = topic.id;
    const run = () => {
      void import("../content/summary.ts").then((mod) => {
        if (!live) return;
        setSummary({ id: topicId, lang, paramsKey, text: mod.topicSummary(topicId, params, lang) });
      });
    };
    let idle = 0;
    let timer = 0;
    const host = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const start = () => {
      if (host.requestIdleCallback) idle = host.requestIdleCallback(run, { timeout: 4000 });
      else timer = window.setTimeout(run, 1500);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      live = false;
      window.removeEventListener("load", start);
      host.cancelIdleCallback?.(idle);
      window.clearTimeout(timer);
    };
  }, [topic, params, paramsKey, lang]);

  if (!topic) return null;
  const line = summary && summary.id === topic.id && summary.lang === lang && summary.paramsKey === paramsKey
    ? summary.text
    : lang === "en" ? topic.blurbEn : topic.blurb;
  return (
    <A className="continue" href={`/t/${topic.id}`}>
      <span>{lastId ? t(lang, "Tờ đang mở", "Open sheet") : t(lang, "Bắt đầu", "Start")}</span>
      <strong>{lang === "en" ? topic.titleEn : topic.title}</strong>
      <em>{line}</em>
      <b className="continue-go" aria-hidden="true">{lastId ? t(lang, "Học tiếp", "Continue") : t(lang, "Bắt đầu học", "Start")} →</b>
    </A>
  );
}

function TopicRow({ id }: { id: string }) {
  const lang = useLang();
  const topic = cards.find((item) => item.id === id);
  const done = useSlice((data) => countRight(data.right, id));
  const last = useSlice((data) => data.lastId === id);
  const bookmarked = useSlice((data) => Boolean(data.bookmarks[id]));
  if (!topic) return null;
  const ready = topic.status === "ready";
  const bookmarkLabel = t(lang, "Lưu chuyên đề", "Bookmark topic") + " · " + (lang === "en" ? topic.titleEn : topic.title);
  return (
    <div className={`topic${last ? " is-last" : ""}${ready ? "" : " is-stub"}${bookmarked ? " is-bookmarked" : ""}`} data-topic={topic.id}>
      <A className="topic-open" href={`/t/${topic.id}`}>
      <span className="num">{topic.n}</span>
      <Motion id={topic.id} variant="card" />
      <span className="topic-copy">
        <strong>{lang === "en" ? topic.titleEn : topic.title}</strong>
        <small>
          {topic.grade === "university" ? t(lang, "Đại học", "University") : `${t(lang, "Lớp", "Grade")} ${topic.grade}`}
          {" · "}
          {streamName(topic.stream, lang)}
        </small>
      </span>
      <span className="topic-meta">{ready ? `${Math.min(done, topic.questions)}/${topic.questions}` : t(lang, "Đang soạn", "In draft")}</span>
      </A>
      <button type="button" className="topic-bookmark-btn" aria-label={bookmarkLabel} title={bookmarked ? t(lang, "Bỏ lưu", "Unbookmark") : bookmarkLabel} aria-pressed={bookmarked} onClick={(event) => { event.preventDefault(); toggleBookmark(id); }}>
        <svg aria-hidden="true" width="16" height="18" viewBox="0 0 16 18" fill={bookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M3 2h10v14l-5-3-5 3z" />
        </svg>
      </button>
    </div>
  );
}
