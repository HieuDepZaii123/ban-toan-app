/** Bài bổ sung lớp 6 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

const R = String.raw;

export const congTruPhanSo6: GradeLesson = {
  id: "cong-tru-phan-so-6",
  title: "Cộng và trừ phân số",
  summary: "Muốn cộng hai phân số khác mẫu, quy đồng mẫu rồi cộng các tử và giữ nguyên mẫu. Trừ một phân số là cộng với số đối của nó. Kết quả nên rút gọn về phân số tối giản.",
  examples: [
    {
      prompt: R`Tính $\frac{2}{3}+\frac{1}{4}$ và $\frac{1}{6}-\frac{1}{2}$.`,
      steps: [
        {
          claim: R`Mẫu chung $12$: $\frac{2}{3}+\frac{1}{4}=\frac{8}{12}+\frac{3}{12}=\frac{11}{12}$.`,
          why: "Bội chung nhỏ nhất của $3$ và $4$ là $12$, dùng làm mẫu chung.",
        },
        {
          claim: R`Mẫu chung $6$: $\frac{1}{6}-\frac{1}{2}=\frac{1}{6}-\frac{3}{6}=-\frac{2}{6}=-\frac{1}{3}$.`,
          why: "Tử $1-3$ âm nên hiệu là phân số âm, rồi rút gọn cho $2$.",
        },
      ],
      ket: R`Tổng bằng $\frac{11}{12}$ và hiệu bằng $-\frac{1}{3}$.`,
      checks: [
        { expr: "Rational(2,3)+Rational(1,4)", expect: "Rational(11,12)" },
        { expr: "Rational(1,6)-Rational(1,2)", expect: "Rational(-1,3)" },
      ],
    },
    {
      prompt: R`Một bể có $\frac{3}{4}$ thể tích nước. Dùng hết $\frac{1}{3}$ thể tích bể. Bể còn lại bao nhiêu phần thể tích?`,
      steps: [
        {
          claim: R`Phép tính cần làm là $\frac{3}{4}-\frac{1}{3}$.`,
          why: "Lượng còn lại bằng lượng có trừ đi lượng đã dùng.",
        },
        {
          claim: R`Quy đồng mẫu $12$: $\frac{9}{12}-\frac{4}{12}=\frac{5}{12}$.`,
          why: "Hai phân số cùng chỉ các phần của cùng một bể nên trừ được sau khi quy đồng.",
        },
      ],
      ket: R`Bể còn $\frac{5}{12}$ thể tích nước.`,
      checks: [{ expr: "Rational(3,4)-Rational(1,3)", expect: "Rational(5,12)" }],
    },
  ],
  drills: [
    {
      prompt: R`Tính $\frac{3}{8}+\frac{1}{8}$.`,
      answer: R`Tổng bằng $\frac{1}{2}$.`,
      checks: [{ expr: "Rational(3,8)+Rational(1,8)", expect: "Rational(1,2)" }],
      why: R`Cùng mẫu $8$, cộng tử được $\frac{4}{8}$, rút gọn thành $\frac{1}{2}$.`,
      stars: 1,
      ask: { kind: "number", value: 0.5, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $\frac{5}{6}-\frac{1}{4}$.`,
      answer: R`Hiệu bằng $\frac{7}{12}$.`,
      checks: [{ expr: "Rational(5,6)-Rational(1,4)", expect: "Rational(7,12)" }],
      why: R`Mẫu chung $12$: $\frac{10}{12}-\frac{3}{12}=\frac{7}{12}$.`,
      stars: 1,
      ask: { kind: "number", value: 0.5833333333333334, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $-\frac{1}{3}+\frac{1}{2}$.`,
      answer: R`Tổng bằng $\frac{1}{6}$.`,
      checks: [{ expr: "Rational(-1,3)+Rational(1,2)", expect: "Rational(1,6)" }],
      why: R`Mẫu chung $6$: $-\frac{2}{6}+\frac{3}{6}=\frac{1}{6}$.`,
      stars: 2,
      ask: { kind: "number", value: 0.16666666666666666, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $\frac{3}{4}-\frac{5}{6}+\frac{7}{12}$.`,
      answer: R`Giá trị bằng $\frac{1}{2}$.`,
      checks: [{ expr: "Rational(3,4)-Rational(5,6)+Rational(7,12)", expect: "1/2" }],
      why: R`Quy đồng mẫu $12$: $\frac{9}{12}-\frac{10}{12}+\frac{7}{12}=\frac{6}{12}=\frac{1}{2}$.`,
      stars: 3,
      ask: { kind: "number", value: 0.5, tolerance: 0.001 },
    },
    {
      prompt: R`Bạn Nam tính $\frac{2}{3}-\frac{1}{4}$ bằng cách làm $\frac{2-1}{3\cdot 4}=\frac{1}{12}$. Kết quả đúng là bao nhiêu?`,
      answer: R`Kết quả đúng là $\frac{5}{12}$.`,
      checks: [{ expr: "Rational(2,3)-Rational(1,4)", expect: "Rational(5,12)" }],
      why: R`Quy đồng mẫu số $12$: $\frac{2}{3}-\frac{1}{4}=\frac{8}{12}-\frac{3}{12}=\frac{5}{12}$. Bạn Nam trừ hai tử nhưng nhân hai mẫu mà không quy đồng. Nếu trừ tử cho tử và mẫu cho mẫu thì ra $\frac{2-1}{3-4}=-1$.`,
      ask: { kind: "choice", options: [R`$\frac{1}{12}$`, "$-1$", R`$\frac{5}{12}$`], correct: 2 },
      stars: 3,
    },
  ],
  titleEn: "Adding and subtracting fractions",
};

export const nhanChiaPhanSo6: GradeLesson = {
  id: "nhan-chia-phan-so-6",
  title: "Nhân, chia phân số và phân số của một số",
  summary: R`Nhân hai phân số thì lấy tử nhân tử, mẫu nhân mẫu. Chia cho một phân số khác $0$ là nhân với phân số nghịch đảo. Muốn tìm $\frac{m}{n}$ của một số, lấy số đó nhân với $\frac{m}{n}$.`,
  examples: [
    {
      prompt: R`Tính $\frac{2}{3}\cdot\frac{9}{4}$ và tìm $\frac{3}{4}$ của $20$.`,
      steps: [
        {
          claim: R`Nhân: $\frac{2}{3}\cdot\frac{9}{4}=\frac{18}{12}=\frac{3}{2}$.`,
          why: "Tử nhân tử, mẫu nhân mẫu, rồi rút gọn cho $6$.",
        },
        {
          claim: R`Ba phần tư của $20$ là $20\cdot\frac{3}{4}=15$.`,
          why: "Chia $20$ thành $4$ phần bằng nhau, mỗi phần $5$, rồi lấy $3$ phần.",
        },
      ],
      ket: R`Tích bằng $\frac{3}{2}$, và $\frac{3}{4}$ của $20$ bằng $15$.`,
      checks: [
        { expr: "Rational(2,3)*Rational(9,4)", expect: "Rational(3,2)" },
        { expr: "20*Rational(3,4)", expect: "15" },
      ],
    },
    {
      prompt: R`Một tấm vải dài $\frac{15}{4}$ m, cắt thành các mảnh dài $\frac{3}{8}$ m. Được bao nhiêu mảnh?`,
      steps: [
        {
          claim: R`Số mảnh là $\frac{15}{4}:\frac{3}{8}$.`,
          why: "Hỏi trong một độ dài chứa bao nhiêu đoạn bằng nhau thì làm phép chia.",
        },
        {
          claim: R`Nhân với nghịch đảo: $\frac{15}{4}\cdot\frac{8}{3}=\frac{120}{12}=10$.`,
          why: "Chia cho một phân số là nhân với phân số đảo ngược của nó.",
        },
      ],
      ket: "Cắt được $10$ mảnh vải.",
      checks: [{ expr: "Rational(15,4)/Rational(3,8)", expect: "10" }],
    },
  ],
  drills: [
    {
      prompt: R`Tính $\frac{3}{5}:\frac{9}{10}$.`,
      answer: R`Thương bằng $\frac{2}{3}$.`,
      checks: [{ expr: "Rational(3,5)/Rational(9,10)", expect: "Rational(2,3)" }],
      why: R`Nhân với nghịch đảo: $\frac{3}{5}\cdot\frac{10}{9}=\frac{30}{45}=\frac{2}{3}$.`,
      stars: 1,
      ask: { kind: "number", value: 0.6666666666666666, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $-\frac{1}{2}\cdot\frac{4}{7}$.`,
      answer: R`Tích bằng $-\frac{2}{7}$.`,
      checks: [{ expr: "Rational(-1,2)*Rational(4,7)", expect: "Rational(-2,7)" }],
      why: R`Hai thừa số khác dấu nên tích âm, và $\frac{4}{14}$ rút gọn thành $\frac{2}{7}$.`,
      stars: 1,
      ask: { kind: "number", value: -0.2857142857142857, tolerance: 0.001 },
    },
    {
      prompt: R`Lớp có $40$ bạn, $\frac{2}{5}$ số bạn tham gia câu lạc bộ. Có bao nhiêu bạn tham gia?`,
      answer: "Có $16$ bạn tham gia.",
      checks: [{ expr: "40*Rational(2,5)", expect: "16" }],
      why: R`Lấy $40$ nhân $\frac{2}{5}$: chia $40$ cho $5$ được $8$, rồi nhân $2$.`,
      stars: 2,
      ask: { kind: "number", value: 16, tolerance: 0.001 },
    },
    {
      prompt: R`Một bể chứa $120$ lít nước. Buổi sáng dùng $\frac{1}{4}$ số nước, buổi chiều dùng $\frac{2}{3}$ số nước còn lại. Bể còn bao nhiêu lít nước?`,
      answer: "Bể còn $30$ lít nước.",
      checks: [{ expr: "120*(1-Rational(1,4))*(1-Rational(2,3))", expect: "30" }],
      why: R`Sau buổi sáng còn $120\cdot\frac{3}{4}=90$ lít. Sau buổi chiều còn $90\cdot\frac{1}{3}=30$ lít.`,
      stars: 3,
      ask: { kind: "number", value: 30, tolerance: 0.001 },
    },
    {
      prompt: R`Bạn Phúc tính $\frac{3}{4}:\frac{3}{8}$ bằng cách nhân hai phân số: $\frac{3}{4}\cdot\frac{3}{8}=\frac{9}{32}$. Kết quả đúng là bao nhiêu?`,
      answer: "Kết quả đúng là $2$.",
      checks: [{ expr: "Rational(3,4)/Rational(3,8)", expect: "2" }],
      why: R`Chia cho một phân số là nhân với phân số nghịch đảo của nó: $\frac{3}{4}:\frac{3}{8}=\frac{3}{4}\cdot\frac{8}{3}=2$. Bạn Phúc nhân thẳng nên ra $\frac{9}{32}$. Nếu đảo nhầm phân số bị chia thì ra $\frac{4}{3}\cdot\frac{3}{8}=\frac{1}{2}$.`,
      ask: { kind: "choice", options: ["$2$", R`$\frac{1}{2}$`, R`$\frac{9}{32}$`], correct: 0 },
      stars: 3,
    },
  ],
  titleEn: "Multiplying and dividing fractions; a fraction of a number",
};

export const tinhNhanh: GradeLesson = {
  id: "tinh-nhanh",
  title: "Tính nhanh bằng tính chất của phép tính",
  summary: R`Dùng tính chất giao hoán, kết hợp và phân phối để ghép các số thành số tròn chục hoặc tròn trăm, rồi tính nhanh. Tính chất phân phối là $a\cdot b+a\cdot c=a\cdot(b+c)$.`,
  examples: [
    {
      prompt: R`Tính nhanh $25\cdot37\cdot4$.`,
      steps: [
        {
          claim: R`Dùng tính chất giao hoán và kết hợp để ghép $25\cdot4$.`,
          why: R`Tích $25\cdot4=100$ là số tròn trăm nên dễ nhân tiếp.`,
        },
        {
          claim: R`Ta có $25\cdot37\cdot4=(25\cdot4)\cdot37=100\cdot37=3700$.`,
          why: "Nhân một số với $100$ chỉ cần viết thêm hai chữ số $0$.",
        },
      ],
      ket: "Kết quả là $3700$.",
      checks: [{ expr: "25*37*4", expect: "3700" }],
    },
    {
      prompt: R`Tính nhanh $87\cdot13+13\cdot13$.`,
      steps: [
        {
          claim: R`Đặt thừa số chung $13$ ra ngoài: $13\cdot(87+13)$.`,
          why: "Tính chất phân phối của phép nhân đối với phép cộng cho phép đặt thừa số chung.",
        },
        { claim: R`Ta có $13\cdot(87+13)=13\cdot100=1300$.`, why: "Tổng $87+13=100$ là số tròn trăm." },
      ],
      ket: "Kết quả là $1300$.",
      checks: [{ expr: "87*13+13*13", expect: "1300" }],
    },
  ],
  drills: [
    {
      prompt: R`Tính nhanh $125\cdot8\cdot17$.`,
      answer: "Kết quả là $17000$.",
      checks: [{ expr: "125*8*17", expect: "17000" }],
      why: R`Ghép $125\cdot8=1000$ rồi nhân với $17$ được $17000$.`,
      stars: 1,
      ask: { kind: "number", value: 17000, tolerance: 0.001 },
    },
    {
      prompt: R`Tính nhanh $45\cdot99+45$.`,
      answer: "Kết quả là $4500$.",
      checks: [{ expr: "45*99+45", expect: "4500" }],
      why: R`Đặt $45$ làm thừa số chung: $45\cdot(99+1)=4500$.`,
      stars: 1,
      ask: { kind: "number", value: 4500, tolerance: 0.001 },
    },
    {
      prompt: R`Tính nhanh $101\cdot99$.`,
      answer: "Kết quả là $9999$.",
      checks: [{ expr: "101*99", expect: "9999" }],
      why: "Ta có $(100+1)(100-1)=100^2-1=9999$.",
      stars: 2,
      ask: { kind: "number", value: 9999, tolerance: 0.001 },
    },
    {
      prompt: R`Tính nhanh $998\cdot 25$.`,
      answer: "Kết quả là $24950$.",
      checks: [{ expr: "998*25", expect: "24950" }],
      why: R`Viết $998\cdot 25=(1000-2)\cdot 25=25000-50=24950$.`,
      stars: 3,
      ask: { kind: "number", value: 24950, tolerance: 0.001 },
    },
    {
      prompt: R`Bạn An tính nhanh $37\cdot 99$ bằng cách viết $99=100+1$, nên $37\cdot 99=37\cdot 100+37=3737$. Kết quả đúng là bao nhiêu?`,
      answer: "Kết quả đúng là $3663$.",
      checks: [{ expr: "37*99", expect: "3663" }],
      why: R`Ta có $99=100-1$ nên $37\cdot 99=37\cdot 100-37=3700-37=3663$. Bạn An viết sai $99=100+1$ nên ra $3737$. Nếu chỉ trừ $1$ thay vì trừ $37$ thì ra $3699$.`,
      ask: { kind: "choice", options: ["$3663$", "$3737$", "$3699$"], correct: 0 },
      stars: 3,
    },
  ],
  titleEn: "Quick calculation with the properties of operations",
};
