import type { TopicDang } from "./types.ts";

const R = String.raw;

export const integralDang: TopicDang = {
  id: "integral",
  title: "Nguyên hàm và tích phân",
  dang: [
    {
      name: "Nguyên hàm cơ bản",
      nhanDang: "Bài hỏi một hàm có đạo hàm bằng hàm đã cho, thường kèm hằng số cộng.",
      phuongPhap: R`Một nguyên hàm của $f$ trên một khoảng là hàm $F$ thỏa $F'=f$ trên khoảng đó. Nếu $F$ là một nguyên hàm thì mọi nguyên hàm có dạng $F+C$ với $C$ hằng số, và đây là điều kiện cần và đủ trên một khoảng. Phải thử lại bằng cách đạo hàm. Công thức hay dùng là $\frac{x^{n+1}}{n+1}$ khi $n\neq -1$, $\ln|x|$ cho $\frac{1}{x}$ trên khoảng không chứa $0$, và $e^x$ cho chính nó.`,
      viDu: {
        prompt: R`Tìm họ nguyên hàm của $4x^3+e^x$ trên $\mathbb{R}$.`,
        steps: [
          { claim: R`Hàm $F(x)=x^4+e^x$ có đạo hàm $4x^3+e^x$.`, why: "Đạo hàm từng số hạng trả lại đúng hàm trong đề. Đây là phép thử lại điều kiện đủ." },
          { claim: R`Mọi nguyên hàm trên $\mathbb{R}$ là $x^4+e^x+C$ với $C$ hằng số.`, why: "Hai nguyên hàm trên một khoảng khác nhau bởi một hằng số. Tập số thực là một khoảng." },
        ],
        ket: R`Họ nguyên hàm là $x^4+e^x+C$.`,
        checks: [
          { expr: "simplify(diff(x**4+exp(x), x)-(4*x**3+exp(x)))", expect: "0" },
          { expr: "simplify(diff((x**4+exp(x)+5)-(x**4+exp(x)), x))", expect: "0" },
        ],
      },
      loi: R`Quên hằng số, hoặc viết nguyên hàm của $e^x$ thành $\frac{e^x}{x}$.`,
      luyen: {
        kind: "luyen",
        prompt: R`Tính $\int_1^e \frac{1}{x}\,dx$.`,
        think: R`Nguyên hàm của $\frac{1}{x}$ trên $(0;+\infty)$ là $\ln x$. Đoạn $[1;e]$ nằm trọn trong khoảng này, nên công thức Newton–Leibniz dùng được.`,
        answer: R`Đáp số là $1$.`,
        steps: [
          { claim: R`Trên $[1;e]$, hàm $\frac{1}{x}$ liên tục và một nguyên hàm là $\ln x$.`, why: R`Đoạn này không chứa $0$, nên $\ln|x|=\ln x$ và đạo hàm của nó là $\frac{1}{x}$.` },
          { claim: R`Ta có $\ln e-\ln 1=1-0=1$.`, why: "Newton–Leibniz trừ giá trị nguyên hàm ở cận trên cho cận dưới." },
        ],
        checks: [
          { expr: "integrate(1/x, (x, 1, E))", expect: "1" },
          { expr: "simplify(diff(log(x), x)-1/x)", expect: "0" },
        ],
      },
    },
    {
      name: "Tích phân của đa thức trên một đoạn",
      nhanDang: "Đề cho đa thức và hai cận, hỏi đúng một số.",
      phuongPhap: R`Tìm một nguyên hàm $F$, rồi tính $F(b)-F(a)$. Công thức Newton–Leibniz dùng được khi $f$ liên tục trên đoạn. Đó là điều kiện đủ thường gặp ở phổ thông. Đảo cận làm đổi dấu, nên phải giữ đúng thứ tự cận.`,
      viDu: {
        prompt: R`Tính $\int_0^2 (2x+1)\,dx$.`,
        steps: [
          { claim: R`Một nguyên hàm là $F(x)=x^2+x$.`, why: "Đạo hàm của $x^2+x$ trả lại $2x+1$. Phép thử này xác nhận nguyên hàm." },
          { claim: R`Ta có $F(2)-F(0)=6-0=6$.`, why: "Newton–Leibniz. Hàm đa thức liên tục trên $[0;2]$, nên công thức áp dụng được." },
        ],
        ket: "Tích phân bằng $6$.",
        checks: [
          { expr: "integrate(2*x+1, (x, 0, 2))", expect: "6" },
          { expr: "simplify(diff(x**2+x, x)-(2*x+1))", expect: "0" },
        ],
      },
      loi: "Quên trừ giá trị ở cận dưới, hoặc lấy nguyên hàm của $2x$ thành $x^2$ nhưng bỏ nguyên hàm của $1$.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính $\int_0^1 (3x^2+2x)\,dx$.`,
        think: "Nguyên hàm của $3x^2$ là $x^3$, của $2x$ là $x^2$. Sau đó trừ theo hai cận.",
        answer: R`Đáp số là $2$.`,
        steps: [
          { claim: R`Nguyên hàm $F(x)=x^3+x^2$.`, why: "Đạo hàm từng số hạng trả lại $3x^2+2x$." },
          { claim: R`Ta có $F(1)-F(0)=2$.`, why: "Cận dưới cho $0$, nên kết quả bằng đúng $F(1)$. Đa thức liên tục trên đoạn." },
        ],
        checks: [{ expr: "integrate(3*x**2+2*x, (x, 0, 1))", expect: "2" }],
      },
    },
    {
      name: "Đổi biến",
      nhanDang: "Trong tích phân có một thừa số gần giống đạo hàm của biểu thức còn lại.",
      phuongPhap: R`Đặt $u=u(x)$ khả vi và đơn điệu trên đoạn đang xét, đổi $du=u'(x)\,dx$, rồi đổi cả hai cận theo $u$. Phép đổi là tương đương khi $u$ đơn điệu liên tục và $u'$ liên tục, vì khi đó có hàm ngược. Sau khi tính ở biến mới, nếu đề hỏi nguyên hàm thì phải trở lại biến cũ.`,
      viDu: {
        prompt: R`Tính $\int_0^1 \frac{2x}{x^2+1}\,dx$.`,
        steps: [
          { claim: R`Đặt $u=x^2+1$. Khi $x=0$ thì $u=1$, khi $x=1$ thì $u=2$, và $du=2x\,dx$.`, why: "Hàm $u$ tăng ngặt trên $[0;1]$ vì đạo hàm $2x$ không âm và chỉ bằng $0$ tại một điểm. Phép đổi cận là tương đương." },
          { claim: R`Tích phân trở thành $\int_1^2 \frac{1}{u}\,du=\ln 2-\ln 1=\ln 2$.`, why: R`Trên $[1;2]$, $u>0$ nên nguyên hàm là $\ln u$. Cận mới vẫn đúng thứ tự tăng.` },
        ],
        ket: R`Tích phân bằng $\ln 2$.`,
        checks: [
          { expr: "integrate(2*x/(x**2+1), (x, 0, 1))", expect: "log(2)" },
          { expr: "simplify(diff(log(x**2+1), x)-2*x/(x**2+1))", expect: "0" },
        ],
      },
      loi: "Đổi biến nhưng vẫn giữ cận cũ, hoặc quên nhân vi phân.",
      luyen: {
        kind: "luyen",
        prompt: R`Tìm một nguyên hàm của $2x(x^2+1)^3$.`,
        think: "Thừa số $2x$ là đạo hàm của $x^2+1$. Đặt $u=x^2+1$, tính nguyên hàm theo $u$, rồi trở lại $x$.",
        answer: R`Một nguyên hàm là $\frac{(x^2+1)^4}{4}$.`,
        steps: [
          { claim: R`Đặt $u=x^2+1$ thì $du=2x\,dx$, nên nguyên hàm là $\frac{u^4}{4}$.`, why: R`Nguyên hàm của $u^3$ là $\frac{u^4}{4}$. Bước này còn ở biến mới.` },
          { claim: R`Trở lại $x$ được $\frac{(x^2+1)^4}{4}$.`, why: "Đề hỏi nguyên hàm theo $x$. Đạo hàm của kết quả này trả lại hàm ban đầu." },
        ],
        checks: [{ expr: "simplify(diff((x**2+1)**4/4, x)-2*x*(x**2+1)**3)", expect: "0" }],
      },
    },
    {
      name: "Tích phân từng phần",
      nhanDang: "Tích của một đa thức bậc thấp với hàm mũ, lượng giác hoặc logarit.",
      phuongPhap: R`Công thức $\int u\,dv=uv-\int v\,du$ dùng khi $u'$ đơn giản hơn $u$ và $v$ tìm được. Với tích phân xác định phải gắn cận vào cả số hạng $uv$. Chọn $u$ là logarit hoặc đa thức, và $dv$ là phần còn lại, là một quy ước đủ cho các bài phổ thông này. Phải thử lại bằng cách đạo hàm vế phải nếu đề hỏi nguyên hàm.`,
      viDu: {
        prompt: R`Tính $\int_0^1 x e^x\,dx$.`,
        steps: [
          { claim: R`Đặt $u=x$, $dv=e^x\,dx$, thì $du=dx$ và $v=e^x$.`, why: "Đạo hàm của $u$ làm mất bậc đa thức, còn nguyên hàm của $e^x$ vẫn là $e^x$." },
          { claim: R`Ta có $\left[xe^x\right]_0^1-\int_0^1 e^x\,dx=e-(e-1)=1$.`, why: "Công thức từng phần trên đoạn. Giá trị $xe^x$ tại $0$ bằng $0$, và $e^x$ liên tục trên đoạn." },
        ],
        ket: "Tích phân bằng $1$.",
        checks: [{ expr: "integrate(x*exp(x), (x, 0, 1))", expect: "1" }],
      },
      loi: "Chọn $u=e^x$ làm phần lấy đạo hàm, nên bậc đa thức không giảm.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính $\int_1^e \ln x\,dx$.`,
        think: R`Đặt $u=\ln x$ để đạo hàm ra $\frac{1}{x}$. Phần $dv$ là $dx$. Nhớ gắn cận vào số hạng $x\ln x$.`,
        answer: R`Đáp số là $1$.`,
        steps: [
          { claim: R`Đặt $u=\ln x$, $dv=dx$, thì $du=\frac{1}{x}\,dx$ và $v=x$.`, why: R`Trên $[1;e]$ logarit xác định vì đối số dương. Đạo hàm của $\ln x$ là $\frac{1}{x}$.` },
          { claim: R`Ta có $\left[x\ln x\right]_1^e-\int_1^e 1\,dx=e-(e-1)=1$.`, why: R`Tại cận $1$, tích $x\ln x$ bằng $0$. Phần còn lại là độ dài đoạn.` },
        ],
        checks: [{ expr: "integrate(log(x), (x, 1, E))", expect: "1" }],
      },
    },
    {
      name: "Tích phân hàm trị tuyệt đối",
      nhanDang: "Biểu thức trong dấu trị tuyệt đối đổi dấu bên trong đoạn lấy tích phân.",
      phuongPhap: R`Tìm nghiệm của biểu thức trong dấu trị tuyệt đối. Mỗi nghiệm nằm trong khoảng mở của đoạn là một điểm phải tách. Trên từng đoạn con, bỏ trị tuyệt đối theo dấu đã xác định, rồi cộng các tích phân. Bỏ trị tuyệt đối trên cả đoạn chỉ đúng khi đã chứng minh biểu thức không đổi dấu.`,
      viDu: {
        prompt: R`Tính $\int_{-1}^{2} |x|\,dx$.`,
        steps: [
          { claim: R`Biểu thức $x$ bằng $0$ tại $x=0$, và $0$ nằm trong $(-1;2)$.`, why: "Điểm này là chỗ phải tách. Hai đầu mút không thêm một điểm tách mới." },
          { claim: R`Trên $[-1;0]$ thì $|x|=-x$, trên $[0;2]$ thì $|x|=x$.`, why: "Dấu của $x$ đã xét đủ hai phía. Đây là điều kiện đủ để bỏ trị tuyệt đối trên từng đoạn con." },
          { claim: R`Ta có $\int_{-1}^{0}(-x)\,dx+\int_0^{2}x\,dx=\frac{1}{2}+2=\frac{5}{2}$.`, why: R`Cộng hai tích phân đa thức liên tục. Nguyên hàm của $-x$ là $-\frac{x^2}{2}$, của $x$ là $\frac{x^2}{2}$.` },
        ],
        ket: R`Tích phân bằng $\frac{5}{2}$.`,
        checks: [{ expr: "integrate(Abs(x), (x, -1, 2))", expect: "Rational(5,2)" }],
      },
      loi: "Viết $|x|=x$ trên cả đoạn có chứa cả số âm.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính $\int_{-2}^{1} |x+1|\,dx$.`,
        think: "Giải $x+1=0$ được $x=-1$, nằm trong đoạn. Tách tại đó rồi xét dấu từng bên.",
        answer: R`Đáp số là $\frac{5}{2}$.`,
        steps: [
          { claim: R`Điểm $x=-1$ thuộc $(-2;1)$, nên phải tách đoạn.`, why: "Đây là nghiệm duy nhất của biểu thức trong dấu trị tuyệt đối." },
          { claim: R`Trên $[-2;-1]$ thì $|x+1|=-(x+1)$, trên $[-1;1]$ thì $|x+1|=x+1$.`, why: "Thừa số $x+1$ âm bên trái điểm $-1$ và dương bên phải." },
          { claim: R`Hai tích phân bằng $\frac{1}{2}$ và $2$, tổng bằng $\frac{5}{2}$.`, why: "Nguyên hàm của $-(x+1)$ và của $x+1$ đều là đa thức. Cộng hai kết quả đã tính theo cận." },
        ],
        checks: [{ expr: "integrate(Abs(x+1), (x, -2, 1))", expect: "Rational(5,2)" }],
      },
    },
    {
      name: "Diện tích giữa hai đồ thị",
      nhanDang: "Đề hỏi diện tích miền nằm giữa hai đường trên một đoạn.",
      phuongPhap: R`Diện tích là $\int_a^b |f-g|\,dx$. Trị tuyệt đối bắt buộc khi $f-g$ đổi dấu. Trước hết giải $f(x)=g(x)$ để tìm giao điểm. Mỗi giao điểm nằm trong khoảng mở của đoạn là một chỗ tách. Trên từng đoạn con, lấy hiệu theo đường nằm phía trên. Bỏ trị tuyệt đối trên cả đoạn chỉ là điều kiện đủ khi đã chứng minh hiệu không đổi dấu.`,
      viDu: {
        prompt: R`Tính diện tích giữa $y=x$ và $y=x^2$ trên $[0;2]$.`,
        steps: [
          { claim: R`Phương trình $x=x^2$ cho $x=0$ hoặc $x=1$. Trong $(0;2)$ điểm cần tách là $x=1$.`, why: "Giao điểm là nghiệm của hiệu bằng $0$. Điểm $0$ là đầu mút, điểm $1$ nằm trong khoảng mở." },
          { claim: R`Trên $[0;1]$, $x-x^2=x(1-x)\ge 0$. Trên $[1;2]$, $x^2-x=x(x-1)\ge 0$.`, why: "Xét dấu từng thừa số. Đường thẳng nằm trên parabol ở đoạn đầu, và parabol nằm trên đường thẳng ở đoạn sau." },
          { claim: R`Diện tích bằng $\int_0^1(x-x^2)\,dx+\int_1^2(x^2-x)\,dx=\frac{1}{6}+\frac{5}{6}=1$.`, why: "Mỗi tích phân là diện tích một mảnh. Cộng chúng vì diện tích không lấy dấu âm." },
        ],
        ket: "Diện tích bằng $1$.",
        checks: [
          { expr: "integrate(x-x**2, (x, 0, 1))+integrate(x**2-x, (x, 1, 2))", expect: "1" },
          { expr: "integrate(x-x**2, (x, 0, 2))", expect: "Rational(-2,3)" },
        ],
      },
      loi: "Lấy một hiệu trên cả đoạn khi hiệu đó đổi dấu, nên có thể ra số âm và gọi nhầm là diện tích.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính diện tích miền nằm dưới parabol $y=2x-x^2$ và trên trục hoành, trên đoạn $[0;2]$.`,
        think: R`Hàm $2x-x^2=x(2-x)$ không âm trên $[0;2]$. Diện tích bằng tích phân này, không cần tách thêm.`,
        answer: R`Đáp số là $\frac{4}{3}$.`,
        steps: [
          { claim: R`Trên $[0;2]$, hai thừa số $x$ và $2-x$ đều không âm.`, why: "Hiệu không đổi dấu, nên bỏ trị tuyệt đối trên cả đoạn là hợp lệ." },
          { claim: R`Nguyên hàm $x^2-\frac{x^3}{3}$ tại $2$ bằng $4-\frac{8}{3}=\frac{4}{3}$, tại $0$ bằng $0$.`, why: "Newton–Leibniz trên đoạn hàm đa thức liên tục." },
        ],
        checks: [{ expr: "integrate(2*x-x**2, (x, 0, 2))", expect: "Rational(4,3)" }],
      },
    },
    {
      name: "Tính chất của tích phân",
      nhanDang: "Bài tách một tích phân thành hai đoạn kề, hoặc tách một tổng ra khỏi dấu tích phân.",
      phuongPhap: R`Nếu $f$ liên tục trên đoạn chứa $a$, $b$ và $c$ thì $\int_a^c f=\int_a^b f+\int_b^c f$. Đây là cộng tính, đúng cả khi $b$ nằm giữa $a$ và $c$. Nếu $f$ và $g$ liên tục thì $\int_a^b(\alpha f+\beta g)=\alpha\int_a^b f+\beta\int_a^b g$. Hai hằng số $\alpha$, $\beta$ kéo ra được vì đạo hàm tuyến tính. Phải giữ đúng cận khi áp dụng.`,
      viDu: {
        prompt: R`Tính $\int_0^2 x\,dx$ bằng cách tách tại $1$.`,
        steps: [
          { claim: R`Hàm $x$ liên tục trên $[0;2]$, nên $\int_0^2 x\,dx=\int_0^1 x\,dx+\int_1^2 x\,dx$.`, why: "Cộng tính áp dụng được vì điểm tách $1$ nằm trên đoạn và hàm liên tục." },
          { claim: R`Nguyên hàm $\frac{x^2}{2}$ cho $\frac{1}{2}$ trên đoạn đầu và $\frac{3}{2}$ trên đoạn sau.`, why: R`Tại $1$ được $\frac{1}{2}$, tại $2$ được $2$, hiệu $2-\frac{1}{2}=\frac{3}{2}$.` },
          { claim: R`Tổng bằng $\frac{1}{2}+\frac{3}{2}=2$.`, why: "Cộng hai phần. Kết quả trùng tích phân tính thẳng từ $0$ đến $2$." },
        ],
        ket: "Tích phân bằng $2$.",
        checks: [
          { expr: "integrate(x, (x, 0, 1))+integrate(x, (x, 1, 2))", expect: "2" },
          { expr: "integrate(x, (x, 0, 2))", expect: "2" },
        ],
      },
      loi: "Tách cận nhưng quên đổi cận của từng phần, nên cộng hai lần cùng một đoạn.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính $\int_0^1(2x+3x^2)\,dx$ bằng cách tách tổng.`,
        think: R`Kéo hệ số ra khỏi từng tích phân. Tính $\int_0^1 x\,dx$ và $\int_0^1 x^2\,dx$ rồi nhân hệ số.`,
        answer: R`Đáp số là $2$.`,
        steps: [
          { claim: R`Vì $2x$ và $3x^2$ liên tục, tích phân bằng $2\int_0^1 x\,dx+3\int_0^1 x^2\,dx$.`, why: "Tính chất tuyến tính. Hệ số hằng số được đưa ra ngoài." },
          { claim: R`Hai tích phân nhỏ bằng $\frac{1}{2}$ và $\frac{1}{3}$, nên kết quả là $2\cdot\frac{1}{2}+3\cdot\frac{1}{3}=2$.`, why: "Nhân rồi cộng. Đây là cùng giá trị với cách tìm một nguyên hàm của cả tổng." },
        ],
        checks: [{ expr: "2*integrate(x, (x, 0, 1))+3*integrate(x**2, (x, 0, 1))", expect: "2" }],
      },
    },
    {
      name: "Nguyên hàm thỏa một giá trị ban đầu",
      nhanDang: "Biết đạo hàm và biết giá trị của nguyên hàm tại một điểm.",
      phuongPhap: R`Tìm họ $F(x)+C$, rồi thay điều kiện $F(x_0)+C=y_0$ để giải $C$. Điều kiện tại một điểm là cần và đủ để chọn đúng một nguyên hàm trong họ, vì trên một khoảng hai nguyên hàm chỉ khác một hằng số. Sau khi tìm $C$ phải thử lại cả đạo hàm lẫn giá trị tại $x_0$.`,
      viDu: {
        prompt: R`Tìm $F$ sao cho $F'(x)=2x$ và $F(1)=5$.`,
        steps: [
          { claim: R`Một họ nguyên hàm là $x^2+C$.`, why: "Đạo hàm của $x^2$ bằng $2x$. Hằng số $C$ chưa bị điều kiện ban đầu ràng buộc." },
          { claim: R`Điều kiện $F(1)=5$ cho $1+C=5$, nên $C=4$.`, why: "Thay đúng điểm $x_0=1$. Phương trình này xác định duy nhất $C$." },
          { claim: R`Vậy $F(x)=x^2+4$. Đạo hàm vẫn là $2x$ và $F(1)=5$.`, why: "Thử lại cả hai điều kiện. Hằng số không làm đổi đạo hàm." },
        ],
        ket: R`Hàm cần tìm là $F(x)=x^2+4$.`,
        checks: [
          { expr: "diff(x**2+4, x)", expect: "2*x" },
          { expr: "(1**2+4)", expect: "5" },
        ],
      },
      loi: "Lấy một nguyên hàm bất kỳ rồi bỏ qua giá trị $F(x_0)$.",
      luyen: {
        kind: "luyen",
        prompt: R`Tìm $F$ sao cho $F'(x)=3x^2$ và $F(0)=1$.`,
        think: "Họ nguyên hàm là $x^3+C$. Thay $x=0$ để tìm $C$, rồi thử lại đạo hàm.",
        answer: R`Đáp số là $F(x)=x^3+1$.`,
        steps: [
          { claim: R`Họ nguyên hàm là $x^3+C$, và $F(0)=C=1$.`, why: "Tại $0$, lũy thừa bậc ba bằng $0$, nên hằng số chính là giá trị đã cho." },
          { claim: R`Hàm $x^3+1$ có đạo hàm $3x^2$ và nhận giá trị $1$ tại $0$.`, why: "Thử lại đủ hai điều kiện của đề." },
        ],
        checks: [
          { expr: "diff(x**3+1, x)", expect: "3*x**2" },
          { expr: "(0**3+1)", expect: "1" },
        ],
      },
    },
    {
      name: "Thể tích vật thể tròn xoay",
      nhanDang: "Một miền phẳng quay quanh trục hoành, hỏi thể tích khối tạo thành.",
      phuongPhap: R`Khi miền dưới $y=R(x)\ge 0$ trên $[a;b]$ quay quanh trục hoành, thể tích là $\pi\int_a^b \bigl(R(x)\bigr)^2\,dx$. Điều kiện đủ để dùng công thức là $R$ liên tục trên đoạn. Bình phương bán kính phải đứng trong tích phân. Quên bình phương, hoặc quên hệ số $\pi$, cho một đại lượng khác thể tích.`,
      viDu: {
        prompt: R`Miền dưới $y=x$ trên $[0;1]$ quay quanh trục hoành. Thể tích khối bằng bao nhiêu?`,
        steps: [
          { claim: R`Hàm $y=x$ liên tục và không âm trên $[0;1]$.`, why: "Điều kiện đủ của công thức đĩa tròn được thỏa. Bán kính thiết diện tại hoành độ $x$ bằng $x$." },
          { claim: R`Thể tích là $\pi\int_0^1 x^2\,dx=\pi\left[\frac{x^3}{3}\right]_0^1=\frac{\pi}{3}$.`, why: R`Bình phương bán kính là $x^2$. Nguyên hàm của $x^2$ là $\frac{x^3}{3}$.` },
        ],
        ket: R`Thể tích bằng $\frac{\pi}{3}$.`,
        checks: [{ expr: "pi*integrate(x**2, (x, 0, 1))", expect: "pi/3" }],
      },
      loi: "Tích phân chính hàm $y$ mà không bình phương bán kính.",
      luyen: {
        kind: "luyen",
        prompt: R`Miền dưới $y=\sqrt{x}$ trên $[0;1]$ quay quanh trục hoành. Thể tích bằng bao nhiêu?`,
        think: R`Bán kính là $\sqrt{x}$, nên trong tích phân là chính $x$. Nhân với $\pi$ sau khi tính tích phân.`,
        answer: R`Đáp số là $\frac{\pi}{2}$.`,
        steps: [
          { claim: R`Trên $[0;1]$, $\sqrt{x}$ liên tục và không âm, bình phương bằng $x$.`, why: "Căn xác định trên đoạn này. Bình phương triệt căn." },
          { claim: R`Thể tích là $\pi\int_0^1 x\,dx=\pi\cdot\frac{1}{2}=\frac{\pi}{2}$.`, why: R`Nguyên hàm của $x$ là $\frac{x^2}{2}$, hiệu hai cận bằng $\frac{1}{2}$.` },
        ],
        checks: [{ expr: "pi*integrate(x, (x, 0, 1))", expect: "pi/2" }],
      },
    },
    {
      name: "Diện tích hình tròn bằng tích phân",
      nhanDang: R`Đề hỏi vì sao diện tích hình tròn bằng $\pi r^2$, hoặc đòi tính diện tích một phần hình tròn hay elip bằng tích phân.`,
      phuongPhap: R`Đặt tâm tại gốc tọa độ. Lát dọc tại hoành độ $x$ có độ dài $2\sqrt{r^2-x^2}$, nên diện tích là $S=\int_{-r}^{r}2\sqrt{r^2-x^2}\,\mathrm{d}x$. Đổi biến $x=r\sin t$ với $t\in\left[-\frac{\pi}{2};\frac{\pi}{2}\right]$ thì $\sqrt{r^2-x^2}=r\cos t\ge 0$ và $\mathrm{d}x=r\cos t\,\mathrm{d}t$. Hạ bậc $\cos^2 t=\frac{1+\cos 2t}{2}$ để tính.`,
      viDu: {
        prompt: R`Chứng minh diện tích hình tròn bán kính $r$ bằng $\pi r^2$.`,
        steps: [
          { claim: R`Ta có $S=\int_{-r}^{r}2\sqrt{r^2-x^2}\,\mathrm{d}x$, vì đường tròn là $y=\pm\sqrt{r^2-x^2}$.`, why: "Diện tích giữa hai đồ thị bằng tích phân của hiệu hàm trên trừ hàm dưới." },
          { claim: R`Đặt $x=r\sin t$ được $S=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}2r^2\cos^2 t\,\mathrm{d}t=r^2\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}(1+\cos 2t)\,\mathrm{d}t$.`, why: "Trên đoạn này cos không âm, nên căn bằng $r\\cos t$ mà không cần trị tuyệt đối." },
          { claim: R`Tích phân bằng $r^2\left[t+\frac{\sin 2t}{2}\right]_{-\frac{\pi}{2}}^{\frac{\pi}{2}}=\pi r^2$.`, why: "Phần chứa $\\sin 2t$ bằng không tại cả hai cận, chỉ còn độ dài đoạn $\\pi$." },
        ],
        ket: R`Diện tích hình tròn bán kính $r$ bằng $\pi r^2$.`,
        checks: [{ expr: "integrate(2*sqrt(4-x**2), (x, -2, 2))", expect: "4*pi" }],
      },
      loi: R`Viết $\sqrt{r^2-r^2\sin^2 t}=r\sin t$, hoặc quên đổi cận khi đổi biến.`,
      ungDung: "Cùng cách lát cắt đó tính được diện tích mặt cắt ống nước, tiết diện dây cáp hay diện tích một cánh đồng hình elip.",
      kyNang: "Biến một công thức học thuộc thành một kết quả tự chứng minh được bằng tích phân.",
      luyen: {
        kind: "luyen",
        prompt: R`Tính diện tích elip $\frac{x^2}{a^2}+\frac{y^2}{b^2}\le 1$ với $a,b>0$.`,
        think: R`Lát dọc dài $\frac{2b}{a}\sqrt{a^2-x^2}$, gấp $\frac{b}{a}$ lần lát của hình tròn bán kính $a$.`,
        answer: R`Diện tích elip là $\pi ab$.`,
        steps: [
          { claim: R`Ta có $S=\frac{b}{a}\int_{-a}^{a}2\sqrt{a^2-x^2}\,\mathrm{d}x$.`, why: "Giải ra $y=\\pm\\frac{b}{a}\\sqrt{a^2-x^2}$ từ phương trình elip." },
          { claim: R`Tích phân là diện tích hình tròn bán kính $a$, nên $S=\frac{b}{a}\cdot\pi a^2=\pi ab$.`, why: "Dùng lại kết quả của ví dụ thay vì tính lại từ đầu." },
        ],
        checks: [{ expr: "Rational(3,2)*integrate(2*sqrt(4-x**2), (x, -2, 2))", expect: "pi*2*3" }],
      },
    },
    {
      name: "Thể tích hình trụ bằng tích phân: lát cắt ngang và lát hình quạt",
      nhanDang: "Đề hỏi thể tích hình trụ, hay một phần hình trụ, và muốn thấy công thức đến từ đâu.",
      phuongPhap: R`Thể tích bằng tích phân của diện tích lát cắt: $V=\int_a^b S(z)\,\mathrm{d}z$. Cắt ngang hình trụ, mọi lát là hình tròn $S(z)=\pi r^2$, nên $V=\int_0^h\pi r^2\,\mathrm{d}z=\pi r^2h$. Cắt theo hình quạt như cắt bánh, lát có góc $\mathrm{d}\theta$ là một lăng trụ gần đúng, đáy diện tích $\frac{1}{2}r^2\,\mathrm{d}\theta$, nên $V=\int_0^{2\pi}\frac{1}{2}r^2h\,\mathrm{d}\theta=\pi r^2h$. Hai cách cho cùng một kết quả.`,
      viDu: {
        prompt: R`Tính thể tích hình trụ bán kính $2$, cao $3$ theo hai cách lát cắt.`,
        steps: [
          { claim: R`Cắt ngang: $V=\int_0^3\pi\cdot 2^2\,\mathrm{d}z=12\pi$.`, why: "Mọi lát ngang đều là hình tròn bán kính hai, diện tích không đổi theo độ cao." },
          { claim: R`Cắt hình quạt: $V=\int_0^{2\pi}\frac{1}{2}\cdot 2^2\cdot 3\,\mathrm{d}\theta=12\pi$.`, why: "Mỗi lát hình quạt góc dθ có thể tích bằng diện tích hình quạt nhân chiều cao." },
        ],
        ket: R`Thể tích bằng $12\pi$ theo cả hai cách.`,
        checks: [{ expr: "integrate(pi*2**2, (z, 0, 3))", expect: "12*pi" }, { expr: "integrate(Rational(1,2)*2**2*3, (theta, 0, 2*pi))", expect: "12*pi" }],
      },
      loi: "Nhân với chu vi thay vì diện tích đáy, hoặc quên thừa số một phần hai trong diện tích hình quạt.",
      ungDung: "Tính dung tích bể nước, lon nước, ống dẫn, và lượng bánh trong một lát cắt hình quạt.",
      kyNang: "Thấy cùng một vật có thể cắt theo nhiều cách, và chọn cách cho lát có diện tích dễ tính.",
      luyen: {
        kind: "luyen",
        prompt: R`Số liệu giả định. Một khúc bánh hình quạt cắt từ bánh hình trụ bán kính $10$ cm, cao $6$ cm, với góc ở tâm $60^\circ$. Tính thể tích khúc bánh.`,
        think: R`Lấy tích phân theo góc từ $0$ tới $\frac{\pi}{3}$ của $\frac{1}{2}r^2h$.`,
        answer: R`Thể tích là $100\pi$ cm khối, khoảng $314$ cm khối.`,
        steps: [
          { claim: R`Ta có $V=\int_0^{\frac{\pi}{3}}\frac{1}{2}\cdot 10^2\cdot 6\,\mathrm{d}\theta=300\cdot\frac{\pi}{3}$.`, why: "Góc $60^\\circ$ bằng $\\frac{\\pi}{3}$ radian, và lát có diện tích đáy không đổi theo góc." },
          { claim: R`Vậy $V=100\pi$ cm khối, đúng bằng một phần sáu cả bánh.`, why: "Góc sáu mươi độ là một phần sáu vòng tròn, khớp với tỉ lệ thể tích." },
        ],
        checks: [{ expr: "integrate(Rational(1,2)*10**2*6, (theta, 0, pi/3))", expect: "pi*10**2*6/6" }],
      },
    },
    {
      name: "Thể tích hình cầu bằng tích phân",
      nhanDang: R`Đề hỏi vì sao thể tích hình cầu bằng $\frac{4}{3}\pi r^3$, hoặc hỏi thể tích một chỏm cầu.`,
      phuongPhap: R`Cắt hình cầu tâm $O$ bán kính $r$ bằng các mặt phẳng vuông góc với một trục. Lát ở cao độ $z$ là hình tròn bán kính $\sqrt{r^2-z^2}$, theo định lí Pythagore, nên diện tích là $S(z)=\pi(r^2-z^2)$. Thể tích là $V=\int_{-r}^{r}\pi(r^2-z^2)\,\mathrm{d}z$. Với chỏm cầu, chỉ đổi cận dưới.`,
      viDu: {
        prompt: R`Chứng minh thể tích hình cầu bán kính $r$ bằng $\frac{4}{3}\pi r^3$.`,
        steps: [
          { claim: R`Lát ở cao độ $z$ có bán kính $\sqrt{r^2-z^2}$ và diện tích $\pi(r^2-z^2)$.`, why: "Tam giác vuông có cạnh huyền r, một cạnh góc vuông là z, cạnh còn lại là bán kính lát." },
          { claim: R`Vậy $V=\int_{-r}^{r}\pi(r^2-z^2)\,\mathrm{d}z=\pi\left[r^2z-\frac{z^3}{3}\right]_{-r}^{r}=\pi\left(2r^3-\frac{2r^3}{3}\right)$.`, why: "Nguyên hàm của đa thức, rồi lấy hiệu tại hai cận đối nhau." },
          { claim: R`Rút gọn được $V=\frac{4}{3}\pi r^3$.`, why: "Hai phần ba của $2r^3$ trừ ra khỏi $2r^3$ còn bốn phần ba của $r^3$." },
        ],
        ket: R`Thể tích hình cầu bán kính $r$ bằng $\frac{4}{3}\pi r^3$.`,
        checks: [{ expr: "integrate(pi*(r**2-z**2), (z, -r, r))", expect: "Rational(4,3)*pi*r**3" }],
      },
      loi: R`Lấy diện tích lát là $\pi r^2$ ở mọi độ cao, tức coi hình cầu như hình trụ.`,
      ungDung: "Tính lượng không khí trong quả bóng, khối lượng một viên bi thép, hay lượng nước trong một bồn cầu chứa đầy một phần.",
      kyNang: "Viết diện tích lát cắt theo vị trí, bước then chốt của mọi bài thể tích bằng tích phân.",
      luyen: {
        kind: "luyen",
        prompt: R`Một bồn hình cầu bán kính $3$ m chứa nước sâu $2$ m tính từ đáy. Tính thể tích nước.`,
        think: R`Đặt tâm tại gốc, đáy ở $z=-3$, mặt nước ở $z=-1$. Lấy tích phân của $\pi(9-z^2)$ từ $-3$ tới $-1$.`,
        answer: R`Thể tích nước là $\frac{28\pi}{3}$ mét khối, khoảng $29{,}3$ mét khối.`,
        steps: [
          { claim: R`Ta có $V=\int_{-3}^{-1}\pi(9-z^2)\,\mathrm{d}z=\pi\left[9z-\frac{z^3}{3}\right]_{-3}^{-1}$.`, why: "Chỉ lấy các lát nằm dưới mặt nước, nên cận trên là cao độ mặt nước." },
          { claim: R`Tính được $\pi\left(\left(-9+\frac{1}{3}\right)-(-27+9)\right)=\frac{28\pi}{3}$ mét khối.`, why: "Thay hai cận và lấy hiệu, kết quả nhỏ hơn nửa thể tích bồn vì nước chưa tới tâm." },
        ],
        checks: [{ expr: "integrate(pi*(9-z**2), (z, -3, -1))", expect: "28*pi/3" }],
      },
    },
  ],
  sangTao: [
    {
      kind: "thuc-te",
      sao: 2,
      prompt: R`Số liệu giả định. Vận tốc một xe là $v(t)=6t$ mét mỗi giây trên $[0;3]$, với $t$ tính bằng giây. Quãng đường đi được bằng bao nhiêu?`,
      think: "Quãng đường theo một chiều là tích phân vận tốc. Phải xét dấu vận tốc trước khi bỏ trị tuyệt đối.",
      answer: "Đáp số là $27$ mét; trong $3$ giây xe đi về phía dương được $27$ mét.",
      steps: [
        { claim: R`Trên $[0;3]$, $v(t)=6t\ge 0$.`, why: "Vận tốc không âm, nên quãng đường bằng đúng tích phân vận tốc, không cần trị tuyệt đối." },
        { claim: R`Ta có $\int_0^3 6t\,dt=3t^2$ từ $0$ đến $3$ bằng $27$.`, why: "Nguyên hàm của $6t$ là $3t^2$. Đơn vị của kết quả là mét." },
      ],
      checks: [{ expr: "integrate(6*t, (t, 0, 3))", expect: "27" }],
    },
    {
      kind: "thuc-te",
      sao: 3,
      prompt: R`Số liệu giả định. Một mảnh vườn có biên trên là $y=4-x^2$ mét và biên dưới là trục hoành, từ $x=-2$ đến $x=2$, với $x$ tính bằng mét. Diện tích bằng bao nhiêu?`,
      think: "Parabol cắt trục hoành tại hai đầu đoạn. Phải chứng minh hàm không âm ở giữa rồi mới lấy tích phân.",
      answer: R`Đáp số là $\frac{32}{3}$ mét vuông; đó là diện tích mảnh vườn nằm trên trục hoành.`,
      steps: [
        { claim: R`Trên $[-2;2]$, $4-x^2\ge 0$.`, why: R`Hai nghiệm là $\pm 2$ và hệ số của $x^2$ âm, nên trong khoảng giữa hàm không âm.` },
        { claim: R`Ta có $\int_{-2}^{2}(4-x^2)\,dx=\frac{32}{3}$.`, why: "Hàm chẵn và liên tục. Diện tích mang đơn vị mét vuông." },
      ],
      checks: [{ expr: "integrate(4-x**2, (x, -2, 2))", expect: "Rational(32,3)" }],
    },
    {
      kind: "thuc-te",
      sao: 2,
      prompt: R`Số liệu giả định. Nước chảy vào bể với lưu lượng $r(t)=4-t$ lít mỗi phút, $t$ tính bằng phút trên đoạn $[0;4]$. Thể tích nước vào bể bằng bao nhiêu?`,
      think: "Lưu lượng giảm theo thời gian. Phải xét dấu trên cả đoạn trước khi lấy tích phân, vì thể tích chỉ cộng phần chảy vào.",
      answer: "Đáp số là $8$ lít; lưu lượng giảm từ $4$ lít mỗi phút xuống $0$, và bể nhận thêm $8$ lít.",
      steps: [
        { claim: R`Trên $[0;4]$, $r(t)=4-t\ge 0$, và bằng $0$ chỉ tại $t=4$.`, why: "Lưu lượng không đổi chiều. Thể tích bằng tích phân của $r$, không cần trị tuyệt đối." },
        { claim: R`Một nguyên hàm là $4t-\frac{t^2}{2}$. Tại $4$ được $16-8=8$, tại $0$ được $0$.`, why: "Newton–Leibniz. Đơn vị của tích phân là lít." },
      ],
      checks: [{ expr: "integrate(4-t, (t, 0, 4))", expect: "8" }],
    },
    {
      kind: "thuc-te",
      sao: 3,
      prompt: R`Số liệu giả định. Quay tam giác dưới đường $y=x$ mét, từ $x=0$ đến $x=1$, quanh trục hoành. Khối tạo thành là một khối nón bán kính $1$ mét và chiều cao $1$ mét. Thể tích bằng bao nhiêu?`,
      think: R`Bán kính thiết diện bằng $x$. Thể tích đĩa tròn lấy bình phương bán kính rồi nhân $\pi$. Một mét khối bằng $1000$ lít.`,
      answer: R`Đáp số là $\frac{\pi}{3}$ mét khối, khoảng $1047$ lít; đó là thể tích khối nón này.`,
      steps: [
        { claim: R`Hàm $y=x$ liên tục và không âm trên $[0;1]$.`, why: "Điều kiện đủ của công thức thể tích tròn xoay được thỏa." },
        { claim: R`Thể tích là $\pi\int_0^1 x^2\,dx=\frac{\pi}{3}$ mét khối.`, why: "Bình phương bán kính là $x^2$. Đây là công thức thể tích khối nón bán kính $1$ và chiều cao $1$." },
        { claim: R`Đổi đơn vị, $\frac{1000\pi}{3}$ lít làm tròn gần nhất thành $1047$ lít.`, why: "Một mét khối bằng $1000$ lít. Phần lẻ của thương này nhỏ hơn một nửa, nên làm tròn xuống $1047$." },
      ],
      checks: [{ expr: "pi*integrate(x**2, (x, 0, 1))", expect: "pi/3" }],
    },
    {
      kind: "mo",
      sao: 3,
      prompt: "Hãy nêu hai nguyên hàm khác nhau của $2x$ trên tập số thực, rồi chứng minh hiệu của chúng là một hằng số. Có nhiều cặp đúng.",
      think: "Mỗi nguyên hàm là $x^2$ cộng một hằng số tùy chọn. Hiệu hai lựa chọn phải có đạo hàm bằng $0$.",
      answer: R`Một cặp là $x^2$ và $x^2+5$. Hiệu bằng $5$, là hằng số.`,
      steps: [
        { claim: R`Đạo hàm của $x^2$ và của $x^2+5$ đều bằng $2x$.`, why: "Cả hai đều là nguyên hàm. Hằng số $5$ biến mất khi đạo hàm." },
        { claim: R`Hiệu $(x^2+5)-x^2$ bằng $5$ với mọi $x$.`, why: "Trên một khoảng, hai nguyên hàm khác nhau đúng bởi một hằng số. Phép trừ xác nhận hằng số này." },
      ],
      checks: [
        { expr: "simplify(diff(x**2+5, x)-diff(x**2, x))", expect: "0" },
        { expr: "(x**2+5)-x**2", expect: "5" },
      ],
    },
    {
      kind: "phan-bien",
      sao: 4,
      prompt: R`Bạn A nói diện tích giữa $y=2x$ và $y=x^2$ trên $[0;3]$ bằng $\int_0^3(2x-x^2)\,dx=0$. Hãy phản biện.`,
      think: "Diện tích không âm. Hãy xét dấu của $2x-x^2$ trên đoạn. Nếu hiệu đổi dấu thì tích phân có dấu chưa phải diện tích.",
      answer: R`Lập luận chưa đúng. Hiệu đổi dấu tại $x=2$, tích phân có dấu bằng $0$, còn diện tích bằng $\frac{8}{3}$.`,
      steps: [
        { claim: R`Giao điểm trong $(0;3)$ là $x=2$, và trên $(2;3)$ thì $2x-x^2<0$.`, why: "Bạn A lấy một hiệu trên cả đoạn trong khi hiệu đổi dấu. Điều kiện để bỏ trị tuyệt đối chưa được thỏa." },
        { claim: R`Tích phân có dấu bằng $0$, trong khi diện tích của hai mảnh là $\frac{4}{3}+\frac{4}{3}=\frac{8}{3}$.`, why: "Số $0$ là phần bù của hai mảnh trái dấu, không phải diện tích." },
      ],
      checks: [
        { expr: "integrate(2*x-x**2, (x, 0, 3))", expect: "0" },
        { expr: "integrate(2*x-x**2, (x, 0, 2))+integrate(x**2-2*x, (x, 2, 3))", expect: "Rational(8,3)" },
      ],
    },
    {
      kind: "doc",
      sao: 3,
      prompt: R`Bảng dấu của $2x-x^2$ trên $[0;3]$ ghi không âm trên $[0;2]$ và không dương trên $[2;3]$. Biết mỗi mảnh $\int_0^2(2x-x^2)\,dx$ và $\int_2^3(x^2-2x)\,dx$ đều bằng $\frac{4}{3}$. Hãy đọc diện tích giữa $y=2x$ và $y=x^2$, cùng với tích phân có dấu.`,
      think: "Diện tích cộng hai mảnh dương. Tích phân có dấu lấy hiệu theo đúng dấu đã ghi trên bảng.",
      answer: R`Diện tích bằng $\frac{8}{3}$. Tích phân có dấu bằng $\frac{4}{3}-\frac{4}{3}=0$.`,
      steps: [
        { claim: R`Hai mảnh diện tích đều bằng $\frac{4}{3}$, tổng bằng $\frac{8}{3}$.`, why: "Bảng dấu cho biết $y=2x$ nằm trên ở đoạn đầu và $y=x^2$ nằm trên ở đoạn sau. Diện tích cộng các phần dương." },
        { claim: R`Tích phân có dấu của $2x-x^2$ bằng $\frac{4}{3}$ cộng với $-\frac{4}{3}$.`, why: "Trên đoạn sau, $2x-x^2$ âm. Đổi dấu mảnh thứ hai thì được tích phân có dấu." },
      ],
      checks: [
        { expr: "Rational(4,3)+Rational(4,3)", expect: "Rational(8,3)" },
        { expr: "Rational(4,3)-Rational(4,3)", expect: "0" },
      ],
    },
    {
      kind: "uoc-luong",
      sao: 3,
      prompt: R`Trên $[0;1]$, có $x^3\le x^2\le x$. Dùng hai tích phân đã biết để ước lượng $\int_0^1 x^2\,dx$.`,
      think: "Tích phân bảo toàn thứ tự của hàm không âm. Cận dưới là tích phân của $x^3$, cận trên là tích phân của $x$.",
      answer: R`Ước lượng là đoạn $\left[\frac{1}{4};\frac{1}{2}\right]$. Giá trị đúng bằng $\frac{1}{3}$.`,
      steps: [
        { claim: R`Vì $x^3\le x^2\le x$ trên $[0;1]$, ta có $\int_0^1 x^3\,dx\le \int_0^1 x^2\,dx\le \int_0^1 x\,dx$.`, why: "Cả ba hàm liên tục. Tích phân trên một đoạn bảo toàn bất đẳng thức." },
        { claim: R`Hai đầu là $\frac{1}{4}$ và $\frac{1}{2}$.`, why: R`Nguyên hàm của $x^3$ là $\frac{x^4}{4}$, của $x$ là $\frac{x^2}{2}$, tính từ $0$ đến $1$.` },
        { claim: R`Giá trị đúng là $\frac{1}{3}$, nằm trong đoạn ước lượng.`, why: "Tính trực tiếp để kiểm lại khoảng vừa tìm." },
      ],
      checks: [
        { expr: "integrate(x**3, (x, 0, 1))", expect: "Rational(1,4)" },
        { expr: "integrate(x, (x, 0, 1))", expect: "Rational(1,2)" },
        { expr: "integrate(x**2, (x, 0, 1))", expect: "Rational(1,3)" },
      ],
    },
    {
      kind: "tu-ra-de",
      sao: 4,
      prompt: R`Bài xuất phát: diện tích giữa $y=x$ và $y=x^2$ trên $[0;1]$ bằng $\frac{1}{6}$, vì hiệu không đổi dấu. Hãy đổi giả thiết sang cặp $y=2x$ và $y=x^2$ trên $[0;3]$, dự đoán chỗ phải tách, rồi tính diện tích.`,
      think: "Dự đoán giao điểm trong khoảng mở trước khi tính. Với cặp mới, nghiệm dương của $x^2=2x$ là $x=2$, nằm trong $(0;3)$.",
      answer: R`Đề mới dùng $y=2x$ và $y=x^2$ trên $[0;3]$. Dự đoán phải tách tại $x=2$, và diện tích bằng $\frac{8}{3}$.`,
      steps: [
        { claim: R`Đổi cả hai đường và đoạn. Giao điểm trong $(0;3)$ là $x=2$, nên dự đoán phải tách.`, why: "Đề cũ không có giao điểm trong khoảng mở. Đề mới có, nên cách tính một hiệu trên cả đoạn không còn đủ." },
        { claim: R`Trên $[0;2]$ đường thẳng ở trên, trên $[2;3]$ parabol ở trên.`, why: "Xét dấu $x(2-x)$. Dự đoán được kiểm lại bằng dấu." },
        { claim: R`Diện tích bằng $\frac{4}{3}+\frac{4}{3}=\frac{8}{3}$.`, why: "Cộng hai mảnh sau khi đã biết đường nào nằm trên." },
      ],
      checks: [
        { expr: "integrate(2*x-x**2, (x, 0, 2))", expect: "Rational(4,3)" },
        { expr: "integrate(2*x-x**2, (x, 0, 2))+integrate(x**2-2*x, (x, 2, 3))", expect: "Rational(8,3)" },
      ],
    },
  ],
};
