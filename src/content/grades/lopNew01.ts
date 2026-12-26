/** Bài mới lớp 1 theo chương trình 2018: số 11–20, cộng trừ trong phạm vi 20, khối hộp, độ dài và vị trí. */
import { moveChapterAfter } from "./merge.ts";
import { sao } from "./lopNewShared.ts";
import type { GradeBook, GradeChapter } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

/** Tóm tắt viết cho trẻ nhỏ; cũng được đăng ký trong notes/kidVoice.ts. */
export const kidNew01: Record<string, string> = {
  "1/so-11-20": R`Mười que tính bó lại là một chục. Số $14$ gồm $1$ chục và $4$ que lẻ. Các số từ $11$ đến $19$ đều có $1$ chục và vài que lẻ. Số $20$ có $2$ chục và không có que lẻ.`,
  "1/cong-tru-20": R`Muốn cộng qua $10$, hãy ghép cho đủ $10$ trước. Ví dụ $8+5$: lấy $2$ của số $5$ ghép với $8$ được $10$, còn $3$, nên $8+5=10+3=13$. Muốn trừ qua $10$, hãy trừ cho về $10$ trước rồi trừ tiếp: $14-6$ bằng $14-4=10$, rồi $10-2=8$.`,
  "1/khoi-hop-lap-phuong": R`Hộp bút và viên gạch có dạng khối hộp chữ nhật. Con xúc xắc có dạng khối lập phương. Cả hai khối đều có $6$ mặt. Các mặt của khối lập phương đều là hình vuông giống hệt nhau.`,
  "1/dai-ngan": R`Muốn biết vật nào dài hơn, đặt hai vật sát nhau và cho một đầu bằng nhau. Vật nào thừa ra thì dài hơn, vật kia ngắn hơn. Đo bằng thước thì số xentimét càng lớn, vật càng dài.`,
  "1/vi-tri": R`Để nói vị trí, ta dùng các từ: trên, dưới, bên trái, bên phải. Chim đậu trên cành, cá bơi dưới nước. Khi nhìn tranh, bên trái là phía tay trái của người nhìn. Muốn biết đứng thứ mấy, đếm từ một đầu của hàng.`,
};

