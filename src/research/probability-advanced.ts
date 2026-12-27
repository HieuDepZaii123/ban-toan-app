import { binom } from "../lib/math.ts";
import type { Study } from "./types.ts";

const R = String.raw;

function isProbability(p: number | undefined): p is number {
  return typeof p === "number" && p >= 0 && p <= 1;
}

/** Compute the moments from the same probability mass function as the chart. */
function moments(n: number, p: number) {
  const masses = Array.from({ length: n + 1 }, (_, k) => binom(n, k, p));
  const mean = masses.reduce((sum, pk, k) => sum + pk * k, 0);
  const variance = masses.reduce((sum, pk, k) => sum + pk * (k - mean) ** 2, 0);
  return { mean, variance };
}

export const probabilityAdvancedStudies: Study[] = [
  {
    id: "pa-r-variance", topic: "distributions",
    title: "Phương sai Bernoulli", titleEn: "Bernoulli variance",
    question: "Nếu X nhận giá trị 1 với xác suất p và 0 với xác suất 1−p, phương sai thay đổi ra sao?",
    questionEn: "If X is 1 with probability p and 0 otherwise, how does its variance change?",
    hint: "Tính trung bình có trọng số của hai bình phương độ lệch so với p.",
    hintEn: "Weight the squared deviations from p by their probabilities.",
    block: "Chọn p từ 0 đến 1.", blockEn: "Choose p between 0 and 1.",
    preset: { p: 0.5 }, controls: ["p"],
    guesses: [
      { id: "square", vi: "$p^2$", en: "$p^2$" },
      { id: "product", vi: "$p(1-p)$", en: "$p(1-p)$" },
      { id: "mean", vi: "$p$", en: "$p$" },
    ],
    answerId: "product",
    columns: [{ key: "p", vi: "$p$", en: "$p$" }, { key: "v", vi: "Phương sai", en: "Variance" }],
    plotX: "p", plotY: "v",
    measure: ({ p }) => isProbability(p) ? { p, v: moments(1, p).variance } : null,
    formula: p => isProbability(p) ? p * (1 - p) : Number.NaN, tol: 1e-9,
    samples: [0, 0.25, 0.5, 0.75, 1].map(p => ({ p })),
    result: "Vì $X^2=X$, phương sai bằng $p-p^2=p(1-p)$.",
    resultEn: "Since $X^2=X$, the variance is $p-p^2=p(1-p)$.",
    follow: "Khi nào phương sai bằng 0?", followEn: "When is the variance zero?",
  },
  {
    id: "pa-r-at-least-one", topic: "distributions",
    title: "Ít nhất một lần thành công", titleEn: "At least one success",
    question: "Trong ba phép thử độc lập cùng xác suất thành công p, xác suất thành công ít nhất một lần là bao nhiêu?",
    questionEn: "In three independent trials with success probability p, what is the probability of at least one success?",
    hint: "Xét biến cố cả ba lần đều thất bại.", hintEn: "Consider three failures in a row.",
    block: "Chọn p từ 0 đến 1.", blockEn: "Choose p between 0 and 1.",
    preset: { p: 0.5 }, controls: ["p"],
    guesses: [
      { id: "all", vi: "$p^3$", en: "$p^3$" },
      { id: "one", vi: "$3p(1-p)^2$", en: "$3p(1-p)^2$" },
      { id: "complement", vi: "$1-(1-p)^3$", en: "$1-(1-p)^3$" },
    ],
    answerId: "complement",
    columns: [{ key: "p", vi: "$p$", en: "$p$" }, { key: "q", vi: "Xác suất", en: "Probability" }],
    plotX: "p", plotY: "q",
    measure: ({ p }) => {
      if (!isProbability(p)) return null;
      return { p, q: binom(3, 1, p) + binom(3, 2, p) + binom(3, 3, p) };
    },
    // Evaluate 1 - (1 - p)^3 without subtracting nearly equal values for small p.
    formula: p => isProbability(p) ? -Math.expm1(3 * Math.log1p(-p)) : Number.NaN, tol: 1e-9,
    samples: [0, 0.25, 0.5, 0.75, 1].map(p => ({ p })),
    result: "Do độc lập, cả ba lần thất bại có xác suất $(1-p)^3$. Xác suất cần tìm là $1-(1-p)^3$.",
    resultEn: "By independence, three failures have probability $(1-p)^3$. The complement has probability $1-(1-p)^3$.",
    follow: "Nếu thử n lần thì sao?", followEn: "What changes for n trials?",
  },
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
    measure: ({ p }) => isProbability(p) ? { p, ex: moments(1, p).mean } : null,
    formula: (p) => isProbability(p) ? p : Number.NaN,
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
    measure: ({ p }) => isProbability(p) ? { p, variance: moments(10, p).variance } : null,
    formula: (p) => isProbability(p) ? 10 * p * (1 - p) : Number.NaN,
    tol: 1e-9,
    samples: [{ p: 0 }, { p: 0.2 }, { p: 0.5 }, { p: 0.8 }, { p: 1 }],
    result: R`Với $X\sim \operatorname{Bin}(n,p)$, $\operatorname{Var}(X)=np(1-p)$. Ở đây $n=10$ nên $\operatorname{Var}(X)=10p(1-p)$.`,
    resultEn: R`For $X\sim \operatorname{Bin}(n,p)$, $\operatorname{Var}(X)=np(1-p)$. Here $n=10$, so $\operatorname{Var}(X)=10p(1-p)$.`,
    follow: R`Phương sai lớn nhất đạt tại $p$ nào?`,
    followEn: R`At which $p$ is the variance largest?`,
  },
];
