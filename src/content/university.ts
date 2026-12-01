/**
 * Cấp Đại học: bài khởi động cho mỗi chủ đề có `grade: "university"` trong cards.ts (cùng id).
 * Trang /dai-hoc là mục lục: tên và mô tả lấy từ thẻ chủ đề, rồi ý chính, một bài tự giải và lời giải.
 * Số liệu kiểm trong scripts/university.test.ts.
 */
export type UniTopic = {
  id: string;
  title: string;
  titleEn: string;
  blurb: string;
  blurbEn: string;
  lines: string[];
  linesEn: string[];
  drill: string;
  drillEn: string;
  answer: string;
  answerEn: string;
  steps: string[];
  stepsEn: string[];
};

const R = String.raw;

export const UNI_TOPICS: UniTopic[] = [
  {
    id: "linear-algebra",
    title: "Đại số tuyến tính",
    titleEn: "Linear algebra",
    blurb: "Ma trận, định thức và hạng: viết một hệ phương trình gọn thành $Ax=b$.",
    blurbEn: "Matrices, determinants and rank: a system of equations written compactly as $Ax=b$.",
    lines: [
      R`Hệ $Ax=b$ có nghiệm khi và chỉ khi hạng của $A$ bằng hạng của ma trận mở rộng $(A\mid b)$.`,
      R`Ma trận vuông $A$ khả nghịch khi và chỉ khi $\det A\neq 0$; khi đó hệ có nghiệm duy nhất $x=A^{-1}b$.`,
    ],
    linesEn: [
      R`The system $Ax=b$ has a solution exactly when the rank of $A$ equals the rank of the augmented matrix $(A\mid b)$.`,
      R`A square matrix $A$ is invertible exactly when $\det A\neq 0$; then the system has the single solution $x=A^{-1}b$.`,
    ],
    drill: R`Hệ $\begin{cases} x+y=2 \\ x-y=0 \end{cases}$ có nghiệm không?`,
    drillEn: R`Does the system $\begin{cases} x+y=2 \\ x-y=0 \end{cases}$ have a solution?`,
    answer: R`Có nghiệm duy nhất $x=y=1$.`,
    answerEn: R`Yes, exactly one: $x=y=1$.`,
    steps: [
      R`Ma trận hệ số $A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ có $\det A=1\cdot(-1)-1\cdot 1=-2\neq 0$, nên $A$ khả nghịch.`,
      R`Cộng hai phương trình được $2x=2$, nên $x=1$ và $y=1$.`,
      R`Vì $\det A\neq 0$, đây là nghiệm duy nhất.`,
    ],
    stepsEn: [
      R`The coefficient matrix $A=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$ has $\det A=1\cdot(-1)-1\cdot 1=-2\neq 0$, so $A$ is invertible.`,
      R`Adding the two equations gives $2x=2$, so $x=1$ and $y=1$.`,
      R`Since $\det A\neq 0$, this is the only solution.`,
    ],
  },
  {
    id: "calculus-advanced",
    title: "Giải tích",
    titleEn: "Calculus",
    blurb: "Nguyên hàm và đổi biến: cầu nối từ tích phân lớp 12 sang giải tích đại học.",
    blurbEn: "Antiderivatives and substitution: the bridge from grade-12 integrals to university calculus.",
    lines: [
      R`Nguyên hàm có hằng số $C$ riêng trên mỗi khoảng liên thông của miền xác định.`,
      R`Đổi biến: $\int f(g(x))\,g'(x)\,dx=\int f(u)\,du$ với $u=g(x)$.`,
    ],
    linesEn: [
      R`An antiderivative has its own constant $C$ on each connected interval of the domain.`,
      R`Substitution: $\int f(g(x))\,g'(x)\,dx=\int f(u)\,du$ with $u=g(x)$.`,
    ],
    drill: R`Tính $\int 2x\cos(x^2)\,dx$.`,
    drillEn: R`Find $\int 2x\cos(x^2)\,dx$.`,
    answer: R`$\sin(x^2)+C$.`,
    answerEn: R`$\sin(x^2)+C$.`,
    steps: [
      R`Đặt $u=x^2$ thì $du=2x\,dx$.`,
      R`Tích phân thành $\int \cos u\,du=\sin u+C=\sin(x^2)+C$.`,
      R`Kiểm lại: đạo hàm của $\sin(x^2)$ là $2x\cos(x^2)$.`,
    ],
    stepsEn: [
      R`Let $u=x^2$, so $du=2x\,dx$.`,
      R`The integral becomes $\int \cos u\,du=\sin u+C=\sin(x^2)+C$.`,
      R`Check: the derivative of $\sin(x^2)$ is $2x\cos(x^2)$.`,
    ],
  },
  {
    id: "probability-advanced",
    title: "Xác suất: phân phối chuẩn",
    titleEn: "Probability: the normal distribution",
    blurb: "Đường cong hình chuông và quy tắc 68–95–99,7.",
    blurbEn: "The bell curve and the 68–95–99.7 rule.",
    lines: [
      R`Phân phối chuẩn $N(\mu,\sigma^2)$ có hàm mật độ $f(x)=\frac{1}{\sqrt{2\pi\sigma^2}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$.`,
      R`Quy tắc 68–95–99,7: khoảng $68\%$, $95\%$ và $99{,}7\%$ giá trị nằm trong $1$, $2$ và $3$ độ lệch chuẩn quanh trung bình.`,
    ],
    linesEn: [
      R`The normal distribution $N(\mu,\sigma^2)$ has density $f(x)=\frac{1}{\sqrt{2\pi\sigma^2}}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$.`,
      R`The 68–95–99.7 rule: about $68\%$, $95\%$ and $99.7\%$ of values lie within $1$, $2$ and $3$ standard deviations of the mean.`,
    ],
    drill: R`Xác suất để $X\sim N(0,1)$ nằm trong $[-1;1]$ là bao nhiêu?`,
    drillEn: R`What is the probability that $X\sim N(0,1)$ lies in $[-1, 1]$?`,
    answer: R`Khoảng $68\%$.`,
    answerEn: R`About $68\%$.`,
    steps: [
      R`Với $\mu=0$ và $\sigma=1$, đoạn $[-1;1]$ là một độ lệch chuẩn về mỗi phía của trung bình.`,
      R`Theo quy tắc 68–95–99,7, khoảng $68\%$ giá trị nằm trong một độ lệch chuẩn.`,
      R`Chính xác hơn, $P(-1\le X\le 1)\approx 0{,}6827$.`,
    ],
    stepsEn: [
      R`With $\mu=0$ and $\sigma=1$, the interval $[-1, 1]$ is one standard deviation on each side of the mean.`,
      R`By the 68–95–99.7 rule, about $68\%$ of values lie within one standard deviation.`,
      R`More precisely, $P(-1\le X\le 1)\approx 0.6827$.`,
    ],
  },
];
