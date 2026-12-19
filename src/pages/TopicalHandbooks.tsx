import { useEffect, useState, type CSSProperties } from "react";
import type { Book, Page } from "../content/handbooks/types.ts";
import { loaders } from "../content/handbooks/load.ts";
import { handbooks, type HandbookHit } from "../content/handbookIndex.ts";
import { A } from "../lib/route.tsx";
import { BookLanguage } from "./handbooks/BookLanguage.tsx";
import { translatedBook, t, useEdition } from "./handbooks/language.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { shelfText } from "./handbooks/shelf.ts";
import { InteractiveFigure, StaticFigure } from "./handbooks/figures.tsx";
import "./topicalHandbooks.css";

const href = (slug: string, page = 0) =>
  `/so-cong-thuc?book=${encodeURIComponent(slug)}&p=${page}`;

const labels: Record<string, [string, string]> = {
  proof: ["Chứng minh", "Proof"],
  definition: ["Định nghĩa", "Definition"],
  theorem: ["Định lý", "Theorem"],
  argument: ["Lập luận", "Reasoning"],
  model: ["Mô hình", "Model"],
};

export function TopicalHandbookShelf({ results }: { results?: HandbookHit[] }) {
  const lang = useEdition();
  if (results) {
    return <div className="hb-index" lang={lang}>
      <BookLanguage />
      {results.map((item) => <A key={`${item.slug}-${item.page}`} href={href(item.slug, item.page)}>
        <b>{String(item.page).padStart(2, "0")}</b>
        <span>
          <small>{lang === "en" ? item.topicLabelEn : item.topicLabel} · {item.lesson}</small>
          <strong>{item.entries}</strong>
        </span>
      </A>)}
    </div>;
  }
  return <section className="hb-shelf" lang={lang}>
    <BookLanguage />
    <h2>{t(lang, "Sổ tay chuyên đề", "Topic handbooks")}</h2>
    <p>{t(lang, "Giải thích nguồn gốc công thức, điều kiện áp dụng và ví dụ có lời giải.", "Derivations, conditions and worked examples for each formula.")}</p>
    <div className="hb-index">
      {handbooks.map((book) => <A key={book.slug} href={href(book.slug)} style={{ "--hb-accent": `#${book.accent}` } as CSSProperties}>
        <span>
          <strong>{shelfText(book, lang).title}</strong>
          <small>{shelfText(book, lang).summary}</small>
          <small>{book.count} {t(lang, "công thức ·", "formulas ·")} {book.pages.length} {t(lang, "bài", "lessons")}</small>
        </span>
      </A>)}
    </div>
  </section>;
}

export function TopicHandbookLinks({ topic }: { topic: string }) {
  const lang = useEdition();
  const matches = handbooks.flatMap((book) =>
    book.pages
      .filter((page) => page.topic === topic)
      .map((page) => ({
        slug: book.slug,
        title: shelfText(book, lang).title,
        page: page.n - 1,
        lesson: page.title,
      }))
  ).slice(0, 3);
  if (matches.length === 0) return null;
  return <aside className="hb-topic">
    <strong>{t(lang, "Trong sổ tay", "From the handbooks")}</strong>
    {matches.map((item) => <A key={`${item.slug}-${item.page}`} href={href(item.slug, item.page)}>
      {item.title}: {item.lesson}
    </A>)}
  </aside>;
}

