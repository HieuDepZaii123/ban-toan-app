/** Lớp 2 đầy đủ: bài sinh từ content-rust (lop02.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop02 as source } from "./lop02.ts";
import { duongThang, ngayThang } from "./lopNew02.ts";
import { themBai, themChuong } from "./lopNewShared.ts";
import type { GradeBook } from "./types.ts";

export const lop02: GradeBook = themBai(themChuong(source, duongThang, "den-1000"), "do-dai", ngayThang,
  "Đo độ dài và xem ngày tháng", "Measuring length and reading dates");
