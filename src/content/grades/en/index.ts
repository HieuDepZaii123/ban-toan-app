import { enText } from "../../i18n/en.ts";
import type { GradeLesson } from "../types.ts";
import type { LessonEn } from "./types.ts";
import { g1En } from "./g1.ts";
import { g2En } from "./g2.ts";
import { g3En } from "./g3.ts";
import { g4En } from "./g4.ts";
import { g5En } from "./g5.ts";
import { g6En } from "./g6.ts";
import { g7En } from "./g7.ts";
import { g7NewEn } from "./gNew07.ts";
import { g8En } from "./g8.ts";
import { g9En } from "./g9.ts";
import { g10En } from "./g10.ts";
import { g11En } from "./g11.ts";
import { g12En } from "./g12.ts";
import { g12ExtraEn } from "./g12extra.ts";
import { g12Extra2En } from "./g12extra2.ts";
import { g12Extra3En } from "./g12extra3.ts";
import { g12Extra4En } from "./g12extra4.ts";
import { g12Extra5En } from "./g12extra5.ts";
import { g12Extra6En } from "./g12extra6.ts";
import { g12Extra7En } from "./g12extra7.ts";
import { g12Extra8En } from "./g12extra8.ts";
import { g12Extra9En } from "./g12extra9.ts";
import { g12Extra10En } from "./g12extra10.ts";
import { g12Extra11En } from "./g12extra11.ts";
import { g12Extra12En } from "./g12extra12.ts";
import { g12Extra13En } from "./g12extra13.ts";
import { g12Extra14En } from "./g12extra14.ts";
import { g12Extra15En } from "./g12extra15.ts";
import { g12Extra16En } from "./g12extra16.ts";
import { g11Extra8En } from "./g11extra8.ts";
import { g10Extra10En } from "./g1011extra9.ts";
import { g10Extra8En } from "./g1011extra7.ts";
import { g10Extra9En } from "./g1011extra8.ts";
import { g11Extra7En } from "./g11extra7.ts";
import { g10Extra2En, g11Extra2En } from "./g1011extra.ts";
import { g10Extra3En, g11Extra3En } from "./g1011extra2.ts";
import { g10Extra4En } from "./g1011extra3.ts";
import { g10Extra5En } from "./g1011extra4.ts";
import { g10Extra6En } from "./g1011extra5.ts";
import { g10Extra7En } from "./g1011extra6.ts";
import { g11Extra4En } from "./g11extra3.ts";
import { g11Extra5En } from "./g11extra5.ts";
import { g11Extra6En } from "./g11extra6.ts";
import { g10ExtraEn, g11ExtraEn, g9ExtraEn } from "./gExtra.ts";
import { gNew09En } from "./gNew09.ts";
import { gNew01En } from "./gNew01.ts";
import { gNew02En } from "./gNew02.ts";
import { gNew03En } from "./gNew03.ts";
import { gNew04En } from "./gNew04.ts";
import { gNew05En } from "./gNew05.ts";
import { gNew06En } from "./gNew06.ts";
import { g8NewEn } from "./gNew08.ts";
import { g1ExtraEn, g2ExtraEn, g3ExtraEn, g4ExtraEn, g5ExtraEn, g6ExtraEn, g7ExtraEn, g8ExtraEn } from "./gLower.ts";

/** Bản dịch theo khóa "<lớp>/<mã bài>". */
const VECTO = ["quy-tac-vecto-kg", "phan-tich-vecto", "tich-vo-huong-hinh", "dong-phang-3-vecto"];
const g12Vecto: Record<string, LessonEn> = Object.fromEntries(VECTO.map((id) => [id, g11Extra4En[id]!]));
const g11Rest: Record<string, LessonEn> = Object.fromEntries(Object.entries(g11Extra4En).filter(([id]) => !VECTO.includes(id)));
const byGrade: [number, Record<string, LessonEn>][] = [[1, { ...g1En, ...g1ExtraEn, ...gNew01En }], [2, { ...g2En, ...g2ExtraEn, ...gNew02En }], [3, { ...g3En, ...g3ExtraEn, ...gNew03En }], [4, { ...g4En, ...g4ExtraEn, ...gNew04En }], [5, { ...g5En, ...g5ExtraEn, ...gNew05En }], [6, { ...g6En, ...g6ExtraEn, ...gNew06En }], [7, { ...g7En, ...g7ExtraEn, ...g7NewEn }], [8, { ...g8En, ...g8ExtraEn, ...g8NewEn }], [9, { ...g9En, ...g9ExtraEn, ...gNew09En }], [10, { ...g10En, ...g10ExtraEn, ...g10Extra2En, ...g10Extra3En, ...g10Extra4En, ...g10Extra5En, ...g10Extra6En, ...g10Extra7En, ...g10Extra8En, ...g10Extra9En, ...g10Extra10En }], [11, { ...g11En, ...g11ExtraEn, ...g11Extra2En, ...g11Extra3En, ...g11Rest, ...g11Extra5En, ...g11Extra6En, ...g11Extra7En, ...g11Extra8En }], [12, { ...g12Vecto, ...g12En, ...g12ExtraEn, ...g12Extra2En, ...g12Extra3En, ...g12Extra4En, ...g12Extra5En, ...g12Extra6En, ...g12Extra7En, ...g12Extra8En, ...g12Extra9En, ...g12Extra10En, ...g12Extra11En, ...g12Extra12En, ...g12Extra13En, ...g12Extra14En, ...g12Extra15En, ...g12Extra16En }]];

export const lessonsEn: Record<string, LessonEn> = Object.fromEntries(
  byGrade.flatMap(([grade, lessons]) => Object.entries(lessons).map(([id, item]) => [`${grade}/${id}`, item])),
);

/** Bài học bằng tiếng Anh, giữ nguyên phép kiểm và đáp số; undefined nếu bài chưa được dịch. */
export function lessonInEnglish(grade: number, lesson: GradeLesson): GradeLesson | undefined {
  const en = lessonsEn[`${grade}/${lesson.id}`];
  if (!en) return undefined;
  return {
    ...lesson,
    summary: en.s,
    whyTrue: en.w,
    pitfalls: en.p,
    dataNote: lesson.dataNote ? "Assumed data." : undefined,
    examples: lesson.examples.map((example, i) => {
      const [prompt, steps, ket] = en.ex[i]!;
      return { ...example, prompt, ket, steps: steps.map(([claim, why]) => ({ claim, why })) };
    }),
    drills: lesson.drills.map((drill, i) => {
      const [prompt, answer, why, hints, options] = en.dr[i]!;
      const ask = drill.ask?.kind === "choice" ? { ...drill.ask, options: options ?? drill.ask.options.map((option) => enText(null, option).replace(/\{,\}/g, ".")) } : drill.ask?.kind === "truefalse" && options ? { ...drill.ask, statements: options } : drill.ask;
      return { ...drill, prompt, answer, why, hints, ask };
    }),
  };
}
