import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 12, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "cuc-tri": {
    "prompt": "Một lời giải tìm cực trị của $y=x^3-3x^2$: bước 1, $y'=3x^2-6x$; bước 2, $y'=0$ cho $x=0$ hoặc $x=2$; bước 3, $y'$ đổi dấu từ âm sang dương tại $x=0$ nên $x=0$ là điểm cực tiểu. Nhận xét nào đúng?",
    "answer": "Bước 3 sai: $x=0$ là điểm cực đại.",
    "checks": [
      {
        "expr": "diff(x**3-3*x**2, x).subs(x, -1)",
        "expect": "9"
      },
      {
        "expr": "diff(x**3-3*x**2, x).subs(x, 1)",
        "expect": "-3"
      }
    ],
    "why": "Với $y'=3x(x-2)$ ta có $y'(-1)=9>0$ và $y'(1)=-3<0$, nên $y'$ đổi dấu từ dương sang âm tại $x=0$. Đổi dấu từ dương sang âm cho cực đại, và $x=2$ mới là cực tiểu.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Bước 2 sai: phương trình $y'=0$ có nghiệm $x=1$ và $x=2$.",
        "Bước 3 sai: $x=0$ là điểm cực đại.",
        "Cả ba bước đều đúng, vì $y'=0$ tại $x=0$ nên $x=0$ là cực tiểu."
      ],
      "correct": 1
    }
  },
  "gtln": {
    "prompt": "Một lời giải tìm giá trị lớn nhất của $f(x)=x^3-3x$ trên $[0;\\ 2]$: $f'(x)=3x^2-3=0$ cho $x=1$ (loại $x=-1$), $f(1)=-2$, nên giá trị lớn nhất bằng $-2$. Nhận xét nào đúng?",
    "answer": "Sai vì chưa xét hai đầu mút; giá trị lớn nhất là $f(2)=2$.",
    "checks": [
      {
        "expr": "(x**3-3*x).subs(x, 2)",
        "expect": "2"
      },
      {
        "expr": "Max((x**3-3*x).subs(x, 0), (x**3-3*x).subs(x, 1), (x**3-3*x).subs(x, 2))",
        "expect": "2"
      }
    ],
    "why": "Trên đoạn kín phải so sánh giá trị tại điểm dừng với giá trị tại hai đầu mút: $f(0)=0$, $f(1)=-2$ và $f(2)=2$. Giá trị lớn nhất là $2$, còn $-2$ là giá trị nhỏ nhất.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì phải xét cả điểm dừng $x=-1$, dù điểm này nằm ngoài đoạn.",
        "Đúng, vì điểm dừng trong đoạn luôn cho giá trị lớn nhất.",
        "Sai vì chưa xét hai đầu mút; giá trị lớn nhất là $f(2)=2$."
      ],
      "correct": 2
    }
  },
  "tiem-can": {
    "prompt": "Một lời giải tìm tiệm cận đứng của $y=\\frac{x^2-4}{x^2-3x+2}$: mẫu bằng $0$ tại $x=1$ và $x=2$ nên đồ thị có hai tiệm cận đứng $x=1$ và $x=2$. Nhận xét nào đúng?",
    "answer": "Sai vì tại $x=2$ giới hạn bằng $4$; chỉ có tiệm cận đứng $x=1$.",
    "checks": [
      {
        "expr": "limit((x**2-4)/(x**2-3*x+2), x, 2)",
        "expect": "4"
      },
      {
        "expr": "limit((x**2-4)/(x**2-3*x+2), x, 1, '+')",
        "expect": "oo"
      }
    ],
    "why": "Rút gọn: $y=\\frac{(x-2)(x+2)}{(x-1)(x-2)}=\\frac{x+2}{x-1}$ với $x\\ne2$. Khi $x\\to2$ thì $y\\to4$ nên $x=2$ không phải tiệm cận đứng, còn khi $x\\to1^+$ thì $y\\to+\\infty$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì phải có thêm tiệm cận đứng $x=-2$, là nghiệm của tử số.",
        "Đúng, vì mọi nghiệm của mẫu số đều cho một tiệm cận đứng.",
        "Sai vì tại $x=2$ giới hạn bằng $4$; chỉ có tiệm cận đứng $x=1$."
      ],
      "correct": 2
    }
  },
  "bbt": {
    "prompt": "Một lời giải đọc bảng biến thiên của $y=-x^3+3x$: \"Vì $a=-1<0$ nên đồ thị đi lên rồi đi xuống, do đó $x=-1$ là điểm cực đại với $y(-1)=2$\". Kết quả đúng là gì?",
    "answer": "Điểm cực tiểu $(-1;\\ -2)$ và điểm cực đại $(1;\\ 2)$.",
    "checks": [
      {
        "expr": "(-x**3+3*x).subs(x, -1)",
        "expect": "-2"
      },
      {
        "expr": "diff(-x**3+3*x, x).subs(x, 0)",
        "expect": "3"
      }
    ],
    "why": "Ta có $y'=-3x^2+3$ dương trên $(-1;\\ 1)$ và âm bên ngoài, nên hàm số giảm, tăng rồi giảm. Do đó $x=-1$ là cực tiểu với $y(-1)=-2$ và $x=1$ là cực đại với $y(1)=2$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Điểm cực đại $(-1;\\ 2)$ và điểm cực tiểu $(1;\\ -2)$, như lời giải nêu.",
        "Điểm cực tiểu $(-1;\\ -2)$ và điểm cực đại $(1;\\ 2)$.",
        "Điểm cực đại $(-1;\\ -2)$ và điểm cực tiểu $(1;\\ 2)$, như lời giải nêu."
      ],
      "correct": 1
    }
  },
  "vdc-gtln-tham-so": {
    "prompt": "Một lời giải tìm $m$ để giá trị nhỏ nhất của $f(x)=x^2-2x+m$ trên $[0;\\ 3]$ bằng $2$: \"Giá trị nhỏ nhất ở đầu mút $x=0$, tức $f(0)=m=2$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $m=3$, vì phải xét cả đỉnh $x=1$ nằm trong đoạn.",
    "checks": [
      {
        "expr": "(x**2-2*x+3).subs(x, 1)",
        "expect": "2"
      },
      {
        "expr": "(x**2-2*x+3).subs(x, 0)",
        "expect": "3"
      }
    ],
    "why": "Hàm bậc hai có đỉnh $x=1$ nằm trong $[0;\\ 3]$ và $f(1)=m-1$ nhỏ hơn $f(0)=m$ và $f(3)=m+3$. Do đó $m-1=2$, suy ra $m=3$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$m=3$, vì phải xét cả đỉnh $x=1$ nằm trong đoạn.",
        "$m=2$, vì giá trị nhỏ nhất luôn ở đầu mút $x=0$ của đoạn.",
        "$m=-1$, vì giá trị nhỏ nhất ở đầu mút $x=3$ của đoạn."
      ],
      "correct": 0
    }
  },
  "toi-uu": {
    "prompt": "Một lời giải làm bể cá hình hộp đáy vuông cạnh $x$, không nắp, thể tích $32$, chiều cao $h=\\frac{32}{x^2}$, diện tích vật liệu $S=x^2+\\frac{128}{x}$. Lời giải viết: \"$S'=2x-\\frac{128}{x^2}=0$ nên $x^2=64$, $x=8$\". Nhận xét nào đúng?",
    "answer": "Sai ở bước giải phương trình: $x^3=64$ nên $x=4$ và $S_{\\min}=48$.",
    "checks": [
      {
        "expr": "diff(x**2+128/x, x).subs(x, 4)",
        "expect": "0"
      },
      {
        "expr": "(x**2+128/x).subs(x, 4)",
        "expect": "48"
      }
    ],
    "why": "Nhân hai vế $2x=\\frac{128}{x^2}$ với $x^2$ được $2x^3=128$, tức $x^3=64$ và $x=4$. Khi đó $S=16+32=48$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì $x=8$ cho $S=64+16=80$ là giá trị nhỏ nhất.",
        "Sai ở bước lập $S$: phải có thêm diện tích nắp nên $S=2x^2+\\frac{128}{x}$.",
        "Sai ở bước giải phương trình: $x^3=64$ nên $x=4$ và $S_{\\min}=48$."
      ],
      "correct": 2
    }
  },
  "tham-so-dd": {
    "prompt": "Một lời giải tìm $m$ để $y=x^3-3x^2+mx$ đồng biến trên $\\mathbb{R}$: \"Cần $y'=3x^2-6x+m\\ge0$ với mọi $x$, tức $\\Delta'=9-3m\\ge0$, suy ra $m\\le3$\". Nhận xét nào đúng?",
    "answer": "Sai vì phải đảo dấu: cần $\\Delta'\\le0$, nên $m\\ge3$.",
    "checks": [
      {
        "expr": "discriminant(3*x**2-6*x+3, x)",
        "expect": "0"
      },
      {
        "expr": "(3*x**2-6*x+3).subs(x, 1)",
        "expect": "0"
      }
    ],
    "why": "Tam thức $3x^2-6x+m$ có hệ số $a=3>0$ nên không âm với mọi $x$ khi $\\Delta'\\le0$, tức $9-3m\\le0$ và $m\\ge3$. Với $m=3$ ta có $y'=3(x-1)^2\\ge0$ nên vẫn nhận.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì cần $\\Delta'<0$, tức $m>3$; giá trị $m=3$ bị loại.",
        "Sai vì phải đảo dấu: cần $\\Delta'\\le0$, nên $m\\ge3$.",
        "Đúng, kết quả là $m\\le3$."
      ],
      "correct": 1
    }
  },
  "boi-cuc-tri": {
    "prompt": "Một lời giải đếm cực trị của hàm số có $f'(x)=x(x-2)^2(x+1)^3$: \"$f'$ có ba nghiệm $x=0$, $x=2$, $x=-1$ nên hàm số có ba điểm cực trị\". Nhận xét nào đúng?",
    "answer": "Sai vì $x=2$ là nghiệm bội chẵn, $f'$ không đổi dấu; chỉ có hai điểm cực trị.",
    "checks": [
      {
        "expr": "(x*(x-2)**2*(x+1)**3).subs(x, 1)",
        "expect": "8"
      },
      {
        "expr": "(x*(x-2)**2*(x+1)**3).subs(x, 3)",
        "expect": "192"
      }
    ],
    "why": "Nghiệm bội chẵn không làm $f'$ đổi dấu: $f'(1)=8>0$ và $f'(3)=192>0$ nên $x=2$ không là cực trị. Chỉ $x=0$ và $x=-1$ (bội lẻ) làm $f'$ đổi dấu.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì $x=2$ là nghiệm bội chẵn, $f'$ không đổi dấu; chỉ có hai điểm cực trị.",
        "Đúng, vì mỗi nghiệm của $f'$ đều là một điểm cực trị.",
        "Sai vì $x=-1$ là nghiệm bội ba nên không phải điểm cực trị; chỉ có hai điểm cực trị."
      ],
      "correct": 0
    }
  },
  "nhan-dang-do-thi": {
    "prompt": "Một lời giải xét chiều biến thiên của $y=\\frac{x-3}{x+2}$: \"Với $a=1$, $b=-3$, $c=1$, $d=2$ ta có $ad-bc=1\\cdot2-3\\cdot1=-1<0$ nên hàm số nghịch biến trên từng khoảng xác định\". Nhận xét nào đúng?",
    "answer": "Sai ở dấu của $b$: $ad-bc=5>0$ nên hàm số đồng biến.",
    "checks": [
      {
        "expr": "diff((x-3)/(x+2), x).subs(x, 0)",
        "expect": "5/4"
      },
      {
        "expr": "limit((x-3)/(x+2), x, oo)",
        "expect": "1"
      }
    ],
    "why": "Vì $b=-3$ nên $ad-bc=1\\cdot2-(-3)\\cdot1=5>0$. Do đó $y'=\\frac{5}{(x+2)^2}>0$ và hàm số đồng biến trên từng khoảng xác định.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì $ad-bc=-1<0$ nên hàm số nghịch biến.",
        "Sai vì $y'=\\frac{ad-bc}{(cx+d)^2}\\le0$ với mọi $x$ thuộc tập xác định.",
        "Sai ở dấu của $b$: $ad-bc=5>0$ nên hàm số đồng biến."
      ],
      "correct": 2
    }
  },
  "tuong-giao": {
    "prompt": "Một lời giải tìm $m$ để $x^3-3x=m$ có ba nghiệm phân biệt: \"Hàm $f(x)=x^3-3x$ có $f(-1)=2$ và $f(1)=-2$, nên đường $y=m$ cắt đồ thị tại ba điểm khi $-2\\le m\\le2$\". Nhận xét nào đúng?",
    "answer": "Sai vì tại $m=\\pm2$ chỉ có hai nghiệm; đúng là $-2<m<2$.",
    "checks": [
      {
        "expr": "factor(x**3-3*x-2)",
        "expect": "(x-2)*(x+1)**2"
      },
      {
        "expr": "(x**3-3*x).subs(x, -1)",
        "expect": "2"
      }
    ],
    "why": "Khi $m=2$ ta có $x^3-3x-2=(x-2)(x+1)^2$ chỉ có hai nghiệm phân biệt; tương tự khi $m=-2$. Vì đường $y=m$ tiếp xúc đồ thị tại điểm cực trị nên phải có $-2<m<2$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì khi $m=2$ hoặc $m=-2$ đường thẳng vẫn cắt đồ thị ba lần.",
        "Sai vì tại $m=\\pm2$ chỉ có hai nghiệm; đúng là $-2<m<2$.",
        "Sai vì phải có $m>2$ hoặc $m<-2$ để có ba nghiệm."
      ],
      "correct": 1
    }
  },
  "tham-so-cuc-tri": {
    "prompt": "Một lời giải tìm $m$ để $y=x^3+3x^2+mx$ có hai điểm cực trị: \"$y'=3x^2+6x+m=0$ có hai nghiệm khi $\\Delta'=9-3m\\ge0$, tức $m\\le3$\". Nhận xét nào đúng?",
    "answer": "Sai vì $m=3$ làm $y'=3(x+1)^2$ không đổi dấu; cần $m<3$.",
    "checks": [
      {
        "expr": "discriminant(3*x**2+6*x+3, x)",
        "expect": "0"
      },
      {
        "expr": "(3*x**2+6*x+3).subs(x, -2)",
        "expect": "3"
      }
    ],
    "why": "Cần $y'=0$ có hai nghiệm phân biệt để $y'$ đổi dấu. Với $m=3$, $\\Delta'=0$ và $y'=3(x+1)^2\\ge0$ nên không có cực trị; phải có $\\Delta'>0$, tức $m<3$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì $m=3$ làm $y'=3(x+1)^2$ không đổi dấu; cần $m<3$.",
        "Đúng, vì $\\Delta'=0$ vẫn cho hai điểm cực trị trùng nhau.",
        "Sai vì phải có $\\Delta'<0$, tức $m>3$."
      ],
      "correct": 0
    }
  },
  "tiep-tuyen-hs": {
    "prompt": "Một lời giải viết tiếp tuyến của $y=x^3-3x$ tại điểm có hoành độ $2$: \"$y'=3x^2-3$ nên $y'(2)=9$; tiếp tuyến là $y=9(x-2)=9x-18$\". Nhận xét nào đúng?",
    "answer": "Sai vì thiếu $y(2)=2$; đúng là $y=9x-16$.",
    "checks": [
      {
        "expr": "diff(x**3-3*x, x).subs(x, 2)",
        "expect": "9"
      },
      {
        "expr": "(9*(0-2)+(2**3-3*2))",
        "expect": "-16"
      }
    ],
    "why": "Phương trình tiếp tuyến là $y=y'(x_0)(x-x_0)+y(x_0)$. Ở đây $y(2)=8-6=2$ bị bỏ sót, nên tiếp tuyến đúng là $y=9(x-2)+2=9x-16$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, tiếp tuyến cần tìm là $y=9x-18$, đi qua điểm $(2;\\ 0)$.",
        "Sai vì thiếu $y(2)=2$; đúng là $y=9x-16$.",
        "Sai vì $y'(2)=6$ nên tiếp tuyến là $y=6x-10$."
      ],
      "correct": 1
    }
  },
  "giao-do-thi-duong-thang": {
    "prompt": "Một lời giải đếm giao điểm của $y=x^3-3x$ và đường thẳng $y=2$: \"Phương trình $x^3-3x-2=0$ có nghiệm $x=-1$ (kép) và $x=2$, tức ba nghiệm, nên có $3$ giao điểm\". Nhận xét nào đúng?",
    "answer": "Sai vì nghiệm kép chỉ cho một điểm chung: có $2$ giao điểm.",
    "checks": [
      {
        "expr": "factor(x**3-3*x-2)",
        "expect": "(x-2)*(x+1)**2"
      },
      {
        "expr": "(x**3-3*x).subs(x, -1)",
        "expect": "2"
      }
    ],
    "why": "Phân tích $x^3-3x-2=(x-2)(x+1)^2$. Nghiệm kép $x=-1$ ứng với một điểm chung duy nhất (đường thẳng tiếp xúc đồ thị), nên có hai giao điểm là $(-1;\\ 2)$ và $(2;\\ 2)$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì mỗi nghiệm kép được tính hai lần, tổng cộng ba lần.",
        "Sai vì phương trình chỉ có nghiệm $x=2$ nên có $1$ giao điểm.",
        "Sai vì nghiệm kép chỉ cho một điểm chung: có $2$ giao điểm."
      ],
      "correct": 2
    }
  },
  "tuong-giao-tham-so": {
    "prompt": "Một lời giải tìm $m$ để đường thẳng $y=m$ cắt $y=x^4-2x^2$ tại bốn điểm phân biệt: \"Đồ thị có cực tiểu $y=-1$ tại $x=\\pm1$ và cực đại $y=0$ tại $x=0$, nên có bốn giao điểm khi $-1\\le m\\le0$\". Nhận xét nào đúng?",
    "answer": "Sai vì $m=0$ cho ba giao điểm; cần $-1<m<0$.",
    "checks": [
      {
        "expr": "factor(x**4-2*x**2)",
        "expect": "x**2*(x**2-2)"
      },
      {
        "expr": "factor(x**4-2*x**2+1)",
        "expect": "(x-1)**2*(x+1)**2"
      }
    ],
    "why": "Khi $m=0$ ta có $x^4-2x^2=x^2(x^2-2)$ với nghiệm kép $x=0$, nên chỉ có ba giao điểm. Khi $m=-1$ ta có $(x^2-1)^2=0$ nên chỉ có hai giao điểm. Do đó phải có $-1<m<0$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì phải có $m>0$ để có bốn giao điểm.",
        "Sai vì $m=0$ cho ba giao điểm; cần $-1<m<0$.",
        "Đúng, vì ở hai đầu mút $m=-1$ và $m=0$ vẫn có bốn nghiệm."
      ],
      "correct": 1
    }
  },
  "tiep-xuc-hai-do-thi": {
    "prompt": "Một lời giải tìm $m$ để $y=x^3$ tiếp xúc với đường thẳng $y=3x+m$: \"Hệ số góc bằng nhau: $3x^2=3$ nên $x=1$; thay vào $x^3=3x+m$ được $m=-2$\". Nhận xét nào đúng?",
    "answer": "Thiếu $x=-1$: có $m=-2$ và $m=2$.",
    "checks": [
      {
        "expr": "(x**3-3*x).subs(x, 1)",
        "expect": "-2"
      },
      {
        "expr": "(x**3-3*x).subs(x, -1)",
        "expect": "2"
      }
    ],
    "why": "Từ $3x^2=3$ ta có $x=1$ hoặc $x=-1$. Với $x=1$: $m=1-3=-2$. Với $x=-1$: $m=-1+3=2$. Cả hai đều cho tiếp xúc nên bỏ sót một giá trị.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Thiếu $x=-1$: có $m=-2$ và $m=2$.",
        "Đúng, vì $x=-1$ không thuộc nhánh dương của đồ thị.",
        "Sai vì phải thay $x=1$ vào $y'=3x+m$ để tìm $m$."
      ],
      "correct": 0
    }
  },
  "quy-tac-vecto-kg": {
    "prompt": "Hình hộp chữ nhật $ABCD.A'B'C'D'$ có $AB=3$, $AD=4$, $AA'=12$. Một lời giải viết: \"$\\overrightarrow{AC'}=\\overrightarrow{AB}+\\overrightarrow{AD}+\\overrightarrow{AA'}$ nên $|\\overrightarrow{AC'}|=3+4+12=19$\". Nhận xét nào đúng?",
    "answer": "Sai ở độ dài: $|\\overrightarrow{AC'}|=\\sqrt{3^2+4^2+12^2}=13$.",
    "checks": [
      {
        "expr": "sqrt(3**2+4**2+12**2)",
        "expect": "13"
      },
      {
        "expr": "sqrt(3+4+12)",
        "expect": "sqrt(19)"
      }
    ],
    "why": "Quy tắc hình hộp cho đúng đẳng thức vectơ, nhưng độ dài của tổng không bằng tổng các độ dài. Vì ba cạnh đôi một vuông góc nên $|\\overrightarrow{AC'}|^2=9+16+144=169$ và $|\\overrightarrow{AC'}|=13$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai ở độ dài: $|\\overrightarrow{AC'}|=\\sqrt{3^2+4^2+12^2}=13$.",
        "Đúng, vì độ dài của tổng luôn bằng tổng các độ dài của các vectơ.",
        "Sai ở độ dài: kết quả là $\\sqrt{3+4+12}=\\sqrt{19}$ vì lấy căn của tổng."
      ],
      "correct": 0
    }
  },
  "phan-tich-vecto": {
    "prompt": "Cho hình hộp $ABCD.A'B'C'D'$ với $\\vec a=\\overrightarrow{AB}$, $\\vec b=\\overrightarrow{AD}$, $\\vec c=\\overrightarrow{AA'}$. Một lời giải viết $\\overrightarrow{CA'}=\\vec a+\\vec b+\\vec c$. Kết quả đúng của $\\overrightarrow{CA'}$ là gì?",
    "answer": "Đáp án đúng: $\\overrightarrow{CA'}=-\\vec a-\\vec b+\\vec c$.",
    "checks": [
      {
        "expr": "(Matrix([0,0,1])-Matrix([1,1,0]))[0]",
        "expect": "-1"
      },
      {
        "expr": "(Matrix([0,0,1])-Matrix([1,1,0]))[2]",
        "expect": "1"
      }
    ],
    "why": "Ta có $\\overrightarrow{CA'}=\\overrightarrow{CA}+\\overrightarrow{AA'}=-(\\vec a+\\vec b)+\\vec c$. Vectơ $\\vec a+\\vec b+\\vec c$ là $\\overrightarrow{AC'}$, không phải $\\overrightarrow{CA'}$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$\\overrightarrow{CA'}=\\vec a+\\vec b-\\vec c$, tức đảo chiều.",
        "$\\overrightarrow{CA'}=\\vec a+\\vec b+\\vec c$, như lời giải nêu.",
        "$\\overrightarrow{CA'}=-\\vec a-\\vec b+\\vec c$."
      ],
      "correct": 2
    }
  },
  "tich-vo-huong-hinh": {
    "prompt": "Cho $|\\vec a|=3$, $|\\vec b|=4$ và góc giữa hai vectơ bằng $120^\\circ$. Một lời giải viết: \"$\\vec a\\cdot\\vec b=3\\cdot4\\cdot\\cos120^\\circ=12\\cdot\\frac12=6$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $\\vec a\\cdot\\vec b=-6$, vì $\\cos120^\\circ=-\\frac12$.",
    "checks": [
      {
        "expr": "3*4*cos(2*pi/3)",
        "expect": "-6"
      },
      {
        "expr": "3*4*sin(2*pi/3)",
        "expect": "6*sqrt(3)"
      }
    ],
    "why": "Góc tù có côsin âm: $\\cos120^\\circ=-\\frac12$, nên $\\vec a\\cdot\\vec b=12\\cdot\\left(-\\frac12\\right)=-6$. Tích vô hướng của hai vectơ tạo góc tù luôn âm.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$\\vec a\\cdot\\vec b=6$, đúng như lời giải nêu.",
        "$\\vec a\\cdot\\vec b=-6$, vì $\\cos120^\\circ=-\\frac12$.",
        "$\\vec a\\cdot\\vec b=-6\\sqrt3$, vì $\\cos120^\\circ=-\\frac{\\sqrt3}{2}$."
      ],
      "correct": 1
    }
  },
  "dong-phang-3-vecto": {
    "prompt": "Cho $\\vec a=(1;\\ 0;\\ 1)$, $\\vec b=(0;\\ 1;\\ 1)$, $\\vec c=(1;\\ 1;\\ 2)$. Một lời giải viết: \"Không có vectơ nào cùng phương với vectơ khác nên ba vectơ không đồng phẳng\". Nhận xét nào đúng?",
    "answer": "Sai vì $\\vec c=\\vec a+\\vec b$ nên ba vectơ đồng phẳng.",
    "checks": [
      {
        "expr": "Matrix([[1,0,1],[0,1,1],[1,1,2]]).det()",
        "expect": "0"
      },
      {
        "expr": "(Matrix([1,0,1])+Matrix([0,1,1]))[2]",
        "expect": "2"
      }
    ],
    "why": "Ba vectơ đồng phẳng khi định thức ba hàng bằng $0$, không phải khi có hai vectơ cùng phương. Ở đây $\\vec c=\\vec a+\\vec b$ và định thức bằng $0$ nên ba vectơ đồng phẳng.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì ba vectơ đôi một không cùng phương thì không đồng phẳng.",
        "Sai vì ba vectơ đồng phẳng khi $\\vec a\\cdot\\vec b=0$.",
        "Sai vì $\\vec c=\\vec a+\\vec b$ nên ba vectơ đồng phẳng."
      ],
      "correct": 2
    }
  },
  "chung-minh-vecto-kg": {
    "prompt": "Cho $G$ là trọng tâm tam giác $ABC$ và $O$ là điểm bất kì. Một lời giải viết $\\overrightarrow{OG}=\\frac{1}{2}\\left(\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}\\right)$. Đẳng thức đúng là gì?",
    "answer": "Đáp án đúng: $\\overrightarrow{OG}=\\frac{1}{3}\\left(\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}\\right)$.",
    "checks": [
      {
        "expr": "(Matrix([0,0,0])+Matrix([3,0,0])+Matrix([0,3,0]))[0]/3",
        "expect": "1"
      },
      {
        "expr": "(Matrix([0,0,0])+Matrix([3,0,0])+Matrix([0,3,0]))[1]/3",
        "expect": "1"
      }
    ],
    "why": "Từ $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec0$ và $\\overrightarrow{GA}=\\overrightarrow{OA}-\\overrightarrow{OG}$ ta được $3\\overrightarrow{OG}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$. Hệ số là $\\frac13$, bằng số đỉnh của tam giác.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$\\overrightarrow{OG}=\\frac{1}{2}\\left(\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}\\right)$, như lời giải nêu.",
        "$\\overrightarrow{OG}=\\frac{1}{3}\\left(\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}\\right)$.",
        "$\\overrightarrow{OG}=\\overrightarrow{OA}+\\overrightarrow{OB}+\\overrightarrow{OC}$."
      ],
      "correct": 1
    }
  },
  "tinh-goc-do-dai-vecto": {
    "prompt": "Hình lập phương $ABCD.A'B'C'D'$ có cạnh $1$ và hệ trục với $A$ là gốc, $B(1;\\ 0;\\ 0)$, $D(0;\\ 1;\\ 0)$, $A'(0;\\ 0;\\ 1)$. Một lời giải viết $\\overrightarrow{AC'}=(1;\\ 1;\\ 1)$, $\\overrightarrow{BD'}=(1;\\ 1;\\ 1)$ nên côsin góc giữa $AC'$ và $BD'$ bằng $1$. Kết quả đúng là gì?",
    "answer": "Côsin bằng $\\frac13$, vì $\\overrightarrow{BD'}=(-1;\\ 1;\\ 1)$.",
    "checks": [
      {
        "expr": "Abs(Matrix([1,1,1]).dot(Matrix([-1,1,1])))/3",
        "expect": "1/3"
      },
      {
        "expr": "Matrix([0,1,1])[0]-Matrix([1,0,0])[0]",
        "expect": "-1"
      }
    ],
    "why": "Ta có $D'(0;\\ 1;\\ 1)$ và $B(1;\\ 0;\\ 0)$ nên $\\overrightarrow{BD'}=(-1;\\ 1;\\ 1)$. Khi đó $\\cos=\\frac{|-1+1+1|}{\\sqrt3\\cdot\\sqrt3}=\\frac13$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Côsin bằng $\\frac13$, vì $\\overrightarrow{BD'}=(-1;\\ 1;\\ 1)$.",
        "Côsin bằng $1$, đúng như lời giải nêu.",
        "Côsin bằng $-\\frac13$, vì tích vô hướng $\\overrightarrow{AC'}\\cdot\\overrightarrow{BD'}=-1$."
      ],
      "correct": 0
    }
  },
  "toa-do-hoa-hinh": {
    "prompt": "Hình chóp $S.ABC$ có $SA$, $AB$, $AC$ đôi một vuông góc và $SA=AB=AC=1$; chọn $A(0;\\ 0;\\ 0)$, $B(1;\\ 0;\\ 0)$, $C(0;\\ 1;\\ 0)$, $S(0;\\ 0;\\ 1)$. Mặt phẳng $(SBC)$ là $x+y+z-1=0$. Gọi $d$ là khoảng cách từ $A$ đến $(SBC)$. Một lời giải viết $d=\\frac{|-1|}{1^2+1^2+1^2}=\\frac13$. Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $d=\\frac{\\sqrt3}{3}$, vì mẫu có căn.",
    "checks": [
      {
        "expr": "Abs(0+0+0-1)/sqrt(1**2+1**2+1**2)",
        "expect": "sqrt(3)/3"
      },
      {
        "expr": "(x+y+z-1).subs({x:1, y:0, z:0})",
        "expect": "0"
      }
    ],
    "why": "Công thức khoảng cách từ điểm đến mặt phẳng có mẫu là $\\sqrt{a^2+b^2+c^2}=\\sqrt3$, không phải $a^2+b^2+c^2$. Vậy $d=\\frac{1}{\\sqrt3}=\\frac{\\sqrt3}{3}$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$d=\\frac13$, đúng như lời giải nêu.",
        "$d=\\frac{\\sqrt3}{3}$, vì mẫu có căn.",
        "$d=\\sqrt3$, vì phải nhân tử số $1$ với mẫu số $\\sqrt3$ của công thức."
      ],
      "correct": 1
    }
  },
  "nguyen-ham": {
    "prompt": "Cho $F(x)$ là nguyên hàm của $f(x)=2x+1$ với $F(0)=3$. Một lời giải viết: \"$F(x)=x^2+x+C$, và $F(0)=3$ nên $C=0$ vì $0^2+0=0$; vậy $F(2)=6$\". Kết quả đúng của $F(2)$ là gì?",
    "answer": "Đáp án đúng: $F(2)=9$, vì $F(0)=C=3$.",
    "checks": [
      {
        "expr": "(x**2+x+3).subs(x, 2)",
        "expect": "9"
      },
      {
        "expr": "(x**2+x+3).subs(x, 0)",
        "expect": "3"
      }
    ],
    "why": "Thay $x=0$ vào $F(x)=x^2+x+C$ ta được $F(0)=C$, mà $F(0)=3$ nên $C=3$. Do đó $F(2)=4+2+3=9$. Lời giải sai đã cho $C=0$ thay vì dùng điều kiện $F(0)=3$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$F(2)=6$, đúng như lời giải nêu.",
        "$F(2)=8$, vì $F(2)=F(0)+f(2)=3+5$.",
        "$F(2)=9$, vì $F(0)=C=3$."
      ],
      "correct": 2
    }
  },
  "tich-phan-bai": {
    "prompt": "Một lời giải tính $\\int_1^3(2x+1)\\,dx$: \"Một nguyên hàm là $F(x)=x^2+x$, nên tích phân bằng $F(3)+F(1)=12+2=14$\". Kết quả đúng là gì?",
    "answer": "Tích phân bằng $F(3)-F(1)=12-2=10$.",
    "checks": [
      {
        "expr": "integrate(2*x+1, (x, 1, 3))",
        "expect": "10"
      },
      {
        "expr": "(x**2+x).subs(x, 3)-(x**2+x).subs(x, 1)",
        "expect": "10"
      }
    ],
    "why": "Công thức Newton–Leibniz là $\\int_a^bf(x)\\,dx=F(b)-F(a)$, không phải tổng. Ta có $F(3)=12$ và $F(1)=2$ nên giá trị là $12-2=10$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Tích phân bằng $F(3)-F(1)=12-2=10$.",
        "Tích phân bằng $14$, đúng như lời giải nêu.",
        "Tích phân bằng $F(1)-F(3)=-10$."
      ],
      "correct": 0
    }
  },
  "dien-tich": {
    "prompt": "Một lời giải tính diện tích hình phẳng giới hạn bởi $y=x^2-4$ và trục $Ox$: \"$S=\\int_{-2}^{2}(x^2-4)\\,dx=-\\frac{32}{3}$, nên diện tích bằng $-\\frac{32}{3}$\". Nhận xét nào đúng?",
    "answer": "Sai vì diện tích phải lấy trị tuyệt đối: $S=\\frac{32}{3}$.",
    "checks": [
      {
        "expr": "integrate(x**2-4, (x, -2, 2))",
        "expect": "-32/3"
      },
      {
        "expr": "Abs(integrate(x**2-4, (x, -2, 2)))",
        "expect": "32/3"
      }
    ],
    "why": "Trên $[-2;\\ 2]$ hàm $x^2-4\\le0$ nên tích phân âm. Diện tích là $\\int_{-2}^{2}|x^2-4|\\,dx=\\left|-\\frac{32}{3}\\right|=\\frac{32}{3}$, không thể âm.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì tích phân của hàm liên tục luôn bằng diện tích hình phẳng.",
        "Sai vì diện tích phải lấy trị tuyệt đối: $S=\\frac{32}{3}$.",
        "Sai vì diện tích chỉ lấy một nửa: $S=\\frac{16}{3}$."
      ],
      "correct": 1
    }
  },
  "the-tich-tp": {
    "prompt": "Một lời giải tính thể tích khối tròn xoay khi quay hình phẳng giới hạn bởi $y=\\sqrt x$, trục $Ox$ và $x=4$ quanh $Ox$: \"$V=\\pi\\int_0^4\\sqrt x\\,dx=\\pi\\cdot\\frac{16}{3}$\". Nhận xét nào đúng?",
    "answer": "Sai vì chưa bình phương hàm: $V=\\pi\\int_0^4x\\,dx=8\\pi$.",
    "checks": [
      {
        "expr": "pi*integrate(x, (x, 0, 4))",
        "expect": "8*pi"
      },
      {
        "expr": "pi*integrate(sqrt(x), (x, 0, 4))",
        "expect": "16*pi/3"
      }
    ],
    "why": "Công thức thể tích là $V=\\pi\\int_a^b\\left[f(x)\\right]^2dx$. Với $f(x)=\\sqrt x$ ta có $f(x)^2=x$ nên $V=\\pi\\int_0^4x\\,dx=\\pi\\cdot8=8\\pi$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì $V=\\pi\\int_a^bf(x)\\,dx$ với $f(x)=\\sqrt x$.",
        "Sai vì phải nhân thêm hệ số $2$: $V=2\\pi\\cdot\\frac{16}{3}$.",
        "Sai vì chưa bình phương hàm: $V=\\pi\\int_0^4x\\,dx=8\\pi$."
      ],
      "correct": 2
    }
  },
  "doi-bien-tp": {
    "prompt": "Một lời giải tính $\\int_0^1 3x^2(x^3+1)^2\\,dx$: \"Đặt $u=x^3+1$ thì $du=3x^2\\,dx$, nên tích phân bằng $\\int_0^1u^2\\,du=\\frac13$\" (giữ nguyên cận). Kết quả đúng là gì?",
    "answer": "Bằng $\\frac73$, vì cận mới là $u(0)=1$ và $u(1)=2$.",
    "checks": [
      {
        "expr": "integrate(3*x**2*(x**3+1)**2, (x, 0, 1))",
        "expect": "7/3"
      },
      {
        "expr": "integrate(u**2, (u, 1, 2))",
        "expect": "7/3"
      }
    ],
    "why": "Khi đổi biến phải đổi cận: $x=0$ cho $u=1$ và $x=1$ cho $u=2$. Do đó tích phân bằng $\\int_1^2u^2\\,du=\\frac{8-1}{3}=\\frac73$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Bằng $\\frac13$, vì cận $0$ và $1$ giữ nguyên khi đổi biến.",
        "Bằng $\\frac73$, vì cận mới là $u(0)=1$ và $u(1)=2$.",
        "Bằng $\\frac83$, vì cận mới là $0$ và $2$."
      ],
      "correct": 1
    }
  },
  "tung-phan-bai": {
    "prompt": "Một lời giải tính $\\int_0^\\pi x\\sin x\\,dx$ bằng từng phần: \"Đặt $u=x$, $dv=\\sin x\\,dx$ nên $v=\\cos x$; tích phân bằng $\\left[x\\cos x\\right]_0^\\pi-\\int_0^\\pi\\cos x\\,dx=-\\pi-0=-\\pi$\". Kết quả đúng là gì?",
    "answer": "Bằng $\\pi$, vì $v=-\\cos x$.",
    "checks": [
      {
        "expr": "integrate(x*sin(x), (x, 0, pi))",
        "expect": "pi"
      },
      {
        "expr": "integrate(sin(x), x)",
        "expect": "-cos(x)"
      }
    ],
    "why": "Nguyên hàm của $\\sin x$ là $-\\cos x$, nên $v=-\\cos x$. Khi đó tích phân bằng $\\left[-x\\cos x\\right]_0^\\pi+\\int_0^\\pi\\cos x\\,dx=\\pi+0=\\pi$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Bằng $\\pi$, vì $v=-\\cos x$.",
        "Bằng $-\\pi$, đúng như lời giải nêu.",
        "Bằng $0$, vì $\\sin x$ đổi dấu trên đoạn."
      ],
      "correct": 0
    }
  },
  "van-toc-qd": {
    "prompt": "Một vật có vận tốc $v(t)=6-2t$ (m/s). Một lời giải tính quãng đường vật đi được từ $t=0$ đến $t=6$: \"$s=\\int_0^6(6-2t)\\,dt=0$, vậy vật không đi được mét nào\". Nhận xét nào đúng?",
    "answer": "Sai vì $0$ là độ dời; quãng đường là $\\int_0^6|v|\\,dt=18$ m.",
    "checks": [
      {
        "expr": "integrate(6-2*t, (t, 0, 6))",
        "expect": "0"
      },
      {
        "expr": "integrate(6-2*t, (t, 0, 3))+integrate(2*t-6, (t, 3, 6))",
        "expect": "18"
      }
    ],
    "why": "Tích phân $\\int_0^6v\\,dt=0$ chỉ là độ dời, vì vật đổi chiều tại $t=3$. Quãng đường là $\\int_0^6|v|\\,dt=\\int_0^3(6-2t)\\,dt+\\int_3^6(2t-6)\\,dt=9+9=18$ m.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì tích phân bằng $0$ nên quãng đường cũng bằng $0$ mét.",
        "Sai vì quãng đường là $\\int_0^3(6-2t)\\,dt=9$ m, chỉ lấy phần đầu.",
        "Sai vì $0$ là độ dời; quãng đường là $\\int_0^6|v|\\,dt=18$ m."
      ],
      "correct": 2
    }
  },
  "tp-tuyet-doi": {
    "prompt": "Một lời giải tính $\\int_{-1}^{3}|x-1|\\,dx$: \"$=\\left|\\int_{-1}^{3}(x-1)\\,dx\\right|=\\left|\\left[\\frac{x^2}{2}-x\\right]_{-1}^{3}\\right|=\\left|\\frac32-\\frac32\\right|=0$\". Kết quả đúng là gì?",
    "answer": "Bằng $4$, vì phải tách tại $x=1$ để bỏ dấu giá trị tuyệt đối.",
    "checks": [
      {
        "expr": "integrate(x-1, (x, -1, 3))",
        "expect": "0"
      },
      {
        "expr": "integrate(1-x, (x, -1, 1))+integrate(x-1, (x, 1, 3))",
        "expect": "4"
      }
    ],
    "why": "Không được đưa dấu giá trị tuyệt đối ra ngoài. Phải tách tại $x=1$: $\\int_{-1}^{1}(1-x)\\,dx+\\int_{1}^{3}(x-1)\\,dx=2+2=4$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Bằng $2$, vì chỉ cần tính nửa đoạn $[1;\\ 3]$.",
        "Bằng $4$, vì phải tách tại $x=1$ để bỏ dấu giá trị tuyệt đối.",
        "Bằng $0$, vì có thể đưa dấu giá trị tuyệt đối ra ngoài tích phân."
      ],
      "correct": 1
    }
  },
  "tp-chan-le": {
    "prompt": "Một lời giải tính $\\int_{-1}^{1}(x^2+x^3)\\,dx$: \"Hàm $x^2+x^3$ là hàm lẻ và khoảng lấy tích phân đối xứng nên tích phân bằng $0$\". Kết quả đúng là gì?",
    "answer": "Bằng $\\frac23$, vì $x^2$ là hàm chẵn.",
    "checks": [
      {
        "expr": "integrate(x**2+x**3, (x, -1, 1))",
        "expect": "2/3"
      },
      {
        "expr": "integrate(x**3, (x, -1, 1))",
        "expect": "0"
      }
    ],
    "why": "Hàm $x^2+x^3$ không chẵn cũng không lẻ. Phần lẻ $x^3$ cho $0$, còn phần chẵn $x^2$ cho $2\\int_0^1x^2\\,dx=\\frac23$. Vậy tích phân bằng $\\frac23$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Bằng $\\frac23$, vì $x^2$ là hàm chẵn.",
        "Bằng $0$, đúng như lời giải nêu.",
        "Bằng $\\frac13$, vì chỉ lấy tích phân trên $[0;\\ 1]$."
      ],
      "correct": 0
    }
  },
  "dt-hai-do-thi": {
    "prompt": "Một lời giải tính diện tích hình phẳng giới hạn bởi $y=x^2$ và $y=x+2$: \"Giao điểm có hoành độ $x=0$ và $x=2$ nên $S=\\int_0^2(x+2-x^2)\\,dx=\\frac{10}{3}$\". Nhận xét nào đúng?",
    "answer": "Sai vì cận phải là $-1$ và $2$, nên $S=\\frac92$.",
    "checks": [
      {
        "expr": "factor(x**2-x-2)",
        "expect": "(x-2)*(x+1)"
      },
      {
        "expr": "integrate(x+2-x**2, (x, -1, 2))",
        "expect": "9/2"
      }
    ],
    "why": "Phương trình hoành độ $x^2=x+2$ tương đương $(x-2)(x+1)=0$ nên các cận là $x=-1$ và $x=2$. Do đó $S=\\int_{-1}^{2}(x+2-x^2)\\,dx=\\frac92$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì phải lấy $S=\\int_{-1}^{2}(x^2-x-2)\\,dx=-\\frac92$.",
        "Đúng, vì cận lấy từ hai điểm nằm trên trục tung.",
        "Sai vì cận phải là $-1$ và $2$, nên $S=\\frac92$."
      ],
      "correct": 2
    }
  },
  "tp-huu-ti": {
    "prompt": "Một lời giải tính $\\int_0^1\\frac{x}{x+1}\\,dx$: \"Tích phân bằng $\\frac{\\int_0^1x\\,dx}{\\int_0^1(x+1)\\,dx}=\\frac{\\frac12}{\\frac32}=\\frac13$\". Nhận xét nào đúng?",
    "answer": "Sai vì phải tách $\\frac{x}{x+1}=1-\\frac{1}{x+1}$: được $1-\\ln2$.",
    "checks": [
      {
        "expr": "integrate(x/(x+1), (x, 0, 1))",
        "expect": "1-log(2)"
      },
      {
        "expr": "integrate(x, (x, 0, 1))/integrate(x+1, (x, 0, 1))",
        "expect": "1/3"
      }
    ],
    "why": "Tích phân của thương không bằng thương của các tích phân. Ta tách $\\frac{x}{x+1}=1-\\frac{1}{x+1}$ nên tích phân bằng $\\left[x-\\ln(x+1)\\right]_0^1=1-\\ln2$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì nguyên hàm của $\\frac{x}{x+1}$ là $\\ln(x+1)$; kết quả là $\\ln2$.",
        "Sai vì phải tách $\\frac{x}{x+1}=1-\\frac{1}{x+1}$: được $1-\\ln2$.",
        "Đúng, vì có thể chia riêng tích phân của tử cho tích phân của mẫu."
      ],
      "correct": 1
    }
  },
  "vdc-tp-tham-so": {
    "prompt": "Đường thẳng $x=k$ chia hình phẳng dưới $y=x^2$ trên $[0;\\ 2]$ thành hai phần có diện tích bằng nhau. Một lời giải viết: \"$\\int_0^kx^2\\,dx=\\frac{k^3}{3}=\\frac{4}{3}$ nên $k=\\frac43$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $k=\\sqrt[3]{4}$, vì $k^3=4$.",
    "checks": [
      {
        "expr": "integrate(x**2, (x, 0, 4**Rational(1,3)))",
        "expect": "4/3"
      },
      {
        "expr": "integrate(x**2, (x, 0, Rational(4,3)))",
        "expect": "64/81"
      }
    ],
    "why": "Diện tích cả hình là $\\int_0^2x^2\\,dx=\\frac83$ nên mỗi phần là $\\frac43$. Từ $\\frac{k^3}{3}=\\frac43$ ta có $k^3=4$ và $k=\\sqrt[3]{4}$, không phải $\\frac43$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$k=\\sqrt[3]{4}$, vì $k^3=4$.",
        "$k=\\frac43$, đúng như lời giải nêu.",
        "$k=1$, vì $k$ là trung điểm của đoạn $[0;\\ 2]$."
      ],
      "correct": 0
    }
  },
  "ung-dung-tp-12": {
    "prompt": "Một cổng parabol cao $5$ m và rộng $6$ m ở chân. Một lời giải viết: \"Diện tích cổng bằng diện tích tam giác cùng đáy và chiều cao: $\\frac12\\cdot6\\cdot5=15\\ \\mathrm{m}^2$\". Nhận xét nào đúng?",
    "answer": "Sai vì diện tích parabol bằng $\\frac23\\cdot6\\cdot5=20\\ \\mathrm{m}^2$.",
    "checks": [
      {
        "expr": "integrate(5-Rational(5,9)*x**2, (x, -3, 3))",
        "expect": "20"
      },
      {
        "expr": "Rational(2,3)*6*5",
        "expect": "20"
      }
    ],
    "why": "Chọn $y=5-\\frac59x^2$ trên $[-3;\\ 3]$ thì $S=\\int_{-3}^{3}\\left(5-\\frac59x^2\\right)dx=30-10=20\\ \\mathrm{m}^2$, bằng $\\frac23\\cdot6\\cdot5$. Tam giác nằm trong parabol nên diện tích nhỏ hơn.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì parabol và tam giác cùng đáy, cùng chiều cao thì cùng diện tích.",
        "Sai vì diện tích parabol bằng $\\frac23\\cdot6\\cdot5=20\\ \\mathrm{m}^2$.",
        "Sai vì diện tích parabol bằng $\\frac13\\cdot6\\cdot5=10\\ \\mathrm{m}^2$."
      ],
      "correct": 1
    }
  },
  "vecto-kg": {
    "prompt": "Cho $\\vec a=(1;\\ 2;\\ 2)$ và $\\vec b=(2;\\ 1;\\ -2)$. Một lời giải viết: \"$\\vec a\\cdot\\vec b=1\\cdot2+2\\cdot1+2\\cdot2=8$ nên hai vectơ không vuông góc\". Nhận xét nào đúng?",
    "answer": "Sai ở dấu thành phần thứ ba: tích vô hướng bằng $0$.",
    "checks": [
      {
        "expr": "Matrix([1,2,2]).dot(Matrix([2,1,-2]))",
        "expect": "0"
      },
      {
        "expr": "2*(-2)",
        "expect": "-4"
      }
    ],
    "why": "Thành phần thứ ba của $\\vec b$ là $-2$ nên $2\\cdot(-2)=-4$. Do đó $\\vec a\\cdot\\vec b=2+2-4=0$ và hai vectơ vuông góc.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì $\\vec a\\cdot\\vec b=8\\ne0$ nên hai vectơ không vuông góc.",
        "Sai vì tích vô hướng của hai vectơ là một vectơ $(2;\\ 2;\\ -4)$.",
        "Sai ở dấu thành phần thứ ba: tích vô hướng bằng $0$."
      ],
      "correct": 2
    }
  },
  "mat-phang": {
    "prompt": "Một lời giải viết phương trình mặt phẳng đi qua $A(1;\\ 2;\\ 3)$ với vectơ pháp tuyến $(2;\\ -1;\\ 1)$: \"$2x-y+z+D=0$, thế $A$ vào được $2-2+3+D=0$ nên $D=3$, mặt phẳng là $2x-y+z+3=0$\". Nhận xét nào đúng?",
    "answer": "Sai ở dấu: $3+D=0$ cho $D=-3$, vậy $2x-y+z-3=0$.",
    "checks": [
      {
        "expr": "(2*x-y+z-3).subs({x:1, y:2, z:3})",
        "expect": "0"
      },
      {
        "expr": "(2*x-y+z+3).subs({x:1, y:2, z:3})",
        "expect": "6"
      }
    ],
    "why": "Từ $3+D=0$ ta có $D=-3$. Mặt phẳng là $2x-y+z-3=0$, và thế $A(1;\\ 2;\\ 3)$ vào cho $2-2+3-3=0$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai ở dấu: $3+D=0$ cho $D=-3$, vậy $2x-y+z-3=0$.",
        "Đúng, mặt phẳng cần tìm là $2x-y+z+3=0$ như lời giải nêu.",
        "Sai vì $D=-(2+1+3)=-6$ nên mặt phẳng là $2x-y+z-6=0$."
      ],
      "correct": 0
    }
  },
  "duong-cau": {
    "prompt": "Một lời giải viết phương trình mặt cầu tâm $I(1;\\ -2;\\ 3)$ bán kính $4$: \"$(x-1)^2+(y-2)^2+(z-3)^2=16$\". Nhận xét nào đúng?",
    "answer": "Sai ở số hạng thứ hai: phải là $(y+2)^2$.",
    "checks": [
      {
        "expr": "((x-1)**2+(y+2)**2+(z-3)**2).subs({x:1, y:-2, z:7})",
        "expect": "16"
      },
      {
        "expr": "((x-1)**2+(y-2)**2+(z-3)**2).subs({x:1, y:-2, z:3})",
        "expect": "16"
      }
    ],
    "why": "Phương trình mặt cầu là $(x-a)^2+(y-b)^2+(z-c)^2=R^2$. Với $b=-2$ ta có $(y-(-2))^2=(y+2)^2$, nên phương trình đúng là $(x-1)^2+(y+2)^2+(z-3)^2=16$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì mặt cầu có bán kính $4$ nên vế phải bằng $16$.",
        "Sai ở số hạng thứ hai: phải là $(y+2)^2$.",
        "Sai ở vế phải: phải bằng $4$ chứ không phải $16$."
      ],
      "correct": 1
    }
  },
  "tinh-tich-co-huong": {
    "prompt": "Cho $\\vec a=(1;\\ 2;\\ 3)$ và $\\vec b=(0;\\ 1;\\ -1)$. Một lời giải viết thành phần thứ hai của $[\\vec a,\\vec b]$ là $1\\cdot(-1)-3\\cdot0=-1$. Nhận xét nào đúng?",
    "answer": "Sai vì thành phần thứ hai là $3\\cdot0-1\\cdot(-1)=1$.",
    "checks": [
      {
        "expr": "Matrix([1,2,3]).cross(Matrix([0,1,-1]))[1]",
        "expect": "1"
      },
      {
        "expr": "Matrix([1,2,3]).cross(Matrix([0,1,-1]))[0]",
        "expect": "-5"
      }
    ],
    "why": "Thành phần thứ hai của tích có hướng là $a_3b_1-a_1b_3=3\\cdot0-1\\cdot(-1)=1$, đổi chỗ so với cách viết của lời giải. Vậy $[\\vec a,\\vec b]=(-5;\\ 1;\\ 1)$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, thành phần thứ hai bằng $-1$.",
        "Sai vì thành phần thứ hai là $2\\cdot(-1)-3\\cdot1=-5$.",
        "Sai vì thành phần thứ hai là $3\\cdot0-1\\cdot(-1)=1$."
      ],
      "correct": 2
    }
  },
  "dien-tich-tam-giac": {
    "prompt": "Cho $A(1;\\ 0;\\ 0)$, $B(0;\\ 2;\\ 0)$, $C(0;\\ 0;\\ 2)$. Một lời giải viết: \"$[\\overrightarrow{AB},\\overrightarrow{AC}]=(4;\\ 2;\\ 2)$ nên diện tích tam giác $ABC$ bằng $|[\\overrightarrow{AB},\\overrightarrow{AC}]|=2\\sqrt6$\". Kết quả đúng là gì?",
    "answer": "Diện tích bằng $\\sqrt6$, vì phải nhân với $\\frac12$.",
    "checks": [
      {
        "expr": "Matrix([-1,2,0]).cross(Matrix([-1,0,2])).norm()/2",
        "expect": "sqrt(6)"
      },
      {
        "expr": "Matrix([-1,2,0]).cross(Matrix([-1,0,2]))[0]",
        "expect": "4"
      }
    ],
    "why": "Độ dài tích có hướng bằng diện tích hình bình hành. Diện tích tam giác bằng một nửa: $\\frac12\\sqrt{16+4+4}=\\frac12\\cdot2\\sqrt6=\\sqrt6$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Diện tích bằng $\\sqrt6$, vì phải nhân với $\\frac12$.",
        "Diện tích bằng $2\\sqrt6$, đúng như lời giải nêu.",
        "Diện tích bằng $\\sqrt{24}$, vì cần lấy căn bậc hai của tích có hướng."
      ],
      "correct": 0
    }
  },
  "the-tich-hon-tap": {
    "prompt": "Cho $A(0;\\ 0;\\ 0)$, $B(1;\\ 1;\\ 0)$, $C(0;\\ 1;\\ 1)$, $D(1;\\ 2;\\ 1)$. Một lời giải viết: \"$[\\overrightarrow{AB},\\overrightarrow{AC}]\\cdot\\overrightarrow{AD}\\ne0$ vì ba vectơ đều khác $\\vec0$, nên bốn điểm không đồng phẳng\". Nhận xét nào đúng?",
    "answer": "Sai vì tích hỗn tạp bằng $0$, bốn điểm đồng phẳng.",
    "checks": [
      {
        "expr": "Matrix([[1,1,0],[0,1,1],[1,2,1]]).det()",
        "expect": "0"
      },
      {
        "expr": "(Matrix([1,1,0])+Matrix([0,1,1]))[1]",
        "expect": "2"
      }
    ],
    "why": "Bốn điểm đồng phẳng khi tích hỗn tạp bằng $0$, không liên quan đến việc các vectơ khác $\\vec0$. Ở đây $\\overrightarrow{AD}=(1;\\ 2;\\ 1)=\\overrightarrow{AB}+\\overrightarrow{AC}$ nên định thức bằng $0$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì ba vectơ khác $\\vec0$ thì tích hỗn tạp khác $0$.",
        "Sai vì tích hỗn tạp bằng $0$, bốn điểm đồng phẳng.",
        "Sai vì thể tích tứ diện $ABCD$ bằng $\\frac16$ nên không đồng phẳng."
      ],
      "correct": 1
    }
  },
  "mp-qua-ba-diem": {
    "prompt": "Một lời giải viết phương trình mặt phẳng đi qua $A(2;\\ 0;\\ 0)$, $B(0;\\ 3;\\ 0)$, $C(0;\\ 0;\\ 6)$: \"$2x+3y+6z=1$\". Nhận xét nào đúng?",
    "answer": "Sai vì $2$, $3$, $6$ là mẫu số: $\\frac x2+\\frac y3+\\frac z6=1$.",
    "checks": [
      {
        "expr": "(3*x+2*y+z-6).subs({x:0, y:3, z:0})",
        "expect": "0"
      },
      {
        "expr": "(3*x+2*y+z-6).subs({x:0, y:0, z:6})",
        "expect": "0"
      }
    ],
    "why": "Mặt phẳng chắn trục có dạng $\\frac xa+\\frac yb+\\frac zc=1$ với $a=2$, $b=3$, $c=6$. Quy đồng được $3x+2y+z-6=0$; kiểm tra $A$: $6-6=0$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì các hệ số $2$, $3$, $6$ là hoành độ, tung độ, cao độ của ba điểm.",
        "Sai vì phương trình là $x+y+z=11$.",
        "Sai vì $2$, $3$, $6$ là mẫu số: $\\frac x2+\\frac y3+\\frac z6=1$."
      ],
      "correct": 2
    }
  },
  "goc-kc-12": {
    "prompt": "Một lời giải tính khoảng cách từ $M(1;\\ 1;\\ 1)$ đến mặt phẳng $x+2y+2z-8=0$: \"$d=\\frac{|1+2+2-8|}{1^2+2^2+2^2}=\\frac39=\\frac13$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $d=1$, vì mẫu số phải là $\\sqrt{1^2+2^2+2^2}=3$.",
    "checks": [
      {
        "expr": "Abs(1+2+2-8)/sqrt(1**2+2**2+2**2)",
        "expect": "1"
      },
      {
        "expr": "sqrt(1**2+2**2+2**2)",
        "expect": "3"
      }
    ],
    "why": "Công thức khoảng cách có mẫu là $\\sqrt{a^2+b^2+c^2}=\\sqrt9=3$, không phải $9$. Do đó $d=\\frac{|-3|}{3}=1$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$d=\\frac13$, đúng như lời giải nêu.",
        "$d=1$, vì mẫu số phải là $\\sqrt{1^2+2^2+2^2}=3$.",
        "$d=-1$, vì tử số $1+2+2-8=-3$ không lấy giá trị tuyệt đối."
      ],
      "correct": 1
    }
  },
  "pt-dt-oxyz": {
    "prompt": "Cho đường thẳng $d:\\ x=1+2t,\\ y=3-t,\\ z=-2+t$ và điểm $M(3;\\ 1;\\ -1)$. Một lời giải viết: \"Thế $t=1$ vào $x$ được $3$ nên $M$ thuộc $d$\". Nhận xét nào đúng?",
    "answer": "Sai vì phải kiểm cả ba tọa độ: $t=1$ cho $y=2\\ne1$.",
    "checks": [
      {
        "expr": "(3-t).subs(t, 1)",
        "expect": "2"
      },
      {
        "expr": "(-2+t).subs(t, 1)",
        "expect": "-1"
      }
    ],
    "why": "Điểm thuộc đường thẳng khi cùng một giá trị $t$ thỏa cả ba phương trình. Với $t=1$ ta có $x=3$, $z=-1$ nhưng $y=3-1=2\\ne1$, nên $M\\notin d$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì phải kiểm cả ba tọa độ: $t=1$ cho $y=2\\ne1$.",
        "Đúng, vì chỉ cần một tọa độ khớp là đủ để kết luận điểm thuộc đường thẳng.",
        "Sai vì $t=1$ làm $z=-3$ nên $M$ không thuộc $d$."
      ],
      "correct": 0
    }
  },
  "doan-thang-oxyz": {
    "prompt": "Cho $A(1;\\ 2;\\ 3)$ và $B(7;\\ 5;\\ 0)$. Điểm $M$ thuộc đoạn $AB$ thỏa $MA:MB=1:2$. Một lời giải viết $\\overrightarrow{AM}=\\frac12\\overrightarrow{AB}$ nên $M(4;\\ 3{,}5;\\ 1{,}5)$. Kết quả đúng của $M$ là gì?",
    "answer": "Đáp án đúng: $M(3;\\ 3;\\ 2)$, vì $\\overrightarrow{AM}=\\frac13\\overrightarrow{AB}$.",
    "checks": [
      {
        "expr": "1+Rational(1,3)*6",
        "expect": "3"
      },
      {
        "expr": "3+Rational(1,3)*(0-3)",
        "expect": "2"
      }
    ],
    "why": "Vì $MA:MB=1:2$ nên $MA=\\frac13AB$, tức $\\overrightarrow{AM}=\\frac13\\overrightarrow{AB}=\\frac13(6;\\ 3;\\ -3)=(2;\\ 1;\\ -1)$. Vậy $M=(1+2;\\ 2+1;\\ 3-1)=(3;\\ 3;\\ 2)$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$M(4;\\ 3{,}5;\\ 1{,}5)$, đúng như lời giải nêu.",
        "$M(5;\\ 4;\\ 1)$, vì $\\overrightarrow{AM}=\\frac23\\overrightarrow{AB}$ khi đảo tỉ lệ.",
        "$M(3;\\ 3;\\ 2)$, vì $\\overrightarrow{AM}=\\frac13\\overrightarrow{AB}$."
      ],
      "correct": 2
    }
  },
  "pt-mp-dang": {
    "prompt": "Cho $A(1;\\ 0;\\ 2)$ và $B(3;\\ 2;\\ 0)$. Một lời giải viết mặt phẳng trung trực của $AB$: \"Pháp tuyến $\\overrightarrow{AB}=(2;\\ 2;\\ -2)$, đi qua $A$ nên $x+y-z+1=0$\". Nhận xét nào đúng?",
    "answer": "Sai vì mặt phẳng phải đi qua trung điểm $M(2;\\ 1;\\ 1)$: $x+y-z-2=0$.",
    "checks": [
      {
        "expr": "(x+y-z-2).subs({x:2, y:1, z:1})",
        "expect": "0"
      },
      {
        "expr": "expand((x-1)**2+y**2+(z-2)**2-((x-3)**2+(y-2)**2+z**2))",
        "expect": "4*x+4*y-4*z-8"
      }
    ],
    "why": "Mặt phẳng trung trực phải đi qua trung điểm $M(2;\\ 1;\\ 1)$ của $AB$, không phải $A$. Với pháp tuyến $(1;\\ 1;\\ -1)$ ta có $x+y-z-2=0$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì pháp tuyến phải là $(1;\\ 1;\\ 1)$ chứ không phải $\\overrightarrow{AB}$.",
        "Sai vì mặt phẳng phải đi qua trung điểm $M(2;\\ 1;\\ 1)$: $x+y-z-2=0$.",
        "Đúng, vì mặt phẳng trung trực nhận $\\overrightarrow{AB}$ làm pháp tuyến."
      ],
      "correct": 1
    }
  },
  "lap-dt-mp": {
    "prompt": "Một lời giải viết đường thẳng qua $B(1;\\ 0;\\ -1)$ vuông góc với mặt phẳng $2x-y+3z+1=0$: \"Chỉ phương phải vuông góc với pháp tuyến $(2;\\ -1;\\ 3)$ nên chọn $\\vec u=(1;\\ 2;\\ 0)$\". Nhận xét nào đúng?",
    "answer": "Sai vì chỉ phương phải cùng phương với pháp tuyến: $\\vec u=(2;\\ -1;\\ 3)$.",
    "checks": [
      {
        "expr": "Matrix([1,2,0]).dot(Matrix([2,-1,3]))",
        "expect": "0"
      },
      {
        "expr": "Matrix([4,-2,6]).cross(Matrix([2,-1,3])).norm()",
        "expect": "0"
      }
    ],
    "why": "Đường thẳng vuông góc với mặt phẳng khi chỉ phương cùng phương với pháp tuyến. Vectơ $(1;\\ 2;\\ 0)$ có tích vô hướng $0$ với pháp tuyến, nên nó song song với mặt phẳng chứ không vuông góc.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì chỉ phương phải cùng phương với pháp tuyến: $\\vec u=(2;\\ -1;\\ 3)$.",
        "Đúng, vì chỉ phương và pháp tuyến luôn vuông góc.",
        "Sai vì chỉ phương phải là tích có hướng của hai vectơ $(2;\\ -1;\\ 3)$ và $(1;\\ 2;\\ 0)$."
      ],
      "correct": 0
    }
  },
  "tich-vo-huong-kg": {
    "prompt": "Cho $\\vec a=(1;\\ 0;\\ 1)$ và $\\vec b=(0;\\ 1;\\ 1)$. Một lời giải viết: \"$\\cos\\varphi=\\frac{\\vec a\\cdot\\vec b}{|\\vec a|+|\\vec b|}=\\frac{1}{2\\sqrt2}$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $\\cos\\varphi=\\frac12$, vì mẫu số là tích hai độ dài.",
    "checks": [
      {
        "expr": "Matrix([1,0,1]).dot(Matrix([0,1,1]))/(Matrix([1,0,1]).norm()*Matrix([0,1,1]).norm())",
        "expect": "1/2"
      },
      {
        "expr": "Matrix([1,0,1]).norm()*Matrix([0,1,1]).norm()",
        "expect": "2"
      }
    ],
    "why": "Công thức là $\\cos\\varphi=\\frac{\\vec a\\cdot\\vec b}{|\\vec a||\\vec b|}$ với mẫu là tích hai độ dài, không phải tổng. Ta có $\\vec a\\cdot\\vec b=1$ và $|\\vec a||\\vec b|=\\sqrt2\\cdot\\sqrt2=2$ nên $\\cos\\varphi=\\frac12$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$\\cos\\varphi=\\frac{1}{2\\sqrt2}$, đúng như lời giải nêu.",
        "$\\cos\\varphi=1$, vì tích vô hướng bằng $1$.",
        "$\\cos\\varphi=\\frac12$, vì mẫu số là tích hai độ dài."
      ],
      "correct": 2
    }
  },
  "goc-hai-dt-kg": {
    "prompt": "Hai đường thẳng có vectơ chỉ phương $\\vec u_1=(1;\\ 1;\\ 0)$ và $\\vec u_2=(-1;\\ 0;\\ 1)$. Một lời giải viết: \"$\\cos=\\frac{-1}{\\sqrt2\\cdot\\sqrt2}=-\\frac12$ nên góc giữa hai đường thẳng bằng $120^\\circ$\". Kết quả đúng là gì?",
    "answer": "Góc bằng $60^\\circ$, vì lấy $|\\cos|=\\frac12$.",
    "checks": [
      {
        "expr": "Abs(Matrix([1,1,0]).dot(Matrix([-1,0,1])))/(Matrix([1,1,0]).norm()*Matrix([-1,0,1]).norm())",
        "expect": "1/2"
      },
      {
        "expr": "Matrix([1,1,0]).dot(Matrix([-1,0,1]))",
        "expect": "-1"
      }
    ],
    "why": "Góc giữa hai đường thẳng nằm trong $[0^\\circ;\\ 90^\\circ]$ nên dùng giá trị tuyệt đối: $\\cos\\varphi=\\frac{|\\vec u_1\\cdot\\vec u_2|}{|\\vec u_1||\\vec u_2|}=\\frac{|-1|}{2}=\\frac12$, suy ra $\\varphi=60^\\circ$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Góc bằng $120^\\circ$, đúng như lời giải nêu.",
        "Góc bằng $60^\\circ$, vì lấy $|\\cos|=\\frac12$.",
        "Góc bằng $30^\\circ$, vì $\\sin\\varphi=\\frac12$."
      ],
      "correct": 1
    }
  },
  "song-song-vuong-goc-mp": {
    "prompt": "Cho $(P):\\ x+2y-z-1=0$ và $(Q):\\ 2x+4y-2z-2=0$. Một lời giải viết: \"Hai pháp tuyến $(1;\\ 2;\\ -1)$ và $(2;\\ 4;\\ -2)$ cùng phương nên hai mặt phẳng song song\". Nhận xét nào đúng?",
    "answer": "Sai vì chia $(Q)$ cho $2$ được đúng $(P)$ nên hai mặt phẳng trùng nhau.",
    "checks": [
      {
        "expr": "expand(2*(x+2*y-z-1))",
        "expect": "2*x+4*y-2*z-2"
      },
      {
        "expr": "Matrix([1,2,-1]).cross(Matrix([2,4,-2])).norm()",
        "expect": "0"
      }
    ],
    "why": "Phương trình $(Q)$ chia cho $2$ cho $x+2y-z-1=0$, đúng bằng $(P)$. Pháp tuyến cùng phương chỉ cho song song hoặc trùng; ở đây hai mặt phẳng trùng nhau.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì hai pháp tuyến cùng phương thì hai mặt phẳng luôn song song.",
        "Sai vì hai pháp tuyến cùng phương nên hai mặt phẳng vuông góc.",
        "Sai vì chia $(Q)$ cho $2$ được đúng $(P)$ nên hai mặt phẳng trùng nhau."
      ],
      "correct": 2
    }
  },
  "duong-mat-quan-he": {
    "prompt": "Cho đường thẳng $d$ qua $A(1;\\ 2;\\ 3)$ có chỉ phương $\\vec u=(1;\\ 1;\\ -1)$ và mặt phẳng $(P):\\ x+y+2z-9=0$. Một lời giải viết: \"$\\vec u\\cdot\\vec n=1+1-2=0$ nên $d$ song song với $(P)$\". Nhận xét nào đúng?",
    "answer": "Sai vì $A$ thuộc $(P)$ nên $d$ nằm trong $(P)$.",
    "checks": [
      {
        "expr": "(x+y+2*z-9).subs({x:1, y:2, z:3})",
        "expect": "0"
      },
      {
        "expr": "Matrix([1,1,-1]).dot(Matrix([1,1,2]))",
        "expect": "0"
      }
    ],
    "why": "Khi $\\vec u\\cdot\\vec n=0$ thì $d$ song song hoặc nằm trong $(P)$. Thế $A$: $1+2+6-9=0$ nên $A\\in(P)$, do đó $d$ nằm trong $(P)$ chứ không song song.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì $A$ thuộc $(P)$ nên $d$ nằm trong $(P)$.",
        "Đúng, vì tích vô hướng $\\vec u\\cdot\\vec n=0$ luôn cho $d$ song song với $(P)$.",
        "Sai vì $\\vec u\\cdot\\vec n=0$ nên $d$ vuông góc với $(P)$."
      ],
      "correct": 0
    }
  },
  "vtt-hai-dt": {
    "prompt": "Cho $d:\\ x=1+t,\\ y=2t,\\ z=3-t$ và $d':\\ x=2+2s,\\ y=2+4s,\\ z=2-2s$. Một lời giải viết: \"Chỉ phương $(2;\\ 4;\\ -2)=2(1;\\ 2;\\ -1)$ nên hai đường thẳng song song\". Nhận xét nào đúng?",
    "answer": "Sai vì $(2;\\ 2;\\ 2)\\in d$ khi $t=1$, nên hai đường trùng nhau.",
    "checks": [
      {
        "expr": "(3-t).subs(t, 1)",
        "expect": "2"
      },
      {
        "expr": "(2*t).subs(t, 1)",
        "expect": "2"
      }
    ],
    "why": "Chỉ phương cùng phương mới cho song song hoặc trùng. Điểm $(2;\\ 2;\\ 2)$ của $d'$ ứng với $t=1$ trên $d$ (vì $x=2$, $y=2$, $z=2$), nên hai đường thẳng trùng nhau.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì chỉ phương cùng phương nên hai đường thẳng cắt nhau.",
        "Sai vì $(2;\\ 2;\\ 2)\\in d$ khi $t=1$, nên hai đường trùng nhau.",
        "Đúng, vì hai chỉ phương cùng phương thì hai đường thẳng song song."
      ],
      "correct": 1
    }
  },
  "giao-hai-dt": {
    "prompt": "Cho $d:\\ x=t,\\ y=2t,\\ z=1$ và $d':\\ x=s,\\ y=1+s,\\ z=1+s$. Một lời giải viết: \"Từ hai phương trình đầu $t=s$ và $2t=1+s$ nên $t=s=1$, vậy hai đường thẳng cắt nhau tại $(1;\\ 2;\\ 1)$\". Nhận xét nào đúng?",
    "answer": "Sai vì phương trình thứ ba cho $1\\ne2$: không cắt.",
    "checks": [
      {
        "expr": "(1+s).subs(s, 1)",
        "expect": "2"
      },
      {
        "expr": "(2*t).subs(t, 1)",
        "expect": "2"
      }
    ],
    "why": "Phải thế $t=s=1$ vào phương trình thứ ba: $z=1$ trên $d$ nhưng $z=1+1=2$ trên $d'$. Hai giá trị khác nhau nên hai đường thẳng không cắt nhau.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì hệ hai phương trình đầu đã có nghiệm, nên hai đường cắt nhau.",
        "Sai vì $t=s=0$ mới là nghiệm của hệ hai phương trình đầu.",
        "Sai vì phương trình thứ ba cho $1\\ne2$: không cắt."
      ],
      "correct": 2
    }
  },
  "duong-cat-hai-dt": {
    "prompt": "Cho $d_1$ qua $O(0;\\ 0;\\ 0)$ có chỉ phương $\\vec u_1=(1;\\ 0;\\ 0)$ và $d_2$ qua $M_2(1;\\ 2;\\ 3)$ có chỉ phương $\\vec u_2=(0;\\ 1;\\ 0)$. Một lời giải viết khoảng cách giữa hai đường là $|\\overrightarrow{OM_2}|=\\sqrt{14}$. Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $d=3$, tính theo tích hỗn tạp.",
    "checks": [
      {
        "expr": "Abs(Matrix([1,0,0]).cross(Matrix([0,1,0])).dot(Matrix([1,2,3])))/Matrix([1,0,0]).cross(Matrix([0,1,0])).norm()",
        "expect": "3"
      },
      {
        "expr": "sqrt(1**2+2**2+3**2)",
        "expect": "sqrt(14)"
      }
    ],
    "why": "Độ dài $OM_2$ chỉ là khoảng cách giữa hai điểm, không phải giữa hai đường. Ta có $[\\vec u_1,\\vec u_2]=(0;\\ 0;\\ 1)$ nên $d=\\frac{|(0;0;1)\\cdot(1;2;3)|}{1}=3$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$d=3$, tính theo tích hỗn tạp.",
        "$d=\\sqrt{14}$, đúng như lời giải nêu về khoảng cách hai điểm.",
        "$d=1$, vì tích có hướng $(0;\\ 0;\\ 1)$ có độ dài $1$."
      ],
      "correct": 0
    }
  },
  "dt-trong-mp": {
    "prompt": "Đường thẳng $d$ qua $A(0;\\ 0;\\ 1)$ có chỉ phương $\\vec u=(1;\\ 0;\\ 1)$ cắt mặt phẳng $(P):\\ z=0$. Một lời giải viết: \"Hình chiếu của $d$ lên $(P)$ có cùng chỉ phương $(1;\\ 0;\\ 1)$\". Nhận xét nào đúng?",
    "answer": "Sai vì hình chiếu nằm trong $(P)$: chỉ phương $(1;\\ 0;\\ 0)$.",
    "checks": [
      {
        "expr": "Matrix([1,0,1]).dot(Matrix([0,0,1]))",
        "expect": "1"
      },
      {
        "expr": "Matrix([1,0,0]).dot(Matrix([0,0,1]))",
        "expect": "0"
      }
    ],
    "why": "Hình chiếu nằm trong $(P):\\ z=0$ nên chỉ phương của nó phải có thành phần $z=0$. Vectơ $(1;\\ 0;\\ 1)$ có $\\vec u\\cdot\\vec n=1\\ne0$ nên không nằm trong $(P)$; chỉ phương đúng là $(1;\\ 0;\\ 0)$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì hình chiếu có chỉ phương $(0;\\ 0;\\ 1)$ vuông góc với $(P)$.",
        "Sai vì hình chiếu nằm trong $(P)$: chỉ phương $(1;\\ 0;\\ 0)$.",
        "Đúng, vì hình chiếu của một đường thẳng giữ nguyên chỉ phương."
      ],
      "correct": 1
    }
  },
  "kc-hai-dt": {
    "prompt": "Cho $\\Delta_1$ qua $O(0;\\ 0;\\ 0)$ có chỉ phương $\\vec u_1=(1;\\ 1;\\ 0)$ và $\\Delta_2$ qua $M(0;\\ 0;\\ 2)$ có chỉ phương $\\vec u_2=(1;\\ -1;\\ 0)$. Một lời giải viết $d=\\left|[\\vec u_1,\\vec u_2]\\cdot\\overrightarrow{OM}\\right|=4$. Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $d=2$, vì còn phải chia cho $|[\\vec u_1,\\vec u_2]|=2$.",
    "checks": [
      {
        "expr": "Abs(Matrix([1,1,0]).cross(Matrix([1,-1,0])).dot(Matrix([0,0,2])))/Matrix([1,1,0]).cross(Matrix([1,-1,0])).norm()",
        "expect": "2"
      },
      {
        "expr": "Matrix([1,1,0]).cross(Matrix([1,-1,0])).norm()",
        "expect": "2"
      }
    ],
    "why": "Ta có $[\\vec u_1,\\vec u_2]=(0;\\ 0;\\ -2)$ nên $[\\vec u_1,\\vec u_2]\\cdot\\overrightarrow{OM}=-4$ và $|[\\vec u_1,\\vec u_2]|=2$. Khoảng cách là $\\frac{|-4|}{2}=2$, lời giải sai đã quên mẫu số.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$d=4$, đúng như lời giải nêu.",
        "$d=8$, vì phải nhân thêm với $|[\\vec u_1,\\vec u_2]|=2$.",
        "$d=2$, vì còn phải chia cho $|[\\vec u_1,\\vec u_2]|=2$."
      ],
      "correct": 2
    }
  },
  "hinh-chieu-dx": {
    "prompt": "Cho $M(2;\\ 1;\\ 3)$ và $(P):\\ x+y+z-3=0$. Một lời giải tìm hình chiếu $H=(1;\\ 0;\\ 2)$ rồi kết luận điểm đối xứng của $M$ qua $(P)$ là $H$. Nhận xét nào đúng?",
    "answer": "Sai vì $H$ chỉ là hình chiếu: $M'=2H-M=(0;\\ -1;\\ 1)$.",
    "checks": [
      {
        "expr": "(Matrix([2,1,3])-Rational(2+1+3-3,3)*Matrix([1,1,1]))[0]",
        "expect": "1"
      },
      {
        "expr": "(2*Matrix([1,0,2])-Matrix([2,1,3]))[1]",
        "expect": "-1"
      }
    ],
    "why": "Hình chiếu $H$ là trung điểm của $MM'$ nên $M'=2H-M=(2-2;\\ 0-1;\\ 4-3)=(0;\\ -1;\\ 1)$. Điểm đối xứng cách $(P)$ cùng khoảng như $M$ nhưng ở phía bên kia.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì $H$ chỉ là hình chiếu: $M'=2H-M=(0;\\ -1;\\ 1)$.",
        "Đúng, vì điểm đối xứng chính là hình chiếu của điểm đó.",
        "Sai vì điểm đối xứng là $M'=H+M=(3;\\ 1;\\ 5)$."
      ],
      "correct": 0
    }
  },
  "mat-cau-tx": {
    "prompt": "Cho mặt cầu tâm $O$ bán kính $3$ và mặt phẳng $(P):\\ 2x+2y+z-6=0$. Gọi $d$ là khoảng cách từ $O$ đến $(P)$. Một lời giải viết: \"$d=\\frac{|-6|}{\\sqrt{2^2+2^2+1^2}}=2<3$ nên mặt phẳng tiếp xúc với mặt cầu\". Nhận xét nào đúng?",
    "answer": "Sai vì $d=2<R=3$ nên mặt phẳng cắt mặt cầu; tiếp xúc phải có $d=R$.",
    "checks": [
      {
        "expr": "Abs(-6)/sqrt(2**2+2**2+1**2)",
        "expect": "2"
      },
      {
        "expr": "sqrt(3**2-2**2)",
        "expect": "sqrt(5)"
      }
    ],
    "why": "Tiếp xúc khi $d=R$. Ở đây $d=\\frac63=2<3=R$ nên mặt phẳng cắt mặt cầu theo một đường tròn, không phải tiếp xúc.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì khoảng cách nhỏ hơn bán kính nên mặt phẳng không có điểm chung.",
        "Sai vì $d=2<R=3$ nên mặt phẳng cắt mặt cầu; tiếp xúc phải có $d=R$.",
        "Đúng, vì khoảng cách nhỏ hơn bán kính thì tiếp xúc."
      ],
      "correct": 1
    }
  },
  "pt-mat-cau-tq": {
    "prompt": "Cho mặt cầu $x^2+y^2+z^2+2x-4y+6z+5=0$. Một lời giải viết: \"Tâm $I(-1;\\ 2;\\ -3)$ và bán kính $R=\\sqrt{1+4+9+5}=\\sqrt{19}$\". Nhận xét nào đúng?",
    "answer": "Sai ở dấu của hệ số tự do: $R=\\sqrt{1+4+9-5}=3$.",
    "checks": [
      {
        "expr": "sqrt(1+4+9-5)",
        "expect": "3"
      },
      {
        "expr": "((x+1)**2+(y-2)**2+(z+3)**2-9-(x**2+y**2+z**2+2*x-4*y+6*z+5))",
        "expect": "0"
      }
    ],
    "why": "Với $x^2+y^2+z^2-2ax-2by-2cz+d=0$ ta có $R^2=a^2+b^2+c^2-d$. Ở đây $a=-1$, $b=2$, $c=-3$, $d=5$ nên $R^2=1+4+9-5=9$ và $R=3$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai ở dấu của hệ số tự do: $R=\\sqrt{1+4+9-5}=3$.",
        "Đúng, vì $R^2=a^2+b^2+c^2+d$.",
        "Sai ở tâm: tâm là $I(1;\\ -2;\\ 3)$ và bán kính vẫn là $\\sqrt{19}$."
      ],
      "correct": 0
    }
  },
  "cau-cat-mp-dt": {
    "prompt": "Mặt phẳng $(P)$ cách tâm của một mặt cầu bán kính $10$ một khoảng $6$. Một lời giải viết: \"Bán kính đường tròn giao tuyến là $10-6=4$\". Kết quả đúng là gì?",
    "answer": "Bán kính bằng $8$, vì $r=\\sqrt{10^2-6^2}$.",
    "checks": [
      {
        "expr": "sqrt(10**2-6**2)",
        "expect": "8"
      },
      {
        "expr": "sqrt(10**2+6**2)",
        "expect": "2*sqrt(34)"
      }
    ],
    "why": "Tâm, hình chiếu của tâm lên $(P)$ và một điểm của đường tròn tạo tam giác vuông với cạnh huyền $R=10$ và một cạnh góc vuông $d=6$. Do đó $r=\\sqrt{10^2-6^2}=8$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Bán kính bằng $4$, đúng như lời giải nêu.",
        "Bán kính bằng $\\sqrt{136}$, vì $r=\\sqrt{10^2+6^2}$.",
        "Bán kính bằng $8$, vì $r=\\sqrt{10^2-6^2}$."
      ],
      "correct": 2
    }
  },
  "hai-cau-kc-ss": {
    "prompt": "Hai mặt cầu có bán kính $3$ và $2$, tâm cách nhau $1$. Một lời giải viết: \"Hai tâm cách nhau $3-2=1$ nên hai mặt cầu tiếp xúc ngoài\". Nhận xét nào đúng?",
    "answer": "Sai vì $d=|R_1-R_2|=1$ là tiếp xúc trong.",
    "checks": [
      {
        "expr": "Abs(3-2)",
        "expect": "1"
      },
      {
        "expr": "Abs(3+2)",
        "expect": "5"
      }
    ],
    "why": "Tiếp xúc ngoài khi $d=R_1+R_2=5$. Khi $d=|R_1-R_2|=1$ thì hai mặt cầu tiếp xúc trong, mặt cầu nhỏ nằm trong mặt cầu lớn.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì khi $d=1<5$ hai mặt cầu không có điểm chung.",
        "Sai vì $d=|R_1-R_2|=1$ là tiếp xúc trong.",
        "Đúng, vì khoảng cách tâm bằng hiệu hai bán kính."
      ],
      "correct": 1
    }
  },
  "tiep-dien-cau": {
    "prompt": "Mặt cầu tâm $I(1;\\ 2;\\ 3)$ bán kính $3$ chứa $M_0(2;\\ 4;\\ 5)$. Một lời giải viết tiếp diện tại $M_0$ nhận $\\overrightarrow{OM_0}=(2;\\ 4;\\ 5)$ làm pháp tuyến. Nhận xét nào đúng?",
    "answer": "Sai vì pháp tuyến phải là $\\overrightarrow{IM_0}=(1;\\ 2;\\ 2)$, từ tâm đến tiếp điểm.",
    "checks": [
      {
        "expr": "(x+2*y+2*z-20).subs({x:2, y:4, z:5})",
        "expect": "0"
      },
      {
        "expr": "(2-1)**2+(4-2)**2+(5-3)**2",
        "expect": "9"
      }
    ],
    "why": "Tiếp diện vuông góc với bán kính $IM_0$ nên pháp tuyến là $\\overrightarrow{IM_0}=(1;\\ 2;\\ 2)$, không phải $\\overrightarrow{OM_0}$. Phương trình là $(x-2)+2(y-4)+2(z-5)=0$, tức $x+2y+2z-20=0$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì pháp tuyến phải là $\\overrightarrow{IM_0}=(1;\\ 2;\\ 2)$, từ tâm đến tiếp điểm.",
        "Đúng, vì pháp tuyến luôn đi từ gốc tọa độ đến tiếp điểm.",
        "Sai vì pháp tuyến phải là $\\overrightarrow{M_0I}=(-1;\\ -2;\\ -2)$ và tiếp diện không đi qua $M_0$."
      ],
      "correct": 0
    }
  },
  "kc-diem-oxyz": {
    "prompt": "Một lời giải tính khoảng cách giữa hai mặt phẳng song song $x+2y+2z-1=0$ và $x+2y+2z+8=0$: \"$d=\\frac{|-1+8|}{\\sqrt{1^2+2^2+2^2}}=\\frac73$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $d=3$, vì lấy hiệu: $\\frac{|-1-8|}{3}$.",
    "checks": [
      {
        "expr": "Abs(-1-8)/sqrt(1**2+2**2+2**2)",
        "expect": "3"
      },
      {
        "expr": "Abs(-1+8)/sqrt(1**2+2**2+2**2)",
        "expect": "7/3"
      }
    ],
    "why": "Khoảng cách giữa hai mặt phẳng song song là $\\frac{|D_1-D_2|}{\\sqrt{a^2+b^2+c^2}}$. Ở đây $|-1-8|=9$ nên $d=\\frac93=3$; lời giải sai đã cộng hai hằng số.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$d=\\frac73$, đúng như lời giải nêu.",
        "$d=3$, vì lấy hiệu: $\\frac{|-1-8|}{3}$.",
        "$d=9$, vì mẫu số $\\sqrt{1^2+2^2+2^2}$ không cần chia."
      ],
      "correct": 1
    }
  },
  "mp-cuc-tri-oxyz": {
    "prompt": "Cho $(P):\\ z=0$, $A(0;\\ 0;\\ 2)$ và $B(0;\\ 12;\\ 3)$. Một lời giải viết: \"$MA+MB\\ge AB=\\sqrt{12^2+1^2}=\\sqrt{145}$ nên giá trị nhỏ nhất của $MA+MB$ với $M\\in(P)$ là $\\sqrt{145}$\". Nhận xét nào đúng?",
    "answer": "Sai vì hai điểm cùng phía: nhỏ nhất là $A'B=13$.",
    "checks": [
      {
        "expr": "sqrt(12**2+(3+2)**2)",
        "expect": "13"
      },
      {
        "expr": "sqrt(12**2+(3-2)**2)",
        "expect": "sqrt(145)"
      }
    ],
    "why": "Hai điểm $A$ và $B$ cùng phía với $(P)$ nên $M$ không thể nằm trên đoạn $AB$. Lấy $A'(0;\\ 0;\\ -2)$ đối xứng với $A$ thì $MA+MB=MA'+MB\\ge A'B=\\sqrt{12^2+5^2}=13$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì $AB$ là đoạn ngắn nhất nối hai điểm bất kì.",
        "Sai vì giá trị nhỏ nhất là $A'B=\\sqrt{12^2+3^2}=\\sqrt{153}$.",
        "Sai vì hai điểm cùng phía: nhỏ nhất là $A'B=13$."
      ],
      "correct": 2
    }
  },
  "cuc-tri-hieu-oxyz": {
    "prompt": "Cho $(P):\\ z=0$, $A(0;\\ 0;\\ 1)$ và $B(0;\\ 4;\\ -2)$. Một lời giải viết: \"$|MA-MB|\\le AB=\\sqrt{4^2+3^2}=5$ nên giá trị lớn nhất của $|MA-MB|$ với $M\\in(P)$ là $5$\". Nhận xét nào đúng?",
    "answer": "Sai vì $A$, $B$ khác phía: lớn nhất là $AB'=\\sqrt{17}$.",
    "checks": [
      {
        "expr": "sqrt(4**2+(2-1)**2)",
        "expect": "sqrt(17)"
      },
      {
        "expr": "sqrt(4**2+3**2)",
        "expect": "5"
      }
    ],
    "why": "Dấu bằng $|MA-MB|=AB$ cần $M$, $A$, $B$ thẳng hàng với $M$ nằm ngoài đoạn $AB$, điều này không xảy ra khi $A$, $B$ khác phía. Với $B'(0;\\ 4;\\ 2)$ ta có $|MA-MB'|\\le AB'=\\sqrt{16+1}=\\sqrt{17}$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì $A$, $B$ khác phía: lớn nhất là $AB'=\\sqrt{17}$.",
        "Đúng, vì $|MA-MB|\\le AB$ luôn đạt dấu bằng với mọi vị trí $M$.",
        "Sai vì giá trị lớn nhất bằng $0$, đạt khi $M$ cách đều hai điểm $A$, $B$."
      ],
      "correct": 0
    }
  },
  "tong-hop-oxyz": {
    "prompt": "Tứ diện $OABC$ có $A(4;\\ 0;\\ 0)$, $B(0;\\ 2;\\ 0)$, $C(0;\\ 0;\\ 1)$. Một lời giải viết: \"Đáy $OAB$ có diện tích $4\\cdot2=8$ nên $V=\\frac13\\cdot8\\cdot1=\\frac83$\". Nhận xét nào đúng?",
    "answer": "Sai vì đáy $OAB$ có diện tích $4$, nên $V=\\frac43$.",
    "checks": [
      {
        "expr": "Rational(1,3)*(Rational(1,2)*4*2)*1",
        "expect": "4/3"
      },
      {
        "expr": "Matrix([[4,0,0],[0,2,0],[0,0,1]]).det()/6",
        "expect": "4/3"
      }
    ],
    "why": "Tam giác vuông $OAB$ có diện tích $\\frac12\\cdot4\\cdot2=4$ chứ không phải $8$. Do đó $V=\\frac13\\cdot4\\cdot1=\\frac43$, còn $\\frac83$ là thể tích gấp đôi.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì chiều cao là $OC=1$ nhưng phải dùng $V=OC\\cdot S$.",
        "Sai vì đáy $OAB$ có diện tích $4$, nên $V=\\frac43$.",
        "Đúng, vì diện tích đáy bằng tích hai cạnh góc vuông."
      ],
      "correct": 1
    }
  },
  "mp-chua-dt-cuc-tri": {
    "prompt": "Cho $A(0;\\ 0;\\ 0)$ và đường thẳng $d$ qua $P_0(1;\\ 2;\\ 2)$ có chỉ phương $\\vec u=(1;\\ 0;\\ 0)$. Một lời giải viết: \"Khoảng cách lớn nhất từ $A$ đến một mặt phẳng chứa $d$ là $AP_0=3$\". Kết quả đúng là gì?",
    "answer": "Bằng $2\\sqrt2$, khoảng cách từ $A$ đến $d$.",
    "checks": [
      {
        "expr": "Matrix([1,2,2]).cross(Matrix([1,0,0])).norm()/Matrix([1,0,0]).norm()",
        "expect": "2*sqrt(2)"
      },
      {
        "expr": "sqrt(1**2+2**2+2**2)",
        "expect": "3"
      }
    ],
    "why": "Khoảng cách từ $A$ đến mặt phẳng chứa $d$ không vượt quá khoảng cách từ $A$ đến $d$. Gọi $h$ là khoảng cách từ $A$ đến $d$, ta có $h=\\frac{|[\\overrightarrow{AP_0},\\vec u]|}{|\\vec u|}=|(0;\\ 2;\\ -2)|=2\\sqrt2<3$, và đạt được khi mặt phẳng vuông góc với đoạn vuông góc.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Bằng $3$, đúng như lời giải nêu.",
        "Bằng $\\sqrt5$, vì chỉ lấy hai tọa độ đầu của $P_0$.",
        "Bằng $2\\sqrt2$, khoảng cách từ $A$ đến $d$."
      ],
      "correct": 2
    }
  },
  "cuc-tri-mat-cau": {
    "prompt": "Cho mặt cầu tâm $O$ bán kính $2$ và $A(1;\\ 2;\\ 2)$. Một lời giải viết: \"Khi $M$ chạy trên mặt cầu thì $MA$ lớn nhất bằng $OA-R=3-2=1$\". Nhận xét nào đúng?",
    "answer": "Sai vì $MA$ lớn nhất bằng $OA+R=5$; $OA-R=1$ là nhỏ nhất.",
    "checks": [
      {
        "expr": "sqrt(1+4+4)+2",
        "expect": "5"
      },
      {
        "expr": "sqrt(1+4+4)-2",
        "expect": "1"
      }
    ],
    "why": "Với $A$ nằm ngoài mặt cầu, $MA$ nhỏ nhất bằng $OA-R=1$ khi $M$ nằm giữa $O$ và $A$, còn $MA$ lớn nhất bằng $OA+R=5$ khi $O$ nằm giữa $M$ và $A$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì $MA$ lớn nhất bằng $OA+R=5$; $OA-R=1$ là nhỏ nhất.",
        "Đúng, vì $OA-R$ là khoảng cách xa nhất từ $A$ đến mặt cầu.",
        "Sai vì $MA$ lớn nhất bằng $OA\\cdot R=6$."
      ],
      "correct": 0
    }
  },
  "vdc-dung-hinh-oxyz": {
    "prompt": "Một lời giải viết mặt cầu đường kính $AB$ với $A(1;\\ 2;\\ 3)$, $B(3;\\ 0;\\ 1)$ có bán kính $R=AB=2\\sqrt3$. Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $R=\\sqrt3$, vì bán kính bằng một nửa $AB$.",
    "checks": [
      {
        "expr": "sqrt((3-1)**2+(0-2)**2+(1-3)**2)/2",
        "expect": "sqrt(3)"
      },
      {
        "expr": "(1+3)/2",
        "expect": "2"
      }
    ],
    "why": "Đoạn $AB$ là đường kính nên $AB=2R$. Ta có $AB=\\sqrt{4+4+4}=2\\sqrt3$ và bán kính $R=\\frac{AB}{2}=\\sqrt3$, tâm là trung điểm $I(2;\\ 1;\\ 2)$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$R=2\\sqrt3$, đúng như lời giải nêu.",
        "$R=\\sqrt3$, vì bán kính bằng một nửa $AB$.",
        "$R=\\sqrt6$, vì bán kính bằng $\\frac{AB^2}{4}$."
      ],
      "correct": 1
    }
  },
  "vdc-cuc-tri-binh-phuong": {
    "prompt": "Cho $(P):\\ z=2$, $A(0;\\ 0;\\ 0)$ và $B(4;\\ 0;\\ 0)$. Một lời giải viết: \"$MA^2+MB^2=2MI^2+\\frac{AB^2}{2}$ với $I$ là trung điểm $AB$; $MI$ nhỏ nhất bằng $2$ nên giá trị nhỏ nhất là $2\\cdot2^2=8$\". Kết quả đúng là gì?",
    "answer": "Bằng $16$, vì cộng thêm $\\frac{AB^2}{2}=8$.",
    "checks": [
      {
        "expr": "(2**2+0+2**2)+((2-4)**2+0+2**2)",
        "expect": "16"
      },
      {
        "expr": "2*2**2+Rational(4**2,2)",
        "expect": "16"
      }
    ],
    "why": "Công thức có thêm hạng tử không đổi $\\frac{AB^2}{2}=\\frac{16}{2}=8$. Giá trị nhỏ nhất là $2\\cdot2^2+8=16$, đạt tại $M(2;\\ 0;\\ 2)$, khi đó $MA^2=MB^2=8$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Bằng $8$, đúng như lời giải nêu.",
        "Bằng $32$, vì $MI$ nhỏ nhất bằng $4$ chứ không phải $2$.",
        "Bằng $16$, vì cộng thêm $\\frac{AB^2}{2}=8$."
      ],
      "correct": 2
    }
  },
  "ung-dung-oxyz-thuc-te": {
    "prompt": "Hai máy bay không người lái ở vị trí $A(0;\\ 0;\\ 1)$ và $B(3;\\ 4;\\ 13)$ (đơn vị km). Một lời giải viết: \"Khoảng cách giữa hai máy bay là $\\sqrt{3^2+4^2}=5$ km\". Nhận xét nào đúng?",
    "answer": "Sai vì quên hiệu độ cao: $\\sqrt{3^2+4^2+12^2}=13$ km.",
    "checks": [
      {
        "expr": "sqrt(3**2+4**2+(13-1)**2)",
        "expect": "13"
      },
      {
        "expr": "sqrt(3**2+4**2)",
        "expect": "5"
      }
    ],
    "why": "Khoảng cách trong không gian là $\\sqrt{\\Delta x^2+\\Delta y^2+\\Delta z^2}$. Hiệu độ cao là $13-1=12$ nên khoảng cách là $\\sqrt{9+16+144}=13$ km; lời giải sai chỉ tính trên mặt phẳng ngang.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì quên hiệu độ cao: $\\sqrt{3^2+4^2+12^2}=13$ km.",
        "Đúng, vì máy bay bay trên mặt phẳng ngang nên bỏ qua độ cao.",
        "Sai vì khoảng cách là $3+4+12=19$ km, cộng ba hiệu tọa độ."
      ],
      "correct": 0
    }
  },
  "khoang-12": {
    "prompt": "Mẫu ghép nhóm có bốn nhóm $[0;\\ 5)$, $[5;\\ 10)$, $[10;\\ 15)$, $[15;\\ 20)$ với tần số $4;\\ 6;\\ 6;\\ 4$ ($n=20$). Một lời giải viết: \"$Q_3$ thuộc nhóm $[10;\\ 15)$ và $Q_3=10+\\frac{15-6}{6}\\cdot5=17{,}5$\". Nhận xét nào đúng?",
    "answer": "Sai vì phải dùng tần số tích lũy $10$: $Q_3=\\frac{85}{6}$.",
    "checks": [
      {
        "expr": "10+Rational(15-10,6)*5",
        "expect": "85/6"
      },
      {
        "expr": "4+6",
        "expect": "10"
      }
    ],
    "why": "Công thức dùng tổng tần số của các nhóm đứng trước, tức $4+6=10$, không phải tần số của một nhóm. Do đó $Q_3=10+\\frac{15-10}{6}\\cdot5=\\frac{85}{6}$, nằm trong nhóm $[10;\\ 15)$; kết quả $17{,}5$ lại vượt khỏi nhóm này.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì $Q_3$ thuộc nhóm $[10;\\ 15)$.",
        "Sai vì phải dùng tần số tích lũy $10$: $Q_3=\\frac{85}{6}$.",
        "Sai vì $Q_3$ thuộc nhóm $[15;\\ 20)$ nên $Q_3=\\frac{85}{6}+5$."
      ],
      "correct": 1
    }
  },
  "lech-chuan": {
    "prompt": "Mẫu ghép nhóm có giá trị đại diện $2;\\ 4;\\ 6$ với tần số $1;\\ 2;\\ 1$. Một lời giải viết: \"Số trung bình là $4$, phương sai là $s^2=\\frac{4+0+4}{4}=2$, nên độ lệch chuẩn là $s=2$\". Nhận xét nào đúng?",
    "answer": "Sai vì $s=\\sqrt{s^2}=\\sqrt2$.",
    "checks": [
      {
        "expr": "sqrt(Rational(1*(2-4)**2+2*(4-4)**2+1*(6-4)**2,4))",
        "expect": "sqrt(2)"
      },
      {
        "expr": "Rational(2*1+4*2+6*1,4)",
        "expect": "4"
      }
    ],
    "why": "Độ lệch chuẩn là $s=\\sqrt{s^2}=\\sqrt2$, không bằng phương sai. Giá trị $s=2$ trùng với $s^2=2$ nên lời giải đã quên lấy căn.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì độ lệch chuẩn bằng phương sai của mẫu.",
        "Sai vì độ lệch chuẩn bằng nửa phương sai nên $s=1$.",
        "Sai vì $s=\\sqrt{s^2}=\\sqrt2$."
      ],
      "correct": 2
    }
  },
  "ung-dung-tk-12": {
    "prompt": "Máy $A$ đóng gói có khối lượng trung bình $50$ g và phương sai $4$; máy $B$ có trung bình $52$ g và phương sai $9$. Một lời giải viết: \"Máy $B$ có trung bình lớn hơn nên ổn định hơn\". Nhận xét nào đúng?",
    "answer": "Sai vì $s_A=2<s_B=3$ nên máy $A$ ổn định hơn.",
    "checks": [
      {
        "expr": "sqrt(9)-sqrt(4)",
        "expect": "1"
      },
      {
        "expr": "sqrt(4)",
        "expect": "2"
      }
    ],
    "why": "Độ phân tán đo bằng độ lệch chuẩn, không phải trung bình. Ta có $s_A=\\sqrt4=2$ và $s_B=\\sqrt9=3$; độ lệch chuẩn nhỏ hơn nghĩa là dữ liệu ít phân tán hơn, nên máy $A$ ổn định hơn.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì $s_A=2<s_B=3$ nên máy $A$ ổn định hơn.",
        "Đúng, vì trung bình lớn hơn thì dữ liệu ít phân tán hơn.",
        "Sai vì phương sai lớn hơn nghĩa là ổn định hơn nên máy $B$ tốt hơn."
      ],
      "correct": 0
    }
  },
  "trung-vi-nhom": {
    "prompt": "Bốn nhóm $[0;\\ 4)$, $[4;\\ 8)$, $[8;\\ 12)$, $[12;\\ 16)$ có tần số $5;\\ 9;\\ 4;\\ 2$ ($n=20$). Một lời giải viết: \"Nhóm $[4;\\ 8)$ có tần số lớn nhất nên trung vị bằng trung điểm nhóm, tức $6$\". Nhận xét nào đúng?",
    "answer": "Sai vì phải nội suy: $M=4+\\frac{10-5}{9}\\cdot4=\\frac{56}{9}$.",
    "checks": [
      {
        "expr": "4+Rational(10-5,9)*4",
        "expect": "56/9"
      },
      {
        "expr": "5+9",
        "expect": "14"
      }
    ],
    "why": "Trung vị thuộc nhóm chứa phần tử thứ $\\frac n2=10$, và dùng nội suy: $M=4+\\frac{10-5}{9}\\cdot4=\\frac{56}{9}$. Nhóm có tần số lớn nhất (mốt) không quyết định trung vị, và $\\frac{56}{9}\\ne6$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì trung vị là $\\frac{10-5}{9}\\cdot4=\\frac{20}{9}$, quên đầu mút trái $4$.",
        "Sai vì phải nội suy: $M=4+\\frac{10-5}{9}\\cdot4=\\frac{56}{9}$.",
        "Đúng, vì trung vị luôn là trung điểm của nhóm có tần số lớn nhất."
      ],
      "correct": 1
    }
  },
  "phuong-sai-ngan": {
    "prompt": "Mẫu ghép nhóm có giá trị đại diện $5;\\ 15;\\ 25$ với tần số $2;\\ 3;\\ 5$ và số trung bình $\\bar x=18$. Một lời giải viết: \"$s^2=\\frac{2\\cdot5^2+3\\cdot15^2+5\\cdot25^2}{10}=385$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $s^2=385-18^2=61$, vì phải trừ $\\bar x^2$.",
    "checks": [
      {
        "expr": "Rational(2*5**2+3*15**2+5*25**2,10)-18**2",
        "expect": "61"
      },
      {
        "expr": "Rational(2*5+3*15+5*25,10)",
        "expect": "18"
      }
    ],
    "why": "Công thức rút gọn là $s^2=\\frac{\\sum f_ix_i^2}{n}-\\bar x^2$. Ta có $\\frac{50+675+3125}{10}=385$ và $\\bar x^2=324$, nên $s^2=385-324=61$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$s^2=385-18^2=61$, vì phải trừ $\\bar x^2$.",
        "$s^2=385$, đúng như lời giải nêu.",
        "$s^2=385-18=367$, vì phải trừ số trung bình."
      ],
      "correct": 0
    }
  },
  "so-sanh-hai-mau": {
    "prompt": "Mẫu $A$ có độ lệch chuẩn $3$ và mẫu $B$ có độ lệch chuẩn $6$. Một lời giải viết: \"Độ lệch chuẩn của $B$ gấp $2$ lần nên phương sai của $B$ cũng gấp $2$ lần\". Nhận xét nào đúng?",
    "answer": "Sai vì phương sai là bình phương nên gấp $4$ lần.",
    "checks": [
      {
        "expr": "6**2/3**2",
        "expect": "4"
      },
      {
        "expr": "6**2-3**2",
        "expect": "27"
      }
    ],
    "why": "Phương sai là bình phương của độ lệch chuẩn. Ta có $s_A^2=9$ và $s_B^2=36$, nên phương sai của $B$ gấp $4$ lần, không phải $2$ lần.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì phương sai tỉ lệ thuận với độ lệch chuẩn.",
        "Sai vì phương sai của $B$ gấp $\\sqrt2$ lần.",
        "Sai vì phương sai là bình phương nên gấp $4$ lần."
      ],
      "correct": 2
    }
  },
  "bien-doi-mau": {
    "prompt": "Mẫu có trung bình $10$ và phương sai $4$. Một lời giải viết: \"Nhân mọi giá trị với $3$ rồi cộng $2$ thì phương sai mới là $3\\cdot4+2=14$\". Kết quả đúng là gì?",
    "answer": "Phương sai mới là $3^2\\cdot4=36$, vì cộng không đổi phương sai.",
    "checks": [
      {
        "expr": "3**2*4",
        "expect": "36"
      },
      {
        "expr": "3*10+2",
        "expect": "32"
      }
    ],
    "why": "Phép cộng $2$ chỉ dịch chuyển mẫu nên không đổi phương sai. Phép nhân với $3$ nhân độ lệch chuẩn với $3$, nên phương sai nhân $3^2=9$ và bằng $9\\cdot4=36$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Phương sai mới là $14$, đúng như lời giải nêu.",
        "Phương sai mới là $3^2\\cdot4=36$, vì cộng không đổi phương sai.",
        "Phương sai mới là $3\\cdot4=12$, vì phép nhân nhân phương sai với $3$."
      ],
      "correct": 1
    }
  },
  "co-dieu-kien": {
    "prompt": "Cho $P(A\\cap B)=\\frac15$, $P(A)=\\frac12$ và $P(B)=\\frac25$. Một lời giải viết: \"$P(A\\mid B)=\\frac{P(A\\cap B)}{P(A)}=\\frac{\\frac15}{\\frac12}=\\frac25$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $P(A\\mid B)=\\frac12$, vì phải chia cho $P(B)$.",
    "checks": [
      {
        "expr": "Rational(1,5)/Rational(2,5)",
        "expect": "1/2"
      },
      {
        "expr": "Rational(1,5)/Rational(1,2)",
        "expect": "2/5"
      }
    ],
    "why": "Xác suất của $A$ với điều kiện $B$ chia cho xác suất của điều kiện, tức $P(B)$: $P(A\\mid B)=\\frac{\\frac15}{\\frac25}=\\frac12$. Lời giải sai đã chia cho $P(A)$, tính ra $P(B\\mid A)$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$P(A\\mid B)=\\frac25$, đúng như lời giải nêu.",
        "$P(A\\mid B)=\\frac15\\cdot\\frac25=\\frac{2}{25}$, vì phải nhân hai xác suất.",
        "$P(A\\mid B)=\\frac12$, vì phải chia cho $P(B)$."
      ],
      "correct": 2
    }
  },
  "toan-phan": {
    "prompt": "Hộp I có $3$ bi đỏ và $2$ bi xanh, hộp II có $1$ bi đỏ và $4$ bi xanh. Chọn ngẫu nhiên một hộp rồi lấy một bi; gọi $D$ là biến cố lấy được bi đỏ. Một lời giải viết: \"$P(D)=\\frac35+\\frac15=\\frac45$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $P(D)=\\frac25$, vì mỗi nhánh nhân với $\\frac12$.",
    "checks": [
      {
        "expr": "Rational(1,2)*Rational(3,5)+Rational(1,2)*Rational(1,5)",
        "expect": "2/5"
      },
      {
        "expr": "Rational(3,5)+Rational(1,5)",
        "expect": "4/5"
      }
    ],
    "why": "Theo công thức xác suất toàn phần, $P(D)=\\frac12\\cdot\\frac35+\\frac12\\cdot\\frac15=\\frac25$. Lời giải sai đã bỏ hệ số $\\frac12$ của việc chọn hộp.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$P(D)=\\frac25$, vì mỗi nhánh nhân với $\\frac12$.",
        "$P(D)=\\frac45$, đúng như lời giải nêu.",
        "$P(D)=\\frac{3}{25}$, vì phải nhân hai xác suất thành phần."
      ],
      "correct": 0
    }
  },
  "bayes": {
    "prompt": "Máy $A$ làm $40\\%$ sản phẩm với tỉ lệ lỗi $5\\%$, máy $B$ làm $60\\%$ với tỉ lệ lỗi $2\\%$. Gọi $L$ là biến cố sản phẩm bị lỗi. Một lời giải viết: \"Sản phẩm bị lỗi thì xác suất do máy $A$ làm là $5\\%$\". Kết quả đúng là gì?",
    "answer": "Bằng $\\frac58$, vì $5\\%$ chỉ là $P(L\\mid A)$.",
    "checks": [
      {
        "expr": "Rational(4,10)*Rational(5,100)/(Rational(4,10)*Rational(5,100)+Rational(6,10)*Rational(2,100))",
        "expect": "5/8"
      },
      {
        "expr": "Rational(4,10)*Rational(5,100)+Rational(6,10)*Rational(2,100)",
        "expect": "4/125"
      }
    ],
    "why": "Tỉ lệ $5\\%$ là $P(L\\mid A)$, không phải $P(A\\mid L)$. Theo Bayes, $P(A\\mid L)=\\frac{0{,}4\\cdot0{,}05}{0{,}4\\cdot0{,}05+0{,}6\\cdot0{,}02}=\\frac{0{,}02}{0{,}032}=\\frac58$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Xác suất bằng $5\\%$, đúng như lời giải nêu.",
        "Bằng $\\frac58$, vì $5\\%$ chỉ là $P(L\\mid A)$.",
        "Xác suất bằng $40\\%$, vì đó là tỉ lệ sản phẩm của máy $A$."
      ],
      "correct": 1
    }
  },
  "ung-dung-xs-12": {
    "prompt": "Một bệnh có tỉ lệ mắc $\\frac{1}{100}$. Gọi $B$ là biến cố mắc bệnh. Xét nghiệm cho kết quả dương tính với $99\\%$ người mắc bệnh và với $1\\%$ người không mắc. Một lời giải viết: \"Xét nghiệm chính xác $99\\%$ nên người dương tính có $99\\%$ khả năng mắc bệnh\". Nhận xét nào đúng?",
    "answer": "Sai vì phải dùng Bayes: chỉ có $\\frac12$ khả năng mắc bệnh.",
    "checks": [
      {
        "expr": "Rational(1,100)*Rational(99,100)/(Rational(1,100)*Rational(99,100)+Rational(99,100)*Rational(1,100))",
        "expect": "1/2"
      },
      {
        "expr": "Rational(1,100)*Rational(99,100)",
        "expect": "99/10000"
      }
    ],
    "why": "Phải dùng công thức Bayes với tỉ lệ mắc: $P(B\\mid+)=\\frac{0{,}01\\cdot0{,}99}{0{,}01\\cdot0{,}99+0{,}99\\cdot0{,}01}=\\frac12$. Vì bệnh hiếm, số dương tính giả bằng số dương tính thật.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Sai vì xác suất là $1\\%$, bằng tỉ lệ mắc bệnh.",
        "Đúng, vì độ chính xác của xét nghiệm chính là xác suất mắc bệnh khi dương tính.",
        "Sai vì phải dùng Bayes: chỉ có $\\frac12$ khả năng mắc bệnh."
      ],
      "correct": 2
    }
  },
  "cay-xac-suat": {
    "prompt": "Một túi có $4$ bi xanh và $3$ bi vàng. Lấy lần lượt hai bi, không hoàn lại. Một lời giải viết: \"Xác suất cả hai bi đều vàng là $\\frac37\\cdot\\frac37=\\frac{9}{49}$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $\\frac17$, vì lần hai còn $2$ bi vàng trong $6$ bi.",
    "checks": [
      {
        "expr": "Rational(3,7)*Rational(2,6)",
        "expect": "1/7"
      },
      {
        "expr": "Rational(3,7)*Rational(3,7)",
        "expect": "9/49"
      }
    ],
    "why": "Không hoàn lại nên sau khi lấy một bi vàng, túi còn $2$ bi vàng trong $6$ bi. Do đó xác suất là $\\frac37\\cdot\\frac26=\\frac17$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{9}{49}$, đúng như lời giải nêu.",
        "$\\frac17$, vì lần hai còn $2$ bi vàng trong $6$ bi.",
        "$\\frac37\\cdot\\frac36=\\frac{3}{14}$, vì lần hai vẫn còn $3$ bi vàng."
      ],
      "correct": 1
    }
  },
  "cong-thuc-nhan": {
    "prompt": "Biết $P(A)=\\frac12$ và $P(B\\mid A)=\\frac13$. Một lời giải viết: \"$P(A\\cap B)=P(A)+P(B\\mid A)=\\frac56$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $P(A\\cap B)=\\frac16$, vì ta nhân hai xác suất.",
    "checks": [
      {
        "expr": "Rational(1,2)*Rational(1,3)",
        "expect": "1/6"
      },
      {
        "expr": "Rational(1,2)+Rational(1,3)",
        "expect": "5/6"
      }
    ],
    "why": "Công thức nhân là $P(A\\cap B)=P(A)\\cdot P(B\\mid A)=\\frac12\\cdot\\frac13=\\frac16$. Phép cộng cho $\\frac56$ lớn hơn cả $P(A)$ nên không thể là xác suất của giao hai biến cố.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$P(A\\cap B)=\\frac16$, vì ta nhân hai xác suất.",
        "$P(A\\cap B)=\\frac56$, đúng như lời giải nêu.",
        "$P(A\\cap B)=\\frac13$, vì $P(A\\cap B)=P(B\\mid A)$."
      ],
      "correct": 0
    }
  },
  "doc-lap-12": {
    "prompt": "Hai biến cố độc lập $A$ và $B$ có $P(A)=\\frac12$, $P(B)=\\frac13$. Một lời giải viết: \"$P(A\\cup B)=P(A)+P(B)=\\frac56$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $P(A\\cup B)=\\frac23$, vì phải trừ $P(A\\cap B)=\\frac16$.",
    "checks": [
      {
        "expr": "Rational(1,2)+Rational(1,3)-Rational(1,2)*Rational(1,3)",
        "expect": "2/3"
      },
      {
        "expr": "Rational(1,2)+Rational(1,3)",
        "expect": "5/6"
      }
    ],
    "why": "Công thức cộng là $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$, và với biến cố độc lập $P(A\\cap B)=\\frac12\\cdot\\frac13=\\frac16$. Do đó $P(A\\cup B)=\\frac56-\\frac16=\\frac23$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$P(A\\cup B)=\\frac56$, đúng như lời giải nêu.",
        "$P(A\\cup B)=\\frac16$, vì với biến cố độc lập chỉ cần nhân.",
        "$P(A\\cup B)=\\frac23$, vì phải trừ $P(A\\cap B)=\\frac16$."
      ],
      "correct": 2
    }
  },
  "bayes-cay": {
    "prompt": "Hộp $A$ có $3$ bi đỏ và $1$ bi xanh, hộp $B$ có $1$ bi đỏ và $3$ bi xanh. Chọn ngẫu nhiên một hộp rồi lấy một bi, được bi đỏ; gọi $D$ là biến cố lấy được bi đỏ. Một lời giải viết: \"$P(A\\mid D)=P(D\\mid A)\\cdot P(A)=\\frac34\\cdot\\frac12=\\frac38$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $P(A\\mid D)=\\frac34$, vì còn chia cho $P(D)$.",
    "checks": [
      {
        "expr": "Rational(3,8)/(Rational(3,8)+Rational(1,8))",
        "expect": "3/4"
      },
      {
        "expr": "Rational(3,4)*Rational(1,2)",
        "expect": "3/8"
      }
    ],
    "why": "Tử số $\\frac38$ mới chỉ là $P(A\\cap D)$. Theo Bayes phải chia cho $P(D)=\\frac38+\\frac18=\\frac12$, nên $P(A\\mid D)=\\frac{\\frac38}{\\frac12}=\\frac34$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$P(A\\mid D)=\\frac34$, vì còn chia cho $P(D)$.",
        "$P(A\\mid D)=\\frac38$, đúng như lời giải nêu.",
        "$P(A\\mid D)=\\frac12$, vì hai hộp được chọn như nhau."
      ],
      "correct": 0
    }
  },
  "z-test": {
    "prompt": "Mẫu $n=25$ có $\\bar x=105$, $\\mu_0=100$ và $\\sigma=10$. Một lời giải viết: \"$z=\\frac{\\bar x-\\mu_0}{\\sigma}=\\frac{5}{10}=\\frac12$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $z=\\frac52$, vì mẫu số là $\\frac{\\sigma}{\\sqrt n}=2$.",
    "checks": [
      {
        "expr": "(105-100)/(10/sqrt(25))",
        "expect": "5/2"
      },
      {
        "expr": "10/sqrt(25)",
        "expect": "2"
      }
    ],
    "why": "Thống kê kiểm định là $z=(\\bar x-\\mu_0):\\frac{\\sigma}{\\sqrt n}$. Sai số chuẩn là $\\frac{10}{\\sqrt{25}}=2$ nên $z=\\frac52$. Lời giải sai đã quên chia cho $\\sqrt n$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$z=\\frac12$, đúng như lời giải nêu.",
        "$z=\\frac52$, vì mẫu số là $\\frac{\\sigma}{\\sqrt n}=2$.",
        "$z=\\frac{25}{2}$, vì sai số chuẩn là $\\frac{\\sigma}{n}=\\frac25$."
      ],
      "correct": 1
    }
  },
  "t-test": {
    "prompt": "Mẫu $n=16$ cho $t=2{,}1$. Một lời giải viết: \"$|t|=2{,}1>1{,}96$ nên bác bỏ $H_0$ ở mức $5\\%$\". Với $df=15$ giá trị tới hạn hai phía ở $5\\%$ là $2{,}131$. Nhận xét nào đúng?",
    "answer": "Sai vì phải dùng $2{,}131$ nên chưa bác bỏ $H_0$.",
    "checks": [
      {
        "expr": "Rational(21,10)-Rational(2131,1000)",
        "expect": "-31/1000"
      },
      {
        "expr": "16-1",
        "expect": "15"
      }
    ],
    "why": "Kiểm định $t$ phải dùng giá trị tới hạn của phân phối $t$ với $df=n-1=15$, tức $2{,}131$, không phải $1{,}96$ của phân phối chuẩn. Vì $2{,}1<2{,}131$ nên chưa bác bỏ $H_0$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Đúng, vì $2{,}1>1{,}96$ nên bác bỏ $H_0$.",
        "Sai vì phải so với $df=16$, nên giá trị tới hạn khác.",
        "Sai vì phải dùng $2{,}131$ nên chưa bác bỏ $H_0$."
      ],
      "correct": 2
    }
  },
  "f-test": {
    "prompt": "Hai mẫu có $s_1^2=5$ và $s_2^2=25$. Một lời giải viết: \"$F=\\frac{s_1^2}{s_2^2}=\\frac15$\". Kết quả đúng là gì?",
    "answer": "Đáp án đúng: $F=5$, vì phương sai lớn ở tử.",
    "checks": [
      {
        "expr": "Max(25,5)/Min(25,5)",
        "expect": "5"
      },
      {
        "expr": "Min(25,5)/Max(25,5)",
        "expect": "1/5"
      }
    ],
    "why": "Thống kê $F=\\frac{s_1^2}{s_2^2}$ được lập với phương sai lớn hơn ở tử nên luôn $F\\ge1$. Do đó $F=\\frac{25}{5}=5$, không phải $\\frac15$.",
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "$F=5$, vì phương sai lớn ở tử.",
        "$F=\\frac15$, đúng như lời giải nêu về thống kê.",
        "$F=20$, vì lấy hiệu hai phương sai."
      ],
      "correct": 0
    }
  }
};

export default fifth;
