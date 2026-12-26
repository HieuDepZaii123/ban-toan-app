import { lop12 as source } from "./lop12.ts";
import { extendBook, lessonReader } from "./merge.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";
import { lop12KyThuat, lop12UngDung } from "./lop12extra.ts";
import { lop12TkNC, lop12XsNC } from "./lop12extra3.ts";
import { lop12DoThi, lop12OxyzNC, lop12TichPhanNC } from "./lop12extra2.ts";
import { lop12TichCoHuong, lop12TuongGiao } from "./lop12extra4.ts";
import { lop12QuanHeOxyz } from "./lop12extra5.ts";
import { lop12PtOxyz } from "./lop12extra6.ts";
import { lop12DtOxyzNC } from "./lop12extra7.ts";
import { lop12VectoKg } from "./lop11extra3.ts";
import { lop12VectoUngDung } from "./lop12extra10.ts";
import { lop12MatCauVtt, lop12OxyzVanDungCao } from "./lop12extra11.ts";
import { vdcCucTriBinhPhuong, vdcDungHinhOxyz } from "./lop12extra12.ts";
import { tiepDienCau, ungDungOxyzThucTe } from "./lop12extra13.ts";
import { ptMatCauTongQuat } from "./lop12extra14.ts";
import { ungDungXs12, vdcGtlnThamSo, vdcTichPhanThamSo } from "./lop12extra15.ts";
import { ungDungTk12, ungDungTp12 } from "./lop12extra16.ts";
import { lop12OxyzTongHop } from "./lop12extra8.ts";
import { baiCua, gop } from "./merge.ts";