const so20 = chuong("so-20", "Các số đến 20 và cộng, trừ trong phạm vi 20", [
  bai("so-11-20", "Các số từ 11 đến 20", kidNew01["1/so-11-20"]!,
    [
      vd(R`Số $16$ gồm mấy chục và mấy đơn vị?`,
        [
          buoc(R`Chữ số $1$ ở hàng chục và chữ số $6$ ở hàng đơn vị.`, R`Chữ số bên trái chỉ số chục, chữ số bên phải chỉ số đơn vị.`),
          buoc(R`Vậy $16$ gồm $1$ chục và $6$ đơn vị, viết $16=10+6$.`, R`Một chục là $10$ nên $1$ chục cộng $6$ đơn vị là $10+6$.`),
        ],
        R`Số $16$ gồm $1$ chục và $6$ đơn vị.`,
        [{ expr: "10+6", expect: "16" }]),
      vd(R`Viết số gồm $1$ chục và $9$ đơn vị. Thêm $1$ vào số đó thì được số nào?`,
        [
          buoc(R`Số gồm $1$ chục và $9$ đơn vị là $10+9=19$.`, R`Một chục là $10$, cộng thêm $9$ đơn vị được $19$.`),
          buoc(R`Thêm $1$ vào $19$ được $19+1=20$.`, R`Đủ $10$ đơn vị thì bó thành $1$ chục nữa, nên có $2$ chục, tức là $20$.`),
        ],
        R`Số đó là $19$, thêm $1$ thì được $20$.`,
        [{ expr: "10+9", expect: "19" }, { expr: "19+1", expect: "20" }]),
    ],
    [
      sao(luyen(R`Số gồm $1$ chục và $7$ đơn vị là số nào?`, R`Đó là số $17$.`, [{ expr: "10+7", expect: "17" }], R`Một chục là $10$, thêm $7$ đơn vị được $10+7=17$.`), 1),
      sao(luyen(R`Số $20$ gồm mấy chục?`, R`Gồm $2$ chục.`, [{ expr: "20/10", expect: "2" }], R`Mỗi chục là $10$ và $20=10+10$ nên có hai chục.`), 1, { kind: "number", value: 2 }),
      sao(luyen(R`Đếm tiếp: $17;\ 18;\ 19;\ \dots$ Số tiếp theo là số nào?`, R`Số tiếp theo là $20$.`, [{ expr: "19+1", expect: "20" }], R`Đếm thêm một thì $19+1=20$, là số có $2$ chục.`), 2),
      sao(luyen(R`Hà có một bó $10$ que tính và $4$ que lẻ. Xét các ý sau:`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
        [{ expr: "10+4", expect: "14" }, { expr: "14+6", expect: "20" }],
        R`Một bó chục và $4$ que lẻ là $10+4=14$ que, gồm $1$ chục chứ không phải $4$ chục. Thêm $6$ que thì $14+6=20$ que, đủ $2$ chục. Số $41$ có $4$ chục nên khác số $14$.`), 3, {
        kind: "truefalse",
        statements: [
          R`Hà có $14$ que tính.`,
          R`Số $14$ có $4$ chục.`,
          R`Thêm $6$ que lẻ nữa thì Hà có đúng $2$ chục que.`,
          R`Số $41$ và số $14$ là cùng một số.`,
        ],
        truth: [true, false, true, false],
      }),
    ]),
  bai("cong-tru-20", "Cộng, trừ trong phạm vi 20", kidNew01["1/cong-tru-20"]!,
    [
      vd(R`Tính $8+5$.`,
        [
          buoc(R`Tách $5=2+3$ để ghép $2$ với $8$ cho đủ $10$.`, R`Số $8$ cần thêm $2$ nữa là đủ $10$, nên lấy $2$ từ số $5$.`),
          buoc(R`Ta có $8+5=8+2+3=10+3=13$.`, R`Mười cộng ba là mười ba, vì có $1$ chục và $3$ đơn vị.`),
        ],
        R`Vậy $8+5=13$.`,
        [{ expr: "8+2+3", expect: "13" }]),
      vd(R`Tính $15-7$.`,
        [
          buoc(R`Tách $7=5+2$ để trừ $5$ cho về $10$ trước.`, R`Mười lăm bớt $5$ là về đúng $10$, dễ trừ tiếp.`),
          buoc(R`Ta có $15-7=15-5-2=10-2=8$.`, R`Mười bớt hai còn tám, vì lấy đi $2$ từ $10$ que.`),
        ],
        R`Vậy $15-7=8$.`,
        [{ expr: "15-5-2", expect: "8" }]),
    ],
    [
      sao(luyen(R`Tính $9+4$.`, R`Kết quả là $13$.`, [{ expr: "9+1+3", expect: "13" }], R`Chín thêm $1$ là $10$, còn $3$ nữa nên được $10+3=13$.`), 1),
      sao(luyen(R`Tính $13-5$.`, R`Kết quả là $8$.`, [{ expr: "13-3-2", expect: "8" }], R`Mười ba bớt $3$ là $10$, bớt tiếp $2$ nữa còn $8$.`), 1),
      sao(luyen(R`Mai có $7$ cái kẹo. Lan cho Mai thêm $6$ cái. Mai có tất cả bao nhiêu cái kẹo?`, R`Mai có $13$ cái kẹo.`, [{ expr: "7+3+3", expect: "13" }], R`Cho thêm là cộng: $7+6$, ghép $7+3=10$ rồi cộng $3$ nữa được $13$.`), 2),
      sao(luyen(R`Bạn Bình tính $14-6$ như sau: $14-4=10$, rồi $10-4=6$. Kết quả đúng của $14-6$ là bao nhiêu?`, R`Kết quả đúng là $8$.`, [{ expr: "14-4-2", expect: "8" }], R`Phải tách $6=4+2$ nên sau khi trừ $4$ còn phải trừ $2$: $10-2=8$. Bình trừ nhầm $4$ lần nữa nên ra $6$. Dừng ở $10$ thì chưa trừ đủ.`), 3, {
        kind: "choice",
        options: [R`$8$`, R`$6$`, R`$10$`],
        correct: 0,
      }),
    ]),
]);

