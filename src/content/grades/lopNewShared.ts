/** Hàm dùng chung cho các bài bổ sung lớp 1–9 chuyển từ PR #29. */
import type { GradeAsk, GradeBook, GradeChapter, GradeDrill, GradeLesson } from "./types.ts";

/** Gán số sao và (nếu có) kiểu hỏi cho một bài luyện. */
export function sao(drill: GradeDrill, stars: number, ask?: GradeAsk): GradeDrill {
  return { ...drill, stars, ...(ask ? { ask } : {}) };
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
