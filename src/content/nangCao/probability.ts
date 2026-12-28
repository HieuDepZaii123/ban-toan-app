import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const probabilityNangCao: TopicNangCao = {
  id: "probability",
  huong: [
    {
      name: "Phép thử lặp độc lập và câu hỏi cần ít nhất bao nhiêu lần",
      dauHieu: "Cùng một phép thử lặp lại độc lập, mỗi lần thành công với cùng xác suất, đề hỏi xác suất đúng k lần hoặc số lần thử tối thiểu.",
      buoc: [
        R`Xác định số lần thử $n$ và xác suất thành công $p$ của mỗi lần.`,
        R`Xác suất đúng $k$ lần là $\binom{n}{k}p^k(1-p)^{n-k}$, cộng các trường hợp nếu đề hỏi ít nhất hay nhiều nhất.`,
        R`Với ít nhất một lần, dùng biến cố đối: $1-(1-p)^n$.`,
        R`Muốn tìm $n$, giải bất phương trình mũ bằng logarit, nhớ đổi chiều khi chia cho logarit âm.`,
      ],
      bay: "Cộng xác suất của từng lần thử thay vì dùng biến cố đối, tổng có thể vượt quá một.",
      ungDung: "Tính số lần thử nghiệm cần chạy để gần như chắc chắn phát hiện một lỗi hiếm, hay số vé cần mua để có cơ hội trúng mong muốn.",
      kyNang: "Chuyển một câu hỏi về độ chắc chắn thành bất phương trình, và dùng biến cố đối để tránh chia nhiều trường hợp.",
      bai: [
        bai(4,
          R`Số liệu giả định. Một người ném bóng vào rổ, mỗi lần trúng với xác suất $0{,}3$, các lần độc lập. Cần ném ít nhất bao nhiêu lần để xác suất trúng ít nhất một lần lớn hơn $0{,}9$?`,
          R`Viết $1-0{,}7^n>0{,}9$, tức $0{,}7^n<0{,}1$, rồi lấy logarit.`,
          R`Cần ném ít nhất $7$ lần.`,
          [
            [R`Xác suất trượt cả $n$ lần là $0{,}7^n$, nên cần $0{,}7^n<0{,}1$.`, "Biến cố đối của trúng ít nhất một lần là trượt tất cả."],
            [R`Lấy logarit được $n>\frac{\ln 0{,}1}{\ln 0{,}7}\approx 6{,}46$, nên $n$ nhỏ nhất là $7$.`, "Chia cho $\\ln 0{,}7<0$ phải đổi chiều bất đẳng thức."],
            [R`Kiểm lại: sáu lần cho xác suất khoảng $0{,}882$, bảy lần cho khoảng $0{,}918$.`, "Thử hai số nguyên quanh ngưỡng để chắc chắn số nhỏ nhất."],
          ],
          [["ceiling(log(Rational(1,10))/log(Rational(7,10)))", "7"], ["floor(1000*(1-Rational(7,10)**7))", "917"], ["floor(1000*(1-Rational(7,10)**6))", "882"]]),
        bai(5,
          R`Một đề trắc nghiệm có $10$ câu, mỗi câu $4$ phương án, chỉ một phương án đúng. Chọn ngẫu nhiên mọi câu. Tính xác suất đúng ít nhất $8$ câu.`,
          R`Cộng ba trường hợp đúng $8$, $9$, $10$ câu với $p=\frac{1}{4}$.`,
          R`Xác suất bằng $\frac{109}{262144}$, khoảng $0{,}04\%$.`,
          [
            [R`Xác suất đúng $k$ câu là $\binom{10}{k}\left(\frac{1}{4}\right)^k\left(\frac{3}{4}\right)^{10-k}$.`, "Mười câu là mười phép thử độc lập cùng xác suất đúng một phần tư."],
            [R`Tổng ba trường hợp bằng $\frac{45\cdot 9+10\cdot 3+1}{4^{10}}=\frac{436}{1048576}=\frac{109}{262144}$.`, "Đưa về cùng mẫu $4^{10}$ để cộng."],
          ],
          [["summation(binomial(10,k)*Rational(1,4)**k*Rational(3,4)**(10-k), (k, 8, 10))", "Rational(109,262144)"]]),
      ],
    },
    {
      name: "Xác suất có điều kiện bằng không gian thu gọn và công thức Bayes",
      dauHieu: "Đề cho biết một điều đã xảy ra rồi hỏi xác suất của một điều khác, hoặc hỏi nguyên nhân sau khi thấy kết quả.",
      buoc: [
        R`Viết rõ biến cố điều kiện $B$, tức điều đã biết.`,
        R`Nếu các kết quả đồng khả năng, thu gọn không gian về $B$ và đếm: $P(A\mid B)=\frac{n(A\cap B)}{n(B)}$.`,
        R`Nếu có nhiều nguyên nhân, lập sơ đồ cây và dùng $P(H\mid B)=\frac{P(H)P(B\mid H)}{\sum P(H_i)P(B\mid H_i)}$.`,
        "Kiểm kết quả nằm giữa không và một, và so với trực giác.",
      ],
      bay: R`Nhầm $P(A\mid B)$ với $P(B\mid A)$, hai số này thường rất khác nhau.`,
      ungDung: "Đọc kết quả xét nghiệm y tế, lọc thư rác, hay ước lượng một sản phẩm lỗi đến từ dây chuyền nào.",
      kyNang: "Cập nhật niềm tin khi có thông tin mới, và giữ đúng chiều của điều kiện.",
      bai: [
        bai(4,
          R`Gieo hai con xúc xắc. Biết tổng số chấm không nhỏ hơn $9$, tính xác suất có ít nhất một mặt $6$ chấm.`,
          R`Đếm các cặp có tổng từ $9$ đến $12$, rồi đếm trong đó các cặp có mặt $6$.`,
          R`Xác suất bằng $\frac{7}{10}$.`,
          [
            [R`Số cặp có tổng $9$, $10$, $11$, $12$ lần lượt là $4$, $3$, $2$, $1$, tổng cộng $10$ cặp.`, "Không gian thu gọn gồm các kết quả thỏa điều đã biết, mỗi cặp vẫn đồng khả năng."],
            [R`Trong đó có $7$ cặp chứa mặt $6$: sáu cặp một mặt $6$ với mặt kia là $3$, $4$, $5$, và cặp $(6;6)$.`, "Đếm trong không gian thu gọn, không đếm lại trên ba mươi sáu cặp."],
          ],
          [["Rational(2*3+1, 4+3+2+1)", "Rational(7,10)"]]),
        bai(5,
          R`Hộp I có $3$ bi đỏ và $2$ bi xanh, hộp II có $1$ bi đỏ và $4$ bi xanh. Chọn ngẫu nhiên một hộp rồi rút một bi, được bi đỏ. Tính xác suất bi đó từ hộp I.`,
          R`Lập sơ đồ cây hai tầng, rồi chia nhánh hộp I và đỏ cho tổng các nhánh đỏ.`,
          R`Xác suất bằng $\frac{3}{4}$.`,
          [
            [R`Xác suất rút đỏ là $\frac{1}{2}\cdot\frac{3}{5}+\frac{1}{2}\cdot\frac{1}{5}=\frac{2}{5}$.`, "Công thức xác suất toàn phần trên hai nhánh hộp."],
            [R`Gọi $H$ là biến cố chọn hộp I và $D$ là biến cố rút được bi đỏ. Theo Bayes, $P(H\mid D)=\frac{\frac{1}{2}\cdot\frac{3}{5}}{\frac{2}{5}}=\frac{3}{4}$.`, "Chia xác suất của nhánh cần xét cho tổng mọi nhánh cho bi đỏ."],
          ],
          [["(Rational(1,2)*Rational(3,5))/(Rational(1,2)*Rational(3,5)+Rational(1,2)*Rational(1,5))", "Rational(3,4)"]]),
      ],
    },
  ],
};
