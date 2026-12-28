import { lop11 as source } from "./lop11.ts";
import { arrangeChapters, extendBook, lessonReader } from "./merge.ts";
import type { GradeBook } from "./types.ts";
import { chuong, luyen } from "./types.ts";
import { lop11GocKhongGian } from "./lopExtra.ts";
import { lop11LuongGiacNC, lop11MuLogNC } from "./lop1011extra.ts";
import { lop11ChieuSongSong } from "./lop1011extra2.ts";
import { lop11GocVuongGoc, lop11KhoangCachKg, lop11TyLeKg } from "./lop11extra3.ts";
import { tySoTheTich } from "./lop11extra5.ts";
import { lop11DaiCuong, songSongMoi, theTichMoi, vuongGocMoi } from "./lop11extra4.ts";
import { baiCua, gop } from "./merge.ts";
import { ungDungKg11, vdcHinhKg11 } from "./lop11extra6.ts";
import { daySoTongQuat, tongCapSo } from "./lop11extra7.ts";

const lesson = lessonReader(source);
const lop11Base: GradeBook = {
  grade: 11,
  band: "thpt",
  title: "Lượng giác và phương trình lượng giác, dãy số, giới hạn, mũ và logarit, đạo hàm.",
  chapters: [
    chuong("luong-giac", "Lượng giác", [
      lesson("goc-lg"),
      lesson("cong-thuc"),
      lesson("do-thi-lg"),
      lesson("pt-lg"),
    ]),
    chuong("day-so", "Dãy số", [
      lesson("cap-so"),
      lesson("don-dieu"),
    ]),
    chuong("gioi-han", "Giới hạn", [
      lesson("gh-day"),
      lesson("gh-ham"),
      lesson("lien-tuc"),
    ]),
    chuong("mu-log", "Hàm số mũ và logarit", [
      lesson("phep-tinh-log"),
      lesson("ham-mu"),
      lesson("pt-log"),
    ]),
    chuong("dao-ham", "Đạo hàm", [
      lesson("dinh-nghia-dh"),
      lesson("tich-thuong"),
      lesson("dh-lg-mu"),
      lesson("cap-hai"),
    ]),
    chuong("khong-gian", "Quan hệ song song và vuông góc trong không gian", [
      lesson("song-song"),
      lesson("vuong-goc"),
      lesson("goc-kc"),
      lesson("the-tich-11"),
    ]),
    chuong("tk-11", "Thống kê mẫu ghép nhóm", [
      { ...lesson("tb-nhom"), examples: [
        { ...lesson("tb-nhom").examples[0]!, prompt: "Ba nhóm có giá trị đại diện $5;\\ 15;\\ 25$ và tần số $2;\\ 3;\\ 5$. Tính số trung bình và chỉ nhóm chứa trung vị." },
      ], drills: [
        lesson("tb-nhom").drills[0]!,
        { ...lesson("tb-nhom").drills[1]!, prompt: "Cỡ mẫu của các tần số $2;\\ 3;\\ 5$ bằng bao nhiêu?" },
        lesson("tb-nhom").drills[2]!,
        lesson("tb-nhom").drills[3]!,
        { ...luyen(String.raw`Mẫu ghép nhóm có các nhóm $[0;\ 10)$, $[10;\ 20)$, $[20;\ 30)$ với tần số $2$, $3$, $5$. Một bạn tính số trung bình bằng cách lấy đầu mút trái làm giá trị đại diện: $\frac{0\cdot2+10\cdot3+20\cdot5}{10}=13$. Giá trị đúng là bao nhiêu?`, String.raw`Số trung bình bằng $18$.`, [{ expr: "(5*2+15*3+25*5)/10", expect: "18" }], String.raw`Giá trị đại diện của mỗi nhóm là trung điểm $5$, $15$, $25$, nên số trung bình là $\frac{5\cdot2+15\cdot3+25\cdot5}{10}=18$. Kết quả $15$ là do lấy trung bình cộng ba giá trị đại diện mà quên nhân với tần số.`), ask: { kind: "choice", options: [String.raw`$13$`, String.raw`$15$`, String.raw`$18$`], correct: 2 } },
      ] },
      { ...lesson("tu-phan-vi-11"), examples: [
        { ...lesson("tu-phan-vi-11").examples[0]!, prompt: "Cỡ mẫu $10$, các tần số $2;\\ 3;\\ 5$. Nhóm nào chứa mốt, và tần số tích lũy nào chạm mốc một phần tư?" },
      ], drills: [
        lesson("tu-phan-vi-11").drills[0]!,
        lesson("tu-phan-vi-11").drills[1]!,
        { ...lesson("tu-phan-vi-11").drills[2]!, prompt: "Trong các tần số $4;\\ 4;\\ 1$, có một nhóm tần số lớn nhất duy nhất không?" },
        lesson("tu-phan-vi-11").drills[3]!,
        { ...luyen(String.raw`Mẫu ghép nhóm cỡ $20$ có các nhóm $[0;\ 10)$, $[10;\ 20)$, $[20;\ 30)$, $[30;\ 40)$ với tần số $3$, $9$, $6$, $2$. Một bạn nói nhóm chứa tứ phân vị thứ ba chính là nhóm chứa mốt. Nhóm chứa tứ phân vị thứ ba là nhóm nào?`, String.raw`Đó là nhóm $[20;\ 30)$.`, [{ expr: "3+9+6", expect: "18" }, { expr: "3*20/4", expect: "15" }], String.raw`Tứ phân vị thứ ba ứng với mốc $\frac{3\cdot20}{4}=15$ và các tần số tích lũy là $3$, $12$, $18$, $20$. Nhóm đầu tiên có tần số tích lũy không nhỏ hơn $15$ là $[20;\ 30)$, còn nhóm chứa mốt là $[10;\ 20)$ vì có tần số lớn nhất.`), ask: { kind: "choice", options: [String.raw`$[10;\ 20)$`, String.raw`$[20;\ 30)$`, String.raw`$[30;\ 40)$`], correct: 1 } },
      ] },
    ]),
    chuong("xs-11", "Xác suất", [
      lesson("hop-giao"),
      lesson("quy-tac-cong"),
      lesson("doc-lap"),
    ]),
  ],
};

