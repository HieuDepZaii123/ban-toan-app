import type { Lesson, Question } from "./types.ts";

const R = String.raw;

export const linearAlgebraLesson: Lesson = {
  basic: [
    { k: "mo", vi: R`Đại số tuyến tính nghiên cứu vectơ, ma trận và các ánh xạ tuyến tính giữa các không gian.`, en: R`Linear algebra studies vectors, matrices and linear maps between spaces.` },
    { k: "dinh", vi: R`Ma trận $A\in\mathbb{R}^{m\times n}$ biểu diễn một ánh xạ tuyến tính. Định thức $\det(A)$ của ma trận vuông cho biết $A$ có khả nghịch hay không.`, en: R`A matrix $A\in\mathbb{R}^{m\times n}$ represents a linear map. The determinant $\det(A)$ of a square matrix tells whether $A$ is invertible.` },
    { k: "vd", vi: R`Với $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $\det(A)=1\cdot4-2\cdot3=-2\neq0$ nên $A$ khả nghịch.`, en: R`For $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$, $\det(A)=1\cdot4-2\cdot3=-2\neq0$, so $A$ is invertible.` },
  ],
  exam: [
    { k: "dinh", vi: R`Hệ $Ax=b$ có nghiệm duy nhất khi $\det(A)\neq0$; vô nghiệm hoặc vô số nghiệm khi $\det(A)=0$ tùy hạng của ma trận bổ sung.`, en: R`The system $Ax=b$ has a unique solution when $\det(A)\neq0$; it has no or infinitely many solutions when $\det(A)=0$, depending on the augmented rank.` },
    { k: "vd", vi: R`Giải hệ $\begin{cases}x+y=3\\2x-y=0\end{cases}$. Cộng hai phương trình được $3x=3$, suy ra $x=1,y=2$.`, en: R`Solve $\begin{cases}x+y=3\\2x-y=0\end{cases}$. Adding gives $3x=3$, so $x=1,y=2$.` },
    { k: "loi", vi: R`$\det(A)=0$ không có nghĩa hệ vô nghiệm. Cần so hạng của $A$ và ma trận bổ sung $[A|b]$.`, en: R`$\det(A)=0$ does not mean no solution. Compare the ranks of $A$ and the augmented matrix $[A|b]$.` },
    { k: "kiem", vi: R`Thay nghiệm vào mọi phương trình gốc để kiểm tra.`, en: R`Substitute the solution into every original equation to verify.` },
  ],
};

