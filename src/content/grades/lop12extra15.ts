/** Lớp 12, chi tiết thứ mười lăm: giá trị lớn nhất nhỏ nhất có tham số, tích phân có tham số và xác suất thực tế. */
import type { GradeLesson } from "./types.ts";
import { bai, buoc, luyen, vd } from "./types.ts";

const R = String.raw;

export const vdcGtlnThamSo: GradeLesson = bai("vdc-gtln-tham-so", "Giá trị lớn nhất, nhỏ nhất có tham số trên một đoạn",
  R`Để tìm giá trị lớn nhất và nhỏ nhất của $f(x)$ trên đoạn $[a;\ b]$, ta tính $f$ tại hai đầu mút và tại các nghiệm của $f'(x)=0$ nằm trong đoạn, rồi so sánh. Khi $f$ chứa tham số $m$, ta xác định xem giá trị nào là lớn nhất, nhỏ nhất rồi đặt điều kiện cho $m$. Nếu $f'$ không đổi dấu trên đoạn thì giá trị lớn nhất và nhỏ nhất nằm ở hai đầu mút.`,
  [
    vd(R`Cho $f(x)=x^3-3x^2+m$. Tìm $m$ để tổng giá trị lớn nhất và giá trị nhỏ nhất của $f$ trên đoạn $[-1;\ 2]$ bằng $6$.`,
      [
        buoc(R`Ta có $f'(x)=3x^2-6x=0$ cho $x=0$ hoặc $x=2$, đều thuộc đoạn.`, R`Chỉ xét các nghiệm của đạo hàm nằm trong đoạn đang xét.`),
        buoc(R`Các giá trị là $f(-1)=m-4$, $f(0)=m$ và $f(2)=m-4$, nên giá trị lớn nhất là $m$ và nhỏ nhất là $m-4$.`, R`Tham số $m$ chỉ dịch cả đồ thị lên xuống nên không đổi thứ tự so sánh.`),
        buoc(R`Tổng bằng $m+(m-4)=2m-4=6$, nên $m=5$.`, R`Giải phương trình bậc nhất theo $m$.`),
      ],
      R`Giá trị cần tìm là $m=5$.`,
      [{ expr: "solve(2*x-4-6, x)[0]", expect: "5" }]),
    vd(R`Cho $f(x)=\frac{x+m}{x-1}$ với $m>-1$. Tìm $m$ để giá trị nhỏ nhất của $f$ trên đoạn $[2;\ 3]$ bằng $3$.`,
      [
        buoc(R`Ta có $f'(x)=\frac{-1-m}{(x-1)^2}<0$ khi $m>-1$, nên $f$ nghịch biến trên đoạn.`, R`Đạo hàm của hàm phân thức bậc nhất có tử số là hằng số $-1-m$.`),
        buoc(R`Giá trị nhỏ nhất đạt tại $x=3$: $f(3)=\frac{3+m}{2}=3$, nên $m=3$.`, R`Hàm nghịch biến thì nhỏ nhất ở đầu mút bên phải và $m=3$ thỏa $m>-1$.`),
      ],
      R`Giá trị cần tìm là $m=3$.`,
      [{ expr: "solve((3+x)/2-3, x)[0]", expect: "3" }]),
  ],
  [
    luyen(R`Cho $f(x)=x^3-3x+m$. Giá trị lớn nhất của $f$ trên đoạn $[0;\ 2]$ bằng $5$. Tìm $m$.`, R`Giá trị cần tìm là $m=3$.`, [{ expr: "solve(2+x-5, x)[0]", expect: "3" }], R`Ta có $f(0)=m$, $f(1)=m-2$ và $f(2)=m+2$ nên lớn nhất là $m+2=5$, tức $m=3$.`),
    luyen(R`Cho $f(x)=x^2-2x+m$. Giá trị nhỏ nhất của $f$ trên đoạn $[0;\ 3]$ bằng $2$. Tìm $m$.`, R`Giá trị cần tìm là $m=3$.`, [{ expr: "solve(x-1-2, x)[0]", expect: "3" }], R`Đỉnh $x=1$ thuộc đoạn nên giá trị nhỏ nhất là $f(1)=m-1=2$, suy ra $m=3$.`),
    { ...luyen(R`Với $f(x)=x^3-3x^2+m$ trên đoạn $[-1;\ 2]$, xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "(0)-(0-4)", expect: "4" }], R`Giá trị lớn nhất là $m$ và nhỏ nhất là $m-4$, hiệu hai giá trị bằng $4$ không phụ thuộc $m$, và $f'$ đổi dấu tại $x=0$ nên giá trị lớn nhất không nằm ở đầu mút.`), ask: { kind: "truefalse", statements: [R`Giá trị lớn nhất của $f$ nằm ở đầu mút $x=-1$.`, R`Giá trị nhỏ nhất của $f$ bằng $m-4$.`, R`Hiệu giữa giá trị lớn nhất và nhỏ nhất bằng $4$ với mọi $m$.`, R`Hiệu giữa giá trị lớn nhất và nhỏ nhất phụ thuộc $m$.`], truth: [false, true, true, false] } },
    luyen(R`Cho $f(x)=x^3-3x^2+m$. Giá trị nhỏ nhất của $f$ trên đoạn $[0;\ 3]$ bằng $1$. Tìm $m$.`, R`Giá trị cần tìm là $m=5$.`, [{ expr: "solve(x-4-1, x)[0]", expect: "5" }], R`Ta có $f(0)=m$, $f(2)=m-4$ và $f(3)=m$, nên giá trị nhỏ nhất là $m-4=1$ và $m=5$.`),
    { ...luyen(R`Một lời giải tìm $m$ để giá trị nhỏ nhất của $f(x)=x^2-2x+m$ trên $[0;\ 3]$ bằng $2$: "Giá trị nhỏ nhất ở đầu mút $x=0$, tức $f(0)=m=2$". Kết quả đúng là gì?`, R`Đáp án đúng: $m=3$, vì phải xét cả đỉnh $x=1$ nằm trong đoạn.`, [{ expr: "(x**2-2*x+3).subs(x, 1)", expect: "2" }, { expr: "(x**2-2*x+3).subs(x, 0)", expect: "3" }], R`Hàm bậc hai có đỉnh $x=1$ nằm trong $[0;\ 3]$ và $f(1)=m-1$ nhỏ hơn $f(0)=m$ và $f(3)=m+3$. Do đó $m-1=2$, suy ra $m=3$.`), stars: 3, ask: { kind: "choice", options: [R`$m=3$, vì phải xét cả đỉnh $x=1$ nằm trong đoạn.`, R`$m=2$, vì giá trị nhỏ nhất luôn ở đầu mút $x=0$ của đoạn.`, R`$m=-1$, vì giá trị nhỏ nhất ở đầu mút $x=3$ của đoạn.`], correct: 0 } },
  ],
  { topicId: "survey" });

export const vdcTichPhanThamSo: GradeLesson = bai("vdc-tp-tham-so", "Tích phân có tham số và đường thẳng chia đôi diện tích",
  R`Khi cận hoặc hàm dưới dấu tích phân chứa tham số, ta tính tích phân theo tham số rồi giải phương trình. Một đường thẳng $x=k$ chia đôi diện tích dưới đồ thị trên đoạn $[a;\ b]$ khi $\int_a^kf(x)\,dx=\frac12\int_a^bf(x)\,dx$. Sau khi tìm được $k$, phải kiểm tra $k$ nằm trong đoạn $[a;\ b]$.`,
  [
    vd(R`Tìm $k$ để đường thẳng $x=k$ chia hình phẳng giới hạn bởi $y=x^2$, trục hoành và $x=2$ thành hai phần có diện tích bằng nhau.`,
      [
        buoc(R`Diện tích cả hình là $\int_0^2x^2\,dx=\frac83$ nên mỗi phần có diện tích $\frac43$.`, R`Tính tích phân bằng nguyên hàm $\frac{x^3}{3}$.`),
        buoc(R`Cần $\int_0^kx^2\,dx=\frac{k^3}{3}=\frac43$, nên $k^3=4$.`, R`Đặt diện tích phần bên trái bằng một nửa diện tích cả hình.`),
        buoc(R`Do đó $k=\sqrt[3]{4}$, và $k\approx1{,}59$ nằm trong đoạn $[0;\ 2]$.`, R`Kiểm tra nghiệm thuộc đoạn đang xét.`),
      ],
      R`Giá trị cần tìm là $k=\sqrt[3]{4}$.`,
      [{ expr: "4**Rational(1,3)", expect: "2**Rational(2,3)" }]),
    vd(R`Tìm $m$ để $\int_0^1(x^2+mx)\,dx=1$.`,
      [
        buoc(R`Ta có $\int_0^1(x^2+mx)\,dx=\frac13+\frac m2$.`, R`Nguyên hàm của $x^2+mx$ là $\frac{x^3}{3}+\frac{mx^2}{2}$.`),
        buoc(R`Cho $\frac13+\frac m2=1$ được $\frac m2=\frac23$, nên $m=\frac43$.`, R`Giải phương trình bậc nhất theo $m$.`),
      ],
      R`Giá trị cần tìm là $m=\frac43$.`,
      [{ expr: "solve(Rational(1,3)+x/2-1, x)[0]", expect: "4/3" }]),
  ],
  [
    luyen(R`Tìm $a>0$ để $\int_0^ax\,dx=8$.`, R`Giá trị cần tìm là $a=4$.`, [{ expr: "Max(*solve(x**2/2-8, x))", expect: "4" }], R`Ta có $\int_0^ax\,dx=\frac{a^2}{2}=8$ nên $a^2=16$ và $a=4$ vì $a>0$.`),
    luyen(R`Tìm $m$ để $\int_0^2(3x^2+m)\,dx=14$.`, R`Giá trị cần tìm là $m=3$.`, [{ expr: "solve(8+2*x-14, x)[0]", expect: "3" }], R`Ta có $\int_0^2(3x^2+m)\,dx=8+2m=14$ nên $m=3$.`),
    { ...luyen(R`Xét các tích phân trên đoạn $[0;\ 1]$. Xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c sai, ý d đúng.`, [{ expr: "Rational(1,3)+1", expect: "4/3" }], R`Ta có $\int_0^1 2x\,dx=1$, $\int_0^1(2x+1)\,dx=2$, $\int_0^1(x^2+1)\,dx=\frac43$ chứ không phải $1$, và $\int_0^1x^2\,dx=\frac13$.`), ask: { kind: "truefalse", statements: [R`Tích phân $\int_0^1 2x\,dx$ bằng $2$.`, R`Tích phân $\int_0^1(2x+1)\,dx$ bằng $2$.`, R`Tích phân $\int_0^1(x^2+1)\,dx$ bằng $1$.`, R`Tích phân $\int_0^1x^2\,dx$ bằng $\frac13$.`], truth: [false, true, false, true] } },
    luyen(R`Tìm $k>0$ để $\int_0^k2x\,dx=9$.`, R`Giá trị cần tìm là $k=3$.`, [{ expr: "sqrt(9)", expect: "3" }], R`Ta có $\int_0^k2x\,dx=k^2=9$ nên $k=3$ vì $k>0$.`),
    { ...luyen(R`Đường thẳng $x=k$ chia hình phẳng dưới $y=x^2$ trên $[0;\ 2]$ thành hai phần có diện tích bằng nhau. Một lời giải viết: "$\int_0^kx^2\,dx=\frac{k^3}{3}=\frac{4}{3}$ nên $k=\frac43$". Kết quả đúng là gì?`, R`Đáp án đúng: $k=\sqrt[3]{4}$, vì $k^3=4$.`, [{ expr: "integrate(x**2, (x, 0, 4**Rational(1,3)))", expect: "4/3" }, { expr: "integrate(x**2, (x, 0, Rational(4,3)))", expect: "64/81" }], R`Diện tích cả hình là $\int_0^2x^2\,dx=\frac83$ nên mỗi phần là $\frac43$. Từ $\frac{k^3}{3}=\frac43$ ta có $k^3=4$ và $k=\sqrt[3]{4}$, không phải $\frac43$.`), stars: 3, ask: { kind: "choice", options: [R`$k=\sqrt[3]{4}$, vì $k^3=4$.`, R`$k=\frac43$, đúng như lời giải nêu.`, R`$k=1$, vì $k$ là trung điểm của đoạn $[0;\ 2]$.`], correct: 0 } },
  ],
  { topicId: "integral" });

export const ungDungXs12: GradeLesson = bai("ung-dung-xs-12", "Bài toán thực tế về xác suất: xét nghiệm và hai máy sản xuất",
  R`Khi một sự kiện có nhiều nguyên nhân, ta dùng công thức xác suất toàn phần $P(A)=\sum P(B_i)P(A\mid B_i)$, rồi công thức Bayes $P(B_i\mid A)=\frac{P(B_i)P(A\mid B_i)}{P(A)}$ để tìm xác suất của nguyên nhân khi biết kết quả. Trong xét nghiệm, độ nhạy là $P(D\mid B)$ và dương tính giả là $P(D\mid\overline{B})$. Xác suất của nguyên nhân sau khi biết kết quả thường khác nhiều so với xác suất ban đầu.`,
  [
    vd(R`Một bệnh có tỉ lệ mắc $\frac{1}{100}$ trong dân số. Xét nghiệm cho kết quả dương tính với người bệnh với xác suất $\frac{19}{20}$ và với người không bệnh với xác suất $\frac1{10}$. Một người xét nghiệm dương tính. Xác suất người đó thực sự bị bệnh là bao nhiêu?`,
      [
        buoc(R`Xác suất dương tính là $P(D)=\frac1{100}\cdot\frac{19}{20}+\frac{99}{100}\cdot\frac1{10}=\frac{19}{2000}+\frac{198}{2000}=\frac{217}{2000}$.`, R`Dùng công thức xác suất toàn phần cho hai nhóm người bệnh và không bệnh.`),
        buoc(R`Theo công thức Bayes, $P(B\mid D)=\frac{19}{217}\approx8{,}8\%$.`, R`Chia phần dương tính của người bệnh cho tổng xác suất dương tính.`),
      ],
      R`Xác suất người đó bị bệnh là $\frac{19}{217}$, khoảng $8{,}8\%$.`,
      [{ expr: "Rational(19,2000)/Rational(217,2000)", expect: "19/217" }]),
    vd(R`Máy $A$ sản xuất $60\%$ sản phẩm với tỉ lệ lỗi $2\%$, máy $B$ sản xuất $40\%$ với tỉ lệ lỗi $5\%$. Chọn ngẫu nhiên một sản phẩm. Tính xác suất sản phẩm lỗi và xác suất sản phẩm lỗi đó do máy $A$ sản xuất.`,
      [
        buoc(R`Xác suất lỗi là $0{,}6\cdot0{,}02+0{,}4\cdot0{,}05=0{,}012+0{,}02=0{,}032=\frac{4}{125}$.`, R`Cộng xác suất lỗi đóng góp bởi từng máy.`),
        buoc(R`Theo công thức Bayes, $P(A\mid F)=\frac{0{,}012}{0{,}032}=\frac38$.`, R`Chia phần lỗi do máy $A$ cho tổng xác suất lỗi.`),
      ],
      R`Xác suất lỗi là $\frac{4}{125}$ và xác suất lỗi đó do máy $A$ là $\frac38$.`,
      [{ expr: "Rational(12,1000)+Rational(20,1000)", expect: "4/125" }, { expr: "Rational(12,32)", expect: "3/8" }]),
  ],
  [
    luyen(R`Một bệnh có tỉ lệ mắc $\frac1{10}$. Xét nghiệm dương tính với người bệnh với xác suất $\frac45$ và với người không bệnh với xác suất $\frac15$. Một người xét nghiệm dương tính. Tính xác suất người đó bị bệnh.`, R`Xác suất bằng $\frac{4}{13}$.`, [{ expr: "Rational(8,100)/Rational(26,100)", expect: "4/13" }], R`Ta có $P(D)=\frac1{10}\cdot\frac45+\frac9{10}\cdot\frac15=\frac{26}{100}$ và $P(B\mid D)=\frac{8}{26}=\frac4{13}$.`),
    luyen(R`Máy $A$ và máy $B$ mỗi máy sản xuất một nửa sản phẩm, tỉ lệ lỗi lần lượt là $\frac1{10}$ và $\frac3{10}$. Tính xác suất một sản phẩm chọn ngẫu nhiên bị lỗi.`, R`Xác suất bằng $\frac15$.`, [{ expr: "Rational(1,2)*Rational(1,10)+Rational(1,2)*Rational(3,10)", expect: "1/5" }], R`Ta có $\frac12\cdot\frac1{10}+\frac12\cdot\frac3{10}=\frac{1}{20}+\frac{3}{20}=\frac15$.`),
    { ...luyen(R`Với hai máy ở ví dụ thứ hai, xét tính đúng sai của từng ý.`, R`Ý a sai, ý b đúng, ý c đúng, ý d sai.`, [{ expr: "Rational(20,32)", expect: "5/8" }], R`Xác suất lỗi là $0{,}032$ chứ không phải $0{,}05$, và $P(B\mid F)=\frac{0{,}02}{0{,}032}=\frac58$ còn $P(A\mid F)=\frac38$ chứ không phải $\frac35$.`), ask: { kind: "truefalse", statements: [R`Xác suất sản phẩm lỗi do máy $A$ khi biết sản phẩm lỗi là $\frac35$.`, R`Xác suất sản phẩm lỗi bằng $\frac{4}{125}$.`, R`Xác suất sản phẩm lỗi do máy $B$ khi biết sản phẩm lỗi là $\frac58$.`, R`Xác suất sản phẩm lỗi bằng $0{,}05$.`], truth: [false, true, true, false] } },
    luyen(R`Một bệnh có tỉ lệ mắc $\frac1{50}$. Xét nghiệm dương tính với người bệnh với xác suất $\frac9{10}$ và với người không bệnh với xác suất $\frac1{20}$. Một người xét nghiệm dương tính. Tính xác suất người đó bị bệnh.`, R`Xác suất bằng $\frac{18}{67}$.`, [{ expr: "Rational(18,1000)/Rational(67,1000)", expect: "18/67" }], R`Ta có $P(D)=\frac1{50}\cdot\frac9{10}+\frac{49}{50}\cdot\frac1{20}=\frac{67}{1000}$ và $P(B\mid D)=\frac{18}{67}$.`),
    { ...luyen(R`Một bệnh có tỉ lệ mắc $\frac{1}{100}$. Gọi $B$ là biến cố mắc bệnh. Xét nghiệm cho kết quả dương tính với $99\%$ người mắc bệnh và với $1\%$ người không mắc. Một lời giải viết: "Xét nghiệm chính xác $99\%$ nên người dương tính có $99\%$ khả năng mắc bệnh". Nhận xét nào đúng?`, R`Sai vì phải dùng Bayes: chỉ có $\frac12$ khả năng mắc bệnh.`, [{ expr: "Rational(1,100)*Rational(99,100)/(Rational(1,100)*Rational(99,100)+Rational(99,100)*Rational(1,100))", expect: "1/2" }, { expr: "Rational(1,100)*Rational(99,100)", expect: "99/10000" }], R`Phải dùng công thức Bayes với tỉ lệ mắc: $P(B\mid+)=\frac{0{,}01\cdot0{,}99}{0{,}01\cdot0{,}99+0{,}99\cdot0{,}01}=\frac12$. Vì bệnh hiếm, số dương tính giả bằng số dương tính thật.`), stars: 3, ask: { kind: "choice", options: [R`Sai vì xác suất là $1\%$, bằng tỉ lệ mắc bệnh.`, R`Đúng, vì độ chính xác của xét nghiệm chính là xác suất mắc bệnh khi dương tính.`, R`Sai vì phải dùng Bayes: chỉ có $\frac12$ khả năng mắc bệnh.`], correct: 2 } },
  ],
  { topicId: "probability" });
