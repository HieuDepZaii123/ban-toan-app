import { findLesson } from "./lessons.ts";
import { lop01 } from "./lop01.extended.ts";
import { lop02 } from "./lop02.extended.ts";
import { lop03 } from "./lop03.extended.ts";
import { lop04 } from "./lop04.extended.ts";
import { lop05 } from "./lop05.extended.ts";
import { lop06 } from "./lop06.extended.ts";
import { lop07 } from "./lop07.extended.ts";
import { lop08 } from "./lop08.extended.ts";
import { lop09 } from "./lop09.extended.ts";
import { lop10 } from "./lop10.extended.ts";
import { lop11 } from "./lop11.extended.ts";
import { lop12 } from "./lop12.extended.ts";
import { deepen } from "./depth.ts";
import type { GradeBook, GradeCheck } from "./types.ts";

export { lessonsOf } from "./lessons.ts";

/** All twelve books at once, for tests and tools. Pages load one grade through load.ts. */
export const gradeBooks: GradeBook[] = [
  lop01, lop02, lop03, lop04, lop05,
  lop06, lop07, lop08, lop09,
  lop10, lop11, lop12,
].map(deepen);

export function collectGradeChecks(): { where: string; expr: string; expect: string }[] {
  const rows: { where: string; expr: string; expect: string }[] = [];
  const push = (where: string, checks: GradeCheck[]) => {
    checks.forEach((check, index) => rows.push({ where: `${where}#${index}`, expr: check.expr, expect: check.expect }));
  };
  for (const book of gradeBooks) {
    for (const chapter of book.chapters) {
      for (const lesson of chapter.lessons) {
        lesson.examples.forEach((example, index) => push(`L${book.grade}/${lesson.id}/vd${index}`, example.checks));
        lesson.drills.forEach((drill, index) => push(`L${book.grade}/${lesson.id}/lt${index}`, drill.checks));
      }
    }
  }
  return rows;
}

export function bookByGrade(grade: number): GradeBook | undefined {
  return gradeBooks.find((book) => book.grade === grade);
}

export function lessonAt(grade: number, lessonId: string) {
  const book = bookByGrade(grade);
  return book ? findLesson(book, lessonId) : undefined;
}
