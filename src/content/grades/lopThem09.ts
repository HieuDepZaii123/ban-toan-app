/** Bài bổ sung lớp 9 chuyển từ PR #29, đợt hai. Phần "vì sao" và "lỗi hay gặp" nằm ở explainLop1_9Extra.ts. */
import type { GradeLesson } from "./types.ts";

const R = String.raw;

export const ptTich: GradeLesson = {
  id: "pt-tich",
  title: "Phương trình tích",
  summary: R`Phương trình $A(x)\cdot B(x)=0$ tương đương với $A(x)=0$ hoặc $B(x)=0$. Đưa vế trái về tích các nhân tử, rồi giải từng phương trình.`,
  examples: [
    {
      prompt: "Giải phương trình $(x-2)(x+3)=0$.",
      steps: [
        {
          claim: "Tích bằng $0$ khi một trong hai thừa số bằng $0$.",
          why: "Hai số có tích bằng $0$ thì ít nhất một số bằng $0$.",
        },
        {
          claim: "Từ $x-2=0$ được $x=2$ và từ $x+3=0$ được $x=-3$.",
          why: "Giải từng phương trình bậc nhất nhận được.",
        },
      ],
      ket: "Phương trình có hai nghiệm $x=2$ và $x=-3$.",
      checks: [{ expr: "Max(*solve((x-2)*(x+3), x))", expect: "2" }, { expr: "Min(*solve((x-2)*(x+3), x))", expect: "-3" }],
    },
    {
      prompt: "Giải phương trình $x^2-5x=0$.",
      steps: [
        { claim: "Phân tích $x^2-5x=x(x-5)$.", why: "Đặt nhân tử chung $x$ để vế trái trở thành một tích." },
        { claim: "Suy ra $x=0$ hoặc $x-5=0$, tức $x=5$.", why: "Mỗi thừa số bằng $0$ cho một nghiệm." },
      ],
      ket: "Phương trình có hai nghiệm $x=0$ và $x=5$.",
      checks: [{ expr: "Max(*solve(x**2-5*x, x))", expect: "5" }, { expr: "Min(*solve(x**2-5*x, x))", expect: "0" }],
    },
  ],
  drills: [
    {
      prompt: "Giải phương trình $(2x-4)(x+1)=0$.",
      answer: "Nghiệm là $x=2$ và $x=-1$.",
      checks: [{ expr: "Max(*solve((2*x-4)*(x+1), x))", expect: "2" }],
      why: "Từ $2x-4=0$ được $x=2$ và từ $x+1=0$ được $x=-1$.",
      stars: 1,
    },
    {
      prompt: "Giải phương trình $x^2-9=0$.",
      answer: "Nghiệm là $x=3$ và $x=-3$.",
      checks: [{ expr: "Max(*solve(x**2-9, x))", expect: "3" }],
      why: "Phân tích $(x-3)(x+3)=0$ cho $x=3$ hoặc $x=-3$.",
      stars: 1,
    },
    {
      prompt: "Giải phương trình $x^2-3x+2=0$.",
      answer: "Nghiệm là $x=1$ và $x=2$.",
      checks: [{ expr: "Max(*solve(x**2-3*x+2, x))", expect: "2" }],
      why: "Phân tích $(x-1)(x-2)=0$ cho $x=1$ hoặc $x=2$.",
      stars: 2,
    },
    {
      prompt: "Giải phương trình $x^3-4x=0$.",
      answer: "Nghiệm là $x=0$, $x=2$ và $x=-2$.",
      checks: [{ expr: "factor(x**3-4*x)", expect: "x*(x-2)*(x+2)" }],
      why: "Đặt nhân tử chung: $x(x^2-4)=x(x-2)(x+2)=0$. Mỗi nhân tử bằng $0$ cho một nghiệm.",
      stars: 3,
    },
    {
      prompt: "Bình giải $(x-1)(x+2)=4$ và viết $x-1=4$ hoặc $x+2=4$. Chọn nhận xét đúng.",
      answer: "Phải đưa về $x^2+x-6=0$, nên $x=2$ hoặc $x=-3$.",
      why: R`Tích bằng $0$ thì có thừa số bằng $0$; tích bằng $4$ thì không suy ra thừa số nào bằng $4$. Đưa về $x^2+x-6=0$, tức $(x-2)(x+3)=0$, ta được $x=2$ hoặc $x=-3$. Thử $x=5$: $4\cdot7=28\neq4$.`,
      checks: [
        { expr: "Max(*solve((x-1)*(x+2)-4, x))", expect: "2" },
        { expr: "Min(*solve((x-1)*(x+2)-4, x))", expect: "-3" },
      ],
      stars: 3,
      ask: {
        kind: "choice",
        options: [
          R`Phải là $x-1=2$ hoặc $x+2=2$, vì $2\cdot2=4$ và hai thừa số đều bằng $2$.`,
          "Bình đúng, nên $x=5$ hoặc $x=2$.",
          "Phải đưa về $x^2+x-6=0$, nên $x=2$ hoặc $x=-3$.",
        ],
        correct: 2,
      },
    },
  ],
  titleEn: "Product equations",
};

export const ptMau: GradeLesson = {
  id: "pt-mau",
  title: "Phương trình chứa ẩn ở mẫu",
  summary: "Với phương trình có ẩn ở mẫu, tìm điều kiện để mọi mẫu khác $0$, quy đồng và khử mẫu, giải phương trình nhận được rồi đối chiếu nghiệm với điều kiện.",
  examples: [
    {
      prompt: R`Giải phương trình $\frac{2}{x-1}=1$.`,
      steps: [
        { claim: R`Điều kiện của phương trình là $x\ne1$.`, why: "Mẫu $x-1$ phải khác $0$." },
        {
          claim: "Nhân hai vế với $x-1$ được $2=x-1$, nên $x=3$.",
          why: "Khử mẫu bằng cách nhân cả hai vế với $x-1$.",
        },
        { claim: R`Giá trị $x=3$ thỏa điều kiện $x\ne1$.`, why: "Nghiệm phải khác giá trị làm mẫu bằng $0$." },
      ],
      ket: "Nghiệm của phương trình là $x=3$.",
      checks: [{ expr: "solve(2/(x-1)-1, x)[0]", expect: "3" }],
    },
    {
      prompt: R`Giải phương trình $\frac{x}{x-2}=\frac{2}{x-2}$.`,
      steps: [
        { claim: R`Điều kiện của phương trình là $x\ne2$.`, why: "Mẫu $x-2$ phải khác $0$." },
        { claim: "Khử mẫu được $x=2$.", why: "Hai phân thức cùng mẫu bằng nhau thì hai tử bằng nhau." },
        {
          claim: "Giá trị $x=2$ không thỏa điều kiện nên bị loại.",
          why: "Với $x=2$ mẫu bằng $0$, nên phép chia không có nghĩa.",
        },
      ],
      ket: "Phương trình vô nghiệm.",
      checks: [{ expr: "len(solve(x/(x-2)-2/(x-2), x))", expect: "0" }],
    },
  ],
  drills: [
    {
      prompt: R`Giải phương trình $\frac{3}{x+1}=1$.`,
      answer: "Nghiệm là $x=2$.",
      checks: [{ expr: "solve(3/(x+1)-1, x)[0]", expect: "2" }],
      why: R`Điều kiện $x\ne-1$, khử mẫu được $3=x+1$ nên $x=2$.`,
      stars: 1,
      ask: { kind: "number", value: 2, tolerance: 0.001 },
    },
    {
      prompt: R`Giải phương trình $\frac{1}{x}+\frac{1}{2}=1$.`,
      answer: "Nghiệm là $x=2$.",
      checks: [{ expr: "solve(1/x+Rational(1,2)-1, x)[0]", expect: "2" }],
      why: R`Điều kiện $x\ne0$, ta có $\frac{1}{x}=\frac{1}{2}$ nên $x=2$.`,
      stars: 1,
      ask: { kind: "number", value: 2, tolerance: 0.001 },
    },
    {
      prompt: R`Giải phương trình $\frac{x+1}{x-1}=\frac{2}{x-1}+3$.`,
      answer: "Phương trình vô nghiệm.",
      checks: [{ expr: "len(solve((x+1)/(x-1)-2/(x-1)-3, x))", expect: "0" }],
      why: "Khử mẫu được $x+1=2+3(x-1)$ nên $x=1$, nhưng $x=1$ làm mẫu bằng $0$ nên bị loại.",
      stars: 2,
    },
    {
      prompt: R`Một bạn giải $\frac{x^2}{x-3}=\frac{9}{x-3}$ được $x=3$ hoặc $x=-3$ rồi kết luận cả hai đều là nghiệm. Lỗi sai nằm ở đâu?`,
      answer: R`Điều kiện là $x\neq3$ nên phải loại $x=3$, phương trình chỉ có nghiệm $x=-3$.`,
      checks: [{ expr: "Min(*solve(x**2-9, x))", expect: "-3" }],
      why: R`Khử mẫu cho $x^2=9$, tức $x=\pm3$. Nhưng $x=3$ làm mẫu bằng $0$ nên bị loại, chỉ còn $x=-3$.`,
      ask: {
        kind: "choice",
        options: [
          R`Điều kiện là $x\neq3$ nên phải loại $x=3$, phương trình chỉ có nghiệm $x=-3$.`,
          "Phải loại $x=-3$ và giữ $x=3$.",
          "Không có lỗi, vì cả hai giá trị đều thỏa $x^2=9$.",
        ],
        correct: 0,
      },
      stars: 3,
    },
    {
      prompt: R`Lan giải $\frac{x}{x-2}-3=\frac{4}{x-2}$ bằng cách nhân hai vế với $x-2$ và viết $x-3=4$, suy ra $x=7$. Chọn nhận xét đúng.`,
      answer: "Phải nhân cả $3$ với $x-2$: $x-3(x-2)=4$, nên $x=1$.",
      why: R`Khi nhân hai vế với $x-2$ phải nhân mọi hạng tử, kể cả $-3$: $x-3(x-2)=4$, tức $-2x+6=4$ và $x=1$. Điều kiện $x\neq2$ thỏa. Thử $x=1$: $\frac{1}{-1}-3=-4$ và $\frac{4}{-1}=-4$.`,
      checks: [
        { expr: "solve(x-3*(x-2)-4, x)[0]", expect: "1" },
        { expr: "Rational(1,1-2)-3-Rational(4,1-2)", expect: "0" },
      ],
      stars: 3,
      ask: {
        kind: "choice",
        options: [
          "Phải nhân cả $3$ với $x-2$: $x-3(x-2)=4$, nên $x=1$.",
          "Lan đúng, vì đã nhân cả hai vế với $x-2$ nên nghiệm là $x=7$.",
          "Phải loại $x=7$ vì nó làm mẫu bằng $0$.",
        ],
        correct: 0,
      },
    },
  ],
  titleEn: "Equations with the unknown in the denominator",
};

