import type { TopicDang } from "./types.ts";

const R = String.raw;

export const calculusAdvancedDang: TopicDang = {
  id: "calculus-advanced",
  title: "Giải tích nâng cao",
  dang: [
    {
      name: "Tính tổng chuỗi hình học",
      nhanDang: "Dạng bài cho chuỗi hình học hội tụ và yêu cầu tổng.",
      phuongPhap: "Nhận dạng công bội $r$, kiểm tra $|r|<1$, rồi dùng $S=\\frac{1}{1-r}$ cho chuỗi bắt đầu từ $n=0$.",
      viDu: {
        prompt: R`Tính tổng $\sum_{n=0}^{\infty}\left(\frac{1}{3}\right)^n$.`,
        steps: [
          { claim: R`Đây là chuỗi hình học với $r=\frac{1}{3}$.`, why: R`Mỗi số hạng bằng số hạng trước nhân với $\frac{1}{3}$ và $|r|<1$.` },
          { claim: R`Tổng bằng $\frac{3}{2}$.`, why: R`Áp dụng công thức $S=\frac{1}{1-r}=\frac{1}{1-1/3}=\frac{3}{2}$.` },
        ],
        ket: R`Tổng chuỗi bằng $\frac{3}{2}$.`,
        check: { expr: "1/(1-Rational(1,3))", expect: "Rational(3,2)" },
      },
      loi: R`Dùng công thức hình học khi $|r|\ge1$ sẽ cho kết luận sai.`,
      luyen: {
        prompt: R`Tính tổng $\sum_{n=0}^{\infty}\left(\frac{1}{2}\right)^n$.`,
        think: R`Công bội là $1/2$, nhỏ hơn $1$ về giá trị tuyệt đối.`,
        answer: R`Tổng chuỗi bằng $2$.`,
        steps: [
          { claim: R`Công bội là $r=\frac{1}{2}$.`, why: R`Tỉ số giữa hai số hạng liên tiếp luôn bằng $\frac{1}{2}$.` },
          { claim: R`Tổng bằng $2$.`, why: R`Áp dụng $S=\frac{1}{1-1/2}=2$.` },
        ],
        check: { expr: "1/(1-Rational(1,2))", expect: "2" },
        kind: "luyen",
      },
    },
    {
      name: "Tính đạo hàm riêng",
      nhanDang: "Dạng bài cho hàm hai biến và yêu cầu đạo hàm riêng theo một biến.",
      phuongPhap: "Khi đạo hàm theo $x$, coi $y$ là hằng; khi đạo hàm theo $y$, coi $x$ là hằng.",
      viDu: {
        prompt: R`Cho $f(x,y)=x^2y+3y^2$. Tính $\frac{\partial f}{\partial x}$ tại $(1,2)$.`,
        steps: [
          { claim: R`Ta có $\frac{\partial f}{\partial x}=2xy$.`, why: R`Đạo hàm theo $x$ cho $2xy$, còn $3y^2$ là hằng theo $x$ nên đạo hàm bằng $0$.` },
          { claim: R`Tại $(1,2)$ giá trị là $4$.`, why: R`Thay $x=1,y=2$ vào $2xy$ được $4$.` },
        ],
        ket: R`Giá trị $\frac{\partial f}{\partial x}(1,2)$ bằng $4$.`,
        check: { expr: "2*1*2", expect: "4" },
      },
      loi: R`Quên coi biến còn lại là hằng khi lấy đạo hàm riêng.`,
      luyen: {
        prompt: R`Cho $f(x,y)=x^2+xy$. Tính $\frac{\partial f}{\partial y}$ tại $(3,1)$.`,
        think: R`Đạo hàm theo $y$ thì $x^2$ là hằng.`,
        answer: R`Giá trị bằng $3$.`,
        steps: [
          { claim: R`Ta có $\frac{\partial f}{\partial y}=x$.`, why: R`Đạo hàm theo $y$ của $x^2$ bằng $0$ và của $xy$ bằng $x$.` },
          { claim: R`Tại $(3,1)$ giá trị là $3$.`, why: R`Thay $x=3$ vào $x$ được $3$.` },
        ],
        check: { expr: "3", expect: "3" },
        kind: "luyen",
      },
    },
    {
      name: "Tính tích phân kép trên hình chữ nhật",
      nhanDang: "Dạng bài cho tích phân lặp trên miền chữ nhật với cận hằng.",
      phuongPhap: "Tính tích phân trong trước, rồi tích phân kết quả theo biến ngoài.",
      viDu: {
        prompt: R`Tính $I=\int_0^1\int_0^2 1\,dy\,dx$.`,
        steps: [
          { claim: R`Tích phân trong bằng $2$.`, why: R`Tích phân $\int_0^2 1\,dy$ cho độ dài đoạn $[0,2]$ là $2$.` },
          { claim: R`Tích phân ngoài bằng $2$.`, why: R`Tính $\int_0^1 2\,dx$ được $2$.` },
        ],
        ket: R`Giá trị tích phân kép là $2$.`,
        check: { expr: "integrate(integrate(1,(y,0,2)),(x,0,1))", expect: "2" },
      },
      loi: R`Đổi thứ tự biến nhưng giữ nguyên cận cũ có thể làm sai miền tích phân.`,
      luyen: {
        prompt: R`Tính $J=\int_0^1\int_0^1 (x+y)\,dx\,dy$.`,
        think: R`Tích phân theo $x$ trước, coi $y$ là hằng.`,
        answer: R`Giá trị bằng $1$.`,
        steps: [
          { claim: R`Tích phân trong bằng $\frac{1}{2}+y$.`, why: R`Ta có $\int_0^1 x\,dx=\frac{1}{2}$ và $\int_0^1 y\,dx=y$.` },
          { claim: R`Tích phân ngoài bằng $1$.`, why: R`Tính $\int_0^1 (\frac{1}{2}+y)\,dy=\frac{1}{2}+\frac{1}{2}=1$.` },
        ],
        check: { expr: "integrate(integrate(x+y,(x,0,1)),(y,0,1))", expect: "1" },
        kind: "luyen",
      },
    },
    {
      name: "Khai triển Taylor và xấp xỉ",
      nhanDang: R`Đề yêu cầu xấp xỉ một hàm quanh một điểm bằng đa thức, tính gần đúng một giá trị như $\ln 1{,}1$ hay $\sin 0{,}2$, hoặc tìm giới hạn bằng khai triển.`,
      phuongPhap: R`Quanh $x=0$: $f(x)\approx f(0)+f'(0)x+\frac{f''(0)}{2!}x^2+\frac{f'''(0)}{3!}x^3$. Nhớ sẵn $e^x=1+x+\frac{x^2}2+\frac{x^3}6+\dots$, $\sin x=x-\frac{x^3}6+\dots$, $\ln(1+x)=x-\frac{x^2}2+\frac{x^3}3-\dots$. Sai số cỡ số hạng đầu tiên bị bỏ đi, nên $x$ càng nhỏ thì xấp xỉ càng tốt.`,
      viDu: {
        prompt: R`Viết khai triển Taylor bậc ba của $\ln(1+x)$ quanh $0$ và dùng nó để tính gần đúng $\ln 1{,}1$.`,
        steps: [
          { claim: R`Đạo hàm tại $0$ lần lượt là $f'(0)=1$, $f''(0)=-1$, $f'''(0)=2$, nên $\ln(1+x)\approx x-\frac{x^2}2+\frac{x^3}3$.`, why: R`Đạo hàm của $\ln(1+x)$ là $\frac1{1+x}$, đạo hàm tiếp theo đổi dấu và nhân thêm hệ số, rồi chia cho giai thừa tương ứng.` },
          { claim: R`Với $x=0{,}1$ được $0{,}1-0{,}005+0{,}000333\approx 0{,}09533$.`, why: R`Giá trị đúng là $0{,}09531$, sai lệch cỡ số hạng $\frac{x^4}4=0{,}000025$ đã bỏ đi.` },
        ],
        ket: R`Khai triển là $x-\frac{x^2}2+\frac{x^3}3$ và $\ln 1{,}1\approx 0{,}0953$.`,
        checks: [{ expr: "series(log(1+x),x,0,4).removeO()", expect: "x - x**2/2 + x**3/3" }],
      },
      loi: "Quên chia cho giai thừa, hoặc dùng khai triển quanh 0 cho một điểm ở xa 0.",
      ungDung: "Máy tính bỏ túi và phần mềm tính sin, log bằng đa thức; kỹ sư dùng xấp xỉ góc nhỏ khi tính con lắc và cầu.",
      kyNang: "Thay một hàm khó bằng đa thức dễ tính, và ước lượng sai số của phép xấp xỉ.",
      luyen: {
        kind: "luyen",
        prompt: R`Dùng khai triển Taylor bậc ba của $\sin x$ quanh $0$ để tính gần đúng $\sin 0{,}2$.`,
        think: R`Khai triển $\sin x\approx x-\frac{x^3}6$, rồi thay $x=0{,}2$ (đơn vị radian).`,
        answer: R`Giá trị gần đúng là $\sin 0{,}2\approx 0{,}19867$.`,
        steps: [
          { claim: R`Khai triển bậc ba là $\sin x\approx x-\frac{x^3}6$.`, why: R`Các đạo hàm tại $0$ lần lượt là $0$, $1$, $0$, $-1$, nên chỉ còn các số hạng bậc lẻ.` },
          { claim: R`Thay vào được $0{,}2-\frac{0{,}008}6\approx 0{,}19867$.`, why: R`Số hạng bỏ đi là $\frac{x^5}{120}$, cỡ $0{,}0000027$, nên kết quả đúng đến năm chữ số thập phân.` },
        ],
        checks: [{ expr: "series(sin(x),x,0,4).removeO()", expect: "x - x**3/6" }],
      },
    },
    {
      name: "Cực trị của hàm hai biến",
      nhanDang: R`Cho $f(x,y)$, đề hỏi điểm cực đại, cực tiểu hoặc điểm yên ngựa.`,
      phuongPhap: R`Giải hệ $f_x=0$, $f_y=0$ để tìm điểm dừng. Tại mỗi điểm dừng tính $D=f_{xx}f_{yy}-f_{xy}^2$. Nếu $D>0$ và $f_{xx}>0$ thì cực tiểu; $D>0$ và $f_{xx}<0$ thì cực đại; $D<0$ thì điểm yên ngựa; $D=0$ thì phép thử không kết luận.`,
      viDu: {
        prompt: R`Tìm cực trị của $f(x,y)=x^2+y^2-2x+4y$.`,
        steps: [
          { claim: R`Hệ $f_x=2x-2=0$, $f_y=2y+4=0$ cho điểm dừng duy nhất $(1;-2)$.`, why: R`Tại điểm cực trị bên trong miền, mặt phẳng tiếp xúc nằm ngang nên mọi đạo hàm riêng bằng $0$.` },
          { claim: R`Ta có $f_{xx}=2$, $f_{yy}=2$, $f_{xy}=0$, nên $D=4>0$ và đây là cực tiểu, $f(1;-2)=-5$.`, why: R`Định thức dương với $f_{xx}$ dương nghĩa là mặt cong lõm lên theo mọi hướng quanh điểm đó.` },
        ],
        ket: R`Hàm đạt cực tiểu $-5$ tại $(1;-2)$.`,
        checks: [{ expr: "(x**2+y**2-2*x+4*y).subs({x:1,y:-2})", expect: "-5" }],
      },
      loi: "Kết luận cực trị chỉ từ đạo hàm riêng bằng 0 mà không xét D, bỏ sót điểm yên ngựa.",
      ungDung: "Chọn hai mức giá hay hai lượng nguyên liệu để lợi nhuận lớn nhất, hoặc khớp đường thẳng với dữ liệu bằng bình phương nhỏ nhất.",
      kyNang: "Mở rộng phép thử cực trị từ một biến sang nhiều biến, và phân loại điểm dừng bằng một đại lượng duy nhất.",
      luyen: {
        kind: "luyen",
        prompt: R`Tìm và phân loại các điểm dừng của $f(x,y)=x^3-3x+y^2$.`,
        think: R`Giải $f_x=3x^2-3=0$ và $f_y=2y=0$, rồi tính $D$ tại từng điểm.`,
        answer: R`Điểm $(1;0)$ là cực tiểu với $f=-2$, điểm $(-1;0)$ là điểm yên ngựa.`,
        steps: [
          { claim: R`Điểm dừng là $(1;0)$ và $(-1;0)$, với $f_{xx}=6x$, $f_{yy}=2$, $f_{xy}=0$.`, why: R`Phương trình $3x^2=3$ cho $x=\pm1$, còn $2y=0$ cho $y=0$, nên có đúng hai điểm dừng.` },
          { claim: R`Tại $(1;0)$ có $D=12>0$, $f_{xx}=6>0$ nên cực tiểu $f=-2$; tại $(-1;0)$ có $D=-12<0$ nên là điểm yên ngựa.`, why: R`Dấu của $D$ cho biết mặt cong cong cùng chiều hay ngược chiều theo hai hướng, và ngược chiều là yên ngựa.` },
        ],
        checks: [{ expr: "(x**3-3*x+y**2).subs({x:1,y:0})", expect: "-2" }, { expr: "6*(-1)*2", expect: "-12" }],
      },
    },
    {
      name: "Phương trình vi phân tách biến",
      nhanDang: R`Đề cho tốc độ thay đổi của một đại lượng dạng $y'=g(x)h(y)$, như $y'=ky$, kèm giá trị ban đầu, và hỏi $y$ theo $x$.`,
      phuongPhap: R`Tách biến: $\frac{dy}{h(y)}=g(x)\,dx$, lấy nguyên hàm hai vế, rồi dùng điều kiện ban đầu để tìm hằng số. Trường hợp $y'=ky$ cho $y=y_0e^{kx}$, mô tả tăng trưởng khi $k>0$ và phân rã khi $k<0$. Cuối cùng thay lại vào phương trình để kiểm tra.`,
      viDu: {
        prompt: R`Giải $y'=2xy$ với $y(0)=3$.`,
        steps: [
          { claim: R`Tách biến được $\frac{dy}{y}=2x\,dx$, lấy nguyên hàm có $\ln|y|=x^2+C$, tức $y=Ae^{x^2}$.`, why: R`Đưa mọi thứ chứa $y$ về một vế và mọi thứ chứa $x$ về vế kia thì mỗi vế lấy nguyên hàm được riêng.` },
          { claim: R`Điều kiện $y(0)=3$ cho $A=3$, nên $y=3e^{x^2}$.`, why: R`Thay $x=0$ được $y=A$, và kiểm tra lại thấy $y'=6xe^{x^2}=2x\cdot y$ đúng.` },
        ],
        ket: R`Nghiệm là $y=3e^{x^2}$.`,
        checks: [{ expr: "diff(3*exp(x**2),x) - 2*x*3*exp(x**2)", expect: "0" }],
      },
      loi: "Quên hằng số tích phân, hoặc chia cho y mà không xét nghiệm y bằng 0.",
      ungDung: "Mô tả dân số tăng, thuốc đào thải khỏi cơ thể, chất phóng xạ phân rã và nhiệt độ nguội dần.",
      kyNang: "Lập mô hình từ một quy luật thay đổi, và dùng dữ kiện ban đầu để cố định nghiệm.",
      luyen: {
        kind: "luyen",
        prompt: R`Một quần thể giảm theo $N'=-0{,}1N$ (thời gian tính bằng năm) với $N(0)=500$. Sau $10$ năm còn khoảng bao nhiêu cá thể?`,
        think: R`Đây là dạng $y'=ky$ với $k=-0{,}1$, nên $N=500e^{-0{,}1t}$. Thay $t=10$.`,
        answer: R`Sau mười năm còn khoảng $184$ cá thể.`,
        steps: [
          { claim: R`Nghiệm là $N(t)=500e^{-0{,}1t}$.`, why: R`Tốc độ giảm tỉ lệ với số cá thể hiện có, nên nghiệm là hàm mũ với số mũ âm.` },
          { claim: R`Với $t=10$ có $N=500e^{-1}\approx 183{,}94$, làm tròn khoảng $184$ cá thể.`, why: R`Số mũ bằng $-1$ nên còn lại khoảng $36{,}8\%$ của $500$.` },
        ],
        checks: [{ expr: "floor(100*500*exp(-1)+Rational(1,2))", expect: "18394" }],
      },
    },
  ],
  sangTao: [
    {
      prompt: R`Số liệu giả định: một quả bóng nảy với độ cao mỗi lần bằng $1/2$ lần trước, bắt đầu từ 2 mét. Tính tổng quãng đường đi xuống lý tưởng.`,
      think: R`Đây là chuỗi hình học với số hạng đầu 2 và công bội 1/2.`,
      answer: R`Tổng quãng đường đi xuống bằng 4 mét.`,
      steps: [
        { claim: R`Công bội là $1/2$.`, why: R`Mỗi lần nảy sau cao bằng một nửa lần trước.` },
        { claim: R`Tổng bằng $4$.`, why: R`Áp dụng $S=\frac{2}{1-1/2}=4$.` },
      ],
      check: { expr: "2/(1-Rational(1,2))", expect: "4" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: nhiệt độ mặt phẳng là $T(x,y)=x^2+2y^2$ độ C. Tính tốc độ đổi theo $x$ tại $(1,1)$.`,
      think: R`Lấy đạo hàm riêng theo $x$, coi $y$ là hằng.`,
      answer: R`Tốc độ đổi theo $x$ bằng 2 độ C trên đơn vị.`,
      steps: [
        { claim: R`Đạo hàm riêng theo $x$ là $2x$.`, why: R`Số hạng $2y^2$ là hằng theo $x$ nên đạo hàm bằng $0$.` },
        { claim: R`Tại $(1,1)$ giá trị là $2$.`, why: R`Thay $x=1$ vào $2x$ được $2$.` },
      ],
      check: { expr: "2*1", expect: "2" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: mật độ vật liệu trên tấm vuông $[0,1]\times[0,1]$ là $1$ kg trên đơn vị diện tích. Tính khối lượng tấm.`,
      think: R`Khối lượng là tích phân kép của mật độ trên miền.`,
      answer: R`Khối lượng bằng 1 kg.`,
      steps: [
        { claim: R`Tích phân trong theo $y$ bằng $1$.`, why: R`Tích phân của $1$ trên đoạn $[0,1]$ bằng $1$.` },
        { claim: R`Tích phân ngoài bằng $1$.`, why: R`Tích phân của $1$ theo $x$ trên $[0,1]$ cho kết quả $1$.` },
      ],
      check: { expr: "integrate(integrate(1,(y,0,1)),(x,0,1))", expect: "1" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: một máy bơm giảm lưu lượng theo cấp số nhân với công bội $1/4$ từ 8 lít. Tính tổng lưu lượng lý tưởng.`,
      think: R`Dùng tổng chuỗi hình học $a/(1-r)$.`,
      answer: R`Tổng lưu lượng bằng 32/3 lít.`,
      steps: [
        { claim: R`Số hạng đầu là $8$ và công bội là $1/4$.`, why: R`Đề bài cho mức giảm theo cấp số nhân với tỉ số $1/4$.` },
        { claim: R`Tổng bằng $32/3$.`, why: R`Áp dụng $S=\frac{8}{1-1/4}=\frac{8}{3/4}=\frac{32}{3}$.` },
      ],
      check: { expr: "8/(1-Rational(1,4))", expect: "Rational(32,3)" },
      kind: "thuc-te",
    },
    {
      prompt: R`Thay giả thiết hàm $f(x,y)=x^2+y^2$ bằng hàm có tham số $a$ ở số hạng $y^2$. Hãy tự ra một giá trị $a$ và dự đoán đạo hàm riêng theo $y$ tại $(1,1)$.`,
      think: R`Chọn $f(x,y)=x^2+2y^2$, khi đó $\partial f/\partial y=4y$.`,
      answer: R`Với $a=2$, đạo hàm riêng theo $y$ tại $(1,1)$ bằng $4$.`,
      steps: [
        { claim: R`Đạo hàm riêng theo $y$ là $2ay$.`, why: R`Đạo hàm của $ay^2$ theo $y$ cho $2ay$ trong khi $x^2$ là hằng.` },
        { claim: R`Với $a=2$ tại $(1,1)$ giá trị là $4$.`, why: R`Thay $a=2,y=1$ vào $2ay$ được $4$.` },
      ],
      check: { expr: "2*2*1", expect: "4" },
      kind: "tu-ra-de",
    },
  ],
};
