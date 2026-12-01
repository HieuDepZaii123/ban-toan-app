import type { Lesson, Question } from "./types.ts";

const R = String.raw;

export const calculusAdvancedLesson: Lesson = {
  basic: [
    { k: "mo", vi: R`Giải tích nâng cao mở rộng đạo hàm và tích phân sang chuỗi, hàm nhiều biến và tích phân bội.`, en: R`Advanced calculus extends derivatives and integrals to series, multivariable functions and multiple integrals.` },
    { k: "dinh", vi: R`Chuỗi $\sum_{n=1}^{\infty} a_n$ hội tụ khi dãy tổng riêng $S_N=\sum_{n=1}^{N}a_n$ có giới hạn hữu hạn.`, en: R`A series $\sum_{n=1}^{\infty} a_n$ converges when the partial sums $S_N=\sum_{n=1}^{N}a_n$ have a finite limit.` },
    { k: "vd", vi: R`Chuỗi hình học $\sum_{n=0}^{\infty} r^n$ hội tụ khi $|r|<1$ và có tổng $\dfrac{1}{1-r}$.`, en: R`The geometric series $\sum_{n=0}^{\infty} r^n$ converges when $|r|<1$ with sum $\dfrac{1}{1-r}$.` },
  ],
  exam: [
    { k: "dinh", vi: R`Đạo hàm riêng $\dfrac{\partial f}{\partial x}$ lấy đạo hàm theo $x$ khi coi $y$ là hằng. Với tích phân bội, ta có thể lặp tích phân theo từng biến khi điều kiện Fubini thỏa.`, en: R`The partial derivative $\dfrac{\partial f}{\partial x}$ differentiates with respect to $x$ while treating $y$ as constant. For multiple integrals, iterated integration is allowed when Fubini's conditions hold.` },
    { k: "vd", vi: R`Với $f(x,y)=x^2y+3y$, ta có $\dfrac{\partial f}{\partial x}=2xy$ và $\dfrac{\partial f}{\partial y}=x^2+3$.`, en: R`For $f(x,y)=x^2y+3y$, $\dfrac{\partial f}{\partial x}=2xy$ and $\dfrac{\partial f}{\partial y}=x^2+3$.` },
    { k: "loi", vi: R`$a_n\to0$ là điều kiện cần nhưng chưa đủ để chuỗi $\sum a_n$ hội tụ. Ví dụ chuỗi điều hòa $\sum 1/n$ phân kỳ.`, en: R`$a_n\to0$ is necessary but not sufficient for $\sum a_n$ to converge. For example, the harmonic series $\sum 1/n$ diverges.` },
    { k: "kiem", vi: R`Với chuỗi, kiểm tra điều kiện cần $a_n\to0$ trước, rồi dùng tiêu chuẩn phù hợp. Với đạo hàm riêng, đạo hàm lại theo biến kia để kiểm tra tính nhất quán.`, en: R`For series, check the necessary condition $a_n\to0$ first, then apply a suitable test. For partial derivatives, differentiate by the other variable as a consistency check.` },
  ],
};

