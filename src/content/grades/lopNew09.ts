/** Bài bổ sung lớp 9: trục căn thức ở mẫu, vị trí tương đối trong đường tròn, đường tròn ngoại tiếp và nội tiếp tam giác, đa giác đều và phép quay. */
import { num } from "./lopNewShared.ts";
import type { GradeChapter, GradeLesson } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";

const R = String.raw;

export const trucCanMau: GradeLesson = bai(
  "truc-can-mau",
  "Trục căn thức ở mẫu",
  R`Trục căn thức ở mẫu là biến đổi để mẫu của phân thức không còn chứa căn. Với mẫu $\sqrt{b}$, ta nhân cả tử và mẫu với $\sqrt{b}$. Với mẫu $\sqrt{a}+\sqrt{b}$ hoặc $\sqrt{a}-\sqrt{b}$, ta nhân cả tử và mẫu với biểu thức liên hợp của mẫu, vì $(\sqrt{a}-\sqrt{b})(\sqrt{a}+\sqrt{b})=a-b$.`,
  [
    vd(
      R`Trục căn thức ở mẫu của $\frac{6}{\sqrt{3}}$.`,
      [
        buoc(R`Nhân cả tử và mẫu với $\sqrt{3}$, được $\frac{6\sqrt{3}}{\sqrt{3}\cdot\sqrt{3}}=\frac{6\sqrt{3}}{3}$.`, R`Nhân tử và mẫu với cùng một số khác $0$ thì giá trị phân thức không đổi, còn mẫu thành $\sqrt{3}\cdot\sqrt{3}=3$.`),
        buoc(R`Rút gọn cho $3$ được $2\sqrt{3}$.`, R`Tử $6\sqrt{3}$ và mẫu $3$ cùng chia hết cho $3$.`),
      ],
      R`Kết quả là $2\sqrt{3}$.`,
      [{ expr: "6/sqrt(3)", expect: "2*sqrt(3)" }],
    ),
    vd(
      R`Trục căn thức ở mẫu của $\frac{4}{\sqrt{5}-1}$.`,
      [
        buoc(R`Biểu thức liên hợp của $\sqrt{5}-1$ là $\sqrt{5}+1$. Nhân cả tử và mẫu với $\sqrt{5}+1$.`, R`Tích của một tổng và hiệu tương ứng sẽ làm mất căn ở mẫu.`),
        buoc(R`Mẫu trở thành $(\sqrt{5}-1)(\sqrt{5}+1)=5-1=4$, nên phân thức bằng $\frac{4(\sqrt{5}+1)}{4}$.`, R`Áp dụng hằng đẳng thức hiệu hai bình phương: $(\sqrt{5})^2-1^2=5-1$.`),
        buoc(R`Rút gọn cho $4$ được $\sqrt{5}+1$.`, R`Tử và mẫu có thừa số chung là $4$.`),
      ],
      R`Kết quả là $\sqrt{5}+1$.`,
      [{ expr: "4/(sqrt(5)-1)", expect: "sqrt(5)+1" }],
    ),
  ],
  [
    luyen(R`Trục căn thức ở mẫu của $\frac{10}{\sqrt{5}}$.`, R`Kết quả là $2\sqrt{5}$.`, [{ expr: "10/sqrt(5)", expect: "2*sqrt(5)" }], R`Nhân tử và mẫu với $\sqrt{5}$ được $\frac{10\sqrt{5}}{5}=2\sqrt{5}$.`),
    luyen(R`Trục căn thức ở mẫu của $\frac{3}{\sqrt{7}-2}$.`, R`Kết quả là $\sqrt{7}+2$.`, [{ expr: "3/(sqrt(7)-2)", expect: "sqrt(7)+2" }], R`Nhân với $\sqrt{7}+2$, mẫu thành $7-4=3$, rồi rút gọn cho $3$ được $\sqrt{7}+2$.`),
    luyen(R`Trục căn thức ở mẫu của $\frac{1}{\sqrt{3}+\sqrt{2}}$.`, R`Kết quả là $\sqrt{3}-\sqrt{2}$.`, [{ expr: "1/(sqrt(3)+sqrt(2))", expect: "sqrt(3)-sqrt(2)" }], R`Nhân với $\sqrt{3}-\sqrt{2}$, mẫu thành $3-2=1$, nên kết quả là $\sqrt{3}-\sqrt{2}$.`),
    {
      ...luyen(
        R`Hà trục căn thức $\frac{2}{\sqrt{3}+1}$ như sau: $\frac{2}{\sqrt{3}+1}=\frac{2(\sqrt{3}+1)}{3-1}=\sqrt{3}+1$. Lỗi sai nằm ở đâu?`,
        R`Phải nhân với biểu thức liên hợp $\sqrt{3}-1$, và kết quả đúng là $\sqrt{3}-1$.`,
        [{ expr: "2/(sqrt(3)+1)", expect: "sqrt(3)-1" }],
        R`Nhân với $\sqrt{3}+1$ thì mẫu là $(\sqrt{3}+1)^2$, không phải $3-1$. Nhân với $\sqrt{3}-1$ mẫu mới thành $3-1=2$, nên kết quả là $\sqrt{3}-1$.`,
      ),
      ask: {
        kind: "choice",
        options: [
          R`Không có lỗi, vì nhân tử và mẫu với $\sqrt{3}+1$ là đúng cách.`,
          R`Phải nhân với biểu thức liên hợp $\sqrt{3}-1$, và kết quả đúng là $\sqrt{3}-1$.`,
          R`Phải nhân tử và mẫu với $\sqrt{3}$, và kết quả là $\frac{2\sqrt{3}}{3+\sqrt{3}}$.`,
        ],
        correct: 1,
      },
    },
  ],
  { titleEn: "Rationalising the denominator" },
);

