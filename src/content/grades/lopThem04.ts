/** Bài bổ sung lớp 4 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

const R = String.raw;

export const quyDong: GradeLesson = {
  id: "quy-dong",
  title: "Rút gọn và quy đồng mẫu số",
  summary: "Rút gọn là chia cả tử và mẫu cho cùng một số lớn hơn $1$. Quy đồng mẫu số hai phân số là viết lại chúng với cùng một mẫu, bằng cách nhân tử và mẫu của mỗi phân số với một số thích hợp.",
  examples: [
    {
      prompt: R`Quy đồng mẫu số $\frac{1}{2}$ và $\frac{1}{3}$.`,
      steps: [
        {
          claim: "Mẫu chung là $6$, vì $6$ chia hết cho cả $2$ và $3$.",
          why: "Mẫu chung phải chia hết cho từng mẫu thì mới đổi được.",
        },
        {
          claim: R`Ta có $\frac{1}{2}=\frac{3}{6}$ và $\frac{1}{3}=\frac{2}{6}$.`,
          why: "Nhân tử và mẫu với cùng một số thì giá trị phân số không đổi.",
        },
      ],
      ket: R`Hai phân số sau khi quy đồng là $\frac{3}{6}$ và $\frac{2}{6}$.`,
      checks: [{ expr: "Rational(1,2)*6", expect: "3" }, { expr: "Rational(1,3)*6", expect: "2" }],
    },
    {
      prompt: R`Rút gọn $\frac{18}{24}$, rồi quy đồng mẫu số hai phân số $\frac{3}{4}$ và $\frac{5}{6}$.`,
      steps: [
        {
          claim: R`Chia cả tử và mẫu cho $6$: $\frac{18}{24}=\frac{3}{4}$.`,
          why: "Số $6$ là số lớn nhất chia hết cả $18$ và $24$, nên rút gọn một lần là xong.",
        },
        {
          claim: R`Mẫu chung nhỏ nhất là $12$: $\frac{3}{4}=\frac{9}{12}$ và $\frac{5}{6}=\frac{10}{12}$.`,
          why: "Số $12$ chia hết cho cả $4$ và $6$, nên chọn làm mẫu chung.",
        },
      ],
      ket: R`Ta có $\frac{18}{24}=\frac{3}{4}$, và hai phân số sau khi quy đồng là $\frac{9}{12}$, $\frac{10}{12}$.`,
      checks: [{ expr: "Rational(18,24)", expect: "Rational(3,4)" }],
    },
  ],
  drills: [
    {
      prompt: R`Rút gọn $\frac{6}{8}$.`,
      answer: R`Phân số tối giản là $\frac{3}{4}$.`,
      checks: [{ expr: "Rational(6,8)", expect: "Rational(3,4)" }],
      why: R`Chia cả tử và mẫu cho $2$ thì được $\frac{3}{4}$.`,
      ask: { kind: "reducedFraction", numerator: 3, denominator: 4 },
      stars: 1,
    },
    {
      prompt: R`Viết $\frac{2}{5}$ thành phân số có mẫu $10$. Tử số mới bằng bao nhiêu?`,
      answer: "Tử số mới bằng $4$.",
      checks: [{ expr: "Rational(2,5)*10", expect: "4" }],
      why: R`Nhân cả tử và mẫu với $2$, vì $5\times 2=10$.`,
      stars: 1,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: R`Quy đồng $\frac{3}{4}$ và $\frac{5}{6}$ với mẫu chung $12$. Tử số mới của phân số thứ nhất bằng bao nhiêu?`,
      answer: "Tử số mới bằng $9$.",
      checks: [{ expr: "Rational(3,4)*12", expect: "9" }],
      why: R`Mẫu $4$ nhân $3$ được $12$, nên tử cũng nhân $3$: $3\times 3=9$.`,
      stars: 2,
      ask: { kind: "number", value: 9, tolerance: 0.001 },
    },
    {
      prompt: R`Quy đồng mẫu số $\frac{5}{6}$ và $\frac{3}{8}$ với mẫu chung nhỏ nhất. Mẫu chung đó bằng bao nhiêu?`,
      answer: "Mẫu chung nhỏ nhất bằng $24$.",
      checks: [{ expr: "lcm(6,8)", expect: "24" }],
      why: R`Mẫu chung phải chia hết cho $6$ và $8$. Số nhỏ nhất như vậy là $24$, vì $24=6\times 4=8\times 3$.`,
      stars: 3,
      ask: { kind: "number", value: 24, tolerance: 0.001 },
    },
    {
      prompt: "Rút gọn và quy đồng mẫu số. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
      checks: [
        { expr: "Rational(1,2)*6", expect: "3" },
        { expr: "Rational(10,15)", expect: "Rational(2,3)" },
        { expr: "lcm(4,6)", expect: "12" },
        { expr: "Rational(3,5)*20", expect: "12" },
      ],
      why: R`Mẫu chung $6$ chia hết cho $2$ và $3$, nên $\frac{1}{2}=\frac{3}{6}$ và $\frac{1}{3}=\frac{2}{6}$. Chia cả tử và mẫu của $\frac{10}{15}$ cho $5$ được $\frac{2}{3}$. Mẫu chung nhỏ nhất của $4$ và $6$ là $12$, không phải $24$. Từ mẫu $5$ lên $20$ phải nhân $4$ nên tử số mới là $3\times 4=12$, không phải $15$.`,
      ask: {
        kind: "truefalse",
        statements: [
          R`Quy đồng $\frac{1}{2}$ và $\frac{1}{3}$ với mẫu chung $6$ được $\frac{3}{6}$ và $\frac{2}{6}$.`,
          R`Rút gọn $\frac{10}{15}$ được $\frac{2}{3}$.`,
          R`Mẫu chung nhỏ nhất của $\frac{1}{4}$ và $\frac{1}{6}$ là $24$.`,
          R`Viết $\frac{3}{5}$ thành phân số có mẫu $20$ thì tử số mới là $15$.`,
        ],
        truth: [true, true, false, false],
      },
      stars: 3,
    },
  ],
  titleEn: "Simplifying and common denominators",
};

export const congTruPhanSo: GradeLesson = {
  id: "cong-tru-phan-so",
  title: "Cộng, trừ và nhân phân số",
  summary: "Cộng hoặc trừ hai phân số cùng mẫu thì cộng hoặc trừ hai tử và giữ nguyên mẫu. Khác mẫu thì quy đồng trước. Nhân hai phân số thì lấy tử nhân tử, mẫu nhân mẫu.",
  examples: [
    {
      prompt: R`Tính $\frac{1}{2}+\frac{1}{3}$ và $\frac{2}{3}\times\frac{3}{4}$.`,
      steps: [
        {
          claim: R`Quy đồng: $\frac{1}{2}+\frac{1}{3}=\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$.`,
          why: "Các phần phải to bằng nhau thì mới cộng số phần được.",
        },
        {
          claim: R`Nhân: $\frac{2}{3}\times\frac{3}{4}=\frac{6}{12}=\frac{1}{2}$.`,
          why: "Tử nhân tử, mẫu nhân mẫu, rồi rút gọn kết quả.",
        },
      ],
      ket: R`Tổng bằng $\frac{5}{6}$ và tích bằng $\frac{1}{2}$.`,
      checks: [
        { expr: "Rational(1,2)+Rational(1,3)", expect: "Rational(5,6)" },
        { expr: "Rational(2,3)*Rational(3,4)", expect: "Rational(1,2)" },
      ],
    },
    {
      prompt: R`Một tấm bìa, bạn Mai tô màu $\frac{2}{5}$ tấm, bạn Lan tô thêm $\frac{1}{3}$ tấm. Hai bạn đã tô bao nhiêu phần tấm bìa, và còn bao nhiêu phần chưa tô?`,
      steps: [
        {
          claim: R`Hai bạn tô được $\frac{2}{5}+\frac{1}{3}=\frac{6}{15}+\frac{5}{15}=\frac{11}{15}$ tấm bìa.`,
          why: "Quy đồng mẫu số $15$ rồi cộng hai tử số.",
        },
        {
          claim: R`Còn lại $1-\frac{11}{15}=\frac{4}{15}$ tấm bìa chưa tô.`,
          why: R`Cả tấm bìa bằng $\frac{15}{15}$.`,
        },
      ],
      ket: R`Đã tô $\frac{11}{15}$ tấm bìa, còn $\frac{4}{15}$ tấm chưa tô.`,
      checks: [{ expr: "1-Rational(2,5)-Rational(1,3)", expect: "Rational(4,15)" }],
    },
  ],
  drills: [
    {
      prompt: R`Tính $\frac{3}{5}-\frac{1}{5}$.`,
      answer: R`Hiệu bằng $\frac{2}{5}$.`,
      checks: [{ expr: "Rational(3,5)-Rational(1,5)", expect: "Rational(2,5)" }],
      why: "Cùng mẫu $5$, lấy tử trừ tử: $3-1=2$.",
      stars: 1,
      ask: { kind: "number", value: 0.4, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $\frac{1}{4}+\frac{1}{2}$.`,
      answer: R`Tổng bằng $\frac{3}{4}$.`,
      checks: [{ expr: "Rational(1,4)+Rational(1,2)", expect: "Rational(3,4)" }],
      why: R`Đổi $\frac{1}{2}$ thành $\frac{2}{4}$, rồi cộng tử: $1+2=3$.`,
      stars: 1,
      ask: { kind: "number", value: 0.75, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $\frac{2}{5}\times\frac{1}{3}$.`,
      answer: R`Tích bằng $\frac{2}{15}$.`,
      checks: [{ expr: "Rational(2,5)*Rational(1,3)", expect: "Rational(2,15)" }],
      why: "Tử nhân tử được $2$, mẫu nhân mẫu được $15$.",
      stars: 2,
      ask: { kind: "number", value: 0.13333333333333333, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $\frac{2}{3}+\frac{3}{4}-\frac{1}{6}$.`,
      answer: R`Kết quả bằng $\frac{5}{4}$.`,
      checks: [{ expr: "Rational(2,3)+Rational(3,4)-Rational(1,6)", expect: "5/4" }],
      why: R`Quy đồng mẫu $12$: $\frac{8}{12}+\frac{9}{12}-\frac{2}{12}=\frac{15}{12}=\frac{5}{4}$.`,
      stars: 3,
      ask: { kind: "number", value: 1.25, tolerance: 0.001 },
    },
    {
      prompt: "Cộng, trừ và nhân các phân số. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
      checks: [
        { expr: "Rational(1,3)+Rational(1,4)", expect: "Rational(7,12)" },
        { expr: "Rational(5,6)-Rational(1,3)", expect: "Rational(1,2)" },
        { expr: "Rational(2,3)*Rational(3,5)", expect: "Rational(2,5)" },
        { expr: "Rational(3,4)+Rational(1,4)", expect: "1" },
      ],
      why: R`Quy đồng $\frac{1}{3}+\frac{1}{4}=\frac{4}{12}+\frac{3}{12}=\frac{7}{12}$. Phép trừ phải quy đồng chứ không trừ tử cho tử, mẫu cho mẫu: $\frac{5}{6}-\frac{1}{3}=\frac{5}{6}-\frac{2}{6}=\frac{1}{2}$. Nhân hai phân số thì tử nhân tử, mẫu nhân mẫu: $\frac{2\times 3}{3\times 5}=\frac{2}{5}$. Hai phân số cùng mẫu cộng lại được $\frac{4}{4}=1$.`,
      ask: {
        kind: "truefalse",
        statements: [
          R`$\frac{1}{3}+\frac{1}{4}=\frac{7}{12}$.`,
          R`$\frac{5}{6}-\frac{1}{3}=\frac{4}{3}$.`,
          R`$\frac{2}{3}\times\frac{3}{5}=\frac{5}{8}$.`,
          R`$\frac{3}{4}+\frac{1}{4}=1$.`,
        ],
        truth: [true, false, false, true],
      },
      stars: 3,
    },
  ],
  titleEn: "Adding, subtracting and multiplying fractions",
};

export const nhanHaiChuSo: GradeLesson = {
  id: "nhan-hai-chu-so",
  title: "Nhân với số có hai chữ số",
  summary: "Tách số có hai chữ số thành chục và đơn vị, nhân lần lượt rồi cộng hai tích riêng. Tích riêng thứ hai viết lùi sang trái một cột vì đó là số chục.",
  examples: [
    {
      prompt: R`Tính $36\times 23$.`,
      steps: [
        {
          claim: R`Nhân với hàng đơn vị: $36\times 3=108$.`,
          why: "Số $23$ gồm $2$ chục và $3$ đơn vị, nhân với $3$ đơn vị trước.",
        },
        {
          claim: R`Nhân với hàng chục: $36\times 20=720$. Cộng lại: $108+720=828$.`,
          why: "Nhân với $2$ chục cho kết quả là số chục, nên tích riêng này tận cùng bằng $0$.",
        },
      ],
      ket: "Tích bằng $828$.",
      checks: [{ expr: "36*23", expect: "828" }],
    },
    {
      prompt: "Một hội trường có $28$ hàng ghế, mỗi hàng $45$ ghế. Hội trường có bao nhiêu ghế?",
      steps: [
        {
          claim: R`Tính hai tích riêng: $45\times 8=360$ và $45\times 2=90$, tích riêng thứ hai viết lùi sang trái một hàng.`,
          why: "Chữ số $2$ ở hàng chục, nên tích riêng thứ hai thật ra là $900$.",
        },
        { claim: "Cộng hai tích riêng: $360+900=1260$.", why: "Tích bằng tổng các tích riêng theo đúng hàng." },
      ],
      ket: "Hội trường có $1260$ ghế.",
      checks: [{ expr: "28*45", expect: "1260" }],
    },
  ],
  drills: [
    {
      prompt: R`Tính $12\times 11$.`,
      answer: "Tích bằng $132$.",
      checks: [{ expr: "12*11", expect: "132" }],
      why: R`Ta có $12\times 1=12$ và $12\times 10=120$, cộng lại được $132$.`,
      stars: 1,
      ask: { kind: "number", value: 132, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $45\times 20$.`,
      answer: "Tích bằng $900$.",
      checks: [{ expr: "45*20", expect: "900" }],
      why: "Nhân $45$ với $2$ được $90$, rồi thêm một chữ số $0$ vì nhân với $2$ chục.",
      stars: 1,
      ask: { kind: "number", value: 900, tolerance: 0.001 },
    },
    {
      prompt: "Mỗi thùng có $24$ chai nước. Hỏi $15$ thùng có bao nhiêu chai?",
      answer: "Có $360$ chai.",
      checks: [{ expr: "24*15", expect: "360" }],
      why: R`Ta có $24\times 5=120$ và $24\times 10=240$, tổng là $360$.`,
      stars: 2,
      ask: { kind: "number", value: 360, tolerance: 0.001 },
    },
    {
      prompt: "Một trường có $38$ lớp, mỗi lớp trồng $27$ cây. Cả trường trồng được bao nhiêu cây?",
      answer: R`Cả trường trồng được $1\,026$ cây.`,
      checks: [{ expr: "38*27", expect: "1026" }],
      why: R`Tính $38\times 27$: $38\times 20=760$ và $38\times 7=266$, cộng lại được $1\,026$.`,
      stars: 3,
      ask: { kind: "number", value: 1026, tolerance: 0.001 },
    },
    {
      prompt: "Kiểm tra các phép nhân. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
      checks: [
        { expr: "23*12", expect: "276" },
        { expr: "45*20", expect: "900" },
        { expr: "34*21", expect: "714" },
        { expr: "16*25", expect: "400" },
      ],
      why: R`Ta có $23\times 12=230+46=276$ và $16\times 25=400$. Với $45\times 20$ phải nhân $45\times 2=90$ rồi thêm một chữ số $0$, được $900$. Với $34\times 21$ thì $34\times 20=680$ cộng $34$ được $714$, không phải $704$.`,
      ask: {
        kind: "truefalse",
        statements: [R`$23\times 12=276$.`, R`$45\times 20=90$.`, R`$34\times 21=704$.`, R`$16\times 25=400$.`],
        truth: [true, false, false, true],
      },
      stars: 3,
    },
  ],
  titleEn: "Multiplying by a two-digit number",
};

export const chiaHaiChuSo: GradeLesson = {
  id: "chia-hai-chu-so",
  title: "Chia cho số có hai chữ số",
  summary: "Chia lần lượt từ trái sang phải. Mỗi lần ước lượng một chữ số của thương, nhân ngược lại rồi trừ. Số dư mỗi lần phải nhỏ hơn số chia.",
  examples: [
    {
      prompt: "Tính $672:21$.",
      steps: [
        {
          claim: R`Lấy $67$ chia $21$ được $3$, vì $21\times 3=63$. Dư $67-63=4$.`,
          why: "Ước lượng bằng $60:20=3$, rồi nhân ngược lại để kiểm tra.",
        },
        {
          claim: "Hạ $2$ được $42$. Lấy $42$ chia $21$ được $2$, dư $0$. Thương là $32$.",
          why: "Mỗi lần hạ một chữ số thì viết thêm một chữ số vào thương.",
        },
      ],
      ket: "Thương bằng $32$.",
      checks: [{ expr: "672/21", expect: "32" }],
    },
    {
      prompt: "Người ta xếp $1035$ quyển sách vào các thùng, mỗi thùng $45$ quyển. Cần bao nhiêu thùng?",
      steps: [
        {
          claim: R`Lấy $103$ chia $45$ được $2$, vì $45\times 2=90$, dư $13$.`,
          why: "Ước lượng thương bằng cách làm tròn $45$ thành $50$ rồi thử lại.",
        },
        {
          claim: "Hạ $5$ được $135$, chia $45$ được $3$. Vậy $1035:45=23$.",
          why: R`Thử lại: $45\times 23=1035$, không còn dư.`,
        },
      ],
      ket: "Cần $23$ thùng.",
      checks: [{ expr: "1035/45", expect: "23" }],
    },
  ],
  drills: [
    {
      prompt: "Tính $240:12$.",
      answer: "Thương bằng $20$.",
      checks: [{ expr: "240/12", expect: "20" }],
      why: "Lấy $24$ chia $12$ được $2$, hạ $0$ chia $12$ được $0$, thương là $20$.",
      stars: 1,
      ask: { kind: "number", value: 20, tolerance: 0.001 },
    },
    {
      prompt: "Tính $156:13$.",
      answer: "Thương bằng $12$.",
      checks: [{ expr: "156/13", expect: "12" }],
      why: R`Ta có $13\times 12=156$, nên phép chia hết và thương là $12$.`,
      stars: 1,
      ask: { kind: "number", value: 12, tolerance: 0.001 },
    },
    {
      prompt: "Xếp $375$ quyển sách vào các thùng, mỗi thùng $25$ quyển. Cần bao nhiêu thùng?",
      answer: "Cần $15$ thùng.",
      checks: [{ expr: "375/25", expect: "15" }],
      why: R`Ta có $25\times 15=375$, nên xếp vừa đủ $15$ thùng.`,
      stars: 2,
      ask: { kind: "number", value: 15, tolerance: 0.001 },
    },
    {
      prompt: "Chia $500$ cho $23$ được thương là $21$. Số dư bằng bao nhiêu?",
      answer: "Số dư bằng $17$.",
      checks: [{ expr: "500%23", expect: "17" }],
      why: R`Ta có $23\times 21=483$ và $500-483=17$. Vì $17<23$ nên $17$ đúng là số dư.`,
      stars: 3,
      ask: { kind: "number", value: 17, tolerance: 0.001 },
    },
    {
      prompt: "Kiểm tra các phép chia. Xét tính đúng sai của từng ý.",
      answer: "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
      checks: [
        { expr: "156/12", expect: "13" },
        { expr: "300/25", expect: "12" },
        { expr: "100-8*12", expect: "4" },
        { expr: "250-10*23", expect: "20" },
      ],
      why: R`Vì $12\times 13=156$ nên $156:12=13$, không phải $14$. Ta có $25\times 12=300$. Với $100:12$ thì $12\times 8=96$ và dư $100-96=4$. Với $250:23$ thì $23\times 10=230$ và dư $20$; số dư $30$ lớn hơn số chia nên không thể đúng.`,
      ask: {
        kind: "truefalse",
        statements: [
          "$156:12=14$.",
          "$300:25=12$.",
          "Chia $100$ cho $12$ được thương $8$ và dư $4$.",
          "Chia $250$ cho $23$ được thương $10$ và dư $30$.",
        ],
        truth: [false, true, true, false],
      },
      stars: 3,
    },
  ],
  titleEn: "Dividing by a two-digit number",
};

export const tinhChat: GradeLesson = {
  id: "tinh-chat",
  title: "Tính chất giao hoán, kết hợp và phân phối",
  summary: "Đổi chỗ các số hạng thì tổng không đổi, đổi chỗ các thừa số thì tích không đổi. Có thể nhóm các số theo cách thuận tiện. Nhân một số với một tổng thì nhân số đó với từng số hạng rồi cộng lại.",
  examples: [
    {
      prompt: R`Tính nhanh $25\times 7\times 4$.`,
      steps: [
        {
          claim: R`Đổi chỗ và nhóm lại: $(25\times 4)\times 7$.`,
          why: "Phép nhân có tính chất giao hoán và kết hợp, nên được phép đổi chỗ và nhóm lại.",
        },
        {
          claim: R`Ta có $100\times 7=700$.`,
          why: "Nhóm $25$ với $4$ để được số tròn trăm, phép nhân còn lại rất dễ.",
        },
      ],
      ket: "Tích bằng $700$.",
      checks: [{ expr: "25*7*4", expect: "700" }],
    },
    {
      prompt: R`Tính nhanh $47\times 36+47\times 64$.`,
      steps: [
        {
          claim: R`Hai tích có chung thừa số $47$, nên viết thành $47\times(36+64)$.`,
          why: "Tính chất phân phối cho phép gom thừa số chung ra ngoài.",
        },
        {
          claim: R`Ta có $36+64=100$, nên kết quả bằng $47\times 100=4700$.`,
          why: "Nhân với một trăm chỉ cần viết thêm hai chữ số không.",
        },
      ],
      ket: "Kết quả bằng $4700$.",
      checks: [{ expr: "47*36+47*64", expect: "4700" }],
    },
  ],
  drills: [
    {
      prompt: "Tính nhanh $36+47+64$.",
      answer: "Tổng bằng $147$.",
      checks: [{ expr: "36+47+64", expect: "147" }],
      why: "Nhóm $36$ với $64$ được $100$, rồi cộng $47$ thành $147$.",
      stars: 1,
      ask: { kind: "number", value: 147, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $8\times(10+5)$ theo hai cách.`,
      answer: "Kết quả bằng $120$.",
      checks: [{ expr: "8*(10+5)", expect: "120" }, { expr: "8*10+8*5", expect: "120" }],
      why: R`Cách một: $8\times 15=120$. Cách hai: $8\times 10+8\times 5=80+40=120$.`,
      stars: 1,
      ask: { kind: "number", value: 120, tolerance: 0.001 },
    },
    {
      prompt: R`Tính nhanh $17\times 6+17\times 4$.`,
      answer: "Kết quả bằng $170$.",
      checks: [{ expr: "17*6+17*4", expect: "170" }],
      why: R`Đặt $17$ làm thừa số chung: $17\times(6+4)=17\times 10=170$.`,
      stars: 2,
      ask: { kind: "number", value: 170, tolerance: 0.001 },
    },
    {
      prompt: R`Tính nhanh $25\times 37\times 4$.`,
      answer: R`Kết quả bằng $3\,700$.`,
      checks: [{ expr: "25*37*4", expect: "3700" }],
      why: R`Đổi chỗ để ghép $25\times 4=100$, rồi nhân với $37$: $100\times 37=3\,700$.`,
      stars: 3,
      ask: { kind: "number", value: 3700, tolerance: 0.001 },
    },
    {
      prompt: "Tính nhanh bằng tính chất của phép tính. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
      checks: [
        { expr: "36+47+64", expect: "147" },
        { expr: "8*(10+5)", expect: "120" },
        { expr: "19*6+19*4", expect: "190" },
        { expr: "25*7*4", expect: "700" },
      ],
      why: R`Nhóm $36+64=100$ rồi cộng $47$ được $147$. Nhân một số với một tổng thì phải nhân với từng số hạng: $8\times(10+5)=8\times 10+8\times 5=120$. Đặt $19$ làm thừa số chung: $19\times(6+4)=190$. Nhóm $25\times 4=100$ rồi nhân $7$ được $700$, không phải $170$.`,
      ask: {
        kind: "truefalse",
        statements: [
          "$36+47+64=147$.",
          R`$8\times(10+5)=8\times 10+5$.`,
          R`$19\times 6+19\times 4=190$.`,
          R`$25\times 7\times 4=170$.`,
        ],
        truth: [true, false, true, false],
      },
      stars: 3,
    },
  ],
  titleEn: "Commutative, associative and distributive laws",
};

export const tongHieu: GradeLesson = {
  id: "tong-hieu-4",
  title: "Tìm hai số khi biết tổng và hiệu",
  summary: "Biết tổng và hiệu của hai số thì số lớn bằng tổng cộng hiệu, rồi chia $2$. Số bé bằng tổng trừ hiệu, rồi chia $2$.",
  examples: [
    {
      prompt: "Hai số có tổng $70$ và hiệu $10$. Tìm hai số đó.",
      steps: [
        { claim: "Số lớn là $(70+10):2=40$.", why: "Thêm phần hiệu vào tổng thì được hai lần số lớn." },
        { claim: "Số bé là $70-40=30$.", why: "Tổng hai số là $70$, bớt số lớn đi thì còn số bé." },
      ],
      ket: "Hai số cần tìm là $40$ và $30$.",
      checks: [{ expr: "(70+10)/2", expect: "40" }, { expr: "(70-10)/2", expect: "30" }],
    },
    {
      prompt: "Hai thùng có tất cả $96$ lít dầu. Thùng thứ nhất nhiều hơn thùng thứ hai $14$ lít. Mỗi thùng có bao nhiêu lít?",
      steps: [
        {
          claim: "Số bé bằng tổng trừ hiệu rồi chia hai: $(96-14):2=41$ lít.",
          why: "Bớt phần hơn ở thùng lớn thì hai thùng bằng nhau.",
        },
        { claim: "Số lớn bằng $41+14=55$ lít.", why: "Thử lại: $55+41=96$ và $55-41=14$." },
      ],
      ket: "Thùng thứ nhất có $55$ lít, thùng thứ hai có $41$ lít.",
      checks: [{ expr: "(96-14)/2", expect: "41" }, { expr: "(96+14)/2", expect: "55" }],
    },
  ],
  drills: [
    {
      prompt: "Hai số có tổng $100$ và hiệu $20$. Số lớn bằng bao nhiêu?",
      answer: "Số lớn bằng $60$.",
      checks: [{ expr: "(100+20)/2", expect: "60" }],
      why: "Lấy tổng cộng hiệu rồi chia đôi: $120:2=60$.",
      stars: 1,
      ask: { kind: "number", value: 60, tolerance: 0.001 },
    },
    {
      prompt: "Hai số có tổng $50$ và hiệu $6$. Số bé bằng bao nhiêu?",
      answer: "Số bé bằng $22$.",
      checks: [{ expr: "(50-6)/2", expect: "22" }],
      why: "Lấy tổng trừ hiệu rồi chia đôi: $44:2=22$.",
      stars: 1,
      ask: { kind: "number", value: 22, tolerance: 0.001 },
    },
    {
      prompt: "Lớp có $35$ bạn, số bạn nữ nhiều hơn số bạn nam $3$ bạn. Lớp có bao nhiêu bạn nữ?",
      answer: "Lớp có $19$ bạn nữ.",
      checks: [{ expr: "(35+3)/2", expect: "19" }],
      why: "Số bạn nữ là số lớn: $(35+3):2=19$.",
      stars: 2,
      ask: { kind: "number", value: 19, tolerance: 0.001 },
    },
    {
      prompt: "Hai số có tổng $84$ và số lớn hơn số bé $12$ đơn vị. Tích hai số bằng bao nhiêu?",
      answer: R`Tích hai số bằng $1\,728$.`,
      checks: [{ expr: "((84+12)/2)*((84-12)/2)", expect: "1728" }],
      why: R`Số lớn là $(84+12):2=48$, số bé là $(84-12):2=36$. Tích là $48\times 36=1\,728$.`,
      stars: 3,
      ask: { kind: "number", value: 1728, tolerance: 0.001 },
    },
    {
      prompt: "Tìm hai số khi biết tổng và hiệu. Xét tính đúng sai của từng ý.",
      answer: "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
      checks: [
        { expr: "(50+10)/2", expect: "30" },
        { expr: "(64-8)/2", expect: "28" },
        { expr: "(90+20)/2", expect: "55" },
        { expr: "(32+4)/2", expect: "18" },
      ],
      why: "Số lớn là $(50+10):2=30$, không phải $40$ vì phải chia $2$. Số bé là $(64-8):2=28$, không phải $36$. Số lớn là $(90+20):2=55$. Số bạn nữ là $(32+4):2=18$.",
      ask: {
        kind: "truefalse",
        statements: [
          "Hai số có tổng $50$ và hiệu $10$ thì số lớn là $40$.",
          "Hai số có tổng $64$ và hiệu $8$ thì số bé là $36$.",
          "Hai số có tổng $90$ và hiệu $20$ thì số lớn là $55$.",
          "Lớp có $32$ bạn, số bạn nữ nhiều hơn số bạn nam $4$ bạn thì lớp có $18$ bạn nữ.",
        ],
        truth: [false, false, true, true],
      },
      stars: 3,
    },
  ],
  figure: "segment",
  titleEn: "Two numbers from their sum and difference",
};

export const yenTaTan: GradeLesson = {
  id: "yen-ta-tan",
  title: "Yến, tạ và tấn",
  summary: "Một yến bằng $10$ kilôgam. Một tạ bằng $10$ yến, tức $100$ kilôgam. Một tấn bằng $10$ tạ, tức $1000$ kilôgam.",
  examples: [
    {
      prompt: "Đổi $3$ tấn $5$ tạ ra kilôgam.",
      steps: [
        {
          claim: "Ta có $3$ tấn bằng $3000$ kilôgam và $5$ tạ bằng $500$ kilôgam.",
          why: "Mỗi tấn là $1000$ kilôgam, mỗi tạ là $100$ kilôgam.",
        },
        { claim: "Cộng lại: $3000+500=3500$ kilôgam.", why: "Hai phần đã cùng đơn vị kilôgam nên cộng được." },
      ],
      ket: "Kết quả là $3500$ kilôgam.",
      checks: [{ expr: "3*1000+5*100", expect: "3500" }],
    },
    {
      prompt: "Một xe tải chở được $4$ tấn hàng. Đã chở $25$ bao gạo, mỗi bao $1$ tạ. Xe còn chở thêm được bao nhiêu kilôgam?",
      steps: [
        {
          claim: R`Đổi về kilôgam: $4$ tấn là $4000$ kilôgam, $25$ bao là $25\times 100=2500$ kilôgam.`,
          why: "Một tấn bằng một nghìn kilôgam, một tạ bằng một trăm kilôgam.",
        },
        { claim: "Còn chở thêm được $4000-2500=1500$ kilôgam.", why: "Hai số đã cùng đơn vị nên trừ được." },
      ],
      ket: "Xe còn chở thêm được $1500$ kilôgam.",
      checks: [{ expr: "4000-25*100", expect: "1500" }],
    },
  ],
  drills: [
    {
      prompt: "Đổi $4$ tạ ra kilôgam.",
      answer: "Bằng $400$ kilôgam.",
      checks: [{ expr: "4*100", expect: "400" }],
      why: "Mỗi tạ là $100$ kilôgam, bốn tạ là $400$ kilôgam.",
      stars: 1,
      ask: { kind: "number", value: 400, tolerance: 0.001 },
    },
    {
      prompt: "Đổi $2000$ kilôgam ra tấn.",
      answer: "Bằng $2$ tấn.",
      checks: [{ expr: "2000/1000", expect: "2" }],
      why: "Cứ $1000$ kilôgam là một tấn, nên $2000$ kilôgam là $2$ tấn.",
      stars: 1,
      ask: { kind: "number", value: 2, tolerance: 0.001 },
    },
    {
      prompt: "Một xe chở $2$ tấn gạo, xe khác chở $15$ tạ gạo. Cả hai xe chở bao nhiêu tạ gạo?",
      answer: "Cả hai xe chở $35$ tạ gạo.",
      checks: [{ expr: "2*10+15", expect: "35" }],
      why: "Đổi $2$ tấn thành $20$ tạ, rồi cộng $15$ tạ được $35$ tạ.",
      stars: 2,
      ask: { kind: "number", value: 35, tolerance: 0.001 },
    },
    {
      prompt: "Một kho có $3$ tấn $5$ tạ gạo, bán đi $12$ yến. Kho còn lại bao nhiêu kilôgam gạo?",
      answer: R`Còn lại $3\,380$ kilôgam gạo.`,
      checks: [{ expr: "3*1000+5*100-12*10", expect: "3380" }],
      why: R`Ta có $3$ tấn $5$ tạ là $3\,500$ kg, $12$ yến là $120$ kg, nên còn lại $3\,500-120=3\,380$ kg.`,
      stars: 3,
      ask: { kind: "number", value: 3380, tolerance: 0.001 },
    },
    {
      prompt: "Đổi các đơn vị khối lượng. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
      checks: [
        { expr: "3*100", expect: "300" },
        { expr: "5*10", expect: "50" },
        { expr: "2*10", expect: "20" },
        { expr: "6*100+30*10", expect: "900" },
      ],
      why: "Một tạ bằng $100$ kilôgam nên $3$ tạ là $300$ kilôgam. Một yến bằng $10$ kilôgam nên $5$ yến chỉ là $50$ kilôgam. Một tấn bằng $10$ tạ nên $2$ tấn là $20$ tạ. Ta có $30$ yến bằng $300$ kilôgam, tức $3$ tạ, nên tổng là $6+3=9$ tạ.",
      ask: {
        kind: "truefalse",
        statements: [
          "$3$ tạ bằng $300$ kilôgam.",
          "$5$ yến bằng $500$ kilôgam.",
          "$2$ tấn bằng $20$ tạ.",
          "$6$ tạ cộng $30$ yến bằng $36$ tạ.",
        ],
        truth: [true, false, true, false],
      },
      stars: 3,
    },
  ],
  titleEn: "Ten-kilogram, hundred-kilogram and tonne units",
};

export const giayTheKi: GradeLesson = {
  id: "giay-the-ki",
  title: "Giây và thế kỉ",
  summary: "Một phút có $60$ giây. Một thế kỉ có $100$ năm. Thế kỉ thứ nhất gồm các năm từ $1$ đến $100$, thế kỉ thứ hai mươi mốt gồm các năm từ $2001$ đến $2100$.",
  examples: [
    {
      prompt: "Đổi $3$ phút $20$ giây ra giây.",
      steps: [
        {
          claim: R`Ta có $3$ phút bằng $3\times 60=180$ giây.`,
          why: "Mỗi phút có $60$ giây, ba phút là ba lần $60$.",
        },
        {
          claim: "Cộng thêm $20$ giây: $180+20=200$ giây.",
          why: "Phần giây lẻ được cộng vào sau khi đã đổi số phút.",
        },
      ],
      ket: "Kết quả là $200$ giây.",
      checks: [{ expr: "3*60+20", expect: "200" }],
    },
    {
      prompt: "Năm $2025$ thuộc thế kỉ nào? Năm $1945$ thuộc thế kỉ nào?",
      steps: [
        {
          claim: "Thế kỉ hai mươi mốt gồm các năm từ $2001$ đến $2100$, nên năm $2025$ thuộc thế kỉ $XXI$.",
          why: "Mỗi thế kỉ dài một trăm năm, bắt đầu từ năm có đuôi là một.",
        },
        {
          claim: "Thế kỉ hai mươi gồm các năm từ $1901$ đến $2000$, nên năm $1945$ thuộc thế kỉ $XX$.",
          why: "Lấy hai chữ số đầu cộng thêm một khi năm không tròn trăm.",
        },
      ],
      ket: "Năm $2025$ thuộc thế kỉ $XXI$, năm $1945$ thuộc thế kỉ $XX$.",
      checks: [{ expr: "2025//100+1", expect: "21" }],
    },
  ],
  drills: [
    {
      prompt: "Hai thế kỉ có bao nhiêu năm?",
      answer: "Có $200$ năm.",
      checks: [{ expr: "2*100", expect: "200" }],
      why: "Mỗi thế kỉ có $100$ năm, hai thế kỉ là $200$ năm.",
      stars: 1,
      ask: { kind: "number", value: 200, tolerance: 0.001 },
    },
    {
      prompt: "Đổi $120$ giây ra phút.",
      answer: "Bằng $2$ phút.",
      checks: [{ expr: "120/60", expect: "2" }],
      why: "Cứ $60$ giây là một phút, nên $120$ giây là $2$ phút.",
      stars: 1,
      ask: { kind: "number", value: 2, tolerance: 0.001 },
    },
    {
      prompt: "Năm $1945$ thuộc thế kỉ thứ mấy?",
      answer: "Năm $1945$ thuộc thế kỉ thứ $20$.",
      checks: [{ expr: "floor(Rational(1945-1,100))+1", expect: "20" }],
      why: "Các năm từ $1901$ đến $2000$ thuộc thế kỉ thứ $20$, và $1945$ nằm trong khoảng đó.",
      stars: 2,
      ask: { kind: "number", value: 20, tolerance: 0.001 },
    },
    {
      prompt: "Một bài hát dài $3$ phút $25$ giây. Bài hát đó dài bao nhiêu giây?",
      answer: "Bài hát dài $205$ giây.",
      checks: [{ expr: "3*60+25", expect: "205" }],
      why: R`Đổi $3$ phút là $3\times 60=180$ giây, cộng thêm $25$ giây thì được $205$ giây.`,
      stars: 3,
      ask: { kind: "number", value: 205, tolerance: 0.001 },
    },
    {
      prompt: "Về giây và thế kỉ. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
      checks: [{ expr: "180/60", expect: "3" }, { expr: "2*60+15", expect: "135" }, { expr: "2000/100", expect: "20" }],
      why: R`Một phút có $60$ giây nên $180$ giây là $3$ phút và $2\times 60+15=135$ giây. Thế kỉ thứ $20$ gồm các năm từ $1901$ đến $2000$ nên năm $2000$ chưa thuộc thế kỉ $21$ và năm $1901$ không thuộc thế kỉ $19$.`,
      ask: {
        kind: "truefalse",
        statements: [
          "$180$ giây bằng $3$ phút.",
          "Năm $2000$ thuộc thế kỉ thứ $21$.",
          "$2$ phút $15$ giây bằng $135$ giây.",
          "Năm $1901$ thuộc thế kỉ thứ $19$.",
        ],
        truth: [true, false, true, false],
      },
      stars: 3,
    },
  ],
  titleEn: "Seconds and centuries",
};

export const dienTich4: GradeLesson = {
  id: "dien-tich-4",
  title: "Đềximét vuông và mét vuông",
  summary: "Đềximét vuông là diện tích hình vuông cạnh $1$ đềximét. Một đềximét vuông bằng $100$ xentimét vuông. Một mét vuông bằng $100$ đềximét vuông.",
  examples: [
    {
      prompt: "Một tấm bìa hình chữ nhật dài $3$ đềximét và rộng $2$ đềximét. Diện tích tấm bìa bằng bao nhiêu xentimét vuông?",
      steps: [
        {
          claim: R`Diện tích là $3\times 2=6$ đềximét vuông.`,
          why: "Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng cùng đơn vị.",
        },
        {
          claim: R`Đổi đơn vị: $6\times 100=600$ xentimét vuông.`,
          why: R`Mỗi đềximét vuông chứa $10\times 10=100$ ô vuông cạnh một xentimét.`,
        },
      ],
      ket: "Diện tích tấm bìa bằng $600$ xentimét vuông.",
      checks: [{ expr: "3*2*100", expect: "600" }],
    },
    {
      prompt: "Một căn phòng hình chữ nhật dài $5$ mét, rộng $4$ mét được lát bằng gạch vuông cạnh $5$ đềximét. Cần bao nhiêu viên gạch?",
      steps: [
        {
          claim: R`Diện tích phòng là $5\times 4=20$ mét vuông, tức $2000$ đềximét vuông.`,
          why: "Một mét vuông bằng một trăm đềximét vuông.",
        },
        {
          claim: R`Mỗi viên có diện tích $5\times 5=25$ đềximét vuông, nên cần $2000:25=80$ viên.`,
          why: "Chia diện tích phòng cho diện tích một viên, cùng đơn vị đềximét vuông.",
        },
      ],
      ket: "Cần $80$ viên gạch.",
      checks: [{ expr: "5*4*100/(5*5)", expect: "80" }],
    },
  ],
  drills: [
    {
      prompt: "Đổi $5$ mét vuông ra đềximét vuông.",
      answer: "Bằng $500$ đềximét vuông.",
      checks: [{ expr: "5*100", expect: "500" }],
      why: "Mỗi mét vuông bằng $100$ đềximét vuông, năm mét vuông là $500$.",
      stars: 1,
      ask: { kind: "number", value: 500, tolerance: 0.001 },
    },
    {
      prompt: "Đổi $300$ xentimét vuông ra đềximét vuông.",
      answer: "Bằng $3$ đềximét vuông.",
      checks: [{ expr: "300/100", expect: "3" }],
      why: "Cứ $100$ xentimét vuông là một đềximét vuông.",
      stars: 1,
      ask: { kind: "number", value: 3, tolerance: 0.001 },
    },
    {
      prompt: "Căn phòng hình chữ nhật dài $5$ mét và rộng $4$ mét. Diện tích căn phòng bằng bao nhiêu mét vuông?",
      answer: "Diện tích bằng $20$ mét vuông.",
      checks: [{ expr: "5*4", expect: "20" }],
      why: R`Lấy chiều dài nhân chiều rộng: $5\times 4=20$ mét vuông.`,
      stars: 2,
      ask: { kind: "number", value: 20, tolerance: 0.001 },
    },
    {
      prompt: "Một nền nhà hình chữ nhật dài $6$ m, rộng $4$ m. Diện tích nền nhà bằng bao nhiêu đềximét vuông?",
      answer: R`Diện tích bằng $2\,400$ đềximét vuông.`,
      checks: [{ expr: "6*4*100", expect: "2400" }],
      why: R`Diện tích là $6\times 4=24$ mét vuông. Vì $1$ mét vuông bằng $100$ đềximét vuông nên diện tích là $24\times 100=2\,400$.`,
      stars: 3,
      ask: { kind: "number", value: 2400, tolerance: 0.001 },
    },
    {
      prompt: "Đổi đơn vị diện tích và tính diện tích. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
      checks: [
        { expr: "4*100", expect: "400" },
        { expr: "200/100", expect: "2" },
        { expr: "6*5", expect: "30" },
        { expr: "3*2*100", expect: "600" },
      ],
      why: R`Một mét vuông bằng $100$ đềximét vuông nên $4$ mét vuông là $400$ đềximét vuông. Một đềximét vuông bằng $100$ xăng-ti-mét vuông nên $200$ xăng-ti-mét vuông chỉ là $2$ đềximét vuông. Diện tích phòng là $6\times 5=30$ mét vuông. Nền nhà có diện tích $3\times 2=6$ mét vuông, tức $600$ đềximét vuông chứ không phải $60$.`,
      ask: {
        kind: "truefalse",
        statements: [
          "$4$ mét vuông bằng $400$ đềximét vuông.",
          "$200$ xăng-ti-mét vuông bằng $20$ đềximét vuông.",
          "Căn phòng hình chữ nhật dài $6$ m, rộng $5$ m có diện tích $30$ mét vuông.",
          "Nền nhà hình chữ nhật dài $3$ m, rộng $2$ m có diện tích $60$ đềximét vuông.",
        ],
        truth: [true, false, true, false],
      },
      stars: 3,
    },
  ],
  figure: "rect",
  titleEn: "Square decimetres and square metres",
};
