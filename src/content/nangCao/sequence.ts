import { bai } from "./make.ts";
import type { TopicNangCao } from "./types.ts";

const R = String.raw;

export const sequenceNangCao: TopicNangCao = {
  id: "sequence",
  huong: [
    {
      name: "Dãy truy hồi bậc nhất: đưa về cấp số nhân",
      dauHieu: R`Dãy cho bởi $u_{n+1}=au_n+b$ với $a\neq 1$, đề hỏi số hạng tổng quát, một số hạng xa hoặc giới hạn.`,
      buoc: [
        R`Tìm số $c$ thỏa $c=ac+b$, tức $c=\frac{b}{1-a}$.`,
        R`Đặt $v_n=u_n-c$. Trừ hai đẳng thức được $v_{n+1}=av_n$, nên dãy mới là cấp số nhân công bội $a$.`,
        R`Viết $v_n=v_1a^{n-1}$ rồi trả về $u_n=c+v_1a^{n-1}$.`,
        "Thử lại công thức với hai số hạng đầu tính trực tiếp từ hệ thức truy hồi.",
      ],
      bay: "Viết công thức cấp số nhân thẳng cho dãy ban đầu, trong khi chỉ dãy đã dịch mới là cấp số nhân.",
      ungDung: "Trả góp hằng tháng, thuốc tích lũy trong máu sau mỗi liều, hay số cá trong hồ khi mỗi năm thả thêm đều là dãy truy hồi bậc nhất.",
      kyNang: "Tìm trạng thái cân bằng của một quá trình lặp và đo khoảng cách tới trạng thái đó.",
      bai: [
        bai(4,
          R`Cho $u_1=1$ và $u_{n+1}=2u_n+3$. Tìm công thức của $u_n$ và tính $u_5$.`,
          R`Số $c$ thỏa $c=2c+3$ là $c=-3$, nên xét $v_n=u_n+3$.`,
          R`Công thức là $u_n=2^{n+1}-3$, và $u_5=61$.`,
          [
            [R`Đặt $v_n=u_n+3$ thì $v_{n+1}=u_{n+1}+3=2u_n+6=2v_n$.`, "Dãy đã dịch nhân đôi sau mỗi bước, nên là cấp số nhân công bội $2$."],
            [R`Vì $v_1=4$, ta có $v_n=4\cdot 2^{n-1}=2^{n+1}$, nên $u_n=2^{n+1}-3$.`, "Công thức số hạng tổng quát của cấp số nhân, rồi trừ lại $3$."],
            [R`Tính trực tiếp $1, 5, 13, 29, 61$, khớp với $2^6-3=61$.`, "Thử lại bằng hệ thức truy hồi để chắc chắn công thức đúng."],
          ],
          [["2**(5+1)-3", "61"], ["2*(2*(2*(2*1+3)+3)+3)+3", "2**6-3"]]),
        bai(5,
          R`Cho $u_1=5$ và $u_{n+1}=\frac{u_n}{2}+1$. Tìm $u_n$ và $\lim u_n$.`,
          R`Số $c$ thỏa $c=\frac{c}{2}+1$ là $c=2$. Dãy $u_n-2$ là cấp số nhân công bội $\frac{1}{2}$.`,
          R`Công thức là $u_n=2+3\left(\frac{1}{2}\right)^{n-1}$, và giới hạn bằng $2$.`,
          [
            [R`Đặt $v_n=u_n-2$ thì $v_{n+1}=\frac{v_n}{2}$ và $v_1=3$.`, "Trừ hai đẳng thức $u_{n+1}=\\frac{u_n}{2}+1$ và $2=\\frac{2}{2}+1$."],
            [R`Vậy $u_n=2+3\left(\frac{1}{2}\right)^{n-1}$, chẳng hạn $u_3=\frac{11}{4}$.`, "Tính trực tiếp $5$, rồi $\\frac{7}{2}$, rồi $\\frac{11}{4}$, khớp với công thức."],
            [R`Vì $\left(\frac{1}{2}\right)^{n-1}\to 0$, ta có $\lim u_n=2$.`, "Lũy thừa của một số có trị tuyệt đối nhỏ hơn $1$ dần về không."],
          ],
          [["limit(2+3*Rational(1,2)**(n-1), n, oo)", "2"], ["2+3*Rational(1,2)**2", "Rational(11,4)"]]),
      ],
    },
    {
      name: "Tổng sai phân: tách số hạng thành hiệu",
      dauHieu: "Đề hỏi tổng của nhiều số hạng có dạng phân thức tích liên tiếp, hoặc tích nhân với giai thừa.",
      buoc: [
        R`Tìm hàm $g$ sao cho số hạng thứ $k$ bằng $g(k)-g(k+1)$.`,
        "Viết vài số hạng đầu và cuối để thấy các số hạng ở giữa triệt tiêu.",
        R`Tổng bằng $g(1)-g(n+1)$.`,
        R`Kiểm tra công thức với một giá trị $n$ nhỏ bằng cách cộng trực tiếp.`,
      ],
      bay: "Tách sai hệ số khi phân thức có ba thừa số, làm tổng lệch một hằng số nhân.",
      ungDung: "Tính tổng chi phí tích lũy hoặc tổng quãng đường khi mỗi bước đi được một phần của bước trước.",
      kyNang: "Biến một tổng dài thành hai số hạng nhờ triệt tiêu, và luôn thử lại với n nhỏ.",
      bai: [
        bai(5,
          R`Tính $S_n=\sum_{k=1}^{n}\frac{1}{k(k+1)(k+2)}$ và $\lim S_n$.`,
          R`Viết $\frac{1}{k(k+1)(k+2)}=\frac{1}{2}\left(\frac{1}{k(k+1)}-\frac{1}{(k+1)(k+2)}\right)$.`,
          R`Tổng là $S_n=\frac{1}{4}-\frac{1}{2(n+1)(n+2)}$, và giới hạn bằng $\frac{1}{4}$.`,
          [
            [R`Quy đồng vế phải được $\frac{1}{2}\cdot\frac{(k+2)-k}{k(k+1)(k+2)}=\frac{1}{k(k+1)(k+2)}$.`, "Kiểm tra phép tách trước khi cộng, vì hệ số một phần hai dễ bị quên."],
            [R`Cộng từ $k=1$ đến $n$, các số hạng giữa triệt tiêu, còn $\frac{1}{2}\left(\frac{1}{2}-\frac{1}{(n+1)(n+2)}\right)$.`, "Mỗi số hạng âm của bước $k$ bị số hạng dương của bước $k+1$ xóa."],
            [R`Khi $n\to\infty$, phần $\frac{1}{(n+1)(n+2)}\to 0$, nên $\lim S_n=\frac{1}{4}$.`, "Mẫu tăng vô hạn nên phân thức dần về không."],
          ],
          [["summation(1/(k*(k+1)*(k+2)), (k, 1, 10))", "Rational(1,4)-1/(2*11*12)"], ["limit(Rational(1,4)-1/(2*(n+1)*(n+2)), n, oo)", "Rational(1,4)"]]),
        bai(4,
          R`Tính $\sum_{k=1}^{n}k\cdot k!$.`,
          R`Viết $k\cdot k!=(k+1)!-k!$.`,
          R`Tổng bằng $(n+1)!-1$.`,
          [
            [R`Ta có $(k+1)!-k!=k!\,(k+1-1)=k\cdot k!$.`, "Đặt thừa số chung $k!$ để thấy phép tách đúng."],
            [R`Cộng từ $k=1$ đến $n$ được $(n+1)!-1!=(n+1)!-1$.`, "Các giai thừa ở giữa triệt tiêu, chỉ còn số đầu và số cuối."],
          ],
          [["summation(k*factorial(k), (k, 1, 6))", "factorial(7)-1"]]),
      ],
    },
  ],
};
