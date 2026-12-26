/** Bài mới lớp 3 theo chương trình 2018: góc vuông, hình chữ nhật, hình vuông, gấp giảm, biểu thức số, nhiệt độ. */
import { moveChapterAfter } from "./merge.ts";
import { chenBai, sao } from "./lopNewShared.ts";
import type { GradeBook } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const kidNew03: Record<string, string> = {
  "3/goc-vuong": R`Góc vuông là góc ở chỗ hai cạnh vuông vắt với nhau, như góc của tờ giấy hay góc bảng. Dùng ê ke để thử: góc nào khít với góc ê ke thì là góc vuông. Góc không khít là góc không vuông.`,
  "3/hinh-chu-nhat-vuong": R`Hình chữ nhật có $4$ góc vuông, hai cạnh dài bằng nhau và hai cạnh ngắn bằng nhau. Hình vuông có $4$ góc vuông và $4$ cạnh bằng nhau. Hình vuông là hình chữ nhật có bốn cạnh bằng nhau.`,
  "3/gap-giam": R`Gấp một số lên $3$ lần là lấy số đó nhân với $3$. Giảm một số đi $3$ lần là lấy số đó chia cho $3$. Hà có $4$ cái kẹo, Lan có số kẹo gấp $3$ lần của Hà thì Lan có $4\times3=12$ cái. Giảm $12$ đi $3$ lần thì được $12:3=4$.`,
  "3/bieu-thuc": R`Biểu thức là dãy số và dấu phép tính, như $12+6:3$. Biểu thức chỉ có cộng, trừ thì làm từ trái sang phải. Có nhân, chia thì làm nhân, chia trước, cộng, trừ sau. Có dấu ngoặc thì làm trong ngoặc trước.`,
  "3/nhiet-do": R`Nhiệt độ cho biết vật nóng hay lạnh. Ta đo nhiệt độ bằng nhiệt kế, đơn vị là độ C. Nước đá đang tan có nhiệt độ $0$ độ C, nước đang sôi có nhiệt độ $100$ độ C. Nhiệt độ càng cao thì vật càng nóng.`,
};

