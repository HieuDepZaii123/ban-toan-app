/** Lớp 10, phần chi tiết thứ năm: đường tròn qua ba điểm, công thức Heron và bất phương trình bậc hai có tham số. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const duongTronBaDiem: GradeLesson = bai("duong-tron-3-diem", "Phương trình đường tròn dạng khai triển và đường tròn qua ba điểm",
  R`Phương trình $x^2+y^2-2ax-2by+c=0$ là phương trình đường tròn khi $a^2+b^2-c>0$, với tâm $I(a;\ b)$ và bán kính $R=\sqrt{a^2+b^2-c}$. Đường tròn đi qua ba điểm không thẳng hàng được tìm bằng cách thay tọa độ từng điểm vào dạng khai triển, được ba phương trình bậc nhất cho ba ẩn $a$, $b$, $c$.`,
  [
    vd(R`Chứng tỏ $x^2+y^2-4x+6y-12=0$ là phương trình đường tròn và tìm tâm, bán kính.`,
      [
        buoc(R`So với dạng khai triển, ta có $-2a=-4$, $-2b=6$ và $c=-12$, nên $a=2$, $b=-3$.`, R`Đồng nhất hệ số của $x$, $y$ và hằng số với dạng chuẩn.`),
        buoc(R`Vì $a^2+b^2-c=4+9+12=25>0$ nên đây là đường tròn tâm $I(2;\ -3)$ và bán kính $R=5$.`, R`Điều kiện $a^2+b^2-c>0$ bảo đảm bán kính là số thực dương.`),
      ],
      R`Đường tròn có tâm $I(2;\ -3)$ và bán kính $5$.`,
      [{ expr: "4+9+12", expect: "25" }, { expr: "sqrt(25)", expect: "5" }]),
    vd(R`Viết phương trình đường tròn đi qua $A(0;\ 0)$, $B(4;\ 0)$ và $C(0;\ 2)$.`,
      [
        buoc(R`Thay $A$ vào $x^2+y^2-2ax-2by+c=0$ được $c=0$.`, R`Điểm thuộc đường tròn thì tọa độ thỏa phương trình.`),
        buoc(R`Thay $B$: $16-8a+c=0$ nên $a=2$; thay $C$: $4-4b+c=0$ nên $b=1$.`, R`Với $c=0$, mỗi điểm còn lại cho một phương trình chỉ chứa $a$ hoặc $b$.`),
        buoc(R`Do đó phương trình là $x^2+y^2-4x-2y=0$ với tâm $I(2;\ 1)$ và bán kính $R=\sqrt{2^2+1^2}=\sqrt5$.`, R`Tính bán kính từ công thức $R=\sqrt{a^2+b^2-c}$ với $c=0$.`),
      ],
      R`Đường tròn là $x^2+y^2-4x-2y=0$ với bán kính $\sqrt5$.`,
      [{ expr: "solve(16-8*x, x)[0]", expect: "2" }, { expr: "solve(4-4*x, x)[0]", expect: "1" }, { expr: "sqrt(2**2+1**2)", expect: "sqrt(5)" }]),
  ],
  [
    luyen(R`Tìm bán kính của đường tròn $x^2+y^2+2x-4y-4=0$.`, R`Bán kính bằng $3$.`, [{ expr: "sqrt(1+4+4)", expect: "3" }], R`Ta có $a=-1$, $b=2$, $c=-4$ nên $R=\sqrt{1+4+4}=3$.`),
    luyen(R`Tìm giá trị nguyên lớn nhất của $m$ để $x^2+y^2-2x+4y+m=0$ là phương trình đường tròn.`, R`Giá trị lớn nhất là $m=4$.`, [{ expr: "solve(1+4-x, x)[0]-1", expect: "4" }], R`Cần $a^2+b^2-c=1+4-m>0$ nên $m<5$, và số nguyên lớn nhất là $4$.`),
    luyen(R`Đường tròn đi qua $O(0;\ 0)$, $A(6;\ 0)$ và $B(0;\ 8)$ có bán kính bằng bao nhiêu?`, R`Bán kính bằng $5$.`, [{ expr: "sqrt(3**2+4**2)", expect: "5" }], R`Thay ba điểm được $c=0$, $a=3$, $b=4$ nên $R=\sqrt{9+16}=5$.`),
    luyen(R`Đường tròn đi qua $A(1;\ 1)$, $B(1;\ -3)$ và $C(5;\ 1)$ có bán kính bằng bao nhiêu?`, R`Bán kính bằng $2\sqrt2$.`, [{ expr: "sqrt(3**2+1-2)", expect: "2*sqrt(2)" }], R`Thay ba điểm được $b=-1$, $a=3$, $c=2$ nên $R=\sqrt{9+1-2}=\sqrt8=2\sqrt2$.`),
  ],
  { topicId: "analytic" });

export const dienTichHeron: GradeLesson = bai("dien-tich-heron", "Diện tích tam giác: công thức Heron và bán kính nội, ngoại tiếp",
  R`Diện tích tam giác có thể tính bằng $S=\frac12ab\sin C$ hoặc công thức Heron $S=\sqrt{p(p-a)(p-b)(p-c)}$ với $p=\frac{a+b+c}{2}$. Bán kính đường tròn nội tiếp là $r=\frac{S}{p}$ và bán kính đường tròn ngoại tiếp là $R=\frac{abc}{4S}$. Khi biết ba cạnh, góc $C$ tìm bằng định lí côsin $\cos C=\frac{a^2+b^2-c^2}{2ab}$.`,
  [
    vd(R`Tam giác có ba cạnh $13$, $14$, $15$. Tính diện tích, bán kính nội tiếp và bán kính ngoại tiếp.`,
      [
        buoc(R`Nửa chu vi $p=21$ nên $S=\sqrt{21\cdot8\cdot7\cdot6}=84$.`, R`Áp dụng công thức Heron với $p-a=8$, $p-b=7$, $p-c=6$.`),
        buoc(R`Bán kính nội tiếp $r=\frac{84}{21}=4$.`, R`Diện tích bằng nửa chu vi nhân bán kính đường tròn nội tiếp.`),
        buoc(R`Bán kính ngoại tiếp $R=\frac{13\cdot14\cdot15}{4\cdot84}=\frac{65}{8}$.`, R`Dùng $S=\frac{abc}{4R}$ rồi giải theo $R$.`),
      ],
      R`Diện tích $84$, $r=4$ và $R=\frac{65}{8}$.`,
      [{ expr: "sqrt(21*8*7*6)", expect: "84" }, { expr: "13*14*15/(4*84)", expect: "65/8" }]),
    vd(R`Tam giác có ba cạnh $3$, $5$, $7$. Tìm góc lớn nhất và diện tích.`,
      [
        buoc(R`Góc lớn nhất đối diện cạnh lớn nhất $c=7$, và $\cos C=\frac{9+25-49}{2\cdot3\cdot5}=-\frac12$, nên $C=120^\circ$.`, R`Dùng định lí côsin cho góc đối diện cạnh dài nhất.`),
        buoc(R`Diện tích $S=\frac12\cdot3\cdot5\cdot\sin120^\circ=\frac{15\sqrt3}{4}$.`, R`Dùng công thức hai cạnh và góc xen giữa.`),
      ],
      R`Góc lớn nhất là $120^\circ$ và diện tích bằng $\frac{15\sqrt3}{4}$.`,
      [{ expr: "(9+25-49)/(2*3*5)", expect: "-1/2" }, { expr: "Rational(1,2)*3*5*sqrt(3)/2", expect: "15*sqrt(3)/4" }]),
  ],
  [
    luyen(R`Tính diện tích tam giác có ba cạnh $6$, $8$, $10$ bằng công thức Heron.`, R`Diện tích bằng $24$.`, [{ expr: "sqrt(12*6*4*2)", expect: "24" }], R`Nửa chu vi $p=12$ nên $S=\sqrt{12\cdot6\cdot4\cdot2}=24$.`),
    luyen(R`Tính bán kính đường tròn nội tiếp tam giác có ba cạnh $6$, $8$, $10$.`, R`Bán kính bằng $2$.`, [{ expr: "24/12", expect: "2" }], R`Ta có $r=\frac{S}{p}=\frac{24}{12}=2$.`),
    luyen(R`Tính bán kính đường tròn ngoại tiếp tam giác có ba cạnh $6$, $8$, $10$.`, R`Bán kính bằng $5$.`, [{ expr: "6*8*10/(4*24)", expect: "5" }], R`Ta có $R=\frac{abc}{4S}=\frac{480}{96}=5$.`),
    luyen(R`Tam giác có ba cạnh $5$, $12$, $13$. Tính bán kính đường tròn nội tiếp.`, R`Bán kính bằng $2$.`, [{ expr: "30/15", expect: "2" }], R`Diện tích là $\frac12\cdot5\cdot12=30$ và nửa chu vi là $15$ nên $r=\frac{30}{15}=2$.`),
  ],
  { topicId: "triangle" });

export const bptThamSo: GradeLesson = bai("bpt-tham-so", "Bất phương trình bậc hai: vô nghiệm, đúng với mọi x và tham số",
  R`Bất phương trình $ax^2+bx+c>0$ đúng với mọi $x$ khi $a>0$ và $\Delta<0$. Bất phương trình $ax^2+bx+c\le0$ đúng với mọi $x$ khi $a<0$ và $\Delta\le0$. Khi hệ số $a$ chứa tham số, trường hợp $a=0$ phải xét riêng, vì lúc đó bất phương trình trở thành bậc nhất.`,
  [
    vd(R`Tìm $m$ để $x^2-2x+m>0$ đúng với mọi $x$.`,
      [
        buoc(R`Hệ số $a=1>0$ nên chỉ cần $\Delta<0$.`, R`Parabol quay lên và không cắt trục hoành thì luôn nằm trên trục hoành.`),
        buoc(R`Ta có $\Delta=4-4m<0$, nên $m>1$.`, R`Biệt thức của $x^2-2x+m$ là $(-2)^2-4\cdot1\cdot m$.`),
      ],
      R`Điều kiện là $m>1$.`,
      [{ expr: "solve(4-4*x, x)[0]", expect: "1" }]),
    vd(R`Tìm $m$ để $mx^2-4x+m\le0$ đúng với mọi $x$.`,
      [
        buoc(R`Nếu $m=0$ thì bất phương trình là $-4x\le0$, không đúng với mọi $x$, nên loại.`, R`Khi hệ số $a=0$, bất phương trình thành bậc nhất và đổi dấu theo $x$.`),
        buoc(R`Nếu $m\ne0$ thì cần $m<0$ và $\Delta=16-4m^2\le0$, tức $m^2\ge4$.`, R`Parabol quay xuống và không vượt qua trục hoành thì luôn nằm dưới trục hoành.`),
        buoc(R`Kết hợp $m<0$ ta được $m\le-2$.`, R`Từ $m^2\ge4$ có $m\le-2$ hoặc $m\ge2$, và chỉ nhánh âm thỏa $m<0$.`),
      ],
      R`Điều kiện là $m\le-2$.`,
      [{ expr: "Min(*solve(16-4*x**2, x))", expect: "-2" }]),
  ],
  [
    luyen(R`Ngưỡng của $m$ để $x^2+4x+m>0$ đúng với mọi $x$ là bao nhiêu?`, R`Ngưỡng của $m$ là $4$, và cần $m>4$.`, [{ expr: "solve(16-4*x, x)[0]", expect: "4" }], R`Ta có $\Delta=16-4m<0$ nên $m>4$.`),
    luyen(R`Tìm giá trị lớn nhất của $m$ để $-x^2+2x+m\le0$ đúng với mọi $x$.`, R`Giá trị lớn nhất là $m=-1$.`, [{ expr: "solve(4+4*x, x)[0]", expect: "-1" }], R`Ta có $a=-1<0$ và $\Delta=4+4m\le0$, nên $m\le-1$.`),
    { ...luyen(R`Điều kiện của $m$ để $mx^2+2x+1>0$ đúng với mọi $x$ là gì?`, R`Điều kiện là $m>1$.`, [{ expr: "solve(4-4*x, x)[0]", expect: "1" }], R`Với $m=0$ bất phương trình là $2x+1>0$, không đúng với mọi $x$. Cần $m>0$ và $\Delta=4-4m<0$, nên $m>1$; với $m=1$ ta có $(x+1)^2$ bằng $0$ tại $x=-1$ nên loại.`), ask: { kind: "choice", options: [R`$m>1$`, R`$m<1$`, R`$m\ge1$`], correct: 0 } },
    luyen(R`Có bao nhiêu số nguyên $m$ để $x^2-2mx+4>0$ đúng với mọi $x$?`, R`Có $3$ số nguyên là $-1$, $0$, $1$.`, [{ expr: "2*2-1", expect: "3" }], R`Cần $\Delta'=m^2-4<0$ nên $-2<m<2$, và các số nguyên trong khoảng đó là $-1$, $0$, $1$.`),
  ],
  { topicId: "quadratic" });
