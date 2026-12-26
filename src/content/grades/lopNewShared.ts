/** Hàm dùng chung cho các bài mới của lớp 1–3 (lopNew01.ts, lopNew02.ts, lopNew03.ts). */
import type { GradeAsk, GradeBook, GradeDrill, GradeLesson } from "./types.ts";

/** Gán số sao và (nếu có) kiểu hỏi cho một bài luyện. */
export function sao(drill: GradeDrill, stars: number, ask?: GradeAsk): GradeDrill {
  return { ...drill, stars, ...(ask ? { ask } : {}) };
}

/** Chèn một bài vào chương đã có, ngay sau bài `afterId`. */
export function chenBai(book: GradeBook, chapterId: string, lesson: GradeLesson, afterId: string): GradeBook {
  if (!book.chapters.some((chapter) => chapter.id === chapterId)) throw new Error(`Không có chương ${chapterId}`);
  return {
    ...book,
    chapters: book.chapters.map((chapter) => {
      if (chapter.id !== chapterId) return chapter;
      const at = chapter.lessons.findIndex((item) => item.id === afterId);
      if (at < 0) throw new Error(`Không có bài ${afterId} trong chương ${chapterId}`);
      return { ...chapter, lessons: [...chapter.lessons.slice(0, at + 1), lesson, ...chapter.lessons.slice(at + 1)] };
    }),
  };
}
