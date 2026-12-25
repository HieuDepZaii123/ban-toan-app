/** Lớp 12: vectơ trong không gian (chương trình 2018 đặt ở lớp 12) và ứng dụng. */
import type { GradeChapter } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const lop12VectoKg: GradeChapter = chuong("vecto-kg-12", "Vectơ trong không gian", [
  bai("quy-tac-vecto-kg", "Quy tắc cộng vectơ trong không gian",
    R`Quy tắc ba điểm: $\overrightarrow{AB}+\overrightarrow{BC}=\overrightarrow{AC}$. Quy tắc hình bình hành: nếu $ABCD$ là hình bình hành thì $\overrightarrow{AB}+\overrightarrow{AD}=\overrightarrow{AC}$. Quy tắc hình hộp: với hình hộp $ABCD.A'B'C'D'$ thì $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}=\overrightarrow{AC'}$. Điểm $G$ là trọng tâm tam giác $ABC$ khi $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec0$.`,
    [
      vd(R`Cho hình lập phương $ABCD.A'B'C'D'$ cạnh $1$. Rút gọn $\overrightarrow{AB}+\overrightarrow{BC}+\overrightarrow{CC'}$ và tính độ dài.`,
        [
          buoc(R`Theo quy tắc ba điểm liên tiếp, tổng bằng $\overrightarrow{AC'}$.`, R`Điểm cuối của vectơ trước là điểm đầu của vectơ sau.`),
          buoc(R`Đường chéo hình lập phương cạnh $1$ dài $\sqrt{1+1+1}=\sqrt3$.`, R`Dùng công thức đường chéo hình lập phương.`),
        ],
        R`Tổng bằng $\overrightarrow{AC'}$ và có độ dài $\sqrt3$.`,
        [{ expr: "(Matrix([1,0,0])+Matrix([0,1,0])+Matrix([0,0,1])).norm()", expect: "sqrt(3)" }]),
      vd(R`Cho tam giác $ABC$ có trọng tâm $G$ và một điểm $O$ bất kì. Chứng tỏ $\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=3\overrightarrow{OG}$ bằng một ví dụ số.`,
        [
          buoc(R`Chọn $O$ là gốc tọa độ, $A(3;\ 0;\ 0)$, $B(0;\ 3;\ 0)$, $C(0;\ 0;\ 3)$ thì $G(1;\ 1;\ 1)$.`, R`Trọng tâm có tọa độ là trung bình cộng ba đỉnh.`),
          buoc(R`Tổng ba vectơ là $(3;\ 3;\ 3)$ và đúng bằng $3\overrightarrow{OG}=(3;\ 3;\ 3)$.`, R`So sánh từng tọa độ của hai vế.`),
        ],
        R`Hệ thức $\overrightarrow{OA}+\overrightarrow{OB}+\overrightarrow{OC}=3\overrightarrow{OG}$ đúng.`,
        [{ expr: "(Matrix([3,0,0])+Matrix([0,3,0])+Matrix([0,0,3])-3*Matrix([1,1,1])).norm()", expect: "0" }]),
    ],
    [
      { ...luyen(R`Cho hình hộp $ABCD.A'B'C'D'$. Vectơ $\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}$ bằng vectơ nào?`, R`Bằng $\overrightarrow{AC'}$.`, [{ expr: "(Matrix([1,0,0])+Matrix([0,1,0])+Matrix([0,0,1])-Matrix([1,1,1])).norm()", expect: "0" }], R`Theo quy tắc hình hộp, tổng ba cạnh xuất phát từ $A$ bằng đường chéo $\overrightarrow{AC'}$.`), ask: { kind: "choice", options: ["$\\overrightarrow{AC'}$", "$\\overrightarrow{AC}$", "$\\overrightarrow{AB'}$"], correct: 0 } },
      luyen(R`Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=3$, $AD=4$, $AA'=12$. Tính $\left|\overrightarrow{AB}+\overrightarrow{AD}+\overrightarrow{AA'}\right|$.`, R`Độ dài bằng $13$.`, [{ expr: "(Matrix([3,0,0])+Matrix([0,4,0])+Matrix([0,0,12])).norm()", expect: "13" }], R`Tổng là $\overrightarrow{AC'}$ nên độ dài là $\sqrt{9+16+144}=13$.`),
      luyen(R`Cho $AB=2$ và $AC=4$ vuông góc nhau tại $A$, $M$ là trung điểm $BC$. Tính $AM$ bằng cách dùng $\overrightarrow{AM}=\frac12\left(\overrightarrow{AB}+\overrightarrow{AC}\right)$.`, R`Độ dài bằng $\sqrt5$.`, [{ expr: "(Matrix([2,0,0])+Matrix([0,4,0])).norm()/2", expect: "sqrt(5)" }], R`Vectơ tổng có độ dài $\sqrt{4+16}=2\sqrt5$ và một nửa của nó là $\sqrt5$.`),
    ],
    { topicId: "vector" }),
  bai("phan-tich-vecto", "Biểu diễn một vectơ theo ba vectơ không đồng phẳng",
    R`Trong hình hộp $ABCD.A'B'C'D'$, đặt $\vec a=\overrightarrow{AB}$, $\vec b=\overrightarrow{AD}$, $\vec c=\overrightarrow{AA'}$. Mọi vectơ trong không gian đều viết được duy nhất dưới dạng $x\vec a+y\vec b+z\vec c$. Để tìm các hệ số, đi từ điểm đầu đến điểm cuối bằng các cạnh của hình hộp.`,
    [
      vd(R`Biểu diễn $\overrightarrow{BD'}$ theo $\vec a$, $\vec b$, $\vec c$.`,
        [
          buoc(R`Đi từ $B$ về $A$, rồi đến $D$, rồi lên $D'$: $\overrightarrow{BD'}=\overrightarrow{BA}+\overrightarrow{AD}+\overrightarrow{DD'}$.`, R`Chia đường đi thành các cạnh của hình hộp.`),
          buoc(R`Ta có $\overrightarrow{BA}=-\vec a$, $\overrightarrow{AD}=\vec b$, $\overrightarrow{DD'}=\vec c$ nên $\overrightarrow{BD'}=-\vec a+\vec b+\vec c$.`, R`Đổi chiều một cạnh thì đổi dấu vectơ.`),
        ],
        R`Kết quả là $\overrightarrow{BD'}=-\vec a+\vec b+\vec c$.`,
        [{ expr: "(-Matrix([1,0,0])+Matrix([0,1,0])+Matrix([0,0,1]))[0]", expect: "-1" }]),
      vd(R`Gọi $M$ là trung điểm $CC'$. Biểu diễn $\overrightarrow{AM}$ theo $\vec a$, $\vec b$, $\vec c$.`,
        [
          buoc(R`Ta có $\overrightarrow{AM}=\overrightarrow{AC}+\overrightarrow{CM}=\vec a+\vec b+\overrightarrow{CM}$.`, R`Đi từ $A$ đến $C$ trước rồi đến $M$.`),
          buoc(R`Vì $M$ là trung điểm của $CC'$ nên $\overrightarrow{CM}=\frac12\vec c$, và $\overrightarrow{AM}=\vec a+\vec b+\frac12\vec c$.`, R`Cạnh $CC'$ song song và bằng $AA'$ nên trung điểm của nó cho vectơ bằng một nửa $\vec c$.`),
        ],
        R`Kết quả là $\overrightarrow{AM}=\vec a+\vec b+\frac12\vec c$.`,
        [{ expr: "(Matrix([1,0,0])+Matrix([0,1,0])+Rational(1,2)*Matrix([0,0,1]))[2]", expect: "Rational(1,2)" }]),
    ],
    [
      luyen(R`Viết $\overrightarrow{DB'}=x\vec a+y\vec b+z\vec c$. Tính $x+y+z$.`, R`Tổng bằng $1$.`, [{ expr: "(Matrix([1,0,1])-Matrix([0,1,0])).dot(Matrix([1,1,1]))", expect: "1" }], R`Ta có $\overrightarrow{DB'}=\vec a-\vec b+\vec c$ nên $x+y+z=1-1+1=1$.`),
      luyen(R`Gọi $N$ là trung điểm $A'D'$. Viết $\overrightarrow{AN}=x\vec a+y\vec b+z\vec c$. Tìm $y$.`, R`Hệ số $y=\frac12$.`, [{ expr: "((Matrix([0,0,1])+Matrix([0,1,1]))/2)[1]", expect: "Rational(1,2)" }], R`Ta có $\overrightarrow{AN}=\overrightarrow{AA'}+\overrightarrow{A'N}=\vec c+\frac12\vec b$ nên $y=\frac12$.`),
      luyen(R`Cho $\overrightarrow{AB}=(3;\ 0;\ 0)$, $\overrightarrow{AC}=(0;\ 3;\ 0)$ và $G$ là trọng tâm tam giác $ABC$. Tính $AG$ bằng $\overrightarrow{AG}=\frac13\left(\overrightarrow{AB}+\overrightarrow{AC}\right)$.`, R`Độ dài bằng $\sqrt2$.`, [{ expr: "(Matrix([3,0,0])+Matrix([0,3,0])).norm()/3", expect: "sqrt(2)" }], R`Vectơ $\overrightarrow{AG}=(1;\ 1;\ 0)$ có độ dài $\sqrt2$.`),
    ],
    { topicId: "vector" }),
  bai("tich-vo-huong-hinh", "Tích vô hướng của hai vectơ trong hình",
    R`Tích vô hướng của hai vectơ khác $\vec0$ là $\vec a\cdot\vec b=|\vec a|\,|\vec b|\cos\varphi$ với $\varphi$ là góc giữa chúng. Tích bằng $0$ khi hai vectơ vuông góc. Ngoài ra $|\vec a+\vec b|^2=|\vec a|^2+2\vec a\cdot\vec b+|\vec b|^2$.`,
    [
      vd(R`Hình lập phương $ABCD.A'B'C'D'$ có cạnh $2$. Tính $\overrightarrow{AB}\cdot\overrightarrow{AC}$.`,
        [
          buoc(R`Ta có $|\overrightarrow{AB}|=2$, $|\overrightarrow{AC}|=2\sqrt2$ và góc $BAC=45^\circ$.`, R`Đoạn $AC$ là đường chéo của hình vuông cạnh $2$ nên dài $2\sqrt2$.`),
          buoc(R`Do đó tích bằng $2\cdot2\sqrt2\cdot\cos45^\circ=4$.`, R`Thay vào công thức với $\cos45^\circ=\frac{\sqrt2}{2}$.`),
        ],
        R`Tích vô hướng bằng $4$.`,
        [{ expr: "2*2*sqrt(2)*cos(pi/4)", expect: "4" }]),
      vd(R`Tứ diện đều $ABCD$. Chứng tỏ $\overrightarrow{AB}\cdot\overrightarrow{CD}=0$ bằng tọa độ $A(1;\ 1;\ 1)$, $B(1;\ -1;\ -1)$, $C(-1;\ 1;\ -1)$, $D(-1;\ -1;\ 1)$.`,
        [
          buoc(R`Ta có $\overrightarrow{AB}=(0;\ -2;\ -2)$ và $\overrightarrow{CD}=(0;\ -2;\ 2)$.`, R`Lấy tọa độ điểm cuối trừ điểm đầu.`),
          buoc(R`Tích vô hướng là $0+4-4=0$ nên hai cạnh đối vuông góc nhau.`, R`Tích vô hướng bằng $0$ thì hai vectơ vuông góc.`),
        ],
        R`Hai cạnh đối $AB$ và $CD$ vuông góc nhau.`,
        [{ expr: "Matrix([0,-2,-2]).dot(Matrix([0,-2,2]))", expect: "0" }]),
    ],
    [
      luyen(R`Cho $|\vec a|=3$, $|\vec b|=4$ và góc giữa hai vectơ bằng $60^\circ$. Tính $\vec a\cdot\vec b$.`, R`Tích vô hướng bằng $6$.`, [{ expr: "3*4*cos(pi/3)", expect: "6" }], R`Ta có $3\cdot4\cdot\cos60^\circ=12\cdot\frac12=6$.`),
      luyen(R`Cho $\vec a\cdot\vec b=-6$, $|\vec a|=3$, $|\vec b|=4$. Tính góc giữa hai vectơ theo đơn vị độ.`, R`Góc bằng $120$ độ.`, [{ expr: "acos(Rational(-6,12))*180/pi", expect: "120" }], R`Ta có $\cos\varphi=\frac{-6}{12}=-\frac12$ nên $\varphi=120^\circ$.`),
      luyen(R`Hai vectơ vuông góc có độ dài $3$ và $4$. Tính độ dài của tổng.`, R`Độ dài bằng $5$.`, [{ expr: "sqrt(3**2+4**2+2*0)", expect: "5" }], R`Vì tích vô hướng bằng $0$ nên $|\vec a+\vec b|^2=9+16=25$.`),
    ],
    { topicId: "vector" }),
  bai("dong-phang-3-vecto", "Ba vectơ đồng phẳng",
    R`Ba vectơ $\vec a$, $\vec b$, $\vec c$ đồng phẳng khi có thể viết $\vec c=m\vec a+n\vec b$ với $\vec a$, $\vec b$ không cùng phương. Bốn điểm $A$, $B$, $C$, $D$ đồng phẳng khi ba vectơ $\overrightarrow{AB}$, $\overrightarrow{AC}$, $\overrightarrow{AD}$ đồng phẳng.`,
    [
      vd(R`Cho $\overrightarrow{AB}=(1;\ 0;\ 0)$, $\overrightarrow{AC}=(0;\ 1;\ 0)$, $\overrightarrow{AD}=(2;\ 3;\ 0)$. Bốn điểm có đồng phẳng không?`,
        [
          buoc(R`Ta có $\overrightarrow{AD}=2\overrightarrow{AB}+3\overrightarrow{AC}$.`, R`So sánh từng tọa độ, tọa độ thứ ba cùng bằng $0$.`),
          buoc(R`Vậy $\overrightarrow{AD}$ viết được qua hai vectơ kia nên ba vectơ đồng phẳng.`, R`Đây chính là định nghĩa đồng phẳng.`),
        ],
        R`Bốn điểm đồng phẳng.`,
        [{ expr: "(Matrix([2,3,0])-2*Matrix([1,0,0])-3*Matrix([0,1,0])).norm()", expect: "0" }]),
      vd(R`Ba vectơ $\overrightarrow{AB}$, $\overrightarrow{AD}$, $\overrightarrow{AA'}$ của một hình hộp có đồng phẳng không?`,
        [
          buoc(R`Ba cạnh xuất phát từ một đỉnh của hình hộp không nằm trong cùng một mặt phẳng.`, R`Nếu chúng đồng phẳng thì hình hộp bị dẹt thành một hình phẳng.`),
          buoc(R`Chẳng hạn với hình hộp chữ nhật đơn vị, tích hỗn tạp bằng $1\ne0$ nên không đồng phẳng.`, R`Tích hỗn tạp bằng $0$ khi và chỉ khi ba vectơ đồng phẳng.`),
        ],
        R`Ba vectơ không đồng phẳng.`,
        [{ expr: "Matrix([1,0,0]).dot(Matrix([0,1,0]).cross(Matrix([0,0,1])))", expect: "1" }]),
    ],
    [
      luyen(R`Cho $\overrightarrow{AB}=(1;\ 0;\ 0)$, $\overrightarrow{AC}=(0;\ 1;\ 0)$, $\overrightarrow{AD}=(1;\ 2;\ m)$. Tìm $m$ để bốn điểm đồng phẳng.`, R`Giá trị cần tìm là $m=0$.`, [{ expr: "solve(Matrix([1,0,0]).dot(Matrix([0,1,0]).cross(Matrix([1,2,x]))), x)[0]", expect: "0" }], R`Cần $\overrightarrow{AD}$ nằm trong mặt phẳng của $\overrightarrow{AB}$, $\overrightarrow{AC}$, tức tọa độ thứ ba bằng $0$.`),
      { ...luyen(R`Cho $\vec c=2\vec a-\vec b$ với $\vec a$, $\vec b$ không cùng phương. Ba vectơ $\vec a$, $\vec b$, $\vec c$ có đồng phẳng không?`, R`Có, vì $\vec c$ viết được qua $\vec a$ và $\vec b$.`, [{ expr: "Matrix([1,0,0]).dot(Matrix([0,1,0]).cross(Matrix([2,-1,0])))", expect: "0" }], R`Một vectơ là tổ hợp tuyến tính của hai vectơ còn lại thì cả ba nằm trong cùng một mặt phẳng.`), ask: { kind: "choice", options: ["Có, vì $\\vec c$ viết được qua $\\vec a$ và $\\vec b$.", "Không, vì có ba vectơ khác nhau."], correct: 0 } },
      luyen(R`Cho $\vec a=(1;\ 1;\ 0)$, $\vec b=(0;\ 1;\ 1)$, $\vec c=(1;\ 2;\ k)$. Tìm $k$ để ba vectơ đồng phẳng.`, R`Giá trị cần tìm là $k=1$.`, [{ expr: "solve(Matrix([1,1,0]).dot(Matrix([0,1,1]).cross(Matrix([1,2,x]))), x)[0]", expect: "1" }], R`Cần $\vec c=\vec a+\vec b=(1;\ 2;\ 1)$ nên $k=1$.`),
    ],
    { topicId: "vector" }),
]);
