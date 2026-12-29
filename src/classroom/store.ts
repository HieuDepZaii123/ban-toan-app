import type { Assignment, Result } from "./codec.ts";
import { shownLetter } from "./bank.ts";

/** Sổ giao bài của giáo viên, chỉ nằm trên máy này. */
export const CLASSROOM_KEY = "ban-toan-classroom-v1";
/** Bài đang làm của học sinh, theo từng mã bài. */
export const attemptKey = (id: string) => `ban-toan-assignment-${id}`;

export type ClassBook = { assignments: Assignment[]; results: Record<string, Result[]> };

export type Attempt = { name: string; picks: Record<number, number>; startedAt: number; code?: string; seconds?: number };

const empty = (): ClassBook => ({ assignments: [], results: {} });

// Cùng quy tắc nhận diện tên ở lúc nhận bài và lúc xuất sổ điểm.
const studentKey = (name: string) => name.trim().normalize("NFC").toLocaleLowerCase("vi");

export function parseClassBook(raw: string | null): ClassBook {
  if (!raw) return empty();
  try {
    const data = JSON.parse(raw) as Partial<ClassBook>;
    return {
      assignments: Array.isArray(data.assignments) ? data.assignments.filter((item) => item && typeof item.id === "string" && Array.isArray(item.ids)) : [],
      results: data.results && typeof data.results === "object" ? data.results : {},
    };
  } catch {
    return empty();
  }
}

export function loadClassBook(): ClassBook {
  try { return parseClassBook(localStorage.getItem(CLASSROOM_KEY)); } catch { return empty(); }
}

export function saveClassBook(book: ClassBook): void {
  try { localStorage.setItem(CLASSROOM_KEY, JSON.stringify(book)); } catch { /* bộ nhớ tùy chọn */ }
}

export function addAssignment(book: ClassBook, item: Assignment): ClassBook {
  return { ...book, assignments: [item, ...book.assignments.filter((old) => old.id !== item.id)] };
}

export function removeAssignment(book: ClassBook, id: string): ClassBook {
  const results = { ...book.results };
  delete results[id];
  return { assignments: book.assignments.filter((item) => item.id !== id), results };
}

/**
 * Thêm kết quả vào sổ. Cùng một tên nộp lại thì giữ bản nộp sau cùng, để học sinh gửi lại mã
 * khi làm lại không bị đếm hai lần.
 */
export function addResults(book: ClassBook, id: string, incoming: Result[]): { book: ClassBook; added: number; replaced: number } {
  const list = [...(book.results[id] ?? [])];
  let added = 0;
  let replaced = 0;
  for (const result of incoming) {
    const key = studentKey(result.name);
    const at = list.findIndex((old) => studentKey(old.name) === key);
    const old = at === -1 ? undefined : list[at];
    if (!old) {
      list.push(result);
      added += 1;
    } else if (old.at !== result.at || old.picks.join() !== result.picks.join()) {
      if (result.at >= old.at) list[at] = result;
      replaced += 1;
    }
  }
  return { book: { ...book, results: { ...book.results, [id]: list } }, added, replaced };
}

export function removeResult(book: ClassBook, id: string, name: string): ClassBook {
  return { ...book, results: { ...book.results, [id]: (book.results[id] ?? []).filter((item) => item.name !== name) } };
}

export function loadAttempt(id: string): Attempt | null {
  try {
    const raw = localStorage.getItem(attemptKey(id));
    if (!raw) return null;
    const data = JSON.parse(raw) as Attempt;
    return data && typeof data.name === "string" && data.picks && typeof data.picks === "object" ? data : null;
  } catch {
    return null;
  }
}

export function saveAttempt(id: string, attempt: Attempt): void {
  try { localStorage.setItem(attemptKey(id), JSON.stringify(attempt)); } catch { /* bộ nhớ tùy chọn */ }
}

export function clearAttempt(id: string): void {
  try { localStorage.removeItem(attemptKey(id)); } catch { /* bộ nhớ tùy chọn */ }
}

/** Số câu đúng của một bài nộp. */
export function rightCount(result: Result, answers: readonly number[]): number {
  return result.picks.reduce((sum, pick, at) => sum + (pick === answers[at] ? 1 : 0), 0);
}

/** Tỉ lệ đúng từng câu trên cả lớp, theo thứ tự bài. */
export function perQuestion(results: readonly Result[], answers: readonly number[]): Array<{ index: number; right: number; total: number }> {
  return answers.map((answer, index) => ({
    index,
    right: results.filter((item) => item.picks[index] === answer).length,
    total: results.length,
  }));
}

// Tên và tiêu đề do người dùng nhập phải được đọc như văn bản, không phải công thức bảng tính.
const csvText = (text: string) => /^\s*[=+\-@＝＋－＠\t\r\n]/u.test(text) ? "'" + text : text;

const csvCell = (value: string | number) => {
  const text = String(value);
  return /[",\t\r\n;]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** Bảng điểm CSV, mở được bằng Excel hoặc Google Trang tính. */
export function resultsCsv(item: Assignment, results: readonly Result[], answers: readonly number[]): string {
  const head = ["Tên", "Số câu đúng", "Số câu", "Điểm /10", "Thời gian (phút)", ...item.ids.map((_, at) => `Câu ${at + 1}`)];
  const rows = results.map((result) => {
    const right = rightCount(result, answers);
    return [
      csvText(result.name),
      right,
      item.ids.length,
      (Math.round((right / item.ids.length) * 100) / 10).toString().replace(".", ","),
      (Math.round(result.seconds / 6) / 10).toString().replace(".", ","),
      ...result.picks.map((pick, at) => (pick < 0 ? "" : `${shownLetter(item.ids[at] ?? "", pick)}${pick === answers[at] ? " đúng" : " sai"}`)),
    ];
  });
  return "\ufeff" + [head, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}

/**
 * Teacher: sổ điểm cả lớp qua mọi bài đã giao. Mỗi dòng một học sinh (theo tên học sinh tự ghi),
 * mỗi cột một bài, ô là điểm /10. Cột cuối là điểm trung bình các bài đã nộp.
 */
export function gradebookCsv(book: ClassBook, answersOf: (item: Assignment) => readonly number[]): string {
  const items = book.assignments;
  const names = new Map<string, string>();
  const byAssignment = items.map((item) => {
    const latest = new Map<string, Result>();
    for (const result of book.results[item.id] ?? []) {
      const key = studentKey(result.name);
      if (!names.has(key)) names.set(key, result.name);
      const previous = latest.get(key);
      if (!previous || result.at >= previous.at) latest.set(key, result);
    }
    return latest;
  });
  const students = [...names.entries()].sort((a, b) => a[1].localeCompare(b[1], "vi"));
  const head = ["Tên", ...items.map((item) => csvText(item.title)), "Trung bình /10"];
  const rows = students.map(([key, name]) => {
    const marks = items.map((item, index) => {
      const result = byAssignment[index]?.get(key);
      if (!result || item.ids.length === 0) return null;
      return Math.round((rightCount(result, answersOf(item)) / item.ids.length) * 100) / 10;
    });
    const done = marks.filter((mark): mark is number => mark !== null);
    const mean = done.length ? Math.round((done.reduce((sum, mark) => sum + mark, 0) / done.length) * 10) / 10 : null;
    const show = (mark: number | null) => (mark === null ? "" : mark.toString().replace(".", ","));
    return [csvText(name), ...marks.map(show), show(mean)];
  });
  return "\ufeff" + [head, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}
