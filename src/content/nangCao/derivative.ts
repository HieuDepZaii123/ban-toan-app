import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const derivativeNangCao: TopicNangCao = {
  id: "derivative",
  huong: [
    {
      name: "Tối ưu có ràng buộc: lập hàm một biến",
      dauHieu: "Bài toán thực tế hỏi lớn nhất hay nhỏ nhất của một đại lượng phụ thuộc hai kích thước có một ràng buộc giữa chúng.",
      buoc: [
        "Chọn một biến, dùng ràng buộc để biểu diễn kích thước còn lại theo biến đó.",
        "Viết đại lượng cần tối ưu thành hàm một biến và ghi miền xác định thực tế.",
        "Tính đạo hàm, tìm điểm dừng trong miền.",
        "So giá trị tại điểm dừng với hành vi ở biên miền để kết luận, rồi trả lời bằng đơn vị của đề.",
      ],
      bay: "Tìm được điểm dừng nhưng không kiểm đó là cực tiểu hay cực đại, hoặc quên biên của miền.",
      ungDung: "Thiết kế lon, hộp, bể chứa tốn ít vật liệu nhất, hay tìm điểm trên đường gần một vị trí nhất.",
      kyNang: "Mô hình hóa bằng một biến, ghi miền thực tế, và trả lời bằng đơn vị của đề.",
      bai: [
        bai(4,
          R`Số liệu giả định. Một lon hình trụ có nắp chứa $16\pi$ cm khối. Tìm bán kính đáy để tốn ít vật liệu nhất.`,
          R`Từ $\pi r^2h=16\pi$ được $h=\frac{16}{r^2}$. Diện tích toàn phần $S=2\pi r^2+\frac{32\pi}{r}$.`,
          R`Bán kính là $2$ cm, chiều cao $4$ cm, diện tích nhỏ nhất $24\pi$ cm vuông.`,
          [
            [R`Diện tích toàn phần là $S(r)=2\pi r^2+2\pi rh=2\pi r^2+\frac{32\pi}{r}$ với $r>0$.`, "Thế chiều cao từ ràng buộc thể tích để còn một biến."],
            [R`Ta có $S'(r)=4\pi r-\frac{32\pi}{r^2}=0$ khi $r^3=8$, tức $r=2$.`, "Điểm dừng duy nhất trên miền dương."],
            [R`Đạo hàm đổi dấu từ âm sang dương tại $r=2$, nên $S$ nhỏ nhất bằng $8\pi+16\pi=24\pi$.`, "Khi r gần không hay rất lớn, S tăng vô hạn, nên điểm dừng là cực tiểu toàn cục."],
          ],
          [["minimum(2*pi*r**2+32*pi/r, r, Interval.open(0, oo))", "24*pi"]]),
        bai(5,
          R`Tìm khoảng cách ngắn nhất từ điểm $A(3;0)$ tới parabol $y=x^2$.`,
          R`Bình phương khoảng cách từ $A$ tới $M(x;x^2)$ là $d^2=(x-3)^2+x^4$. Khảo sát hàm này.`,
          R`Khoảng cách ngắn nhất là $\sqrt{5}$, đạt tại $M(1;1)$.`,
          [
            [R`Đặt $h(x)=(x-3)^2+x^4$ thì $h'(x)=2(x-3)+4x^3=2(2x^3+x-3)$.`, "Tìm khoảng cách nhỏ nhất tương đương tìm bình phương khoảng cách nhỏ nhất, vì hàm căn đồng biến."],
            [R`Ta có $2x^3+x-3=(x-1)(2x^2+2x+3)$, thừa số sau luôn dương, nên điểm dừng duy nhất là $x=1$.`, "Tam thức $2x^2+2x+3$ có biệt thức âm, nên không có thêm nghiệm."],
            [R`Vậy $h$ nhỏ nhất bằng $h(1)=4+1=5$, khoảng cách ngắn nhất là $\sqrt{5}$.`, "Đạo hàm đổi dấu từ âm sang dương tại $x=1$, và đây là cực tiểu toàn cục."],
          ],
          [["minimum((x-3)**2+x**4, x, Reals)", "5"], ["expand((x-1)*(2*x**2+2*x+3))", "2*x**3+x-3"]]),
      ],
    },
    {
      name: "Cô lập tham số để giải bài đúng với mọi x",
      dauHieu: R`Đề đòi một bất đẳng thức chứa tham số $m$ đúng với mọi $x$ trong một miền, và $m$ tách được sang một vế.`,
      buoc: [
        R`Biến đổi về dạng $m\le g(x)$ hoặc $m\ge g(x)$ trên miền đang xét, chú ý dấu khi chia.`,
        R`Khảo sát $g$ để tìm giá trị nhỏ nhất hoặc lớn nhất trên miền.`,
        R`Điều kiện đúng với mọi x là $m\le\min g$ hoặc $m\ge\max g$.`,
        "Nếu giá trị nhỏ nhất hay lớn nhất không đạt được, giữ dấu không nghiêm ở chặn và kiểm lại biên.",
      ],
      bay: "Chia hai vế cho một biểu thức có thể âm mà không đổi chiều bất đẳng thức.",
      ungDung: "Chọn mức an toàn tối thiểu cho một hệ thống sao cho điều kiện đúng trong mọi tình huống vận hành.",
      kyNang: "Đưa một câu hỏi về mọi x thành một câu hỏi về giá trị lớn nhất hay nhỏ nhất.",
      bai: [
        bai(4,
          R`Tìm $m$ để $x^2-mx+4\ge 0$ với mọi $x>0$.`,
          R`Chia cho $x>0$ được $m\le x+\frac{4}{x}$, rồi tìm giá trị nhỏ nhất của vế phải.`,
          R`Tập giá trị cần tìm là $m\le 4$.`,
          [
            [R`Với $x>0$, bất đẳng thức tương đương $m\le g(x)=x+\frac{4}{x}$.`, "Chia cho số dương giữ nguyên chiều bất đẳng thức."],
            [R`Ta có $g'(x)=1-\frac{4}{x^2}$ bằng không tại $x=2$, và $g(2)=4$ là giá trị nhỏ nhất.`, "Đạo hàm đổi dấu từ âm sang dương tại $x=2$ trên miền dương."],
            [R`Vậy điều kiện là $m\le 4$.`, "Bất đẳng thức đúng với mọi x khi m không vượt giá trị nhỏ nhất của g."],
          ],
          [["minimum(x+4/x, x, Interval.open(0, oo))", "4"]]),
        bai(5,
          R`Tìm $m$ để $\ln x\le mx$ với mọi $x>0$.`,
          R`Chia cho $x>0$ được $m\ge\frac{\ln x}{x}$. Tìm giá trị lớn nhất của vế phải.`,
          R`Tập giá trị cần tìm là $m\ge\frac{1}{e}$.`,
          [
            [R`Đặt $g(x)=\frac{\ln x}{x}$ thì $g'(x)=\frac{1-\ln x}{x^2}$, bằng không tại $x=e$.`, "Đạo hàm dương trước e và âm sau e, nên g đạt cực đại tại đó."],
            [R`Giá trị lớn nhất là $g(e)=\frac{1}{e}$, nên điều kiện là $m\ge\frac{1}{e}$.`, "Bất đẳng thức đúng với mọi x khi m không nhỏ hơn giá trị lớn nhất của g."],
          ],
          [["maximum(log(x)/x, x, Interval.open(0, oo))", "exp(-1)"]]),
      ],
    },
  ],
};
