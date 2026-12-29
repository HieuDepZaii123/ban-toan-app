/** Bài bổ sung lớp 5 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

const R = String.raw;

export const congTruThapPhan: GradeLesson = {
  id: "cong-tru-thap-phan",
  title: "Cộng và trừ số thập phân",
  summary: "Đặt tính sao cho các dấu phẩy thẳng cột, rồi cộng hoặc trừ như số tự nhiên. Dấu phẩy của kết quả thẳng cột với các dấu phẩy ở trên. Thiếu chữ số ở phần thập phân thì coi như chữ số $0$.",
  examples: [
    {
      prompt: "Tính $3{,}45+1{,}8$.",
      steps: [
        {
          claim: "Viết $1{,}8$ thành $1{,}80$ để hai số cùng có hai chữ số thập phân.",
          why: "Thêm chữ số $0$ vào bên phải phần thập phân không làm đổi giá trị.",
        },
        {
          claim: "Cộng từng hàng: $3{,}45+1{,}80=5{,}25$.",
          why: "Phần trăm cộng với phần trăm, phần mười cộng với phần mười, có nhớ sang hàng đơn vị.",
        },
      ],
      ket: "Tổng bằng $5{,}25$.",
      checks: [{ expr: "Rational(345,100)+Rational(18,10)", expect: "Rational(21,4)" }],
    },
    {
      prompt: "Một bao gạo nặng $50$ kilôgam. Lần đầu lấy ra $12{,}5$ kilôgam, lần sau lấy ra $8{,}75$ kilôgam. Trong bao còn bao nhiêu kilôgam?",
      steps: [
        {
          claim: "Hai lần lấy ra tổng cộng $12{,}5+8{,}75=21{,}25$ kilôgam.",
          why: "Đặt các chữ số cùng hàng thẳng cột, dấu phẩy thẳng dấu phẩy.",
        },
        { claim: "Còn lại $50-21{,}25=28{,}75$ kilôgam.", why: "Viết $50$ thành $50{,}00$ để trừ cho đủ hàng." },
      ],
      ket: "Trong bao còn $28{,}75$ kilôgam gạo.",
      checks: [{ expr: "50-Rational(1250,100)-Rational(875,100)", expect: "Rational(2875,100)" }],
    },
  ],
  drills: [
    {
      prompt: "Tính $2{,}5+0{,}75$.",
      answer: "Tổng bằng $3{,}25$.",
      checks: [{ expr: "Rational(5,2)+Rational(3,4)", expect: "Rational(13,4)" }],
      why: "Viết $2{,}5$ thành $2{,}50$, rồi cộng với $0{,}75$ được $3{,}25$.",
      stars: 1,
      ask: { kind: "number", value: 3.25, tolerance: 0.001 },
    },
    {
      prompt: "Tính $5-1{,}3$.",
      answer: "Hiệu bằng $3{,}7$.",
      checks: [{ expr: "5-Rational(13,10)", expect: "Rational(37,10)" }],
      why: "Viết $5$ thành $5{,}0$, mượn một đơn vị để trừ ở hàng phần mười.",
      stars: 1,
      ask: { kind: "number", value: 3.7, tolerance: 0.001 },
    },
    {
      prompt: "Một sợi dây dài $4{,}2$ mét, cắt đi $1{,}65$ mét. Còn lại bao nhiêu mét?",
      answer: "Còn lại $2{,}55$ mét.",
      checks: [{ expr: "Rational(42,10)-Rational(165,100)", expect: "Rational(51,20)" }],
      why: "Viết $4{,}2$ thành $4{,}20$, rồi trừ $1{,}65$ được $2{,}55$.",
      stars: 2,
      ask: { kind: "number", value: 2.55, tolerance: 0.001 },
    },
    {
      prompt: "Tính $12{,}4-3{,}75+0{,}6$.",
      answer: "Kết quả bằng $9{,}25$.",
      checks: [{ expr: "Rational(124,10)-Rational(375,100)+Rational(6,10)", expect: "37/4" }],
      why: "Làm từ trái sang phải: $12{,}4-3{,}75=8{,}65$, rồi $8{,}65+0{,}6=9{,}25$.",
      stars: 3,
      ask: { kind: "number", value: 9.25, tolerance: 0.001 },
    },
    {
      prompt: "Bạn Chi tính $3{,}7+2{,}45$ như sau: $37+245=282$, nên tổng là $2{,}82$. Kết quả đúng là bao nhiêu?",
      answer: "Kết quả đúng là $6{,}15$.",
      checks: [{ expr: "Rational(37,10)+Rational(245,100)", expect: "Rational(123,20)" }],
      why: "Phải đặt tính cho dấu phẩy thẳng cột và viết $3{,}7$ thành $3{,}70$, rồi $3{,}70+2{,}45=6{,}15$. Bạn Chi cộng như hai số tự nhiên. Nếu căn thẳng hàng ở bên phải mà không viết thêm chữ số $0$ thì coi $3{,}7$ như $3{,}07$ và ra $5{,}52$.",
      ask: { kind: "choice", options: ["$2{,}82$", "$5{,}52$", "$6{,}15$"], correct: 2 },
      stars: 3,
    },
  ],
  titleEn: "Adding and subtracting decimals",
};

export const chiaThapPhan: GradeLesson = {
  id: "chia-thap-phan",
  title: "Chia số thập phân",
  summary: "Chia một số thập phân cho một số tự nhiên thì chia như thường và đặt dấu phẩy vào thương khi bắt đầu hạ chữ số ở phần thập phân. Chia cho một số thập phân thì nhân cả số bị chia và số chia với $10$ hoặc $100$ để số chia thành số tự nhiên.",
  examples: [
    {
      prompt: "Tính $7{,}2:0{,}6$.",
      steps: [
        {
          claim: "Nhân cả hai số với $10$: phép chia trở thành $72:6$.",
          why: "Nhân số bị chia và số chia với cùng một số khác $0$ thì thương không đổi.",
        },
        { claim: "Ta có $72:6=12$.", why: "Số chia đã là số tự nhiên nên chia như bình thường." },
      ],
      ket: "Thương bằng $12$.",
      checks: [{ expr: "Rational(72,10)/Rational(6,10)", expect: "12" }],
    },
    {
      prompt: "Một ô tô đi $157{,}5$ kilômét hết $12{,}6$ lít xăng. Mỗi lít xăng đi được bao nhiêu kilômét?",
      steps: [
        {
          claim: "Dời dấu phẩy ở cả hai số sang phải một chữ số: $1575:126$.",
          why: "Nhân cả số bị chia và số chia với cùng một số thì thương không đổi.",
        },
        { claim: "Ta có $1575:126=12{,}5$.", why: R`Thử lại: $12{,}6\times 12{,}5=157{,}5$.` },
      ],
      ket: "Mỗi lít xăng đi được $12{,}5$ kilômét.",
      checks: [{ expr: "Rational(1575,10)/Rational(126,10)", expect: "Rational(25,2)" }],
    },
  ],
  drills: [
    {
      prompt: "Tính $8{,}4:4$.",
      answer: "Thương bằng $2{,}1$.",
      checks: [{ expr: "Rational(84,10)/4", expect: "Rational(21,10)" }],
      why: "Chia $8$ cho $4$ được $2$, đặt dấu phẩy, rồi chia $4$ phần mười cho $4$ được $1$.",
      stars: 1,
      ask: { kind: "number", value: 2.1, tolerance: 0.001 },
    },
    {
      prompt: "Tính $1{,}5:0{,}5$.",
      answer: "Thương bằng $3$.",
      checks: [{ expr: "Rational(3,2)/Rational(1,2)", expect: "3" }],
      why: "Nhân cả hai số với $10$ được $15:5=3$.",
      stars: 1,
      ask: { kind: "number", value: 3, tolerance: 0.001 },
    },
    {
      prompt: "Có $4{,}5$ lít dầu rót đều vào các chai, mỗi chai $0{,}75$ lít. Rót được bao nhiêu chai?",
      answer: "Rót được $6$ chai.",
      checks: [{ expr: "Rational(45,10)/Rational(75,100)", expect: "6" }],
      why: "Nhân cả hai số với $100$ được $450:75=6$.",
      stars: 2,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: "Tính $12{,}6:0{,}18$.",
      answer: "Thương bằng $70$.",
      checks: [{ expr: "Rational(126,10)/Rational(18,100)", expect: "70" }],
      why: R`Nhân cả số bị chia và số chia với $100$ để số chia thành số tự nhiên: $1\,260:18=70$.`,
      stars: 3,
      ask: { kind: "number", value: 70, tolerance: 0.001 },
    },
    {
      prompt: "Bạn Dũng tính $4{,}5:0{,}09$ bằng cách bỏ dấu phẩy ở số chia để được $4{,}5:9=0{,}5$. Kết quả đúng là bao nhiêu?",
      answer: "Kết quả đúng là $50$.",
      checks: [{ expr: "Rational(45,10)/Rational(9,100)", expect: "50" }],
      why: "Nhân cả số bị chia và số chia với $100$ thì giá trị phép chia không đổi: $4{,}5:0{,}09=450:9=50$. Bạn Dũng chỉ nhân số chia với $100$ mà không nhân số bị chia nên ra $0{,}5$. Nếu nhân hai số với hai số khác nhau, chẳng hạn $10$ và $100$, thì ra $5$.",
      ask: { kind: "choice", options: ["$0{,}5$", "$50$", "$5$"], correct: 1 },
      stars: 3,
    },
  ],
  titleEn: "Dividing decimals",
};

export const tongTi: GradeLesson = {
  id: "tong-ti",
  title: "Tìm hai số khi biết tổng và tỉ số",
  summary: "Vẽ hai số thành các phần bằng nhau theo tỉ số. Lấy tổng chia cho tổng số phần để tìm giá trị một phần, rồi nhân với số phần của mỗi số.",
  examples: [
    {
      prompt: R`Hai số có tổng $40$ và tỉ số $\frac{3}{5}$. Tìm hai số đó.`,
      steps: [
        {
          claim: "Số bé gồm $3$ phần, số lớn gồm $5$ phần, tất cả là $8$ phần.",
          why: R`Tỉ số $\frac{3}{5}$ nghĩa là chia số bé thành $3$ phần thì số lớn có $5$ phần như thế.`,
        },
        {
          claim: R`Một phần là $40:8=5$. Số bé là $5\times 3=15$, số lớn là $5\times 5=25$.`,
          why: "Tổng hai số ứng với cả $8$ phần bằng nhau.",
        },
      ],
      ket: "Hai số cần tìm là $15$ và $25$.",
      checks: [{ expr: "Rational(40,8)*3", expect: "15" }, { expr: "Rational(40,8)*5", expect: "25" }],
    },
    {
      prompt: R`Tổng số tuổi của hai mẹ con là $45$, tuổi con bằng $\frac{2}{7}$ tuổi mẹ. Tính tuổi mỗi người.`,
      steps: [
        {
          claim: "Coi tuổi con là $2$ phần thì tuổi mẹ là $7$ phần, tổng cộng $9$ phần.",
          why: R`Tỉ số $\frac{2}{7}$ cho biết cách chia tổng thành các phần bằng nhau.`,
        },
        {
          claim: R`Mỗi phần là $45:9=5$ tuổi, nên con $2\times 5=10$ tuổi, mẹ $7\times 5=35$ tuổi.`,
          why: "Thử lại: $10+35=45$, đúng bằng tổng số tuổi.",
        },
      ],
      ket: "Con $10$ tuổi, mẹ $35$ tuổi.",
      checks: [{ expr: "45/9*2", expect: "10" }, { expr: "45/9*7", expect: "35" }],
    },
  ],
  drills: [
    {
      prompt: R`Hai số có tổng $36$ và tỉ số $\frac{1}{2}$. Số bé bằng bao nhiêu?`,
      answer: "Số bé bằng $12$.",
      checks: [{ expr: "Rational(36,3)*1", expect: "12" }],
      why: "Tổng số phần là $3$, một phần là $36:3=12$, và số bé gồm $1$ phần.",
      stars: 1,
      ask: { kind: "number", value: 12, tolerance: 0.001 },
    },
    {
      prompt: R`Hai số có tổng $63$ và tỉ số $\frac{2}{7}$. Số lớn bằng bao nhiêu?`,
      answer: "Số lớn bằng $49$.",
      checks: [{ expr: "Rational(63,9)*7", expect: "49" }],
      why: "Tổng số phần là $9$, một phần là $7$, số lớn gồm $7$ phần nên bằng $49$.",
      stars: 1,
      ask: { kind: "number", value: 49, tolerance: 0.001 },
    },
    {
      prompt: R`Lớp có $32$ bạn, số bạn nam bằng $\frac{3}{5}$ số bạn nữ. Lớp có bao nhiêu bạn nữ?`,
      answer: "Lớp có $20$ bạn nữ.",
      checks: [{ expr: "Rational(32,8)*5", expect: "20" }],
      why: "Nam $3$ phần, nữ $5$ phần, một phần là $32:8=4$, nên nữ có $20$ bạn.",
      stars: 2,
      ask: { kind: "number", value: 20, tolerance: 0.001 },
    },
    {
      prompt: "Hai số có tổng $90$, số lớn gấp $4$ lần số bé. Hiệu hai số bằng bao nhiêu?",
      answer: "Hiệu hai số bằng $54$.",
      checks: [{ expr: "90/5*(4-1)", expect: "54" }],
      why: R`Tổng gồm $1+4=5$ phần, mỗi phần là $90:5=18$. Hiệu là $3$ phần, tức $3\times 18=54$.`,
      stars: 3,
      ask: { kind: "number", value: 54, tolerance: 0.001 },
    },
    {
      prompt: "Hai số có tổng $48$ và số lớn gấp $3$ lần số bé. Bạn Dũng lấy $48:3=16$ làm số bé. Số bé đúng là bao nhiêu?",
      answer: "Số bé đúng là $12$.",
      checks: [{ expr: "48/(1+3)", expect: "12" }],
      why: "Số bé là $1$ phần, số lớn là $3$ phần nên tổng có $1+3=4$ phần. Một phần là $48:4=12$, đó là số bé. Bạn Dũng chia cho $3$ mà quên tính phần của số bé. Chia cho $2$ thì ra $24$.",
      ask: { kind: "choice", options: ["$12$", "$16$", "$24$"], correct: 0 },
      stars: 3,
    },
  ],
  figure: "segment",
  titleEn: "Two numbers from their sum and ratio",
};

export const hieuTi: GradeLesson = {
  id: "hieu-ti",
  title: "Tìm hai số khi biết hiệu và tỉ số",
  summary: "Vẽ hai số thành các phần bằng nhau theo tỉ số. Lấy hiệu chia cho hiệu số phần để tìm giá trị một phần, rồi nhân với số phần của mỗi số.",
  examples: [
    {
      prompt: R`Hai số có hiệu $24$ và tỉ số $\frac{3}{5}$. Tìm hai số đó.`,
      steps: [
        {
          claim: "Số lớn hơn số bé $5-3=2$ phần, và $2$ phần ấy bằng $24$.",
          why: "Phần chênh lệch giữa hai số ứng với hiệu số phần.",
        },
        {
          claim: R`Một phần là $24:2=12$. Số bé là $12\times 3=36$, số lớn là $12\times 5=60$.`,
          why: "Biết một phần thì nhân với số phần của từng số.",
        },
      ],
      ket: "Hai số cần tìm là $36$ và $60$.",
      checks: [{ expr: "Rational(24,2)*3", expect: "36" }, { expr: "Rational(24,2)*5", expect: "60" }],
    },
    {
      prompt: R`Thùng thứ nhất có nhiều hơn thùng thứ hai $30$ quả cam. Số cam thùng thứ hai bằng $\frac{2}{5}$ thùng thứ nhất. Mỗi thùng có bao nhiêu quả?`,
      steps: [
        {
          claim: "Coi thùng thứ hai là $2$ phần thì thùng thứ nhất là $5$ phần, hơn nhau $3$ phần.",
          why: "Hiệu số phần ứng với số cam hơn nhau.",
        },
        {
          claim: "Mỗi phần là $30:3=10$ quả, nên thùng thứ hai có $20$ quả, thùng thứ nhất có $50$ quả.",
          why: "Thử lại: $50-20=30$, đúng bằng số cam hơn nhau.",
        },
      ],
      ket: "Thùng thứ nhất có $50$ quả, thùng thứ hai có $20$ quả.",
      checks: [{ expr: "30/3*5", expect: "50" }],
    },
  ],
  drills: [
    {
      prompt: R`Hai số có hiệu $10$ và tỉ số $\frac{1}{3}$. Số bé bằng bao nhiêu?`,
      answer: "Số bé bằng $5$.",
      checks: [{ expr: "Rational(10,2)*1", expect: "5" }],
      why: "Hiệu số phần là $2$, một phần là $10:2=5$, số bé gồm $1$ phần.",
      stars: 1,
      ask: { kind: "number", value: 5, tolerance: 0.001 },
    },
    {
      prompt: R`Hai số có hiệu $18$ và tỉ số $\frac{2}{5}$. Số lớn bằng bao nhiêu?`,
      answer: "Số lớn bằng $30$.",
      checks: [{ expr: "Rational(18,3)*5", expect: "30" }],
      why: "Hiệu số phần là $3$, một phần là $6$, số lớn gồm $5$ phần nên bằng $30$.",
      stars: 1,
      ask: { kind: "number", value: 30, tolerance: 0.001 },
    },
    {
      prompt: R`Mẹ hơn con $28$ tuổi, tuổi con bằng $\frac{1}{5}$ tuổi mẹ. Mẹ bao nhiêu tuổi?`,
      answer: "Mẹ $35$ tuổi.",
      checks: [{ expr: "Rational(28,4)*5", expect: "35" }],
      why: "Hiệu số phần là $4$, một phần là $28:4=7$, tuổi mẹ gồm $5$ phần nên là $35$.",
      stars: 2,
      ask: { kind: "number", value: 35, tolerance: 0.001 },
    },
    {
      prompt: R`Mảnh đất hình chữ nhật có chiều dài hơn chiều rộng $9$ m, chiều rộng bằng $\frac{2}{5}$ chiều dài. Chu vi mảnh đất bằng bao nhiêu mét?`,
      answer: "Chu vi bằng $42$ mét.",
      checks: [{ expr: "2*(9/(5-2)*5+9/(5-2)*2)", expect: "42" }],
      why: R`Hiệu là $5-2=3$ phần, mỗi phần là $9:3=3$ m. Dài $15$ m, rộng $6$ m, chu vi là $2\times(15+6)=42$ m.`,
      stars: 3,
      ask: { kind: "number", value: 42, tolerance: 0.001 },
    },
    {
      prompt: "Hai số có hiệu $24$ và số lớn gấp $4$ lần số bé. Bạn Hà lấy $24:4=6$ làm số bé. Số bé đúng là bao nhiêu?",
      answer: "Số bé đúng là $8$.",
      checks: [{ expr: "24/(4-1)", expect: "8" }],
      why: "Số lớn hơn số bé $4-1=3$ phần nên hiệu $24$ ứng với $3$ phần. Một phần là $24:3=8$, đó là số bé. Bạn Hà chia cho tổng số phần của số lớn mà không trừ đi phần của số bé. Chia cho $2$ thì ra $12$.",
      ask: { kind: "choice", options: ["$6$", "$12$", "$8$"], correct: 2 },
      stars: 3,
    },
  ],
  figure: "segment",
  titleEn: "Two numbers from their difference and ratio",
};

export const chuyenDong2: GradeLesson = {
  id: "chuyen-dong-2",
  title: "Chuyển động ngược chiều và cùng chiều",
  summary: "Hai vật đi ngược chiều lại gần nhau với tốc độ bằng tổng hai vận tốc. Hai vật đi cùng chiều, vật sau đuổi vật trước, thì lại gần nhau với tốc độ bằng hiệu hai vận tốc.",
  examples: [
    {
      prompt: "Hai xe cùng xuất phát từ hai tỉnh cách nhau $180$ km và đi ngược chiều nhau, vận tốc $40$ km/giờ và $50$ km/giờ. Sau mấy giờ hai xe gặp nhau?",
      steps: [
        {
          claim: "Mỗi giờ hai xe lại gần nhau $40+50=90$ km.",
          why: "Đi ngược chiều thì khoảng cách giảm bằng tổng hai vận tốc.",
        },
        {
          claim: "Thời gian gặp nhau là $180:90=2$ giờ.",
          why: "Chia khoảng cách ban đầu cho quãng đường mà hai xe cùng lại gần trong một giờ.",
        },
      ],
      ket: "Sau $2$ giờ hai xe gặp nhau.",
      checks: [{ expr: "180/(40+50)", expect: "2" }],
    },
    {
      prompt: "Xe thứ nhất chạy $30$ km/giờ. Cùng lúc, xe thứ hai ở phía sau cách $60$ km chạy cùng chiều với vận tốc $50$ km/giờ. Sau mấy giờ xe thứ hai đuổi kịp xe thứ nhất?",
      steps: [
        {
          claim: "Mỗi giờ xe thứ hai lại gần xe thứ nhất $50-30=20$ km.",
          why: "Đi cùng chiều thì khoảng cách giảm bằng hiệu hai vận tốc.",
        },
        {
          claim: "Thời gian đuổi kịp là $60:20=3$ giờ.",
          why: "Chia khoảng cách ban đầu cho quãng đường lại gần trong một giờ.",
        },
      ],
      ket: "Sau $3$ giờ xe thứ hai đuổi kịp xe thứ nhất.",
      checks: [{ expr: "60/(50-30)", expect: "3" }],
    },
  ],
  drills: [
    {
      prompt: "Hai xe đi ngược chiều từ hai nơi cách nhau $240$ km, vận tốc $50$ km/giờ và $70$ km/giờ. Sau mấy giờ hai xe gặp nhau?",
      answer: "Sau $2$ giờ hai xe gặp nhau.",
      checks: [{ expr: "240/(50+70)", expect: "2" }],
      why: "Mỗi giờ hai xe lại gần nhau $50+70=120$ km, nên thời gian là $240:120=2$ giờ.",
      stars: 1,
      ask: { kind: "number", value: 2, tolerance: 0.001 },
    },
    {
      prompt: "Xe máy chạy $45$ km/giờ và ô tô chạy $60$ km/giờ cùng chiều, ô tô ở sau xe máy $90$ km. Sau mấy giờ ô tô đuổi kịp xe máy?",
      answer: "Sau $6$ giờ ô tô đuổi kịp xe máy.",
      checks: [{ expr: "90/(60-45)", expect: "6" }],
      why: "Mỗi giờ ô tô lại gần xe máy $60-45=15$ km, nên thời gian là $90:15=6$ giờ.",
      stars: 1,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: "Hai xe cách nhau $200$ km, đi ngược chiều với vận tốc $40$ km/giờ và $60$ km/giờ. Chỗ hai xe gặp nhau cách nơi xuất phát của xe chậm bao nhiêu ki-lô-mét?",
      answer: "Cách $80$ km.",
      checks: [{ expr: "200/(40+60)*40", expect: "80" }],
      why: R`Hai xe gặp nhau sau $200:100=2$ giờ, xe chậm đi được $40\times2=80$ km.`,
      stars: 2,
      ask: { kind: "number", value: 80, tolerance: 0.001 },
    },
    {
      prompt: "Hai người đi xe đạp ngược chiều từ hai bến cách nhau $63$ km, vận tốc $12$ km/giờ và $9$ km/giờ. Họ cùng xuất phát lúc $7$ giờ. Hai người gặp nhau lúc mấy giờ?",
      answer: "Hai người gặp nhau lúc $10$ giờ.",
      checks: [{ expr: "7+63/(12+9)", expect: "10" }],
      why: "Hai người lại gần nhau với tốc độ $12+9=21$ km/giờ. Thời gian gặp là $63:21=3$ giờ, nên gặp lúc $7+3=10$ giờ.",
      stars: 3,
      ask: { kind: "number", value: 10, tolerance: 0.001 },
    },
    {
      prompt: "Hai xe đi ngược chiều lại gần nhau từ hai nơi cách nhau $300$ kilômét, vận tốc $40$ và $60$ kilômét mỗi giờ. Bạn Khoa tính thời gian gặp nhau bằng $300:(60-40)=15$ giờ. Thời gian đúng là bao nhiêu?",
      answer: "Thời gian đúng là $3$ giờ.",
      checks: [{ expr: "300/(40+60)", expect: "3" }],
      why: "Hai xe đi ngược chiều thì lại gần nhau với tốc độ bằng tổng hai vận tốc: $40+60=100$ kilômét mỗi giờ. Thời gian là $300:100=3$ giờ. Bạn Khoa lấy hiệu hai vận tốc, đó là cách tính cho hai xe cùng chiều. Chỉ dùng vận tốc $60$ thì ra $5$ giờ.",
      ask: { kind: "choice", options: ["$3$ giờ.", "$15$ giờ.", "$5$ giờ."], correct: 0 },
      stars: 3,
    },
  ],
  titleEn: "Motion in opposite and the same direction",
};

export const laiLo: GradeLesson = {
  id: "lai-lo",
  title: "Bài toán về lãi và lỗ",
  summary: "Lãi bằng giá bán trừ giá vốn khi giá bán lớn hơn giá vốn. Tỉ số phần trăm lãi so với giá vốn bằng tiền lãi chia giá vốn rồi nhân $100$.",
  examples: [
    {
      prompt: "Một cửa hàng mua áo giá $200$ nghìn đồng và bán giá $250$ nghìn đồng. Lãi bao nhiêu phần trăm so với giá vốn?",
      steps: [
        { claim: "Tiền lãi là $250-200=50$ nghìn đồng.", why: "Lãi bằng giá bán trừ giá vốn." },
        {
          claim: R`Tỉ số phần trăm lãi là $\frac{50}{200}\times100=25$.`,
          why: "So sánh tiền lãi với giá vốn, rồi nhân $100$ để ra phần trăm.",
        },
      ],
      ket: R`Cửa hàng lãi $25\%$ so với giá vốn.`,
      checks: [{ expr: "Rational(50,200)*100", expect: "25" }],
    },
    {
      prompt: R`Một người bán hàng lãi $20\%$ so với giá vốn, giá vốn là $150$ nghìn đồng. Giá bán là bao nhiêu nghìn đồng?`,
      steps: [
        { claim: R`Tiền lãi là $150\times20:100=30$ nghìn đồng.`, why: R`Tiền lãi bằng $20\%$ của giá vốn.` },
        { claim: "Giá bán là $150+30=180$ nghìn đồng.", why: "Giá bán bằng giá vốn cộng tiền lãi." },
      ],
      ket: "Giá bán là $180$ nghìn đồng.",
      checks: [{ expr: "150*20/100+150", expect: "180" }],
    },
  ],
  drills: [
    {
      prompt: "Mua giá $80$ nghìn đồng, bán giá $100$ nghìn đồng. Lãi bao nhiêu phần trăm so với giá vốn?",
      answer: R`Lãi $25\%$.`,
      checks: [{ expr: "(100-80)*100/80", expect: "25" }],
      why: R`Tiền lãi là $20$ nghìn đồng, và $\frac{20}{80}=0{,}25$, tức $25\%$.`,
      stars: 1,
      ask: { kind: "number", value: 25, tolerance: 0.001 },
    },
    {
      prompt: R`Giá vốn là $50$ nghìn đồng, bán lãi $30\%$. Giá bán là bao nhiêu nghìn đồng?`,
      answer: "Giá bán là $65$ nghìn đồng.",
      checks: [{ expr: "50*130/100", expect: "65" }],
      why: R`Giá bán bằng $130\%$ giá vốn: $50\times1{,}3=65$.`,
      stars: 1,
      ask: { kind: "number", value: 65, tolerance: 0.001 },
    },
    {
      prompt: R`Một món hàng bán với giá $90$ nghìn đồng thì lỗ $10\%$ so với giá vốn. Giá vốn là bao nhiêu nghìn đồng?`,
      answer: "Giá vốn là $100$ nghìn đồng.",
      checks: [{ expr: "90/Rational(9,10)", expect: "100" }],
      why: R`Giá bán bằng $90\%$ giá vốn nên giá vốn là $90:0{,}9=100$.`,
      stars: 2,
      ask: { kind: "number", value: 100, tolerance: 0.001 },
    },
    {
      prompt: R`Cửa hàng bán hai món cùng giá bán $120$ nghìn đồng. Món thứ nhất lãi $20\%$ so với giá vốn, món thứ hai lỗ $20\%$ so với giá vốn. Bán cả hai món thì cửa hàng lỗ bao nhiêu nghìn đồng?`,
      answer: "Cửa hàng lỗ $10$ nghìn đồng.",
      checks: [{ expr: "(120/Rational(120,100)+120/Rational(80,100))-240", expect: "10" }],
      why: "Giá vốn món thứ nhất là $120:1{,}2=100$, món thứ hai là $120:0{,}8=150$. Tổng vốn là $250$, tổng bán là $240$ nên lỗ $10$ nghìn đồng.",
      stars: 3,
      ask: { kind: "number", value: 10, tolerance: 0.001 },
    },
    {
      prompt: R`Mua một món hàng giá $60$ nghìn đồng, bán giá $75$ nghìn đồng. Bạn Lan tính lãi bằng $15:75=20\%$. Tỉ số phần trăm lãi so với giá vốn đúng là bao nhiêu?`,
      answer: R`Lãi đúng là $25\%$ so với giá vốn.`,
      checks: [{ expr: "Rational(75-60,60)*100", expect: "25" }],
      why: R`Tiền lãi là $75-60=15$ nghìn đồng và phải chia cho giá vốn: $15:60=25\%$. Bạn Lan chia cho giá bán nên ra $20\%$. Còn $15\%$ là lấy số tiền lãi $15$ nghìn đồng làm số phần trăm.`,
      ask: { kind: "choice", options: [R`$25\%$`, R`$20\%$`, R`$15\%$`], correct: 0 },
      stars: 3,
    },
  ],
  titleEn: "Profit and loss problems",
};