export const canBacBa: GradeLesson = {
  id: "can-bac-ba",
  title: "Căn bậc ba",
  summary: "Căn bậc ba của số $a$ là số $x$ sao cho $x^3=a$. Mọi số thực đều có đúng một căn bậc ba. Căn bậc ba của số âm là số âm.",
  examples: [
    {
      prompt: R`Tính $\sqrt[3]{27}$ và $\sqrt[3]{-8}$.`,
      steps: [
        { claim: R`Vì $3^3=27$ nên $\sqrt[3]{27}=3$.`, why: "Tìm số có lập phương bằng số dưới dấu căn." },
        {
          claim: R`Vì $(-2)^3=-8$ nên $\sqrt[3]{-8}=-2$.`,
          why: "Lập phương của một số âm là số âm, nên căn bậc ba của số âm tồn tại.",
        },
      ],
      ket: "Hai giá trị là $3$ và $-2$.",
      checks: [{ expr: "real_root(27,3)", expect: "3" }, { expr: "real_root(-8,3)", expect: "-2" }],
    },
    {
      prompt: R`Tính $\sqrt[3]{54}:\sqrt[3]{2}+\sqrt[3]{-125}$.`,
      steps: [
        {
          claim: R`Gộp phép chia vào một căn: $\sqrt[3]{54:2}=\sqrt[3]{27}=3$.`,
          why: "Thương hai căn bậc ba bằng căn bậc ba của thương.",
        },
        {
          claim: R`Ta có $\sqrt[3]{-125}=-5$, nên tổng bằng $3-5=-2$.`,
          why: "Căn bậc ba của số âm là số âm, vì $(-5)^3=-125$.",
        },
      ],
      ket: "Kết quả bằng $-2$.",
      checks: [{ expr: "cbrt(27)-cbrt(125)", expect: "-2" }],
    },
  ],
  drills: [
    {
      prompt: R`Tính $\sqrt[3]{64}$.`,
      answer: "Kết quả bằng $4$.",
      checks: [{ expr: "real_root(64,3)", expect: "4" }],
      why: "Ta có $4^3=64$, nên căn bậc ba của $64$ là $4$.",
      stars: 1,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: R`Tính $\sqrt[3]{-125}$.`,
      answer: "Kết quả bằng $-5$.",
      checks: [{ expr: "real_root(-125,3)", expect: "-5" }],
      why: "Ta có $(-5)^3=-125$, nên căn bậc ba là $-5$.",
      stars: 1,
      ask: { kind: "number", value: -5, tolerance: 0.001 },
    },
    {
      prompt: "Một khối lập phương có thể tích $216$ xentimét khối. Cạnh của khối dài bao nhiêu xentimét?",
      answer: "Cạnh dài $6$ xentimét.",
      checks: [{ expr: "real_root(216,3)", expect: "6" }],
      why: "Thể tích bằng lập phương của cạnh, và $6^3=216$.",
      stars: 2,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: "Hà nói không có căn bậc ba của $-8$ vì $-8<0$. Lỗi sai nằm ở đâu?",
      answer: R`Căn bậc ba xác định với mọi số thực và $\sqrt[3]{-8}=-2$.`,
      checks: [{ expr: "(-2)**3", expect: "-8" }],
      why: R`Lập phương của $-2$ bằng $-8$, nên $\sqrt[3]{-8}=-2$. Khác căn bậc hai, căn bậc ba có với số âm.`,
      ask: {
        kind: "choice",
        options: [
          R`Phải là $\sqrt[3]{-8}=2$.`,
          R`Căn bậc ba xác định với mọi số thực và $\sqrt[3]{-8}=-2$.`,
          "Hà đúng, căn bậc ba chỉ có với số không âm.",
        ],
        correct: 1,
      },
      stars: 3,
    },
    {
      prompt: "Xét các phép tính với căn bậc ba. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
      why: R`Vì $(-3)^3=-27$ và $\left(\frac{1}{2}\right)^3=\frac{1}{8}$ nên hai ý đầu đúng. Căn bậc ba của một tổng không bằng tổng các căn: $\sqrt[3]{8}+\sqrt[3]{27}=2+3=5$ trong khi $\sqrt[3]{35}$ không bằng $5$ vì $5^3=125$. Và $\sqrt[3]{(-2)^3}=-2$, vì căn bậc ba giữ nguyên dấu.`,
      checks: [
        { expr: "real_root(-27,3)", expect: "-3" },
        { expr: "real_root(Rational(1,8),3)", expect: "1/2" },
        { expr: "real_root(8,3)+real_root(27,3)", expect: "5" },
        { expr: "real_root((-2)**3,3)", expect: "-2" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          R`Ta có $\sqrt[3]{-27}=-3$.`,
          R`Ta có $\sqrt[3]{\frac{1}{8}}=\frac{1}{2}$.`,
          R`Ta có $\sqrt[3]{8+27}=\sqrt[3]{8}+\sqrt[3]{27}$.`,
          R`Ta có $\sqrt[3]{(-2)^3}=2$.`,
        ],
        truth: [true, true, false, false],
      },
    },
  ],
  titleEn: "Cube roots",
};