const gocHinh = chuong("goc-hinh-3", "Góc vuông, hình chữ nhật và hình vuông", [
  bai("goc-vuong", "Góc vuông và góc không vuông", kidNew03["3/goc-vuong"]!,
    [
      vd(R`Hình chữ nhật có $4$ góc vuông. Một hình tam giác có $1$ góc vuông. Một hình chữ nhật và một hình tam giác như thế có tất cả bao nhiêu góc vuông?`,
        [
          buoc(R`Hình chữ nhật có $4$ góc vuông và hình tam giác có $1$ góc vuông.`, R`Cả bốn góc của hình chữ nhật đều khít với góc ê ke.`),
          buoc(R`Tất cả có $4+1=5$ góc vuông.`, R`Gộp số góc vuông của hai hình lại bằng phép cộng.`),
        ],
        R`Có tất cả $5$ góc vuông.`,
        [{ expr: "4+1", expect: "5" }]),
      vd(R`Mai dùng ê ke thử $5$ góc của một bức tranh. Có $3$ góc khít với ê ke. Có bao nhiêu góc không vuông?`,
        [
          buoc(R`Góc nào khít với ê ke là góc vuông, nên có $3$ góc vuông.`, R`Góc của ê ke là góc vuông, nên khít với nó nghĩa là cũng vuông.`),
          buoc(R`Các góc còn lại là góc không vuông: $5-3=2$ góc.`, R`Mỗi góc hoặc vuông hoặc không vuông, nên lấy tổng trừ số góc vuông.`),
        ],
        R`Có $2$ góc không vuông.`,
        [{ expr: "5-3", expect: "2" }]),
    ],
    [
      sao(luyen(R`Hình chữ nhật có mấy góc vuông?`, R`Hình chữ nhật có $4$ góc vuông.`, [{ expr: "1+1+1+1", expect: "4" }], R`Bốn góc của hình chữ nhật đều khít với góc ê ke nên đều là góc vuông.`), 1),
      sao(luyen(R`Một hình có $4$ góc, trong đó $3$ góc không vuông. Hình đó có mấy góc vuông?`, R`Hình đó có $1$ góc vuông.`, [{ expr: "4-3", expect: "1" }], R`Lấy $4$ góc trừ $3$ góc không vuông thì còn $1$ góc vuông.`), 1),
      sao(luyen(R`Lớp có ba đồ vật hình chữ nhật: tờ giấy, mặt bàn và cửa sổ. Mỗi hình có $4$ góc vuông. Ba đồ vật có tất cả bao nhiêu góc vuông?`, R`Có tất cả $12$ góc vuông.`, [{ expr: "3*4", expect: "12" }], R`Ba hình giống nhau về số góc nên lấy $3\times4=12$ góc vuông.`), 2),
      sao(luyen(R`Bạn Nam thử $4$ góc của một hình bằng ê ke, thấy $1$ góc khít và $3$ góc hở ra. Nam nói hình có $3$ góc vuông. Hình đó thực sự có mấy góc vuông?`, R`Hình đó có $1$ góc vuông.`, [{ expr: "4-3", expect: "1" }], R`Chỉ góc khít với ê ke mới là góc vuông, mà chỉ có $1$ góc khít. Ba góc hở ra là góc không vuông, Nam đã đếm nhầm các góc hở.`), 3, {
        kind: "choice",
        options: [R`$1$ góc vuông.`, R`$3$ góc vuông.`, R`$4$ góc vuông.`],
        correct: 0,
      }),
    ]),
  bai("hinh-chu-nhat-vuong", "Hình chữ nhật và hình vuông", kidNew03["3/hinh-chu-nhat-vuong"]!,
    [
      vd(R`Hình chữ nhật $ABCD$ có cạnh $AB$ dài $8$ xentimét và cạnh $BC$ dài $5$ xentimét. Cạnh $CD$ dài hơn cạnh $AD$ bao nhiêu xentimét?`,
        [
          buoc(R`Hai cạnh đối bằng nhau nên $CD=AB=8$ xentimét và $AD=BC=5$ xentimét.`, R`Trong hình chữ nhật, hai cạnh đối diện luôn dài bằng nhau.`),
          buoc(R`Cạnh $CD$ dài hơn cạnh $AD$ là $8-5=3$ xentimét.`, R`Muốn biết dài hơn bao nhiêu, lấy số lớn trừ số bé.`),
        ],
        R`Cạnh $CD$ dài hơn cạnh $AD$ là $3$ xentimét.`,
        [{ expr: "8-5", expect: "3" }]),
      vd(R`Một hình vuông có cạnh dài $6$ xentimét. Ba cạnh của hình vuông dài tất cả bao nhiêu xentimét?`,
        [
          buoc(R`Hình vuông có $4$ cạnh bằng nhau, mỗi cạnh dài $6$ xentimét.`, R`Bốn cạnh bằng nhau là đặc điểm của hình vuông.`),
          buoc(R`Ba cạnh dài $6\times3=18$ xentimét.`, R`Ba cạnh bằng nhau nên lấy độ dài một cạnh nhân với $3$.`),
        ],
        R`Ba cạnh dài tất cả $18$ xentimét.`,
        [{ expr: "6*3", expect: "18" }]),
    ],
    [
      sao(luyen(R`Hình chữ nhật có chiều dài $9$ xentimét và chiều rộng $4$ xentimét. Chiều dài hơn chiều rộng bao nhiêu xentimét?`, R`Chiều dài hơn chiều rộng $5$ xentimét.`, [{ expr: "9-4", expect: "5" }], R`Muốn biết hơn bao nhiêu, lấy số lớn trừ số bé: $9-4=5$.`), 1),
      sao(luyen(R`Một hình vuông có cạnh dài $5$ xentimét. Hai cạnh kề nhau của hình vuông dài tất cả bao nhiêu xentimét?`, R`Hai cạnh dài tất cả $10$ xentimét.`, [{ expr: "5*2", expect: "10" }], R`Hai cạnh của hình vuông bằng nhau nên lấy $5\times2=10$ xentimét.`), 1),
      sao(luyen(R`Mảnh bìa hình chữ nhật có cạnh dài $12$ xentimét và cạnh ngắn $8$ xentimét. Cắt ra một hình vuông cạnh $8$ xentimét ở một đầu. Đoạn cạnh dài còn lại bao nhiêu xentimét?`, R`Đoạn còn lại dài $4$ xentimét.`, [{ expr: "12-8", expect: "4" }], R`Cắt đi hình vuông cạnh $8$ xentimét thì từ cạnh dài $12$ xentimét còn $12-8=4$ xentimét.`), 2),
      sao(luyen(R`Xét các ý sau về hình chữ nhật và hình vuông:`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
        [{ expr: "8/2", expect: "4" }],
        R`Hình vuông có $4$ cạnh bằng nhau và $4$ góc vuông. Hình chữ nhật cũng có $4$ góc vuông nhưng chỉ có các cạnh đối bằng nhau, nên không phải hình chữ nhật nào cũng có bốn cạnh bằng nhau hay là hình vuông.`), 3, {
        kind: "truefalse",
        statements: [
          R`Hình vuông có $4$ cạnh bằng nhau.`,
          R`Mọi hình chữ nhật đều có $4$ cạnh bằng nhau.`,
          R`Hình chữ nhật có $4$ góc vuông.`,
          R`Mọi hình chữ nhật đều là hình vuông.`,
        ],
        truth: [true, false, true, false],
      }),
    ]),
]);

