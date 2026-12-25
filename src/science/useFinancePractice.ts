import { useState, type SyntheticEvent } from "react";
import type { Application } from "../content/applications/types.ts";

const banks = {
  glossary: () => import("../content/applications/glossary.ts"),
  formulas: () => import("../content/applications/formulas.ts"),
};

// Keep both sets of exercises out of unrelated science lessons and unopened reference books.
export function useFinancePractice(book: keyof typeof banks) {
  const [bank, setBank] = useState<Record<string, Application>>();
  function onToggle(event: SyntheticEvent<HTMLDetailsElement>) {
    if (bank || !event.currentTarget.open) return;
    void banks[book]().then(module => setBank(module.default)).catch(() => {
      // Keep the reference text usable offline. Reopening the book retries the download.
    });
  }
  return { bank, onToggle };
}
