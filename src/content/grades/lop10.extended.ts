import { lop10 as source } from "./lop10.ts";
import { arrangeChapters, extendBook, lessonReader } from "./merge.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";
import { lop10UngDung } from "./lopExtra.ts";
import { lop10HamSo, lop10ToaDoVt } from "./lop1011extra.ts";
import { lop10DuongThangNC, lop10ThongKeNC } from "./lop1011extra2.ts";
import { lop10ConicNC } from "./lop1011extra3.ts";
import { lop10DuongTronNC } from "./lop1011extra4.ts";
import { bptThamSo, dienTichHeron, duongTronBaDiem } from "./lop1011extra5.ts";
import { baiCua, gop, moveLessonToStart } from "./merge.ts";
import { ungDungConic } from "./lop1011extra7.ts";
import { vdcBacHai10 } from "./lop1011extra8.ts";
import { vdcXs10 } from "./lop1011extra9.ts";
import { withPed } from "./lop10.ped.ts";
import { dinhLiCosin, menhDeLuongTu, quyTacVectoMp, soGanDungQuyTron } from "./lop1011extra6.ts";

const lesson = lessonReader(source);
const lop10Base: GradeBook = {
  grade: 10,
  band: "thpt",
  title: "Mệnh đề, bất phương trình hai ẩn, hàm số và hàm số bậc hai, vectơ và tọa độ vectơ, tổ hợp và thống kê.",
  chapters: [
    chuong("menh-de", "Mệnh đề và tập hợp", [
      lesson("menh-de-bai"),
      lesson("phep-tap"),
    ]),
    chuong("bpt-hai-an", "Bất phương trình và hệ bất phương trình bậc nhất hai ẩn", [
      lesson("bpt-hai"),
      { ...lesson("he-bpt"), drills: [
        { ...lesson("he-bpt").drills[0]!, why: "Thế phương trình thứ nhất vào phương trình thứ hai thì chỉ còn một giá trị cho tọa độ kia." },
        lesson("he-bpt").drills[1]!,
        lesson("he-bpt").drills[2]!,
        {"prompt":"Miền nghiệm của hệ $x\\ge0$, $y\\ge0$, $x+y\\le6$, $x\\le4$ có đỉnh $(4;\\ 2)$ là giao của hai đường biên. Giá trị lớn nhất của $F=3x+2y$ trên miền này bằng bao nhiêu?","answer":"Giá trị lớn nhất bằng $16$, tại $(4;\\ 2)$.","checks":[{"expr":"3*4+2*(6-4)","expect":"16"}],"why":"Bốn đỉnh là $(0;\\ 0)$, $(4;\\ 0)$, $(4;\\ 2)$, $(0;\\ 6)$ cho $F$ lần lượt bằng $0$, $12$, $16$, $12$. Giá trị lớn nhất nằm ở một đỉnh của miền, và đó là $16$."},
      ] },
    ]),
    chuong("ham-bac-hai", "Hàm số bậc hai", [
      { ...lesson("do-thi"), drills: [
        { ...lesson("do-thi").drills[0]!, why: "Đỉnh nằm chính giữa hai nghiệm, mà hai nghiệm là một và năm." },
        lesson("do-thi").drills[1]!,
        { ...lesson("do-thi").drills[2]!, checks: [
        { ...lesson("do-thi").drills[2]!.checks[0]!, expr: "diff(-2*x**2+x, x, 2)/2" },
      ] },
      {"prompt":"Cho hàm số $y=x^2-4x+3$. Xét tính đúng sai của từng ý.","answer":"Ý a đúng, ý b sai, ý c đúng, ý d sai.","checks":[{"expr":"solve(diff(x**2-4*x+3, x), x)[0]","expect":"2"},{"expr":"2**2-4*2+3","expect":"-1"}],"why":"Đỉnh có hoành độ $\\frac{4}{2}=2$ và tung độ $-1$, nên trục đối xứng là $x=2$ chứ không phải $x=-2$. Phương trình $x^2-4x+3=0$ có nghiệm $1$ và $3$, và hàm số nghịch biến trên $(-\\infty;\\ 2)$ vì bề lõm hướng lên.","ask":{"kind":"truefalse","statements":["Đỉnh của parabol là $I(2;\\ -1)$.","Trục đối xứng của parabol là đường $x=-2$.","Đồ thị cắt trục hoành tại $(1;\\ 0)$ và $(3;\\ 0)$.","Hàm số đồng biến trên khoảng $(-\\infty;\\ 2)$."],"truth":[true,false,true,false]}},
      ] },
      { ...lesson("dau-tam-thuc"), drills: [...lesson("dau-tam-thuc").drills, {"prompt": "Lan viết $x^2-4>0\\iff x>2$. Lỗi sai nằm ở đâu?", "answer": "Thiếu trường hợp $x<-2$, vì $x=-3$ cũng cho $x^2-4>0$.", "checks": [{"expr": "(-3)**2-4", "expect": "5"}], "why": "Với $x=-3$ ta có $(-3)^2-4=5>0$, nên tập nghiệm là $x<-2$ hoặc $x>2$.", "ask": {"kind": "choice", "options": ["Thiếu trường hợp $x<-2$, vì $x=-3$ cũng cho $x^2-4>0$.", "Phải là $x>4$.", "Không có lỗi, vì $x=-3$ không thỏa bất phương trình."], "correct": 0}}] },
      lesson("bpt-bac-hai"),
      lesson("quy-ve-bac-hai"),
    ]),
    chuong("luong-giac", "Hệ thức lượng trong tam giác", [
      lesson("gtlg"),
      lesson("dinh-li-sin"),
      lesson("giai-tam-giac"),
    ]),
    chuong("vecto", "Vectơ", [
      lesson("tong-hieu"),
      lesson("tich-vh"),
    ]),
    chuong("toa-do", "Phương pháp tọa độ trong mặt phẳng", [
      lesson("duong-thang"),
      lesson("duong-tron"),
    ]),
    chuong("to-hop", "Đại số tổ hợp", [
      lesson("quy-tac"),
      { ...lesson("hoan-vi"), drills: [{"prompt": "Số mật khẩu $3$ chữ số khác nhau lập từ năm chữ số $1;\\ 2;\\ 3;\\ 4;\\ 5$ bằng bao nhiêu?", "answer": "Có $60$ mật khẩu.", "checks": [{"expr": "5*4*3", "expect": "60"}], "why": "Hoán vị xếp đủ và có thứ tự. Chỉnh hợp chọn một phần và vẫn kể thứ tự."}, {"prompt": "Chọn lần lượt trưởng và phó từ $5$ bạn. Có bao nhiêu cách?", "answer": "Có $20$ cách.", "checks": [{"expr": "5*4", "expect": "20"}], "why": "Hai chức vụ khác nhau nên kể thứ tự. Chọn trưởng trước rồi chọn phó trong số bạn còn lại."}, {"prompt": "Tính $3!$.", "answer": "Hoán vị bằng $6$.", "checks": [{"expr": "factorial(3)", "expect": "6"}], "why": "Ba phần tử khác nhau có $3\\cdot 2\\cdot 1$ cách xếp đủ."}, {"prompt": "Nam tính số cách xếp $4$ bạn thành một hàng là $4^2=16$. Lỗi sai nằm ở đâu?", "answer": "Phải là hoán vị: $4!=24$.", "checks": [{"expr": "factorial(4)", "expect": "24"}], "why": "Mỗi bạn chỉ đứng một vị trí nên số cách là $4\\cdot3\\cdot2\\cdot1=24$.", "hints": ["Nếu một bạn đã đứng đầu hàng, những ai còn có thể đứng ở vị trí thứ hai?", "Thử vẽ các ô cho từng vị trí và ghi số lựa chọn còn lại vào mỗi ô."], "ask": {"kind": "choice", "options": ["Phải là $4+4=8$.", "Phải là hoán vị: $4!=24$.", "Không có lỗi, vì mỗi vị trí có $4$ lựa chọn."], "correct": 1}}] },
      lesson("to-hop-bai"),
      lesson("nhi-thuc"),
    ]),
    chuong("thong-ke", "Thống kê", [
      lesson("sai-so"),
      { ...lesson("trung-vi"), examples: [
        { ...lesson("trung-vi").examples[0]!, prompt: "Dãy đã xếp $1;\\ 3;\\ 5;\\ 7;\\ 9;\\ 11$. Tìm trung vị, tứ phân vị thứ nhất và tứ phân vị thứ ba.", steps: [
        lesson("trung-vi").examples[0]!.steps[0]!,
        { ...lesson("trung-vi").examples[0]!.steps[1]!, claim: "Nửa dưới $1;\\ 3;\\ 5$ có số giữa $3$. Nửa trên $7;\\ 9;\\ 11$ có số giữa $9$." },
      ] },
      ], drills: [
        { ...lesson("trung-vi").drills[0]!, prompt: "Dãy $2;\\ 4;\\ 4;\\ 6$ có mốt bằng bao nhiêu?" },
        { ...lesson("trung-vi").drills[1]!, prompt: "Dãy đã xếp $1;\\ 2;\\ 3;\\ 4$. Trung vị bằng bao nhiêu?" },
        { ...lesson("trung-vi").drills[2]!, prompt: "Với dãy $1;\\ 3;\\ 5;\\ 7;\\ 9;\\ 11$, tứ phân vị thứ nhất bằng bao nhiêu?", why: "Nửa dưới gồm ba số $1;\\ 3;\\ 5$. Số giữa của nửa này là tứ phân vị thứ nhất." },
        {"prompt":"Mẫu số liệu đã xếp $4;\\ 6;\\ 7;\\ 9;\\ 12;\\ 15;\\ 21;\\ 30$. Tính khoảng tứ phân vị $\\Delta_Q$.","answer":"Khoảng tứ phân vị bằng $\\frac{23}{2}$.","checks":[{"expr":"(15+21)/2-(6+7)/2","expect":"23/2"}],"why":"Nửa dưới $4;\\ 6;\\ 7;\\ 9$ có $Q_1=\\frac{6+7}{2}=6{,}5$. Nửa trên $12;\\ 15;\\ 21;\\ 30$ có $Q_3=\\frac{15+21}{2}=18$, nên $\\Delta_Q=18-6{,}5=11{,}5$."},
      ] },
      { ...lesson("phuong-sai"), examples: [
        { ...lesson("phuong-sai").examples[0]!, prompt: "Với dãy điểm $2;\\ 4;\\ 4;\\ 6;\\ 9$, tính khoảng biến thiên và phương sai.", steps: [
        lesson("phuong-sai").examples[0]!.steps[0]!,
        { ...lesson("phuong-sai").examples[0]!.steps[1]!, why: "Các độ lệch so với trung bình là $-3;\\ -1;\\ -1;\\ 1;\\ 4$. Chia tổng bình phương cho số phần tử." },
      ] },
      ], drills: [
        lesson("phuong-sai").drills[0]!,
        { ...lesson("phuong-sai").drills[1]!, prompt: "Dãy $1;\\ 2;\\ 3$ có phương sai bằng bao nhiêu?" },
        { ...lesson("phuong-sai").drills[2]!, prompt: "Dãy $4;\\ 7;\\ 10$ có khoảng biến thiên bằng bao nhiêu?" },
        {"prompt":"Một mẫu số liệu có số trung bình bằng $5$ và trung bình của các bình phương số liệu bằng $29$. Độ lệch chuẩn của mẫu bằng bao nhiêu?","answer":"Độ lệch chuẩn bằng $2$.","checks":[{"expr":"sqrt(29-5**2)","expect":"2"}],"why":"Phương sai bằng trung bình bình phương trừ bình phương trung bình: $29-5^2=4$. Độ lệch chuẩn là căn bậc hai của $4$, tức $2$."},
      ] },
    ]),
    chuong("xs", "Xác suất", [
      { ...lesson("liet-ke"), drills: [
        lesson("liet-ke").drills[0]!,
        lesson("liet-ke").drills[1]!,
        { ...lesson("liet-ke").drills[2]!, why: "Sáu mặt đồng khả năng, ba mặt chẵn. Liệt kê mặt chẵn là $2;\\ 4;\\ 6$." },
        {"prompt":"Chọn ngẫu nhiên hai số khác nhau từ tập $\\{1;\\ 2;\\ 3;\\ 4;\\ 5\\}$. Xác suất để tổng hai số là số chẵn bằng bao nhiêu?","answer":"Xác suất bằng $\\frac{2}{5}$.","checks":[{"expr":"(binomial(3,2)+binomial(2,2))/binomial(5,2)","expect":"2/5"}],"why":"Có $C_5^2=10$ cặp. Tổng chẵn khi hai số cùng lẻ ($C_3^2=3$ cặp) hoặc cùng chẵn ($C_2^2=1$ cặp), tức $4$ cặp, nên xác suất là $\\frac{4}{10}=\\frac25$."},
      ] },
      lesson("bien-co-doi"),
    ]),
  ],
};

