/**
 * Bài bổ sung lớp 1, 2, 4, 5 (đợt tháng 12/2026): mỗi bài có tóm tắt kiến thức bằng ví dụ đời thường,
 * hai ví dụ giải đủ bước và năm bài tự luyện từ dễ đến nâng cao. Phần "vì sao" và "lỗi hay gặp" nằm ở
 * explainMoi.ts. Đáp số kiểm bằng sympy qua scripts/grade.test.ts.
 */
import type { GradeAsk, GradeBook, GradeCheck, GradeDrill, GradeExample, GradeLesson } from "./types.ts";

const R = String.raw;

export const n = (value: number): GradeAsk => ({ kind: "number", value, tolerance: 0.001 });
export const c = (options: string[], correct: number): GradeAsk => ({ kind: "choice", options, correct });
export const t = (statements: string[], truth: boolean[]): GradeAsk => ({ kind: "truefalse", statements, truth });
export const k = (expr: string, expect: string): GradeCheck => ({ expr, expect });

export function d(prompt: string, answer: string, why: string, checks: GradeCheck[], stars: number, ask?: GradeAsk): GradeDrill {
  return { prompt, answer, why, checks, stars, ...(ask ? { ask } : {}) };
}

export function v(prompt: string, steps: [string, string][], ket: string, checks: GradeCheck[]): GradeExample {
  return { prompt, steps: steps.map(([claim, why]) => ({ claim, why })), ket, checks };
}

// ---------- Lớp 1 ----------

export const thuTu10: GradeLesson = {
  id: "thu-tu-10",
  title: "Số liền trước, số liền sau trong phạm vi 10",
  titleEn: "The number just before and just after, up to 10",
  summary: R`Khi đếm $1$, $2$, $3$, … thì mỗi số đứng ngay sau số nhỏ hơn nó một đơn vị. Số liền sau là số đếm tiếp theo, tức là thêm $1$. Số liền trước là số đếm ngay trước đó, tức là bớt $1$. Giống như xếp hàng vào lớp: bạn đứng ngay sau lưng là bạn liền sau, bạn đứng ngay trước mặt là bạn liền trước.`,
  examples: [
    v("Tìm số liền sau của số $6$ và số liền trước của số $6$.", [
      ["Số liền sau của $6$ là $6+1=7$.", "Đếm tiếp sau sáu là bảy, nghĩa là thêm một đơn vị."],
      ["Số liền trước của $6$ là $6-1=5$.", "Đếm ngay trước sáu là năm, nghĩa là bớt một đơn vị."],
    ], "Số liền sau của $6$ là $7$, số liền trước của $6$ là $5$.", [k("6+1", "7"), k("6-1", "5")]),
    v("Số nào đứng giữa số $8$ và số $10$?", [
      ["Đếm $8$, $9$, $10$ thì số ở giữa là $9$.", "Số đứng giữa hai số là số đếm được sau số nhỏ và trước số lớn."],
      ["Kiểm lại: $9$ là số liền sau của $8$ và là số liền trước của $10$.", "Một số ở giữa phải vừa liền sau số trước vừa liền trước số sau."],
    ], "Số đứng giữa $8$ và $10$ là $9$.", [k("8+1", "9"), k("10-1", "9")]),
  ],
  drills: [
    d("Tìm số liền sau của số $4$.", "Số liền sau của $4$ là $5$.", "Thêm một đơn vị vào bốn thì được năm.", [k("4+1", "5")], 1, n(5)),
    d("Tìm số liền trước của số $9$.", "Số liền trước của $9$ là $8$.", "Bớt một đơn vị từ chín thì được tám.", [k("9-1", "8")], 1, n(8)),
    d("Hà đứng thứ $5$ trong hàng. Bạn đứng ngay sau Hà đứng thứ mấy?", "Bạn đó đứng thứ $6$.", "Người đứng ngay sau thì có số thứ tự là số liền sau, tức là thêm một.", [k("5+1", "6")], 2, n(6)),
    d("Số nào vừa là số liền sau của $2$ vừa là số liền trước của $4$?", "Đó là số $3$.", "Đếm hai, ba, bốn thì ba là số đứng giữa hai số đó.", [k("2+1", "3"), k("4-1", "3")], 2, c(["$1$", "$3$", "$5$"], 1)),
    d("Xét các ý sau về số liền trước và số liền sau:", "Ý a đúng, ý b sai, ý c đúng, ý d sai.", "Số liền sau thêm một, số liền trước bớt một, nên số liền sau của $7$ là $8$ và số liền trước của $1$ là $0$.", [k("7+1", "8"), k("1-1", "0")], 3, t([
      "Số liền sau của $7$ là $8$.",
      "Số liền trước của $5$ là $6$.",
      "Số liền trước của $1$ là $0$.",
      "Số liền sau của $10$ là $9$.",
    ], [true, false, true, false])),
  ],
};

