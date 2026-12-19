// Generated from content-rust/src/library. Run npm run content:generate.
import type { UniTopic } from "./university.ts";

export const UNI_TOPICS: UniTopic[] = [
  {
    "id": "linear-algebra",
    "title": "Đại số tuyến tính",
    "titleEn": "Linear algebra",
    "blurb": "Ma trận, định thức và hạng: viết một hệ phương trình gọn thành $Ax=b$.",
    "blurbEn": "Matrices, determinants and rank: a system of equations written compactly as $Ax=b$.",
    "lines": [
      "Hệ $Ax=b$ có nghiệm khi và chỉ khi hạng của $A$ bằng hạng của ma trận mở rộng $(A\\mid b)$.",
      "Ma trận vuông $A$ khả nghịch khi và chỉ khi $\\det A\\neq 0$; khi đó hệ có nghiệm duy nhất $x=A^{-1}b$."
    ],
    "linesEn": [
      "The system $Ax=b$ has a solution exactly when the rank of $A$ equals the rank of the augmented matrix $(A\\mid b)$.",
      "A square matrix $A$ is invertible exactly when $\\det A\\neq 0$; then the system has the single solution $x=A^{-1}b$."
    ],
    "drill": "Hệ $\\begin{cases} x+y=2 \\\\ x-y=0 \\end{cases}$ có nghiệm không?",
    "drillEn": "Does the system $\\begin{cases} x+y=2 \\\\ x-y=0 \\end{cases}$ have a solution?",
    "answer": "Có nghiệm duy nhất $x=y=1$.",
    "answerEn": "Yes, exactly one: $x=y=1$.",
    "steps": [
      "Ma trận hệ số $A=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ có $\\det A=1\\cdot(-1)-1\\cdot 1=-2\\neq 0$, nên $A$ khả nghịch.",
      "Cộng hai phương trình được $2x=2$, nên $x=1$ và $y=1$.",
      "Vì $\\det A\\neq 0$, đây là nghiệm duy nhất."
    ],
    "stepsEn": [
      "The coefficient matrix $A=\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ has $\\det A=1\\cdot(-1)-1\\cdot 1=-2\\neq 0$, so $A$ is invertible.",
      "Adding the two equations gives $2x=2$, so $x=1$ and $y=1$.",
      "Since $\\det A\\neq 0$, this is the only solution."
    ]
  },
  {
    "id": "calculus-advanced",
    "title": "Giải tích",
    "titleEn": "Calculus",
    "blurb": "Nguyên hàm và đổi biến: cầu nối từ tích phân lớp 12 sang giải tích đại học.",
    "blurbEn": "Antiderivatives and substitution: the bridge from grade-12 integrals to university calculus.",
    "lines": [
      "Nguyên hàm có hằng số $C$ riêng trên mỗi khoảng liên thông của miền xác định.",
      "Đổi biến: $\\int f(g(x))\\,g'(x)\\,dx=\\int f(u)\\,du$ với $u=g(x)$."
    ],
    "linesEn": [
      "An antiderivative has its own constant $C$ on each connected interval of the domain.",
      "Substitution: $\\int f(g(x))\\,g'(x)\\,dx=\\int f(u)\\,du$ with $u=g(x)$."
    ],
    "drill": "Tính $\\int 2x\\cos(x^2)\\,dx$.",
    "drillEn": "Find $\\int 2x\\cos(x^2)\\,dx$.",
    "answer": "$\\sin(x^2)+C$.",
    "answerEn": "$\\sin(x^2)+C$.",
    "steps": [
      "Đặt $u=x^2$ thì $du=2x\\,dx$.",
      "Tích phân thành $\\int \\cos u\\,du=\\sin u+C=\\sin(x^2)+C$.",
      "Kiểm lại: đạo hàm của $\\sin(x^2)$ là $2x\\cos(x^2)$."
    ],
    "stepsEn": [
      "Let $u=x^2$, so $du=2x\\,dx$.",
      "The integral becomes $\\int \\cos u\\,du=\\sin u+C=\\sin(x^2)+C$.",
      "Check: the derivative of $\\sin(x^2)$ is $2x\\cos(x^2)$."
    ]
  },
  {
    "id": "probability-advanced",
    "title": "Xác suất: phân phối chuẩn",
    "titleEn": "Probability: the normal distribution",
    "blurb": "Đường cong hình chuông và quy tắc 68–95–99,7.",
    "blurbEn": "The bell curve and the 68–95–99.7 rule.",
    "lines": [
      "Phân phối chuẩn $N(\\mu,\\sigma^2)$ có hàm mật độ $f(x)=\\frac{1}{\\sqrt{2\\pi\\sigma^2}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$.",
      "Quy tắc 68–95–99,7: khoảng $68\\%$, $95\\%$ và $99{,}7\\%$ giá trị nằm trong $1$, $2$ và $3$ độ lệch chuẩn quanh trung bình."
    ],
    "linesEn": [
      "The normal distribution $N(\\mu,\\sigma^2)$ has density $f(x)=\\frac{1}{\\sqrt{2\\pi\\sigma^2}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$.",
      "The 68–95–99.7 rule: about $68\\%$, $95\\%$ and $99.7\\%$ of values lie within $1$, $2$ and $3$ standard deviations of the mean."
    ],
    "drill": "Xác suất để $X\\sim N(0,1)$ nằm trong $[-1;1]$ là bao nhiêu?",
    "drillEn": "What is the probability that $X\\sim N(0,1)$ lies in $[-1, 1]$?",
    "answer": "Khoảng $68\\%$.",
    "answerEn": "About $68\\%$.",
    "steps": [
      "Với $\\mu=0$ và $\\sigma=1$, đoạn $[-1;1]$ là một độ lệch chuẩn về mỗi phía của trung bình.",
      "Theo quy tắc 68–95–99,7, khoảng $68\\%$ giá trị nằm trong một độ lệch chuẩn.",
      "Chính xác hơn, $P(-1\\le X\\le 1)\\approx 0{,}6827$."
    ],
    "stepsEn": [
      "With $\\mu=0$ and $\\sigma=1$, the interval $[-1, 1]$ is one standard deviation on each side of the mean.",
      "By the 68–95–99.7 rule, about $68\\%$ of values lie within one standard deviation.",
      "More precisely, $P(-1\\le X\\le 1)\\approx 0.6827$."
    ]
  }
];
