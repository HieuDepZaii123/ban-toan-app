/** Lớp 2 đầy đủ: bài sinh từ content-rust (lop02.ts) và các bài bổ sung chuyển từ PR #29. */
import { lop02 as source } from "./lop02.ts";
import { duongThang, ngayThang } from "./lopNew02.ts";
import { chenBai, themBai, themChuong } from "./lopNewShared.ts";
import { bieuDoTranh, congTru1000, gioPhut, hinhKhoi, kgLit, nhieuHon } from "./lopThem02.ts";
import { khaNang2, noiBai, thanhPhanNhanChia, tiaSo2, tuGiac2 } from "./lopMoi1_5.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";

const doLuong = chuong("do-luong-2", "Khối lượng, dung tích và thời gian", [kgLit, gioPhut], "Mass, capacity and time");
const hinhSoLieu = chuong("hinh-so-lieu-2", "Hình khối và biểu đồ tranh", [hinhKhoi, bieuDoTranh], "Solids and picture charts");

const withDates = themBai(themChuong(source, duongThang, "den-1000"), "do-dai", ngayThang,
  "Đo độ dài và xem ngày tháng", "Measuring length and reading dates");
const withLessons = chenBai(chenBai(withDates, nhieuHon, { after: "tru-nho" }), congTru1000, { after: "so-sanh-tram" });
const old: GradeBook = themChuong(themChuong(withLessons, doLuong, "do-dai"), hinhSoLieu, "do-luong-2");

export const lop02: GradeBook = noiBai(old, [
  ["nhan", thanhPhanNhanChia, ["Bảng nhân, bảng chia và tên gọi các thành phần", "Multiplication and division tables and their parts"]],
  ["den-1000", tiaSo2],
  ["duong-2", tuGiac2, ["Đường thẳng, đường cong, ba điểm thẳng hàng và hình tứ giác", "Straight and curved lines, collinear points and quadrilaterals"]],
  ["hinh-so-lieu-2", khaNang2, ["Hình khối, biểu đồ tranh và khả năng xảy ra", "Solids, picture charts and chance"]],
]);
