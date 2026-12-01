import { num } from "./num.ts";
import type { Study } from "./types.ts";

const R = String.raw;

function combination(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  let result = 1;
  for (let i = 1; i <= k; i += 1) result = (result * (n - k + i)) / i;
  return result;
}

export const probabilityAdvancedStudies: Study[] = [
  {
    id: "pa-r-bernoulli",
    topic: "probability-advanced",
    title: "Kỳ vọng Bernoulli",
    titleEn: "Bernoulli expectation",
    question: R`Cho $X\sim \operatorname{Bernoulli}(p)$, tức $P(X=1)=p$, $P(X=0)=1-p$. Kỳ vọng $E[X]$ là gì?`,
    questionEn: R`Let $X\sim \operatorname{Bernoulli}(p)$, i.e. $P(X=1)=p$, $P(X=0)=1-p$. What is $E[X]$?`,
    hint: R`Kéo $p$, tính $E[X]=0\cdot(1-p)+1\cdot p$.`,
    hintEn: R`Drag $p$, compute $E[X]=0\cdot(1-p)+1\cdot p$.`,
    block: R`Cần $0\le p\le 1$.`,
    blockEn: R`Need $0\le p\le 1$.`,
    preset: { p: 0.5 },
    controls: ["p"],
    guesses: [
      { id: "p", vi: R`$E[X]=p$.`, en: R`$E[X]=p$.` },
      { id: "one-minus", vi: R`$E[X]=1-p$.`, en: R`$E[X]=1-p$.` },
      { id: "half", vi: R`$E[X]=1/2$ với mọi $p$.`, en: R`$E[X]=1/2$ for every $p$.` },
    ],
    answerId: "p",
    columns: [
      { key: "p", vi: R`$p$`, en: R`$p$` },
      { key: "ex", vi: R`$E[X]$`, en: R`$E[X]$` },
    ],
    plotX: "p",
    plotY: "ex",
    measure: (params) => {
      const p = num(params, "p");
      if (!(p >= 0 && p <= 1)) return null;
      // Kỳ vọng tính từ bảng phân phối: cộng giá trị nhân xác suất.
      const table: [number, number][] = [[0, 1 - p], [1, p]];
      return { p, ex: table.reduce((sum, [value, chance]) => sum + value * chance, 0) };
    },
    formula: (p) => p,
    tol: 1e-9,
    samples: [{ p: 0 }, { p: 0.25 }, { p: 0.5 }, { p: 0.75 }, { p: 1 }],
    result: R`$E[X]=0\cdot(1-p)+1\cdot p=p$.`,
    resultEn: R`$E[X]=0\cdot(1-p)+1\cdot p=p$.`,
    follow: R`Phương sai của Bernoulli là gì?`,
    followEn: R`What is the variance of a Bernoulli variable?`,
  },
  {
    id: "pa-r-binomial",
    topic: "probability-advanced",
    title: "Phương sai nhị thức",
    titleEn: "Binomial variance",
    question: R`Cho $X\sim \operatorname{Bin}(10,p)$. Phương sai $\operatorname{Var}(X)$ phụ thuộc $p$ thế nào?`,
    questionEn: R`Let $X\sim \operatorname{Bin}(10,p)$. How does $\operatorname{Var}(X)$ depend on $p$?`,
    hint: R`Kéo $p$, tính phương sai từ phân phối nhị thức và so với $10p(1-p)$.`,
    hintEn: R`Drag $p$, compute variance from the binomial distribution and compare with $10p(1-p)$.`,
    block: R`Cần $0\le p\le 1$.`,
    blockEn: R`Need $0\le p\le 1$.`,
    preset: { p: 0.5 },
    controls: ["p"],
    guesses: [
      { id: "npq", vi: R`$\operatorname{Var}(X)=10p(1-p)$.`, en: R`$\operatorname{Var}(X)=10p(1-p)$.` },
      { id: "np", vi: R`$\operatorname{Var}(X)=10p$.`, en: R`$\operatorname{Var}(X)=10p$.` },
      { id: "const", vi: R`$\operatorname{Var}(X)=2{,}5$ với mọi $p$.`, en: R`$\operatorname{Var}(X)=2.5$ for every $p$.` },
    ],
    answerId: "npq",
    columns: [
      { key: "p", vi: R`$p$`, en: R`$p$` },
      { key: "variance", vi: R`$\operatorname{Var}(X)$`, en: R`$\operatorname{Var}(X)$` },
    ],
    plotX: "p",
    plotY: "variance",
    measure: (params) => {
      const p = num(params, "p");
      const n = 10;
      let ex = 0;
      let ex2 = 0;
      for (let k = 0; k <= n; k += 1) {
        const pk = combination(n, k) * (p ** k) * ((1 - p) ** (n - k));
        ex += k * pk;
        ex2 += k * k * pk;
      }
      return { p, variance: ex2 - ex * ex };
    },
    formula: (p) => 10 * p * (1 - p),
    tol: 1e-9,
    samples: [{ p: 0 }, { p: 0.2 }, { p: 0.5 }, { p: 0.8 }, { p: 1 }],
    result: R`Với $X\sim \operatorname{Bin}(n,p)$, $\operatorname{Var}(X)=np(1-p)$. Ở đây $n=10$ nên $\operatorname{Var}(X)=10p(1-p)$.`,
    resultEn: R`For $X\sim \operatorname{Bin}(n,p)$, $\operatorname{Var}(X)=np(1-p)$. Here $n=10$, so $\operatorname{Var}(X)=10p(1-p)$.`,
    follow: R`Phương sai lớn nhất đạt tại $p$ nào?`,
    followEn: R`At which $p$ is the variance largest?`,
  },
];
