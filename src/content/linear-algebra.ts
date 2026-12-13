// Generated from content-rust/src/library. Run npm run content:generate.
import type { Lesson, Question } from "./types.ts";

export const linearAlgebraLesson: Lesson = {
  "basic": [
    {
      "k": "mo",
      "vi": "Đại số tuyến tính nghiên cứu vectơ, ma trận và các ánh xạ tuyến tính giữa các không gian.",
      "en": "Linear algebra studies vectors, matrices and linear maps between spaces."
    },
    {
      "k": "dinh",
      "vi": "Ma trận $A\\in\\mathbb{R}^{m\\times n}$ biểu diễn một ánh xạ tuyến tính. Định thức $\\det(A)$ của ma trận vuông cho biết $A$ có khả nghịch hay không.",
      "en": "A matrix $A\\in\\mathbb{R}^{m\\times n}$ represents a linear map. The determinant $\\det(A)$ of a square matrix tells whether $A$ is invertible."
    },
    {
      "k": "vd",
      "vi": "Với $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $\\det(A)=1\\cdot4-2\\cdot3=-2\\neq0$ nên $A$ khả nghịch.",
      "en": "For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, $\\det(A)=1\\cdot4-2\\cdot3=-2\\neq0$, so $A$ is invertible."
    }
  ],
  "exam": [
    {
      "k": "dinh",
      "vi": "Hệ $Ax=b$ có nghiệm duy nhất khi $\\det(A)\\neq0$; vô nghiệm hoặc vô số nghiệm khi $\\det(A)=0$ tùy hạng của ma trận bổ sung.",
      "en": "The system $Ax=b$ has a unique solution when $\\det(A)\\neq0$; it has no or infinitely many solutions when $\\det(A)=0$, depending on the augmented rank."
    },
    {
      "k": "vd",
      "vi": "Giải hệ $\\begin{cases}x+y=3\\\\2x-y=0\\end{cases}$. Cộng hai phương trình được $3x=3$, suy ra $x=1,y=2$.",
      "en": "Solve $\\begin{cases}x+y=3\\\\2x-y=0\\end{cases}$. Adding gives $3x=3$, so $x=1,y=2$."
    },
    {
      "k": "loi",
      "vi": "$\\det(A)=0$ không có nghĩa hệ vô nghiệm. Cần so hạng của $A$ và ma trận bổ sung $[A|b]$.",
      "en": "$\\det(A)=0$ does not mean no solution. Compare the ranks of $A$ and the augmented matrix $[A|b]$."
    },
    {
      "k": "kiem",
      "vi": "Thay nghiệm vào mọi phương trình gốc để kiểm tra.",
      "en": "Substitute the solution into every original equation to verify."
    }
  ]
};

