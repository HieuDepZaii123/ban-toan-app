/** Hàm dùng chung cho các bài bổ sung lớp 1–9 chuyển từ PR #29. */
import type { GradeAsk, GradeBook, GradeChapter, GradeDrill, GradeLesson } from "./types.ts";

/** Gán số sao và (nếu có) kiểu hỏi cho một bài luyện. */
export function sao(drill: GradeDrill, stars: number, ask?: GradeAsk): GradeDrill {
  return { ...drill, stars, ...(ask ? { ask } : {}) };
}

/** Bài luyện trả lời bằng một số. */
export function num(drill: GradeDrill, value: number): GradeDrill {
  return { ...drill, ask: { kind: "number", value, tolerance: 0.001 } };
}

/** Bài luyện chọn một phương án. */
export function pick(drill: GradeDrill, options: string[], correct: number): GradeDrill {
  return { ...drill, ask: { kind: "choice", options, correct } };
}

/** Bài luyện xét đúng sai từng ý. */
export function tf(drill: GradeDrill, statements: string[], truth: boolean[]): GradeDrill {
  return { ...drill, ask: { kind: "truefalse", statements, truth } };
}

/** Thêm một chương ngay sau chương `afterId`. */
export function themChuong(book: GradeBook, chapter: GradeChapter, afterId: string): GradeBook {
  const at = book.chapters.findIndex((item) => item.id === afterId);
  if (at < 0) throw new Error(`Lớp ${book.grade} không có chương ${afterId}`);
  return { ...book, chapters: [...book.chapters.slice(0, at + 1), chapter, ...book.chapters.slice(at + 1)] };
}

/** Thêm một bài vào cuối chương đã có và đổi tên chương cho khớp nội dung mới. */
export function themBai(book: GradeBook, chapterId: string, lesson: GradeLesson, title: string, titleEn: string): GradeBook {
  if (!book.chapters.some((chapter) => chapter.id === chapterId)) throw new Error(`Lớp ${book.grade} không có chương ${chapterId}`);
  return {
    ...book,
    chapters: book.chapters.map((chapter) =>
      chapter.id === chapterId ? { ...chapter, title, titleEn, lessons: [...chapter.lessons, lesson] } : chapter),
  };
}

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
