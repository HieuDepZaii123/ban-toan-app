import type { GradeBook, GradeLesson } from "./types.ts";

/** Every lesson of a book in reading order, with the title of its chapter. */
export function lessonsOf(book: GradeBook): { chapterTitle: string; lesson: GradeLesson }[] {
  return book.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => ({ chapterTitle: chapter.title, lesson })));
}

// These two old bookmarks open the replacements. Keep their historical progress separate.
export const grade3Bookmarks: ReadonlyMap<string, string> = new Map([
  ["buoc-dao-ham", "on-cong-ba-chu"],
  ["trung-vi-phat-so", "tong-hai-o-3"],
]);

/** One lesson of a book and the chapter it sits in, or undefined if the id is not there. */
export function findLesson(book: GradeBook, lessonId: string): { chapter: GradeBook["chapters"][number]; lesson: GradeLesson } | undefined {
  // The pre-release book used two IDs already owned by lessons in other grades.
  const id = book.grade === 2 && lessonId === "chia-deu" ? "chia-deu-2"
    : book.grade === 4 && lessonId === "tong-hieu" ? "tong-hieu-4"
    : book.grade === 3 ? grade3Bookmarks.get(lessonId) ?? lessonId : lessonId;
  for (const chapter of book.chapters) {
    const lesson = chapter.lessons.find((item) => item.id === id);
    if (lesson) return { chapter, lesson };
  }
  return undefined;
}