export function TopicalHandbook({ slug, pageNumber }: { slug: string; pageNumber: number }) {
  const lang = useEdition();
  const edition = translatedBook(lang, slug);
  const request = lang + "/" + slug;
  const [loaded, setLoaded] = useState<{ slug: string; book?: Book; error?: string }>({ slug: "" });
  const loader = Object.prototype.hasOwnProperty.call(loaders, slug) ? loaders[slug] : undefined;

  useEffect(() => {
    let active = true;
    if (!loader) return () => { active = false; };
    void (edition ? edition() : loader().then(module => module.default)).then(
      (book) => {
        if (active) setLoaded({ slug: request, book });
      },
      () => {
        if (active) setLoaded({ slug: request, error: t(lang, "Không tải được nội dung sổ tay.", "Unable to load handbook.") });
      }
    );
    return () => { active = false; };
  }, [loader, request, edition, lang]);

  const book = loaded.slug === request ? loaded.book : undefined;
  const loadError = !loader
    ? t(lang, "Không tìm thấy sổ tay này.", "Handbook not found.")
    : loaded.slug === request
      ? loaded.error
      : undefined;
  const metadata = handbooks.find((item) => item.slug === slug);
  const title = book
    ? (lang === "en" ? book.titleEn : book.title)
    : metadata
      ? (shelfText(metadata, lang).title)
      : t(lang, "Sổ tay chuyên đề", "Topic handbooks");
  const selectedPage = book && pageNumber > 0 ? book.pages[pageNumber - 1] : undefined;
  const selectedTopic = selectedPage && book?.topics.find((item) => item.id === selectedPage.topic);
  const pageTitle = selectedPage?.title;
  const pageTopic = selectedTopic ? (lang === "en" ? selectedTopic.labelEn : selectedTopic.label) : selectedPage?.topic;
  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} · Bàn Toán`
      : book
        ? `${lang === "en" ? book.titleEn : book.title} · Bàn Toán`
      : t(lang, "Sổ tay chuyên đề · Bàn Toán", "Topic handbooks · Bàn Toán");
  }, [book, lang, pageTitle]);

  const validPage = pageNumber === 0 || Boolean(selectedPage);

  return <PageFrame
    kicker={<A href="/so-cong-thuc">{t(lang, "← Sổ công thức", "← Formula book")}</A>}
    title={selectedPage?.title ?? title}
    lead={pageTopic ?? (book ? (lang === "en" ? book.summaryEn : book.summary) : undefined)}
  >
    <BookLanguage />
    {book && !edition && lang !== "vi" && <p lang={lang}>{t(lang, "", "Showing the Vietnamese original while this translation is being prepared.")}</p>}
    {!book ? <p className={loadError ? "empty" : "loading"}>
      {loadError
        ? loadError
        : t(lang, "Đang mở sổ tay…", "Opening handbook…")}
    </p> : !validPage ? <section className="hb-book" lang={lang}>
      <p className="empty">{t(lang, "Trang được yêu cầu không tồn tại trong sổ tay này.", "The requested page is not in this handbook.")}</p>
      <A href={href(slug)}>{t(lang, "Mở mục lục", "Open contents")}</A>
    </section> : <BookContent book={book} page={selectedPage} pageNumber={pageNumber} />}
  </PageFrame>;
}

function BookContent({ book, page, pageNumber }: { book: Book; page?: Page; pageNumber: number }) {
  const lang = useEdition();
  const topicLabel = (id: string) => {
    const topic = book.topics.find((item) => item.id === id);
    return topic ? (lang === "en" ? topic.labelEn : topic.label) : id;
  };
  return <div className="hb-book" style={{ "--hb-accent": `#${book.accent}` } as CSSProperties}>
    <div className="hb-screen" lang={lang}>
      <nav className="hb-nav" aria-label={t(lang, "Điều hướng sổ tay", "Handbook navigation")}>
        <A href={href(book.slug)}>{t(lang, "Mục lục", "Contents")}</A>
        <span>{page ? `${pageNumber}/${book.pages.length}` : `${book.pages.length} ${t(lang, "bài", "lessons")}`}</span>
        {page && pageNumber > 1 ? <A href={href(book.slug, pageNumber - 1)}>← {t(lang, "Bài trước", "Previous")}</A> : null}
        {page && pageNumber < book.pages.length ? <A href={href(book.slug, pageNumber + 1)}>{t(lang, "Bài sau", "Next")} →</A> : null}
        <button type="button" onClick={() => window.print()}>{t(lang, "Lưu PDF / in toàn bộ", "Save PDF / print all")}</button>
      </nav>
      {page ? <Lesson book={book} page={page} pageNumber={pageNumber} topicLabel={topicLabel} /> : <>
        <section className="hb-overview">
          <h2>{book.subtitle}</h2>
          <p>{book.overview}</p>
          <p>{book.pages.reduce((count, item) => count + item.entries.length, 0)} {t(lang, "công thức ·", "formulas ·")} {book.pages.length} {t(lang, "bài", "lessons")}</p>
          <nav aria-label={t(lang, "Các chủ đề", "Topics")}>
            {book.topics.map((topic) => <a key={topic.id} href={`#hb-${topic.id}`}>{topicLabel(topic.id)}</a>)}
          </nav>
        </section>
        {book.topics.map((topic) => {
          const pages = book.pages.map((item, index) => ({ item, index })).filter(({ item }) => item.topic === topic.id);
          return <section className="hb-topic-list" id={`hb-${topic.id}`} key={topic.id}>
            <h2>{topicLabel(topic.id)}</h2>
            <div className="hb-index">
              {pages.map(({ item, index }) => <A key={item.title} href={href(book.slug, index + 1)}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <span><strong>{item.title}</strong><small>{item.entries.map((entry) => entry.title).join(" · ")}</small></span>
              </A>)}
            </div>
          </section>;
        })}
        <section className="hb-references">
          <h2>{t(lang, "Tài liệu tham khảo", "References")}</h2>
          {book.refs.map((ref) => <p key={ref.url}>
            <a href={ref.url} target="_blank" rel="noreferrer">{ref.name}</a>
          </p>)}
        </section>
      </>}
    </div>
    <div className="hb-print-all" lang={lang}>
      <h1>{book.title}</h1>
      <p>{book.overview}</p>
      {book.pages.map((item, index) => <section className="hb-print-lesson" key={`${item.topic}-${item.title}`}>
        <h2>{index + 1}. {item.title}</h2>
        <Lesson book={book} page={item} pageNumber={index + 1} topicLabel={topicLabel} printable />
      </section>)}
      <section className="hb-references">
        <h2>{t(lang, "Tài liệu tham khảo", "References")}</h2>
        {book.refs.map((ref) => <p key={ref.url}>{ref.name} · {ref.url}</p>)}
      </section>
    </div>
  </div>;
}

