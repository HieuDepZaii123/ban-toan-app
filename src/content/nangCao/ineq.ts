import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const ineqNangCao: TopicNangCao = {
  id: "ineq",
  huong: [
    {
      name: "Giá trị nhỏ nhất bằng AM–GM với điểm rơi",
      dauHieu: "Biểu thức là tổng các số dương mà tích của chúng, sau khi tách khéo, không còn chứa biến.",
      buoc: [
        "Dự đoán giá trị của biến tại đó dấu bằng xảy ra, gọi là điểm rơi, bằng cách thử vài giá trị hoặc dựa vào tính đối xứng.",
        "Tách các hạng tử sao cho tại điểm rơi các hạng tử được ghép bằng nhau và tích của chúng là hằng số.",
        "Áp dụng AM–GM cho các hạng tử đã tách để được một chặn dưới là hằng số.",
        "Chỉ ra một giá trị của biến làm dấu bằng xảy ra, vì không có bước này thì chặn dưới chưa chắc là giá trị nhỏ nhất.",
      ],
      bay: "Áp dụng AM–GM mà dấu bằng không xảy ra được, rồi kết luận chặn dưới đó là giá trị nhỏ nhất.",
      ungDung: "Tìm kích thước tiết kiệm vật liệu, chi phí vận chuyển nhỏ nhất hay thời gian ngắn nhất khi hai đại lượng bù trừ nhau.",
      kyNang: "Dự đoán trước kết quả rồi chứng minh, và không bao giờ bỏ qua bước chỉ ra dấu bằng xảy ra.",
      bai: [
        bai(4,
          R`Với $x>0$, tìm giá trị nhỏ nhất của $f(x)=x+\frac{4}{x^2}$.`,
          R`Tích $x\cdot\frac{4}{x^2}$ còn chứa biến, nên tách $x=\frac{x}{2}+\frac{x}{2}$ để tích ba hạng tử là hằng số.`,
          R`Giá trị nhỏ nhất là $3$, đạt tại $x=2$.`,
          [
            [R`Viết $f(x)=\frac{x}{2}+\frac{x}{2}+\frac{4}{x^2}$, tích ba hạng tử bằng $1$.`, "Tách để tích không còn biến, khi đó AM–GM cho một chặn dưới là hằng số."],
            [R`Theo AM–GM cho ba số dương, $f(x)\ge 3\sqrt[3]{1}=3$.`, "Trung bình cộng của các số dương không nhỏ hơn trung bình nhân của chúng."],
            [R`Dấu bằng xảy ra khi $\frac{x}{2}=\frac{4}{x^2}$, tức $x^3=8$, $x=2$, và $f(2)=2+1=3$.`, "Chặn dưới đạt được tại một giá trị cụ thể, nên nó là giá trị nhỏ nhất."],
          ],
          [["minimum(x+4/x**2, x, Interval.open(0, oo))", "3"], ["2+4/2**2", "3"]]),
        bai(4,
          R`Với $x>1$, tìm giá trị nhỏ nhất của $g(x)=x+\frac{1}{x-1}$.`,
          R`Thêm bớt để xuất hiện $x-1$, đại lượng dương có tích với $\frac{1}{x-1}$ bằng $1$.`,
          R`Giá trị nhỏ nhất là $3$, đạt tại $x=2$.`,
          [
            [R`Viết $g(x)=(x-1)+\frac{1}{x-1}+1$, với $x-1>0$.`, "Thêm bớt $1$ để hai hạng tử đầu có tích không đổi."],
            [R`Theo AM–GM, $(x-1)+\frac{1}{x-1}\ge 2$, nên $g(x)\ge 3$.`, "Hai số dương có tích bằng $1$ thì tổng không nhỏ hơn $2$."],
            [R`Dấu bằng khi $x-1=1$, tức $x=2$, và $g(2)=3$.`, "Có giá trị làm dấu bằng xảy ra, nên $3$ là giá trị nhỏ nhất."],
          ],
          [["minimum(x+1/(x-1), x, Interval.open(1, oo))", "3"]]),
      ],
    },
    {
      name: "Tổng cố định và bất đẳng thức Cauchy–Schwarz dạng phân thức",
      dauHieu: "Đề cho tổng các biến dương bằng hằng số và hỏi giá trị nhỏ nhất của tổng các phân thức có tử là hằng số.",
      buoc: [
        R`Viết mỗi phân thức thành $\frac{u_i^2}{v_i}$ sao cho tổng các $v_i$ chính là tổng đã biết.`,
        R`Áp dụng $\frac{u_1^2}{v_1}+\frac{u_2^2}{v_2}\ge\frac{(u_1+u_2)^2}{v_1+v_2}$ với $v_1,v_2>0$.`,
        "Thay tổng đã biết để được chặn dưới là hằng số.",
        R`Dấu bằng khi $\frac{u_1}{v_1}=\frac{u_2}{v_2}$. Giải cùng ràng buộc để tìm điểm đạt.`,
      ],
      bay: "Ghép tử và mẫu sai, làm tổng các mẫu không phải đại lượng đã biết.",
      ungDung: "Phân bổ một ngân sách hay một quỹ thời gian cố định giữa nhiều việc để tổng chi phí nhỏ nhất.",
      kyNang: "Chọn cách ghép tử và mẫu cho khớp với dữ kiện, một thói quen biến đổi có mục đích.",
      bai: [
        bai(4,
          R`Cho $a,b>0$ và $a+b=1$. Tìm giá trị nhỏ nhất của $\frac{1}{a}+\frac{4}{b}$.`,
          R`Viết $\frac{1}{a}+\frac{4}{b}=\frac{1^2}{a}+\frac{2^2}{b}$, tổng các mẫu bằng $1$.`,
          R`Giá trị nhỏ nhất là $9$, đạt tại $a=\frac{1}{3}$, $b=\frac{2}{3}$.`,
          [
            [R`Theo bất đẳng thức dạng phân thức, $\frac{1^2}{a}+\frac{2^2}{b}\ge\frac{(1+2)^2}{a+b}=9$.`, "Các mẫu dương nên bất đẳng thức áp dụng được, và tổng các mẫu đã biết bằng $1$."],
            [R`Dấu bằng khi $\frac{1}{a}=\frac{2}{b}$, tức $b=2a$, cùng $a+b=1$ cho $a=\frac{1}{3}$, $b=\frac{2}{3}$.`, "Điểm đạt nằm trong miền $a,b>0$, nên chặn dưới $9$ là giá trị nhỏ nhất."],
          ],
          [["minimum(1/a+4/(1-a), a, Interval.open(0, 1))", "9"], ["1/Rational(1,3)+4/Rational(2,3)", "9"]]),
        bai(5,
          R`Cho $x,y>0$ và $x+2y=3$. Tìm giá trị nhỏ nhất của $\frac{1}{x}+\frac{2}{y}$.`,
          R`Mẫu cần ghép là $x$ và $2y$, nên viết $\frac{2}{y}=\frac{4}{2y}=\frac{2^2}{2y}$.`,
          R`Giá trị nhỏ nhất là $3$, đạt tại $x=y=1$.`,
          [
            [R`Viết $\frac{1}{x}+\frac{2}{y}=\frac{1^2}{x}+\frac{2^2}{2y}\ge\frac{(1+2)^2}{x+2y}=3$.`, "Tổng các mẫu $x+2y$ là đại lượng đã biết bằng $3$, nên chặn dưới là hằng số."],
            [R`Dấu bằng khi $\frac{1}{x}=\frac{2}{2y}$, tức $x=y$, cùng $x+2y=3$ cho $x=y=1$.`, "Thử lại: $\\frac{1}{1}+\\frac{2}{1}=3$, nên giá trị nhỏ nhất bằng $3$."],
          ],
          [["minimum(1/x+4/(3-x), x, Interval.open(0, 3))", "3"]]),
      ],
    },
  ],
};