export const viTriDuongThangDuongTron: GradeLesson = bai(
  "vi-tri-dt-dtron",
  "Vị trí tương đối của đường thẳng và đường tròn",
  R`Cho đường tròn $(O;R)$ và đường thẳng $a$. Gọi $d$ là khoảng cách từ tâm $O$ đến $a$. Nếu $d<R$ thì $a$ cắt đường tròn tại hai điểm. Nếu $d=R$ thì $a$ tiếp xúc với đường tròn, có đúng một điểm chung và là tiếp tuyến. Nếu $d>R$ thì $a$ và đường tròn không giao nhau.`,
  [
    vd(
      R`Đường tròn $(O;5)$ và đường thẳng $a$ cách $O$ một khoảng bằng $3$. Xác định vị trí tương đối và tính độ dài dây cung mà $a$ cắt trên đường tròn.`,
      [
        buoc(R`Vì $d=3<R=5$ nên $a$ cắt đường tròn tại hai điểm $A$ và $B$.`, R`So sánh khoảng cách từ tâm đến đường thẳng với bán kính.`),
        buoc(R`Gọi $H$ là chân đường vuông góc kẻ từ $O$ đến $a$. Khi đó $OH=3$ và $H$ là trung điểm của $AB$, nên $AH=\sqrt{5^2-3^2}=4$.`, R`Tam giác $OAB$ cân tại $O$ nên đường cao $OH$ cũng là trung tuyến, và tam giác $OHA$ vuông tại $H$ để dùng Pythagore.`),
        buoc(R`Vậy $AB=2\cdot 4=8$.`, R`Dây cung gấp đôi đoạn $AH$ vì $H$ là trung điểm.`),
      ],
      R`Đường thẳng cắt đường tròn tại hai điểm và dây cung dài $8$.`,
      [{ expr: "2*sqrt(5**2-3**2)", expect: "8" }],
    ),
    vd(
      R`Điểm $O$ cách đường thẳng $a$ một khoảng bằng $6$. Với giá trị nào của bán kính $R$ thì đường tròn $(O;R)$ tiếp xúc với $a$, cắt $a$, hoặc không giao nhau với $a$?`,
      [
        buoc(R`Tiếp xúc khi $d=R$, tức $R=6$.`, R`Đường thẳng tiếp xúc khi khoảng cách từ tâm bằng bán kính.`),
        buoc(R`Cắt nhau khi $R>d$, tức $R>6$.`, R`Bán kính lớn hơn khoảng cách thì đường tròn vươn qua đường thẳng.`),
        buoc(R`Không giao nhau khi $R<d$, tức $0<R<6$.`, R`Bán kính nhỏ hơn khoảng cách thì đường tròn nằm hẳn về một phía của đường thẳng.`),
      ],
      R`Tiếp xúc khi $R=6$, cắt khi $R>6$, không giao nhau khi $R<6$.`,
      [{ expr: "solve(x-6, x)[0]", expect: "6" }],
    ),
  ],
  [
    num(luyen(R`Đường tròn $(O;7)$ và đường thẳng $a$ cách $O$ một khoảng $9$. Cần tăng bán kính thêm ít nhất bao nhiêu để $a$ trở thành tiếp tuyến?`, R`Cần tăng thêm $2$.`, [{ expr: "9-7", expect: "2" }], R`Ban đầu $d=9>R=7$ nên không giao nhau. Khi bán kính bằng $9$ thì $a$ tiếp xúc, tức tăng thêm $9-7=2$.`), 2),
    num(luyen(R`Đường thẳng $a$ cách tâm của đường tròn $(O;13)$ một khoảng $5$. Tính độ dài dây cung mà $a$ cắt trên đường tròn.`, R`Dây cung dài $24$.`, [{ expr: "2*sqrt(13**2-5**2)", expect: "24" }], R`Nửa dây cung là $\sqrt{13^2-5^2}=12$, nên dây cung dài $2\cdot 12=24$.`), 24),
    num(luyen(R`Đường thẳng $a$ cắt đường tròn $(O;10)$ tại $A$ và $B$ với $AB=12$. Tính khoảng cách từ $O$ đến $a$.`, R`Khoảng cách bằng $8$.`, [{ expr: "sqrt(10**2-(12/2)**2)", expect: "8" }], R`Chân đường vuông góc là trung điểm của $AB$ nên nửa dây là $6$. Khoảng cách là $\sqrt{10^2-6^2}=8$.`), 8),
    {
      ...luyen(
        R`Cho đường tròn $(O;5)$ và đường thẳng $a$ cách $O$ một khoảng $d$. Xét tính đúng sai của từng ý.`,
        R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
        [{ expr: "5-3", expect: "2" }, { expr: "7-5", expect: "2" }],
        R`Với $d=3<5$ đường thẳng cắt đường tròn tại hai điểm, và $d=5$ thì tiếp xúc. Với $d=7>5$ thì không có điểm chung. Nếu đường thẳng cắt đường tròn thì $d<5$ chứ không phải $d>5$.`,
      ),
      ask: {
        kind: "truefalse",
        statements: [
          R`Nếu $d=3$ thì $a$ cắt đường tròn tại hai điểm.`,
          R`Nếu $d=5$ thì $a$ là tiếp tuyến của đường tròn.`,
          R`Nếu $d=7$ thì $a$ cắt đường tròn tại một điểm.`,
          R`Nếu $a$ cắt đường tròn tại hai điểm thì $d>5$.`,
        ],
        truth: [true, true, false, false],
      },
    },
  ],
  { titleEn: "A line and a circle: relative positions", figure: "circle" },
);

