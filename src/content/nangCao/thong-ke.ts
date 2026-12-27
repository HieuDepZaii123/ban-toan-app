import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const thongKeNangCao: TopicNangCao = {
  id: "thong-ke",
  huong: [
    {
      name: "Tìm số liệu còn thiếu từ số trung bình và phương sai",
      dauHieu: "Đề cho một mẫu có một vài giá trị chưa biết cùng số trung bình hay phương sai của cả mẫu.",
      buoc: [
        "Đặt ẩn cho các giá trị chưa biết.",
        "Lập phương trình từ số trung bình: tổng các giá trị bằng cỡ mẫu nhân số trung bình.",
        R`Lập phương trình từ phương sai theo dạng $s^2=\overline{x^2}-\bar x^2$, chia cho cỡ mẫu.`,
        "Giải hệ, chọn nghiệm hợp với điều kiện của đề, rồi tính lại số đặc trưng để kiểm tra.",
      ],
      bay: R`Chia cho $n-1$ trong khi chương trình dùng phương sai chia cho $n$, hoặc quên bình phương số trung bình.`,
      ungDung: "Khôi phục điểm một bài kiểm tra bị mất khi còn biết điểm trung bình lớp, hoặc kiểm tra một báo cáo số liệu có nhất quán không.",
      kyNang: "Biến công thức thống kê thành phương trình, và dùng hai số đặc trưng để khóa hai ẩn.",
      bai: [
        bai(4,
          R`Mẫu số liệu $4, 6, 7, x, 10$ có số trung bình bằng $7$. Tìm $x$ và phương sai của mẫu.`,
          R`Tổng phải bằng $5\cdot 7=35$. Sau đó tính các độ lệch so với $7$.`,
          R`Giá trị là $x=8$, và phương sai bằng $4$.`,
          [
            [R`Ta có $4+6+7+x+10=35$, nên $x=8$.`, "Tổng các giá trị bằng cỡ mẫu nhân số trung bình."],
            [R`Các độ lệch là $-3, -1, 0, 1, 3$, tổng bình phương bằng $20$, nên phương sai bằng $\frac{20}{5}=4$.`, "Phương sai là trung bình của bình phương độ lệch, chia cho cỡ mẫu."],
          ],
          [["Rational(4+6+7+8+10, 5)", "7"], ["Rational((4-7)**2+(6-7)**2+0+(8-7)**2+(10-7)**2, 5)", "4"]]),
        bai(5,
          R`Mẫu số liệu $2, 4, a, b$ với $a<b$ có số trung bình bằng $5$ và phương sai bằng $5$. Tìm $a$ và $b$.`,
          R`Trung bình cho $a+b$. Phương sai cho tổng bình phương. Từ tổng và tổng bình phương suy ra tích.`,
          R`Hai giá trị là $a=6$ và $b=8$.`,
          [
            [R`Từ số trung bình, $2+4+a+b=20$, nên $a+b=14$.`, "Tổng bằng cỡ mẫu nhân số trung bình."],
            [R`Từ $s^2=\overline{x^2}-\bar x^2$, tổng bình phương bằng $4(5+25)=120$, nên $a^2+b^2=100$.`, "Trung bình của bình phương bằng phương sai cộng bình phương số trung bình."],
            [R`Vậy $ab=\frac{14^2-100}{2}=48$, nên $a$, $b$ là nghiệm của $t^2-14t+48=0$, tức $a=6$, $b=8$.`, "Biết tổng và tích thì hai số là nghiệm của một phương trình bậc hai."],
          ],
          [["Rational(2**2+4**2+6**2+8**2, 4)-5**2", "5"]]),
      ],
    },
    {
      name: "Trung vị và mốt của mẫu ghép nhóm bằng nội suy",
      dauHieu: "Đề cho bảng tần số theo các nhóm cùng độ rộng và hỏi trung vị, tứ phân vị hay mốt.",
      buoc: [
        R`Lập tần số tích lũy và tìm nhóm chứa vị trí $\frac{n}{2}$ cho trung vị, $\frac{n}{4}$ cho tứ phân vị thứ nhất.`,
        R`Nội suy: $M=u+\frac{\frac{n}{2}-C}{f}\cdot h$ với $u$ là đầu mút trái, $C$ là tần số tích lũy trước nhóm, $f$ là tần số nhóm, $h$ là độ rộng.`,
        R`Với mốt, lấy nhóm có tần số lớn nhất và $M_o=u+\frac{f-f_{-}}{(f-f_{-})+(f-f_{+})}\cdot h$, với $f_{-}$, $f_{+}$ là tần số hai nhóm kề.`,
        "Kiểm kết quả nằm trong nhóm vừa chọn.",
      ],
      bay: "Dùng tần số tích lũy của chính nhóm đang xét làm C, khiến kết quả bị kéo về đầu mút trái.",
      ungDung: "Ước lượng mức thu nhập ở giữa, thời gian chờ phổ biến hay tuổi điển hình khi số liệu chỉ có theo từng khoảng.",
      kyNang: "Đọc bảng tích lũy và dùng nội suy tuyến tính, một kỹ năng dùng cả trong đọc bản đồ và biểu đồ.",
      bai: [
        bai(4,
          R`Thời gian chờ tính bằng phút của $50$ khách: nhóm $[0;10)$ có $5$, $[10;20)$ có $12$, $[20;30)$ có $18$, $[30;40)$ có $10$, $[40;50)$ có $5$. Tính trung vị.`,
          R`Tần số tích lũy là $5, 17, 35$, vị trí $25$ nằm trong nhóm $[20;30)$.`,
          R`Trung vị là $\frac{220}{9}$ phút, khoảng $24{,}4$ phút.`,
          [
            [R`Vị trí giữa là $\frac{50}{2}=25$. Tần số tích lũy trước nhóm $[20;30)$ là $17<25$, đến hết nhóm là $35\ge 25$.`, "Nhóm chứa trung vị là nhóm đầu tiên có tần số tích lũy đạt vị trí giữa."],
            [R`Nội suy được $M=20+\frac{25-17}{18}\cdot 10=\frac{220}{9}$.`, "Dùng đầu mút trái, phần còn thiếu chia tần số nhóm, nhân độ rộng."],
          ],
          [["20+Rational(25-17, 18)*10", "Rational(220,9)"]]),
        bai(4,
          R`Với bảng thời gian chờ ở bài trên, tính mốt.`,
          R`Nhóm $[20;30)$ có tần số lớn nhất $18$, hai nhóm kề có tần số $12$ và $10$.`,
          R`Mốt là $\frac{170}{7}$ phút, khoảng $24{,}3$ phút.`,
          [
            [R`Hiệu với nhóm trước là $18-12=6$, với nhóm sau là $18-10=8$.`, "Mốt lệch về phía nhóm kề có tần số lớn hơn."],
            [R`Vậy $M_o=20+\frac{6}{6+8}\cdot 10=\frac{170}{7}$.`, "Thay vào công thức nội suy của mốt, kết quả nằm trong nhóm."],
          ],
          [["20+Rational(6, 6+8)*10", "Rational(170,7)"]]),
      ],
    },
  ],
};
