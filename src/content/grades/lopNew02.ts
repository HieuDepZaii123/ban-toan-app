/** Bài mới lớp 2 theo chương trình 2018: đường thẳng, đường cong, ba điểm thẳng hàng, ngày tháng. */
import { moveChapterAfter } from "./merge.ts";
import { chenBai, sao } from "./lopNewShared.ts";
import type { GradeBook } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const kidNew02: Record<string, string> = {
  "2/duong-thang-cong": R`Mép thước kẻ cho ta hình ảnh đường thẳng, vì nó không bị cong. Sợi dây uốn lượn và cầu vồng cho ta hình ảnh đường cong. Mỗi đường trong hình hoặc là đường thẳng, hoặc là đường cong.`,
  "2/ba-diem-thang-hang": R`Ba điểm cùng nằm trên một đường thẳng gọi là ba điểm thẳng hàng. Muốn thử, đặt mép thước qua hai điểm rồi xem điểm thứ ba có sát mép thước không. Nếu ba điểm không thẳng hàng, nối lại sẽ được một hình tam giác.`,
  "2/ngay-thang": R`Một năm có $12$ tháng. Có tháng $30$ ngày, có tháng $31$ ngày, riêng tháng $2$ chỉ có $28$ hoặc $29$ ngày. Một tuần có $7$ ngày. Muốn biết còn mấy ngày nữa hết tháng, lấy ngày cuối tháng trừ đi ngày hôm nay.`,
};

