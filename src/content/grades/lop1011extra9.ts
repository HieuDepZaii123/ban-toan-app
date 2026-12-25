/** Lớp 10, bài vận dụng cao về xác suất cổ điển và biến cố đối. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const vdcXs10: GradeLesson = bai("vdc-xs-10", "Xác suất cổ điển: biến cố đối và bài toán đếm",
  R`Xác suất cổ điển của biến cố $A$ là $P(A)=\frac{n(A)}{n(\Omega)}$ khi các kết quả đồng khả năng. Với biến cố đối $\overline{A}$ ta có $P(A)=1-P(\overline{A})$, rất tiện cho các bài "ít nhất một". Số kết quả thường được tính bằng quy tắc nhân hoặc tổ hợp $C_n^k$. Trước khi tính, phải chắc rằng mọi kết quả của không gian mẫu có cùng khả năng xuất hiện.`,
  [
    vd(R`Gieo hai con xúc xắc cân đối. Tính xác suất để tổng hai mặt không nhỏ hơn $10$ và xác suất để có ít nhất một mặt $6$.`,
      [
        buoc(R`Không gian mẫu có $6\cdot6=36$ kết quả đồng khả năng.`, R`Mỗi con xúc xắc có $6$ mặt và hai con độc lập nhau.`),
        buoc(R`Tổng không nhỏ hơn $10$ có $(4;\ 6)$, $(5;\ 5)$, $(6;\ 4)$, $(5;\ 6)$, $(6;\ 5)$, $(6;\ 6)$, tức $6$ kết quả, nên xác suất là $\frac{6}{36}=\frac16$.`, R`Liệt kê hết các cặp có tổng từ $10$ đến $12$.`),
        buoc(R`Biến cố đối của "có ít nhất một mặt $6$" là "không có mặt $6$" với $5\cdot5=25$ kết quả, nên xác suất cần tìm là $1-\frac{25}{36}=\frac{11}{36}$.`, R`Đếm biến cố đối dễ hơn đếm trực tiếp các trường hợp có mặt $6$.`),
      ],
      R`Xác suất lần lượt là $\frac16$ và $\frac{11}{36}$.`,
      [{ expr: "Rational(6,36)", expect: "1/6" }, { expr: "1-Rational(25,36)", expect: "11/36" }]),
    vd(R`Chọn ngẫu nhiên $3$ học sinh từ nhóm $10$ học sinh gồm $6$ nam và $4$ nữ. Tính xác suất để có ít nhất một nữ.`,
      [
        buoc(R`Không gian mẫu có $C_{10}^3=120$ cách chọn.`, R`Chọn $3$ người từ $10$ người không xét thứ tự.`),
        buoc(R`Biến cố đối là chọn toàn nam, có $C_6^3=20$ cách, nên xác suất cần tìm là $1-\frac{20}{120}=\frac56$.`, R`Ít nhất một nữ là phần bù của việc không có nữ nào.`),
      ],
      R`Xác suất cần tìm bằng $\frac56$.`,
      [{ expr: "1-binomial(6,3)/binomial(10,3)", expect: "5/6" }]),
  ],
  [
    luyen(R`Gieo hai con xúc xắc cân đối. Tính xác suất để tổng hai mặt bằng $7$.`, R`Xác suất bằng $\frac16$.`, [{ expr: "Rational(6,36)", expect: "1/6" }], R`Có $6$ cặp có tổng bằng $7$ trong $36$ kết quả nên xác suất là $\frac{6}{36}=\frac16$.`),
    luyen(R`Tung ba đồng xu cân đối. Tính xác suất để có ít nhất một mặt sấp.`, R`Xác suất bằng $\frac78$.`, [{ expr: "1-Rational(1,8)", expect: "7/8" }], R`Biến cố đối là cả ba mặt ngửa với xác suất $\frac18$ nên xác suất cần tìm là $1-\frac18=\frac78$.`),
    { ...luyen(R`Chọn ngẫu nhiên $3$ học sinh từ $10$ học sinh gồm $6$ nam và $4$ nữ. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "binomial(4,3)", expect: "4" }], R`Có $C_{10}^3=120$ cách chọn, cả ba là nam có $20$ cách nên xác suất $\frac16$, cả ba là nữ có $C_4^3=4$ cách nên xác suất $\frac1{30}$, và xác suất có ít nhất một nữ là $\frac56$ chứ không phải $\frac16$.`), ask: { kind: "truefalse", statements: [R`Xác suất để có ít nhất một nữ bằng $\frac16$.`, R`Xác suất để cả ba học sinh đều là nam bằng $\frac16$.`, R`Xác suất để cả ba học sinh đều là nữ bằng $\frac1{30}$.`, R`Số cách chọn $3$ học sinh từ $10$ học sinh là $720$.`], truth: [false, true, true, false] } },
      luyen(R`Rút ngẫu nhiên $3$ thẻ từ $10$ thẻ đánh số $1;\ 2;\ \dots;\ 10$. Tính xác suất để có ít nhất một thẻ mang số chẵn.`, R`Xác suất bằng $\frac{11}{12}$.`, [{ expr: "1-binomial(5,3)/binomial(10,3)", expect: "11/12" }], R`Biến cố đối là cả ba thẻ đều lẻ, có $C_5^3=10$ cách trong $C_{10}^3=120$ cách. Xác suất cần tìm là $1-\frac{10}{120}=\frac{11}{12}$.`),
  ],
);
