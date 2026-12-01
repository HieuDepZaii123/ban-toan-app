import type { GradeBook } from "./types.ts";
import { bai, buoc, chuong, luyen, vd } from "./types.ts";
import { lop11GocKhongGian } from "./lopExtra.ts";
import { lop11LuongGiacNC, lop11MuLogNC } from "./lop1011extra.ts";
import { lop11ChieuSongSong } from "./lop1011extra2.ts";
import { lop11GocVuongGoc, lop11KhoangCachKg, lop11TyLeKg } from "./lop11extra3.ts";
import { tySoTheTich } from "./lop11extra5.ts";
import { lop11DaiCuong, songSongMoi, theTichMoi, vuongGocMoi } from "./lop11extra4.ts";
import { baiCua, gop } from "./merge.ts";
import { ungDungKg11, vdcHinhKg11 } from "./lop11extra6.ts";
import { daySoTongQuat, tongCapSo } from "./lop11extra7.ts";

const R = String.raw;

const lop11Base: GradeBook = {
  grade: 11,
  band: "thpt",
  title: "Lượng giác và phương trình lượng giác, dãy số, giới hạn, mũ và logarit, đạo hàm.",
  chapters: [
    chuong("luong-giac", "Lượng giác", [
      bai("goc-lg", "Góc lượng giác",
        R`Một góc lượng giác có cạnh đầu và cạnh cuối. Trên đường tròn đơn vị, sin là tung độ và côsin là hoành độ. Hai góc hơn kém bội của $2\pi$ có cùng sin và cùng côsin.`,
        [vd(R`Tính $\sin\frac{5\pi}{6}$ và $\cos\frac{5\pi}{6}$.`,
          [
            buoc(R`Sin bằng $\sin\frac{\pi}{6}=\frac{1}{2}$.`, "Góc $\\frac{5\\pi}{6}$ và góc $\\frac{\\pi}{6}$ bù nhau. Sin của góc bù bằng sin của góc đó."),
            buoc(R`Côsin bằng $-\frac{\sqrt{3}}{2}$.`, "Cùng một cặp góc bù, côsin đổi dấu. Góc này ở góc phần tư thứ hai nên côsin âm."),
          ],
          R`Sin bằng $\frac{1}{2}$ và côsin bằng $-\frac{\sqrt{3}}{2}$.`,
          [{ expr: "sin(5*pi/6)", expect: "Rational(1,2)" }, { expr: "cos(5*pi/6)", expect: "-sqrt(3)/2" }],
        )],
        [
          luyen(R`Tính $\sin\frac{\pi}{2}$.`, R`Sin bằng $1$.`, [{ expr: "sin(pi/2)", expect: "1" }], "Cạnh cuối nằm trên trục tung dương của đường tròn đơn vị, nên tung độ bằng $1$."),
          luyen(R`Tính $\cos\frac{7\pi}{6}$.`, R`Côsin bằng $-\frac{\sqrt{3}}{2}$.`, [{ expr: "cos(7*pi/6)", expect: "-sqrt(3)/2" }], "Góc này hơn $\\pi$ và chưa tới $\\frac{3\\pi}{2}$, nên ở góc phần tư thứ ba, côsin âm."),
          luyen(R`Hai góc $\frac{\pi}{3}$ và $\frac{7\pi}{3}$ có cùng sin hay không?`, R`Có, vì hai góc hơn nhau đúng $2\pi$.`, [{ expr: "sin(pi/3)-sin(7*pi/3)", expect: "0" }], "Thêm một vòng $2\\pi$ không đổi tung độ trên đường tròn đơn vị."),
        ],
        { topicId: "trig" }),
      bai("cong-thuc", "Công thức cộng, nhân đôi và biến đổi tổng thành tích",
        R`Công thức cộng: $\sin(a+b)=\sin a\cos b+\cos a\sin b$. Nhân đôi: $\cos 2a=2\cos^2 a-1$. Tổng thành tích: $\sin a+\sin b=2\sin\frac{a+b}{2}\cos\frac{a-b}{2}$.`,
        [vd(R`Tính $\sin 75^\circ$ bằng công thức cộng của $45^\circ$ và $30^\circ$.`,
          [
            buoc(R`Khai triển $\sin 45^\circ\cos 30^\circ+\cos 45^\circ\sin 30^\circ$.`, "Công thức cộng áp dụng đúng cho tổng hai góc. Mỗi số hạng là một tích sin với côsin."),
            buoc(R`Giá trị bằng $\frac{\sqrt{6}+\sqrt{2}}{4}$.`, "Thay $\\sin 45^\\circ=\\cos 45^\\circ=\\frac{\\sqrt{2}}{2}$, $\\cos 30^\\circ=\\frac{\\sqrt{3}}{2}$ và $\\sin 30^\\circ=\\frac{1}{2}$, rồi quy đồng mẫu $4$."),
          ],
          R`Sin của $75^\circ$ bằng $\frac{\sqrt{6}+\sqrt{2}}{4}$.`,
          [{ expr: "sin(pi/4)*cos(pi/6)+cos(pi/4)*sin(pi/6)", expect: "(sqrt(6)+sqrt(2))/4" }],
        )],
        [
          luyen(R`Dùng $\cos 2a=2\cos^2 a-1$ để tính $\cos\frac{\pi}{3}$ từ $\cos\frac{\pi}{6}$.`, R`Côsin bằng $\frac{1}{2}$.`, [{ expr: "2*cos(pi/6)**2-1", expect: "Rational(1,2)" }], "Nhân đôi góc $\\frac{\\pi}{6}$ được $\\frac{\\pi}{3}$. Công thức nhân đôi cho đúng côsin của góc mới."),
          luyen(R`Tính $\sin\frac{\pi}{3}+\sin\frac{\pi}{6}$ bằng biến đổi tổng thành tích, rồi đối chiếu giá trị.`, R`Tổng bằng $\frac{\sqrt{3}+1}{2}$.`, [{ expr: "sin(pi/3)+sin(pi/6)", expect: "(sqrt(3)+1)/2" }], "Biến đổi tổng thành tích không đổi giá trị. Cộng trực tiếp hai sin cũng ra cùng một số."),
          luyen(R`Tính $\sin\frac{\pi}{2}$ bằng công thức cộng của $\frac{\pi}{6}$ và $\frac{\pi}{3}$.`, R`Sin bằng $1$.`, [{ expr: "sin(pi/6)*cos(pi/3)+cos(pi/6)*sin(pi/3)", expect: "1" }], "Tổng hai góc là góc vuông. Công thức cộng phải ra sin của góc vuông."),
        ],
        { topicId: "trig" }),
      bai("do-thi-lg", "Hàm số lượng giác và đồ thị",
        R`Hàm $y=\sin x$ có tập giá trị $[-1;1]$ và chu kỳ $2\pi$. Hàm $y=a\sin x$ với $a>0$ có giá trị lớn nhất $a$ và giá trị nhỏ nhất $-a$.`,
        [vd(R`Tìm giá trị lớn nhất và giá trị nhỏ nhất của $y=2\sin x$.`,
          [
            buoc(R`Vì $-1\le\sin x\le 1$, nhân với $2$ được $-2\le 2\sin x\le 2$.`, "Nhân một bất đẳng thức với số dương thì giữ chiều. Hệ số $2$ là biên độ."),
            buoc(R`Giá trị $2$ đạt khi $\sin x=1$, và $-2$ đạt khi $\sin x=-1$.`, "Cả hai mốc đều thuộc tập giá trị của sin, nên cả hai biên đều đạt được."),
          ],
          R`Giá trị lớn nhất bằng $2$ và giá trị nhỏ nhất bằng $-2$.`,
          [{ expr: "2*sin(pi/2)", expect: "2" }, { expr: "2*sin(3*pi/2)", expect: "-2" }],
        )],
        [
          luyen(R`Giá trị lớn nhất của $y=3\cos x$ bằng bao nhiêu?`, R`Giá trị lớn nhất bằng $3$.`, [{ expr: "3*cos(0)", expect: "3" }], "Côsin đạt $1$, nên biên độ $3$ là giá trị lớn nhất."),
          luyen(R`Chu kỳ của $y=\sin x$ bằng bao nhiêu radian?`, R`Chu kỳ bằng $2\pi$.`, [{ expr: "sin(0)-sin(2*pi)", expect: "0" }], "Sau một vòng $2\\pi$, sin trở lại cùng giá trị."),
          luyen(R`Tập giá trị của $y=\sin x$ có chứa số $2$ không?`, R`Không chứa, vì sin chỉ nhận giá trị trong $[-1;1]$.`, [{ expr: "solveset(sin(x)-2, x, S.Reals)", expect: "EmptySet" }], "Phương trình $\\sin x=2$ vô nghiệm trên số thực, nên $2$ không thuộc tập giá trị."),
        ],
        { topicId: "trig" }),
      bai("pt-lg", "Phương trình lượng giác",
        R`Nếu $\sin\alpha=m$ với $m\in[-1;1]$ thì $\sin x=m$ có nghiệm tổng quát $x=\alpha+k\cdot 2\pi$ và $x=\pi-\alpha+k\cdot 2\pi$, $k\in\mathbb{Z}$. Nếu $\cos\alpha=m$ với $m\in[-1;1]$ thì $\cos x=m$ có nghiệm $x=\pm\alpha+k\cdot 2\pi$. Nếu $\tan\alpha=m$ thì $\tan x=m$ có nghiệm $x=\alpha+k\pi$.`,
        [vd(R`Giải $\sin x=\frac{1}{2}$, với $\alpha=\frac{\pi}{6}$.`,
          [
            buoc(R`Vì $\sin\frac{\pi}{6}=\frac{1}{2}$, hai họ nghiệm là $x=\frac{\pi}{6}+k\cdot 2\pi$ và $x=\pi-\frac{\pi}{6}+k\cdot 2\pi$.`, "Công thức nghiệm tổng quát của sin gồm góc $\\alpha$ và góc bù $\\pi-\\alpha$, mỗi họ cộng thêm bội của $2\\pi$."),
            buoc(R`Trên $[0;2\pi)$, hai nghiệm là $x=\frac{\pi}{6}$ và $x=\frac{5\pi}{6}$.`, "Lấy $k=0$ ở họ thứ nhất. Họ thứ hai với $k=0$ cho $\\frac{5\\pi}{6}$, vẫn nằm trong một vòng."),
          ],
          R`Nghiệm tổng quát là $x=\frac{\pi}{6}+k\cdot 2\pi$ và $x=\frac{5\pi}{6}+k\cdot 2\pi$.`,
          [{ expr: "sin(pi/6+2*pi)", expect: "Rational(1,2)" }, { expr: "sin(pi-pi/6)", expect: "Rational(1,2)" }],
        )],
        [
          luyen(R`Giải $\sin x=\frac{\sqrt{2}}{2}$ với $\alpha=\frac{\pi}{4}$. Viết nghiệm tổng quát.`, R`Hai họ là $x=\frac{\pi}{4}+k\cdot 2\pi$ và $x=\frac{3\pi}{4}+k\cdot 2\pi$.`, [{ expr: "sin(pi/4+2*pi)", expect: "sqrt(2)/2" }, { expr: "sin(pi-pi/4)", expect: "sqrt(2)/2" }], "Cùng công thức $x=\\alpha+k\\cdot 2\\pi$ và $x=\\pi-\\alpha+k\\cdot 2\\pi$. Sin không đổi khi cộng $2\\pi$ hoặc khi lấy góc bù."),
          luyen(R`Giải $\cos x=\frac{1}{2}$ với $\alpha=\frac{\pi}{3}$.`, R`Nghiệm tổng quát là $x=\pm\frac{\pi}{3}+k\cdot 2\pi$.`, [{ expr: "cos(pi/3)", expect: "Rational(1,2)" }, { expr: "cos(-pi/3)", expect: "Rational(1,2)" }], "Côsin là hàm chẵn trên một vòng đối xứng qua trục hoành, nên cả $\\alpha$ và $-\\alpha$ đều là nghiệm, rồi cộng $k\\cdot 2\\pi$."),
          luyen(R`Giải $\tan x=1$ với $\alpha=\frac{\pi}{4}$.`, R`Nghiệm tổng quát là $x=\frac{\pi}{4}+k\pi$.`, [{ expr: "tan(pi/4)", expect: "1" }, { expr: "tan(pi/4+pi)", expect: "1" }], "Tang có chu kỳ $\\pi$. Cộng thêm $k\\pi$ vào một nghiệm cho toàn bộ nghiệm tổng quát."),
        ],
        { topicId: "trig" }),
    ]),
    chuong("day-so", "Dãy số", [
      bai("cap-so", "Cấp số cộng và cấp số nhân hữu hạn",
        R`Cấp số cộng có $u_n=u_1+(n-1)d$ và $S_n=\frac{n}{2}(u_1+u_n)$. Cấp số nhân hữu hạn, khi $q\neq 1$, có $S_n=u_1\frac{1-q^n}{1-q}$. Tổng vô hạn không thuộc bài này.`,
        [vd(R`Cấp số cộng $u_1=3$, $d=4$. Tính $u_{10}$ và $S_{10}$.`,
          [
            buoc(R`Số hạng thứ mười bằng $3+9\cdot 4=39$.`, "Từ hạng đầu đến hạng thứ mười có chín công sai."),
            buoc(R`Tổng mười số hạng bằng $\frac{10}{2}(3+39)=210$.`, "Công thức tổng hai đầu dùng đúng mười số hạng."),
          ],
          R`Kết quả là $u_{10}=39$ và $S_{10}=210$.`,
          [{ expr: "3+9*4", expect: "39" }, { expr: "10*(3+39)/2", expect: "210" }],
        )],
        [
          luyen(R`Cấp số nhân $u_1=2$, $q=3$. Tính $S_5$.`, R`Tổng hữu hạn bằng $242$.`, [{ expr: "2*(1-3**5)/(1-3)", expect: "242" }], "Công bội khác $1$ nên dùng tổng hữu hạn. Chưa xét tổng vô hạn."),
          luyen(R`Cấp số cộng $u_1=2$, $d=3$. Tính $u_5$.`, R`Số hạng thứ năm bằng $14$.`, [{ expr: "2+4*3", expect: "14" }], "Số bước từ hạng đầu đến hạng thứ năm là bốn."),
          luyen(R`Tính $2+4+8+16$.`, R`Tổng bốn số hạng bằng $30$.`, [{ expr: "2*(1-2**4)/(1-2)", expect: "30" }], "Đây là tổng hữu hạn của cấp số nhân, công bội bằng $2$."),
        ],
        { topicId: "sequence" }),
      bai("don-dieu", "Dãy tăng, dãy giảm và dãy bị chặn",
        R`Dãy tăng khi $u_{n+1}>u_n$ với mọi số nguyên dương $n$, và dãy giảm khi $u_{n+1}<u_n$ với mọi $n$. Dãy bị chặn khi có cả một cận dưới và một cận trên không phụ thuộc $n$.`,
        [vd(R`Xét $u_n=1-\frac{1}{n}$. Dãy có tăng không, và có bị chặn không?`,
          [
            buoc(R`Hiệu $u_{n+1}-u_n=\frac{1}{n(n+1)}>0$, nên dãy tăng.`, "Tử và mẫu đều dương với mọi số nguyên dương $n$. Dấu lớn hơn chặt đúng với định nghĩa dãy tăng."),
            buoc(R`Với mọi $n\ge 1$, $0\le u_n<1$.`, "Số hạng đầu bằng $0$. Các số hạng sau dương và nhỏ hơn $1$, nên cả dãy nằm trong $[0;1)$."),
          ],
          R`Dãy tăng và bị chặn, cụ thể $0\le u_n<1$.`,
          [{ expr: "1/n-1/(n+1)", expect: "1/(n*(n+1))" }, { expr: "1-1/1", expect: "0" }],
        )],
        [
          luyen(R`Dãy $u_n=2+\frac{1}{n}$ tăng hay giảm?`, R`Dãy giảm.`, [{ expr: "1/n-1/(n+1)", expect: "1/(n*(n+1))" }], "Hiệu số hạng trước trừ số hạng sau dương, nên dãy đi xuống theo dấu nhỏ hơn chặt."),
          luyen(R`Dãy $u_n=n$. Với cận $4$, số hạng $u_5$ có vượt cận không?`, R`Có, $u_5=5$ lớn hơn $4$, nên cận $4$ không chặn được dãy.`, [{ expr: "5-4", expect: "1" }], "Số hạng chính là chỉ số. Một cận bị một số hạng vượt qua thì không phải cận trên của cả dãy."),
          luyen(R`Số hạng đầu của $u_n=1-\frac{1}{n}$ bằng bao nhiêu?`, R`Số hạng đầu bằng $0$.`, [{ expr: "1-1", expect: "0" }], "Cận dưới $0$ đạt tại số hạng đầu, nên bất đẳng thức bên trái không chặt."),
        ],
        { topicId: "sequence" }),
    ]),
    chuong("gioi-han", "Giới hạn", [
      bai("gh-day", "Giới hạn của dãy số",
        R`Nếu $|q|<1$ thì dãy các tổng riêng của cấp số nhân $u_1+u_1q+u_1q^2+\cdots$ tiến tới $\frac{u_1}{1-q}$. Điều kiện $|q|<1$ là cần để tổng vô hạn ấy hữu hạn khi $u_1\neq 0$.`,
        [vd(R`Tính tổng vô hạn $1+\frac{1}{2}+\frac{1}{4}+\cdots$.`,
          [
            buoc(R`Công bội $q=\frac{1}{2}$ có trị tuyệt đối nhỏ hơn $1$.`, "Đây là điều kiện để các tổng riêng tiến tới một số hữu hạn."),
            buoc(R`Tổng bằng $\frac{1}{1-\frac{1}{2}}=2$.`, "Công thức tổng của dãy các tổng riêng. Số hạng đầu bằng $1$."),
          ],
          R`Tổng vô hạn bằng $2$.`,
          [{ expr: "1/(1-Rational(1,2))", expect: "2" }, { expr: "limit((Rational(1,2))**n, n, oo)", expect: "0" }],
        )],
        [
          luyen(R`Tổng vô hạn $3+\frac{3}{2}+\frac{3}{4}+\cdots$ bằng bao nhiêu?`, R`Tổng bằng $6$.`, [{ expr: "3/(1-Rational(1,2))", expect: "6" }], "Công bội một nửa có trị tuyệt đối nhỏ hơn $1$, nên dùng tổng của các tổng riêng."),
          luyen(R`Dãy $u_n=\frac{1}{n}$ tiến tới bao nhiêu?`, R`Dãy tiến tới $0$.`, [{ expr: "limit(1/n, n, oo)", expect: "0" }], "Tử cố định và mẫu ra dương vô cực, nên thương tiến tới $0$."),
          luyen(R`Cấp số nhân $u_1=1$, $q=2$ có tổng vô hạn hữu hạn không?`, R`Không, vì $|2|=2$ không nhỏ hơn $1$.`, [{ expr: "Abs(2)<1", expect: "False" }], "Điều kiện để tổng vô hạn hữu hạn là trị tuyệt đối của công bội nhỏ hơn $1$. Với công bội $2$, điều kiện này sai."),
        ],
        { topicId: "limit" }),
      bai("gh-ham", "Giới hạn hàm số một bên và tại vô cực",
        R`Giới hạn bên phải và bên trái là hai câu hỏi riêng. Giới hạn khi $x$ ra dương vô cực và khi $x$ ra âm vô cực cũng được tính riêng. Dạng $\frac{0}{0}$ cần rút nhân tử chung trước khi kết luận.`,
        [vd(R`Tính $\lim_{x\to 2}\frac{x^2-4}{x-2}$ và $\lim_{x\to +\infty}\frac{2x+1}{x}$.`,
          [
            buoc(R`Với $x\neq 2$, thương thứ nhất bằng $x+2$, nên giới hạn tại $2$ bằng $4$.`, "Rút nhân tử $x-2$. Hàm $x+2$ liên tục tại $2$."),
            buoc(R`Chia tử và mẫu của thương thứ hai cho $x$ được $2+\frac{1}{x}$, giới hạn phía dương vô cực bằng $2$.`, "Số hạng $\\frac{1}{x}$ tiến tới $0$ khi $x$ ra dương vô cực. Phía này phải được nêu riêng."),
          ],
          R`Giới hạn tại $2$ bằng $4$. Giới hạn khi $x$ ra dương vô cực bằng $2$.`,
          [{ expr: "limit((x**2-4)/(x-2), x, 2)", expect: "4" }, { expr: "limit((2*x+1)/x, x, oo)", expect: "2" }],
        )],
        [
          luyen(R`Tính giới hạn bên phải của $\frac{x-2}{|x-2|}$ tại $2$.`, R`Giới hạn bên phải bằng $1$.`, [{ expr: "limit((x-2)/Abs(x-2), x, 2, dir='+')", expect: "1" }], "Bên phải của $2$, biểu thức trong trị tuyệt đối dương, nên thương bằng $1$."),
          luyen(R`Tính giới hạn bên trái của $\frac{x-2}{|x-2|}$ tại $2$.`, R`Giới hạn bên trái bằng $-1$.`, [{ expr: "limit((x-2)/Abs(x-2), x, 2, dir='-')", expect: "-1" }], "Bên trái, trị tuyệt đối đổi dấu của hiệu, nên thương bằng $-1$. Hai giới hạn một bên khác nhau."),
          luyen(R`Tính $\lim_{x\to +\infty}\frac{2x+500}{x}$.`, R`Giới hạn bằng $2$.`, [{ expr: "limit((2*x+500)/x, x, oo)", expect: "2" }], "Tách thành $2+\\frac{500}{x}$. Phần phân số tiến tới $0$ khi $x$ ra dương vô cực."),
        ],
        { topicId: "limit" }),
      bai("lien-tuc", "Hàm số liên tục",
        R`Hàm số liên tục tại $x_0$ khi giới hạn tại $x_0$ tồn tại, hữu hạn và bằng giá trị hàm tại $x_0$. Đa thức liên tục tại mọi điểm.`,
        [vd(R`Hàm $f(x)=x^2$ có liên tục tại $x=3$ không?`,
          [
            buoc(R`Giới hạn của $x^2$ khi $x$ tiến tới $3$ bằng $9$.`, "Đa thức có giới hạn tại mọi điểm hữu hạn bằng giá trị thay vào."),
            buoc(R`Giá trị $f(3)$ cũng bằng $9$, nên hàm liên tục tại $3$.`, "Điều kiện đủ là giới hạn bằng đúng giá trị hàm. Cả hai vế đều bằng $9$."),
          ],
          R`Hàm liên tục tại $x=3$.`,
          [{ expr: "limit(x**2, x, 3)", expect: "9" }],
        )],
        [
          luyen(R`Tính $f(2)$ với $f(x)=x+1$, rồi so với giới hạn tại $2$.`, R`Cả giá trị hàm và giới hạn đều bằng $3$, nên hàm liên tục tại $2$.`, [{ expr: "limit(x+1, x, 2)", expect: "3" }], "Giới hạn của đa thức bậc nhất bằng giá trị thay vào điểm đó."),
          luyen(R`Giới hạn của $\frac{x^2-1}{x-1}$ khi $x$ tiến tới $1$ bằng bao nhiêu?`, R`Giới hạn bằng $2$.`, [{ expr: "limit((x**2-1)/(x-1), x, 1)", expect: "2" }], "Rút nhân tử $x-1$ khi $x$ khác $1$. Hàm $x+1$ cho giới hạn $2$."),
          luyen(R`Hàm hằng $f(x)=4$ có liên tục tại $0$ không?`, R`Có, vì giới hạn và giá trị hàm đều bằng $4$.`, [{ expr: "limit(4, x, 0)", expect: "4" }], "Hằng số không đổi khi $x$ tiến tới $0$, nên giới hạn bằng chính hằng số đó."),
        ],
        { topicId: "limit" }),
    ]),
    chuong("mu-log", "Hàm số mũ và logarit", [
      bai("phep-tinh-log", "Phép tính mũ và logarit",
        R`Với $a>0$, $a\neq 1$ và $b>0$, $\log_a b=\frac{\ln b}{\ln a}$. Đặc biệt $\log_a(a^n)=n$. Lũy thừa $a^m\cdot a^n=a^{m+n}$.`,
        [vd(R`Tính $\log_3 81$ và $2^5$.`,
          [
            buoc(R`Vì $81=3^4$, logarit bằng $4$.`, "Định nghĩa: cơ số $3$ mũ $4$ ra đúng $81$."),
            buoc(R`Lũy thừa $2^5$ bằng $32$.`, "Năm thừa số $2$ nhân với nhau. Đây là phép tính mũ, chưa phải phương trình."),
          ],
          R`Logarit bằng $4$ và lũy thừa bằng $32$.`,
          [{ expr: "log(81)/log(3)", expect: "4" }, { expr: "2**5", expect: "32" }],
        )],
        [
          luyen(R`Tính $\log_2 32$.`, R`Logarit bằng $5$.`, [{ expr: "log(32)/log(2)", expect: "5" }], "Vì $32=2^5$, định nghĩa logarit trả lại đúng số mũ."),
          luyen(R`Tính $3^2\cdot 3^3$.`, R`Tích bằng $3^5=243$.`, [{ expr: "3**2*3**3", expect: "243" }], "Cùng cơ số thì cộng số mũ. Năm thừa số $3$ cho $243$."),
          luyen(R`Tính $9^{\frac{1}{2}}$.`, R`Căn bằng $3$.`, [{ expr: "9**Rational(1,2)", expect: "3" }], "Lũy thừa $\\frac{1}{2}$ là căn bậc hai số học, lấy giá trị không âm."),
        ],
        { topicId: "exp" }),
      bai("ham-mu", "Hàm số mũ và hàm số logarit",
        R`Hàm $y=a^x$ với $a>1$ đồng biến trên $\mathbb{R}$. Hàm $y=\log_a x$ với $a>1$ xác định khi $x>0$ và cũng đồng biến. Hai hàm này đảo nhau trên miền tương ứng.`,
        [vd(R`Tính $2^3$ và $\log_2 8$.`,
          [
            buoc(R`Lũy thừa $2^3$ bằng $8$.`, "Ba thừa số $2$ nhân lại. Điểm này nằm trên đồ thị hàm mũ."),
            buoc(R`Logarit $\log_2 8$ bằng $3$.`, "Hàm logarit cơ số $2$ đảo hàm mũ cơ số $2$, nên trả lại đúng số mũ $3$."),
          ],
          R`Hai giá trị là $8$ và $3$.`,
          [{ expr: "2**3", expect: "8" }, { expr: "log(8)/log(2)", expect: "3" }],
        )],
        [
          luyen(R`Tính $5^0$.`, R`Giá trị bằng $1$.`, [{ expr: "5**0", expect: "1" }], "Mọi cơ số dương khác $0$ mũ $0$ bằng $1$."),
          luyen(R`Số $\log_2 \frac{1}{2}$ bằng bao nhiêu?`, R`Logarit bằng $-1$.`, [{ expr: "log(Rational(1,2))/log(2)", expect: "-1" }], "Vì $2^{-1}$ bằng $\\frac{1}{2}$. Đối số vẫn dương nên logarit xác định."),
          luyen(R`Tính $10^2$.`, R`Giá trị bằng $100$.`, [{ expr: "10**2", expect: "100" }], "Hai thừa số $10$ cho một trăm. Điểm $(2;100)$ thuộc đồ thị hàm mũ cơ số $10$."),
        ],
        { topicId: "exp" }),
      bai("pt-log", "Phương trình và bất phương trình mũ, logarit",
        R`Với cơ số lớn hơn $1$, hàm mũ và hàm logarit đồng biến, nên bất phương trình giữ chiều khi đặt cùng một hàm ở hai vế. Phương trình $\log_a x=b$ cần $x>0$ và có nghiệm $x=a^b$.`,
        [vd(R`Giải $2^x=8$ và $\log_2 x=3$.`,
          [
            buoc(R`Vì $8=2^3$, nghiệm của phương trình mũ là $x=3$.`, "Hàm mũ cơ số $2$ đơn ánh, nên số mũ được xác định duy nhất."),
            buoc(R`Nghiệm của phương trình logarit là $x=2^3=8$.`, "Đối số phải dương. Giá trị $8$ dương và đúng là lũy thừa cơ số $2$ mũ $3$."),
          ],
          R`Phương trình mũ có nghiệm $x=3$. Phương trình logarit có nghiệm $x=8$.`,
          [{ expr: "solve(2**x-8, x)[0]", expect: "3" }, { expr: "solve(log(x)/log(2)-3, x)[0]", expect: "8" }],
        )],
        [
          luyen(R`Giải $2^x>4$.`, R`Tập nghiệm là $(2;+\infty)$.`, [{ expr: "solve_univariate_inequality(2**x-4>0, x, relational=False)", expect: "Interval.open(2, oo)" }], "Cơ số lớn hơn $1$ nên hàm mũ đồng biến. Bất phương trình chặt loại nghiệm $x=2$."),
          luyen(R`Giải $\log_3 x=2$.`, R`Nghiệm là $x=9$.`, [{ expr: "solve(log(x)/log(3)-2, x)[0]", expect: "9" }], "Đối số $9$ dương. Cơ số $3$ mũ $2$ bằng $9$."),
          luyen(R`Giải $3^x=1$.`, R`Nghiệm là $x=0$.`, [{ expr: "solve(3**x-1, x)[0]", expect: "0" }], "Mọi cơ số dương khác $1$ mũ $0$ bằng $1$, và đây là nghiệm duy nhất."),
        ],
        { topicId: "exp" }),
    ]),
    chuong("dao-ham", "Đạo hàm", [
      bai("dinh-nghia-dh", "Định nghĩa đạo hàm",
        R`Đạo hàm của $f$ tại $x_0$ là giới hạn của $\frac{f(x_0+h)-f(x_0)}{h}$ khi $h$ tiến tới $0$, nếu giới hạn đó hữu hạn. Hằng số có đạo hàm bằng $0$.`,
        [vd(R`Tính đạo hàm của $f(x)=x^2$ tại $x=3$ bằng định nghĩa.`,
          [
            buoc(R`Tỉ số là $\frac{(3+h)^2-9}{h}=6+h$ khi $h\neq 0$.`, "Khai triển bình phương rồi rút $h$ ở tử và mẫu. Bước này đúng trước khi lấy giới hạn."),
            buoc(R`Giới hạn khi $h$ tiến tới $0$ bằng $6$.`, "Phần $h$ tiến tới $0$. Giới hạn hữu hạn này chính là đạo hàm tại $3$."),
          ],
          R`Đạo hàm tại $3$ bằng $6$.`,
          [{ expr: "limit(((3+h)**2-9)/h, h, 0)", expect: "6" }],
        )],
        [
          luyen(R`Đạo hàm của hằng số $5$ bằng bao nhiêu?`, R`Đạo hàm bằng $0$.`, [{ expr: "diff(5, x)", expect: "0" }], "Hằng số có đạo hàm bằng $0$, vì tỉ số gia không đổi khi biến tăng."),
          luyen(R`Đạo hàm của $x^2$ tại $x=1$, tính bằng định nghĩa, bằng bao nhiêu?`, R`Đạo hàm bằng $2$.`, [{ expr: "limit(((1+h)**2-1)/h, h, 0)", expect: "2" }], "Cùng cách rút $h$ trong tỉ số gia, rồi cho $h$ tiến tới $0$."),
          luyen(R`Đạo hàm của $x$ tại mọi điểm bằng bao nhiêu?`, R`Đạo hàm bằng $1$.`, [{ expr: "diff(x, x)", expect: "1" }], "Tỉ số gia của hàm đồng nhất bằng $1$ với mọi số gia khác $0$."),
        ],
        { topicId: "derivative" }),
      bai("tich-thuong", "Đạo hàm của tích, thương và hàm hợp",
        R`Đạo hàm của tích $uv$ là $u'v+uv'$. Đạo hàm của thương $\frac{u}{v}$ là $\frac{u'v-uv'}{v^2}$ khi $v\neq 0$. Hàm hợp $f(g(x))$ có đạo hàm $f'(g(x))g'(x)$.`,
        [vd(R`Tính đạo hàm của $(2x+1)^2$ tại $x=1$.`,
          [
            buoc(R`Đạo hàm hàm hợp bằng $2(2x+1)\cdot 2=4(2x+1)$.`, "Đạo hàm phía ngoài theo hàm trong, rồi nhân với đạo hàm của hàm trong."),
            buoc(R`Tại $x=1$, đạo hàm bằng $4\cdot 3=12$.`, "Thay hoành độ sau khi đã có công thức đạo hàm. Không thay số trước khi đạo hàm."),
          ],
          R`Đạo hàm tại $1$ bằng $12$.`,
          [{ expr: "diff((2*x+1)**2, x).subs(x,1)", expect: "12" }],
        )],
        [
          luyen(R`Đạo hàm của $x\cdot x$ tại $x=2$ bằng bao nhiêu?`, R`Đạo hàm bằng $4$.`, [{ expr: "diff(x*x, x).subs(x,2)", expect: "4" }], "Quy tắc tích cho $1\\cdot x+x\\cdot 1=2x$. Tại $2$, giá trị bằng $4$."),
          luyen(R`Đạo hàm của $\frac{x}{x+1}$ tại $x=1$ bằng bao nhiêu?`, R`Đạo hàm bằng $\frac{1}{4}$.`, [{ expr: "diff(x/(x+1), x).subs(x,1)", expect: "Rational(1,4)" }], "Quy tắc thương. Mẫu $x+1$ tại $x=1$ khác $0$ nên đạo hàm tồn tại."),
          luyen(R`Đạo hàm của $(x^2+1)^3$ tại $x=0$ bằng bao nhiêu?`, R`Đạo hàm bằng $0$.`, [{ expr: "diff((x**2+1)**3, x).subs(x,0)", expect: "0" }], "Hàm hợp có thừa số $2x$ từ đạo hàm hàm trong. Thừa số này bằng $0$ tại $x=0$."),
        ],
        { topicId: "derivative" }),
      bai("dh-lg-mu", "Đạo hàm lượng giác, mũ và logarit",
        R`Đạo hàm của $\sin x$ là $\cos x$, của $\cos x$ là $-\sin x$. Đạo hàm của $e^x$ là $e^x$. Đạo hàm của $\ln x$ trên $(0;+\infty)$ là $\frac{1}{x}$.`,
        [vd(R`Tính đạo hàm của $\sin x$ tại $0$ và đạo hàm của $\ln x$ tại $1$.`,
          [
            buoc(R`Đạo hàm của $\sin x$ tại $0$ bằng $\cos 0=1$.`, "Công thức đạo hàm sin là côsin. Côsin của $0$ bằng $1$."),
            buoc(R`Đạo hàm của $\ln x$ tại $1$ bằng $\frac{1}{1}=1$.`, "Điểm $1$ thuộc miền $(0;+\\infty)$. Đạo hàm là nghịch đảo của đối số."),
          ],
          R`Cả hai đạo hàm đều bằng $1$.`,
          [{ expr: "diff(sin(x), x).subs(x,0)", expect: "1" }, { expr: "diff(log(x), x).subs(x,1)", expect: "1" }],
        )],
        [
          luyen(R`Đạo hàm của $\cos x$ tại $0$ bằng bao nhiêu?`, R`Đạo hàm bằng $0$.`, [{ expr: "diff(cos(x), x).subs(x,0)", expect: "0" }], "Đạo hàm của côsin là trừ sin. Sin của $0$ bằng $0$."),
          luyen(R`Đạo hàm của $e^x$ tại $0$ bằng bao nhiêu?`, R`Đạo hàm bằng $1$.`, [{ expr: "diff(exp(x), x).subs(x,0)", expect: "1" }], "Hàm mũ cơ số $e$ có đạo hàm trùng chính nó. Giá trị tại $0$ bằng $1$."),
          luyen(R`Đạo hàm của $\ln x$ tại $e$ bằng bao nhiêu?`, R`Đạo hàm bằng $\frac{1}{e}$.`, [{ expr: "diff(log(x), x).subs(x, E)", expect: "1/E" }], "Đối số $e$ dương. Đạo hàm là nghịch đảo của đối số đó."),
        ],
        { topicId: "derivative" }),
      bai("cap-hai", "Đạo hàm cấp hai và tiếp tuyến",
        R`Đạo hàm cấp hai là đạo hàm của đạo hàm cấp một. Tiếp tuyến của đồ thị tại điểm có hoành độ $x_0$ là $y=f(x_0)+f'(x_0)(x-x_0)$, khi $f'(x_0)$ tồn tại.`,
        [vd(R`Cho $f(x)=x^2$. Viết tiếp tuyến tại $x=1$.`,
          [
            buoc(R`Ta có $f(1)=1$ và $f'(1)=2$.`, "Đạo hàm của $x^2$ là $2x$. Thay hoành độ $1$ vào cả hàm và đạo hàm."),
            buoc(R`Tiếp tuyến là $y=1+2(x-1)$, tức $y=2x-1$.`, "Công thức tiếp tuyến dùng đúng giá trị hàm và đúng hệ số góc tại điểm đó."),
          ],
          R`Tiếp tuyến là $y=2x-1$.`,
          [{ expr: "diff(x**2, x).subs(x,1)", expect: "2" }],
        )],
        [
          luyen(R`Đạo hàm cấp hai của $x^3-3x$ tại $x=1$ bằng bao nhiêu?`, R`Đạo hàm cấp hai bằng $6$.`, [{ expr: "diff(x**3-3*x, x, 2).subs(x,1)", expect: "6" }], "Đạo hàm cấp một là $3x^2-3$. Đạo hàm tiếp của $3x^2$ là $6x$, và tại $1$ bằng $6$."),
          luyen(R`Tiếp tuyến của $y=x^2$ tại $x=1$ có hệ số góc bao nhiêu?`, R`Hệ số góc bằng $2$.`, [{ expr: "diff(x**2, x).subs(x,1)", expect: "2" }], "Hệ số góc của tiếp tuyến là đạo hàm tại hoành độ của tiếp điểm."),
          luyen(R`Thay $x=1$ vào tiếp tuyến $y=2x-1$. Tung độ bằng bao nhiêu?`, R`Tung độ bằng $1$, trùng tung độ của đồ thị tại tiếp điểm.`, [{ expr: "2*1-1", expect: "1" }], "Tiếp tuyến và đồ thị cắt nhau tại tiếp điểm, nên cùng một tung độ tại hoành độ đó."),
        ],
        { topicId: "derivative" }),
    ]),
    chuong("khong-gian", "Quan hệ song song và vuông góc trong không gian", [
      bai("song-song", "Quan hệ song song",
        R`Nếu mặt phẳng $(P)$ chứa một đường thẳng song song với đường thẳng $d$ và $d$ không nằm trong $(P)$ thì $d$ song song với $(P)$. Hai mặt phẳng phân biệt không có điểm chung thì song song. Trong tam giác, đường trung bình song song với cạnh thứ ba và bằng nửa cạnh ấy.`,
        [vd(R`Trên các cạnh $SA$ và $SB$ của tam giác $SAB$, lấy $M$ và $N$ lần lượt là trung điểm. Biết $AB=8$. Tính $MN$ và nêu quan hệ của $MN$ với $AB$.`,
          [
            buoc(R`Đoạn $MN$ là đường trung bình của tam giác $SAB$.`, "Hai đầu mút là trung điểm của hai cạnh. Đường trung bình nằm trong mặt phẳng của tam giác."),
            buoc(R`Vậy $MN$ song song với $AB$ và $MN=\frac{8}{2}=4$.`, "Đường trung bình song song với cạnh thứ ba và có độ dài bằng nửa cạnh đó."),
          ],
          R`Đoạn $MN$ song song với $AB$ và dài $4$.`,
          [{ expr: "8/2", expect: "4" }],
        )],
        [
          luyen(R`Đường trung bình của tam giác có cạnh đáy $10$. Đường đó dài bao nhiêu?`, R`Đường trung bình dài $5$ và song song với đáy.`, [{ expr: "10/2", expect: "5" }], "Độ dài đường trung bình bằng nửa cạnh thứ ba. Quan hệ song song đi cùng hệ thức độ dài này."),
          luyen(R`Mặt phẳng $(P)$ chứa đường $a$. Đường $d$ song song với $a$ và không nằm trong $(P)$. Đường $d$ và mặt phẳng $(P)$ song song hay cắt nhau?`, R`Đường $d$ song song với $(P)$.`, [{ expr: "8/2", expect: "4" }], "Một đường song song với một đường nằm trong mặt phẳng, và không nằm trong mặt phẳng đó, thì song song với mặt phẳng."),
          luyen(R`Cho $AB=12$ và $M, N$ là trung điểm của $SA, SB$. Tính $MN$.`, R`Đoạn $MN$ dài $6$.`, [{ expr: "12/2", expect: "6" }], "Cùng định lí đường trung bình trong mặt phẳng của tam giác $SAB$."),
        ]),
      bai("vuong-goc", "Quan hệ vuông góc",
        R`Đường thẳng vuông góc với mặt phẳng khi nó vuông góc với hai đường cắt nhau nằm trong mặt phẳng. Định lí ba đường vuông góc: nếu $AH$ vuông góc với mặt phẳng, $H$ thuộc mặt phẳng, và một đường $d$ của mặt phẳng đi qua $B$ thì $d$ vuông góc với $AB$ khi và chỉ khi $d$ vuông góc với hình chiếu $HB$.`,
        [vd(R`Đường $AH$ vuông góc với mặt phẳng tại $H$, $HB$ nằm trong mặt phẳng, $AH=6$ và $HB=8$. Tính $AB$. Nếu đường $d$ trong mặt phẳng đi qua $B$ và vuông góc với $HB$, $d$ quan hệ thế nào với $AB$?`,
          [
            buoc(R`Tam giác $AHB$ vuông tại $H$, nên $AB=\sqrt{6^2+8^2}=10$.`, "Đường vuông góc với mặt phẳng thì vuông góc với mọi đường của mặt phẳng đi qua chân đường vuông góc, trong đó có $HB$."),
            buoc(R`Đường $d$ vuông góc với $AB$.`, "Định lí ba đường vuông góc: $d$ vuông góc với hình chiếu $HB$ nên $d$ vuông góc với đường xiên $AB$."),
          ],
          R`Độ dài $AB$ bằng $10$, và $d$ vuông góc với $AB$.`,
          [{ expr: "sqrt(6**2+8**2)", expect: "10" }],
        )],
        [
          luyen(R`Cho $AH$ vuông góc với mặt phẳng, $AH=5$ và $HB=12$. Tính $AB$.`, R`Độ dài $AB$ bằng $13$.`, [{ expr: "sqrt(5**2+12**2)", expect: "13" }], "Tam giác $AHB$ vuông tại chân đường vuông góc. Cạnh xiên là cạnh huyền."),
          luyen(R`Nếu $AH=9$ và $AB=15$, với $AH$ vuông góc mặt phẳng, hình chiếu $HB$ dài bao nhiêu?`, R`Hình chiếu $HB$ dài $12$.`, [{ expr: "sqrt(15**2-9**2)", expect: "12" }], "Từ tam giác vuông tại $H$, bình phương hình chiếu bằng hiệu hai bình phương còn lại."),
          luyen(R`Đường $d$ trong mặt đáy vuông góc với hình chiếu $HB$. Theo định lí ba đường vuông góc, $d$ có vuông góc với $AB$ không?`, R`Có. Điều kiện vuông góc với hình chiếu là điều kiện cần và đủ.`, [{ expr: "sqrt(8**2+15**2)", expect: "17" }], "Kết luận vuông góc giữa $d$ và $AB$ là nội dung của định lí ba đường vuông góc, không cần tính độ dài."),
        ]),
      bai("goc-kc", "Góc nhị diện và khoảng cách",
        R`Góc phẳng của góc nhị diện là góc tạo bởi hai đường thẳng cùng vuông góc với giao tuyến tại một điểm trên giao tuyến, mỗi đường nằm trong một mặt. Khoảng cách giữa hai mặt đáy song song của một lăng trụ bằng chiều cao của lăng trụ.`,
        [vd(R`Hình chóp đều có đáy là hình vuông cạnh $4$, chân đường cao $O$ là tâm đáy và $SO=2$. Gọi $M$ là trung điểm của một cạnh đáy, nên $OM=2$. Tính tang của góc phẳng của nhị diện giữa mặt bên và mặt đáy, biết góc phẳng đó là góc $\widehat{SMO}$.`,
          [
            buoc(R`Vì $SO$ vuông góc với đáy và $OM$ vuông góc với cạnh đáy tại $M$, góc $\widehat{SMO}$ là một góc phẳng của nhị diện.`, "Đường $OM$ và đường $SM$ cùng vuông góc với giao tuyến tại $M$, mỗi đường nằm trong một mặt."),
            buoc(R`Tam giác $SOM$ vuông tại $O$, nên $\tan\widehat{SMO}=\frac{SO}{OM}=\frac{2}{2}=1$. Góc bằng $45^\circ$.`, "Cạnh đối của góc tại $M$ là $SO$, cạnh kề là $OM$. Tang bằng $1$ cho góc $45^\\circ$."),
          ],
          R`Tang của góc phẳng bằng $1$, nên góc nhị diện bằng $45^\circ$.`,
          [{ expr: "atan(2/2)", expect: "pi/4" }],
        )],
        [
          luyen(R`Cùng hình chóp, nếu $SO=6$ và $OM=3$, tang của góc phẳng bằng bao nhiêu?`, R`Tang bằng $2$.`, [{ expr: "6/3", expect: "2" }], "Tang của góc phẳng bằng chiều cao chia cho khoảng cách từ tâm đáy đến cạnh đáy."),
          luyen(R`Lăng trụ có hai đáy song song và chiều cao $9$. Khoảng cách giữa hai mặt đáy bằng bao nhiêu?`, R`Khoảng cách bằng $9$.`, [{ expr: "Abs(9)", expect: "9" }], "Khoảng cách giữa hai mặt phẳng song song của hai đáy chính là chiều cao hạ vuông góc xuống đáy kia."),
          luyen(R`Nếu $SO=OM=5$, góc phẳng $\widehat{SMO}$ bằng bao nhiêu độ?`, R`Góc bằng $45^\circ$.`, [{ expr: "atan(5/5)", expect: "pi/4" }], "Tang bằng $1$ khi hai cạnh góc vuông của tam giác phẳng bằng nhau."),
        ]),
      bai("the-tich-11", "Thể tích lăng trụ và hình chóp",
        R`Bài này xét lăng trụ và hình chóp có đáy là đa giác. Thể tích lăng trụ bằng diện tích đáy nhân chiều cao. Thể tích hình chóp bằng một phần ba tích đó. Chiều cao vuông góc với mặt đáy. Khối có đáy là hình tròn không phải hình chóp.`,
        [vd(R`Lăng trụ đứng có đáy là tam giác vuông các cạnh góc vuông $3$ và $4$, chiều cao $6$. Tính thể tích lăng trụ và thể tích hình chóp cùng đáy cùng chiều cao.`,
          [
            buoc(R`Diện tích đáy bằng $\frac{1}{2}\cdot 3\cdot 4=6$. Thể tích lăng trụ bằng $6\cdot 6=36$.`, "Đáy là đa giác, ở đây là tam giác vuông. Lăng trụ lấy đủ tích của diện tích đáy với chiều cao."),
            buoc(R`Thể tích hình chóp bằng $\frac{1}{3}\cdot 6\cdot 6=12$.`, "Cùng đáy đa giác và cùng chiều cao, hình chóp bằng một phần ba lăng trụ."),
          ],
          R`Lăng trụ có thể tích $36$ và hình chóp có thể tích $12$.`,
          [{ expr: "(Rational(1,2)*3*4)*6", expect: "36" }, { expr: "Rational(1,3)*6*6", expect: "12" }],
        )],
        [
          luyen(R`Lăng trụ có đáy là tam giác diện tích $10$ và chiều cao $4$. Thể tích bằng bao nhiêu?`, R`Thể tích bằng $40$.`, [{ expr: "10*4", expect: "40" }], "Đáy đa giác. Lăng trụ không chia ba."),
          luyen(R`Hình chóp có cùng đáy diện tích $10$ và cùng chiều cao $4$. Thể tích bằng bao nhiêu?`, R`Thể tích bằng $\frac{40}{3}$.`, [{ expr: "Rational(1,3)*10*4", expect: "Rational(40,3)" }], "Hình chóp đáy đa giác lấy một phần ba tích đáy với chiều cao."),
          luyen(R`Hình chóp có đáy hình vuông cạnh $6$ và chiều cao $5$. Thể tích bằng bao nhiêu?`, R`Thể tích bằng $60$.`, [{ expr: "Rational(1,3)*6*6*5", expect: "60" }], "Diện tích đáy đa giác bằng $36$. Một phần ba của $36\\cdot 5$ bằng $60$."),
        ],
        { topicId: "triangle" }),
    ]),
    chuong("tk-11", "Thống kê mẫu ghép nhóm", [
      bai("tb-nhom", "Số trung bình và trung vị của mẫu ghép nhóm",
        R`Số trung bình của mẫu ghép nhóm dùng giá trị đại diện của mỗi nhóm nhân với tần số, rồi chia cho cỡ mẫu. Nhóm chứa trung vị là nhóm mà tần số tích lũy lần đầu đạt ít nhất một nửa cỡ mẫu.`,
        [vd(R`Ba nhóm có giá trị đại diện $5;\ 15;\ 25$ và tần số $2;\ 3;\ 5$. Tính số trung bình và chỉ nhóm chứa trung vị.`,
          [
            buoc(R`Số trung bình bằng $\frac{2\cdot 5+3\cdot 15+5\cdot 25}{10}=18$.`, "Cỡ mẫu là $2+3+5=10$. Mỗi giá trị đại diện được nhân với tần số của nhóm."),
            buoc(R`Một nửa cỡ mẫu là $5$. Tần số tích lũy $2$ rồi $2+3=5$, nên nhóm chứa trung vị là nhóm thứ hai.`, "Tần số tích lũy lần đầu đạt $5$ tại nhóm có giá trị đại diện $15$."),
          ],
          R`Số trung bình bằng $18$. Nhóm chứa trung vị là nhóm thứ hai.`,
          [{ expr: "Rational(2*5+3*15+5*25,10)", expect: "18" }],
        )],
        [
          luyen(R`Với cùng bảng tần số, tần số tích lũy sau hai nhóm đầu bằng bao nhiêu?`, R`Tần số tích lũy bằng $5$.`, [{ expr: "2+3", expect: "5" }], "Cộng lần lượt các tần số. Mốc này vừa bằng một nửa cỡ mẫu."),
          luyen(R`Cỡ mẫu của các tần số $2;\ 3;\ 5$ bằng bao nhiêu?`, R`Cỡ mẫu bằng $10$.`, [{ expr: "2+3+5", expect: "10" }], "Cỡ mẫu là tổng tần số, dùng làm mẫu số của số trung bình."),
          luyen(R`Giá trị đại diện $25$ đóng góp bao nhiêu vào tử của số trung bình, với tần số $5$?`, R`Đóng góp bằng $125$.`, [{ expr: "5*25", expect: "125" }], "Mỗi nhóm đóng góp tích của giá trị đại diện với tần số."),
        ],
        { topicId: "combo", figure: "bar" }),
      bai("tu-phan-vi-11", "Tứ phân vị và mốt của mẫu ghép nhóm",
        R`Nhóm chứa mốt là nhóm có tần số lớn nhất. Nhóm chứa tứ phân vị thứ nhất là nhóm mà tần số tích lũy lần đầu đạt ít nhất một phần tư cỡ mẫu. Nhóm chứa tứ phân vị thứ ba ứng với ba phần tư cỡ mẫu.`,
        [vd(R`Cỡ mẫu $10$, các tần số $2;\ 3;\ 5$. Nhóm nào chứa mốt, và tần số tích lũy nào chạm mốc một phần tư?`,
          [
            buoc(R`Tần số lớn nhất là $5$, nên nhóm thứ ba chứa mốt.`, "Mốt của mẫu ghép nhóm nằm ở nhóm có tần số cao nhất. Có đúng một nhóm đạt tần số $5$."),
            buoc(R`Một phần tư của $10$ là $2{,}5$. Tần số tích lũy nhóm đầu bằng $2$, chưa đủ, nên mốc nằm ở nhóm thứ hai.`, "Tần số tích lũy phải đạt ít nhất $2{,}5$. Nhóm đầu chỉ mới $2$."),
          ],
          R`Nhóm chứa mốt là nhóm thứ ba. Nhóm chứa tứ phân vị thứ nhất là nhóm thứ hai.`,
          [{ expr: "Max(2,3,5)", expect: "5" }],
        )],
        [
          luyen(R`Ba phần tư của cỡ mẫu $10$ bằng bao nhiêu?`, R`Mốc bằng $7{,}5$.`, [{ expr: "Rational(3,4)*10", expect: "Rational(15,2)" }], "Tứ phân vị thứ ba dùng mốc ba phần tư cỡ mẫu."),
          luyen(R`Tần số tích lũy $2+3+5$ có đạt mốc $7{,}5$ không?`, R`Có, vì tổng bằng $10$, lớn hơn $7{,}5$.`, [{ expr: "2+3+5", expect: "10" }], "Tần số tích lũy cuối cùng phải bằng cả cỡ mẫu."),
          luyen(R`Trong các tần số $4;\ 4;\ 1$, có một nhóm tần số lớn nhất duy nhất không?`, R`Không, có hai nhóm cùng tần số $4$.`, [{ expr: "Max(4,4,1)", expect: "4" }], "Khi hai nhóm cùng tần số lớn nhất, không có một nhóm chứa mốt duy nhất."),
        ],
        { topicId: "combo" }),
    ]),
    chuong("xs-11", "Xác suất", [
      bai("hop-giao", "Biến cố hợp và biến cố giao",
        R`Biến cố hợp $A\cup B$ xảy ra khi ít nhất một trong hai biến cố xảy ra. Biến cố giao $A\cap B$ xảy ra khi cả hai cùng xảy ra. Nếu $A$ và $B$ xung khắc thì giao là biến cố rỗng.`,
        [vd(R`Cho $P(A)=0{,}3$, $P(B)=0{,}4$ và $P(A\cap B)=0{,}1$. Tính $P(A\cup B)$.`,
          [
            buoc(R`Dùng $P(A\cup B)=P(A)+P(B)-P(A\cap B)$.`, "Phần giao bị tính hai lần nếu chỉ cộng hai xác suất, nên phải trừ một lần."),
            buoc(R`Kết quả bằng $0{,}3+0{,}4-0{,}1=0{,}6$.`, "Ba số đã cho đủ cho công thức. Xác suất hợp nằm trong $[0;1]$."),
          ],
          R`Xác suất hợp bằng $0{,}6$.`,
          [{ expr: "Rational(3,10)+Rational(4,10)-Rational(1,10)", expect: "Rational(3,5)" }],
        )],
        [
          luyen(R`Hai biến cố xung khắc có $P(A)=0{,}3$ và $P(B)=0{,}4$. Xác suất hợp bằng bao nhiêu?`, R`Xác suất hợp bằng $0{,}7$.`, [{ expr: "Rational(3,10)+Rational(4,10)", expect: "Rational(7,10)" }], "Giao rỗng nên không trừ phần giao. Quy tắc cộng của hai biến cố xung khắc chỉ còn phép cộng."),
          luyen(R`Cho $P(A)=0{,}2$ và $P(B)=0{,}5$, hai biến cố xung khắc. Xác suất hợp bằng bao nhiêu?`, R`Xác suất hợp bằng $0{,}7$.`, [{ expr: "Rational(2,10)+Rational(5,10)", expect: "Rational(7,10)" }], "Giao có xác suất $0$ khi hai biến cố xung khắc, nên quy tắc cộng không trừ thêm."),
          luyen(R`Cho $P(A\cup B)=0{,}6$, $P(A)=0{,}3$ và $P(B)=0{,}4$. Tính $P(A\cap B)$.`, R`Xác suất giao bằng $0{,}1$.`, [{ expr: "Rational(3,10)+Rational(4,10)-Rational(6,10)", expect: "Rational(1,10)" }], "Đảo công thức hợp để tìm giao. Kết quả không âm và không vượt quá mỗi xác suất thành phần."),
        ]),
      bai("quy-tac-cong", "Quy tắc cộng xác suất",
        R`Với hai biến cố bất kì, $P(A\cup B)=P(A)+P(B)-P(A\cap B)$. Nếu chúng xung khắc thì $P(A\cup B)=P(A)+P(B)$. Quy tắc này là công thức, không phải ước lượng.`,
        [vd(R`Một biến cố có xác suất $\frac{1}{4}$, biến cố xung khắc với nó có xác suất $\frac{1}{2}$. Xác suất hợp bằng bao nhiêu?`,
          [
            buoc(R`Hai biến cố xung khắc nên cộng trực tiếp hai xác suất.`, "Giao không đóng góp phần trừ. Quy tắc cộng rút gọn thành một tổng."),
            buoc(R`Tổng bằng $\frac{1}{4}+\frac{1}{2}=\frac{3}{4}$.`, "Quy đồng mẫu $4$. Xác suất hợp vẫn không vượt quá $1$."),
          ],
          R`Xác suất hợp bằng $\frac{3}{4}$.`,
          [{ expr: "Rational(1,4)+Rational(1,2)", expect: "Rational(3,4)" }],
        )],
        [
          luyen(R`Cộng $\frac{1}{5}$ và $\frac{2}{5}$ cho hai biến cố xung khắc.`, R`Xác suất hợp bằng $\frac{3}{5}$.`, [{ expr: "Rational(1,5)+Rational(2,5)", expect: "Rational(3,5)" }], "Cùng mẫu thì cộng tử. Hai biến cố xung khắc không bị trừ giao."),
          luyen(R`Nếu $P(A)=0{,}2$, $P(B)=0{,}5$ và $P(A\cap B)=0{,}1$, tính $P(A\cup B)$.`, R`Xác suất hợp bằng $0{,}6$.`, [{ expr: "Rational(2,10)+Rational(5,10)-Rational(1,10)", expect: "Rational(6,10)" }], "Chưa xung khắc nên phải trừ xác suất giao."),
          luyen(R`Tính $P(A)+P(\overline A)$ khi hai xác suất là $\frac{2}{5}$ và $\frac{3}{5}$.`, R`Tổng bằng $1$.`, [{ expr: "Rational(2,5)+Rational(3,5)", expect: "1" }], "Một biến cố và biến cố đối của nó xung khắc và có hợp là toàn bộ không gian mẫu."),
        ],
        { topicId: "probability" }),
      bai("doc-lap", "Biến cố độc lập và quy tắc nhân",
        R`Nếu $A$ và $B$ độc lập thì $P(A\cap B)=P(A)P(B)$. Quy tắc nhân này là điều kiện được dùng khi đề đã cho sự độc lập. Không suy độc lập chỉ từ một tích số tình cờ.`,
        [vd(R`Hai biến cố độc lập có $P(A)=\frac{1}{2}$ và $P(B)=\frac{1}{5}$. Tính $P(A\cap B)$.`,
          [
            buoc(R`Vì độc lập, giao có xác suất bằng tích hai xác suất.`, "Định nghĩa đang dùng lấy tích làm xác suất giao. Điều kiện độc lập phải có trong đề."),
            buoc(R`Tích bằng $\frac{1}{2}\cdot\frac{1}{5}=\frac{1}{10}$.`, "Nhân tử với tử và mẫu với mẫu. Kết quả là xác suất của giao."),
          ],
          R`Xác suất giao bằng $\frac{1}{10}$.`,
          [{ expr: "Rational(1,2)*Rational(1,5)", expect: "Rational(1,10)" }],
        )],
        [
          luyen(R`Hai lần rút có hoàn lại được xem là độc lập, xác suất mỗi lần được bi đỏ là $\frac{3}{5}$. Xác suất cả hai lần đều đỏ bằng bao nhiêu?`, R`Xác suất bằng $\frac{9}{25}$.`, [{ expr: "Rational(3,5)**2", expect: "Rational(9,25)" }], "Có hoàn lại và độc lập nên nhân hai xác suất. Không liệt kê lại toàn bộ không gian mẫu."),
          luyen(R`Nếu $P(A)=\frac{1}{4}$ và $A$ độc lập với chính một biến cố xác suất $\frac{1}{2}$, tích bằng bao nhiêu?`, R`Tích bằng $\frac{1}{8}$.`, [{ expr: "Rational(1,4)*Rational(1,2)", expect: "Rational(1,8)" }], "Quy tắc nhân của hai biến cố độc lập là tích hai xác suất."),
          luyen(R`Xác suất giao $\frac{1}{10}$ và $P(B)=\frac{1}{5}$. Nếu độc lập thì $P(A)$ bằng bao nhiêu?`, R`Xác suất $P(A)$ bằng $\frac{1}{2}$.`, [{ expr: "Rational(1,10)/Rational(1,5)", expect: "Rational(1,2)" }], "Từ tích đã biết, chia cho xác suất khác $0$ để tìm thừa số còn lại."),
        ],
        { topicId: "probability" }),
    ]),
  ],
};