export const viTriHaiDuongTron: GradeLesson = bai(
  "vi-tri-hai-dtron",
  "Vị trí tương đối của hai đường tròn",
  R`Cho hai đường tròn $(O;R)$ và $(O';r)$ với $R>r$ và khoảng cách hai tâm $d=OO'$ (nếu $R=r$ và $d=0$ thì hai đường tròn trùng nhau). Hai đường tròn ngoài nhau khi $d>R+r$ và tiếp xúc ngoài khi $d=R+r$. Chúng cắt nhau tại hai điểm khi $R-r<d<R+r$. Chúng tiếp xúc trong khi $d=R-r$ và đựng nhau khi $d<R-r$ (kể cả khi $d=0$, hai đường tròn đồng tâm).`,
  [
    vd(
      R`Hai đường tròn $(O;5)$ và $(O';3)$ có $OO'=8$. Xác định vị trí tương đối của chúng.`,
      [
        buoc(R`Tính tổng và hiệu hai bán kính: $R+r=5+3=8$ và $R-r=5-3=2$.`, R`Vị trí tương đối được quyết định bằng cách so khoảng cách hai tâm với tổng và hiệu hai bán kính.`),
        buoc(R`Vì $d=8=R+r$ nên hai đường tròn tiếp xúc ngoài.`, R`Khoảng cách hai tâm bằng tổng hai bán kính nên hai đường tròn chỉ chạm nhau tại một điểm nằm trên đoạn $OO'$.`),
      ],
      R`Hai đường tròn tiếp xúc ngoài.`,
      [{ expr: "5+3", expect: "8" }, { expr: "5-3", expect: "2" }],
    ),
    vd(
      R`Cho $(O;4)$ và $(O';9)$. Tìm khoảng cách $OO'$ để hai đường tròn tiếp xúc ngoài, tiếp xúc trong, và cắt nhau tại hai điểm.`,
      [
        buoc(R`Tiếp xúc ngoài khi $OO'=R+r=9+4=13$.`, R`Hai tâm cách nhau đúng bằng tổng hai bán kính.`),
        buoc(R`Tiếp xúc trong khi $OO'=R-r=9-4=5$.`, R`Đường tròn nhỏ nằm trong đường tròn lớn và chạm nó, nên hai tâm cách nhau bằng hiệu hai bán kính.`),
        buoc(R`Cắt nhau tại hai điểm khi $5<OO'<13$.`, R`Khoảng cách hai tâm nằm giữa hiệu và tổng hai bán kính.`),
      ],
      R`Tiếp xúc ngoài khi $OO'=13$, tiếp xúc trong khi $OO'=5$, cắt nhau khi $5<OO'<13$.`,
      [{ expr: "4+9", expect: "13" }, { expr: "9-4", expect: "5" }],
    ),
  ],
  [
    num(luyen(R`Hai đường tròn $(O;6)$ và $(O';2)$ có $OO'=10$. Khoảng cách ngắn nhất giữa hai điểm, mỗi điểm nằm trên một đường tròn, bằng bao nhiêu?`, R`Khoảng cách ngắn nhất bằng $2$.`, [{ expr: "10-6-2", expect: "2" }], R`Vì $10>6+2$ nên hai đường tròn ngoài nhau. Hai điểm gần nhau nhất nằm trên đoạn $OO'$, cách nhau $10-6-2=2$.`), 2),
    num(luyen(R`Hai đường tròn $(O;7)$ và $(O';3)$ tiếp xúc trong. Tính $OO'$.`, R`Khoảng cách hai tâm bằng $4$.`, [{ expr: "7-3", expect: "4" }], R`Tiếp xúc trong thì $OO'=R-r=7-3=4$.`), 4),
    num(luyen(R`Hai đường tròn $(O;5)$ và $(O';8)$ cắt nhau tại hai điểm. Khoảng cách $OO'$ là số nguyên. Có bao nhiêu giá trị có thể của $OO'$?`, R`Có $9$ giá trị.`, [{ expr: "(13-1)-(3+1)+1", expect: "9" }], R`Cắt nhau khi $8-5<OO'<8+5$, tức $3<OO'<13$. Các số nguyên là $4;\ 5;\ \ldots;\ 12$, tổng cộng $9$ số.`), 9),
    {
      ...luyen(
        R`Cho hai đường tròn $(O;5)$ và $(O';3)$ có $OO'=d$. Xét tính đúng sai của từng ý.`,
        R`Ý a đúng, ý b đúng, ý c sai, ý d sai.`,
        [{ expr: "5+3", expect: "8" }, { expr: "9-(5+3)", expect: "1" }],
        R`Với $d=8=5+3$ hai đường tròn tiếp xúc ngoài, và với $d=2=5-3$ thì tiếp xúc trong. Với $d=1<2$ đường tròn nhỏ nằm trong đường tròn lớn nên không cắt nhau. Với $d=9>8$ hai đường tròn ngoài nhau.`,
      ),
      ask: {
        kind: "truefalse",
        statements: [
          R`Nếu $d=8$ thì hai đường tròn tiếp xúc ngoài.`,
          R`Nếu $d=2$ thì hai đường tròn tiếp xúc trong.`,
          R`Nếu $d=1$ thì hai đường tròn cắt nhau tại hai điểm.`,
          R`Nếu $d=9$ thì hai đường tròn cắt nhau tại hai điểm.`,
        ],
        truth: [true, true, false, false],
      },
    },
  ],
  { titleEn: "Two circles: relative positions" },
);

