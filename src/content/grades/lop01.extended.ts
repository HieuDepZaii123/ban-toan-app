import { lop01 as source } from "./lop01.ts";
import { extendBook, lessonReader } from "./merge.ts";
import { lop1BaiToan } from "./lopExtraPrimary.ts";
import { applyNew01 } from "./lopNew01.ts";
import type { GradeBook, GradeDrill } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

const lesson = lessonReader(source);
const lop01Base: GradeBook = {
  grade: 1,
  band: "tieu-hoc",
  title: "Các số đến 10 và đến 100, phép cộng, phép trừ, hình quen thuộc.",
  chapters: [
    chuong("so-10", "Các số đến 10", [
      { ...lesson("dem-10"), summary: "Các số $1;\\ 2;\\ 3;\\ 4;\\ 5;\\ 6;\\ 7;\\ 8;\\ 9;\\ 10$ đi liền nhau. Số đứng sau lớn hơn số đứng trước đúng $1$." },
      lesson("so-sanh"),
      bai(
        "so-0",
        "Số 0 và nhóm không có gì",
        R`Số $0$ chỉ nhóm không có đồ vật nào. Số $0$ đứng trước số $1$ trên dãy đếm. Cộng thêm $0$ hay bớt đi $0$ thì số không đổi.`,
        [vd(
          R`Trên đĩa có $3$ quả táo. Bạn ăn hết cả $3$ quả. Trên đĩa còn mấy quả?`,
          [
            buoc(R`Bớt $3$ quả từ $3$ quả, viết $3-3$.`, R`Ăn đi là lấy bớt ra, nên dùng phép trừ.`),
            buoc(R`Đĩa không còn quả nào, vậy $3-3=0$.`, R`Không còn đồ vật nào thì ghi bằng số không.`),
          ],
          R`Trên đĩa còn $0$ quả táo.`,
          [{ expr: "3-3", expect: "0" }],
        )],
        [
          luyen(R`Tính $5+0$.`, R`Tổng bằng $5$.`, [{ expr: "5+0", expect: "5" }], R`Thêm không quả nào thì số quả vẫn là $5$.`),
          luyen(R`Tính $4-0$.`, R`Hiệu bằng $4$.`, [{ expr: "4-0", expect: "4" }], R`Không bớt quả nào thì vẫn còn đủ $4$ quả.`),
          luyen(R`Tính $6-6$.`, R`Hiệu bằng $0$.`, [{ expr: "6-6", expect: "0" }], R`Bớt đi hết cả $6$ thì không còn lại gì, tức là $0$.`),
        ],
        {
          whyTrue: R`Đếm số đồ vật trong một cái hộp rỗng thì không có gì để đếm, nên cần một số riêng cho trường hợp đó. Thêm một nhóm rỗng vào không làm nhóm kia nhiều lên.`,
          pitfalls: R`Cho rằng $0$ không phải là một số. Số $0$ vẫn là một số, dùng để nói rằng không có gì.`,
        },
      ),
      bai(
        "tach-gop",
        "Tách số và gộp số",
        R`Một số có thể tách thành hai số nhỏ hơn. Số $5$ tách thành $4$ và $1$, hoặc $3$ và $2$. Gộp hai phần lại thì được số ban đầu.`,
        [vd(
          R`Có $6$ viên bi chia vào hai tay. Tay trái cầm $2$ viên. Tay phải cầm mấy viên?`,
          [
            buoc(R`Số $6$ tách thành $2$ và một số nữa.`, R`Hai tay gộp lại phải đủ $6$ viên bi.`),
            buoc(R`Vì $2$ gộp với $4$ được $6$ nên tay phải cầm $4$ viên.`, R`Đếm tiếp từ $2$: ba, bốn, năm, sáu là thêm bốn viên.`),
          ],
          R`Tay phải cầm $4$ viên bi.`,
          [{ expr: "6-2", expect: "4" }],
        )],
        [
          luyen(R`Số $5$ tách thành $3$ và mấy?`, R`Tách thành $3$ và $2$.`, [{ expr: "5-3", expect: "2" }], R`Ba gộp với hai thì được năm, nên phần còn lại là hai.`),
          luyen(R`Gộp $4$ và $4$ được số mấy?`, R`Được số $8$.`, [{ expr: "4+4", expect: "8" }], R`Đếm tiếp từ $4$ thêm bốn bước là đến $8$.`),
          luyen(R`Số $10$ tách thành $7$ và mấy?`, R`Tách thành $7$ và $3$.`, [{ expr: "10-7", expect: "3" }], R`Bảy gộp với ba thì tròn mười.`),
        ],
        {
          figure: "count",
          whyTrue: R`Chia một nhóm đồ vật ra hai phần không làm mất đi vật nào. Vì thế hai phần gộp lại luôn bằng cả nhóm, và đây là gốc của cả phép cộng lẫn phép trừ.`,
          pitfalls: R`Chỉ nhớ một cách tách. Số $5$ tách được thành $4$ và $1$, cũng tách được thành $3$ và $2$.`,
        },
      ),
    ]),
    chuong("cong-tru", "Phép cộng và phép trừ trong phạm vi 10", [
      lesson("cong-10"),
      lesson("tru-10"),
    ]),
    chuong("so-100", "Các số đến 100", [
      lesson("chuc"),
      lesson("so-sanh-chuc"),
      lesson("cong-khong-nho"),
      lesson("tru-khong-nho"),
    ]),
    chuong("do-xem", "Đo độ dài, xem giờ và xem lịch", [
      lesson("hinh-quen"),
      lesson("do-cm"),
      lesson("xem-gio"),
      lesson("xem-lich"),
    ]),
  ],
};

