import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const distributionsNangCao: TopicNangCao = {
  id: "distributions",
  huong: [
    {
      name: "Chọn đúng phân phối: Poisson cho sự kiện hiếm, hình học cho lần đầu thành công",
      dauHieu: "Đề mô tả số sự kiện hiếm trong nhiều cơ hội, hoặc số lần thử cho tới lần thành công đầu tiên.",
      buoc: [
        R`Nếu đếm số thành công trong $n$ lần thử với $n$ lớn và $p$ nhỏ, xấp xỉ bằng Poisson với $\lambda=np$: $P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}$.`,
        R`Nếu đếm số lần thử tới lần thành công đầu tiên, dùng phân phối hình học: $P(X=k)=p(1-p)^{k-1}$, kỳ vọng $\frac{1}{p}$.`,
        R`Với câu hỏi cần hơn $k$ lần, dùng $P(X>k)=(1-p)^k$.`,
        "Kiểm tổng xác suất hợp lí và so với trực giác.",
      ],
      bay: "Dùng phân phối nhị thức khi số lần thử không cố định, hoặc dùng Poisson khi p không nhỏ.",
      ungDung: "Ước lượng số lỗi in trong một cuốn sách, số cuộc gọi tới tổng đài trong một phút, hay số lần gọi trước khi có người bắt máy.",
      kyNang: "Đọc tình huống để chọn mô hình xác suất phù hợp trước khi tính.",
      bai: [
        bai(4,
          R`Số liệu giả định. Mỗi trang sách có lỗi in với xác suất $\frac{1}{500}$, độc lập giữa các trang. Sách có $1000$ trang. Ước lượng xác suất có không quá $2$ trang lỗi.`,
          R`Xấp xỉ Poisson với $\lambda=1000\cdot\frac{1}{500}=2$.`,
          R`Xác suất khoảng $5e^{-2}\approx 0{,}677$.`,
          [
            [R`Số trang lỗi xấp xỉ phân phối Poisson với $\lambda=2$.`, "Số lần thử lớn, xác suất mỗi lần nhỏ, tích của chúng vừa phải."],
            [R`Ta có $P(X\le 2)\approx e^{-2}\left(1+2+\frac{4}{2}\right)=5e^{-2}$.`, "Cộng ba xác suất ứng với không, một và hai trang lỗi."],
          ],
          [["exp(-2)*(1+2+2**2/2)", "5*exp(-2)"]]),
        bai(4,
          R`Gieo một con xúc xắc cho tới khi ra mặt $6$. Tính kỳ vọng số lần gieo và xác suất phải gieo hơn $3$ lần.`,
          R`Số lần gieo có phân phối hình học với $p=\frac{1}{6}$.`,
          R`Kỳ vọng là $6$ lần, và xác suất cần hơn $3$ lần là $\frac{125}{216}$.`,
          [
            [R`Kỳ vọng của phân phối hình học là $\frac{1}{p}=6$.`, "Trung bình phải gieo sáu lần mới gặp một mặt có xác suất một phần sáu."],
            [R`Cần hơn $3$ lần khi ba lần đầu đều không ra $6$, xác suất $\left(\frac{5}{6}\right)^3=\frac{125}{216}$.`, "Các lần gieo độc lập nên nhân ba xác suất."],
          ],
          [["summation(k*Rational(1,6)*Rational(5,6)**(k-1), (k, 1, oo))", "6"], ["summation(Rational(1,6)*Rational(5,6)**(k-1), (k, 4, oo))", "Rational(125,216)"]]),
      ],
    },
  ],
};
