export type Entry = {
  title: string;
  tex: string;
  meaning: string;
  condition: string;
  kind: string;
  why: string;
  example: string;
};

export type Page = {
  topic: string;
  title: string;
  keywords: string;
  lead: string;
  figure?: string;
  entries: Entry[];
  check: { question: string; hint: string; solution: string };
};

export type Book = {
  slug: string;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  subtitle: string;
  overview: string;
  accent: string;
  topics: {id: string; label: string; labelEn: string}[];
  pages: Page[];
  refs: {name: string; url: string; first: number; last: number}[];
};

export function makeIndex(book: Book) {
  return {
    slug: book.slug,
    title: book.title,
    titleEn: book.titleEn,
    summary: book.summary,
    summaryEn: book.summaryEn,
    topics: book.topics,
    accent: book.accent,
    count: book.pages.reduce((n,p) => n+p.entries.length,0),
    pages: book.pages.map((p,i) => ({
      n: i+2, topic: p.topic, title: p.title, keywords: p.keywords,
      entries: p.entries.map(e=>e.title).join(" · "),
    })),
  };
}
export type BookIndex = ReturnType<typeof makeIndex>;
export type IndexPage = BookIndex["pages"][number];

// Contents are on page 1. Each lesson gets a page, then five worked solutions per page.
export const perSet = 5;
export const pageCount = (book: BookIndex) => 1 + book.pages.length + Math.ceil(book.pages.length / perSet);
export const pageNumber = (index: number) => String(index).padStart(2,"0");

export const entryLabels: Record<string,[string,string]> = {
  proof: ["Chứng minh","Proof"],
  definition: ["Từ định nghĩa","From the definition"],
  theorem: ["Dùng định lý","Using a theorem"],
  argument: ["Lập luận","Reasoning"],
  model: ["Lập mô hình","Modelling"],
};
