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
import { withFourth } from "./fourth/apply.ts";
import { withFifth } from "./fifth/apply.ts";
import fifth01 from "./fifth/lop01.ts";
import fifth02 from "./fifth/lop02.ts";
import fifth03 from "./fifth/lop03.ts";
import fifth04 from "./fifth/lop04.ts";
import fifth05 from "./fifth/lop05.ts";
import fifth06 from "./fifth/lop06.ts";
import fifth07 from "./fifth/lop07.ts";
import fifth08 from "./fifth/lop08.ts";
import fifth09 from "./fifth/lop09.ts";
import fifth10 from "./fifth/lop10.ts";
import fifth11 from "./fifth/lop11.ts";
import fifth12 from "./fifth/lop12.ts";
import fourth01 from "./fourth/lop01.ts";
import fourth02 from "./fourth/lop02.ts";
import fourth03 from "./fourth/lop03.ts";
import fourth04 from "./fourth/lop04.ts";
import fourth05 from "./fourth/lop05.ts";
import fourth06 from "./fourth/lop06.ts";
import fourth07 from "./fourth/lop07.ts";
import fourth08 from "./fourth/lop08.ts";
import fourth09 from "./fourth/lop09.ts";
import fourth10 from "./fourth/lop10.ts";
import fourth11 from "./fourth/lop11.ts";
import fourth12 from "./fourth/lop12.ts";

import type { GradeBook, GradeCheck } from "./types.ts";

export { lessonsOf } from "./lessons.ts";

const FIFTH: Record<number, Parameters<typeof withFifth>[1]> = { 1: fifth01, 2: fifth02, 3: fifth03, 4: fifth04, 5: fifth05, 6: fifth06, 7: fifth07, 8: fifth08, 9: fifth09, 10: fifth10, 11: fifth11, 12: fifth12 };
const FOURTH = [fourth01, fourth02, fourth03, fourth04, fourth05, fourth06, fourth07, fourth08, fourth09, fourth10, fourth11, fourth12];

/** All twelve books at once, for tests and tools. Pages load one grade through load.ts. */
export const gradeBooks: GradeBook[] = [
  lop01, lop02, lop03, lop04, lop05,
  lop06, lop07, lop08, lop09,
  lop10, lop11, lop12,
].map((book, index) => withFifth(deepen(withFourth(book, FOURTH[index] ?? {})), FIFTH[book.grade] ?? {}));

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
