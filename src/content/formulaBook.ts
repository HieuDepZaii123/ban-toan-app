import { matchesTerms, searchTerms } from "../lib/text.ts";

type FormulaItem = { name: string; tex: string };
export type FormulaGroup = { title: string; items: FormulaItem[] };

import { formulaGroups } from "./formulaBook.generated.ts";
export { formulaGroups };

export function searchFormulas(query: string): FormulaGroup[] {
  const terms = searchTerms(query);
  if (terms.length === 0) return formulaGroups;
  return formulaGroups.flatMap((group) => {
    const items = group.items.filter((item) => matchesTerms(`${group.title} ${item.name} ${item.tex}`, terms));
    return items.length ? [{ title: group.title, items }] : [];
  });
}
