import { lop10 as source } from "./lop10.ts";
import { extendBook, lessonReader } from "./merge.ts";
import type { GradeBook } from "./types.ts";
import { chuong } from "./types.ts";
import { lop10UngDung } from "./lopExtra.ts";
import { lop10HamSo, lop10ToaDoVt } from "./lop1011extra.ts";
import { lop10DuongThangNC, lop10ThongKeNC } from "./lop1011extra2.ts";
import { lop10ConicNC } from "./lop1011extra3.ts";
import { lop10DuongTronNC } from "./lop1011extra4.ts";
import { bptThamSo, dienTichHeron, duongTronBaDiem } from "./lop1011extra5.ts";
import { baiCua, gop } from "./merge.ts";
import { ungDungConic } from "./lop1011extra7.ts";
import { vdcBacHai10 } from "./lop1011extra8.ts";
import { vdcXs10 } from "./lop1011extra9.ts";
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
      ] },
    ]),
    chuong("ham-bac-hai", "Hàm số bậc hai", [
      { ...lesson("do-thi"), drills: [
        { ...lesson("do-thi").drills[0]!, why: "Đỉnh nằm chính giữa hai nghiệm, mà hai nghiệm là một và năm." },
        lesson("do-thi").drills[1]!,
        { ...lesson("do-thi").drills[2]!, checks: [
        { ...lesson("do-thi").drills[2]!.checks[0]!, expr: "diff(-2*x**2+x, x, 2)/2" },
      ] },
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
      ] },
    ]),
    chuong("xs", "Xác suất", [
      { ...lesson("liet-ke"), drills: [
        lesson("liet-ke").drills[0]!,
        lesson("liet-ke").drills[1]!,
        { ...lesson("liet-ke").drills[2]!, why: "Sáu mặt đồng khả năng, ba mặt chẵn. Liệt kê mặt chẵn là $2;\\ 4;\\ 6$." },
      ] },
      lesson("bien-co-doi"),
    ]),
  ],
};

/** Chương bổ sung xen vào cạnh chương cùng mạch. */
export const lop10: GradeBook = extendBook(source, {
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
});
