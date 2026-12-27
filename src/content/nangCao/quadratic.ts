import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const quadraticNangCao: TopicNangCao = {
  id: "quadratic",
  huong: [
    {
      name: "Phương trình bậc hai chứa tham số và điều kiện về nghiệm",
      dauHieu: "Đề cho phương trình có tham số và đòi hai nghiệm có dấu cho trước hoặc thỏa một hệ thức giữa hai nghiệm.",
      buoc: [
        R`Xét riêng trường hợp hệ số của $x^2$ bằng $0$, vì khi đó phương trình không còn là bậc hai.`,
        R`Viết điều kiện có nghiệm bằng biệt thức, lấy dấu lớn hơn nếu đề đòi hai nghiệm phân biệt.`,
        R`Dịch yêu cầu của đề sang tổng $S$ và tích $P$ theo định lí Viète.`,
        "Giải từng điều kiện theo tham số, lấy giao, rồi thử lại một giá trị để chắc chắn.",
      ],
      bay: "Quên điều kiện có nghiệm. Hệ thức Viète đúng cả khi phương trình vô nghiệm thực, nên giá trị tìm được từ hệ thức có thể không dùng được.",
      ungDung: "Kỹ sư chọn thông số thiết kế, như hệ số của một mạch hay một kết cấu, sao cho phương trình đặc trưng có nghiệm mang dấu mong muốn.",
      kyNang: "Dịch một yêu cầu bằng lời thành hệ điều kiện, và luôn kiểm tra điều kiện tồn tại trước khi dùng công thức.",
      bai: [
        bai(4,
          R`Tìm $m$ để phương trình $x^2-2(m+1)x+m^2+3=0$ có hai nghiệm thỏa $x_1^2+x_2^2=22$.`,
          R`Viết $x_1^2+x_2^2=S^2-2P$, giải theo $m$, rồi đối chiếu với điều kiện có nghiệm.`,
          R`Chỉ có $m=2$ thỏa đề.`,
          [
            [R`Điều kiện có nghiệm là $\Delta'=(m+1)^2-(m^2+3)=2m-2\ge 0$, tức $m\ge 1$.`, "Hai nghiệm thực chỉ tồn tại khi biệt thức thu gọn không âm, đây là điều kiện cần."],
            [R`Theo Viète, $S=2(m+1)$ và $P=m^2+3$, nên $x_1^2+x_2^2=4(m+1)^2-2(m^2+3)=2m^2+8m-2$.`, "Tổng bình phương được viết qua tổng và tích, nên không cần tìm từng nghiệm."],
            [R`Giải $2m^2+8m-2=22$ được $m^2+4m-12=0$, tức $m=2$ hoặc $m=-6$.`, "Đây mới là điều kiện cần rút ra từ hệ thức, chưa xét điều kiện có nghiệm."],
            [R`Giá trị $m=-6$ cho $\Delta'=-14<0$ nên bị loại. Với $m=2$, phương trình $x^2-6x+7=0$ có nghiệm $3\pm\sqrt{2}$.`, "Thử lại hai giá trị với điều kiện đầu tiên. Thay nghiệm vào hệ thức được đúng $22$."],
          ],
          [["(3+sqrt(2))**2+(3-sqrt(2))**2", "22"], ["(-6+1)**2-((-6)**2+3)", "-14"]]),
        bai(5,
          R`Tìm $m$ để phương trình $mx^2-2(m-1)x+m-3=0$ có hai nghiệm dương phân biệt.`,
          R`Loại trường hợp $m=0$, rồi đòi đồng thời $\Delta'>0$, $S>0$ và $P>0$.`,
          R`Tập giá trị cần tìm là $m\in(-1;0)\cup(3;+\infty)$.`,
          [
            [R`Khi $m=0$, phương trình là $2x-3=0$, chỉ có một nghiệm, nên không thỏa đề.`, "Hệ số của bình phương bằng không làm phương trình hạ bậc, phải xét riêng."],
            [R`Khi $m\neq 0$, $\Delta'=(m-1)^2-m(m-3)=m+1$, nên cần $m>-1$.`, "Hai nghiệm phân biệt đòi biệt thức thu gọn dương."],
            [R`Cần $P=\frac{m-3}{m}>0$ và $S=\frac{2(m-1)}{m}>0$, tức $m<0$ hoặc $m>3$.`, "Hai nghiệm cùng dương khi và chỉ khi tích dương và tổng dương, xét dấu từng phân thức."],
            [R`Giao với $m>-1$ và $m\neq 0$ được $-1<m<0$ hoặc $m>3$.`, R`Lấy giao mọi điều kiện. Thử $m=4$ được $4x^2-6x+1=0$, hai nghiệm $\frac{3\pm\sqrt{5}}{4}$ đều dương.`],
          ],
          [["reduce_inequalities([m+1>0, (m-3)/m>0, 2*(m-1)/m>0], m)", "Or(And(-1<m, m<0), And(3<m, m<oo))"]]),
      ],
    },
    {
      name: "Quy về bậc hai bằng ẩn phụ",
      dauHieu: "Một biểu thức lặp lại nhiều lần trong phương trình, hoặc phương trình bậc bốn có hệ số đối xứng.",
      buoc: [
        "Tìm biểu thức lặp lại và đặt nó bằng ẩn mới.",
        "Tìm miền giá trị của ẩn mới, vì đây là điều kiện để quay lại được ẩn cũ.",
        "Giải phương trình theo ẩn mới và loại nghiệm nằm ngoài miền giá trị.",
        "Giải ngược từng phương trình theo ẩn cũ và gom tất cả nghiệm.",
      ],
      bay: "Nhận nghiệm của ẩn mới mà không kiểm miền giá trị, dẫn tới phương trình theo ẩn cũ vô nghiệm hoặc nghiệm sai.",
      ungDung: "Nhiều mô hình vật lí và tài chính có biến lặp lại, đổi biến giúp đưa về phương trình đã biết cách giải.",
      kyNang: "Nhìn ra cấu trúc lặp lại trong một biểu thức và quản lí miền giá trị khi đổi biến.",
      bai: [
        bai(4,
          R`Giải $(x^2+x)^2-8(x^2+x)+12=0$.`,
          R`Đặt $t=x^2+x$, nhớ rằng $t\ge-\frac{1}{4}$, rồi giải hai phương trình bậc hai theo $x$.`,
          R`Phương trình có bốn nghiệm $x=1$, $x=-2$, $x=2$ và $x=-3$.`,
          [
            [R`Đặt $t=x^2+x$. Vì $x^2+x=\left(x+\frac{1}{2}\right)^2-\frac{1}{4}$, ta có $t\ge-\frac{1}{4}$.`, "Hoàn thành bình phương cho miền giá trị của ẩn mới, dùng để loại nghiệm."],
            [R`Phương trình thành $t^2-8t+12=0$, nên $t=2$ hoặc $t=6$, cả hai đều thỏa $t\ge-\frac{1}{4}$.`, "Phân tích $(t-2)(t-6)=0$. Không có nghiệm nào của ẩn mới bị loại."],
            [R`Từ $x^2+x=2$ được $x=1$ hoặc $x=-2$. Từ $x^2+x=6$ được $x=2$ hoặc $x=-3$.`, "Giải ngược từng giá trị của ẩn mới, mỗi phương trình cho hai nghiệm phân biệt."],
          ],
          [["((1)**2+1)**2-8*((1)**2+1)+12", "0"], ["((-3)**2-3)**2-8*((-3)**2-3)+12", "0"], ["expand((x**2+x-2)*(x**2+x-6))", "(x**2+x)**2-8*(x**2+x)+12"]]),
        bai(5,
          R`Giải $x^4-5x^3+6x^2-5x+1=0$.`,
          R`Hệ số đối xứng, nên chia cho $x^2$ và đặt $t=x+\frac{1}{x}$ với $|t|\ge 2$.`,
          R`Phương trình có hai nghiệm $x=2+\sqrt{3}$ và $x=2-\sqrt{3}$.`,
          [
            [R`Giá trị $x=0$ không là nghiệm, nên chia hai vế cho $x^2$ được $x^2+\frac{1}{x^2}-5\left(x+\frac{1}{x}\right)+6=0$.`, "Chia cho một số khác không là phép biến đổi tương đương."],
            [R`Đặt $t=x+\frac{1}{x}$ thì $x^2+\frac{1}{x^2}=t^2-2$, phương trình thành $t^2-5t+4=0$, nên $t=1$ hoặc $t=4$.`, "Bình phương của ẩn mới cho tổng bình phương. Với $x$ thực khác không, ta luôn có $|t|\ge 2$."],
            [R`Loại $t=1$ vì $|t|<2$. Với $t=4$ được $x^2-4x+1=0$, nên $x=2\pm\sqrt{3}$.`, "Thử miền giá trị của ẩn mới. Giá trị $t=1$ ứng với $x^2-x+1=0$ vô nghiệm thực."],
          ],
          [["expand((x**2-4*x+1)*(x**2-x+1))", "x**4-5*x**3+6*x**2-5*x+1"], ["(2+sqrt(3))+1/(2+sqrt(3))", "4"]]),
      ],
    },
  ],
};
