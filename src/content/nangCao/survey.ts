import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const surveyNangCao: TopicNangCao = {
  id: "survey",
  huong: [
    {
      name: "Hai điểm cực trị thỏa một điều kiện cho trước",
      dauHieu: R`Hàm bậc ba có tham số, đề đòi hai điểm cực trị có hoành độ thỏa hệ thức hoặc có tung độ trái dấu.`,
      buoc: [
        R`Tính $y'$, một tam thức bậc hai. Hàm có hai cực trị khi $y'$ có hai nghiệm phân biệt.`,
        R`Gọi hai nghiệm là $x_1$, $x_2$. Dùng Viète hoặc tìm trực tiếp nếu $y'$ phân tích được.`,
        "Dịch điều kiện của đề thành phương trình hay bất phương trình theo tham số.",
        "Lấy giao với điều kiện có hai cực trị, rồi thử lại một giá trị.",
      ],
      bay: R`Quên điều kiện $y'$ có hai nghiệm phân biệt, nên nhận cả giá trị làm hàm không có cực trị.`,
      ungDung: "Thiết kế đường cong của một đoạn đường dốc hay một máng trượt sao cho các điểm cao nhất, thấp nhất nằm đúng chỗ mong muốn.",
      kyNang: "Liên kết đạo hàm với hình dạng đồ thị, và quản lí tham số qua nhiều điều kiện cùng lúc.",
      bai: [
        bai(4,
          R`Tìm $m$ để hàm $y=x^3-3mx^2+3(m^2-1)x$ có hai điểm cực trị $x_1$, $x_2$ thỏa $x_1^2+x_2^2=10$.`,
          R`Viết $y'=3\left[(x-m)^2-1\right]$ để thấy ngay hai nghiệm $m\pm 1$.`,
          R`Có hai giá trị là $m=2$ và $m=-2$.`,
          [
            [R`Ta có $y'=3x^2-6mx+3(m^2-1)=3\left[(x-m)^2-1\right]$, bằng không tại $x=m-1$ và $x=m+1$.`, "Hai nghiệm luôn phân biệt và $y'$ đổi dấu qua mỗi nghiệm, nên hàm luôn có hai cực trị."],
            [R`Điều kiện thành $(m-1)^2+(m+1)^2=2m^2+2=10$, tức $m^2=4$.`, "Thay trực tiếp hai hoành độ cực trị vào hệ thức của đề."],
            [R`Vậy $m=2$ hoặc $m=-2$. Với $m=2$, hai cực trị tại $x=1$ và $x=3$, và $1+9=10$.`, "Thử lại một giá trị để chắc chắn."],
          ],
          [["(2-1)**2+(2+1)**2", "10"], ["(-2-1)**2+(-2+1)**2", "10"]]),
        bai(4,
          R`Tìm $m$ để đồ thị $y=x^3-3x^2+m$ cắt trục hoành tại ba điểm phân biệt.`,
          R`Tìm giá trị cực đại và cực tiểu theo m. Đồ thị bậc ba cắt trục hoành ba lần khi hai giá trị này trái dấu.`,
          R`Tập giá trị cần tìm là $0<m<4$.`,
          [
            [R`Ta có $y'=3x^2-6x$, bằng không tại $x=0$ và $x=2$. Giá trị cực đại là $y(0)=m$, cực tiểu là $y(2)=m-4$.`, "Hàm bậc ba hệ số dương đạt cực đại tại nghiệm nhỏ và cực tiểu tại nghiệm lớn của $y'$."],
            [R`Ba giao điểm khi $m(m-4)<0$, tức $0<m<4$.`, "Đồ thị phải đi lên quá trục hoành ở cực đại và đi xuống dưới trục ở cực tiểu."],
          ],
          [["reduce_inequalities(m*(m-4) < 0, m)", "And(0<m, m<4)"]]),
      ],
    },
    {
      name: "Đường thẳng đi qua hai điểm cực trị bằng phép chia đa thức",
      dauHieu: "Đề hỏi phương trình đường thẳng nối hai điểm cực trị của hàm bậc ba, hoặc điều kiện để đường đó song song hay vuông góc với một đường cho trước.",
      buoc: [
        R`Chia $y$ cho $y'$ được $y=q(x)\cdot y'+r(x)$ với dư $r(x)$ bậc nhất.`,
        R`Tại mỗi điểm cực trị, $y'=0$, nên tung độ bằng $r(x)$.`,
        R`Hai điểm cực trị cùng nằm trên đường thẳng $y=r(x)$.`,
        "Đối chiếu hệ số góc của r với điều kiện của đề, nhớ điều kiện có hai cực trị.",
      ],
      bay: "Lấy thương thay vì phần dư, hoặc quên kiểm hàm có hai cực trị.",
      ungDung: "Khi chỉ cần biết xu hướng giữa đỉnh và đáy của một đường cong dữ liệu, đường thẳng qua hai cực trị cho một ước lượng nhanh.",
      kyNang: "Dùng phép chia đa thức như một công cụ lập luận, không chỉ để tính toán.",
      bai: [
        bai(4,
          R`Viết phương trình đường thẳng đi qua hai điểm cực trị của $y=x^3-3x^2+2$.`,
          R`Chia $x^3-3x^2+2$ cho $3x^2-6x$ và lấy phần dư.`,
          R`Đường thẳng cần tìm là $y=-2x+2$.`,
          [
            [R`Ta có $x^3-3x^2+2=\left(\frac{x}{3}-\frac{1}{3}\right)(3x^2-6x)-2x+2$.`, "Phép chia đa thức cho thương bậc nhất và dư bậc nhất."],
            [R`Tại hai điểm cực trị $x=0$ và $x=2$, tung độ là $2$ và $-2$, đều nằm trên $y=-2x+2$.`, "Thử lại bằng tọa độ thật của hai điểm cực trị."],
          ],
          [["expand((x/3-Rational(1,3))*(3*x**2-6*x)-2*x+2)", "x**3-3*x**2+2"], ["2**3-3*2**2+2", "-2*2+2"]]),
        bai(5,
          R`Tìm $m$ để đường thẳng qua hai điểm cực trị của $y=x^3-3mx+1$ song song với đường $y=-4x+3$.`,
          R`Chia y cho $y'=3x^2-3m$ để có đường $y=-2mx+1$. Cần $m>0$ để có hai cực trị.`,
          R`Chỉ có $m=2$ thỏa đề.`,
          [
            [R`Hàm có hai cực trị khi $3x^2-3m=0$ có hai nghiệm phân biệt, tức $m>0$.`, "Đây là điều kiện để đường thẳng qua hai cực trị tồn tại."],
            [R`Ta có $y=\frac{x}{3}(3x^2-3m)-2mx+1$, nên đường cần tìm là $y=-2mx+1$.`, "Phần dư của phép chia cho tung độ tại các điểm có $y'=0$."],
            [R`Song song với $y=-4x+3$ khi $-2m=-4$ và $1\neq 3$, tức $m=2$, thỏa $m>0$.`, "Hai đường song song có cùng hệ số góc và khác tung độ gốc."],
          ],
          [["expand(x/3*(3*x**2-3*m)-2*m*x+1)", "x**3-3*m*x+1"]]),
      ],
    },
  ],
};