export const tuGiacNoiTiep: GradeLesson = {
  id: "tu-giac-noi-tiep",
  title: "Tứ giác nội tiếp",
  summary: R`Tứ giác nội tiếp là tứ giác có bốn đỉnh cùng nằm trên một đường tròn. Trong tứ giác nội tiếp, tổng hai góc đối bằng $180^\circ$.`,
  examples: [
    {
      prompt: R`Tứ giác $ABCD$ nội tiếp đường tròn, góc $A$ bằng $70^\circ$ và góc $B$ bằng $95^\circ$. Tính góc $C$ và góc $D$.`,
      steps: [
        {
          claim: R`Góc $C$ đối với góc $A$ nên bằng $180^\circ-70^\circ=110^\circ$.`,
          why: R`Tổng hai góc đối của tứ giác nội tiếp bằng $180^\circ$.`,
        },
        {
          claim: R`Góc $D$ đối với góc $B$ nên bằng $180^\circ-95^\circ=85^\circ$.`,
          why: "Áp dụng cùng tính chất cho cặp góc đối còn lại.",
        },
      ],
      ket: R`Góc $C$ bằng $110^\circ$ và góc $D$ bằng $85^\circ$.`,
      checks: [{ expr: "180-70", expect: "110" }, { expr: "180-95", expect: "85" }],
    },
    {
      prompt: "Cho tam giác $ABC$ có hai đường cao $BD$ và $CE$. Chứng minh bốn điểm $B$, $C$, $D$, $E$ cùng nằm trên một đường tròn.",
      steps: [
        {
          claim: R`Ta có $\widehat{BDC}=90^\circ$ và $\widehat{BEC}=90^\circ$.`,
          why: "Đường cao vuông góc với cạnh đối diện tại chân đường cao.",
        },
        {
          claim: "Hai điểm $D$, $E$ cùng nhìn đoạn $BC$ dưới góc vuông, nên cùng nằm trên đường tròn đường kính $BC$.",
          why: "Mọi điểm nhìn một đoạn thẳng dưới góc vuông đều nằm trên đường tròn có đường kính là đoạn đó.",
        },
      ],
      ket: "Tứ giác $BCDE$ nội tiếp đường tròn đường kính $BC$.",
      checks: [{ expr: "90+90", expect: "180" }],
    },
  ],
  drills: [
    {
      prompt: R`Tứ giác nội tiếp có một góc $120^\circ$. Góc đối của nó bằng bao nhiêu độ?`,
      answer: R`Góc đối bằng $60^\circ$.`,
      checks: [{ expr: "180-120", expect: "60" }],
      why: "Hai góc đối của tứ giác nội tiếp bù nhau.",
      stars: 1,
      ask: { kind: "number", value: 60, tolerance: 0.001 },
    },
    {
      prompt: R`Tứ giác có hai góc đối bằng $100^\circ$ và $70^\circ$. Tứ giác đó có nội tiếp được đường tròn không?`,
      answer: R`Không, vì tổng hai góc đối khác $180^\circ$.`,
      checks: [{ expr: "100+70", expect: "170" }],
      why: R`Tổng hai góc đối là $170^\circ$, không bằng $180^\circ$ nên tứ giác không nội tiếp.`,
      stars: 1,
      ask: { kind: "choice", options: ["Có.", "Không."], correct: 1 },
    },
    {
      prompt: "Hình chữ nhật có nội tiếp được đường tròn không? Tổng hai góc đối của nó bằng bao nhiêu độ?",
      answer: R`Có, tổng hai góc đối bằng $180^\circ$.`,
      checks: [{ expr: "90+90", expect: "180" }],
      why: R`Mỗi góc của hình chữ nhật bằng $90^\circ$, nên hai góc đối có tổng $180^\circ$.`,
      stars: 2,
    },
    {
      prompt: R`Tứ giác $ABCD$ nội tiếp có góc $A=(2x)^\circ$ và góc đối $C=(x+30)^\circ$. Tìm $x$.`,
      answer: "Giá trị $x$ bằng $50$.",
      checks: [{ expr: "solve(2*x+x+30-180, x)[0]", expect: "50" }],
      why: R`Hai góc đối của tứ giác nội tiếp bù nhau nên $2x+x+30=180$, tức $x=50$. Khi đó $A=100^\circ$ và $C=80^\circ$.`,
      stars: 3,
      ask: { kind: "number", value: 50, tolerance: 0.001 },
    },
    {
      prompt: "Xét các tứ giác $ABCD$ với điều kiện cho riêng ở từng ý. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
      why: R`Hai góc đối của tứ giác nội tiếp bù nhau nên $\widehat{C}=180^\circ-70^\circ=110^\circ$, và nếu hai góc đối có tổng $90^\circ+90^\circ=180^\circ$ thì tứ giác nội tiếp được. Hình bình hành có hai góc đối bằng nhau nên chỉ nội tiếp khi mỗi góc bằng $90^\circ$, tức là hình chữ nhật. Góc $B$ không đối với $A$ nên không suy ra được $\widehat{B}=110^\circ$.`,
      checks: [{ expr: "180-70", expect: "110" }, { expr: "90+90", expect: "180" }],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          R`Nếu $ABCD$ nội tiếp và $\widehat{A}=70^\circ$ thì $\widehat{C}=110^\circ$.`,
          R`Nếu $\widehat{A}=\widehat{C}=90^\circ$ thì $ABCD$ nội tiếp được đường tròn.`,
          "Mọi hình bình hành đều nội tiếp được đường tròn.",
          R`Nếu $ABCD$ nội tiếp và $\widehat{A}=70^\circ$ thì $\widehat{B}=110^\circ$.`,
        ],
        truth: [true, true, false, false],
      },
    },
  ],
  figure: "circle",
  titleEn: "Cyclic quadrilaterals",
};

export const doDaiCung: GradeLesson = {
  id: "do-dai-cung",
  title: "Độ dài cung tròn và diện tích hình quạt",
  summary: R`Cung $n^\circ$ của đường tròn bán kính $R$ có độ dài $\frac{\pi Rn}{180}$. Hình quạt tròn ứng với cung đó có diện tích $\frac{\pi R^2n}{360}$.`,
  examples: [
    {
      prompt: R`Đường tròn bán kính $6$. Tính độ dài cung $60^\circ$ và diện tích hình quạt tương ứng.`,
      steps: [
        {
          claim: R`Độ dài cung là $\frac{\pi\cdot 6\cdot 60}{180}=2\pi$.`,
          why: R`Cung $60^\circ$ chiếm một phần sáu đường tròn có chu vi $12\pi$.`,
        },
        {
          claim: R`Diện tích hình quạt là $\frac{\pi\cdot 36\cdot 60}{360}=6\pi$.`,
          why: R`Hình quạt $60^\circ$ chiếm một phần sáu hình tròn có diện tích $36\pi$.`,
        },
      ],
      ket: R`Độ dài cung bằng $2\pi$ và diện tích hình quạt bằng $6\pi$.`,
      checks: [{ expr: "pi*6*60/180", expect: "2*pi" }, { expr: "pi*36*60/360", expect: "6*pi" }],
    },
    {
      prompt: R`Một bánh xe có bán kính $30$ cm quay được $120^\circ$. Một điểm trên vành bánh xe đi được quãng đường bao nhiêu?`,
      steps: [
        {
          claim: R`Quãng đường là độ dài cung $120^\circ$: $l=\frac{\pi\cdot 30\cdot 120}{180}$.`,
          why: R`Độ dài cung bằng chu vi nhân với tỉ lệ của số đo cung so với $360^\circ$.`,
        },
        { claim: R`Tính được $l=20\pi\approx 62{,}8$ cm.`, why: R`Lấy $\pi\approx 3{,}14$ để đổi ra số gần đúng.` },
      ],
      ket: R`Điểm đó đi được $20\pi$ cm, khoảng $62{,}8$ cm.`,
      checks: [{ expr: "pi*30*120/180", expect: "20*pi" }],
    },
  ],
  drills: [
    {
      prompt: R`Tính độ dài cung $90^\circ$ của đường tròn bán kính $4$.`,
      answer: R`Độ dài cung bằng $2\pi$.`,
      checks: [{ expr: "pi*4*90/180", expect: "2*pi" }],
      why: R`Cung $90^\circ$ là một phần tư đường tròn có chu vi $8\pi$.`,
      stars: 1,
    },
    {
      prompt: R`Tính diện tích hình quạt $120^\circ$ của hình tròn bán kính $3$.`,
      answer: R`Diện tích bằng $3\pi$.`,
      checks: [{ expr: "pi*9*120/360", expect: "3*pi" }],
      why: R`Hình quạt $120^\circ$ chiếm một phần ba hình tròn có diện tích $9\pi$.`,
      stars: 1,
    },
    {
      prompt: R`Một cung của đường tròn bán kính $9$ dài $3\pi$. Số đo cung bằng bao nhiêu độ?`,
      answer: R`Số đo cung bằng $60^\circ$.`,
      checks: [{ expr: "3*pi*180/(pi*9)", expect: "60" }],
      why: R`Từ $\frac{\pi\cdot 9\cdot n}{180}=3\pi$ suy ra $n=60$.`,
      stars: 2,
      ask: { kind: "number", value: 60, tolerance: 0.001 },
    },
    {
      prompt: R`Hình quạt tròn bán kính $6$ có diện tích $12\pi$. Tính số đo cung của hình quạt.`,
      answer: R`Số đo cung bằng $120^\circ$.`,
      checks: [{ expr: "12*pi*360/(pi*6**2)", expect: "120" }],
      why: R`Diện tích hình quạt là $\frac{\pi\cdot36\cdot n}{360}=12\pi$, nên $n=\frac{12\cdot360}{36}=120$.`,
      stars: 3,
      ask: { kind: "number", value: 120, tolerance: 0.001 },
    },
    {
      prompt: "Đường tròn có bán kính $R=6$. Xét cung hoặc hình quạt có số đo cho trong từng ý. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b đúng, ý c sai, ý d đúng.",
      why: R`Độ dài cung $n^\circ$ là $\frac{\pi Rn}{180}$, nên cung $60^\circ$ dài $2\pi$, cung $120^\circ$ dài $4\pi$ chứ không phải $2\pi$, và cung $180^\circ$ dài $6\pi$. Diện tích hình quạt là $\frac{\pi R^2n}{360}=\frac{36\pi\cdot60}{360}=6\pi$.`,
      checks: [
        { expr: "pi*6*60/180", expect: "2*pi" },
        { expr: "pi*6**2*60/360", expect: "6*pi" },
        { expr: "pi*6*120/180", expect: "4*pi" },
        { expr: "pi*6*180/180", expect: "6*pi" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          R`Cung $60^\circ$ có độ dài $2\pi$.`,
          R`Hình quạt ứng với cung $60^\circ$ có diện tích $6\pi$.`,
          R`Cung $120^\circ$ có độ dài $2\pi$.`,
          R`Cung $180^\circ$ có độ dài $6\pi$.`,
        ],
        truth: [true, true, false, true],
      },
    },
  ],
  figure: "circle",
  titleEn: "Arc length and sector area",
};

