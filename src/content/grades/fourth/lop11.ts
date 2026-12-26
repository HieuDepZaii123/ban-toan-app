import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 11, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "goc-lg": {
    prompt:
      "Cho $\\sin x=\\frac35$ và $\\frac{\\pi}{2}<x<\\pi$. Giá trị của $\\cos x$ là bao nhiêu?",
    answer: "Côsin bằng $-\\frac45$.",
    checks: [
      {
        expr: "-sqrt(1-Rational(3,5)**2)",
        expect: "Rational(-4,5)",
      },
    ],
    why: "Từ $\\sin^2x+\\cos^2x=1$ suy ra $\\cos^2x=\\frac{16}{25}$; góc thuộc góc phần tư thứ hai nên côsin mang dấu âm.",
    ask: {
      kind: "choice",
      options: ["$-\\frac45$", "$\\frac45$", "$-\\frac35$"],
      correct: 0,
    },
  },
  "cong-thuc": {
    prompt:
      "Cho $a$, $b$ là hai góc nhọn với $\\sin a=\\frac45$ và $\\cos b=\\frac{5}{13}$. Tính $\\sin(a+b)$.",
    answer: "Giá trị bằng $\\frac{56}{65}$.",
    checks: [
      {
        expr: "Rational(4,5)*Rational(5,13)+sqrt(1-Rational(4,5)**2)*sqrt(1-Rational(5,13)**2)",
        expect: "Rational(56,65)",
      },
    ],
    why: "Hai góc nhọn nên $\\cos a=\\frac35$ và $\\sin b=\\frac{12}{13}$, do đó $\\sin(a+b)=\\frac45\\cdot\\frac{5}{13}+\\frac35\\cdot\\frac{12}{13}=\\frac{56}{65}$.",
  },
  "do-thi-lg": {
    prompt: "Cho hàm số $y=2\\cos 3x-1$. Xét tính đúng sai của từng ý.",
    answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    checks: [
      {
        expr: "2*cos(3*(2*pi/3))-1",
        expect: "1",
      },
    ],
    why: "Vì $-1\\le\\cos 3x\\le1$ nên $y\\in[-3;\\ 1]$, chu kỳ là $\\frac{2\\pi}{3}$, hàm số là hàm chẵn và giá trị lớn nhất chỉ bằng $1$ chứ không bằng $2$.",
    ask: {
      kind: "truefalse",
      statements: [
        "Tập giá trị của hàm số là $[-3;\\ 1]$.",
        "Hàm số tuần hoàn với chu kỳ $\\frac{2\\pi}{3}$.",
        "Hàm số là hàm lẻ.",
        "Giá trị lớn nhất của hàm số bằng $2$.",
      ],
      truth: [true, true, false, false],
    },
  },
  "pt-lg": {
    prompt:
      "Giải $\\sin 2x=\\frac{\\sqrt3}{2}$. Tính tổng các nghiệm thuộc đoạn $[0;\\ \\pi]$.",
    answer: "Tổng các nghiệm bằng $\\frac{\\pi}{2}$.",
    checks: [
      {
        expr: "asin(sqrt(3)/2)/2+(pi-asin(sqrt(3)/2))/2",
        expect: "pi/2",
      },
    ],
    why: "Ta có $2x=\\frac{\\pi}{3}+k2\\pi$ hoặc $2x=\\frac{2\\pi}{3}+k2\\pi$ nên $x=\\frac{\\pi}{6}+k\\pi$ hoặc $x=\\frac{\\pi}{3}+k\\pi$; trong $[0;\\ \\pi]$ chỉ còn $\\frac{\\pi}{6}$ và $\\frac{\\pi}{3}$.",
  },
  "pt-asin-bcos": {
    prompt:
      "Tìm giá trị dương nhỏ nhất của $m$ để phương trình $m\\sin x-\\cos x=2$ có nghiệm.",
    answer: "Giá trị cần tìm là $m=\\sqrt3$.",
    checks: [
      {
        expr: "sqrt(2**2-1)",
        expect: "sqrt(3)",
      },
    ],
    why: "Điều kiện có nghiệm là $m^2+1\\ge2^2=4$, tức $m^2\\ge3$; với $m>0$ giá trị nhỏ nhất là $\\sqrt3$.",
    ask: {
      kind: "choice",
      options: ["$\\sqrt3$", "$3$", "$\\sqrt5$"],
      correct: 0,
    },
  },
  "pt-bac-hai-lg": {
    prompt:
      "Phương trình $2\\cos^2x-3\\cos x+m=0$ có nghiệm $x=0$. Tìm $m$ và giá trị còn lại của $\\cos x$ thỏa phương trình.",
    answer: "Có $m=1$ và giá trị còn lại là $\\cos x=\\frac12$.",
    checks: [
      {
        expr: "Min(*solve(2*x**2-3*x+(3*1-2*1**2), x))",
        expect: "Rational(1,2)",
      },
    ],
    why: "Thay $x=0$ thì $\\cos x=1$ nên $2-3+m=0$ và $m=1$; phương trình $2t^2-3t+1=0$ có hai nghiệm $t=1$ và $t=\\frac12$.",
  },
  "nghiem-trong-khoang": {
    prompt:
      "Tính tổng các nghiệm của phương trình $\\sin\\left(x-\\frac{\\pi}{3}\\right)=\\frac12$ trong đoạn $[0;\\ 2\\pi]$.",
    answer: "Tổng các nghiệm bằng $\\frac{5\\pi}{3}$.",
    checks: [
      {
        expr: "(pi/6+pi/3)+(5*pi/6+pi/3)",
        expect: "5*pi/3",
      },
    ],
    why: "Đặt $u=x-\\frac{\\pi}{3}$ thì $u\\in\\left[-\\frac{\\pi}{3};\\ \\frac{5\\pi}{3}\\right]$ và $\\sin u=\\frac12$ cho $u=\\frac{\\pi}{6}$ hoặc $u=\\frac{5\\pi}{6}$, tức $x=\\frac{\\pi}{2}$ hoặc $x=\\frac{7\\pi}{6}$.",
  },
  "gtln-lg": {
    prompt: "Giá trị nhỏ nhất của $y=\\cos^2x+\\cos x+1$ bằng bao nhiêu?",
    answer: "Giá trị nhỏ nhất bằng $\\frac34$.",
    checks: [
      {
        expr: "(-Rational(1,2))**2+(-Rational(1,2))+1",
        expect: "Rational(3,4)",
      },
    ],
    why: "Đặt $t=\\cos x\\in[-1;\\ 1]$ thì $y=t^2+t+1$ đạt nhỏ nhất tại đỉnh $t=-\\frac12$ nằm trong đoạn, cho $\\frac14-\\frac12+1=\\frac34$; hai đầu mút chỉ cho $1$ và $3$.",
    ask: {
      kind: "choice",
      options: ["$\\frac34$", "$1$", "$\\frac14$"],
      correct: 0,
    },
  },
  "cap-so": {
    prompt:
      "Cấp số cộng $(u_n)$ có $u_1+u_5=14$ và $u_2\\cdot u_4=45$, công sai $d>0$. Tìm $u_1$.",
    answer: "Số hạng đầu bằng $3$.",
    checks: [
      {
        expr: "7-2*sqrt(49-45)",
        expect: "3",
      },
    ],
    why: "Vì $u_1+u_5=2u_3$ nên $u_3=7$; khi đó $u_2u_4=(7-d)(7+d)=49-d^2=45$ cho $d=2$ và $u_1=7-2d=3$.",
  },
  "don-dieu": {
    prompt:
      "Dãy $u_n=\\frac{an+1}{n+2}$ với $a$ nguyên. Tìm giá trị nhỏ nhất của $a$ để dãy là dãy tăng.",
    answer: "Giá trị nhỏ nhất là $a=1$.",
    checks: [
      {
        expr: "floor(Rational(1,2))+1",
        expect: "1",
      },
    ],
    why: "Tính được $u_{n+1}-u_n=\\frac{2a-1}{(n+2)(n+3)}$ nên dãy tăng khi $2a-1>0$, tức $a>\\frac12$; số nguyên nhỏ nhất là $1$.",
  },
  "gh-day": {
    prompt: "Tính $\\lim\\left(\\sqrt{n^2+3n}-n\\right)$.",
    answer: "Giới hạn bằng $\\frac32$.",
    checks: [
      {
        expr: "limit(sqrt(n**2+3*n)-n, n, oo)",
        expect: "Rational(3,2)",
      },
    ],
    why: "Nhân liên hợp được $\\frac{3n}{\\sqrt{n^2+3n}+n}=\\frac{3}{\\sqrt{1+\\frac3n}+1}$, và biểu thức này tiến tới $\\frac32$.",
  },
  "gh-ham": {
    prompt:
      "Tìm $a$ để $\\lim_{x\\to2}\\frac{x^2+ax-6}{x-2}$ là một số hữu hạn, rồi tính giới hạn đó.",
    answer: "Có $a=1$ và giới hạn bằng $5$.",
    checks: [
      {
        expr: "limit((x**2+((6-4)/2)*x-6)/(x-2), x, 2)",
        expect: "5",
      },
    ],
    why: "Tử phải triệt tiêu tại $x=2$ nên $4+2a-6=0$ và $a=1$; khi đó $x^2+x-6=(x-2)(x+3)$ và giới hạn bằng $2+3=5$.",
  },
  "lien-tuc": {
    prompt:
      "Hàm số $f(x)=\\frac{x^2-x-6}{x-3}$ khi $x\\ne3$ và $f(3)=2m+1$. Tìm $m$ để $f$ liên tục tại $x=3$.",
    answer: "Giá trị cần tìm là $m=2$.",
    checks: [
      {
        expr: "Max(*solve(2*m+1-limit((x**2-x-6)/(x-3), x, 3), m))",
        expect: "2",
      },
    ],
    why: "Với $x\\ne3$ ta có $f(x)=x+2$ nên giới hạn tại $3$ bằng $5$; liên tục khi $2m+1=5$, tức $m=2$.",
  },
  "phep-tinh-log": {
    prompt: "Cho $a=\\log_23$. Biểu diễn $\\log_{12}18$ theo $a$.",
    answer: "Ta có $\\log_{12}18=\\frac{1+2a}{2+a}$.",
    checks: [
      {
        expr: "floor(10**6*log(18)/log(12))",
        expect: "floor(10**6*(1+2*log(3,2))/(2+log(3,2)))",
      },
    ],
    why: "Đổi sang cơ số $2$: $\\log_218=1+2\\log_23=1+2a$ và $\\log_212=2+\\log_23=2+a$, nên thương là $\\frac{1+2a}{2+a}$.",
    ask: {
      kind: "choice",
      options: [
        "$\\frac{1+2a}{2+a}$",
        "$\\frac{2+a}{1+2a}$",
        "$\\frac{1+a}{2+a}$",
      ],
      correct: 0,
    },
  },
  "ham-mu": {
    prompt:
      "Hàm số $y=\\log_3(x^2-2x+m)$ có tập xác định là $\\mathbb{R}$ khi và chỉ khi $m$ thỏa điều kiện nào?",
    answer: "Điều kiện là $m>1$.",
    checks: [
      {
        expr: "Max(*solve(2**2-4*m, m))",
        expect: "1",
      },
    ],
    why: "Cần $x^2-2x+m>0$ với mọi $x$, tức $\\Delta'=1-m<0$; với $m=1$ biểu thức bằng $(x-1)^2$ vẫn bằng $0$ tại $x=1$ nên phải loại.",
    ask: {
      kind: "choice",
      options: ["$m>1$", "$m\\ge1$", "$m<1$"],
      correct: 0,
    },
  },
  "pt-log": {
    prompt: "Giải phương trình $\\log_2(x-1)+\\log_2(x+1)=3$.",
    answer: "Nghiệm là $x=3$.",
    checks: [
      {
        expr: "Max(*solve(x**2-1-2**3, x))",
        expect: "3",
      },
    ],
    why: "Điều kiện $x>1$; gộp logarit được $x^2-1=8$ nên $x=3$ hoặc $x=-3$, và $x=-3$ không thỏa điều kiện.",
  },
  "pt-mu-an-phu": {
    prompt: "Giải $2^{2x+1}-9\\cdot2^x+4=0$. Tổng các nghiệm bằng bao nhiêu?",
    answer: "Tổng các nghiệm bằng $1$.",
    checks: [
      {
        expr: "log(4,2)+log(Rational(1,2),2)",
        expect: "1",
      },
    ],
    why: "Đặt $t=2^x>0$ được $2t^2-9t+4=0$ nên $t=4$ hoặc $t=\\frac12$, tức $x=2$ hoặc $x=-1$.",
  },
  "bpt-log-dk": {
    prompt:
      "Giải bất phương trình $\\log_{\\frac12}(x-1)>\\log_{\\frac12}(2x-4)$.",
    answer: "Tập nghiệm là $x>3$.",
    checks: [
      {
        expr: "Max(*solve(x-1-(2*x-4), x))",
        expect: "3",
      },
    ],
    why: "Điều kiện $x>2$; cơ số $\\frac12$ nhỏ hơn $1$ nên đổi chiều được $x-1<2x-4$, tức $x>3$, thỏa điều kiện.",
    ask: {
      kind: "choice",
      options: ["$x>3$", "$2<x<3$", "$x>2$"],
      correct: 0,
    },
  },
  "ung-dung-mu-log": {
    prompt:
      "Gửi $200$ triệu đồng với lãi suất $6\\%$ mỗi năm theo lãi kép. Sau ít nhất bao nhiêu năm số tiền vượt $300$ triệu đồng?",
    answer: "Sau ít nhất $7$ năm.",
    checks: [
      {
        expr: "ceiling(log(Rational(3,2))/log(Rational(106,100)))",
        expect: "7",
      },
    ],
    why: "Cần $1{,}06^n>1{,}5$ nên $n>\\frac{\\ln1{,}5}{\\ln1{,}06}\\approx6{,}96$; số nguyên nhỏ nhất là $7$.",
  },
  "so-sanh-mu-log": {
    prompt:
      "Trong ba số $a=2^{0{,}5}$, $b=\\log_23$ và $c=\\log_{\\frac12}3$, số nào lớn nhất?",
    answer: "Số lớn nhất là $b=\\log_23$.",
    checks: [
      {
        expr: "sign(N(log(3)/log(2)-sqrt(2)))",
        expect: "1",
      },
    ],
    why: "Ta có $a=\\sqrt2\\approx1{,}41$, $b\\approx1{,}58$ và $c=-\\log_23<0$, nên $b$ lớn nhất.",
    ask: {
      kind: "choice",
      options: ["$2^{0{,}5}$", "$\\log_23$", "$\\log_{\\frac12}3$"],
      correct: 1,
    },
  },
  "dinh-nghia-dh": {
    prompt: "Dùng định nghĩa, tính đạo hàm của $f(x)=\\frac1x$ tại $x=2$.",
    answer: "Đạo hàm bằng $-\\frac14$.",
    checks: [
      {
        expr: "limit((1/(2+h)-1/2)/h, h, 0)",
        expect: "Rational(-1,4)",
      },
    ],
    why: "Ta có $\\frac{f(2+h)-f(2)}{h}=\\frac{\\frac{1}{2+h}-\\frac12}{h}=\\frac{-1}{2(2+h)}$, và khi $h\\to0$ giá trị này tiến tới $-\\frac14$.",
  },
  "tich-thuong": {
    prompt: "Cho $f(x)=\\frac{ax+1}{x-1}$. Tìm $a$ để $f'(2)=-4$.",
    answer: "Giá trị cần tìm là $a=3$.",
    checks: [
      {
        expr: "Max(*solve(diff((a*x+1)/(x-1), x).subs(x, 2)+4, a))",
        expect: "3",
      },
    ],
    why: "Đạo hàm của thương cho $f'(x)=\\frac{a(x-1)-(ax+1)}{(x-1)^2}=\\frac{-a-1}{(x-1)^2}$, nên $f'(2)=-a-1=-4$ và $a=3$.",
  },
  "dh-lg-mu": {
    prompt: "Tính đạo hàm của $y=\\ln(\\sin x)$ tại $x=\\frac{\\pi}{6}$.",
    answer: "Đạo hàm bằng $\\sqrt3$.",
    checks: [
      {
        expr: "diff(log(sin(x)), x).subs(x, pi/6)",
        expect: "sqrt(3)",
      },
    ],
    why: "Đạo hàm hàm hợp cho $y'=\\frac{\\cos x}{\\sin x}=\\cot x$, và $\\cot\\frac{\\pi}{6}=\\sqrt3$.",
  },
  "cap-hai": {
    prompt:
      "Cho $y=x^3-3x^2+2$. Tính hệ số góc của tiếp tuyến tại điểm có $y''=0$.",
    answer: "Hệ số góc bằng $-3$.",
    checks: [
      {
        expr: "diff(x**3-3*x**2+2, x).subs(x, Max(*solve(diff(x**3-3*x**2+2, x, 2), x)))",
        expect: "-3",
      },
    ],
    why: "Ta có $y''=6x-6=0$ tại $x=1$, và $y'=3x^2-6x$ cho $y'(1)=-3$.",
  },
  "vi-tri-tuong-doi-kg": {
    prompt:
      "Cho tứ diện $ABCD$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$ và $AC$. Xét tính đúng sai của từng ý.",
    answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    checks: [
      {
        expr: "binomial(6,2)-4*binomial(3,2)",
        expect: "3",
      },
    ],
    why: "Hai cạnh đối của tứ diện không đồng phẳng nên chéo nhau, và $MN$ là đường trung bình của tam giác $ABC$ nên $MN\\parallel BC$; còn $MN$ nằm trong $(ABC)$ mà $CD$ chỉ cắt mặt phẳng này tại $C\\notin MN$, nên $MN$ chéo $CD$, và $BC$, $AD$ cũng là hai cạnh đối nên chéo nhau.",
    ask: {
      kind: "truefalse",
      statements: [
        "Hai đường thẳng $AB$ và $CD$ chéo nhau.",
        "Đường thẳng $MN$ song song với $BC$.",
        "Hai đường thẳng $MN$ và $CD$ cắt nhau.",
        "Hai đường thẳng $BC$ và $AD$ cắt nhau.",
      ],
      truth: [true, true, false, false],
    },
  },
  "giao-tuyen": {
    prompt:
      "Hình chóp $S.ABCD$ có đáy là hình thang với $AB\\parallel CD$, $AB=10$, $CD=5$. Gọi $O=AC\\cap BD$ và biết $AC=18$. Xác định giao tuyến của $(SAC)$ và $(SBD)$, rồi tính $OC$.",
    answer: "Giao tuyến là $SO$ và $OC=6$.",
    checks: [
      {
        expr: "18*5/(10+5)",
        expect: "6",
      },
    ],
    why: "Hai mặt phẳng có chung $S$ và $O$ nên giao tuyến là $SO$; do $AB\\parallel CD$ nên $\\frac{OA}{OC}=\\frac{AB}{CD}=2$, suy ra $OC=\\frac{18}{3}=6$.",
  },
  "thiet-dien": {
    prompt:
      "Hình lập phương $ABCD.A'B'C'D'$ có cạnh $2$. Mặt phẳng $(AB'D')$ cắt hình lập phương theo một tam giác. Tính diện tích tam giác đó.",
    answer: "Diện tích bằng $2\\sqrt3$.",
    checks: [
      {
        expr: "sqrt(3)/4*(2*sqrt(2))**2",
        expect: "2*sqrt(3)",
      },
    ],
    why: "Ba cạnh $AB'$, $AD'$, $B'D'$ đều là đường chéo mặt nên bằng $2\\sqrt2$; tam giác đều cạnh $2\\sqrt2$ có diện tích $\\frac{\\sqrt3}{4}\\cdot8=2\\sqrt3$.",
  },
  "hinh-chop-deu": {
    prompt:
      "Hình chóp tam giác đều có cạnh đáy $6$ và cạnh bên $\\sqrt{21}$. Tính thể tích.",
    answer: "Thể tích bằng $9\\sqrt3$.",
    checks: [
      {
        expr: "Rational(1,3)*(sqrt(3)/4*6**2)*sqrt(21-(6/sqrt(3))**2)",
        expect: "9*sqrt(3)",
      },
    ],
    why: "Khoảng cách từ tâm đáy đến đỉnh đáy là $\\frac{6}{\\sqrt3}=2\\sqrt3$ nên chiều cao là $\\sqrt{21-12}=3$; diện tích đáy $9\\sqrt3$ cho thể tích $\\frac13\\cdot9\\sqrt3\\cdot3=9\\sqrt3$.",
  },
  "vuong-goc": {
    prompt:
      "Hình chóp $S.ABCD$ có đáy là hình vuông tâm $O$ và $SA\\perp(ABCD)$. Xét tính đúng sai của từng ý.",
    answer: "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    checks: [
      {
        expr: "Matrix([1,1,0]).dot(Matrix([1,-1,0]))",
        expect: "0",
      },
    ],
    why: "Hai đường chéo vuông góc và $BD\\perp SA$ nên $BD\\perp(SAC)$; $CD\\perp AD$ và $CD\\perp SA$ nên $CD\\perp(SAD)$; còn $BC\\perp(SAB)$ nên $BC\\perp SB$ chứ không vuông góc với $SC$, và $SO$ không vuông góc với đáy vì chỉ có $SA$ vuông góc với đáy.",
    ask: {
      kind: "truefalse",
      statements: [
        "Đường thẳng $BD$ vuông góc với $(SAC)$.",
        "Đường thẳng $CD$ vuông góc với $(SAD)$.",
        "Đường thẳng $BC$ vuông góc với $SC$.",
        "Đường thẳng $SO$ vuông góc với $(ABCD)$.",
      ],
      truth: [true, true, false, false],
    },
  },
  "phep-chieu-ss": {
    prompt:
      "Tam giác $ABC$ có hình chiếu song song là tam giác $A'B'C'$. Gọi $M$ là trung điểm của $BC$ và $G$ là trọng tâm tam giác $ABC$. Biết trung tuyến $A'M'=9$, tính $A'G'$.",
    answer: "Độ dài $A'G'$ bằng $6$.",
    checks: [
      {
        expr: "Rational(2,3)*9",
        expect: "6",
      },
    ],
    why: "Phép chiếu song song bảo toàn trung điểm và tỉ số trên một đường thẳng, nên $G'$ là trọng tâm của $A'B'C'$ và $A'G'=\\frac23A'M'=6$.",
  },
  "hinh-hop-11": {
    prompt:
      "Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=2$, $AD=3$ và đường chéo $AC'=7$. Tính thể tích.",
    answer: "Thể tích bằng $36$.",
    checks: [
      {
        expr: "2*3*sqrt(7**2-2**2-3**2)",
        expect: "36",
      },
    ],
    why: "Từ $AC'^2=AB^2+AD^2+AA'^2$ ta có $AA'^2=49-4-9=36$ nên $AA'=6$, và thể tích là $2\\cdot3\\cdot6=36$.",
  },
  "thales-kg": {
    prompt:
      "Mặt phẳng song song với $(ABC)$ cắt $SA$, $SB$, $SC$ tại $A_1$, $B_1$, $C_1$ với $\\frac{SA_1}{A_1A}=\\frac23$. Tam giác $ABC$ có chu vi $30$. Tính chu vi tam giác $A_1B_1C_1$.",
    answer: "Chu vi bằng $12$.",
    checks: [
      {
        expr: "30*2/(2+3)",
        expect: "12",
      },
    ],
    why: "Từ $\\frac{SA_1}{A_1A}=\\frac23$ suy ra $\\frac{SA_1}{SA}=\\frac25$; tam giác $A_1B_1C_1$ đồng dạng với $ABC$ theo tỉ số $\\frac25$ nên chu vi là $30\\cdot\\frac25=12$.",
  },
  "thiet-dien-ss": {
    prompt:
      "Mặt phẳng song song với đáy chia khối chóp thành hai phần, phần chóp nhỏ gần đỉnh có thể tích bằng $\\frac17$ thể tích phần còn lại. Tìm tỉ số $\\frac{SM}{SA}$ của cạnh bên bị cắt.",
    answer: "Tỉ số bằng $\\frac12$.",
    checks: [
      {
        expr: "Rational(1,8)**Rational(1,3)",
        expect: "Rational(1,2)",
      },
    ],
    why: "Khối chóp nhỏ chiếm $\\frac18$ khối chóp ban đầu; thể tích tỉ lệ với lập phương tỉ số đồng dạng nên tỉ số là $\\sqrt[3]{\\frac18}=\\frac12$.",
  },
  "goc-kc": {
    prompt:
      "Mặt phẳng $(P)$ song song với $(Q)$ và hai mặt phẳng cách nhau $6$. Điểm $A$ thuộc $(P)$ cách $(Q)$ bao nhiêu?",
    answer: "Khoảng cách bằng $6$.",
    why: "Mọi điểm trên một mặt phẳng đều cách mặt phẳng song song kia cùng một khoảng.",
    checks: [
      {
        expr: "Abs(6)",
        expect: "6",
      },
    ],
  },
  "goc-hai-dt-cheo": {
    prompt:
      "Tứ diện đều $ABCD$ có cạnh $1$ và $M$ là trung điểm của $AB$. Tính côsin của góc giữa hai đường thẳng $CM$ và $AD$.",
    answer: "Côsin bằng $\\frac{\\sqrt3}{6}$.",
    checks: [
      {
        expr: "Abs(Rational(1,2)*Rational(1,2)-Rational(1,2))/(sqrt(3)/2)",
        expect: "sqrt(3)/6",
      },
    ],
    why: "Đặt $\\overrightarrow{AB}=\\vec u$, $\\overrightarrow{AC}=\\vec v$, $\\overrightarrow{AD}=\\vec w$ đôi một có tích vô hướng $\\frac12$; khi đó $\\overrightarrow{CM}\\cdot\\overrightarrow{AD}=\\left(\\frac12\\vec u-\\vec v\\right)\\cdot\\vec w=-\\frac14$ và $CM=\\frac{\\sqrt3}{2}$, nên côsin là $\\frac{\\frac14}{\\frac{\\sqrt3}{2}}=\\frac{\\sqrt3}{6}$.",
  },
  "goc-duong-mat-11": {
    prompt:
      "Hình chóp $S.ABCD$ có đáy là hình chữ nhật với $AB=3$, $AD=4$, $SA\\perp(ABCD)$ và $SC$ tạo với mặt đáy góc $60^\\circ$. Tính $SA$.",
    answer: "Độ dài $SA$ bằng $5\\sqrt3$.",
    checks: [
      {
        expr: "sqrt(3**2+4**2)*tan(pi/3)",
        expect: "5*sqrt(3)",
      },
    ],
    why: "Hình chiếu của $SC$ lên đáy là $AC=\\sqrt{9+16}=5$ và góc giữa $SC$ với đáy là $\\widehat{SCA}=60^\\circ$ nên $SA=AC\\tan60^\\circ=5\\sqrt3$.",
  },
  "goc-nhi-dien-11": {
    prompt:
      "Hình chóp tam giác đều $S.ABC$ có cạnh đáy $6$ và mỗi mặt bên tạo với đáy góc $60^\\circ$. Tính chiều cao của hình chóp.",
    answer: "Chiều cao bằng $3$.",
    checks: [
      {
        expr: "(6/(2*sqrt(3)))*tan(pi/3)",
        expect: "3",
      },
    ],
    why: "Khoảng cách từ tâm đáy đến một cạnh đáy là $\\frac{6}{2\\sqrt3}=\\sqrt3$ và đó là cạnh kề của góc nhị diện $60^\\circ$, nên chiều cao là $\\sqrt3\\cdot\\tan60^\\circ=3$.",
  },
  "the-tich-goc": {
    prompt:
      "Chóp $S.ABC$ có đáy $ABC$ vuông tại $B$ với $AB=BC=3$, $SA\\perp(ABC)$ và $SC$ tạo với đáy góc $45^\\circ$. Tính thể tích.",
    answer: "Thể tích bằng $\\frac{9\\sqrt{2}}{2}$.",
    checks: [
      {
        expr: "Rational(1,3)*Rational(9,2)*(3*sqrt(2))",
        expect: "9*sqrt(2)/2",
      },
    ],
    why: "Cạnh huyền $AC=3\\sqrt{2}$ nên $SA=3\\sqrt{2}$, và $V=\\frac{1}{3}\\cdot\\frac{9}{2}\\cdot 3\\sqrt{2}=\\frac{9\\sqrt{2}}{2}$.",
  },
  "the-tich-11": {
    prompt:
      "Lăng trụ $ABC.A'B'C'$ có đáy là tam giác đều cạnh $3$, $AA'=2$ và hình chiếu của $A'$ trên $(ABC)$ trùng với trọng tâm tam giác $ABC$. Tính thể tích.",
    answer: "Thể tích bằng $\\frac{9\\sqrt3}{4}$.",
    checks: [
      {
        expr: "sqrt(3)/4*3**2*sqrt(2**2-(3/sqrt(3))**2)",
        expect: "9*sqrt(3)/4",
      },
    ],
    why: "Khoảng cách từ trọng tâm đến đỉnh $A$ là $\\frac{3}{\\sqrt3}=\\sqrt3$ nên chiều cao là $\\sqrt{4-3}=1$; diện tích đáy $\\frac{9\\sqrt3}{4}$ nên thể tích là $\\frac{9\\sqrt3}{4}\\cdot1$.",
  },
  "kc-diem-mp": {
    prompt:
      "Khối chóp có thể tích $18$ và diện tích đáy $9$. Khoảng cách từ đỉnh đến mặt đáy bằng bao nhiêu?",
    answer: "Khoảng cách bằng $6$.",
    checks: [
      {
        expr: "3*18/9",
        expect: "6",
      },
    ],
    why: "Dùng công thức $d=\\frac{3V}{B}=\\frac{54}{9}=6$.",
  },
  "kc-diem-duong": {
    prompt:
      "Hình lập phương $ABCD.A'B'C'D'$ có cạnh $2$. Tính khoảng cách từ $A'$ đến đường thẳng $BD$.",
    answer: "Khoảng cách bằng $\\sqrt6$.",
    checks: [
      {
        expr: "sqrt((2*sqrt(2))**2-(sqrt(2))**2)",
        expect: "sqrt(6)",
      },
    ],
    why: "Tam giác $A'BD$ đều cạnh $2\\sqrt2$, nên đường cao hạ từ $A'$ xuống trung điểm $O$ của $BD$ dài $\\sqrt{8-2}=\\sqrt6$.",
  },
  "kc-song-song-kg": {
    prompt:
      "Hình lập phương $ABCD.A'B'C'D'$ có cạnh $3$. Tính khoảng cách giữa hai mặt phẳng song song $(AB'D')$ và $(BC'D)$.",
    answer: "Khoảng cách bằng $\\sqrt3$.",
    checks: [
      {
        expr: "(3*sqrt(3))/3",
        expect: "sqrt(3)",
      },
    ],
    why: "Đường chéo $AC'$ dài $3\\sqrt3$ và vuông góc với cả hai mặt phẳng, bị hai mặt phẳng chia thành ba đoạn bằng nhau, nên khoảng cách là $\\frac{3\\sqrt3}{3}=\\sqrt3$.",
  },
  "kc-cheo-nhau": {
    prompt:
      "Tứ diện đều $ABCD$ có cạnh $4$. Tính khoảng cách giữa hai đường thẳng chéo nhau $AB$ và $CD$.",
    answer: "Khoảng cách bằng $2\\sqrt2$.",
    checks: [
      {
        expr: "sqrt(((sqrt(3)/2)*4)**2-(4/2)**2)",
        expect: "2*sqrt(2)",
      },
    ],
    why: "Gọi $M$, $N$ là trung điểm của $AB$, $CD$ thì $MN$ là đoạn vuông góc chung và $MN^2=CM^2-CN^2=12-4=8$, nên $MN=2\\sqrt2$.",
  },
  "tb-nhom": {
    prompt:
      "Mẫu ghép nhóm có các nhóm $[0;\\ 10)$, $[10;\\ 20)$, $[20;\\ 30)$ với tần số $3$, $x$, $5$. Biết số trung bình là $17$, tìm $x$.",
    answer: "Giá trị cần tìm là $x=2$.",
    checks: [
      {
        expr: "Max(*solve((5*3+15*x+25*5)/(3+x+5)-17, x))",
        expect: "2",
      },
    ],
    why: "Giá trị đại diện là $5$, $15$, $25$ nên trung bình là $\\frac{15+15x+125}{8+x}=17$, suy ra $140+15x=136+17x$ và $x=2$.",
  },
  "tu-phan-vi-11": {
    prompt:
      "Mẫu ghép nhóm gồm các nhóm $[0;\\ 10)$, $[10;\\ 20)$, $[20;\\ 30)$ với tần số $4$, $8$, $8$. Tính tứ phân vị thứ nhất.",
    answer: "Tứ phân vị thứ nhất bằng $11{,}25$.",
    checks: [
      {
        expr: "10+(Rational(20,4)-4)/8*10",
        expect: "Rational(45,4)",
      },
    ],
    why: "Cỡ mẫu là $20$ nên $\\frac{20}{4}=5$ nằm trong nhóm $[10;\\ 20)$, và $Q_1=10+\\frac{5-4}{8}\\cdot10=11{,}25$.",
  },
  "hop-giao": {
    prompt:
      "Gieo một con xúc xắc cân đối. Gọi $A$ là biến cố số chấm chẵn và $B$ là biến cố số chấm chia hết cho $3$. Tính $P(A\\cup B)$.",
    answer: "Xác suất bằng $\\frac23$.",
    checks: [
      {
        expr: "Rational(3,6)+Rational(2,6)-Rational(1,6)",
        expect: "Rational(2,3)",
      },
    ],
    why: "Ta có $P(A)=\\frac36$, $P(B)=\\frac26$ và $A\\cap B=\\{6\\}$ nên $P(A\\cap B)=\\frac16$, do đó $P(A\\cup B)=\\frac36+\\frac26-\\frac16=\\frac23$.",
  },
  "quy-tac-cong": {
    prompt:
      "Một hộp có $5$ bi đỏ, $3$ bi xanh và $2$ bi vàng. Lấy ngẫu nhiên $2$ bi cùng lúc. Tính xác suất có ít nhất một bi đỏ.",
    answer: "Xác suất bằng $\\frac79$.",
    checks: [
      {
        expr: "1-binomial(5,2)/binomial(10,2)",
        expect: "Rational(7,9)",
      },
    ],
    why: "Biến cố đối là không có bi đỏ, tức chọn $2$ bi trong $5$ bi còn lại, có xác suất $\\frac{\\binom52}{\\binom{10}{2}}=\\frac{10}{45}=\\frac29$, nên đáp số là $1-\\frac29=\\frac79$.",
  },
  "doc-lap": {
    prompt:
      "Hai xạ thủ bắn độc lập, xác suất trúng đích lần lượt là $0{,}8$ và $0{,}7$. Tính xác suất để có đúng một xạ thủ bắn trúng.",
    answer: "Xác suất bằng $0{,}38$.",
    checks: [
      {
        expr: "Rational(8,10)*Rational(3,10)+Rational(2,10)*Rational(7,10)",
        expect: "Rational(19,50)",
      },
    ],
    why: "Có hai trường hợp xung khắc: người thứ nhất trúng và người thứ hai trượt, hoặc ngược lại, nên xác suất là $0{,}8\\cdot0{,}3+0{,}2\\cdot0{,}7=0{,}38$.",
  },
};

export default fourth;
