// Generated from content-rust/src/library. Run npm run content:generate.
import type { Lesson, Question } from "./types.ts";

export const calculusAdvancedLesson: Lesson = {
  "basic": [
    {
      "k": "mo",
      "vi": "Giải tích nâng cao mở rộng đạo hàm và tích phân sang chuỗi, hàm nhiều biến và tích phân bội.",
      "en": "Advanced calculus extends derivatives and integrals to series, multivariable functions and multiple integrals."
    },
    {
      "k": "dinh",
      "vi": "Chuỗi $\\sum_{n=1}^{\\infty} a_n$ hội tụ khi dãy tổng riêng $S_N=\\sum_{n=1}^{N}a_n$ có giới hạn hữu hạn.",
      "en": "A series $\\sum_{n=1}^{\\infty} a_n$ converges when the partial sums $S_N=\\sum_{n=1}^{N}a_n$ have a finite limit."
    },
    {
      "k": "vd",
      "vi": "Chuỗi hình học $\\sum_{n=0}^{\\infty} r^n$ hội tụ khi $|r|<1$ và có tổng $\\dfrac{1}{1-r}$.",
      "en": "The geometric series $\\sum_{n=0}^{\\infty} r^n$ converges when $|r|<1$ with sum $\\dfrac{1}{1-r}$."
    }
  ],
  "exam": [
    {
      "k": "dinh",
      "vi": "Đạo hàm riêng $\\dfrac{\\partial f}{\\partial x}$ lấy đạo hàm theo $x$ khi coi $y$ là hằng. Với tích phân bội, ta có thể lặp tích phân theo từng biến khi điều kiện Fubini thỏa.",
      "en": "The partial derivative $\\dfrac{\\partial f}{\\partial x}$ differentiates with respect to $x$ while treating $y$ as constant. For multiple integrals, iterated integration is allowed when Fubini's conditions hold."
    },
    {
      "k": "vd",
      "vi": "Với $f(x,y)=x^2y+3y$, ta có $\\dfrac{\\partial f}{\\partial x}=2xy$ và $\\dfrac{\\partial f}{\\partial y}=x^2+3$.",
      "en": "For $f(x,y)=x^2y+3y$, $\\dfrac{\\partial f}{\\partial x}=2xy$ and $\\dfrac{\\partial f}{\\partial y}=x^2+3$."
    },
    {
      "k": "loi",
      "vi": "$a_n\\to0$ là điều kiện cần nhưng chưa đủ để chuỗi $\\sum a_n$ hội tụ. Ví dụ chuỗi điều hòa $\\sum 1/n$ phân kỳ.",
      "en": "$a_n\\to0$ is necessary but not sufficient for $\\sum a_n$ to converge. For example, the harmonic series $\\sum 1/n$ diverges."
    },
    {
      "k": "kiem",
      "vi": "Với chuỗi, kiểm tra điều kiện cần $a_n\\to0$ trước, rồi dùng tiêu chuẩn phù hợp. Với đạo hàm riêng, đạo hàm lại theo biến kia để kiểm tra tính nhất quán.",
      "en": "For series, check the necessary condition $a_n\\to0$ first, then apply a suitable test. For partial derivatives, differentiate by the other variable as a consistency check."
    }
  ]
};