export const khongGianMau9: GradeLesson = {
  id: "khong-gian-mau-9",
  title: "Không gian mẫu và xác suất",
  summary: "Không gian mẫu là tập hợp mọi kết quả có thể của một phép thử. Khi các kết quả đồng khả năng, xác suất của biến cố bằng số kết quả thuận lợi chia cho số phần tử của không gian mẫu.",
  examples: [
    {
      prompt: "Gieo hai đồng xu cân đối và phân biệt. Liệt kê không gian mẫu, rồi tính xác suất được đúng một mặt sấp.",
      steps: [
        {
          claim: "Không gian mẫu gồm $4$ kết quả: SS, SN, NS và NN.",
          why: R`Mỗi đồng xu có hai mặt, hai đồng xu phân biệt cho $2\cdot 2=4$ kết quả.`,
        },
        {
          claim: R`Biến cố đúng một mặt sấp gồm SN và NS, nên xác suất là $\frac{2}{4}=\frac{1}{2}$.`,
          why: "Có hai kết quả thuận lợi trong bốn kết quả đồng khả năng.",
        },
      ],
      ket: R`Xác suất bằng $\frac{1}{2}$.`,
      checks: [{ expr: "Rational(2,4)", expect: "Rational(1,2)" }],
    },
    {
      prompt: "Gieo đồng thời hai con xúc xắc cân đối. Tính xác suất tổng số chấm bằng $7$.",
      steps: [
        {
          claim: R`Không gian mẫu có $6\cdot 6=36$ kết quả đồng khả năng.`,
          why: "Mỗi con có sáu mặt, và kết quả của hai con là độc lập.",
        },
        {
          claim: R`Các cặp có tổng $7$ là $(1;6)$, $(2;5)$, $(3;4)$, $(4;3)$, $(5;2)$, $(6;1)$, tức $6$ kết quả, nên xác suất là $\frac{6}{36}=\frac{1}{6}$.`,
          why: "Hai con phân biệt nên $(1;6)$ và $(6;1)$ là hai kết quả khác nhau.",
        },
      ],
      ket: R`Xác suất bằng $\frac{1}{6}$.`,
      checks: [{ expr: "Rational(6,36)", expect: "Rational(1,6)" }],
    },
  ],
  drills: [
    {
      prompt: "Gieo một con xúc xắc hai lần. Không gian mẫu có bao nhiêu phần tử?",
      answer: "Không gian mẫu có $36$ phần tử.",
      checks: [{ expr: "6*6", expect: "36" }],
      why: R`Mỗi lần gieo có $6$ kết quả, hai lần gieo cho $6\cdot 6=36$ cặp.`,
      stars: 1,
      ask: { kind: "number", value: 36, tolerance: 0.001 },
    },
    {
      prompt: "Gieo một con xúc xắc hai lần. Xác suất để tổng số chấm bằng $7$ là bao nhiêu?",
      answer: R`Xác suất bằng $\frac{1}{6}$.`,
      checks: [{ expr: "Rational(6,36)", expect: "Rational(1,6)" }],
      why: "Có $6$ cặp cho tổng $7$ là $(1;6)$, $(2;5)$, $(3;4)$, $(4;3)$, $(5;2)$ và $(6;1)$.",
      stars: 1,
      ask: { kind: "number", value: 0.16666666666666666, tolerance: 0.001 },
    },
    {
      prompt: "Hộp có $2$ bi đỏ và $1$ bi xanh. Lấy lần lượt hai bi, không trả lại. Xác suất lấy được hai bi đỏ bằng bao nhiêu?",
      answer: R`Xác suất bằng $\frac{1}{3}$.`,
      checks: [{ expr: "Rational(2*1,3*2)", expect: "Rational(1,3)" }],
      why: R`Có $3\cdot 2=6$ cách lấy có thứ tự, trong đó $2\cdot 1=2$ cách được hai bi đỏ.`,
      stars: 2,
      ask: { kind: "number", value: 0.3333333333333333, tolerance: 0.001 },
    },
    {
      prompt: "Gieo một con xúc xắc cân đối hai lần. Xác suất để tổng số chấm chia hết cho $5$ bằng bao nhiêu?",
      answer: R`Xác suất bằng $\frac{7}{36}$.`,
      checks: [{ expr: "Rational(4+3,36)", expect: "7/36" }],
      why: "Tổng bằng $5$ có $4$ kết quả và tổng bằng $10$ có $3$ kết quả, tổng cộng $7$ kết quả thuận lợi trong $36$ kết quả.",
      stars: 3,
      ask: { kind: "number", value: 0.19444444444444445, tolerance: 0.001 },
    },
    {
      prompt: "Gieo đồng thời hai con xúc xắc cân đối. Xét tính đúng sai của từng ý.",
      answer: "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
      why: R`Mỗi con xúc xắc có $6$ mặt nên không gian mẫu có $6\cdot6=36$ phần tử, không phải $12$. Tổng bằng $6$ có $5$ cặp nên xác suất là $\frac{5}{36}$. Tổng bằng $2$ hoặc $12$ có hai cặp $(1;\ 1)$ và $(6;\ 6)$, xác suất là $\frac{2}{36}=\frac{1}{18}$. Hai mặt giống nhau có $6$ cặp nên xác suất là $\frac{1}{6}$.`,
      checks: [
        { expr: "6*6", expect: "36" },
        { expr: "Rational(5,36)", expect: "5/36" },
        { expr: "Rational(1+1,36)", expect: "1/18" },
        { expr: "Rational(6,36)", expect: "1/6" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Không gian mẫu có $12$ phần tử.",
          R`Xác suất để tổng số chấm bằng $6$ là $\frac{5}{36}$.`,
          R`Xác suất để tổng số chấm bằng $2$ hoặc $12$ là $\frac{1}{36}$.`,
          R`Xác suất để hai mặt có số chấm giống nhau là $\frac{1}{6}$.`,
        ],
        truth: [false, true, false, true],
      },
    },
  ],
  dataNote: "Số liệu giả định.",
  titleEn: "Sample spaces and probability",
};

export const laiSuat: GradeLesson = {
  id: "lai-suat",
  title: "Lãi suất và tăng trưởng phần trăm",
  summary: "Gửi $A$ đồng với lãi suất $r$ mỗi kỳ theo lãi kép thì sau $n$ kỳ có $A(1+r)^n$ đồng. Nếu giá trị giảm $r$ phần trăm mỗi kỳ thì sau $n$ kỳ còn $A(1-r)^n$.",
  examples: [
    {
      prompt: R`Gửi $100$ triệu đồng với lãi suất $10\%$ mỗi năm theo lãi kép. Sau $2$ năm có bao nhiêu triệu đồng?`,
      steps: [
        {
          claim: "Sau mỗi năm số tiền nhân với $1+0{,}1=1{,}1$.",
          why: R`Tăng $10\%$ nghĩa là nhân với $110\%$, tức là $1{,}1$.`,
        },
        {
          claim: R`Sau $2$ năm có $100\cdot 1{,}1^2=121$ triệu đồng.`,
          why: "Nhân hai lần liên tiếp với $1{,}1$ nên số tiền là lũy thừa bậc hai của $1{,}1$ nhân với số tiền gửi.",
        },
      ],
      ket: "Sau $2$ năm có $121$ triệu đồng.",
      checks: [{ expr: "100*Rational(11,10)**2", expect: "121" }],
    },
    {
      prompt: R`Một chiếc xe giá $200$ triệu đồng mất giá $10\%$ mỗi năm. Sau $2$ năm xe còn giá bao nhiêu triệu đồng?`,
      steps: [
        {
          claim: "Mỗi năm giá xe nhân với $1-0{,}1=0{,}9$.",
          why: R`Mất giá $10\%$ nghĩa là chỉ còn $90\%$ giá năm trước.`,
        },
        {
          claim: R`Sau $2$ năm giá xe là $200\cdot 0{,}9^2=162$ triệu đồng.`,
          why: "Hai năm liên tiếp nhân hai lần với $0{,}9$ nên được bình phương của $0{,}9$.",
        },
      ],
      ket: "Chiếc xe còn giá $162$ triệu đồng.",
      checks: [{ expr: "200*Rational(9,10)**2", expect: "162" }],
    },
  ],
  drills: [
    {
      prompt: R`Gửi $50$ triệu đồng với lãi suất $8\%$ mỗi năm theo lãi kép. Sau $2$ năm có bao nhiêu triệu đồng?`,
      answer: "Có $58{,}32$ triệu đồng.",
      checks: [{ expr: "50*Rational(108,100)**2", expect: "Rational(1458,25)" }],
      why: R`Nhân với $1{,}08$ hai lần: $50\cdot 1{,}1664=58{,}32$.`,
      stars: 1,
      ask: { kind: "number", value: 58.32, tolerance: 0.001 },
    },
    {
      prompt: R`Dân số một thị trấn tăng $2\%$ mỗi năm và hiện có $10000$ người. Sau $2$ năm có bao nhiêu người?`,
      answer: "Có $10404$ người.",
      checks: [{ expr: "10000*Rational(102,100)**2", expect: "10404" }],
      why: "Nhân với $1{,}02$ hai lần, và $1{,}02^2=1{,}0404$.",
      stars: 1,
      ask: { kind: "number", value: 10404, tolerance: 0.001 },
    },
    {
      prompt: "Gửi $100$ triệu đồng với lãi kép $r$ mỗi năm, sau $2$ năm được $121$ triệu đồng. Tìm $r$.",
      answer: R`Lãi suất là $10\%$ mỗi năm.`,
      checks: [{ expr: "Max(*solve(100*(1+x)**2-121, x))", expect: "Rational(1,10)" }],
      why: "Giải $(1+r)^2=1{,}21$ cho $1+r=1{,}1$ vì $1+r>0$, nên $r=0{,}1$.",
      stars: 2,
    },
    {
      prompt: R`Giá một món hàng tăng $20\%$ rồi sau đó giảm $20\%$. So với giá ban đầu, giá cuối giảm bao nhiêu phần trăm?`,
      answer: R`Giá cuối giảm $4\%$ so với giá ban đầu.`,
      checks: [{ expr: "100-100*Rational(120,100)*Rational(80,100)", expect: "4" }],
      why: R`Giá cuối bằng $1{,}2\cdot0{,}8=0{,}96$ giá ban đầu, tức giảm $4\%$. Hai tỉ lệ phần trăm không triệt tiêu nhau vì lấy trên hai giá khác nhau.`,
      stars: 3,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: R`Gửi $100$ triệu đồng vào ngân hàng với lãi kép $5\%$ mỗi năm. Xét tính đúng sai của từng ý.`,
      answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
      why: R`Lãi kép nhân số tiền với $1{,}05$ mỗi năm: sau $1$ năm là $105$, sau $2$ năm là $100\cdot1{,}05^2=110{,}25$ và sau $3$ năm là $100\cdot1{,}05^3=115{,}7625$ triệu đồng. Các số $110$ và $115$ là kết quả của lãi đơn, vì chỉ cộng $5$ triệu đồng mỗi năm.`,
      checks: [
        { expr: "100*Rational(105,100)", expect: "105" },
        { expr: "100*Rational(105,100)**2", expect: "441/4" },
        { expr: "100+2*5", expect: "110" },
        { expr: "100*Rational(105,100)**3", expect: "9261/80" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Sau $1$ năm có $105$ triệu đồng.",
          "Sau $2$ năm có $110{,}25$ triệu đồng.",
          "Sau $2$ năm có $110$ triệu đồng.",
          "Sau $3$ năm có $115$ triệu đồng.",
        ],
        truth: [true, true, false, false],
      },
    },
  ],
  titleEn: "Interest rates and percentage growth",
};

