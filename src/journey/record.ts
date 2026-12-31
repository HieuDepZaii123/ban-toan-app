import type { Skill } from "../chat/adaptiveTasks.ts";
import { projectIndex } from "../science/fieldwork/projectIndex.ts";

export const journeyHref = "/hom-nay?phan=hanh-trinh";
export const goals = [
  { title: ["Nền tảng", "Foundations"], skills: ["sums", "fractions", "triangle"], project: "doi-song" },
  { title: ["Phân tích dữ liệu", "Data analysis"], skills: ["fractions", "linear", "probability"], project: "du-lieu" },
  { title: ["Ôn thi THPT", "Exam preparation"], skills: ["linear", "quadratic", "derivative"], project: "vat-ly" },
] as const;
export type Goal = typeof goals[number];
export type Attempt = { at: number; correct: boolean[]; draw: number };
export type PortfolioItem = { id: string; at: number; note: string; answers: string[]; marks: boolean[] };
export type RecordBook = { goal: number; histories: Attempt[][]; portfolio: PortfolioItem[] };
export const storageKey = "bt-journey-v1";
export const emptyBook = (): RecordBook => ({ goal: 0, histories: goals.map(() => []), portfolio: [] });

const flags = (v: unknown): v is boolean[] => Array.isArray(v) && v.every(x => typeof x === "boolean");
const date = (n: number) => Number.isFinite(n) && n > 0 && n <= 8640000000000000;
export function readBook(): RecordBook {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) ?? "null") as RecordBook | null;
    if (!raw || !Number.isInteger(raw.goal) || !goals[raw.goal] || !Array.isArray(raw.histories) ||
      raw.histories.length !== goals.length || !raw.histories.every(list => Array.isArray(list) && list.every(a =>
        date(a.at) && Number.isInteger(a.draw) && a.draw >= 0 && a.draw < 5 && flags(a.correct) && a.correct.length === 6)) ||
      !Array.isArray(raw.portfolio) || !raw.portfolio.every(p => projectIndex.some(x => x.topic === p.id) &&
        date(p.at) && typeof p.note === "string" && flags(p.marks) && Array.isArray(p.answers) &&
        p.answers.length === p.marks.length && p.answers.every(a => typeof a === "string"))) return emptyBook();
    return raw;
  } catch { return emptyBook(); }
}
export function saveBook(book: RecordBook) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(book));
    return true;
  } catch { return false; }
}
export function addAttempt(book: RecordBook, attempt: Attempt, goal = book.goal): RecordBook {
  const histories = book.histories.map((list, i) => {
    if (i !== goal) return list;
    // Keep the baseline even after the rolling history fills up.
    return list.length < 20 ? [...list, attempt] : [list[0]!, ...list.slice(-18), attempt];
  });
  return { ...book, histories };
}
export function plan(goal: Goal, history: Attempt[]) {
  const rows = goal.skills.map((skill: Skill, index) => {
    const score = (a: Attempt) => a.correct.slice(2 * index, 2 * index + 2).filter(Boolean).length;
    const latest = history.at(-1);
    return { skill, index, first: history.length ? score(history[0]!) : 0, last: latest ? score(latest) : 0,
      misses: history.filter(a => score(a) < 2).length };
  });
  return rows.sort((a, b) => a.last - b.last || b.misses - a.misses);
}