export const oTrong10: GradeLesson = {
  id: "o-trong-10",
  title: "Tìm số còn thiếu trong phép cộng, phép trừ",
  titleEn: "Finding the missing number in addition and subtraction",
  summary: R`Ô trống là một số ta chưa biết. Hãy nghĩ tới một cái hộp có vài viên bi giấu bên trong. Biết tổng và một phần thì phần còn lại tìm bằng phép trừ: $3+\square=7$ thì $\square=7-3=4$. Biết số ban đầu và số còn lại thì số đã bớt cũng tìm bằng phép trừ: $9-\square=5$ thì $\square=9-5=4$.`,
  examples: [
    v(R`Điền số vào ô trống: $3+\square=8$.`, [
      [R`Số cần tìm là phần còn thiếu để từ $3$ đủ $8$, nên $\square=8-3$.`, "Tổng gồm hai phần, biết một phần thì lấy tổng bớt phần đó."],
      [R`Ta có $8-3=5$, kiểm lại $3+5=8$.`, "Thử lại bằng phép cộng để chắc chắn ô trống điền đúng."],
    ], "Số cần điền là $5$.", [k("8-3", "5")]),
    v(R`Điền số vào ô trống: $10-\square=6$.`, [
      [R`Từ $10$ bớt đi một số còn $6$, nên số đã bớt là $10-6$.`, "Số đã bớt đi bằng số ban đầu trừ số còn lại."],
      [R`Ta có $10-6=4$, kiểm lại $10-4=6$.`, "Thử lại bằng chính phép trừ của đề để chắc chắn."],
    ], "Số cần điền là $4$.", [k("10-6", "4")]),
  ],
  drills: [
    d(R`Điền số vào ô trống: $2+\square=6$.`, "Số cần điền là $4$.", "Lấy tổng sáu bớt đi phần đã biết là hai thì còn bốn.", [k("6-2", "4")], 1, n(4)),
    d(R`Điền số vào ô trống: $\square+5=9$.`, "Số cần điền là $4$.", "Đổi chỗ hai số hạng thì tổng không đổi, nên lấy chín bớt năm.", [k("9-5", "4")], 1, n(4)),
    d(R`Điền số vào ô trống: $7-\square=3$.`, "Số cần điền là $4$.", "Số đã bớt đi bằng bảy trừ ba, vì còn lại ba.", [k("7-3", "4")], 2, n(4)),
    d("Trong hộp có mấy viên bi? Bỏ thêm $4$ viên vào hộp thì hộp có $10$ viên.", "Lúc đầu hộp có $6$ viên bi.", "Lúc đầu cộng thêm bốn thành mười, nên lúc đầu là mười bớt bốn.", [k("10-4", "6")], 2, n(6)),
    d(R`Điền số vào ô trống: $\square-2=7$.`, "Số cần điền là $9$.", "Số ban đầu bớt hai còn bảy, nên số ban đầu là bảy cộng thêm hai.", [k("7+2", "9")], 3, c(["$5$", "$9$", "$7$"], 1)),
  ],
};

export const sapXep20: GradeLesson = {
  id: "sap-xep-20",
  title: "So sánh và sắp xếp các số đến 20",
  titleEn: "Comparing and ordering numbers up to 20",
  summary: R`Các số từ $11$ đến $20$ có một chục và vài đơn vị. Muốn so sánh hai số, nhìn chữ số hàng chục trước, nếu bằng nhau thì so chữ số hàng đơn vị. Muốn sắp xếp từ bé đến lớn, chọn số bé nhất đặt đầu tiên, rồi chọn tiếp số bé nhất trong các số còn lại, giống như xếp các bạn theo chiều cao.`,
  examples: [
    v("So sánh $14$ và $17$.", [
      ["Hai số đều có $1$ chục.", "Hàng chục bằng nhau thì phải so tiếp hàng đơn vị."],
      ["Hàng đơn vị có $4<7$, nên $14<17$.", "Cùng số chục thì số nào nhiều đơn vị hơn là số lớn hơn."],
    ], "Ta có $14<17$.", [k("17-14", "3")]),
    v("Sắp xếp các số $15$, $9$, $20$, $12$ theo thứ tự từ bé đến lớn.", [
      ["Số $9$ chưa đủ một chục nên bé nhất.", "Số có một chữ số luôn bé hơn số có hai chữ số."],
      ["Trong $15$, $20$, $12$ thì $12<15<20$.", "Số $20$ có hai chục nên lớn nhất, còn $12$ và $15$ cùng một chục thì so hàng đơn vị."],
    ], "Thứ tự từ bé đến lớn là $9$, $12$, $15$, $20$.", [k("Min(15,9,20,12)", "9"), k("Max(15,9,20,12)", "20")]),
  ],
  drills: [
    d("Số nào lớn hơn: $13$ hay $18$?", "Số $18$ lớn hơn.", "Cùng một chục, tám đơn vị nhiều hơn ba đơn vị.", [k("Max(13,18)", "18")], 1, n(18)),
    d("Số nào bé nhất trong các số $16$, $11$, $19$?", "Số bé nhất là $11$.", "Ba số cùng một chục, số có ít đơn vị nhất là mười một.", [k("Min(16,11,19)", "11")], 1, n(11)),
    d("Sắp xếp $17$, $10$, $14$ từ bé đến lớn. Số đứng giữa là số nào?", "Thứ tự là $10$, $14$, $17$, số đứng giữa là $14$.", "Mười là một chục không đơn vị nên bé nhất, mười bảy nhiều đơn vị nhất nên lớn nhất.", [k("10+4", "14")], 2, n(14)),
    d("Tổ Một có $15$ bạn, tổ Hai có $12$ bạn, tổ Ba có $18$ bạn. Tổ nào đông nhất?", "Tổ Ba đông nhất với $18$ bạn.", "Cả ba số cùng một chục, mười tám có nhiều đơn vị nhất.", [k("Max(15,12,18)", "18")], 2, c(["Tổ Một", "Tổ Hai", "Tổ Ba"], 2)),
    d("Xét các ý sau:", "Ý a đúng, ý b sai, ý c sai, ý d đúng.", "So hàng chục trước rồi so hàng đơn vị, nên $19<20$ và $16>11$, còn $12$ bé hơn $21$.", [k("20-19", "1"), k("16-11", "5")], 3, t([
      "Ta có $19<20$.",
      "Ta có $16<11$.",
      "Số $21$ bé hơn số $12$.",
      "Xếp $20$, $13$, $8$ từ bé đến lớn được $8$, $13$, $20$.",
    ], [true, false, false, true])),
  ],
};

// ---------- Lớp 2 ----------

