import type { Lesson, Question } from "./types.ts";

const R = String.raw;

export const probabilityAdvancedLesson: Lesson = {
  basic: [
    { k: "mo", vi: R`Xác suất nâng cao mô hình hóa đại lượng ngẫu nhiên bằng biến ngẫu nhiên và phân phối.`, en: R`Advanced probability models random quantities with random variables and distributions.` },
    { k: "dinh", vi: R`Với biến ngẫu nhiên rời rạc $X$, kỳ vọng là $E[X]=\sum_x x\,P(X=x)$ và phương sai là $\operatorname{Var}(X)=E[X^2]-(E[X])^2$.`, en: R`For a discrete random variable $X$, expectation is $E[X]=\sum_x x\,P(X=x)$ and variance is $\operatorname{Var}(X)=E[X^2]-(E[X])^2$.` },
    { k: "vd", vi: R`Xúc xắc đều: $E[X]=\dfrac{1+2+3+4+5+6}{6}=3{,}5$.`, en: R`Fair die: $E[X]=\dfrac{1+2+3+4+5+6}{6}=3.5$.` },
  ],
  exam: [
    { k: "dinh", vi: R`Phân phối chuẩn $N(\mu,\sigma^2)$ có mật độ $f(x)=\dfrac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\dfrac{(x-\mu)^2}{2\sigma^2}\right)$. Định lý giới hạn trung tâm cho phép xấp xỉ tổng mẫu lớn bởi phân phối chuẩn.`, en: R`The normal distribution $N(\mu,\sigma^2)$ has density $f(x)=\dfrac{1}{\sigma\sqrt{2\pi}}\exp\!\left(-\dfrac{(x-\mu)^2}{2\sigma^2}\right)$. The Central Limit Theorem allows approximating large-sample sums by a normal distribution.` },
    { k: "vd", vi: R`Nếu $X\sim N(0,1)$ thì $P(-1\le X\le 1)\approx 0{,}6827$.`, en: R`If $X\sim N(0,1)$ then $P(-1\le X\le 1)\approx 0.6827$.` },
    { k: "loi", vi: R`Kỳ vọng không phải giá trị có khả năng xảy ra nhất. Với xúc xắc đều, $E[X]=3{,}5$ nhưng xúc xắc không thể ra $3{,}5$.`, en: R`Expectation is not the most likely value. For a fair die, $E[X]=3.5$, but the die cannot land on $3.5$.` },
    { k: "kiem", vi: R`Kiểm tra phân phối: tổng xác suất bằng $1$ (rời rạc) hoặc tích phân mật độ bằng $1$ (liên tục).`, en: R`Check a distribution: probabilities sum to $1$ (discrete) or density integrates to $1$ (continuous).` },
  ],
};

