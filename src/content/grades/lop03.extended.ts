import { lop03 as source } from "./lop03.ts";
import { extendBook, lessonReader } from "./merge.ts";
import { lop3BaiToan } from "./lopExtraPrimary.ts";
import type { GradeBook, GradeDrill } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

const lesson = lessonReader(source);
const lop03Base: GradeBook = {
  grade: 3,
  band: "tieu-hoc",
  title: "Số đến 100 000, bảng nhân và phép chia, một phần mấy, đo lường, diện tích và hình tròn.",
  chapters: [
    chuong("so-100000", "Các số đến 100 000", [
      lesson("doc-100000"),
      lesson("lam-tron-3"),
      lesson("so-la-ma"),
    ]),
    chuong("nhan-chia", "Nhân và chia", [
      lesson("nhan-hai-chu"),
      lesson("chia-du"),
      bai(
        "bang-nhan-3-9",
        "Bảng nhân từ $3$ đến $9$",
        R`Mỗi bảng nhân là một dãy đếm thêm đều: bảng nhân $6$ là $6;\ 12;\ 18;\ 24$ và cứ thế thêm $6$. Đổi chỗ hai thừa số thì tích không đổi, nên $7\times 8$ và $8\times 7$ đều bằng $56$.`,
        [vd(
          R`Mỗi hộp có $6$ cái bánh. Hỏi $7$ hộp có bao nhiêu cái bánh?`,
          [
            buoc(R`Bảy hộp là bảy lần số $6$, viết $6\times 7$.`, R`Các hộp có số bánh bằng nhau nên dùng phép nhân.`),
            buoc(R`Ta có $6\times 7=42$.`, R`Từ $6\times 5=30$, thêm hai lần $6$ nữa là $42$.`),
          ],
          R`Bảy hộp có $42$ cái bánh.`,
          [{ expr: "6*7", expect: "42" }],
        )],
        [
          luyen(R`Tính $8\times 9$.`, R`Tích bằng $72$.`, [{ expr: "8*9", expect: "72" }], R`Từ $8\times 10=80$, bớt đi một lần $8$ thì còn $72$.`),
          luyen(R`Tính $7\times 7$.`, R`Tích bằng $49$.`, [{ expr: "7*7", expect: "49" }], R`Từ $7\times 5=35$, thêm hai lần $7$ là $14$, được $49$.`),
          luyen(R`Một tuần có $7$ ngày. Hỏi $4$ tuần có bao nhiêu ngày?`, R`Bốn tuần có $28$ ngày.`, [{ expr: "7*4", expect: "28" }], R`Bốn lần $7$ ngày là $28$ ngày.`),
        ],
        {
          figure: "count",
          whyTrue: R`Bảng nhân nào cũng dựng được từ phép cộng lặp. Không cần nhớ rời từng dòng: từ một tích đã biết, thêm hoặc bớt một lần thừa số là ra tích bên cạnh.`,
          pitfalls: R`Nhầm $6\times 8$ với $7\times 8$ vì hai kết quả $48$ và $56$ đứng gần nhau. Kiểm tra bằng cách thêm một lần $8$ vào $48$.`,
        },
      ),
      bai(
        "chia-ba-chu",
        "Chia số có ba chữ số cho số có một chữ số",
        R`Chia lần lượt từ hàng trăm, đến hàng chục, rồi hàng đơn vị. Phần còn dư ở một hàng được đổi sang hàng liền sau và gộp vào để chia tiếp.`,
        [vd(
          R`Tính $936:4$.`,
          [
            buoc(R`Hàng trăm: $9$ chia $4$ được $2$, dư $1$. Gộp với hàng chục thành $13$.`, R`Một trăm còn dư đổi thành mười chục, cộng với $3$ chục là $13$ chục.`),
            buoc(R`Tiếp tục: $13$ chia $4$ được $3$, dư $1$. Gộp thành $16$, chia $4$ được $4$. Thương là $234$.`, R`Một chục còn dư đổi thành mười đơn vị, cộng với $6$ đơn vị là $16$.`),
          ],
          R`Thương bằng $234$.`,
          [{ expr: "936/4", expect: "234" }],
        )],
        [
          luyen(R`Tính $848:4$.`, R`Thương bằng $212$.`, [{ expr: "848/4", expect: "212" }], R`Chia từng hàng: $8:4=2$, $4:4=1$, $8:4=2$.`),
          luyen(R`Tính $375:5$.`, R`Thương bằng $75$.`, [{ expr: "375/5", expect: "75" }], R`Hàng trăm $3$ không đủ chia cho $5$, nên lấy $37$ chia $5$ được $7$ dư $2$, rồi $25$ chia $5$ được $5$.`),
          luyen(R`Có $126$ quyển vở chia đều cho $3$ lớp. Mỗi lớp được bao nhiêu quyển?`, R`Mỗi lớp được $42$ quyển.`, [{ expr: "126/3", expect: "42" }], R`Lấy $12$ chia $3$ được $4$, rồi $6$ chia $3$ được $2$, thương là $42$.`),
        ],
        {
          whyTrue: R`Số $936$ gồm $9$ trăm, $3$ chục và $6$ đơn vị. Chia đều từng loại, loại nào còn thừa thì đổi ra loại nhỏ hơn rồi chia tiếp, nên không bỏ sót phần nào.`,
          pitfalls: R`Bỏ quên chữ số $0$ ở giữa thương. Với $612:6$, sau khi chia hàng trăm, hàng chục $1$ không đủ chia nên phải viết $0$ vào thương, kết quả là $102$.`,
        },
      ),
    ]),
    chuong("mot-phan", "Một phần mấy", [
      lesson("phan-nho"),
      lesson("phan-lon"),
    ]),
    chuong("do", "Đơn vị đo và chu vi", [
      lesson("don-vi-do"),
      lesson("chu-vi-3"),
    ]),
    chuong("hinh-3", "Trung điểm, hình tròn và bảng số liệu", [
      lesson("trung-diem"),
      lesson("hinh-tron-3"),
      lesson("bang-so-lieu"),
    ]),
    chuong("kha-nang", "Khả năng xảy ra", [
      lesson("chan-chan"),
      lesson("so-kha-nang"),
    ]),
    chuong("dien-tich-khoi-luong-3", "Diện tích, khối lượng và dung tích", [
      bai(
        "dien-tich-3",
        "Diện tích hình chữ nhật và hình vuông",
        R`Xentimét vuông là diện tích của hình vuông cạnh $1$ xentimét. Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng, cùng một đơn vị đo. Diện tích hình vuông bằng cạnh nhân cạnh.`,
        [vd(
          R`Hình chữ nhật dài $5$ xentimét và rộng $3$ xentimét. Diện tích bằng bao nhiêu xentimét vuông?`,
          [
            buoc(R`Chia hình thành $3$ hàng, mỗi hàng $5$ ô vuông cạnh $1$ xentimét.`, R`Mỗi ô vuông nhỏ có diện tích đúng một xentimét vuông.`),
            buoc(R`Số ô là $5\times 3=15$.`, R`Các hàng có số ô bằng nhau nên đếm bằng phép nhân.`),
          ],
          R`Diện tích bằng $15$ xentimét vuông.`,
          [{ expr: "5*3", expect: "15" }],
        )],
        [
          luyen(R`Hình vuông cạnh $4$ xentimét có diện tích bao nhiêu xentimét vuông?`, R`Diện tích bằng $16$ xentimét vuông.`, [{ expr: "4*4", expect: "16" }], R`Hình vuông có $4$ hàng, mỗi hàng $4$ ô, tức $16$ ô.`),
          luyen(R`Hình chữ nhật dài $8$ xentimét và rộng $2$ xentimét. Tính diện tích.`, R`Diện tích bằng $16$ xentimét vuông.`, [{ expr: "8*2", expect: "16" }], R`Lấy chiều dài nhân chiều rộng: $8\times 2=16$.`),
          luyen(R`Hình chữ nhật có diện tích $24$ xentimét vuông và chiều rộng $4$ xentimét. Chiều dài bằng bao nhiêu xentimét?`, R`Chiều dài bằng $6$ xentimét.`, [{ expr: "24/4", expect: "6" }], R`Diện tích bằng dài nhân rộng, nên chiều dài bằng $24:4=6$.`),
        ],
        {
          figure: "rect",
          whyTrue: R`Diện tích đếm số ô vuông đơn vị phủ kín hình. Hình chữ nhật xếp được thành các hàng ô bằng nhau, nên số ô bằng số ô mỗi hàng nhân với số hàng.`,
          pitfalls: R`Nhầm diện tích với chu vi. Chu vi đo đường viền bằng xentimét, diện tích đo phần bên trong bằng xentimét vuông.`,
        },
      ),
      bai(
        "gam-ml",
        "Gam và mililít",
        R`Một kilôgam bằng $1000$ gam. Một lít bằng $1000$ mililít. Gam dùng cho vật nhẹ, mililít dùng cho lượng chất lỏng nhỏ.`,
        [vd(
          R`Một gói đường nặng $500$ gam. Hai gói như thế nặng bao nhiêu gam, và bằng bao nhiêu kilôgam?`,
          [
            buoc(R`Hai gói nặng $500\times 2=1000$ gam.`, R`Hai gói bằng nhau nên lấy khối lượng một gói nhân với $2$.`),
            buoc(R`Vì $1000$ gam bằng $1$ kilôgam nên hai gói nặng $1$ kilôgam.`, R`Cứ đủ $1000$ gam thì đổi được thành một kilôgam.`),
          ],
          R`Hai gói nặng $1000$ gam, tức $1$ kilôgam.`,
          [{ expr: "500*2", expect: "1000" }],
        )],
        [
          luyen(R`Đổi $3$ kilôgam ra gam.`, R`Bằng $3000$ gam.`, [{ expr: "3*1000", expect: "3000" }], R`Mỗi kilôgam là $1000$ gam, ba kilôgam là $3000$ gam.`),
          luyen(R`Chai nước có $1000$ mililít, đã uống $250$ mililít. Còn lại bao nhiêu mililít?`, R`Còn lại $750$ mililít.`, [{ expr: "1000-250", expect: "750" }], R`Lấy lượng ban đầu trừ lượng đã uống: $1000-250=750$.`),
          luyen(R`Mỗi cốc chứa $200$ mililít. Cần mấy cốc để rót hết $1$ lít nước?`, R`Cần $5$ cốc.`, [{ expr: "1000/200", expect: "5" }], R`Một lít là $1000$ mililít, và $1000:200=5$.`),
        ],
        {
          whyTrue: R`Tiền tố kilô nghĩa là một nghìn và mili nghĩa là một phần nghìn. Vì thế kilôgam gấp gam $1000$ lần, còn lít gấp mililít $1000$ lần.`,
          pitfalls: R`Đổi kilôgam ra gam bằng cách nhân với $100$. Bậc đổi ở đây là $1000$.`,
        },
      ),
    ]),
  ],
};

