import { lop05 as source } from "./lop05.ts";
import { extendBook, lessonReader } from "./merge.ts";
import { lop5BaiToan } from "./lopExtraPrimary.ts";
import { lop5HinhKhoi, lop5KhaiNiemThapPhan } from "./lopNew05.ts";
import type { GradeBook } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

const lesson = lessonReader(source);
const lop05Base: GradeBook = {
  grade: 5,
  band: "tieu-hoc",
  title: "Số thập phân, phần trăm, tổng và tỉ, diện tích tam giác, hình tròn và thể tích hình hộp.",
  chapters: [
    chuong("thap-phan", "Số thập phân", [
      lesson("nhan-thap-phan"),
      lesson("lam-tron"),
      bai(
        "cong-tru-thap-phan",
        "Cộng và trừ số thập phân",
        R`Đặt tính sao cho các dấu phẩy thẳng cột, rồi cộng hoặc trừ như số tự nhiên. Dấu phẩy của kết quả thẳng cột với các dấu phẩy ở trên. Thiếu chữ số ở phần thập phân thì coi như chữ số $0$.`,
        [vd(
          R`Tính $3{,}45+1{,}8$.`,
          [
            buoc(R`Viết $1{,}8$ thành $1{,}80$ để hai số cùng có hai chữ số thập phân.`, R`Thêm chữ số $0$ vào bên phải phần thập phân không làm đổi giá trị.`),
            buoc(R`Cộng từng hàng: $3{,}45+1{,}80=5{,}25$.`, R`Phần trăm cộng với phần trăm, phần mười cộng với phần mười, có nhớ sang hàng đơn vị.`),
          ],
          R`Tổng bằng $5{,}25$.`,
          [{ expr: "Rational(345,100)+Rational(18,10)", expect: "Rational(21,4)" }],
        )],
        [
          luyen(R`Tính $2{,}5+0{,}75$.`, R`Tổng bằng $3{,}25$.`, [{ expr: "Rational(5,2)+Rational(3,4)", expect: "Rational(13,4)" }], R`Viết $2{,}5$ thành $2{,}50$, rồi cộng với $0{,}75$ được $3{,}25$.`),
          luyen(R`Tính $5-1{,}3$.`, R`Hiệu bằng $3{,}7$.`, [{ expr: "5-Rational(13,10)", expect: "Rational(37,10)" }], R`Viết $5$ thành $5{,}0$, mượn một đơn vị để trừ ở hàng phần mười.`),
          luyen(R`Một sợi dây dài $4{,}2$ mét, cắt đi $1{,}65$ mét. Còn lại bao nhiêu mét?`, R`Còn lại $2{,}55$ mét.`, [{ expr: "Rational(42,10)-Rational(165,100)", expect: "Rational(51,20)" }], R`Viết $4{,}2$ thành $4{,}20$, rồi trừ $1{,}65$ được $2{,}55$.`),
        luyen(R`Tính $12{,}4-3{,}75+0{,}6$.`, R`Kết quả bằng $9{,}25$.`, [{ expr: "Rational(124,10)-Rational(375,100)+Rational(6,10)", expect: "37/4" }], R`Làm từ trái sang phải: $12{,}4-3{,}75=8{,}65$, rồi $8{,}65+0{,}6=9{,}25$.`),
          { ...luyen(R`Bạn Chi tính $3{,}7+2{,}45$ như sau: $37+245=282$, nên tổng là $2{,}82$. Kết quả đúng là bao nhiêu?`, R`Kết quả đúng là $6{,}15$.`, [{ expr: "Rational(37,10)+Rational(245,100)", expect: "Rational(123,20)" }], R`Phải đặt tính cho dấu phẩy thẳng cột và viết $3{,}7$ thành $3{,}70$, rồi $3{,}70+2{,}45=6{,}15$. Bạn Chi cộng như hai số tự nhiên. Nếu căn thẳng hàng ở bên phải mà không viết thêm chữ số $0$ thì coi $3{,}7$ như $3{,}07$ và ra $5{,}52$.`), ask: { kind: "choice", options: [R`$2{,}82$`, R`$5{,}52$`, R`$6{,}15$`], correct: 2 } },
        ],
        {
          whyTrue: R`Dấu phẩy thẳng cột bảo đảm đơn vị cộng với đơn vị, phần mười cộng với phần mười. Đó vẫn là quy tắc cộng từng hàng của số tự nhiên, mở rộng sang bên phải dấu phẩy.`,
          pitfalls: R`Căn thẳng theo chữ số cuối cùng thay vì theo dấu phẩy. Khi đó $3{,}45+1{,}8$ bị tính thành $3{,}63$.`,
        },
      ),
      bai(
        "chia-thap-phan",
        "Chia số thập phân",
        R`Chia một số thập phân cho một số tự nhiên thì chia như thường và đặt dấu phẩy vào thương khi bắt đầu hạ chữ số ở phần thập phân. Chia cho một số thập phân thì nhân cả số bị chia và số chia với $10$ hoặc $100$ để số chia thành số tự nhiên.`,
        [vd(
          R`Tính $7{,}2:0{,}6$.`,
          [
            buoc(R`Nhân cả hai số với $10$: phép chia trở thành $72:6$.`, R`Nhân số bị chia và số chia với cùng một số khác $0$ thì thương không đổi.`),
            buoc(R`Ta có $72:6=12$.`, R`Số chia đã là số tự nhiên nên chia như bình thường.`),
          ],
          R`Thương bằng $12$.`,
          [{ expr: "Rational(72,10)/Rational(6,10)", expect: "12" }],
        )],
        [
          luyen(R`Tính $8{,}4:4$.`, R`Thương bằng $2{,}1$.`, [{ expr: "Rational(84,10)/4", expect: "Rational(21,10)" }], R`Chia $8$ cho $4$ được $2$, đặt dấu phẩy, rồi chia $4$ phần mười cho $4$ được $1$.`),
          luyen(R`Tính $1{,}5:0{,}5$.`, R`Thương bằng $3$.`, [{ expr: "Rational(3,2)/Rational(1,2)", expect: "3" }], R`Nhân cả hai số với $10$ được $15:5=3$.`),
          luyen(R`Có $4{,}5$ lít dầu rót đều vào các chai, mỗi chai $0{,}75$ lít. Rót được bao nhiêu chai?`, R`Rót được $6$ chai.`, [{ expr: "Rational(45,10)/Rational(75,100)", expect: "6" }], R`Nhân cả hai số với $100$ được $450:75=6$.`),
        luyen(R`Tính $12{,}6:0{,}18$.`, R`Thương bằng $70$.`, [{ expr: "Rational(126,10)/Rational(18,100)", expect: "70" }], R`Nhân cả số bị chia và số chia với $100$ để số chia thành số tự nhiên: $1\,260:18=70$.`),
          { ...luyen(R`Bạn Dũng tính $4{,}5:0{,}09$ bằng cách bỏ dấu phẩy ở số chia để được $4{,}5:9=0{,}5$. Kết quả đúng là bao nhiêu?`, R`Kết quả đúng là $50$.`, [{ expr: "Rational(45,10)/Rational(9,100)", expect: "50" }], R`Nhân cả số bị chia và số chia với $100$ thì giá trị phép chia không đổi: $4{,}5:0{,}09=450:9=50$. Bạn Dũng chỉ nhân số chia với $100$ mà không nhân số bị chia nên ra $0{,}5$. Nếu nhân hai số với hai số khác nhau, chẳng hạn $10$ và $100$, thì ra $5$.`), ask: { kind: "choice", options: [R`$0{,}5$`, R`$50$`, R`$5$`], correct: 1 } },
        ],
        {
          whyTrue: R`Thương cho biết số bị chia gấp mấy lần số chia. Gấp cả hai số lên cùng một số lần thì tỉ lệ giữa chúng không đổi, nên thương giữ nguyên.`,
          pitfalls: R`Chỉ dời dấu phẩy của số chia mà quên dời ở số bị chia. Phải nhân cả hai số với cùng $10$ hoặc $100$.`,
        },
      ),
    ]),
    chuong("phan-tram", "Phần trăm", [
      lesson("mot-phan-tram"),
      lesson("doi-phan-tram"),
    ]),
    chuong("dien-tich", "Diện tích", [
      lesson("tam-giac-thang"),
      lesson("hinh-tron-5"),
    ]),
    chuong("the-tich", "Thể tích hình hộp", [
      lesson("hop"),
      lesson("lap-phuong"),
    ]),
    chuong("ti-so", "Tỉ số, tỉ lệ bản đồ và chuyển động đều", [
      lesson("ti-so-5"),
      lesson("ban-do"),
      lesson("chuyen-dong"),
    ]),
    chuong("thoi-gian", "Số đo thời gian", [
      lesson("doi-gio"),
      lesson("khoang-gio"),
    ]),
    chuong("bieu-do-5", "Biểu đồ hình quạt", [
      lesson("quat-5"),
      lesson("doc-quat"),
    ]),
    chuong("giai-toan-5", "Tìm hai số theo tổng, hiệu và tỉ số", [
      bai(
        "tong-ti",
        "Tìm hai số khi biết tổng và tỉ số",
        R`Vẽ hai số thành các phần bằng nhau theo tỉ số. Lấy tổng chia cho tổng số phần để tìm giá trị một phần, rồi nhân với số phần của mỗi số.`,
        [vd(
          R`Hai số có tổng $40$ và tỉ số $\frac{3}{5}$. Tìm hai số đó.`,
          [
            buoc(R`Số bé gồm $3$ phần, số lớn gồm $5$ phần, tất cả là $8$ phần.`, R`Tỉ số $\frac{3}{5}$ nghĩa là chia số bé thành $3$ phần thì số lớn có $5$ phần như thế.`),
            buoc(R`Một phần là $40:8=5$. Số bé là $5\times 3=15$, số lớn là $5\times 5=25$.`, R`Tổng hai số ứng với cả $8$ phần bằng nhau.`),
          ],
          R`Hai số cần tìm là $15$ và $25$.`,
          [{ expr: "Rational(40,8)*3", expect: "15" }, { expr: "Rational(40,8)*5", expect: "25" }],
        )],
        [
          luyen(R`Hai số có tổng $36$ và tỉ số $\frac{1}{2}$. Số bé bằng bao nhiêu?`, R`Số bé bằng $12$.`, [{ expr: "Rational(36,3)*1", expect: "12" }], R`Tổng số phần là $3$, một phần là $36:3=12$, và số bé gồm $1$ phần.`),
          luyen(R`Hai số có tổng $63$ và tỉ số $\frac{2}{7}$. Số lớn bằng bao nhiêu?`, R`Số lớn bằng $49$.`, [{ expr: "Rational(63,9)*7", expect: "49" }], R`Tổng số phần là $9$, một phần là $7$, số lớn gồm $7$ phần nên bằng $49$.`),
          luyen(R`Lớp có $32$ bạn, số bạn nam bằng $\frac{3}{5}$ số bạn nữ. Lớp có bao nhiêu bạn nữ?`, R`Lớp có $20$ bạn nữ.`, [{ expr: "Rational(32,8)*5", expect: "20" }], R`Nam $3$ phần, nữ $5$ phần, một phần là $32:8=4$, nên nữ có $20$ bạn.`),
        luyen(R`Hai số có tổng $90$, số lớn gấp $4$ lần số bé. Hiệu hai số bằng bao nhiêu?`, R`Hiệu hai số bằng $54$.`, [{ expr: "90/5*(4-1)", expect: "54" }], R`Tổng gồm $1+4=5$ phần, mỗi phần là $90:5=18$. Hiệu là $3$ phần, tức $3\times 18=54$.`),
          { ...luyen(R`Hai số có tổng $48$ và số lớn gấp $3$ lần số bé. Bạn Dũng lấy $48:3=16$ làm số bé. Số bé đúng là bao nhiêu?`, R`Số bé đúng là $12$.`, [{ expr: "48/(1+3)", expect: "12" }], R`Số bé là $1$ phần, số lớn là $3$ phần nên tổng có $1+3=4$ phần. Một phần là $48:4=12$, đó là số bé. Bạn Dũng chia cho $3$ mà quên tính phần của số bé. Chia cho $2$ thì ra $24$.`), ask: { kind: "choice", options: [R`$12$`, R`$16$`, R`$24$`], correct: 0 } },
        ],
        {
          figure: "segment",
          whyTrue: R`Tỉ số cho biết hai số được ghép từ những phần bằng nhau, số này mấy phần và số kia mấy phần. Tổng hai số chính là giá trị của tất cả các phần đó gộp lại.`,
          pitfalls: R`Lấy tổng chia cho mẫu số của tỉ số. Phải chia cho tổng số phần, tức tử cộng mẫu.`,
        },
      ),
      bai(
        "hieu-ti",
        "Tìm hai số khi biết hiệu và tỉ số",
        R`Vẽ hai số thành các phần bằng nhau theo tỉ số. Lấy hiệu chia cho hiệu số phần để tìm giá trị một phần, rồi nhân với số phần của mỗi số.`,
        [vd(
          R`Hai số có hiệu $24$ và tỉ số $\frac{3}{5}$. Tìm hai số đó.`,
          [
            buoc(R`Số lớn hơn số bé $5-3=2$ phần, và $2$ phần ấy bằng $24$.`, R`Phần chênh lệch giữa hai số ứng với hiệu số phần.`),
            buoc(R`Một phần là $24:2=12$. Số bé là $12\times 3=36$, số lớn là $12\times 5=60$.`, R`Biết một phần thì nhân với số phần của từng số.`),
          ],
          R`Hai số cần tìm là $36$ và $60$.`,
          [{ expr: "Rational(24,2)*3", expect: "36" }, { expr: "Rational(24,2)*5", expect: "60" }],
        )],
        [
          luyen(R`Hai số có hiệu $10$ và tỉ số $\frac{1}{3}$. Số bé bằng bao nhiêu?`, R`Số bé bằng $5$.`, [{ expr: "Rational(10,2)*1", expect: "5" }], R`Hiệu số phần là $2$, một phần là $10:2=5$, số bé gồm $1$ phần.`),
          luyen(R`Hai số có hiệu $18$ và tỉ số $\frac{2}{5}$. Số lớn bằng bao nhiêu?`, R`Số lớn bằng $30$.`, [{ expr: "Rational(18,3)*5", expect: "30" }], R`Hiệu số phần là $3$, một phần là $6$, số lớn gồm $5$ phần nên bằng $30$.`),
          luyen(R`Mẹ hơn con $28$ tuổi, tuổi con bằng $\frac{1}{5}$ tuổi mẹ. Mẹ bao nhiêu tuổi?`, R`Mẹ $35$ tuổi.`, [{ expr: "Rational(28,4)*5", expect: "35" }], R`Hiệu số phần là $4$, một phần là $28:4=7$, tuổi mẹ gồm $5$ phần nên là $35$.`),
        luyen(R`Mảnh đất hình chữ nhật có chiều dài hơn chiều rộng $9$ m, chiều rộng bằng $\frac{2}{5}$ chiều dài. Chu vi mảnh đất bằng bao nhiêu mét?`, R`Chu vi bằng $42$ mét.`, [{ expr: "2*(9/(5-2)*5+9/(5-2)*2)", expect: "42" }], R`Hiệu là $5-2=3$ phần, mỗi phần là $9:3=3$ m. Dài $15$ m, rộng $6$ m, chu vi là $2\times(15+6)=42$ m.`),
          { ...luyen(R`Hai số có hiệu $24$ và số lớn gấp $4$ lần số bé. Bạn Hà lấy $24:4=6$ làm số bé. Số bé đúng là bao nhiêu?`, R`Số bé đúng là $8$.`, [{ expr: "24/(4-1)", expect: "8" }], R`Số lớn hơn số bé $4-1=3$ phần nên hiệu $24$ ứng với $3$ phần. Một phần là $24:3=8$, đó là số bé. Bạn Hà chia cho tổng số phần của số lớn mà không trừ đi phần của số bé. Chia cho $2$ thì ra $12$.`), ask: { kind: "choice", options: [R`$6$`, R`$12$`, R`$8$`], correct: 2 } },
        ],
        {
          figure: "segment",
          whyTrue: R`Hai số gồm các phần bằng nhau, nên phần hơn của số lớn cũng là một số nguyên phần. Hiệu hai số chính là giá trị của những phần hơn đó.`,
          pitfalls: R`Chia hiệu cho tổng số phần như bài tổng và tỉ. Bài cho hiệu thì chia cho hiệu số phần.`,
        },
      ),
    ]),
  ],
};

/** Chương bài toán bổ sung nằm cuối sách của lớp. */
export const lop05: GradeBook = extendBook(source, {
  ...lop05Base,
  chapters: [
    ...lop05Base.chapters.flatMap((c) => c.id === "thap-phan" ? [{ ...c, lessons: [...lop5KhaiNiemThapPhan, ...c.lessons] }]
      : c.id === "the-tich" ? [c, lop5HinhKhoi] : [c]),
    lop5BaiToan,
  ],
});
