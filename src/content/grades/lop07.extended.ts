/** Lớp 7 đầy đủ: bài sinh từ content-rust (lop07.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop07 as source } from "./lop07.ts";
import { lop7DongQuy, lop7PhepTinhDaThuc, lop7QuanHeTamGiac, thuThap } from "./lopNew07.ts";
import { chenBai, themChuong } from "./lopNewShared.ts";
import { chiaTiLe, doiDinh, luyThuaHuuTi, songSong7 } from "./lopThem07.ts";
import { noiBai } from "./lopMoi1_5.ts";
import { lamTronSoThuc7, tamGiacVuongBangNhau7 } from "./lopMoi6_9.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";

// Thu thập dữ liệu đứng trước các bài đọc biểu đồ.
const base: GradeBook = {
  ...source,
  chapters: source.chapters.map((chapter) => chapter.id === "thong-ke"
    ? { ...chapter, lessons: [thuThap, ...chapter.lessons] }
    : chapter),
};

const gocSongSong = chuong("goc-song-song", "Góc và đường thẳng song song", [doiDinh, songSong7], "Angles and parallel lines");
const withChapters = themChuong(
  themChuong(themChuong(themChuong(base, lop7PhepTinhDaThuc, "dai-so"), gocSongSong, "pheptinh-da-thuc-7"), lop7QuanHeTamGiac, "tam-giac"), lop7DongQuy, "quan-he-tam-giac-7");
const old: GradeBook = chenBai(chenBai(withChapters, luyThuaHuuTi, { after: "huu-ti-bai" }), chiaTiLe, { after: "gia-ti-le" });

export const lop07: GradeBook = noiBai(old, [
  ["huu-ti", lamTronSoThuc7],
  ["tam-giac", tamGiacVuongBangNhau7],
]);
