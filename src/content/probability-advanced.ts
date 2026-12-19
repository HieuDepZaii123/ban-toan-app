// Generated from content-rust/src/library. Run npm run content:generate.
import type { Lesson, Question } from "./types.ts";

export const probabilityAdvancedLesson: Lesson = {
  "basic": [
    {
      "k": "mo",
      "vi": "Xác suất nâng cao mô hình hóa đại lượng ngẫu nhiên bằng biến ngẫu nhiên và phân phối.",
      "en": "Advanced probability models random quantities with random variables and distributions."
    },
    {
      "k": "dinh",
      "vi": "Với biến ngẫu nhiên rời rạc $X$, kỳ vọng là $E[X]=\\sum_x x\\,P(X=x)$ và phương sai là $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.",
      "en": "For a discrete random variable $X$, expectation is $E[X]=\\sum_x x\\,P(X=x)$ and variance is $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$."
    },
    {
      "k": "vd",
      "vi": "Xúc xắc đều: $E[X]=\\dfrac{1+2+3+4+5+6}{6}=3{,}5$.",
      "en": "Fair die: $E[X]=\\dfrac{1+2+3+4+5+6}{6}=3.5$."
    }
  ],
  "exam": [
    {
      "k": "dinh",
      "vi": "Phân phối chuẩn $N(\\mu,\\sigma^2)$ có mật độ $f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\dfrac{(x-\\mu)^2}{2\\sigma^2}\\right)$. Định lý giới hạn trung tâm cho phép xấp xỉ tổng mẫu lớn bởi phân phối chuẩn.",
      "en": "The normal distribution $N(\\mu,\\sigma^2)$ has density $f(x)=\\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\dfrac{(x-\\mu)^2}{2\\sigma^2}\\right)$. The Central Limit Theorem allows approximating large-sample sums by a normal distribution."
    },
    {
      "k": "vd",
      "vi": "Nếu $X\\sim N(0,1)$ thì $P(-1\\le X\\le 1)\\approx 0{,}6827$.",
      "en": "If $X\\sim N(0,1)$ then $P(-1\\le X\\le 1)\\approx 0.6827$."
    },
    {
      "k": "loi",
      "vi": "Kỳ vọng không phải giá trị có khả năng xảy ra nhất. Với xúc xắc đều, $E[X]=3{,}5$ nhưng xúc xắc không thể ra $3{,}5$.",
      "en": "Expectation is not the most likely value. For a fair die, $E[X]=3.5$, but the die cannot land on $3.5$."
    },
    {
      "k": "kiem",
      "vi": "Kiểm tra phân phối: tổng xác suất bằng $1$ (rời rạc) hoặc tích phân mật độ bằng $1$ (liên tục).",
      "en": "Check a distribution: probabilities sum to $1$ (discrete) or density integrates to $1$ (continuous)."
    }
  ]
};

