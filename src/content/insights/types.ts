import type { InterfaceLanguage } from "../../ui/interfaceLanguage.ts";

// A worked example and a different question. Shared maths keeps the four editions in sync.
export type Reading = readonly [vi: string, en: string, fr: string, ja: string];
export type Insight = {
  idea: Reading;
  example: string;
  question: Reading;
  hint: Reading;
  choices: readonly [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  steps: readonly [string, string];
  takeaway: Reading;
  link: string;
};

const column = { vi: 0, en: 1, fr: 2, ja: 3 } as const;
export function read(row: Reading, lang: InterfaceLanguage) {
  return row[column[lang]];
}