export const linearAlgebraQuestions: Question[] = [
  {
    id: "la-det-2x2",
    prompt: R`Tính định thức của $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$.`,
    promptEn: R`Compute the determinant of $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$.`,
    choices: [R`$1$`, R`$-1$`, R`$11$`, R`$0$`],
    choicesEn: [R`$1$`, R`$-1$`, R`$11$`, R`$0$`],
    answer: 0,
    hint: R`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.`,
    hintEn: R`$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$.`,
    steps: [
      R`Áp dụng công thức: $\det(A)=2\cdot3-1\cdot5$.`,
      R`Tính: $6-5=1$.`,
      R`Vì $\det(A)\neq0$, ma trận $A$ khả nghịch.`,
    ],
    stepsEn: [
      R`Apply the formula: $\det(A)=2\cdot3-1\cdot5$.`,
      R`Compute: $6-5=1$.`,
      R`Since $\det(A)\neq0$, matrix $A$ is invertible.`,
    ],
  },
  {
    id: "la-system-unique",
    prompt: R`Hệ $\begin{cases}x+y=4\\x-y=2\end{cases}$ có nghiệm là gì?`,
    promptEn: R`What is the solution of $\begin{cases}x+y=4\\x-y=2\end{cases}$?`,
    choices: [R`$(3;1)$`, R`$(1;3)$`, R`$(2;2)$`, R`$(4;0)$`],
    choicesEn: [R`$(3,1)$`, R`$(1,3)$`, R`$(2,2)$`, R`$(4,0)$`],
    answer: 0,
    hint: R`Cộng hai phương trình để khử $y$.`,
    hintEn: R`Add the two equations to eliminate $y$.`,
    steps: [
      R`Cộng: $(x+y)+(x-y)=4+2$, suy ra $2x=6$, $x=3$.`,
      R`Thay vào $x+y=4$: $3+y=4$, suy ra $y=1$.`,
      R`Kiểm tra: $3-1=2$, đúng phương trình thứ hai.`,
    ],
    stepsEn: [
      R`Add: $(x+y)+(x-y)=4+2$, so $2x=6$, $x=3$.`,
      R`Substitute into $x+y=4$: $3+y=4$, so $y=1$.`,
      R`Check: $3-1=2$, which matches the second equation.`,
    ],
  },
  {
    id: "la-matrix-mul",
    prompt: R`Cho $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ và $B=\begin{pmatrix}2&0\\1&3\end{pmatrix}$. Phần tử hàng 1, cột 1 của $AB$ là gì?`,
    promptEn: R`Let $A=\begin{pmatrix}1&2\\0&1\end{pmatrix}$ and $B=\begin{pmatrix}2&0\\1&3\end{pmatrix}$. What is entry $(1,1)$ of $AB$?`,
    choices: [R`$4$`, R`$2$`, R`$6$`, R`$0$`],
    choicesEn: [R`$4$`, R`$2$`, R`$6$`, R`$0$`],
    answer: 0,
    hint: R`Phần tử $(1,1)$ là tích vô hướng hàng 1 của $A$ với cột 1 của $B$.`,
    hintEn: R`Entry $(1,1)$ is the dot product of row 1 of $A$ with column 1 of $B$.`,
    steps: [
      R`Hàng 1 của $A$ là $(1,2)$, cột 1 của $B$ là $(2,1)^T$.`,
      R`Tính: $1\cdot2+2\cdot1=4$.`,
      R`Vậy phần tử hàng 1, cột 1 của $AB$ là $4$.`,
    ],
    stepsEn: [
      R`Row 1 of $A$ is $(1,2)$, column 1 of $B$ is $(2,1)^T$.`,
      R`Compute: $1\cdot2+2\cdot1=4$.`,
      R`Thus entry $(1,1)$ of $AB$ is $4$.`,
    ],
  },
  {
    id: "la-independence",
    prompt: R`Hai vectơ $(1,2)$ và $(2,4)$ trong $\mathbb{R}^2$ có độc lập tuyến tính không?`,
    promptEn: R`Are the vectors $(1,2)$ and $(2,4)$ in $\mathbb{R}^2$ linearly independent?`,
    choices: [R`Không, vì $(2,4)=2(1,2)$`, R`Có, vì hai vectơ khác nhau`, R`Có, vì cả hai khác vectơ không`, R`Không, vì chúng vuông góc`],
    choicesEn: [R`No, because $(2,4)=2(1,2)$`, R`Yes, because they are different vectors`, R`Yes, because both are nonzero`, R`No, because they are orthogonal`],
    answer: 0,
    hint: R`Kiểm tra xem một vectơ có là bội vô hướng của vectơ kia không.`,
    hintEn: R`Check whether one vector is a scalar multiple of the other.`,
    steps: [
      R`Quan sát: $(2,4)=2\cdot(1,2)$.`,
      R`Tồn tại tổ hợp tuyến tính không tầm thường cho vectơ không.`,
      R`Vậy hai vectơ phụ thuộc tuyến tính.`,
    ],
    stepsEn: [
      R`Observe: $(2,4)=2\cdot(1,2)$.`,
      R`There is a nontrivial linear combination giving the zero vector.`,
      R`Therefore the vectors are linearly dependent.`,
    ],
  },
  {
    id: "la-eigenvalue",
    prompt: R`Cho $A=\begin{pmatrix}3&0\\0&5\end{pmatrix}$. Giá trị riêng của $A$ là gì?`,
    promptEn: R`Let $A=\begin{pmatrix}3&0\\0&5\end{pmatrix}$. What are the eigenvalues of $A$?`,
    choices: [R`$3$ và $5$`, R`$0$ và $8$`, R`$15$ và $1$`, R`$-3$ và $-5$`],
    choicesEn: [R`$3$ and $5$`, R`$0$ and $8$`, R`$15$ and $1$`, R`$-3$ and $-5$`],
    answer: 0,
    hint: R`Với ma trận đường chéo, các phần tử trên đường chéo chính là giá trị riêng.`,
    hintEn: R`For a diagonal matrix, the diagonal entries are the eigenvalues.`,
    steps: [
      R`Ma trận $A$ là ma trận đường chéo.`,
      R`Giá trị riêng là nghiệm của $\det(A-\lambda I)=(3-\lambda)(5-\lambda)=0$.`,
      R`Suy ra $\lambda=3$ hoặc $\lambda=5$.`,
    ],
    stepsEn: [
      R`Matrix $A$ is diagonal.`,
      R`Eigenvalues solve $\det(A-\lambda I)=(3-\lambda)(5-\lambda)=0$.`,
      R`Thus $\lambda=3$ or $\lambda=5$.`,
    ],
  },
];