export const dongNuoc: GradeLesson = {
  id: "dong-nuoc",
  title: "Chuyển động có dòng nước",
  summary: "Khi xuôi dòng, vận tốc thực bằng vận tốc riêng cộng vận tốc dòng nước. Khi ngược dòng thì lấy hiệu hai vận tốc đó. Gọi hai vận tốc là hai ẩn rồi lập hệ phương trình từ quãng đường và thời gian.",
  examples: [
    {
      prompt: "Một ca nô đi xuôi dòng $30$ km hết $2$ giờ và đi ngược dòng $30$ km hết $3$ giờ. Tìm vận tốc riêng của ca nô và vận tốc dòng nước.",
      steps: [
        {
          claim: R`Gọi $x$ là vận tốc riêng và $y$ là vận tốc dòng nước (km/h). Ta có $(x+y)\cdot 2=30$ và $(x-y)\cdot 3=30$.`,
          why: "Quãng đường bằng vận tốc nhân thời gian, với vận tốc thực là $x+y$ khi xuôi dòng và $x-y$ khi ngược dòng.",
        },
        {
          claim: "Hệ trở thành $x+y=15$ và $x-y=10$.",
          why: "Chia hai vế của mỗi phương trình cho thời gian tương ứng.",
        },
        {
          claim: "Cộng hai vế được $2x=25$ nên $x=12{,}5$, và $y=15-12{,}5=2{,}5$.",
          why: "Cộng đại số khử $y$, rồi thế $x$ vào phương trình đầu để tìm $y$.",
        },
      ],
      ket: "Vận tốc riêng là $12{,}5$ km/h và vận tốc dòng nước là $2{,}5$ km/h.",
      checks: [
        { expr: "Rational(15+10,2)", expect: "Rational(25,2)" },
        { expr: "15-Rational(25,2)", expect: "Rational(5,2)" },
      ],
    },
    {
      prompt: "Một ca nô đi xuôi dòng $36$ km hết $2$ giờ và đi ngược dòng $24$ km hết $2$ giờ. Tìm vận tốc dòng nước.",
      steps: [
        {
          claim: R`Vận tốc xuôi dòng là $\frac{36}{2}=18$ km/h và vận tốc ngược dòng là $\frac{24}{2}=12$ km/h.`,
          why: "Vận tốc bằng quãng đường chia cho thời gian.",
        },
        {
          claim: R`Vận tốc dòng nước bằng nửa hiệu hai vận tốc: $\frac{18-12}{2}=3$ km/h.`,
          why: "Hiệu hai vận tốc bằng $2y$ vì $(x+y)-(x-y)=2y$.",
        },
      ],
      ket: "Vận tốc dòng nước là $3$ km/h.",
      checks: [{ expr: "Rational(18-12,2)", expect: "3" }],
    },
  ],
  drills: [
    {
      prompt: "Ca nô đi xuôi dòng $20$ km hết $1$ giờ và ngược dòng $20$ km hết $2$ giờ. Tìm vận tốc riêng của ca nô.",
      answer: "Vận tốc riêng là $15$ km/h.",
      checks: [{ expr: "Rational(20+10,2)", expect: "15" }],
      why: "Có $x+y=20$ và $x-y=10$, nên $2x=30$ và $x=15$.",
      stars: 1,
      ask: { kind: "number", value: 15, tolerance: 0.001 },
    },
    {
      prompt: "Với ca nô ở bài trên, tìm vận tốc dòng nước.",
      answer: "Vận tốc dòng nước là $5$ km/h.",
      checks: [{ expr: "Rational(20-10,2)", expect: "5" }],
      why: "Vận tốc dòng nước là $y=20-15=5$ km/h.",
      stars: 1,
      ask: { kind: "number", value: 5, tolerance: 0.001 },
    },
    {
      prompt: "Một ca nô có vận tốc riêng $18$ km/h. Đi xuôi dòng một đoạn sông hết $2$ giờ rồi quay lại hết $3$ giờ. Tìm vận tốc dòng nước.",
      answer: "Vận tốc dòng nước là $3{,}6$ km/h.",
      checks: [{ expr: "solve((18+x)*2-(18-x)*3, x)[0]", expect: "Rational(18,5)" }],
      why: "Hai chiều đi cùng quãng đường nên $2(18+y)=3(18-y)$, suy ra $5y=18$ và $y=3{,}6$.",
      stars: 2,
      ask: { kind: "number", value: 3.6, tolerance: 0.001 },
    },
    {
      prompt: "Ca nô đi xuôi dòng từ $A$ đến $B$ hết $2$ giờ và ngược dòng từ $B$ về $A$ hết $3$ giờ. Vận tốc dòng nước là $4$ km/h. Tính độ dài khúc sông $AB$.",
      answer: "Khúc sông $AB$ dài $48$ km.",
      checks: [{ expr: "(solve((x+4)*2-(x-4)*3, x)[0]+4)*2", expect: "48" }],
      why: R`Gọi vận tốc riêng là $v$ thì $2(v+4)=3(v-4)$, suy ra $v=20$. Quãng đường là $2\cdot(20+4)=48$ km.`,
      stars: 3,
      ask: { kind: "number", value: 48, tolerance: 0.001 },
    },
    {
      prompt: "Ca nô có vận tốc riêng $20$ km/h, dòng nước chảy với vận tốc $4$ km/h. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d đúng.",
      why: "Xuôi dòng, vận tốc là $20+4=24$ km/h, nên $48$ km hết $48:24=2$ giờ. Ngược dòng, vận tốc là $20-4=16$ km/h, không phải $24$ km/h, nên $48$ km hết $48:16=3$ giờ.",
      checks: [
        { expr: "20+4", expect: "24" },
        { expr: "20-4", expect: "16" },
        { expr: "48/24", expect: "2" },
        { expr: "48/16", expect: "3" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Vận tốc khi xuôi dòng là $24$ km/h.",
          "Vận tốc khi ngược dòng là $24$ km/h.",
          "Xuôi dòng $48$ km hết $2$ giờ.",
          "Ngược dòng $48$ km hết $3$ giờ.",
        ],
        truth: [true, false, true, true],
      },
    },
  ],
  titleEn: "Motion with a current",
};

