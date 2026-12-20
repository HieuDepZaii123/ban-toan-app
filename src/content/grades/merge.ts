/** Gộp nhiều chương cùng chủ đề thành một: giữ mã và tên của chương đích, nối bài theo thứ tự. */
import type { GradeBook, GradeChapter, GradeLesson } from "./types.ts";

export function gop(target: GradeChapter, title: string | null, ...others: GradeChapter[]): GradeChapter {
  return { ...target, title: title ?? target.title, lessons: [...target.lessons, ...others.flatMap((c) => c.lessons)] };
}

/** Lấy các bài theo mã từ một chương, theo đúng thứ tự mã được liệt kê. */
export function baiCua(chapter: GradeChapter, ...ids: string[]): GradeLesson[] {
  return ids.map((id) => {
    const found = chapter.lessons.find((l) => l.id === id);
    if (!found) throw new Error(`Không có bài ${id} trong chương ${chapter.id}`);
    return found;
  });
}

/** Keep all generated lessons, including those added after an extension was written. */
export function extendBook(source: GradeBook, extension: GradeBook): GradeBook {
  const placed = new Set(extension.chapters.flatMap(ch => ch.lessons.map(l => l.id)));
  const chapters = extension.chapters.map(ch => {
    const original = source.chapters.find(c => c.id === ch.id);
    if (!original) return ch;
    const extra = original.lessons.filter(l => !placed.has(l.id));
    return { ...original, ...ch, lessons: [...ch.lessons, ...extra] };
  });
  for (const ch of source.chapters) {
    if (!chapters.some(c => c.id === ch.id)) chapters.push(ch);
  }
  return { ...source, ...extension, chapters };
}

export function lessonReader(source: GradeBook) {
  const lessons = new Map(source.chapters.flatMap(ch => ch.lessons.map(l => [l.id, l] as const)));
  return (id: string): GradeLesson => {
    const lesson = lessons.get(id);
    if (!lesson) throw new Error('Missing generated lesson ' + source.grade + '/' + id);
    return lesson;
  };
}
