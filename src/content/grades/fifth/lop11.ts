import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 11, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "goc-lg": {
    "prompt": "Một bạn tính $\\sin\\frac{4\\pi}{3}$ như sau: góc $\\frac{4\\pi}{3}$ có góc tham chiếu $\\frac{\\pi}{3}$ nên $\\sin\\frac{4\\pi}{3}=\\sin\\frac{\\pi}{3}=\\frac{\\sqrt3}{2}$. Kết quả đúng là bao nhiêu?",
    "answer": "Sin bằng $-\\frac{\\sqrt3}{2}$.",
    "checks": [
      {
        "expr": "sin(4*pi/3)",
        "expect": "-sqrt(3)/2"
      },
      {
        "expr": "sin(pi/3)+sin(4*pi/3)",
        "expect": "0"
      }
    ],
    "why": "Góc $\\frac{4\\pi}{3}$ nằm ở góc phần tư thứ ba, nơi tung độ âm, nên sin của nó là số âm. Bạn kia dùng góc tham chiếu nhưng quên dấu âm.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{\\sqrt3}{2}$",
        "$-\\frac{\\sqrt3}{2}$",
        "$-\\frac12$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "cong-thuc": {
    "prompt": "Một bạn tính $\\cos 2a$ khi $\\sin a=\\frac13$ như sau: $\\cos 2a=2\\sin^2a-1=\\frac29-1=-\\frac79$. Kết quả đúng là bao nhiêu?",
    "answer": "Côsin bằng $\\frac79$.",
    "checks": [
      {
        "expr": "1-2*Rational(1,3)**2",
        "expect": "Rational(7,9)"
      },
      {
        "expr": "2*(1-Rational(1,3)**2)-1",
        "expect": "Rational(7,9)"
      }
    ],
    "why": "Công thức nhân đôi theo sin là $\\cos 2a=1-2\\sin^2a=1-\\frac29=\\frac79$. Bạn kia đã dùng nhầm công thức $2\\cos^2a-1$ cho $\\sin a$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$-\\frac79$",
        "$\\frac19$",
        "$\\frac79$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "do-thi-lg": {
    "prompt": "Một bạn tìm giá trị lớn nhất của $y=3-2\\cos x$ như sau: lấy $\\cos x=1$ nên $y=3-2=1$. Kết quả đúng là bao nhiêu?",
    "answer": "Giá trị lớn nhất bằng $5$.",
    "checks": [
      {
        "expr": "3-2*cos(pi)",
        "expect": "5"
      },
      {
        "expr": "3-2*cos(0)",
        "expect": "1"
      }
    ],
    "why": "Hệ số của $\\cos x$ là số âm, nên $y$ lớn nhất khi $\\cos x=-1$, cho $y=3+2=5$. Bạn kia đã lấy $\\cos x=1$, là lúc $y$ nhỏ nhất bằng $1$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$5$",
        "$1$",
        "$3$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "pt-lg": {
    "prompt": "Một bạn giải $\\cos x=-\\frac12$ và viết nghiệm $x=\\pm\\frac{\\pi}{3}+k\\cdot 2\\pi$ với $k$ nguyên. Nghiệm đúng là gì?",
    "answer": "Nghiệm là $x=\\pm\\frac{2\\pi}{3}+k\\cdot 2\\pi$.",
    "checks": [
      {
        "expr": "cos(2*pi/3)",
        "expect": "-Rational(1,2)"
      },
      {
        "expr": "cos(pi/3)",
        "expect": "Rational(1,2)"
      }
    ],
    "why": "Ta có $\\cos\\frac{2\\pi}{3}=-\\frac12$ nên $\\alpha=\\frac{2\\pi}{3}$ và nghiệm là $x=\\pm\\frac{2\\pi}{3}+k\\cdot 2\\pi$. Bạn kia đã dùng góc $\\frac{\\pi}{3}$ có côsin bằng $\\frac12$, quên dấu âm.",
    "ask": {
      "kind": "choice",
      "options": [
        "$x=\\pm\\frac{\\pi}{3}+k\\cdot 2\\pi$",
        "$x=\\pm\\frac{2\\pi}{3}+k\\cdot 2\\pi$",
        "$x=\\pm\\frac{5\\pi}{6}+k\\cdot 2\\pi$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "pt-asin-bcos": {
    "prompt": "Một bạn xét phương trình $2\\sin x+2\\cos x=3$ và viết: điều kiện có nghiệm là $c\\le a+b$, tức $3\\le4$, nên phương trình có nghiệm. Kết luận nào đúng?",
    "answer": "Phương trình vô nghiệm.",
    "checks": [
      {
        "expr": "3**2-(2**2+2**2)",
        "expect": "1"
      },
      {
        "expr": "2*sqrt(2)-2*sin(pi/4)-2*cos(pi/4)",
        "expect": "0"
      }
    ],
    "why": "Điều kiện có nghiệm là $c^2\\le a^2+b^2$, không phải $c\\le a+b$. Ở đây $c^2=9>2^2+2^2=8$ nên phương trình vô nghiệm, vì $2\\sin x+2\\cos x$ không vượt quá $2\\sqrt2$.",
    "ask": {
      "kind": "choice",
      "options": [
        "Vô nghiệm, vì $9>8$",
        "Có nghiệm, vì $3<2+2=4$",
        "Chưa kết luận được"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "pt-bac-hai-lg": {
    "prompt": "Một bạn giải $\\cos^2x-\\cos x-2=0$ như sau. Bước 1: đặt $t=\\cos x$ được $t^2-t-2=0$. Bước 2: $t=-1$ hoặc $t=2$. Bước 3: cả hai giá trị đều dùng được vì là nghiệm của phương trình bậc hai. Bước nào sai?",
    "answer": "Bước 3 sai.",
    "checks": [
      {
        "expr": "Max(*solve(x**2-x-2, x))",
        "expect": "2"
      },
      {
        "expr": "Min(*solve(x**2-x-2, x))",
        "expect": "-1"
      }
    ],
    "why": "Vì $-1\\le\\cos x\\le1$ nên $t=2$ phải bị loại, chỉ còn $\\cos x=-1$ cho $x=\\pi+k\\cdot 2\\pi$. Bước 1 và bước 2 đúng vì $t^2-t-2=(t+1)(t-2)$.",
    "ask": {
      "kind": "choice",
      "options": [
        "Bước 1",
        "Bước 2",
        "Bước 3"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "nghiem-trong-khoang": {
    "prompt": "Một bạn giải $\\cos x=-\\frac{\\sqrt2}{2}$ trên đoạn $[0;\\ \\pi]$: nghiệm tổng quát là $x=\\pm\\frac{3\\pi}{4}+k\\cdot 2\\pi$, lấy $k=0$ được hai nghiệm $\\frac{3\\pi}{4}$ và $-\\frac{3\\pi}{4}$, nên tổng các nghiệm bằng $0$. Tổng các nghiệm đúng trong đoạn là bao nhiêu?",
    "answer": "Tổng bằng $\\frac{3\\pi}{4}$.",
    "checks": [
      {
        "expr": "acos(-sqrt(2)/2)",
        "expect": "3*pi/4"
      },
      {
        "expr": "Min(-3*pi/4, 0)",
        "expect": "-3*pi/4"
      }
    ],
    "why": "Nghiệm $-\\frac{3\\pi}{4}$ không thuộc đoạn $[0;\\ \\pi]$ và các giá trị $k\\ne0$ đều đưa nghiệm ra ngoài đoạn, nên chỉ còn nghiệm $\\frac{3\\pi}{4}$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{3\\pi}{4}$",
        "$0$",
        "$\\frac{3\\pi}{2}$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "gtln-lg": {
    "prompt": "Một bạn tìm giá trị nhỏ nhất của $y=3\\sin x+4\\cos x-1$ như sau: $3\\sin x+4\\cos x\\ge-(3+4)=-7$ nên giá trị nhỏ nhất là $-7-1=-8$. Kết quả đúng là bao nhiêu?",
    "answer": "Giá trị nhỏ nhất bằng $-6$.",
    "checks": [
      {
        "expr": "-sqrt(3**2+4**2)-1",
        "expect": "-6"
      }
    ],
    "why": "Giá trị nhỏ nhất của $3\\sin x+4\\cos x$ là $-\\sqrt{3^2+4^2}=-5$, không phải $-(3+4)$, vì $\\sin x$ và $\\cos x$ không thể cùng bằng $-1$. Vậy giá trị nhỏ nhất của $y$ là $-5-1=-6$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$-8$",
        "$-5$",
        "$-6$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "day-so-tq": {
    "prompt": "Cho dãy có $u_1=2$ và $u_{n+1}=3u_n-1$. Một bạn tính $u_3=3\\cdot2-1=5$. Kết quả đúng của $u_3$ là bao nhiêu?",
    "answer": "Số hạng $u_3$ bằng $14$.",
    "checks": [
      {
        "expr": "3*(3*2-1)-1",
        "expect": "14"
      }
    ],
    "why": "Phải tính lần lượt: $u_2=3\\cdot2-1=5$ rồi $u_3=3\\cdot5-1=14$. Bạn kia dừng ở $u_2$, còn kết quả $15$ do bỏ phép trừ $1$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$5$",
        "$14$",
        "$15$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "cap-so": {
    "prompt": "Cấp số cộng có $u_1=3$ và $d=2$. Một bạn tính $u_{10}=3+10\\cdot2=23$ rồi $S_{10}=\\frac{10}{2}(3+23)=130$. Kết quả đúng của $S_{10}$ là bao nhiêu?",
    "answer": "Tổng bằng $120$.",
    "checks": [
      {
        "expr": "10*(3+(3+9*2))/2",
        "expect": "120"
      },
      {
        "expr": "3+9*2",
        "expect": "21"
      }
    ],
    "why": "Số hạng thứ mười là $u_{10}=u_1+9d=3+18=21$, không phải $3+10d$. Khi đó $S_{10}=\\frac{10}{2}(3+21)=120$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$130$",
        "$240$",
        "$120$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "don-dieu": {
    "prompt": "Một bạn xét dãy $u_n=\\frac{n+2}{n+1}$ và kết luận dãy tăng vì tử và mẫu cùng tăng. Kết luận nào đúng?",
    "answer": "Dãy giảm.",
    "checks": [
      {
        "expr": "Rational(4,3)-Rational(3,2)",
        "expect": "-Rational(1,6)"
      },
      {
        "expr": "1+Rational(1,2)",
        "expect": "Rational(3,2)"
      }
    ],
    "why": "Ta có $u_n=1+\\frac{1}{n+1}$ và $\\frac{1}{n+1}$ giảm khi $n$ tăng nên dãy giảm; chẳng hạn $u_1=\\frac32>u_2=\\frac43$. Tử và mẫu cùng tăng chưa đủ để kết luận về chiều biến thiên của thương.",
    "ask": {
      "kind": "choice",
      "options": [
        "Dãy giảm, vì $u_n=1+\\frac{1}{n+1}$",
        "Dãy tăng, vì tử và mẫu cùng tăng",
        "Dãy không tăng cũng không giảm, vì tử hơn mẫu một đơn vị"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "tong-cap-so": {
    "prompt": "Tháng đầu một người gửi tiết kiệm $500$ nghìn đồng, mỗi tháng sau gửi nhiều hơn tháng trước $100$ nghìn đồng. Một bạn tính $u_6=500+6\\cdot100=1100$ rồi $S_6=\\frac{6(500+1100)}{2}=4800$. Tổng đúng sau $6$ tháng là bao nhiêu nghìn đồng?",
    "answer": "Tổng là $4500$ nghìn đồng.",
    "checks": [
      {
        "expr": "6*(500+(500+5*100))/2",
        "expect": "4500"
      }
    ],
    "why": "Số tiền tháng thứ sáu là $u_6=500+5\\cdot100=1000$, vì từ tháng đầu đến tháng sáu chỉ tăng $5$ lần. Khi đó $S_6=\\frac{6(500+1000)}{2}=4500$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$4800$",
        "$4500$",
        "$3000$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "gh-day": {
    "prompt": "Một bạn kết luận $\\lim\\frac{2n^2+1}{n^2+n}=+\\infty$ vì tử và mẫu cùng tiến tới $+\\infty$. Giới hạn đúng là bao nhiêu?",
    "answer": "Giới hạn bằng $2$.",
    "checks": [
      {
        "expr": "limit((2*x**2+1)/(x**2+x), x, oo)",
        "expect": "2"
      }
    ],
    "why": "Chia cả tử và mẫu cho $n^2$ được $\\frac{2+\\frac{1}{n^2}}{1+\\frac1n}$, tiến tới $\\frac21=2$. Hai đại lượng cùng tiến tới vô cực chưa cho biết giới hạn của thương.",
    "ask": {
      "kind": "choice",
      "options": [
        "$+\\infty$",
        "$1$",
        "$2$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "gh-ham": {
    "prompt": "Một bạn tính $\\lim_{x\\to-\\infty}\\frac{\\sqrt{x^2+1}}{x}$ như sau: $\\sqrt{x^2+1}\\approx x$ khi $|x|$ lớn nên giới hạn bằng $1$. Kết quả đúng là bao nhiêu?",
    "answer": "Giới hạn bằng $-1$.",
    "checks": [
      {
        "expr": "limit(sqrt(x**2+1)/x, x, -oo)",
        "expect": "-1"
      }
    ],
    "why": "Với $x<0$ ta có $\\sqrt{x^2+1}\\approx|x|=-x$, nên tỉ số tiến tới $\\frac{-x}{x}=-1$. Căn bậc hai luôn không âm, không thể xấp xỉ $x$ khi $x$ âm.",
    "ask": {
      "kind": "choice",
      "options": [
        "$-1$",
        "$1$",
        "$0$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "lien-tuc": {
    "prompt": "Hàm số $f(x)=\\frac{x^2-4}{x-2}$ khi $x\\ne2$ và $f(2)=m$. Một bạn tính $\\lim_{x\\to2}f(x)=\\lim(x-2)=0$ nên chọn $m=0$ để $f$ liên tục tại $2$. Giá trị đúng của $m$ là bao nhiêu?",
    "answer": "Giá trị cần tìm là $m=4$.",
    "checks": [
      {
        "expr": "limit((x**2-4)/(x-2), x, 2)",
        "expect": "4"
      }
    ],
    "why": "Ta có $x^2-4=(x-2)(x+2)$ nên $f(x)=x+2$ với $x\\ne2$ và giới hạn tại $2$ bằng $4$. Hàm liên tục khi $m=4$; bạn kia đã rút gọn sai thành $x-2$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$m=0$",
        "$m=4$",
        "$m=2$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "phep-tinh-log": {
    "prompt": "Một bạn tính $\\log_3 18-\\log_3 2$ như sau: $\\log_3 18-\\log_3 2=\\frac{\\log_3 18}{\\log_3 2}=\\log_2 18$. Giá trị đúng là bao nhiêu?",
    "answer": "Giá trị bằng $2$.",
    "checks": [
      {
        "expr": "log(Rational(18,2), 3)",
        "expect": "2"
      },
      {
        "expr": "simplify(log(18,3)-log(2,3))",
        "expect": "2"
      }
    ],
    "why": "Hiệu hai logarit cùng cơ số bằng logarit của thương: $\\log_3\\frac{18}{2}=\\log_39=2$. Công thức đổi cơ số dùng cho một logarit, không dùng cho hiệu của hai logarit.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\log_2 18$",
        "$16$",
        "$2$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "ham-mu": {
    "prompt": "Một bạn tìm tập xác định của $y=\\log_2(x^2-4x+3)$: giải $x^2-4x+3>0$ rồi kết luận $1<x<3$. Tập xác định đúng là gì?",
    "answer": "Tập xác định là $(-\\infty;\\ 1)\\cup(3;\\ +\\infty)$.",
    "checks": [
      {
        "expr": "Max(*solve(x**2-4*x+3, x))",
        "expect": "3"
      },
      {
        "expr": "2**2-4*2+3",
        "expect": "-1"
      }
    ],
    "why": "Tam thức $x^2-4x+3=(x-1)(x-3)$ dương khi $x<1$ hoặc $x>3$, tức nằm ngoài khoảng hai nghiệm. Khoảng $(1;\\ 3)$ là nơi tam thức âm.",
    "ask": {
      "kind": "choice",
      "options": [
        "$(-\\infty;\\ 1)\\cup(3;\\ +\\infty)$",
        "$(1;\\ 3)$",
        "$(-\\infty;\\ 1]\\cup[3;\\ +\\infty)$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "pt-log": {
    "prompt": "Một bạn giải $\\log_{\\frac12}x>1$ như sau: giữ nguyên chiều bất phương trình nên $x>\\frac12$. Tập nghiệm đúng là gì?",
    "answer": "Tập nghiệm là $\\left(0;\\ \\frac12\\right)$.",
    "checks": [
      {
        "expr": "log(Rational(1,4), Rational(1,2))",
        "expect": "2"
      },
      {
        "expr": "log(1, Rational(1,2))",
        "expect": "0"
      }
    ],
    "why": "Cơ số $\\frac12$ nằm giữa $0$ và $1$ nên hàm logarit nghịch biến và bất phương trình đổi chiều: $x<\\left(\\frac12\\right)^1=\\frac12$. Kết hợp điều kiện $x>0$ được $0<x<\\frac12$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\left(\\frac12;\\ +\\infty\\right)$",
        "$\\left(0;\\ \\frac12\\right)$",
        "$\\left(-\\infty;\\ \\frac12\\right)$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "pt-mu-an-phu": {
    "prompt": "Một bạn giải $4^x-3\\cdot2^x-4=0$: đặt $t=2^x$ được $t^2-3t-4=0$, suy ra $t=4$ hoặc $t=-1$, nên $x=2$ hoặc $x=-1$. Nghiệm đúng của phương trình là gì?",
    "answer": "Phương trình có nghiệm duy nhất $x=2$.",
    "checks": [
      {
        "expr": "Max(*solve(x**2-3*x-4, x))",
        "expect": "4"
      },
      {
        "expr": "log(4, 2)",
        "expect": "2"
      }
    ],
    "why": "Vì $t=2^x>0$ nên $t=-1$ bị loại, chỉ còn $2^x=4$ và $x=2$. Không có số thực $x$ nào để $2^x=-1$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$x=2$ hoặc $x=-1$",
        "$x=4$",
        "$x=2$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "bpt-log-dk": {
    "prompt": "Một bạn giải $\\log_2(x-1)<3$ như sau: $x-1<8$ nên $x<9$. Tập nghiệm đúng là gì?",
    "answer": "Tập nghiệm là $1<x<9$.",
    "checks": [
      {
        "expr": "2**3+1",
        "expect": "9"
      },
      {
        "expr": "log(2-1, 2)",
        "expect": "0"
      }
    ],
    "why": "Cần điều kiện xác định $x-1>0$, tức $x>1$. Kết hợp với $x-1<8$ cho $1<x<9$; bạn kia đã bỏ điều kiện xác định.",
    "ask": {
      "kind": "choice",
      "options": [
        "$1<x<9$",
        "$x<9$",
        "$1<x<8$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "ung-dung-mu-log": {
    "prompt": "Gửi $100$ triệu đồng với lãi suất $7\\%$ mỗi năm theo lãi kép. Một bạn giải $100\\cdot1{,}07^n>200$ được $n>10{,}24$ rồi làm tròn xuống và kết luận cần $10$ năm. Số năm ít nhất đúng là bao nhiêu?",
    "answer": "Cần ít nhất $11$ năm.",
    "checks": [
      {
        "expr": "ceiling(log(2)/log(Rational(107,100)))",
        "expect": "11"
      },
      {
        "expr": "floor(Rational(107,100)**10*100)",
        "expect": "196"
      }
    ],
    "why": "Sau $10$ năm số tiền chỉ là $100\\cdot1{,}07^{10}\\approx196{,}7$ triệu đồng, chưa vượt $200$ triệu. Vì $n$ là số nguyên không nhỏ hơn $10{,}24$ nên phải làm tròn lên thành $11$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$10$",
        "$11$",
        "$15$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "so-sanh-mu-log": {
    "prompt": "Một bạn so sánh $0{,}5^{0{,}3}$ và $0{,}5^{0{,}7}$ như sau: vì $0{,}3<0{,}7$ nên $0{,}5^{0{,}3}<0{,}5^{0{,}7}$. Kết luận nào đúng?",
    "answer": "Ta có $0{,}5^{0{,}3}>0{,}5^{0{,}7}$.",
    "checks": [
      {
        "expr": "floor(10*Rational(1,2)**Rational(3,10))-floor(10*Rational(1,2)**Rational(7,10))",
        "expect": "2"
      }
    ],
    "why": "Cơ số $0{,}5$ nằm giữa $0$ và $1$ nên hàm $y=0{,}5^x$ nghịch biến: số mũ nhỏ hơn cho giá trị lớn hơn. Vậy $0{,}5^{0{,}3}>0{,}5^{0{,}7}$, khoảng $0{,}81>0{,}62$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$0{,}5^{0{,}3}<0{,}5^{0{,}7}$",
        "$0{,}5^{0{,}3}=0{,}5^{0{,}7}$",
        "$0{,}5^{0{,}3}>0{,}5^{0{,}7}$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "dinh-nghia-dh": {
    "prompt": "Một bạn tính đạo hàm của $f(x)=x^2$ tại $x=1$ bằng định nghĩa: $\\frac{(1+h)^2-1}{h}=\\frac{1+h^2-1}{h}=h$, tiến tới $0$ khi $h\\to0$. Kết quả đúng là bao nhiêu?",
    "answer": "Đạo hàm bằng $2$.",
    "checks": [
      {
        "expr": "limit(((1+x)**2-1)/x, x, 0)",
        "expect": "2"
      }
    ],
    "why": "Phải khai triển $(1+h)^2=1+2h+h^2$, nên tử số là $2h+h^2$ và thương bằng $2+h$, tiến tới $2$. Bạn kia đã bỏ mất số hạng $2h$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$2$",
        "$0$",
        "$1$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "tich-thuong": {
    "prompt": "Một bạn tính $y'(1)$ của $y=\\frac{x^2}{x+1}$ như sau: $y'=\\frac{2x(x+1)-x^2}{x+1}$ nên $y'(1)=\\frac{4-1}{2}=\\frac32$. Kết quả đúng là bao nhiêu?",
    "answer": "Đạo hàm bằng $\\frac34$.",
    "checks": [
      {
        "expr": "diff(x**2/(x+1), x).subs(x, 1)",
        "expect": "Rational(3,4)"
      }
    ],
    "why": "Mẫu của đạo hàm thương phải là $v^2=(x+1)^2$, nên $y'(1)=\\frac{4-1}{2^2}=\\frac34$. Bạn kia đã quên bình phương mẫu.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac32$",
        "$\\frac34$",
        "$\\frac54$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "dh-lg-mu": {
    "prompt": "Một bạn tính đạo hàm của $y=\\sin 3x$ là $y'=\\cos 3x$. Giá trị đúng của $y'(0)$ là bao nhiêu?",
    "answer": "Đạo hàm tại $0$ bằng $3$.",
    "checks": [
      {
        "expr": "diff(sin(3*x), x).subs(x, 0)",
        "expect": "3"
      }
    ],
    "why": "Hàm hợp có $y'=\\cos 3x\\cdot(3x)'=3\\cos 3x$, nên $y'(0)=3$. Bạn kia đã quên nhân với đạo hàm của $3x$ nên ra $1$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$1$",
        "$-3$",
        "$3$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "cap-hai": {
    "prompt": "Một bạn viết tiếp tuyến của $y=x^3-3x$ tại $x=2$ là $y=9(x-2)$, tức $y=9x-18$. Phương trình đúng là gì?",
    "answer": "Tiếp tuyến là $y=9x-16$.",
    "checks": [
      {
        "expr": "diff(x**3-3*x, x).subs(x, 2)",
        "expect": "9"
      },
      {
        "expr": "2**3-3*2",
        "expect": "2"
      }
    ],
    "why": "Tiếp tuyến là $y=f(2)+f'(2)(x-2)$ với $f(2)=8-6=2$ và $f'(2)=3\\cdot4-3=9$, nên $y=9(x-2)+2=9x-16$. Bạn kia đã bỏ số hạng $f(2)$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$y=9x-18$",
        "$y=9x-16$",
        "$y=3x-4$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "vi-tri-tuong-doi-kg": {
    "prompt": "Hình chóp $S.ABCD$ có đáy là hình bình hành. Một bạn nói $SA$ và $BC$ song song vì $AD\\parallel BC$. Vị trí đúng của $SA$ và $BC$ là gì?",
    "answer": "Hai đường chéo nhau.",
    "checks": [
      {
        "expr": "Matrix([[1,1,3],[1,3,0],[4,0,0]]).det()",
        "expect": "-36"
      }
    ],
    "why": "Đường $BC$ nằm trong mặt đáy còn $SA$ cắt mặt đáy tại $A$ không thuộc $BC$, nên hai đường không cùng nằm trong một mặt phẳng. Vậy chúng chéo nhau, không song song và không cắt nhau.",
    "ask": {
      "kind": "choice",
      "options": [
        "Chéo nhau",
        "Song song",
        "Cắt nhau"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "giao-tuyen": {
    "prompt": "Hình chóp $S.ABCD$ có đáy là hình thang với $AB\\parallel CD$ và $AB\\ne CD$. Một bạn nói giao tuyến của $(SAB)$ và $(SCD)$ là $SO$ với $O=AC\\cap BD$. Giao tuyến đúng là gì?",
    "answer": "Giao tuyến là đường thẳng qua $S$ song song với $AB$.",
    "checks": [
      {
        "expr": "Matrix([4,0,0]).cross(Matrix([2,0,0])).norm()",
        "expect": "0"
      }
    ],
    "why": "Điểm $S$ là điểm chung, và hai mặt phẳng lần lượt chứa $AB$ và $CD$ song song nhau, nên giao tuyến là đường qua $S$ song song với $AB$. Điểm $O$ không thuộc $(SAB)$, còn $SI$ với $I=AD\\cap BC$ là giao tuyến của $(SAD)$ và $(SBC)$.",
    "ask": {
      "kind": "choice",
      "options": [
        "Đường $SO$ với $O=AC\\cap BD$",
        "Đường $SI$ với $I=AD\\cap BC$",
        "Đường qua $S$ song song $AB$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "thiet-dien": {
    "prompt": "Hình chóp có đáy diện tích $50$. Mặt phẳng song song với đáy cắt cạnh $SA$ tại $M$ với $\\frac{SM}{SA}=\\frac25$. Một bạn tính diện tích thiết diện bằng $50\\cdot\\frac25=20$. Kết quả đúng là bao nhiêu?",
    "answer": "Diện tích bằng $8$.",
    "checks": [
      {
        "expr": "50*Rational(2,5)**2",
        "expect": "8"
      }
    ],
    "why": "Thiết diện đồng dạng với đáy theo tỉ số $\\frac25$ nên diện tích nhân với $\\left(\\frac25\\right)^2$, tức $50\\cdot\\frac{4}{25}=8$. Kết quả $18$ là do dùng nhầm tỉ số phần còn lại $\\frac35$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$8$",
        "$20$",
        "$18$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "hinh-chop-deu": {
    "prompt": "Hình chóp tứ giác đều có cạnh đáy $6$ và chiều cao $4$. Một bạn tính diện tích xung quanh $4\\cdot\\frac12\\cdot6\\cdot4=48$ bằng cách lấy chiều cao làm đường cao của mặt bên. Kết quả đúng là bao nhiêu?",
    "answer": "Diện tích xung quanh bằng $60$.",
    "checks": [
      {
        "expr": "4*Rational(1,2)*6*sqrt(4**2+3**2)",
        "expect": "60"
      }
    ],
    "why": "Đường cao của mặt bên là trung đoạn $\\sqrt{4^2+3^2}=5$, tính từ chiều cao và nửa cạnh đáy. Vậy $S_{xq}=4\\cdot\\frac12\\cdot6\\cdot5=60$; kết quả $12\\sqrt{34}$ là do lấy cạnh bên thay cho trung đoạn.",
    "ask": {
      "kind": "choice",
      "options": [
        "$48$",
        "$12\\sqrt{34}$",
        "$60$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "song-song": {
    "prompt": "Cho đường thẳng $a$ nằm trong mặt phẳng $(P)$ và đường thẳng $d$ song song với $a$. Một bạn kết luận $d\\parallel(P)$. Kết luận nào đúng?",
    "answer": "Ta có $d\\parallel(P)$ hoặc $d\\subset(P)$.",
    "checks": [
      {
        "expr": "Matrix([1,0,0]).cross(Matrix([2,0,0])).norm()",
        "expect": "0"
      },
      {
        "expr": "Matrix([0,0,1]).dot(Matrix([1,0,0]))",
        "expect": "0"
      }
    ],
    "why": "Nếu $d$ không nằm trong $(P)$ thì $d\\parallel(P)$, nhưng $d$ vẫn có thể nằm trong $(P)$, chẳng hạn khi $d$ trùng với $a$. Định nghĩa đòi hỏi thêm điều kiện $d\\not\\subset(P)$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$d\\parallel(P)$ hoặc $d\\subset(P)$",
        "Luôn có $d\\parallel(P)$, không cần điều kiện gì thêm",
        "Đường $d$ cắt $(P)$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "vuong-goc": {
    "prompt": "Một bạn chứng minh $d\\perp(P)$ vì $d$ vuông góc với hai đường thẳng $a$ và $b$ nằm trong $(P)$. Điều kiện nào còn thiếu?",
    "answer": "Hai đường $a$ và $b$ phải cắt nhau.",
    "checks": [
      {
        "expr": "Matrix([1,0,0]).cross(Matrix([2,0,0])).norm()",
        "expect": "0"
      },
      {
        "expr": "Matrix([1,0,0]).cross(Matrix([0,1,0])).norm()",
        "expect": "1"
      }
    ],
    "why": "Nếu $a\\parallel b$ thì $d$ vuông góc với cả hai mà vẫn có thể không vuông góc với $(P)$. Cần $a$ và $b$ cắt nhau để chúng xác định mặt phẳng $(P)$; không cần $a\\perp b$.",
    "ask": {
      "kind": "choice",
      "options": [
        "Hai đường $a$ và $b$ vuông góc nhau",
        "Hai đường $a$ và $b$ cắt nhau",
        "Đường $d$ đi qua một điểm của $a$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "phep-chieu-ss": {
    "prompt": "Một bạn nói phép chiếu song song giữ nguyên góc, nên hình chiếu của tam giác đều luôn là tam giác đều. Phát biểu nào sau đây đúng?",
    "answer": "Trung điểm của đoạn thẳng chiếu thành trung điểm.",
    "checks": [
      {
        "expr": "(1+sqrt(3)/2)**2+3-4",
        "expect": "sqrt(3)+Rational(3,4)"
      }
    ],
    "why": "Phép chiếu song song giữ tỉ số độ dài trên cùng một đường thẳng nên giữ trung điểm, nhưng không giữ nguyên góc, độ dài hay tính vuông góc. Vì vậy tam giác đều có thể chiếu thành tam giác thường.",
    "ask": {
      "kind": "choice",
      "options": [
        "Tam giác đều luôn có hình chiếu là tam giác đều",
        "Hai đường vuông góc luôn có hình chiếu vuông góc nhau",
        "Trung điểm đoạn thẳng chiếu thành trung điểm"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "hinh-hop-11": {
    "prompt": "Một bạn tính đường chéo của hình hộp chữ nhật có ba kích thước $3$, $4$, $12$ như sau: $\\sqrt{3^2+4^2}+12=17$. Kết quả đúng là bao nhiêu?",
    "answer": "Đường chéo bằng $13$.",
    "checks": [
      {
        "expr": "sqrt(3**2+4**2+12**2)",
        "expect": "13"
      }
    ],
    "why": "Đường chéo là $\\sqrt{a^2+b^2+c^2}=\\sqrt{9+16+144}=13$. Bạn kia chỉ lấy căn của hai bình phương rồi cộng thêm kích thước thứ ba; kết quả $19$ là do cộng cả ba kích thước.",
    "ask": {
      "kind": "choice",
      "options": [
        "$13$",
        "$17$",
        "$19$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "thales-kg": {
    "prompt": "Trong tam giác $SAB$ có $MN\\parallel AB$ với $M\\in SA$, $N\\in SB$, $SM=3$, $MA=2$ và $AB=10$. Một bạn tính $MN=\\frac{SM}{MA}\\cdot AB=15$. Kết quả đúng là bao nhiêu?",
    "answer": "Độ dài $MN$ bằng $6$.",
    "checks": [
      {
        "expr": "10*Rational(3,3+2)",
        "expect": "6"
      }
    ],
    "why": "Theo định lí Ta-lét, $\\frac{MN}{AB}=\\frac{SM}{SA}=\\frac{3}{3+2}$ nên $MN=6$. Bạn kia đã dùng tỉ số $\\frac{SM}{MA}$ thay cho $\\frac{SM}{SA}$; kết quả $4$ là do dùng $\\frac{MA}{SA}$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$15$",
        "$4$",
        "$6$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "thiet-dien-ss": {
    "prompt": "Khối chóp có thể tích $80$. Mặt phẳng song song với đáy cắt khối chóp theo tỉ số $k=\\frac12$ tính từ đỉnh. Một bạn tính thể tích khối chóp nhỏ bằng $80\\cdot\\left(\\frac12\\right)^2=20$. Kết quả đúng là bao nhiêu?",
    "answer": "Thể tích bằng $10$.",
    "checks": [
      {
        "expr": "80*Rational(1,2)**3",
        "expect": "10"
      }
    ],
    "why": "Thể tích tỉ lệ với lập phương của tỉ số đồng dạng: $80\\cdot\\left(\\frac12\\right)^3=10$. Bình phương là tỉ số của diện tích, còn kết quả $40$ là do chỉ nhân với $k$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$20$",
        "$10$",
        "$40$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "ty-so-the-tich": {
    "prompt": "Hình chóp $S.ABC$ có $M$ thuộc $SA$ với $\\frac{SM}{SA}=\\frac13$ và $N$ là trung điểm của $SB$. Một bạn tính $\\frac{V_{S.MNC}}{V_{S.ABC}}=\\frac13+\\frac12=\\frac56$. Kết quả đúng là bao nhiêu?",
    "answer": "Tỉ số bằng $\\frac16$.",
    "checks": [
      {
        "expr": "Rational(1,3)*Rational(1,2)*Rational(4,4)",
        "expect": "Rational(1,6)"
      }
    ],
    "why": "Tỉ số thể tích là tích các tỉ số trên ba cạnh: $\\frac13\\cdot\\frac12\\cdot\\frac{SC}{SC}=\\frac16$. Bạn kia đã cộng các tỉ số thay vì nhân.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac56$",
        "$\\frac13$",
        "$\\frac16$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "goc-kc": {
    "prompt": "Hình chóp tứ giác đều $S.ABCD$ có cạnh đáy $2$ và chiều cao $SO=1$ với $O$ là tâm đáy. Một bạn tính tang góc giữa mặt bên $(SCD)$ và đáy bằng $\\frac{SO}{OA}=\\frac{1}{\\sqrt2}$. Giá trị đúng là bao nhiêu?",
    "answer": "Tang bằng $1$.",
    "checks": [
      {
        "expr": "Integer(1)/(Integer(2)/2)",
        "expect": "1"
      }
    ],
    "why": "Góc phẳng của nhị diện là góc $\\widehat{SMO}$ với $M$ là trung điểm của $CD$, nên $\\tan=\\frac{SO}{OM}=\\frac11=1$ vì $OM$ bằng nửa cạnh đáy. Đoạn $OA$ không vuông góc với giao tuyến $CD$ nên bạn kia dùng sai.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{\\sqrt2}{2}$",
        "$1$",
        "$\\sqrt2$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "goc-hai-dt-cheo": {
    "prompt": "Hai đường thẳng chéo nhau có các vectơ chỉ phương $\\vec u=(1;\\ 0;\\ 0)$ và $\\vec v=(-1;\\ \\sqrt3;\\ 0)$. Một bạn tính $\\cos\\varphi=\\frac{\\vec u\\cdot\\vec v}{|\\vec u|\\,|\\vec v|}=-\\frac12$ rồi kết luận góc giữa hai đường thẳng là $120^\\circ$. Góc đúng là bao nhiêu?",
    "answer": "Góc bằng $60^\\circ$.",
    "checks": [
      {
        "expr": "acos(Abs(Matrix([1,0,0]).dot(Matrix([-1,sqrt(3),0])))/2)*180/pi",
        "expect": "60"
      }
    ],
    "why": "Góc giữa hai đường thẳng nằm trong đoạn $[0^\\circ;\\ 90^\\circ]$ nên phải lấy giá trị tuyệt đối của tích vô hướng: $\\cos\\varphi=\\frac12$ và $\\varphi=60^\\circ$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$60^\\circ$",
        "$120^\\circ$",
        "$30^\\circ$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "goc-duong-mat-11": {
    "prompt": "Hình chóp $S.ABCD$ có đáy là hình chữ nhật với $AB=3$, $AD=4$, $SA\\perp(ABCD)$ và $SA=5$. Một bạn tính tang góc giữa $SC$ và $(ABCD)$ bằng $\\frac{SA}{AB}=\\frac53$. Giá trị đúng là bao nhiêu?",
    "answer": "Tang bằng $1$.",
    "checks": [
      {
        "expr": "Integer(5)/sqrt(3**2+4**2)",
        "expect": "1"
      }
    ],
    "why": "Hình chiếu của $SC$ lên đáy là $AC=\\sqrt{3^2+4^2}=5$, nên góc cần tìm là $\\widehat{SCA}$ và $\\tan=\\frac{SA}{AC}=1$. Bạn kia đã dùng cạnh $AB$, không phải hình chiếu của $SC$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac53$",
        "$1$",
        "$\\frac54$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "goc-nhi-dien-11": {
    "prompt": "Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $4$, $SA\\perp(ABCD)$ và $SA=2$. Một bạn tính tang góc giữa $(SBC)$ và $(ABCD)$ bằng $\\frac{SA}{AC}=\\frac{2}{4\\sqrt2}=\\frac{\\sqrt2}{4}$. Giá trị đúng là bao nhiêu?",
    "answer": "Tang bằng $\\frac12$.",
    "checks": [
      {
        "expr": "Integer(2)/4",
        "expect": "Rational(1,2)"
      }
    ],
    "why": "Giao tuyến là $BC$ với $AB\\perp BC$ và $SB\\perp BC$, nên góc phẳng là $\\widehat{SBA}$ và $\\tan=\\frac{SA}{AB}=\\frac24=\\frac12$. Đoạn $AC$ không vuông góc với giao tuyến $BC$ nên không dùng được.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{\\sqrt2}{4}$",
        "$2$",
        "$\\frac12$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "the-tich-goc": {
    "prompt": "Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA\\perp(ABCD)$ và $SC$ tạo với đáy góc $60^\\circ$. Một bạn tính $SA=AC\\cdot\\tan60^\\circ$ với $AC=2$ rồi suy ra $V=\\frac{8\\sqrt3}{3}$. Thể tích đúng là bao nhiêu?",
    "answer": "Thể tích bằng $\\frac{8\\sqrt6}{3}$.",
    "checks": [
      {
        "expr": "Rational(1,3)*4*(2*sqrt(2))*sqrt(3)",
        "expect": "8*sqrt(6)/3"
      }
    ],
    "why": "Đường chéo hình vuông là $AC=2\\sqrt2$ nên $SA=2\\sqrt2\\cdot\\sqrt3=2\\sqrt6$ và $V=\\frac13\\cdot4\\cdot2\\sqrt6=\\frac{8\\sqrt6}{3}$. Bạn kia đã lấy $AC$ bằng cạnh đáy; kết quả $8\\sqrt6$ là do quên hệ số $\\frac13$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{8\\sqrt3}{3}$",
        "$\\frac{8\\sqrt6}{3}$",
        "$8\\sqrt6$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "the-tich-11": {
    "prompt": "Lăng trụ xiên có diện tích đáy $9$, cạnh bên dài $6$ và tạo với đáy góc $30^\\circ$. Một bạn tính thể tích bằng $9\\cdot6=54$. Giá trị đúng là bao nhiêu?",
    "answer": "Thể tích bằng $27$.",
    "checks": [
      {
        "expr": "9*6*sin(pi/6)",
        "expect": "27"
      }
    ],
    "why": "Chiều cao là $6\\sin30^\\circ=3$ chứ không phải độ dài cạnh bên, nên $V=9\\cdot3=27$. Kết quả $27\\sqrt3$ là do dùng $\\cos30^\\circ$ thay cho $\\sin30^\\circ$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$27$",
        "$54$",
        "$27\\sqrt3$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "vdc-hinh-kg-11": {
    "prompt": "Hình chóp $S.ABCD$ có đáy là hình vuông cạnh $2$, $SA\\perp(ABCD)$ và $SA=1$. Một bạn tính khoảng cách từ $A$ đến $(SBD)$ bằng $\\frac{SA\\cdot AO}{SA+AO}=2-\\sqrt2$ với $O$ là tâm đáy. Giá trị đúng là bao nhiêu?",
    "answer": "Khoảng cách bằng $\\frac{\\sqrt6}{3}$.",
    "checks": [
      {
        "expr": "Integer(1)*sqrt(2)/sqrt(1**2+(sqrt(2))**2)",
        "expect": "sqrt(6)/3"
      }
    ],
    "why": "Vì $BD\\perp(SAO)$ nên khoảng cách là đường cao của tam giác $SAO$ vuông tại $A$ có $AO=\\sqrt2$: $\\frac{SA\\cdot AO}{SO}=\\frac{\\sqrt2}{\\sqrt3}=\\frac{\\sqrt6}{3}$. Bạn kia đã chia cho $SA+AO$ thay vì cạnh huyền $SO$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$2-\\sqrt2$",
        "$\\frac{\\sqrt6}{3}$",
        "$\\frac{\\sqrt2}{2}$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "ung-dung-kg-11": {
    "prompt": "Dây neo dài $10$ m buộc vào cột thẳng đứng và tạo với mặt đất góc $60^\\circ$. Một bạn tính độ cao của điểm buộc bằng $10\\cos60^\\circ=5$ m. Giá trị đúng là bao nhiêu mét?",
    "answer": "Độ cao bằng $5\\sqrt3$ m.",
    "checks": [
      {
        "expr": "10*sin(pi/3)",
        "expect": "5*sqrt(3)"
      }
    ],
    "why": "Điểm buộc ở đối diện với góc $60^\\circ$ trong tam giác vuông có cạnh huyền $10$, nên độ cao là $10\\sin60^\\circ=5\\sqrt3$ m. Giá trị $10\\cos60^\\circ=5$ là khoảng cách từ chân cột đến chỗ dây chạm đất.",
    "ask": {
      "kind": "choice",
      "options": [
        "$5\\sqrt3$",
        "$5$",
        "$10\\sqrt3$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "kc-diem-mp": {
    "prompt": "Hình chóp $S.ABC$ có $SA$, $SB$, $SC$ đôi một vuông góc và cùng dài $3$. Một bạn tính khoảng cách từ $S$ đến $(ABC)$ bằng $\\frac{V}{B}$ với $V=\\frac92$ và $B=\\frac{9\\sqrt3}{2}$, được $\\frac{\\sqrt3}{3}$. Giá trị đúng là bao nhiêu?",
    "answer": "Khoảng cách bằng $\\sqrt3$.",
    "checks": [
      {
        "expr": "3*Rational(9,2)/(sqrt(3)/4*(3*sqrt(2))**2)",
        "expect": "sqrt(3)"
      }
    ],
    "why": "Khoảng cách từ đỉnh đến đáy là $d=\\frac{3V}{B}=\\frac{3\\cdot\\frac92}{\\frac{9\\sqrt3}{2}}=\\sqrt3$. Bạn kia đã dùng $\\frac{V}{B}$, thiếu hệ số $3$ của công thức thể tích hình chóp.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{\\sqrt3}{3}$",
        "$3$",
        "$\\sqrt3$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "kc-diem-duong": {
    "prompt": "Tam giác $ABC$ vuông tại $A$ có $AB=6$ và $AC=8$. Một bạn tính khoảng cách từ $A$ đến $BC$ bằng $\\frac{AB\\cdot AC}{2\\cdot BC}=\\frac{12}{5}$. Giá trị đúng là bao nhiêu?",
    "answer": "Khoảng cách bằng $\\frac{24}{5}$.",
    "checks": [
      {
        "expr": "Integer(6)*8/sqrt(6**2+8**2)",
        "expect": "Rational(24,5)"
      }
    ],
    "why": "Đường cao ứng với cạnh huyền là $AH=\\frac{AB\\cdot AC}{BC}=\\frac{48}{10}=\\frac{24}{5}$, tức hai lần diện tích chia cho $BC$. Bạn kia đã chia thêm cho $2$; kết quả $\\frac75$ là do lấy $\\frac{AB+AC}{BC}$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{24}{5}$",
        "$\\frac{12}{5}$",
        "$\\frac{7}{5}$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "kc-song-song-kg": {
    "prompt": "Hai mặt phẳng song song có phương trình $2x-y+2z+3=0$ và $2x-y+2z-6=0$. Một bạn tính khoảng cách bằng $\\frac{|3-6|}{\\sqrt{2^2+(-1)^2+2^2}}=1$. Giá trị đúng là bao nhiêu?",
    "answer": "Khoảng cách bằng $3$.",
    "checks": [
      {
        "expr": "Abs(3-(-6))/sqrt(2**2+(-1)**2+2**2)",
        "expect": "3"
      }
    ],
    "why": "Hằng số của hai phương trình là $3$ và $-6$, nên hiệu là $|3-(-6)|=9$ và khoảng cách bằng $\\frac{9}{\\sqrt9}=3$. Bạn kia đã bỏ dấu âm của hằng số $-6$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$1$",
        "$3$",
        "$9$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "kc-cheo-nhau": {
    "prompt": "Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=3$, $AD=4$ và $AA'=5$. Một bạn tính khoảng cách giữa hai đường chéo nhau $AB$ và $CC'$ bằng $AC=\\sqrt{3^2+4^2}=5$. Giá trị đúng là bao nhiêu?",
    "answer": "Khoảng cách bằng $4$.",
    "checks": [
      {
        "expr": "Abs(Matrix([3,4,0]).dot(Matrix([1,0,0]).cross(Matrix([0,0,1]))))/Matrix([1,0,0]).cross(Matrix([0,0,1])).norm()",
        "expect": "4"
      }
    ],
    "why": "Đoạn $BC$ vuông góc với cả $AB$ và $CC'$ nên là đoạn vuông góc chung, và khoảng cách bằng $BC=AD=4$. Đoạn $AC$ không vuông góc với $AB$ nên không phải đoạn vuông góc chung.",
    "ask": {
      "kind": "choice",
      "options": [
        "$5$",
        "$3$",
        "$4$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "tb-nhom": {
    "prompt": "Mẫu ghép nhóm có các nhóm $[0;\\ 10)$, $[10;\\ 20)$, $[20;\\ 30)$ với tần số $2$, $3$, $5$. Một bạn tính số trung bình bằng cách lấy đầu mút trái làm giá trị đại diện: $\\frac{0\\cdot2+10\\cdot3+20\\cdot5}{10}=13$. Giá trị đúng là bao nhiêu?",
    "answer": "Số trung bình bằng $18$.",
    "checks": [
      {
        "expr": "(5*2+15*3+25*5)/10",
        "expect": "18"
      }
    ],
    "why": "Giá trị đại diện của mỗi nhóm là trung điểm $5$, $15$, $25$, nên số trung bình là $\\frac{5\\cdot2+15\\cdot3+25\\cdot5}{10}=18$. Kết quả $15$ là do lấy trung bình cộng ba giá trị đại diện mà quên nhân với tần số.",
    "ask": {
      "kind": "choice",
      "options": [
        "$13$",
        "$15$",
        "$18$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "tu-phan-vi-11": {
    "prompt": "Mẫu ghép nhóm cỡ $20$ có các nhóm $[0;\\ 10)$, $[10;\\ 20)$, $[20;\\ 30)$, $[30;\\ 40)$ với tần số $3$, $9$, $6$, $2$. Một bạn nói nhóm chứa tứ phân vị thứ ba chính là nhóm chứa mốt. Nhóm chứa tứ phân vị thứ ba là nhóm nào?",
    "answer": "Đó là nhóm $[20;\\ 30)$.",
    "checks": [
      {
        "expr": "3+9+6",
        "expect": "18"
      },
      {
        "expr": "3*20/4",
        "expect": "15"
      }
    ],
    "why": "Tứ phân vị thứ ba ứng với mốc $\\frac{3\\cdot20}{4}=15$ và các tần số tích lũy là $3$, $12$, $18$, $20$. Nhóm đầu tiên có tần số tích lũy không nhỏ hơn $15$ là $[20;\\ 30)$, còn nhóm chứa mốt là $[10;\\ 20)$ vì có tần số lớn nhất.",
    "ask": {
      "kind": "choice",
      "options": [
        "$[10;\\ 20)$",
        "$[20;\\ 30)$",
        "$[30;\\ 40)$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "hop-giao": {
    "prompt": "Rút ngẫu nhiên một thẻ trong $10$ thẻ đánh số từ $1$ đến $10$. Gọi $A$ là biến cố số chia hết cho $2$ và $B$ là biến cố số chia hết cho $5$. Một bạn nói hai biến cố xung khắc nên $P(A\\cup B)=\\frac{5}{10}+\\frac{2}{10}=\\frac{7}{10}$. Giá trị đúng là bao nhiêu?",
    "answer": "Xác suất bằng $\\frac35$.",
    "checks": [
      {
        "expr": "Rational(5,10)+Rational(2,10)-Rational(1,10)",
        "expect": "Rational(3,5)"
      }
    ],
    "why": "Thẻ số $10$ vừa chia hết cho $2$ vừa chia hết cho $5$ nên $A$ và $B$ không xung khắc. Do đó $P(A\\cup B)=\\frac{5}{10}+\\frac{2}{10}-\\frac{1}{10}=\\frac35$, ứng với các thẻ $2;\\ 4;\\ 5;\\ 6;\\ 8;\\ 10$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{7}{10}$",
        "$\\frac35$",
        "$\\frac{1}{10}$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "quy-tac-cong": {
    "prompt": "Hai biến cố độc lập $A$ và $B$ có $P(A)=0{,}5$ và $P(B)=0{,}6$. Một bạn tính $P(A\\cup B)=0{,}5+0{,}6=1{,}1$. Giá trị đúng là bao nhiêu?",
    "answer": "Xác suất bằng $0{,}8$.",
    "checks": [
      {
        "expr": "Rational(5,10)+Rational(6,10)-Rational(5,10)*Rational(6,10)",
        "expect": "Rational(4,5)"
      }
    ],
    "why": "Hai biến cố độc lập không xung khắc nên phải trừ phần giao $P(A\\cap B)=0{,}5\\cdot0{,}6=0{,}3$, được $P(A\\cup B)=1{,}1-0{,}3=0{,}8$. Xác suất không thể lớn hơn $1$, nên kết quả $1{,}1$ chắc chắn sai.",
    "ask": {
      "kind": "choice",
      "options": [
        "$0{,}8$",
        "$1{,}1$",
        "$0{,}3$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "doc-lap": {
    "prompt": "Gieo một con xúc xắc cân đối. Gọi $A$ là biến cố số chấm chẵn và $B$ là biến cố số chấm lẻ. Một bạn tính $P(A\\cap B)=P(A)P(B)=\\frac12\\cdot\\frac12=\\frac14$. Giá trị đúng của $P(A\\cap B)$ là bao nhiêu?",
    "answer": "Xác suất bằng $0$.",
    "checks": [
      {
        "expr": "Rational(0,6)",
        "expect": "0"
      },
      {
        "expr": "Rational(3,6)*Rational(3,6)",
        "expect": "Rational(1,4)"
      }
    ],
    "why": "Một mặt không thể vừa chẵn vừa lẻ nên $A\\cap B$ là biến cố rỗng và $P(A\\cap B)=0$. Vì $0\\ne\\frac14=P(A)P(B)$ nên $A$ và $B$ không độc lập, không được dùng quy tắc nhân.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac14$",
        "$\\frac12$",
        "$0$"
      ],
      "correct": 2
    },
    "stars": 3
  }
};

export default fifth;
