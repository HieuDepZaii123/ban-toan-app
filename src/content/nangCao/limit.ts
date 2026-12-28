import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const limitNangCao: TopicNangCao = {
  id: "limit",
  huong: [
    {
      name: "Dạng không xác định chứa căn: nhân liên hợp",
      dauHieu: "Thay trực tiếp được không chia không, và tử hoặc mẫu là hiệu có chứa căn bậc hai hoặc căn bậc ba.",
      buoc: [
        "Thay giá trị giới hạn để chắc chắn đang gặp dạng không chia không.",
        R`Nhân tử và mẫu với biểu thức liên hợp: $\sqrt{A}+\sqrt{B}$ cho căn bậc hai, $\sqrt[3]{A^2}+\sqrt[3]{A}\sqrt[3]{B}+\sqrt[3]{B^2}$ cho căn bậc ba.`,
        "Rút gọn nhân tử chung gây ra số không ở tử và mẫu.",
        "Thay lại giá trị giới hạn vào biểu thức đã rút gọn.",
      ],
      bay: "Nhân liên hợp chỉ ở tử mà quên nhân cùng biểu thức ở mẫu, làm thay đổi giá trị phân thức.",
      ungDung: "Tính vận tốc tức thời của một chuyển động có quãng đường chứa căn, chẳng hạn khoảng cách theo định lí Pythagore.",
      kyNang: "Khử dạng không xác định bằng biến đổi tương đương thay vì đoán kết quả.",
      bai: [
        bai(4,
          R`Tính $\lim_{x\to 0}\frac{\sqrt{1+x}-\sqrt{1-x}}{x}$.`,
          R`Nhân tử và mẫu với $\sqrt{1+x}+\sqrt{1-x}$ để tử thành $2x$.`,
          R`Giới hạn bằng $1$.`,
          [
            [R`Tử nhân liên hợp được $(1+x)-(1-x)=2x$, nên phân thức bằng $\frac{2}{\sqrt{1+x}+\sqrt{1-x}}$ khi $x\neq 0$.`, "Hằng đẳng thức hiệu hai bình phương khử căn ở tử, rồi rút gọn thừa số $x$."],
            [R`Thay $x=0$ được $\frac{2}{1+1}=1$.`, "Biểu thức đã rút gọn liên tục tại $0$ nên giới hạn bằng giá trị của nó."],
          ],
          [["limit((sqrt(1+x)-sqrt(1-x))/x, x, 0)", "1"]]),
        bai(5,
          R`Tính $\lim_{x\to 1}\frac{\sqrt[3]{x}-1}{\sqrt{x}-1}$.`,
          R`Nhân liên hợp hai lần: bậc ba cho tử và bậc hai cho mẫu, để cùng xuất hiện $x-1$.`,
          R`Giới hạn bằng $\frac{2}{3}$.`,
          [
            [R`Ta có $\sqrt[3]{x}-1=\frac{x-1}{\sqrt[3]{x^2}+\sqrt[3]{x}+1}$ và $\sqrt{x}-1=\frac{x-1}{\sqrt{x}+1}$.`, "Hằng đẳng thức hiệu hai lập phương và hiệu hai bình phương cho cùng nhân tử $x-1$."],
            [R`Thương bằng $\frac{\sqrt{x}+1}{\sqrt[3]{x^2}+\sqrt[3]{x}+1}$ khi $x\neq 1$, thay $x=1$ được $\frac{2}{3}$.`, "Nhân tử $x-1$ rút gọn được, biểu thức còn lại liên tục tại $1$."],
          ],
          [["limit((cbrt(x)-1)/(sqrt(x)-1), x, 1)", "Rational(2,3)"]]),
      ],
    },
    {
      name: "Giới hạn của tổng và tích nhiều số hạng: rút gọn trước",
      dauHieu: R`Biểu thức là tổng hoặc tích có số số hạng tăng theo $n$, không thể lấy giới hạn từng số hạng rồi cộng.`,
      buoc: [
        "Tìm công thức thu gọn của tổng hoặc tích, bằng công thức quen thuộc hoặc tách để triệt tiêu.",
        R`Viết kết quả thành phân thức theo $n$.`,
        R`Chia tử và mẫu cho lũy thừa cao nhất của $n$ rồi qua giới hạn.`,
      ],
      bay: R`Lấy giới hạn từng số hạng bằng không rồi cộng lại, trong khi số số hạng cũng tăng theo $n$.`,
      ungDung: "Ước lượng tổng chi phí trung bình khi số đơn vị sản xuất rất lớn, hoặc tỉ lệ sống sót sau nhiều vòng.",
      kyNang: "Nhận ra khi nào không được qua giới hạn từng số hạng, và rút gọn trước khi qua giới hạn.",
      bai: [
        bai(4,
          R`Tính $\lim\frac{1^2+2^2+\cdots+n^2}{n^3}$.`,
          R`Dùng $1^2+2^2+\cdots+n^2=\frac{n(n+1)(2n+1)}{6}$, rồi chia cho $n^3$.`,
          R`Giới hạn bằng $\frac{1}{3}$.`,
          [
            [R`Biểu thức bằng $\frac{n(n+1)(2n+1)}{6n^3}=\frac{1}{6}\left(1+\frac{1}{n}\right)\left(2+\frac{1}{n}\right)$.`, "Thu gọn tổng bằng công thức tổng bình phương, rồi chia từng thừa số cho $n$."],
            [R`Khi $n\to\infty$, giới hạn bằng $\frac{1}{6}\cdot 1\cdot 2=\frac{1}{3}$.`, "Mỗi phân thức có mẫu tăng vô hạn dần về không."],
          ],
          [["limit(summation(k**2, (k, 1, n))/n**3, n, oo)", "Rational(1,3)"]]),
        bai(5,
          R`Tính $\lim\left(1-\frac{1}{2^2}\right)\left(1-\frac{1}{3^2}\right)\cdots\left(1-\frac{1}{n^2}\right)$.`,
          R`Viết $1-\frac{1}{k^2}=\frac{k-1}{k}\cdot\frac{k+1}{k}$ rồi nhân để triệt tiêu.`,
          R`Giới hạn bằng $\frac{1}{2}$.`,
          [
            [R`Tích các thừa số $\frac{k-1}{k}$ từ $k=2$ đến $n$ bằng $\frac{1}{n}$, tích các thừa số $\frac{k+1}{k}$ bằng $\frac{n+1}{2}$.`, "Hai tích triệt tiêu dây chuyền, mỗi tử bị mẫu kế tiếp xóa."],
            [R`Vậy tích bằng $\frac{n+1}{2n}$, và giới hạn bằng $\frac{1}{2}$.`, "Chia tử và mẫu cho $n$ rồi cho $n$ ra vô cực."],
          ],
          [["product(1-1/k**2, (k, 2, 5))", "Rational(6,10)"], ["limit((n+1)/(2*n), n, oo)", "Rational(1,2)"]]),
      ],
    },
  ],
};
