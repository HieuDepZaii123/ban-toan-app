import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 7, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "huu-ti-bai": {
    "prompt": "Cho hai số hữu tỉ $a=-\\frac{1}{2}$ và $b=\\frac{3}{4}$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Quy đồng được $a+b=\\frac{-2+3}{4}=\\frac{1}{4}$ và $a:b=-\\frac{1}{2}\\cdot\\frac{4}{3}=-\\frac{2}{3}$. Tích của hai số khác dấu là số âm, nên $a\\cdot b=-\\frac{3}{8}$; hiệu $a-b=-\\frac{2}{4}-\\frac{3}{4}=-\\frac{5}{4}$ chứ không phải $-\\frac{1}{4}$.",
    "checks": [
      {
        "expr": "Rational(-1,2)+Rational(3,4)",
        "expect": "1/4"
      },
      {
        "expr": "Rational(-1,2)*Rational(3,4)",
        "expect": "-3/8"
      },
      {
        "expr": "Rational(-1,2)-Rational(3,4)",
        "expect": "-5/4"
      },
      {
        "expr": "Rational(-1,2)/Rational(3,4)",
        "expect": "-2/3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tổng $a+b=\\frac{1}{4}$.",
        "Tích $a\\cdot b=\\frac{3}{8}$.",
        "Hiệu $a-b=-\\frac{1}{4}$.",
        "Thương $a:b=-\\frac{2}{3}$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "so-thuc": {
    "prompt": "Xét các số thực và căn bậc hai số học. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Căn bậc hai số học luôn không âm nên $\\sqrt{49}=7$, không phải $\\pm7$. Ta có $\\sqrt{(-5)^2}=\\sqrt{25}=5$ và $\\sqrt{0{,}25}=0{,}5$; còn $\\sqrt{9+16}=\\sqrt{25}=5$ chứ không bằng $3+4$, vì căn của một tổng không bằng tổng các căn.",
    "checks": [
      {
        "expr": "sqrt(49)",
        "expect": "7"
      },
      {
        "expr": "sqrt((-5)**2)",
        "expect": "5"
      },
      {
        "expr": "sqrt(9+16)",
        "expect": "5"
      },
      {
        "expr": "sqrt(Rational(25,100))",
        "expect": "1/2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Ta có $\\sqrt{49}=\\pm7$.",
        "Ta có $\\sqrt{(-5)^2}=5$.",
        "Ta có $\\sqrt{9+16}=3+4$.",
        "Ta có $\\sqrt{0{,}25}=0{,}5$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "ti-le-thuc": {
    "prompt": "Cho $\\frac{x}{3}=\\frac{8}{12}$ với $x$ là số thực. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Nhân chéo được $12x=3\\cdot8=24$, nên $x=2$, chứ không phải $12x=3+8$. Hoán vị hai trung tỉ cho $\\frac{x}{8}=\\frac{3}{12}$, đúng vì cả hai vế bằng $\\frac{1}{4}$; còn $\\frac{x}{3}=\\frac{12}{8}$ sai vì lấy nghịch đảo một vế, khi đó $\\frac{2}{3}\\ne\\frac{3}{2}$.",
    "checks": [
      {
        "expr": "solve(x*12-3*8, x)[0]",
        "expect": "2"
      },
      {
        "expr": "Rational(2,8)-Rational(3,12)",
        "expect": "0"
      },
      {
        "expr": "Rational(2,3)-Rational(12,8)",
        "expect": "-5/6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá trị $x=2$.",
        "Nhân chéo được $12x=3+8$.",
        "Ta có $\\frac{x}{8}=\\frac{3}{12}$.",
        "Ta có $\\frac{x}{3}=\\frac{12}{8}$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "dai-luong-ti-le": {
    "prompt": "Một xe đi đều với vận tốc không đổi và đi được $60$ km trong $1{,}5$ giờ. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Vận tốc là $60:1{,}5=40$ km/h nên trong $3$ giờ xe đi được $40\\cdot3=120$ km. Đi $100$ km cần $100:40=2{,}5$ giờ, không phải $2$ giờ. Với quãng đường cố định, vận tốc và thời gian tỉ lệ nghịch, nên vận tốc gấp đôi thì thời gian giảm một nửa, còn $\\frac{60}{80}=0{,}75$ giờ.",
    "checks": [
      {
        "expr": "Rational(60)/Rational(3,2)",
        "expect": "40"
      },
      {
        "expr": "Rational(100)/40",
        "expect": "5/2"
      },
      {
        "expr": "Rational(60)/(2*40)",
        "expect": "3/4"
      },
      {
        "expr": "40*3",
        "expect": "120"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Vận tốc của xe là $40$ km/h.",
        "Xe đi $100$ km hết $2$ giờ.",
        "Nếu vận tốc tăng gấp đôi thì đi $60$ km hết $3$ giờ.",
        "Trong $3$ giờ xe đi được $120$ km."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "gia-tri-bt": {
    "prompt": "Cho $x=-2$ và $y=3$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Ta có $x^2+y=4+3=7$ và $xy^2=(-2)\\cdot9=-18$. Dấu trừ đứng trước $x^2$ áp dụng sau khi bình phương nên $-x^2=-4$; còn $(x+y)^2=1^2=1$, không phải $x^2+y^2=13$.",
    "checks": [
      {
        "expr": "(-2)**2+3",
        "expect": "7"
      },
      {
        "expr": "(-2)*3**2",
        "expect": "-18"
      },
      {
        "expr": "-(-2)**2",
        "expect": "-4"
      },
      {
        "expr": "(-2+3)**2",
        "expect": "1"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá trị của $x^2+y$ bằng $7$.",
        "Giá trị của $xy^2$ bằng $-18$.",
        "Giá trị của $-x^2$ bằng $4$.",
        "Giá trị của $(x+y)^2$ bằng $13$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "da-thuc": {
    "prompt": "Cho đa thức $P(x)=x^2-3x+2$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Ta có $P(1)=1-3+2=0$ và $P(2)=4-6+2=0$ nên $1$ và $2$ đều là nghiệm. Thay $x=-1$ được $1+3+2=6$, vì $-3\\cdot(-1)=+3$. Hệ số tự do là $2$, còn $-3$ là hệ số của $x$.",
    "checks": [
      {
        "expr": "1-3+2",
        "expect": "0"
      },
      {
        "expr": "(-1)**2-3*(-1)+2",
        "expect": "6"
      },
      {
        "expr": "2**2-3*2+2",
        "expect": "0"
      },
      {
        "expr": "(x**2-3*x+2).subs(x,0)",
        "expect": "2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá trị $P(1)=0$.",
        "Giá trị $P(-1)=0$.",
        "Số $2$ là nghiệm của $P(x)$.",
        "Hệ số tự do của $P(x)$ bằng $-3$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "tong-goc": {
    "prompt": "Xét các tam giác $ABC$ với các điều kiện cho riêng ở từng ý. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Tổng ba góc bằng $180^\\circ$ nên $\\widehat{C}=180^\\circ-110^\\circ=70^\\circ$ ở ý đầu, còn ở ý hai $\\widehat{C}=180^\\circ-130^\\circ=50^\\circ$. Ba góc tỉ lệ $1;\\ 2;\\ 3$ là $30^\\circ$, $60^\\circ$, $90^\\circ$ nên đó là tam giác vuông, không phải tam giác đều. Góc ngoài tại $A$ kề bù với góc trong nên bằng $180^\\circ-100^\\circ=80^\\circ$.",
    "checks": [
      {
        "expr": "180-(50+60)",
        "expect": "70"
      },
      {
        "expr": "180-(90+40)",
        "expect": "50"
      },
      {
        "expr": "180*3/(1+2+3)",
        "expect": "90"
      },
      {
        "expr": "180-100",
        "expect": "80"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Nếu $\\widehat{A}=50^\\circ$ và $\\widehat{B}=60^\\circ$ thì $\\widehat{C}=70^\\circ$.",
        "Nếu $\\widehat{A}=90^\\circ$ và $\\widehat{B}=40^\\circ$ thì $\\widehat{C}=40^\\circ$.",
        "Tam giác có ba góc tỉ lệ với $1;\\ 2;\\ 3$ là tam giác đều.",
        "Nếu $\\widehat{A}=100^\\circ$ thì góc ngoài tại đỉnh $A$ bằng $80^\\circ$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "bang-nhau": {
    "prompt": "Tam giác $ABC$ bằng tam giác $DEF$ với $A\\leftrightarrow D$, $B\\leftrightarrow E$, $C\\leftrightarrow F$. Biết $AB=4$, $BC=5$, $CA=6$, $\\widehat{A}=70^\\circ$ và $\\widehat{B}=60^\\circ$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Hai cạnh tương ứng là $CA$ với $FD$ nên $DF=6$, và góc $B$ với góc $E$ nên $\\widehat{E}=60^\\circ$. Cạnh $EF$ tương ứng với $BC$ nên $EF=5$, không phải $4$. Góc $\\widehat{F}$ tương ứng với $\\widehat{C}=180^\\circ-130^\\circ=50^\\circ$, không phải $70^\\circ$.",
    "checks": [
      {
        "expr": "Max(4,5,6)",
        "expect": "6"
      },
      {
        "expr": "180-(70+60)",
        "expect": "50"
      },
      {
        "expr": "4+5+6",
        "expect": "15"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Cạnh $DF=6$.",
        "Góc $\\widehat{E}=60^\\circ$.",
        "Cạnh $EF=4$.",
        "Góc $\\widehat{F}=70^\\circ$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "can-deu": {
    "prompt": "Xét các tam giác $ABC$ cân tại $A$ với điều kiện cho riêng ở từng ý. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Hai góc đáy bằng nhau và tổng ba góc là $180^\\circ$ nên $\\widehat{B}=\\frac{180^\\circ-\\widehat{A}}{2}$. Với $\\widehat{A}=80^\\circ$ được $\\widehat{B}=50^\\circ$, còn $\\widehat{A}=40^\\circ$ cho $\\widehat{B}=70^\\circ$. Với $\\widehat{B}=50^\\circ$ thì $\\widehat{A}=180^\\circ-100^\\circ=80^\\circ$. Góc đáy $100^\\circ$ không thể có vì hai góc đáy đã $200^\\circ$, lớn hơn $180^\\circ$.",
    "checks": [
      {
        "expr": "(180-80)/2",
        "expect": "50"
      },
      {
        "expr": "(180-40)/2",
        "expect": "70"
      },
      {
        "expr": "180-2*50",
        "expect": "80"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Nếu $\\widehat{A}=80^\\circ$ thì $\\widehat{B}=80^\\circ$.",
        "Nếu $\\widehat{A}=40^\\circ$ thì $\\widehat{B}=70^\\circ$.",
        "Nếu $\\widehat{B}=50^\\circ$ thì $\\widehat{A}=80^\\circ$.",
        "Tam giác có thể có góc ở đáy bằng $100^\\circ$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "doan-thang": {
    "prompt": "Biểu đồ đoạn thẳng cho doanh thu (triệu đồng) của các tháng $1;\\ 2;\\ 3;\\ 4$ lần lượt là $20;\\ 25;\\ 25;\\ 15$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Mức tăng từ tháng $1$ sang tháng $2$ là $25-20=5$ triệu đồng, không phải $25$. Hai tháng $2$ và $3$ cùng $25$ nên đoạn nối nằm ngang. Từ tháng $3$ sang tháng $4$ giảm $25-15=10$ triệu đồng, và tổng là $20+25+25+15=85$ triệu đồng.",
    "checks": [
      {
        "expr": "25-20",
        "expect": "5"
      },
      {
        "expr": "15-25",
        "expect": "-10"
      },
      {
        "expr": "20+25+25+15",
        "expect": "85"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Từ tháng $1$ sang tháng $2$ doanh thu tăng $25$ triệu đồng.",
        "Đoạn nối tháng $2$ với tháng $3$ đi lên.",
        "Từ tháng $3$ sang tháng $4$ doanh thu giảm $10$ triệu đồng.",
        "Tổng doanh thu bốn tháng là $85$ triệu đồng."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "quat-tron": {
    "prompt": "Biểu đồ quạt tròn biểu diễn $200$ học sinh chọn môn thể thao: bóng đá chiếm $40\\%$, cầu lông chiếm $25\\%$, phần còn lại chọn bơi. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Góc quạt bóng đá là $360^\\circ\\cdot0{,}4=144^\\circ$. Cầu lông có $200\\cdot25\\%=50$ học sinh, không phải $25$ học sinh vì $25$ là phần trăm. Phần bơi chiếm $35\\%$ nên góc là $126^\\circ$, không phải $35^\\circ$, và có $200\\cdot0{,}35=70$ học sinh.",
    "checks": [
      {
        "expr": "360*40/100",
        "expect": "144"
      },
      {
        "expr": "200*25/100",
        "expect": "50"
      },
      {
        "expr": "360*(100-40-25)/100",
        "expect": "126"
      },
      {
        "expr": "200*(100-40-25)/100",
        "expect": "70"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hình quạt bóng đá có góc ở tâm $144^\\circ$.",
        "Có $25$ học sinh chọn cầu lông.",
        "Hình quạt bơi có góc ở tâm $35^\\circ$.",
        "Có $70$ học sinh chọn bơi."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "xs-bien-co": {
    "prompt": "Túi có $3$ bi đỏ, $5$ bi xanh và $2$ bi vàng, các bi cùng kích thước. Lấy ngẫu nhiên một bi. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Có tất cả $10$ bi nên xác suất bi đỏ là $\\frac{3}{10}$, không phải $\\frac{3}{7}$ vì mẫu phải đếm cả bi đỏ. Bi xanh có xác suất $\\frac{5}{10}=\\frac{1}{2}$. Bi không vàng có xác suất $1-\\frac{2}{10}=\\frac{4}{5}$, còn bi đỏ hoặc vàng có xác suất $\\frac{3+2}{10}=\\frac{1}{2}$.",
    "checks": [
      {
        "expr": "Rational(3,3+5+2)",
        "expect": "3/10"
      },
      {
        "expr": "Rational(5,3+5+2)",
        "expect": "1/2"
      },
      {
        "expr": "1-Rational(2,10)",
        "expect": "4/5"
      },
      {
        "expr": "Rational(3+2,10)",
        "expect": "1/2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Xác suất lấy được bi đỏ bằng $\\frac{3}{7}$.",
        "Xác suất lấy được bi xanh bằng $\\frac{1}{2}$.",
        "Xác suất lấy được bi không phải bi vàng bằng $\\frac{1}{5}$.",
        "Xác suất lấy được bi đỏ hoặc bi vàng bằng $\\frac{1}{2}$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "hop-lap-phuong-7": {
    "prompt": "Một bể không nắp hình hộp chữ nhật dài $5$ mét, rộng $4$ mét, cao $3$ mét; biết $1$ mét khối nước bằng $1000$ lít. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Thể tích là $5\\cdot4\\cdot3=60$ mét khối, không phải tổng các kích thước. Diện tích bốn mặt bên là $2\\cdot(5+4)\\cdot3=54$ mét vuông. Bể không nắp chỉ có một đáy nên diện tích đáy cộng bốn mặt bên là $20+54=74$, còn $94$ là diện tích toàn phần có cả nắp. Sức chứa là $60\\cdot1000=60000$ lít.",
    "checks": [
      {
        "expr": "5*4*3",
        "expect": "60"
      },
      {
        "expr": "2*(5+4)*3",
        "expect": "54"
      },
      {
        "expr": "5*4+2*(5+4)*3",
        "expect": "74"
      },
      {
        "expr": "5*4*3*1000",
        "expect": "60000"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Thể tích của bể bằng $12$ mét khối.",
        "Diện tích bốn mặt bên bằng $54$ mét vuông.",
        "Diện tích đáy cộng bốn mặt bên bằng $94$ mét vuông.",
        "Bể chứa đầy được $60000$ lít nước."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "lang-tru-dung-7": {
    "prompt": "Lăng trụ đứng có đáy là hình thang vuông với hai đáy $5$ và $8$, chiều cao $4$, cạnh bên xiên $5$; chiều cao lăng trụ bằng $10$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Diện tích hình thang là $\\frac{1}{2}\\cdot(5+8)\\cdot4=26$ và chu vi đáy là $5+8+4+5=22$. Diện tích xung quanh là $22\\cdot10=220$, không phải $170$, vì phải cộng đủ cả bốn cạnh đáy. Thể tích là $26\\cdot10=260$; con số $520$ do quên nhân với $\\frac{1}{2}$.",
    "checks": [
      {
        "expr": "Rational(1,2)*(5+8)*4",
        "expect": "26"
      },
      {
        "expr": "5+8+4+5",
        "expect": "22"
      },
      {
        "expr": "(5+8+4+5)*10",
        "expect": "220"
      },
      {
        "expr": "Rational(1,2)*(5+8)*4*10",
        "expect": "260"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Diện tích đáy bằng $26$.",
        "Chu vi đáy bằng $22$.",
        "Diện tích xung quanh bằng $170$.",
        "Thể tích bằng $520$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "nang-suat-in": {
    "prompt": "Có $4$ máy in xong một đơn hàng trong $12$ giờ. Các máy cùng năng suất, chia đều việc và không có thời gian chờ. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Cả đơn hàng cần $4\\cdot12=48$ giờ máy, nên mỗi máy một giờ làm được $\\frac{1}{48}$ đơn. Số máy và thời gian tỉ lệ nghịch: $6$ máy cần $48:6=8$ giờ chứ không phải $18$ giờ, $3$ máy cần $48:3=16$ giờ chứ không phải $9$ giờ, và $8$ máy cần $48:8=6$ giờ.",
    "checks": [
      {
        "expr": "4*12/6",
        "expect": "8"
      },
      {
        "expr": "4*12/3",
        "expect": "16"
      },
      {
        "expr": "Rational(1,4*12)",
        "expect": "1/48"
      },
      {
        "expr": "4*12/8",
        "expect": "6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Với $6$ máy thì xong trong $18$ giờ.",
        "Với $3$ máy thì xong trong $9$ giờ.",
        "Mỗi máy làm một giờ được $\\frac{1}{48}$ đơn hàng.",
        "Với $8$ máy thì xong trong $6$ giờ."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "gia-ti-le": {
    "prompt": "Một cửa hàng bán các áo cùng giá; $5$ áo có giá $400$ nghìn đồng. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Giá mỗi áo là $400:5=80$ nghìn đồng, nên $7$ áo hết $80\\cdot7=560$ nghìn đồng. Số tiền tỉ lệ thuận với số áo: $9$ áo hết $80\\cdot9=720$ nghìn đồng chứ không phải $640$, và $800$ nghìn đồng mua được $800:80=10$ áo chứ không phải $9$.",
    "checks": [
      {
        "expr": "400/5",
        "expect": "80"
      },
      {
        "expr": "80*7",
        "expect": "560"
      },
      {
        "expr": "80*9",
        "expect": "720"
      },
      {
        "expr": "800/80",
        "expect": "10"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Mỗi áo giá $80$ nghìn đồng.",
        "Mua $7$ áo hết $560$ nghìn đồng.",
        "Mua $9$ áo hết $640$ nghìn đồng.",
        "Với $800$ nghìn đồng mua được $9$ áo."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  }
};

export default fifth;
