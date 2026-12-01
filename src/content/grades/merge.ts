/** Gộp nhiều chương cùng chủ đề thành một: giữ mã và tên của chương đích, nối bài theo thứ tự. */
import type { GradeChapter, GradeLesson } from "./types.ts";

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
