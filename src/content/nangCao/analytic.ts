import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const analyticNangCao: TopicNangCao = {
  id: "analytic",
  huong: [
    {
      name: "Điểm trên mặt phẳng làm tổng khoảng cách hoặc tổng bình phương nhỏ nhất",
      dauHieu: R`Đề cho hai điểm $A$, $B$ và một mặt phẳng, hỏi điểm $M$ trên mặt phẳng làm $MA+MB$ hoặc $MA^2+MB^2$ nhỏ nhất.`,
      buoc: [
        R`Với $MA+MB$: thay tọa độ $A$, $B$ vào phương trình mặt phẳng để biết chúng cùng phía hay khác phía.`,
        R`Nếu cùng phía, lấy $A'$ đối xứng với $A$ qua mặt phẳng. Giá trị nhỏ nhất là $A'B$, đạt tại giao của $A'B$ với mặt phẳng.`,
        R`Với $MA^2+MB^2$: viết theo trung điểm $I$ thành $2MI^2+\frac{AB^2}{2}$, rồi lấy $M$ là hình chiếu của $I$.`,
        "Kiểm điểm tìm được nằm trên mặt phẳng.",
      ],
      bay: "Nối thẳng A với B khi hai điểm cùng phía, đường nối không cắt mặt phẳng.",
      ungDung: "Ánh sáng phản xạ trên gương đi theo đường ngắn nhất, đúng bằng cách lấy đối xứng qua mặt gương.",
      kyNang: "Dùng phép đối xứng để biến đường gấp khúc thành đoạn thẳng, và dùng hình chiếu cho đoạn ngắn nhất.",
      bai: [
        bai(4,
          R`Cho $A(1;0;1)$, $B(3;0;2)$ và mặt phẳng $(Oxy)$. Tìm $M$ trên $(Oxy)$ để $MA+MB$ nhỏ nhất.`,
          R`Hai điểm cùng nằm phía trên mặt phẳng. Lấy đối xứng $A'(1;0;-1)$ rồi nối $A'B$.`,
          R`Điểm cần tìm là $M\left(\frac{5}{3};0;0\right)$, và giá trị nhỏ nhất bằng $\sqrt{13}$.`,
          [
            [R`Cao độ của $A$ và $B$ đều dương nên chúng cùng phía. Điểm đối xứng của $A$ qua $(Oxy)$ là $A'(1;0;-1)$.`, "Đối xứng qua mặt phẳng tọa độ chỉ đổi dấu cao độ."],
            [R`Với mọi $M$ trên mặt phẳng, $MA+MB=MA'+MB\ge A'B=\sqrt{4+0+9}=\sqrt{13}$.`, "Bất đẳng thức tam giác, dấu bằng khi M nằm trên đoạn $A'B$."],
            [R`Đường $A'B$ là $(1+2t;0;-1+3t)$, cắt $z=0$ tại $t=\frac{1}{3}$, tức $M\left(\frac{5}{3};0;0\right)$.`, "Giao điểm này nằm giữa $A'$ và $B$ nên dấu bằng xảy ra."],
          ],
          [["sqrt((Rational(5,3)-1)**2+1)+sqrt((Rational(5,3)-3)**2+4)", "sqrt(13)"]]),
        bai(5,
          R`Cho $A(1;2;3)$, $B(3;0;1)$ và mặt phẳng $(P): x+y+z=0$. Tìm giá trị nhỏ nhất của $MA^2+MB^2$ với $M$ thuộc $(P)$.`,
          R`Trung điểm $I(2;1;2)$. Chiếu $I$ lên $(P)$ và dùng $MA^2+MB^2=2MI^2+\frac{AB^2}{2}$.`,
          R`Giá trị nhỏ nhất bằng $\frac{68}{3}$, đạt tại $M\left(\frac{1}{3};-\frac{2}{3};\frac{1}{3}\right)$.`,
          [
            [R`Khoảng cách từ $I$ tới $(P)$ là $\frac{|2+1+2|}{\sqrt{3}}=\frac{5}{\sqrt{3}}$, nên $MI^2\ge\frac{25}{3}$.`, "Đoạn vuông góc là đoạn ngắn nhất từ I tới mặt phẳng."],
            [R`Vì $AB^2=12$, giá trị nhỏ nhất là $2\cdot\frac{25}{3}+6=\frac{68}{3}$.`, "Thay vào công thức trung tuyến."],
            [R`Hình chiếu là $I-\frac{5}{3}(1;1;1)=\left(\frac{1}{3};-\frac{2}{3};\frac{1}{3}\right)$, có tổng tọa độ bằng $0$.`, "Đi từ I ngược pháp tuyến đúng một khoảng bằng khoảng cách, rồi kiểm điểm nằm trên mặt phẳng."],
          ],
          [["(Rational(1,3)-1)**2+(Rational(-2,3)-2)**2+(Rational(1,3)-3)**2+(Rational(1,3)-3)**2+(Rational(-2,3))**2+(Rational(1,3)-1)**2", "Rational(68,3)"]]),
      ],
    },
    {
      name: "Đường vuông góc chung và khoảng cách giữa hai đường",
      dauHieu: "Đề cho một điểm và một đường thẳng, hoặc hai đường chéo nhau, hỏi đường vuông góc hạ từ điểm hay khoảng cách ngắn nhất giữa hai đường.",
      buoc: [
        "Gọi điểm cần tìm trên đường thẳng theo tham số.",
        "Viết vectơ nối và cho tích vô hướng với vectơ chỉ phương bằng không.",
        "Giải tham số để được chân đường vuông góc, độ dài đoạn nối là khoảng cách.",
        R`Với hai đường chéo nhau, dùng công thức $d=\frac{\left|[\vec u_1,\vec u_2]\cdot\overrightarrow{P_1P_2}\right|}{\left|[\vec u_1,\vec u_2]\right|}$.`,
      ],
      bay: "Lấy khoảng cách giữa hai điểm bất kì trên hai đường, chưa phải khoảng cách ngắn nhất.",
      ungDung: "Đo khoảng hở nhỏ nhất giữa hai đường ống hay hai dây cáp chéo nhau trong một công trình.",
      kyNang: "Biến điều kiện vuông góc thành phương trình theo tham số, một cách làm dùng được cho mọi bài tìm chân đường vuông góc.",
      bai: [
        bai(4,
          R`Viết phương trình đường thẳng qua $A(1;1;1)$, vuông góc và cắt đường $d:(t;1+t;2t)$.`,
          R`Gọi giao điểm $B(t;1+t;2t)$ trên $d$, cho $\overrightarrow{AB}$ vuông góc với $\vec u=(1;1;2)$.`,
          R`Đường cần tìm qua $A$ có vectơ chỉ phương $(-1;1;0)$, tức $(1-s;1+s;1)$.`,
          [
            [R`Ta có $\overrightarrow{AB}=(t-1;t;2t-1)$, và $\overrightarrow{AB}\cdot\vec u=6t-3=0$, nên $t=\frac{1}{2}$.`, "Đường cần tìm cắt d tại B và vuông góc với d."],
            [R`Vậy $B\left(\frac{1}{2};\frac{3}{2};1\right)$ và $\overrightarrow{AB}=\left(-\frac{1}{2};\frac{1}{2};0\right)$, cùng phương với $(-1;1;0)$.`, "Nhân vectơ với hai để có tọa độ nguyên."],
            [R`Khoảng cách từ $A$ tới $d$ là $AB=\frac{\sqrt{2}}{2}$.`, "Đoạn vuông góc là đoạn ngắn nhất từ A tới d."],
          ],
          [["(Rational(1,2)-1)*1+Rational(1,2)*1+(2*Rational(1,2)-1)*2", "0"], ["sqrt(Rational(1,4)+Rational(1,4))", "sqrt(2)/2"]]),
        bai(5,
          R`Tính khoảng cách giữa hai đường $d_1:(1+t;t;0)$ và $d_2:(0;s;2+s)$.`,
          R`Lấy $\vec u_1=(1;1;0)$, $\vec u_2=(0;1;1)$, điểm $P_1(1;0;0)$, $P_2(0;0;2)$, rồi dùng tích có hướng.`,
          R`Khoảng cách bằng $\frac{\sqrt{3}}{3}$.`,
          [
            [R`Tích có hướng là $\vec n=[\vec u_1,\vec u_2]=(1;-1;1)$ và $\overrightarrow{P_1P_2}=(-1;0;2)$.`, "Vectơ n vuông góc với cả hai đường, cho hướng của đoạn vuông góc chung."],
            [R`Khoảng cách bằng $\frac{|-1+0+2|}{\sqrt{3}}=\frac{\sqrt{3}}{3}$.`, "Chiếu vectơ nối hai điểm lên hướng n. Kết quả khác không nên hai đường chéo nhau."],
          ],
          [["Abs(Matrix([[-1,0,2],[1,1,0],[0,1,1]]).det())/sqrt(3)", "sqrt(3)/3"]]),
      ],
    },
  ],
};
