import { lazy, Suspense } from "react";
import { findLesson } from "../content/grades/lessons.ts";
import type { GradeBook } from "../content/grades/types.ts";
import type { Insight } from "../content/insights/types.ts";
import { InsightCard } from "../ui/InsightCard.tsx";
import { useLang } from "../ui/useLang.ts";

type Props = {
  book: GradeBook;
  chapterId: string;
  lessonId?: string;
  comparing?: boolean;
};

// Load only the current school band. An insight appears once in its chapter
// index and next to the specific lesson whose technique the question uses.
function band(load: () => Promise<Record<string, Insight>>) {
  return lazy(async () => {
    const items = await load();
    function Chapter({ book, chapterId, lessonId, comparing }: Props) {
      const lang = useLang();
      const item = items[book.grade + "/" + chapterId];
      const current = lessonId && book.grade + "/" + lessonId;
      if (!item || (current && current !== item.link)) return null;
      const related = findLesson(book, item.link.slice(item.link.indexOf("/") + 1))?.lesson;
      return <InsightCard key={item.link} item={item} current={current} compact={!lessonId}
        kind="chapter" comparing={comparing}
        relatedTitle={lang === "en" ? related?.titleEn ?? related?.title : related?.title} />;
    }
    return { default: Chapter };
  });
}

const byBand = {
  "tieu-hoc": band(() => import("../content/insights/primary.ts").then(m => m.primaryInsights)),
  thcs: band(() => import("../content/insights/middle.ts").then(m => m.middleInsights)),
  thpt: band(() => import("../content/insights/high.ts").then(m => m.highInsights)),
};

export function ChapterInsight(props: Props) {
  const Chapter = byBand[props.book.band];
  return <Suspense fallback={null}><Chapter {...props} /></Suspense>;
}