const ngoaiNoiTiepTamGiac: GradeLesson = bai(
  "ngoai-noi-tiep-tg",
  "Đường tròn ngoại tiếp và nội tiếp tam giác",
  R`Đường tròn ngoại tiếp tam giác đi qua ba đỉnh, tâm của nó là giao điểm ba đường trung trực. Đường tròn nội tiếp tam giác tiếp xúc với ba cạnh, tâm của nó là giao điểm ba đường phân giác. Với tam giác vuông, tâm đường tròn ngoại tiếp là trung điểm cạnh huyền nên bán kính bằng nửa cạnh huyền. Với tam giác đều cạnh $a$ thì $R=\frac{a\sqrt{3}}{3}$ và $r=\frac{a\sqrt{3}}{6}$.`,
  [
    vd(
      R`Tam giác $ABC$ vuông tại $A$ có $AB=6$ và $AC=8$. Tính bán kính đường tròn ngoại tiếp và đường tròn nội tiếp.`,
      [
        buoc(R`Theo định lí Pythagore, $BC=\sqrt{6^2+8^2}=10$.`, R`Cạnh huyền của tam giác vuông tính từ hai cạnh góc vuông.`),
        buoc(R`Tâm đường tròn ngoại tiếp là trung điểm của $BC$ nên $R=\frac{10}{2}=5$.`, R`Góc $A$ vuông là góc nội tiếp chắn nửa đường tròn, nên $BC$ là đường kính.`),
        buoc(R`Diện tích tam giác là $\frac{1}{2}\cdot 6\cdot 8=24$. Nối tâm nội tiếp $I$ với ba đỉnh, tam giác chia thành ba tam giác có chiều cao cùng bằng $r$, nên $24=\frac{1}{2}r(6+8+10)=12r$.`, R`Khoảng cách từ $I$ đến mỗi cạnh đều bằng bán kính $r$ vì đường tròn tiếp xúc ba cạnh.`),
        buoc(R`Từ đó $r=2$.`, R`Chia hai vế của $24=12r$ cho $12$.`),
      ],
      R`Bán kính ngoại tiếp bằng $5$ và bán kính nội tiếp bằng $2$.`,
      [{ expr: "sqrt(6**2+8**2)/2", expect: "5" }, { expr: "solve(Rational(1,2)*x*(6+8+10)-24, x)[0]", expect: "2" }],
    ),
    vd(
      R`Tam giác đều $ABC$ cạnh $6$. Tính bán kính đường tròn ngoại tiếp và nội tiếp.`,
      [
        buoc(R`Đường cao của tam giác đều là $h=\frac{6\sqrt{3}}{2}=3\sqrt{3}$.`, R`Đường cao chia tam giác đều thành hai tam giác vuông có cạnh huyền $6$ và một cạnh góc vuông $3$.`),
        buoc(R`Ba đường trung trực, phân giác và trung tuyến trùng nhau, nên tâm chung chính là trọng tâm $G$.`, R`Trong tam giác đều, mỗi đường cao đồng thời là trung trực, phân giác và trung tuyến của cạnh tương ứng.`),
        buoc(R`Trọng tâm cách đỉnh $\frac{2}{3}h$ và cách cạnh đối $\frac{1}{3}h$, nên $R=\frac{2}{3}\cdot 3\sqrt{3}=2\sqrt{3}$ và $r=\frac{1}{3}\cdot 3\sqrt{3}=\sqrt{3}$.`, R`Trọng tâm chia mỗi trung tuyến theo tỉ lệ $2:1$ tính từ đỉnh.`),
      ],
      R`Bán kính ngoại tiếp bằng $2\sqrt{3}$ và bán kính nội tiếp bằng $\sqrt{3}$.`,
      [{ expr: "Rational(2,3)*3*sqrt(3)", expect: "2*sqrt(3)" }, { expr: "Rational(1,3)*3*sqrt(3)", expect: "sqrt(3)" }],
    ),
  ],
  [
    num(luyen(R`Tam giác vuông có cạnh huyền bằng $26$. Tính bán kính đường tròn ngoại tiếp.`, R`Bán kính bằng $13$.`, [{ expr: "26/2", expect: "13" }], R`Tâm đường tròn ngoại tiếp là trung điểm cạnh huyền nên bán kính bằng nửa cạnh huyền.`), 13),
    num(luyen(R`Tam giác vuông có hai cạnh góc vuông là $5$ và $12$. Tính bán kính đường tròn nội tiếp.`, R`Bán kính bằng $2$.`, [{ expr: "Rational(1,2)*5*12*2/(5+12+13)", expect: "2" }], R`Cạnh huyền là $13$, diện tích là $30$ và chu vi là $30$. Từ $S=\frac{1}{2}r\cdot 30$ suy ra $r=\frac{2\cdot 30}{30}=2$.`), 2),
    luyen(R`Tam giác đều cạnh $9$ có bán kính đường tròn ngoại tiếp bằng bao nhiêu?`, R`Bán kính bằng $3\sqrt{3}$.`, [{ expr: "9*sqrt(3)/3", expect: "3*sqrt(3)" }], R`Dùng công thức $R=\frac{a\sqrt{3}}{3}$ với $a=9$, được $R=3\sqrt{3}$.`),
    {
      ...luyen(
        R`Lan nói rằng tâm đường tròn ngoại tiếp tam giác là giao điểm của ba đường phân giác. Lỗi sai nằm ở đâu?`,
        R`Giao điểm ba đường phân giác là tâm đường tròn nội tiếp, còn tâm đường tròn ngoại tiếp là giao điểm ba đường trung trực.`,
        [{ expr: "sqrt((3-0)**2+(4-0)**2)", expect: "5" }, { expr: "sqrt((3-6)**2+(4-0)**2)", expect: "5" }],
        R`Tâm ngoại tiếp cách đều ba đỉnh nên nằm trên các đường trung trực. Chẳng hạn tam giác có đỉnh $(0;0)$, $(6;0)$, $(0;8)$ có tâm $(3;4)$ cách đều ba đỉnh một khoảng $5$.`,
      ),
      ask: {
        kind: "choice",
        options: [
          R`Không có lỗi, vì tâm cách đều ba cạnh thì cũng cách đều ba đỉnh.`,
          R`Tâm đường tròn ngoại tiếp là giao điểm ba đường cao.`,
          R`Giao điểm ba đường phân giác là tâm đường tròn nội tiếp, còn tâm đường tròn ngoại tiếp là giao điểm ba đường trung trực.`,
        ],
        correct: 2,
      },
    },
  ],
  { titleEn: "Circumscribed and inscribed circles of a triangle", figure: "circle" },
);

