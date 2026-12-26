import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của từng lớp, tải cùng sách của lớp đó. */
export const fourthLoaders: Record<
  number,
  () => Promise<Record<string, GradeDrill>>
> = {
  1: () => import("./lop01.ts").then((mod) => mod.default),
  2: () => import("./lop02.ts").then((mod) => mod.default),
  3: () => import("./lop03.ts").then((mod) => mod.default),
  4: () => import("./lop04.ts").then((mod) => mod.default),
  5: () => import("./lop05.ts").then((mod) => mod.default),
  6: () => import("./lop06.ts").then((mod) => mod.default),
  7: () => import("./lop07.ts").then((mod) => mod.default),
  8: () => import("./lop08.ts").then((mod) => mod.default),
  9: () => import("./lop09.ts").then((mod) => mod.default),
  10: () => import("./lop10.ts").then((mod) => mod.default),
  11: () => import("./lop11.ts").then((mod) => mod.default),
  12: () => import("./lop12.ts").then((mod) => mod.default),
};