/** Bài luyện thứ tư của từng bài, thêm vào cuối danh sách bài luyện có sẵn. */
const thuTu: Record<string, GradeDrill> = {
  "dem-10": luyen(R`Đếm ngược từ $9$: $9$, $8$, rồi đến số nào?`, R`Rồi đến số $7$.`, [{ expr: "8-1", expect: "7" }], R`Đếm ngược thì mỗi bước bớt $1$. Sau $8$ là $7$.`),
  "so-sanh": luyen(R`Lan có $6$ cái kẹo, Hoa có $9$ cái kẹo. Hoa có nhiều hơn Lan mấy cái?`, R`Hoa nhiều hơn Lan $3$ cái.`, [{ expr: "9-6", expect: "3" }], R`Lấy số lớn trừ số bé để biết hơn bao nhiêu: $9-6=3$.`),
  "so-0": luyen(R`Trong rổ có $0$ quả cam, bỏ thêm $7$ quả vào. Rổ có mấy quả cam?`, R`Rổ có $7$ quả cam.`, [{ expr: "0+7", expect: "7" }], R`Rổ chưa có quả nào, thêm $7$ quả thì có $0+7=7$ quả.`),
  "tach-gop": luyen(R`Có $3$ viên bi xanh, $2$ viên bi đỏ và $4$ viên bi vàng. Gộp lại được mấy viên bi?`, R`Được $9$ viên bi.`, [{ expr: "3+2+4", expect: "9" }], R`Gộp ba nhóm lại bằng phép cộng: $3+2=5$, rồi $5+4=9$.`),
  "cong-10": luyen(R`Tính $2+3+4$.`, R`Tổng bằng $9$.`, [{ expr: "2+3+4", expect: "9" }], R`Cộng hai số đầu: $2+3=5$. Rồi $5+4=9$.`),
  "tru-10": luyen(R`Tính $10-3-2$.`, R`Hiệu bằng $5$.`, [{ expr: "10-3-2", expect: "5" }], R`Trừ lần lượt từ trái sang phải: $10-3=7$, rồi $7-2=5$.`),
  "chuc": luyen(R`Số $40$ gồm mấy chục?`, R`Số $40$ gồm $4$ chục.`, [{ expr: "40/10", expect: "4" }], R`Mỗi chục là $10$. Bốn chục là $40$ nên số $40$ có $4$ chục.`),
  "so-sanh-chuc": luyen(R`Số $90$ hơn số $70$ bao nhiêu đơn vị?`, R`Hơn $20$ đơn vị.`, [{ expr: "90-70", expect: "20" }], R`Lấy số lớn trừ số bé: $90-70=20$. Chín chục hơn bảy chục hai chục.`),
  "hinh-quen": luyen(R`Có $3$ hình tam giác và $2$ hình tròn. Hình tam giác nhiều hơn hình tròn mấy hình?`, R`Nhiều hơn $1$ hình.`, [{ expr: "3-2", expect: "1" }], R`Lấy số hình tam giác trừ số hình tròn: $3-2=1$.`),
  "do-cm": luyen(R`Bút chì dài $12$ xentimét, cắt bớt đi $5$ xentimét. Bút còn dài bao nhiêu xentimét?`, R`Bút còn dài $7$ xentimét.`, [{ expr: "12-5", expect: "7" }], R`Cắt bớt là lấy đi, nên làm phép trừ: $12-5=7$.`),
  "xem-gio": luyen(R`Nam đến trường lúc $7$ giờ đúng và về lúc $11$ giờ đúng. Nam ở trường mấy giờ?`, R`Nam ở trường $4$ giờ.`, [{ expr: "11-7", expect: "4" }], R`Lấy giờ về trừ giờ đến: $11-7=4$.`),
  "xem-lich": luyen(R`Thứ Hai là ngày $5$. Thứ Bảy cùng tuần là ngày mấy?`, R`Thứ Bảy là ngày $10$.`, [{ expr: "5+5", expect: "10" }], R`Từ thứ Hai đến thứ Bảy qua $5$ ngày, nên $5+5=10$.`),
  "toan-them": luyen(R`Lan có $8$ cái kẹo. Lan muốn có $10$ cái. Lan cần thêm mấy cái kẹo?`, R`Lan cần thêm $2$ cái kẹo.`, [{ expr: "10-8", expect: "2" }], R`Muốn biết cần thêm bao nhiêu, lấy $10$ trừ $8$ được $2$.`),
  "toan-bot": luyen(R`Có $9$ cái kẹo. Mai ăn $2$ cái, Nam ăn $3$ cái. Còn mấy cái kẹo?`, R`Còn $4$ cái kẹo.`, [{ expr: "9-2-3", expect: "4" }], R`Hai bạn ăn đi thì bớt hai lần: $9-2=7$, rồi $7-3=4$.`),
};

