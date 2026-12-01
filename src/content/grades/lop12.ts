import type { GradeBook } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";
import { lop12KyThuat, lop12UngDung } from "./lop12extra.ts";
import { lop12TkNC, lop12XsNC } from "./lop12extra3.ts";
import { lop12DoThi, lop12OxyzNC, lop12TichPhanNC } from "./lop12extra2.ts";
import { lop12TichCoHuong, lop12TuongGiao } from "./lop12extra4.ts";
import { lop12QuanHeOxyz } from "./lop12extra5.ts";
import { lop12PtOxyz } from "./lop12extra6.ts";
import { lop12DtOxyzNC } from "./lop12extra7.ts";
import { lop12VectoKg } from "./lop11extra3.ts";
import { lop12VectoUngDung } from "./lop12extra10.ts";
import { lop12MatCauVtt, lop12OxyzVanDungCao } from "./lop12extra11.ts";
import { vdcCucTriBinhPhuong, vdcDungHinhOxyz } from "./lop12extra12.ts";
import { tiepDienCau, ungDungOxyzThucTe } from "./lop12extra13.ts";
import { ptMatCauTongQuat } from "./lop12extra14.ts";
import { ungDungXs12, vdcGtlnThamSo, vdcTichPhanThamSo } from "./lop12extra15.ts";
import { ungDungTk12, ungDungTp12 } from "./lop12extra16.ts";
import { lop12OxyzTongHop } from "./lop12extra8.ts";
import { baiCua, gop } from "./merge.ts";

const R = String.raw;

