import type { GradeBook, GradeLesson } from "./types.ts";

/** Every lesson of a book in reading order, with the title of its chapter. */
export function lessonsOf(book: GradeBook): { chapterTitle: string; lesson: GradeLesson }[] {
  return book.chapters.flatMap((chapter) => chapter.lessons.map((lesson) => ({ chapterTitle: chapter.title, lesson })));
}

// The old grade 4 bookmark refers to this same lesson. Grade 10 still owns its original ID.
export const renamedLessonKeys: ReadonlyMap<string, string> = new Map([
  ["4/tong-hieu", "4/tong-hieu-4"],
]);

// The router and static HTML build must resolve the same bookmarks. The two
// grade 3 replacements are different lessons and do not inherit completion.
export const lessonBookmarks: ReadonlyMap<string, string> = new Map([
  ...renamedLessonKeys,
  ["3/buoc-dao-ham", "3/on-cong-ba-chu"],
  ["3/trung-vi-phat-so", "3/tong-hai-o-3"],
]);

/** One lesson of a book and the chapter it sits in, or undefined if the id is not there. */
export function findLesson(book: GradeBook, lessonId: string): { chapter: GradeBook["chapters"][number]; lesson: GradeLesson } | undefined {
  const prefix = `${book.grade}/`;
  const id = lessonBookmarks.get(prefix + lessonId)?.slice(prefix.length) ?? lessonId;
  for (const chapter of book.chapters) {
    const lesson = chapter.lessons.find((item) => item.id === id);
    if (lesson) return { chapter, lesson };
  }
  return undefined;
}