const gapGiam = bai("gap-giam", "Gấp một số lên nhiều lần, giảm một số đi nhiều lần", kidNew03["3/gap-giam"]!,
  [
    vd(R`Bình có $6$ viên bi. Hà có số bi gấp $4$ lần số bi của Bình. Hà có bao nhiêu viên bi?`,
      [
        buoc(R`Gấp $4$ lần nghĩa là lấy số bi của Bình nhân với $4$.`, R`Gấp một số lên nhiều lần là lấy số đó nhân với số lần.`),
        buoc(R`Hà có $6\times4=24$ viên bi.`, R`Bốn lần của $6$ viên bi là $6\times4$.`),
      ],
      R`Hà có $24$ viên bi.`,
      [{ expr: "6*4", expect: "24" }]),
    vd(R`Sợi dây đỏ dài $20$ mét. Chiều dài sợi dây xanh bằng chiều dài sợi dây đỏ giảm đi $5$ lần. Sợi dây xanh dài bao nhiêu mét?`,
      [
        buoc(R`Giảm đi $5$ lần nghĩa là chia chiều dài sợi dây đỏ cho $5$.`, R`Giảm một số đi nhiều lần là lấy số đó chia cho số lần.`),
        buoc(R`Sợi dây xanh dài $20:5=4$ mét.`, R`Chia $20$ mét thành $5$ phần bằng nhau, mỗi phần là $4$ mét.`),
      ],
      R`Sợi dây xanh dài $4$ mét.`,
      [{ expr: "20/5", expect: "4" }]),
  ],
  [
    sao(luyen(R`Gấp số $7$ lên $3$ lần được số nào?`, R`Được số $21$.`, [{ expr: "7*3", expect: "21" }], R`Gấp lên $3$ lần là nhân với $3$: $7\times3=21$.`), 1),
    sao(luyen(R`Giảm số $18$ đi $3$ lần được số nào?`, R`Được số $6$.`, [{ expr: "18/3", expect: "6" }], R`Giảm đi $3$ lần là chia cho $3$: $18:3=6$.`), 1),
    sao(luyen(R`Nhà An nuôi $5$ con gà. Số vịt gấp $4$ lần số gà. Số ngan bằng số vịt giảm đi $2$ lần. Nhà An nuôi bao nhiêu con ngan?`, R`Nhà An nuôi $10$ con ngan.`, [{ expr: "5*4/2", expect: "10" }], R`Số vịt là $5\times4=20$ con, rồi số ngan là $20:2=10$ con.`), 2),
    sao(luyen(R`Bạn Hoa tính: giảm $24$ đi $4$ lần thì được $24-4=20$. Kết quả đúng là bao nhiêu?`, R`Kết quả đúng là $6$.`, [{ expr: "24/4", expect: "6" }], R`Giảm đi $4$ lần là chia cho $4$ chứ không phải trừ đi $4$: $24:4=6$. Hoa đã trừ nên ra $20$. Nhân với $4$ thì ra $96$, đó là gấp lên $4$ lần.`), 3, {
      kind: "choice",
      options: [R`$6$`, R`$20$`, R`$96$`],
      correct: 0,
    }),
  ]);

