import { renamedLessonKeys } from "../content/grades/lessons.ts";

const KEY = "ban-toan-grade-done";
// Keep completions across page navigation even when storage is full or blocked.
const pending = new Set<string>();

function stored(): string[] | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.every(item => typeof item === "string") ? parsed : null;
  } catch {
    return null;
  }
}

export function readDone(): string[] {
  // Resolve aliases in memory so backups and other clients retain their original keys.
  const keys = [...(stored() ?? []), ...pending];
  return Array.from(new Set(keys.map(key => renamedLessonKeys.get(key) ?? key)));
}

/** Returns whether the completion was saved beyond this visit. Never overwrite unreadable data. */
export function markDone(grade: number, lessonId: string): boolean {
  const previous = stored();
  pending.add(`${grade}/${lessonId}`);
  if (previous) {
    try {
      const next = Array.from(new Set([...previous, ...pending]));
      window.localStorage.setItem(KEY, JSON.stringify(next));
      pending.clear();
    } catch {
      // Retry pending completions together on the next successful write.
    }
  }
  window.dispatchEvent(new Event("grade-progress"));
  return pending.size === 0;
}

export function doneCount(grade: number, lessonIds: string[], done: string[]): number {
  return lessonIds.filter((id) => done.includes(`${grade}/${id}`)).length;
}
