/** Bài mới lớp 3 theo chương trình 2018: hình chữ nhật và hình vuông, gấp và giảm một số lần, nhiệt độ. */
import { sao } from "./lopNewShared.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

const summary: Record<string, string> = {
  "3/hinh-chu-nhat-vuong": R`Hình chữ nhật có $4$ góc vuông, hai cạnh dài bằng nhau và hai cạnh ngắn bằng nhau. Hình vuông có $4$ góc vuông và $4$ cạnh bằng nhau. Hình vuông là hình chữ nhật có bốn cạnh bằng nhau.`,
  "3/gap-giam": R`Gấp một số lên $3$ lần là lấy số đó nhân với $3$. Giảm một số đi $3$ lần là lấy số đó chia cho $3$. Hà có $4$ cái kẹo, Lan có số kẹo gấp $3$ lần của Hà thì Lan có $4\times3=12$ cái. Giảm $12$ đi $3$ lần thì được $12:3=4$.`,
  "3/nhiet-do": R`Nhiệt độ cho biết vật nóng hay lạnh. Ta đo nhiệt độ bằng nhiệt kế, đơn vị là độ C. Nước đá đang tan có nhiệt độ $0$ độ C, nước đang sôi có nhiệt độ $100$ độ C. Nhiệt độ càng cao thì vật càng nóng.`,
};

export const hinhChuNhatVuong = bai("hinh-chu-nhat-vuong", "Hình chữ nhật và hình vuông", summary["3/hinh-chu-nhat-vuong"]!,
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
      R`Hình vuông có $4$ cạnh bằng nhau và $4$ góc vuông. Hình chữ nhật cũng có $4$ góc vuông nhưng chỉ có các cạnh đối bằng nhau, nên không phải hình chữ nhật nào cũng là hình vuông.`), 3, {
      kind: "truefalse",
      statements: [
        R`Hình vuông có $4$ cạnh bằng nhau.`,
        R`Mọi hình chữ nhật đều có $4$ cạnh bằng nhau.`,
        R`Hình chữ nhật có $4$ góc vuông.`,
        R`Mọi hình chữ nhật đều là hình vuông.`,
      ],
      truth: [true, false, true, false],
    }),
  ],
  { titleEn: "Rectangles and squares" });

export const gapGiam = bai("gap-giam", "Gấp một số lên nhiều lần, giảm một số đi nhiều lần", summary["3/gap-giam"]!,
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
  ],
  { titleEn: "Times as many and times as few" });

export const nhietDo = bai("nhiet-do", "Nhiệt độ", summary["3/nhiet-do"]!,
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
  ],
  { titleEn: "Temperature" });