export const on10RutGon: GradeLesson = {
  id: "on10-rut-gon",
  title: "Rút gọn biểu thức chứa căn và bài toán phụ",
  summary: "Câu đầu của đề thi vào lớp 10 thường cho một biểu thức chứa căn: tìm điều kiện xác định, rút gọn, rồi tính giá trị hoặc tìm $x$ để biểu thức thỏa một điều kiện. Làm theo thứ tự: điều kiện trước, quy đồng, phân tích tử và mẫu thành nhân tử, rút gọn, cuối cùng mới thay số.",
  examples: [
    {
      prompt: R`Cho $A=\frac{\sqrt{x}}{\sqrt{x}-1}-\frac{1}{\sqrt{x}-1}$ với $x\ge 0$ và $x\neq 1$. Rút gọn $A$ rồi tính $A$ khi $x=9$.`,
      steps: [
        {
          claim: R`Hai phân thức có cùng mẫu, nên $A=\frac{\sqrt{x}-1}{\sqrt{x}-1}$.`,
          why: "Cùng mẫu thì trừ hai tử và giữ nguyên mẫu, không cần quy đồng.",
        },
        {
          claim: R`Vì $x\neq 1$ nên $\sqrt{x}-1\neq 0$, do đó $A=1$.`,
          why: R`Điều kiện $x\neq 1$ bảo đảm mẫu khác $0$ nên được phép rút gọn tử với mẫu.`,
        },
        {
          claim: "Với $x=9$ thỏa điều kiện, $A=1$.",
          why: "Biểu thức đã rút gọn là hằng số trên toàn bộ miền xác định, nên tại $x=9$ cũng bằng $1$.",
        },
      ],
      ket: R`Biểu thức $A=1$ với mọi $x\ge 0$, $x\neq 1$; tại $x=9$ thì $A=1$.`,
      checks: [{ expr: "(sqrt(9)-1)/(sqrt(9)-1)", expect: "1" }],
    },
    {
      prompt: R`Cho $B=\frac{x-4}{\sqrt{x}-2}$ với $x\ge 0$ và $x\neq 4$. Rút gọn $B$ rồi tìm $x$ để $B=5$.`,
      steps: [
        {
          claim: R`Viết $x-4=(\sqrt{x}-2)(\sqrt{x}+2)$, nên $B=\sqrt{x}+2$.`,
          why: R`Với $x\ge 0$ thì $x=\left(\sqrt{x}\right)^2$, và tử là hiệu hai bình phương.`,
        },
        {
          claim: R`Giải $\sqrt{x}+2=5$ được $\sqrt{x}=3$, tức $x=9$.`,
          why: "Căn bậc hai số học bằng $3$ khi số dưới căn bằng $3^2$.",
        },
        {
          claim: R`Đối chiếu: $x=9$ thỏa $x\ge 0$ và $x\neq 4$, nên nhận.`,
          why: "Nghiệm tìm được phải nằm trong điều kiện xác định đã ghi từ đầu.",
        },
      ],
      ket: R`Rút gọn được $B=\sqrt{x}+2$, và $B=5$ khi $x=9$.`,
      checks: [{ expr: "(9-4)/(sqrt(9)-2)", expect: "5" }],
    },
  ],
  drills: [
    {
      prompt: R`Rút gọn $\frac{x-9}{\sqrt{x}+3}$ với $x\ge 0$.`,
      answer: R`Kết quả là $\sqrt{x}-3$.`,
      checks: [{ expr: "(16-9)/(sqrt(16)+3)", expect: "sqrt(16)-3" }],
      why: R`Tử là $(\sqrt{x}-3)(\sqrt{x}+3)$, rút gọn với mẫu $\sqrt{x}+3$ luôn dương.`,
      stars: 1,
    },
    {
      prompt: R`Cho $C=\sqrt{x}+2$ với $x\ge 0$. Tính $C$ khi $x=16$.`,
      answer: "Khi đó $C=6$.",
      checks: [{ expr: "sqrt(16)+2", expect: "6" }],
      why: R`Thay $x=16$ vào biểu thức đã rút gọn: $\sqrt{16}+2=4+2=6$.`,
      stars: 1,
      ask: { kind: "number", value: 6, tolerance: 0.001 },
    },
    {
      prompt: R`Cho $D=\frac{\sqrt{x}+1}{\sqrt{x}}$ với $x>0$. Tìm $x$ để $D=2$.`,
      answer: "Giá trị cần tìm là $x=1$.",
      checks: [{ expr: "(sqrt(1)+1)/sqrt(1)", expect: "2" }],
      why: R`Từ $\sqrt{x}+1=2\sqrt{x}$ suy ra $\sqrt{x}=1$, nên $x=1$, thỏa $x>0$.`,
      stars: 2,
    },
    {
      prompt: R`Cho $P=\frac{\sqrt{x}+2}{\sqrt{x}-1}$ với $x\ge0$ và $x\neq1$. Tìm $x$ để $P=3$.`,
      answer: R`Giá trị cần tìm là $x=\frac{25}{4}$.`,
      checks: [{ expr: "Rational(3+2,3-1)**2", expect: "25/4" }],
      why: R`Từ $\sqrt{x}+2=3(\sqrt{x}-1)$ được $2\sqrt{x}=5$, nên $\sqrt{x}=\frac{5}{2}$ và $x=\frac{25}{4}$. Giá trị này thỏa điều kiện.`,
      stars: 3,
      ask: { kind: "number", value: 6.25, tolerance: 0.001 },
    },
    {
      prompt: R`Cho $A=\frac{\sqrt{x}+2}{\sqrt{x}-2}$ với $x\ge0$ và $x\neq4$. Xét tính đúng sai của từng ý.`,
      answer: "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
      why: R`Với $x=9$ ta có $\sqrt{x}=3$ và $A=\frac{3+2}{3-2}=5$, không phải $\frac{11}{7}$ vì phải lấy căn trước. Với $x=0$ có $A=\frac{2}{-2}=-1$ và với $x=16$ có $A=\frac{6}{2}=3$. Biểu thức không luôn dương: $x=1$ cho $A=\frac{3}{-1}=-3<0$.`,
      checks: [
        { expr: "(sqrt(9)+2)/(sqrt(9)-2)", expect: "5" },
        { expr: "(sqrt(0)+2)/(sqrt(0)-2)", expect: "-1" },
        { expr: "(sqrt(16)+2)/(sqrt(16)-2)", expect: "3" },
        { expr: "(sqrt(1)+2)/(sqrt(1)-2)", expect: "-3" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          R`Khi $x=9$ thì $A=\frac{11}{7}$.`,
          "Khi $x=0$ thì $A=-1$.",
          "Khi $x=16$ thì $A=3$.",
          R`Biểu thức $A>0$ với mọi $x\ge0$, $x\neq4$.`,
        ],
        truth: [false, true, true, false],
      },
    },
  ],
  titleEn: "Simplifying expressions with roots",
};