/** Bài luyện thứ tư của từng bài, thêm vào cuối danh sách bài luyện có sẵn. */
const thuTu: Record<string, GradeDrill> = {
  "doc-100000": luyen(R`Số gồm $4$ chục nghìn, $2$ nghìn và $5$ trăm là số nào?`, R`Số đó là $42\,500$.`, [{ expr: "4*10000+2*1000+5*100", expect: "42500" }], R`Ghép các hàng lại: $40\,000+2\,000+500=42\,500$.`),
  "lam-tron-3": luyen(R`Làm tròn $4\,560$ đến hàng nghìn.`, R`Kết quả là $5\,000$.`, [{ expr: "round(4560,-3)", expect: "5000" }], R`Số trăm là $5$, từ $5$ trở lên thì làm tròn lên, nên $4\,560$ thành $5\,000$.`),
  "so-la-ma": luyen(R`Số La Mã $XVIII$ bằng bao nhiêu?`, R`Bằng $18$.`, [{ expr: "10+5+1+1+1", expect: "18" }], R`Chữ $X$ là $10$, chữ $V$ là $5$, ba chữ $I$ là $3$. Cộng lại: $10+5+3=18$.`),
  "nhan-hai-chu": luyen(R`Tính $23\times 4$.`, R`Tích bằng $92$.`, [{ expr: "23*4", expect: "92" }], R`Nhân từng hàng: $20\times 4=80$ và $3\times 4=12$. Cộng lại $80+12=92$.`),
  "chia-du": luyen(R`Có $29$ cái kẹo chia vào các túi, mỗi túi $6$ cái. Được mấy túi đầy và dư mấy cái?`, R`Được $4$ túi đầy và dư $5$ cái.`, [{ expr: "29-6*4", expect: "5" }], R`Bốn túi dùng $6\times 4=24$ cái. Số kẹo dư là $29-24=5$.`),
  "bang-nhan-3-9": luyen(R`Mỗi hộp có $9$ cái bánh. Hỏi có $6$ hộp như thế thì có bao nhiêu cái bánh?`, R`Có $54$ cái bánh.`, [{ expr: "9*6", expect: "54" }], R`Mỗi hộp $9$ cái, có $6$ hộp nên lấy $9\times 6=54$.`),
  "chia-ba-chu": luyen(R`Tính $936:3$.`, R`Thương bằng $312$.`, [{ expr: "936/3", expect: "312" }], R`Chia từng hàng: $9:3=3$, $3:3=1$, $6:3=2$. Được $312$.`),
  "phan-lon": luyen(R`Một phần năm của $35$ bằng bao nhiêu?`, R`Kết quả bằng $7$.`, [{ expr: "35/5", expect: "7" }], R`Lấy một phần năm là chia cho $5$: $35:5=7$.`),
  "don-vi-do": luyen(R`Đổi $3$ ki-lô-mét ra mét.`, R`Bằng $3\,000$ mét.`, [{ expr: "3*1000", expect: "3000" }], R`Một ki-lô-mét bằng $1\,000$ mét nên $3\times 1\,000=3\,000$.`),
  "chu-vi-3": luyen(R`Hình chữ nhật dài $12$ xentimét và rộng $5$ xentimét. Chu vi bằng bao nhiêu xentimét?`, R`Chu vi bằng $34$ xentimét.`, [{ expr: "(12+5)*2", expect: "34" }], R`Chu vi bằng nửa chu vi nhân hai: $(12+5)\times 2=34$.`),
  "trung-diem": luyen(R`Cho $M$ là trung điểm của $AB$ và $AM=9$ xentimét. Điểm $N$ nằm trên $MB$ sao cho $MN=4$ xentimét. Đoạn $NB$ dài bao nhiêu?`, R`Đoạn $NB$ dài $5$ xentimét.`, [{ expr: "9-4", expect: "5" }], R`Vì $M$ là trung điểm nên $MB=AM=9$. Rồi $NB=MB-MN=9-4=5$.`),
  "hinh-tron-3": luyen(R`Hai hình tròn có bán kính $3$ xentimét và $5$ xentimét. Đường kính hình lớn hơn đường kính hình bé bao nhiêu xentimét?`, R`Hơn $4$ xentimét.`, [{ expr: "5*2-3*2", expect: "4" }], R`Đường kính gấp đôi bán kính: $10$ và $6$. Hiệu là $10-6=4$.`),
  "bang-so-lieu": luyen(R`Tuần một bán $15$ quyển vở, tuần hai bán $18$ quyển. Tuần ba bán nhiều hơn tuần hai $7$ quyển. Cả ba tuần bán bao nhiêu quyển?`, R`Cả ba tuần bán $58$ quyển.`, [{ expr: "15+18+(18+7)", expect: "58" }], R`Tuần ba bán $18+7=25$ quyển. Cả ba tuần: $15+18+25=58$.`),
  "chan-chan": luyen(R`Số liệu giả định. Hộp có $5$ thẻ ghi các số từ $1$ đến $5$. Rút một thẻ, thẻ đó ghi số bé hơn $6$ là việc gì?`, R`Đó là việc chắc chắn.`, [{ expr: "6-5", expect: "1" }], R`Số lớn nhất trên thẻ là $5$ và $6-5=1$ lớn hơn $0$. Thẻ nào cũng bé hơn $6$.`),
  "so-kha-nang": luyen(R`Số liệu giả định. Túi có $4$ bi đỏ, $4$ bi xanh và $2$ bi vàng. Màu nào ít có khả năng được rút nhất?`, R`Bi vàng ít có khả năng nhất.`, [{ expr: "4-2", expect: "2" }], R`Bi vàng ít hơn mỗi màu kia $4-2=2$ viên, nên rút được bi vàng khó nhất.`),
  "dien-tich-3": luyen(R`Hình vuông có chu vi $20$ xentimét. Diện tích hình vuông bằng bao nhiêu xentimét vuông?`, R`Diện tích bằng $25$ xentimét vuông.`, [{ expr: "(20/4)*(20/4)", expect: "25" }], R`Cạnh hình vuông là $20:4=5$. Diện tích là $5\times 5=25$.`),
  "gam-ml": luyen(R`Bao đường nặng $2$ kilôgam $500$ gam. Bao đường nặng bao nhiêu gam?`, R`Nặng $2\,500$ gam.`, [{ expr: "2*1000+500", expect: "2500" }], R`Đổi $2$ kilôgam ra $2\,000$ gam rồi cộng $500$ gam được $2\,500$ gam.`),
  "rut-ve-don-vi": luyen(R`Mua $4$ quyển vở hết $28$ nghìn đồng. Mua $7$ quyển vở như thế hết bao nhiêu nghìn đồng?`, R`Hết $49$ nghìn đồng.`, [{ expr: "28/4*7", expect: "49" }], R`Một quyển giá $28:4=7$ nghìn đồng. Bảy quyển giá $7\times 7=49$ nghìn đồng.`),
  "hai-buoc": luyen(R`Mẹ mua $3$ hộp bánh, mỗi hộp $8$ cái. Cả nhà ăn hết $11$ cái. Còn lại bao nhiêu cái bánh?`, R`Còn lại $13$ cái bánh.`, [{ expr: "3*8-11", expect: "13" }], R`Mẹ mua $3\times 8=24$ cái. Ăn $11$ cái nên còn $24-11=13$ cái.`),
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
  "doc-100000": {
    prompt: R`Số lớn chia thành các hàng: chục nghìn, nghìn, trăm, chục, đơn vị. Hàng nào không có thì viết chữ số $0$ để giữ chỗ. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Số gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị là $40\,000+5\,000+30+2=45\,032$, hàng trăm không có nên viết $0$; nếu bỏ chữ số $0$ thì thành $4\,532$ là số khác. Ba chục nghìn là $30\,000$. Số $100\,000$ hơn $99\,999$ đúng $1$ đơn vị.`,
    checks: [{ expr: "40000+5000+30+2", expect: "45032" }, { expr: "3*10000", expect: "30000" }, { expr: "100000-99999", expect: "1" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Số $4\,532$ cũng gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị.`,
        R`Số gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị là $45\,032$.`,
        R`Ba chục nghìn bằng $30\,000$.`,
        R`Số $100\,000$ hơn số $99\,999$ là $10$ đơn vị.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "lam-tron-3": {
    prompt: R`Làm tròn là tìm số tròn gần nhất: nhìn chữ số ngay bên phải hàng cần làm tròn, từ $5$ trở lên thì làm tròn lên, nhỏ hơn $5$ thì làm tròn xuống. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Số $46$ có chữ số hàng đơn vị là $6$, từ $5$ trở lên nên làm tròn lên $50$. Số $820$ có chữ số hàng chục là $2$, nhỏ hơn $5$ nên làm tròn xuống $800$, không phải $900$. Số $74$ có chữ số hàng đơn vị là $4$ nên làm tròn xuống $70$. Số $4\,560$ có chữ số hàng trăm là $5$ nên làm tròn lên $5\,000$.`,
    checks: [{ expr: "floor(46/10+1/2)*10", expect: "50" }, { expr: "floor(820/100+1/2)*100", expect: "800" }, { expr: "floor(74/10+1/2)*10", expect: "70" }, { expr: "floor(4560/1000+1/2)*1000", expect: "5000" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Làm tròn $820$ đến hàng trăm được $900$.`,
        R`Làm tròn $74$ đến hàng chục được $80$.`,
        R`Làm tròn $4\,560$ đến hàng nghìn được $5\,000$.`,
        R`Làm tròn $46$ đến hàng chục được $50$.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "so-la-ma": {
    prompt: R`Số La Mã: $I$ là $1$, $V$ là $5$, $X$ là $10$. Chữ nhỏ đứng sau chữ lớn thì cộng, chữ nhỏ đứng trước chữ lớn thì trừ. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Chữ $I$ đứng trước $V$ thì trừ: $IV=5-1=4$, không phải $6$. Còn $VI=5+1=6$ vì $I$ đứng sau. Số $XV=10+5=15$, không phải $14$, và $XVIII=10+5+1+1+1=18$ đúng.`,
    checks: [{ expr: "5-1", expect: "4" }, { expr: "10+5", expect: "15" }, { expr: "5+1", expect: "6" }, { expr: "10+5+1+1+1", expect: "18" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$XV=14$.`,
        R`$XVIII=18$.`,
        R`$VI=6$.`,
        R`$IV=6$.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "nhan-hai-chu": {
    prompt: R`Khi nhân số có hai chữ số với số có một chữ số, ta nhân hàng đơn vị trước rồi nhân hàng chục, nhớ cộng số nhớ vào tích hàng chục. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Với $23\times 4$: hàng đơn vị $3\times 4=12$ viết $2$ nhớ $1$; hàng chục $2\times 4=8$ thêm $1$ là $9$; được $92$. Quên số nhớ sẽ ra $82$, sai. Ngoài ra $25\times 4=100$ chứ không phải $90$, còn $12\times 3=36$ đúng.`,
    checks: [{ expr: "23*4", expect: "92" }, { expr: "25*4", expect: "100" }, { expr: "12*3", expect: "36" }, { expr: "2*4+1", expect: "9" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$25\times 4=90$.`,
        R`$23\times 4=92$.`,
        R`$23\times 4=82$.`,
        R`$12\times 3=36$.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "chia-du": {
    prompt: R`Không phải phép chia nào cũng chia hết. Phép chia có dư luôn có số dư nhỏ hơn số chia. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Chia $17$ cho $5$ được $3$ vì $5\times 3=15$, còn dư $2$ và $2<5$. Với $18:5$ thương phải là $3$ dư $3$, không thể là $2$ dư $8$ vì số dư $8$ lớn hơn số chia. Với $29:6$ thương là $4$ dư $5$, vì $6\times 5=30$ đã vượt quá $29$.`,
    checks: [{ expr: "Mod(17,5)", expect: "2" }, { expr: "Mod(18,5)", expect: "3" }, { expr: "floor(29/6)", expect: "4" }, { expr: "Mod(29,6)", expect: "5" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$18:5=2$ dư $8$.`,
        R`$17:5=3$ dư $2$.`,
        R`Số dư luôn nhỏ hơn số chia.`,
        R`$29:6=5$ dư $1$.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "bang-nhan-3-9": {
    prompt: R`Một tuần có $7$ ngày. Đổi chỗ hai số nhân thì tích không đổi, và có thể kiểm tra bằng cách thêm một lần số nhân vào tích liền trước. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Ta có $6\times 8=48$, không phải $56$; thêm một lần $8$ được $7\times 8=48+8=56$. Phép $7\times 7=49$ chứ không phải $42$, còn $42=6\times 7$. Bốn tuần có $4\times 7=28$ ngày.`,
    checks: [{ expr: "6*8", expect: "48" }, { expr: "48+8", expect: "56" }, { expr: "7*7", expect: "49" }, { expr: "7*4", expect: "28" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Bốn tuần có $28$ ngày.`,
        R`Vì $6\times 8=48$ nên $7\times 8=48+8=56$.`,
        R`$7\times 7=42$.`,
        R`$6\times 8=56$.`,
      ],
      truth: [true, true, false, false],
    },
  },
  "chia-ba-chu": {
    prompt: R`Khi chia số có ba chữ số cho số có một chữ số, ta chia lần lượt từ hàng trăm; hàng nào chưa đủ chia thì viết $0$ vào thương. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Với $612:6$: $6$ trăm chia $6$ được $1$ trăm, hàng chục $1$ chưa đủ chia cho $6$ nên viết $0$, rồi $12:6=2$; thương là $102$, không phải $12$. Phép $848:4=212$ đúng. Còn $126:3=42$ quyển, không phải $32$ quyển.`,
    checks: [{ expr: "612/6", expect: "102" }, { expr: "848/4", expect: "212" }, { expr: "126/3", expect: "42" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$612:6=102$.`,
        R`Có $126$ quyển vở chia đều cho $3$ lớp thì mỗi lớp được $32$ quyển.`,
        R`$848:4=212$.`,
        R`$612:6=12$.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "phan-nho": {
    prompt: R`Một phần hai, một phần ba, một phần tư là chia một nhóm thành các phần bằng nhau rồi lấy một phần. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Một phần ba của $12$ là $12:3=4$ và một phần hai của $10$ là $10:2=5$. Một phần tư của $20$ là $20:4=5$, không phải $4$. Hai phần phải bằng nhau thì mỗi phần mới gọi là một phần hai.`,
    checks: [{ expr: "12/3", expect: "4" }, { expr: "20/4", expect: "5" }, { expr: "10/2", expect: "5" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Một phần tư của $20$ là $4$.`,
        R`Chia $10$ cái bánh thành hai phần không bằng nhau thì mỗi phần vẫn là một phần hai.`,
        R`Một phần hai của $10$ là $5$.`,
        R`Một phần ba của $12$ là $4$.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "phan-lon": {
    prompt: R`Một phần năm là chia làm $5$ phần bằng nhau rồi lấy một phần. Chia càng nhiều phần thì mỗi phần càng nhỏ. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Chia thành $9$ phần thì mỗi phần nhỏ hơn khi chia thành $5$ phần, nên một phần chín bé hơn một phần năm. Một phần tám của $16$ là $16:8=2$, không phải $8$. Còn $24:6=4$ và $21:7=3$ đều đúng.`,
    checks: [{ expr: "16/8", expect: "2" }, { expr: "24/6", expect: "4" }, { expr: "21/7", expect: "3" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Một phần chín của cái bánh lớn hơn một phần năm của chính cái bánh đó vì $9$ lớn hơn $5$.`,
        R`Một phần bảy của $21$ là $3$.`,
        R`Một phần tám của $16$ là $8$.`,
        R`Một phần sáu của $24$ là $4$.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "don-vi-do": {
    prompt: R`Mỗi đơn vị đo độ dài gấp $10$ lần đơn vị bé hơn liền sau; $1$ m bằng $100$ cm và $1$ km bằng $1\,000$ m. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Đổi sang đơn vị nhỏ hơn thì số lớn lên nên phải nhân: $2\times 100=200$ cm, $3\times 1\,000=3\,000$ m. Đổi $500$ cm ra mét thì chia: $500:100=5$ m. Vì vậy ý chia $2$ cho $100$ khi đổi ra xentimét là sai.`,
    checks: [{ expr: "2*100", expect: "200" }, { expr: "500/100", expect: "5" }, { expr: "3*1000", expect: "3000" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$3$ km bằng $3\,000$ m.`,
        R`$500$ cm bằng $5$ m.`,
        R`$2$ m bằng $200$ cm.`,
        R`Đổi $2$ m ra xentimét thì chia $2$ cho $100$.`,
      ],
      truth: [true, true, true, false],
    },
  },
  "chu-vi-3": {
    prompt: R`Chu vi hình chữ nhật bằng tổng chiều dài và chiều rộng, nhân với $2$. Chu vi hình vuông bằng cạnh nhân với $4$. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`,
    why: R`Chu vi là độ dài đi hết một vòng nên phải tính hai chiều dài và hai chiều rộng: $(5+3)\times 2=16$ cm, không phải $5+3=8$ cm. Hình chữ nhật dài $12$ cm, rộng $5$ cm có chu vi $(12+5)\times 2=34$ cm, không phải $17$ cm. Hình vuông cạnh $4$ cm có chu vi $4\times 4=16$ cm.`,
    checks: [{ expr: "(5+3)*2", expect: "16" }, { expr: "(12+5)*2", expect: "34" }, { expr: "4*4", expect: "16" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Hình chữ nhật dài $12$ cm và rộng $5$ cm có chu vi $17$ cm.`,
        R`Hình vuông cạnh $4$ cm có chu vi $16$ cm.`,
        R`Hình chữ nhật dài $5$ cm và rộng $3$ cm có chu vi $8$ cm.`,
        R`Hình chữ nhật dài $5$ cm và rộng $3$ cm có chu vi $16$ cm.`,
      ],
      truth: [false, true, false, true],
    },
  },
  "trung-diem": {
    prompt: R`Cho đoạn thẳng $AB$ có trung điểm $M$, biết $AM=9$ cm. Điểm $N$ nằm trên đoạn $MB$ sao cho $MN=4$ cm. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Trung điểm cách đều hai đầu nên $MB=AM=9$ cm và $AB=9\times 2=18$ cm, đoạn $MB$ không dài $18$ cm. Vì $N$ nằm trên $MB$ nên $NB=9-4=5$ cm. Một điểm nằm giữa hai đầu mà không cách đều thì không phải trung điểm.`,
    checks: [{ expr: "9*2", expect: "18" }, { expr: "9-4", expect: "5" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Đoạn $NB$ dài $5$ cm.`,
        R`Điểm bất kỳ nằm giữa $A$ và $B$ đều là trung điểm của $AB$.`,
        R`Đoạn $AB$ dài $18$ cm.`,
        R`Đoạn $MB$ dài $18$ cm.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "hinh-tron-3": {
    prompt: R`Hình tròn có tâm $O$. Bán kính là đoạn từ tâm đến đường tròn. Đường kính là đoạn đi qua tâm, nối hai điểm trên đường tròn. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`,
    why: R`Đường kính gấp đôi bán kính: $6\times 2=12$ cm và bán kính bằng một nửa đường kính: $8:2=4$ cm. Với đường kính $14$ cm thì bán kính là $14:2=7$ cm, không phải $28$ cm. Đoạn không đi qua tâm không phải đường kính.`,
    checks: [{ expr: "6*2", expect: "12" }, { expr: "14/2", expect: "7" }, { expr: "8/2", expect: "4" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Hình tròn có đường kính $8$ cm thì bán kính dài $4$ cm.`,
        R`Đoạn nối hai điểm trên đường tròn mà không đi qua tâm cũng là đường kính.`,
        R`Hình tròn có đường kính $14$ cm thì bán kính dài $28$ cm.`,
        R`Hình tròn có bán kính $6$ cm thì đường kính dài $12$ cm.`,
      ],
      truth: [true, false, false, true],
    },
  },
  "bang-so-lieu": {
    prompt: R`Bảng số liệu ghi số bút cửa hàng bán được: thứ Hai $4$ cái, thứ Ba $7$ cái, thứ Tư $9$ cái. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Số lớn nhất trong bảng là $9$ của thứ Tư, nên thứ Tư bán nhiều nhất, không phải thứ Ba. Thứ Tư hơn thứ Hai $9-4=5$ cái và cả ba ngày bán $4+7+9=20$ cái. Thứ Ba bán $7$ cái, nhiều hơn thứ Hai bán $4$ cái.`,
    checks: [{ expr: "9-4", expect: "5" }, { expr: "4+7+9", expect: "20" }, { expr: "7-4", expect: "3" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Cả ba ngày bán được $20$ cái bút.`,
        R`Thứ Tư bán nhiều hơn thứ Hai $5$ cái.`,
        R`Thứ Ba bán được ít hơn thứ Hai.`,
        R`Ngày bán được nhiều bút nhất là thứ Ba.`,
      ],
      truth: [true, true, false, false],
    },
  },
  "chan-chan": {
    prompt: R`Số liệu giả định. Túi có $3$ bi đỏ và $2$ bi xanh, không có bi vàng. Rút ngẫu nhiên một viên bi. Việc chắc chắn là việc lần nào cũng xảy ra, việc không thể là việc không lần nào xảy ra. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`,
    why: R`Túi còn cả bi xanh nên rút bi đỏ chưa chắc chắn, chỉ là có thể; nhiều bi đỏ hơn cũng không làm nó chắc chắn. Rút bi xanh cũng có thể xảy ra vì có $2$ viên bi xanh. Túi chỉ có $3+2=5$ viên bi đỏ hoặc xanh nên rút một viên thì chắc chắn là một trong hai màu.`,
    checks: [{ expr: "3+2", expect: "5" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Rút được bi đỏ hoặc bi xanh là việc chắc chắn.`,
        R`Rút được bi đỏ là việc chắc chắn vì bi đỏ nhiều hơn.`,
        R`Rút được bi đỏ là việc có thể xảy ra.`,
        R`Rút được bi xanh là việc không thể xảy ra.`,
      ],
      truth: [true, false, true, false],
    },
  },
  "so-kha-nang": {
    prompt: R`Số liệu giả định. Túi có $2$ bi đỏ, $6$ bi xanh và $2$ bi vàng. Rút ngẫu nhiên một viên bi. Màu nào có nhiều viên hơn thì dễ được rút hơn. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Có $6$ bi xanh nhiều hơn $2$ bi đỏ và $2$ bi vàng nên bi xanh dễ được rút nhất. Bi đỏ và bi vàng đều có $2$ viên nên cùng khả năng. Dễ xảy ra hơn không có nghĩa là chắc chắn, vì vẫn còn $2+2=4$ viên không phải bi xanh.`,
    checks: [{ expr: "6-2", expect: "4" }, { expr: "2*2", expect: "4" }, { expr: "2+6+2", expect: "10" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Rút bi đỏ và rút bi vàng có cùng khả năng.`,
        R`Bi xanh dễ được rút hơn bi đỏ.`,
        R`Bi vàng dễ được rút hơn bi xanh.`,
        R`Vì bi xanh nhiều nhất nên lần rút này chắc chắn được bi xanh.`,
      ],
      truth: [true, true, false, false],
    },
  },
  "dien-tich-3": {
    prompt: R`Diện tích là phần mặt phẳng bên trong hình, đo bằng xentimét vuông; chu vi là độ dài đường viền, đo bằng xentimét. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Hình chữ nhật có diện tích $8\times 2=16$ xentimét vuông. Hình vuông cạnh $4$ cm có diện tích $4\times 4=16$ chứ không phải $8$. Chiều dài là $24:4=6$ cm, không phải $20$ cm. Hình vuông chu vi $20$ cm có cạnh $20:4=5$ cm nên diện tích $5\times 5=25$ xentimét vuông.`,
    checks: [{ expr: "8*2", expect: "16" }, { expr: "4*4", expect: "16" }, { expr: "24/4", expect: "6" }, { expr: "(20/4)*(20/4)", expect: "25" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Hình vuông cạnh $4$ cm có diện tích $8$ xentimét vuông.`,
        R`Hình chữ nhật có diện tích $24$ xentimét vuông và chiều rộng $4$ cm thì chiều dài là $20$ cm.`,
        R`Hình vuông có chu vi $20$ cm thì diện tích là $25$ xentimét vuông.`,
        R`Hình chữ nhật dài $8$ cm và rộng $2$ cm có diện tích $16$ xentimét vuông.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "gam-ml": {
    prompt: R`Gam dùng cho vật nhẹ và $1\,000$ gam bằng $1$ kilôgam. Mililít dùng cho lượng nước nhỏ và $1\,000$ mililít bằng $1$ lít. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Đổi kilôgam ra gam nhân với $1\,000$: $3\times 1\,000=3\,000$ gam, không phải nhân với $100$. Chai còn $1\,000-250=750$ mililít. Rót hết $1\,000$ mililít bằng cốc $200$ mililít cần $1\,000:200=5$ cốc, không phải $4$ cốc.`,
    checks: [{ expr: "1000/200", expect: "5" }, { expr: "3*1000", expect: "3000" }, { expr: "1000-250", expect: "750" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$3$ kilôgam bằng $300$ gam.`,
        R`$3$ kilôgam bằng $3\,000$ gam.`,
        R`Chai $1\,000$ mililít đã uống $250$ mililít thì còn $750$ mililít.`,
        R`Cần $4$ cốc $200$ mililít để rót hết $1$ lít nước.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "rut-ve-don-vi": {
    prompt: R`Mua $4$ quyển vở hết $28$ nghìn đồng, các quyển vở có giá như nhau. Muốn biết nhiều quyển thì tìm giá một quyển trước. Xét các ý sau:`,
    answer: R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`,
    why: R`Giá một quyển là $28:4=7$ nghìn đồng, rồi $7$ quyển hết $7\times 7=49$ nghìn đồng. Không phải cộng thêm $7$ vào $28$ để được $35$, và cũng không nhân $28\times 4=112$, vì khi biết giá nhiều quyển ta phải chia để tìm giá một quyển.`,
    checks: [{ expr: "28/4", expect: "7" }, { expr: "28/4*7", expect: "49" }, { expr: "28*4", expect: "112" }, { expr: "28+7", expect: "35" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Mua $7$ quyển vở như thế hết $35$ nghìn đồng.`,
        R`Một quyển vở giá $112$ nghìn đồng.`,
        R`Một quyển vở giá $7$ nghìn đồng.`,
        R`Mua $7$ quyển vở như thế hết $49$ nghìn đồng.`,
      ],
      truth: [false, false, true, true],
    },
  },
  "hai-buoc": {
    prompt: R`Mẹ mua $3$ hộp bánh, mỗi hộp có $8$ cái bánh. Cả nhà ăn hết $11$ cái. Bài toán này giải bằng hai phép tính. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`,
    why: R`Bước một: số bánh mẹ mua là $3\times 8=24$ cái. Bước hai: số bánh còn lại là $24-11=13$ cái. Số $24$ mới là kết quả của bước một, chưa trả lời câu hỏi, còn $19$ là do lấy $8+11$ nhầm.`,
    checks: [{ expr: "3*8", expect: "24" }, { expr: "3*8-11", expect: "13" }, { expr: "8+11", expect: "19" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Mẹ mua tất cả $24$ cái bánh.`,
        R`Số bánh còn lại là $19$ cái.`,
        R`Số bánh còn lại là $24$ cái.`,
        R`Số bánh còn lại là $13$ cái.`,
      ],
      truth: [true, false, false, true],
    },
  },
  "so-lon-hon": {
    prompt: R`Khi so sánh hai số có hai chữ số, ta so sánh hàng chục trước; nếu bằng nhau thì so tiếp hàng đơn vị. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Số $45$ có $4$ chục, nhiều hơn $3$ chục của $38$, nên $45>38$ dù $8>5$. Hai số $67$ giống hệt nhau nên bằng nhau. Hai số $43$ và $48$ cùng $4$ chục nên so tiếp hàng đơn vị, $3<8$ nên $43<48$.`,
    checks: [{ expr: "45-38", expect: "7" }, { expr: "48-43", expect: "5" }, { expr: "67-67", expect: "0" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$38>45$ vì chữ số $8$ lớn hơn chữ số $5$.`,
        R`$67=67$.`,
        R`$45>38$.`,
        R`$43>48$.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "kien-tra-dang-nhap": {
    prompt: R`Đầu nhọn của dấu so sánh chỉ về số nhỏ hơn. Hai số bằng nhau thì viết dấu bằng. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
    why: R`Đầu nhọn chỉ về số bé nên $15>9$ đúng và $4=4$ đúng. Số $8$ lớn hơn $2$ nên phải viết $8>2$, không phải $8<2$. Khi đổi chỗ hai số khác nhau phải đổi chiều dấu, nên $3<7$ thành $7>3$ chứ không phải $7<3$.`,
    checks: [{ expr: "15-9", expect: "6" }, { expr: "8-2", expect: "6" }, { expr: "4-4", expect: "0" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`$4=4$.`,
        R`$15>9$.`,
        R`Vì $3<7$ nên khi đổi chỗ hai số ta vẫn viết được $7<3$.`,
        R`$8<2$.`,
      ],
      truth: [true, true, false, false],
    },
  },
  "buoc-dao-ham": {
    prompt: R`Thay $x$ bằng $-x$ vào mỗi biểu thức rồi rút gọn. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Số hạng bậc chẵn giữ nguyên còn số hạng bậc lẻ đổi dấu. Vì thế $g(-x)=x^2+3$ và $k(-x)=-2x$ đúng, nhưng $h(-x)=x^2-x$ chứ không phải $x^2+x$, và $m(-x)=-x^3+x$ chứ không phải $x^3-x$.`,
    checks: [{ expr: "expand((-x)**2+(-x))", expect: "x**2-x" }, { expr: "expand((-x)**2+3)", expect: "x**2+3" }, { expr: "expand((-x)**3-(-x))", expect: "-x**3+x" }, { expr: "2*(-x)", expect: "-2*x" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Với $m(x)=x^3-x$ thì $m(-x)=x^3-x$.`,
        R`Với $k(x)=2x$ thì $k(-x)=-2x$.`,
        R`Với $g(x)=x^2+3$ thì $g(-x)=x^2+3$.`,
        R`Với $h(x)=x^2+x$ thì $h(-x)=x^2+x$.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "trung-vi-phat-so": {
    prompt: R`Trung bình cộng là tổng các số chia cho số các số. Phương sai là trung bình cộng của bình phương các độ lệch so với số trung bình. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Trung bình của $1;\ 2;\ 3$ là $\frac{1+2+3}{3}=2$. Với $5;\ 5;\ 5$ mọi độ lệch đều $0$ nên phương sai bằng $0$. Với $2;\ 6$ trung bình là $4$ và phương sai là $\frac{4+4}{2}=4$, nhưng phải bình phương các độ lệch trước, vì cộng thẳng $-2+2$ luôn ra $0$.`,
    checks: [{ expr: "(1+2+3)/3", expect: "2" }, { expr: "((5-5)**2+(5-5)**2+(5-5)**2)/3", expect: "0" }, { expr: "((2-4)**2+(6-4)**2)/2", expect: "4" }, { expr: "(2-4)+(6-4)", expect: "0" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Với $2;\ 6$, cộng các độ lệch $-2$ và $2$ được $4$ nên phương sai là $4$.`,
        R`Trung bình cộng của $1;\ 2;\ 3$ là $2$.`,
        R`Phương sai của $2;\ 6$ bằng $4$.`,
        R`Phương sai của $5;\ 5;\ 5$ bằng $5$.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "tien-thua": {
    prompt: R`Hà đưa $100$ nghìn đồng để mua $3$ quyển vở, mỗi quyển $12$ nghìn đồng, và $2$ cái bút, mỗi cái $7$ nghìn đồng. Xét các ý sau:`,
    answer: R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
    why: R`Ba quyển vở hết $3\times 12=36$ nghìn đồng và hai cái bút hết $2\times 7=14$ nghìn đồng, tổng cộng $50$ nghìn đồng. Tiền trả lại là $100-50=50$ nghìn đồng. Số $64$ là $100-36$, mới trừ tiền vở mà quên tiền bút.`,
    checks: [{ expr: "3*12", expect: "36" }, { expr: "2*7", expect: "14" }, { expr: "100-(3*12+2*7)", expect: "50" }, { expr: "100-3*12", expect: "64" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Hai cái bút hết $9$ nghìn đồng.`,
        R`Hà được trả lại $50$ nghìn đồng.`,
        R`Ba quyển vở hết $36$ nghìn đồng.`,
        R`Hà được trả lại $64$ nghìn đồng.`,
      ],
      truth: [false, true, true, false],
    },
  },
  "chia-deu": {
    prompt: R`Vật liệu làm đồ thủ công hết $84$ nghìn đồng, nhà trường hỗ trợ $24$ nghìn đồng. Phần còn lại $6$ bạn góp đều. Xét các ý sau:`,
    answer: R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`,
    why: R`Phần các bạn góp là $84-24=60$ nghìn đồng, chia đều cho $6$ bạn được $60:6=10$ nghìn đồng mỗi bạn. Số $14$ là $84:6$, quên trừ phần nhà trường hỗ trợ. Nếu có $5$ bạn thì mỗi bạn góp $60:5=12$ nghìn đồng, không phải $11$.`,
    checks: [{ expr: "84-24", expect: "60" }, { expr: "60/6", expect: "10" }, { expr: "84/6", expect: "14" }, { expr: "60/5", expect: "12" }],
    stars: 3,
    ask: {
      kind: "truefalse",
      statements: [
        R`Phần các bạn phải góp là $60$ nghìn đồng.`,
        R`Nếu chỉ có $5$ bạn góp đều phần còn lại thì mỗi bạn góp $11$ nghìn đồng.`,
        R`Mỗi bạn góp $14$ nghìn đồng.`,
        R`Mỗi bạn góp $10$ nghìn đồng.`,
      ],
      truth: [true, false, false, true],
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
export const lop03: GradeBook = themBaiNam(themBaiLuyen(extendBook(source, {
  ...lop03Base,
  chapters: [...lop03Base.chapters, lop3BaiToan],
})));
