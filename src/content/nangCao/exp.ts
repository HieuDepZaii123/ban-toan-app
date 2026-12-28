import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const expNangCao: TopicNangCao = {
  id: "exp",
  huong: [
    {
      name: "Dùng tính đơn điệu để chứng minh nghiệm duy nhất",
      dauHieu: "Phương trình trộn mũ với đa thức, hoặc tổng các lũy thừa khác cơ số, không đưa được về một cơ số.",
      buoc: [
        R`Chuyển phương trình về dạng $f(x)=c$ hoặc $f(x)=g(x)$.`,
        R`Chứng minh $f$ đồng biến, còn $g$ hằng hoặc nghịch biến, trên miền xác định.`,
        "Nhẩm một nghiệm bằng cách thử các số nguyên nhỏ.",
        "Kết luận nghiệm đó là duy nhất, vì hàm đơn điệu nhận mỗi giá trị nhiều nhất một lần.",
      ],
      bay: "Nhẩm được một nghiệm rồi dừng, không chứng minh rằng không còn nghiệm nào khác.",
      ungDung: "Trong tài chính, chỉ có một lãi suất làm hai phương án đầu tư bằng nhau, và tính đơn điệu là lý do cho điều đó.",
      kyNang: "Lập luận bằng tính chất của hàm thay cho biến đổi đại số, và chứng minh tính duy nhất chứ không chỉ tìm nghiệm.",
      bai: [
        bai(4,
          R`Giải $2^x+3^x=5^x$.`,
          R`Chia hai vế cho $5^x$ để vế trái là tổng hai hàm mũ có cơ số nhỏ hơn $1$.`,
          R`Nghiệm duy nhất là $x=1$.`,
          [
            [R`Chia cho $5^x>0$ được $\left(\frac{2}{5}\right)^x+\left(\frac{3}{5}\right)^x=1$.`, "Chia cho một số dương là biến đổi tương đương."],
            [R`Hàm $f(x)=\left(\frac{2}{5}\right)^x+\left(\frac{3}{5}\right)^x$ nghịch biến trên tập số thực.`, "Mỗi hàm mũ có cơ số trong khoảng từ $0$ đến $1$ nghịch biến, tổng hai hàm nghịch biến cũng nghịch biến."],
            [R`Thử $x=1$ được $\frac{2}{5}+\frac{3}{5}=1$, nên $x=1$ là nghiệm, và là nghiệm duy nhất.`, "Hàm nghịch biến nhận giá trị $1$ nhiều nhất một lần."],
          ],
          [["2**1+3**1-5**1", "0"], ["(Rational(2,5))**2+(Rational(3,5))**2", "Rational(13,25)"]]),
        bai(4,
          R`Giải $\log_2 x+x=3$.`,
          R`Vế trái là tổng hai hàm đồng biến trên $(0;+\infty)$. Thử $x=2$.`,
          R`Nghiệm duy nhất là $x=2$.`,
          [
            [R`Điều kiện xác định là $x>0$. Trên đó $f(x)=\log_2 x+x$ đồng biến.`, "Hàm logarit cơ số lớn hơn $1$ đồng biến, hàm $x$ đồng biến, tổng của chúng đồng biến."],
            [R`Ta có $f(2)=1+2=3$, nên $x=2$ là nghiệm duy nhất.`, "Hàm đồng biến nhận giá trị $3$ nhiều nhất một lần, và đã có một giá trị làm được điều đó."],
          ],
          [["log(2,2)+2", "3"]]),
      ],
    },
    {
      name: "Hàm đặc trưng: đưa về f(u) bằng f(v)",
      dauHieu: "Hai vế chứa cùng một kiểu biểu thức của hai đối số khác nhau, chẳng hạn mũ cộng với chính số mũ.",
      buoc: [
        R`Sắp xếp lại để mỗi vế có dạng $f(u)$ và $f(v)$ với cùng một hàm $f$.`,
        R`Chứng minh $f$ đồng biến hoặc nghịch biến trên tập chứa $u$ và $v$.`,
        R`Suy ra $f(u)=f(v)$ tương đương $u=v$ và giải phương trình đơn giản này.`,
        "Đối chiếu nghiệm với điều kiện xác định của phương trình gốc.",
      ],
      bay: "Không kiểm tính đơn điệu của hàm đặc trưng, nên không có quyền bỏ hàm ở hai vế.",
      ungDung: "Khi một đại lượng tăng ngặt theo thời gian, như dân số hay tiền tiết kiệm, hai thời điểm có cùng giá trị phải trùng nhau.",
      kyNang: "Nhận ra cùng một khuôn ở hai vế và tách đúng hàm đặc trưng.",
      bai: [
        bai(5,
          R`Giải $3^x-3^{2x-1}=x-1$.`,
          R`Viết lại thành $3^x+x=3^{2x-1}+(2x-1)$ và xét $f(t)=3^t+t$.`,
          R`Nghiệm duy nhất là $x=1$.`,
          [
            [R`Chuyển vế được $3^x+x=3^{2x-1}+(2x-1)$, tức $f(x)=f(2x-1)$ với $f(t)=3^t+t$.`, "Cộng $x$ và trừ đi như nhau ở hai vế không làm đổi tập nghiệm."],
            [R`Hàm $f$ đồng biến trên tập số thực, nên $f(x)=f(2x-1)$ tương đương $x=2x-1$.`, "Tổng của hàm mũ cơ số $3$ và hàm $t$ đồng biến, nên nhận mỗi giá trị đúng một lần."],
            [R`Giải được $x=1$. Thay lại được $3-3=0=1-1$.`, "Thử lại vào phương trình gốc để khẳng định kết quả."],
          ],
          [["3**1-3**(2*1-1)-(1-1)", "0"]]),
        bai(5,
          R`Giải $\log_3\frac{x^2+x+3}{2x^2+4x+5}=x^2+3x+2$.`,
          R`Đặt $u=x^2+x+3$, $v=2x^2+4x+5$ thì vế phải bằng $v-u$. Xét $f(t)=\log_3 t+t$.`,
          R`Phương trình có hai nghiệm $x=-1$ và $x=-2$.`,
          [
            [R`Cả $u$ và $v$ luôn dương vì hai tam thức có biệt thức âm, nên phương trình xác định với mọi $x$.`, "Hệ số cao nhất dương và biệt thức âm cho tam thức luôn dương."],
            [R`Phương trình thành $\log_3 u-\log_3 v=v-u$, tức $\log_3 u+u=\log_3 v+v$.`, "Logarit của thương bằng hiệu hai logarit khi cả hai đối số dương."],
            [R`Hàm $f(t)=\log_3 t+t$ đồng biến trên $(0;+\infty)$, nên $u=v$, tức $x^2+3x+2=0$.`, "Hàm đặc trưng đơn điệu cho phép bỏ $f$ ở hai vế."],
            [R`Giải được $x=-1$ hoặc $x=-2$, cả hai đều làm $u=v$, nên vế trái bằng $0$ và vế phải bằng $0$.`, "Thử lại cả hai nghiệm vào phương trình gốc."],
          ],
          [["log(((-1)**2-1+3)/(2*(-1)**2-4+5), 3)", "(-1)**2+3*(-1)+2"], ["(-2)**2-2+3-(2*(-2)**2-8+5)", "0"]]),
      ],
    },
  ],
};
