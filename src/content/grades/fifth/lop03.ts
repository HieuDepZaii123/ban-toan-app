import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 3, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "doc-100000": {
    "prompt": "Số lớn chia thành các hàng: chục nghìn, nghìn, trăm, chục, đơn vị. Hàng nào không có thì viết chữ số $0$ để giữ chỗ. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Số gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị là $40\\,000+5\\,000+30+2=45\\,032$, hàng trăm không có nên viết $0$; nếu bỏ chữ số $0$ thì thành $4\\,532$ là số khác. Ba chục nghìn là $30\\,000$. Số $100\\,000$ hơn $99\\,999$ đúng $1$ đơn vị.",
    "checks": [
      {
        "expr": "40000+5000+30+2",
        "expect": "45032"
      },
      {
        "expr": "3*10000",
        "expect": "30000"
      },
      {
        "expr": "100000-99999",
        "expect": "1"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Số $4\\,532$ cũng gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị.",
        "Số gồm $4$ chục nghìn, $5$ nghìn, $3$ chục và $2$ đơn vị là $45\\,032$.",
        "Ba chục nghìn bằng $30\\,000$.",
        "Số $100\\,000$ hơn số $99\\,999$ là $10$ đơn vị."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "lam-tron-3": {
    "prompt": "Làm tròn là tìm số tròn gần nhất: nhìn chữ số ngay bên phải hàng cần làm tròn, từ $5$ trở lên thì làm tròn lên, nhỏ hơn $5$ thì làm tròn xuống. Xét các ý sau:",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Số $46$ có chữ số hàng đơn vị là $6$, từ $5$ trở lên nên làm tròn lên $50$. Số $820$ có chữ số hàng chục là $2$, nhỏ hơn $5$ nên làm tròn xuống $800$, không phải $900$. Số $74$ có chữ số hàng đơn vị là $4$ nên làm tròn xuống $70$. Số $4\\,560$ có chữ số hàng trăm là $5$ nên làm tròn lên $5\\,000$.",
    "checks": [
      {
        "expr": "floor(46/10+1/2)*10",
        "expect": "50"
      },
      {
        "expr": "floor(820/100+1/2)*100",
        "expect": "800"
      },
      {
        "expr": "floor(74/10+1/2)*10",
        "expect": "70"
      },
      {
        "expr": "floor(4560/1000+1/2)*1000",
        "expect": "5000"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Làm tròn $820$ đến hàng trăm được $900$.",
        "Làm tròn $74$ đến hàng chục được $80$.",
        "Làm tròn $4\\,560$ đến hàng nghìn được $5\\,000$.",
        "Làm tròn $46$ đến hàng chục được $50$."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "so-la-ma": {
    "prompt": "Số La Mã: $I$ là $1$, $V$ là $5$, $X$ là $10$. Chữ nhỏ đứng sau chữ lớn thì cộng, chữ nhỏ đứng trước chữ lớn thì trừ. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Chữ $I$ đứng trước $V$ thì trừ: $IV=5-1=4$, không phải $6$. Còn $VI=5+1=6$ vì $I$ đứng sau. Số $XV=10+5=15$, không phải $14$, và $XVIII=10+5+1+1+1=18$ đúng.",
    "checks": [
      {
        "expr": "5-1",
        "expect": "4"
      },
      {
        "expr": "10+5",
        "expect": "15"
      },
      {
        "expr": "5+1",
        "expect": "6"
      },
      {
        "expr": "10+5+1+1+1",
        "expect": "18"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$XV=14$.",
        "$XVIII=18$.",
        "$VI=6$.",
        "$IV=6$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "so-lon-hon": {
    "prompt": "Khi so sánh hai số có hai chữ số, ta so sánh hàng chục trước; nếu bằng nhau thì so tiếp hàng đơn vị. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Số $45$ có $4$ chục, nhiều hơn $3$ chục của $38$, nên $45>38$ dù $8>5$. Hai số $67$ giống hệt nhau nên bằng nhau. Hai số $43$ và $48$ cùng $4$ chục nên so tiếp hàng đơn vị, $3<8$ nên $43<48$.",
    "checks": [
      {
        "expr": "45-38",
        "expect": "7"
      },
      {
        "expr": "48-43",
        "expect": "5"
      },
      {
        "expr": "67-67",
        "expect": "0"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$38>45$ vì chữ số $8$ lớn hơn chữ số $5$.",
        "$67=67$.",
        "$45>38$.",
        "$43>48$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "kien-tra-dang-nhap": {
    "prompt": "Đầu nhọn của dấu so sánh chỉ về số nhỏ hơn. Hai số bằng nhau thì viết dấu bằng. Xét các ý sau:",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Đầu nhọn chỉ về số bé nên $15>9$ đúng và $4=4$ đúng. Số $8$ lớn hơn $2$ nên phải viết $8>2$, không phải $8<2$. Khi đổi chỗ hai số khác nhau phải đổi chiều dấu, nên $3<7$ thành $7>3$ chứ không phải $7<3$.",
    "checks": [
      {
        "expr": "15-9",
        "expect": "6"
      },
      {
        "expr": "8-2",
        "expect": "6"
      },
      {
        "expr": "4-4",
        "expect": "0"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$4=4$.",
        "$15>9$.",
        "Vì $3<7$ nên khi đổi chỗ hai số ta vẫn viết được $7<3$.",
        "$8<2$."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "nhan-hai-chu": {
    "prompt": "Khi nhân số có hai chữ số với số có một chữ số, ta nhân hàng đơn vị trước rồi nhân hàng chục, nhớ cộng số nhớ vào tích hàng chục. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Với $23\\times 4$: hàng đơn vị $3\\times 4=12$ viết $2$ nhớ $1$; hàng chục $2\\times 4=8$ thêm $1$ là $9$; được $92$. Quên số nhớ sẽ ra $82$, sai. Ngoài ra $25\\times 4=100$ chứ không phải $90$, còn $12\\times 3=36$ đúng.",
    "checks": [
      {
        "expr": "23*4",
        "expect": "92"
      },
      {
        "expr": "25*4",
        "expect": "100"
      },
      {
        "expr": "12*3",
        "expect": "36"
      },
      {
        "expr": "2*4+1",
        "expect": "9"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$25\\times 4=90$.",
        "$23\\times 4=92$.",
        "$23\\times 4=82$.",
        "$12\\times 3=36$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "chia-du": {
    "prompt": "Không phải phép chia nào cũng chia hết. Phép chia có dư luôn có số dư nhỏ hơn số chia. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Chia $17$ cho $5$ được $3$ vì $5\\times 3=15$, còn dư $2$ và $2<5$. Với $18:5$ thương phải là $3$ dư $3$, không thể là $2$ dư $8$ vì số dư $8$ lớn hơn số chia. Với $29:6$ thương là $4$ dư $5$, vì $6\\times 5=30$ đã vượt quá $29$.",
    "checks": [
      {
        "expr": "Mod(17,5)",
        "expect": "2"
      },
      {
        "expr": "Mod(18,5)",
        "expect": "3"
      },
      {
        "expr": "floor(29/6)",
        "expect": "4"
      },
      {
        "expr": "Mod(29,6)",
        "expect": "5"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$18:5=2$ dư $8$.",
        "$17:5=3$ dư $2$.",
        "Số dư luôn nhỏ hơn số chia.",
        "$29:6=5$ dư $1$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "phan-nho": {
    "prompt": "Một phần hai, một phần ba, một phần tư là chia một nhóm thành các phần bằng nhau rồi lấy một phần. Xét các ý sau:",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Một phần ba của $12$ là $12:3=4$ và một phần hai của $10$ là $10:2=5$. Một phần tư của $20$ là $20:4=5$, không phải $4$. Hai phần phải bằng nhau thì mỗi phần mới gọi là một phần hai.",
    "checks": [
      {
        "expr": "12/3",
        "expect": "4"
      },
      {
        "expr": "20/4",
        "expect": "5"
      },
      {
        "expr": "10/2",
        "expect": "5"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Một phần tư của $20$ là $4$.",
        "Chia $10$ cái bánh thành hai phần không bằng nhau thì mỗi phần vẫn là một phần hai.",
        "Một phần hai của $10$ là $5$.",
        "Một phần ba của $12$ là $4$."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "phan-lon": {
    "prompt": "Một phần năm là chia làm $5$ phần bằng nhau rồi lấy một phần. Chia càng nhiều phần thì mỗi phần càng nhỏ. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Chia thành $9$ phần thì mỗi phần nhỏ hơn khi chia thành $5$ phần, nên một phần chín bé hơn một phần năm. Một phần tám của $16$ là $16:8=2$, không phải $8$. Còn $24:6=4$ và $21:7=3$ đều đúng.",
    "checks": [
      {
        "expr": "16/8",
        "expect": "2"
      },
      {
        "expr": "24/6",
        "expect": "4"
      },
      {
        "expr": "21/7",
        "expect": "3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Một phần chín của cái bánh lớn hơn một phần năm của chính cái bánh đó vì $9$ lớn hơn $5$.",
        "Một phần bảy của $21$ là $3$.",
        "Một phần tám của $16$ là $8$.",
        "Một phần sáu của $24$ là $4$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "don-vi-do": {
    "prompt": "Mỗi đơn vị đo độ dài gấp $10$ lần đơn vị bé hơn liền sau; $1$ m bằng $100$ cm và $1$ km bằng $1\\,000$ m. Xét các ý sau:",
    "answer": "Ý a đúng, ý b đúng, ý c đúng, ý d sai.",
    "why": "Đổi sang đơn vị nhỏ hơn thì số lớn lên nên phải nhân: $2\\times 100=200$ cm, $3\\times 1\\,000=3\\,000$ m. Đổi $500$ cm ra mét thì chia: $500:100=5$ m. Vì vậy ý chia $2$ cho $100$ khi đổi ra xentimét là sai.",
    "checks": [
      {
        "expr": "2*100",
        "expect": "200"
      },
      {
        "expr": "500/100",
        "expect": "5"
      },
      {
        "expr": "3*1000",
        "expect": "3000"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$3$ km bằng $3\\,000$ m.",
        "$500$ cm bằng $5$ m.",
        "$2$ m bằng $200$ cm.",
        "Đổi $2$ m ra xentimét thì chia $2$ cho $100$."
      ],
      "truth": [
        true,
        true,
        true,
        false
      ]
    }
  },
  "chu-vi-3": {
    "prompt": "Chu vi hình chữ nhật bằng tổng chiều dài và chiều rộng, nhân với $2$. Chu vi hình vuông bằng cạnh nhân với $4$. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Chu vi là độ dài đi hết một vòng nên phải tính hai chiều dài và hai chiều rộng: $(5+3)\\times 2=16$ cm, không phải $5+3=8$ cm. Hình chữ nhật dài $12$ cm, rộng $5$ cm có chu vi $(12+5)\\times 2=34$ cm, không phải $17$ cm. Hình vuông cạnh $4$ cm có chu vi $4\\times 4=16$ cm.",
    "checks": [
      {
        "expr": "(5+3)*2",
        "expect": "16"
      },
      {
        "expr": "(12+5)*2",
        "expect": "34"
      },
      {
        "expr": "4*4",
        "expect": "16"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hình chữ nhật dài $12$ cm và rộng $5$ cm có chu vi $17$ cm.",
        "Hình vuông cạnh $4$ cm có chu vi $16$ cm.",
        "Hình chữ nhật dài $5$ cm và rộng $3$ cm có chu vi $8$ cm.",
        "Hình chữ nhật dài $5$ cm và rộng $3$ cm có chu vi $16$ cm."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "trung-diem": {
    "prompt": "Cho đoạn thẳng $AB$ có trung điểm $M$, biết $AM=9$ cm. Điểm $N$ nằm trên đoạn $MB$ sao cho $MN=4$ cm. Xét các ý sau:",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Trung điểm cách đều hai đầu nên $MB=AM=9$ cm và $AB=9\\times 2=18$ cm, đoạn $MB$ không dài $18$ cm. Vì $N$ nằm trên $MB$ nên $NB=9-4=5$ cm. Một điểm nằm giữa hai đầu mà không cách đều thì không phải trung điểm.",
    "checks": [
      {
        "expr": "9*2",
        "expect": "18"
      },
      {
        "expr": "9-4",
        "expect": "5"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Đoạn $NB$ dài $5$ cm.",
        "Điểm bất kỳ nằm giữa $A$ và $B$ đều là trung điểm của $AB$.",
        "Đoạn $AB$ dài $18$ cm.",
        "Đoạn $MB$ dài $18$ cm."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "hinh-tron-3": {
    "prompt": "Hình tròn có tâm $O$. Bán kính là đoạn từ tâm đến đường tròn. Đường kính là đoạn đi qua tâm, nối hai điểm trên đường tròn. Xét các ý sau:",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Đường kính gấp đôi bán kính: $6\\times 2=12$ cm và bán kính bằng một nửa đường kính: $8:2=4$ cm. Với đường kính $14$ cm thì bán kính là $14:2=7$ cm, không phải $28$ cm. Đoạn không đi qua tâm không phải đường kính.",
    "checks": [
      {
        "expr": "6*2",
        "expect": "12"
      },
      {
        "expr": "14/2",
        "expect": "7"
      },
      {
        "expr": "8/2",
        "expect": "4"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hình tròn có đường kính $8$ cm thì bán kính dài $4$ cm.",
        "Đoạn nối hai điểm trên đường tròn mà không đi qua tâm cũng là đường kính.",
        "Hình tròn có đường kính $14$ cm thì bán kính dài $28$ cm.",
        "Hình tròn có bán kính $6$ cm thì đường kính dài $12$ cm."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "bang-so-lieu": {
    "prompt": "Bảng số liệu ghi số bút cửa hàng bán được: thứ Hai $4$ cái, thứ Ba $7$ cái, thứ Tư $9$ cái. Xét các ý sau:",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Số lớn nhất trong bảng là $9$ của thứ Tư, nên thứ Tư bán nhiều nhất, không phải thứ Ba. Thứ Tư hơn thứ Hai $9-4=5$ cái và cả ba ngày bán $4+7+9=20$ cái. Thứ Ba bán $7$ cái, nhiều hơn thứ Hai bán $4$ cái.",
    "checks": [
      {
        "expr": "9-4",
        "expect": "5"
      },
      {
        "expr": "4+7+9",
        "expect": "20"
      },
      {
        "expr": "7-4",
        "expect": "3"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Cả ba ngày bán được $20$ cái bút.",
        "Thứ Tư bán nhiều hơn thứ Hai $5$ cái.",
        "Thứ Ba bán được ít hơn thứ Hai.",
        "Ngày bán được nhiều bút nhất là thứ Ba."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "chan-chan": {
    "prompt": "Số liệu giả định. Túi có $3$ bi đỏ và $2$ bi xanh, không có bi vàng. Rút ngẫu nhiên một viên bi. Việc chắc chắn là việc lần nào cũng xảy ra, việc không thể là việc không lần nào xảy ra. Xét các ý sau:",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Túi còn cả bi xanh nên rút bi đỏ chưa chắc chắn, chỉ là có thể; nhiều bi đỏ hơn cũng không làm nó chắc chắn. Rút bi xanh cũng có thể xảy ra vì có $2$ viên bi xanh. Túi chỉ có $3+2=5$ viên bi đỏ hoặc xanh nên rút một viên thì chắc chắn là một trong hai màu.",
    "checks": [
      {
        "expr": "3+2",
        "expect": "5"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Rút được bi đỏ hoặc bi xanh là việc chắc chắn.",
        "Rút được bi đỏ là việc chắc chắn vì bi đỏ nhiều hơn.",
        "Rút được bi đỏ là việc có thể xảy ra.",
        "Rút được bi xanh là việc không thể xảy ra."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "so-kha-nang": {
    "prompt": "Số liệu giả định. Túi có $2$ bi đỏ, $6$ bi xanh và $2$ bi vàng. Rút ngẫu nhiên một viên bi. Màu nào có nhiều viên hơn thì dễ được rút hơn. Xét các ý sau:",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Có $6$ bi xanh nhiều hơn $2$ bi đỏ và $2$ bi vàng nên bi xanh dễ được rút nhất. Bi đỏ và bi vàng đều có $2$ viên nên cùng khả năng. Dễ xảy ra hơn không có nghĩa là chắc chắn, vì vẫn còn $2+2=4$ viên không phải bi xanh.",
    "checks": [
      {
        "expr": "6-2",
        "expect": "4"
      },
      {
        "expr": "2*2",
        "expect": "4"
      },
      {
        "expr": "2+6+2",
        "expect": "10"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Rút bi đỏ và rút bi vàng có cùng khả năng.",
        "Bi xanh dễ được rút hơn bi đỏ.",
        "Bi vàng dễ được rút hơn bi xanh.",
        "Vì bi xanh nhiều nhất nên lần rút này chắc chắn được bi xanh."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "dien-tich-3": {
    "prompt": "Diện tích là phần mặt phẳng bên trong hình, đo bằng xentimét vuông; chu vi là độ dài đường viền, đo bằng xentimét. Xét các ý sau:",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Hình chữ nhật có diện tích $8\\times 2=16$ xentimét vuông. Hình vuông cạnh $4$ cm có diện tích $4\\times 4=16$ chứ không phải $8$. Chiều dài là $24:4=6$ cm, không phải $20$ cm. Hình vuông chu vi $20$ cm có cạnh $20:4=5$ cm nên diện tích $5\\times 5=25$ xentimét vuông.",
    "checks": [
      {
        "expr": "8*2",
        "expect": "16"
      },
      {
        "expr": "4*4",
        "expect": "16"
      },
      {
        "expr": "24/4",
        "expect": "6"
      },
      {
        "expr": "(20/4)*(20/4)",
        "expect": "25"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hình vuông cạnh $4$ cm có diện tích $8$ xentimét vuông.",
        "Hình chữ nhật có diện tích $24$ xentimét vuông và chiều rộng $4$ cm thì chiều dài là $20$ cm.",
        "Hình vuông có chu vi $20$ cm thì diện tích là $25$ xentimét vuông.",
        "Hình chữ nhật dài $8$ cm và rộng $2$ cm có diện tích $16$ xentimét vuông."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "tien-thua": {
    "prompt": "Hà đưa $100$ nghìn đồng để mua $3$ quyển vở, mỗi quyển $12$ nghìn đồng, và $2$ cái bút, mỗi cái $7$ nghìn đồng. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Ba quyển vở hết $3\\times 12=36$ nghìn đồng và hai cái bút hết $2\\times 7=14$ nghìn đồng, tổng cộng $50$ nghìn đồng. Tiền trả lại là $100-50=50$ nghìn đồng. Số $64$ là $100-36$, mới trừ tiền vở mà quên tiền bút.",
    "checks": [
      {
        "expr": "3*12",
        "expect": "36"
      },
      {
        "expr": "2*7",
        "expect": "14"
      },
      {
        "expr": "100-(3*12+2*7)",
        "expect": "50"
      },
      {
        "expr": "100-3*12",
        "expect": "64"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hai cái bút hết $9$ nghìn đồng.",
        "Hà được trả lại $50$ nghìn đồng.",
        "Ba quyển vở hết $36$ nghìn đồng.",
        "Hà được trả lại $64$ nghìn đồng."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "chia-deu": {
    "prompt": "Vật liệu làm đồ thủ công hết $84$ nghìn đồng, nhà trường hỗ trợ $24$ nghìn đồng. Phần còn lại $6$ bạn góp đều. Xét các ý sau:",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Phần các bạn góp là $84-24=60$ nghìn đồng, chia đều cho $6$ bạn được $60:6=10$ nghìn đồng mỗi bạn. Số $14$ là $84:6$, quên trừ phần nhà trường hỗ trợ. Nếu có $5$ bạn thì mỗi bạn góp $60:5=12$ nghìn đồng, không phải $11$.",
    "checks": [
      {
        "expr": "84-24",
        "expect": "60"
      },
      {
        "expr": "60/6",
        "expect": "10"
      },
      {
        "expr": "84/6",
        "expect": "14"
      },
      {
        "expr": "60/5",
        "expect": "12"
      }
    ],
    "stars": 3,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Phần các bạn phải góp là $60$ nghìn đồng.",
        "Nếu chỉ có $5$ bạn góp đều phần còn lại thì mỗi bạn góp $11$ nghìn đồng.",
        "Mỗi bạn góp $14$ nghìn đồng.",
        "Mỗi bạn góp $10$ nghìn đồng."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  }
};

export default fifth;
