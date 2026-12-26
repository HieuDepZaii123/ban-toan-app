/** Lớp 1 đầy đủ: bài sinh từ content-rust (lop01.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop01 as source } from "./lop01.ts";
import { hinhViTri, so20 } from "./lopNew01.ts";
import { themChuong } from "./lopNewShared.ts";
import type { GradeBook } from "./types.ts";

export const lop01: GradeBook = themChuong(themChuong(source, so20, "cong-tru"), hinhViTri, "do-xem");
