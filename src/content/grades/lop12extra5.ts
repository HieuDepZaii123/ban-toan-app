/** Lớp 12, phần chi tiết thứ năm: tích vô hướng, quan hệ song song và vuông góc trong không gian Oxyz. */
import type { GradeChapter } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const lop12QuanHeOxyz: GradeChapter = chuong("quan-he-oxyz", "Tích vô hướng, song song và vuông góc trong Oxyz", [
  bai("tich-vo-huong-kg", "Tích vô hướng và góc giữa hai vectơ trong không gian",
    R`Với $\vec a=(a_1;\ a_2;\ a_3)$ và $\vec b=(b_1;\ b_2;\ b_3)$, tích vô hướng là $\vec a\cdot\vec b=a_1b_1+a_2b_2+a_3b_3$ và độ dài là $|\vec a|=\sqrt{a_1^2+a_2^2+a_3^2}$. Góc $\varphi$ giữa hai vectơ khác $\vec0$ thỏa $\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|}$, và hai vectơ vuông góc khi tích vô hướng bằng $0$.`,
    [
      vd(R`Cho $\vec a=(1;\ 2;\ 2)$ và $\vec b=(2;\ -1;\ 0)$. Tính $|\vec a|$ và xét xem hai vectơ có vuông góc không.`,
        [
          buoc(R`Độ dài là $|\vec a|=\sqrt{1+4+4}=3$.`, R`Cộng bình phương ba tọa độ rồi lấy căn.`),
          buoc(R`Tích vô hướng là $1\cdot2+2\cdot(-1)+2\cdot0=0$ nên hai vectơ vuông góc.`, R`Hai vectơ vuông góc khi tích vô hướng bằng $0$.`),
        ],
        R`Độ dài bằng $3$ và hai vectơ vuông góc.`,
        [{ expr: "Matrix([1,2,2]).norm()", expect: "3" }, { expr: "Matrix([1,2,2]).dot(Matrix([2,-1,0]))", expect: "0" }]),
      vd(R`Tính góc giữa $\vec a=(1;\ 1;\ 0)$ và $\vec b=(0;\ 1;\ 1)$.`,
        [
          buoc(R`Tích vô hướng là $0+1+0=1$, và $|\vec a|=|\vec b|=\sqrt2$.`, R`Tính tử và mẫu của $\cos\varphi$.`),
          buoc(R`Do đó $\cos\varphi=\frac{1}{\sqrt2\cdot\sqrt2}=\frac12$ nên $\varphi=60^\circ$.`, R`Đây là giá trị lượng giác quen thuộc.`),
        ],
        R`Góc giữa hai vectơ bằng $60^\circ$.`,
        [{ expr: "acos(1/(sqrt(2)*sqrt(2)))*180/pi", expect: "60" }]),
    ],
    [
      luyen(R`Tìm $m$ để $\vec a=(1;\ m;\ 2)$ vuông góc với $\vec b=(2;\ 1;\ 1)$.`, R`Giá trị cần tìm là $m=-4$.`, [{ expr: "solve(1*2+x*1+2*1, x)[0]", expect: "-4" }], R`Cần $1\cdot2+m\cdot1+2\cdot1=0$ nên $m=-4$.`),
      luyen(R`Tính tích vô hướng của $(3;\ -1;\ 2)$ và $(1;\ 4;\ 2)$.`, R`Tích vô hướng bằng $3$.`, [{ expr: "Matrix([3,-1,2]).dot(Matrix([1,4,2]))", expect: "3" }], R`Ta có $3\cdot1+(-1)\cdot4+2\cdot2=3-4+4=3$.`),
      luyen(R`Tính góc giữa $(1;\ 0;\ 0)$ và $(1;\ 1;\ \sqrt2)$ theo đơn vị độ.`, R`Góc bằng $60$ độ.`, [{ expr: "acos(1/(1*sqrt(1+1+2)))*180/pi", expect: "60" }], R`Tích vô hướng là $1$, $|(1;\ 1;\ \sqrt2)|=2$ nên $\cos\varphi=\frac12$ và $\varphi=60^\circ$.`),
      luyen(R`Tìm giá trị dương của $m$ để góc giữa $\vec a=(1;\ 1;\ 0)$ và $\vec b=(m;\ 0;\ 1)$ bằng $60^\circ$.`, R`Giá trị cần tìm là $m=1$.`, [{ expr: "Max(*solve(4*x**2-2*(x**2+1), x))", expect: "1" }], R`Từ $\cos 60^\circ=\frac{m}{\sqrt2\cdot\sqrt{m^2+1}}=\frac12$ ta được $4m^2=2(m^2+1)$, tức $m^2=1$. Vì $m$ dương nên $m=1$ (giá trị $m=-1$ cho góc $120^\circ$).`),
      { ...luyen(R`Cho $\vec a=(1;\ 0;\ 1)$ và $\vec b=(0;\ 1;\ 1)$. Một lời giải viết: "$\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a|+|\vec b|}=\frac{1}{2\sqrt2}$". Kết quả đúng là gì?`, R`Đáp án đúng: $\cos\varphi=\frac12$, vì mẫu số là tích hai độ dài.`, [{ expr: "Matrix([1,0,1]).dot(Matrix([0,1,1]))/(Matrix([1,0,1]).norm()*Matrix([0,1,1]).norm())", expect: "1/2" }, { expr: "Matrix([1,0,1]).norm()*Matrix([0,1,1]).norm()", expect: "2" }], R`Công thức là $\cos\varphi=\frac{\vec a\cdot\vec b}{|\vec a||\vec b|}$ với mẫu là tích hai độ dài, không phải tổng. Ta có $\vec a\cdot\vec b=1$ và $|\vec a||\vec b|=\sqrt2\cdot\sqrt2=2$ nên $\cos\varphi=\frac12$.`), stars: 3, ask: { kind: "choice", options: [R`$\cos\varphi=\frac{1}{2\sqrt2}$, đúng như lời giải nêu.`, R`$\cos\varphi=1$, vì tích vô hướng bằng $1$.`, R`$\cos\varphi=\frac12$, vì mẫu số là tích hai độ dài.`], correct: 2 } },
    ],
    { topicId: "analytic" }),
  bai("goc-hai-dt-kg", "Góc giữa hai đường thẳng trong không gian",
    R`Góc $\varphi$ giữa hai đường thẳng có vectơ chỉ phương $\vec{u_1}$ và $\vec{u_2}$ thỏa $\cos\varphi=\frac{|\vec{u_1}\cdot\vec{u_2}|}{|\vec{u_1}|\,|\vec{u_2}|}$ với $0^\circ\le\varphi\le90^\circ$. Hai đường vuông góc khi $\vec{u_1}\cdot\vec{u_2}=0$, và song song hoặc trùng khi hai chỉ phương cùng phương.`,
    [
      vd(R`Tính góc giữa hai đường thẳng có chỉ phương $(1;\ 1;\ 0)$ và $(1;\ 0;\ 1)$.`,
        [
          buoc(R`Tích vô hướng là $1$ và mỗi chỉ phương có độ dài $\sqrt2$.`, R`Tính tử số và độ dài từng vectơ.`),
          buoc(R`Do đó $\cos\varphi=\frac{1}{2}$ và $\varphi=60^\circ$.`, R`Dùng trị tuyệt đối để góc không vượt quá $90^\circ$.`),
        ],
        R`Góc giữa hai đường bằng $60^\circ$.`,
        [{ expr: "Abs(1*1+1*0+0*1)/(sqrt(2)*sqrt(2))", expect: "Rational(1,2)" }]),
      vd(R`Tìm $m$ để hai đường có chỉ phương $(1;\ 1;\ m)$ và $(1;\ 2;\ -1)$ vuông góc.`,
        [
          buoc(R`Cần $1\cdot1+1\cdot2+m\cdot(-1)=0$.`, R`Hai đường vuông góc khi tích vô hướng hai chỉ phương bằng $0$.`),
          buoc(R`Suy ra $3-m=0$ nên $m=3$.`, R`Giải phương trình bậc nhất theo $m$.`),
        ],
        R`Giá trị cần tìm là $m=3$.`,
        [{ expr: "solve(1*1+1*2+x*(-1), x)[0]", expect: "3" }]),
    ],
    [
      luyen(R`Tính góc giữa hai đường có chỉ phương $(1;\ 1;\ 0)$ và $(0;\ 1;\ 0)$ theo đơn vị độ.`, R`Góc bằng $45$ độ.`, [{ expr: "acos(Abs(1*0+1*1+0*0)/(sqrt(2)*1))*180/pi", expect: "45" }], R`Tích vô hướng là $1$, độ dài là $\sqrt2$ và $1$, nên $\cos\varphi=\frac{1}{\sqrt2}$ và $\varphi=45^\circ$.`),
      luyen(R`Tìm $m$ để hai đường có chỉ phương $(m;\ 1;\ 2)$ và $(1;\ -3;\ 1)$ vuông góc.`, R`Giá trị cần tìm là $m=1$.`, [{ expr: "solve(x*1+1*(-3)+2*1, x)[0]", expect: "1" }], R`Cần $m-3+2=0$ nên $m=1$.`),
      { ...luyen(R`Hai đường thẳng có chỉ phương $(1;\ 2;\ 3)$ và $(2;\ 4;\ 6)$. Hai chỉ phương có quan hệ gì?`, R`Hai chỉ phương cùng phương.`, [{ expr: "Matrix([1,2,3]).cross(Matrix([2,4,6])).norm()", expect: "0" }], R`Vì $(2;\ 4;\ 6)=2\cdot(1;\ 2;\ 3)$ nên tích có hướng bằng $\vec0$, hai đường song song hoặc trùng nhau, không vuông góc.`), ask: { kind: "choice", options: ["Hai chỉ phương cùng phương.", "Hai chỉ phương vuông góc.", "Không cùng phương và không vuông góc."], correct: 0 } },
      { ...luyen(R`Hai đường thẳng có vectơ chỉ phương $(1;\ 1;\ 0)$ và $(-1;\ 0;\ 1)$. Góc giữa hai đường thẳng đó bằng bao nhiêu?`, R`Góc bằng $60^\circ$.`, [{ expr: "acos(abs(Matrix([1,1,0]).dot(Matrix([-1,0,1])))/(sqrt(2)*sqrt(2)))*180/pi", expect: "60" }], R`Cô-sin góc giữa hai vectơ là $\frac{-1}{2}$, nhưng góc giữa hai đường thẳng không tù nên lấy giá trị tuyệt đối $\frac12$, tức góc là $60^\circ$ chứ không phải $120^\circ$.`), ask: { kind: "choice", options: [R`$60^\circ$`, R`$120^\circ$`, R`$30^\circ$`], correct: 0 } },
      { ...luyen(R`Hai đường thẳng có vectơ chỉ phương $\vec u_1=(1;\ 1;\ 0)$ và $\vec u_2=(-1;\ 0;\ 1)$. Một lời giải viết: "$\cos=\frac{-1}{\sqrt2\cdot\sqrt2}=-\frac12$ nên góc giữa hai đường thẳng bằng $120^\circ$". Kết quả đúng là gì?`, R`Góc bằng $60^\circ$, vì lấy $|\cos|=\frac12$.`, [{ expr: "Abs(Matrix([1,1,0]).dot(Matrix([-1,0,1])))/(Matrix([1,1,0]).norm()*Matrix([-1,0,1]).norm())", expect: "1/2" }, { expr: "Matrix([1,1,0]).dot(Matrix([-1,0,1]))", expect: "-1" }], R`Góc giữa hai đường thẳng nằm trong $[0^\circ;\ 90^\circ]$ nên dùng giá trị tuyệt đối: $\cos\varphi=\frac{|\vec u_1\cdot\vec u_2|}{|\vec u_1||\vec u_2|}=\frac{|-1|}{2}=\frac12$, suy ra $\varphi=60^\circ$.`), stars: 3, ask: { kind: "choice", options: [R`Góc bằng $120^\circ$, đúng như lời giải nêu.`, R`Góc bằng $60^\circ$, vì lấy $|\cos|=\frac12$.`, R`Góc bằng $30^\circ$, vì $\sin\varphi=\frac12$.`], correct: 1 } },
    ],
    { topicId: "analytic" }),
  bai("song-song-vuong-goc-mp", "Hai mặt phẳng song song, vuông góc và góc giữa chúng",
    R`Hai mặt phẳng $(P):\ A_1x+B_1y+C_1z+D_1=0$ và $(Q):\ A_2x+B_2y+C_2z+D_2=0$ song song khi hai pháp tuyến cùng phương và hai mặt không trùng nhau, vuông góc khi $\vec{n_1}\cdot\vec{n_2}=0$. Góc giữa chúng thỏa $\cos\varphi=\frac{|\vec{n_1}\cdot\vec{n_2}|}{|\vec{n_1}|\,|\vec{n_2}|}$.`,
    [
      vd(R`Xét vị trí của $(P):\ x+2y-z+1=0$ và $(Q):\ 2x+4y-2z+5=0$.`,
        [
          buoc(R`Hai pháp tuyến $(1;\ 2;\ -1)$ và $(2;\ 4;\ -2)$ cùng phương vì tích có hướng bằng $\vec0$.`, R`Pháp tuyến của $(Q)$ gấp đôi pháp tuyến của $(P)$.`),
          buoc(R`Viết $(Q)$ thành $x+2y-z+\frac52=0$ có hằng số khác $1$, nên hai mặt không trùng nhau.`, R`Chia hai vế của $(Q)$ cho $2$ để cùng hệ số với $(P)$.`),
        ],
        R`Hai mặt phẳng song song.`,
        [{ expr: "Matrix([1,2,-1]).cross(Matrix([2,4,-2])).norm()", expect: "0" }]),
      vd(R`Tìm $m$ để $(P):\ x+y+z=0$ vuông góc với $(Q):\ 2x-y+mz+1=0$.`,
        [
          buoc(R`Pháp tuyến là $(1;\ 1;\ 1)$ và $(2;\ -1;\ m)$.`, R`Lấy hệ số của $x$, $y$, $z$ trong từng phương trình.`),
          buoc(R`Cần $1\cdot2+1\cdot(-1)+1\cdot m=0$ nên $m=-1$.`, R`Hai mặt vuông góc khi tích vô hướng hai pháp tuyến bằng $0$.`),
        ],
        R`Giá trị cần tìm là $m=-1$.`,
        [{ expr: "solve(1*2+1*(-1)+1*x, x)[0]", expect: "-1" }]),
    ],
    [
      luyen(R`Tính góc giữa $(P):\ \sqrt3x+y=0$ và $(Q):\ y=0$ theo đơn vị độ.`, R`Góc bằng $60$ độ.`, [{ expr: "acos(Abs(sqrt(3)*0+1*1+0*0)/(2*1))*180/pi", expect: "60" }], R`Pháp tuyến $(\sqrt3;\ 1;\ 0)$ có độ dài $2$ và $(0;\ 1;\ 0)$ có độ dài $1$, nên $\cos\varphi=\frac12$ và $\varphi=60^\circ$.`),
      luyen(R`Tìm $m$ để $(P):\ x+my+2z-1=0$ song song với $(Q):\ 2x+4y+4z+3=0$.`, R`Giá trị cần tìm là $m=2$.`, [{ expr: "solve(x-4*Rational(1,2), x)[0]", expect: "2" }], R`Pháp tuyến $(2;\ 4;\ 4)$ gấp đôi $(1;\ 2;\ 2)$ nên $m=2$, và hằng số $-1$ không tỉ lệ với $\frac32$ nên hai mặt không trùng.`),
      { ...luyen(R`Hai mặt phẳng $2x-y+z=0$ và $x+y-z=0$ có quan hệ gì?`, R`Hai mặt phẳng vuông góc.`, [{ expr: "2*1+(-1)*1+1*(-1)", expect: "0" }], R`Hai pháp tuyến $(2;\ -1;\ 1)$ và $(1;\ 1;\ -1)$ có tích vô hướng $2-1-1=0$.`), ask: { kind: "choice", options: ["Hai mặt phẳng vuông góc.", "Hai mặt phẳng song song.", "Cắt nhau nhưng không vuông góc."], correct: 0 } },
      { ...luyen(R`Cho ba mặt phẳng $(P):\ x+y-2z+1=0$, $(Q):\ 2x+2y-4z+3=0$ và $(R):\ x-y+z=0$. Xét tính đúng sai của từng ý.`, R`Ý a đúng, ý b sai, ý c sai, ý d đúng.`, [{ expr: "1*1+1*(-1)+(-2)*1", expect: "-2" }, { expr: "abs(3-2)/sqrt(2**2+2**2+4**2)", expect: "sqrt(6)/12" }], R`Hai pháp tuyến $(1;\ 1;\ -2)$ và $(2;\ 2;\ -4)$ cùng phương, mà $\frac12\neq\frac13$ nên $(P)$ song song và không trùng $(Q)$. Tích vô hướng hai pháp tuyến của $(P)$ và $(R)$ là $-2\neq0$ nên không vuông góc, và khoảng cách giữa $(P)$ và $(Q)$ là $\frac{|3-2|}{\sqrt{24}}=\frac{1}{2\sqrt6}$.`), ask: { kind: "truefalse", statements: [R`Hai mặt phẳng $(P)$ và $(Q)$ song song với nhau.`, R`Hai mặt phẳng $(P)$ và $(R)$ vuông góc với nhau.`, R`Hai mặt phẳng $(P)$ và $(Q)$ trùng nhau.`, R`Khoảng cách giữa $(P)$ và $(Q)$ bằng $\frac{1}{2\sqrt6}$.`], truth: [true, false, false, true] } },
      { ...luyen(R`Cho $(P):\ x+2y-z-1=0$ và $(Q):\ 2x+4y-2z-2=0$. Một lời giải viết: "Hai pháp tuyến $(1;\ 2;\ -1)$ và $(2;\ 4;\ -2)$ cùng phương nên hai mặt phẳng song song". Nhận xét nào đúng?`, R`Sai vì chia $(Q)$ cho $2$ được đúng $(P)$ nên hai mặt phẳng trùng nhau.`, [{ expr: "expand(2*(x+2*y-z-1))", expect: "2*x+4*y-2*z-2" }, { expr: "Matrix([1,2,-1]).cross(Matrix([2,4,-2])).norm()", expect: "0" }], R`Phương trình $(Q)$ chia cho $2$ cho $x+2y-z-1=0$, đúng bằng $(P)$. Pháp tuyến cùng phương chỉ cho song song hoặc trùng; ở đây hai mặt phẳng trùng nhau.`), stars: 3, ask: { kind: "choice", options: [R`Đúng, vì hai pháp tuyến cùng phương thì hai mặt phẳng luôn song song.`, R`Sai vì hai pháp tuyến cùng phương nên hai mặt phẳng vuông góc.`, R`Sai vì chia $(Q)$ cho $2$ được đúng $(P)$ nên hai mặt phẳng trùng nhau.`], correct: 2 } },
    ],
    { topicId: "analytic" }),
  bai("duong-mat-quan-he", "Đường thẳng và mặt phẳng: song song, vuông góc và góc",
    R`Đường thẳng $d$ có chỉ phương $\vec u$ và mặt phẳng $(P)$ có pháp tuyến $\vec n$. Khi $\vec u\cdot\vec n=0$, $d$ song song với $(P)$ nếu một điểm của $d$ không thuộc $(P)$, và nằm trong $(P)$ nếu điểm đó thuộc $(P)$. Khi $\vec u$ và $\vec n$ cùng phương, $d$ vuông góc với $(P)$. Góc $\varphi$ giữa $d$ và $(P)$ thỏa $\sin\varphi=\frac{|\vec u\cdot\vec n|}{|\vec u|\,|\vec n|}$.`,
    [
      vd(R`Đường thẳng $d$ qua $M(0;\ 0;\ 1)$ có chỉ phương $(1;\ 1;\ 1)$ và $(P):\ x-2y+z-3=0$. Xét vị trí của $d$ và $(P)$.`,
        [
          buoc(R`Pháp tuyến là $(1;\ -2;\ 1)$ và $\vec u\cdot\vec n=1-2+1=0$.`, R`Tích vô hướng bằng $0$ nên $d$ song song hoặc nằm trong $(P)$.`),
          buoc(R`Điểm $M$ có $0-0+1-3=-2\ne0$ nên không thuộc $(P)$.`, R`Thử điểm của $d$ vào phương trình của $(P)$.`),
        ],
        R`Đường thẳng $d$ song song với $(P)$.`,
        [{ expr: "Matrix([1,1,1]).dot(Matrix([1,-2,1]))", expect: "0" }, { expr: "0-0+1-3", expect: "-2" }]),
      vd(R`Tính góc giữa đường thẳng có chỉ phương $(0;\ 0;\ 1)$ và mặt phẳng $x+z=0$.`,
        [
          buoc(R`Pháp tuyến là $(1;\ 0;\ 1)$, tích vô hướng là $1$, độ dài là $1$ và $\sqrt2$.`, R`Lấy hệ số của $x$, $y$, $z$ làm pháp tuyến.`),
          buoc(R`Do đó $\sin\varphi=\frac{1}{\sqrt2}$ nên $\varphi=45^\circ$.`, R`Góc giữa đường và mặt dùng sin chứ không dùng cos.`),
        ],
        R`Góc giữa đường thẳng và mặt phẳng bằng $45^\circ$.`,
        [{ expr: "asin(Abs(0*1+0*0+1*1)/(1*sqrt(2)))*180/pi", expect: "45" }]),
    ],
    [
      luyen(R`Tìm $m$ để đường thẳng có chỉ phương $(1;\ 2;\ m)$ vuông góc với mặt phẳng có pháp tuyến $(2;\ 4;\ 6)$.`, R`Giá trị cần tìm là $m=3$.`, [{ expr: "solve(1*6-x*2, x)[0]", expect: "3" }], R`Chỉ phương phải cùng phương với pháp tuyến, nên $\frac{1}{2}=\frac{m}{6}$ và $m=3$.`),
      luyen(R`Tìm $m$ để đường thẳng có chỉ phương $(1;\ -1;\ 2)$ song song với mặt phẳng có pháp tuyến $(1;\ m;\ -1)$ (điểm của đường không thuộc mặt).`, R`Giá trị cần tìm là $m=-1$.`, [{ expr: "solve(1*1+(-1)*x+2*(-1), x)[0]", expect: "-1" }], R`Cần $\vec u\cdot\vec n=1-m-2=0$ nên $m=-1$.`),
      luyen(R`Tính góc giữa đường thẳng có chỉ phương $(1;\ 0;\ \sqrt3)$ và mặt phẳng $z=0$ theo đơn vị độ.`, R`Góc bằng $60$ độ.`, [{ expr: "asin(sqrt(3)/(2*1))*180/pi", expect: "60" }], R`Pháp tuyến $(0;\ 0;\ 1)$ cho $\sin\varphi=\frac{\sqrt3}{2}$, tức $\varphi=60^\circ$.`),
      luyen(R`Đường thẳng $d:\ x=1+t,\ y=a+mt,\ z=3-2t$ nằm trong mặt phẳng $(P):\ x+y+z-6=0$. Tính $a+m$.`, R`Tổng bằng $a+m=3$.`, [{ expr: "solve(1+x-2, x)[0]+solve(1+x+3-6, x)[0]", expect: "3" }], R`Chỉ phương của $d$ vuông góc với pháp tuyến nên $1+m-2=0$, tức $m=1$. Điểm $(1;\ a;\ 3)$ thuộc $(P)$ nên $1+a+3-6=0$, tức $a=2$.`),
      { ...luyen(R`Cho đường thẳng $d$ qua $A(1;\ 2;\ 3)$ có chỉ phương $\vec u=(1;\ 1;\ -1)$ và mặt phẳng $(P):\ x+y+2z-9=0$. Một lời giải viết: "$\vec u\cdot\vec n=1+1-2=0$ nên $d$ song song với $(P)$". Nhận xét nào đúng?`, R`Sai vì $A$ thuộc $(P)$ nên $d$ nằm trong $(P)$.`, [{ expr: "(x+y+2*z-9).subs({x:1, y:2, z:3})", expect: "0" }, { expr: "Matrix([1,1,-1]).dot(Matrix([1,1,2]))", expect: "0" }], R`Khi $\vec u\cdot\vec n=0$ thì $d$ song song hoặc nằm trong $(P)$. Thế $A$: $1+2+6-9=0$ nên $A\in(P)$, do đó $d$ nằm trong $(P)$ chứ không song song.`), stars: 3, ask: { kind: "choice", options: [R`Sai vì $A$ thuộc $(P)$ nên $d$ nằm trong $(P)$.`, R`Đúng, vì tích vô hướng $\vec u\cdot\vec n=0$ luôn cho $d$ song song với $(P)$.`, R`Sai vì $\vec u\cdot\vec n=0$ nên $d$ vuông góc với $(P)$.`], correct: 0 } },
    ],
    { topicId: "analytic" }),
]);