const duongThang = chuong("duong-2", "Đường thẳng, đường cong và ba điểm thẳng hàng", [
  bai("duong-thang-cong", "Đường thẳng và đường cong", kidNew02["2/duong-thang-cong"]!,
    [
      vd(R`Có $4$ đồ vật: mép bàn, sợi dây căng thẳng, cầu vồng và cái vòng tay. Đồ vật nào cho hình ảnh đường thẳng, đồ vật nào cho hình ảnh đường cong?`,
        [
          buoc(R`Mép bàn và sợi dây căng thẳng không bị cong nên cho hình ảnh đường thẳng.`, R`Đường thẳng đi thẳng, không uốn về phía nào.`),
          buoc(R`Cầu vồng và cái vòng tay bị uốn cong nên cho hình ảnh đường cong. Có $4-2=2$ đồ vật cong.`, R`Đường cong là đường bị uốn, không thẳng.`),
        ],
        R`Mép bàn và dây căng là đường thẳng; cầu vồng và vòng tay là đường cong.`,
        [{ expr: "4-2", expect: "2" }]),
      vd(R`Một hình vẽ có $7$ đường, trong đó có $4$ đường thẳng. Hình có bao nhiêu đường cong?`,
        [
          buoc(R`Số đường cong bằng tổng số đường bớt đi số đường thẳng.`, R`Mỗi đường hoặc là thẳng hoặc là cong, không có đường nào vừa thẳng vừa cong.`),
          buoc(R`Có $7-4=3$ đường cong.`, R`Lấy tổng số đường trừ đi các đường thẳng thì còn các đường cong.`),
        ],
        R`Hình có $3$ đường cong.`,
        [{ expr: "7-4", expect: "3" }]),
    ],
    [
      sao(luyen(R`Một hình có $6$ đường, trong đó có $2$ đường cong. Hình có mấy đường thẳng?`, R`Hình có $4$ đường thẳng.`, [{ expr: "6-2", expect: "4" }], R`Mỗi đường hoặc thẳng hoặc cong nên lấy $6-2=4$ đường thẳng.`), 1),
      sao(luyen(R`Mai vẽ $3$ đường thẳng và $5$ đường cong. Mai vẽ tất cả bao nhiêu đường?`, R`Mai vẽ tất cả $8$ đường.`, [{ expr: "3+5", expect: "8" }], R`Gộp đường thẳng và đường cong lại: $3+5=8$ đường.`), 1),
      sao(luyen(R`Ban đầu trên bảng có $9$ nét vẽ. Cô xóa đi $3$ đường cong thì trên bảng còn $4$ đường cong. Ban đầu trên bảng có mấy đường thẳng?`, R`Ban đầu có $2$ đường thẳng.`, [{ expr: "9-4-3", expect: "2" }], R`Ban đầu có $4+3=7$ đường cong, nên số đường thẳng là $9-7=2$.`), 2),
      sao(luyen(R`Xét các ý sau về đường thẳng và đường cong:`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
        [{ expr: "4-2", expect: "2" }],
        R`Mép thước thẳng nên cho hình ảnh đường thẳng, còn vành đĩa tròn là đường cong. Đường cong là đường bị uốn. Hai điểm bất kỳ luôn nối được bằng một đường thẳng.`), 3, {
        kind: "truefalse",
        statements: [
          R`Mép thước kẻ cho hình ảnh đường thẳng.`,
          R`Đường cong là đường không bị uốn.`,
          R`Hai điểm cho trước có thể nối với nhau bằng một đường thẳng.`,
          R`Vành đĩa tròn cho hình ảnh đường thẳng.`,
        ],
        truth: [true, false, true, false],
      }),
    ]),
  bai("ba-diem-thang-hang", "Ba điểm thẳng hàng", kidNew02["2/ba-diem-thang-hang"]!,
    [
      vd(R`Ba điểm $A$, $B$, $C$ thẳng hàng và $B$ nằm giữa $A$ và $C$. Đoạn $AB$ dài $3$ xentimét, đoạn $BC$ dài $4$ xentimét. Đoạn $AC$ dài bao nhiêu xentimét?`,
        [
          buoc(R`Ba điểm thẳng hàng và $B$ nằm giữa nên đoạn $AC$ gồm đoạn $AB$ nối liền đoạn $BC$.`, R`Ba điểm cùng trên một đường thẳng, $B$ ở giữa nên hai đoạn nối liền nhau.`),
          buoc(R`Đoạn $AC$ dài $3+4=7$ xentimét.`, R`Độ dài cả đoạn bằng tổng độ dài hai đoạn nhỏ.`),
        ],
        R`Đoạn $AC$ dài $7$ xentimét.`,
        [{ expr: "3+4", expect: "7" }]),
      vd(R`Vẽ ba điểm $M$, $N$, $P$ không thẳng hàng rồi nối từng cặp điểm bằng thước. Ta được hình gì và có mấy đoạn thẳng?`,
        [
          buoc(R`Ba điểm không thẳng hàng, nối từng cặp lại thì được một hình tam giác.`, R`Ba điểm không cùng nằm trên một đường thẳng nên các đoạn nối tạo thành ba cạnh.`),
          buoc(R`Có ba cặp điểm là $MN$, $NP$ và $PM$ nên có $1+1+1=3$ đoạn thẳng.`, R`Mỗi cặp điểm cho một đoạn thẳng, có ba cặp.`),
        ],
        R`Ta được một hình tam giác có $3$ đoạn thẳng.`,
        [{ expr: "1+1+1", expect: "3" }]),
    ],
    [
      sao(luyen(R`Ba điểm $A$, $B$, $C$ thẳng hàng, $B$ nằm giữa. Đoạn $AB$ dài $5$ xentimét, đoạn $BC$ dài $2$ xentimét. Đoạn $AC$ dài bao nhiêu xentimét?`, R`Đoạn $AC$ dài $7$ xentimét.`, [{ expr: "5+2", expect: "7" }], R`Đoạn $AC$ gồm hai đoạn nối liền nhau nên $AC=5+2=7$ xentimét.`), 1),
      sao(luyen(R`Ba điểm $A$, $B$, $C$ thẳng hàng, $B$ nằm giữa $A$ và $C$. Đoạn $AC$ dài $9$ xentimét, đoạn $AB$ dài $4$ xentimét. Đoạn $BC$ dài bao nhiêu xentimét?`, R`Đoạn $BC$ dài $5$ xentimét.`, [{ expr: "9-4", expect: "5" }], R`Bớt đoạn $AB$ khỏi cả đoạn $AC$ thì còn đoạn $BC$: $9-4=5$ xentimét.`), 1),
      sao(luyen(R`Bốn điểm $A$, $B$, $C$, $D$ nằm trên một đường thẳng theo thứ tự đó. Đoạn $AB$ dài $2$ xentimét, đoạn $BC$ dài $3$ xentimét, đoạn $CD$ dài $4$ xentimét. Đoạn $AD$ dài bao nhiêu xentimét?`, R`Đoạn $AD$ dài $9$ xentimét.`, [{ expr: "2+3+4", expect: "9" }], R`Ba đoạn nối liền nhau trên một đường thẳng, nên $AD=2+3+4=9$ xentimét.`), 2),
      sao(luyen(R`Ba điểm $A$, $B$, $C$ thẳng hàng, $B$ nằm giữa. Đoạn $AB$ dài $6$ xentimét, đoạn $BC$ dài $3$ xentimét. Xét các ý sau:`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
        [{ expr: "6+3", expect: "9" }, { expr: "6-3", expect: "3" }],
        R`Ba điểm thẳng hàng và $B$ ở giữa nên $AC=6+3=9$ xentimét, còn lấy $6-3=3$ là nhầm. Ba điểm thẳng hàng cùng nằm trên một đường thẳng nên nối lại không tạo thành hình tam giác.`), 3, {
        kind: "truefalse",
        statements: [
          R`Đoạn $AC$ dài $9$ xentimét.`,
          R`Đoạn $AC$ dài $3$ xentimét.`,
          R`Ba điểm $A$, $B$, $C$ cùng nằm trên một đường thẳng.`,
          R`Nối ba điểm $A$, $B$, $C$ ta được một hình tam giác.`,
        ],
        truth: [true, false, true, false],
      }),
    ]),
]);