export const thanhPhanNhanChia: GradeLesson = {
  id: "thanh-phan-nhan-chia",
  title: "Thừa số, tích, số bị chia, số chia và thương",
  titleEn: "Factors, products, dividends, divisors and quotients",
  summary: R`Trong $3\times 5=15$, hai số $3$ và $5$ là thừa số, $15$ là tích. Trong $15:5=3$, số $15$ là số bị chia, $5$ là số chia, $3$ là thương. Nhân và chia là hai việc ngược nhau: có $3$ đĩa, mỗi đĩa $5$ cái bánh thì có $15$ cái; chia đều $15$ cái bánh vào $5$ đĩa thì mỗi đĩa $3$ cái.`,
  examples: [
    v(R`Trong phép tính $4\times 2=8$, thừa số và tích là những số nào?`, [
      [R`Hai số được nhân với nhau là $4$ và $2$, đó là các thừa số.`, "Thừa số là những số đứng hai bên dấu nhân."],
      [R`Kết quả $8$ là tích.`, "Tích là kết quả của phép nhân, đứng sau dấu bằng."],
    ], "Các thừa số là $4$ và $2$, tích là $8$.", [k("4*2", "8")]),
    v("Số bị chia là $20$, số chia là $5$. Tìm thương.", [
      [R`Thương là kết quả của phép chia $20:5$.`, "Thương cho biết mỗi phần được bao nhiêu khi chia đều."],
      [R`Vì $5\times 4=20$ nên $20:5=4$.`, "Dùng bảng nhân năm để tìm số nhân với năm được hai mươi."],
    ], "Thương là $4$.", [k("20/5", "4")]),
  ],
  drills: [
    d("Hai thừa số là $2$ và $7$. Tìm tích.", "Tích là $14$.", "Tích bằng hai thừa số nhân với nhau, hai nhân bảy được mười bốn.", [k("2*7", "14")], 1, n(14)),
    d("Số bị chia là $18$, số chia là $2$. Tìm thương.", "Thương là $9$.", "Hai nhân chín bằng mười tám, nên mười tám chia hai được chín.", [k("18/2", "9")], 1, n(9)),
    d(R`Trong phép tính $35:5=7$, số chia là số nào?`, "Số chia là $5$.", "Số chia đứng ngay sau dấu chia, còn mười lăm hay ba mươi lăm đứng trước là số bị chia.", [k("35/7", "5")], 2, c(["$35$", "$5$", "$7$"], 1)),
    d(R`Tích của $5$ và $3$ là $15$. Lấy tích chia cho thừa số $3$ thì được bao nhiêu?`, "Được $5$.", "Chia tích cho một thừa số thì được thừa số kia, vì nhân và chia ngược nhau.", [k("15/3", "5")], 2, n(5)),
    d("Xét các ý sau:", "Ý a đúng, ý b sai, ý c đúng, ý d sai.", "Trong $2\\times 6=12$ thì $12$ là tích, còn trong $12:2=6$ thì $6$ là thương, $12$ là số bị chia.", [k("2*6", "12"), k("12/2", "6")], 3, t([
      R`Trong $2\times 6=12$, số $12$ là tích.`,
      R`Trong $2\times 6=12$, số $6$ là tích.`,
      R`Trong $12:2=6$, số $6$ là thương.`,
      R`Trong $12:2=6$, số $2$ là số bị chia.`,
    ], [true, false, true, false])),
  ],
};

export const tuGiac2: GradeLesson = {
  id: "tu-giac-2",
  title: "Hình tứ giác",
  titleEn: "Quadrilaterals",
  summary: "Hình tứ giác là hình có $4$ cạnh và $4$ đỉnh, các cạnh là những đoạn thẳng nối liền nhau thành một vòng kín. Hình vuông và hình chữ nhật đều là hình tứ giác, nhưng cũng có những tứ giác méo, các cạnh dài ngắn khác nhau như mặt chiếc diều. Muốn tính tổng độ dài các cạnh, ta cộng độ dài của cả bốn cạnh.",
  examples: [
    v("Hình tứ giác có các cạnh dài $3$ cm, $4$ cm, $5$ cm và $2$ cm. Tính tổng độ dài các cạnh.", [
      ["Cộng độ dài bốn cạnh: $3+4+5+2$.", "Đi quanh hình một vòng thì đi qua đúng bốn cạnh, mỗi cạnh một lần."],
      ["Ta có $3+4+5+2=14$.", "Gộp lần lượt từng số để không bỏ sót cạnh nào."],
    ], "Tổng độ dài các cạnh là $14$ cm.", [k("3+4+5+2", "14")]),
    v("Có $3$ hình tứ giác. Hỏi có tất cả bao nhiêu đỉnh?", [
      ["Mỗi hình tứ giác có $4$ đỉnh.", "Tứ giác có bốn góc, mỗi góc ứng với một đỉnh."],
      [R`Ba hình có $4\times 3=12$ đỉnh.`, "Ba nhóm bằng nhau, mỗi nhóm bốn, nên dùng phép nhân."],
    ], "Có tất cả $12$ đỉnh.", [k("4*3", "12")]),
  ],
  drills: [
    d("Hình tứ giác có mấy cạnh?", "Hình tứ giác có $4$ cạnh.", "Chữ tứ nghĩa là bốn, hình tứ giác có bốn cạnh và bốn đỉnh.", [k("3+1", "4")], 1, n(4)),
    d("Tứ giác có các cạnh $5$ cm, $5$ cm, $3$ cm, $3$ cm. Tính tổng độ dài các cạnh.", "Tổng độ dài các cạnh là $16$ cm.", "Cộng cả bốn cạnh, năm cộng năm cộng ba cộng ba được mười sáu.", [k("5+5+3+3", "16")], 1, n(16)),
    d("Hình nào sau đây không phải là hình tứ giác?", "Hình tam giác không phải là hình tứ giác.", "Hình tam giác chỉ có ba cạnh, còn tứ giác phải có bốn cạnh.", [k("4-1", "3")], 2, c(["Hình vuông", "Hình tam giác", "Hình chữ nhật"], 1)),
    d("Mặt bàn hình tứ giác có tổng độ dài các cạnh là $20$ dm. Ba cạnh dài $6$ dm, $4$ dm, $6$ dm. Cạnh thứ tư dài mấy đề-xi-mét?", "Cạnh thứ tư dài $4$ dm.", "Ba cạnh đã biết dài mười sáu đề-xi-mét, lấy hai mươi bớt mười sáu thì còn bốn.", [k("20-(6+4+6)", "4")], 2, n(4)),
    d("Xét các ý sau:", "Ý a đúng, ý b đúng, ý c sai, ý d đúng.", "Hình vuông và hình chữ nhật đều có bốn cạnh nên là tứ giác, và hai tứ giác có $4+4=8$ cạnh.", [k("4+4", "8")], 3, t([
      "Hình vuông là một hình tứ giác.",
      "Hình chữ nhật là một hình tứ giác.",
      "Mọi hình tứ giác đều có bốn cạnh dài bằng nhau.",
      "Hai hình tứ giác có tất cả $8$ cạnh.",
    ], [true, true, false, true])),
  ],
};