const daGiacDeu: GradeLesson = bai(
  "da-giac-deu",
  "Đa giác đều",
  R`Đa giác đều có tất cả các cạnh bằng nhau và tất cả các góc bằng nhau. Mỗi đa giác đều $n$ cạnh nội tiếp một đường tròn, và các đỉnh chia đường tròn thành $n$ cung bằng nhau. Góc ở tâm chắn một cạnh bằng $\frac{360^\circ}{n}$, còn mỗi góc của đa giác bằng $\frac{(n-2)\cdot 180^\circ}{n}$.`,
  [
    vd(
      R`Lục giác đều $ABCDEF$ có cạnh bằng $6$. Tính góc ở tâm chắn một cạnh, mỗi góc của lục giác và bán kính đường tròn ngoại tiếp.`,
      [
        buoc(R`Góc ở tâm chắn một cạnh là $\frac{360^\circ}{6}=60^\circ$.`, R`Sáu đỉnh chia đường tròn thành sáu cung bằng nhau, cả đường tròn là $360^\circ$.`),
        buoc(R`Mỗi góc của lục giác là $\frac{(6-2)\cdot 180^\circ}{6}=120^\circ$.`, R`Tổng các góc của đa giác $6$ cạnh là $(6-2)\cdot 180^\circ$, chia đều cho $6$ góc.`),
        buoc(R`Tam giác $OAB$ cân tại $O$ và có góc ở đỉnh $60^\circ$ nên là tam giác đều, do đó $R=OA=AB=6$.`, R`Tam giác cân có một góc bằng $60^\circ$ thì hai góc còn lại cũng bằng $60^\circ$.`),
      ],
      R`Góc ở tâm bằng $60^\circ$, mỗi góc lục giác bằng $120^\circ$ và bán kính bằng $6$.`,
      [{ expr: "360/6", expect: "60" }, { expr: "(6-2)*180/6", expect: "120" }],
    ),
    vd(
      R`Đa giác đều có mỗi góc bằng $144^\circ$. Hỏi đa giác đó có bao nhiêu cạnh?`,
      [
        buoc(R`Gọi số cạnh là $n$. Ta có $\frac{(n-2)\cdot 180}{n}=144$, tức $180n-360=144n$.`, R`Nhân hai vế với $n$ để bỏ mẫu rồi khai triển vế trái.`),
        buoc(R`Suy ra $36n=360$ nên $n=10$.`, R`Chuyển $144n$ sang vế trái rồi chia hai vế cho $36$.`),
      ],
      R`Đa giác đó có $10$ cạnh.`,
      [{ expr: "solve((x-2)*180/x-144, x)[0]", expect: "10" }],
    ),
  ],
  [
    num(luyen(R`Tính góc ở tâm chắn một cạnh của ngũ giác đều.`, R`Góc ở tâm bằng $72^\circ$.`, [{ expr: "360/5", expect: "72" }], R`Năm đỉnh chia đường tròn thành năm cung bằng nhau, mỗi cung ứng với $\frac{360^\circ}{5}=72^\circ$.`), 72),
    num(luyen(R`Tính số đo mỗi góc của bát giác đều.`, R`Mỗi góc bằng $135^\circ$.`, [{ expr: "(8-2)*180/8", expect: "135" }], R`Tổng các góc của bát giác là $6\cdot 180^\circ=1080^\circ$, chia cho $8$ góc bằng nhau được $135^\circ$.`), 135),
    num(luyen(R`Một đa giác đều có góc ở tâm chắn một cạnh bằng $40^\circ$. Đa giác đó có bao nhiêu cạnh?`, R`Đa giác đó có $9$ cạnh.`, [{ expr: "360/40", expect: "9" }], R`Từ $\frac{360^\circ}{n}=40^\circ$ suy ra $n=9$.`), 9),
    {
      ...luyen(
        R`Xét các phát biểu về đa giác đều. Xét tính đúng sai của từng ý.`,
        R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`,
        [{ expr: "(5-2)*180/5", expect: "108" }, { expr: "360/12", expect: "30" }],
        R`Hình thoi có bốn cạnh bằng nhau nhưng các góc không bằng nhau nên chưa đều, còn hình chữ nhật có hai kích thước khác nhau thì các cạnh không bằng nhau. Mỗi góc ngũ giác đều là $108^\circ$, và với $12$ cạnh góc ở tâm là $30^\circ$ chứ không phải $20^\circ$.`,
      ),
      ask: {
        kind: "truefalse",
        statements: [
          R`Mọi hình thoi đều là đa giác đều.`,
          R`Hình chữ nhật có hai kích thước khác nhau không phải đa giác đều.`,
          R`Mỗi góc của ngũ giác đều bằng $108^\circ$.`,
          R`Đa giác đều $12$ cạnh có góc ở tâm chắn một cạnh bằng $20^\circ$.`,
        ],
        truth: [false, true, true, false],
      },
    },
  ],
  { titleEn: "Regular polygons" },
);

const phepQuay: GradeLesson = bai(
  "phep-quay",
  "Phép quay",
  R`Phép quay tâm $O$ góc $\alpha$ biến mỗi điểm $M$ thành điểm $M'$ sao cho $OM'=OM$ và góc $MOM'$ bằng $\alpha$, theo một chiều quay cho trước. Phép quay giữ nguyên khoảng cách giữa hai điểm, nên biến đoạn thẳng thành đoạn thẳng bằng nó và biến tam giác thành tam giác bằng nó. Đa giác đều $n$ cạnh tâm $O$ được giữ nguyên qua phép quay tâm $O$ góc $\frac{360^\circ}{n}$.`,
  [
    vd(
      R`Hình vuông $ABCD$ có tâm $O$, các đỉnh $A$, $B$, $C$, $D$ xếp theo chiều ngược chiều kim đồng hồ. Phép quay tâm $O$ góc $90^\circ$ ngược chiều kim đồng hồ biến $A$ thành điểm nào?`,
      [
        buoc(R`Góc ở tâm chắn một cạnh của hình vuông là $\frac{360^\circ}{4}=90^\circ$.`, R`Bốn đỉnh chia đường tròn ngoại tiếp thành bốn cung bằng nhau.`),
        buoc(R`Quay ngược chiều kim đồng hồ góc $90^\circ$ thì $A$ sang đỉnh kế tiếp theo chiều đó là $B$.`, R`Góc quay bằng đúng góc ở tâm chắn một cạnh, và $OA=OB$ nên $A$ rơi vào $B$.`),
      ],
      R`Phép quay biến $A$ thành $B$.`,
      [{ expr: "360/4", expect: "90" }],
    ),
    vd(
      R`Lục giác đều $ABCDEF$ có tâm $O$, các đỉnh xếp theo chiều ngược chiều kim đồng hồ. Phép quay tâm $O$ góc $120^\circ$ ngược chiều kim đồng hồ biến $A$ thành điểm nào?`,
      [
        buoc(R`Góc ở tâm chắn một cạnh của lục giác là $\frac{360^\circ}{6}=60^\circ$.`, R`Sáu đỉnh chia đường tròn ngoại tiếp thành sáu cung bằng nhau.`),
        buoc(R`Góc $120^\circ$ gấp $\frac{120}{60}=2$ lần góc $60^\circ$, nên $A$ đi qua $2$ đỉnh, từ $A$ sang $B$ rồi sang $C$.`, R`Mỗi lần quay thêm $60^\circ$ thì đỉnh chuyển sang đỉnh kế tiếp.`),
      ],
      R`Phép quay biến $A$ thành $C$.`,
      [{ expr: "120/(360/6)", expect: "2" }],
    ),
  ],
  [
    num(luyen(R`Tìm góc quay nhỏ nhất lớn hơn $0^\circ$ để phép quay quanh tâm biến ngũ giác đều thành chính nó.`, R`Góc quay nhỏ nhất bằng $72^\circ$.`, [{ expr: "360/5", expect: "72" }], R`Ngũ giác đều có năm đỉnh cách đều, nên quay mỗi lần $\frac{360^\circ}{5}=72^\circ$ thì đỉnh này rơi vào đỉnh kế tiếp.`), 72),
    num(luyen(R`Các phép quay quanh tâm với góc $\alpha$ thỏa $0^\circ<\alpha<360^\circ$ biến tam giác đều thành chính nó. Tổng các giá trị của $\alpha$ bằng bao nhiêu độ?`, R`Tổng bằng $360^\circ$.`, [{ expr: "120+240", expect: "360" }], R`Góc quay phải là bội của $\frac{360^\circ}{3}=120^\circ$ và nhỏ hơn $360^\circ$, nên chỉ có $120^\circ$ và $240^\circ$.`), 360),
    luyen(R`Điểm $M$ cách tâm $O$ một khoảng $5$. Quay $M$ quanh $O$ một góc $90^\circ$ được điểm $M'$. Tính $MM'$.`, R`Độ dài $MM'$ bằng $5\sqrt{2}$.`, [{ expr: "sqrt(5**2+5**2)", expect: "5*sqrt(2)" }], R`Tam giác $OMM'$ có $OM=OM'=5$ và góc $O$ vuông, nên $MM'=\sqrt{5^2+5^2}=5\sqrt{2}$.`),
    {
      ...luyen(
        R`Quay hai điểm $A(2;0)$ và $B(8;0)$ quanh gốc tọa độ $O$ một góc $90^\circ$ ngược chiều kim đồng hồ, được $A'(0;2)$ và $B'(0;8)$. Hà viết $A'B'=\sqrt{2^2+8^2}$. Lỗi sai nằm ở đâu?`,
        R`Phải trừ từng tọa độ: $A'B'=\sqrt{(0-0)^2+(8-2)^2}=6$, bằng $AB$ vì phép quay giữ nguyên độ dài.`,
        [{ expr: "sqrt((0-0)**2+(8-2)**2)", expect: "6" }],
        R`Độ dài đoạn thẳng tính từ hiệu các tọa độ, không phải từ chính các tọa độ. Vì $AB=8-2=6$ và phép quay giữ nguyên độ dài nên $A'B'=6$.`,
      ),
      ask: {
        kind: "choice",
        options: [
          R`Phải cộng hai độ dài: $A'B'=2+8=10$.`,
          R`Không có lỗi, vì phép quay làm đoạn thẳng dài thêm.`,
          R`Phải trừ từng tọa độ: $A'B'=\sqrt{(0-0)^2+(8-2)^2}=6$, bằng $AB$ vì phép quay giữ nguyên độ dài.`,
        ],
        correct: 2,
      },
    },
  ],
  { titleEn: "Rotations" },
);

/** Chương mới: đường tròn ngoại tiếp, đa giác đều và phép quay. */
export const lop9DaGiacDeu: GradeChapter = chuong("da-giac-deu-9", "Đường tròn ngoại tiếp, đa giác đều và phép quay",
  [ngoaiNoiTiepTamGiac, daGiacDeu, phepQuay], "Circumscribed circles, regular polygons and rotations");
