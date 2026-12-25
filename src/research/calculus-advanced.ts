import { geomInfinite } from "../lib/math.ts";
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
    hint: R`Kéo $r$ từ âm sang dương. So sánh tổng 20 số hạng đầu với giới hạn được ghi vào bảng.`,
    hintEn: R`Drag $r$ from negative to positive. Compare the sum of the first 20 terms with the limit recorded in the table.`,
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
      { key: "sum", vi: R`tổng chuỗi $S(r)$`, en: R`series sum $S(r)$` },
    ],
    plotX: "r",
    plotY: "sum",
    measure: ({ r }) => {
      if (typeof r !== "number") return null;
      const sum = geomInfinite(1, r);
      return sum === null ? null : { r, sum };
    },
    formula: (r) => geomInfinite(1, r) ?? Number.NaN,
    tol: 1e-6,
    samples: [{ r: -0.5 }, { r: -0.25 }, { r: 0 }, { r: 0.25 }, { r: 0.5 }],
    result: R`Lấy tổng $S_n=1+r+\dots+r^{n-1}$ trừ đi $rS_n$ thì $(1-r)S_n=1-r^n$. Khi $|r|<1$, $r^n$ tiến về $0$ nên $S(r)=\dfrac{1}{1-r}$.`,
    resultEn: R`Subtract $rS_n$ from $S_n=1+r+\dots+r^{n-1}$ to get $(1-r)S_n=1-r^n$. For $|r|<1$, $r^n$ tends to $0$, so $S(r)=\dfrac{1}{1-r}$.`,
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
    block: R`Chọn hệ số $a$ hữu hạn.`,
    blockEn: R`Choose a finite coefficient $a$.`,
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
    measure: ({ a }) => {
      if (a === undefined || !Number.isFinite(a)) return null;
      const h = 1e-4;
      const f = (y: number) => 1 + a * y ** 2;
      const fy = (f(1 + h) - f(1 - h)) / (2 * h);
      return { a, fy };
    },
    formula: (a) => 2 * a,
    tol: 1e-9,
    samples: [{ a: -2 }, { a: -1 }, { a: 0 }, { a: 1 }, { a: 2 }],
    result: R`$\dfrac{\partial f}{\partial y}=2ay$, nên tại $(1,1)$ giá trị là $2a$.`,
    resultEn: R`$\dfrac{\partial f}{\partial y}=2ay$, so at $(1,1)$ the value is $2a$.`,
    follow: R`$\dfrac{\partial f}{\partial x}$ tại $(1,1)$ có phụ thuộc $a$ không?`,
    followEn: R`Does $\dfrac{\partial f}{\partial x}$ at $(1,1)$ depend on $a$?`,
  },
];
