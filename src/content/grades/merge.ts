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

/** Đặt một chương ngay sau chương khác, giữ nguyên thứ tự các chương còn lại. */
export function moveChapterAfter(book: GradeBook, id: string, afterId: string): GradeBook {
  const moving = book.chapters.find((c) => c.id === id);
  if (!moving) throw new Error(`Không có chương ${id}`);
  const rest = book.chapters.filter((c) => c.id !== id);
  const at = rest.findIndex((c) => c.id === afterId);
  if (at < 0) throw new Error(`Không có chương ${afterId}`);
  return { ...book, chapters: [...rest.slice(0, at + 1), moving, ...rest.slice(at + 1)] };
}

/** Chuyển một bài sang đầu chương khác (cùng lớp). */
export function moveLessonToStart(book: GradeBook, lessonId: string, chapterId: string): GradeBook {
  const lesson = book.chapters.flatMap((c) => c.lessons).find((l) => l.id === lessonId);
  if (!lesson) throw new Error(`Không có bài ${lessonId}`);
  return {
    ...book,
    chapters: book.chapters.map((c) => c.id === chapterId
      ? { ...c, lessons: [lesson, ...c.lessons.filter((l) => l.id !== lessonId)] }
      : { ...c, lessons: c.lessons.filter((l) => l.id !== lessonId) }),
  };
}

/** Keep the chapter links used by progress, research projects and insight cards. */
export function arrangeChapters(book: GradeBook, outline: [string, string, string, string[]][]): GradeBook {
  const lookup = lessonReader(book);
  const remaining = new Set(book.chapters.flatMap(c => c.lessons.map(l => l.id)));
  const chapters = outline.map(([id, title, titleEn, ids]) => ({
    id, title, ...(titleEn ? { titleEn } : {}),
    lessons: ids.map(key => {
      if (!remaining.delete(key)) throw new Error("Duplicate or missing lesson: " + key);
      return lookup(key);
    }),
  }));
  if (remaining.size) throw new Error("Unplaced lessons: " + [...remaining].join(", "));
  return { ...book, chapters };
}