export const tiaSo2: GradeLesson = {
  id: "tia-so-2",
  title: "Tia số, số tròn chục và số tròn trăm",
  titleEn: "Number lines, multiples of ten and hundred",
  summary: R`Tia số giống một chiếc thước kéo dài: bắt đầu từ $0$, các vạch cách đều nhau, càng sang phải số càng lớn. Số tròn chục có chữ số hàng đơn vị là $0$, như $10$, $20$, $30$. Số tròn trăm có hai chữ số tận cùng là $0$, như $100$, $200$, $300$. Trên tia số, hai vạch tròn trăm liền nhau cách nhau $100$ đơn vị.`,
  examples: [
    v("Trên tia số, các vạch ghi $40$, $50$, …, $70$. Số còn thiếu là những số nào?", [
      ["Mỗi vạch hơn vạch trước $10$ đơn vị.", "Từ bốn mươi sang năm mươi tăng một chục, nên các vạch cách nhau một chục."],
      ["Sau $50$ là $60$, sau $60$ là $70$.", "Thêm một chục vào năm mươi được sáu mươi, đúng vạch đứng trước bảy mươi."],
    ], "Số còn thiếu là $60$.", [k("50+10", "60")]),
    v("Số tròn trăm nào đứng ngay sau số $500$?", [
      ["Hai số tròn trăm liền nhau hơn kém nhau $100$.", "Số tròn trăm đếm theo từng trăm: một trăm, hai trăm, ba trăm."],
      ["Ta có $500+100=600$.", "Thêm một trăm vào năm trăm thì được sáu trăm."],
    ], "Số tròn trăm đứng ngay sau $500$ là $600$.", [k("500+100", "600")]),
  ],
  drills: [
    d("Số tròn chục liền sau số $30$ là số nào?", "Số đó là $40$.", "Các số tròn chục cách nhau mười đơn vị, ba mươi thêm mười là bốn mươi.", [k("30+10", "40")], 1, n(40)),
    d("Số tròn trăm liền trước số $800$ là số nào?", "Số đó là $700$.", "Các số tròn trăm cách nhau một trăm, tám trăm bớt một trăm là bảy trăm.", [k("800-100", "700")], 1, n(700)),
    d("Số nào sau đây là số tròn chục?", "Số $90$ là số tròn chục.", "Số tròn chục có chữ số hàng đơn vị là không, chỉ có chín mươi thỏa mãn.", [k("90/10", "9")], 2, c(["$95$", "$90$", "$59$"], 1)),
    d("Trên tia số, từ vạch $200$ đến vạch $500$ có mấy khoảng một trăm?", "Có $3$ khoảng một trăm.", "Năm trăm trừ hai trăm được ba trăm, tức là ba lần một trăm.", [k("(500-200)/100", "3")], 2, n(3)),
    d("Xét các ý sau:", "Ý a đúng, ý b sai, ý c đúng, ý d sai.", "Số tròn trăm có hai chữ số tận cùng là không, nên $300$ tròn trăm còn $310$ thì không, và tia số càng sang phải càng lớn.", [k("300/100", "3"), k("310-300", "10")], 3, t([
      "Số $300$ là số tròn trăm.",
      "Số $310$ là số tròn trăm.",
      "Trên tia số, số $70$ nằm bên phải số $60$.",
      "Mọi số tròn chục đều là số tròn trăm.",
    ], [true, false, true, false])),
  ],
};

export const khaNang2: GradeLesson = {
  id: "kha-nang-2",
  title: "Chắc chắn, có thể, không thể",
  titleEn: "Certain, possible, impossible",
  summary: "Có những việc chắc chắn xảy ra, như sau thứ Hai là thứ Ba. Có những việc có thể xảy ra hoặc không, như ngày mai trời mưa. Có những việc không thể xảy ra, như lấy được bi đỏ từ một hộp chỉ có bi xanh. Muốn biết việc nào, hãy nhìn xem trong hộp có những gì.",
  examples: [
    v("Hộp có $5$ viên bi đều màu xanh. Lấy ra $1$ viên. Việc lấy được bi xanh là chắc chắn, có thể hay không thể?", [
      ["Trong hộp chỉ có bi xanh.", "Mọi viên bi trong hộp đều cùng một màu nên lấy viên nào cũng như nhau."],
      ["Lấy viên nào cũng là bi xanh, nên việc đó chắc chắn xảy ra.", "Không có viên nào màu khác để có thể lấy được viên không xanh."],
    ], "Việc lấy được bi xanh là chắc chắn.", [k("5-5", "0")]),
    v("Túi có $2$ quả bóng đỏ và $3$ quả bóng vàng. Lấy ra $1$ quả. Việc lấy được bóng vàng là chắc chắn, có thể hay không thể?", [
      ["Trong túi có cả bóng đỏ lẫn bóng vàng, tất cả $2+3=5$ quả.", "Phải biết trong túi có những màu nào trước khi đoán."],
      ["Có thể lấy được bóng vàng, cũng có thể lấy được bóng đỏ.", "Có hai màu nên kết quả lấy ra chưa biết trước."],
    ], "Việc lấy được bóng vàng là có thể.", [k("2+3", "5")]),
  ],
  drills: [
    d("Sau ngày thứ Sáu là ngày thứ Bảy. Việc này là chắc chắn, có thể hay không thể?", "Việc này là chắc chắn.", "Các ngày trong tuần luôn nối tiếp theo một thứ tự cố định.", [k("6+1", "7")], 1, c(["Chắc chắn", "Có thể", "Không thể"], 0)),
    d("Hộp chỉ có $4$ chiếc bút chì đen. Lấy được bút chì đỏ là chắc chắn, có thể hay không thể?", "Việc này là không thể.", "Trong hộp không có chiếc bút đỏ nào nên không bao giờ lấy được.", [k("4-4", "0")], 1, c(["Chắc chắn", "Có thể", "Không thể"], 2)),
    d("Gieo một con xúc xắc có các mặt từ $1$ đến $6$ chấm. Được mặt $3$ chấm là chắc chắn, có thể hay không thể?", "Việc này là có thể.", "Mặt ba chấm có trên xúc xắc nhưng cũng có thể ra mặt khác.", [k("6-1", "5")], 2, c(["Chắc chắn", "Có thể", "Không thể"], 1)),
    d("Túi có $3$ quả táo và $4$ quả cam. Phải lấy ra ít nhất mấy quả để chắc chắn có $1$ quả cam?", "Phải lấy ra ít nhất $4$ quả.", "Lần xui nhất là lấy hết ba quả táo trước, quả thứ tư chắc chắn là cam.", [k("3+1", "4")], 3, n(4)),
    d("Hộp có $3$ viên bi đỏ và $3$ viên bi xanh. Xét các ý sau:", "Ý a sai, ý b đúng, ý c đúng, ý d sai.", "Hộp có hai màu đỏ và xanh, không có màu vàng, nên lấy được đỏ hay xanh đều chỉ là có thể.", [k("3+3", "6")], 2, t([
      "Lấy $1$ viên, chắc chắn được bi đỏ.",
      "Lấy $1$ viên, có thể được bi xanh.",
      "Lấy $1$ viên, không thể được bi vàng.",
      "Lấy $1$ viên, không thể được bi đỏ.",
    ], [false, true, true, false])),
  ],
};

