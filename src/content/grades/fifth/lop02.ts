import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 2, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "cong-nho": {
    "prompt": "Hà tính $27+15$ bằng cách đặt tính thẳng cột: khi hàng đơn vị được từ $10$ trở lên thì viết chữ số đơn vị và nhớ $1$ sang hàng chục. Xét các ý sau:",
    "answer": "Ý a đúng, ý b đúng, ý c đúng, ý d sai.",
    "why": "Hàng đơn vị $7+5=12$ nên viết $2$ nhớ $1$. Hàng chục phải cộng cả số nhớ: $2+1+1=4$, nên $27+15=42$. Nếu quên số nhớ sẽ ra $32$. Phép $36+8=44$ cũng đúng.",
    "checks": [
      {
        "expr": "7+5",
        "expect": "12"
      },
      {
        "expr": "2+1+1",
        "expect": "4"
      },
      {
        "expr": "27+15",
        "expect": "42"
      },
      {
        "expr": "36+8",
        "expect": "44"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Kết quả của $27+15$ là $42$.",
        "Hàng đơn vị: $7+5=12$, viết $2$ nhớ $1$.",
        "Tính $36+8$ được $44$.",
        "Hàng chục chỉ cộng $2+1=3$, không cộng số nhớ."
      ],
      "truth": [
        true,
        true,
        true,
        false
      ]
    }
  },
  "tru-nho": {
    "prompt": "Hà tính $42-15$ bằng cách đặt tính thẳng cột: khi hàng đơn vị không đủ trừ thì mượn $1$ chục, tức là thêm $10$ đơn vị. Xét các ý sau:",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Hàng đơn vị mượn thành $12-5=7$. Chục của $42$ đã cho mượn $1$ nên chỉ còn $3$, và $3-1=2$, được $42-15=27$. Nếu không bớt chục đã mượn sẽ ra kết quả sai. Phép $30-7=23$ là đúng.",
    "checks": [
      {
        "expr": "12-5",
        "expect": "7"
      },
      {
        "expr": "3-1",
        "expect": "2"
      },
      {
        "expr": "42-15",
        "expect": "27"
      },
      {
        "expr": "30-7",
        "expect": "23"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tính $30-7$ được $23$.",
        "Sau khi mượn, hàng chục của $42$ vẫn tính là $4$, nên hàng chục của hiệu là $3$.",
        "Vì $2$ không trừ được $5$, ta mượn $1$ chục và tính $12-5=7$.",
        "Kết quả của $42-15$ là $33$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "bang-nhan": {
    "prompt": "Mỗi bạn có $5$ cái kẹo và có $6$ bạn như thế. Nhân là cộng nhiều lần cùng một số. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d đúng.",
    "why": "Có $6$ bạn, mỗi bạn $5$ cái kẹo nên có $5\\times 6=30$ cái. Phép $5\\times 6$ không phải cộng $5+6=11$ mà là cộng $5$ sáu lần. Lấy $5\\times 5=25$ thêm một lần $5$ cũng được $30$, và $2\\times 6=12$ đúng.",
    "checks": [
      {
        "expr": "5*6",
        "expect": "30"
      },
      {
        "expr": "2*6",
        "expect": "12"
      },
      {
        "expr": "5*5+5",
        "expect": "30"
      },
      {
        "expr": "5+6",
        "expect": "11"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tính $5\\times 6$ được $11$.",
        "Tính $2\\times 6$ được $12$.",
        "Tất cả có $30$ cái kẹo.",
        "Nếu quên $5\\times 6$, lấy $5\\times 5=25$ rồi thêm một lần $5$ thì được $30$."
      ],
      "truth": [
        false,
        true,
        true,
        true
      ]
    }
  },
  "bang-chia": {
    "prompt": "Có $20$ cái kẹo chia đều cho $4$ bạn. Biết phép nhân thì tìm được phép chia. Xét các ý sau:",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Số bị chia là tổng số kẹo nên phép chia đúng là $20:4=5$, không phải $4:20$. Vì $4\\times 5=20$ nên $20:4=5$. Còn $18:2=9$ vì $2\\times 9=18$, nên $8$ là sai.",
    "checks": [
      {
        "expr": "20/4",
        "expect": "5"
      },
      {
        "expr": "4*5",
        "expect": "20"
      },
      {
        "expr": "18/2",
        "expect": "9"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tính $18:2$ được $8$.",
        "Phép tính đúng là $4:20$.",
        "Mỗi bạn được $5$ cái kẹo.",
        "Vì $4\\times 5=20$ nên $20:4=5$."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "tram": {
    "prompt": "Mười chục gộp thành một trăm. Mỗi chữ số của một số đứng ở một hàng và chữ số $0$ dùng để giữ chỗ hàng không có. Xét các ý sau:",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Ba trăm là $3\\times 100=300$ và $400+50=450$ đúng. Số có $3$ trăm và $5$ đơn vị phải viết $0$ ở hàng chục, thành $305$ chứ không phải $35$. Số $460$ gồm $4$ trăm, $6$ chục và $0$ đơn vị.",
    "checks": [
      {
        "expr": "3*100",
        "expect": "300"
      },
      {
        "expr": "300+5",
        "expect": "305"
      },
      {
        "expr": "400+50",
        "expect": "450"
      },
      {
        "expr": "4*100+6*10",
        "expect": "460"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Số $460$ gồm $4$ trăm, $0$ chục và $6$ đơn vị.",
        "Số gồm $3$ trăm và $5$ đơn vị là $35$.",
        "Ba trăm bằng $300$.",
        "Tính $400+50$ được $450$."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "so-sanh-tram": {
    "prompt": "Mai so sánh các số có ba chữ số: nhìn hàng trăm trước, hàng trăm bằng nhau thì so hàng chục, rồi mới đến hàng đơn vị. Xét các ý sau:",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "So hàng trăm trước: $802$ có $8$ trăm nên lớn hơn $280$ có $2$ trăm. Hai số $305$ và $350$ cùng $3$ trăm nên so hàng chục, $0<5$. Số liền sau của $399$ là $400$. Hai số $640$ và $604$ cùng $6$ trăm, mà $4$ chục lớn hơn $0$ chục nên $640>604$.",
    "checks": [
      {
        "expr": "802-280",
        "expect": "522"
      },
      {
        "expr": "350-305",
        "expect": "45"
      },
      {
        "expr": "399+1",
        "expect": "400"
      },
      {
        "expr": "640-604",
        "expect": "36"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$280>802$ vì chữ số $8$ lớn hơn chữ số $2$.",
        "$640<604$.",
        "$305<350$ vì hàng trăm bằng nhau và $0$ chục ít hơn $5$ chục.",
        "Số liền sau của $399$ là $400$."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "gap-khuc": {
    "prompt": "Đường gấp khúc $ABCD$ có ba đoạn thẳng: $AB=6$ cm, $BC=7$ cm và $CD=9$ cm. Xét các ý sau:",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Độ dài đường gấp khúc là tổng ba đoạn: $6+7+9=22$ cm, không chỉ là $6+7=13$ cm. Hai đoạn $BC$ và $CD$ dài $7+9=16$ cm. Muốn cộng $2$ m với $50$ cm phải đổi cùng một đơn vị trước, chẳng hạn $200+50=250$ cm.",
    "checks": [
      {
        "expr": "6+7+9",
        "expect": "22"
      },
      {
        "expr": "6+7",
        "expect": "13"
      },
      {
        "expr": "7+9",
        "expect": "16"
      },
      {
        "expr": "200+50",
        "expect": "250"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Cả đường gấp khúc dài $22$ cm.",
        "Cả đường gấp khúc dài $13$ cm.",
        "Hai đoạn $BC$ và $CD$ dài tổng cộng $16$ cm.",
        "Có thể cộng ngay $2$ m với $50$ cm thành $52$ mà không cần đổi đơn vị."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "met-cm": {
    "prompt": "Một mét bằng $100$ xentimét. Đổi mét ra xentimét thì số lớn lên, đổi xentimét ra mét thì số nhỏ đi. Xét các ý sau:",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Đổi $5$ m ra xentimét: $5\\times 100=500$ cm. Đổi $400$ cm ra mét phải chia: $400:100=4$ m. Dây $2$ m là $200$ cm, bớt $50$ cm còn $150$ cm. Đoạn $1$ m và $20$ cm phải đổi cùng đơn vị: $100+20=120$ cm, không phải $21$.",
    "checks": [
      {
        "expr": "5*100",
        "expect": "500"
      },
      {
        "expr": "400/100",
        "expect": "4"
      },
      {
        "expr": "2*100-50",
        "expect": "150"
      },
      {
        "expr": "100+20",
        "expect": "120"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$5$ m bằng $500$ cm.",
        "Đoạn $1$ m nối với đoạn $20$ cm dài $21$ cm.",
        "Sợi dây dài $2$ m, cắt đi $50$ cm thì còn lại $150$ cm.",
        "Đổi $400$ cm ra mét thì nhân $400$ với $100$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "tiet-kiem": {
    "prompt": "Quyển sách giá $64$ nghìn đồng. Mai đã có $38$ nghìn đồng và mẹ cho thêm $10$ nghìn đồng. Xét các ý sau:",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Sau khi mẹ cho, Mai có $38+10=48$ nghìn đồng. Còn thiếu $64-48=16$ nghìn đồng. Số $26$ là $64-38$, quên tiền mẹ cho; còn $64$ nghìn là toàn bộ giá sách chứ không phải phần còn thiếu.",
    "checks": [
      {
        "expr": "38+10",
        "expect": "48"
      },
      {
        "expr": "64-48",
        "expect": "16"
      },
      {
        "expr": "64-38",
        "expect": "26"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Mai còn cần thêm $26$ nghìn đồng.",
        "Mai còn cần thêm $64$ nghìn đồng.",
        "Mai có tất cả $48$ nghìn đồng.",
        "Mai còn cần thêm $16$ nghìn đồng."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "gio-hang": {
    "prompt": "Mua một hộp bút giá $24$ nghìn đồng, một quyển sổ giá $18$ nghìn đồng và một cục tẩy giá $5$ nghìn đồng. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Hộp bút và quyển sổ hết $24+18=42$ nghìn đồng. Thêm cục tẩy thì cả ba món hết $42+5=47$ nghìn đồng, không dừng ở $42$. Quyển sổ và cục tẩy hết $18+5=23$ nghìn đồng, không phải $13$.",
    "checks": [
      {
        "expr": "24+18",
        "expect": "42"
      },
      {
        "expr": "24+18+5",
        "expect": "47"
      },
      {
        "expr": "18+5",
        "expect": "23"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Quyển sổ và cục tẩy hết $13$ nghìn đồng.",
        "Cả ba món hết $47$ nghìn đồng.",
        "Cả ba món hết $42$ nghìn đồng.",
        "Hộp bút và quyển sổ hết $42$ nghìn đồng."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  }
};

export default fifth;