export const on10ViEt: GradeLesson = {
  id: "on10-vi-et",
  title: "Phương trình bậc hai có tham số và hệ thức Vi-ét",
  summary: R`Câu hỏi quen thuộc: tìm $m$ để phương trình bậc hai có hai nghiệm thỏa một hệ thức. Các bước: tính $\Delta$ và tìm điều kiện để có nghiệm, viết tổng và tích hai nghiệm theo Vi-ét, biến đổi hệ thức về tổng và tích, giải tìm $m$, rồi đối chiếu với điều kiện có nghiệm.`,
  examples: [
    {
      prompt: "Tìm $m$ để phương trình $x^2-2x+m-3=0$ có hai nghiệm $x_1$, $x_2$ thỏa $x_1^2+x_2^2=10$.",
      steps: [
        {
          claim: R`Ta có $\Delta'=1-(m-3)=4-m$. Có hai nghiệm khi $4-m\ge 0$, tức $m\le 4$.`,
          why: "Điều kiện có nghiệm phải tìm trước, vì Vi-ét chỉ nói về nghiệm khi nghiệm tồn tại.",
        },
        {
          claim: "Theo Vi-ét: $x_1+x_2=2$ và $x_1x_2=m-3$.",
          why: "Với phương trình $x^2+bx+c=0$, tổng hai nghiệm là $-b$ và tích là $c$.",
        },
        {
          claim: "Biến đổi $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=4-2(m-3)=10-2m$. Cho bằng $10$ được $m=0$.",
          why: "Tổng bình phương viết được qua tổng và tích bằng hằng đẳng thức bình phương của tổng.",
        },
        {
          claim: R`Giá trị $m=0$ thỏa $m\le 4$, nên nhận.`,
          why: "Giá trị tìm được phải nằm trong điều kiện có nghiệm đã tìm ở bước đầu.",
        },
      ],
      ket: "Giá trị cần tìm là $m=0$.",
      checks: [{ expr: "2**2-2*(0-3)", expect: "10" }],
    },
    {
      prompt: "Cho phương trình $x^2-2(m+1)x+m^2=0$. Tìm $m$ để phương trình có hai nghiệm phân biệt và $x_1+x_2=x_1x_2$.",
      steps: [
        {
          claim: R`Điều kiện có hai nghiệm phân biệt: $\Delta'=(m+1)^2-m^2=2m+1>0$, tức $m>-\frac{1}{2}$.`,
          why: "Hệ số $b$ chẵn nên dùng biệt thức thu gọn cho gọn.",
        },
        {
          claim: R`Theo Vi-ét: $x_1+x_2=2(m+1)$ và $x_1x_2=m^2$. Lập phương trình $2m+2=m^2$, tức $m^2-2m-2=0$, nên $m=1\pm\sqrt{3}$.`,
          why: "Thay tổng và tích vào hệ thức đã cho để được phương trình theo $m$.",
        },
        {
          claim: R`Đối chiếu điều kiện: $1-\sqrt{3}\approx -0{,}73<-\frac{1}{2}$ bị loại.`,
          why: "Giá trị tìm được phải thỏa điều kiện có nghiệm ở bước đầu.",
        },
      ],
      ket: R`Giá trị cần tìm là $m=1+\sqrt{3}$.`,
      checks: [{ expr: "solve(m**2-2*m-2, m)", expect: "[1-sqrt(3), 1+sqrt(3)]" }],
    },
  ],
  drills: [
    {
      prompt: "Phương trình $x^2-6x+5=0$ có hai nghiệm $x_1$, $x_2$. Tính $x_1^2+x_2^2$.",
      answer: "Kết quả là $26$.",
      checks: [{ expr: "6**2-2*5", expect: "26" }],
      why: "Tổng là $6$, tích là $5$, nên $x_1^2+x_2^2=36-10=26$.",
      stars: 1,
      ask: { kind: "number", value: 26, tolerance: 0.001 },
    },
    {
      prompt: "Tìm $m$ để $x^2-4x+m=0$ có nghiệm kép.",
      answer: "Giá trị cần tìm là $m=4$.",
      checks: [{ expr: "solve(16-4*m, m)[0]", expect: "4" }],
      why: R`Nghiệm kép khi $\Delta=16-4m=0$, tức $m=4$.`,
      stars: 2,
      ask: { kind: "number", value: 4, tolerance: 0.001 },
    },
    {
      prompt: "Tìm $m$ để $x^2-2x+m=0$ có hai nghiệm thỏa $x_1-x_2=4$, biết $x_1>x_2$.",
      answer: "Giá trị cần tìm là $m=-3$.",
      checks: [{ expr: "solve(2**2-4*m-16, m)[0]", expect: "-3" }],
      why: R`Ta có $(x_1-x_2)^2=(x_1+x_2)^2-4x_1x_2=4-4m$, cho bằng $16$ được $m=-3$, thỏa $\Delta'=1-m>0$.`,
      stars: 3,
      ask: { kind: "number", value: -3, tolerance: 0.001 },
    },
    {
      prompt: "Tìm $m$ để phương trình $x^2-(m+1)x+m=0$ có hai nghiệm $x_1$, $x_2$ thỏa $x_1^2+x_2^2=5$.",
      answer: "Giá trị cần tìm là $m=2$ hoặc $m=-2$.",
      checks: [{ expr: "Max(*solve((m+1)**2-2*m-5, m))", expect: "2" }],
      why: R`Có $\Delta=(m-1)^2\ge0$ nên luôn có nghiệm. Theo Vi-ét, $x_1^2+x_2^2=(m+1)^2-2m=m^2+1=5$, suy ra $m=\pm2$.`,
      stars: 3,
    },
    {
      prompt: "Cho phương trình $x^2-2mx+m^2-1=0$ với $m$ là tham số. Xét tính đúng sai của từng ý.",
      answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
      why: R`Biệt thức thu gọn $\Delta'=m^2-(m^2-1)=1>0$ nên luôn có hai nghiệm phân biệt, và hai nghiệm là $m+1$ và $m-1$. Theo Vi-ét, tổng là $2m$ chứ không phải $-2m$, và tích là $m^2-1$. Hiệu hai nghiệm là $(m+1)-(m-1)=2$, không phải $4$.`,
      checks: [
        { expr: "(2*3)**2-4*(3**2-1)", expect: "4" },
        { expr: "2*3", expect: "6" },
        { expr: "3**2-1", expect: "8" },
        { expr: "Abs((3+1)-(3-1))", expect: "2" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Phương trình luôn có hai nghiệm phân biệt với mọi $m$.",
          "Tổng hai nghiệm bằng $-2m$.",
          "Tích hai nghiệm bằng $m^2-1$.",
          "Hiệu hai nghiệm (lấy số lớn trừ số bé) bằng $4$.",
        ],
        truth: [true, false, true, false],
      },
    },
  ],
  titleEn: "Quadratics with a parameter and Vieta's formulas",
};

export const on10LapHe: GradeLesson = {
  id: "on10-lap-he",
  title: "Giải bài toán bằng cách lập hệ phương trình",
  summary: "Bài toán có lời văn thường có hai đại lượng chưa biết. Gọi mỗi đại lượng là một ẩn, ghi đơn vị và điều kiện. Từ hai mối quan hệ trong đề, lập hai phương trình. Giải hệ, đối chiếu điều kiện, rồi trả lời đúng câu đề hỏi.",
  examples: [
    {
      prompt: "Một mảnh vườn hình chữ nhật có chu vi $34$ m. Nếu tăng chiều dài thêm $3$ m và tăng chiều rộng thêm $2$ m thì diện tích tăng thêm $45$ m². Tính chiều dài và chiều rộng.",
      steps: [
        {
          claim: R`Gọi chiều dài là $x$ m, chiều rộng là $y$ m, với $x\ge y>0$. Chu vi cho $x+y=17$.`,
          why: "Nửa chu vi bằng tổng chiều dài và chiều rộng.",
        },
        {
          claim: "Diện tích mới là $(x+3)(y+2)=xy+45$, rút gọn được $2x+3y=39$.",
          why: "Khai triển vế trái, số hạng $xy$ ở hai vế triệt tiêu, còn lại một phương trình bậc nhất.",
        },
        {
          claim: "Từ $x=17-y$ thế vào: $34-2y+3y=39$, nên $y=5$ và $x=12$.",
          why: "Rút $x$ từ phương trình thứ nhất rồi thế vào phương trình thứ hai để còn một ẩn.",
        },
        {
          claim: R`Kiểm tra: $12+5=17$ và $15\cdot 7-12\cdot 5=45$. Cả hai đều đúng.`,
          why: "Thử lại vào đề bài gốc, không chỉ vào hệ đã lập, để phát hiện lỗi khi lập phương trình.",
        },
      ],
      ket: "Chiều dài $12$ m, chiều rộng $5$ m.",
      checks: [
        { expr: "solve([x+y-17, 2*x+3*y-39],[x,y])[x]", expect: "12" },
        { expr: "solve([x+y-17, 2*x+3*y-39],[x,y])[y]", expect: "5" },
      ],
    },
    {
      prompt: R`Hai vòi nước cùng chảy vào một bể cạn thì sau $6$ giờ đầy. Nếu vòi thứ nhất chảy $2$ giờ rồi vòi thứ hai chảy $3$ giờ thì được $\frac{2}{5}$ bể. Mỗi vòi chảy riêng thì bao lâu đầy bể?`,
      steps: [
        {
          claim: R`Gọi $u$, $v$ là phần bể mỗi vòi chảy được trong một giờ. Ta có $u+v=\frac{1}{6}$ và $2u+3v=\frac{2}{5}$.`,
          why: "Đặt ẩn là năng suất mỗi giờ thì các phương trình đều bậc nhất.",
        },
        {
          claim: R`Thế $u=\frac{1}{6}-v$ vào phương trình sau: $\frac{1}{3}+v=\frac{2}{5}$, nên $v=\frac{1}{15}$ và $u=\frac{1}{10}$.`,
          why: "Nhân phương trình đầu với $2$ rồi trừ cũng cho cùng kết quả.",
        },
      ],
      ket: "Vòi thứ nhất chảy riêng mất $10$ giờ, vòi thứ hai mất $15$ giờ.",
      checks: [{ expr: "solve([u+v-Rational(1,6), 2*u+3*v-Rational(2,5)],[u,v])[u]", expect: "Rational(1,10)" }],
    },
  ],
  drills: [
    {
      prompt: "Hai số có tổng $50$ và hiệu $12$. Tìm số lớn.",
      answer: "Số lớn bằng $31$.",
      checks: [{ expr: "solve([x+y-50, x-y-12],[x,y])[x]", expect: "31" }],
      why: "Cộng hai phương trình: $2x=62$, nên $x=31$.",
      stars: 1,
      ask: { kind: "number", value: 31, tolerance: 0.001 },
    },
    {
      prompt: "Mua $3$ bút và $2$ vở hết $26$ nghìn đồng, mua $1$ bút và $4$ vở hết $32$ nghìn đồng. Một quyển vở giá bao nhiêu nghìn đồng?",
      answer: "Một quyển vở giá $7$ nghìn đồng.",
      checks: [{ expr: "solve([3*x+2*y-26, x+4*y-32],[x,y])[y]", expect: "7" }],
      why: "Nhân phương trình thứ hai với $3$ rồi trừ phương trình thứ nhất: $10y=70$, nên $y=7$.",
      stars: 1,
      ask: { kind: "number", value: 7, tolerance: 0.001 },
    },
    {
      prompt: "Một ca nô đi xuôi dòng $60$ km hết $2$ giờ và ngược dòng $60$ km hết $3$ giờ. Vận tốc dòng nước là bao nhiêu km/h?",
      answer: "Vận tốc dòng nước là $5$ km/h.",
      checks: [{ expr: "solve([x+y-30, x-y-20],[x,y])[y]", expect: "5" }],
      why: "Vận tốc xuôi là $30$, ngược là $20$. Vận tốc dòng nước bằng nửa hiệu: $5$ km/h.",
      stars: 2,
      ask: { kind: "number", value: 5, tolerance: 0.001 },
    },
    {
      prompt: "Một số có hai chữ số có tổng hai chữ số bằng $9$. Nếu đổi chỗ hai chữ số thì được số mới lớn hơn số ban đầu $27$ đơn vị. Tìm số ban đầu.",
      answer: "Số ban đầu là $36$.",
      checks: [{ expr: "10*solve([x+y-9, 9*y-9*x-27],[x,y])[x]+solve([x+y-9, 9*y-9*x-27],[x,y])[y]", expect: "36" }],
      why: "Gọi chữ số hàng chục là $x$, hàng đơn vị là $y$ thì $x+y=9$ và $(10y+x)-(10x+y)=27$, tức $y-x=3$. Suy ra $x=3$, $y=6$.",
      stars: 3,
      ask: { kind: "number", value: 36, tolerance: 0.001 },
    },
    {
      prompt: "Mua $2$ bút và $3$ vở hết $29$ nghìn đồng; mua $3$ bút và $2$ vở hết $26$ nghìn đồng. Gọi $x$, $y$ (nghìn đồng) lần lượt là giá một bút và giá một vở. Xét tính đúng sai của từng ý.",
      answer: "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
      why: "Hệ là $2x+3y=29$ và $3x+2y=26$. Cộng vế theo vế được $5x+5y=29+26=55$, nên $x+y=11$ và $45$ là sai. Trừ vế theo vế được $x-y=-3$ nên $x=4$ và $y=7$. Vậy một bút giá $4$ nghìn đồng, không phải $7$, còn một vở giá $7$ nghìn đồng.",
      checks: [
        { expr: "solve([2*x+3*y-29, 3*x+2*y-26], [x, y])[x]", expect: "4" },
        { expr: "solve([2*x+3*y-29, 3*x+2*y-26], [x, y])[y]", expect: "7" },
        { expr: "4+7", expect: "11" },
        { expr: "29+26", expect: "55" },
      ],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          "Giá một bút là $x=7$.",
          "Giá một vở là $y=7$.",
          "Mua $1$ bút và $1$ vở hết $11$ nghìn đồng.",
          "Cộng hai phương trình vế theo vế được $5x+5y=45$.",
        ],
        truth: [false, true, true, false],
      },
    },
  ],
  titleEn: "Word problems solved with a system",
};

