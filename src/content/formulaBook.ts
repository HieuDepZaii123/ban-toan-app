import { matchesTerms, searchTerms } from "../lib/text.ts";

export type FormulaItem = { name: string; nameEn?: string; tex: string; note?: string; noteEn?: string };
export type FormulaGroup = { title: string; items: FormulaItem[] };

import { formulaGroups } from "./formulaBook.generated.ts";
export { formulaGroups };

export function searchFormulas(query: string): FormulaGroup[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return formulaGroups;
  return formulaGroups.flatMap((group) => {
    const items = group.items.filter((item) =>
      matchesTerms([group.title, item.name, item.nameEn, item.note, item.noteEn, item.tex].join(" "), terms),
    );
    return items.length ? [{ title: group.title, items }] : [];
  });
}
