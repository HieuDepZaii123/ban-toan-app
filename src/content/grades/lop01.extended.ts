/** Lớp 1 đầy đủ: bài sinh từ content-rust (lop01.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop01 as source } from "./lop01.ts";
import { hinhViTri, so20 } from "./lopNew01.ts";
import { themChuong } from "./lopNewShared.ts";
import { so0, tachGop, toanBot, toanThem } from "./lopThem01.ts";
import { noiBai, oTrong10, sapXep20, thuTu10 } from "./lopMoi1_5.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";

// Số 0 dùng phép trừ nên đứng sau chương cộng, trừ trong phạm vi 10.
const baiToan = chuong("bai-toan-1", "Số 0, tách gộp và bài toán có lời văn", [so0, tachGop, toanThem, toanBot], "Zero, splitting numbers and word problems");

const old: GradeBook = themChuong(themChuong(themChuong(source, baiToan, "cong-tru"), so20, "bai-toan-1"), hinhViTri, "do-xem");

export const lop01: GradeBook = noiBai(old, [
  ["so-10", thuTu10],
  ["cong-tru", oTrong10],
  ["so-20", sapXep20],
]);