/** Chương bổ sung xen vào cạnh chương cùng mạch. */
const fullBook: GradeBook = extendBook(source, {
  ...lop11Base,
  chapters: lop11Base.chapters.flatMap((chapter) => {
    if (chapter.id === "khong-gian") {
      const quanHe = gop({ ...chapter, lessons: [songSongMoi, vuongGocMoi] }, null, lop11ChieuSongSong, { ...lop11TyLeKg, lessons: [...lop11TyLeKg.lessons, tySoTheTich] });
      const goc = gop(lop11GocVuongGoc, "Góc, thể tích và quan hệ vuông góc trong không gian", { ...lop11GocKhongGian, lessons: [...baiCua(lop11GocKhongGian, "the-tich-goc"), theTichMoi, vdcHinhKg11, ungDungKg11] });
      const khoangCach = { ...lop11KhoangCachKg, lessons: [...baiCua(lop11GocKhongGian, "kc-diem-mp"), ...lop11KhoangCachKg.lessons] };
      return [lop11DaiCuong, quanHe, goc, khoangCach];
    }
    if (chapter.id === "luong-giac") return [gop(chapter, null, lop11LuongGiacNC)];
    if (chapter.id === "mu-log") return [gop(chapter, null, lop11MuLogNC)];
    if (chapter.id === "day-so") return [{ ...chapter, lessons: [daySoTongQuat, ...chapter.lessons, tongCapSo] }];
    return [chapter];
  }),
});

export const lop11 = arrangeChapters(fullBook, [
  ["luong-giac", "Lượng giác", "Trigonometry", ["goc-lg", "cong-thuc", "do-thi-lg", "pt-lg"]],
  ["pt-lg-nc", "Phương trình lượng giác nâng cao", "Advanced trigonometric equations", ["pt-asin-bcos", "pt-bac-hai-lg", "nghiem-trong-khoang", "gtln-lg"]],
  ["day-so", "Dãy số", "Sequences", ["cap-so", "don-dieu", "hoc-may-11"]],
  ["day-so-nc", "Dãy số tổng quát và tổng cấp số", "General sequences and sums of progressions", ["day-so-tq", "tong-cap-so"]],
  ["gioi-han", "Giới hạn", "Limits", ["gh-day", "gh-ham", "lien-tuc"]],
  ["mu-log", "Hàm số mũ và logarit", "Exponential and logarithmic functions", ["phep-tinh-log", "ham-mu", "pt-log", "hoc-may-tiep-11"]],
  ["mu-log-nc", "Mũ và logarit nâng cao", "Advanced exponents and logarithms", ["pt-mu-an-phu", "bpt-log-dk", "ung-dung-mu-log", "so-sanh-mu-log"]],
  ["dao-ham", "Đạo hàm", "Derivatives", ["dinh-nghia-dh", "tich-thuong", "dh-lg-mu", "cap-hai"]],
  ["dai-cuong-kg-11", "Đại cương hình học không gian", "Foundations of solid geometry", ["vi-tri-tuong-doi-kg", "giao-tuyen", "thiet-dien", "hinh-chop-deu"]],
  ["khong-gian", "Quan hệ song song và vuông góc trong không gian", "Parallel and perpendicular lines and planes in space", ["song-song", "vuong-goc", "goc-kc", "the-tich-11"]],
  ["song-song-kg-11", "Phép chiếu song song, hình hộp và Ta-lét", "Parallel projection, parallelepipeds and Thales", ["phep-chieu-ss", "hinh-hop-11", "thales-kg", "thiet-dien-ss"]],
  ["goc-kg-11", "Góc trong không gian", "Angles in space", ["goc-hai-dt-cheo", "goc-duong-mat-11", "goc-nhi-dien-11"]],
  ["the-tich-kg-11", "Thể tích, tỉ số thể tích và bài toán thực tế", "Volume, volume ratios and real problems", ["the-tich-goc", "ty-so-the-tich", "vdc-hinh-kg-11", "ung-dung-kg-11"]],
  ["khoang-cach-11", "Khoảng cách trong không gian", "Distance in space", ["kc-diem-mp", "kc-diem-duong", "kc-song-song-kg", "kc-cheo-nhau"]],
  ["tk-11", "Thống kê mẫu ghép nhóm", "Statistics for grouped data", ["tb-nhom", "tu-phan-vi-11"]],
  ["xs-11", "Xác suất", "Probability", ["hop-giao", "quy-tac-cong", "doc-lap"]],
]);