// ---------- Lớp 4 ----------

export const lamTron4: GradeLesson = {
  id: "lam-tron-4",
  title: "Làm tròn số đến hàng nghìn, chục nghìn, trăm nghìn",
  titleEn: "Rounding to the nearest thousand, ten thousand and hundred thousand",
  summary: R`Làm tròn giúp nói số lớn cho gọn, như nói sân vận động có khoảng $40\,000$ người thay vì $38\,725$ người. Muốn làm tròn đến một hàng, nhìn chữ số ngay bên phải hàng đó: nhỏ hơn $5$ thì giữ nguyên chữ số hàng làm tròn, từ $5$ trở lên thì cộng thêm $1$. Các chữ số phía sau đều thay bằng $0$.`,
  examples: [
    v(R`Làm tròn số $38\,725$ đến hàng nghìn.`, [
      [R`Chữ số hàng nghìn là $8$, chữ số ngay bên phải là $7$ ở hàng trăm.`, "Chỉ cần nhìn một chữ số ngay sau hàng cần làm tròn."],
      [R`Vì $7\ge 5$ nên hàng nghìn tăng thêm $1$, được $39\,000$.`, "Chữ số đứng sau từ năm trở lên thì số đó gần mốc nghìn phía trên hơn."],
    ], R`Số $38\,725$ làm tròn đến hàng nghìn là $39\,000$.`, [k("round(38725/1000)*1000", "39000")]),
    v(R`Làm tròn số $642\,180$ đến hàng trăm nghìn.`, [
      [R`Chữ số hàng trăm nghìn là $6$, chữ số ngay bên phải là $4$.`, "Hàng chục nghìn đứng ngay sau hàng trăm nghìn nên chỉ xét chữ số này."],
      [R`Vì $4<5$ nên giữ nguyên $6$, được $600\,000$.`, "Chữ số đứng sau nhỏ hơn năm thì số đó gần mốc trăm nghìn phía dưới hơn."],
    ], R`Số $642\,180$ làm tròn đến hàng trăm nghìn là $600\,000$.`, [k("round(642180/100000)*100000", "600000")]),
  ],
  drills: [
    d(R`Làm tròn số $4\,380$ đến hàng nghìn.`, R`Kết quả là $4\,000$.`, "Chữ số hàng trăm là ba, nhỏ hơn năm, nên giữ nguyên hàng nghìn.", [k("round(4380/1000)*1000", "4000")], 1, n(4000)),
    d(R`Làm tròn số $27\,600$ đến hàng nghìn.`, R`Kết quả là $28\,000$.`, "Chữ số hàng trăm là sáu, từ năm trở lên, nên hàng nghìn tăng từ bảy lên tám.", [k("round(27600/1000)*1000", "28000")], 1, n(28000)),
    d(R`Làm tròn số $153\,900$ đến hàng chục nghìn.`, R`Kết quả là $150\,000$.`, "Chữ số hàng nghìn là ba, nhỏ hơn năm, nên giữ nguyên năm ở hàng chục nghìn.", [k("round(153900/10000)*10000", "150000")], 2, n(150000)),
    d(R`Một thành phố có $1\,258\,000$ dân. Làm tròn đến hàng trăm nghìn thì được bao nhiêu?`, R`Kết quả là $1\,300\,000$.`, "Chữ số hàng chục nghìn là năm nên hàng trăm nghìn tăng từ hai lên ba.", [k("round(1258000/100000)*100000", "1300000")], 2, n(1300000)),
    d(R`Một số khi làm tròn đến hàng nghìn được $5\,000$. Số nào sau đây có thể là số đó?`, R`Số đó có thể là $4\,612$.`, R`Làm tròn $4\,612$ thì hàng trăm là sáu nên lên $5\,000$, còn $5\,500$ lên $6\,000$ và $4\,450$ xuống $4\,000$.`, [k("round(4612/1000)*1000", "5000")], 3, c([R`$4\,450$`, R`$4\,612$`, R`$5\,500$`], 1)),
  ],
};

