/** Chương góc, thể tích và khoảng cách của lớp 11 (chuyển từ PR #29). */
import type { GradeChapter } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const lop11GocKhongGian: GradeChapter = chuong("goc-kc-11", "Góc, thể tích và khoảng cách trong hình học không gian", [
  bai("the-tich-goc", "Thể tích khối chóp khi biết góc",
    R`Khi đề cho góc giữa cạnh bên và mặt đáy, dùng góc đó để tính chiều cao rồi áp dụng $V=\frac{1}{3}Bh$ cho khối chóp và $V=Bh$ cho khối lăng trụ, với $B$ là diện tích đáy.`,
    [
      vd(R`Chóp $S.ABCD$ có đáy là hình vuông cạnh $3$, $SA\perp(ABCD)$ và $SB$ tạo với đáy góc $45^\circ$. Tính thể tích khối chóp.`,
        [
          buoc(R`Góc giữa $SB$ và đáy là $\widehat{SBA}=45^\circ$ nên tam giác $SAB$ vuông cân, $SA=AB=3$.`, R`Tam giác vuông có một góc nhọn $45^\circ$ thì góc nhọn kia cũng $45^\circ$ và hai cạnh góc vuông bằng nhau.`),
          buoc(R`Diện tích đáy là $B=3^2=9$.`, R`Đáy là hình vuông cạnh $3$.`),
          buoc(R`Thể tích là $V=\frac{1}{3}\cdot 9\cdot 3=9$.`, R`Dùng công thức khối chóp với $B=9$ và chiều cao $h=SA=3$.`),
        ],
        R`Thể tích khối chóp bằng $9$.`,
        [{ expr: "Rational(1,3)*9*3", expect: "9" }, { expr: "3**2", expect: "9" }],
      ),
      vd(R`Chóp $S.ABC$ có đáy $ABC$ vuông tại $B$ với $AB=3$ và $BC=4$, $SA\perp(ABC)$ và $SC$ tạo với đáy góc $60^\circ$. Tính thể tích khối chóp.`,
        [
          buoc(R`Ta có $AC=5$ và $\widehat{SCA}=60^\circ$, nên $SA=AC\cdot\tan60^\circ=5\sqrt{3}$.`, R`Trong tam giác $SAC$ vuông tại $A$, $\tan\widehat{SCA}=\frac{SA}{AC}$.`),
          buoc(R`Diện tích đáy là $B=\frac{1}{2}\cdot 3\cdot 4=6$.`, R`Tam giác vuông có diện tích bằng nửa tích hai cạnh góc vuông.`),
          buoc(R`Thể tích là $V=\frac{1}{3}\cdot 6\cdot 5\sqrt{3}=10\sqrt{3}$.`, R`Thay $B=6$ và $h=5\sqrt{3}$ vào công thức khối chóp.`),
        ],
        R`Thể tích khối chóp bằng $10\sqrt{3}$.`,
        [{ expr: "Rational(1,3)*6*5*sqrt(3)", expect: "10*sqrt(3)" }],
      ),
    ],
    [
      luyen(R`Lăng trụ đứng $ABC.A'B'C'$ có đáy vuông cân tại $A$ với $AB=4$, và $A'B$ tạo với đáy góc $45^\circ$. Tính thể tích.`, R`Thể tích bằng $32$.`, [{ expr: "Rational(1,2)*4*4*4", expect: "32" }], R`Chiều cao $AA'=AB=4$ và diện tích đáy là $\frac{1}{2}\cdot 4\cdot 4=8$, nên $V=8\cdot 4=32$.`),
      luyen(R`Chóp $S.ABCD$ có đáy là hình chữ nhật với hai cạnh $3$ và $4$, $SA\perp(ABCD)$ và $SC$ tạo với đáy góc $45^\circ$. Tính thể tích.`, R`Thể tích bằng $20$.`, [{ expr: "Rational(1,3)*3*4*5", expect: "20" }], R`Đường chéo $AC=5$ nên $SA=5$, và $V=\frac{1}{3}\cdot 12\cdot 5=20$.`),
      luyen(R`Chóp tam giác đều $S.ABC$ có cạnh đáy $6$ và cạnh bên $SA$ tạo với đáy góc $60^\circ$. Tính thể tích.`, R`Thể tích bằng $18\sqrt{3}$.`, [{ expr: "Rational(1,3)*(sqrt(3)/4*36)*(2*sqrt(3)*sqrt(3))", expect: "18*sqrt(3)" }], R`Chân đường cao là tâm đáy, cách mỗi đỉnh $2\sqrt{3}$, nên $h=2\sqrt{3}\cdot\tan60^\circ=6$ và $B=9\sqrt{3}$.`),
    ]),
  bai("kc-diem-mp", "Khoảng cách từ điểm đến mặt phẳng",
    R`Khoảng cách từ điểm $M$ đến mặt phẳng $(P)$ là độ dài đoạn vuông góc $MH$ với $H$ thuộc $(P)$. Với khối chóp, có thể tính khoảng cách từ đỉnh đến mặt đáy qua thể tích: $d=\frac{3V}{B}$.`,
    [
      vd(R`Chóp $S.ABCD$ có đáy là hình vuông cạnh $3$, $SA\perp(ABCD)$ và $SA=3$. Tính khoảng cách từ $A$ đến mặt phẳng $(SBC)$.`,
        [
          buoc(R`Vì $BC\perp AB$ và $BC\perp SA$ nên $BC\perp(SAB)$.`, R`Đường thẳng vuông góc với hai đường cắt nhau của một mặt phẳng thì vuông góc với mặt phẳng đó.`),
          buoc(R`Kẻ $AH\perp SB$ tại $H$. Vì $BC\perp(SAB)$ nên $AH\perp BC$, suy ra $AH\perp(SBC)$.`, R`Đường $AH$ vuông góc với hai đường cắt nhau $SB$ và $BC$ của mặt phẳng $(SBC)$.`),
          buoc(R`Tam giác $SAB$ vuông tại $A$ có đường cao $AH=\frac{SA\cdot AB}{SB}=\frac{3\cdot 3}{3\sqrt{2}}=\frac{3\sqrt{2}}{2}$.`, R`Trong tam giác vuông, tích hai cạnh góc vuông bằng cạnh huyền nhân đường cao ứng với cạnh huyền.`),
        ],
        R`Khoảng cách từ $A$ đến $(SBC)$ bằng $\frac{3\sqrt{2}}{2}$.`,
        [{ expr: "3*3/sqrt(3**2+3**2)", expect: "3*sqrt(2)/2" }],
      ),
      vd(R`Khối chóp có thể tích $18\sqrt{3}$ và diện tích đáy $9\sqrt{3}$. Tính khoảng cách từ đỉnh đến mặt đáy.`,
        [
          buoc(R`Từ $V=\frac{1}{3}Bh$ suy ra $h=\frac{3V}{B}$.`, R`Khoảng cách từ đỉnh đến mặt đáy chính là chiều cao của khối chóp.`),
          buoc(R`Thay số: $h=\frac{3\cdot 18\sqrt{3}}{9\sqrt{3}}=6$.`, R`Rút gọn thừa số chung $\sqrt{3}$ rồi tính $\frac{54}{9}$.`),
        ],
        R`Khoảng cách từ đỉnh đến mặt đáy bằng $6$.`,
        [{ expr: "3*18*sqrt(3)/(9*sqrt(3))", expect: "6" }],
      ),
    ],
    [
      luyen(R`Khối chóp có thể tích $24$ và diện tích đáy $12$. Tính chiều cao.`, R`Chiều cao bằng $6$.`, [{ expr: "3*24/12", expect: "6" }], R`Từ $V=\frac{1}{3}Bh$ có $h=\frac{3V}{B}=\frac{72}{12}=6$.`),
      luyen(R`Tam giác $SAB$ vuông tại $A$ với $SA=3$ và $AB=4$. Tính khoảng cách từ $A$ đến $SB$.`, R`Khoảng cách bằng $\frac{12}{5}$.`, [{ expr: "3*4/sqrt(3**2+4**2)", expect: "Rational(12,5)" }], R`Đường cao ứng với cạnh huyền bằng tích hai cạnh góc vuông chia cạnh huyền: $\frac{3\cdot 4}{5}=\frac{12}{5}$.`),
      luyen(R`Chóp $S.ABCD$ có đáy là hình vuông cạnh $3$, $SA\perp(ABCD)$ và $SA=6$. Tính khoảng cách từ $A$ đến mặt phẳng $(SCD)$.`, R`Khoảng cách bằng $\frac{6\sqrt{5}}{5}$.`, [{ expr: "6*3/sqrt(6**2+3**2)", expect: "6*sqrt(5)/5" }], R`Vì $CD\perp(SAD)$ nên khoảng cách là đường cao của tam giác $SAD$ vuông tại $A$: $\frac{6\cdot 3}{3\sqrt{5}}=\frac{6\sqrt{5}}{5}$.`),
    ]),
]);