const lesson = lessonReader(source);
const lop12Base: GradeBook = {
  grade: 12,
  band: "thpt",
  title: "Khảo sát hàm số và đồ thị, tích phân, tọa độ không gian, thống kê và xác suất.",
  chapters: [
    chuong("khao-sat", "Khảo sát hàm số", [
      lesson("cuc-tri"),
      lesson("gtln"),
      lesson("tiem-can"),
      lesson("bbt"),
    ]),
    chuong("tich-phan", "Nguyên hàm và tích phân", [
      { ...lesson("nguyen-ham"), drills: [...lesson("nguyen-ham").drills, {"prompt": "Cho $F(x)$ là nguyên hàm của $f(x)=3x^2+2$ với $F(0)=1$. Tính $F(1)$.", "answer": "Giá trị $F(1)$ bằng $4$.", "checks": [{"expr": "1**3+2*1+1", "expect": "4"}], "why": "Ta có $F(x)=x^3+2x+C$ và $F(0)=1$ nên $C=1$, suy ra $F(1)=1+2+1=4$."}, {"prompt":"Cho $F(x)$ là nguyên hàm của $f(x)=2x+1$ với $F(0)=3$. Một lời giải viết: \"$F(x)=x^2+x+C$, và $F(0)=3$ nên $C=0$ vì $0^2+0=0$; vậy $F(2)=6$\". Kết quả đúng của $F(2)$ là gì?","answer":"Đáp án đúng: $F(2)=9$, vì $F(0)=C=3$.","checks":[{"expr":"(x**2+x+3).subs(x, 2)","expect":"9"},{"expr":"(x**2+x+3).subs(x, 0)","expect":"3"}],"why":"Thay $x=0$ vào $F(x)=x^2+x+C$ ta được $F(0)=C$, mà $F(0)=3$ nên $C=3$. Do đó $F(2)=4+2+3=9$. Lời giải sai đã cho $C=0$ thay vì dùng điều kiện $F(0)=3$.","stars":3,"ask":{"kind":"choice","options":["$F(2)=6$, đúng như lời giải nêu.","$F(2)=8$, vì $F(2)=F(0)+f(2)=3+5$.","$F(2)=9$, vì $F(0)=C=3$."],"correct":2}}] },
      { ...lesson("tich-phan-bai"), drills: [...lesson("tich-phan-bai").drills, {"prompt": "Tính $\\int_1^2(2x+1)\\,dx$.", "answer": "Tích phân bằng $4$.", "checks": [{"expr": "(4+2)-(1+1)", "expect": "4"}], "why": "Nguyên hàm là $x^2+x$ nên giá trị là $(4+2)-(1+1)=4$."}, {"prompt":"Một lời giải tính $\\int_1^3(2x+1)\\,dx$: \"Một nguyên hàm là $F(x)=x^2+x$, nên tích phân bằng $F(3)+F(1)=12+2=14$\". Kết quả đúng là gì?","answer":"Tích phân bằng $F(3)-F(1)=12-2=10$.","checks":[{"expr":"integrate(2*x+1, (x, 1, 3))","expect":"10"},{"expr":"(x**2+x).subs(x, 3)-(x**2+x).subs(x, 1)","expect":"10"}],"why":"Công thức Newton–Leibniz là $\\int_a^bf(x)\\,dx=F(b)-F(a)$, không phải tổng. Ta có $F(3)=12$ và $F(1)=2$ nên giá trị là $12-2=10$.","stars":3,"ask":{"kind":"choice","options":["Tích phân bằng $F(3)-F(1)=12-2=10$.","Tích phân bằng $14$, đúng như lời giải nêu.","Tích phân bằng $F(1)-F(3)=-10$."],"correct":0}}] },
      { ...lesson("dien-tich"), drills: [...lesson("dien-tich").drills, {"prompt": "Tính diện tích hình phẳng giới hạn bởi $y=x$ và $y=x^2$.", "answer": "Diện tích bằng $\\frac16$.", "checks": [{"expr": "Rational(1,2)-Rational(1,3)", "expect": "1/6"}], "why": "Hai đồ thị cắt nhau tại $x=0$ và $x=1$, và $\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16$."}, {"prompt":"Một lời giải tính diện tích hình phẳng giới hạn bởi $y=x^2-4$ và trục $Ox$: \"$S=\\int_{-2}^{2}(x^2-4)\\,dx=-\\frac{32}{3}$, nên diện tích bằng $-\\frac{32}{3}$\". Nhận xét nào đúng?","answer":"Sai vì diện tích phải lấy trị tuyệt đối: $S=\\frac{32}{3}$.","checks":[{"expr":"integrate(x**2-4, (x, -2, 2))","expect":"-32/3"},{"expr":"Abs(integrate(x**2-4, (x, -2, 2)))","expect":"32/3"}],"why":"Trên $[-2;\\ 2]$ hàm $x^2-4\\le0$ nên tích phân âm. Diện tích là $\\int_{-2}^{2}|x^2-4|\\,dx=\\left|-\\frac{32}{3}\\right|=\\frac{32}{3}$, không thể âm.","stars":3,"ask":{"kind":"choice","options":["Đúng, vì tích phân của hàm liên tục luôn bằng diện tích hình phẳng.","Sai vì diện tích phải lấy trị tuyệt đối: $S=\\frac{32}{3}$.","Sai vì diện tích chỉ lấy một nửa: $S=\\frac{16}{3}$."],"correct":1}}] },
      { ...lesson("the-tich-tp"), drills: [...lesson("the-tich-tp").drills, {"prompt": "Quay hình phẳng giới hạn bởi $y=x$, trục $Ox$ và $x=2$ quanh $Ox$. Thể tích bằng bao nhiêu lần $\\pi$?", "answer": "Thể tích bằng $\\frac{8}{3}$ lần $\\pi$.", "checks": [{"expr": "2**3/3", "expect": "8/3"}], "why": "Ta có $V=\\pi\\int_0^2x^2\\,dx=\\pi\\cdot\\frac{8}{3}$."}, {"prompt":"Một lời giải tính thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y=\\sqrt x$, trục $Ox$ và $x=4$ quanh $Ox$: \"$V=\\pi\\int_0^4\\sqrt x\\,dx=\\pi\\cdot\\frac{16}{3}$\". Nhận xét nào đúng?","answer":"Sai vì chưa bình phương hàm: $V=\\pi\\int_0^4x\\,dx=8\\pi$.","checks":[{"expr":"pi*integrate(x, (x, 0, 4))","expect":"8*pi"},{"expr":"pi*integrate(sqrt(x), (x, 0, 4))","expect":"16*pi/3"}],"why":"Công thức thể tích là $V=\\pi\\int_a^b\\left[f(x)\\right]^2dx$. Với $f(x)=\\sqrt x$ ta có $f(x)^2=x$ nên $V=\\pi\\int_0^4x\\,dx=\\pi\\cdot8=8\\pi$.","stars":3,"ask":{"kind":"choice","options":["Đúng, vì $V=\\pi\\int_a^bf(x)\\,dx$ với $f(x)=\\sqrt x$.","Sai vì phải nhân thêm hệ số $2$: $V=2\\pi\\cdot\\frac{16}{3}$.","Sai vì chưa bình phương hàm: $V=\\pi\\int_0^4x\\,dx=8\\pi$."],"correct":2}}] },
    ]),
    chuong("oxyz", "Phương pháp tọa độ trong không gian", [
      lesson("vecto-kg"),
      lesson("mat-phang"),
      lesson("duong-cau"),
    ]),
    chuong("tk-12", "Thống kê mẫu ghép nhóm", [
      { ...lesson("khoang-12"), examples: [
        { ...lesson("khoang-12").examples[0]!, prompt: "Ba nhóm $[0;10)$, $[10;20)$, $[20;30)$ có tần số $2;\\ 3;\\ 5$. Tính $R$, $Q_1$ và $Q_3$." },
      ] },
      { ...lesson("lech-chuan"), examples: [
        { ...lesson("lech-chuan").examples[0]!, prompt: "Cùng ba nhóm $[0;10)$, $[10;20)$, $[20;30)$, tần số $2;\\ 3;\\ 5$ và giá trị đại diện $5;\\ 15;\\ 25$. Tính số trung bình, phương sai và độ lệch chuẩn." },
      ] },
    ]),
    chuong("xs-12", "Xác suất", [
      lesson("co-dieu-kien"),
      lesson("toan-phan"),
      lesson("bayes"),
    ]),
  ],
};

