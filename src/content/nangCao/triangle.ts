import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const triangleNangCao: TopicNangCao = {
  id: "triangle",
  huong: [
    {
      name: "Nhận dạng tam giác từ một hệ thức giữa cạnh và góc",
      dauHieu: "Đề cho một đẳng thức trộn cạnh với sin, cos của góc và hỏi tam giác có dạng gì.",
      buoc: [
        R`Chọn đổi hết về cạnh: dùng $\cos A=\frac{b^2+c^2-a^2}{2bc}$ và $\sin A=\frac{a}{2R}$.`,
        "Quy đồng, rút gọn đến một đẳng thức đơn giản giữa các cạnh.",
        "Đọc kết luận: hai cạnh bằng nhau là tam giác cân, tổng bình phương bằng bình phương cạnh còn lại là tam giác vuông.",
        "Thử lại bằng một tam giác cụ thể có dạng vừa tìm.",
      ],
      bay: "Chia hai vế cho một biểu thức có thể bằng không, bỏ sót trường hợp tam giác vuông.",
      ungDung: "Thợ mộc và kỹ sư kiểm tra một khung có cân hay vuông bằng cách đo cạnh, vì đo cạnh dễ hơn đo góc.",
      kyNang: "Chọn một ngôn ngữ thống nhất, chỉ cạnh hoặc chỉ góc, trước khi biến đổi.",
      bai: [
        bai(4,
          R`Tam giác $ABC$ có $a\cos B=b\cos A$. Chứng minh tam giác cân.`,
          R`Thay hai côsin bằng định lí côsin và rút gọn.`,
          R`Tam giác cân tại $C$, vì $a=b$.`,
          [
            [R`Thay vào được $a\cdot\frac{a^2+c^2-b^2}{2ac}=b\cdot\frac{b^2+c^2-a^2}{2bc}$.`, "Định lí côsin đổi góc về cạnh, mọi mẫu đều dương."],
            [R`Nhân hai vế với $2c$ được $a^2+c^2-b^2=b^2+c^2-a^2$, tức $a^2=b^2$.`, "Rút gọn các hạng tử chung ở hai vế."],
            [R`Vì cạnh dương, $a=b$, nên tam giác cân tại $C$.`, "Hai cạnh đối diện hai góc A và B bằng nhau."],
          ],
          [["simplify(a*(a**2+c**2-b**2)/(2*a*c)-b*(b**2+c**2-a**2)/(2*b*c))", "(a**2-b**2)/c"]]),
        bai(4,
          R`Tam giác $ABC$ có $\sin A=2\sin B\cos C$. Tam giác có dạng gì?`,
          R`Dùng định lí sin để đổi $\sin A$, $\sin B$ thành cạnh, và định lí côsin cho $\cos C$.`,
          R`Tam giác cân tại $A$, vì $b=c$.`,
          [
            [R`Đẳng thức thành $\frac{a}{2R}=2\cdot\frac{b}{2R}\cdot\frac{a^2+b^2-c^2}{2ab}$, tức $a^2=a^2+b^2-c^2$.`, "Nhân hai vế với $2Ra$ để bỏ mẫu."],
            [R`Suy ra $b^2=c^2$, nên $b=c$.`, "Cạnh tam giác dương nên lấy căn không mất nghiệm."],
          ],
          [["simplify(2*b*(a**2+b**2-c**2)/(2*a*b)*a - a**2)", "b**2-c**2"]]),
      ],
    },
    {
      name: "Đo khoảng cách không tới được bằng hai điểm quan sát",
      dauHieu: "Bài toán thực tế có một điểm không đến được, như cây bên kia sông, và hai điểm đo được góc nhìn.",
      buoc: [
        "Chọn hai điểm đo được khoảng cách giữa chúng và đo hai góc nhìn tới điểm cần xét.",
        "Tính góc thứ ba bằng tổng ba góc trong tam giác.",
        "Dùng định lí sin để tính khoảng cách từ một điểm quan sát tới điểm cần xét.",
        "Muốn biết khoảng cách vuông góc, như chiều rộng sông, nhân với sin của góc nhìn.",
      ],
      bay: "Dùng nhầm cạnh đối diện khi áp dụng định lí sin.",
      ungDung: "Đo chiều rộng sông, khoảng cách tới một tòa nhà hay chiều cao một ngọn núi mà không cần đến đó.",
      kyNang: "Chọn tam giác phù hợp từ một tình huống thực, và nhận ra rằng khoảng cách ngắn nhất từ một điểm tới một đường là đường cao.",
      bai: [
        bai(4,
          R`Số liệu giả định. Hai điểm $A$, $B$ cùng bờ sông cách nhau $100$ mét. Cây $C$ bên kia sông nhìn từ $A$ dưới góc $\widehat{CAB}=60^\circ$ và từ $B$ dưới góc $\widehat{CBA}=75^\circ$. Tính $AC$.`,
          R`Góc tại $C$ bằng $45^\circ$. Áp dụng định lí sin với cặp $AC$ đối diện góc $B$.`,
          R`Khoảng cách là $AC=50(\sqrt{3}+1)$ mét, khoảng $136{,}6$ mét.`,
          [
            [R`Góc $C$ bằng $180^\circ-60^\circ-75^\circ=45^\circ$.`, "Tổng ba góc trong tam giác bằng $180^\\circ$."],
            [R`Theo định lí sin, $AC=\frac{AB\sin B}{\sin C}=\frac{100\sin 75^\circ}{\sin 45^\circ}=50(\sqrt{3}+1)$ mét.`, "Cạnh AC đối diện góc B, cạnh AB đối diện góc C."],
          ],
          [["100*sin(5*pi/12)/sin(pi/4)", "50*sqrt(3)+50"]]),
        bai(5,
          R`Số liệu giả định. Với số liệu ở bài trên, tính chiều rộng sông, tức khoảng cách từ $C$ tới đường $AB$.`,
          R`Khoảng cách ngắn nhất từ $C$ tới bờ $AB$ là đường cao $CH$, bằng $AC\sin 60^\circ$.`,
          R`Chiều rộng sông là $25(3+\sqrt{3})$ mét, khoảng $118{,}3$ mét.`,
          [
            [R`Gọi $H$ là hình chiếu của $C$ lên $AB$. Tam giác $ACH$ vuông tại $H$ có góc $A$ bằng $60^\circ$.`, "Chân đường vuông góc cho đoạn ngắn nhất từ C tới đường bờ sông."],
            [R`Vậy $CH=AC\sin 60^\circ=50(\sqrt{3}+1)\cdot\frac{\sqrt{3}}{2}=25(3+\sqrt{3})$ mét.`, "Trong tam giác vuông, cạnh đối bằng cạnh huyền nhân sin góc."],
          ],
          [["50*(sqrt(3)+1)*sin(pi/3)", "25*(3+sqrt(3))"]]),
      ],
    },
  ],
};
