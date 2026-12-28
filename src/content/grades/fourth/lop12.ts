import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 12, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "cuc-tri": {
    prompt: "Hàm số $y=x^3-3x^2$ đạt cực tiểu tại $x$ bằng bao nhiêu?",
    answer: "Hàm số đạt cực tiểu tại $x=2$.",
    checks: [
      {
        expr: "Max(*solve(3*x**2-6*x, x))",
        expect: "2",
      },
    ],
    why: "Đạo hàm $3x^2-6x=0$ cho $x=0$ hoặc $x=2$, và đạo hàm đổi dấu từ âm sang dương tại $x=2$ nên đó là điểm cực tiểu.",
  },
  gtln: {
    prompt:
      "Tìm $m$ để giá trị nhỏ nhất của $f(x)=x^2-2x+m$ trên đoạn $[0;\\ 3]$ bằng $2$.",
    answer: "Giá trị cần tìm là $m=3$.",
    checks: [
      {
        expr: "solve(1**2-2*1+x-2, x)[0]",
        expect: "3",
      },
    ],
    why: "Điểm dừng $x=1$ thuộc đoạn nên giá trị nhỏ nhất là $f(1)=m-1$, nhỏ hơn $f(0)=m$ và $f(3)=m+3$. Từ $m-1=2$ suy ra $m=3$.",
  },
  "tiem-can": {
    prompt: "Đồ thị $y=\\frac{2x+1}{x-3}$ có tiệm cận đứng $x=a$. Tìm $a$.",
    answer: "Giá trị cần tìm là $a=3$.",
    checks: [
      {
        expr: "solve(x-3, x)[0]",
        expect: "3",
      },
    ],
    why: "Mẫu bằng $0$ tại $x=3$ còn tử bằng $7$ khác $0$ ở đó, nên $x=3$ là tiệm cận đứng.",
  },
  bbt: {
    prompt: "Cho hàm số $y=-x^3+3x$. Xét tính đúng sai của từng ý.",
    answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    checks: [
      {
        expr: "-(-1)**3+3*(-1)",
        expect: "-2",
      },
      {
        expr: "solve(-3*x**2+3, x)[1]",
        expect: "1",
      },
    ],
    why: "Ta có $y'=-3x^2+3$ dương trên $(-1;\\ 1)$ và âm ở hai phía ngoài, nên $x=-1$ là cực tiểu với $y(-1)=-2$, còn $x=1$ mới là cực đại.",
    ask: {
      kind: "truefalse",
      statements: [
        "Hàm số đồng biến trên khoảng $(-1;\\ 1)$.",
        "Hàm số đồng biến trên khoảng $(1;\\ +\\infty)$.",
        "Giá trị cực tiểu của hàm số bằng $-2$.",
        "Hàm số đạt cực đại tại $x=-1$.",
      ],
      truth: [true, false, true, false],
    },
  },
  "boi-cuc-tri": {
    prompt:
      "Hàm số $f$ có $f'(x)=(x-1)(x^2-2x+m)$. Có bao nhiêu số nguyên $m$ thuộc $[-3;\\ 3]$ để hàm số có đúng một điểm cực trị?",
    answer: "Có $3$ giá trị nguyên của $m$.",
    checks: [
      {
        expr: "3-solve(1**2-2*1+x, x)[0]+1",
        expect: "3",
      },
    ],
    why: "Nếu $m<1$ thì $x^2-2x+m$ có hai nghiệm phân biệt khác $1$ nên $f$ có ba cực trị. Nếu $m\\ge 1$ thì $f'$ chỉ đổi dấu tại $x=1$ (khi $m=1$ ta có $f'=(x-1)^3$), nên $m=1$, $m=2$ hoặc $m=3$.",
  },
  "tham-so-cuc-tri": {
    prompt: "Tìm $m$ để hàm số $y=x^3-3mx^2+3(m^2-1)x$ đạt cực đại tại $x=1$.",
    answer: "Giá trị cần tìm là $m=2$.",
    checks: [
      {
        expr: "Max(*solve(3*1**2-6*x*1+3*(x**2-1), x))",
        expect: "2",
      },
    ],
    why: "Từ $y'(1)=3m^2-6m=0$ ta được $m=0$ hoặc $m=2$. Vì $y''(1)=6-6m<0$ cần $m>1$ nên chỉ nhận $m=2$, còn với $m=0$ thì $x=1$ là điểm cực tiểu.",
  },
  "giao-do-thi-duong-thang": {
    prompt:
      "Đồ thị $y=\\frac{x+1}{x-1}$ cắt đường thẳng $y=x+1$ tại hai điểm. Tính khoảng cách giữa hai giao điểm.",
    answer: "Khoảng cách bằng $3\\sqrt2$.",
    checks: [
      {
        expr: "sqrt((2-(-1))**2+(3-0)**2)",
        expect: "3*sqrt(2)",
      },
    ],
    why: "Phương trình $\\frac{x+1}{x-1}=x+1$ với $x\\neq 1$ cho $(x+1)(x-2)=0$, nên hai giao điểm là $(-1;\\ 0)$ và $(2;\\ 3)$, cách nhau $\\sqrt{9+9}=3\\sqrt2$.",
  },
  "tuong-giao-tham-so": {
    prompt:
      "Đường thẳng $y=x+m$ cắt đồ thị $y=\\frac{2x-1}{x+1}$ tại hai điểm phân biệt. Tìm giá trị nguyên dương nhỏ nhất của $m$.",
    answer: "Giá trị cần tìm là $m=7$.",
    checks: [
      {
        expr: "floor(3+2*sqrt(3))+1",
        expect: "7",
      },
    ],
    why: "Phương trình hoành độ cho $x^2+(m-1)x+m+1=0$ và $x=-1$ không là nghiệm. Cần $\\Delta=m^2-6m-3>0$, mà $m$ dương nên $m>3+2\\sqrt3$. Vì $6<3+2\\sqrt3<7$ nên số nguyên dương nhỏ nhất là $7$.",
  },
  "tiep-xuc-hai-do-thi": {
    prompt:
      "Đồ thị $y=x^3+ax+b$ tiếp xúc với trục $Ox$ tại điểm có hoành độ $1$. Tính $a+b$.",
    answer: "Ta có $a+b=-1$.",
    checks: [
      {
        expr: "solve(3*1**2+x, x)[0]+solve(1**3+(-3)*1+x, x)[0]",
        expect: "-1",
      },
    ],
    why: "Điều kiện tiếp xúc là $y(1)=0$ và $y'(1)=0$, tức $1+a+b=0$ và $3+a=0$, nên $a=-3$ và $b=2$.",
  },
  "quy-tac-vecto-kg": {
    prompt:
      "Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=2$, $AD=3$, $AA'=6$. Tính $\\left|\\overrightarrow{AB}+\\overrightarrow{AD}-\\overrightarrow{AA'}\\right|$.",
    answer: "Độ dài bằng $7$.",
    checks: [
      {
        expr: "sqrt(Matrix([2,3,-6]).dot(Matrix([2,3,-6])))",
        expect: "7",
      },
    ],
    why: "Ba vectơ đôi một vuông góc nên bình phương độ dài bằng tổng bình phương từng thành phần, kể cả khi có dấu trừ, tức $4+9+36=49$.",
  },
  "phan-tich-vecto": {
    prompt:
      "Cho hình hộp $ABCD.A'B'C'D'$ với $\\overrightarrow{AB}=\\vec a$, $\\overrightarrow{AD}=\\vec b$, $\\overrightarrow{AA'}=\\vec c$. Điểm $K$ thuộc cạnh $CC'$ sao cho $CK=\\frac13CC'$. Viết $\\overrightarrow{DK}=x\\vec a+y\\vec b+z\\vec c$ và tính $x+y+z$.",
    answer: "Tổng bằng $\\frac{4}{3}$.",
    checks: [
      {
        expr: "1+0+Rational(1,3)",
        expect: "4/3",
      },
    ],
    why: "Ta có $\\overrightarrow{DK}=\\overrightarrow{DC}+\\overrightarrow{CK}=\\vec a+\\frac13\\vec c$ nên $x=1$, $y=0$ và $z=\\frac13$.",
  },
  "tich-vo-huong-hinh": {
    prompt:
      "Hình chóp $S.ABC$ có $SA=SB=SC=2$ và $\\widehat{ASB}=\\widehat{BSC}=\\widehat{CSA}=60^\\circ$. Tính $\\left|\\overrightarrow{SA}+\\overrightarrow{SB}+\\overrightarrow{SC}\\right|$.",
    answer: "Độ dài bằng $2\\sqrt6$.",
    checks: [
      {
        expr: "sqrt(3*2**2+2*3*(2*2*Rational(1,2)))",
        expect: "2*sqrt(6)",
      },
    ],
    why: "Mỗi tích vô hướng như $\\overrightarrow{SA}\\cdot\\overrightarrow{SB}$ bằng $2\\cdot2\\cdot\\cos 60^\\circ=2$, nên bình phương độ dài là $3\\cdot4+2\\cdot3\\cdot2=24$.",
  },
  "dong-phang-3-vecto": {
    prompt:
      "Ba vectơ $\\vec a=(1;\\ 2;\\ -1)$, $\\vec b=(2;\\ m;\\ 1)$, $\\vec c=(0;\\ 1;\\ 3)$ đồng phẳng. Tìm $m$.",
    answer: "Giá trị cần tìm là $m=5$.",
    checks: [
      {
        expr: "solve(Matrix([1,2,-1]).dot(Matrix([2,x,1]).cross(Matrix([0,1,3]))), x)[0]",
        expect: "5",
      },
    ],
    why: "Ba vectơ đồng phẳng khi $\\vec a\\cdot\\left[\\vec b,\\vec c\\right]=0$. Ta có $\\left[\\vec b,\\vec c\\right]=(3m-1;\\ -6;\\ 2)$ nên $3m-1-12-2=0$, tức $m=5$.",
  },
  "chung-minh-vecto-kg": {
    prompt:
      "Cho hình hộp $ABCD.A'B'C'D'$ và $G$ là trọng tâm tam giác $A'BD$. Biết $\\overrightarrow{AG}=k\\overrightarrow{AC'}$. Tìm $k$.",
    answer: "Giá trị cần tìm là $k=\\frac{1}{3}$.",
    checks: [
      {
        expr: "Rational(0+1+0,3)/1",
        expect: "1/3",
      },
    ],
    why: "Với $\\vec a=\\overrightarrow{AB}$, $\\vec b=\\overrightarrow{AD}$, $\\vec c=\\overrightarrow{AA'}$ ta có $\\overrightarrow{AG}=\\frac13(\\vec c+\\vec a+\\vec b)=\\frac13\\overrightarrow{AC'}$, nên $A$, $G$, $C'$ thẳng hàng.",
  },
  "tinh-goc-do-dai-vecto": {
    prompt:
      "Lăng trụ tam giác đều $ABC.A'B'C'$ có $AB=1$ và $AA'=\\sqrt2$. Tính góc giữa hai đường thẳng $AB'$ và $BC'$.",
    answer: "Góc bằng $60^\\circ$.",
    checks: [
      {
        expr: "acos(Rational(1,2))*180/pi",
        expect: "60",
      },
      {
        expr: "(Matrix([1,0,sqrt(2)]).dot(Matrix([-Rational(1,2),sqrt(3)/2,sqrt(2)])))/(sqrt(3)*sqrt(3))",
        expect: "1/2",
      },
    ],
    why: "Vì $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ hợp góc $120^\\circ$ nên $\\overrightarrow{AB'}\\cdot\\overrightarrow{BC'}=\\overrightarrow{AB}\\cdot\\overrightarrow{BC}+AA'^2=-\\frac12+2=\\frac32$. Mỗi đường có độ dài $\\sqrt3$ nên cô-sin góc bằng $\\frac12$.",
  },
  "toa-do-hoa-hinh": {
    prompt:
      "Lăng trụ đứng $ABC.A'B'C'$ có đáy $ABC$ vuông cân tại $A$ với $AB=AC=1$ và $AA'=2$. Đặt hệ trục $Axyz$ với $B$ trên trục $x$, $C$ trên trục $y$ và $A'$ trên trục $z$. Tính khoảng cách từ $A'$ đến mặt phẳng $(AB'C)$.",
    answer: "Khoảng cách bằng $\\frac{2\\sqrt5}{5}$.",
    checks: [
      {
        expr: "abs(Matrix([1,0,2]).cross(Matrix([0,1,0])).dot(Matrix([0,0,2])))/sqrt(5)",
        expect: "2*sqrt(5)/5",
      },
    ],
    why: "Ta có $\\overrightarrow{AB'}=(1;\\ 0;\\ 2)$ và $\\overrightarrow{AC}=(0;\\ 1;\\ 0)$ nên pháp tuyến là $(-2;\\ 0;\\ 1)$ và mặt phẳng có phương trình $2x-z=0$. Khoảng cách từ $A'(0;\\ 0;\\ 2)$ bằng $\\frac{2}{\\sqrt5}$.",
  },
  "nguyen-ham": {
    prompt:
      "Cho $F(x)$ là nguyên hàm của $f(x)=3x^2+2$ với $F(0)=1$. Tính $F(1)$.",
    answer: "Giá trị $F(1)$ bằng $4$.",
    checks: [
      {
        expr: "1**3+2*1+1",
        expect: "4",
      },
    ],
    why: "Ta có $F(x)=x^3+2x+C$ và $F(0)=1$ nên $C=1$, suy ra $F(1)=1+2+1=4$.",
  },
  "tich-phan-bai": {
    prompt: "Tính $\\int_1^2(2x+1)\\,dx$.",
    answer: "Tích phân bằng $4$.",
    checks: [
      {
        expr: "(4+2)-(1+1)",
        expect: "4",
      },
    ],
    why: "Nguyên hàm là $x^2+x$ nên giá trị là $(4+2)-(1+1)=4$.",
  },
  "dien-tich": {
    prompt: "Tính diện tích hình phẳng giới hạn bởi $y=x$ và $y=x^2$.",
    answer: "Diện tích bằng $\\frac16$.",
    checks: [
      {
        expr: "Rational(1,2)-Rational(1,3)",
        expect: "1/6",
      },
    ],
    why: "Hai đồ thị cắt nhau tại $x=0$ và $x=1$, và $\\int_0^1(x-x^2)\\,dx=\\frac12-\\frac13=\\frac16$.",
  },
  "the-tich-tp": {
    prompt:
      "Quay hình phẳng giới hạn bởi $y=x$, trục $Ox$ và $x=2$ quanh $Ox$. Thể tích bằng bao nhiêu lần $\\pi$?",
    answer: "Thể tích bằng $\\frac{8}{3}$ lần $\\pi$.",
    checks: [
      {
        expr: "2**3/3",
        expect: "8/3",
      },
    ],
    why: "Ta có $V=\\pi\\int_0^2x^2\\,dx=\\pi\\cdot\\frac{8}{3}$.",
  },
  "van-toc-qd": {
    prompt:
      "Một vật chuyển động thẳng với vận tốc $v(t)=t^2-6t+8$ (m/s). Tính quãng đường vật đi được trong $5$ giây đầu.",
    answer: "Vật đi được $\\frac{28}{3}$ mét.",
    checks: [
      {
        expr: "integrate(x**2-6*x+8,(x,0,2))+integrate(-(x**2-6*x+8),(x,2,4))+integrate(x**2-6*x+8,(x,4,5))",
        expect: "28/3",
      },
    ],
    why: "Vận tốc đổi dấu tại $t=2$ và $t=4$ nên quãng đường là $\\int_0^2 v\\,dt-\\int_2^4 v\\,dt+\\int_4^5 v\\,dt=\\frac{20}{3}+\\frac43+\\frac43=\\frac{28}{3}$.",
  },
  "tp-chan-le": {
    prompt:
      "Hàm số $f$ liên tục và là hàm số chẵn trên $\\mathbb{R}$ với $\\int_0^2 f(x)\\,dx=5$. Tính $\\int_{-2}^{2}\\left(2f(x)+3x^3\\right)dx$.",
    answer: "Giá trị bằng $20$.",
    checks: [
      {
        expr: "2*(2*5)+integrate(3*x**3,(x,-2,2))",
        expect: "20",
      },
    ],
    why: "Hàm chẵn nên $\\int_{-2}^2 f(x)\\,dx=2\\cdot5=10$, còn $3x^3$ là hàm lẻ nên tích phân bằng $0$. Do đó kết quả là $2\\cdot10+0=20$.",
  },
  "dt-hai-do-thi": {
    prompt:
      "Cho $m>0$. Hình phẳng giới hạn bởi parabol $y=x^2$ và đường thẳng $y=mx$ có diện tích bằng $\\frac92$. Tìm $m$.",
    answer: "Giá trị cần tìm là $m=3$.",
    checks: [
      {
        expr: "(6*Rational(9,2))**Rational(1,3)",
        expect: "3",
      },
      {
        expr: "integrate(3*x-x**2,(x,0,3))",
        expect: "9/2",
      },
    ],
    why: "Hai đồ thị cắt nhau tại $x=0$ và $x=m$ nên $S=\\int_0^m(mx-x^2)\\,dx=\\frac{m^3}{6}$. Từ $\\frac{m^3}{6}=\\frac92$ suy ra $m^3=27$, tức $m=3$.",
  },
  "tp-huu-ti": {
    prompt: "Tính $\\displaystyle\\int_0^1\\frac{2x+3}{x+1}\\,dx$.",
    answer: "Giá trị bằng $2+\\ln2$.",
    checks: [
      {
        expr: "integrate((2*x+3)/(x+1),(x,0,1))",
        expect: "2+log(2)",
      },
    ],
    why: "Viết $\\frac{2x+3}{x+1}=2+\\frac{1}{x+1}$ nên tích phân là $\\left[2x+\\ln(x+1)\\right]_0^1=2+\\ln2$.",
  },
  "vecto-kg": {
    prompt:
      "Cho $A(1;\\ 2;\\ 0)$, $B(3;\\ 1;\\ 2)$ và $C(4;\\ 4;\\ 1)$. Tìm tọa độ điểm $D$ để $ABCD$ là hình bình hành.",
    answer: "Điểm $D(2;\\ 5;\\ -1)$.",
    checks: [
      {
        expr: "1+4-3",
        expect: "2",
      },
      {
        expr: "2+4-1",
        expect: "5",
      },
      {
        expr: "0+1-2",
        expect: "-1",
      },
    ],
    why: "Hình bình hành $ABCD$ có $\\overrightarrow{AB}=\\overrightarrow{DC}$ nên $D=A+C-B=(1+4-3;\\ 2+4-1;\\ 0+1-2)=(2;\\ 5;\\ -1)$.",
  },
  "mat-phang": {
    prompt:
      "Viết phương trình mặt phẳng trung trực của đoạn thẳng $AB$ với $A(0;\\ 1;\\ -1)$ và $B(2;\\ -1;\\ 1)$.",
    answer: "Phương trình là $x-y+z-1=0$.",
    checks: [
      {
        expr: "sqrt(2**2+(-2)**2+2**2)",
        expect: "2*sqrt(3)",
      },
      {
        expr: "-(1*Rational(0+2,2)-1*Rational(1+(-1),2)+1*Rational(-1+1,2))",
        expect: "-1",
      },
    ],
    why: "Mặt phẳng đi qua trung điểm $M(1;\\ 0;\\ 0)$ và nhận $\\overrightarrow{AB}=(2;\\ -2;\\ 2)$ làm pháp tuyến. Chọn pháp tuyến $(1;\\ -1;\\ 1)$ thì phương trình có dạng $x-y+z+d=0$ với $d=-1$.",
  },
  "duong-cau": {
    prompt:
      "Đường thẳng $d:\\ x=t,\\ y=t,\\ z=t$ cắt mặt cầu $x^2+y^2+z^2=12$ tại hai điểm. Tính khoảng cách giữa hai giao điểm.",
    answer: "Khoảng cách bằng $4\\sqrt3$.",
    checks: [
      {
        expr: "2*sqrt(Rational(12,3))*sqrt(3)",
        expect: "4*sqrt(3)",
      },
    ],
    why: "Thay vào phương trình mặt cầu được $3t^2=12$ nên $t=\\pm2$. Hai giao điểm là $(2;\\ 2;\\ 2)$ và $(-2;\\ -2;\\ -2)$, cách nhau $\\sqrt{3\\cdot4^2}=4\\sqrt3$.",
  },
  "tinh-tich-co-huong": {
    prompt:
      "Tính tích có hướng $\\left[\\vec a,\\vec b\\right]$ với $\\vec a=(1;\\ 0;\\ 2)$ và $\\vec b=(3;\\ 1;\\ -1)$.",
    answer: "Tích có hướng bằng $(-2;\\ 7;\\ 1)$.",
    checks: [
      {
        expr: "Matrix([1,0,2]).cross(Matrix([3,1,-1])).dot(Matrix([0,1,0]))",
        expect: "7",
      },
    ],
    why: "Tọa độ thứ nhất là $0\\cdot(-1)-2\\cdot1=-2$, tọa độ thứ hai là $2\\cdot3-1\\cdot(-1)=7$ và tọa độ thứ ba là $1\\cdot1-0\\cdot3=1$. Phương án $(-2;\\ -7;\\ 1)$ quên đổi dấu ở tọa độ giữa, còn $(2;\\ -7;\\ -1)$ là $\\left[\\vec b,\\vec a\\right]$.",
    ask: {
      kind: "choice",
      options: ["$(-2;\\ 7;\\ 1)$", "$(-2;\\ -7;\\ 1)$", "$(2;\\ -7;\\ -1)$"],
      correct: 0,
    },
  },
  "dien-tich-tam-giac": {
    prompt:
      "Tam giác $ABC$ có $A(1;\\ 0;\\ 1)$, $B(2;\\ 1;\\ 3)$ và $C(0;\\ 2;\\ 1)$. Tính độ dài đường cao hạ từ $A$ xuống cạnh $BC$.",
    answer: "Độ dài bằng $\\frac{\\sqrt{29}}{3}$.",
    checks: [
      {
        expr: "sqrt(Matrix([1,1,2]).cross(Matrix([-1,2,0])).dot(Matrix([1,1,2]).cross(Matrix([-1,2,0]))))/sqrt(9)",
        expect: "sqrt(29)/3",
      },
    ],
    why: "Ta có $\\left[\\overrightarrow{AB},\\overrightarrow{AC}\\right]=(-4;\\ -2;\\ 3)$ nên diện tích là $\\frac{\\sqrt{29}}{2}$. Vì $BC=3$ nên đường cao bằng $\\frac{2S}{BC}=\\frac{\\sqrt{29}}{3}$.",
  },
  "the-tich-hon-tap": {
    prompt:
      "Tứ diện $ABCD$ có $A(1;\\ 0;\\ 0)$, $B(0;\\ 2;\\ 0)$, $C(0;\\ 0;\\ 3)$ và $D(1;\\ 1;\\ 1)$. Tính độ dài đường cao hạ từ $D$ xuống mặt phẳng $(ABC)$.",
    answer: "Độ dài bằng $\\frac{5}{7}$.",
    checks: [
      {
        expr: "3*(abs(Matrix([-1,2,0]).dot(Matrix([-1,0,3]).cross(Matrix([0,1,1]))))/6)/(sqrt(Matrix([-1,2,0]).cross(Matrix([-1,0,3])).dot(Matrix([-1,2,0]).cross(Matrix([-1,0,3]))))/2)",
        expect: "5/7",
      },
    ],
    why: "Thể tích là $V=\\frac16\\left|\\overrightarrow{AB}\\cdot\\left[\\overrightarrow{AC},\\overrightarrow{AD}\\right]\\right|=\\frac56$ và diện tích đáy là $S=\\frac12\\left|\\left[\\overrightarrow{AB},\\overrightarrow{AC}\\right]\\right|=\\frac72$. Do đó chiều cao là $h=\\frac{3V}{S}=\\frac57$.",
  },
  "goc-kc-12": {
    prompt: "Hai vectơ $(1;1;0)$ và $(1;0;0)$ có côsin góc bằng bao nhiêu?",
    answer: "Côsin bằng $\\frac{\\sqrt{2}}{2}$, nên góc bằng $45^\\circ$.",
    why: "Tích vô hướng bằng $1$ và hai độ dài là $\\sqrt{2}$ và $1$. Côsin bằng $\\frac{1}{\\sqrt{2}}$.",
    checks: [
      {
        expr: "1/(sqrt(2)*1)",
        expect: "sqrt(2)/2",
      },
    ],
  },
  "pt-dt-oxyz": {
    prompt:
      "Đường thẳng $d:\\ \\frac{x-1}{2}=\\frac{y+1}{-1}=\\frac{z-3}{3}$ cắt mặt phẳng $(Oxy)$ tại điểm có hoành độ bằng bao nhiêu?",
    answer: "Hoành độ bằng $-1$.",
    checks: [
      {
        expr: "1+2*Rational(0-3,3)",
        expect: "-1",
      },
    ],
    why: "Mặt phẳng $(Oxy)$ có $z=0$ nên $t=\\frac{0-3}{3}=-1$, suy ra $x=1+2\\cdot(-1)=-1$.",
  },
  "doan-thang-oxyz": {
    prompt:
      "Đoạn thẳng $AB$ với $A(1;\\ 2;\\ 3)$ và $B(3;\\ -4;\\ 1)$ cắt mặt phẳng $(Oxz)$ tại $M$. Tính tỉ số $\\frac{MA}{MB}$.",
    answer: "Tỉ số bằng $\\frac{1}{2}$.",
    checks: [
      {
        expr: "Rational(2,2+4)/(1-Rational(2,2+4))",
        expect: "1/2",
      },
    ],
    why: "Điểm $M=A+t\\overrightarrow{AB}$ có tung độ $2-6t=0$ nên $t=\\frac13$. Do đó $MA=\\frac13AB$ và $MB=\\frac23AB$, suy ra tỉ số bằng $\\frac12$.",
  },
  "lap-dt-mp": {
    prompt:
      "Viết phương trình mặt phẳng đi qua $A(1;\\ 0;\\ 0)$, $B(0;\\ 2;\\ 0)$ và vuông góc với mặt phẳng $(P):\\ x+y+z-3=0$.",
    answer: "Phương trình là $2x+y-3z-2=0$.",
    checks: [
      {
        expr: "sqrt(2**2+1**2+(-3)**2)",
        expect: "sqrt(14)",
      },
      {
        expr: "-Matrix([-1,2,0]).cross(Matrix([1,1,1])).dot(Matrix([1,0,0]))",
        expect: "-2",
      },
    ],
    why: "Pháp tuyến cần tìm là $\\left[\\overrightarrow{AB},\\overrightarrow{n_P}\\right]=(2;\\ 1;\\ -3)$ với $\\overrightarrow{AB}=(-1;\\ 2;\\ 0)$ và $\\overrightarrow{n_P}=(1;\\ 1;\\ 1)$. Thay tọa độ $A$ vào $2x+y-3z+d=0$ được $d=-2$.",
  },
  "tich-vo-huong-kg": {
    prompt:
      "Tìm giá trị dương của $m$ để góc giữa $\\vec a=(1;\\ 1;\\ 0)$ và $\\vec b=(m;\\ 0;\\ 1)$ bằng $60^\\circ$.",
    answer: "Giá trị cần tìm là $m=1$.",
    checks: [
      {
        expr: "Max(*solve(4*x**2-2*(x**2+1), x))",
        expect: "1",
      },
    ],
    why: "Từ $\\cos 60^\\circ=\\frac{m}{\\sqrt2\\cdot\\sqrt{m^2+1}}=\\frac12$ ta được $4m^2=2(m^2+1)$, tức $m^2=1$. Vì $m$ dương nên $m=1$ (giá trị $m=-1$ cho góc $120^\\circ$).",
  },
  "goc-hai-dt-kg": {
    prompt:
      "Hai đường thẳng có vectơ chỉ phương $(1;\\ 1;\\ 0)$ và $(-1;\\ 0;\\ 1)$. Góc giữa hai đường thẳng đó bằng bao nhiêu?",
    answer: "Góc bằng $60^\\circ$.",
    checks: [
      {
        expr: "acos(abs(Matrix([1,1,0]).dot(Matrix([-1,0,1])))/(sqrt(2)*sqrt(2)))*180/pi",
        expect: "60",
      },
    ],
    why: "Cô-sin góc giữa hai vectơ là $\\frac{-1}{2}$, nhưng góc giữa hai đường thẳng không tù nên lấy giá trị tuyệt đối $\\frac12$, tức góc là $60^\\circ$ chứ không phải $120^\\circ$.",
    ask: {
      kind: "choice",
      options: ["$60^\\circ$", "$120^\\circ$", "$30^\\circ$"],
      correct: 0,
    },
  },
  "song-song-vuong-goc-mp": {
    prompt:
      "Cho ba mặt phẳng $(P):\\ x+y-2z+1=0$, $(Q):\\ 2x+2y-4z+3=0$ và $(R):\\ x-y+z=0$. Xét tính đúng sai của từng ý.",
    answer: "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    checks: [
      {
        expr: "1*1+1*(-1)+(-2)*1",
        expect: "-2",
      },
      {
        expr: "abs(3-2)/sqrt(2**2+2**2+4**2)",
        expect: "sqrt(6)/12",
      },
    ],
    why: "Hai pháp tuyến $(1;\\ 1;\\ -2)$ và $(2;\\ 2;\\ -4)$ cùng phương, mà $\\frac12\\neq\\frac13$ nên $(P)$ song song và không trùng $(Q)$. Tích vô hướng hai pháp tuyến của $(P)$ và $(R)$ là $-2\\neq0$ nên không vuông góc, và khoảng cách giữa $(P)$ và $(Q)$ là $\\frac{|3-2|}{\\sqrt{24}}=\\frac{1}{2\\sqrt6}$.",
    ask: {
      kind: "truefalse",
      statements: [
        "Hai mặt phẳng $(P)$ và $(Q)$ song song với nhau.",
        "Hai mặt phẳng $(P)$ và $(R)$ vuông góc với nhau.",
        "Hai mặt phẳng $(P)$ và $(Q)$ trùng nhau.",
        "Khoảng cách giữa $(P)$ và $(Q)$ bằng $\\frac{1}{2\\sqrt6}$.",
      ],
      truth: [true, false, false, true],
    },
  },
  "duong-mat-quan-he": {
    prompt:
      "Đường thẳng $d:\\ x=1+t,\\ y=a+mt,\\ z=3-2t$ nằm trong mặt phẳng $(P):\\ x+y+z-6=0$. Tính $a+m$.",
    answer: "Tổng bằng $a+m=3$.",
    checks: [
      {
        expr: "solve(1+x-2, x)[0]+solve(1+x+3-6, x)[0]",
        expect: "3",
      },
    ],
    why: "Chỉ phương của $d$ vuông góc với pháp tuyến nên $1+m-2=0$, tức $m=1$. Điểm $(1;\\ a;\\ 3)$ thuộc $(P)$ nên $1+a+3-6=0$, tức $a=2$.",
  },
  "duong-cat-hai-dt": {
    prompt:
      "Cho $d_1:\\ x=t;\\ y=0;\\ z=0$ và $d_2:\\ x=1;\\ y=-3+s;\\ z=-1+s$. Đường vuông góc chung của $d_1$ và $d_2$ cắt $d_2$ tại điểm có tung độ bằng bao nhiêu?",
    answer: "Tung độ bằng $-1$.",
    checks: [
      {
        expr: "-3+solve((x-3)+(x-1), x)[0]",
        expect: "-1",
      },
    ],
    why: "Gọi $P(t;\\ 0;\\ 0)$ và $Q(1;\\ -3+s;\\ -1+s)$. Điều kiện $\\overrightarrow{PQ}\\perp(1;\\ 0;\\ 0)$ cho $t=1$, và $\\overrightarrow{PQ}\\perp(0;\\ 1;\\ 1)$ cho $2s-4=0$, nên $s=2$ và tung độ của $Q$ là $-1$.",
  },
  "kc-hai-dt": {
    prompt:
      "Tính khoảng cách giữa $\\Delta_1$ qua $O(0;\\ 0;\\ 0)$ với $\\vec{u_1}=(2;\\ 1;\\ 2)$ và $\\Delta_2$ qua $B(1;\\ 1;\\ 4)$ với $\\vec{u_2}=(1;\\ 2;\\ -2)$.",
    answer: "Khoảng cách bằng $\\frac{4}{3}$.",
    checks: [
      {
        expr: "abs(Matrix([1,1,4]).dot(Matrix([2,1,2]).cross(Matrix([1,2,-2]))))/sqrt(81)",
        expect: "4/3",
      },
    ],
    why: "Ta có $\\left[\\vec{u_1},\\vec{u_2}\\right]=(-6;\\ 6;\\ 3)$ có độ dài $9$ và $\\overrightarrow{OB}\\cdot\\left[\\vec{u_1},\\vec{u_2}\\right]=12$, nên khoảng cách bằng $\\frac{12}{9}=\\frac43$.",
  },
  "hinh-chieu-dx": {
    prompt:
      "Điểm $N$ đối xứng với $M(1;\\ 2;\\ 3)$ qua mặt phẳng $(P):\\ 2x-y+2z-3=0$. Tính độ dài $MN$.",
    answer: "Độ dài bằng $2$.",
    checks: [
      {
        expr: "2*abs(2*1-2+2*3-3)/sqrt(2**2+(-1)**2+2**2)",
        expect: "2",
      },
    ],
    why: "Khoảng cách từ $M$ đến $(P)$ bằng $\\frac{|2-2+6-3|}{3}=1$. Vì $M$ và $N$ đối xứng qua $(P)$ nên $MN=2\\cdot1=2$.",
  },
  "mat-cau-tx": {
    prompt:
      "Mặt cầu tâm $I(1;\\ 1;\\ 2)$ bán kính $\\sqrt{13}$ cắt mặt phẳng $(P):\\ 2x-y+2z+1=0$ theo một đường tròn. Tính bán kính của đường tròn đó.",
    answer: "Bán kính bằng $3$.",
    checks: [
      {
        expr: "sqrt(13-(abs(2*1-1+2*2+1)/3)**2)",
        expect: "3",
      },
    ],
    why: "Khoảng cách từ $I$ đến $(P)$ là $\\frac{|2-1+4+1|}{3}=2$ nên bán kính đường tròn là $r=\\sqrt{13-4}=3$.",
  },
  "cuc-tri-hieu-oxyz": {
    prompt:
      "Cho $(P):\\ z=0$ và hai điểm $A(1;\\ 0;\\ 2)$, $B(3;\\ 0;\\ 4)$ nằm cùng phía đối với $(P)$. Tìm giá trị nhỏ nhất của $MA+MB$ khi $M\\in(P)$.",
    answer: "Giá trị nhỏ nhất bằng $2\\sqrt{10}$.",
    checks: [
      {
        expr: "sqrt((3-1)**2+(0-0)**2+(-4-2)**2)",
        expect: "2*sqrt(10)",
      },
    ],
    why: "Lấy $B'(3;\\ 0;\\ -4)$ đối xứng với $B$ qua $(P)$ thì $MA+MB=MA+MB'\\ge AB'=\\sqrt{2^2+0^2+6^2}=2\\sqrt{10}$.",
  },
  "mp-chua-dt-cuc-tri": {
    prompt:
      "Cho $A(2;\\ 0;\\ 3)$ và đường thẳng $d:\\ x=t,\\ y=t,\\ z=0$. Viết phương trình mặt phẳng chứa $d$ và cách $A$ một khoảng lớn nhất.",
    answer: "Phương trình là $x-y+3z=0$.",
    checks: [
      {
        expr: "sqrt(1**2+(-1)**2+3**2)",
        expect: "sqrt(11)",
      },
      {
        expr: "Matrix([2,0,3]).dot(Matrix([1,1,0]))/2",
        expect: "1",
      },
    ],
    why: "Hình chiếu của $A$ lên $d$ là $H(1;\\ 1;\\ 0)$ ứng với $t=1$. Mặt phẳng cách $A$ xa nhất nhận $\\overrightarrow{HA}=(1;\\ -1;\\ 3)$ làm pháp tuyến và đi qua $H$, nên có phương trình $x-y+3z=0$.",
  },
  "cuc-tri-mat-cau": {
    prompt:
      "Cho $B(3;\\ 0;\\ 0)$. Điểm $M$ thỏa mãn $OM=2MB$ chạy trên một mặt cầu. Tìm giá trị nhỏ nhất của $OM$.",
    answer: "Giá trị nhỏ nhất bằng $2$.",
    checks: [
      {
        expr: "4-sqrt(4**2-12)",
        expect: "2",
      },
    ],
    why: "Từ $OM^2=4MB^2$ ta được $(x-4)^2+y^2+z^2=4$, là mặt cầu tâm $I(4;\\ 0;\\ 0)$ bán kính $2$. Do đó $OM$ nhỏ nhất bằng $OI-2=4-2=2$.",
  },
  "vdc-dung-hinh-oxyz": {
    prompt:
      "Mặt cầu có tâm $I(a;\\ 0;\\ 0)$ với $a>0$, tiếp xúc với mặt phẳng $(Oyz)$ và đi qua $A(1;\\ 2;\\ 2)$. Tính bán kính của mặt cầu.",
    answer: "Bán kính bằng $\\frac{9}{2}$.",
    checks: [
      {
        expr: "solve((1-x)**2+2**2+2**2-x**2, x)[0]",
        expect: "9/2",
      },
    ],
    why: "Mặt cầu tiếp xúc $(Oyz)$ nên $R=a$. Điểm $A$ thuộc mặt cầu nên $(1-a)^2+4+4=a^2$, suy ra $9-2a=0$ và $a=\\frac92$.",
  },
  "vdc-cuc-tri-binh-phuong": {
    prompt:
      "Cho $A(0;\\ 1;\\ 2)$, $B(4;\\ 1;\\ 2)$ và trục $Ox$. Tìm giá trị nhỏ nhất của $MA^2+MB^2$ khi $M$ chạy trên trục $Ox$.",
    answer: "Giá trị nhỏ nhất bằng $18$.",
    checks: [
      {
        expr: "2*(1**2+2**2)+Rational(4**2,2)",
        expect: "18",
      },
    ],
    why: "Với $I(2;\\ 1;\\ 2)$ là trung điểm $AB$ ta có $MA^2+MB^2=2MI^2+\\frac{AB^2}{2}$. Khi $M$ chạy trên $Ox$ thì $MI^2$ nhỏ nhất bằng $1+4=5$, nên giá trị nhỏ nhất là $2\\cdot5+\\frac{16}{2}=18$.",
  },
  "ung-dung-oxyz-thuc-te": {
    prompt:
      "Hai máy bay không người lái bay cùng một độ cao (đơn vị tọa độ là mét), vị trí sau $t$ giây là $P_1(4t;\\ 0;\\ 1)$ và $P_2(0;\\ 10-3t;\\ 1)$. Tính khoảng cách nhỏ nhất giữa hai máy bay.",
    answer: "Khoảng cách nhỏ nhất bằng $8$ m.",
    checks: [
      {
        expr: "sqrt(100-60**2/(4*25))",
        expect: "8",
      },
    ],
    why: "Ta có $P_1P_2^2=16t^2+(10-3t)^2=25t^2-60t+100$, nhỏ nhất bằng $100-\\frac{60^2}{4\\cdot25}=64$ khi $t=\\frac65$. Vậy khoảng cách nhỏ nhất là $8$ m.",
  },
  "khoang-12": {
    prompt:
      "Thời gian chạy (phút) của $20$ học sinh được ghép nhóm: $[0;\\ 5)$ có $4$ học sinh, $[5;\\ 10)$ có $8$ học sinh, $[10;\\ 15)$ có $6$ học sinh và $[15;\\ 20)$ có $2$ học sinh. Tính khoảng tứ phân vị.",
    answer: "Khoảng tứ phân vị bằng $\\frac{55}{8}$.",
    checks: [
      {
        expr: "Rational(25,2)-(5+Rational(5-4,8)*5)",
        expect: "55/8",
      },
    ],
    why: "Ta có $Q_1=5+\\frac{5-4}{8}\\cdot5=\\frac{45}{8}$ và $Q_3=10+\\frac{15-12}{6}\\cdot5=\\frac{25}{2}$, nên $Q_3-Q_1=\\frac{25}{2}-\\frac{45}{8}=\\frac{55}{8}$.",
  },
  "lech-chuan": {
    prompt:
      "Thời gian chờ (phút) của khách được ghép nhóm: $[10;\\ 20)$ có $5$ khách, $[20;\\ 30)$ có $10$ khách và $[30;\\ 40)$ có $5$ khách. Tính độ lệch chuẩn.",
    answer: "Độ lệch chuẩn bằng $5\\sqrt2$.",
    checks: [
      {
        expr: "sqrt(Rational(5*(15-25)**2+10*(25-25)**2+5*(35-25)**2,20))",
        expect: "5*sqrt(2)",
      },
    ],
    why: "Giá trị đại diện $15$, $25$, $35$ có trung bình $25$ nên phương sai là $\\frac{5\\cdot100+10\\cdot0+5\\cdot100}{20}=50$ và độ lệch chuẩn là $\\sqrt{50}=5\\sqrt2$.",
  },
  "trung-vi-nhom": {
    prompt:
      "Bốn nhóm $[0;\\ 10)$, $[10;\\ 20)$, $[20;\\ 30)$, $[30;\\ 40)$ có tần số $5;\\ 12;\\ 8;\\ 5$. Tính trung vị $Q_2$.",
    answer: "Trung vị bằng $\\frac{55}{3}$.",
    checks: [
      {
        expr: "10+Rational(15-5,12)*10",
        expect: "55/3",
      },
    ],
    why: "Cỡ mẫu là $n=30$ nên cần tần số tích lũy $15$. Nhóm $[10;\\ 20)$ chứa trung vị vì tần số tích lũy tăng từ $5$ lên $17$, và $Q_2=10+\\frac{15-5}{12}\\cdot10=\\frac{55}{3}$.",
  },
  "phuong-sai-ngan": {
    prompt:
      "Mẫu ghép nhóm có $n=10$, $\\sum f_ix_i=50$ và $\\sum f_ix_i^2=290$. Tính độ lệch chuẩn.",
    answer: "Độ lệch chuẩn bằng $2$.",
    checks: [
      {
        expr: "sqrt(Rational(290,10)-(Rational(50,10))**2)",
        expect: "2",
      },
    ],
    why: "Số trung bình là $\\bar x=5$ và phương sai là $\\frac{290}{10}-5^2=4$, nên độ lệch chuẩn là $\\sqrt4=2$.",
  },
  "so-sanh-hai-mau": {
    prompt:
      "Hai chi nhánh $X$ và $Y$ có giá trị đại diện của doanh thu (triệu đồng) là $10;\\ 20;\\ 30$. Tần số lần lượt là $3;\\ 4;\\ 3$ ở chi nhánh $X$ và $5;\\ 0;\\ 5$ ở chi nhánh $Y$. Xét tính đúng sai của từng ý.",
    answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    checks: [
      {
        expr: "Rational(3*(10-20)**2+3*(30-20)**2,10)",
        expect: "60",
      },
      {
        expr: "Rational(5*(10-20)**2+5*(30-20)**2,10)",
        expect: "100",
      },
    ],
    why: "Cả hai chi nhánh có trung bình $20$. Phương sai của $X$ là $\\frac{3\\cdot100+3\\cdot100}{10}=60$ còn của $Y$ là $\\frac{5\\cdot100+5\\cdot100}{10}=100$, nên $Y$ phân tán hơn chứ không ổn định hơn.",
    ask: {
      kind: "truefalse",
      statements: [
        "Hai chi nhánh có cùng số trung bình bằng $20$.",
        "Phương sai của chi nhánh $X$ bằng $40$.",
        "Phương sai của chi nhánh $Y$ bằng $100$.",
        "Chi nhánh $Y$ ổn định hơn chi nhánh $X$.",
      ],
      truth: [true, false, true, false],
    },
  },
  "bien-doi-mau": {
    prompt:
      "Nhiệt độ (độ C) của một thành phố trong tháng có độ lệch chuẩn $5$. Đổi sang độ F theo công thức $F=1{,}8C+32$. Tính độ lệch chuẩn mới.",
    answer: "Độ lệch chuẩn bằng $9$.",
    checks: [
      {
        expr: "Rational(18,10)*5",
        expect: "9",
      },
    ],
    why: "Cộng $32$ vào mọi giá trị không đổi độ lệch chuẩn, còn nhân với $1{,}8$ làm độ lệch chuẩn nhân $1{,}8$, nên độ lệch chuẩn mới là $1{,}8\\cdot5=9$.",
  },
  "co-dieu-kien": {
    prompt:
      "Gieo độc lập hai xúc xắc cân đối, phân biệt được. Biết tích hai số chấm là số chẵn, tính xác suất để tổng hai số chấm bằng $7$.",
    answer: "Xác suất bằng $\\frac{2}{9}$.",
    checks: [
      {
        expr: "Rational(6,36)/Rational(27,36)",
        expect: "2/9",
      },
    ],
    why: "Tích lẻ chỉ khi cả hai mặt đều lẻ, có $3\\cdot3=9$ kết quả, nên tích chẵn có $36-9=27$ kết quả. Cả $6$ kết quả có tổng $7$ đều có một mặt chẵn nên xác suất là $\\frac{6}{27}=\\frac29$.",
  },
  "toan-phan": {
    prompt:
      "Ba phân xưởng sản xuất lần lượt $50\\%$, $30\\%$ và $20\\%$ số sản phẩm, với tỉ lệ sản phẩm lỗi tương ứng là $1\\%$, $2\\%$ và $5\\%$. Chọn ngẫu nhiên một sản phẩm. Tính xác suất sản phẩm đó bị lỗi.",
    answer: "Xác suất bằng $0{,}021$.",
    checks: [
      {
        expr: "Rational(50,100)*Rational(1,100)+Rational(30,100)*Rational(2,100)+Rational(20,100)*Rational(5,100)",
        expect: "21/1000",
      },
    ],
    why: "Theo công thức xác suất toàn phần, $P=0{,}5\\cdot0{,}01+0{,}3\\cdot0{,}02+0{,}2\\cdot0{,}05=0{,}005+0{,}006+0{,}01=0{,}021$.",
  },
  bayes: {
    prompt:
      "Có $30\\%$ học sinh học thêm. Trong nhóm học thêm có $80\\%$ đạt loại khá, trong nhóm không học thêm có $50\\%$ đạt loại khá. Chọn ngẫu nhiên một học sinh đạt loại khá. Xác suất học sinh đó có học thêm bằng bao nhiêu?",
    answer: "Xác suất bằng $\\frac{24}{59}$.",
    checks: [
      {
        expr: "Rational(30,100)*Rational(80,100)/(Rational(30,100)*Rational(80,100)+Rational(70,100)*Rational(50,100))",
        expect: "24/59",
      },
    ],
    why: "Theo công thức Bayes, $P=\\frac{0{,}3\\cdot0{,}8}{0{,}3\\cdot0{,}8+0{,}7\\cdot0{,}5}=\\frac{0{,}24}{0{,}59}=\\frac{24}{59}$. Phương án $\\frac45$ đảo ngược điều kiện, còn $\\frac{6}{25}$ chỉ lấy tử số $0{,}24$ mà quên chia cho xác suất đạt khá.",
    ask: {
      kind: "choice",
      options: ["$\\frac{24}{59}$", "$\\frac45$", "$\\frac{6}{25}$"],
      correct: 0,
    },
  },
  "cong-thuc-nhan": {
    prompt:
      "Một hộp có $4$ bi đỏ và $6$ bi xanh. Lấy lần lượt $3$ bi, không hoàn lại. Tính xác suất cả ba bi đều là bi xanh.",
    answer: "Xác suất bằng $\\frac{1}{6}$.",
    checks: [
      {
        expr: "Rational(6,10)*Rational(5,9)*Rational(4,8)",
        expect: "1/6",
      },
    ],
    why: "Áp dụng công thức nhân cho ba lần lấy: $P=\\frac{6}{10}\\cdot\\frac{5}{9}\\cdot\\frac{4}{8}=\\frac{120}{720}=\\frac16$.",
  },
  "doc-lap-12": {
    prompt:
      "Hai xạ thủ bắn độc lập vào cùng một bia, xác suất trúng của người thứ nhất là $0{,}7$ và của người thứ hai là $0{,}8$. Xét tính đúng sai của từng ý.",
    answer: "Ý a đúng, ý b đúng, ý c sai, ý d đúng.",
    checks: [
      {
        expr: "Rational(7,10)*Rational(2,10)+Rational(3,10)*Rational(8,10)",
        expect: "19/50",
      },
      {
        expr: "1-Rational(3,10)*Rational(2,10)",
        expect: "47/50",
      },
    ],
    why: "Ta có $0{,}7\\cdot0{,}8=0{,}56$ và $0{,}3\\cdot0{,}2=0{,}06$. Xác suất đúng một người trúng là $0{,}7\\cdot0{,}2+0{,}3\\cdot0{,}8=0{,}38$ chứ không phải $0{,}5$, và xác suất ít nhất một người trúng là $1-0{,}06=0{,}94$.",
    ask: {
      kind: "truefalse",
      statements: [
        "Xác suất cả hai cùng trúng bằng $0{,}56$.",
        "Xác suất cả hai cùng trượt bằng $0{,}06$.",
        "Xác suất có đúng một người trúng bằng $0{,}5$.",
        "Xác suất có ít nhất một người trúng bằng $0{,}94$.",
      ],
      truth: [true, true, false, true],
    },
  },
  "bayes-cay": {
    prompt:
      "Một bệnh có tỉ lệ mắc $\\frac{1}{100}$. Xét nghiệm cho kết quả dương tính với người bệnh có xác suất $\\frac{9}{10}$ và với người không bệnh có xác suất $\\frac{1}{10}$. Một người xét nghiệm hai lần độc lập và cả hai lần đều dương tính. Tính xác suất người đó mắc bệnh.",
    answer: "Xác suất bằng $\\frac{9}{20}$.",
    checks: [
      {
        expr: "Rational(1,100)*Rational(9,10)**2/(Rational(1,100)*Rational(9,10)**2+Rational(99,100)*Rational(1,10)**2)",
        expect: "9/20",
      },
    ],
    why: "Nhánh có bệnh là $\\frac{1}{100}\\cdot\\left(\\frac{9}{10}\\right)^2=\\frac{81}{10000}$ và nhánh không bệnh là $\\frac{99}{100}\\cdot\\left(\\frac{1}{10}\\right)^2=\\frac{99}{10000}$. Vậy xác suất là $\\frac{81}{81+99}=\\frac{9}{20}$.",
  },
  "z-test": {
    prompt:
      "Mẫu có $\\bar x=53$, $\\mu_0=50$, $\\sigma=5$ và $n=25$. Tính $z$.",
    answer: "Thống kê bằng $z=3$.",
    why: "Sai số chuẩn là $\\frac{5}{\\sqrt{25}}=1$, nên $z=\\frac{53-50}{1}=3$.",
    checks: [
      {
        expr: "(53-50)/(5/sqrt(25))",
        expect: "3",
      },
    ],
  },
  "t-test": {
    prompt: "Mẫu $n=16$ có $\\bar x=12$, $\\mu_0=10$ và $s=4$. Tính $t$.",
    answer: "Thống kê bằng $t=2$.",
    why: "Sai số chuẩn là $\\frac{4}{\\sqrt{16}}=1$, nên $t=\\frac{12-10}{1}=2$.",
    checks: [
      {
        expr: "(12-10)/(4/sqrt(16))",
        expect: "2",
      },
    ],
  },
  "f-test": {
    prompt:
      "Hai mẫu có $s_1^2=18$ và $s_2^2=6$. Tính $F$ với phương sai lớn hơn đặt ở tử.",
    answer: "Thống kê bằng $F=3$.",
    why: "Lấy phương sai lớn chia cho phương sai nhỏ. Ta tính được $F=\\frac{18}{6}=3$.",
    checks: [
      {
        expr: "18/6",
        expect: "3",
      },
    ],
  },
};

export default fourth;