const bieuThuc = bai("bieu-thuc", "Biểu thức số và thứ tự thực hiện phép tính", kidNew03["3/bieu-thuc"]!,
  [
    vd(R`Tính giá trị của biểu thức $12+6:3$.`,
      [
        buoc(R`Biểu thức có phép chia và phép cộng, ta làm phép chia trước: $6:3=2$.`, R`Nhân, chia được làm trước cộng, trừ.`),
        buoc(R`Rồi làm phép cộng: $12+2=14$.`, R`Còn lại phép cộng thì làm sau cùng.`),
      ],
      R`Giá trị của biểu thức là $14$.`,
      [{ expr: "12+6/3", expect: "14" }]),
    vd(R`Tính giá trị của biểu thức $(12+6):3$.`,
      [
        buoc(R`Có dấu ngoặc nên làm trong ngoặc trước: $12+6=18$.`, R`Phép tính trong ngoặc luôn được làm đầu tiên.`),
        buoc(R`Rồi làm phép chia: $18:3=6$.`, R`Chia kết quả trong ngoặc cho $3$.`),
      ],
      R`Giá trị của biểu thức là $6$.`,
      [{ expr: "(12+6)/3", expect: "6" }]),
  ],
  [
    sao(luyen(R`Tính giá trị của biểu thức $20-8+5$.`, R`Giá trị là $17$.`, [{ expr: "20-8+5", expect: "17" }], R`Chỉ có cộng và trừ thì làm từ trái sang phải: $20-8=12$ rồi $12+5=17$.`), 1),
    sao(luyen(R`Tính giá trị của biểu thức $5\times4+6$.`, R`Giá trị là $26$.`, [{ expr: "5*4+6", expect: "26" }], R`Làm phép nhân trước: $5\times4=20$, rồi cộng $20+6=26$.`), 1),
    sao(luyen(R`Tính giá trị của biểu thức $36-(10+8):3$.`, R`Giá trị là $30$.`, [{ expr: "36-(10+8)/3", expect: "30" }], R`Làm trong ngoặc trước: $10+8=18$. Rồi chia: $18:3=6$. Cuối cùng trừ: $36-6=30$.`), 2),
    sao(luyen(R`Bạn Lan tính $8+4\times3$ như sau: $8+4=12$, rồi $12\times3=36$. Giá trị đúng của biểu thức là bao nhiêu?`, R`Giá trị đúng là $20$.`, [{ expr: "8+4*3", expect: "20" }], R`Phải làm phép nhân trước: $4\times3=12$, rồi cộng $8+12=20$. Lan làm phép cộng trước nên ra $36$ là sai.`), 3, {
      kind: "choice",
      options: [R`$20$`, R`$36$`, R`$15$`],
      correct: 0,
    }),
  ]);