export const calculusAdvancedQuestions: Question[] = [
  {
    "id": "ca-geo-series",
    "prompt": "Tính tổng $\\sum_{n=0}^{\\infty}\\left(\\dfrac{1}{3}\\right)^n$.",
    "promptEn": "Compute the sum $\\sum_{n=0}^{\\infty}\\left(\\dfrac{1}{3}\\right)^n$.",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{2}{3}$",
      "$3$",
      "$\\dfrac{1}{2}$"
    ],
    "choicesEn": [
      "$\\dfrac{3}{2}$",
      "$\\dfrac{2}{3}$",
      "$3$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "hint": "Chuỗi hình học: $\\sum_{n=0}^{\\infty}r^n=\\dfrac{1}{1-r}$ khi $|r|<1$.",
    "hintEn": "Geometric series: $\\sum_{n=0}^{\\infty}r^n=\\dfrac{1}{1-r}$ when $|r|<1$.",
    "steps": [
      "Đây là chuỗi hình học với $r=1/3$, $|r|<1$.",
      "Áp dụng công thức: $\\dfrac{1}{1-1/3}=\\dfrac{1}{2/3}$.",
      "Kết quả là $\\dfrac{3}{2}$."
    ],
    "stepsEn": [
      "This is a geometric series with $r=1/3$, $|r|<1$.",
      "Apply the formula: $\\dfrac{1}{1-1/3}=\\dfrac{1}{2/3}$.",
      "The result is $\\dfrac{3}{2}$."
    ]
  },
  {
    "id": "ca-partial",
    "prompt": "Cho $f(x,y)=x^2y+3y^2$. Tính $\\dfrac{\\partial f}{\\partial x}$ tại $(1,2)$.",
    "promptEn": "Let $f(x,y)=x^2y+3y^2$. Compute $\\dfrac{\\partial f}{\\partial x}$ at $(1,2)$.",
    "choices": [
      "$4$",
      "$2$",
      "$14$",
      "$7$"
    ],
    "choicesEn": [
      "$4$",
      "$2$",
      "$14$",
      "$7$"
    ],
    "answer": 0,
    "hint": "Khi lấy đạo hàm theo $x$, coi $y$ là hằng.",
    "hintEn": "When differentiating with respect to $x$, treat $y$ as constant.",
    "steps": [
      "Đạo hàm theo $x$: $\\dfrac{\\partial f}{\\partial x}=2xy$.",
      "Thay $(1,2)$: $2\\cdot1\\cdot2=4$.",
      "Vậy giá trị cần tìm là $4$."
    ],
    "stepsEn": [
      "Differentiate with respect to $x$: $\\dfrac{\\partial f}{\\partial x}=2xy$.",
      "Substitute $(1,2)$: $2\\cdot1\\cdot2=4$.",
      "The required value is $4$."
    ]
  },
  {
    "id": "ca-double-integral",
    "prompt": "Tính $\\int_0^1\\int_0^2 1\\,dy\\,dx$.",
    "promptEn": "Compute $\\int_0^1\\int_0^2 1\\,dy\\,dx$.",
    "choices": [
      "$2$",
      "$1$",
      "$3$",
      "$0$"
    ],
    "choicesEn": [
      "$2$",
      "$1$",
      "$3$",
      "$0$"
    ],
    "answer": 0,
    "hint": "Tích phân trong theo $y$ trước, rồi tích phân ngoài theo $x$.",
    "hintEn": "Integrate with respect to $y$ first, then with respect to $x$.",
    "steps": [
      "Tích phân trong: $\\int_0^2 1\\,dy = 2$.",
      "Tích phân ngoài: $\\int_0^1 2\\,dx = 2$.",
      "Đây cũng là diện tích hình chữ nhật $1\\times2$."
    ],
    "stepsEn": [
      "Inner integral: $\\int_0^2 1\\,dy = 2$.",
      "Outer integral: $\\int_0^1 2\\,dx = 2$.",
      "This is also the area of a $1\\times2$ rectangle."
    ]
  },
  {
    "id": "ca-convergence",
    "prompt": "Chuỗi $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^2}$ hội tụ hay phân kỳ?",
    "promptEn": "Does the series $\\sum_{n=1}^{\\infty}\\dfrac{1}{n^2}$ converge or diverge?",
    "choices": [
      "Hội tụ",
      "Phân kỳ",
      "Chỉ hội tụ khi $n$ chẵn",
      "Chưa đủ thông tin"
    ],
    "choicesEn": [
      "Converges",
      "Diverges",
      "Converges only for even $n$",
      "Not enough information"
    ],
    "answer": 0,
    "hint": "Đây là chuỗi p với $p=2>1$.",
    "hintEn": "This is a p-series with $p=2>1$.",
    "steps": [
      "Nhận ra dạng chuỗi p: $\\sum 1/n^p$.",
      "Với $p=2>1$, chuỗi p hội tụ.",
      "Vậy $\\sum_{n=1}^{\\infty}1/n^2$ hội tụ."
    ],
    "stepsEn": [
      "Recognize the p-series form: $\\sum 1/n^p$.",
      "For $p=2>1$, a p-series converges.",
      "Therefore $\\sum_{n=1}^{\\infty}1/n^2$ converges."
    ]
  },
  {
    "id": "ca-gradient",
    "prompt": "Cho $f(x,y)=x^2+y^2$. Gradient $\\nabla f$ tại $(1,2)$ là gì?",
    "promptEn": "Let $f(x,y)=x^2+y^2$. What is the gradient $\\nabla f$ at $(1,2)$?",
    "choices": [
      "$(2,4)$",
      "$(1,2)$",
      "$(2,2)$",
      "$(4,2)$"
    ],
    "choicesEn": [
      "$(2,4)$",
      "$(1,2)$",
      "$(2,2)$",
      "$(4,2)$"
    ],
    "answer": 0,
    "hint": "$\\nabla f = (\\partial f/\\partial x, \\partial f/\\partial y)$.",
    "hintEn": "$\\nabla f = (\\partial f/\\partial x, \\partial f/\\partial y)$.",
    "steps": [
      "Tính đạo hàm riêng: $\\dfrac{\\partial f}{\\partial x}=2x$, $\\dfrac{\\partial f}{\\partial y}=2y$.",
      "Tại $(1,2)$: $(2\\cdot1,2\\cdot2)=(2,4)$.",
      "Gradient chỉ hướng tăng nhanh nhất của $f$."
    ],
    "stepsEn": [
      "Compute partials: $\\dfrac{\\partial f}{\\partial x}=2x$, $\\dfrac{\\partial f}{\\partial y}=2y$.",
      "At $(1,2)$: $(2\\cdot1,2\\cdot2)=(2,4)$.",
      "The gradient points in the direction of steepest increase of $f$."
    ]
  }
];