/** Hai chương bổ sung xen vào sau chương cùng mạch: ứng dụng đạo hàm sau khảo sát, kĩ thuật tích phân sau tích phân. */
export const lop12: GradeBook = extendBook(source, {
  ...lop12Base,
  chapters: lop12Base.chapters.flatMap((chapter) => {
    if (chapter.id === "khao-sat") return [{ ...chapter, lessons: [...chapter.lessons, vdcGtlnThamSo] }, lop12UngDung, gop(lop12DoThi, null, lop12TuongGiao), gop(lop12VectoKg, "Vectơ trong không gian và ứng dụng", lop12VectoUngDung)];
    if (chapter.id === "tich-phan") return [chapter, lop12KyThuat, { ...lop12TichPhanNC, lessons: [...lop12TichPhanNC.lessons, vdcTichPhanThamSo, ungDungTp12] }];
    if (chapter.id === "oxyz") {
      const toaDo = gop(chapter, "Tọa độ, mặt phẳng, mặt cầu và tích có hướng trong Oxyz", lop12TichCoHuong);
      const phuongTrinh = gop(lop12PtOxyz, "Phương trình, góc và quan hệ vuông góc trong Oxyz", lop12QuanHeOxyz);
      const duongThang = { ...lop12DtOxyzNC, title: "Đường thẳng trong Oxyz: vị trí, khoảng cách và hình chiếu", lessons: [...lop12DtOxyzNC.lessons, ...baiCua(lop12OxyzNC, "kc-hai-dt", "hinh-chieu-dx")] };
      const matCau = { ...lop12MatCauVtt, lessons: [...baiCua(lop12OxyzNC, "mat-cau-tx"), ptMatCauTongQuat, ...lop12MatCauVtt.lessons, tiepDienCau] };
      const vanDungCao = { ...lop12OxyzVanDungCao, lessons: [...lop12OxyzVanDungCao.lessons, vdcDungHinhOxyz, vdcCucTriBinhPhuong, ungDungOxyzThucTe] };
      return [toaDo, phuongTrinh, duongThang, matCau, lop12OxyzTongHop, vanDungCao];
    }
    if (chapter.id === "tk-12") return [gop({ ...chapter, lessons: [...chapter.lessons, ungDungTk12] }, null, lop12TkNC)];
    if (chapter.id === "xs-12") return [gop({ ...chapter, lessons: [...chapter.lessons, ungDungXs12] }, null, lop12XsNC)];
    return [chapter];
  }),
});
