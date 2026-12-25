import { num } from "./num.ts";
import type { Study } from "./types.ts";

const R = String.raw;

export const calculusAdvancedStudies: Study[] = [
  {
    id: "ca-r-geom",
    topic: "calculus-advanced",
    title: "Tổng chuỗi hình học",
    titleEn: "Geometric series sum",
    question: R`Cho $S(r)=\sum_{n=0}^{\infty}r^n$ với $|r|<1$. $S(r)$ phụ thuộc $r$ như thế nào?`,
    questionEn: R`Let $S(r)=\sum_{n=0}^{\infty}r^n$ with $|r|<1$. How does $S(r)$ depend on $r$?`,
    hint: R`Kéo $r$, so sánh tổng thực nghiệm với $\dfrac{1}{1-r}$.`,
    hintEn: R`Drag $r$, compare the measured sum with $\dfrac{1}{1-r}$.`,
    block: R`Điều kiện hội tụ là $|r|<1$.`,
    blockEn: R`Convergence requires $|r|<1$.`,
    preset: { r: 0.5 },
    controls: ["r"],
    guesses: [
      { id: "inv", vi: R`$S(r)=\dfrac{1}{1-r}$.`, en: R`$S(r)=\dfrac{1}{1-r}$.` },
      { id: "lin", vi: R`$S(r)=1+r$.`, en: R`$S(r)=1+r$.` },
      { id: "sq", vi: R`$S(r)=\dfrac{1}{1-r^2}$.`, en: R`$S(r)=\dfrac{1}{1-r^2}$.` },
    ],
    answerId: "inv",
    columns: [
      { key: "r", vi: R`$r$`, en: R`$r$` },
      { key: "sum", vi: R`tổng gần đúng`, en: R`approx. sum` },
    ],
    plotX: "r",
    plotY: "sum",
    measure: (params) => {
      const r = num(params, "r");
      if (!(Math.abs(r) < 1)) return null;
      // Cộng đủ nhiều số hạng để phần đuôi |r|^N/(1−|r|) nhỏ hơn dung sai, kể cả khi |r| = 0,9.
      let sum = 0;
      let term = 1;
      for (let i = 0; i < 2000; i += 1) {
        sum += term;
        term *= r;
      }
      return { r, sum };
    },
    formula: (r) => 1 / (1 - r),
    tol: 1e-6,
    samples: [{ r: -0.5 }, { r: -0.25 }, { r: 0 }, { r: 0.25 }, { r: 0.5 }],
    result: R`Với $|r|<1$, tổng riêng hội tụ về $S(r)=\dfrac{1}{1-r}$.`,
    resultEn: R`For $|r|<1$, partial sums converge to $S(r)=\dfrac{1}{1-r}$.`,
    follow: R`Điều gì xảy ra khi $r$ tiến sát $1$ từ bên trái?`,
    followEn: R`What happens as $r$ approaches $1$ from below?`,
  },
  {
    id: "ca-r-partial",
    topic: "calculus-advanced",
    title: "Đạo hàm riêng của hàm bậc hai",
    titleEn: "Partial derivative of a quadratic",
    question: R`Cho $f(x,y)=x^2+ay^2$. Tại điểm $(1,1)$, $\dfrac{\partial f}{\partial y}$ phụ thuộc $a$ thế nào?`,
    questionEn: R`Let $f(x,y)=x^2+ay^2$. At $(1,1)$, how does $\dfrac{\partial f}{\partial y}$ depend on $a$?`,
    hint: R`Tính $\partial f/\partial y$ rồi thay $y=1$.`,
    hintEn: R`Compute $\partial f/\partial y$ then substitute $y=1$.`,
    block: R`Khi đạo hàm theo $y$, coi $x$ là hằng.`,
    blockEn: R`When differentiating in $y$, treat $x$ as constant.`,
    preset: { a: 1 },
    controls: ["a"],
    guesses: [
      { id: "twoa", vi: R`$\dfrac{\partial f}{\partial y}(1,1)=2a$.`, en: R`$\dfrac{\partial f}{\partial y}(1,1)=2a$.` },
      { id: "a", vi: R`$\dfrac{\partial f}{\partial y}(1,1)=a$.`, en: R`$\dfrac{\partial f}{\partial y}(1,1)=a$.` },
      { id: "const", vi: R`$\dfrac{\partial f}{\partial y}(1,1)=2$.`, en: R`$\dfrac{\partial f}{\partial y}(1,1)=2$.` },
    ],
    answerId: "twoa",
    columns: [
      { key: "a", vi: R`$a$`, en: R`$a$` },
      { key: "fy", vi: R`$\partial f/\partial y$ tại $(1,1)$`, en: R`$\partial f/\partial y$ at $(1,1)$` },
    ],
    plotX: "a",
    plotY: "fy",
    measure: (params) => {
      const a = num(params, "a");
      const h = 1e-6;
      const fy = ((1 + a * (1 + h) * (1 + h)) - (1 + a * 1 * 1)) / h;
      return { a, fy };
    },
    formula: (a) => 2 * a,
    tol: 1e-3,
    samples: [{ a: -2 }, { a: -1 }, { a: 0 }, { a: 1 }, { a: 2 }],
    result: R`$\dfrac{\partial f}{\partial y}=2ay$, nên tại $(1,1)$ giá trị là $2a$.`,
    resultEn: R`$\dfrac{\partial f}{\partial y}=2ay$, so at $(1,1)$ the value is $2a$.`,
    follow: R`$\dfrac{\partial f}{\partial x}$ tại $(1,1)$ có phụ thuộc $a$ không?`,
    followEn: R`Does $\dfrac{\partial f}{\partial x}$ at $(1,1)$ depend on $a$?`,
  },
];
