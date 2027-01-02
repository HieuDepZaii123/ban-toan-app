import type { Pair, PlainConcept } from "./types.ts";

const R = String.raw;
const o = (vi: string, en: string): Pair => ({ vi, en });

export const analyticPlain: PlainConcept[] = [
  {
    id: "toa-do-oxyz",
    name: o("Tọa độ Oxyz: địa chỉ của một điểm trong không gian", "Oxyz coordinates: an address in space"),
    idea: o(
      R`Trên mặt phẳng cần hai số để chỉ một điểm, trong không gian cần ba: đi theo trục $Ox$, theo trục $Oy$, rồi lên theo trục $Oz$. Khoảng cách là định lí Pythagore dùng hai lần: $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$.`,
      R`In the plane two numbers locate a point; in space you need three: along $Ox$, along $Oy$, then up along $Oz$. Distance is Pythagoras used twice: $AB=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2+(z_B-z_A)^2}$.`,
    ),
    life: o(
      R`Lấy một góc phòng học, sát sàn, làm gốc. Bóng đèn cách bức tường thứ nhất $3$ m, cách bức tường thứ hai $4$ m và cao $2{,}5$ m thì có tọa độ $(3;4;2{,}5)$. Thiết bị bay giao hàng, thang máy tòa nhà, trò chơi ba chiều đều định vị bằng ba con số như vậy.`,
      R`Take a bottom corner of a classroom as the origin. A lamp $3$ m from the first wall, $4$ m from the second and $2.5$ m up has coordinates $(3,4,2.5)$. Delivery drones, lifts and three-dimensional games all place things with three numbers like this.`,
    ),
    use: [
      o("Chọn gốc và ba trục vuông góc với nhau, rồi ghi tọa độ từng điểm.", "Choose an origin and three perpendicular axes, then write down each point's coordinates."),
      o(R`Vectơ $\overrightarrow{AB}$ có tọa độ bằng tọa độ điểm cuối trừ tọa độ điểm đầu.`, R`The vector $\overrightarrow{AB}$ is the end point's coordinates minus the start point's.`),
      o(R`Độ dài, trung điểm làm như trên mặt phẳng, chỉ thêm thành phần $z$.`, R`Lengths and midpoints work as in the plane, with one more component $z$.`),
    ],
    worked: {
      ask: o(
        R`Căng một sợi dây thẳng từ điểm $A(1;0;0)$ trên sàn lên móc treo $B(3;3;6)$ ở trần nhà, đơn vị là mét. Dây dài bao nhiêu?`,
        R`A straight wire runs from $A(1,0,0)$ on the floor up to a hook $B(3,3,6)$ on the ceiling, in metres. How long is it?`,
      ),
      steps: [
        o(R`$\overrightarrow{AB}=(3-1;3-0;6-0)=(2;3;6)$.`, R`$\overrightarrow{AB}=(3-1,3-0,6-0)=(2,3,6)$.`),
        o(R`$AB=\sqrt{2^2+3^2+6^2}=\sqrt{49}=7$.`, R`$AB=\sqrt{2^2+3^2+6^2}=\sqrt{49}=7$.`),
      ],
      answer: o("Dây dài 7 mét.", "The wire is 7 metres long."),
    },
    trap: o(
      R`Quên thành phần $z$. $\sqrt{2^2+3^2}\approx 3{,}6$ chỉ là khoảng cách khi nhìn từ trên xuống, tức hình chiếu của dây trên sàn, không phải độ dài sợi dây.`,
      R`Leaving out the $z$ part. $\sqrt{2^2+3^2}\approx 3.6$ is only the distance seen from above, the wire's shadow on the floor, not the wire's length.`,
    ),
    check: {
      ask: o(R`Cho $A(1;2;3)$ và $B(3;2;1)$. Trung điểm của $AB$ là điểm nào?`, R`Given $A(1,2,3)$ and $B(3,2,1)$, what is the midpoint of $AB$?`),
      options: [o(R`$(2;2;2)$`, R`$(2,2,2)$`), o(R`$(1;0;-1)$`, R`$(1,0,-1)$`), o(R`$(4;4;4)$`, R`$(4,4,4)$`)],
      answer: 0,
      why: o(
        R`Trung điểm lấy trung bình từng tọa độ: $\left(\dfrac{1+3}{2};\dfrac{2+2}{2};\dfrac{3+1}{2}\right)=(2;2;2)$. Điểm $(1;0;-1)$ là một nửa của $\overrightarrow{AB}$, còn $(4;4;4)$ là cộng mà quên chia đôi.`,
        R`A midpoint averages each coordinate: $\left(\dfrac{1+3}{2},\dfrac{2+2}{2},\dfrac{3+1}{2}\right)=(2,2,2)$. The point $(1,0,-1)$ is half of $\overrightarrow{AB}$, and $(4,4,4)$ adds without halving.`,
      ),
    },
    checks: [
      { expr: "sqrt(2**2 + 3**2 + 6**2)", expect: "7" },
      { expr: "floor(10*sqrt(2**2 + 3**2) + Rational(1, 2))", expect: "36" },
      { expr: "Rational(1 + 3, 2) + Rational(2 + 2, 2) + Rational(3 + 1, 2)", expect: "6" },
    ],
  },
  {
    id: "mat-phang",
    name: o("Mặt phẳng: một điểm và một hướng vuông góc", "A plane: one point and one perpendicular direction"),
    idea: o(
      R`Một mặt phẳng được xác định bởi một điểm $M_0$ nằm trên nó và một vectơ $\vec{n}=(A;B;C)$ vuông góc với nó, gọi là vectơ pháp tuyến. Điểm $M$ thuộc mặt phẳng khi $\overrightarrow{M_0M}$ vuông góc với $\vec{n}$, tức $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$.`,
      R`A plane is fixed by one point $M_0$ on it and one vector $\vec{n}=(A,B,C)$ perpendicular to it, called a normal vector. A point $M$ lies on the plane when $\overrightarrow{M_0M}$ is perpendicular to $\vec{n}$, that is $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$.`,
    ),
    life: o(
      R`Nhìn một cái bàn học: chân bàn dựng vuông góc với mặt bàn, đóng vai vectơ pháp tuyến. Biết một điểm trên mặt bàn và hướng của chân bàn là biết mặt bàn nằm thế nào. Người xây nhà cũng mô tả mái dốc hay mặt sàn nghiêng theo cách này.`,
      R`Look at a desk: a leg standing perpendicular to the top plays the normal vector. Knowing one point on the top and the direction of the leg tells you exactly how the top sits. Builders describe a sloping roof or a tilted floor the same way.`,
    ),
    use: [
      o(R`Tìm một điểm $M_0$ nằm trên mặt phẳng.`, R`Find one point $M_0$ on the plane.`),
      o(R`Tìm vectơ pháp tuyến: đề cho sẵn, hoặc lấy tích có hướng của hai vectơ nằm trong mặt phẳng.`, R`Find a normal vector: given in the problem, or the cross product of two vectors lying in the plane.`),
      o(R`Thế vào $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$ rồi rút gọn. Thế lại $M_0$ để kiểm.`, R`Substitute into $A(x-x_0)+B(y-y_0)+C(z-z_0)=0$ and simplify. Plug $M_0$ back in to check.`),
    ],
    worked: {
      ask: o(R`Viết phương trình mặt phẳng đi qua $M_0(1;2;-1)$ và có vectơ pháp tuyến $\vec{n}=(2;-1;3)$.`, R`Write the equation of the plane through $M_0(1,2,-1)$ with normal vector $\vec{n}=(2,-1,3)$.`),
      steps: [
        o(R`$2(x-1)-(y-2)+3(z+1)=0$.`, R`$2(x-1)-(y-2)+3(z+1)=0$.`),
        o(R`Khai triển: $2x-2-y+2+3z+3=0$, tức $2x-y+3z+3=0$.`, R`Expand: $2x-2-y+2+3z+3=0$, that is $2x-y+3z+3=0$.`),
        o(R`Kiểm bằng $M_0$: $2\cdot 1-2+3\cdot(-1)+3=0$, đúng.`, R`Check with $M_0$: $2\cdot 1-2+3\cdot(-1)+3=0$, as it should be.`),
      ],
      answer: o(R`$2x-y+3z+3=0$.`, R`$2x-y+3z+3=0$.`),
    },
    trap: o(
      R`Chỉ chép hệ số của pháp tuyến mà quên hằng số, viết thành $2x-y+3z=0$. Mặt phẳng đó đi qua gốc tọa độ $O$, không đi qua $M_0$. Luôn thế lại điểm đã cho vào phương trình để kiểm.`,
      R`Copying the normal's coefficients and forgetting the constant, as in $2x-y+3z=0$. That plane passes through the origin $O$, not through $M_0$. Always plug the given point back in.`,
    ),
    check: {
      ask: o(R`Mặt phẳng $x+2y-2z+5=0$ có một vectơ pháp tuyến là vectơ nào?`, R`Which vector is a normal vector of the plane $x+2y-2z+5=0$?`),
      options: [o(R`$(1;2;-2)$`, R`$(1,2,-2)$`), o(R`$(1;2;5)$`, R`$(1,2,5)$`), o(R`$(2;1;-2)$`, R`$(2,1,-2)$`)],
      answer: 0,
      why: o(
        R`Vectơ pháp tuyến là bộ hệ số của $x$, $y$, $z$: $(1;2;-2)$. Số $5$ là hằng số, không thuộc vectơ, còn $(2;1;-2)$ đã đổi chỗ hai hệ số đầu.`,
        R`A normal vector is the coefficients of $x$, $y$, $z$: $(1,2,-2)$. The $5$ is the constant and not part of the vector, and $(2,1,-2)$ swaps the first two coefficients.`,
      ),
    },
    checks: [
      { expr: "expand(2*(x - 1) - (y - 2) + 3*(z + 1))", expect: "2*x - y + 3*z + 3" },
      { expr: "2*1 - 2 + 3*(-1) + 3", expect: "0" },
    ],
  },
  {
    id: "khoang-cach-mat-phang",
    name: o("Khoảng cách từ điểm đến mặt phẳng", "Distance from a point to a plane"),
    idea: o(
      R`Đường ngắn nhất từ điểm $M$ đến mặt phẳng $(P): Ax+By+Cz+D=0$ đi theo hướng pháp tuyến. Công thức $d(M,(P))=\dfrac{|Ax_M+By_M+Cz_M+D|}{\sqrt{A^2+B^2+C^2}}$ nghĩa là: thế điểm vào vế trái, lấy trị tuyệt đối, rồi chia cho độ dài pháp tuyến.`,
      R`The shortest way from a point $M$ to a plane $(P): Ax+By+Cz+D=0$ runs along the normal. The formula $d(M,(P))=\dfrac{|Ax_M+By_M+Cz_M+D|}{\sqrt{A^2+B^2+C^2}}$ means: plug the point into the left side, take the absolute value, and divide by the length of the normal.`,
    ),
    life: o(
      R`Một tấm pin mặt trời được đặt nghiêng trên mái nhà. Camera gắn ở một điểm trên tường cần chĩa thẳng góc vào mặt tấm pin; quãng ngắn nhất từ camera tới tấm pin chính là khoảng cách từ một điểm tới một mặt phẳng.`,
      R`A solar panel sits tilted on a roof. A camera on the wall has to point straight at the panel's face; the shortest stretch from the camera to the panel is exactly the distance from a point to a plane.`,
    ),
    use: [
      o(R`Đưa mặt phẳng về dạng $Ax+By+Cz+D=0$: chuyển hết các số hạng sang một vế.`, R`Bring the plane to the form $Ax+By+Cz+D=0$: move every term to one side.`),
      o("Thế tọa độ của điểm vào vế trái, lấy trị tuyệt đối.", "Put the point's coordinates into the left side and take the absolute value."),
      o(R`Chia kết quả cho $\sqrt{A^2+B^2+C^2}$.`, R`Divide the result by $\sqrt{A^2+B^2+C^2}$.`),
    ],
    worked: {
      ask: o(R`Tính khoảng cách từ $M(1;-2;3)$ đến mặt phẳng $(P): 2x-y+2z-1=0$.`, R`Find the distance from $M(1,-2,3)$ to the plane $(P): 2x-y+2z-1=0$.`),
      steps: [
        o(R`Tử: $|2\cdot 1-(-2)+2\cdot 3-1|=|9|=9$.`, R`Top: $|2\cdot 1-(-2)+2\cdot 3-1|=|9|=9$.`),
        o(R`Mẫu: $\sqrt{2^2+(-1)^2+2^2}=\sqrt{9}=3$.`, R`Bottom: $\sqrt{2^2+(-1)^2+2^2}=\sqrt{9}=3$.`),
      ],
      answer: o(R`$d=\dfrac{9}{3}=3$.`, R`$d=\dfrac{9}{3}=3$.`),
    },
    trap: o(
      R`Thế điểm vào khi mặt phẳng chưa về dạng bằng $0$. Với $2x-y+2z=1$, nếu chỉ thế vào vế trái được $10$ rồi chia $3$ là sai; phải thế vào $2x-y+2z-1$ để được $9$. Một lỗi khác là quên chia cho độ dài pháp tuyến.`,
      R`Plugging in before the plane is in the form equal to $0$. For $2x-y+2z=1$, putting the point into the left side alone gives $10$, and dividing by $3$ is wrong; you must use $2x-y+2z-1$, which gives $9$. Another slip is forgetting to divide by the normal's length.`,
    ),
    check: {
      ask: o(R`Khoảng cách từ gốc tọa độ $O$ đến mặt phẳng $x+2y+2z-6=0$ là bao nhiêu?`, R`What is the distance from the origin $O$ to the plane $x+2y+2z-6=0$?`),
      options: [o("2", "2"), o("6", "6"), o(R`$\dfrac{2}{3}$`, R`$\dfrac{2}{3}$`)],
      answer: 0,
      why: o(
        R`Thế $O$ vào được $|-6|=6$, độ dài pháp tuyến là $\sqrt{1+4+4}=3$, nên $d=2$. Số $6$ là quên chia, còn $\dfrac{2}{3}=\dfrac{6}{9}$ là chia nhầm cho bình phương độ dài.`,
        R`Plugging in $O$ gives $|-6|=6$ and the normal has length $\sqrt{1+4+4}=3$, so $d=2$. The $6$ forgets to divide, and $\dfrac{2}{3}=\dfrac{6}{9}$ divides by the squared length by mistake.`,
      ),
    },
    checks: [
      { expr: "Abs(2*1 - (-2) + 2*3 - 1)/sqrt(2**2 + (-1)**2 + 2**2)", expect: "3" },
      { expr: "2*1 - (-2) + 2*3", expect: "10" },
      { expr: "Abs(-6)/sqrt(1 + 4 + 4)", expect: "2" },
      { expr: "Rational(6, 1 + 4 + 4)", expect: "Rational(2, 3)" },
    ],
  },
];
