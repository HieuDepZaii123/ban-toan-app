import { pages } from "./statisticsHandbook.json";
import { matchesTerms, searchTerms } from "../lib/text.ts";

export const index = pages.map((page, i) => ({
  page: i + 2,
  title: page.title,
  section: page.section,
  entries: page.body.filter(b => b.kind === "entry").map(b => b.text).join(" · "),
}));
export function handbookMatches(query: string) {
  const terms = searchTerms(query);
  return index.filter(item => matchesTerms(
    ["Sổ tay xác suất và thống kê XSTK", item.section, item.title, item.entries].join(" "), terms));
}