/** Chương bổ sung xen vào cạnh chương cùng mạch. */
const fullBook: GradeBook = withPed(moveLessonToStart(extendBook(source, {
  ...lop10Base,
  chapters: lop10Base.chapters.flatMap((chapter) => {
    if (chapter.id === "ham-bac-hai") return [lop10HamSo, { ...chapter, lessons: [...chapter.lessons, bptThamSo, vdcBacHai10] }, lop10UngDung];
    if (chapter.id === "luong-giac") return [{ ...chapter, lessons: [...chapter.lessons.flatMap((l) => (l.id === "giai-tam-giac" ? [dinhLiCosin, l] : [l])), dienTichHeron] }];
    if (chapter.id === "xs") return [{ ...chapter, lessons: [...chapter.lessons, vdcXs10] }];
    if (chapter.id === "vecto") return [{ ...chapter, lessons: [quyTacVectoMp, ...chapter.lessons] }, lop10ToaDoVt];
    if (chapter.id === "toa-do") {
      const duongThang = { ...chapter, title: "Đường thẳng trong mặt phẳng", lessons: baiCua(chapter, "duong-thang") };
      const duongTron = { ...lop10DuongTronNC, title: "Đường tròn trong mặt phẳng", lessons: [...baiCua(chapter, "duong-tron"), ...lop10DuongTronNC.lessons, duongTronBaDiem] };
      return [gop(duongThang, null, lop10DuongThangNC), duongTron, { ...lop10ConicNC, lessons: [...lop10ConicNC.lessons, ungDungConic] }];
    }
    if (chapter.id === "thong-ke") return [gop({ ...chapter, lessons: chapter.lessons.flatMap((l) => (l.id === "sai-so" ? [l, soGanDungQuyTron] : [l])) }, null, lop10ThongKeNC)];
    if (chapter.id === "menh-de") return [{ ...chapter, lessons: [...chapter.lessons, menhDeLuongTu] }];
    return [chapter];
  }),
}), "ba-conic", "conic-nc"));

