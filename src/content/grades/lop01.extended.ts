import { lop01 as source } from "./lop01.ts";
import { extendBook, lessonReader } from "./merge.ts";
import { lop1BaiToan } from "./lopExtraPrimary.ts";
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

/** Chương bài toán bổ sung nằm cuối sách của lớp. */
export const lop01: GradeBook = themBaiLuyen(extendBook(source, {
  ...lop01Base,
  chapters: [...lop01Base.chapters, lop1BaiToan],
}));
