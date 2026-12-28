import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 8, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "binh-phuong-tong": {
    "prompt": "Nam khai triển $(x-4)^2=x^2-16$. Chọn kết luận đúng về bài làm của Nam.",
    "answer": "Nam quên số hạng ở giữa, kết quả đúng là $x^2-8x+16$.",
    "why": "Hằng đẳng thức $(a-b)^2=a^2-2ab+b^2$ có số hạng giữa $-2ab=-8x$ và số hạng cuối $+b^2=+16$. Bình phương của một hiệu không bằng hiệu hai bình phương; chính $(x-4)(x+4)$ mới bằng $x^2-16$.",
    "checks": [
      {
        "expr": "expand((x-4)**2)",
        "expect": "x**2-8*x+16"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Nam sai ở dấu, kết quả đúng là $x^2+16$.",
        "Nam quên số hạng ở giữa, kết quả đúng là $x^2-8x+16$.",
        "Nam đúng, vì bình phương một hiệu bằng hiệu hai bình phương."
      ],
      "correct": 1
    }
  },
  "hieu-binh": {
    "prompt": "Hà phân tích $x^3+8=(x+2)(x^2+2x+4)$. Chọn nhận xét đúng.",
    "answer": "Nhân tử thứ hai phải là $x^2-2x+4$, vì $a^3+b^3=(a+b)(a^2-ab+b^2)$.",
    "why": "Với tổng hai lập phương, nhân tử thứ hai có dấu trừ ở giữa: $(x+2)(x^2-2x+4)=x^3+8$. Cách của Hà cho $(x+2)(x^2+2x+4)=x^3+4x^2+8x+8$, không bằng $x^3+8$.",
    "checks": [
      {
        "expr": "expand((x+2)*(x**2-2*x+4))",
        "expect": "x**3+8"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Nhân tử thứ hai phải là $x^2-2x+4$, vì $a^3+b^3=(a+b)(a^2-ab+b^2)$.",
        "Nhân tử thứ nhất phải là $x-2$, còn nhân tử thứ hai giữ nguyên.",
        "Cả hai nhân tử đều đúng, vì $a^3+b^3=(a+b)(a^2+ab+b^2)$ với $a=x$ và $b=2$."
      ],
      "correct": 0
    }
  },
  "phan-tich": {
    "prompt": "Tú phân tích $x^2-5x+6=(x-1)(x-6)$. Chọn nhận xét đúng.",
    "answer": "Phải là $(x-2)(x-3)$, vì tích bằng $6$ và tổng bằng $-5$.",
    "why": "Hai số trong ngoặc phải có tích bằng $6$ và tổng bằng hệ số $-5$, tức là $-2$ và $-3$. Cách của Tú chỉ kiểm tích mà bỏ qua tổng: $(x-1)(x-6)=x^2-7x+6$.",
    "checks": [
      {
        "expr": "expand((x-2)*(x-3))",
        "expect": "x**2-5*x+6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Tú đúng, vì $1\\cdot6=6$.",
        "Phải là $(x+2)(x+3)$, vì hai số có tích $6$ là $2$ và $3$.",
        "Phải là $(x-2)(x-3)$, vì tích bằng $6$ và tổng bằng $-5$."
      ],
      "correct": 2
    }
  },
  "phan-thuc": {
    "prompt": "Mai cộng $\\frac{1}{x}+\\frac{1}{y}=\\frac{2}{x+y}$ với $x\\neq0$ và $y\\neq0$. Chọn nhận xét đúng.",
    "answer": "Phải quy đồng mẫu $xy$: $\\frac{1}{x}+\\frac{1}{y}=\\frac{x+y}{xy}$.",
    "why": "Hai phân thức khác mẫu phải quy đồng trước khi cộng: $\\frac{1}{x}=\\frac{y}{xy}$ và $\\frac{1}{y}=\\frac{x}{xy}$, nên tổng là $\\frac{x+y}{xy}$. Thử $x=2$, $y=3$: $\\frac{1}{2}+\\frac{1}{3}=\\frac{5}{6}$, trong khi công thức của Mai cho $\\frac{2}{5}$.",
    "checks": [
      {
        "expr": "simplify(1/x+1/y-(x+y)/(x*y))",
        "expect": "0"
      },
      {
        "expr": "Rational(1,2)+Rational(1,3)-Rational(2,2+3)",
        "expect": "13/30"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Mai đúng, vì cộng tử với tử và cộng mẫu với mẫu.",
        "Kết quả đúng là $\\frac{1}{xy}$, vì giữ tử bằng $1$ và nhân hai mẫu với nhau.",
        "Phải quy đồng mẫu $xy$: $\\frac{1}{x}+\\frac{1}{y}=\\frac{x+y}{xy}$."
      ],
      "correct": 2
    }
  },
  "pt-bac-nhat": {
    "prompt": "Cường giải $3x-5=x+7$ và viết $2x=2$, suy ra $x=1$. Chọn nhận xét đúng.",
    "answer": "Chuyển $-5$ phải đổi dấu thành $+5$, nên $2x=12$, $x=6$.",
    "why": "Chuyển vế phải đổi dấu: $3x-x=7+5$ nên $2x=12$ và $x=6$. Cường đã lấy $7-5$, tức chuyển $-5$ mà không đổi dấu. Thay $x=1$ vào: vế trái $-2$, vế phải $8$, nên $x=1$ không phải nghiệm.",
    "checks": [
      {
        "expr": "solve(3*x-5-(x+7), x)[0]",
        "expect": "6"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Chuyển $x$ sang vế trái phải đổi dấu thành $+x$, nên $4x=2$.",
        "Cường đúng, vì $x=1$ nghiệm đúng phương trình.",
        "Chuyển $-5$ phải đổi dấu thành $+5$, nên $2x=12$, $x=6$."
      ],
      "correct": 2
    }
  },
  "ham-bac-nhat": {
    "prompt": "Hoa tính hệ số góc của đường thẳng qua $A(1;3)$ và $B(3;7)$ là $\\frac{3-1}{7-3}=\\frac{1}{2}$. Chọn nhận xét đúng.",
    "answer": "Hoa lấy ngược tỉ số; hệ số góc là $\\frac{7-3}{3-1}=2$.",
    "why": "Hệ số góc bằng hiệu tung độ chia hiệu hoành độ: $\\frac{7-3}{3-1}=2$. Hoa lấy ngược tỉ số. Thử lại: đường $y=2x+1$ đi qua $A(1;3)$ và $B(3;7)$.",
    "checks": [
      {
        "expr": "Rational(7-3,3-1)",
        "expect": "2"
      },
      {
        "expr": "2*1+1",
        "expect": "3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Hoa lấy ngược tỉ số; hệ số góc là $\\frac{7-3}{3-1}=2$.",
        "Hoa đúng, vì hệ số góc là hiệu hoành độ chia hiệu tung độ.",
        "Hệ số góc phải cộng tọa độ: $\\frac{3+1}{7+3}=\\frac{2}{5}$."
      ],
      "correct": 0
    }
  },
  "ti-so-dong-dang": {
    "prompt": "Hai tam giác đồng dạng với tỉ số đồng dạng $3$. Nam nói chu vi gấp $3$ lần và diện tích gấp $6$ lần. Chọn nhận xét đúng.",
    "answer": "Chu vi gấp $3$ lần là đúng, nhưng diện tích gấp $9$ lần.",
    "why": "Chu vi là tổng độ dài nên nhân với $k=3$. Diện tích có hai chiều nên nhân với $k^2=9$. Ví dụ tam giác $5;\\ 6;\\ 7$ có chu vi $18$, tam giác đồng dạng tỉ số $3$ có chu vi $54$.",
    "checks": [
      {
        "expr": "3**2",
        "expect": "9"
      },
      {
        "expr": "3*(5+6+7)",
        "expect": "54"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Chu vi gấp $3$ lần là đúng, nhưng diện tích gấp $9$ lần.",
        "Chu vi phải gấp $9$ lần và diện tích phải gấp $3$ lần, vì chu vi có hai chiều.",
        "Cả hai đều gấp $6$ lần, vì $3\\cdot2=6$."
      ],
      "correct": 0
    }
  },
  "pitago": {
    "prompt": "Tam giác vuông có cạnh huyền $10$ và một cạnh góc vuông $6$. Minh tính cạnh góc vuông còn lại là $\\sqrt{10^2+6^2}=\\sqrt{136}$. Chọn nhận xét đúng.",
    "answer": "Phải trừ: $\\sqrt{10^2-6^2}=\\sqrt{64}=8$.",
    "why": "Cạnh huyền là cạnh lớn nhất nên $10^2=6^2+b^2$, suy ra $b^2=100-36=64$ và $b=8$. Minh cộng bình phương thay vì trừ. Thử lại với bộ ba $6;\\ 8;\\ 10$: $36+64=100$.",
    "checks": [
      {
        "expr": "sqrt(10**2-6**2)",
        "expect": "8"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Cạnh còn lại bằng $10-6=4$.",
        "Phải trừ: $\\sqrt{10^2-6^2}=\\sqrt{64}=8$.",
        "Minh đúng, vì cạnh còn lại là tổng bình phương hai cạnh kia."
      ],
      "correct": 1
    }
  },
  "binh-hanh": {
    "prompt": "Hình bình hành có hai cạnh kề $5$ và $8$; chiều cao ứng với cạnh $8$ là $3$. Lan tính diện tích $5\\cdot8=40$. Chọn nhận xét đúng.",
    "answer": "Diện tích bằng đáy nhân chiều cao ứng với đáy đó: $8\\cdot3=24$.",
    "why": "Diện tích hình bình hành bằng cạnh đáy nhân chiều cao vuông góc với đáy đó: $8\\cdot3=24$. Tích hai cạnh kề $5\\cdot8$ chỉ đúng khi hai cạnh ấy vuông góc. Hệ số $\\frac{1}{2}$ chỉ dùng cho tam giác.",
    "checks": [
      {
        "expr": "8*3",
        "expect": "24"
      },
      {
        "expr": "Rational(1,2)*8*3",
        "expect": "12"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Lan đúng, vì diện tích bằng tích hai cạnh kề.",
        "Diện tích bằng nửa tích đáy với chiều cao: $\\frac{1}{2}\\cdot8\\cdot3=12$.",
        "Diện tích bằng đáy nhân chiều cao ứng với đáy đó: $8\\cdot3=24$."
      ],
      "correct": 2
    }
  },
  "chop-deu": {
    "prompt": "Hình chóp tứ giác đều có cạnh đáy $6$ và chiều cao $4$. Tú tính thể tích $V=6^2\\cdot4=144$. Chọn nhận xét đúng.",
    "answer": "Phải nhân thêm $\\frac{1}{3}$: $V=\\frac{1}{3}\\cdot36\\cdot4=48$.",
    "why": "Thể tích hình chóp bằng $\\frac{1}{3}$ diện tích đáy nhân chiều cao. Diện tích đáy là $6^2=36$, nên $V=\\frac{1}{3}\\cdot36\\cdot4=48$. Tú đã dùng công thức của hình lăng trụ, vốn lớn gấp ba lần.",
    "checks": [
      {
        "expr": "Rational(1,3)*6**2*4",
        "expect": "48"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Diện tích đáy phải là $6\\cdot4=24$, nên $V=\\frac{1}{3}\\cdot24\\cdot4=32$.",
        "Tú đúng, vì thể tích bằng diện tích đáy nhân chiều cao.",
        "Phải nhân thêm $\\frac{1}{3}$: $V=\\frac{1}{3}\\cdot36\\cdot4=48$."
      ],
      "correct": 2
    }
  },
  "chop-tu-giac-deu": {
    "prompt": "Hình chóp tứ giác đều có cạnh đáy $8$ và trung đoạn $5$. An tính diện tích xung quanh $S_{xq}=8\\cdot5=40$. Chọn nhận xét đúng.",
    "answer": "Phải lấy nửa chu vi đáy: $\\frac{1}{2}\\cdot32\\cdot5=80$.",
    "why": "Mỗi mặt bên là tam giác có đáy $8$ và chiều cao là trung đoạn $5$, nên có diện tích $\\frac{1}{2}\\cdot8\\cdot5=20$. Bốn mặt bên cho $4\\cdot20=80$, tức nửa chu vi đáy nhân trung đoạn. An mới tính diện tích một nửa mặt bên.",
    "checks": [
      {
        "expr": "Rational(1,2)*(4*8)*5",
        "expect": "80"
      },
      {
        "expr": "4*(Rational(1,2)*8*5)",
        "expect": "80"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Phải lấy nửa chu vi đáy: $\\frac{1}{2}\\cdot32\\cdot5=80$.",
        "An đúng, vì diện tích xung quanh bằng cạnh đáy nhân trung đoạn.",
        "Phải lấy chu vi đáy nhân trung đoạn: $32\\cdot5=160$."
      ],
      "correct": 0
    }
  },
  "chi-phi-in": {
    "prompt": "Tổng tiền in là $140$ nghìn đồng, gồm phí thiết kế $20$ nghìn đồng và $3$ nghìn đồng mỗi tờ. Hà gọi $x$ là số tờ và lập phương trình $20\\cdot3x=140$. Chọn nhận xét đúng.",
    "answer": "Phải cộng phí cố định: $20+3x=140$, nên $x=40$.",
    "why": "Tổng tiền bằng phí thiết kế cộng tiền in nên $20+3x=140$, suy ra $3x=120$ và $x=40$ tờ. Hà đã nhân phí cố định với tiền mỗi tờ. Thử lại: $20+3\\cdot40=140$.",
    "checks": [
      {
        "expr": "solve(20+3*x-140, x)[0]",
        "expect": "40"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Phải cộng phí cố định: $20+3x=140$, nên $x=40$.",
        "Hà lập đúng và giải được $x=\\frac{7}{3}$.",
        "Phải lập $3(20+x)=140$ vì mỗi tờ còn chịu phí thiết kế, nên $x=\\frac{80}{3}$."
      ],
      "correct": 0
    }
  },
  "so-sanh-goi": {
    "prompt": "Gói A thu trước $50$ nghìn đồng và $10$ nghìn đồng mỗi giờ; gói B thu trước $20$ nghìn đồng và $15$ nghìn đồng mỗi giờ. Nam lập $50+10x=20+15x$ rồi viết $25x=70$. Chọn nhận xét đúng.",
    "answer": "Phải chuyển vế: $50-20=15x-10x$, nên $x=6$ giờ.",
    "why": "Chuyển vế phải đổi dấu: $50-20=15x-10x$, tức $30=5x$ và $x=6$ giờ. Nam đã cộng các hạng tử thay vì chuyển vế. Thử lại: gói A hết $50+60=110$ và gói B hết $20+90=110$ nghìn đồng.",
    "checks": [
      {
        "expr": "solve(50+10*x-(20+15*x), x)[0]",
        "expect": "6"
      },
      {
        "expr": "50+10*6-(20+15*6)",
        "expect": "0"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "choice",
      "options": [
        "Nam đúng, nên sau $2{,}8$ giờ hai gói bằng nhau.",
        "Phải chuyển vế: $50-20=15x-10x$, nên $x=6$ giờ.",
        "Phải được $5x=-30$, nên $x=-6$ giờ."
      ],
      "correct": 1
    }
  }
};

export default fifth;