export const on10Hinh: GradeLesson = {
  id: "on10-hinh",
  title: "Hình học đường tròn trong đề thi vào lớp 10",
  summary: R`Bài hình thường có ba ý: chứng minh bốn điểm cùng thuộc một đường tròn, chứng minh một hệ thức về độ dài, và một ý nâng cao. Công cụ chính: tứ giác có tổng hai góc đối bằng $180^\circ$ thì nội tiếp, tiếp tuyến vuông góc với bán kính, góc nội tiếp bằng nửa góc ở tâm, và tam giác đồng dạng.`,
  examples: [
    {
      prompt: "Từ điểm $A$ nằm ngoài đường tròn tâm $O$, kẻ hai tiếp tuyến $AB$, $AC$ với $B$, $C$ là tiếp điểm. Chứng minh bốn điểm $A$, $B$, $O$, $C$ cùng thuộc một đường tròn. Nếu $OA=10$ và bán kính bằng $6$ thì $AB$ dài bao nhiêu?",
      steps: [
        {
          claim: R`Tiếp tuyến vuông góc với bán kính tại tiếp điểm, nên $\widehat{ABO}=\widehat{ACO}=90^\circ$.`,
          why: "Đây là tính chất cơ bản của tiếp tuyến, dùng ở hầu hết bài hình có tiếp tuyến.",
        },
        {
          claim: R`Tứ giác $ABOC$ có $\widehat{ABO}+\widehat{ACO}=180^\circ$, nên nội tiếp đường tròn đường kính $OA$.`,
          why: R`Hai góc đối có tổng $180^\circ$ là dấu hiệu tứ giác nội tiếp; hai góc vuông cùng nhìn $OA$ nên $OA$ là đường kính.`,
        },
        {
          claim: "Tam giác $ABO$ vuông tại $B$: $AB^2=OA^2-OB^2=100-36=64$, nên $AB=8$.",
          why: "Định lí Pythagore trong tam giác vuông có cạnh huyền là $OA$.",
        },
      ],
      ket: "Bốn điểm cùng thuộc đường tròn đường kính $OA$, và $AB=8$.",
      checks: [{ expr: "sqrt(10**2-6**2)", expect: "8" }],
    },
    {
      prompt: "Cho đường tròn tâm $O$, dây $AB$ không đi qua tâm, $M$ là trung điểm $AB$. Biết bán kính $10$ cm và $AB=16$ cm. Tính khoảng cách từ $O$ đến $AB$.",
      steps: [
        {
          claim: R`Đường kính đi qua trung điểm của dây không qua tâm thì vuông góc với dây, nên $OM\perp AB$.`,
          why: "Tam giác $OAB$ cân tại $O$, đường trung tuyến $OM$ cũng là đường cao.",
        },
        {
          claim: R`Trong tam giác vuông $OMA$: $OM=\sqrt{10^2-8^2}=6$ cm.`,
          why: "Ta có $MA$ bằng nửa dây, tức $8$ cm, và $OA$ là bán kính.",
        },
      ],
      ket: "Khoảng cách từ $O$ đến $AB$ bằng $6$ cm.",
      checks: [{ expr: "sqrt(10**2-8**2)", expect: "6" }],
    },
  ],
  drills: [
    {
      prompt: R`Tứ giác nội tiếp có một góc bằng $75^\circ$. Góc đối diện bằng bao nhiêu độ?`,
      answer: R`Góc đó bằng $105^\circ$.`,
      checks: [{ expr: "180-75", expect: "105" }],
      why: R`Hai góc đối của tứ giác nội tiếp có tổng $180^\circ$.`,
      stars: 1,
      ask: { kind: "number", value: 105, tolerance: 0.001 },
    },
    {
      prompt: "Đường tròn bán kính $5$, điểm $A$ cách tâm $13$. Tính độ dài tiếp tuyến kẻ từ $A$.",
      answer: "Độ dài tiếp tuyến bằng $12$.",
      checks: [{ expr: "sqrt(13**2-5**2)", expect: "12" }],
      why: R`Tam giác tạo bởi tâm, $A$ và tiếp điểm vuông tại tiếp điểm, nên tiếp tuyến dài $\sqrt{169-25}=12$.`,
      stars: 1,
      ask: { kind: "number", value: 12, tolerance: 0.001 },
    },
    {
      prompt: R`Góc ở tâm chắn cung $AB$ bằng $110^\circ$. Góc nội tiếp chắn cung $AB$ bằng bao nhiêu độ?`,
      answer: R`Góc đó bằng $55^\circ$.`,
      checks: [{ expr: "110/2", expect: "55" }],
      why: "Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung.",
      stars: 2,
      ask: { kind: "number", value: 55, tolerance: 0.001 },
    },
    {
      prompt: R`Tam giác $ABC$ nội tiếp đường tròn $(O)$ có góc $A$ bằng $50^\circ$ và góc $BOC$ là góc ở tâm chắn cung $BC$. Tính góc $OBC$.`,
      answer: R`Góc $OBC$ bằng $40^\circ$.`,
      checks: [{ expr: "(180-2*50)/2", expect: "40" }],
      why: R`Góc ở tâm $BOC=2\cdot50^\circ=100^\circ$. Tam giác $OBC$ cân tại $O$ nên góc $OBC=\frac{180^\circ-100^\circ}{2}=40^\circ$.`,
      stars: 3,
      ask: { kind: "number", value: 40, tolerance: 0.001 },
    },
    {
      prompt: R`Tam giác $ABC$ nhọn nội tiếp đường tròn $(O)$ với $\widehat{A}=50^\circ$. Các đường cao $BH$, $CK$ có $H$ thuộc $AC$ và $K$ thuộc $AB$. Xét tính đúng sai của từng ý.`,
      answer: "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
      why: R`Góc ở tâm gấp đôi góc nội tiếp cùng chắn cung $BC$ nên $\widehat{BOC}=2\cdot50^\circ=100^\circ$. Tam giác $OBC$ cân tại $O$ nên $\widehat{OBC}=\frac{180^\circ-100^\circ}{2}=40^\circ$. Vì $\widehat{BKC}=\widehat{BHC}=90^\circ$ nên $B$, $C$, $H$, $K$ cùng thuộc đường tròn đường kính $BC$, và $\widehat{BKC}=90^\circ$ chứ không phải $50^\circ$.`,
      checks: [{ expr: "2*50", expect: "100" }, { expr: "(180-100)/2", expect: "40" }, { expr: "90+90", expect: "180" }],
      stars: 3,
      ask: {
        kind: "truefalse",
        statements: [
          R`Góc ở tâm $\widehat{BOC}=50^\circ$.`,
          R`Góc $\widehat{OBC}=40^\circ$.`,
          "Tứ giác $BCHK$ nội tiếp được đường tròn.",
          R`Góc $\widehat{BKC}=50^\circ$.`,
        ],
        truth: [false, true, true, false],
      },
    },
  ],
  figure: "circle",
  titleEn: "Circle geometry in the entrance exam",
};