export const linearAlgebraQuestions: Question[] = [
  {
    "id": "la-det-2x2",
    "prompt": "Tính định thức của $A=\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$.",
    "promptEn": "Compute the determinant of $A=\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$.",
    "choices": [
      "$1$",
      "$-1$",
      "$11$",
      "$0$"
    ],
    "choicesEn": [
      "$1$",
      "$-1$",
      "$11$",
      "$0$"
    ],
    "answer": 0,
    "hint": "$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$.",
    "hintEn": "$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$.",
    "steps": [
      "Áp dụng công thức: $\\det(A)=2\\cdot3-1\\cdot5$.",
      "Tính: $6-5=1$.",
      "Vì $\\det(A)\\neq0$, ma trận $A$ khả nghịch."
    ],
    "stepsEn": [
      "Apply the formula: $\\det(A)=2\\cdot3-1\\cdot5$.",
      "Compute: $6-5=1$.",
      "Since $\\det(A)\\neq0$, matrix $A$ is invertible."
    ]
  },
  {
    "id": "la-system-unique",
    "prompt": "Hệ $\\begin{cases}x+y=4\\\\x-y=2\\end{cases}$ có nghiệm là gì?",
    "promptEn": "What is the solution of $\\begin{cases}x+y=4\\\\x-y=2\\end{cases}$?",
    "choices": [
      "$(3;1)$",
      "$(1;3)$",
      "$(2;2)$",
      "$(4;0)$"
    ],
    "choicesEn": [
      "$(3,1)$",
      "$(1,3)$",
      "$(2,2)$",
      "$(4,0)$"
    ],
    "answer": 0,
    "hint": "Cộng hai phương trình để khử $y$.",
    "hintEn": "Add the two equations to eliminate $y$.",
    "steps": [
      "Cộng: $(x+y)+(x-y)=4+2$, suy ra $2x=6$, $x=3$.",
      "Thay vào $x+y=4$: $3+y=4$, suy ra $y=1$.",
      "Kiểm tra: $3-1=2$, đúng phương trình thứ hai."
    ],
    "stepsEn": [
      "Add: $(x+y)+(x-y)=4+2$, so $2x=6$, $x=3$.",
      "Substitute into $x+y=4$: $3+y=4$, so $y=1$.",
      "Check: $3-1=2$, which matches the second equation."
    ]
  },
  {
    "id": "la-matrix-mul",
    "prompt": "Cho $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ và $B=\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}$. Phần tử hàng 1, cột 1 của $AB$ là gì?",
    "promptEn": "Let $A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}2&0\\\\1&3\\end{pmatrix}$. What is entry $(1,1)$ of $AB$?",
    "choices": [
      "$4$",
      "$2$",
      "$6$",
      "$0$"
    ],
    "choicesEn": [
      "$4$",
      "$2$",
      "$6$",
      "$0$"
    ],
    "answer": 0,
    "hint": "Phần tử $(1,1)$ là tích vô hướng hàng 1 của $A$ với cột 1 của $B$.",
    "hintEn": "Entry $(1,1)$ is the dot product of row 1 of $A$ with column 1 of $B$.",
    "steps": [
      "Hàng 1 của $A$ là $(1,2)$, cột 1 của $B$ là $(2,1)^T$.",
      "Tính: $1\\cdot2+2\\cdot1=4$.",
      "Vậy phần tử hàng 1, cột 1 của $AB$ là $4$."
    ],
    "stepsEn": [
      "Row 1 of $A$ is $(1,2)$, column 1 of $B$ is $(2,1)^T$.",
      "Compute: $1\\cdot2+2\\cdot1=4$.",
      "Thus entry $(1,1)$ of $AB$ is $4$."
    ]
  },
  {
    "id": "la-independence",
    "prompt": "Hai vectơ $(1,2)$ và $(2,4)$ trong $\\mathbb{R}^2$ có độc lập tuyến tính không?",
    "promptEn": "Are the vectors $(1,2)$ and $(2,4)$ in $\\mathbb{R}^2$ linearly independent?",
    "choices": [
      "Không, vì $(2,4)=2(1,2)$",
      "Có, vì hai vectơ khác nhau",
      "Có, vì cả hai khác vectơ không",
      "Không, vì chúng vuông góc"
    ],
    "choicesEn": [
      "No, because $(2,4)=2(1,2)$",
      "Yes, because they are different vectors",
      "Yes, because both are nonzero",
      "No, because they are orthogonal"
    ],
    "answer": 0,
    "hint": "Kiểm tra xem một vectơ có là bội vô hướng của vectơ kia không.",
    "hintEn": "Check whether one vector is a scalar multiple of the other.",
    "steps": [
      "Quan sát: $(2,4)=2\\cdot(1,2)$.",
      "Tồn tại tổ hợp tuyến tính không tầm thường cho vectơ không.",
      "Vậy hai vectơ phụ thuộc tuyến tính."
    ],
    "stepsEn": [
      "Observe: $(2,4)=2\\cdot(1,2)$.",
      "There is a nontrivial linear combination giving the zero vector.",
      "Therefore the vectors are linearly dependent."
    ]
  },
  {
    "id": "la-eigenvalue",
    "prompt": "Cho $A=\\begin{pmatrix}3&0\\\\0&5\\end{pmatrix}$. Giá trị riêng của $A$ là gì?",
    "promptEn": "Let $A=\\begin{pmatrix}3&0\\\\0&5\\end{pmatrix}$. What are the eigenvalues of $A$?",
    "choices": [
      "$3$ và $5$",
      "$0$ và $8$",
      "$15$ và $1$",
      "$-3$ và $-5$"
    ],
    "choicesEn": [
      "$3$ and $5$",
      "$0$ and $8$",
      "$15$ and $1$",
      "$-3$ and $-5$"
    ],
    "answer": 0,
    "hint": "Với ma trận đường chéo, các phần tử trên đường chéo chính là giá trị riêng.",
    "hintEn": "For a diagonal matrix, the diagonal entries are the eigenvalues.",
    "steps": [
      "Ma trận $A$ là ma trận đường chéo.",
      "Giá trị riêng là nghiệm của $\\det(A-\\lambda I)=(3-\\lambda)(5-\\lambda)=0$.",
      "Suy ra $\\lambda=3$ hoặc $\\lambda=5$."
    ],
    "stepsEn": [
      "Matrix $A$ is diagonal.",
      "Eigenvalues solve $\\det(A-\\lambda I)=(3-\\lambda)(5-\\lambda)=0$.",
      "Thus $\\lambda=3$ or $\\lambda=5$."
    ]
  }
];