export const binhHanhThoi4: GradeLesson = {
  id: "binh-hanh-thoi-4",
  title: "Hình bình hành và hình thoi",
  titleEn: "Parallelograms and rhombuses",
  summary: "Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau, giống như hình chữ nhật bị đẩy nghiêng sang một bên. Hình thoi là hình bình hành đặc biệt có bốn cạnh dài bằng nhau, như mặt chiếc diều cân hay ô gạch hoa. Chu vi hình bình hành bằng hai lần tổng hai cạnh liền nhau, chu vi hình thoi bằng bốn lần một cạnh.",
  examples: [
    v("Hình bình hành có hai cạnh liền nhau dài $8$ cm và $5$ cm. Tính chu vi.", [
      [R`Các cạnh đối diện bằng nhau nên bốn cạnh là $8$, $5$, $8$, $5$ cm.`, "Hình bình hành có từng cặp cạnh đối diện dài bằng nhau."],
      [R`Chu vi là $(8+5)\times 2=26$ cm.`, "Đi một vòng thì đi qua mỗi cạnh dài và mỗi cạnh ngắn đúng hai lần."],
    ], "Chu vi hình bình hành là $26$ cm.", [k("(8+5)*2", "26")]),
    v("Một khung tranh hình thoi có chu vi $36$ cm. Mỗi cạnh dài mấy xăng-ti-mét?", [
      ["Hình thoi có bốn cạnh bằng nhau.", "Hình thoi là hình bình hành có bốn cạnh dài như nhau."],
      [R`Mỗi cạnh dài $36:4=9$ cm.`, "Chu vi chia đều cho bốn cạnh bằng nhau thì được độ dài một cạnh."],
    ], "Mỗi cạnh dài $9$ cm.", [k("36/4", "9")]),
  ],
  drills: [
    d("Hình thoi có cạnh $6$ cm. Tính chu vi.", "Chu vi là $24$ cm.", "Bốn cạnh bằng nhau, mỗi cạnh sáu xăng-ti-mét, nên chu vi là bốn lần sáu.", [k("6*4", "24")], 1, n(24)),
    d("Hình bình hành có hai cạnh liền nhau $12$ m và $7$ m. Tính chu vi.", "Chu vi là $38$ m.", "Cộng hai cạnh liền nhau được mười chín mét rồi nhân hai.", [k("(12+7)*2", "38")], 1, n(38)),
    d("Hình bình hành có chu vi $30$ dm, một cạnh dài $9$ dm. Cạnh liền kề dài mấy đề-xi-mét?", "Cạnh liền kề dài $6$ dm.", "Nửa chu vi là mười lăm, bằng tổng hai cạnh liền nhau, nên cạnh còn lại là mười lăm trừ chín.", [k("30/2-9", "6")], 2, n(6)),
    d("Hình nào sau đây chắc chắn có bốn cạnh bằng nhau?", "Hình thoi chắc chắn có bốn cạnh bằng nhau.", "Hình bình hành chỉ cần cạnh đối bằng nhau, còn hình thoi thì cả bốn cạnh bằng nhau.", [k("4*1", "4")], 2, c(["Hình bình hành", "Hình thoi", "Hình chữ nhật"], 1)),
    d("Xét các ý sau:", "Ý a đúng, ý b đúng, ý c sai, ý d đúng.", "Hình thoi là hình bình hành có bốn cạnh bằng nhau, còn hình bình hành thường thì hai cạnh liền nhau có thể khác nhau, như cạnh $5$ cm có chu vi $5\\times 4=20$ cm.", [k("5*4", "20")], 3, t([
      "Hình bình hành có hai cặp cạnh đối diện song song.",
      "Mọi hình thoi đều là hình bình hành.",
      "Mọi hình bình hành đều là hình thoi.",
      "Hình thoi cạnh $5$ cm có chu vi $20$ cm.",
    ], [true, true, false, true])),
  ],
};

export const phanSoCuaSo4: GradeLesson = {
  id: "phan-so-cua-so-4",
  title: "Tìm phân số của một số trong chi tiêu",
  titleEn: "A fraction of an amount in everyday spending",
  summary: R`Muốn tìm $\frac{2}{5}$ của $200$ nghìn đồng, chia số tiền thành $5$ phần bằng nhau rồi lấy $2$ phần: $200:5\times 2=80$ nghìn đồng. Nói gọn, ta lấy số đó nhân với phân số. Cách này giúp chia tiền tiêu vặt, tính phần đã tiêu và phần còn lại.`,
  examples: [
    v(R`Bạn An có $120$ nghìn đồng, đã tiêu $\frac{3}{4}$ số tiền. An đã tiêu bao nhiêu nghìn đồng?`, [
      [R`Một phần tư số tiền là $120:4=30$ nghìn đồng.`, "Mẫu số bốn cho biết chia số tiền thành bốn phần bằng nhau."],
      [R`Ba phần tư là $30\times 3=90$ nghìn đồng.`, "Tử số ba cho biết lấy ba phần như thế."],
    ], "An đã tiêu $90$ nghìn đồng.", [k("120*Rational(3,4)", "90")]),
    v(R`Mẹ có $300$ nghìn đồng, dành $\frac{2}{3}$ để mua thức ăn. Mẹ còn lại bao nhiêu nghìn đồng?`, [
      [R`Tiền mua thức ăn là $300:3\times 2=200$ nghìn đồng.`, "Chia ba phần bằng nhau rồi lấy hai phần để biết số tiền đã dành."],
      ["Còn lại $300-200=100$ nghìn đồng.", "Phần còn lại bằng toàn bộ số tiền bớt đi phần đã dùng."],
    ], "Mẹ còn lại $100$ nghìn đồng.", [k("300-300*Rational(2,3)", "100")]),
  ],
  drills: [
    d(R`Tìm $\frac{1}{5}$ của $45$.`, "Kết quả là $9$.", "Chia bốn mươi lăm thành năm phần bằng nhau thì mỗi phần là chín.", [k("45*Rational(1,5)", "9")], 1, n(9)),
    d(R`Tìm $\frac{3}{8}$ của $64$.`, "Kết quả là $24$.", "Một phần tám của sáu mươi tư là tám, lấy ba phần được hai mươi tư.", [k("64*Rational(3,8)", "24")], 1, n(24)),
    d(R`Một quyển sách có $150$ trang. Bình đã đọc $\frac{2}{5}$ quyển. Bình đã đọc bao nhiêu trang?`, "Bình đã đọc $60$ trang.", "Một phần năm là ba mươi trang, hai phần là sáu mươi trang.", [k("150*Rational(2,5)", "60")], 2, n(60)),
    d(R`Lan có $90$ nghìn đồng, tiêu $\frac{2}{3}$ số tiền. Lan còn lại bao nhiêu nghìn đồng?`, "Lan còn lại $30$ nghìn đồng.", "Đã tiêu hai phần ba là sáu mươi nghìn, nên còn lại một phần ba là ba mươi nghìn.", [k("90-90*Rational(2,3)", "30")], 2, n(30)),
    d(R`Lớp có $36$ bạn, $\frac{1}{4}$ số bạn đi xe buýt, $\frac{1}{3}$ số bạn đi xe đạp, còn lại đi bộ. Có bao nhiêu bạn đi bộ?`, "Có $15$ bạn đi bộ.", "Đi xe buýt chín bạn, đi xe đạp mười hai bạn, ba mươi sáu bớt hai mươi mốt còn mười lăm.", [k("36-36*Rational(1,4)-36*Rational(1,3)", "15")], 3, n(15)),
  ],
};

// ---------- Lớp 5 ----------