const lop12Base: GradeBook = {
  grade: 12,
  band: "thpt",
  title: "Khảo sát hàm số và đồ thị, tích phân, tọa độ không gian, thống kê và xác suất.",
  chapters: [
    chuong("khao-sat", "Khảo sát hàm số", [
      bai("cuc-tri", "Tính đơn điệu và cực trị",
        R`Nếu $f$ có đạo hàm tại một điểm cực trị thì $f'(x)=0$ tại điểm đó. Đây là điều kiện cần. Điều kiện đủ là $f'$ đổi dấu khi đi qua điểm đó. Nếu $f'$ không đổi dấu thì điểm dừng không phải cực trị.`,
        [vd(R`Xét $f(x)=-x^2+4x$. Tìm điểm cực trị và loại điểm dừng của $g(x)=x^3$.`,
          [
            buoc(R`Ta có $f'(x)=-2x+4=0$ khi $x=2$. Đây là điều kiện cần.`, "Hàm đa thức có đạo hàm mọi nơi. Điểm cực trị, nếu có, phải làm đạo hàm bằng $0$."),
            buoc(R`Đạo hàm $f'(1)$ bằng $2>0$ và $f'(3)$ bằng $-2<0$, nên $f'$ đổi từ dương sang âm. Điểm $x=2$ là điểm cực đại.`, "Đổi dấu của đạo hàm là điều kiện đủ. Với $g(x)=x^3$, $g'(0)=0$ nhưng $g'$ không đổi dấu, nên $x=0$ không phải cực trị."),
          ],
          R`Hàm $f$ đạt cực đại tại $x=2$. Điểm $x=0$ của $g(x)=x^3$ không phải cực trị.`,
          [{ expr: "solve(diff(-x**2+4*x, x), x)[0]", expect: "2" }, { expr: "diff(x**3, x).subs(x,0)", expect: "0" }, { expr: "diff(x**3, x).subs(x,1)", expect: "3" }],
        )],
        [
          luyen(R`Đạo hàm của $x^3-3x$ bằng $0$ tại những điểm nào?`, R`Tại $x=-1$ và $x=1$.`, [{ expr: "solve(diff(x**3-3*x, x), x)[0]", expect: "-1" }, { expr: "solve(diff(x**3-3*x, x), x)[1]", expect: "1" }], "Điều kiện cần của cực trị là đạo hàm bằng $0$. Còn phải xét đổi dấu trước khi gọi tên cực trị."),
          luyen(R`Với $f(x)=-x^2+4x$, dấu của $f'(1)$ và $f'(3)$ cho biết điều gì?`, R`Đạo hàm $f'(1)$ dương và $f'(3)$ âm, nên $x=2$ là điểm cực đại.`, [{ expr: "diff(-x**2+4*x, x).subs(x,1)", expect: "2" }, { expr: "diff(-x**2+4*x, x).subs(x,3)", expect: "-2" }], "Đạo hàm đổi từ dương sang âm. Đó là điều kiện đủ của cực đại."),
          luyen(R`Tính $f(1)$ với $f(x)=-x^2+4x$.`, R`Giá trị bằng $3$.`, [{ expr: "-(1**2)+4*1", expect: "3" }], "Thay hoành độ vào hàm. Đây là một giá trị của hàm, chưa phải tung độ cực đại."),
        ],
        { topicId: "survey" }),
      bai("gtln", "Giá trị lớn nhất và giá trị nhỏ nhất trên một đoạn",
        R`Hàm liên tục trên đoạn $[a;b]$ đạt giá trị lớn nhất và giá trị nhỏ nhất. Nếu đạo hàm chỉ bằng $0$ tại những điểm trong đoạn, so sánh giá trị tại các điểm đó và tại hai đầu mút.`,
        [vd(R`Tìm giá trị lớn nhất và giá trị nhỏ nhất của $f(x)=-x^2+4x$ trên $[0;3]$.`,
          [
            buoc(R`Điểm dừng $x=2$ nằm trong $[0;3]$.`, "Điều kiện cần $f'(x)=0$ cho $x=2$. Điểm này thuộc đoạn nên được đưa vào bảng so sánh."),
            buoc(R`Ba giá trị là $f(0)=0$, $f(2)=4$ và $f(3)=3$.`, "Giá trị lớn nhất trên đoạn là $4$, giá trị nhỏ nhất là $0$. Hai đầu mút không được bỏ."),
          ],
          R`Giá trị lớn nhất bằng $4$ và giá trị nhỏ nhất bằng $0$.`,
          [{ expr: "-(2**2)+4*2", expect: "4" }, { expr: "-(3**2)+4*3", expect: "3" }, { expr: "-(0**2)+4*0", expect: "0" }],
        )],
        [
          luyen(R`Trên $[0;3]$, $f(x)=-x^2+4x$ đạt giá trị nhỏ nhất tại đầu mút nào?`, R`Tại $x=0$, giá trị bằng $0$.`, [{ expr: "-(0**2)+0", expect: "0" }], "Đã so với điểm dừng và đầu mút còn lại. Số $0$ là số nhỏ nhất trong ba giá trị."),
          luyen(R`Điểm dừng của $f(x)=-x^2+4x$ có thuộc $[0;3]$ không?`, R`Có, vì $x=2$ nằm giữa $0$ và $3$.`, [{ expr: "solve(diff(-x**2+4*x, x), x)[0]", expect: "2" }], "Điểm dừng nằm trong đoạn thì phải được so sánh cùng hai đầu mút."),
          luyen(R`Tính $f(3)-f(0)$ với $f(x)=-x^2+4x$.`, R`Hiệu bằng $3$.`, [{ expr: "(-(3**2)+4*3)-0", expect: "3" }], "Hiệu hai đầu mút cho thấy giá trị tại $3$ lớn hơn giá trị tại $0$, nhưng cả hai đều nhỏ hơn giá trị tại điểm dừng."),
        ],
        { topicId: "survey" }),
      bai("tiem-can", "Tiệm cận",
        R`Đường $y=y_0$ là tiệm cận ngang khi giới hạn tại vô cực bằng $y_0$. Đường $x=x_0$ là tiệm cận đứng khi một giới hạn một bên tại $x_0$ là vô cực. Mỗi phía được viết thành một giới hạn một bên riêng.`,
        [vd(R`Xét $y=\frac{2x^2+1}{x^2-1}$. Tìm tiệm cận ngang và các tiệm cận đứng.`,
          [
            buoc(R`Giới hạn khi $x$ ra dương vô cực bằng $2$, nên $y=2$ là tiệm cận ngang.`, "Bậc tử và bậc mẫu bằng nhau. Tỉ số hai hệ số cao nhất là $2$."),
            buoc(R`Khi $x\to 1^+$, tử tiến tới $3$ và mẫu $x^2-1=(x-1)(x+1)$ tiến tới $0$ vì $x-1\to 0^+$ còn $x+1\to 2>0$. Vậy $\lim_{x\to 1^+}\frac{2x^2+1}{x^2-1}=+\infty$. Khi $x\to 1^-$, mẫu tiến tới $0^-$, nên giới hạn bên trái bằng $-\infty$.`, "Tử hữu hạn khác $0$ và mẫu tiến tới $0$ theo một phía thì thương ra vô cực về phía dấu của mẫu."),
            buoc(R`Khi $x\to -1^-$, nhân tử $x+1\to 0^-$ và $x-1\to -2$, mẫu tiến tới $0^+$, tử tiến tới $3$, nên giới hạn bên trái bằng $+\infty$. Khi $x\to -1^+$, mẫu tiến tới $0^-$, nên giới hạn bên phải bằng $-\infty$.`, "Cả bốn giới hạn một bên đều vô cực. Vậy $x=1$ và $x=-1$ đều là tiệm cận đứng."),
          ],
          R`Đường $y=2$ là tiệm cận ngang. Hai tiệm cận đứng là $x=-1$ và $x=1$.`,
          [
            { expr: "limit(2*x**2+1, x, 1)", expect: "3" },
            { expr: "sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='+'))", expect: "1" },
            { expr: "sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='-'))", expect: "-1" },
            { expr: "sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='+'))", expect: "-1" },
            { expr: "sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='-'))", expect: "1" },
          ],
        )],
        [
          luyen(R`Tiệm cận ngang của $y=\frac{3x+1}{x}$ khi $x$ ra dương vô cực là đường nào?`, R`Tiệm cận ngang là $y=3$.`, [{ expr: "limit((3*x+1)/x, x, oo)", expect: "3" }], "Tách thành $3+\\frac{1}{x}$. Phần phân số tiến tới $0$."),
          luyen(R`Giới hạn bên phải của $\frac{2x^2+1}{x^2-1}$ tại $1$ bằng $+\infty$ hay $-\infty$?`, R`Giới hạn bên phải bằng $+\infty$, vì tử tiến tới $3$ và mẫu tiến tới $0^+$.`, [{ expr: "sign(limit((2*x**2+1)/(x**2-1), x, 1, dir='+'))", expect: "1" }], "Dấu dương của giới hạn một bên này là dấu của $+\\infty$. Mẫu $(x-1)(x+1)$ mang dấu của $x-1$ khi $x$ gần $1$."),
          luyen(R`Giới hạn bên trái của cùng hàm tại $-1$ bằng bao nhiêu, và hai tiệm cận đứng là gì?`, R`Giới hạn bên trái bằng $+\infty$. Hai tiệm cận đứng là $x=-1$ và $x=1$.`, [{ expr: "sign(limit((2*x**2+1)/(x**2-1), x, -1, dir='-'))", expect: "1" }], "Phía bên trái của $-1$, mẫu tiến tới $0^+$. Cả $x=-1$ và $x=1$ đều có giới hạn một bên vô cực."),
        ],
        { topicId: "survey" }),
      bai("bbt", "Bảng biến thiên và đồ thị",
        R`Bảng biến thiên ghi các điểm làm đạo hàm bằng $0$, dấu của đạo hàm trên mỗi khoảng, chiều biến thiên và các giá trị đặc biệt. Đồ thị đi lên trên khoảng đạo hàm dương và đi xuống trên khoảng đạo hàm âm.`,
        [vd(R`Với $f(x)=x^3-3x$, lập các mốc của bảng biến thiên.`,
          [
            buoc(R`Đạo hàm $f'(x)=3x^2-3$ bằng $0$ tại $x=-1$ và $x=1$.`, "Hai nghiệm này chia trục hoành thành ba khoảng. Đây là các cột mốc của bảng."),
            buoc(R`Trên $(-\infty;-1)$ và $(1;+\infty)$ đạo hàm dương, trên $(-1;1)$ đạo hàm âm.`, "Dấu của $3(x+1)(x-1)$ đổi tại mỗi nghiệm đơn. Đồ thị đi lên, rồi xuống, rồi lại đi lên."),
          ],
          R`Hàm đồng biến trên $(-\infty;-1]$ và trên $[1;+\infty)$, nghịch biến trên $[-1;1]$.`,
          [{ expr: "solve(diff(x**3-3*x, x), x)[0]", expect: "-1" }, { expr: "solve(diff(x**3-3*x, x), x)[1]", expect: "1" }],
        )],
        [
          luyen(R`Tính $f(-1)$ và $f(1)$ với $f(x)=x^3-3x$.`, R`Giá trị là $2$ và $-2$.`, [{ expr: "(-1)**3-3*(-1)", expect: "2" }, { expr: "1**3-3*1", expect: "-2" }], "Hai giá trị này là tung độ các điểm cực trị, ghi vào hàng giá trị của bảng biến thiên."),
          luyen(R`Đạo hàm của $x^3-3x$ tại $x=0$ âm hay dương?`, R`Đạo hàm bằng $-3$, nên âm.`, [{ expr: "diff(x**3-3*x, x).subs(x,0)", expect: "-3" }], "Điểm $0$ nằm giữa hai nghiệm của đạo hàm. Dấu âm xác nhận chiều đi xuống trên khoảng giữa."),
          luyen(R`Đạo hàm của $x^3-3x$ tại $x=2$ bằng bao nhiêu?`, R`Đạo hàm bằng $9$, nên đồ thị đang đi lên.`, [{ expr: "diff(x**3-3*x, x).subs(x,2)", expect: "9" }], "Điểm $2$ nằm bên phải $1$. Dấu dương khớp khoảng đồng biến bên phải."),
        ],
        { topicId: "survey" }),
    ]),
    chuong("tich-phan", "Nguyên hàm và tích phân", [
      bai("nguyen-ham", "Nguyên hàm",
        R`Hàm $F$ là một nguyên hàm của $f$ trên một khoảng khi $F'(x)=f(x)$ tại mọi điểm của khoảng. Nếu $F$ là một nguyên hàm thì $F+C$ cũng là nguyên hàm, với $C$ là hằng số.`,
        [vd(R`Chứng minh $F(x)=x^2$ là một nguyên hàm của $f(x)=2x$.`,
          [
            buoc(R`Đạo hàm của $x^2$ bằng $2x$.`, "Công thức đạo hàm lũy thừa. Kết quả trùng hàm đã cho."),
            buoc(R`Vậy $x^2$ là một nguyên hàm của $2x$, và $x^2+C$ cũng là nguyên hàm.`, "Đạo hàm của hằng số bằng $0$, nên cộng một hằng số không đổi đạo hàm."),
          ],
          R`Một nguyên hàm của $2x$ là $x^2$.`,
          [{ expr: "diff(x**2, x)-2*x", expect: "0" }],
        )],
        [
          luyen(R`Đạo hàm của $\frac{x^3}{3}$ có bằng $x^2$ không?`, R`Có, nên $\frac{x^3}{3}$ là một nguyên hàm của $x^2$.`, [{ expr: "diff(x**3/3, x)-x**2", expect: "0" }], "Đạo hàm trả lại đúng hàm ban đầu là điều kiện đủ để khẳng định nguyên hàm."),
          luyen(R`Đạo hàm của $x^2+7$ có trùng đạo hàm của $x^2$ không?`, R`Có, cả hai đạo hàm đều bằng $2x$.`, [{ expr: "diff(x**2+7, x)-diff(x**2, x)", expect: "0" }], "Hằng số có đạo hàm bằng $0$. Hai nguyên hàm của cùng một hàm hơn kém một hằng số."),
          luyen(R`Một nguyên hàm của $3x^2$ là $x^3$. Đạo hàm của $x^3$ bằng bao nhiêu?`, R`Đạo hàm bằng $3x^2$.`, [{ expr: "diff(x**3, x)", expect: "3*x**2" }], "Kiểm tra nguyên hàm bằng cách đạo hàm trở lại."),
          luyen(R`Cho $F(x)$ là nguyên hàm của $f(x)=3x^2+2$ với $F(0)=1$. Tính $F(1)$.`, R`Giá trị $F(1)$ bằng $4$.`, [{ expr: "1**3+2*1+1", expect: "4" }], R`Ta có $F(x)=x^3+2x+C$ và $F(0)=1$ nên $C=1$, suy ra $F(1)=1+2+1=4$.`),
        ],
        { topicId: "integral" }),
      bai("tich-phan-bai", "Tích phân",
        R`Nếu $F$ là một nguyên hàm của $f$ thì $\int_a^b f(x)\,\mathrm{d}x=F(b)-F(a)$. Cận dưới và cận trên không được đảo nếu chưa đổi dấu.`,
        [vd(R`Tính tích phân từ $0$ đến $1$ của $3x^2\,\mathrm{d}x$.`,
          [
            buoc(R`Một nguyên hàm của $3x^2$ là $x^3$.`, "Đạo hàm của $x^3$ bằng $3x^2$, nên nguyên hàm này dùng được."),
            buoc(R`Hiệu hai cận bằng $1^3-0^3=1$.`, "Công thức Newton–Leibniz. Cận dưới đóng góp $0$."),
          ],
          R`Tích phân bằng $1$.`,
          [{ expr: "integrate(3*x**2, (x,0,1))", expect: "1" }],
        )],
        [
          luyen(R`Tính $\int_0^2 x\,\mathrm{d}x$.`, R`Tích phân bằng $2$.`, [{ expr: "integrate(x, (x,0,2))", expect: "2" }], "Nguyên hàm $\\frac{x^2}{2}$ tại $2$ trừ giá trị tại $0$ bằng $2$."),
          luyen(R`Tính $\int_0^1 1\,\mathrm{d}x$.`, R`Tích phân bằng $1$.`, [{ expr: "integrate(1, (x,0,1))", expect: "1" }], "Nguyên hàm của hằng số $1$ là $x$. Hiệu hai cận bằng $1$."),
          luyen(R`Tính $\int_1^3 2x\,\mathrm{d}x$.`, R`Tích phân bằng $8$.`, [{ expr: "integrate(2*x, (x,1,3))", expect: "8" }], "Nguyên hàm $x^2$ tại $3$ trừ tại $1$ bằng $9-1$."),
          luyen(R`Tính $\int_1^2(2x+1)\,dx$.`, R`Tích phân bằng $4$.`, [{ expr: "(4+2)-(1+1)", expect: "4" }], R`Nguyên hàm là $x^2+x$ nên giá trị là $(4+2)-(1+1)=4$.`),
        ],
        { topicId: "integral" }),
      bai("dien-tich", "Ứng dụng tích phân: diện tích",
        R`Nếu $f(x)\ge 0$ trên $[a;b]$ thì diện tích hình phẳng giới hạn bởi đồ thị, trục hoành và hai đường $x=a$, $x=b$ bằng $\int_a^b f(x)\,\mathrm{d}x$.`,
        [vd(R`Tính diện tích hình phẳng giới hạn bởi $y=x$, trục hoành và hai đường $x=0$, $x=2$.`,
          [
            buoc(R`Trên $[0;2]$, hàm $y=x$ không âm.`, "Điều kiện để tích phân chính là diện tích, không phải diện tích đại số âm."),
            buoc(R`Diện tích bằng $\int_0^2 x\,\mathrm{d}x=2$.`, "Đây cũng là diện tích tam giác đáy $2$ và cao $2$, bằng một nửa tích hai cạnh."),
          ],
          R`Diện tích bằng $2$.`,
          [{ expr: "integrate(x, (x,0,2))", expect: "2" }],
        )],
        [
          luyen(R`Diện tích dưới $y=1$ từ $0$ đến $3$ bằng bao nhiêu?`, R`Diện tích bằng $3$.`, [{ expr: "integrate(1, (x,0,3))", expect: "3" }], "Hình là hình chữ nhật cao $1$ và rộng $3$. Tích phân cho cùng kết quả."),
          luyen(R`Diện tích dưới $y=2x$ từ $0$ đến $1$ bằng bao nhiêu?`, R`Diện tích bằng $1$.`, [{ expr: "integrate(2*x, (x,0,1))", expect: "1" }], "Hàm không âm trên đoạn. Nguyên hàm $x^2$ cho hiệu $1$."),
          luyen(R`Diện tích dưới $y=3x^2$ từ $0$ đến $1$ bằng bao nhiêu?`, R`Diện tích bằng $1$.`, [{ expr: "integrate(3*x**2, (x,0,1))", expect: "1" }], "Hàm không âm trên đoạn. Tích phân vừa tính ở bài tích phân."),
          luyen(R`Tính diện tích hình phẳng giới hạn bởi $y=x$ và $y=x^2$.`, R`Diện tích bằng $\frac16$.`, [{ expr: "Rational(1,2)-Rational(1,3)", expect: "1/6" }], R`Hai đồ thị cắt nhau tại $x=0$ và $x=1$, và $\int_0^1(x-x^2)\,dx=\frac12-\frac13=\frac16$.`),
        ],
        { topicId: "integral" }),
      bai("the-tich-tp", "Ứng dụng tích phân: thể tích",
        R`Khối tròn xoay sinh bởi hình phẳng $0\le y\le f(x)$, $a\le x\le b$, khi quay quanh trục hoành, có thể tích $\pi\int_a^b \bigl(f(x)\bigr)^2\,\mathrm{d}x$ nếu $f$ liên tục.`,
        [vd(R`Hình $0\le y\le x$ trên $[0;1]$ quay quanh trục hoành. Tính thể tích khối tròn xoay.`,
          [
            buoc(R`Bình phương bán kính lát cắt là $x^2$.`, "Hàm biên là $y=x$, không âm trên đoạn. Công thức dùng bình phương hàm này."),
            buoc(R`Thể tích bằng $\pi\int_0^1 x^2\,\mathrm{d}x=\frac{\pi}{3}$.`, "Nguyên hàm của $x^2$ là $\\frac{x^3}{3}$. Hiệu hai cận bằng $\\frac{1}{3}$, rồi nhân với $\\pi$."),
          ],
          R`Thể tích bằng $\frac{\pi}{3}$.`,
          [{ expr: "pi*integrate(x**2, (x,0,1))", expect: "pi/3" }],
        )],
        [
          luyen(R`Tính $\pi\int_0^1 1\,\mathrm{d}x$.`, R`Thể tích bằng $\pi$.`, [{ expr: "pi*integrate(1, (x,0,1))", expect: "pi" }], "Đây là hình trụ bán kính $1$ và chiều cao $1$. Tích phân xác nhận công thức trụ."),
          luyen(R`Tính $\int_0^1 x^2\,\mathrm{d}x$ trước khi nhân $\pi$.`, R`Tích phân bằng $\frac{1}{3}$.`, [{ expr: "integrate(x**2, (x,0,1))", expect: "Rational(1,3)" }], "Nhân với $\\pi$ sau khi đã có phần tích phân. Thứ tự này tránh nhầm hệ số."),
          luyen(R`Nếu hàm biên bằng $2$ trên $[0;1]$, thể tích khối tròn xoay bằng bao nhiêu?`, R`Thể tích bằng $4\pi$.`, [{ expr: "pi*integrate(4, (x,0,1))", expect: "4*pi" }], "Bình phương bán kính là $4$. Tích phân của hằng số $4$ trên đoạn dài $1$ bằng $4$."),
          luyen(R`Quay hình phẳng giới hạn bởi $y=x$, trục $Ox$ và $x=2$ quanh $Ox$. Thể tích bằng bao nhiêu lần $\pi$?`, R`Thể tích bằng $\frac{8\pi}{3}$.`, [{ expr: "2**3/3", expect: "8/3" }], R`Ta có $V=\pi\int_0^2x^2\,dx=\pi\cdot\frac{8}{3}$.`),
        ],
        { topicId: "integral" }),
    ]),
    chuong("oxyz", "Phương pháp tọa độ trong không gian", [
      bai("vecto-kg", "Vectơ trong không gian",
        R`Vectơ $\vec u=(x;y;z)$ có độ dài $\sqrt{x^2+y^2+z^2}$. Tổng và hiệu tính theo từng tọa độ. Tích vô hướng là $x_1x_2+y_1y_2+z_1z_2$.`,
        [vd(R`Tính độ dài vectơ $(1;2;2)$ và tích vô hướng của nó với $(2;-1;0)$.`,
          [
            buoc(R`Độ dài bằng $\sqrt{1+4+4}=3$ (đơn vị đo dài).`, "Công thức độ dài trong không gian cộng đủ ba bình phương. Căn lấy giá trị không âm."),
            buoc(R`Tích vô hướng bằng $1\cdot 2+2\cdot(-1)+2\cdot 0=0$.`, "Ba cặp tọa độ đều được nhân. Tích bằng $0$ nên hai vectơ vuông góc."),
          ],
          R`Độ dài bằng $3$ (đơn vị đo dài) và tích vô hướng bằng $0$.`,
          [{ expr: "sqrt(1**2+2**2+2**2)", expect: "3" }, { expr: "1*2+2*(-1)+2*0", expect: "0" }],
        )],
        [
          luyen(R`Độ dài vectơ $(2;3;6)$ bằng bao nhiêu?`, R`Độ dài bằng $7$ (đơn vị đo dài).`, [{ expr: "sqrt(2**2+3**2+6**2)", expect: "7" }], "Cộng ba bình phương $4+9+36$ được $49$, căn không âm bằng $7$."),
          luyen(R`Tính $(1;0;2)+(3;4;-1)$.`, R`Tổng bằng $(4;4;1)$.`, [{ expr: "1+3", expect: "4" }], "Cộng từng tọa độ trong không gian, đủ cả cao độ."),
          luyen(R`Tích vô hướng của $(1;1;1)$ và $(1;-1;0)$ bằng bao nhiêu?`, R`Tích vô hướng bằng $0$.`, [{ expr: "1*1+1*(-1)+1*0", expect: "0" }], "Tích bằng $0$ là điều kiện cần và đủ của hai vectơ vuông góc, khi dùng định nghĩa này."),
        ],
        { topicId: "analytic" }),
      bai("mat-phang", "Phương trình mặt phẳng",
        R`Mặt phẳng qua $M_0(x_0;y_0;z_0)$ và có pháp tuyến $\vec n=(a;b;c)$ khác vectơ không có phương trình $a(x-x_0)+b(y-y_0)+c(z-z_0)=0$.`,
        [vd(R`Viết mặt phẳng qua $(1;0;0)$ và có pháp tuyến $(1;1;1)$.`,
          [
            buoc(R`Phương trình là $1(x-1)+1(y-0)+1(z-0)=0$.`, "Mỗi tọa độ pháp tuyến nhân với hiệu tọa độ so với điểm đã cho."),
            buoc(R`Rút gọn được $x+y+z-1=0$.`, "Khai triển và chuyển số hạng sang một vế. Pháp tuyến vẫn là $(1;1;1)$."),
          ],
          R`Phương trình là $x+y+z-1=0$.`,
          [{ expr: "1+0+0-1", expect: "0" }],
        )],
        [
          luyen(R`Điểm $(1;2;-2)$ có thuộc mặt phẳng $x+y+z-1=0$ không?`, R`Có, vì biểu thức bằng $0$.`, [{ expr: "1+2+(-2)-1", expect: "0" }], "Điểm thuộc mặt phẳng khi và chỉ khi thỏa phương trình."),
          luyen(R`Pháp tuyến của $2x-y+z+1=0$ có tọa độ nào? Vectơ $(1;2;0)$ có nằm trong mặt phẳng theo hướng vuông góc với pháp tuyến đó không?`, R`Một pháp tuyến là $(2;-1;1)$, và vectơ $(1;2;0)$ vuông góc với pháp tuyến này.`, [{ expr: "2*1+(-1)*2+1*0", expect: "0" }], "Ba hệ số của $x, y, z$ là một pháp tuyến. Tích vô hướng bằng $0$ xác nhận một hướng nằm trong mặt phẳng."),
          luyen(R`Mặt phẳng $z=0$ có một pháp tuyến nào?`, R`Một pháp tuyến là $(0;0;1)$.`, [{ expr: "0*1+0*1+1*1", expect: "1" }], "Mặt phẳng tọa độ ngang nhận trục cao làm một pháp tuyến."),
        ],
        { topicId: "analytic" }),
      bai("duong-cau", "Đường thẳng và mặt cầu",
        R`Đường thẳng qua $M_0$ với vectơ chỉ phương $\vec u\neq\vec 0$ có phương trình tham số theo $t$. Mặt cầu tâm $I$ bán kính $R>0$ gồm các điểm cách $I$ đúng $R$.`,
        [vd(R`Đường thẳng qua $(1;2;3)$ với chỉ phương $(1;0;0)$. Điểm ứng với $t=2$ là điểm nào? Mặt cầu tâm gốc bán kính $3$ có phương trình nào?`,
          [
            buoc(R`Điểm trên đường là $(1+2;2;3)=(3;2;3)$.`, "Cộng tham số nhân chỉ phương vào điểm mốc. Chỉ tung và cao độ không đổi vì hai tọa độ chỉ phương bằng $0$."),
            buoc(R`Mặt cầu là $x^2+y^2+z^2=9$.`, "Tâm tại gốc nên không có số hạng bậc một. Vế phải là bình phương bán kính."),
          ],
          R`Điểm ứng với $t=2$ là $(3;2;3)$. Mặt cầu là $x^2+y^2+z^2=9$.`,
          [{ expr: "1+2", expect: "3" }, { expr: "3**2", expect: "9" }],
        )],
        [
          luyen(R`Điểm $(1;2;2)$ có thuộc mặt cầu $x^2+y^2+z^2=9$ không?`, R`Có, vì tổng bình phương bằng $9$.`, [{ expr: "1**2+2**2+2**2", expect: "9" }], "Điểm thuộc mặt cầu khi khoảng cách tới tâm bằng bán kính."),
          luyen(R`Bán kính của mặt cầu $x^2+y^2+z^2=9$ bằng bao nhiêu?`, R`Bán kính bằng $3$ (đơn vị đo dài).`, [{ expr: "sqrt(9)", expect: "3" }], "Căn không âm của vế phải là bán kính khi tâm ở gốc."),
          luyen(R`Đường qua $(0;0;0)$ với chỉ phương $(0;1;0)$, tại $t=4$, có tung độ bao nhiêu?`, R`Tung độ bằng $4$.`, [{ expr: "0+4*1", expect: "4" }], "Chỉ tung độ của chỉ phương khác $0$, nên tham số cộng vào đúng tung độ."),
        ],
        { topicId: "analytic" }),
    ]),
    chuong("tk-12", "Thống kê mẫu ghép nhóm", [
      bai("khoang-12", "Khoảng biến thiên và khoảng tứ phân vị của mẫu ghép nhóm",
        R`Mẫu ghép nhóm có các mút nhóm $a_1<a_2<\cdots<a_{k+1}$. Khoảng biến thiên là $R=a_{k+1}-a_1$. Tứ phân vị tính bằng nội suy trong nhóm chứa mốc: $Q_1=a+\frac{\frac{n}{4}-N}{n_i}h$ và $Q_3=a+\frac{\frac{3n}{4}-N}{n_i}h$, với $a$ là mút trái của nhóm, $N$ là tần số tích lũy trước nhóm, $n_i$ là tần số nhóm và $h$ là độ dài nhóm.`,
        [vd(R`Ba nhóm $[0;10)$, $[10;20)$, $[20;30)$ có tần số $2;\ 3;\ 5$. Tính $R$, $Q_1$ và $Q_3$.`,
          [
            buoc(R`Khoảng biến thiên $R=a_{k+1}-a_1=30-0=30$.`, "Mút trái của nhóm đầu là $0$, mút phải của nhóm cuối là $30$. Hiệu này là khoảng biến thiên của mẫu ghép nhóm."),
            buoc(R`Cỡ mẫu $n=10$. Mốc $\frac{n}{4}=2{,}5$ rơi vào nhóm $[10;20)$, nên $Q_1=10+\frac{2{,}5-2}{3}\cdot 10=\frac{35}{3}$. Mốc $\frac{3n}{4}=7{,}5$ rơi vào nhóm $[20;30)$, nên $Q_3=20+\frac{7{,}5-5}{5}\cdot 10=25$.`, "Nội suy dùng tần số tích lũy trước nhóm và tần số của chính nhóm. Không lấy trung bình hai số của mẫu rời."),
          ],
          R`Khoảng biến thiên bằng $30$, tứ phân vị thứ nhất bằng $\frac{35}{3}$ và tứ phân vị thứ ba bằng $25$.`,
          [
            { expr: "30-0", expect: "30" },
            { expr: "10+(Rational(5,2)-2)/3*10", expect: "Rational(35,3)" },
            { expr: "20+(Rational(15,2)-5)/5*10", expect: "25" },
          ],
        )],
        [
          luyen(R`Với cùng bảng, khoảng tứ phân vị $Q_3-Q_1$ bằng bao nhiêu?`, R`Khoảng tứ phân vị bằng $\frac{40}{3}$.`, [{ expr: "25-Rational(35,3)", expect: "Rational(40,3)" }], "Lấy tứ phân vị thứ ba trừ tứ phân vị thứ nhất vừa nội suy. Không trừ hai mút nhóm."),
          luyen(R`Tần số tích lũy trước nhóm $[20;30)$ bằng bao nhiêu?`, R`Tần số tích lũy bằng $5$.`, [{ expr: "2+3", expect: "5" }], "Cộng tần số các nhóm đứng trước. Mốc $\\frac{3n}{4}=7{,}5$ lớn hơn $5$ nên nằm trong nhóm cuối."),
          luyen(R`Độ dài mỗi nhóm của bảng trên bằng bao nhiêu, và $R$ bằng bao nhiêu lần độ dài đó?`, R`Độ dài nhóm bằng $10$ và khoảng biến thiên bằng $3$ lần độ dài nhóm.`, [{ expr: "30/10", expect: "3" }], "Ba nhóm kề nhau, mỗi nhóm dài $10$, phủ đoạn từ $0$ đến $30$."),
        ],
        { topicId: "combo" }),
      bai("lech-chuan", "Phương sai và độ lệch chuẩn của mẫu ghép nhóm",
        R`Với giá trị đại diện $c_i$ và tần số $n_i$, số trung bình là $\bar x=\frac{1}{n}\sum n_i c_i$. Phương sai là $\frac{1}{n}\sum n_i(c_i-\bar x)^2$. Độ lệch chuẩn là căn không âm của phương sai.`,
        [vd(R`Cùng ba nhóm $[0;10)$, $[10;20)$, $[20;30)$, tần số $2;\ 3;\ 5$ và giá trị đại diện $5;\ 15;\ 25$. Tính số trung bình, phương sai và độ lệch chuẩn.`,
          [
            buoc(R`Số trung bình bằng $\frac{2\cdot 5+3\cdot 15+5\cdot 25}{10}=18$.`, "Mỗi giá trị đại diện nhân với tần số của nhóm, rồi chia cho cỡ mẫu $n=10$."),
            buoc(R`Phương sai bằng $\frac{2(5-18)^2+3(15-18)^2+5(25-18)^2}{10}=61$. Độ lệch chuẩn bằng $\sqrt{61}$.`, "Độ lệch lấy theo giá trị đại diện, không theo từng số liệu gốc. Bình phương độ lệch rồi nhân với $n_i$."),
          ],
          R`Số trung bình bằng $18$, phương sai bằng $61$ và độ lệch chuẩn bằng $\sqrt{61}$.`,
          [
            { expr: "Rational(2*5+3*15+5*25,10)", expect: "18" },
            { expr: "Rational(2*(5-18)**2+3*(15-18)**2+5*(25-18)**2,10)", expect: "61" },
          ],
        )],
        [
          luyen(R`Độ lệch chuẩn của mẫu có phương sai $61$ bằng bao nhiêu?`, R`Độ lệch chuẩn bằng $\sqrt{61}$.`, [{ expr: "sqrt(Rational(2*169+3*9+5*49,10))", expect: "sqrt(61)" }], "Căn không âm của phương sai. Tử $2\\cdot 13^2+3\\cdot 3^2+5\\cdot 7^2$ là tổng $n_i$ nhân bình phương độ lệch."),
          luyen(R`Giá trị đại diện $25$ với tần số $5$ đóng góp bao nhiêu vào tử của số trung bình?`, R`Đóng góp bằng $125$.`, [{ expr: "5*25", expect: "125" }], "Công thức số trung bình dùng tích $n_i c_i$. Nhóm này đóng góp $5$ lần $25$."),
          luyen(R`Độ lệch của giá trị đại diện $5$ so với trung bình $18$, sau khi bình phương, bằng bao nhiêu?`, R`Bình phương độ lệch bằng $169$.`, [{ expr: "(5-18)**2", expect: "169" }], "Độ lệch âm vẫn cho bình phương dương. Số $169$ được nhân với tần số $2$ trong tử của phương sai."),
        ],
        { topicId: "combo" }),
    ]),
    chuong("xs-12", "Xác suất", [
      bai("co-dieu-kien", "Xác suất có điều kiện",
        R`Nếu $P(B)>0$ thì $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$. Mẫu là xác suất của điều kiện, không phải xác suất của toàn bộ không gian mẫu.`,
        [vd(R`Gieo hai xúc xắc phân biệt. Biết tổng bằng $8$, tính xác suất có một mặt bằng $6$.`,
          [
            buoc(R`Các kết quả tổng $8$ là $(2;6)$, $(3;5)$, $(4;4)$, $(5;3)$ và $(6;2)$, có $5$ kết quả.`, "Điều kiện thu không gian mẫu còn năm kết quả đồng khả năng. Không dùng các tổng khác."),
            buoc(R`Hai kết quả có một mặt $6$, nên xác suất có điều kiện bằng $\frac{2}{5}$.`, "Tử đếm kết quả vừa thỏa điều kiện vừa thuộc biến cố. Mẫu là số kết quả của điều kiện."),
          ],
          R`Xác suất có điều kiện bằng $\frac{2}{5}$.`,
          [{ expr: "Rational(2,5)", expect: "2/(2+3)" }],
        )],
        [
          luyen(R`Nếu $P(A\cap B)=\frac{1}{4}$ và $P(B)=\frac{1}{2}$, tính $P(A\mid B)$.`, R`Xác suất có điều kiện bằng $\frac{1}{2}$.`, [{ expr: "Rational(1,4)/Rational(1,2)", expect: "Rational(1,2)" }], "Chia xác suất giao cho xác suất của điều kiện, và mẫu khác $0$."),
          luyen(R`Trong các kết quả tổng $8$ là $(3;5)$, $(4;4)$ và $(5;3)$, mỗi kết quả có tổng bằng bao nhiêu?`, R`Mỗi kết quả có tổng bằng $8$, và đây là ba kết quả không có mặt $6$.`, [{ expr: "3+5", expect: "8" }, { expr: "4+4", expect: "8" }, { expr: "5+3", expect: "8" }], "Ba cặp này thỏa điều kiện tổng bằng $8$ và không chứa mặt $6$. Mỗi tổng được tính riêng."),
          luyen(R`Nếu $P(A\cap B)=\frac{1}{6}$ và $P(B)=\frac{1}{3}$, công thức có điều kiện cho kết quả bao nhiêu?`, R`Xác suất có điều kiện bằng $\frac{1}{2}$.`, [{ expr: "Rational(1,6)/Rational(1,3)", expect: "Rational(1,2)" }], "Mẫu $P(B)$ khác $0$ nên được chia. Nếu mẫu bằng $0$ thì công thức không dùng được."),
        ],
        { topicId: "probability" }),
      bai("toan-phan", "Công thức xác suất toàn phần",
        R`Nếu $B$ và $\overline B$ lập thành một hệ đầy đủ và $P(B)$, $P(\overline B)$ đều dương, thì $P(A)=P(A\mid B)P(B)+P(A\mid\overline B)P(\overline B)$.`,
        [vd(R`Cho $P(B)=\frac{1}{3}$, $P(A\mid B)=\frac{1}{2}$ và $P(A\mid\overline B)=\frac{1}{4}$. Tính $P(A)$.`,
          [
            buoc(R`Xác suất của biến cố đối là $1-\frac{1}{3}=\frac{2}{3}$.`, "Hai biến cố $B$ và biến cố đối lập thành hệ đầy đủ. Tổng hai xác suất bằng $1$."),
            buoc(R`Công thức toàn phần cho $\frac{1}{2}\cdot\frac{1}{3}+\frac{1}{4}\cdot\frac{2}{3}=\frac{1}{3}$.`, "Cộng hai nhánh. Mỗi nhánh là xác suất có điều kiện nhân với xác suất của nhánh đó."),
          ],
          R`Xác suất toàn phần bằng $\frac{1}{3}$.`,
          [{ expr: "Rational(1,2)*Rational(1,3)+Rational(1,4)*Rational(2,3)", expect: "Rational(1,3)" }],
        )],
        [
          luyen(R`Nếu $P(B)=\frac{1}{4}$ thì $P(\overline B)$ bằng bao nhiêu?`, R`Xác suất bằng $\frac{3}{4}$.`, [{ expr: "1-Rational(1,4)", expect: "Rational(3,4)" }], "Biến cố đối lấy phần xác suất còn lại để đủ $1$."),
          luyen(R`Tính $\frac{1}{2}\cdot\frac{1}{4}+\frac{1}{2}\cdot\frac{3}{4}$.`, R`Tổng bằng $\frac{1}{2}$.`, [{ expr: "Rational(1,2)*Rational(1,4)+Rational(1,2)*Rational(3,4)", expect: "Rational(1,2)" }], "Hai nhánh của công thức toàn phần. Xác suất có điều kiện ở đây không đổi giữa hai nhánh."),
          luyen(R`Một nhánh $\frac{2}{5}\cdot\frac{1}{2}$ bằng bao nhiêu?`, R`Nhánh bằng $\frac{1}{5}$.`, [{ expr: "Rational(2,5)*Rational(1,2)", expect: "Rational(1,5)" }], "Nhân xác suất có điều kiện với xác suất của nhóm. Chưa cộng nhóm kia."),
        ]),
      bai("bayes", "Công thức Bayes",
        R`Nếu $P(A)>0$ và $P(B)>0$ thì $P(B\mid A)=\frac{P(A\mid B)P(B)}{P(A)}$. Tử là một nhánh của công thức toàn phần. Mẫu là xác suất toàn phần của $A$.`,
        [vd(R`Cho $P(A\mid B)=\frac{1}{2}$, $P(B)=\frac{1}{3}$ và $P(A)=\frac{1}{3}$. Tính $P(B\mid A)$.`,
          [
            buoc(R`Tử bằng $\frac{1}{2}\cdot\frac{1}{3}=\frac{1}{6}$.`, "Tử là xác suất giao khi đã có công thức nhân của xác suất có điều kiện."),
            buoc(R`Chia cho $P(A)=\frac{1}{3}$ được $\frac{1}{2}$.`, "Mẫu khác $0$. Kết quả là xác suất của $B$ khi đã biết $A$ xảy ra."),
          ],
          R`Xác suất $P(B\mid A)$ bằng $\frac{1}{2}$.`,
          [{ expr: "(Rational(1,2)*Rational(1,3))/Rational(1,3)", expect: "Rational(1,2)" }],
        )],
        [
          luyen(R`Nếu tử Bayes bằng $\frac{1}{6}$ và $P(A)=\frac{1}{3}$, kết quả bằng bao nhiêu?`, R`Kết quả bằng $\frac{1}{2}$.`, [{ expr: "Rational(1,6)/Rational(1,3)", expect: "Rational(1,2)" }], "Chia tử cho xác suất toàn phần của $A$. Mẫu khác $0$."),
          luyen(R`Tính $P(A\mid B)P(B)$ khi hai thừa số đều bằng $\frac{1}{2}$.`, R`Tích bằng $\frac{1}{4}$.`, [{ expr: "Rational(1,2)*Rational(1,2)", expect: "Rational(1,4)" }], "Tích này là tử của công thức Bayes trước khi chia cho $P(A)$."),
          luyen(R`Nếu $P(A\mid B)=P(A)$ và $P(B)>0$, công thức Bayes cho $P(B\mid A)$ bằng gì?`, R`Kết quả bằng $P(B)$.`, [{ expr: "(Rational(1,5)*Rational(2,5))/Rational(1,5)", expect: "Rational(2,5)" }], "Khi xác suất có điều kiện trùng xác suất không điều kiện, Bayes trả lại đúng $P(B)$."),
        ],
        { topicId: "probability" }),
    ]),
  ],
};

