import type { SolidParams } from "../workshop/solids.ts";

import type { SolidKind } from "../workshop/solids.ts";

export type LessonModel = { kind: SolidKind; params: SolidParams };

export const lessonSolids: Partial<Record<string, LessonModel>> = {
  "5/hop": { kind: "hop", params: { a: 2, b: 3, h: 4 } },
  "5/lap-phuong": { kind: "lap", params: { a: 4, b: 4, h: 4 } },
  "7/hop-lap-phuong-7": { kind: "hop", params: { a: 4, b: 3, h: 5 } },
  "7/lang-tru-dung-7": { kind: "lang", params: { a: 3, b: 4, h: 6 } },
  "8/chop-deu": { kind: "chop", params: { a: 6, b: 4, h: 4 } },
  "9/tru": { kind: "tru", params: { a: 2, b: 3, h: 3 } },
  "9/non-cau": { kind: "non", params: { a: 2, b: 3, h: 3 } },
  "9/hinh-cau-9": { kind: "cau", params: { a: 3, b: 3, h: 3 } },
  "7/prism-tam-giac": { kind: "prism", params: { a: 3, b: 4, h: 5 } },
  "8/prism-tu-giac": { kind: "prism", params: { a: 5, b: 4, h: 6 } },
  "9/non-day-tam-giac": { kind: "non", params: { a: 3, b: 4, h: 5 } },
  "9/non-day-tu-giac": { kind: "non", params: { a: 4, b: 5, h: 6 } },
  "10/hop": { kind: "hop", params: { a: 5, b: 4, h: 3 } },
  "10/chop": { kind: "chop", params: { a: 4, b: 3, h: 5 } },
  "11/tru": { kind: "tru", params: { a: 3, b: 4, h: 5 } },
  "11/non": { kind: "non", params: { a: 3, b: 4, h: 5 } },
  "12/cau": { kind: "cau", params: { a: 3, b: 3, h: 3 } },
  "12/lang": { kind: "lang", params: { a: 3, b: 4, h: 5 } },
};