export const probabilityAdvancedQuestions: Question[] = [
  {
    id: "pa-expectation",
    prompt: R`Biến ngẫu nhiên $X$ nhận giá trị $0,1,2$ với xác suất $0{,}2;0{,}5;0{,}3$. Tính $E[X]$.`,
    promptEn: R`Random variable $X$ takes values $0,1,2$ with probabilities $0.2,0.5,0.3$. Compute $E[X]$.`,
    choices: [R`$1{,}1$`, R`$1{,}0$`, R`$0{,}8$`, R`$1{,}2$`],
    choicesEn: [R`$1.1$`, R`$1.0$`, R`$0.8$`, R`$1.2$`],
    answer: 0,
    hint: R`$E[X]=\sum xP(X=x)$.`,
    hintEn: R`$E[X]=\sum xP(X=x)$.`,
    steps: [
      R`Tính từng số hạng: $0\cdot0{,}2+1\cdot0{,}5+2\cdot0{,}3$.`,
      R`Cộng: $0+0{,}5+0{,}6=1{,}1$.`,
      R`Vậy kỳ vọng là $1{,}1$.`,
    ],
    stepsEn: [
      R`Compute terms: $0\cdot0.2+1\cdot0.5+2\cdot0.3$.`,
      R`Add: $0+0.5+0.6=1.1$.`,
      R`Thus the expectation is $1.1$.`,
    ],
  },
  {
    id: "pa-variance",
    prompt: R`Cho $E[X]=1{,}1$ và $E[X^2]=1{,}7$. Tính $\operatorname{Var}(X)$.`,
    promptEn: R`Given $E[X]=1.1$ and $E[X^2]=1.7$, compute $\operatorname{Var}(X)$.`,
    choices: [R`$0{,}49$`, R`$0{,}6$`, R`$1{,}21$`, R`$0{,}11$`],
    choicesEn: [R`$0.49$`, R`$0.6$`, R`$1.21$`, R`$0.11$`],
    answer: 0,
    hint: R`$\operatorname{Var}(X)=E[X^2]-(E[X])^2$.`,
    hintEn: R`$\operatorname{Var}(X)=E[X^2]-(E[X])^2$.`,
    steps: [
      R`Dùng $E[X]=1{,}1$, nên $(E[X])^2=1{,}21$.`,
      R`Thay vào công thức: $\operatorname{Var}(X)=1{,}7-1{,}21=0{,}49$.`,
      R`Phương sai không âm, phù hợp.`,
    ],
    stepsEn: [
      R`Use $E[X]=1.1$, so $(E[X])^2=1.21$.`,
      R`Substitute: $\operatorname{Var}(X)=1.7-1.21=0.49$.`,
      R`Variance is nonnegative, as expected.`,
    ],
  },
  {
    id: "pa-binomial",
    prompt: R`Nếu $X\sim \operatorname{Bin}(4,0{,}5)$, xác suất $P(X=2)$ là bao nhiêu?`,
    promptEn: R`If $X\sim \operatorname{Bin}(4,0.5)$, what is $P(X=2)$?`,
    choices: [R`$\dfrac{3}{8}$`, R`$\dfrac{1}{4}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{1}{16}$`],
    choicesEn: [R`$\dfrac{3}{8}$`, R`$\dfrac{1}{4}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{1}{16}$`],
    answer: 0,
    hint: R`$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$.`,
    hintEn: R`$P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}$.`,
    steps: [
      R`Tính $\binom{4}{2}=6$.`,
      R`Tính xác suất: $6\cdot(0{,}5)^2\cdot(0{,}5)^2=6\cdot(0{,}5)^4=6/16$.`,
      R`Rút gọn: $6/16=3/8$.`,
    ],
    stepsEn: [
      R`Compute $\binom{4}{2}=6$.`,
      R`Compute probability: $6\cdot(0.5)^2\cdot(0.5)^2=6\cdot(0.5)^4=6/16$.`,
      R`Simplify: $6/16=3/8$.`,
    ],
  },
  {
    id: "pa-normal",
    prompt: R`Với $X\sim N(10,4)$, giá trị chuẩn hóa $Z$ của $x=14$ là bao nhiêu? ($\sigma=2$)`,
    promptEn: R`For $X\sim N(10,4)$, what is the standardized value $Z$ of $x=14$? ($\sigma=2$)`,
    choices: [R`$2$`, R`$1$`, R`$4$`, R`$0{,}5$`],
    choicesEn: [R`$2$`, R`$1$`, R`$4$`, R`$0.5$`],
    answer: 0,
    hint: R`$Z=\dfrac{x-\mu}{\sigma}$.`,
    hintEn: R`$Z=\dfrac{x-\mu}{\sigma}$.`,
    steps: [
      R`Xác định $\mu=10$, $\sigma=2$, $x=14$.`,
      R`Tính $Z=\dfrac{14-10}{2}=\dfrac{4}{2}=2$.`,
      R`Giá trị $14$ cách trung bình 2 độ lệch chuẩn.`,
    ],
    stepsEn: [
      R`Identify $\mu=10$, $\sigma=2$, $x=14$.`,
      R`Compute $Z=\dfrac{14-10}{2}=\dfrac{4}{2}=2$.`,
      R`The value $14$ is 2 standard deviations above the mean.`,
    ],
  },
  {
    id: "pa-clt",
    prompt: R`Một mẫu gồm $n$ biến độc lập, cùng phân phối, có phương sai hữu hạn và dương. Khi $n$ lớn, định lý giới hạn trung tâm cho phép dùng xấp xỉ nào?`,
    promptEn: R`A sample consists of $n$ independent, identically distributed variables with finite positive variance. For large $n$, which approximation does the central limit theorem justify?`,
    choices: [R`Phân phối chuẩn cho trung bình mẫu`, R`Phân phối đều cho mọi biến`, R`Phân phối nhị thức cho mọi $p$`, R`Phân phối Poisson cho trung bình mẫu`],
    choicesEn: [R`A normal distribution for the sample mean`, R`A uniform distribution for every variable`, R`A binomial distribution for every $p$`, R`A Poisson distribution for the sample mean`],
    answer: 0,
    hint: R`CLT nói về tổng hoặc trung bình của nhiều biến độc lập cùng phân phối.`,
    hintEn: R`CLT is about sums or means of many independent identically distributed variables.`,
    steps: [
      R`CLT: khi $n$ lớn, phân phối của trung bình mẫu gần chuẩn.`,
      R`Điều kiện thường dùng: các biến độc lập, cùng phân phối, phương sai hữu hạn.`,
      R`Do đó xấp xỉ chuẩn áp dụng cho trung bình/tổng mẫu.`,
    ],
    stepsEn: [
      R`CLT: for large $n$, the sample mean distribution is approximately normal.`,
      R`Common conditions: independent, identically distributed variables with finite variance.`,
      R`Thus the normal approximation applies to sample means/sums.`,
    ],
  },
];
