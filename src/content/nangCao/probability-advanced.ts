import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const probabilityAdvancedNangCao: TopicNangCao = {
  id: "probability-advanced",
  huong: [
    {
      name: "Kỳ vọng bằng tính tuyến tính và biến chỉ báo",
      dauHieu: "Đề hỏi kỳ vọng của một số đếm phức tạp, như số người nhận đúng quà hay số mặt khác nhau xuất hiện.",
      buoc: [
        R`Viết số đếm thành tổng các biến chỉ báo $X=I_1+\cdots+I_n$, mỗi $I_k$ bằng một khi sự kiện thứ k xảy ra.`,
        R`Tính $E[I_k]$, bằng xác suất để sự kiện thứ $k$ xảy ra.`,
        R`Cộng lại: $E[X]$ bằng tổng các xác suất đó, không cần các sự kiện độc lập.`,
      ],
      bay: "Cố tìm cả phân phối của X trong khi đề chỉ hỏi kỳ vọng.",
      ungDung: "Ước lượng số khách trùng lịch, số trang web bị trùng mã băm, hay số món khác nhau trong một đơn hàng ngẫu nhiên.",
      kyNang: "Chia một đại lượng phức tạp thành tổng của nhiều phần đơn giản.",
      bai: [
        bai(4,
          R`Bỏ ngẫu nhiên $5$ lá thư vào $5$ phong bì có ghi địa chỉ. Tính kỳ vọng số thư vào đúng phong bì.`,
          R`Mỗi lá thư vào đúng phong bì với xác suất $\frac{1}{5}$.`,
          R`Kỳ vọng bằng $1$.`,
          [
            [R`Gọi $I_k$ bằng một khi lá thư thứ $k$ đúng chỗ, $E[I_k]=\frac{1}{5}$.`, "Mỗi lá thư có năm vị trí đồng khả năng."],
            [R`Vậy $E[X]=5\cdot\frac{1}{5}=1$, dù các $I_k$ không độc lập.`, "Kỳ vọng của tổng bằng tổng các kỳ vọng trong mọi trường hợp."],
          ],
          [["summation(Rational(1,5), (k, 1, 5))", "1"]]),
        bai(5,
          R`Gieo một con xúc xắc $10$ lần. Tính kỳ vọng số mặt khác nhau đã xuất hiện.`,
          R`Mặt thứ $k$ xuất hiện ít nhất một lần với xác suất $1-\left(\frac{5}{6}\right)^{10}$.`,
          R`Kỳ vọng bằng $6\left(1-\left(\frac{5}{6}\right)^{10}\right)$, khoảng $5{,}03$.`,
          [
            [R`Gọi $I_k$ bằng một khi mặt $k$ xuất hiện. Xác suất không xuất hiện trong mười lần là $\left(\frac{5}{6}\right)^{10}$.`, "Biến cố đối của xuất hiện ít nhất một lần."],
            [R`Cộng sáu biến chỉ báo được $6\left(1-\left(\frac{5}{6}\right)^{10}\right)$.`, "Tính tuyến tính của kỳ vọng."],
          ],
          [["6*(1-Rational(5,6)**10)", "6-6*Rational(5,6)**10"], ["floor(100*6*(1-Rational(5,6)**10))", "503"]]),
      ],
    },
    {
      name: "Kỳ vọng và phương sai của biến đổi tuyến tính và của tích",
      dauHieu: R`Biến mới là $aX+b$, hoặc là tích của hai biến độc lập, đề hỏi kỳ vọng hay phương sai.`,
      buoc: [
        R`Dùng $E[aX+b]=aE[X]+b$ và $\operatorname{Var}(aX+b)=a^2\operatorname{Var}(X)$.`,
        R`Với $X$, $Y$ độc lập, $E[XY]=E[X]E[Y]$.`,
        R`Với phân phối nhị thức $B(n;p)$, dùng $E=np$ và $\operatorname{Var}=np(1-p)$.`,
      ],
      bay: R`Viết $\operatorname{Var}(aX+b)=a\operatorname{Var}(X)+b$, quên bình phương hệ số và quên rằng dịch chuyển không đổi độ phân tán.`,
      ungDung: "Tính lợi nhuận kỳ vọng và rủi ro khi doanh thu là một hàm bậc nhất của số sản phẩm bán ra.",
      kyNang: "Tách phần dịch chuyển khỏi phần co giãn của một biến ngẫu nhiên.",
      bai: [
        bai(4,
          R`Số liệu giả định. Gọi $X$ là số khách mua hàng trong $20$ người ghé, mỗi người mua với xác suất $0{,}3$ độc lập. Lãi là $Y=2X-5$ triệu đồng. Tính kỳ vọng và phương sai của $Y$.`,
          R`Biến X có phân phối nhị thức. Dùng các công thức cho biến đổi bậc nhất.`,
          R`Kỳ vọng là $7$ triệu đồng, phương sai là $16{,}8$ triệu đồng bình phương.`,
          [
            [R`Ta có $E[X]=20\cdot 0{,}3=6$ và $\operatorname{Var}(X)=20\cdot 0{,}3\cdot 0{,}7=4{,}2$.`, "Công thức của phân phối nhị thức."],
            [R`Vậy $E[Y]=2\cdot 6-5=7$ và $\operatorname{Var}(Y)=4\cdot 4{,}2=16{,}8$.`, "Hằng số trừ đi không làm đổi phương sai, hệ số hai được bình phương."],
          ],
          [["2*20*Rational(3,10)-5", "7"], ["4*20*Rational(3,10)*Rational(7,10)", "Rational(84,5)"]]),
        bai(4,
          R`Gieo hai con xúc xắc độc lập, nhận số nghìn đồng bằng tích hai mặt. Tính kỳ vọng số tiền nhận.`,
          R`Hai mặt độc lập nên kỳ vọng của tích bằng tích các kỳ vọng.`,
          R`Kỳ vọng là $\frac{49}{4}$ nghìn đồng, tức $12{,}25$ nghìn đồng.`,
          [
            [R`Mỗi mặt có kỳ vọng $\frac{1+2+\cdots+6}{6}=\frac{7}{2}$.`, "Sáu mặt đồng khả năng nên trung bình cộng sáu giá trị là kỳ vọng."],
            [R`Vậy kỳ vọng của tích bằng $\frac{7}{2}\cdot\frac{7}{2}=\frac{49}{4}$.`, "Tính chất của kỳ vọng khi hai biến độc lập. Cộng trực tiếp ba mươi sáu cặp cho cùng kết quả."],
          ],
          [["summation(summation(i*j, (i, 1, 6)), (j, 1, 6))/36", "Rational(49,4)"]]),
      ],
    },
  ],
};
