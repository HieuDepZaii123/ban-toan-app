/** Lớp 12, chi tiết thứ mười ba: tiếp diện của mặt cầu và bài toán thực tế trong Oxyz. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const tiepDienCau: GradeLesson = bai("tiep-dien-cau", "Tiếp diện của mặt cầu",
  R`Tiếp diện của mặt cầu $(S)$ tâm $I$ tại điểm $M_0\in(S)$ là mặt phẳng đi qua $M_0$ và nhận $\overrightarrow{IM_0}$ làm pháp tuyến. Mặt phẳng tiếp xúc với $(S)$ và song song với $(Q):\ Ax+By+Cz+D=0$ có dạng $Ax+By+Cz+D'=0$ với $D'\ne D$ và khoảng cách từ $I$ bằng $R$, và thường có hai giá trị của $D'$. Mặt phẳng tiếp xúc khi và chỉ khi khoảng cách từ tâm đến mặt phẳng bằng bán kính.`,
  [
    vd(R`Cho $(S):\ (x-1)^2+(y-2)^2+(z-3)^2=9$ và $M_0(3;\ 3;\ 5)$. Chứng tỏ $M_0\in(S)$ và viết tiếp diện tại $M_0$.`,
      [
        buoc(R`Ta có $(3-1)^2+(3-2)^2+(5-3)^2=4+1+4=9$ nên $M_0$ thuộc $(S)$.`, R`Điểm thuộc mặt cầu khi tọa độ thỏa phương trình.`),
        buoc(R`Vectơ $\overrightarrow{IM_0}=(2;\ 1;\ 2)$ là pháp tuyến nên tiếp diện là $2(x-3)+(y-3)+2(z-5)=0$.`, R`Tiếp diện vuông góc với bán kính tại tiếp điểm.`),
      ],
      R`Tiếp diện là $2x+y+2z-19=0$.`,
      [{ expr: "(3-1)**2+(3-2)**2+(5-3)**2", expect: "9" }, { expr: "2*3+3+2*5-19", expect: "0" }]),
    vd(R`Viết các mặt phẳng tiếp xúc với mặt cầu ở ví dụ trên và song song với $(Q):\ 2x+y+2z+1=0$.`,
      [
        buoc(R`Mặt phẳng có dạng $2x+y+2z+D'=0$, và khoảng cách từ $I(1;\ 2;\ 3)$ là $\frac{\left|10+D'\right|}{3}=3$.`, R`Thay tọa độ tâm vào vế trái: $2+2+6=10$, và mẫu là độ dài pháp tuyến $3$.`),
        buoc(R`Do đó $\left|10+D'\right|=9$, nên $D'=-1$ hoặc $D'=-19$.`, R`Phương trình giá trị tuyệt đối cho hai nghiệm, ứng với hai mặt phẳng ở hai phía của mặt cầu.`),
      ],
      R`Hai mặt phẳng là $2x+y+2z-1=0$ và $2x+y+2z-19=0$.`,
      [{ expr: "solve(10+x-9, x)[0]", expect: "-1" }, { expr: "-10-9", expect: "-19" }]),
  ],
  [
    luyen(R`Mặt cầu tâm $O$ bán kính $5$ và $M_0(3;\ 4;\ 0)$ thuộc mặt cầu. Tiếp diện tại $M_0$ có dạng $3x+4y+c=0$. Tìm $c$.`, R`Giá trị cần tìm là $c=-25$.`, [{ expr: "-(3*3+4*4)", expect: "-25" }], R`Tiếp diện là $3(x-3)+4(y-4)=0$ nên hằng số bằng $-9-16=-25$.`),
    luyen(R`Mặt cầu $x^2+y^2+z^2=4$ có hai tiếp diện song song với $2x-y+2z+3=0$ dạng $2x-y+2z+D'=0$. Tìm giá trị dương của $D'$.`, R`Giá trị cần tìm là $D'=6$.`, [{ expr: "2*sqrt(4+1+4)", expect: "6" }], R`Khoảng cách từ $O$ là $\frac{\left|D'\right|}{3}=2$ nên $\left|D'\right|=6$.`),
    { ...luyen(R`Cho mặt cầu $(S):\ x^2+y^2+z^2=9$. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`, [{ expr: "9/sqrt(4+4+1)", expect: "3" }], R`Mặt phẳng $z=3$ và $2x+2y+z-9=0$ cách $O$ đúng $3$ nên tiếp xúc, còn $x=4$ cách $O$ là $4>3$ và $x+y+z=3$ cách $O$ là $\sqrt3<3$ nên không tiếp xúc.`), ask: { kind: "truefalse", statements: [R`Mặt phẳng $x+y+z=3$ tiếp xúc với $(S)$.`, R`Mặt phẳng $2x+2y+z-9=0$ tiếp xúc với $(S)$.`, R`Mặt phẳng $x=4$ tiếp xúc với $(S)$.`, R`Mặt phẳng $z=3$ tiếp xúc với $(S)$.`], truth: [false, true, false, true] } },
    luyen(R`Mặt cầu tâm $O$ bán kính $3$ chứa $M_0(1;\ 2;\ 2)$. Tiếp diện tại $M_0$ có dạng $x+2y+2z+c=0$. Tìm $c$.`, R`Giá trị cần tìm là $c=-9$.`, [{ expr: "-(1+2*2+2*2)", expect: "-9" }], R`Tiếp diện là $(x-1)+2(y-2)+2(z-2)=0$ nên hằng số bằng $-1-4-4=-9$.`),
    { ...luyen(R`Mặt cầu tâm $I(1;\ 2;\ 3)$ bán kính $3$ chứa $M_0(2;\ 4;\ 5)$. Một lời giải viết tiếp diện tại $M_0$ nhận $\overrightarrow{OM_0}=(2;\ 4;\ 5)$ làm pháp tuyến. Nhận xét nào đúng?`, R`Sai vì pháp tuyến phải là $\overrightarrow{IM_0}=(1;\ 2;\ 2)$, từ tâm đến tiếp điểm.`, [{ expr: "(x+2*y+2*z-20).subs({x:2, y:4, z:5})", expect: "0" }, { expr: "(2-1)**2+(4-2)**2+(5-3)**2", expect: "9" }], R`Tiếp diện vuông góc với bán kính $IM_0$ nên pháp tuyến là $\overrightarrow{IM_0}=(1;\ 2;\ 2)$, không phải $\overrightarrow{OM_0}$. Phương trình là $(x-2)+2(y-4)+2(z-5)=0$, tức $x+2y+2z-20=0$.`), stars: 3, ask: { kind: "choice", options: [R`Sai vì pháp tuyến phải là $\overrightarrow{IM_0}=(1;\ 2;\ 2)$, từ tâm đến tiếp điểm.`, R`Đúng, vì pháp tuyến luôn đi từ gốc tọa độ đến tiếp điểm.`, R`Sai vì pháp tuyến phải là $\overrightarrow{M_0I}=(-1;\ -2;\ -2)$ và tiếp diện không đi qua $M_0$.`], correct: 0 } },
  ],
  { topicId: "analytic" });

export const ungDungOxyzThucTe: GradeLesson = bai("ung-dung-oxyz-thuc-te", "Bài toán thực tế: radar, máy bay không người lái và an toàn bay",
  R`Khi mô hình hóa bằng tọa độ, vùng quét của radar đặt tại gốc $O$ là hình cầu bán kính $R$, đường bay thẳng là một đường thẳng, và hai thiết bị bay là hai đường thẳng. Khoảng cách từ $O$ đến đường bay cho biết có vào vùng quét hay không, độ dài dây cung chia cho vận tốc cho thời gian ở trong vùng, và khoảng cách giữa hai đường chéo nhau là cận dưới của khoảng cách giữa hai thiết bị, đạt được khi cả hai cùng đến hai chân đường vuông góc chung. Đơn vị phải được thống nhất trước khi tính.`,
  [
    vd(R`Một radar đặt tại gốc $O$ có tầm quét $17$ km. Máy bay bay thẳng theo đường qua $A(0;\ 12;\ 9)$ với chỉ phương $(1;\ 0;\ 0)$ với vận tốc $480$ km/h (đơn vị tọa độ là km). Máy bay có vào vùng quét không và ở trong vùng bao lâu?`,
      [
        buoc(R`Khoảng cách từ $O$ đến đường bay là $\frac{\left|\left[\overrightarrow{OA},\vec u\right]\right|}{\left|\vec u\right|}=\left|(0;\ 9;\ -12)\right|=15$.`, R`Dùng công thức khoảng cách từ một điểm đến đường thẳng bằng tích có hướng.`),
        buoc(R`Vì $15<17$ nên máy bay vào vùng quét, và đoạn đường trong vùng là dây cung dài $2\sqrt{17^2-15^2}=16$ km.`, R`Dây cung bằng hai lần căn của hiệu bình phương bán kính và khoảng cách từ tâm.`),
        buoc(R`Thời gian trong vùng là $\frac{16}{480}$ giờ, tức $2$ phút.`, R`Chia quãng đường cho vận tốc rồi đổi giờ sang phút.`),
      ],
      R`Máy bay vào vùng quét và ở trong đó $2$ phút.`,
      [{ expr: "Matrix([0,12,9]).cross(Matrix([1,0,0])).norm()", expect: "15" }, { expr: "2*sqrt(289-225)", expect: "16" }, { expr: "16*60/480", expect: "2" }]),
    vd(R`Hai máy bay không người lái bay thẳng: chiếc thứ nhất qua $O$ với chỉ phương $(1;\ 0;\ 0)$, chiếc thứ hai qua $B(0;\ 3;\ 4)$ với chỉ phương $(0;\ 1;\ 0)$ (đơn vị mét). Khoảng cách an toàn tối thiểu là $3$ m. Hai đường bay có đạt yêu cầu không?`,
      [
        buoc(R`Hai chỉ phương không cùng phương và tích có hướng là $(0;\ 0;\ 1)$ có độ dài $1$.`, R`Hai đường thẳng không song song nên có thể chéo nhau.`),
        buoc(R`Tích hỗn tạp với $\overrightarrow{OB}=(0;\ 3;\ 4)$ bằng $4$, nên hai đường chéo nhau và khoảng cách giữa chúng là $\frac41=4$ m.`, R`Khoảng cách giữa hai đường chéo nhau bằng giá trị tuyệt đối của tích hỗn tạp chia cho độ dài tích có hướng.`),
      ],
      R`Khoảng cách gần nhất là $4$ m, lớn hơn $3$ m nên đạt yêu cầu.`,
      [{ expr: "Abs(Matrix([0,3,4]).dot(Matrix([1,0,0]).cross(Matrix([0,1,0]))))", expect: "4" }]),
  ],
  [
    { ...luyen(R`Radar đặt tại $O$ có tầm quét $10$ km, một máy bay bay thẳng theo đường qua $A(0;\ 6;\ 8)$ với chỉ phương $(1;\ 0;\ 0)$. Máy bay có vào vùng quét không?`, R`Máy bay chỉ chạm biên của vùng quét, không vào bên trong.`, [{ expr: "sqrt(36+64)", expect: "10" }], R`Khoảng cách từ $O$ đến đường bay là $\sqrt{36+64}=10$, bằng tầm quét nên đường bay tiếp xúc với biên.`), ask: { kind: "choice", options: ["Không bao giờ chạm vùng quét.", "Chỉ chạm biên của vùng quét.", "Đi qua bên trong vùng quét."], correct: 1 } },
    luyen(R`Radar tầm quét $13$ km, đường bay thẳng cách radar $5$ km. Tính quãng đường máy bay đi trong vùng quét.`, R`Quãng đường bằng $24$ km.`, [{ expr: "2*sqrt(169-25)", expect: "24" }], R`Dây cung dài $2\sqrt{13^2-5^2}=2\cdot12=24$ km.`),
    { ...luyen(R`Với hai máy bay không người lái ở ví dụ thứ hai và khoảng cách an toàn tối thiểu $5$ m, xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "Abs(Matrix([0,3,4]).dot(Matrix([1,0,0]).cross(Matrix([0,1,0]))))", expect: "4" }], R`Khoảng cách giữa hai đường chéo nhau là $4$ m nên nhỏ hơn $5$ m, hai đường không cắt nhau cũng không song song.`), ask: { kind: "truefalse", statements: [R`Hai đường bay song song.`, R`Hai đường bay không đạt yêu cầu an toàn $5$ m.`, R`Khoảng cách giữa hai đường bay bằng $4$ m.`, R`Hai đường bay cắt nhau.`], truth: [false, true, true, false] } },
    luyen(R`Hai máy bay không người lái bay cùng một độ cao (đơn vị tọa độ là mét), vị trí sau $t$ giây là $P_1(4t;\ 0;\ 1)$ và $P_2(0;\ 10-3t;\ 1)$. Tính khoảng cách nhỏ nhất giữa hai máy bay.`, R`Khoảng cách nhỏ nhất bằng $8$ m.`, [{ expr: "sqrt(100-60**2/(4*25))", expect: "8" }], R`Ta có $P_1P_2^2=16t^2+(10-3t)^2=25t^2-60t+100$, nhỏ nhất bằng $100-\frac{60^2}{4\cdot25}=64$ khi $t=\frac65$. Vậy khoảng cách nhỏ nhất là $8$ m.`),
    { ...luyen(R`Hai máy bay không người lái ở vị trí $A(0;\ 0;\ 1)$ và $B(3;\ 4;\ 13)$ (đơn vị km). Một lời giải viết: "Khoảng cách giữa hai máy bay là $\sqrt{3^2+4^2}=5$ km". Nhận xét nào đúng?`, R`Sai vì quên hiệu độ cao: $\sqrt{3^2+4^2+12^2}=13$ km.`, [{ expr: "sqrt(3**2+4**2+(13-1)**2)", expect: "13" }, { expr: "sqrt(3**2+4**2)", expect: "5" }], R`Khoảng cách trong không gian là $\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$. Hiệu độ cao là $13-1=12$ nên khoảng cách là $\sqrt{9+16+144}=13$ km; lời giải sai chỉ tính trên mặt phẳng ngang.`), stars: 3, ask: { kind: "choice", options: [R`Sai vì quên hiệu độ cao: $\sqrt{3^2+4^2+12^2}=13$ km.`, R`Đúng, vì máy bay bay trên mặt phẳng ngang nên bỏ qua độ cao.`, R`Sai vì khoảng cách là $3+4+12=19$ km, cộng ba hiệu tọa độ.`], correct: 0 } },
  ],
  { topicId: "analytic" });
