import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const trigNangCao: TopicNangCao = {
  id: "trig",
  huong: [
    {
      name: "Biến tổng thành tích để tách nhân tử",
      dauHieu: "Phương trình có tổng hoặc hiệu các sin, cos với các góc cách đều, chẳng hạn góc gấp một, hai, ba lần.",
      buoc: [
        "Ghép các cặp có cùng tổng góc hoặc cùng hiệu góc, thường là cặp đầu và cuối.",
        R`Dùng $\sin a+\sin b=2\sin\frac{a+b}{2}\cos\frac{a-b}{2}$ và $\cos a+\cos b=2\cos\frac{a+b}{2}\cos\frac{a-b}{2}$.`,
        "Đặt nhân tử chung, cho từng nhân tử bằng không và giải các phương trình cơ bản.",
        "Gom các họ nghiệm, bỏ họ đã nằm trong họ khác để kết luận gọn.",
      ],
      bay: "Chia hai vế cho một nhân tử có thể bằng không, làm mất cả một họ nghiệm.",
      ungDung: "Hai âm thanh có tần số gần nhau tạo phách, mà công thức tổng thành tích mô tả đúng hiện tượng đó.",
      kyNang: "Ghép cặp có chủ đích, và giữ đủ nghiệm bằng cách cho từng nhân tử bằng không thay vì chia.",
      bai: [
        bai(4,
          R`Giải $\sin x+\sin 3x=0$.`,
          R`Biến tổng thành tích được $2\sin 2x\cos x=0$, rồi so hai họ nghiệm.`,
          R`Nghiệm là $x=\frac{k\pi}{2}$ với $k$ nguyên.`,
          [
            [R`Ta có $\sin x+\sin 3x=2\sin 2x\cos x$.`, "Tổng góc chia đôi là $2x$, hiệu góc chia đôi là $x$, và cos là hàm chẵn."],
            [R`Từ $\sin 2x=0$ được $x=\frac{k\pi}{2}$. Từ $\cos x=0$ được $x=\frac{\pi}{2}+k\pi$.`, "Cho từng nhân tử bằng không thay vì chia, để không mất nghiệm."],
            [R`Họ $\frac{\pi}{2}+k\pi$ đã nằm trong họ $\frac{k\pi}{2}$, nên nghiệm gọn là $x=\frac{k\pi}{2}$.`, "Mọi bội lẻ của $\\frac{\\pi}{2}$ cũng là một bội của $\\frac{\\pi}{2}$."],
          ],
          [["sin(pi/2)+sin(3*pi/2)", "0"], ["sin(pi/4)+sin(3*pi/4)", "sqrt(2)"]]),
        bai(5,
          R`Giải $\cos x+\cos 2x+\cos 3x=0$.`,
          R`Ghép $\cos x$ với $\cos 3x$ để xuất hiện thừa số $\cos 2x$ chung.`,
          R`Nghiệm là $x=\frac{\pi}{4}+\frac{k\pi}{2}$ hoặc $x=\pm\frac{2\pi}{3}+2k\pi$.`,
          [
            [R`Ta có $\cos x+\cos 3x=2\cos 2x\cos x$, nên phương trình thành $\cos 2x\,(2\cos x+1)=0$.`, "Tổng hai góc chia đôi là $2x$, trùng với hạng tử còn lại, nên đặt được nhân tử chung."],
            [R`Từ $\cos 2x=0$ được $x=\frac{\pi}{4}+\frac{k\pi}{2}$.`, "Cos bằng không khi góc là $\\frac{\\pi}{2}$ cộng một bội của $\\pi$, rồi chia cho $2$."],
            [R`Từ $\cos x=-\frac{1}{2}$ được $x=\pm\frac{2\pi}{3}+2k\pi$.`, "Cos bằng âm một phần hai tại hai góc đối nhau trên một vòng."],
          ],
          [["cos(pi/4)+cos(pi/2)+cos(3*pi/4)", "0"], ["cos(2*pi/3)+cos(4*pi/3)+cos(2*pi)", "0"]]),
      ],
    },
    {
      name: "Giá trị lớn nhất, nhỏ nhất của biểu thức lượng giác",
      dauHieu: "Đề hỏi giá trị lớn nhất, nhỏ nhất của một biểu thức chỉ chứa sin, cos của cùng một góc.",
      buoc: [
        R`Nếu biểu thức viết được theo một đại lượng $t=\sin x$ hoặc $t=\cos x$, đặt ẩn phụ và ghi miền $t\in[-1;1]$.`,
        "Khảo sát hàm theo t trên đoạn đó: so giá trị tại đỉnh hoặc điểm dừng và tại hai đầu mút.",
        R`Nếu biểu thức là phân thức bậc nhất theo $\sin x$ và $\cos x$, coi $y$ là tham số và dùng điều kiện có nghiệm $a^2+b^2\ge c^2$ của $a\sin x+b\cos x=c$.`,
        "Chỉ ra góc x đạt từng giá trị để khẳng định đó là giá trị lớn nhất, nhỏ nhất.",
      ],
      bay: "Khảo sát hàm theo t trên cả tập số thực, quên rằng t chỉ chạy trong đoạn từ âm một đến một.",
      ungDung: "Tìm độ cao lớn nhất của cabin vòng quay hay cường độ lớn nhất của hai dao động cộng lại.",
      kyNang: "Đổi biến kèm miền giá trị, và hỏi lại miền giá trị dưới dạng điều kiện có nghiệm.",
      bai: [
        bai(4,
          R`Tìm giá trị lớn nhất và nhỏ nhất của $y=\cos 2x+2\sin x$.`,
          R`Dùng $\cos 2x=1-2\sin^2 x$ để được một tam thức theo $t=\sin x\in[-1;1]$.`,
          R`Giá trị lớn nhất là $\frac{3}{2}$, giá trị nhỏ nhất là $-3$.`,
          [
            [R`Với $t=\sin x$, ta có $y=-2t^2+2t+1$ và $t\in[-1;1]$.`, "Công thức nhân đôi đưa biểu thức về một ẩn, và sin chỉ nhận giá trị trong đoạn này."],
            [R`Đỉnh tại $t=\frac{1}{2}$ cho $y=\frac{3}{2}$. Hai đầu mút cho $y(-1)=-3$ và $y(1)=1$.`, "Parabol quay xuống, đỉnh nằm trong đoạn nên là giá trị lớn nhất, giá trị nhỏ nhất nằm ở một đầu mút."],
            [R`Giá trị $\frac{3}{2}$ đạt tại $x=\frac{\pi}{6}$, giá trị $-3$ đạt tại $x=-\frac{\pi}{2}$.`, "Có góc cụ thể làm $\\sin x$ bằng từng giá trị của $t$."],
          ],
          [["cos(2*pi/6)+2*sin(pi/6)", "Rational(3,2)"], ["cos(-pi)+2*sin(-pi/2)", "-3"]]),
        bai(5,
          R`Tìm giá trị lớn nhất và nhỏ nhất của $y=\frac{\sin x+2\cos x+1}{\sin x+\cos x+2}$.`,
          R`Mẫu luôn dương. Nhân chéo được $(y-1)\sin x+(y-2)\cos x=1-2y$, phương trình theo x phải có nghiệm.`,
          R`Giá trị lớn nhất là $1$, giá trị nhỏ nhất là $-2$.`,
          [
            [R`Vì $\sin x+\cos x\ge-\sqrt{2}$, mẫu không nhỏ hơn $2-\sqrt{2}>0$.`, "Biểu thức xác định với mọi x, nên nhân chéo là biến đổi tương đương."],
            [R`Số $y$ là một giá trị của biểu thức khi và chỉ khi $(y-1)\sin x+(y-2)\cos x=1-2y$ có nghiệm x.`, "Đây là cách hỏi lại miền giá trị dưới dạng điều kiện có nghiệm."],
            [R`Điều kiện là $(y-1)^2+(y-2)^2\ge(1-2y)^2$, tức $y^2+y-2\le 0$, nên $-2\le y\le 1$.`, "Phương trình $a\\sin x+b\\cos x=c$ có nghiệm khi và chỉ khi $a^2+b^2\\ge c^2$."],
            [R`Tại $x=0$, biểu thức bằng $\frac{3}{3}=1$, nên giá trị lớn nhất đạt được.`, "Mỗi đầu mút của đoạn đều đạt được vì điều kiện có nghiệm là cần và đủ."],
          ],
          [["reduce_inequalities((y-1)**2+(y-2)**2 >= (1-2*y)**2, y)", "And(-2<=y, y<=1)"], ["(sin(0)+2*cos(0)+1)/(sin(0)+cos(0)+2)", "1"]]),
      ],
    },
  ],
};
