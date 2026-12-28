import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const integralNangCao: TopicNangCao = {
  id: "integral",
  huong: [
    {
      name: "Đổi biến đối xứng x thành a cộng b trừ x",
      dauHieu: R`Cận là $a$ và $b$, biểu thức dưới dấu tích phân thay đổi theo kiểu đối xứng khi thay $x$ bằng $a+b-x$, như sin và cos trên $\left[0;\frac{\pi}{2}\right]$.`,
      buoc: [
        R`Đặt $t=a+b-x$, cận đổi thành $b$ và $a$, và $\mathrm{d}x=-\mathrm{d}t$.`,
        R`Viết lại $I$ theo $t$, rồi đổi tên biến về $x$ vì tích phân xác định không phụ thuộc tên biến.`,
        R`Cộng hoặc so sánh hai biểu thức của $I$ để được một tích phân dễ tính.`,
        R`Giải ra $I$.`,
      ],
      bay: "Quên đổi chiều cận khi đổi biến, làm sai dấu cả tích phân.",
      ungDung: "Tính trung bình của một đại lượng đối xứng theo thời gian, như công suất trung bình của hai pha điện lệch nhau.",
      kyNang: "Tìm sự đối xứng ẩn trong một bài toán và dùng nó thay cho tính toán dài.",
      bai: [
        bai(5,
          R`Tính $I=\int_0^{\frac{\pi}{2}}\frac{\sin x}{\sin x+\cos x}\,\mathrm{d}x$.`,
          R`Đặt $t=\frac{\pi}{2}-x$ đổi sin thành cos. Gọi tích phân mới là $J$ thì $J=I$ và $I+J$ rất dễ.`,
          R`Tích phân bằng $\frac{\pi}{4}$.`,
          [
            [R`Đặt $t=\frac{\pi}{2}-x$ được $I=\int_0^{\frac{\pi}{2}}\frac{\cos t}{\cos t+\sin t}\,\mathrm{d}t$.`, "Sin của góc phụ là cos, và đổi cận hai lần làm dấu trừ biến mất."],
            [R`Cộng hai biểu thức được $2I=\int_0^{\frac{\pi}{2}}1\,\mathrm{d}x=\frac{\pi}{2}$, nên $I=\frac{\pi}{4}$.`, "Tổng hai phân thức có cùng mẫu bằng một."],
          ],
          [["integrate(sin(x)/(sin(x)+cos(x)), (x, 0, pi/2))", "pi/4"]]),
        bai(4,
          R`Tính $\int_0^1 x(1-x)^9\,\mathrm{d}x$.`,
          R`Khai triển lũy thừa bậc chín rất dài. Đặt $t=1-x$ để lũy thừa rơi vào một biến đơn.`,
          R`Tích phân bằng $\frac{1}{110}$.`,
          [
            [R`Đặt $t=1-x$, tích phân thành $\int_0^1(1-t)t^9\,\mathrm{d}t=\int_0^1(t^9-t^{10})\,\mathrm{d}t$.`, "Đổi cận rồi đảo lại cận bằng dấu trừ của vi phân."],
            [R`Tính được $\frac{1}{10}-\frac{1}{11}=\frac{1}{110}$.`, "Nguyên hàm của lũy thừa, rồi lấy hiệu tại hai cận."],
          ],
          [["integrate(x*(1-x)**9, (x, 0, 1))", "Rational(1,110)"]]),
      ],
    },
    {
      name: "Tích phân từng phần lặp và tích phân quay vòng",
      dauHieu: "Tích của hàm mũ với sin hoặc cos, hoặc lũy thừa của logarit, khi một lần từng phần chưa hết.",
      buoc: [
        R`Chọn $u$ là phần sẽ đơn giản đi khi lấy đạo hàm, $\mathrm{d}v$ là phần dễ lấy nguyên hàm.`,
        "Lặp lại từng phần nếu tích phân còn lại cùng kiểu nhưng bậc thấp hơn.",
        R`Nếu tích phân ban đầu xuất hiện lại, chuyển vế và giải như một phương trình bậc nhất theo $I$.`,
        "Thử lại bằng cách lấy đạo hàm nguyên hàm vừa tìm.",
      ],
      bay: "Đổi vai u và dv giữa hai lần từng phần, làm bài quay về đúng chỗ ban đầu mà không có thông tin mới.",
      ungDung: "Mạch điện xoay chiều có dòng tắt dần và dao động tắt dần của lò xo đều dẫn tới tích phân của mũ nhân sin.",
      kyNang: "Nhận ra một phép tính quay vòng và biến nó thành một phương trình để giải.",
      bai: [
        bai(5,
          R`Tính $\int_0^{\pi}e^x\sin x\,\mathrm{d}x$.`,
          R`Từng phần hai lần với cùng lựa chọn $u$ là hàm lượng giác, tích phân ban đầu sẽ xuất hiện lại.`,
          R`Tích phân bằng $\frac{e^{\pi}+1}{2}$.`,
          [
            [R`Lần một, $I=\left[e^x\sin x\right]_0^{\pi}-\int_0^{\pi}e^x\cos x\,\mathrm{d}x=-\int_0^{\pi}e^x\cos x\,\mathrm{d}x$.`, "Chọn $u=\\sin x$ và $\\mathrm{d}v=e^x\\,\\mathrm{d}x$. Phần ngoặc bằng không vì $\\sin 0=\\sin\\pi=0$."],
            [R`Lần hai, $\int_0^{\pi}e^x\cos x\,\mathrm{d}x=\left[e^x\cos x\right]_0^{\pi}+I=-e^{\pi}-1+I$.`, "Giữ nguyên lựa chọn u là hàm lượng giác để tích phân ban đầu quay lại."],
            [R`Vậy $I=e^{\pi}+1-I$, nên $I=\frac{e^{\pi}+1}{2}$.`, "Chuyển vế và giải phương trình bậc nhất theo $I$."],
          ],
          [["integrate(exp(x)*sin(x), (x, 0, pi))", "(exp(pi)+1)/2"]]),
        bai(4,
          R`Tính $\int_1^{e}(\ln x)^2\,\mathrm{d}x$.`,
          R`Chọn $u=(\ln x)^2$ và $\mathrm{d}v=\mathrm{d}x$, mỗi lần từng phần hạ bậc của logarit đi một.`,
          R`Tích phân bằng $e-2$.`,
          [
            [R`Lần một, $\int_1^{e}(\ln x)^2\,\mathrm{d}x=\left[x(\ln x)^2\right]_1^{e}-2\int_1^{e}\ln x\,\mathrm{d}x=e-2\int_1^{e}\ln x\,\mathrm{d}x$.`, "Đạo hàm của $(\\ln x)^2$ là $\\frac{2\\ln x}{x}$, nhân với $x$ còn $2\\ln x$."],
            [R`Lần hai, $\int_1^{e}\ln x\,\mathrm{d}x=\left[x\ln x-x\right]_1^{e}=1$, nên kết quả là $e-2$.`, "Nguyên hàm của logarit tự nhiên tìm bằng từng phần thêm một lần."],
          ],
          [["integrate(log(x)**2, (x, 1, E))", "E-2"]]),
      ],
    },
  ],
};
