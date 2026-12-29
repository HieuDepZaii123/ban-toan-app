/**
 * Score the mistake classifier on hand-labelled wrong answers (scripts/tutor/mistakes.json).
 * The items were written for this check, not taken from learners. "dev" items were used while writing the
 * detectors; "test" items were written at the same time and kept out of that work, so they estimate transfer.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { diagnose, splitAttempt, type CauseId } from "../../src/lib/errorCauses.ts";

/** The same attempt as learners type it in the chat: with labels, run together, or with the problem in the message before. */
export function chatForms(i: { q: string; work: string }): { message: string; previous?: string }[] {
  return [
    { message: `Đề: ${i.q}\nBài làm: ${i.work}\nEm sai ở đâu?` },
    { message: `${i.q}\n${i.work}` },
    { message: `${i.work}\nem sai chỗ nào ạ`, previous: i.q },
  ];
}

export type MistakeItem = { split: "dev" | "test" | "test2"; cause: CauseId | "none"; q: string; work: string };

export function mistakeItems(): MistakeItem[] {
  return JSON.parse(readFileSync(fileURLToPath(new URL("./mistakes.json", import.meta.url)), "utf8")) as MistakeItem[];
}

export type MistakeScore = { chat: number; items: number; right: number; wrongLabel: number; silent: number; falseAlarms: number; correctItems: number; accuracy: number; precision: number; majority: number };

export function scoreMistakes(items: MistakeItem[]): MistakeScore & { misses: { q: string; want: string; got: string }[] } {
  const wrong = items.filter((i) => i.cause !== "none");
  const ok = items.filter((i) => i.cause === "none");
  let right = 0, wrongLabel = 0, silent = 0, falseAlarms = 0;
  const misses: { q: string; want: string; got: string }[] = [];
  for (const i of wrong) {
    const d = diagnose(i);
    if (!d) { silent++; misses.push({ q: i.q, want: i.cause, got: "-" }); }
    else if (d.cause === i.cause) right++;
    else { wrongLabel++; misses.push({ q: i.q, want: i.cause, got: d.cause }); }
  }
  for (const i of ok) if (diagnose(i)) { falseAlarms++; misses.push({ q: i.q, want: "none", got: diagnose(i)!.cause }); }
  let chatRight = 0, chatTotal = 0;
  for (const i of wrong) for (const f of chatForms(i)) { chatTotal++; if (diagnose(splitAttempt(f.message, f.previous))?.cause === i.cause) chatRight++; }
  const counts = new Map<string, number>();
  for (const i of wrong) counts.set(i.cause, (counts.get(i.cause) ?? 0) + 1);
  const pct = (a: number, b: number) => (b ? Math.round((1000 * a) / b) / 10 : 0);
  return { chat: pct(chatRight, chatTotal), items: wrong.length, right, wrongLabel, silent, falseAlarms, correctItems: ok.length,
    accuracy: pct(right, wrong.length), precision: pct(right, right + wrongLabel + falseAlarms),
    majority: pct(Math.max(...counts.values()), wrong.length), misses };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const all = mistakeItems();
  for (const split of ["dev", "test", "test2"] as const) {
    const s = scoreMistakes(all.filter((i) => i.split === split));
    console.log(split, { ...s, misses: undefined });
    if (process.argv.includes("--misses") && split === "dev") for (const m of s.misses) console.log("  ", m.want, "→", m.got, "|", m.q);
  }
}
