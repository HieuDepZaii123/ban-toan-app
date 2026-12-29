import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 4, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "doc-trieu": {
    "prompt": "Cho các số có lớp triệu. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "checks": [
      {
        "expr": "3*1000000+40*1000+5",
        "expect": "3040005"
      },
      {
        "expr": "8*1000000+300*1000",
        "expect": "8300000"
      },
      {
        "expr": "9999999+1",
        "expect": "10000000"
      }
    ],
    "why": "Số $3\\,040\\,005$ đọc đúng như ý a. Số $5\\,200\\,000$ có chữ số $5$ ở hàng triệu chứ không phải hàng chục triệu. Tám triệu ba trăm nghìn là $8\\,300\\,000$, còn $8\\,030\\,000$ là tám triệu không trăm ba mươi nghìn. Cộng $1$ vào $9\\,999\\,999$ thì được $10\\,000\\,000$.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Số $3\\,040\\,005$ đọc là ba triệu không trăm bốn mươi nghìn không trăm linh năm.",
        "Chữ số $5$ trong số $5\\,200\\,000$ thuộc hàng chục triệu.",
        "Số tám triệu ba trăm nghìn viết là $8\\,030\\,000$.",
        "Cộng $1$ vào $9\\,999\\,999$ được $10\\,000\\,000$, tức mười triệu."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    },
    "stars": 3
  },
  "so-sanh-trieu": {
    "prompt": "So sánh các số trong phạm vi lớp triệu. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "checks": [
      {
        "expr": "5000000-4999999",
        "expect": "1"
      },
      {
        "expr": "2300000-2030000",
        "expect": "270000"
      },
      {
        "expr": "1200500-1200050",
        "expect": "450"
      },
      {
        "expr": "1000000-999999",
        "expect": "1"
      }
    ],
    "why": "Số $4\\,999\\,999$ kém $5\\,000\\,000$ đúng $1$ đơn vị. Hai số $2\\,300\\,000$ và $2\\,030\\,000$ cùng có $2$ triệu nhưng $300$ nghìn lớn hơn $30$ nghìn, nên số thứ nhất lớn hơn. Số $1\\,200\\,500$ có $500$ ở lớp đơn vị, lớn hơn $50$. Số $999\\,999$ chưa tới lớp triệu nên bé hơn $1\\,000\\,000$, dù có nhiều chữ số $9$.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Số $4\\,999\\,999$ bé hơn số $5\\,000\\,000$.",
        "Trong hai số $2\\,300\\,000$ và $2\\,030\\,000$, số $2\\,030\\,000$ lớn hơn.",
        "Số $1\\,200\\,500$ lớn hơn số $1\\,200\\,050$.",
        "Số $999\\,999$ lớn hơn số $1\\,000\\,000$ vì có nhiều chữ số $9$ hơn."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    },
    "stars": 3
  },
  "phan-bang": {
    "prompt": "Cho các cặp phân số. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "checks": [
      {
        "expr": "Rational(2,3)*12",
        "expect": "8"
      },
      {
        "expr": "Rational(3,5)*15",
        "expect": "9"
      },
      {
        "expr": "Rational(12,18)",
        "expect": "Rational(2,3)"
      },
      {
        "expr": "Rational(5,7)*21",
        "expect": "15"
      }
    ],
    "why": "Nhân tử và mẫu của $\\frac{2}{3}$ với $4$ thì được $\\frac{8}{12}$. Với $\\frac{3}{5}$, mẫu nhân $3$ để được $15$ thì tử cũng phải nhân $3$ thành $9$, không phải $6$. Chia cả tử và mẫu của $\\frac{12}{18}$ cho $6$ được $\\frac{2}{3}$. Mẫu $7$ nhân $3$ thành $21$ nên $x=5\\times 3=15$.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$\\frac{2}{3}=\\frac{8}{12}$.",
        "$\\frac{3}{5}=\\frac{6}{15}$.",
        "Rút gọn $\\frac{12}{18}$ được $\\frac{3}{4}$.",
        "Nếu $\\frac{5}{7}=\\frac{x}{21}$ thì $x=15$."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    },
    "stars": 3
  },
  "so-sanh-phan-4": {
    "prompt": "So sánh và chia các phân số. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "checks": [
      {
        "expr": "Rational(5,7)-Rational(3,7)",
        "expect": "Rational(2,7)"
      },
      {
        "expr": "Rational(1,3)-Rational(1,4)",
        "expect": "Rational(1,12)"
      },
      {
        "expr": "Rational(3,4)/Rational(1,2)",
        "expect": "Rational(3,2)"
      },
      {
        "expr": "Rational(2,3)/Rational(1,6)",
        "expect": "4"
      }
    ],
    "why": "Hai phân số cùng mẫu $7$ thì tử bé hơn là phân số bé hơn, nên $\\frac{3}{7}<\\frac{5}{7}$. Cùng tử $1$ thì mẫu càng lớn phân số càng bé, nên $\\frac{1}{4}<\\frac{1}{3}$. Chia cho $\\frac{1}{2}$ là nhân với $2$ nên $\\frac{3}{4}:\\frac{1}{2}=\\frac{3}{2}$. Số chai là $\\frac{2}{3}:\\frac{1}{6}=4$ chứ không phải $3$.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$\\frac{3}{7}>\\frac{5}{7}$.",
        "$\\frac{1}{4}<\\frac{1}{3}$.",
        "$\\frac{3}{4}:\\frac{1}{2}=\\frac{3}{2}$.",
        "Có $\\frac{2}{3}$ lít nước rót vào các chai, mỗi chai $\\frac{1}{6}$ lít, thì được $3$ chai."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    },
    "stars": 3
  },
  "goc-4": {
    "prompt": "Về các loại góc. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "checks": [
      {
        "expr": "100-90",
        "expect": "10"
      },
      {
        "expr": "180-65",
        "expect": "115"
      },
      {
        "expr": "150-90",
        "expect": "60"
      }
    ],
    "why": "Góc nhọn nhỏ hơn $90^\\circ$ nên góc $100^\\circ$ là góc tù. Góc tù nằm giữa $90^\\circ$ và $180^\\circ$. Hai góc ghép thành góc bẹt có tổng $180^\\circ$, nên góc còn lại là $180^\\circ-65^\\circ=115^\\circ$ chứ không phải $90^\\circ-65^\\circ=25^\\circ$. Góc $150^\\circ$ nằm giữa $90^\\circ$ và $180^\\circ$ nên là góc tù.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Góc $100^\\circ$ là góc nhọn.",
        "Góc lớn hơn $90^\\circ$ và nhỏ hơn $180^\\circ$ là góc tù.",
        "Một góc bẹt được chia thành hai góc, một góc là $65^\\circ$ thì góc còn lại là $25^\\circ$.",
        "Góc $150^\\circ$ là góc tù."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    },
    "stars": 3
  },
  "vuong-song": {
    "prompt": "Về đường thẳng và hình bình hành. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "checks": [
      {
        "expr": "2*(7+4)",
        "expect": "22"
      },
      {
        "expr": "40/2-12",
        "expect": "8"
      }
    ],
    "why": "Hai đường thẳng vuông góc tạo bốn góc vuông. Hai đường thẳng song song không có điểm chung. Chu vi hình bình hành là $2\\times(7+4)=22$ cm. Nửa chu vi là $20$ cm nên cạnh liền kề dài $20-12=8$ cm, không phải $28$ cm.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hai đường thẳng vuông góc cắt nhau tạo thành bốn góc vuông.",
        "Hai đường thẳng song song thì cắt nhau tại một điểm.",
        "Hình bình hành có hai cạnh liền kề dài $7$ cm và $4$ cm thì chu vi bằng $22$ cm.",
        "Hình bình hành có chu vi $40$ cm và một cạnh dài $12$ cm thì cạnh liền kề dài $28$ cm."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    },
    "stars": 3
  },
  "trung-binh-4": {
    "prompt": "Về trung bình cộng. Xét tính đúng sai của từng ý.",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "checks": [
      {
        "expr": "(3+5+7)/3",
        "expect": "5"
      },
      {
        "expr": "(2+10)/2",
        "expect": "6"
      },
      {
        "expr": "8*3",
        "expect": "24"
      },
      {
        "expr": "9*2-5",
        "expect": "13"
      }
    ],
    "why": "Tổng $3+5+7=15$, chia cho $3$ số thì trung bình cộng là $5$, không phải $15$. Trung bình cộng của $2$ và $10$ là $(2+10):2=6$. Tổng ba số bằng $8\\times 3=24$. Hai số có tổng $9\\times 2=18$ nên số kia là $18-5=13$, không phải $4$.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Trung bình cộng của $3;\\ 5;\\ 7$ bằng $15$.",
        "Trung bình cộng của $2$ và $10$ bằng $6$.",
        "Ba số có trung bình cộng bằng $8$ thì tổng ba số đó bằng $24$.",
        "Hai số có trung bình cộng bằng $9$, một số là $5$ thì số kia là $4$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    },
    "stars": 3
  },
  "bieu-do-cot-4": {
    "prompt": "Đọc số liệu từ biểu đồ cột. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "checks": [
      {
        "expr": "9-5",
        "expect": "4"
      },
      {
        "expr": "3+7+2",
        "expect": "12"
      },
      {
        "expr": "15-9",
        "expect": "6"
      },
      {
        "expr": "Max(8,8,3)",
        "expect": "8"
      }
    ],
    "why": "Cột cao nhất $9$ trừ cột thấp nhất $5$ bằng $4$. Tổng $3+7+2=12$ chứ không phải $11$. Hiệu $15-9=6$. Hai cột cùng cao $8$ nên có hai cột cao nhất, không phải một.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Biểu đồ có ba cột cao $5;\\ 9;\\ 6$ đơn vị thì cột cao nhất cao hơn cột thấp nhất $4$ đơn vị.",
        "Ba cột cao $3;\\ 7;\\ 2$ đơn vị có tổng chiều cao bằng $11$ đơn vị.",
        "Cột cao $15$ đơn vị cao hơn cột cao $9$ đơn vị là $6$ đơn vị.",
        "Biểu đồ có ba cột cao $8;\\ 8;\\ 3$ đơn vị thì chỉ có đúng một cột cao nhất."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    },
    "stars": 3
  },
  "chia-quy": {
    "prompt": "Chia quỹ lớp theo phân số. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "checks": [
      {
        "expr": "90/3",
        "expect": "30"
      },
      {
        "expr": "120/4*3",
        "expect": "90"
      },
      {
        "expr": "200/5*2",
        "expect": "80"
      },
      {
        "expr": "180/6*(6-3)",
        "expect": "90"
      }
    ],
    "why": "Mỗi phần là $90:3=30$ nghìn đồng. Với quỹ $120$ nghìn đồng, mỗi phần là $30$ nghìn đồng nên $3$ phần là $90$ nghìn đồng, không phải $40$. Với quỹ $200$ nghìn đồng, mỗi phần là $40$ nên $2$ phần là $80$. Quỹ $180$ nghìn đồng có mỗi phần $30$ nghìn đồng; dùng $3$ phần thì còn $3$ phần, tức $90$ nghìn đồng, không phải $60$.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Quỹ có 90 nghìn đồng chia đều thành 3 phần thì mỗi phần là 30 nghìn đồng.",
        "Quỹ có 120 nghìn đồng chia đều thành 4 phần, dành 3 phần mua sách thì tiền sách là 40 nghìn đồng.",
        "Quỹ có 200 nghìn đồng chia đều thành 5 phần, dành 2 phần mua sách thì tiền sách là 80 nghìn đồng.",
        "Quỹ có 180 nghìn đồng chia đều thành 6 phần, dành 1 phần mua bút và 2 phần mua sách thì còn lại 60 nghìn đồng."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    },
    "stars": 3
  },
  "doanh-thu-quay": {
    "prompt": "Tính doanh thu của quầy sách. Xét tính đúng sai của từng ý.",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "checks": [
      {
        "expr": "12*15",
        "expect": "180"
      },
      {
        "expr": "20*18",
        "expect": "360"
      },
      {
        "expr": "30*20+10*25",
        "expect": "850"
      }
    ],
    "why": "Doanh thu là $12\\times 15=180$ nghìn đồng. Với $20$ cuốn giá $18$ nghìn đồng thì phải nhân: $20\\times 18=360$ nghìn đồng, không phải cộng. Hai loại sách cho $30\\times 20+10\\times 25=600+250=850$ nghìn đồng. Doanh thu là tiền thu được trước khi trừ chi phí, không phải tiền còn lại sau khi trừ vốn.",
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Quầy bán 12 cuốn sách giá 15 nghìn đồng mỗi cuốn thì doanh thu là 180 nghìn đồng.",
        "Quầy bán 20 cuốn sách giá 18 nghìn đồng mỗi cuốn thì doanh thu là 38 nghìn đồng.",
        "Quầy bán 30 cuốn giá 20 nghìn đồng mỗi cuốn và 10 cuốn giá 25 nghìn đồng mỗi cuốn thì doanh thu là 850 nghìn đồng.",
        "Doanh thu là số tiền còn lại sau khi đã trừ tiền vốn."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    },
    "stars": 3
  }
};

export default fifth;
