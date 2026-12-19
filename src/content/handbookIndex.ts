import catalog from "./handbooks/catalog.generated.json";
import type { BookIndex } from "./handbooks/types.ts";
import { matchesTerms, searchTerms } from "../lib/text.ts";

export const handbooks = catalog satisfies BookIndex[];

export type HandbookHit = {
  slug: string;
  title: string;
  titleEn: string;
  page: number;
  topic: string;
  topicLabel: string;
  topicLabelEn: string;
  lesson: string;
  entries: string;
  keywords: string;
};

const hits: HandbookHit[] = handbooks.flatMap((book) =>
  book.pages.map((page) => ({
    slug: book.slug,
    title: book.title,
    titleEn: book.titleEn,
    page: page.n - 1,
    topic: page.topic,
    topicLabel: book.topics.find((topic) => topic.id === page.topic)?.label ?? page.topic,
    topicLabelEn: book.topics.find((topic) => topic.id === page.topic)?.labelEn ?? page.topic,
    lesson: page.title,
    entries: page.entries,
    keywords: page.keywords,
  }))
);

export function topicalHandbookMatches(query: string): HandbookHit[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return [];
  return hits.filter((item) =>
    matchesTerms(`${item.title} ${item.titleEn} ${item.topicLabel} ${item.topicLabelEn} ${item.lesson} ${item.entries} ${item.keywords}`, terms)
  );
}

export function topicalHandbooksFor(topic: string): HandbookHit[] {
  return hits.filter((item) => item.topic === topic);
}