function themBaiLuyen(book: GradeBook): GradeBook {
  return {
    ...book,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      lessons: chapter.lessons.map((lesson) => {
        const extra = thuTu[lesson.id];
        return extra && lesson.drills.length === 3 ? { ...lesson, drills: [...lesson.drills, extra] } : lesson;
      }),
    })),
  };
}

/** Bài luyện thứ năm của từng bài: câu đúng/sai bốn ý, thêm sau bài luyện thứ tư. */
const thuNam: Record<string, GradeDrill> = {
  "dem-10": {
    prompt: R`Bình đếm các quả táo trên bàn theo thứ tự $1$, $2$, $3$ và cứ thế tới $10$. Xét các ý sau về dãy số đếm của Bình:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Số đứng sau hơn số đứng trước đúng $1$, nên sau $6$ là $7$ và trước $4$ là $3$. Đếm ngược thì mỗi bước bớt $1$, nên sau $5$ là $4$, không phải $6$.`,
    checks: [{ expr: "6+1", expect: "7" }, { expr: "4-1", expect: "3" }, { expr: "8+1", expect: "9" }, { expr: "5-1", expect: "4" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Đếm $8$ rồi đếm thêm $1$ thì được $9$.`,
        R`Số đứng ngay trước $4$ là $5$.`,
        R`Số đứng ngay sau $6$ là $7$.`,
        R`Đếm ngược từ $5$ thì số tiếp theo là $6$.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "so-sanh": {
    prompt: R`Lan có $6$ cái kẹo, Hoa có $9$ cái kẹo và Nam có $6$ cái kẹo. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Hoa hơn Lan $9-6=3$ cái. Lan và Nam đều có $6$ cái nên bằng nhau, không ai nhiều hơn. Đầu nhọn của dấu chỉ về số bé, nên $6<9$ mới đúng, còn $6>9$ là viết ngược dấu.`,
    checks: [{ expr: "9-6", expect: "3" }, { expr: "6-6", expect: "0" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Viết $6>9$ là đúng.`,
        R`Lan và Nam có số kẹo bằng nhau.`,
        R`Hoa có nhiều kẹo hơn Lan $3$ cái.`,
        R`Lan có nhiều kẹo hơn Nam.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "so-0": {
    prompt: R`Trên đĩa có $3$ quả táo. Hà ăn hết cả $3$ quả. Xét các ý sau về đĩa táo và số $0$:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Ăn hết cả $3$ quả thì còn $3-3=0$ quả, và $0$ vẫn là một số dùng để nói không có gì. Bớt đi $0$ thì số không đổi nên $7-0=7$, nhưng $3-3$ là bớt hết nên bằng $0$, không phải $3$.`,
    checks: [{ expr: "3-3", expect: "0" }, { expr: "7-0", expect: "7" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Số $0$ không phải là một số.`,
        R`Sau khi Hà ăn, trên đĩa còn $0$ quả táo.`,
        R`Tính $3-3$ được $3$.`,
        R`Tính $7-0$ được $7$.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "tach-gop": {
    prompt: R`Mai có $5$ cái kẹo và cầm ở hai tay: tay trái cầm $2$ cái, tay phải cầm phần còn lại. Xét các ý sau về tách số và gộp số:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Tay phải cầm $5-2=3$ cái, không phải $2$ cái. Một số có nhiều cách tách: $4+1=5$ và $3+2=5$ đều đúng. Gộp $4$ và $4$ được $8$ chứ không phải $7$, còn $7+3=10$ nên tách $10$ thành $7$ và $3$ là đúng.`,
    checks: [{ expr: "4+1", expect: "5" }, { expr: "3+2", expect: "5" }, { expr: "4+4", expect: "8" }, { expr: "7+3", expect: "10" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Gộp $4$ và $4$ được $7$.`,
        R`Số $5$ tách được thành $4$ và $1$, cũng tách được thành $3$ và $2$.`,
        R`Số $10$ tách được thành $7$ và $3$.`,
        R`Tay phải của Mai cầm $2$ cái kẹo.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "cong-10": {
    prompt: R`Hà có $3$ quả cam, mẹ cho thêm $2$ quả nữa. Xét các ý sau về phép cộng:`,
    answer: R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`,
    why: R`Gộp $3$ quả và $2$ quả được $3+2=5$ quả. Khi đếm tiếp từ $3$ phải đếm đủ hai bước là $4$ rồi $5$, nên không dừng ở $4$. Phép $4+3$ bằng $7$ chứ không phải $8$, còn $6+4=10$ là đúng.`,
    checks: [{ expr: "3+2", expect: "5" }, { expr: "4+3", expect: "7" }, { expr: "6+4", expect: "10" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Tính $6+4$ được $10$.`,
        R`Tính $4+3$ được $8$.`,
        R`Với $3+2$, đếm $3$ rồi đếm tiếp $4$ thì dừng, nên $3+2=4$.`,
        R`Hà có tất cả $5$ quả cam.`,
      ],
      truth: [true, false, false, true],
    },
  },
  "tru-10": {
    prompt: R`Tuấn có $7$ viên bi, cho bạn $3$ viên. Xét các ý sau về phép trừ:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Cho bạn $3$ viên là bớt đi, nên Tuấn còn $7-3=4$ viên, không phải $10$ viên như khi cộng. Kiểm tra bằng $4+3=7$ là đúng. Tính $10-6$ phải được $4$ vì $4+6=10$, nên $6$ là sai.`,
    checks: [{ expr: "7-3", expect: "4" }, { expr: "4+3", expect: "7" }, { expr: "10-6", expect: "4" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Tính $10-6$ được $6$.`,
        R`Tuấn còn $4$ viên bi.`,
        R`Từ $7-3=4$ ta kiểm tra được $4+3=7$.`,
        R`Tuấn còn $10$ viên bi.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "chuc": {
    prompt: R`Mai bó que tính thành từng bó, mỗi bó $10$ que, gọi là một chục. Xét các ý sau về chục và đơn vị:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Số $34$ có chữ số $3$ ở hàng chục và chữ số $4$ ở hàng đơn vị, nên gồm $3$ chục và $4$ đơn vị, tức là $30+4$. Hai chục là $2\times 10=20$ và $50+7=57$ đúng; chỉ ý đổi chỗ hai chữ số của $34$ là sai.`,
    checks: [{ expr: "3*10+4", expect: "34" }, { expr: "2*10", expect: "20" }, { expr: "50+7", expect: "57" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Chữ số $3$ trong số $34$ chỉ $3$ chục, tức là $30$.`,
        R`Số $34$ gồm $4$ chục và $3$ đơn vị.`,
        R`Hai chục bằng $20$.`,
        R`Tính $50+7$ được $57$.`,
      ],
      truth: [true, false, true, true],
    },
  },
  "so-sanh-chuc": {
    prompt: R`Mai so sánh các số có hai chữ số trên những thẻ số: nhìn số chục trước, số chục bằng nhau mới nhìn số lẻ. Xét các ý sau về kết quả so sánh:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Hai số $46$ và $38$ có số chục khác nhau nên so số chục: $4$ chục nhiều hơn $3$ chục, vậy $46>38$ dù $8$ lớn hơn $6$. Hai số $61$ và $67$ cùng $6$ chục nên so số lẻ, $1<7$. Số $52$ có $5$ chục nên lớn hơn $25$.`,
    checks: [{ expr: "46-38", expect: "8" }, { expr: "67-61", expect: "6" }, { expr: "52-25", expect: "27" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`$52<25$.`,
        R`$61<67$.`,
        R`$38>46$ vì chữ số $8$ lớn hơn chữ số $6$.`,
        R`$46>38$ vì $4$ chục nhiều hơn $3$ chục.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "cong-khong-nho": {
    prompt: R`Bình tính $42+35$ bằng cách đặt tính thẳng cột: đơn vị dưới đơn vị, chục dưới chục. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Hàng đơn vị cộng $2+5=7$ và hàng chục cộng $4+3=7$ nên $42+35=77$, không phải $12$ ở hàng chục. Với $14+5$ phải đặt $5$ thẳng cột với chữ số $4$ để được $19$; đặt lệch cột sẽ cộng nhầm hàng.`,
    checks: [{ expr: "2+5", expect: "7" }, { expr: "4+3", expect: "7" }, { expr: "42+35", expect: "77" }, { expr: "14+5", expect: "19" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Khi tính $14+5$, đặt $5$ thẳng cột với chữ số $1$ vẫn ra kết quả đúng.`,
        R`Kết quả của $42+35$ là $77$.`,
        R`Hàng đơn vị cộng được $2+5=7$.`,
        R`Hàng chục cộng được $4+3=12$.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "tru-khong-nho": {
    prompt: R`Nam tính các phép trừ không mượn bằng cách đặt tính thẳng cột rồi trừ hàng đơn vị trước, hàng chục sau. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Với $57-24$ ta có $7-4=3$ ở hàng đơn vị và $5-2=3$ ở hàng chục, nên kết quả là $33$. Phép $68-35$ phải trừ cả hàng đơn vị $8-5=3$ nên bằng $33$, không phải $30$. Còn $90-40=50$ là đúng.`,
    checks: [{ expr: "7-4", expect: "3" }, { expr: "50-20", expect: "30" }, { expr: "68-35", expect: "33" }, { expr: "90-40", expect: "50" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Tính $68-35$ được $30$.`,
        R`Tính $90-40$ được $50$.`,
        R`Với $57-24$, hàng chục trừ được $5-2=7$.`,
        R`Với $57-24$, hàng đơn vị trừ được $7-4=3$.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "hinh-quen": {
    prompt: R`Bình vẽ các hình: một hình tam giác, một hình vuông và một hình tròn. Xét các ý sau về các hình đó:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Hình vuông có $4$ cạnh bằng nhau và hình tam giác có $3$ cạnh, nên hai hình có $3+4=7$ cạnh chứ không phải $8$. Xoay hình đi thì số cạnh không đổi nên tên hình không đổi. Hình tròn chỉ có đường cong, không có cạnh thẳng.`,
    checks: [{ expr: "3+4", expect: "7" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Hình tròn không có cạnh thẳng nào.`,
        R`Hình vuông có $4$ cạnh dài bằng nhau.`,
        R`Xoay hình tam giác ngược lại thì nó không còn là hình tam giác.`,
        R`Một hình tam giác và một hình vuông có tất cả $8$ cạnh.`,
      ],
      truth: [true, true, false, false],
    },
  },
  "do-cm": {
    prompt: R`Hà đặt đầu bút chì thẳng với vạch $0$ của thước và đọc được vạch $12$ ở đầu kia. Cục tẩy dài $3$ cm. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Đầu bút ở vạch $0$ và đầu kia ở vạch $12$ nên bút dài $12$ cm, hơn cục tẩy $12-3=9$ cm, không phải $12+3=15$ cm. Nếu đầu bút ở vạch $1$ thì bút chỉ dài $12-1=11$ cm.`,
    checks: [{ expr: "12-3", expect: "9" }, { expr: "12+3", expect: "15" }, { expr: "12-1", expect: "11" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Bút chì dài $12$ cm.`,
        R`Bút chì dài hơn cục tẩy $9$ cm.`,
        R`Bút chì dài hơn cục tẩy $15$ cm.`,
        R`Nếu đặt đầu bút ở vạch $1$ mà vẫn đọc vạch $12$ ở đầu kia thì bút dài $12$ cm.`,
      ],
      truth: [true, true, false, false],
    },
  },
  "xem-gio": {
    prompt: R`Nam đến trường lúc $7$ giờ đúng và về lúc $11$ giờ đúng. Kim ngắn chỉ giờ, kim dài chỉ phút. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Giờ đúng thì kim dài chỉ số $12$ và kim ngắn chỉ số của giờ, tức là $7$. Nam ở trường từ $7$ giờ đến $11$ giờ, được $11-7=4$ giờ; không cộng hai mốc giờ lại thành $18$.`,
    checks: [{ expr: "11-7", expect: "4" }, { expr: "11+7", expect: "18" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Lúc $7$ giờ đúng, kim ngắn chỉ số $12$.`,
        R`Nam ở trường $18$ giờ.`,
        R`Lúc $7$ giờ đúng, kim dài chỉ số $12$.`,
        R`Nam ở trường $4$ giờ.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "xem-lich": {
    prompt: R`Tháng $4$ có $30$ ngày. Hôm nay là ngày $12$ tháng $4$, và thứ Hai của tuần này là ngày $5$. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Một tuần có $7$ ngày nên hai tuần có $2\times 7=14$ ngày. Tháng $4$ còn $30-12=18$ ngày, không phải $30+12=42$ ngày. Từ thứ Hai ngày $5$ đến thứ Bảy là thêm $5$ ngày nên ngày $10$. Có tháng $31$ ngày, nên không phải tháng nào cũng $30$ ngày.`,
    checks: [{ expr: "2*7", expect: "14" }, { expr: "30-12", expect: "18" }, { expr: "5+5", expect: "10" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Tháng nào cũng có $30$ ngày.`,
        R`Thứ Bảy cùng tuần với thứ Hai ngày $5$ là ngày $10$.`,
        R`Hai tuần có $14$ ngày.`,
        R`Từ hôm nay đến hết tháng $4$ còn $42$ ngày.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "toan-them": {
    prompt: R`Lan có $5$ quả bóng, mẹ mua thêm $3$ quả nữa. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Mẹ mua thêm nên số bóng nhiều lên, ta cộng $5+3=8$ quả. Làm phép trừ $5-3=2$ là nhầm vì bóng không bị lấy đi.`,
    checks: [{ expr: "5+3", expect: "8" }, { expr: "5-3", expect: "2" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Muốn biết Lan có bao nhiêu quả bóng, ta làm phép trừ $5-3$.`,
        R`Lan có tất cả $8$ quả bóng.`,
        R`Lan có $2$ quả bóng.`,
        R`Đồ vật nhiều lên thì ta làm phép cộng.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "toan-bot": {
    prompt: R`Mai có $9$ cái bánh, Mai ăn $4$ cái. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Ăn đi là bớt đi nên làm phép trừ $9-4=5$, Mai còn $5$ cái. Muốn kiểm tra, cộng phần còn lại với phần đã ăn: $5+4=9$. Phép cộng $9+4=13$ là nhầm.`,
    checks: [{ expr: "9-4", expect: "5" }, { expr: "5+4", expect: "9" }, { expr: "9+4", expect: "13" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Phép tính đúng là $9+4$.`,
        R`Mai còn $13$ cái bánh.`,
        R`Mai còn $5$ cái bánh.`,
        R`Kiểm tra lại: $5+4=9$.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "doi-the": {
    prompt: R`Ở hội chợ, Hà có $9$ thẻ. Một nhãn dán đổi hết $4$ thẻ, một cái kẹp đổi hết $3$ thẻ. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Đổi nhãn dán hết $4$ thẻ nên còn $9-4=5$ thẻ. Đổi thêm kẹp hết $3$ thẻ nên còn $5-3=2$ thẻ. Hai món hết $4+3=7$ thẻ, không phải $12$ thẻ, và thẻ đã đổi quà thì không dùng lại được.`,
    checks: [{ expr: "9-4", expect: "5" }, { expr: "9-4-3", expect: "2" }, { expr: "4+3", expect: "7" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`Đổi cả một nhãn dán và một cái kẹp xong, Hà còn $2$ thẻ.`,
        R`Đổi một nhãn dán xong, Hà còn $5$ thẻ.`,
        R`Đổi cả hai món hết $12$ thẻ.`,
        R`Thẻ đã đổi nhãn dán rồi vẫn dùng để đổi thêm quà được.`,
      ],
      truth: [true, true, false, false],
    },
  },
  "gom-the": {
    prompt: R`Lan góp $2$ thẻ, An góp $4$ thẻ và Bình góp $3$ thẻ để cùng chọn quà. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Gộp cả ba bạn được $2+4+3=9$ thẻ. Lan và An góp $2+4=6$ thẻ, không phải $7$ thẻ; An và Bình góp $4+3=7$ thẻ. Khi gộp, mỗi thẻ chỉ đếm đúng một lần.`,
    checks: [{ expr: "2+4+3", expect: "9" }, { expr: "2+4", expect: "6" }, { expr: "4+3", expect: "7" }],
    stars: 2,
    ask: {
      kind: "truefalse",
      statements: [
        R`An và Bình góp được $7$ thẻ.`,
        R`Cả ba bạn góp được $9$ thẻ.`,
        R`Khi gộp thẻ, mỗi thẻ được đếm hai lần.`,
        R`Lan và An góp được $7$ thẻ.`,
      ],
      truth: [true, true, false, false],
    },
  },
};

function themBaiNam(book: GradeBook): GradeBook {
  return {
    ...book,
    chapters: book.chapters.map((chapter) => ({
      ...chapter,
      lessons: chapter.lessons.map((lesson) => {
        const extra = thuNam[lesson.id];
        return extra && lesson.drills.length === 4 ? { ...lesson, drills: [...lesson.drills, extra] } : lesson;
      }),
    })),
  };
}

/** Chương bài toán bổ sung nằm cuối sách của lớp. */
export const lop01: GradeBook = applyNew01(themBaiNam(themBaiLuyen(extendBook(source, {
  ...lop01Base,
  chapters: [...lop01Base.chapters, lop1BaiToan],
}))));
