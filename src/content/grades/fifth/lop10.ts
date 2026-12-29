import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 10, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "menh-de-bai": {
    "prompt": "Cho ba mệnh đề về số tự nhiên: $P$: \"$15$ là số nguyên tố\"; $Q$: \"$2^3=6$\"; $R$: \"$12$ chia hết cho $4$\". Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Vì $15=3\\cdot5$ nên $P$ sai. Ta có $2^3=8$ nên $Q$ sai và phủ định của $Q$ đúng. Vì $12:4=3$ nên $R$ đúng, do đó phủ định của $R$ sai. Phủ định của một mệnh đề sai là mệnh đề đúng chứ không phải mệnh đề sai.",
    "checks": [
      {
        "expr": "Mod(15,3)",
        "expect": "0"
      },
      {
        "expr": "2**3",
        "expect": "8"
      },
      {
        "expr": "Mod(12,4)",
        "expect": "0"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Phủ định của $R$ là một mệnh đề đúng.",
        "Mệnh đề $P$ là mệnh đề sai.",
        "Phủ định của $Q$ là \"$2^3\\ne6$\" và phủ định này đúng.",
        "Vì $P$ sai nên phủ định của $P$ cũng sai."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "phep-tap": {
    "prompt": "Lớp có $30$ học sinh. Có $18$ bạn tham gia câu lạc bộ cờ vua (tập $A$), $15$ bạn tham gia câu lạc bộ bóng bàn (tập $B$) và mỗi bạn tham gia ít nhất một câu lạc bộ. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Mỗi bạn tham gia ít nhất một câu lạc bộ nên $n(A\\cup B)=30$. Từ $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$ ta được $n(A\\cap B)=18+15-30=3$. Do đó chỉ cờ vua có $18-3=15$ bạn và chỉ bóng bàn có $15-3=12$ bạn. Tổng $18+15=33$ đã đếm hai lần các bạn tham gia cả hai.",
    "checks": [
      {
        "expr": "18+15-30",
        "expect": "3"
      },
      {
        "expr": "18-3",
        "expect": "15"
      },
      {
        "expr": "15-3",
        "expect": "12"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Ta có $n(A\\cup B)=18+15=33$.",
        "Có $3$ bạn tham gia cả hai câu lạc bộ.",
        "Có $12$ bạn chỉ tham gia câu lạc bộ bóng bàn.",
        "Có $3$ bạn chỉ tham gia câu lạc bộ cờ vua."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "menh-de-luong-tu": {
    "prompt": "Hà viết phủ định của mệnh đề $\\forall x\\in\\mathbb R:\\ x^2>0$ là $\\forall x\\in\\mathbb R:\\ x^2\\le0$. Câu nào chỉ ra đúng lỗi sai của Hà và cách sửa?",
    "answer": "Hà giữ nhầm lượng từ; phủ định đúng là $\\exists x\\in\\mathbb R:\\ x^2\\le0$.",
    "why": "Phủ định của \"với mọi\" là \"tồn tại\", và phủ định của $>$ là $\\le$, nên phủ định đúng là $\\exists x\\in\\mathbb R:\\ x^2\\le0$. Mệnh đề phủ định này đúng vì $x=0$ cho $0^2=0\\le0$, còn mệnh đề gốc sai.",
    "checks": [
      {
        "expr": "0**2",
        "expect": "0"
      },
      {
        "expr": "3**2",
        "expect": "9"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Hà chỉ cần đổi dấu $>$ thành $<$ và vẫn giữ \"với mọi\", tức là $\\forall x\\in\\mathbb R:\\ x^2<0$.",
        "Hà phải đổi \"với mọi\" thành \"tồn tại\": $\\exists x\\in\\mathbb R:\\ x^2\\le0$.",
        "Hà viết đúng, vì phủ định của một mệnh đề chỉ đổi dấu bất đẳng thức mà giữ nguyên lượng từ."
      ],
      "correct": 1
    }
  },
  "bpt-hai": {
    "prompt": "Cho miền xác định bởi các điều kiện $2x+y\\le6$, $x\\ge0$ và $y\\ge0$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Thế $(1;\\ 3)$ được $2+3=5\\le6$ nên điểm thuộc miền. Thế $(2;\\ 3)$ được $4+3=7>6$ nên điểm không thuộc miền. Đường $2x+y=6$ cắt trục hoành khi $y=0$, tức tại $(3;\\ 0)$ chứ không phải $(6;\\ 0)$. Điểm $(3;\\ 0)$ nằm trên đường biên và bất phương trình không chặt nên điểm thuộc miền.",
    "checks": [
      {
        "expr": "2*1+3",
        "expect": "5"
      },
      {
        "expr": "2*2+3",
        "expect": "7"
      },
      {
        "expr": "solve(2*x-6, x)[0]",
        "expect": "3"
      },
      {
        "expr": "2*3+0",
        "expect": "6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Điểm $(1;\\ 3)$ thuộc miền nghiệm.",
        "Điểm $(3;\\ 0)$ thuộc miền nghiệm.",
        "Đường biên $2x+y=6$ cắt trục hoành tại điểm $(6;\\ 0)$.",
        "Điểm $(2;\\ 3)$ thuộc miền nghiệm."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "he-bpt": {
    "prompt": "Cho hệ $x\\ge0$, $y\\ge0$, $x+y\\le5$ và $x\\le3$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Miền nghiệm là tứ giác có các đỉnh $(0;\\ 0)$, $(3;\\ 0)$, $(3;\\ 2)$ và $(0;\\ 5)$. Điểm $(5;\\ 0)$ vi phạm điều kiện $x\\le3$ nên không phải đỉnh. Giá trị của $F=2x+y$ tại bốn đỉnh lần lượt là $0$, $6$, $8$ và $5$, nên giá trị lớn nhất bằng $8$ tại $(3;\\ 2)$ chứ không phải tại $(0;\\ 5)$.",
    "checks": [
      {
        "expr": "2*3+2",
        "expect": "8"
      },
      {
        "expr": "2*0+5",
        "expect": "5"
      },
      {
        "expr": "2*3+0",
        "expect": "6"
      },
      {
        "expr": "3+2",
        "expect": "5"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Điểm $(5;\\ 0)$ là một đỉnh của miền nghiệm.",
        "Giá trị lớn nhất của $F=2x+y$ trên miền nghiệm bằng $8$.",
        "Điểm $(3;\\ 2)$ là một đỉnh của miền nghiệm.",
        "Giá trị lớn nhất của $F=2x+y$ đạt tại đỉnh $(0;\\ 5)$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "tap-xac-dinh": {
    "prompt": "Cho hàm số $y=\\frac{\\sqrt{x+3}}{x-1}$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Hàm số xác định khi $x+3\\ge0$ và $x-1\\ne0$, tức là $x\\ge-3$ và $x\\ne1$. Giá trị $x=-3$ làm biểu thức dưới căn bằng $0$ nên vẫn thuộc tập xác định. Giá trị $x=-4$ làm biểu thức dưới căn bằng $-1$ nên bị loại, và $x=1$ làm mẫu bằng $0$ nên cũng bị loại. Tập xác định là $[-3;\\ +\\infty)\\setminus\\{1\\}$.",
    "checks": [
      {
        "expr": "(-3)+3",
        "expect": "0"
      },
      {
        "expr": "-4+3",
        "expect": "-1"
      },
      {
        "expr": "solve(x-1, x)[0]",
        "expect": "1"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tập xác định của hàm số là $[-3;\\ +\\infty)\\setminus\\{1\\}$.",
        "Giá trị $x=-4$ thuộc tập xác định.",
        "Giá trị $x=1$ thuộc tập xác định.",
        "Giá trị $x=-3$ thuộc tập xác định."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "chan-le": {
    "prompt": "Cho bốn hàm số xác định trên $\\mathbb R$: $f(x)=x^4-x^2$, $g(x)=x^3+x$, $h(x)=x^2+x$ và $k(x)=x^3+1$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Ta có $f(-x)=f(x)$ nên $f$ là hàm số chẵn. Ta có $g(-x)=-g(x)$ nên $g$ là hàm số lẻ chứ không chẵn. Với $h$ ta có $h(1)=2$ và $h(-1)=0$, khác cả $h(1)$ lẫn $-h(1)$, nên $h$ không chẵn và không lẻ. Với $k$ ta có $k(1)=2$ và $k(-1)=0$, khác $-k(1)=-2$, nên $k$ không phải hàm số lẻ vì có số hạng $1$.",
    "checks": [
      {
        "expr": "(-2)**4-(-2)**2",
        "expect": "12"
      },
      {
        "expr": "2**4-2**2",
        "expect": "12"
      },
      {
        "expr": "(-1)**2+(-1)",
        "expect": "0"
      },
      {
        "expr": "(-1)**3+1",
        "expect": "0"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hàm số $k$ là hàm số lẻ.",
        "Hàm số $g$ là hàm số chẵn.",
        "Hàm số $h$ không chẵn và không lẻ.",
        "Hàm số $f$ là hàm số chẵn."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "tinh-tien-do-thi": {
    "prompt": "Đồ thị $y=x^2$ được tịnh tiến sang phải $3$ đơn vị rồi lên trên $2$ đơn vị, cho đồ thị $(G)$ của hàm số $y=(x-3)^2+2$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Tịnh tiến sang phải $3$ đơn vị đổi $x$ thành $x-3$, nên đỉnh $(0;\\ 0)$ chuyển thành $(3;\\ 2)$ chứ không phải $(-3;\\ 2)$. Tại $x=1$ ta có $y=(1-3)^2+2=6$ chứ không phải $4$. Vì $(x-3)^2\\ge0$ nên giá trị nhỏ nhất của hàm số bằng $2$, đạt khi $x=3$.",
    "checks": [
      {
        "expr": "(1-3)**2+2",
        "expect": "6"
      },
      {
        "expr": "(0-3)**2+2",
        "expect": "11"
      },
      {
        "expr": "(3-3)**2+2",
        "expect": "2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Đồ thị $(G)$ đi qua điểm $(1;\\ 4)$.",
        "Đỉnh của $(G)$ là điểm $(3;\\ 2)$.",
        "Giá trị nhỏ nhất của hàm số $y=(x-3)^2+2$ bằng $2$.",
        "Đỉnh của $(G)$ là điểm $(-3;\\ 2)$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "don-dieu-bac-hai": {
    "prompt": "Cho hàm số $y=-x^2+4x-1$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Hệ số $a=-1<0$ và hoành độ đỉnh là $x=-\\frac{4}{2\\cdot(-1)}=2$, nên hàm số đồng biến trên $(-\\infty;\\ 2)$ và nghịch biến trên $(2;\\ +\\infty)$. Giá trị lớn nhất là $y(2)=-4+8-1=3$. Vì $y(3)=2$ nhỏ hơn $y(2)=3$ nên mệnh đề $y(3)>y(2)$ sai.",
    "checks": [
      {
        "expr": "-4/(2*(-1))",
        "expect": "2"
      },
      {
        "expr": "-2**2+4*2-1",
        "expect": "3"
      },
      {
        "expr": "-3**2+4*3-1",
        "expect": "2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá trị $y(3)$ lớn hơn giá trị $y(2)$.",
        "Hàm số đồng biến trên khoảng $(-\\infty;\\ 2)$.",
        "Hàm số đồng biến trên khoảng $(2;\\ +\\infty)$.",
        "Giá trị lớn nhất của hàm số bằng $3$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "do-thi": {
    "prompt": "Hà tìm đỉnh của parabol $y=x^2-4x+1$ như sau: \"Hoành độ đỉnh $x=-\\frac{b}{2a}=-\\frac{-4}{2}=-2$, rồi $y(-2)=13$, nên đỉnh là $(-2;\\ 13)$\". Câu nào chỉ ra đúng lỗi sai và đỉnh đúng?",
    "answer": "Hà sai dấu ở bước đầu; đỉnh đúng là $(2;\\ -3)$.",
    "why": "Ta có $-b=4$ nên $x=\\frac{4}{2}=2$. Khi đó $y(2)=4-8+1=-3$, nên đỉnh là $(2;\\ -3)$. Hà viết $-\\frac{-4}{2}=-2$ là sai dấu của số đối.",
    "checks": [
      {
        "expr": "-(-4)/(2*1)",
        "expect": "2"
      },
      {
        "expr": "2**2-4*2+1",
        "expect": "-3"
      },
      {
        "expr": "(-2)**2-4*(-2)+1",
        "expect": "13"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Hà đúng ở hoành độ đỉnh, chỉ tính sai $y(-2)$, giá trị đúng của $y(-2)$ phải là $-3$.",
        "Hà phải dùng $x=-\\frac{b}{a}=4$ rồi tính $y(4)=1$, nên đỉnh là $(4;\\ 1)$.",
        "Hà sai dấu ở bước đầu: $-b=4$ nên $x=\\frac42=2$ và đỉnh là $(2;\\ -3)$."
      ],
      "correct": 2
    }
  },
  "dau-tam-thuc": {
    "prompt": "Cho tam thức $f(x)=x^2-2x-3$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Ta có $f(x)=(x+1)(x-3)$ với hai nghiệm $-1$ và $3$, và $a=1>0$. Vì vậy $f(x)>0$ ở hai khoảng ngoài $(-\\infty;\\ -1)$ và $(3;\\ +\\infty)$, còn $f(x)<0$ trong khoảng $(-1;\\ 3)$. Do đó $f(0)=-3<0$ đúng, còn $f(-2)=5>0$ nên ý nói $f(-2)<0$ sai.",
    "checks": [
      {
        "expr": "0**2-2*0-3",
        "expect": "-3"
      },
      {
        "expr": "(-2)**2-2*(-2)-3",
        "expect": "5"
      },
      {
        "expr": "Max(*solve(x**2-2*x-3, x))",
        "expect": "3"
      },
      {
        "expr": "Min(*solve(x**2-2*x-3, x))",
        "expect": "-1"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá trị $f(-2)$ là một số âm.",
        "Giá trị $f(0)$ là một số âm.",
        "Với mọi $x$ thuộc $(-1;\\ 3)$ ta có $f(x)>0$.",
        "Bất phương trình $f(x)\\le0$ có tập nghiệm là $[-1;\\ 3]$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "bpt-bac-hai": {
    "prompt": "Cho bất phương trình $-x^2+4x-3>0$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Nhân hai vế với $-1$ và đổi chiều ta được $x^2-4x+3<0$, tức $(x-1)(x-3)<0$, nên tập nghiệm là $(1;\\ 3)$. Bất phương trình chặt nên $x=3$ không thuộc tập nghiệm, và chỉ có một số nguyên là $x=2$. Tập $(-\\infty;\\ 1)\\cup(3;\\ +\\infty)$ là kết quả sai khi quên đổi chiều bất đẳng thức.",
    "checks": [
      {
        "expr": "Max(*solve(-x**2+4*x-3, x))",
        "expect": "3"
      },
      {
        "expr": "Min(*solve(-x**2+4*x-3, x))",
        "expect": "1"
      },
      {
        "expr": "-2**2+4*2-3",
        "expect": "1"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá trị $x=3$ thuộc tập nghiệm.",
        "Tập nghiệm của bất phương trình là khoảng $(1;\\ 3)$.",
        "Bất phương trình có đúng một nghiệm nguyên.",
        "Tập nghiệm của bất phương trình là $(-\\infty;\\ 1)\\cup(3;\\ +\\infty)$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "quy-ve-bac-hai": {
    "prompt": "Cho phương trình $\\sqrt{x+2}=x$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Bình phương hai vế được $x+2=x^2$, tức $x^2-x-2=0$ với hai ứng viên $x=-1$ và $x=2$. Điều kiện của phương trình là $x\\ge0$ vì căn bậc hai không âm. Thử lại: $x=2$ cho $\\sqrt4=2$ đúng, còn $x=-1$ cho $\\sqrt1=1\\ne-1$ nên bị loại. Phương trình chỉ có một nghiệm.",
    "checks": [
      {
        "expr": "sqrt(2+2)",
        "expect": "2"
      },
      {
        "expr": "sqrt(-1+2)",
        "expect": "1"
      },
      {
        "expr": "Max(*solve(x**2-x-2, x))",
        "expect": "2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá trị $x=2$ là nghiệm của phương trình.",
        "Phương trình có hai nghiệm là $x=-1$ và $x=2$.",
        "Giá trị $x=-1$ là nghiệm của phương trình.",
        "Sau khi bình phương hai vế ta được phương trình $x^2-x-2=0$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "bpt-tham-so": {
    "prompt": "Cho bất phương trình $x^2+2x+m\\ge0$ với tham số $m$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Bất phương trình đúng với mọi $x$ khi $a=1>0$ và $\\Delta'=1-m\\le0$, tức $m\\ge1$; dấu bằng được nhận vì bất phương trình không chặt. Với $m=1$ ta có $(x+1)^2\\ge0$ đúng với mọi $x$. Với $m=0$ thì $x=-1$ cho $-1<0$ nên không đúng với mọi $x$. Với $m=3$ ta có $\\Delta'=-2<0$ nên đúng với mọi $x$.",
    "checks": [
      {
        "expr": "2**2-4*1*1",
        "expect": "0"
      },
      {
        "expr": "(-1)**2+2*(-1)+0",
        "expect": "-1"
      },
      {
        "expr": "1-3",
        "expect": "-2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Với $m=3$, bất phương trình đúng với mọi số thực $x$.",
        "Với $m=1$, bất phương trình đúng với mọi số thực $x$.",
        "Bất phương trình đúng với mọi $x$ khi và chỉ khi $m>1$.",
        "Với $m=0$, bất phương trình đúng với mọi số thực $x$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "vdc-bac-hai-10": {
    "prompt": "Hà giải: \"Phương trình $x^2-2x+m=0$ có hai nghiệm $x_1$, $x_2$ thỏa $x_1^2+x_2^2=6$. Ta có $x_1^2+x_2^2=(x_1+x_2)^2+2x_1x_2=4+2m$, nên $4+2m=6$ và $m=1$\". Câu nào chỉ ra đúng lỗi sai và giá trị đúng của $m$?",
    "answer": "Hà sai dấu ở hằng đẳng thức; giá trị đúng là $m=-1$.",
    "why": "Ta có $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=4-2m$. Từ $4-2m=6$ ta được $m=-1$, và khi đó $\\Delta'=1-m=2>0$ nên phương trình có hai nghiệm thực.",
    "checks": [
      {
        "expr": "2**2-2*(-1)",
        "expect": "6"
      },
      {
        "expr": "1-(-1)",
        "expect": "2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Hà phải dùng $x_1^2+x_2^2=(x_1+x_2)^2-x_1x_2=4-m$, nên $m=-2$.",
        "Hà làm đúng mọi bước, nhưng $\\Delta'=1-m=0$ nên không có giá trị $m$ nào thỏa.",
        "Hà sai dấu: $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=4-2m$, nên $m=-1$."
      ],
      "correct": 2
    }
  },
  "doanh-thu-b2": {
    "prompt": "Một cửa hàng bán được $80-2x$ sản phẩm khi giá bán là $x$ nghìn đồng. Chi phí mỗi sản phẩm là $10$ nghìn đồng nên lợi nhuận là $L(x)=(x-10)(80-2x)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Khai triển $L(x)=-2x^2+100x-800$ có đỉnh tại $x=25$ và $L(25)=15\\cdot30=450$. Con số $1250$ chỉ là giá trị của $-2x^2+100x$ tại $x=25$ khi quên trừ $800$. Doanh thu $x(80-2x)$ lớn nhất tại $x=20$, khác giá $25$ cho lợi nhuận lớn nhất vì chi phí làm đỉnh dịch đi. Tại $x=10$ ta có $L(10)=0$.",
    "checks": [
      {
        "expr": "(25-10)*(80-2*25)",
        "expect": "450"
      },
      {
        "expr": "-2*25**2+100*25",
        "expect": "1250"
      },
      {
        "expr": "solve(diff(x*(80-2*x), x), x)[0]",
        "expect": "20"
      },
      {
        "expr": "(10-10)*(80-2*10)",
        "expect": "0"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá làm doanh thu lớn nhất cũng chính là giá làm lợi nhuận lớn nhất.",
        "Khi giá bán $x=10$ thì lợi nhuận bằng $0$.",
        "Lợi nhuận lớn nhất bằng $1250$ nghìn đồng.",
        "Lợi nhuận lớn nhất đạt khi giá bán $x=25$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "quy-dao-b2": {
    "prompt": "Một vật chuyển động theo quỹ đạo $y=-0{,}1x^2+x$ (đơn vị mét) với gốc tọa độ tại điểm ném. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Đỉnh có hoành độ $x=-\\frac{1}{2\\cdot(-0{,}1)}=5$ và tung độ $y(5)=-2{,}5+5=2{,}5$, nên độ cao lớn nhất là $2{,}5$ m tại $x=5$ chứ không phải $x=10$. Phương trình $y=0$ cho $x=0$ hoặc $x=10$, nên tầm xa bằng $10$ m chứ không phải $5$ m. Tại $x=2$ ta có $y=-0{,}4+2=1{,}6$.",
    "checks": [
      {
        "expr": "-Rational(1,10)*5**2+5",
        "expect": "5/2"
      },
      {
        "expr": "Max(*solve(-Rational(1,10)*x**2+x, x))",
        "expect": "10"
      },
      {
        "expr": "-Rational(1,10)*2**2+2",
        "expect": "8/5"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Khi $x=2$ vật ở độ cao $1{,}6$ m.",
        "Vật đạt độ cao lớn nhất khi $x=10$.",
        "Độ cao lớn nhất của vật bằng $2{,}5$ m.",
        "Tầm xa của vật bằng $5$ m."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "gtlg": {
    "prompt": "Cho góc $\\alpha=150^\\circ$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Vì $150^\\circ=180^\\circ-30^\\circ$ nên $\\sin150^\\circ=\\sin30^\\circ=\\frac12$ và $\\cos150^\\circ=-\\cos30^\\circ=-\\frac{\\sqrt3}{2}$. Góc lớn hơn $90^\\circ$ nên côsin âm, do đó $\\cos\\alpha=\\frac{\\sqrt3}{2}$ và $\\cos30^\\circ=\\cos\\alpha$ đều sai vì quên đổi dấu.",
    "checks": [
      {
        "expr": "sin(150*pi/180)",
        "expect": "1/2"
      },
      {
        "expr": "cos(150*pi/180)",
        "expect": "-sqrt(3)/2"
      },
      {
        "expr": "cos(30*pi/180)",
        "expect": "sqrt(3)/2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Giá trị $\\cos\\alpha=\\frac{\\sqrt3}{2}$.",
        "Vì $\\alpha>90^\\circ$ nên $\\cos\\alpha<0$.",
        "Giá trị $\\sin\\alpha=\\frac12$.",
        "Giá trị $\\cos30^\\circ$ bằng $\\cos\\alpha$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "dinh-li-sin": {
    "prompt": "Tam giác $ABC$ có $BC=6$, $\\widehat A=30^\\circ$ và $\\widehat B=45^\\circ$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Theo định lí sin, $2R=\\frac{BC}{\\sin A}=\\frac{6}{\\frac12}=12$ nên $R=6$ chứ không phải $12$. Cạnh $AC=2R\\sin B=12\\cdot\\frac{\\sqrt2}{2}=6\\sqrt2$. Kết quả $R=12$ là nhầm $2R$ với $R$, và từ đó $AC=12\\sqrt2$ cũng sai.",
    "checks": [
      {
        "expr": "Rational(6)/(2*sin(pi/6))",
        "expect": "6"
      },
      {
        "expr": "12*sin(pi/4)",
        "expect": "6*sqrt(2)"
      },
      {
        "expr": "180-30-45",
        "expect": "105"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Cạnh $AC$ bằng $12\\sqrt2$.",
        "Bán kính đường tròn ngoại tiếp tam giác bằng $12$.",
        "Bán kính đường tròn ngoại tiếp tam giác bằng $6$.",
        "Cạnh $AC$ bằng $6\\sqrt2$."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "dinh-li-cosin": {
    "prompt": "Tam giác $ABC$ có $AB=3$, $AC=5$ và $\\widehat A=60^\\circ$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Theo định lí côsin, $BC^2=3^2+5^2-2\\cdot3\\cdot5\\cdot\\cos60^\\circ=34-15=19$. Giá trị $34$ chỉ đúng khi $\\widehat A=90^\\circ$, lúc đó $BC=\\sqrt{34}$. Vì $AC^2=25<AB^2+BC^2=28$ nên $\\cos\\widehat B>0$ và góc $B$ nhọn.",
    "checks": [
      {
        "expr": "3**2+5**2-2*3*5*cos(pi/3)",
        "expect": "19"
      },
      {
        "expr": "3**2+5**2",
        "expect": "34"
      },
      {
        "expr": "(3**2+19-5**2)/(2*3*sqrt(19))",
        "expect": "sqrt(19)/38"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Bình phương cạnh $BC$ bằng $34$.",
        "Góc $\\widehat B$ là góc tù.",
        "Bình phương cạnh $BC$ bằng $19$.",
        "Nếu $\\widehat A=90^\\circ$ thì $BC=\\sqrt{34}$."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "giai-tam-giac": {
    "prompt": "Tam giác $ABC$ có $AB=4$, $AC=6$ và $\\widehat A=60^\\circ$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Diện tích là $S=\\frac12\\cdot4\\cdot6\\cdot\\sin60^\\circ=6\\sqrt3$; kết quả $12\\sqrt3$ là do quên nhân với $\\frac12$. Theo định lí côsin, $BC^2=16+36-2\\cdot4\\cdot6\\cdot\\cos60^\\circ=52-24=28$ nên $BC=2\\sqrt7$; kết quả $\\sqrt{52}$ là do bỏ mất số hạng chứa côsin.",
    "checks": [
      {
        "expr": "Rational(1,2)*4*6*sin(pi/3)",
        "expect": "6*sqrt(3)"
      },
      {
        "expr": "sqrt(16+36-2*4*6*cos(pi/3))",
        "expect": "2*sqrt(7)"
      },
      {
        "expr": "16+36",
        "expect": "52"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Diện tích tam giác bằng $12\\sqrt3$.",
        "Diện tích tam giác bằng $6\\sqrt3$.",
        "Cạnh $BC$ bằng $\\sqrt{52}$.",
        "Cạnh $BC$ bằng $2\\sqrt7$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "dien-tich-heron": {
    "prompt": "Tam giác $ABC$ có ba cạnh $13$, $14$ và $15$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Nửa chu vi là $p=\\frac{13+14+15}{2}=21$ chứ không phải $42$. Theo công thức Heron, $S=\\sqrt{21\\cdot8\\cdot7\\cdot6}=\\sqrt{7056}=84$. Bán kính nội tiếp là $r=\\frac{S}{p}=\\frac{84}{21}=4$; kết quả $2$ là do chia cho chu vi $42$ thay vì nửa chu vi. Bán kính ngoại tiếp là $R=\\frac{abc}{4S}=\\frac{2730}{336}=\\frac{65}{8}$.",
    "checks": [
      {
        "expr": "sqrt(21*8*7*6)",
        "expect": "84"
      },
      {
        "expr": "84/21",
        "expect": "4"
      },
      {
        "expr": "13*14*15/(4*84)",
        "expect": "65/8"
      },
      {
        "expr": "(13+14+15)/2",
        "expect": "21"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Diện tích tam giác bằng $84$.",
        "Nửa chu vi $p$ của tam giác bằng $42$.",
        "Bán kính đường tròn nội tiếp bằng $2$.",
        "Bán kính đường tròn ngoại tiếp bằng $\\frac{65}{8}$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "quy-tac-vecto-mp": {
    "prompt": "Cho hình bình hành $ABCD$ có $A(0;\\ 0)$, $B(4;\\ 1)$ và $D(1;\\ 3)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Theo quy tắc hình bình hành, $\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}=(5;\\ 4)$ nên $C(5;\\ 4)$. Khi đó $|\\overrightarrow{AC}|=\\sqrt{25+16}=\\sqrt{41}$ chứ không phải $5$. Còn $\\overrightarrow{BD}=\\overrightarrow{AD}-\\overrightarrow{AB}=(-3;\\ 2)$, khác tổng $\\overrightarrow{AB}+\\overrightarrow{AD}=(5;\\ 4)$.",
    "checks": [
      {
        "expr": "4+1",
        "expect": "5"
      },
      {
        "expr": "1+3",
        "expect": "4"
      },
      {
        "expr": "1-4",
        "expect": "-3"
      },
      {
        "expr": "sqrt(5**2+4**2)",
        "expect": "sqrt(41)"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Đỉnh $C$ có tọa độ $(5;\\ 4)$.",
        "Độ dài $AC$ bằng $5$.",
        "Ta có $\\overrightarrow{BD}=\\overrightarrow{AB}+\\overrightarrow{AD}$.",
        "Ta có $\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "tong-hieu": {
    "prompt": "Cho hai vectơ $\\vec a=(2;\\ -1)$ và $\\vec b=(-3;\\ 4)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Ta có $\\vec a+\\vec b=(2-3;\\ -1+4)=(-1;\\ 3)$ và $\\vec a-\\vec b=(2+3;\\ -1-4)=(5;\\ -5)$, nên kết quả $(-1;\\ -5)$ là do quên đổi dấu của $\\vec b$. Vectơ $\\vec b-\\vec a=(-5;\\ 5)$ là vectơ đối của $\\vec a-\\vec b$. Cuối cùng $2\\vec a-\\vec b=(4+3;\\ -2-4)=(7;\\ -6)$.",
    "checks": [
      {
        "expr": "2-3",
        "expect": "-1"
      },
      {
        "expr": "-1+4",
        "expect": "3"
      },
      {
        "expr": "2+3",
        "expect": "5"
      },
      {
        "expr": "2*(-1)-4",
        "expect": "-6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Ta có $\\vec b-\\vec a=(5;\\ -5)$.",
        "Ta có $2\\vec a-\\vec b=(7;\\ -6)$.",
        "Ta có $\\vec a-\\vec b=(-1;\\ -5)$.",
        "Ta có $\\vec a+\\vec b=(-1;\\ 3)$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "tich-vh": {
    "prompt": "Cho hai vectơ $\\vec u=(1;\\ 2)$ và $\\vec v=(4;\\ -2)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Tích vô hướng là $\\vec u\\cdot\\vec v=1\\cdot4+2\\cdot(-2)=0$ nên hai vectơ vuông góc và $\\cos(\\vec u,\\vec v)=0$ chứ không phải $1$. Hai vectơ không cùng phương vì $1\\cdot(-2)-2\\cdot4=-10\\ne0$. Độ dài $|\\vec v|=\\sqrt{16+4}=2\\sqrt5$ còn $|\\vec u|=\\sqrt5$, nên $|\\vec v|=2|\\vec u|$.",
    "checks": [
      {
        "expr": "1*4+2*(-2)",
        "expect": "0"
      },
      {
        "expr": "1*(-2)-4*2",
        "expect": "-10"
      },
      {
        "expr": "sqrt(4**2+(-2)**2)",
        "expect": "2*sqrt(5)"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Côsin của góc giữa $\\vec u$ và $\\vec v$ bằng $1$.",
        "Hai vectơ $\\vec u$ và $\\vec v$ cùng phương.",
        "Tích vô hướng $\\vec u\\cdot\\vec v$ bằng $0$.",
        "Độ dài $|\\vec v|$ gấp đôi độ dài $|\\vec u|$."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "toa-do-vt": {
    "prompt": "Cho ba điểm $A(1;\\ 2)$, $B(4;\\ 6)$ và $C(-1;\\ 5)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Ta có $\\overrightarrow{AB}=(3;\\ 4)$ và $\\overrightarrow{AC}=(-2;\\ 3)$ nên $\\overrightarrow{AB}+\\overrightarrow{AC}=(1;\\ 7)$. Độ dài $AB=\\sqrt{9+16}=5$ chứ không phải $7$, vì $7$ chỉ là tổng hai tọa độ. Vectơ $\\overrightarrow{BC}=(-1-4;\\ 5-6)=(-5;\\ -1)$, còn $(5;\\ 1)$ là tọa độ của $\\overrightarrow{CB}$.",
    "checks": [
      {
        "expr": "4-1",
        "expect": "3"
      },
      {
        "expr": "sqrt(3**2+4**2)",
        "expect": "5"
      },
      {
        "expr": "-1-4",
        "expect": "-5"
      },
      {
        "expr": "4+3",
        "expect": "7"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tổng $\\overrightarrow{AB}+\\overrightarrow{AC}$ có tọa độ $(1;\\ 7)$.",
        "Độ dài đoạn $AB$ bằng $7$.",
        "Vectơ $\\overrightarrow{AB}$ có tọa độ $(3;\\ 4)$.",
        "Vectơ $\\overrightarrow{BC}$ có tọa độ $(5;\\ 1)$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "trung-diem-trong-tam": {
    "prompt": "Cho tam giác $ABC$ có $A(2;\\ 3)$, $B(6;\\ -1)$ và $C(1;\\ 7)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Trung điểm của $AB$ có tọa độ $\\left(\\frac{2+6}{2};\\ \\frac{3-1}{2}\\right)=(4;\\ 1)$; kết quả $(8;\\ 2)$ là do quên chia cho $2$. Trọng tâm có hoành độ $\\frac{2+6+1}{3}=3$ và tung độ $\\frac{3-1+7}{3}=3$, nên $G(3;\\ 3)$. Hoành độ $\\frac92$ là do chia tổng cho $2$ thay vì $3$.",
    "checks": [
      {
        "expr": "(2+6)/2",
        "expect": "4"
      },
      {
        "expr": "(3-1)/2",
        "expect": "1"
      },
      {
        "expr": "(2+6+1)/3",
        "expect": "3"
      },
      {
        "expr": "(3-1+7)/3",
        "expect": "3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Trọng tâm $G$ của tam giác $ABC$ có tọa độ $(3;\\ 3)$.",
        "Trung điểm $M$ của $AB$ có tọa độ $(4;\\ 1)$.",
        "Trọng tâm $G$ của tam giác $ABC$ có hoành độ bằng $\\frac92$.",
        "Trung điểm $M$ của $AB$ có tọa độ $(8;\\ 2)$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "goc-hai-vt": {
    "prompt": "Cho hai vectơ $\\vec a=(1;\\ 1)$ và $\\vec b=(-1;\\ 0)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Tích vô hướng $\\vec a\\cdot\\vec b=1\\cdot(-1)+1\\cdot0=-1$, khác $0$ nên hai vectơ không vuông góc. Ta có $\\cos\\varphi=\\frac{-1}{\\sqrt2\\cdot1}=-\\frac{\\sqrt2}{2}$ nên $\\varphi=135^\\circ$. Góc $45^\\circ$ là kết quả sai khi bỏ qua dấu âm của côsin.",
    "checks": [
      {
        "expr": "1*(-1)+1*0",
        "expect": "-1"
      },
      {
        "expr": "(-1)/(sqrt(2)*1)",
        "expect": "-sqrt(2)/2"
      },
      {
        "expr": "acos(-sqrt(2)/2)",
        "expect": "3*pi/4"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tích vô hướng $\\vec a\\cdot\\vec b$ bằng $-1$.",
        "Hai vectơ $\\vec a$ và $\\vec b$ vuông góc.",
        "Góc giữa hai vectơ bằng $45^\\circ$.",
        "Góc giữa hai vectơ bằng $135^\\circ$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "dk-song-song-vuong": {
    "prompt": "Cho hai vectơ $\\vec a=(2;\\ 3)$ và $\\vec b=(4;\\ m)$ với $m$ là một số thực. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Hai vectơ cùng phương khi $2m-3\\cdot4=0$, tức $m=6$. Hai vectơ vuông góc khi $2\\cdot4+3m=0$, tức $m=-\\frac83$ chứ không phải $\\frac83$. Với $m=6$ tích vô hướng bằng $8+18=26\\ne0$ nên hai vectơ không vuông góc: cùng phương và vuông góc là hai điều kiện khác nhau.",
    "checks": [
      {
        "expr": "solve(2*x-3*4, x)[0]",
        "expect": "6"
      },
      {
        "expr": "solve(2*4+3*x, x)[0]",
        "expect": "-8/3"
      },
      {
        "expr": "2*4+3*6",
        "expect": "26"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Với $m=6$ thì hai vectơ vuông góc.",
        "Hai vectơ vuông góc khi $m=-\\frac83$.",
        "Hai vectơ cùng phương khi $m=6$.",
        "Hai vectơ vuông góc khi $m=\\frac83$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "duong-thang": {
    "prompt": "Cho đường thẳng $d:\\ 3x-4y+5=0$ và điểm $A(2;\\ 1)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Đường thẳng $d$ có vectơ pháp tuyến $(3;\\ -4)$. Vectơ chỉ phương $\\vec u$ phải vuông góc với vectơ pháp tuyến: với $(4;\\ 3)$ ta có $3\\cdot4-4\\cdot3=0$, còn với $(3;\\ 4)$ ta có $9-16=-7\\ne0$ nên không phải. Khoảng cách từ $A$ đến $d$ là $\\frac{|6-4+5|}{\\sqrt{9+16}}=\\frac75$; số $7$ là do quên chia cho $\\sqrt{a^2+b^2}$.",
    "checks": [
      {
        "expr": "3*4-4*3",
        "expect": "0"
      },
      {
        "expr": "3*3-4*4",
        "expect": "-7"
      },
      {
        "expr": "(3*2-4*1+5)/sqrt(3**2+4**2)",
        "expect": "7/5"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Vectơ $(3;\\ -4)$ là một vectơ pháp tuyến của $d$.",
        "Vectơ $(3;\\ 4)$ là một vectơ chỉ phương của $d$.",
        "Khoảng cách từ $A$ đến $d$ bằng $7$.",
        "Vectơ $(4;\\ 3)$ là một vectơ chỉ phương của $d$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "vi-tri-hai-dt": {
    "prompt": "Cho hai đường thẳng $d_1:\\ x+2y-3=0$ và $d_2:\\ 2x+4y+m=0$ với $m$ là một số thực. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Ta có $1\\cdot4-2\\cdot2=0$ với mọi $m$ nên hai đường không bao giờ cắt nhau tại một điểm duy nhất; chúng song song hoặc trùng. Điểm $(3;\\ 0)$ thuộc $d_1$ và thế vào $d_2$ được $6+m$, nên hai đường trùng nhau khi $m=-6$ và song song phân biệt khi $m\\ne-6$. Vì thế $m=5$ không cho hai đường cắt nhau.",
    "checks": [
      {
        "expr": "1*4-2*2",
        "expect": "0"
      },
      {
        "expr": "3+2*0-3",
        "expect": "0"
      },
      {
        "expr": "2*3+4*0+(-6)",
        "expect": "0"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Với $m=-6$, hai đường thẳng trùng nhau.",
        "Với $m=5$, hai đường thẳng cắt nhau.",
        "Với mọi $m$, hai đường thẳng không cắt nhau tại một điểm duy nhất.",
        "Với $m=-6$, hai đường thẳng song song và phân biệt."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "goc-hai-dt": {
    "prompt": "Cho hai đường thẳng $\\Delta_1:\\ x+\\sqrt{3}y-2=0$ và $\\Delta_2:\\ x-2=0$. Gọi $\\varphi$ là góc giữa hai đường thẳng. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Hai vectơ pháp tuyến là $(1;\\ \\sqrt3)$ và $(1;\\ 0)$ nên $\\cos\\varphi=\\frac{|1|}{2\\cdot1}=\\frac12$, suy ra $\\varphi=60^\\circ$. Góc $30^\\circ$ là kết quả sai do nhầm với góc phụ. Góc giữa hai đường thẳng luôn thuộc đoạn từ $0^\\circ$ đến $90^\\circ$ nên không thể bằng $120^\\circ$.",
    "checks": [
      {
        "expr": "1/(sqrt(1+3)*1)",
        "expect": "1/2"
      },
      {
        "expr": "acos(Rational(1,2))",
        "expect": "pi/3"
      },
      {
        "expr": "180-60",
        "expect": "120"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Góc $\\varphi$ bằng $30^\\circ$.",
        "Côsin của góc $\\varphi$ bằng $\\frac12$.",
        "Góc $\\varphi$ giữa hai đường thẳng có thể bằng $120^\\circ$.",
        "Góc $\\varphi$ bằng $60^\\circ$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "kc-hai-song-song": {
    "prompt": "Cho hai đường thẳng $d_1:\\ 3x+4y-5=0$ và $d_2:\\ 3x+4y+10=0$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d đúng.",
    "why": "Hai đường có cùng hệ số $a=3$, $b=4$ nên song song, và khoảng cách giữa chúng là $\\frac{|-5-10|}{\\sqrt{9+16}}=\\frac{15}{5}=3$. Khoảng cách từ $O$ đến $d_1$ là $\\frac{5}{5}=1$. Khoảng cách từ $O$ đến $d_2$ là $\\frac{10}{5}=2$ chứ không phải $10$, vì $10$ chưa chia cho $\\sqrt{a^2+b^2}$.",
    "checks": [
      {
        "expr": "abs(-5-10)/sqrt(3**2+4**2)",
        "expect": "3"
      },
      {
        "expr": "abs(-5)/sqrt(3**2+4**2)",
        "expect": "1"
      },
      {
        "expr": "abs(10)/sqrt(3**2+4**2)",
        "expect": "2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hai đường thẳng $d_1$ và $d_2$ song song với nhau.",
        "Khoảng cách từ gốc tọa độ $O$ đến $d_1$ bằng $1$.",
        "Khoảng cách từ gốc tọa độ $O$ đến $d_2$ bằng $10$.",
        "Khoảng cách giữa $d_1$ và $d_2$ bằng $3$."
      ],
      "truth": [
        true,
        true,
        false,
        true
      ]
    }
  },
  "lap-pt-dt": {
    "prompt": "Cho hai điểm $A(1;\\ 2)$ và $B(3;\\ 6)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Vì $\\overrightarrow{AB}=(2;\\ 4)$ nên đường thẳng $AB$ nhận $(2;\\ -1)$ làm vectơ pháp tuyến và có phương trình $2x-y=0$. Trung điểm của $AB$ là $M(2;\\ 4)$ và đường trung trực nhận $\\overrightarrow{AB}$ làm vectơ pháp tuyến, nên có phương trình $x+2y-10=0$; điểm $B$ cho $3+12-10=5\\ne0$ nên không thuộc đường này. Đường qua $A$ vuông góc với $AB$ là $x+2y-5=0$, khác $2x+y-4=0$.",
    "checks": [
      {
        "expr": "2*1-2",
        "expect": "0"
      },
      {
        "expr": "2*3-6",
        "expect": "0"
      },
      {
        "expr": "2+2*4-10",
        "expect": "0"
      },
      {
        "expr": "3+2*6-10",
        "expect": "5"
      },
      {
        "expr": "1+2*2-5",
        "expect": "0"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Đường trung trực của đoạn $AB$ có phương trình $x+2y-10=0$.",
        "Đường thẳng $AB$ có phương trình $2x-y=0$.",
        "Điểm $B$ thuộc đường trung trực của đoạn $AB$.",
        "Đường thẳng qua $A$ vuông góc với $AB$ có phương trình $2x+y-4=0$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "duong-tron": {
    "prompt": "Cho đường tròn $(C):\\ (x-1)^2+(y+2)^2=9$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Phương trình có dạng $(x-a)^2+(y-b)^2=R^2$ với $a=1$, $b=-2$ và $R^2=9$. Do đó tâm là $I(1;\\ -2)$ chứ không phải $(-1;\\ 2)$, và bán kính là $R=3$ chứ không phải $9$. Điểm $(4;\\ -2)$ cho $(4-1)^2+(-2+2)^2=9$ nên thuộc $(C)$.",
    "checks": [
      {
        "expr": "sqrt(9)",
        "expect": "3"
      },
      {
        "expr": "(4-1)**2+(-2+2)**2",
        "expect": "9"
      },
      {
        "expr": "(1-1)**2+(0+2)**2",
        "expect": "4"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Điểm $(4;\\ -2)$ thuộc đường tròn $(C)$.",
        "Tâm của đường tròn $(C)$ là $I(1;\\ -2)$.",
        "Bán kính của đường tròn $(C)$ bằng $9$.",
        "Tâm của đường tròn $(C)$ là $I(-1;\\ 2)$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "vtt-dt-tron": {
    "prompt": "Cho đường tròn $(C):\\ x^2+y^2=25$ và đường thẳng $d:\\ 3x+4y-10=0$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Tâm $O$ và bán kính $R=5$. Khoảng cách từ $O$ đến $d$ là $h=\\frac{10}{\\sqrt{9+16}}=2$, nhỏ hơn $R$ nên $d$ cắt $(C)$ tại hai điểm phân biệt và không tiếp xúc. Dây cung dài $2\\sqrt{R^2-h^2}=2\\sqrt{21}$, khác $4$ vì $4$ chỉ là $2h$.",
    "checks": [
      {
        "expr": "10/sqrt(3**2+4**2)",
        "expect": "2"
      },
      {
        "expr": "2*sqrt(25-2**2)",
        "expect": "2*sqrt(21)"
      },
      {
        "expr": "2*2",
        "expect": "4"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Đường thẳng $d$ tiếp xúc với đường tròn $(C)$.",
        "Đường thẳng $d$ cắt đường tròn $(C)$ tại hai điểm phân biệt.",
        "Dây cung mà $d$ cắt trên $(C)$ có độ dài bằng $4$.",
        "Khoảng cách từ tâm $O$ đến đường thẳng $d$ bằng $2$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "tiep-tuyen-tron": {
    "prompt": "Cho đường tròn $(C):\\ x^2+y^2=25$ có tâm $O$ và điểm $M(3;\\ 4)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Ta có $3^2+4^2=25$ nên $M$ thuộc $(C)$. Tiếp tuyến tại $M$ nhận $\\overrightarrow{OM}=(3;\\ 4)$ làm vectơ pháp tuyến nên có phương trình $3(x-3)+4(y-4)=0$, tức $3x+4y-25=0$. Đường này không đi qua $O$ vì $3\\cdot0+4\\cdot0-25\\ne0$. Tiếp tuyến vuông góc với $OM$ chứ không song song với $OM$.",
    "checks": [
      {
        "expr": "3**2+4**2",
        "expect": "25"
      },
      {
        "expr": "3*3+4*4-25",
        "expect": "0"
      },
      {
        "expr": "3*0+4*0-25",
        "expect": "-25"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tiếp tuyến của $(C)$ tại $M$ song song với đường thẳng $OM$.",
        "Điểm $M$ thuộc đường tròn $(C)$.",
        "Tiếp tuyến của $(C)$ tại $M$ có phương trình $3x+4y-25=0$.",
        "Tiếp tuyến của $(C)$ tại $M$ đi qua gốc tọa độ $O$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "hai-duong-tron": {
    "prompt": "Cho hai đường tròn $(C_1):\\ x^2+y^2=4$ và $(C_2):\\ (x-5)^2+y^2=9$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Đường tròn $(C_1)$ có tâm $O$ bán kính $2$, đường tròn $(C_2)$ có tâm $I(5;\\ 0)$ bán kính $3$ nên khoảng cách hai tâm là $d=5$. Vì $d=2+3$ nên hai đường tròn tiếp xúc ngoài và có đúng một điểm chung. Muốn ở ngoài nhau phải có $d>R+R'=5$, không thể chỉ so $d$ với từng bán kính.",
    "checks": [
      {
        "expr": "sqrt((5-0)**2+0**2)",
        "expect": "5"
      },
      {
        "expr": "2+3",
        "expect": "5"
      },
      {
        "expr": "abs(2-3)",
        "expect": "1"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Vì khoảng cách hai tâm lớn hơn mỗi bán kính nên hai đường tròn ở ngoài nhau.",
        "Hai đường tròn $(C_1)$ và $(C_2)$ có đúng hai điểm chung.",
        "Khoảng cách giữa hai tâm của $(C_1)$ và $(C_2)$ bằng $5$.",
        "Hai đường tròn $(C_1)$ và $(C_2)$ tiếp xúc ngoài với nhau."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "duong-tron-3-diem": {
    "prompt": "Cho phương trình $x^2+y^2-4x+6y-12=0$ của đường tròn $(C)$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Viết dưới dạng $x^2+y^2-2ax-2by+c=0$ ta có $a=2$, $b=-3$ và $c=-12$, nên tâm là $I(2;\\ -3)$ chứ không phải $(-2;\\ 3)$. Bán kính là $R=\\sqrt{a^2+b^2-c}=\\sqrt{4+9+12}=5$; kết quả $1$ là do nhầm dấu của $c$. Điểm $(2;\\ 2)$ cho $4+4-8+12-12=0$ nên thuộc $(C)$.",
    "checks": [
      {
        "expr": "sqrt(2**2+(-3)**2+12)",
        "expect": "5"
      },
      {
        "expr": "2**2+2**2-4*2+6*2-12",
        "expect": "0"
      },
      {
        "expr": "sqrt(2**2+3**2-12)",
        "expect": "1"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Bán kính của đường tròn $(C)$ bằng $1$.",
        "Điểm $(2;\\ 2)$ thuộc đường tròn $(C)$.",
        "Tâm của đường tròn $(C)$ là $I(2;\\ -3)$.",
        "Tâm của đường tròn $(C)$ là $I(-2;\\ 3)$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "ba-conic": {
    "prompt": "Cho elip $(E):\\ \\frac{x^2}{25}+\\frac{y^2}{16}=1$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d đúng.",
    "why": "Ta có $a^2=25$ và $b^2=16$ nên $c^2=a^2-b^2=9$ và $c=3$. Vì vậy tiêu cự là $2c=6$ và tiêu điểm là $(\\pm3;\\ 0)$ chứ không phải $(\\pm4;\\ 0)$, vì $4$ là giá trị của $b$. Điểm $(0;\\ 4)$ thuộc elip vì $\\frac{16}{16}=1$. Độ dài trục lớn là $2a=10$.",
    "checks": [
      {
        "expr": "sqrt(25-16)",
        "expect": "3"
      },
      {
        "expr": "0**2/25+4**2/16",
        "expect": "1"
      },
      {
        "expr": "4**2/25+0**2/16",
        "expect": "16/25"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Các tiêu điểm của elip là $(\\pm4;\\ 0)$.",
        "Điểm $(0;\\ 4)$ thuộc elip.",
        "Độ dài trục lớn của elip bằng $10$.",
        "Tiêu cự của elip bằng $6$."
      ],
      "truth": [
        false,
        true,
        true,
        true
      ]
    }
  },
  "elip-tieu-diem": {
    "prompt": "Cho elip $(E):\\ \\frac{x^2}{100}+\\frac{y^2}{36}=1$ có hai tiêu điểm $F_1$ và $F_2$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Ta có $a=10$, $b=6$ nên $c=\\sqrt{100-36}=8$. Tiêu cự là $2c=16$; số $8$ chỉ là giá trị của $c$. Tâm sai là $e=\\frac{c}{a}=\\frac{8}{10}=\\frac45$, còn $\\frac43$ là kết quả sai khi lấy $\\frac{c}{b}$. Mọi điểm $M$ của elip có $MF_1+MF_2=2a=20$.",
    "checks": [
      {
        "expr": "2*sqrt(100-36)",
        "expect": "16"
      },
      {
        "expr": "sqrt(100-36)/10",
        "expect": "4/5"
      },
      {
        "expr": "2*10",
        "expect": "20"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Với mọi điểm $M$ thuộc elip, tổng $MF_1+MF_2$ bằng $20$.",
        "Tâm sai của elip bằng $\\frac43$.",
        "Tiêu cự của elip bằng $8$.",
        "Tiêu cự của elip bằng $16$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "hypebol-tieu-diem": {
    "prompt": "Hà viết: \"Hypebol $\\frac{x^2}{9}-\\frac{y^2}{16}=1$ có $c^2=a^2-b^2=9-16=-7<0$ nên không có tiêu điểm\". Câu nào chỉ ra đúng lỗi sai của Hà?",
    "answer": "Với hypebol phải dùng $c^2=a^2+b^2=25$; tiêu cự bằng $10$.",
    "why": "Hypebol có $c^2=a^2+b^2=9+16=25$ nên $c=5$ và tiêu điểm là $(\\pm5;\\ 0)$, tiêu cự $2c=10$. Công thức $c^2=a^2-b^2$ chỉ dùng cho elip.",
    "checks": [
      {
        "expr": "sqrt(9+16)",
        "expect": "5"
      },
      {
        "expr": "16-9",
        "expect": "7"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Hà phải đổi thành $c^2=b^2-a^2=7$, khi đó $c=\\sqrt7$ và tiêu cự bằng $2\\sqrt7$, nên Hà chỉ sai thứ tự hai số.",
        "Hà dùng nhầm công thức của elip; với hypebol $c^2=a^2+b^2=25$, nên $c=5$.",
        "Hà dùng đúng công thức, hypebol này có $b>a$ nên thật sự không có tiêu điểm trên trục hoành."
      ],
      "correct": 1
    }
  },
  "parabol-chuan": {
    "prompt": "Cho parabol $(P):\\ y^2=12x$ có tiêu điểm $F$ và đường chuẩn $\\Delta$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Từ $2p=12$ ta có $p=6$, nên tiêu điểm là $F\\left(\\frac p2;\\ 0\\right)=(3;\\ 0)$ chứ không phải $(6;\\ 0)$, và đường chuẩn là $x=-\\frac p2=-3$ chứ không phải $x=3$. Điểm $M$ thuộc $(P)$ có hoành độ $5$ thì $MF=x_M+\\frac p2=5+3=8$.",
    "checks": [
      {
        "expr": "12/2",
        "expect": "6"
      },
      {
        "expr": "6/2",
        "expect": "3"
      },
      {
        "expr": "5+6/2",
        "expect": "8"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tiêu điểm của $(P)$ là điểm $F(6;\\ 0)$.",
        "Điểm $M$ thuộc $(P)$ có hoành độ $5$ thì $MF=8$.",
        "Tiêu điểm của $(P)$ là điểm $F(3;\\ 0)$.",
        "Đường chuẩn của $(P)$ là đường thẳng $x=3$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "lap-pt-conic": {
    "prompt": "Cho elip $(E)$ có độ dài trục lớn bằng $12$ và tiêu cự bằng $8$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Độ dài trục lớn $2a=12$ nên $a=6$, và tiêu cự $2c=8$ nên $c=4$ chứ không phải $8$. Khi đó $b^2=a^2-c^2=36-16=20$ và phương trình chính tắc là $\\frac{x^2}{36}+\\frac{y^2}{20}=1$. Phương trình $\\frac{x^2}{12}+\\frac{y^2}{8}=1$ sai vì lấy nhầm $a^2=12$ và $b^2=8$ thay cho các nửa số đo.",
    "checks": [
      {
        "expr": "12/2",
        "expect": "6"
      },
      {
        "expr": "8/2",
        "expect": "4"
      },
      {
        "expr": "6**2-4**2",
        "expect": "20"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Elip có $a=6$.",
        "Phương trình chính tắc của elip là $\\frac{x^2}{12}+\\frac{y^2}{8}=1$.",
        "Phương trình chính tắc của elip là $\\frac{x^2}{36}+\\frac{y^2}{20}=1$.",
        "Elip có $c=8$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "ung-dung-conic": {
    "prompt": "Hà giải: \"Ăng-ten parabol có miệng rộng $12$ m và sâu $3$ m. Chọn đỉnh ở gốc, trục dọc theo $Ox$, parabol $y^2=2px$ đi qua $(3;\\ 6)$ nên $36=6p$ và $p=6$. Tiêu điểm là $F(p;\\ 0)=(6;\\ 0)$, vậy máy thu cách đỉnh $6$ m\". Câu nào chỉ ra đúng lỗi sai và đáp số đúng?",
    "answer": "Hà nhầm tọa độ tiêu điểm; máy thu cách đỉnh $3$ m.",
    "why": "Phương trình đúng là $y^2=12x$ với $p=6$, và tiêu điểm của $y^2=2px$ là $F\\left(\\frac p2;\\ 0\\right)=(3;\\ 0)$. Vì vậy máy thu cách đỉnh $3$ m chứ không phải $6$ m.",
    "checks": [
      {
        "expr": "6**2/(2*3)",
        "expect": "6"
      },
      {
        "expr": "6/2",
        "expect": "3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Hà phải thay điểm $(6;\\ 3)$ vào phương trình, khi đó $p=\\frac34$ và máy thu cách đỉnh $\\frac38$ m.",
        "Hà làm đúng, vì tiêu điểm của parabol $y^2=2px$ là $F(p;\\ 0)$ nên máy thu cách đỉnh $6$ m.",
        "Tiêu điểm là $F\\left(\\frac p2;\\ 0\\right)=(3;\\ 0)$, nên máy thu cách đỉnh $3$ m."
      ],
      "correct": 2
    }
  },
  "quy-tac": {
    "prompt": "Từ bốn chữ số $1;\\ 2;\\ 3;\\ 4$ lập các số tự nhiên có hai chữ số khác nhau. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Chữ số hàng chục có $4$ cách chọn và chữ số hàng đơn vị có $3$ cách chọn, nên theo quy tắc nhân có $4\\cdot3=12$ số; tổng $4+3=7$ là cộng nhầm hai bước nối tiếp. Số chẵn có chữ số hàng đơn vị là $2$ hoặc $4$ nên có $2$ cách chọn, hàng chục còn $3$ cách, được $2\\cdot3=6$ số. Con số $8$ là do quên điều kiện hai chữ số khác nhau.",
    "checks": [
      {
        "expr": "4*3",
        "expect": "12"
      },
      {
        "expr": "4+3",
        "expect": "7"
      },
      {
        "expr": "2*3",
        "expect": "6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Có tất cả $12$ số như vậy.",
        "Trong các số đó có đúng $8$ số chẵn.",
        "Có tất cả $4+3=7$ số như vậy.",
        "Trong các số đó có đúng $6$ số chẵn."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "hoan-vi": {
    "prompt": "Một nhóm có $5$ bạn. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Xếp $5$ bạn thành một hàng có $5!=120$ cách. Chọn lần lượt một trưởng nhóm rồi một phó nhóm khác người có $5\\cdot4=20$ cách chứ không phải $25$, vì một bạn không giữ hai chức vụ. Nếu hai bạn $A$ và $B$ luôn đứng cạnh nhau, ta coi hai bạn là một khối có $2$ cách đổi chỗ, được $2\\cdot4!=48$ cách. Xếp $3$ trong $5$ bạn vào $3$ chỗ khác nhau có thứ tự nên là $A_5^3=60$ chứ không phải $C_5^3=10$.",
    "checks": [
      {
        "expr": "factorial(5)",
        "expect": "120"
      },
      {
        "expr": "5*4",
        "expect": "20"
      },
      {
        "expr": "2*factorial(4)",
        "expect": "48"
      },
      {
        "expr": "5*4*3",
        "expect": "60"
      },
      {
        "expr": "binomial(5,3)",
        "expect": "10"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Số cách xếp $3$ trong $5$ bạn vào $3$ chỗ khác nhau của một hàng là $C_5^3=10$.",
        "Nếu hai bạn $A$ và $B$ luôn đứng cạnh nhau thì số cách xếp cả $5$ bạn thành một hàng là $2\\cdot4!=48$.",
        "Số cách xếp $5$ bạn thành một hàng là $5!=120$.",
        "Số cách chọn một trưởng nhóm và một phó nhóm khác người là $5\\cdot5=25$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "to-hop-bai": {
    "prompt": "Một tổ có $5$ bạn nam và $3$ bạn nữ. Chọn một nhóm $3$ bạn từ tổ này. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c đúng, ý d sai.",
    "why": "Chọn $3$ bạn bất kỳ có $C_8^3=56$ cách, trong đó nhóm toàn nam có $C_5^3=10$ cách. Nhóm có đúng một bạn nữ có $C_3^1\\cdot C_5^2=3\\cdot10=30$ cách, vì hai bước nối tiếp nên phải nhân chứ không cộng thành $13$. Nhóm có ít nhất một bạn nữ có $56-10=46$ cách, tính bằng phần bù của nhóm toàn nam.",
    "checks": [
      {
        "expr": "binomial(8,3)",
        "expect": "56"
      },
      {
        "expr": "binomial(5,3)",
        "expect": "10"
      },
      {
        "expr": "3*binomial(5,2)",
        "expect": "30"
      },
      {
        "expr": "binomial(8,3)-binomial(5,3)",
        "expect": "46"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Số cách chọn nhóm $3$ bạn toàn nam là $C_5^3=10$.",
        "Số cách chọn $3$ bạn bất kỳ từ tổ là $C_8^3=56$.",
        "Số cách chọn nhóm có ít nhất một bạn nữ là $56-10=46$.",
        "Số cách chọn nhóm có đúng một bạn nữ là $3+10=13$."
      ],
      "truth": [
        true,
        true,
        true,
        false
      ]
    }
  },
  "nhi-thuc": {
    "prompt": "Xét khai triển của $(1+2x)^4$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Số hạng ứng với $k$ có hệ số $C_4^k\\cdot2^k$. Với $k=2$ ta được $6\\cdot4=24$. Với $k=1$ ta được $4\\cdot2=8$ chứ không phải $4$, vì quên nhân $2^k$. Với $k=4$ ta được $1\\cdot16=16$ chứ không phải $8$. Khai triển có các số hạng ứng với $k=0;\\ 1;\\ 2;\\ 3;\\ 4$ nên có $5$ số hạng.",
    "checks": [
      {
        "expr": "binomial(4,2)*2**2",
        "expect": "24"
      },
      {
        "expr": "binomial(4,1)*2",
        "expect": "8"
      },
      {
        "expr": "2**4",
        "expect": "16"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Khai triển có đúng $5$ số hạng.",
        "Hệ số của $x^4$ trong khai triển bằng $8$.",
        "Hệ số của $x^2$ trong khai triển bằng $24$.",
        "Hệ số của $x$ trong khai triển bằng $4$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "sai-so": {
    "prompt": "Số đúng là $\\bar a=5{,}2$ và số gần đúng là $a=5$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Sai số tuyệt đối là $\\Delta_a=|5-5{,}2|=0{,}2$, là một số chứ không phải phần trăm. Sai số tương đối là sai số tuyệt đối chia cho trị tuyệt đối của số gần đúng: $\\frac{0{,}2}{5}=0{,}04=4\\%$. Phép chia $\\frac{0{,}2}{5{,}2}$ dùng nhầm số đúng làm mẫu.",
    "checks": [
      {
        "expr": "Rational(52,10)-5",
        "expect": "1/5"
      },
      {
        "expr": "Rational(1,5)/5",
        "expect": "1/25"
      },
      {
        "expr": "Rational(1,5)/Rational(52,10)",
        "expect": "1/26"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Sai số tương đối của $a$ bằng $\\frac{0{,}2}{5{,}2}$.",
        "Sai số tương đối của $a$ bằng $4\\%$.",
        "Sai số tuyệt đối của $a$ bằng $0{,}2$.",
        "Sai số tuyệt đối của $a$ bằng $4\\%$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "so-gan-dung-quy-tron": {
    "prompt": "Cho số đúng $\\bar a=3\\,678$. Xét tính đúng sai của từng ý về việc quy tròn.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Quy tròn đến hàng chục: chữ số hàng đơn vị là $8\\ge5$ nên được $3680$. Quy tròn đến hàng trăm: phần còn lại là $78\\ge50$ nên được $3700$ chứ không phải $3600$. Quy tròn đến hàng nghìn: phần còn lại là $678\\ge500$ nên được $4000$. Khi quy tròn đến hàng trăm, độ chính xác là một nửa đơn vị hàng, tức $50$ chứ không phải $100$.",
    "checks": [
      {
        "expr": "floor(3678/10+Rational(1,2))*10",
        "expect": "3680"
      },
      {
        "expr": "floor(3678/100+Rational(1,2))*100",
        "expect": "3700"
      },
      {
        "expr": "floor(3678/1000+Rational(1,2))*1000",
        "expect": "4000"
      },
      {
        "expr": "100/2",
        "expect": "50"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Quy tròn $\\bar a$ đến hàng chục được $3680$.",
        "Khi quy tròn đến hàng trăm thì độ chính xác là $100$.",
        "Quy tròn $\\bar a$ đến hàng trăm được $3600$.",
        "Quy tròn $\\bar a$ đến hàng nghìn được $4000$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "trung-vi": {
    "prompt": "Cho mẫu số liệu đã xếp $2;\\ 3;\\ 3;\\ 5;\\ 6;\\ 8;\\ 9;\\ 12$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Mẫu có $8$ giá trị nên trung vị là trung bình của hai số giữa: $\\frac{5+6}{2}=5{,}5$ chứ không phải $5$. Mốt là giá trị xuất hiện nhiều nhất, tức $3$ (xuất hiện hai lần), không phải $6$. Nửa dưới $2;\\ 3;\\ 3;\\ 5$ có $Q_1=3$ và nửa trên $6;\\ 8;\\ 9;\\ 12$ có $Q_3=8{,}5$, nên $\\Delta_Q=8{,}5-3=5{,}5$.",
    "checks": [
      {
        "expr": "(5+6)/2",
        "expect": "11/2"
      },
      {
        "expr": "(3+3)/2",
        "expect": "3"
      },
      {
        "expr": "(8+9)/2-(3+3)/2",
        "expect": "11/2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Khoảng tứ phân vị của mẫu số liệu bằng $5{,}5$.",
        "Trung vị của mẫu số liệu bằng $5{,}5$.",
        "Mốt của mẫu số liệu bằng $6$.",
        "Trung vị của mẫu số liệu bằng $5$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "phuong-sai": {
    "prompt": "Cho mẫu số liệu $2;\\ 4;\\ 6$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Số trung bình là $\\bar x=\\frac{2+4+6}{3}=4$. Phương sai là $\\frac{(2-4)^2+(4-4)^2+(6-4)^2}{3}=\\frac83$; kết quả $4$ là do chia cho $2$ thay vì chia cho $3$. Khoảng biến thiên là $6-2=4$. Độ lệch chuẩn là căn của phương sai, tức $\\sqrt{\\frac83}$, chứ không phải chính phương sai $\\frac83$.",
    "checks": [
      {
        "expr": "(2+4+6)/3",
        "expect": "4"
      },
      {
        "expr": "((2-4)**2+(4-4)**2+(6-4)**2)/3",
        "expect": "8/3"
      },
      {
        "expr": "6-2",
        "expect": "4"
      },
      {
        "expr": "sqrt(Rational(8,3))",
        "expect": "2*sqrt(6)/3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Khoảng biến thiên của mẫu bằng $4$.",
        "Độ lệch chuẩn của mẫu bằng $\\frac83$.",
        "Phương sai của mẫu bằng $4$.",
        "Số trung bình của mẫu bằng $4$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "so-trung-binh": {
    "prompt": "Bảng điểm của một nhóm học sinh: điểm $5$ có $2$ bạn, điểm $7$ có $3$ bạn và điểm $9$ có $5$ bạn. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d đúng.",
    "why": "Cỡ mẫu là $2+3+5=10$. Số trung bình là $\\frac{2\\cdot5+3\\cdot7+5\\cdot9}{10}=\\frac{76}{10}=7{,}6$; kết quả $7$ là do lấy trung bình của ba giá trị mà bỏ qua tần số. Nếu thêm một bạn được $10$ điểm thì tổng là $76+10=86$ và cỡ mẫu là $11$, nên trung bình mới là $\\frac{86}{11}$.",
    "checks": [
      {
        "expr": "2+3+5",
        "expect": "10"
      },
      {
        "expr": "(2*5+3*7+5*9)/10",
        "expect": "38/5"
      },
      {
        "expr": "(5+7+9)/3",
        "expect": "7"
      },
      {
        "expr": "(76+10)/11",
        "expect": "86/11"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Điểm trung bình của nhóm bằng $7{,}6$.",
        "Cỡ mẫu của nhóm bằng $10$.",
        "Điểm trung bình của nhóm bằng $7$.",
        "Nếu thêm một bạn được $10$ điểm thì điểm trung bình mới bằng $\\frac{86}{11}$."
      ],
      "truth": [
        true,
        true,
        false,
        true
      ]
    }
  },
  "so-ngoai-le": {
    "prompt": "Cho mẫu số liệu đã xếp $3;\\ 5;\\ 6;\\ 7;\\ 8;\\ 9;\\ 10;\\ 30$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Nửa dưới $3;\\ 5;\\ 6;\\ 7$ có $Q_1=\\frac{5+6}{2}=5{,}5$ và nửa trên $8;\\ 9;\\ 10;\\ 30$ có $Q_3=\\frac{9+10}{2}=9{,}5$, nên $\\Delta_Q=4$. Cận trên là $Q_3+1{,}5\\Delta_Q=9{,}5+6=15{,}5$; kết quả $11$ là do nhân $1{,}5$ với $1$ thay vì với $\\Delta_Q$. Vì $30>15{,}5$ nên $30$ là giá trị ngoại lệ, còn $10<15{,}5$ nên $10$ không phải.",
    "checks": [
      {
        "expr": "(5+6)/2",
        "expect": "11/2"
      },
      {
        "expr": "(9+10)/2",
        "expect": "19/2"
      },
      {
        "expr": "19/2+Rational(3,2)*4",
        "expect": "31/2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tứ phân vị thứ nhất của mẫu bằng $Q_1=5{,}5$.",
        "Giá trị $10$ là giá trị ngoại lệ của mẫu.",
        "Giá trị $30$ là giá trị ngoại lệ của mẫu.",
        "Cận trên để xét giá trị ngoại lệ bằng $9{,}5+1{,}5=11$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "liet-ke": {
    "prompt": "Gieo hai con xúc xắc cân đối, mỗi con có sáu mặt, nên không gian mẫu có $36$ kết quả đồng khả năng. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c đúng, ý d sai.",
    "why": "Tổng bằng $12$ chỉ có kết quả $(6;\\ 6)$ nên xác suất là $\\frac{1}{36}$. Tổng bằng $7$ có $6$ kết quả $(1;\\ 6)$, $(2;\\ 5)$, $\\ldots$, $(6;\\ 1)$ nên xác suất là $\\frac{6}{36}=\\frac16$ chứ không phải $\\frac1{12}$. Hai mặt giống nhau có $6$ kết quả nên xác suất là $\\frac16$. Tổng không nhỏ hơn $11$ có ba kết quả $(5;\\ 6)$, $(6;\\ 5)$, $(6;\\ 6)$ nên xác suất là $\\frac{3}{36}=\\frac1{12}$.",
    "checks": [
      {
        "expr": "Rational(6,36)",
        "expect": "1/6"
      },
      {
        "expr": "Rational(3,36)",
        "expect": "1/12"
      },
      {
        "expr": "Rational(1,36)",
        "expect": "1/36"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Xác suất để tổng hai mặt bằng $12$ là $\\frac{1}{36}$.",
        "Xác suất để hai mặt giống nhau là $\\frac{1}{6}$.",
        "Xác suất để tổng hai mặt không nhỏ hơn $11$ là $\\frac{1}{12}$.",
        "Xác suất để tổng hai mặt bằng $7$ là $\\frac{1}{12}$."
      ],
      "truth": [
        true,
        true,
        true,
        false
      ]
    }
  },
  "bien-co-doi": {
    "prompt": "Tung ba đồng xu cân đối, nên không gian mẫu có $8$ kết quả đồng khả năng. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Chỉ có một kết quả cả ba đồng đều sấp nên xác suất là $\\frac18$. Biến cố đối của \"có ít nhất một mặt ngửa\" là \"không có mặt ngửa\", tức cả ba đều sấp, chứ không phải \"có ít nhất một mặt sấp\". Do đó xác suất có ít nhất một mặt ngửa là $1-\\frac18=\\frac78$ chứ không phải $1-\\frac12=\\frac12$.",
    "checks": [
      {
        "expr": "Rational(1,2)**3",
        "expect": "1/8"
      },
      {
        "expr": "1-Rational(1,2)**3",
        "expect": "7/8"
      },
      {
        "expr": "1-Rational(1,2)",
        "expect": "1/2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Xác suất để cả ba đồng xu đều sấp là $\\frac{1}{8}$.",
        "Xác suất để có ít nhất một đồng xu ngửa là $1-\\frac12=\\frac12$.",
        "Xác suất để có ít nhất một đồng xu ngửa là $\\frac{7}{8}$.",
        "Biến cố đối của \"có ít nhất một đồng xu ngửa\" là \"có ít nhất một đồng xu sấp\"."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "vdc-xs-10": {
    "prompt": "Hà giải: \"Chọn ngẫu nhiên $2$ học sinh từ $8$ học sinh gồm $5$ nam và $3$ nữ. Để có ít nhất một nữ, chọn $1$ nữ trong $3$ bạn và $1$ bạn trong $5$ nam, nên xác suất bằng $\\frac{C_3^1\\cdot C_5^1}{C_8^2}=\\frac{15}{28}$\". Câu nào chỉ ra đúng lỗi sai của Hà?",
    "answer": "Hà thiếu trường hợp hai bạn nữ; xác suất đúng là $\\frac{9}{14}$.",
    "why": "Ít nhất một nữ gồm đúng một nữ ($15$ cách) và hai nữ ($C_3^2=3$ cách), nên xác suất là $\\frac{15+3}{28}=\\frac{9}{14}$. Cách khác là $1-\\frac{C_5^2}{C_8^2}=1-\\frac{10}{28}=\\frac{9}{14}$.",
    "checks": [
      {
        "expr": "1-Rational(binomial(5,2),binomial(8,2))",
        "expect": "9/14"
      },
      {
        "expr": "binomial(3,2)+3*5",
        "expect": "18"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Hà phải chia cho $8^2=64$ vì mỗi lần chọn có $8$ bạn, nên xác suất đúng là $\\frac{15}{64}$.",
        "Hà thiếu trường hợp hai bạn nữ: xác suất đúng là $\\frac{15+3}{28}=\\frac{9}{14}$.",
        "Hà làm đúng vì \"ít nhất một nữ\" chỉ gồm trường hợp có đúng một nữ, nên đáp số vẫn là $\\frac{15}{28}$."
      ],
      "correct": 1
    }
  },
  "hinh-hop-10": {
    "prompt": "Cho khối hộp chữ nhật có ba kích thước $3$, $4$ và $12$. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Thể tích là tích ba kích thước: $3\\cdot4\\cdot12=144$, chứ không phải tổng $3+4+12=19$. Tổng diện tích ba mặt kề nhau là $12+36+48=96$ nên diện tích toàn phần là $2\\cdot96=192$; số $96$ chưa nhân đôi. Khi lấy đáy có hai cạnh $3$ và $4$, chu vi đáy là $14$ và diện tích xung quanh là $14\\cdot12=168$.",
    "checks": [
      {
        "expr": "3*4*12",
        "expect": "144"
      },
      {
        "expr": "2*(3*4+3*12+4*12)",
        "expect": "192"
      },
      {
        "expr": "2*(3+4)*12",
        "expect": "168"
      },
      {
        "expr": "3*4+3*12+4*12",
        "expect": "96"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Thể tích của khối hộp bằng $144$.",
        "Với đáy có hai cạnh $3$ và $4$ và chiều cao $12$, diện tích xung quanh bằng $168$.",
        "Thể tích của khối hộp bằng $3+4+12=19$.",
        "Diện tích toàn phần của khối hộp bằng $96$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "da-dien-10": {
    "prompt": "Xét hai khối đa diện: khối lăng trụ tam giác và khối tứ diện. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Lăng trụ tam giác có hai đáy là tam giác nên có $3+3=6$ đỉnh, $3+3+3=9$ cạnh và $2+3=5$ mặt, và $6-9+5=2$ đúng như hệ thức Ơ-le; con số $8$ cạnh là sai. Khối tứ diện có $4$ đỉnh, $6$ cạnh và $4$ mặt, nên không phải $4$ cạnh.",
    "checks": [
      {
        "expr": "6-9+5",
        "expect": "2"
      },
      {
        "expr": "3+3",
        "expect": "6"
      },
      {
        "expr": "3+3+3",
        "expect": "9"
      },
      {
        "expr": "4-6+4",
        "expect": "2"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Khối lăng trụ tam giác có $5$ mặt.",
        "Khối lăng trụ tam giác có $6$ đỉnh.",
        "Khối tứ diện có $4$ cạnh.",
        "Khối lăng trụ tam giác có $8$ cạnh."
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