/** Hai chương bổ sung xen vào sau chương cùng mạch: ứng dụng đạo hàm sau khảo sát, kĩ thuật tích phân sau tích phân. */
export const lop12: GradeBook = {
  ...lop12Base,
  chapters: lop12Base.chapters.flatMap((chapter) => {
    if (chapter.id === "khao-sat") return [{ ...chapter, lessons: [...chapter.lessons, vdcGtlnThamSo] }, lop12UngDung, gop(lop12DoThi, null, lop12TuongGiao), gop(lop12VectoKg, "Vectơ trong không gian và ứng dụng", lop12VectoUngDung)];
    if (chapter.id === "tich-phan") return [chapter, lop12KyThuat, { ...lop12TichPhanNC, lessons: [...lop12TichPhanNC.lessons, vdcTichPhanThamSo, ungDungTp12] }];
    if (chapter.id === "oxyz") {
      const toaDo = gop(chapter, "Tọa độ, mặt phẳng, mặt cầu và tích có hướng trong Oxyz", lop12TichCoHuong);
      const phuongTrinh = gop(lop12PtOxyz, "Phương trình, góc và quan hệ vuông góc trong Oxyz", lop12QuanHeOxyz);
      const duongThang = { ...lop12DtOxyzNC, title: "Đường thẳng trong Oxyz: vị trí, khoảng cách và hình chiếu", lessons: [...lop12DtOxyzNC.lessons, ...baiCua(lop12OxyzNC, "kc-hai-dt", "hinh-chieu-dx")] };
      const matCau = { ...lop12MatCauVtt, lessons: [...baiCua(lop12OxyzNC, "mat-cau-tx"), ptMatCauTongQuat, ...lop12MatCauVtt.lessons, tiepDienCau] };
      const vanDungCao = { ...lop12OxyzVanDungCao, lessons: [...lop12OxyzVanDungCao.lessons, vdcDungHinhOxyz, vdcCucTriBinhPhuong, ungDungOxyzThucTe] };
      return [toaDo, phuongTrinh, duongThang, matCau, lop12OxyzTongHop, vanDungCao];
    }
    if (chapter.id === "tk-12") return [gop({ ...chapter, lessons: [...chapter.lessons, ungDungTk12] }, null, lop12TkNC)];
    if (chapter.id === "xs-12") return [gop({ ...chapter, lessons: [...chapter.lessons, ungDungXs12] }, null, lop12XsNC)];
    return [chapter];
  }),
};
