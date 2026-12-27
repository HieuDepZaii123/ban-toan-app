import type { GradeBook, GradeDrill } from "../types.ts";

/**
 * Thêm một bài "tìm lỗi sai" hoặc "xét đúng sai" vào cuối phần luyện của mỗi bài có trong bảng.
 * Chạy sau deepen, nên không ảnh hưởng tới bài luyện cuối chương và mức sao của các bài sẵn có.
 */
export function withFifth(
  book: GradeBook,
  fifth: Record<string, GradeDrill>,
): GradeBook {
  return {
    ...book,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      lessons: chapter.lessons.map((lesson) => {
        const drill = fifth[lesson.id];
        if (!drill || lesson.drills.some((item) => item.prompt === drill.prompt))
          return lesson;
        return { ...lesson, drills: [...lesson.drills, drill] };
      }),
    })),
  };
}
