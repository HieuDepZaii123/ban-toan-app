/** Lớp 12, chi tiết thứ mười bốn: phương trình mặt cầu dạng khai triển và mặt cầu qua bốn điểm. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const ptMatCauTongQuat: GradeLesson = bai("pt-mat-cau-tq", "Phương trình mặt cầu dạng khai triển và mặt cầu qua bốn điểm",
  R`Phương trình $x^2+y^2+z^2-2ax-2by-2cz+d=0$ là phương trình mặt cầu khi $a^2+b^2+c^2-d>0$, với tâm $I(a;\ b;\ c)$ và bán kính $R=\sqrt{a^2+b^2+c^2-d}$. Mặt cầu đi qua bốn điểm không đồng phẳng được tìm bằng cách thay tọa độ từng điểm vào dạng này, được bốn phương trình bậc nhất cho bốn ẩn $a$, $b$, $c$, $d$.`,
  [
    vd(R`Tìm $m$ để $x^2+y^2+z^2-2x+4y-6z+m=0$ là phương trình mặt cầu, rồi tính bán kính khi $m=5$.`,
      [
        buoc(R`So với dạng khai triển, ta có $a=1$, $b=-2$, $c=3$ và $d=m$.`, R`Đồng nhất các hệ số của $x$, $y$, $z$ với $-2a$, $-2b$, $-2c$.`),
        buoc(R`Điều kiện là $a^2+b^2+c^2-d=1+4+9-m=14-m>0$, nên $m<14$.`, R`Bình phương bán kính phải dương thì mới có mặt cầu.`),
        buoc(R`Khi $m=5$ ta có $R=\sqrt{14-5}=3$.`, R`Thay $m=5$ vào công thức bán kính.`),
      ],
      R`Điều kiện là $m<14$, và khi $m=5$ bán kính bằng $3$.`,
      [{ expr: "1+4+9", expect: "14" }, { expr: "sqrt(1+4+9-5)", expect: "3" }]),
    vd(R`Viết phương trình mặt cầu đi qua $O(0;\ 0;\ 0)$, $A(2;\ 0;\ 0)$, $B(0;\ 4;\ 0)$ và $C(0;\ 0;\ 6)$.`,
      [
        buoc(R`Thay $O$ vào được $d=0$.`, R`Điểm thuộc mặt cầu thì tọa độ thỏa phương trình.`),
        buoc(R`Thay $A$: $4-4a=0$ nên $a=1$; thay $B$: $16-8b=0$ nên $b=2$; thay $C$: $36-12c=0$ nên $c=3$.`, R`Với $d=0$ mỗi điểm còn lại cho một phương trình chỉ chứa một trong ba ẩn $a$, $b$, $c$.`),
        buoc(R`Phương trình là $x^2+y^2+z^2-2x-4y-6z=0$ với tâm $I(1;\ 2;\ 3)$ và bán kính $R=\sqrt{1+4+9}=\sqrt{14}$.`, R`Tính bán kính từ công thức $R=\sqrt{a^2+b^2+c^2-d}$ với $d=0$.`),
      ],
      R`Mặt cầu là $x^2+y^2+z^2-2x-4y-6z=0$ với bán kính $\sqrt{14}$.`,
      [{ expr: "solve(4-4*x, x)[0]", expect: "1" }, { expr: "solve(16-8*x, x)[0]", expect: "2" }, { expr: "solve(36-12*x, x)[0]", expect: "3" }, { expr: "sqrt(1+4+9)", expect: "sqrt(14)" }]),
  ],
  [
    luyen(R`Tìm bán kính của mặt cầu $x^2+y^2+z^2+2x-2y-7=0$.`, R`Bán kính bằng $3$.`, [{ expr: "sqrt(1+1+0+7)", expect: "3" }], R`Ta có $a=-1$, $b=1$, $c=0$, $d=-7$ nên $R=\sqrt{1+1+0+7}=3$.`),
    luyen(R`Tìm giá trị nguyên lớn nhất của $m$ để $x^2+y^2+z^2-4x+2y+m=0$ là phương trình mặt cầu.`, R`Giá trị lớn nhất là $m=4$.`, [{ expr: "solve(4+1-x, x)[0]-1", expect: "4" }], R`Cần $a^2+b^2+c^2-d=4+1+0-m>0$ nên $m<5$, và số nguyên lớn nhất là $4$.`),
    { ...luyen(R`Cho mặt cầu $(S):\ x^2+y^2+z^2-2x-4y-6z=0$. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`, [{ expr: "sqrt(1+4+9)", expect: "sqrt(14)" }], R`Mặt cầu đi qua $O$, có tâm $I(1;\ 2;\ 3)$ và bán kính $\sqrt{14}$ chứ không phải $14$, và điểm $A(1;\ 2;\ 3)$ chính là tâm nên không thuộc $(S)$.`), ask: { kind: "truefalse", statements: [R`Mặt cầu $(S)$ đi qua gốc tọa độ $O$.`, R`Bán kính của $(S)$ bằng $14$.`, R`Điểm $A(1;\ 2;\ 3)$ thuộc $(S)$.`, R`Tâm của $(S)$ là điểm $I(1;\ 2;\ 3)$.`], truth: [true, false, false, true] } },
    luyen(R`Mặt cầu đi qua $O(0;\ 0;\ 0)$, $A(2;\ 0;\ 0)$, $B(0;\ 2;\ 0)$ và $C(0;\ 0;\ 2)$ có bán kính bằng bao nhiêu?`, R`Bán kính bằng $\sqrt3$.`, [{ expr: "sqrt(1+1+1)", expect: "sqrt(3)" }], R`Thay các điểm được $d=0$, $a=b=c=1$ nên $R=\sqrt{1+1+1}=\sqrt3$.`),
    { ...luyen(R`Cho mặt cầu $x^2+y^2+z^2+2x-4y+6z+5=0$. Một lời giải viết: "Tâm $I(-1;\ 2;\ -3)$ và bán kính $R=\sqrt{1+4+9+5}=\sqrt{19}$". Nhận xét nào đúng?`, R`Sai ở dấu của hệ số tự do: $R=\sqrt{1+4+9-5}=3$.`, [{ expr: "sqrt(1+4+9-5)", expect: "3" }, { expr: "((x+1)**2+(y-2)**2+(z+3)**2-9-(x**2+y**2+z**2+2*x-4*y+6*z+5))", expect: "0" }], R`Với $x^2+y^2+z^2-2ax-2by-2cz+d=0$ ta có $R^2=a^2+b^2+c^2-d$. Ở đây $a=-1$, $b=2$, $c=-3$, $d=5$ nên $R^2=1+4+9-5=9$ và $R=3$.`), stars: 3, ask: { kind: "choice", options: [R`Sai ở dấu của hệ số tự do: $R=\sqrt{1+4+9-5}=3$.`, R`Đúng, vì $R^2=a^2+b^2+c^2+d$.`, R`Sai ở tâm: tâm là $I(1;\ -2;\ 3)$ và bán kính vẫn là $\sqrt{19}$.`], correct: 0 } },
  ],
  { topicId: "analytic" });
