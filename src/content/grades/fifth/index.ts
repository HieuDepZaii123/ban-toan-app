import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của từng lớp, tải cùng sách của lớp đó. */
export const fifthLoaders: Record<
  number,
  () => Promise<Record<string, GradeDrill>>
> = {
  10: () => import("./lop10.ts").then((mod) => mod.default),
  11: () => import("./lop11.ts").then((mod) => mod.default),
  12: () => import("./lop12.ts").then((mod) => mod.default),
};