const ngayThang = bai("ngay-thang", "Ngày, tháng và xem lịch", kidNew02["2/ngay-thang"]!,
  [
    vd(R`Hôm nay là ngày $14$ tháng $6$. Tháng $6$ có $30$ ngày. Từ hôm nay đến hết tháng $6$ còn bao nhiêu ngày?`,
      [
        buoc(R`Ngày cuối tháng $6$ là ngày $30$, hôm nay là ngày $14$.`, R`Tháng $6$ có $30$ ngày nên ngày cuối cùng là ngày $30$.`),
        buoc(R`Số ngày còn lại là $30-14=16$ ngày.`, R`Lấy ngày cuối tháng trừ đi ngày hôm nay.`),
      ],
      R`Còn $16$ ngày nữa là hết tháng $6$.`,
      [{ expr: "30-14", expect: "16" }]),
    vd(R`Hôm nay là thứ Tư, ngày $9$. Hai tuần sau là thứ mấy, ngày mấy?`,
      [
        buoc(R`Hai tuần có $7+7=14$ ngày.`, R`Một tuần có $7$ ngày, nên hai tuần là hai lần $7$ ngày.`),
        buoc(R`Sau $14$ ngày là ngày $9+14=23$, vẫn là thứ Tư.`, R`Qua đúng hai tuần thì thứ trong tuần không đổi, chỉ có ngày tăng lên.`),
      ],
      R`Hai tuần sau là thứ Tư, ngày $23$.`,
      [{ expr: "9+7+7", expect: "23" }]),
  ],
  [
    sao(luyen(R`Tháng $7$ có $31$ ngày. Hôm nay là ngày $20$ tháng $7$. Còn bao nhiêu ngày nữa là hết tháng $7$?`, R`Còn $11$ ngày.`, [{ expr: "31-20", expect: "11" }], R`Lấy ngày cuối tháng trừ ngày hôm nay: $31-20=11$ ngày.`), 1),
    sao(luyen(R`Một năm có $12$ tháng. Năm nay đã qua $5$ tháng. Còn mấy tháng nữa là hết năm?`, R`Còn $7$ tháng.`, [{ expr: "12-5", expect: "7" }], R`Lấy $12$ tháng trừ $5$ tháng đã qua thì còn $7$ tháng.`), 1),
    sao(luyen(R`Tháng $6$ có $30$ ngày, tháng $7$ có $31$ ngày. Hai tháng đó có tất cả bao nhiêu ngày?`, R`Hai tháng có tất cả $61$ ngày.`, [{ expr: "30+31", expect: "61" }], R`Gộp số ngày của hai tháng lại: $30+31=61$ ngày.`), 2),
    sao(luyen(R`Hôm nay là thứ Hai, ngày $3$ của một tháng có $30$ ngày. Xét các ý sau:`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
      [{ expr: "3+7", expect: "10" }, { expr: "30-3", expect: "27" }],
      R`Sau một tuần là ngày $3+7=10$, vẫn là thứ Hai. Ngày $8$ cách ngày $3$ là $5$ ngày nên là thứ Bảy, không phải thứ Sáu. Từ ngày $3$ đến hết tháng còn $30-3=27$ ngày. Các tháng không có cùng số ngày.`), 3, {
      kind: "truefalse",
      statements: [
        R`Thứ Hai tuần sau là ngày $10$.`,
        R`Ngày $8$ là thứ Sáu.`,
        R`Từ ngày $3$ đến hết tháng còn $27$ ngày.`,
        R`Tháng nào cũng có $31$ ngày.`,
      ],
      truth: [true, false, true, false],
    }),
  ]);

/** Đăng ký các bài mới vào sách lớp 2. */
export function applyNew02(book: GradeBook): GradeBook {
  const withChapter: GradeBook = { ...book, chapters: [...book.chapters, duongThang] };
  const ordered = moveChapterAfter(withChapter, "duong-2", "den-1000");
  return chenBai(ordered, "do-luong-2", ngayThang, "gio-phut");
}
