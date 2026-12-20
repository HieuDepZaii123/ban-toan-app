import { useSyncExternalStore } from "react";
import { isRecord } from "./isRecord.ts";

/**
 * A small per-device counter of correct answers today, kept apart from the synced desk so the
 * daily goal can reset at local midnight without rewriting the whole saved snapshot.
 */
export type Daily = { date: string; count: number };

/** Correct answers per day that counts as reaching the goal. */
export const DAILY_GOAL = 10;

const KEY = "ban-toan-daily";

function todayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function read(): Daily {
  const date = todayKey();
  if (typeof localStorage === "undefined") return { date, count: 0 };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { date, count: 0 };
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed) || parsed.date !== date) return { date, count: 0 };
    const count = typeof parsed.count === "number" && Number.isFinite(parsed.count) ? parsed.count : 0;
    return { date, count: Math.max(0, Math.floor(count)) };
  } catch {
    return { date, count: 0 };
  }
}

let snapshot: Daily = read();
const listeners = new Set<() => void>();

function notify(): void {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Today's count, rolling over to zero when the local date changes. */
export function dailyToday(): Daily {
  const date = todayKey();
  if (snapshot.date !== date) snapshot = { date, count: 0 };
  return snapshot;
}

/** Count one correct answer toward today's goal. */
export function recordDailyAnswer(): void {
  const today = dailyToday();
  snapshot = { date: today.date, count: today.count + 1 };
  if (typeof localStorage !== "undefined") {
    try {
      localStorage.setItem(KEY, JSON.stringify(snapshot));
    } catch {
      /* private mode: the goal still works for this visit */
    }
  }
  notify();
}

export function useDaily(): Daily {
  return useSyncExternalStore(subscribe, dailyToday, dailyToday);
}
