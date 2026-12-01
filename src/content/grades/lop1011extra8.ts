/** Lớp 10, bài vận dụng cao: phương trình bậc hai có tham số và hệ thức Vi-ét. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const vdcBacHai10: GradeLesson = bai("vdc-bac-hai-10", "Phương trình bậc hai có tham số: hệ thức Vi-ét và biện luận nghiệm",
  R`Với phương trình $ax^2+bx+c=0$ có hai nghiệm $x_1$, $x_2$, hệ thức Vi-ét cho $x_1+x_2=-\frac ba$ và $x_1x_2=\frac ca$. Hai nghiệm dương phân biệt khi $\Delta>0$, $x_1+x_2>0$ và $x_1x_2>0$. Các biểu thức đối xứng được đổi về tổng và tích, chẳng hạn $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2$. Sau khi tìm được tham số, luôn thử lại điều kiện có nghiệm.`,
  [
    vd(R`Tìm $m$ để phương trình $x^2-2mx+m+2=0$ có hai nghiệm dương phân biệt.`,
      [
        buoc(R`Điều kiện $\Delta'=m^2-(m+2)=m^2-m-2>0$ cho $m<-1$ hoặc $m>2$.`, R`Tam thức $m^2-m-2$ có hai nghiệm $-1$ và $2$ nên dương ngoài khoảng giữa hai nghiệm.`),
        buoc(R`Tổng hai nghiệm là $2m>0$ nên $m>0$, và tích là $m+2>0$ nên $m>-2$.`, R`Hai nghiệm dương thì tổng và tích đều dương.`),
        buoc(R`Kết hợp ba điều kiện được $m>2$.`, R`Giao của $m<-1$ hoặc $m>2$ với $m>0$ chỉ còn $m>2$.`),
      ],
      R`Điều kiện là $m>2$.`,
      [{ expr: "Max(*solve(x**2-x-2, x))", expect: "2" }]),
    vd(R`Tìm $m$ để phương trình $x^2-mx+m-1=0$ có hai nghiệm $x_1$, $x_2$ thỏa $x_1^2+x_2^2=5$.`,
      [
        buoc(R`Phương trình có $\Delta=m^2-4m+4=(m-2)^2\ge0$ nên luôn có nghiệm.`, R`Biệt thức là bình phương một biểu thức nên không âm với mọi $m$.`),
        buoc(R`Theo Vi-ét, $x_1+x_2=m$ và $x_1x_2=m-1$, nên $x_1^2+x_2^2=m^2-2(m-1)=m^2-2m+2$.`, R`Đổi biểu thức đối xứng về tổng và tích.`),
        buoc(R`Cho $m^2-2m+2=5$ được $m^2-2m-3=0$, nên $m=3$ hoặc $m=-1$.`, R`Giải phương trình bậc hai theo $m$.`),
      ],
      R`Giá trị cần tìm là $m=3$ hoặc $m=-1$.`,
      [{ expr: "Max(*solve(x**2-2*x-3, x))", expect: "3" }]),
  ],
  [
    luyen(R`Phương trình $x^2-4x+m=0$ có hai nghiệm $x_1$, $x_2$ thỏa $x_1^2+x_2^2=10$. Tìm $m$.`, R`Giá trị cần tìm là $m=3$.`, [{ expr: "solve(16-2*x-10, x)[0]", expect: "3" }], R`Ta có $x_1^2+x_2^2=16-2m=10$ nên $m=3$, và với $m=3$ phương trình có $\Delta=16-12>0$.`),
    luyen(R`Tìm giá trị nguyên lớn nhất của $m$ để $x^2-6x+m=0$ có hai nghiệm phân biệt.`, R`Giá trị lớn nhất là $m=8$.`, [{ expr: "solve(36-4*x, x)[0]-1", expect: "8" }], R`Cần $\Delta=36-4m>0$ nên $m<9$, và số nguyên lớn nhất là $8$.`),
    { ...luyen(R`Cho phương trình $x^2-2x+m=0$. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "4-4*0", expect: "4" }], R`Phương trình có nghiệm khi $\Delta=4-4m\ge0$ tức $m\le1$, hai nghiệm dương phân biệt khi $0<m<1$, và với $m=2$ thì $\Delta=-4<0$ nên vô nghiệm.`), ask: { kind: "truefalse", statements: [R`Phương trình có nghiệm với mọi $m$.`, R`Phương trình có nghiệm khi $m\le1$.`, R`Phương trình có hai nghiệm dương phân biệt khi $0<m<1$.`, R`Với $m=2$ phương trình có hai nghiệm phân biệt.`], truth: [false, true, true, false] } },
    luyen(R`Phương trình $x^2-5x+m=0$ có hai nghiệm $x_1$, $x_2$ thỏa $x_1^2+x_2^2=13$. Tìm $m$.`, R`Giá trị cần tìm là $m=6$.`, [{ expr: "solve(25-2*x-13, x)[0]", expect: "6" }], R`Ta có $x_1^2+x_2^2=25-2m=13$ nên $m=6$, và khi đó $\Delta=25-24>0$.`),
  ],
  { topicId: "quadratic" });