export const probabilityAdvancedQuestions: Question[] = [
  {
    "id": "pa-expectation",
    "prompt": "Biến ngẫu nhiên $X$ nhận giá trị $0,1,2$ với xác suất $0{,}2;0{,}5;0{,}3$. Tính $E[X]$.",
    "promptEn": "Random variable $X$ takes values $0,1,2$ with probabilities $0.2,0.5,0.3$. Compute $E[X]$.",
    "choices": [
      "$1{,}1$",
      "$1{,}0$",
      "$0{,}8$",
      "$1{,}2$"
    ],
    "choicesEn": [
      "$1.1$",
      "$1.0$",
      "$0.8$",
      "$1.2$"
    ],
    "answer": 0,
    "hint": "$E[X]=\\sum xP(X=x)$.",
    "hintEn": "$E[X]=\\sum xP(X=x)$.",
    "steps": [
      "Tính từng số hạng: $0\\cdot0{,}2+1\\cdot0{,}5+2\\cdot0{,}3$.",
      "Cộng: $0+0{,}5+0{,}6=1{,}1$.",
      "Vậy kỳ vọng là $1{,}1$."
    ],
    "stepsEn": [
      "Compute terms: $0\\cdot0.2+1\\cdot0.5+2\\cdot0.3$.",
      "Add: $0+0.5+0.6=1.1$.",
      "Thus the expectation is $1.1$."
    ]
  },
  {
    "id": "pa-variance",
    "prompt": "Cho $E[X]=1{,}1$ và $E[X^2]=1{,}7$. Tính $\\operatorname{Var}(X)$.",
    "promptEn": "Given $E[X]=1.1$ and $E[X^2]=1.7$, compute $\\operatorname{Var}(X)$.",
    "choices": [
      "$0{,}49$",
      "$0{,}6$",
      "$1{,}21$",
      "$0{,}11$"
    ],
    "choicesEn": [
      "$0.49$",
      "$0.6$",
      "$1.21$",
      "$0.11$"
    ],
    "answer": 0,
    "hint": "$\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.",
    "hintEn": "$\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.",
    "steps": [
      "Dùng $E[X]=1{,}1$, nên $(E[X])^2=1{,}21$.",
      "Thay vào công thức: $\\operatorname{Var}(X)=1{,}7-1{,}21=0{,}49$.",
      "Phương sai không âm, phù hợp."
    ],
    "stepsEn": [
      "Use $E[X]=1.1$, so $(E[X])^2=1.21$.",
      "Substitute: $\\operatorname{Var}(X)=1.7-1.21=0.49$.",
      "Variance is nonnegative, as expected."
    ]
  },
  {
    "id": "pa-binomial",
    "prompt": "Nếu $X\\sim \\operatorname{Bin}(4,0{,}5)$, xác suất $P(X=2)$ là bao nhiêu?",
    "promptEn": "If $X\\sim \\operatorname{Bin}(4,0.5)$, what is $P(X=2)$?",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{16}$"
    ],
    "choicesEn": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{4}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{16}$"
    ],
    "answer": 0,
    "hint": "$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$.",
    "hintEn": "$P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$.",
    "steps": [
      "Tính $\\binom{4}{2}=6$.",
      "Tính xác suất: $6\\cdot(0{,}5)^2\\cdot(0{,}5)^2=6\\cdot(0{,}5)^4=6/16$.",
      "Rút gọn: $6/16=3/8$."
    ],
    "stepsEn": [
      "Compute $\\binom{4}{2}=6$.",
      "Compute probability: $6\\cdot(0.5)^2\\cdot(0.5)^2=6\\cdot(0.5)^4=6/16$.",
      "Simplify: $6/16=3/8$."
    ]
  },
  {
    "id": "pa-normal",
    "prompt": "Với $X\\sim N(10,4)$, giá trị chuẩn hóa $Z$ của $x=14$ là bao nhiêu? ($\\sigma=2$)",
    "promptEn": "For $X\\sim N(10,4)$, what is the standardized value $Z$ of $x=14$? ($\\sigma=2$)",
    "choices": [
      "$2$",
      "$1$",
      "$4$",
      "$0{,}5$"
    ],
    "choicesEn": [
      "$2$",
      "$1$",
      "$4$",
      "$0.5$"
    ],
    "answer": 0,
    "hint": "$Z=\\dfrac{x-\\mu}{\\sigma}$.",
    "hintEn": "$Z=\\dfrac{x-\\mu}{\\sigma}$.",
    "steps": [
      "Xác định $\\mu=10$, $\\sigma=2$, $x=14$.",
      "Tính $Z=\\dfrac{14-10}{2}=\\dfrac{4}{2}=2$.",
      "Giá trị $14$ cách trung bình 2 độ lệch chuẩn."
    ],
    "stepsEn": [
      "Identify $\\mu=10$, $\\sigma=2$, $x=14$.",
      "Compute $Z=\\dfrac{14-10}{2}=\\dfrac{4}{2}=2$.",
      "The value $14$ is 2 standard deviations above the mean."
    ]
  },
  {
    "id": "pa-clt",
    "prompt": "Một mẫu gồm $n$ biến độc lập, cùng phân phối, có phương sai hữu hạn và dương. Khi $n$ lớn, định lý giới hạn trung tâm cho phép dùng xấp xỉ nào?",
    "promptEn": "A sample consists of $n$ independent, identically distributed variables with finite positive variance. For large $n$, which approximation does the central limit theorem justify?",
    "choices": [
      "Phân phối chuẩn cho trung bình mẫu",
      "Phân phối đều cho mọi biến",
      "Phân phối nhị thức cho mọi $p$",
      "Phân phối Poisson cho trung bình mẫu"
    ],
    "choicesEn": [
      "A normal distribution for the sample mean",
      "A uniform distribution for every variable",
      "A binomial distribution for every $p$",
      "A Poisson distribution for the sample mean"
    ],
    "answer": 0,
    "hint": "CLT nói về tổng hoặc trung bình của nhiều biến độc lập cùng phân phối.",
    "hintEn": "CLT is about sums or means of many independent identically distributed variables.",
    "steps": [
      "CLT: khi $n$ lớn, phân phối của trung bình mẫu gần chuẩn.",
      "Điều kiện thường dùng: các biến độc lập, cùng phân phối, phương sai hữu hạn.",
      "Do đó xấp xỉ chuẩn áp dụng cho trung bình/tổng mẫu."
    ],
    "stepsEn": [
      "CLT: for large $n$, the sample mean distribution is approximately normal.",
      "Common conditions: independent, identically distributed variables with finite variance.",
      "Thus the normal approximation applies to sample means/sums."
    ]
  }
];