export const lop10 = arrangeChapters(fullBook, [
  ["menh-de", "Mệnh đề và tập hợp", "Propositions and sets", ["menh-de-bai", "phep-tap", "menh-de-luong-tu"]],
  ["bpt-hai-an", "Bất phương trình và hệ bất phương trình bậc nhất hai ẩn", "Linear inequalities and systems in two variables", ["bpt-hai", "he-bpt"]],
  ["ham-so-10", "Hàm số và các tính chất", "Functions and their properties", ["tap-xac-dinh", "chan-le", "tinh-tien-do-thi", "don-dieu-bac-hai"]],
  ["ham-bac-hai", "Hàm số bậc hai", "Quadratic functions", ["do-thi", "dau-tam-thuc", "bpt-bac-hai", "quy-ve-bac-hai"]],
  ["bac-hai-nc", "Bậc hai có tham số và ứng dụng", "Quadratics with a parameter, and applications", ["bpt-tham-so", "vdc-bac-hai-10", "doanh-thu-b2", "quy-dao-b2"]],
  ["luong-giac", "Hệ thức lượng trong tam giác", "Trigonometry in triangles", ["gtlg", "dinh-li-sin", "giai-tam-giac"]],
  ["tam-giac-nc", "Định lí côsin và diện tích tam giác", "The cosine rule and the area of a triangle", ["dinh-li-cosin", "dien-tich-heron"]],
  ["vecto", "Vectơ", "Vectors", ["quy-tac-vecto-mp", "tong-hieu", "tich-vh", "hoc-may-tiep-10"]],
  ["vt-toa-do-10", "Tọa độ của vectơ trong mặt phẳng", "Coordinates of vectors in the plane", ["toa-do-vt", "trung-diem-trong-tam", "goc-hai-vt", "dk-song-song-vuong"]],
  ["toa-do", "Phương pháp tọa độ trong mặt phẳng", "Coordinate geometry in the plane", ["duong-thang", "duong-tron", "ba-conic"]],
  ["duong-thang-nc", "Vị trí, góc và khoảng cách của đường thẳng", "Position, angle and distance of lines", ["vi-tri-hai-dt", "goc-hai-dt", "kc-hai-song-song", "lap-pt-dt"]],
  ["duong-tron-nc", "Đường tròn, tiếp tuyến và hai đường tròn", "Circles, tangents and two circles", ["vtt-dt-tron", "tiep-tuyen-tron", "hai-duong-tron", "duong-tron-3-diem"]],
  ["conic-nc", "Elip, hypebol và parabol: tiêu điểm và tâm sai", "Ellipse, hyperbola and parabola: foci and eccentricity", ["elip-tieu-diem", "hypebol-tieu-diem", "parabol-chuan"]],
  ["conic-ud", "Lập phương trình cônic và ứng dụng", "Writing conic equations, and applications", ["lap-pt-conic", "ung-dung-conic"]],
  ["to-hop", "Đại số tổ hợp", "Combinatorics", ["quy-tac", "hoan-vi", "to-hop-bai", "nhi-thuc"]],
  ["hinh-khoi-10", "Hình khối trong không gian", "Solids in space", ["hinh-hop-10", "da-dien-10"]],
  ["thong-ke", "Thống kê", "Statistics", ["sai-so", "trung-vi", "phuong-sai", "hoc-may-10"]],
  ["thong-ke-nc", "Số gần đúng, số trung bình và giá trị ngoại lệ", "Approximations, averages and outliers", ["so-gan-dung-quy-tron", "so-trung-binh", "so-ngoai-le"]],
  ["xs", "Xác suất", "Probability", ["liet-ke", "bien-co-doi", "vdc-xs-10"]],
]);