export const hinhGhep5: GradeLesson = {
  id: "hinh-ghep-5",
  title: "Diện tích hình ghép",
  titleEn: "Areas of composite shapes",
  summary: "Nhiều mảnh đất, căn phòng có hình chữ L hay hình chữ U, không phải hình quen thuộc. Cách làm là cắt hình đó thành những hình đã biết như hình chữ nhật, hình vuông, hình tam giác, tính diện tích từng phần rồi cộng lại. Cũng có thể vẽ thêm cho đủ một hình chữ nhật lớn rồi trừ đi phần thừa.",
  examples: [
    v("Căn phòng hình chữ L gồm một hình chữ nhật $6$ m nhân $4$ m và một hình vuông cạnh $3$ m ghép sát. Tính diện tích căn phòng.", [
      [R`Diện tích hình chữ nhật là $6\times 4=24$ m².`, "Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng."],
      [R`Diện tích hình vuông là $3\times 3=9$ m², cả phòng là $24+9=33$ m².`, "Hai phần ghép sát không chồng lên nhau nên diện tích cả hình bằng tổng hai phần."],
    ], "Diện tích căn phòng là $33$ m².", [k("6*4+3*3", "33")]),
    v("Một tấm bìa hình chữ nhật $10$ cm nhân $8$ cm bị cắt bỏ một góc hình vuông cạnh $2$ cm. Tính diện tích phần còn lại.", [
      [R`Diện tích tấm bìa ban đầu là $10\times 8=80$ cm².`, "Tính hình lớn trước khi bị cắt để có cái đem trừ."],
      [R`Phần cắt bỏ là $2\times 2=4$ cm², còn lại $80-4=76$ cm².`, "Bớt phần bị cắt khỏi diện tích ban đầu thì được phần còn lại."],
    ], "Diện tích phần còn lại là $76$ cm².", [k("10*8-2*2", "76")]),
  ],
  drills: [
    d("Hình gồm hai hình chữ nhật $5$ cm nhân $2$ cm và $3$ cm nhân $4$ cm ghép sát. Tính diện tích.", "Diện tích là $22$ cm².", "Hai phần có diện tích mười và mười hai, cộng lại được hai mươi hai.", [k("5*2+3*4", "22")], 1, n(22)),
    d("Sân hình vuông cạnh $9$ m có một bồn hoa hình vuông cạnh $3$ m ở giữa. Tính diện tích phần sân lát gạch.", "Diện tích lát gạch là $72$ m².", "Cả sân tám mươi mốt mét vuông, bớt bồn hoa chín mét vuông còn bảy mươi hai.", [k("9*9-3*3", "72")], 1, n(72)),
    d("Mảnh đất gồm một hình chữ nhật $12$ m nhân $8$ m và một hình tam giác có đáy $8$ m, chiều cao $5$ m ghép ở một đầu. Tính diện tích.", "Diện tích là $116$ m².", "Hình chữ nhật chín mươi sáu, tam giác bằng tám nhân năm chia hai là hai mươi, cộng lại một trăm mười sáu.", [k("12*8+8*5/2", "116")], 2, n(116)),
    d(R`Bức tường hình chữ nhật dài $5$ m, cao $3$ m có một cửa sổ $1{,}5$ m nhân $1$ m. Diện tích cần sơn là bao nhiêu mét vuông?`, R`Diện tích cần sơn là $13{,}5$ m².`, "Bức tường mười lăm mét vuông, cửa sổ một phẩy năm mét vuông không sơn nên bớt đi.", [k("5*3-Rational(3,2)*1", "27/2")], 2, n(13.5)),
    d("Hình chữ U được tạo từ một hình chữ nhật $8$ cm nhân $6$ cm, cắt bỏ một hình chữ nhật $4$ cm nhân $4$ cm ở giữa cạnh trên. Tính diện tích hình chữ U.", "Diện tích là $32$ cm².", "Hình lớn bốn mươi tám xăng-ti-mét vuông, phần khoét mười sáu xăng-ti-mét vuông, còn ba mươi hai.", [k("8*6-4*4", "32")], 3, c(["$48$ cm²", "$32$ cm²", "$64$ cm²"], 1)),
  ],
};

export const donViTheTich5: GradeLesson = {
  id: "don-vi-the-tich-5",
  title: "Xăng-ti-mét khối, đề-xi-mét khối và mét khối",
  titleEn: "Cubic centimetres, cubic decimetres and cubic metres",
  summary: R`Xăng-ti-mét khối là thể tích của một khối lập phương cạnh $1$ cm, cỡ một viên xúc xắc nhỏ. Một khối lập phương cạnh $1$ dm xếp vừa $10\times 10\times 10=1000$ khối nhỏ như thế, nên $1$ dm³ $=1000$ cm³, và $1$ dm³ đúng bằng $1$ lít nước. Tương tự $1$ m³ $=1000$ dm³, cỡ một bể nước lớn.`,
  examples: [
    v("Đổi $3$ dm³ ra xăng-ti-mét khối.", [
      [R`Mỗi đề-xi-mét khối bằng $1000$ xăng-ti-mét khối.`, "Cạnh một đề-xi-mét gồm mười xăng-ti-mét, nên xếp được mười tầng, mỗi tầng một trăm khối nhỏ."],
      [R`Ba đề-xi-mét khối bằng $3\times 1000=3000$ cm³.`, "Đổi từ đơn vị lớn sang đơn vị bé liền sau thì nhân với một nghìn."],
    ], R`Ta có $3$ dm³ $=3000$ cm³.`, [k("3*1000", "3000")]),
    v(R`Bể nước có thể tích $2$ m³. Bể chứa được bao nhiêu lít nước?`, [
      [R`Ta có $2$ m³ $=2000$ dm³.`, "Một mét khối bằng một nghìn đề-xi-mét khối."],
      [R`Vì $1$ dm³ $=1$ lít nên bể chứa $2000$ lít.`, "Một đề-xi-mét khối nước đúng bằng một lít nước."],
    ], "Bể chứa được $2000$ lít nước.", [k("2*1000", "2000")]),
  ],
  drills: [
    d("Đổi $5$ dm³ ra xăng-ti-mét khối.", R`Ta có $5$ dm³ $=5000$ cm³.`, "Mỗi đề-xi-mét khối bằng một nghìn xăng-ti-mét khối.", [k("5*1000", "5000")], 1, n(5000)),
    d("Đổi $4000$ dm³ ra mét khối.", R`Ta có $4000$ dm³ $=4$ m³.`, "Một nghìn đề-xi-mét khối gộp lại thành một mét khối, nên chia cho một nghìn.", [k("4000/1000", "4")], 1, n(4)),
    d(R`Đổi $2{,}5$ dm³ ra xăng-ti-mét khối.`, R`Ta có $2{,}5$ dm³ $=2500$ cm³.`, "Nhân với một nghìn thì dấu phẩy dời sang phải ba chữ số.", [k("Rational(5,2)*1000", "2500")], 2, n(2500)),
    d("Một hộp sữa có thể tích $1000$ cm³. Hộp sữa đó chứa mấy lít?", "Hộp sữa chứa $1$ lít.", "Một nghìn xăng-ti-mét khối là một đề-xi-mét khối, đúng bằng một lít.", [k("1000/1000", "1")], 2, n(1)),
    d("Bể cá hình hộp chữ nhật dài $5$ dm, rộng $3$ dm, cao $4$ dm. Bể chứa đầy được bao nhiêu lít nước?", "Bể chứa được $60$ lít nước.", "Thể tích là năm nhân ba nhân bốn bằng sáu mươi đề-xi-mét khối, tức là sáu mươi lít.", [k("5*3*4", "60")], 3, n(60)),
  ],
};