const hinhViTri = chuong("hinh-vi-tri-1", "Hình khối, độ dài và vị trí", [
  bai("khoi-hop-lap-phuong", "Khối hộp chữ nhật và khối lập phương", kidNew01["1/khoi-hop-lap-phuong"]!,
    [
      vd(R`Có các đồ vật: hộp bút, con xúc xắc, quả bóng. Đồ vật nào có dạng khối lập phương? Đồ vật nào có dạng khối hộp chữ nhật?`,
        [
          buoc(R`Con xúc xắc có các mặt đều là hình vuông nên có dạng khối lập phương.`, R`Khối lập phương có các mặt là những hình vuông bằng nhau.`),
          buoc(R`Hộp bút có các mặt là hình chữ nhật nên có dạng khối hộp chữ nhật. Quả bóng tròn nên không phải hai khối này.`, R`Khối hộp chữ nhật có các mặt là hình chữ nhật, còn quả bóng không có mặt phẳng.`),
        ],
        R`Con xúc xắc có dạng khối lập phương, hộp bút có dạng khối hộp chữ nhật.`,
        [{ expr: "4+2", expect: "6" }]),
      vd(R`Một hộp quà có dạng khối lập phương. Hai hộp quà như vậy có tất cả bao nhiêu mặt?`,
        [
          buoc(R`Mỗi hộp có $6$ mặt: mặt trên, mặt dưới và bốn mặt xung quanh.`, R`Đếm từng mặt: $4+2=6$ mặt.`),
          buoc(R`Hai hộp có tất cả $6+6=12$ mặt.`, R`Hai hộp giống nhau nên cộng hai lần số mặt của một hộp.`),
        ],
        R`Hai hộp quà có tất cả $12$ mặt.`,
        [{ expr: "6+6", expect: "12" }]),
    ],
    [
      sao(luyen(R`Con xúc xắc có mấy mặt?`, R`Con xúc xắc có $6$ mặt.`, [{ expr: "4+2", expect: "6" }], R`Khối lập phương có mặt trên, mặt dưới và bốn mặt xung quanh, tất cả $6$ mặt.`), 1),
      sao(luyen(R`Có $2$ hộp bút dạng khối hộp chữ nhật. Mỗi hộp có $6$ mặt. Hai hộp có tất cả bao nhiêu mặt?`, R`Có tất cả $12$ mặt.`, [{ expr: "6+6", expect: "12" }], R`Hai hộp giống nhau nên lấy $6+6=12$ mặt.`), 1),
      sao(luyen(R`Cho các đồ vật: con xúc xắc, hộp bút, quả bóng, viên gạch. Có bao nhiêu đồ vật có dạng khối lập phương hoặc khối hộp chữ nhật?`, R`Có $3$ đồ vật: xúc xắc, hộp bút và viên gạch.`, [{ expr: "1+2", expect: "3" }], R`Xúc xắc là khối lập phương, hộp bút và viên gạch là khối hộp chữ nhật, quả bóng thì không, nên có $1+2=3$ đồ vật.`), 2),
      sao(luyen(R`Xét các ý sau về khối lập phương và khối hộp chữ nhật:`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
        [{ expr: "4+2", expect: "6" }],
        R`Cả hai khối đều có $6$ mặt, không phải $4$ mặt. Mặt của khối lập phương đều là hình vuông. Quả bóng tròn nên không có dạng khối lập phương.`), 3, {
        kind: "truefalse",
        statements: [
          R`Khối lập phương có $6$ mặt.`,
          R`Khối hộp chữ nhật có $4$ mặt.`,
          R`Các mặt của khối lập phương đều là hình vuông.`,
          R`Quả bóng có dạng khối lập phương.`,
        ],
        truth: [true, false, true, false],
      }),
    ]),
  bai("dai-ngan", "Dài hơn, ngắn hơn", kidNew01["1/dai-ngan"]!,
    [
      vd(R`Bút chì dài $9$ xentimét, bút mực dài $6$ xentimét. Bút nào dài hơn? Dài hơn bao nhiêu xentimét?`,
        [
          buoc(R`Số $9$ lớn hơn số $6$ nên bút chì dài hơn bút mực.`, R`Hai vật cùng đo bằng xentimét thì số lớn hơn chỉ vật dài hơn.`),
          buoc(R`Bút chì dài hơn bút mực $9-6=3$ xentimét.`, R`Phần thừa ra của bút dài chính là hiệu hai độ dài.`),
        ],
        R`Bút chì dài hơn bút mực $3$ xentimét.`,
        [{ expr: "9-6", expect: "3" }]),
      vd(R`Dây đỏ dài $8$ xentimét. Dây xanh ngắn hơn dây đỏ $3$ xentimét. Dây xanh dài bao nhiêu xentimét?`,
        [
          buoc(R`Dây xanh ngắn hơn nên độ dài ít hơn dây đỏ $3$ xentimét.`, R`Ngắn hơn nghĩa là có độ dài ít hơn, nên ta làm phép trừ.`),
          buoc(R`Dây xanh dài $8-3=5$ xentimét.`, R`Lấy độ dài dây đỏ bớt đi phần ngắn hơn.`),
        ],
        R`Dây xanh dài $5$ xentimét.`,
        [{ expr: "8-3", expect: "5" }]),
    ],
    [
      sao(luyen(R`Thước A dài $12$ xentimét, thước B dài $7$ xentimét. Thước A dài hơn thước B bao nhiêu xentimét?`, R`Thước A dài hơn thước B $5$ xentimét.`, [{ expr: "12-7", expect: "5" }], R`Muốn biết dài hơn bao nhiêu, lấy số lớn trừ số bé: $12-7=5$.`), 1),
      sao(luyen(R`Cây bút dài $10$ xentimét. Cục tẩy ngắn hơn cây bút $6$ xentimét. Cục tẩy dài bao nhiêu xentimét?`, R`Cục tẩy dài $4$ xentimét.`, [{ expr: "10-6", expect: "4" }], R`Ngắn hơn $6$ xentimét nên lấy $10-6=4$ xentimét.`), 1),
      sao(luyen(R`Dây xanh dài $9$ xentimét. Dây đỏ dài hơn dây xanh $4$ xentimét. Dây đỏ dài bao nhiêu xentimét?`, R`Dây đỏ dài $13$ xentimét.`, [{ expr: "9+4", expect: "13" }], R`Dài hơn $4$ xentimét nên lấy $9+4=13$ xentimét.`), 2),
      sao(luyen(R`Sợi dây dài $15$ xentimét. Cắt đi một đoạn dài $6$ xentimét. Bạn Hà tính phần còn lại dài $15+6=21$ xentimét. Phần còn lại thực tế dài bao nhiêu xentimét?`, R`Phần còn lại dài $9$ xentimét.`, [{ expr: "15-6", expect: "9" }], R`Cắt đi là bớt đi, nên phải trừ: $15-6=9$. Hà đã cộng nên ra $21$ là sai, vì phần còn lại không thể dài hơn cả sợi dây.`), 3, {
        kind: "choice",
        options: [R`$9$ xentimét.`, R`$21$ xentimét.`, R`$8$ xentimét.`],
        correct: 0,
      }),
    ]),
  bai("vi-tri", "Vị trí: trên, dưới, trái, phải", kidNew01["1/vi-tri"]!,
    [
      vd(R`Trên giá sách có $5$ quyển xếp thành một hàng ngang. Quyển Toán đứng thứ $2$ tính từ bên trái. Bên phải quyển Toán có mấy quyển?`,
        [
          buoc(R`Quyển Toán đứng thứ $2$ từ trái, nên trước nó chỉ có $1$ quyển.`, R`Đếm từ bên trái: quyển thứ nhất, rồi đến quyển Toán.`),
          buoc(R`Số quyển ở bên phải là $5-2=3$ quyển.`, R`Bớt quyển ở bên trái và quyển Toán khỏi $5$ quyển thì còn các quyển bên phải.`),
        ],
        R`Bên phải quyển Toán có $3$ quyển.`,
        [{ expr: "5-1-1", expect: "3" }]),
      vd(R`Một tòa nhà có $4$ tầng. Nhà An ở tầng trên cùng. Nhà Bình ở dưới nhà An $2$ tầng. Nhà Bình ở tầng mấy?`,
        [
          buoc(R`Tầng trên cùng là tầng $4$.`, R`Tòa nhà có $4$ tầng thì tầng cao nhất được đánh số $4$.`),
          buoc(R`Dưới $2$ tầng nên là tầng $4-2=2$.`, R`Đi xuống một tầng thì số tầng giảm $1$, đi xuống hai tầng thì giảm $2$.`),
        ],
        R`Nhà Bình ở tầng $2$.`,
        [{ expr: "4-2", expect: "2" }]),
    ],
    [
      sao(luyen(R`Có $4$ bạn xếp hàng ngang. Hà đứng đầu hàng ở bên trái. Bạn đứng ngoài cùng bên phải là bạn thứ mấy tính từ bên trái?`, R`Là bạn thứ $4$.`, [{ expr: "1+3", expect: "4" }], R`Hà là bạn thứ nhất, còn $3$ bạn nữa nên bạn cuối là bạn thứ $1+3=4$.`), 1),
      sao(luyen(R`Một hàng có $6$ chiếc ghế. Ghế của Lan là chiếc thứ $4$ tính từ bên trái. Bên phải ghế của Lan có mấy chiếc ghế?`, R`Có $2$ chiếc ghế.`, [{ expr: "6-4", expect: "2" }], R`Bớt $4$ chiếc từ bên trái kể cả ghế của Lan thì còn $6-4=2$ chiếc ở bên phải.`), 1),
      sao(luyen(R`Một hàng có $7$ bạn. Nam đứng thứ $3$ tính từ bên trái, Hoa đứng thứ $3$ tính từ bên phải. Giữa Nam và Hoa có mấy bạn?`, R`Giữa hai bạn có $1$ bạn.`, [{ expr: "7-3-3", expect: "1" }], R`Bớt $3$ bạn từ bên trái và $3$ bạn từ bên phải khỏi $7$ bạn, còn $7-3-3=1$ bạn ở giữa.`), 2),
      sao(luyen(R`Tòa nhà có $5$ tầng và Mai ở tầng $3$. Xét các ý sau:`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
        [{ expr: "5-3", expect: "2" }, { expr: "3-1", expect: "2" }],
        R`Tầng có số lớn hơn thì ở trên. Trên tầng $3$ có tầng $4$ và tầng $5$, tức là $5-3=2$ tầng. Dưới tầng $3$ có tầng $1$ và tầng $2$, tức là $3-1=2$ tầng, không phải $3$ tầng.`), 3, {
        kind: "truefalse",
        statements: [
          R`Tầng $4$ nằm ở trên tầng $3$.`,
          R`Tầng $2$ nằm ở trên tầng $3$.`,
          R`Ở trên tầng $3$ có $2$ tầng.`,
          R`Ở dưới tầng $3$ có $3$ tầng.`,
        ],
        truth: [true, false, true, false],
      }),
    ]),
]);

/** Đăng ký các chương mới vào sách lớp 1, đúng thứ tự sách giáo khoa. */
export function applyNew01(book: GradeBook): GradeBook {
  const chapters: GradeChapter[] = [...book.chapters, so20, hinhViTri];
  const added: GradeBook = { ...book, chapters };
  return moveChapterAfter(moveChapterAfter(added, "so-20", "cong-tru"), "hinh-vi-tri-1", "do-xem");
}
