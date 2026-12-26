import { chapterPractice } from "../chapterPractice.ts";
import type { GradeBook, GradeDrill } from "../types.ts";

/**
 * Thêm bài luyện thứ tư cho các bài còn ba bài luyện. Bài nào sẽ nhận bài luyện cuối chương
 * (chapterPractice, gắn ở depth.ts vào bài đầu tiên còn dưới bốn bài) thì để nguyên, để không bài nào quá bốn.
 */
export function withFourth(
  book: GradeBook,
  fourth: Record<string, GradeDrill>,
): GradeBook {
  return {
    ...book,
    chapters: book.chapters.map((chapter) => {
      const practiced = chapterPractice(book.grade, chapter.id).length > 0;
      const target = practiced
        ? chapter.lessons.findIndex((lesson) => lesson.drills.length < 4)
        : -1;
      return {
        ...chapter,
        lessons: chapter.lessons.map((lesson, index) => {
          const drill = fourth[lesson.id];
          if (!drill || index === target || lesson.drills.length >= 4)
            return lesson;
          if (lesson.drills.some((item) => item.prompt === drill.prompt))
            return lesson;
          return { ...lesson, drills: [...lesson.drills, drill] };
        }),
      };
    }),
  };
}