export const calculusAdvancedQuestions: Question[] = [
  {
    id: "ca-geo-series",
    prompt: R`Tính tổng $\sum_{n=0}^{\infty}\left(\dfrac{1}{3}\right)^n$.`,
    promptEn: R`Compute the sum $\sum_{n=0}^{\infty}\left(\dfrac{1}{3}\right)^n$.`,
    choices: [R`$\dfrac{3}{2}$`, R`$\dfrac{2}{3}$`, R`$3$`, R`$\dfrac{1}{2}$`],
    choicesEn: [R`$\dfrac{3}{2}$`, R`$\dfrac{2}{3}$`, R`$3$`, R`$\dfrac{1}{2}$`],
    answer: 0,
    hint: R`Chuỗi hình học: $\sum_{n=0}^{\infty}r^n=\dfrac{1}{1-r}$ khi $|r|<1$.`,
    hintEn: R`Geometric series: $\sum_{n=0}^{\infty}r^n=\dfrac{1}{1-r}$ when $|r|<1$.`,
    steps: [
      R`Đây là chuỗi hình học với $r=1/3$, $|r|<1$.`,
      R`Áp dụng công thức: $\dfrac{1}{1-1/3}=\dfrac{1}{2/3}$.`,
      R`Kết quả là $\dfrac{3}{2}$.`,
    ],
    stepsEn: [
      R`This is a geometric series with $r=1/3$, $|r|<1$.`,
      R`Apply the formula: $\dfrac{1}{1-1/3}=\dfrac{1}{2/3}$.`,
      R`The result is $\dfrac{3}{2}$.`,
    ],
  },
  {
    id: "ca-partial",
    prompt: R`Cho $f(x,y)=x^2y+3y^2$. Tính $\dfrac{\partial f}{\partial x}$ tại $(1,2)$.`,
    promptEn: R`Let $f(x,y)=x^2y+3y^2$. Compute $\dfrac{\partial f}{\partial x}$ at $(1,2)$.`,
    choices: [R`$4$`, R`$2$`, R`$14$`, R`$7$`],
    choicesEn: [R`$4$`, R`$2$`, R`$14$`, R`$7$`],
    answer: 0,
    hint: R`Khi lấy đạo hàm theo $x$, coi $y$ là hằng.`,
    hintEn: R`When differentiating with respect to $x$, treat $y$ as constant.`,
    steps: [
      R`Đạo hàm theo $x$: $\dfrac{\partial f}{\partial x}=2xy$.`,
      R`Thay $(1,2)$: $2\cdot1\cdot2=4$.`,
      R`Vậy giá trị cần tìm là $4$.`,
    ],
    stepsEn: [
      R`Differentiate with respect to $x$: $\dfrac{\partial f}{\partial x}=2xy$.`,
      R`Substitute $(1,2)$: $2\cdot1\cdot2=4$.`,
      R`The required value is $4$.`,
    ],
  },
  {
    id: "ca-double-integral",
    prompt: R`Tính $\int_0^1\int_0^2 1\,dy\,dx$.`,
    promptEn: R`Compute $\int_0^1\int_0^2 1\,dy\,dx$.`,
    choices: [R`$2$`, R`$1$`, R`$3$`, R`$0$`],
    choicesEn: [R`$2$`, R`$1$`, R`$3$`, R`$0$`],
    answer: 0,
    hint: R`Tích phân trong theo $y$ trước, rồi tích phân ngoài theo $x$.`,
    hintEn: R`Integrate with respect to $y$ first, then with respect to $x$.`,
    steps: [
      R`Tích phân trong: $\int_0^2 1\,dy = 2$.`,
      R`Tích phân ngoài: $\int_0^1 2\,dx = 2$.`,
      R`Đây cũng là diện tích hình chữ nhật $1\times2$.`,
    ],
    stepsEn: [
      R`Inner integral: $\int_0^2 1\,dy = 2$.`,
      R`Outer integral: $\int_0^1 2\,dx = 2$.`,
      R`This is also the area of a $1\times2$ rectangle.`,
    ],
  },
  {
    id: "ca-convergence",
    prompt: R`Chuỗi $\sum_{n=1}^{\infty}\dfrac{1}{n^2}$ hội tụ hay phân kỳ?`,
    promptEn: R`Does the series $\sum_{n=1}^{\infty}\dfrac{1}{n^2}$ converge or diverge?`,
    choices: [R`Hội tụ`, R`Phân kỳ`, R`Chỉ hội tụ khi $n$ chẵn`, R`Chưa đủ thông tin`],
    choicesEn: [R`Converges`, R`Diverges`, R`Converges only for even $n$`, R`Not enough information`],
    answer: 0,
    hint: R`Đây là chuỗi p với $p=2>1$.`,
    hintEn: R`This is a p-series with $p=2>1$.`,
    steps: [
      R`Nhận ra dạng chuỗi p: $\sum 1/n^p$.`,
      R`Với $p=2>1$, chuỗi p hội tụ.`,
      R`Vậy $\sum_{n=1}^{\infty}1/n^2$ hội tụ.`,
    ],
    stepsEn: [
      R`Recognize the p-series form: $\sum 1/n^p$.`,
      R`For $p=2>1$, a p-series converges.`,
      R`Therefore $\sum_{n=1}^{\infty}1/n^2$ converges.`,
    ],
  },
  {
    id: "ca-gradient",
    prompt: R`Cho $f(x,y)=x^2+y^2$. Gradient $\nabla f$ tại $(1,2)$ là gì?`,
    promptEn: R`Let $f(x,y)=x^2+y^2$. What is the gradient $\nabla f$ at $(1,2)$?`,
    choices: [R`$(2,4)$`, R`$(1,2)$`, R`$(2,2)$`, R`$(4,2)$`],
    choicesEn: [R`$(2,4)$`, R`$(1,2)$`, R`$(2,2)$`, R`$(4,2)$`],
    answer: 0,
    hint: R`$\nabla f = (\partial f/\partial x, \partial f/\partial y)$.`,
    hintEn: R`$\nabla f = (\partial f/\partial x, \partial f/\partial y)$.`,
    steps: [
      R`Tính đạo hàm riêng: $\dfrac{\partial f}{\partial x}=2x$, $\dfrac{\partial f}{\partial y}=2y$.`,
      R`Tại $(1,2)$: $(2\cdot1,2\cdot2)=(2,4)$.`,
      R`Gradient chỉ hướng tăng nhanh nhất của $f$.`,
    ],
    stepsEn: [
      R`Compute partials: $\dfrac{\partial f}{\partial x}=2x$, $\dfrac{\partial f}{\partial y}=2y$.`,
      R`At $(1,2)$: $(2\cdot1,2\cdot2)=(2,4)$.`,
      R`The gradient points in the direction of steepest increase of $f$.`,
    ],
  },
];