export const nhanChiaThoiGian5: GradeLesson = {
  id: "nhan-chia-thoi-gian-5",
  title: "Nhân, chia số đo thời gian",
  titleEn: "Multiplying and dividing time measurements",
  summary: "Nhân số đo thời gian thì nhân riêng giờ, riêng phút, rồi đổi phút dư ra giờ, vì $60$ phút bằng $1$ giờ. Chia số đo thời gian thì chia giờ trước, giờ còn dư đổi ra phút rồi cộng vào phút để chia tiếp. Ví dụ mỗi buổi học dài $1$ giờ $30$ phút thì ba buổi dài $4$ giờ $30$ phút.",
  examples: [
    v(R`Tính $2$ giờ $25$ phút $\times 3$.`, [
      [R`Nhân riêng: $2\times 3=6$ giờ và $25\times 3=75$ phút.`, "Giờ nhân với giờ, phút nhân với phút, không trộn hai đơn vị khác nhau."],
      [R`Đổi $75$ phút $=1$ giờ $15$ phút, được $7$ giờ $15$ phút.`, "Sáu mươi phút gộp thành một giờ nên phút không được vượt quá năm mươi chín."],
    ], R`Kết quả là $7$ giờ $15$ phút.`, [k("(2*60+25)*3", "435"), k("7*60+15", "435")]),
    v(R`Tính $5$ giờ $20$ phút $:4$.`, [
      [R`Chia giờ: $5:4$ được $1$ giờ, dư $1$ giờ.`, "Chia từ đơn vị lớn trước, phần dư chuyển xuống đơn vị bé."],
      [R`Đổi $1$ giờ dư $=60$ phút, cộng $20$ phút được $80$ phút, $80:4=20$ phút.`, "Phút dư sau khi đổi phải cộng vào số phút sẵn có rồi mới chia."],
    ], R`Kết quả là $1$ giờ $20$ phút.`, [k("(5*60+20)/4", "80")]),
  ],
  drills: [
    d(R`Tính $1$ giờ $15$ phút $\times 2$. Viết kết quả bằng phút.`, R`Kết quả là $2$ giờ $30$ phút, tức là $150$ phút.`, "Một giờ nhân hai là hai giờ, mười lăm phút nhân hai là ba mươi phút.", [k("(60+15)*2", "150")], 1, n(150)),
    d(R`Tính $6$ giờ $30$ phút $:3$. Viết kết quả bằng phút.`, "Kết quả là $130$ phút.", "Sáu giờ ba mươi phút là ba trăm chín mươi phút, chia ba được một trăm ba mươi phút.", [k("(6*60+30)/3", "130")], 1, n(130)),
    d(R`Mỗi tiết học dài $40$ phút. Bốn tiết học dài bao nhiêu phút? Viết dạng giờ và phút.`, R`Bốn tiết dài $160$ phút, tức là $2$ giờ $40$ phút.`, "Bốn nhân bốn mươi là một trăm sáu mươi phút, trong đó có hai lần sáu mươi phút.", [k("40*4", "160")], 2, n(160)),
    d(R`Một người làm $3$ sản phẩm hết $2$ giờ $15$ phút. Trung bình mỗi sản phẩm làm hết bao nhiêu phút?`, "Mỗi sản phẩm làm hết $45$ phút.", "Hai giờ mười lăm phút là một trăm ba mươi lăm phút, chia đều cho ba sản phẩm.", [k("(2*60+15)/3", "45")], 2, n(45)),
    d(R`Xe buýt chạy mỗi vòng hết $1$ giờ $25$ phút. Xe chạy $4$ vòng liền, bắt đầu lúc $6$ giờ sáng. Xe chạy xong lúc mấy giờ? Viết số phút tính từ $0$ giờ.`, "Xe chạy xong lúc $11$ giờ $40$ phút, tức là $700$ phút tính từ $0$ giờ.", "Bốn vòng hết năm giờ bốn mươi phút, cộng vào sáu giờ được mười một giờ bốn mươi phút.", [k("6*60+(60+25)*4", "700")], 3, n(700)),
  ],
};

// ---------- Ghép vào sách ----------


/** Thêm bài vào cuối (hoặc đầu, với "dau") một chương đã có; đổi tên chương khi có tên mới. */
export function noiBai(book: GradeBook, rows: [chapterId: string, lesson: GradeLesson, rename?: [vi: string, en: string] | null, first?: "dau"][]): GradeBook {
  let out = book;
  for (const [chapterId, lesson, rename, first] of rows) {
    if (!out.chapters.some((chapter) => chapter.id === chapterId)) throw new Error(`Lớp ${book.grade} không có chương ${chapterId}`);
    out = {
      ...out,
      chapters: out.chapters.map((chapter) => chapter.id !== chapterId ? chapter : {
        ...chapter,
        ...(rename ? { title: rename[0], titleEn: rename[1] } : {}),
        lessons: first ? [lesson, ...chapter.lessons] : [...chapter.lessons, lesson],
      }),
    };
  }
  return out;
}
