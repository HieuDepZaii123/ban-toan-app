import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 6, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "thu-tu-tinh": {
    "prompt": "Bạn An tính $12-3\\cdot 2+8:4$ bằng cách làm từ trái sang phải: $12-3=9$, $9\\cdot 2=18$, $18+8=26$, $26:4=6{,}5$. Bạn khác làm $(12-3)\\cdot 2+8:4=20$. Giá trị đúng của biểu thức là bao nhiêu?",
    "answer": "Giá trị đúng là $8$.",
    "checks": [
      {
        "expr": "12-3*2+8/4",
        "expect": "8"
      }
    ],
    "why": "Nhân và chia làm trước cộng và trừ: $3\\cdot 2=6$ và $8:4=2$, nên $12-6+2=8$. Bạn An làm cả dãy từ trái sang phải mà không ưu tiên nhân, chia. Bạn kia tự thêm dấu ngoặc quanh $12-3$ nên ra $20$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$6{,}5$",
        "$20$",
        "$8$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "luy-thua": {
    "prompt": "Bạn Bình viết $2^3\\cdot 2^2=2^6$ vì $3\\cdot 2=6$. Phép tính đúng là cách nào?",
    "answer": "Phép tính đúng là $2^3\\cdot 2^2=2^5=32$.",
    "checks": [
      {
        "expr": "2**3*2**2",
        "expect": "32"
      }
    ],
    "why": "Nhân hai lũy thừa cùng cơ số thì giữ cơ số và cộng số mũ: $2^{3+2}=2^5=32$. Bạn Bình nhân hai số mũ nên ra $2^6$. Cách làm $4^5$ là nhân cả hai cơ số và cộng số mũ, đều sai.",
    "ask": {
      "kind": "choice",
      "options": [
        "$2^3\\cdot 2^2=2^6=64$",
        "$2^3\\cdot 2^2=2^5=32$",
        "$2^3\\cdot 2^2=4^5=1024$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "ucln": {
    "prompt": "Bạn Chi tìm bội chung nhỏ nhất của $6$ và $9$ bằng cách nhân hai số: $6\\cdot 9=54$. Bội chung nhỏ nhất đúng là bao nhiêu?",
    "answer": "Bội chung nhỏ nhất đúng là $18$.",
    "checks": [
      {
        "expr": "lcm(6,9)",
        "expect": "18"
      }
    ],
    "why": "Các bội của $9$ là $9;\\ 18;\\ 27;\\dots$ và số nhỏ nhất chia hết cho $6$ là $18$. Tích $6\\cdot 9=54$ là một bội chung nhưng không nhỏ nhất, vì hai số có ước chung $3$. Còn $3$ là ước chung lớn nhất chứ không phải bội chung nhỏ nhất.",
    "ask": {
      "kind": "choice",
      "options": [
        "$54$",
        "$3$",
        "$18$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "so-nguyen-to": {
    "prompt": "Bạn Dũng phân tích $84=2\\cdot 3\\cdot 14$ và nói đó là phân tích ra thừa số nguyên tố. Phân tích ra thừa số nguyên tố đúng của $84$ là cách nào?",
    "answer": "Phân tích đúng là $84=2^2\\cdot 3\\cdot 7$.",
    "checks": [
      {
        "expr": "2**2*3*7",
        "expect": "84"
      }
    ],
    "why": "Mọi thừa số trong phân tích phải là số nguyên tố. Số $14=2\\cdot 7$ và $6=2\\cdot 3$ là hợp số nên còn phân tích tiếp được. Phân tích đến cùng thì $84=2\\cdot 2\\cdot 3\\cdot 7=2^2\\cdot 3\\cdot 7$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$84=2\\cdot 6\\cdot 7$",
        "$84=2^2\\cdot 3\\cdot 7$",
        "$84=2\\cdot 3\\cdot 14$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "cong-tru-nguyen": {
    "prompt": "Bạn Hà tính $(-7)-(-4)$ bằng cách bỏ ngoặc: $-7-4=-11$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $-3$.",
    "checks": [
      {
        "expr": "(-7)-(-4)",
        "expect": "-3"
      }
    ],
    "why": "Trừ đi một số âm là cộng với số đối của nó: $(-7)-(-4)=-7+4=-3$. Bạn Hà bỏ ngoặc mà giữ nguyên dấu trừ của $-4$ nên ra $-11$. Nếu đổi dấu cả số bị trừ thì ra $3$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$-3$",
        "$-11$",
        "$3$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "tri-tuyet-doi": {
    "prompt": "Bạn Khoa tính $|-5|+|-3|$ bằng cách cộng hai số âm: $-5+(-3)=-8$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $8$.",
    "checks": [
      {
        "expr": "Abs(-5)+Abs(-3)",
        "expect": "8"
      }
    ],
    "why": "Trị tuyệt đối của một số là khoảng cách đến $0$ nên không âm: $|-5|=5$ và $|-3|=3$, tổng là $8$. Bạn Khoa bỏ qua dấu trị tuyệt đối nên ra $-8$. Nếu lấy $|-5|-|-3|$ thì ra $2$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$-8$",
        "$2$",
        "$8$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "phan-am": {
    "prompt": "Bạn Lan tính $-\\frac{1}{2}+\\left(-\\frac{1}{3}\\right)$ bằng cách cộng tử với tử và mẫu với mẫu: $-\\frac{2}{5}$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $-\\frac{5}{6}$.",
    "checks": [
      {
        "expr": "Rational(-1,2)+Rational(-1,3)",
        "expect": "Rational(-5,6)"
      }
    ],
    "why": "Quy đồng mẫu số rồi cộng: $-\\frac{3}{6}+\\left(-\\frac{2}{6}\\right)=-\\frac{5}{6}$. Bạn Lan cộng cả tử và mẫu nên ra $-\\frac{2}{5}$, có độ lớn nhỏ hơn cả $\\frac{1}{2}$, điều vô lý khi cộng thêm một số âm. Còn $-\\frac{1}{6}$ là kết quả khi nhầm hai số cùng dấu thành khác dấu.",
    "ask": {
      "kind": "choice",
      "options": [
        "$-\\frac{5}{6}$",
        "$-\\frac{2}{5}$",
        "$-\\frac{1}{6}$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "hon-so": {
    "prompt": "Bạn Minh đổi $2\\frac{3}{4}$ thành phân số bằng cách viết liền hai chữ số: $\\frac{23}{4}$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $\\frac{11}{4}$.",
    "checks": [
      {
        "expr": "2+Rational(3,4)",
        "expect": "Rational(11,4)"
      }
    ],
    "why": "Ta có $2\\frac{3}{4}=2+\\frac{3}{4}=\\frac{2\\cdot 4+3}{4}=\\frac{11}{4}$. Bạn Minh viết liền hai chữ số nên ra $\\frac{23}{4}$. Nếu cộng thẳng phần nguyên với tử thì ra $\\frac{5}{4}$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{5}{4}$",
        "$\\frac{23}{4}$",
        "$\\frac{11}{4}$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "thap-phan-am": {
    "prompt": "Bạn Quân tính $-1{,}5+0{,}8$ bằng cách cộng hai trị tuyệt đối rồi đặt dấu trừ: $-2{,}3$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $-0{,}7$.",
    "checks": [
      {
        "expr": "Rational(-3,2)+Rational(4,5)",
        "expect": "Rational(-7,10)"
      }
    ],
    "why": "Hai số khác dấu thì lấy hiệu hai trị tuyệt đối, $1{,}5-0{,}8=0{,}7$, và giữ dấu của số có trị tuyệt đối lớn hơn là dấu trừ, nên kết quả là $-0{,}7$. Bạn Quân cộng hai trị tuyệt đối nên ra $-2{,}3$. Kết quả $0{,}7$ thì sai dấu.",
    "ask": {
      "kind": "choice",
      "options": [
        "$0{,}7$",
        "$-2{,}3$",
        "$-0{,}7$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "uoc-luong": {
    "prompt": "Bạn An ước lượng $48\\cdot 21$ bằng cách làm tròn $48\\approx 50$ và $21\\approx 20$ rồi viết $50\\cdot 20=100$. Ước lượng đúng theo cách làm tròn đó là bao nhiêu?",
    "answer": "Ước lượng đúng là $1000$.",
    "checks": [
      {
        "expr": "50*20",
        "expect": "1000"
      }
    ],
    "why": "Sau khi làm tròn thì tính $50\\cdot 20=1000$, vì $5\\cdot 2=10$ và còn hai chữ số $0$ ở hai thừa số. Bạn An chỉ giữ một chữ số $0$ nên ra $100$. Giữ thừa ba chữ số $0$ thì ra $10000$, lớn gấp mười lần.",
    "ask": {
      "kind": "choice",
      "options": [
        "$1000$",
        "$100$",
        "$10000$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "ti-so-phan-tram": {
    "prompt": "Bạn Bình đổi tỉ số $\\frac{3}{8}$ thành phần trăm: $3:8=0{,}375$ nên bằng $0{,}375\\%$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $37{,}5\\%$.",
    "checks": [
      {
        "expr": "Rational(3,8)*100",
        "expect": "Rational(75,2)"
      }
    ],
    "why": "Đổi sang phần trăm thì nhân với $100$: $0{,}375\\cdot 100=37{,}5$, nên $\\frac{3}{8}=37{,}5\\%$. Bạn Bình quên nhân $100$. Nhân nhầm với $1000$ thì ra $375\\%$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$375\\%$",
        "$0{,}375\\%$",
        "$37{,}5\\%$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "so-sanh-ti-so": {
    "prompt": "Hai bạn so sánh $\\frac{2}{5}$ và $\\frac{3}{8}$: bạn An chọn $\\frac{3}{8}$ vì tử số lớn hơn, bạn Bình chọn $\\frac{3}{8}$ vì mẫu số lớn hơn. Kết luận nào đúng?",
    "answer": "Tỉ số $\\frac{2}{5}$ lớn hơn.",
    "checks": [
      {
        "expr": "Rational(2,5)*100",
        "expect": "40"
      },
      {
        "expr": "Rational(3,8)*100",
        "expect": "Rational(75,2)"
      }
    ],
    "why": "Đổi cả hai ra phần trăm: $\\frac{2}{5}=40\\%$ và $\\frac{3}{8}=37{,}5\\%$, mà $40\\%>37{,}5\\%$ nên $\\frac{2}{5}$ lớn hơn. Chỉ so tử số hay chỉ so mẫu số đều không đủ, vì cả tử và mẫu cùng thay đổi.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{3}{8}$ lớn hơn, vì $3>2$",
        "$\\frac{2}{5}$ lớn hơn, vì $40\\%>37{,}5\\%$",
        "$\\frac{3}{8}$ lớn hơn, vì $8>5$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "so-do-goc": {
    "prompt": "Hai góc kề bù, một góc bằng $70^\\circ$. Bạn Dũng tính góc kia bằng $90^\\circ-70^\\circ=20^\\circ$. Số đo đúng của góc kia là bao nhiêu?",
    "answer": "Số đo đúng là $110^\\circ$.",
    "checks": [
      {
        "expr": "180-70",
        "expect": "110"
      }
    ],
    "why": "Hai góc kề bù có tổng bằng $180^\\circ$ nên góc kia là $180^\\circ-70^\\circ=110^\\circ$. Bạn Dũng lấy tổng là $90^\\circ$ của hai góc phụ nhau. Lấy $360^\\circ-70^\\circ$ thì ra $290^\\circ$, đó là tổng các góc quanh một điểm.",
    "ask": {
      "kind": "choice",
      "options": [
        "$20^\\circ$",
        "$290^\\circ$",
        "$110^\\circ$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "hinh-deu": {
    "prompt": "Bạn Hà đếm trục đối xứng của hình vuông và chỉ kể hai đường chéo. Hình vuông có bao nhiêu trục đối xứng?",
    "answer": "Hình vuông có $4$ trục đối xứng.",
    "checks": [
      {
        "expr": "2*2",
        "expect": "4"
      }
    ],
    "why": "Ngoài hai đường chéo, hình vuông còn có hai đường nối trung điểm các cạnh đối diện, tổng cộng $2+2=4$ trục. Bạn Hà bỏ sót hai đường thẳng sau. Còn $8$ là nhầm khi đếm mỗi đường hai lần.",
    "ask": {
      "kind": "choice",
      "options": [
        "$4$ trục.",
        "$2$ trục.",
        "$8$ trục."
      ],
      "correct": 0
    },
    "stars": 3
  },
  "diem-duong": {
    "prompt": "Có $6$ điểm, không có ba điểm nào thẳng hàng. Bạn Khoa tính số đoạn thẳng nối từng cặp điểm bằng $6\\cdot 5=30$. Số đoạn thẳng đúng là bao nhiêu?",
    "answer": "Có $15$ đoạn thẳng.",
    "checks": [
      {
        "expr": "6*5/2",
        "expect": "15"
      }
    ],
    "why": "Mỗi điểm nối với $5$ điểm còn lại nên có $6\\cdot 5=30$ cách chọn có thứ tự, nhưng đoạn $AB$ và đoạn $BA$ là một, nên số đoạn thẳng là $30:2=15$. Bạn Khoa đếm mỗi đoạn hai lần. Lấy $6\\cdot 6=36$ thì tính cả đoạn nối một điểm với chính nó.",
    "ask": {
      "kind": "choice",
      "options": [
        "$30$ đoạn thẳng.",
        "$15$ đoạn thẳng.",
        "$36$ đoạn thẳng."
      ],
      "correct": 1
    },
    "stars": 3
  },
  "hinh-hop-6": {
    "prompt": "Hình hộp chữ nhật có ba kích thước $6$, $4$ và $3$ xentimét. Bạn Lan tính tổng độ dài $12$ cạnh bằng $6+4+3=13$ xentimét. Kết quả đúng là bao nhiêu?",
    "answer": "Tổng độ dài $12$ cạnh là $52$ xentimét.",
    "checks": [
      {
        "expr": "4*(6+4+3)",
        "expect": "52"
      }
    ],
    "why": "Hình hộp có $4$ cạnh dài $6$, $4$ cạnh dài $4$ và $4$ cạnh dài $3$ xentimét, nên tổng là $4\\cdot(6+4+3)=52$ xentimét. Bạn Lan chỉ cộng ba kích thước, tức mới tính $3$ cạnh. Còn $26=2\\cdot 13$ là mới tính $6$ cạnh.",
    "ask": {
      "kind": "choice",
      "options": [
        "$26$ xentimét.",
        "$13$ xentimét.",
        "$52$ xentimét."
      ],
      "correct": 2
    },
    "stars": 3
  },
  "thu-thap": {
    "prompt": "Số liệu giả định. Khảo sát $24$ bạn: $10$ bạn chọn cam, $6$ bạn chọn táo, còn lại chọn chuối. Bạn Nam tính số bạn chọn chuối bằng $10-6=4$. Số bạn chọn chuối đúng là bao nhiêu?",
    "answer": "Có $8$ bạn chọn chuối.",
    "checks": [
      {
        "expr": "24-10-6",
        "expect": "8"
      }
    ],
    "why": "Tổng các lần đếm bằng cỡ mẫu nên số bạn chọn chuối là $24-10-6=8$. Bạn Nam lấy hiệu của hai nhóm đã biết, không liên quan đến nhóm còn lại. Còn $16$ là tổng $10+6$ của hai nhóm đã biết.",
    "ask": {
      "kind": "choice",
      "options": [
        "$16$ bạn.",
        "$4$ bạn.",
        "$8$ bạn."
      ],
      "correct": 2
    },
    "stars": 3
  },
  "bieu-dien-6": {
    "prompt": "Số liệu giả định. Biểu đồ cột có bốn cột cao $4$, $7$, $7$ và $2$ đơn vị, mỗi đơn vị là một lần. Bạn Phúc nói cỡ mẫu là $7$ vì cột cao nhất cao $7$. Cỡ mẫu đúng là bao nhiêu?",
    "answer": "Cỡ mẫu đúng là $20$.",
    "checks": [
      {
        "expr": "4+7+7+2",
        "expect": "20"
      }
    ],
    "why": "Cỡ mẫu bằng tổng độ cao các cột: $4+7+7+2=20$. Bạn Phúc lấy độ cao của cột cao nhất, chỉ cho biết giá trị gặp nhiều nhất. Còn $13$ là tổng khi bỏ sót một cột cao $7$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$13$",
        "$7$",
        "$20$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "xs-thuc-nghiem": {
    "prompt": "Số liệu giả định. Thử $40$ lần, việc xảy ra $10$ lần. Bạn Quân tính xác suất thực nghiệm bằng $\\frac{40}{10}=4$. Xác suất thực nghiệm đúng là bao nhiêu?",
    "answer": "Xác suất thực nghiệm đúng là $\\frac{1}{4}$.",
    "checks": [
      {
        "expr": "Rational(10,40)",
        "expect": "Rational(1,4)"
      }
    ],
    "why": "Xác suất thực nghiệm bằng số lần xảy ra chia số lần thử: $\\frac{10}{40}=\\frac{1}{4}$. Bạn Quân chia ngược nên ra $4$, một số lớn hơn $1$ thì không thể là xác suất. Còn $\\frac{3}{4}$ là tỉ lệ của những lần việc không xảy ra.",
    "ask": {
      "kind": "choice",
      "options": [
        "$\\frac{3}{4}$",
        "$\\frac{1}{4}$",
        "$4$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "don-gia": {
    "prompt": "Gói A nặng 3 kg giá 60 nghìn đồng, gói B nặng 6 kg giá 90 nghìn đồng, cùng chất lượng. Bạn Dũng chọn gói A vì giá gói nhỏ hơn. Kết luận nào đúng?",
    "answer": "Gói B rẻ hơn mỗi ki-lô-gam.",
    "checks": [
      {
        "expr": "90/6",
        "expect": "15"
      },
      {
        "expr": "60/3",
        "expect": "20"
      }
    ],
    "why": "Phải so giá mỗi ki-lô-gam: gói A là $60:3=20$ nghìn đồng, gói B là $90:6=15$ nghìn đồng, nên gói B rẻ hơn. Bạn Dũng so giá cả gói trong khi hai gói nặng khác nhau. Chia khối lượng cho giá cũng là chia ngược, cho biết lượng hàng mua được trên mỗi nghìn đồng chứ không phải giá mỗi ki-lô-gam.",
    "ask": {
      "kind": "choice",
      "options": [
        "Gói A rẻ hơn, vì giá gói A là 60, nhỏ hơn 90.",
        "Gói A rẻ hơn, vì 3:60 nhỏ hơn 6:90.",
        "Gói B rẻ hơn, vì 90:6 nhỏ hơn 60:3."
      ],
      "correct": 2
    },
    "stars": 3
  },
  "so-du-quy": {
    "prompt": "Trong ngày quỹ thu 50 nghìn đồng và chi 85 nghìn đồng. Bạn Nam tính mức thay đổi bằng $85-50=35$ nên quỹ tăng 35 nghìn đồng. Mức thay đổi có dấu đúng là bao nhiêu?",
    "answer": "Mức thay đổi đúng là -35 nghìn đồng.",
    "checks": [
      {
        "expr": "50+(-85)",
        "expect": "-35"
      }
    ],
    "why": "Thu là số dương, chi là số âm nên mức thay đổi là $50+(-85)=-35$ nghìn đồng, tức quỹ giảm. Bạn Nam tính đúng độ lớn nhưng bỏ mất dấu. Còn $135$ là cộng cả thu lẫn chi như hai khoản thu.",
    "ask": {
      "kind": "choice",
      "options": [
        "-35 nghìn đồng.",
        "35 nghìn đồng.",
        "135 nghìn đồng."
      ],
      "correct": 0
    },
    "stars": 3
  }
};

export default fifth;
