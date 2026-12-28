import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const vectorNangCao: TopicNangCao = {
  id: "vector",
  huong: [
    {
      name: "Cực trị của độ dài tổng vectơ: dùng điểm đặc biệt rồi chiếu vuông góc",
      dauHieu: R`Điểm $M$ chạy trên một đường thẳng, đề hỏi giá trị nhỏ nhất của $\left|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}\right|$ hoặc của $MA^2+MB^2$.`,
      buoc: [
        R`Tìm điểm cố định $I$ làm tổng vectơ bằng không, như trọng tâm hoặc trung điểm.`,
        R`Chèn $I$ vào từng vectơ để biểu thức chỉ còn phụ thuộc $MI$.`,
        R`Độ dài $MI$ nhỏ nhất khi $M$ là hình chiếu vuông góc của $I$ lên đường thẳng.`,
        "Tính giá trị nhỏ nhất và tọa độ điểm đạt.",
      ],
      bay: "Đi tìm từng điểm M bằng thử, trong khi chỉ cần chiếu một điểm cố định lên đường thẳng.",
      ungDung: "Chọn vị trí trạm bơm hay kho hàng trên một con đường sao cho tổng quãng đường bình phương tới các điểm cần phục vụ là nhỏ nhất.",
      kyNang: "Gom nhiều điểm thành một điểm đại diện, và nhận ra rằng đoạn ngắn nhất từ một điểm tới một đường là đoạn vuông góc.",
      bai: [
        bai(4,
          R`Cho $A(1;2)$, $B(3;0)$, $C(5;4)$. Tìm $M$ trên trục hoành để $\left|\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}\right|$ nhỏ nhất.`,
          R`Tổng ba vectơ bằng $3\overrightarrow{MG}$ với $G$ là trọng tâm. Chiếu $G$ lên trục hoành.`,
          R`Điểm cần tìm là $M(3;0)$, và giá trị nhỏ nhất bằng $6$.`,
          [
            [R`Trọng tâm là $G(3;2)$ và $\overrightarrow{MA}+\overrightarrow{MB}+\overrightarrow{MC}=3\overrightarrow{MG}$.`, "Chèn G vào từng vectơ, ba vectơ từ G tới các đỉnh có tổng bằng không."],
            [R`Độ dài $MG$ nhỏ nhất khi $M$ là hình chiếu của $G$ lên trục hoành, tức $M(3;0)$, và $MG=2$.`, "Đoạn vuông góc là đoạn ngắn nhất từ một điểm tới một đường thẳng."],
            [R`Giá trị nhỏ nhất bằng $3\cdot 2=6$.`, "Nhân lại hệ số ba của tổng vectơ."],
          ],
          [["minimum(3*sqrt((x-3)**2+4), x, Reals)", "6"]]),
        bai(5,
          R`Cho $A(0;2)$, $B(4;0)$. Tìm $M$ trên đường $y=x$ để $MA^2+MB^2$ nhỏ nhất.`,
          R`Với $I$ là trung điểm $AB$, ta có $MA^2+MB^2=2MI^2+\frac{AB^2}{2}$.`,
          R`Điểm cần tìm là $M\left(\frac{3}{2};\frac{3}{2}\right)$, và giá trị nhỏ nhất bằng $11$.`,
          [
            [R`Trung điểm là $I(2;1)$ và $AB^2=20$, nên $MA^2+MB^2=2MI^2+10$.`, "Đây là công thức đường trung tuyến viết theo vectơ, các tích vô hướng chéo triệt tiêu."],
            [R`Hình chiếu của $I$ lên $y=x$ là $\left(\frac{3}{2};\frac{3}{2}\right)$, và $MI^2=\frac{1}{2}$.`, "Chân đường vuông góc từ I tới đường y bằng x có hai tọa độ bằng trung bình cộng tọa độ của I."],
            [R`Giá trị nhỏ nhất bằng $2\cdot\frac{1}{2}+10=11$.`, "Thay khoảng cách ngắn nhất vào công thức."],
          ],
          [["minimum(t**2+(t-2)**2+(t-4)**2+t**2, t, Reals)", "11"]]),
      ],
    },
    {
      name: "Biểu diễn theo hai vectơ cơ sở để tìm tỉ số",
      dauHieu: "Đề hỏi một điểm chia đoạn theo tỉ số nào, giao điểm của hai đường nằm ở đâu, hoặc tỉ số diện tích, mà không cho tọa độ.",
      buoc: [
        R`Chọn hai vectơ không cùng phương, thường là $\overrightarrow{AB}$ và $\overrightarrow{AC}$.`,
        "Biểu diễn mọi vectơ cần dùng theo hai vectơ đó, dùng ẩn cho các tỉ số chưa biết.",
        "Hai biểu diễn của cùng một vectơ phải có cùng hệ số, từ đó lập hệ phương trình.",
        "Giải hệ để được tỉ số, rồi kiểm bằng một trường hợp có tọa độ cụ thể.",
      ],
      bay: "Đồng nhất hệ số khi hai vectơ cơ sở cùng phương, lúc đó biểu diễn không duy nhất.",
      ungDung: "Trong đồ họa máy tính, vị trí một điểm trong tam giác được lưu bằng các hệ số theo hai cạnh, dùng để tô màu và dán ảnh.",
      kyNang: "Thay hình vẽ bằng đại số có kiểm soát, và đặt ẩn cho những gì chưa biết.",
      bai: [
        bai(4,
          R`Tam giác $ABC$ có $M$ là trung điểm $BC$, $N$ trên $AC$ với $AN=\frac{1}{3}AC$. Đoạn $AM$ cắt $BN$ tại $P$. Tính $\frac{AP}{PM}$ và $\frac{BP}{PN}$.`,
          R`Viết $\overrightarrow{AP}=k\overrightarrow{AM}$ và $\overrightarrow{AP}=(1-s)\overrightarrow{AB}+s\overrightarrow{AN}$, rồi đồng nhất hệ số.`,
          R`Tỉ số là $\frac{AP}{PM}=1$ và $\frac{BP}{PN}=3$.`,
          [
            [R`Đặt $\vec b=\overrightarrow{AB}$, $\vec c=\overrightarrow{AC}$. Ta có $\overrightarrow{AP}=\frac{k}{2}\vec b+\frac{k}{2}\vec c$ và $\overrightarrow{AP}=(1-s)\vec b+\frac{s}{3}\vec c$.`, "Điểm P nằm trên cả hai đoạn nên có hai cách biểu diễn."],
            [R`Đồng nhất được $\frac{k}{2}=1-s$ và $\frac{k}{2}=\frac{s}{3}$, nên $s=\frac{3}{4}$ và $k=\frac{1}{2}$.`, "Hai vectơ cơ sở không cùng phương nên hệ số tương ứng phải bằng nhau."],
            [R`Vì $k=\frac{1}{2}$, điểm $P$ là trung điểm $AM$. Vì $s=\frac{3}{4}$, ta có $BP:PN=3:1$.`, "Dịch hai hệ số về tỉ số độ dài trên từng đoạn."],
          ],
          [["Rational(1,2)/2-(1-Rational(3,4))", "0"], ["Rational(1,2)/2-Rational(3,4)/3", "0"]]),
        bai(5,
          R`Cho tam giác $ABC$ và điểm $M$ thỏa $\overrightarrow{MA}+2\overrightarrow{MB}+3\overrightarrow{MC}=\vec 0$. Biểu diễn $\overrightarrow{AM}$ theo $\overrightarrow{AB}$, $\overrightarrow{AC}$ và tính tỉ số diện tích tam giác $MBC$ với tam giác $ABC$.`,
          R`Viết mọi vectơ xuất phát từ $A$. Tỉ số diện tích đọc được từ khoảng cách tới $BC$.`,
          R`Kết quả là $\overrightarrow{AM}=\frac{1}{3}\overrightarrow{AB}+\frac{1}{2}\overrightarrow{AC}$, và tỉ số diện tích bằng $\frac{1}{6}$.`,
          [
            [R`Thay $\overrightarrow{MA}=-\overrightarrow{AM}$, $\overrightarrow{MB}=\overrightarrow{AB}-\overrightarrow{AM}$, $\overrightarrow{MC}=\overrightarrow{AC}-\overrightarrow{AM}$ được $6\overrightarrow{AM}=2\overrightarrow{AB}+3\overrightarrow{AC}$.`, "Quy tắc ba điểm đưa mọi vectơ về cùng gốc A."],
            [R`Tổng hệ số $\frac{1}{3}+\frac{1}{2}=\frac{5}{6}$, nên khoảng cách từ $M$ tới $BC$ bằng $1-\frac{5}{6}=\frac{1}{6}$ khoảng cách từ $A$ tới $BC$.`, "Điểm có tổng hệ số bằng một nằm trên BC, nên phần còn thiếu đo độ xa so với BC."],
            [R`Hai tam giác chung đáy $BC$, nên tỉ số diện tích bằng $\frac{1}{6}$.`, "Diện tích tỉ lệ với chiều cao khi chung đáy. Kiểm với $A(0;0)$, $B(1;0)$, $C(0;1)$ cho cùng kết quả."],
          ],
          [["Abs(Matrix([[Rational(2,3), Rational(-1,2)], [Rational(-1,3), Rational(1,2)]]).det())/2/Rational(1,2)", "Rational(1,6)"]]),
      ],
    },
  ],
};