function Lesson({ book, page, pageNumber, topicLabel, printable = false }: {
  book: Book;
  page: Page;
  pageNumber: number;
  topicLabel: (id: string) => string;
  printable?: boolean;
}) {
  const lang = useEdition();
  return <article className="hb-lesson">
    <p className="hb-kicker">{topicLabel(page.topic)} · {pageNumber}/{book.pages.length}</p>
    <p className="hb-lead"><MathText text={page.lead} /></p>
    {page.figure ? printable
      ? <StaticFigure id={page.figure} lang={lang} />
      : <InteractiveFigure id={page.figure} lang={lang} />
      : null}
    {page.entries.map((entry) => <section className="hb-entry" key={entry.title}>
      <h2>{entry.title}</h2>
      <div className="hb-formula"><MathText text={`$${entry.tex}$`} /></div>
      <p><MathText text={entry.meaning} /></p>
      <p className="hb-condition"><strong>{t(lang, "Điều kiện", "Conditions")}: </strong><MathText text={entry.condition} /></p>
      <p className="hb-proof"><strong>{t(lang, ...(labels[entry.kind] ?? ["Lập luận", "Reasoning"]))}: </strong><MathText text={entry.why} /></p>
      <p className="hb-example"><strong>{t(lang, "Ví dụ", "Example")}: </strong><MathText text={entry.example} /></p>
    </section>)}
    {printable ? <section className="hb-check hb-check-print">
      <h3>{t(lang, "Tự kiểm", "Check yourself")}</h3>
      <p><MathText text={page.check.question} /></p>
      <p><strong>{t(lang, "Gợi ý", "Hint")}: </strong><MathText text={page.check.hint} /></p>
      <p><strong>{t(lang, "Lời giải", "Solution")}: </strong><MathText text={page.check.solution} /></p>
    </section> : <details className="hb-check">
      <summary>{t(lang, "Tự kiểm", "Check yourself")}</summary>
      <p><MathText text={page.check.question} /></p>
      <p><strong>{t(lang, "Gợi ý", "Hint")}: </strong><MathText text={page.check.hint} /></p>
      <p><strong>{t(lang, "Lời giải", "Solution")}: </strong><MathText text={page.check.solution} /></p>
    </details>}
  </article>;
}
