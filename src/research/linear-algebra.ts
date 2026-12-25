import { num } from "./num.ts";
import type { Study } from "./types.ts";

const R = String.raw;

export const linearAlgebraStudies: Study[] = [
  {
    id: "la-r-det",
    topic: "linear-algebra",
    title: "Định thức và tỉ lệ diện tích",
    titleEn: "Determinant and area scaling",
    question: R`Cho ma trận $A_k=\begin{pmatrix}k&0\\0&1\end{pmatrix}$. Khi biến đổi mặt phẳng, diện tích hình vuông đơn vị bị nhân bởi bao nhiêu?`,
    questionEn: R`Let $A_k=\begin{pmatrix}k&0\\0&1\end{pmatrix}$. When the plane is transformed, by what factor is the unit square area scaled?`,
    hint: R`Kéo $k$, tính $\det(A_k)$ và diện tích ảnh của hình vuông đơn vị.`,
    hintEn: R`Drag $k$, compute $\det(A_k)$ and the area of the unit square image.`,
    block: R`Cần $k$ hữu hạn; ở đây xét $k>0$ để diện tích không đổi dấu.`,
    blockEn: R`Need finite $k$; here consider $k>0$ so area sign does not flip.`,
    preset: { k: 1 },
    controls: ["k"],
    guesses: [
      { id: "linear", vi: R`Diện tích nhân với $k$.`, en: R`Area scales by $k$.` },
      { id: "square", vi: R`Diện tích nhân với $k^2$.`, en: R`Area scales by $k^2$.` },
      { id: "const", vi: R`Diện tích không đổi.`, en: R`Area stays the same.` },
    ],
    answerId: "linear",
    columns: [
      { key: "k", vi: R`$k$`, en: R`$k$` },
      { key: "det", vi: R`$\det(A_k)$`, en: R`$\det(A_k)$` },
      { key: "area", vi: R`diện tích ảnh`, en: R`image area` },
    ],
    plotX: "k",
    plotY: "area",
    measure: (params) => {
      const k = num(params, "k");
      const det = k * 1;
      return { k, det, area: Math.abs(det) };
    },
    formula: (k) => Math.abs(k),
    tol: 1e-9,
    samples: [{ k: 0.5 }, { k: 1 }, { k: 1.5 }, { k: 2 }, { k: 3 }],
    result: R`$\det(A_k)=k$, nên diện tích ảnh là $|k|$. Với $k>0$, hệ số tỉ lệ là $k$.`,
    resultEn: R`$\det(A_k)=k$, so the image area is $|k|$. For $k>0$, the scaling factor is $k$.`,
    follow: R`Nếu thay cột thứ hai bởi $(0,2)$ thì hệ số diện tích đổi thế nào?`,
    followEn: R`If the second column becomes $(0,2)$, how does the area factor change?`,
  },
  {
    id: "la-r-eigen",
    topic: "linear-algebra",
    title: "Vết và tổng giá trị riêng",
    titleEn: "Trace and eigenvalue sum",
    question: R`Cho $A_t=\begin{pmatrix}1&t\\0&3\end{pmatrix}$. Tổng hai giá trị riêng phụ thuộc $t$ thế nào?`,
    questionEn: R`Let $A_t=\begin{pmatrix}1&t\\0&3\end{pmatrix}$. How does the sum of the two eigenvalues depend on $t$?`,
    hint: R`Kéo $t$, tính giá trị riêng và so với vết $1+3$.`,
    hintEn: R`Drag $t$, compute eigenvalues and compare with trace $1+3$.`,
    block: R`Ma trận tam giác trên có giá trị riêng trên đường chéo.`,
    blockEn: R`An upper triangular matrix has eigenvalues on its diagonal.`,
    preset: { t: 0 },
    controls: ["t"],
    guesses: [
      { id: "t", vi: R`Tổng giá trị riêng bằng $4+t$.`, en: R`Eigenvalue sum is $4+t$.` },
      { id: "trace", vi: R`Tổng giá trị riêng bằng vết $4$, không phụ thuộc $t$.`, en: R`Eigenvalue sum equals trace $4$, independent of $t$.` },
      { id: "prod", vi: R`Tổng giá trị riêng bằng $3t$.`, en: R`Eigenvalue sum is $3t$.` },
    ],
    answerId: "trace",
    columns: [
      { key: "t", vi: R`$t$`, en: R`$t$` },
      { key: "l1", vi: R`$\lambda_1$`, en: R`$\lambda_1$` },
      { key: "l2", vi: R`$\lambda_2$`, en: R`$\lambda_2$` },
      { key: "sum", vi: R`tổng`, en: R`sum` },
    ],
    plotX: "t",
    plotY: "sum",
    measure: (params) => {
      const t = num(params, "t");
      // Giá trị riêng của [[1, t], [0, 3]]: nghiệm của λ² − (a + d)λ + (ad − bc) = 0, tính từ các phần tử.
      const [a, b, c, d] = [1, t, 0, 3];
      const trace = a + d;
      const det = a * d - b * c;
      const root = Math.sqrt(trace * trace - 4 * det);
      const l1 = (trace - root) / 2;
      const l2 = (trace + root) / 2;
      return { t, l1, l2, sum: l1 + l2 };
    },
    formula: () => 4,
    tol: 1e-9,
    samples: [{ t: -2 }, { t: -1 }, { t: 0 }, { t: 1 }, { t: 2 }],
    result: R`Với ma trận tam giác, giá trị riêng là $1$ và $3$ nên tổng là $4=\operatorname{tr}(A_t)$, không phụ thuộc $t$.`,
    resultEn: R`For a triangular matrix, eigenvalues are $1$ and $3$, so the sum is $4=\operatorname{tr}(A_t)$, independent of $t$.`,
    follow: R`Tích hai giá trị riêng có bằng định thức không?`,
    followEn: R`Does the product of eigenvalues equal the determinant?`,
  },
];