/** Chương bổ sung xen vào cạnh chương cùng mạch. */
export const lop11: GradeBook = {
  ...lop11Base,
  chapters: lop11Base.chapters.flatMap((chapter) => {
    if (chapter.id === "khong-gian") {
      const quanHe = gop({ ...chapter, lessons: [songSongMoi, vuongGocMoi] }, null, lop11ChieuSongSong, { ...lop11TyLeKg, lessons: [...lop11TyLeKg.lessons, tySoTheTich] });
      const goc = gop(lop11GocVuongGoc, "Góc, thể tích và quan hệ vuông góc trong không gian", { ...lop11GocKhongGian, lessons: [...baiCua(lop11GocKhongGian, "the-tich-goc"), theTichMoi, vdcHinhKg11, ungDungKg11] });
      const khoangCach = { ...lop11KhoangCachKg, lessons: [...baiCua(lop11GocKhongGian, "kc-diem-mp"), ...lop11KhoangCachKg.lessons] };
      return [lop11DaiCuong, quanHe, goc, khoangCach];
    }
    if (chapter.id === "luong-giac") return [gop(chapter, null, lop11LuongGiacNC)];
    if (chapter.id === "mu-log") return [gop(chapter, null, lop11MuLogNC)];
    if (chapter.id === "day-so") return [{ ...chapter, lessons: [daySoTongQuat, ...chapter.lessons, tongCapSo] }];
    return [chapter];
  }),
};