const nhietDo = bai("nhiet-do", "Nhiệt độ", kidNew03["3/nhiet-do"]!,
  [
    vd(R`Buổi sáng nhiệt độ là $22$ độ C. Đến trưa nhiệt độ tăng thêm $9$ độ C. Buổi trưa nhiệt độ là bao nhiêu độ C?`,
      [
        buoc(R`Nhiệt độ tăng thêm nên ta làm phép cộng.`, R`Tăng thêm là nóng hơn, nên số đo nhiệt độ lớn lên.`),
        buoc(R`Buổi trưa nhiệt độ là $22+9=31$ độ C.`, R`Cộng nhiệt độ ban đầu với phần tăng thêm.`),
      ],
      R`Buổi trưa nhiệt độ là $31$ độ C.`,
      [{ expr: "22+9", expect: "31" }]),
    vd(R`Một nhiệt kế chỉ $37$ độ C, một nhiệt kế khác chỉ $40$ độ C. Nhiệt độ nào cao hơn và cao hơn bao nhiêu độ C?`,
      [
        buoc(R`Số $40$ lớn hơn $37$ nên nhiệt độ $40$ độ C cao hơn.`, R`Nhiệt độ càng cao thì số trên nhiệt kế càng lớn.`),
        buoc(R`Chênh lệch là $40-37=3$ độ C.`, R`Muốn biết hơn bao nhiêu, lấy số lớn trừ số bé.`),
      ],
      R`Nhiệt độ $40$ độ C cao hơn $3$ độ C.`,
      [{ expr: "40-37", expect: "3" }]),
  ],
  [
    sao(luyen(R`Nước trong ấm đang là $15$ độ C. Sau khi đun, nhiệt độ tăng thêm $60$ độ C. Nước trong ấm bây giờ là bao nhiêu độ C?`, R`Nước bây giờ là $75$ độ C.`, [{ expr: "15+60", expect: "75" }], R`Tăng thêm là cộng: $15+60=75$ độ C.`), 1),
    sao(luyen(R`Buổi trưa nhiệt độ là $34$ độ C. Buổi tối nhiệt độ giảm $8$ độ C. Buổi tối nhiệt độ là bao nhiêu độ C?`, R`Buổi tối là $26$ độ C.`, [{ expr: "34-8", expect: "26" }], R`Giảm đi là trừ: $34-8=26$ độ C.`), 1),
    sao(luyen(R`Ba ngày liền, nhiệt độ lúc trưa là $28;\ 31;\ 33$ độ C. Ngày nóng nhất nóng hơn ngày mát nhất bao nhiêu độ C?`, R`Nóng hơn $5$ độ C.`, [{ expr: "33-28", expect: "5" }], R`Ngày nóng nhất là $33$ độ C, ngày mát nhất là $28$ độ C, nên hơn nhau $33-28=5$ độ C.`), 2),
    sao(luyen(R`Nhiệt độ trong phòng là $25$ độ C. Trời nóng thêm $4$ độ C nên bạn Tú tính $25-4=21$ độ C. Nhiệt độ đúng trong phòng là bao nhiêu độ C?`, R`Nhiệt độ đúng là $29$ độ C.`, [{ expr: "25+4", expect: "29" }], R`Nóng thêm là nhiệt độ tăng nên phải cộng: $25+4=29$. Tú đã trừ nên ra $21$ là sai, vì $21$ độ C còn mát hơn lúc đầu.`), 3, {
      kind: "choice",
      options: [R`$29$ độ C.`, R`$21$ độ C.`, R`$100$ độ C.`],
      correct: 0,
    }),
  ]);

/** Đăng ký các bài mới vào sách lớp 3, đúng thứ tự sách giáo khoa. */
export function applyNew03(book: GradeBook): GradeBook {
  const withChapter: GradeBook = { ...book, chapters: [...book.chapters, gocHinh] };
  const ordered = moveChapterAfter(withChapter, "goc-hinh-3", "mot-phan");
  const step1 = chenBai(ordered, "nhan-chia", gapGiam, "chia-ba-chu");
  const step2 = chenBai(step1, "nhan-chia", bieuThuc, "gap-giam");
  return chenBai(step2, "do", nhietDo, "don-vi-do");
}
