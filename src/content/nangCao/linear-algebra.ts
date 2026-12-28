import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const linearAlgebraNangCao: TopicNangCao = {
  id: "linear-algebra",
  huong: [
    {
      name: "Lũy thừa ma trận bằng chéo hóa hoặc định lí Cayley–Hamilton",
      dauHieu: R`Đề hỏi $A^n$ với $n$ lớn hoặc tổng quát, nhân trực tiếp quá dài.`,
      buoc: [
        "Tìm các giá trị riêng từ phương trình đặc trưng.",
        R`Nếu có đủ vectơ riêng độc lập, viết $A=PDP^{-1}$ và $A^n=PD^nP^{-1}$.`,
        R`Với ma trận cỡ hai, có thể dùng $A^2=\operatorname{tr}(A)A-\det(A)I$ để hạ bậc liên tiếp.`,
        R`Kiểm công thức với $n=1$ và $n=2$.`,
      ],
      bay: R`Viết $A^n$ bằng ma trận lấy lũy thừa từng phần tử, điều chỉ đúng với ma trận đường chéo.`,
      ungDung: "Mô hình chuyển trạng thái, như tỉ lệ khách hàng chuyển giữa hai nhà mạng mỗi tháng, cần lũy thừa của một ma trận.",
      kyNang: "Đổi sang một hệ tọa độ trong đó phép biến đổi đơn giản, rồi đổi lại.",
      bai: [
        bai(4,
          R`Cho $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Tìm $A^n$.`,
          R`Giá trị riêng là $1$ và $3$, với vectơ riêng $(1;-1)$ và $(1;1)$.`,
          R`Kết quả là $A^n=\frac{1}{2}\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$.`,
          [
            [R`Phương trình đặc trưng $(2-\lambda)^2-1=0$ cho $\lambda=1$ và $\lambda=3$.`, "Hai giá trị riêng khác nhau nên ma trận chéo hóa được."],
            [R`Với $P=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ và $D=\operatorname{diag}(1;3)$, nhân $PD^nP^{-1}$ được công thức trên.`, "Lũy thừa của ma trận đường chéo là lũy thừa từng phần tử trên đường chéo."],
            [R`Với $n=5$, phần tử góc trên phải bằng $\frac{3^5-1}{2}=121$.`, "Thử lại bằng phép nhân trực tiếp cho cùng kết quả."],
          ],
          [["(Matrix([[2,1],[1,2]])**5)[0,1]", "(3**5-1)/2"], ["(Matrix([[2,1],[1,2]])**5)[0,0]", "(3**5+1)/2"]]),
        bai(4,
          R`Cho $A=\begin{pmatrix}1&2\\3&4\end{pmatrix}$. Dùng định lí Cayley–Hamilton để tính $A^3$.`,
          R`Vết bằng $5$, định thức bằng $-2$, nên $A^2=5A+2I$.`,
          R`Kết quả là $A^3=27A+10I=\begin{pmatrix}37&54\\81&118\end{pmatrix}$.`,
          [
            [R`Định lí cho $A^2-5A-2I=0$, tức $A^2=5A+2I$.`, "Ma trận thỏa chính phương trình đặc trưng của nó."],
            [R`Nhân thêm $A$ được $A^3=5A^2+2A=5(5A+2I)+2A=27A+10I$.`, "Thay $A^2$ bằng biểu thức bậc nhất để hạ bậc."],
          ],
          [["(Matrix([[1,2],[3,4]])**3)[1,1]", "27*4+10"], ["(Matrix([[1,2],[3,4]])**3)[0,0]", "27+10"]]),
      ],
    },
    {
      name: "Hệ tuyến tính chứa tham số: biện luận bằng định thức",
      dauHieu: "Hệ hai phương trình hai ẩn có tham số, đề hỏi khi nào hệ có nghiệm duy nhất, vô nghiệm hay vô số nghiệm.",
      buoc: [
        R`Tính định thức $D$ của ma trận hệ số.`,
        R`Khi $D\neq 0$, hệ có nghiệm duy nhất $x=\frac{D_x}{D}$, $y=\frac{D_y}{D}$.`,
        R`Khi $D=0$, thay từng giá trị tham số vào hệ và xét trực tiếp: hai phương trình mâu thuẫn hay trùng nhau.`,
      ],
      bay: R`Kết luận vô nghiệm ngay khi $D=0$, bỏ qua khả năng hai phương trình trùng nhau.`,
      ungDung: "Mạch điện hay bài toán pha trộn có thông số thay đổi được, cần biết khi nào lời giải duy nhất.",
      kyNang: "Phân tích theo trường hợp có hệ thống, không bỏ sót giá trị đặc biệt của tham số.",
      bai: [
        bai(4,
          R`Biện luận theo $m$ hệ $x+my=1$, $mx+y=2$.`,
          R`Tính $D=1-m^2$, rồi thay $m=1$ và $m=-1$ vào hệ.`,
          R`Hệ có nghiệm duy nhất khi $m\neq\pm 1$, và vô nghiệm khi $m=1$ hoặc $m=-1$.`,
          [
            [R`Ta có $D=1-m^2$ và $D_x=1-2m$, nên khi $m\neq\pm 1$, $x=\frac{1-2m}{1-m^2}$.`, "Định thức khác không bảo đảm nghiệm duy nhất theo quy tắc Cramer."],
            [R`Khi $m=1$ hệ thành $x+y=1$ và $x+y=2$, mâu thuẫn. Khi $m=-1$ hệ thành $x-y=1$ và $x-y=-2$, cũng mâu thuẫn.`, "Thay trực tiếp để phân biệt vô nghiệm với vô số nghiệm."],
          ],
          [["Matrix([[1,m],[2,1]]).det()/Matrix([[1,m],[m,1]]).det()", "(1-2*m)/(1-m**2)"]]),
      ],
    },
  ],
};
