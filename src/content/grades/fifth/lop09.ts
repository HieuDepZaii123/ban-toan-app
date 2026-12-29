import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 9, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "rut-gon-can": {
    "prompt": "Xét các phép rút gọn căn bậc hai. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Ta có $\\sqrt{72}=\\sqrt{36\\cdot2}=6\\sqrt{2}$ và $\\sqrt{12}\\cdot\\sqrt{3}=\\sqrt{36}=6$. Với tổng, ta đưa về căn đồng dạng: $\\sqrt{18}+\\sqrt{8}=3\\sqrt{2}+2\\sqrt{2}=5\\sqrt{2}$, không bằng $\\sqrt{26}$. Còn $\\sqrt{(-5)^2}=|-5|=5$, vì căn bậc hai số học không âm.",
    "checks": [
      {
        "expr": "sqrt(72)",
        "expect": "6*sqrt(2)"
      },
      {
        "expr": "sqrt(18)+sqrt(8)",
        "expect": "5*sqrt(2)"
      },
      {
        "expr": "sqrt((-5)**2)",
        "expect": "5"
      },
      {
        "expr": "sqrt(12)*sqrt(3)",
        "expect": "6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Ta có $\\sqrt{72}=6\\sqrt{2}$.",
        "Ta có $\\sqrt{18}+\\sqrt{8}=\\sqrt{26}$.",
        "Ta có $\\sqrt{(-5)^2}=-5$.",
        "Ta có $\\sqrt{12}\\cdot\\sqrt{3}=6$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "nhan-can": {
    "prompt": "Với $x\\ge0$, xét các phép nhân căn bậc hai. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Hằng đẳng thức cho $(\\sqrt{x}+2)^2=x+4\\sqrt{x}+4$, thiếu số hạng giữa nếu viết $x+4$. Tích của tổng và hiệu cho $(\\sqrt{x}+2)(\\sqrt{x}-2)=x-4$ và $\\sqrt{x}\\cdot\\sqrt{x}=x$ khi $x\\ge0$. Còn $\\sqrt{2}\\cdot\\sqrt{8}=\\sqrt{16}=4$, không phải $\\sqrt{10}$, vì nhân căn là nhân các số dưới dấu căn.",
    "checks": [
      {
        "expr": "expand((sqrt(x)+2)**2)",
        "expect": "x+4*sqrt(x)+4"
      },
      {
        "expr": "expand((sqrt(x)+2)*(sqrt(x)-2))",
        "expect": "x-4"
      },
      {
        "expr": "sqrt(x)*sqrt(x)",
        "expect": "x"
      },
      {
        "expr": "sqrt(2)*sqrt(8)",
        "expect": "4"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Ta có $(\\sqrt{x}+2)^2=x+4$.",
        "Ta có $(\\sqrt{x}+2)(\\sqrt{x}-2)=x-4$.",
        "Ta có $\\sqrt{x}\\cdot\\sqrt{x}=x$.",
        "Ta có $\\sqrt{2}\\cdot\\sqrt{8}=\\sqrt{10}$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "y-ax2": {
    "prompt": "Cho hàm số $y=-2x^2$ có đồ thị là parabol $(P)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Thay $x=1$ được $y=-2$ nên $A$ thuộc $(P)$. Thay $x=-2$ được $y=-2\\cdot4=-8$, không phải $8$. Vì $a=-2<0$ nên $y\\le0$ với mọi $x$, đạt lớn nhất bằng $0$ tại $x=0$; hàm số đồng biến khi $x<0$ và nghịch biến khi $x>0$.",
    "checks": [
      {
        "expr": "-2*1**2",
        "expect": "-2"
      },
      {
        "expr": "-2*(-2)**2",
        "expect": "-8"
      },
      {
        "expr": "-2*0**2",
        "expect": "0"
      },
      {
        "expr": "diff(-2*x**2, x).subs(x, 1)",
        "expect": "-4"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Điểm $A(1;-2)$ thuộc $(P)$.",
        "Điểm $B(-2;8)$ thuộc $(P)$.",
        "Hàm số đạt giá trị lớn nhất bằng $0$ tại $x=0$.",
        "Hàm số đồng biến khi $x>0$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "doi-xung": {
    "prompt": "Parabol $(P)$ là đồ thị của hàm số $y=ax^2$ và đi qua điểm $M(2;6)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Từ $6=a\\cdot2^2$ ta được $a=\\frac{3}{2}$. Đồ thị đối xứng qua trục tung nên điểm đối xứng của $M$ là $N(-2;6)$, còn $K(-2;-6)$ không thuộc $(P)$ vì $y(-2)=\\frac{3}{2}\\cdot4=6$. Trục đối xứng là trục tung, không phải trục hoành.",
    "checks": [
      {
        "expr": "solve(a*2**2-6, a)[0]",
        "expect": "3/2"
      },
      {
        "expr": "Rational(3,2)*(-2)**2",
        "expect": "6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hệ số $a=\\frac{3}{2}$.",
        "Điểm $N(-2;6)$ thuộc $(P)$.",
        "Điểm $K(-2;-6)$ thuộc $(P)$.",
        "Trục hoành là trục đối xứng của $(P)$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "he-hai-an": {
    "prompt": "Cho hệ phương trình $x+2y=7$ và $3x-2y=5$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Hệ số của $y$ đối nhau nên cộng vế theo vế được $4x=7+5=12$, suy ra $x=3$. Thay vào phương trình thứ nhất: $3+2y=7$ nên $y=2$, không phải $4$ (còn phải chia cho $2$). Vậy nghiệm là $(3;2)$, không phải $(2;3)$. Cặp $(1;3)$ cho $1+6=7$ nên nghiệm đúng phương trình thứ nhất.",
    "checks": [
      {
        "expr": "7+5",
        "expect": "12"
      },
      {
        "expr": "solve([x+2*y-7, 3*x-2*y-5], [x, y])[x]",
        "expect": "3"
      },
      {
        "expr": "solve([x+2*y-7, 3*x-2*y-5], [x, y])[y]",
        "expect": "2"
      },
      {
        "expr": "1+2*3",
        "expect": "7"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Cộng hai phương trình vế theo vế được $4x=12$.",
        "Nghiệm của hệ là $(x;y)=(2;3)$.",
        "Với $x=3$, thay vào phương trình thứ nhất được $y=4$.",
        "Cặp $(1;3)$ nghiệm đúng phương trình thứ nhất."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "he-the": {
    "prompt": "Cho hệ phương trình $y=2x-1$ và $3x+y=9$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Thế vào được $3x+(2x-1)=9$, tức $5x-1=9$, nên $5x=10$ và $x=2$ chứ không phải $\\frac{8}{5}$. Khi đó $y=2\\cdot2-1=3$. Cặp $(3;5)$ thỏa phương trình đầu vì $5=2\\cdot3-1$, nhưng $3\\cdot3+5=14\\neq9$ nên không phải nghiệm của hệ.",
    "checks": [
      {
        "expr": "expand(3*x+(2*x-1))",
        "expect": "5*x-1"
      },
      {
        "expr": "solve(3*x+(2*x-1)-9, x)[0]",
        "expect": "2"
      },
      {
        "expr": "2*2-1",
        "expect": "3"
      },
      {
        "expr": "3*3+5",
        "expect": "14"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Thế $y=2x-1$ vào phương trình thứ hai được $5x-1=9$.",
        "Thế vào phương trình thứ hai và giải ra $x=\\frac{8}{5}$.",
        "Nghiệm của hệ có $y=3$.",
        "Cặp $(3;5)$ là nghiệm của hệ."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "delta": {
    "prompt": "Xét các phương trình bậc hai ở từng ý. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Với $x^2-4x+4=0$ có $\\Delta=16-16=0$ nên có nghiệm kép. Với $x^2+2x+3=0$ có $\\Delta=4-12=-8<0$ nên vô nghiệm. Với $2x^2-x-1=0$ có $\\Delta=1+8=9$. Phương trình $x^2-6x+m=0$ có $\\Delta=36-4m$, vô nghiệm khi $m>9$ chứ không phải $m<9$; chẳng hạn $m=5$ cho $\\Delta=16>0$.",
    "checks": [
      {
        "expr": "(-4)**2-4*1*4",
        "expect": "0"
      },
      {
        "expr": "2**2-4*1*3",
        "expect": "-8"
      },
      {
        "expr": "(-1)**2-4*2*(-1)",
        "expect": "9"
      },
      {
        "expr": "(-6)**2-4*1*5",
        "expect": "16"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Phương trình $x^2-4x+4=0$ có nghiệm kép.",
        "Phương trình $x^2+2x+3=0$ có hai nghiệm phân biệt.",
        "Phương trình $2x^2-x-1=0$ có $\\Delta=9$.",
        "Phương trình $x^2-6x+m=0$ vô nghiệm khi $m<9$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "viete": {
    "prompt": "Phương trình $x^2-7x+10=0$ có hai nghiệm $x_1$ và $x_2$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Theo Vi-ét, $x_1+x_2=-\\frac{b}{a}=7$ chứ không phải $-7$, và $x_1x_2=\\frac{c}{a}=10$. Do đó $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=49-20=29$. Còn $\\frac{1}{x_1}+\\frac{1}{x_2}=\\frac{x_1+x_2}{x_1x_2}=\\frac{7}{10}$, không phải $\\frac{10}{7}$.",
    "checks": [
      {
        "expr": "-(-7)/1",
        "expect": "7"
      },
      {
        "expr": "Rational(10,1)",
        "expect": "10"
      },
      {
        "expr": "7**2-2*10",
        "expect": "29"
      },
      {
        "expr": "Rational(7,10)",
        "expect": "7/10"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tổng $x_1+x_2=-7$.",
        "Tích $x_1x_2=10$.",
        "Tổng bình phương $x_1^2+x_2^2=29$.",
        "Giá trị $\\frac{1}{x_1}+\\frac{1}{x_2}=\\frac{10}{7}$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "bpt-mot-an": {
    "prompt": "Xét các bất phương trình bậc nhất một ẩn ở từng ý. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Từ $2x-4>0$ suy ra $x>2$, tức $(2;+\\infty)$. Từ $x+3\\le5$ suy ra $x\\le2$, tập nghiệm là $(-\\infty;2]$ chứ không phải $[2;+\\infty)$. Với $x=3$ thì $3x-9=0$, không lớn hơn $0$ nên $3$ không thuộc tập nghiệm. Bất phương trình $2x<7$ cho $x<3{,}5$, nên số nguyên lớn nhất là $3$.",
    "checks": [
      {
        "expr": "Rational(4,2)",
        "expect": "2"
      },
      {
        "expr": "5-3",
        "expect": "2"
      },
      {
        "expr": "3*3-9",
        "expect": "0"
      },
      {
        "expr": "floor(Rational(7,2))",
        "expect": "3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tập nghiệm của $2x-4>0$ là $(2;+\\infty)$.",
        "Tập nghiệm của $x+3\\le5$ là $[2;+\\infty)$.",
        "Số $3$ thuộc tập nghiệm của $3x-9>0$.",
        "Số nguyên lớn nhất thỏa $2x<7$ là $3$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "bpt-am": {
    "prompt": "Xét các bất phương trình có hệ số của ẩn là số âm. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Chia hai vế cho số âm thì đổi chiều: $-2x<8$ cho $x>-4$ và $-x\\ge3$ cho $x\\le-3$. Với $4-x>1$ ta có $-x>-3$, nên $x<3$ chứ không phải $x>3$. Với $-\\frac{x}{2}\\le1$ nhân hai vế với $-2$ và đổi chiều được $x\\ge-2$.",
    "checks": [
      {
        "expr": "Rational(8,-2)",
        "expect": "-4"
      },
      {
        "expr": "Rational(3,-1)",
        "expect": "-3"
      },
      {
        "expr": "4-1",
        "expect": "3"
      },
      {
        "expr": "1*(-2)",
        "expect": "-2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Bất phương trình $-2x<8$ tương đương với $x>-4$.",
        "Bất phương trình $-x\\ge3$ tương đương với $x\\le-3$.",
        "Bất phương trình $4-x>1$ tương đương với $x>3$.",
        "Bất phương trình $-\\frac{x}{2}\\le1$ tương đương với $x\\le-2$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "ti-so-lg": {
    "prompt": "Tam giác $ABC$ vuông tại $A$ có $AB=6$, $AC=8$ và $BC=10$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Cạnh đối góc $B$ là $AC=8$ và cạnh kề là $AB=6$, nên $\\sin B=\\frac{8}{10}=\\frac{4}{5}$, $\\cos B=\\frac{6}{10}=\\frac{3}{5}$ và $\\tan B=\\frac{8}{6}=\\frac{4}{3}$. Với góc $C$ thì cạnh đối là $AB$, nên $\\tan C=\\frac{6}{8}=\\frac{3}{4}$.",
    "checks": [
      {
        "expr": "Rational(8,10)",
        "expect": "4/5"
      },
      {
        "expr": "Rational(6,10)",
        "expect": "3/5"
      },
      {
        "expr": "Rational(6,8)",
        "expect": "3/4"
      },
      {
        "expr": "Rational(8,6)",
        "expect": "4/3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Ta có $\\sin B=\\frac{3}{5}$.",
        "Ta có $\\cos B=\\frac{3}{5}$.",
        "Ta có $\\tan C=\\frac{3}{4}$.",
        "Ta có $\\tan B=\\frac{3}{4}$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "canh-lg": {
    "prompt": "Tam giác $ABC$ vuông tại $A$ có $BC=20$ và $\\widehat{B}=30^\\circ$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Cạnh $AC$ đối với góc $B$ nên $AC=20\\sin30^\\circ=10$, còn $AB$ kề góc $B$ nên $AB=20\\cos30^\\circ=10\\sqrt{3}$, không phải $10$. Diện tích là $\\frac{1}{2}\\cdot10\\cdot10\\sqrt{3}=50\\sqrt{3}$, khác $50$.",
    "checks": [
      {
        "expr": "20*sin(pi/6)",
        "expect": "10"
      },
      {
        "expr": "20*cos(pi/6)",
        "expect": "10*sqrt(3)"
      },
      {
        "expr": "Rational(1,2)*10*10*sqrt(3)",
        "expect": "50*sqrt(3)"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Cạnh $AC=10$.",
        "Cạnh $AB=10$.",
        "Cạnh $AB=10\\sqrt{3}$.",
        "Diện tích tam giác bằng $50$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "tiep-tuyen": {
    "prompt": "Cho đường tròn $(O;5)$ và điểm $M$ cách $O$ một khoảng $13$. Kẻ hai tiếp tuyến $MA$, $MB$ với $A$, $B$ là các tiếp điểm. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Bán kính vuông góc với tiếp tuyến tại tiếp điểm nên $\\widehat{OAM}=90^\\circ$ và $MA=\\sqrt{13^2-5^2}=12$, không phải $\\sqrt{13^2+5^2}$. Hai tiếp tuyến cùng kẻ từ $M$ thì bằng nhau nên $MB=12$. Chu vi tứ giác $OAMB$ là $5+12+12+5=34$.",
    "checks": [
      {
        "expr": "13**2+5**2",
        "expect": "194"
      },
      {
        "expr": "sqrt(13**2-5**2)",
        "expect": "12"
      },
      {
        "expr": "5+12+12+5",
        "expect": "34"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Độ dài $MA=\\sqrt{194}$.",
        "Hai đoạn tiếp tuyến $MA$ và $MB$ bằng nhau.",
        "Góc $\\widehat{OAM}=60^\\circ$.",
        "Chu vi tứ giác $OAMB$ bằng $34$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "goc-noi-tiep": {
    "prompt": "Cho đường tròn $(O)$, dây $AB$ và điểm $C$ nằm trên cung lớn $AB$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Góc nội tiếp bằng nửa góc ở tâm cùng chắn một cung. Vì vậy $\\widehat{AOB}=100^\\circ$ cho $\\widehat{ACB}=50^\\circ$, còn $\\widehat{ACB}=40^\\circ$ cho $\\widehat{AOB}=80^\\circ$ chứ không phải $20^\\circ$. Khi $AB$ là đường kính, góc ở tâm là $180^\\circ$ nên góc nội tiếp là $90^\\circ$.",
    "checks": [
      {
        "expr": "100/2",
        "expect": "50"
      },
      {
        "expr": "40*2",
        "expect": "80"
      },
      {
        "expr": "180/2",
        "expect": "90"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Nếu $\\widehat{AOB}=100^\\circ$ thì $\\widehat{ACB}=50^\\circ$.",
        "Nếu $\\widehat{ACB}=40^\\circ$ thì $\\widehat{AOB}=20^\\circ$.",
        "Nếu $AB$ là đường kính thì $\\widehat{ACB}=90^\\circ$.",
        "Góc nội tiếp luôn bằng góc ở tâm cùng chắn một cung."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "tru": {
    "prompt": "Hình trụ có đường kính đáy $6$ và chiều cao $5$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Bán kính bằng một nửa đường kính nên $r=3$, không phải $6$. Thể tích là $\\pi r^2h=\\pi\\cdot9\\cdot5=45\\pi$; con số $180\\pi$ có được khi dùng nhầm đường kính làm bán kính. Thể tích tỉ lệ thuận với chiều cao nên chiều cao gấp $3$ lần thì thể tích gấp $3$ lần.",
    "checks": [
      {
        "expr": "6/2",
        "expect": "3"
      },
      {
        "expr": "pi*3**2*5",
        "expect": "45*pi"
      },
      {
        "expr": "pi*6**2*5",
        "expect": "180*pi"
      },
      {
        "expr": "3*pi*3**2*5",
        "expect": "135*pi"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Bán kính đáy bằng $6$.",
        "Thể tích bằng $45\\pi$.",
        "Thể tích bằng $180\\pi$.",
        "Nếu chiều cao gấp $3$ lần và giữ nguyên đáy thì thể tích gấp $3$ lần."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "non-cau": {
    "prompt": "Xét hình nón có bán kính đáy $3$, chiều cao $4$ và hình cầu có bán kính $3$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Hình nón có $V=\\frac{1}{3}\\pi r^2h=\\frac{1}{3}\\pi\\cdot9\\cdot4=12\\pi$, còn $36\\pi$ là thể tích hình trụ cùng đáy và chiều cao do quên hệ số $\\frac{1}{3}$. Hình cầu có $V=\\frac{4}{3}\\pi r^3=\\frac{4}{3}\\pi\\cdot27=36\\pi$; nếu dùng $r^2$ thay cho $r^3$ sẽ nhầm thành $12\\pi$.",
    "checks": [
      {
        "expr": "Rational(1,3)*pi*3**2*4",
        "expect": "12*pi"
      },
      {
        "expr": "Rational(4,3)*pi*3**3",
        "expect": "36*pi"
      },
      {
        "expr": "pi*3**2*4",
        "expect": "36*pi"
      },
      {
        "expr": "Rational(4,3)*pi*3**2",
        "expect": "12*pi"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Thể tích hình nón bằng $12\\pi$.",
        "Thể tích hình cầu bằng $36\\pi$.",
        "Thể tích hình nón bằng $36\\pi$.",
        "Thể tích hình cầu bằng $12\\pi$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "hinh-cau-9": {
    "prompt": "Xét mặt cầu bán kính $5$ và hình nón có bán kính đáy $3$, đường sinh $5$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Diện tích mặt cầu là $4\\pi R^2=100\\pi$, còn $\\pi R^2=25\\pi$ chỉ là diện tích một hình tròn lớn. Thể tích là $\\frac{4}{3}\\pi R^3=\\frac{500}{3}\\pi$. Diện tích xung quanh hình nón là $\\pi rl=\\pi\\cdot3\\cdot5=15\\pi$, không phải $2\\pi rl=30\\pi$ của hình trụ.",
    "checks": [
      {
        "expr": "4*pi*5**2",
        "expect": "100*pi"
      },
      {
        "expr": "Rational(4,3)*pi*5**3",
        "expect": "500*pi/3"
      },
      {
        "expr": "pi*3*5",
        "expect": "15*pi"
      },
      {
        "expr": "2*pi*3*5",
        "expect": "30*pi"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Diện tích mặt cầu bằng $25\\pi$.",
        "Thể tích hình cầu bằng $\\frac{500}{3}\\pi$.",
        "Diện tích xung quanh hình nón bằng $15\\pi$.",
        "Diện tích xung quanh hình nón bằng $30\\pi$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "tan-so-tuong-doi": {
    "prompt": "Khảo sát $50$ bạn về số giờ đọc sách mỗi ngày: có $10$ bạn đọc dưới $1$ giờ, $25$ bạn đọc từ $1$ đến dưới $2$ giờ, số còn lại đọc từ $2$ giờ trở lên. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Tần số tương đối bằng tần số chia cỡ mẫu: nhóm dưới $1$ giờ có $\\frac{10}{50}=20\\%$. Số bạn đọc từ $2$ giờ trở lên là $50-10-25=15$, chiếm $\\frac{15}{50}=30\\%$, không phải $5$ bạn. Nhóm giữa có $\\frac{25}{50}=50\\%$ chứ không phải $25\\%$, vì $25$ là tần số chứ chưa phải phần trăm.",
    "checks": [
      {
        "expr": "10/50*100",
        "expect": "20"
      },
      {
        "expr": "50-10-25",
        "expect": "15"
      },
      {
        "expr": "25/50*100",
        "expect": "50"
      },
      {
        "expr": "15/50*100",
        "expect": "30"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tần số tương đối của nhóm dưới $1$ giờ là $20\\%$.",
        "Có $5$ bạn đọc từ $2$ giờ trở lên.",
        "Tần số tương đối của nhóm từ $1$ đến dưới $2$ giờ là $25\\%$.",
        "Tần số tương đối của nhóm từ $2$ giờ trở lên là $30\\%$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "tong-tuong-doi": {
    "prompt": "Bảng tần số của mẫu $20$ số liệu có ba giá trị $1;\\ 2;\\ 3$ với tần số lần lượt là $4;\\ 10;\\ 6$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Giá trị $2$ có tần số tương đối $\\frac{10}{20}=0{,}5$ và giá trị $3$ có $\\frac{6}{20}=0{,}3$, không phải $0{,}6$. Trung bình phải tính theo tần số: $\\frac{1\\cdot4+2\\cdot10+3\\cdot6}{20}=\\frac{42}{20}=2{,}1$, không phải trung bình cộng đơn giản ba giá trị.",
    "checks": [
      {
        "expr": "Rational(10,20)",
        "expect": "1/2"
      },
      {
        "expr": "Rational(1*4+2*10+3*6,20)",
        "expect": "21/10"
      },
      {
        "expr": "Rational(1+2+3,3)",
        "expect": "2"
      },
      {
        "expr": "Rational(6,20)",
        "expect": "3/10"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tần số tương đối của giá trị $2$ bằng $0{,}5$.",
        "Giá trị trung bình của mẫu bằng $2{,}1$.",
        "Giá trị trung bình của mẫu bằng $2$, vì $\\frac{1+2+3}{3}=2$.",
        "Tần số tương đối của giá trị $3$ bằng $0{,}6$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "hoa-von": {
    "prompt": "Một gian hàng thuê quầy $120$ nghìn đồng; mỗi túi bán $25$ nghìn đồng và tốn $13$ nghìn đồng để làm. Không có chi phí khác. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Mỗi túi lãi $25-13=12$ nghìn đồng, nên hòa vốn khi $12x=120$, tức $x=10$ túi chứ không phải $5$ túi (không được bỏ qua tiền làm túi). Bán $15$ túi lãi $15\\cdot12-120=60$ nghìn đồng, còn bán $8$ túi thì lỗ $120-96=24$ nghìn đồng, không phải $20$.",
    "checks": [
      {
        "expr": "25-13",
        "expect": "12"
      },
      {
        "expr": "120/(25-13)",
        "expect": "10"
      },
      {
        "expr": "15*(25-13)-120",
        "expect": "60"
      },
      {
        "expr": "120-8*(25-13)",
        "expect": "24"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Mỗi túi bán ra lãi $12$ nghìn đồng.",
        "Gian hàng hòa vốn khi bán $5$ túi.",
        "Bán $15$ túi thì lãi $60$ nghìn đồng.",
        "Bán $8$ túi thì lỗ $20$ nghìn đồng."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "he-gia-ve": {
    "prompt": "Một buổi diễn bán vé thường giá $20$ nghìn đồng và vé ưu đãi giá $12$ nghìn đồng; tổng cộng bán $30$ vé và thu $520$ nghìn đồng. Gọi $x$, $y$ lần lượt là số vé thường và số vé ưu đãi. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Hệ là $x+y=30$ và $20x+12y=520$. Thế $y=30-x$ được $8x+360=520$, nên $x=20$ và $y=10$, tức không phải $x=10$. Tiền vé thường là $20\\cdot20=400$ nghìn đồng. Nếu cả $30$ vé là vé thường thì thu $20\\cdot30=600$ nghìn đồng, không phải $560$.",
    "checks": [
      {
        "expr": "solve([x+y-30, 20*x+12*y-520], [x, y])[x]",
        "expect": "20"
      },
      {
        "expr": "solve([x+y-30, 20*x+12*y-520], [x, y])[y]",
        "expect": "10"
      },
      {
        "expr": "20*20",
        "expect": "400"
      },
      {
        "expr": "20*30",
        "expect": "600"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Số vé thường là $x=10$.",
        "Số vé ưu đãi là $y=10$.",
        "Tiền thu từ vé thường là $400$ nghìn đồng.",
        "Nếu cả $30$ vé đều là vé thường thì thu $560$ nghìn đồng."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  }
};

export default fifth;
