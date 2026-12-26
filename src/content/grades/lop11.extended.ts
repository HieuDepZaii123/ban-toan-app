import { lop11 as source } from "./lop11.ts";
import { extendBook, lessonReader } from "./merge.ts";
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
export const lop11: GradeBook = extendBook(source, {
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
