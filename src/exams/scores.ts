import { isRecord } from "../lib/isRecord.ts";

const SCORES_KEY = "bt-de-thi";

/** Điểm cao nhất đã đạt ở mỗi đề (theo đường dẫn đề), lưu trên máy này. */
export function readScores(): Record<string, number> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(SCORES_KEY) ?? "null");
    if (!isRecord(raw)) return {};
    return Object.fromEntries(Object.entries(raw).filter((entry): entry is [string, number] => typeof entry[1] === "number" && entry[1] >= 0 && entry[1] <= 10));
  } catch {
    return {};
  }
}

export function saveScore(href: string, score: number): void {
  try {
    const all = readScores();
    if ((all[href] ?? -1) >= score) return;
    localStorage.setItem(SCORES_KEY, JSON.stringify({ ...all, [href]: score }));
  } catch {
    /* Chế độ riêng tư: điểm vẫn hiện trong lần làm này. */
  }
}

