import { lop04 as source } from "./lop04.ts";
import { extendBook, lessonReader } from "./merge.ts";
import { lop4HinhBinhHanh } from "./lopExtraPrimary.ts";
import { lop4BieuThucChu, lop4ChiaHet, lop4KiemDem } from "./lopNew04.ts";
import type { GradeBook } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

const lesson = lessonReader(source);
const lop04Base: GradeBook = {
  grade: 4,
  band: "tieu-hoc",
  title: "Số đến lớp triệu, bốn phép tính, phân số, đo lường, góc, đường thẳng và biểu đồ cột.",
  chapters: [
    chuong("lop-trieu", "Số đến lớp triệu", [
      lesson("doc-trieu"),
      lesson("so-sanh-trieu"),
    ]),
    chuong("phan-so", "Phân số", [
      { ...lesson("phan-bang"), drills: [
        lesson("phan-bang").drills[0]!,
        { ...lesson("phan-bang").drills[1]!, ask: {"kind": "reducedFraction", "numerator": 2, "denominator": 5} },
        lesson("phan-bang").drills[2]!,
        lesson("phan-bang").drills[3]!,
        lesson("phan-bang").drills[4]!,
      ] },
      lesson("so-sanh-phan-4"),
      bai(
        "quy-dong",
        "Rút gọn và quy đồng mẫu số",
        R`Rút gọn là chia cả tử và mẫu cho cùng một số lớn hơn $1$. Quy đồng mẫu số hai phân số là viết lại chúng với cùng một mẫu, bằng cách nhân tử và mẫu của mỗi phân số với một số thích hợp.`,
        [vd(
          R`Quy đồng mẫu số $\frac{1}{2}$ và $\frac{1}{3}$.`,
          [
            buoc(R`Mẫu chung là $6$, vì $6$ chia hết cho cả $2$ và $3$.`, R`Mẫu chung phải chia hết cho từng mẫu thì mới đổi được.`),
            buoc(R`Ta có $\frac{1}{2}=\frac{3}{6}$ và $\frac{1}{3}=\frac{2}{6}$.`, R`Nhân tử và mẫu với cùng một số thì giá trị phân số không đổi.`),
          ],
          R`Hai phân số sau khi quy đồng là $\frac{3}{6}$ và $\frac{2}{6}$.`,
          [{ expr: "Rational(1,2)*6", expect: "3" }, { expr: "Rational(1,3)*6", expect: "2" }],
        )],
        [
          { ...luyen(R`Rút gọn $\frac{6}{8}$.`, R`Phân số tối giản là $\frac{3}{4}$.`, [{ expr: "Rational(6,8)", expect: "Rational(3,4)" }], R`Chia cả tử và mẫu cho $2$ thì được $\frac{3}{4}$.`), ask: { kind: "reducedFraction", numerator: 3, denominator: 4 } },
          luyen(R`Viết $\frac{2}{5}$ thành phân số có mẫu $10$. Tử số mới bằng bao nhiêu?`, R`Tử số mới bằng $4$.`, [{ expr: "Rational(2,5)*10", expect: "4" }], R`Nhân cả tử và mẫu với $2$, vì $5\times 2=10$.`),
          luyen(R`Quy đồng $\frac{3}{4}$ và $\frac{5}{6}$ với mẫu chung $12$. Tử số mới của phân số thứ nhất bằng bao nhiêu?`, R`Tử số mới bằng $9$.`, [{ expr: "Rational(3,4)*12", expect: "9" }], R`Mẫu $4$ nhân $3$ được $12$, nên tử cũng nhân $3$: $3\times 3=9$.`),
        luyen(R`Quy đồng mẫu số $\frac{5}{6}$ và $\frac{3}{8}$ với mẫu chung nhỏ nhất. Mẫu chung đó bằng bao nhiêu?`, R`Mẫu chung nhỏ nhất bằng $24$.`, [{ expr: "lcm(6,8)", expect: "24" }], R`Mẫu chung phải chia hết cho $6$ và $8$. Số nhỏ nhất như vậy là $24$, vì $24=6\times 4=8\times 3$.`),
          { ...luyen(R`Rút gọn và quy đồng mẫu số. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`, [{ expr: "Rational(1,2)*6", expect: "3" }, { expr: "Rational(10,15)", expect: "Rational(2,3)" }, { expr: "lcm(4,6)", expect: "12" }, { expr: "Rational(3,5)*20", expect: "12" }], R`Mẫu chung $6$ chia hết cho $2$ và $3$, nên $\frac{1}{2}=\frac{3}{6}$ và $\frac{1}{3}=\frac{2}{6}$. Chia cả tử và mẫu của $\frac{10}{15}$ cho $5$ được $\frac{2}{3}$. Mẫu chung nhỏ nhất của $4$ và $6$ là $12$, không phải $24$. Từ mẫu $5$ lên $20$ phải nhân $4$ nên tử số mới là $3\times 4=12$, không phải $15$.`), ask: { kind: "truefalse", statements: [R`Quy đồng $\frac{1}{2}$ và $\frac{1}{3}$ với mẫu chung $6$ được $\frac{3}{6}$ và $\frac{2}{6}$.`, R`Rút gọn $\frac{10}{15}$ được $\frac{2}{3}$.`, R`Mẫu chung nhỏ nhất của $\frac{1}{4}$ và $\frac{1}{6}$ là $24$.`, R`Viết $\frac{3}{5}$ thành phân số có mẫu $20$ thì tử số mới là $15$.`], truth: [true, true, false, false] } },
        ],
        {
          whyTrue: R`Chia mỗi phần của hình thành các phần nhỏ bằng nhau thì số phần lấy và tổng số phần cùng gấp lên, lượng được lấy không đổi. Rút gọn là làm ngược lại, gộp các phần nhỏ thành phần lớn.`,
          pitfalls: R`Chỉ nhân mẫu mà quên nhân tử. Khi đó phân số mới nhỏ hơn phân số ban đầu.`,
        },
      ),
      bai(
        "cong-tru-phan-so",
        "Cộng, trừ và nhân phân số",
        R`Cộng hoặc trừ hai phân số cùng mẫu thì cộng hoặc trừ hai tử và giữ nguyên mẫu. Khác mẫu thì quy đồng trước. Nhân hai phân số thì lấy tử nhân tử, mẫu nhân mẫu.`,
        [vd(
          R`Tính $\frac{1}{2}+\frac{1}{3}$ và $\frac{2}{3}\times\frac{3}{4}$.`,
          [
            buoc(R`Quy đồng: $\frac{1}{2}+\frac{1}{3}=\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$.`, R`Các phần phải to bằng nhau thì mới cộng số phần được.`),
            buoc(R`Nhân: $\frac{2}{3}\times\frac{3}{4}=\frac{6}{12}=\frac{1}{2}$.`, R`Tử nhân tử, mẫu nhân mẫu, rồi rút gọn kết quả.`),
          ],
          R`Tổng bằng $\frac{5}{6}$ và tích bằng $\frac{1}{2}$.`,
          [{ expr: "Rational(1,2)+Rational(1,3)", expect: "Rational(5,6)" }, { expr: "Rational(2,3)*Rational(3,4)", expect: "Rational(1,2)" }],
        )],
        [
          luyen(R`Tính $\frac{3}{5}-\frac{1}{5}$.`, R`Hiệu bằng $\frac{2}{5}$.`, [{ expr: "Rational(3,5)-Rational(1,5)", expect: "Rational(2,5)" }], R`Cùng mẫu $5$, lấy tử trừ tử: $3-1=2$.`),
          luyen(R`Tính $\frac{1}{4}+\frac{1}{2}$.`, R`Tổng bằng $\frac{3}{4}$.`, [{ expr: "Rational(1,4)+Rational(1,2)", expect: "Rational(3,4)" }], R`Đổi $\frac{1}{2}$ thành $\frac{2}{4}$, rồi cộng tử: $1+2=3$.`),
          luyen(R`Tính $\frac{2}{5}\times\frac{1}{3}$.`, R`Tích bằng $\frac{2}{15}$.`, [{ expr: "Rational(2,5)*Rational(1,3)", expect: "Rational(2,15)" }], R`Tử nhân tử được $2$, mẫu nhân mẫu được $15$.`),
        luyen(R`Tính $\frac{2}{3}+\frac{3}{4}-\frac{1}{6}$.`, R`Kết quả bằng $\frac{5}{4}$.`, [{ expr: "Rational(2,3)+Rational(3,4)-Rational(1,6)", expect: "5/4" }], R`Quy đồng mẫu $12$: $\frac{8}{12}+\frac{9}{12}-\frac{2}{12}=\frac{15}{12}=\frac{5}{4}$.`),
          { ...luyen(R`Cộng, trừ và nhân các phân số. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`, [{ expr: "Rational(1,3)+Rational(1,4)", expect: "Rational(7,12)" }, { expr: "Rational(5,6)-Rational(1,3)", expect: "Rational(1,2)" }, { expr: "Rational(2,3)*Rational(3,5)", expect: "Rational(2,5)" }, { expr: "Rational(3,4)+Rational(1,4)", expect: "1" }], R`Quy đồng $\frac{1}{3}+\frac{1}{4}=\frac{4}{12}+\frac{3}{12}=\frac{7}{12}$. Phép trừ phải quy đồng chứ không trừ tử cho tử, mẫu cho mẫu: $\frac{5}{6}-\frac{1}{3}=\frac{5}{6}-\frac{2}{6}=\frac{1}{2}$. Nhân hai phân số thì tử nhân tử, mẫu nhân mẫu: $\frac{2\times 3}{3\times 5}=\frac{2}{5}$. Hai phân số cùng mẫu cộng lại được $\frac{4}{4}=1$.`), ask: { kind: "truefalse", statements: [R`$\frac{1}{3}+\frac{1}{4}=\frac{7}{12}$.`, R`$\frac{5}{6}-\frac{1}{3}=\frac{4}{3}$.`, R`$\frac{2}{3}\times\frac{3}{5}=\frac{5}{8}$.`, R`$\frac{3}{4}+\frac{1}{4}=1$.`], truth: [true, false, false, true] } },
        ],
        {
          whyTrue: R`Phân số cùng mẫu là các phần to bằng nhau, nên cộng chúng giống như cộng số quả táo. Nhân với $\frac{3}{4}$ là lấy ba phần tư của một lượng: mẫu nhân lên vì chia nhỏ thêm, tử nhân lên vì lấy nhiều phần.`,
          pitfalls: R`Cộng tử với tử và mẫu với mẫu. Tổng $\frac{1}{2}+\frac{1}{3}$ là $\frac{5}{6}$, không phải $\frac{2}{5}$.`,
        },
      ),
    ]),
    chuong("goc-duong", "Góc và hai đường thẳng", [
      lesson("goc-4"),
      lesson("vuong-song"),
    ]),
    chuong("thong-ke-4", "Trung bình cộng và biểu đồ cột", [
      { ...lesson("trung-binh-4"), examples: [
        { ...lesson("trung-binh-4").examples[0]!, prompt: "Điểm bốn bài là $6;\\ 7;\\ 7;\\ 8$. Trung bình cộng bằng bao nhiêu?" },
      ], drills: [
        { ...lesson("trung-binh-4").drills[0]!, prompt: "Trung bình cộng của $4;\\ 6;\\ 8$ bằng bao nhiêu?" },
        lesson("trung-binh-4").drills[1]!,
        lesson("trung-binh-4").drills[2]!,
        lesson("trung-binh-4").drills[3]!,
        lesson("trung-binh-4").drills[4]!,
      ] },
      { ...lesson("bieu-do-cot-4"), drills: [
        { ...lesson("bieu-do-cot-4").drills[0]!, prompt: "Biểu đồ có các cột $4;\\ 4;\\ 1$. Có một cột cao nhất duy nhất không?" },
        lesson("bieu-do-cot-4").drills[1]!,
        { ...lesson("bieu-do-cot-4").drills[2]!, prompt: "Ba cột $1;\\ 2;\\ 3$ có tổng bằng bao nhiêu?" },
        lesson("bieu-do-cot-4").drills[3]!,
        lesson("bieu-do-cot-4").drills[4]!,
      ] },
    ]),
    chuong("bon-phep-tinh", "Bốn phép tính với số tự nhiên", [
      bai(
        "nhan-hai-chu-so",
        "Nhân với số có hai chữ số",
        R`Tách số có hai chữ số thành chục và đơn vị, nhân lần lượt rồi cộng hai tích riêng. Tích riêng thứ hai viết lùi sang trái một cột vì đó là số chục.`,
        [vd(
          R`Tính $36\times 23$.`,
          [
            buoc(R`Nhân với hàng đơn vị: $36\times 3=108$.`, R`Số $23$ gồm $2$ chục và $3$ đơn vị, nhân với $3$ đơn vị trước.`),
            buoc(R`Nhân với hàng chục: $36\times 20=720$. Cộng lại: $108+720=828$.`, R`Nhân với $2$ chục cho kết quả là số chục, nên tích riêng này tận cùng bằng $0$.`),
          ],
          R`Tích bằng $828$.`,
          [{ expr: "36*23", expect: "828" }],
        )],
        [
          luyen(R`Tính $12\times 11$.`, R`Tích bằng $132$.`, [{ expr: "12*11", expect: "132" }], R`Ta có $12\times 1=12$ và $12\times 10=120$, cộng lại được $132$.`),
          luyen(R`Tính $45\times 20$.`, R`Tích bằng $900$.`, [{ expr: "45*20", expect: "900" }], R`Nhân $45$ với $2$ được $90$, rồi thêm một chữ số $0$ vì nhân với $2$ chục.`),
          luyen(R`Mỗi thùng có $24$ chai nước. Hỏi $15$ thùng có bao nhiêu chai?`, R`Có $360$ chai.`, [{ expr: "24*15", expect: "360" }], R`Ta có $24\times 5=120$ và $24\times 10=240$, tổng là $360$.`),
        luyen(R`Một trường có $38$ lớp, mỗi lớp trồng $27$ cây. Cả trường trồng được bao nhiêu cây?`, R`Cả trường trồng được $1\,026$ cây.`, [{ expr: "38*27", expect: "1026" }], R`Tính $38\times 27$: $38\times 20=760$ và $38\times 7=266$, cộng lại được $1\,026$.`),
          { ...luyen(R`Kiểm tra các phép nhân. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`, [{ expr: "23*12", expect: "276" }, { expr: "45*20", expect: "900" }, { expr: "34*21", expect: "714" }, { expr: "16*25", expect: "400" }], R`Ta có $23\times 12=230+46=276$ và $16\times 25=400$. Với $45\times 20$ phải nhân $45\times 2=90$ rồi thêm một chữ số $0$, được $900$. Với $34\times 21$ thì $34\times 20=680$ cộng $34$ được $714$, không phải $704$.`), ask: { kind: "truefalse", statements: [R`$23\times 12=276$.`, R`$45\times 20=90$.`, R`$34\times 21=704$.`, R`$16\times 25=400$.`], truth: [true, false, false, true] } },
        ],
        {
          whyTrue: R`Nhân với $23$ là lấy $23$ lần, gồm $3$ lần và $20$ lần. Tính riêng từng phần rồi cộng lại, đó là tính chất phân phối của phép nhân đối với phép cộng.`,
          pitfalls: R`Viết tích riêng thứ hai thẳng cột với tích riêng thứ nhất. Tích riêng thứ hai là số chục nên phải lùi sang trái một cột.`,
        },
      ),
      bai(
        "chia-hai-chu-so",
        "Chia cho số có hai chữ số",
        R`Chia lần lượt từ trái sang phải. Mỗi lần ước lượng một chữ số của thương, nhân ngược lại rồi trừ. Số dư mỗi lần phải nhỏ hơn số chia.`,
        [vd(
          R`Tính $672:21$.`,
          [
            buoc(R`Lấy $67$ chia $21$ được $3$, vì $21\times 3=63$. Dư $67-63=4$.`, R`Ước lượng bằng $60:20=3$, rồi nhân ngược lại để kiểm tra.`),
            buoc(R`Hạ $2$ được $42$. Lấy $42$ chia $21$ được $2$, dư $0$. Thương là $32$.`, R`Mỗi lần hạ một chữ số thì viết thêm một chữ số vào thương.`),
          ],
          R`Thương bằng $32$.`,
          [{ expr: "672/21", expect: "32" }],
        )],
        [
          luyen(R`Tính $240:12$.`, R`Thương bằng $20$.`, [{ expr: "240/12", expect: "20" }], R`Lấy $24$ chia $12$ được $2$, hạ $0$ chia $12$ được $0$, thương là $20$.`),
          luyen(R`Tính $156:13$.`, R`Thương bằng $12$.`, [{ expr: "156/13", expect: "12" }], R`Ta có $13\times 12=156$, nên phép chia hết và thương là $12$.`),
          luyen(R`Xếp $375$ quyển sách vào các thùng, mỗi thùng $25$ quyển. Cần bao nhiêu thùng?`, R`Cần $15$ thùng.`, [{ expr: "375/25", expect: "15" }], R`Ta có $25\times 15=375$, nên xếp vừa đủ $15$ thùng.`),
        luyen(R`Chia $500$ cho $23$ được thương là $21$. Số dư bằng bao nhiêu?`, R`Số dư bằng $17$.`, [{ expr: "500%23", expect: "17" }], R`Ta có $23\times 21=483$ và $500-483=17$. Vì $17<23$ nên $17$ đúng là số dư.`),
          { ...luyen(R`Kiểm tra các phép chia. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "156/12", expect: "13" }, { expr: "300/25", expect: "12" }, { expr: "100-8*12", expect: "4" }, { expr: "250-10*23", expect: "20" }], R`Vì $12\times 13=156$ nên $156:12=13$, không phải $14$. Ta có $25\times 12=300$. Với $100:12$ thì $12\times 8=96$ và dư $100-96=4$. Với $250:23$ thì $23\times 10=230$ và dư $20$; số dư $30$ lớn hơn số chia nên không thể đúng.`), ask: { kind: "truefalse", statements: [R`$156:12=14$.`, R`$300:25=12$.`, R`Chia $100$ cho $12$ được thương $8$ và dư $4$.`, R`Chia $250$ cho $23$ được thương $10$ và dư $30$.`], truth: [false, true, true, false] } },
        ],
        {
          whyTrue: R`Phép chia hỏi số chia được lấy bao nhiêu lần thì vừa bằng số bị chia. Chia từng phần từ hàng cao xuống hàng thấp là trả lời câu hỏi đó theo từng chục, rồi từng đơn vị.`,
          pitfalls: R`Quên viết chữ số $0$ vào thương khi phần vừa hạ nhỏ hơn số chia. Với $240:12$, thương là $20$ chứ không phải $2$.`,
        },
      ),
      bai(
        "tinh-chat",
        "Tính chất giao hoán, kết hợp và phân phối",
        R`Đổi chỗ các số hạng thì tổng không đổi, đổi chỗ các thừa số thì tích không đổi. Có thể nhóm các số theo cách thuận tiện. Nhân một số với một tổng thì nhân số đó với từng số hạng rồi cộng lại.`,
        [vd(
          R`Tính nhanh $25\times 7\times 4$.`,
          [
            buoc(R`Đổi chỗ và nhóm lại: $(25\times 4)\times 7$.`, R`Phép nhân có tính chất giao hoán và kết hợp, nên được phép đổi chỗ và nhóm lại.`),
            buoc(R`Ta có $100\times 7=700$.`, R`Nhóm $25$ với $4$ để được số tròn trăm, phép nhân còn lại rất dễ.`),
          ],
          R`Tích bằng $700$.`,
          [{ expr: "25*7*4", expect: "700" }],
        )],
        [
          luyen(R`Tính nhanh $36+47+64$.`, R`Tổng bằng $147$.`, [{ expr: "36+47+64", expect: "147" }], R`Nhóm $36$ với $64$ được $100$, rồi cộng $47$ thành $147$.`),
          luyen(R`Tính $8\times(10+5)$ theo hai cách.`, R`Kết quả bằng $120$.`, [{ expr: "8*(10+5)", expect: "120" }, { expr: "8*10+8*5", expect: "120" }], R`Cách một: $8\times 15=120$. Cách hai: $8\times 10+8\times 5=80+40=120$.`),
          luyen(R`Tính nhanh $17\times 6+17\times 4$.`, R`Kết quả bằng $170$.`, [{ expr: "17*6+17*4", expect: "170" }], R`Đặt $17$ làm thừa số chung: $17\times(6+4)=17\times 10=170$.`),
        luyen(R`Tính nhanh $25\times 37\times 4$.`, R`Kết quả bằng $3\,700$.`, [{ expr: "25*37*4", expect: "3700" }], R`Đổi chỗ để ghép $25\times 4=100$, rồi nhân với $37$: $100\times 37=3\,700$.`),
          { ...luyen(R`Tính nhanh bằng tính chất của phép tính. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "36+47+64", expect: "147" }, { expr: "8*(10+5)", expect: "120" }, { expr: "19*6+19*4", expect: "190" }, { expr: "25*7*4", expect: "700" }], R`Nhóm $36+64=100$ rồi cộng $47$ được $147$. Nhân một số với một tổng thì phải nhân với từng số hạng: $8\times(10+5)=8\times 10+8\times 5=120$. Đặt $19$ làm thừa số chung: $19\times(6+4)=190$. Nhóm $25\times 4=100$ rồi nhân $7$ được $700$, không phải $170$.`), ask: { kind: "truefalse", statements: [R`$36+47+64=147$.`, R`$8\times(10+5)=8\times 10+5$.`, R`$19\times 6+19\times 4=190$.`, R`$25\times 7\times 4=170$.`], truth: [true, false, true, false] } },
        ],
        {
          whyTrue: R`Xếp các chấm tròn thành $3$ hàng, mỗi hàng $5$ chấm. Đếm theo hàng được $3\times 5$, đếm theo cột được $5\times 3$, và số chấm vẫn như cũ. Tách mỗi hàng thành hai đoạn thì thấy tính chất phân phối.`,
          pitfalls: R`Dùng tính chất giao hoán cho phép trừ và phép chia. Hiệu $8-3$ khác $3-8$, thương $8:2$ khác $2:8$.`,
        },
      ),
      bai(
        "tong-hieu-4",
        "Tìm hai số khi biết tổng và hiệu",
        R`Biết tổng và hiệu của hai số thì số lớn bằng tổng cộng hiệu, rồi chia $2$. Số bé bằng tổng trừ hiệu, rồi chia $2$.`,
        [vd(
          R`Hai số có tổng $70$ và hiệu $10$. Tìm hai số đó.`,
          [
            buoc(R`Số lớn là $(70+10):2=40$.`, R`Thêm phần hiệu vào tổng thì được hai lần số lớn.`),
            buoc(R`Số bé là $70-40=30$.`, R`Tổng hai số là $70$, bớt số lớn đi thì còn số bé.`),
          ],
          R`Hai số cần tìm là $40$ và $30$.`,
          [{ expr: "(70+10)/2", expect: "40" }, { expr: "(70-10)/2", expect: "30" }],
        )],
        [
          luyen(R`Hai số có tổng $100$ và hiệu $20$. Số lớn bằng bao nhiêu?`, R`Số lớn bằng $60$.`, [{ expr: "(100+20)/2", expect: "60" }], R`Lấy tổng cộng hiệu rồi chia đôi: $120:2=60$.`),
          luyen(R`Hai số có tổng $50$ và hiệu $6$. Số bé bằng bao nhiêu?`, R`Số bé bằng $22$.`, [{ expr: "(50-6)/2", expect: "22" }], R`Lấy tổng trừ hiệu rồi chia đôi: $44:2=22$.`),
          luyen(R`Lớp có $35$ bạn, số bạn nữ nhiều hơn số bạn nam $3$ bạn. Lớp có bao nhiêu bạn nữ?`, R`Lớp có $19$ bạn nữ.`, [{ expr: "(35+3)/2", expect: "19" }], R`Số bạn nữ là số lớn: $(35+3):2=19$.`),
        luyen(R`Hai số có tổng $84$ và số lớn hơn số bé $12$ đơn vị. Tích hai số bằng bao nhiêu?`, R`Tích hai số bằng $1\,728$.`, [{ expr: "((84+12)/2)*((84-12)/2)", expect: "1728" }], R`Số lớn là $(84+12):2=48$, số bé là $(84-12):2=36$. Tích là $48\times 36=1\,728$.`),
          { ...luyen(R`Tìm hai số khi biết tổng và hiệu. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b sai, ý c đúng, ý d đúng.`, [{ expr: "(50+10)/2", expect: "30" }, { expr: "(64-8)/2", expect: "28" }, { expr: "(90+20)/2", expect: "55" }, { expr: "(32+4)/2", expect: "18" }], R`Số lớn là $(50+10):2=30$, không phải $40$ vì phải chia $2$. Số bé là $(64-8):2=28$, không phải $36$. Số lớn là $(90+20):2=55$. Số bạn nữ là $(32+4):2=18$.`), ask: { kind: "truefalse", statements: [R`Hai số có tổng $50$ và hiệu $10$ thì số lớn là $40$.`, R`Hai số có tổng $64$ và hiệu $8$ thì số bé là $36$.`, R`Hai số có tổng $90$ và hiệu $20$ thì số lớn là $55$.`, R`Lớp có $32$ bạn, số bạn nữ nhiều hơn số bạn nam $4$ bạn thì lớp có $18$ bạn nữ.`], truth: [false, false, true, true] } },
        ],
        {
          figure: "segment",
          whyTrue: R`Vẽ hai đoạn thẳng, đoạn dài hơn đoạn ngắn đúng bằng hiệu. Cắt bỏ phần hơn thì còn hai đoạn bằng số bé, nên tổng trừ hiệu bằng hai lần số bé.`,
          pitfalls: R`Chia đôi tổng rồi coi đó là một trong hai số. Chia đôi tổng chỉ cho số nằm chính giữa hai số cần tìm.`,
        },
      ),
    ]),
    chuong("do-luong-4", "Đo khối lượng, thời gian và diện tích", [
      bai(
        "yen-ta-tan",
        "Yến, tạ và tấn",
        R`Một yến bằng $10$ kilôgam. Một tạ bằng $10$ yến, tức $100$ kilôgam. Một tấn bằng $10$ tạ, tức $1000$ kilôgam.`,
        [vd(
          R`Đổi $3$ tấn $5$ tạ ra kilôgam.`,
          [
            buoc(R`Ta có $3$ tấn bằng $3000$ kilôgam và $5$ tạ bằng $500$ kilôgam.`, R`Mỗi tấn là $1000$ kilôgam, mỗi tạ là $100$ kilôgam.`),
            buoc(R`Cộng lại: $3000+500=3500$ kilôgam.`, R`Hai phần đã cùng đơn vị kilôgam nên cộng được.`),
          ],
          R`Kết quả là $3500$ kilôgam.`,
          [{ expr: "3*1000+5*100", expect: "3500" }],
        )],
        [
          luyen(R`Đổi $4$ tạ ra kilôgam.`, R`Bằng $400$ kilôgam.`, [{ expr: "4*100", expect: "400" }], R`Mỗi tạ là $100$ kilôgam, bốn tạ là $400$ kilôgam.`),
          luyen(R`Đổi $2000$ kilôgam ra tấn.`, R`Bằng $2$ tấn.`, [{ expr: "2000/1000", expect: "2" }], R`Cứ $1000$ kilôgam là một tấn, nên $2000$ kilôgam là $2$ tấn.`),
          luyen(R`Một xe chở $2$ tấn gạo, xe khác chở $15$ tạ gạo. Cả hai xe chở bao nhiêu tạ gạo?`, R`Cả hai xe chở $35$ tạ gạo.`, [{ expr: "2*10+15", expect: "35" }], R`Đổi $2$ tấn thành $20$ tạ, rồi cộng $15$ tạ được $35$ tạ.`),
        luyen(R`Một kho có $3$ tấn $5$ tạ gạo, bán đi $12$ yến. Kho còn lại bao nhiêu kilôgam gạo?`, R`Còn lại $3\,380$ kilôgam gạo.`, [{ expr: "3*1000+5*100-12*10", expect: "3380" }], R`Ta có $3$ tấn $5$ tạ là $3\,500$ kg, $12$ yến là $120$ kg, nên còn lại $3\,500-120=3\,380$ kg.`),
          { ...luyen(R`Đổi các đơn vị khối lượng. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "3*100", expect: "300" }, { expr: "5*10", expect: "50" }, { expr: "2*10", expect: "20" }, { expr: "6*100+30*10", expect: "900" }], R`Một tạ bằng $100$ kilôgam nên $3$ tạ là $300$ kilôgam. Một yến bằng $10$ kilôgam nên $5$ yến chỉ là $50$ kilôgam. Một tấn bằng $10$ tạ nên $2$ tấn là $20$ tạ. Ta có $30$ yến bằng $300$ kilôgam, tức $3$ tạ, nên tổng là $6+3=9$ tạ.`), ask: { kind: "truefalse", statements: [R`$3$ tạ bằng $300$ kilôgam.`, R`$5$ yến bằng $500$ kilôgam.`, R`$2$ tấn bằng $20$ tạ.`, R`$6$ tạ cộng $30$ yến bằng $36$ tạ.`], truth: [true, false, true, false] } },
        ],
        {
          whyTrue: R`Các đơn vị đo khối lượng xếp theo bậc mười, giống các hàng của số tự nhiên. Mỗi đơn vị gấp $10$ lần đơn vị bé hơn liền sau nó.`,
          pitfalls: R`Nhầm một tạ là $1000$ kilôgam. Tạ là $100$ kilôgam, tấn mới là $1000$ kilôgam.`,
        },
      ),
      bai(
        "giay-the-ki",
        "Giây và thế kỉ",
        R`Một phút có $60$ giây. Một thế kỉ có $100$ năm. Thế kỉ thứ nhất gồm các năm từ $1$ đến $100$, thế kỉ thứ hai mươi mốt gồm các năm từ $2001$ đến $2100$.`,
        [vd(
          R`Đổi $3$ phút $20$ giây ra giây.`,
          [
            buoc(R`Ta có $3$ phút bằng $3\times 60=180$ giây.`, R`Mỗi phút có $60$ giây, ba phút là ba lần $60$.`),
            buoc(R`Cộng thêm $20$ giây: $180+20=200$ giây.`, R`Phần giây lẻ được cộng vào sau khi đã đổi số phút.`),
          ],
          R`Kết quả là $200$ giây.`,
          [{ expr: "3*60+20", expect: "200" }],
        )],
        [
          luyen(R`Hai thế kỉ có bao nhiêu năm?`, R`Có $200$ năm.`, [{ expr: "2*100", expect: "200" }], R`Mỗi thế kỉ có $100$ năm, hai thế kỉ là $200$ năm.`),
          luyen(R`Đổi $120$ giây ra phút.`, R`Bằng $2$ phút.`, [{ expr: "120/60", expect: "2" }], R`Cứ $60$ giây là một phút, nên $120$ giây là $2$ phút.`),
          luyen(R`Năm $1945$ thuộc thế kỉ thứ mấy?`, R`Năm $1945$ thuộc thế kỉ thứ $20$.`, [{ expr: "floor(Rational(1945-1,100))+1", expect: "20" }], R`Các năm từ $1901$ đến $2000$ thuộc thế kỉ thứ $20$, và $1945$ nằm trong khoảng đó.`),
        luyen(R`Một bài hát dài $3$ phút $25$ giây. Bài hát đó dài bao nhiêu giây?`, R`Bài hát dài $205$ giây.`, [{ expr: "3*60+25", expect: "205" }], R`Đổi $3$ phút là $3\times 60=180$ giây, cộng thêm $25$ giây thì được $205$ giây.`),
          { ...luyen(R`Về giây và thế kỉ. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "180/60", expect: "3" }, { expr: "2*60+15", expect: "135" }, { expr: "2000/100", expect: "20" }], R`Một phút có $60$ giây nên $180$ giây là $3$ phút và $2\times 60+15=135$ giây. Thế kỉ thứ $20$ gồm các năm từ $1901$ đến $2000$ nên năm $2000$ chưa thuộc thế kỉ $21$ và năm $1901$ không thuộc thế kỉ $19$.`), ask: { kind: "truefalse", statements: [R`$180$ giây bằng $3$ phút.`, R`Năm $2000$ thuộc thế kỉ thứ $21$.`, R`$2$ phút $15$ giây bằng $135$ giây.`, R`Năm $1901$ thuộc thế kỉ thứ $19$.`], truth: [true, false, true, false] } },
        ],
        {
          whyTrue: R`Thế kỉ thứ nhất bắt đầu từ năm $1$, không có năm $0$. Vì vậy mỗi thế kỉ kết thúc ở một năm tròn trăm, và năm tròn trăm thuộc về thế kỉ cũ.`,
          pitfalls: R`Lấy hai chữ số đầu của năm làm số thế kỉ. Năm $1945$ thuộc thế kỉ thứ $20$, không phải thế kỉ thứ $19$.`,
        },
      ),
      bai(
        "dien-tich-4",
        "Đềximét vuông và mét vuông",
        R`Đềximét vuông là diện tích hình vuông cạnh $1$ đềximét. Một đềximét vuông bằng $100$ xentimét vuông. Một mét vuông bằng $100$ đềximét vuông.`,
        [vd(
          R`Một tấm bìa hình chữ nhật dài $3$ đềximét và rộng $2$ đềximét. Diện tích tấm bìa bằng bao nhiêu xentimét vuông?`,
          [
            buoc(R`Diện tích là $3\times 2=6$ đềximét vuông.`, R`Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng cùng đơn vị.`),
            buoc(R`Đổi đơn vị: $6\times 100=600$ xentimét vuông.`, R`Mỗi đềximét vuông chứa $10\times 10=100$ ô vuông cạnh một xentimét.`),
          ],
          R`Diện tích tấm bìa bằng $600$ xentimét vuông.`,
          [{ expr: "3*2*100", expect: "600" }],
        )],
        [
          luyen(R`Đổi $5$ mét vuông ra đềximét vuông.`, R`Bằng $500$ đềximét vuông.`, [{ expr: "5*100", expect: "500" }], R`Mỗi mét vuông bằng $100$ đềximét vuông, năm mét vuông là $500$.`),
          luyen(R`Đổi $300$ xentimét vuông ra đềximét vuông.`, R`Bằng $3$ đềximét vuông.`, [{ expr: "300/100", expect: "3" }], R`Cứ $100$ xentimét vuông là một đềximét vuông.`),
          luyen(R`Căn phòng hình chữ nhật dài $5$ mét và rộng $4$ mét. Diện tích căn phòng bằng bao nhiêu mét vuông?`, R`Diện tích bằng $20$ mét vuông.`, [{ expr: "5*4", expect: "20" }], R`Lấy chiều dài nhân chiều rộng: $5\times 4=20$ mét vuông.`),
        luyen(R`Một nền nhà hình chữ nhật dài $6$ m, rộng $4$ m. Diện tích nền nhà bằng bao nhiêu đềximét vuông?`, R`Diện tích bằng $2\,400$ đềximét vuông.`, [{ expr: "6*4*100", expect: "2400" }], R`Diện tích là $6\times 4=24$ mét vuông. Vì $1$ mét vuông bằng $100$ đềximét vuông nên diện tích là $24\times 100=2\,400$.`),
          { ...luyen(R`Đổi đơn vị diện tích và tính diện tích. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c đúng, ý d sai.`, [{ expr: "4*100", expect: "400" }, { expr: "200/100", expect: "2" }, { expr: "6*5", expect: "30" }, { expr: "3*2*100", expect: "600" }], R`Một mét vuông bằng $100$ đềximét vuông nên $4$ mét vuông là $400$ đềximét vuông. Một đềximét vuông bằng $100$ xăng-ti-mét vuông nên $200$ xăng-ti-mét vuông chỉ là $2$ đềximét vuông. Diện tích phòng là $6\times 5=30$ mét vuông. Nền nhà có diện tích $3\times 2=6$ mét vuông, tức $600$ đềximét vuông chứ không phải $60$.`), ask: { kind: "truefalse", statements: [R`$4$ mét vuông bằng $400$ đềximét vuông.`, R`$200$ xăng-ti-mét vuông bằng $20$ đềximét vuông.`, R`Căn phòng hình chữ nhật dài $6$ m, rộng $5$ m có diện tích $30$ mét vuông.`, R`Nền nhà hình chữ nhật dài $3$ m, rộng $2$ m có diện tích $60$ đềximét vuông.`], truth: [true, false, true, false] } },
        ],
        {
          figure: "rect",
          whyTrue: R`Hình vuông cạnh $1$ đềximét có cạnh dài $10$ xentimét, nên chia được thành $10$ hàng, mỗi hàng $10$ ô vuông cạnh $1$ xentimét. Vì thế hai đơn vị diện tích liền nhau gấp nhau $100$ lần, không phải $10$ lần.`,
          pitfalls: R`Đổi đơn vị diện tích theo bậc $10$ như đơn vị độ dài. Một mét bằng $10$ đềximét, nhưng một mét vuông bằng $100$ đềximét vuông.`,
        },
      ),
    ]),
  ],
};

/** Chương bài toán bổ sung nằm cuối sách của lớp. */
export const lop04: GradeBook = extendBook(source, {
  ...lop04Base,
  chapters: [
    ...lop04Base.chapters.flatMap((c) => c.id === "thong-ke-4" ? [
      chuong("du-lieu-4", "Kiểm đếm và biểu đồ cột", [lop4KiemDem, c.lessons.find(l => l.id === "bieu-do-cot-4")!], "Tallies and bar charts"),
      { ...c, title: "Trung bình cộng", titleEn: "Averages", lessons: c.lessons.filter(l => l.id !== "bieu-do-cot-4") },
    ]
      : c.id === "bon-phep-tinh" ? [c, lop4ChiaHet, lop4BieuThucChu] : [c]),
    lop4HinhBinhHanh,
  ],
});
