import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const calculusAdvancedNangCao: TopicNangCao = {
  id: "calculus-advanced",
  huong: [
    {
      name: "Cực trị hàm hai biến, có và không có ràng buộc",
      dauHieu: R`Đề hỏi cực đại, cực tiểu của $f(x;y)$ trên cả mặt phẳng hoặc trên một đường cong ràng buộc.`,
      buoc: [
        R`Không ràng buộc: giải hệ $f_x=0$, $f_y=0$ để có các điểm dừng.`,
        R`Tại mỗi điểm dừng, tính $\Delta=f_{xx}f_{yy}-f_{xy}^2$. Nếu $\Delta>0$ và $f_{xx}>0$ là cực tiểu, $f_{xx}<0$ là cực đại, $\Delta<0$ là điểm yên ngựa.`,
        "Có ràng buộc: thế ràng buộc để về một biến, hoặc dùng nhân tử Lagrange.",
        "So các giá trị tìm được để kết luận lớn nhất, nhỏ nhất.",
      ],
      bay: "Coi mọi điểm dừng là cực trị, quên trường hợp điểm yên ngựa.",
      ungDung: "Tối ưu lợi nhuận theo hai mức giá, hay tìm điểm thấp nhất của một bề mặt địa hình.",
      kyNang: "Mở rộng ý tưởng đạo hàm bằng không lên nhiều chiều và phân loại điểm dừng.",
      bai: [
        bai(5,
          R`Tìm cực trị của $f(x;y)=x^3+y^3-3xy$.`,
          R`Giải $3x^2-3y=0$ và $3y^2-3x=0$, rồi xét $\Delta$ tại từng điểm.`,
          R`Hàm đạt cực tiểu $-1$ tại $(1;1)$, còn $(0;0)$ là điểm yên ngựa.`,
          [
            [R`Hệ cho $y=x^2$ và $x=y^2$, nên $x^4=x$, các điểm dừng là $(0;0)$ và $(1;1)$.`, "Thế phương trình này vào phương trình kia để còn một ẩn."],
            [R`Ta có $f_{xx}=6x$, $f_{yy}=6y$, $f_{xy}=-3$. Tại $(0;0)$, $\Delta=-9<0$. Tại $(1;1)$, $\Delta=27>0$ và $f_{xx}=6>0$.`, "Dấu của Delta phân loại từng điểm dừng."],
            [R`Giá trị cực tiểu là $f(1;1)=1+1-3=-1$.`, "Thay tọa độ điểm cực tiểu vào hàm."],
          ],
          [["Matrix([[6,-3],[-3,6]]).det()", "27"], ["Matrix([[0,-3],[-3,0]]).det()", "-9"]]),
        bai(4,
          R`Tìm giá trị lớn nhất của $xy$ khi $x^2+y^2=8$.`,
          R`Có thể dùng $xy\le\frac{x^2+y^2}{2}$ hoặc thế $y=\sqrt{8-x^2}$.`,
          R`Giá trị lớn nhất là $4$, đạt tại $x=y=2$ và tại $x=y=-2$.`,
          [
            [R`Ta có $2xy\le x^2+y^2=8$, nên $xy\le 4$.`, "Vì $(x-y)^2\\ge 0$ với mọi x, y."],
            [R`Dấu bằng khi $x=y$ và $x^2+y^2=8$, tức $x=y=\pm 2$.`, "Có điểm thỏa ràng buộc làm dấu bằng xảy ra."],
          ],
          [["maximum(x*sqrt(8-x**2), x, Interval(0, sqrt(8)))", "4"]]),
      ],
    },
    {
      name: "Tích phân kép trên miền tròn: đổi sang tọa độ cực",
      dauHieu: R`Miền lấy tích phân là hình tròn hay hình vành khăn, và hàm chứa $x^2+y^2$.`,
      buoc: [
        R`Đặt $x=r\cos\theta$, $y=r\sin\theta$, nhớ $\mathrm{d}A=r\,\mathrm{d}r\,\mathrm{d}\theta$.`,
        R`Viết cận của $r$ và $\theta$ theo hình dạng miền.`,
        R`Tính tích phân theo $r$ trước, rồi theo $\theta$.`,
      ],
      bay: R`Quên thừa số $r$ trong yếu tố diện tích, kết quả sai cả về số lẫn đơn vị.`,
      ungDung: "Tính khối lượng của một đĩa có mật độ thay đổi theo bán kính, hay lượng mưa trên một vùng tròn quanh trạm đo.",
      kyNang: "Chọn hệ tọa độ hợp với hình dạng của miền.",
      bai: [
        bai(4,
          R`Tính $\iint_{x^2+y^2\le 4}e^{-(x^2+y^2)}\,\mathrm{d}A$.`,
          R`Đổi sang tọa độ cực với $0\le r\le 2$, $0\le\theta\le 2\pi$.`,
          R`Tích phân bằng $\pi\left(1-e^{-4}\right)$.`,
          [
            [R`Tích phân thành $\int_0^{2\pi}\int_0^2 e^{-r^2}r\,\mathrm{d}r\,\mathrm{d}\theta$.`, "Hàm chỉ phụ thuộc r nên tách được hai tích phân."],
            [R`Ta có $\int_0^2 e^{-r^2}r\,\mathrm{d}r=\frac{1-e^{-4}}{2}$, nhân $2\pi$ được $\pi\left(1-e^{-4}\right)$.`, "Đổi biến $u=r^2$ làm thừa số r biến mất."],
          ],
          [["integrate(exp(-r**2)*r, (r, 0, 2))*2*pi", "pi*(1-exp(-4))"]]),
        bai(4,
          R`Tính $\iint_{1\le x^2+y^2\le 4}(x^2+y^2)\,\mathrm{d}A$.`,
          R`Miền là hình vành khăn $1\le r\le 2$, hàm bằng $r^2$.`,
          R`Tích phân bằng $\frac{15\pi}{2}$.`,
          [
            [R`Tích phân thành $\int_0^{2\pi}\int_1^2 r^3\,\mathrm{d}r\,\mathrm{d}\theta$.`, "Hàm $r^2$ nhân yếu tố diện tích r cho $r^3$."],
            [R`Tính được $2\pi\cdot\frac{16-1}{4}=\frac{15\pi}{2}$.`, "Nguyên hàm của $r^3$ là $\\frac{r^4}{4}$."],
          ],
          [["integrate(r**3, (r, 1, 2))*2*pi", "15*pi/2"]]),
      ],
    },
  ],
};
