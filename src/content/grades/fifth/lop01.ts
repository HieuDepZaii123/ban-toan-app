import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 1, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "dem-10": {
    "prompt": "Bình đếm các quả táo trên bàn theo thứ tự $1$, $2$, $3$ và cứ thế tới $10$. Xét các ý sau về dãy số đếm của Bình:",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    "why": "Số đứng sau hơn số đứng trước đúng $1$, nên sau $6$ là $7$ và trước $4$ là $3$. Đếm ngược thì mỗi bước bớt $1$, nên sau $5$ là $4$, không phải $6$.",
    "checks": [
      {
        "expr": "6+1",
        "expect": "7"
      },
      {
        "expr": "4-1",
        "expect": "3"
      },
      {
        "expr": "8+1",
        "expect": "9"
      },
      {
        "expr": "5-1",
        "expect": "4"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Đếm $8$ rồi đếm thêm $1$ thì được $9$.",
        "Số đứng ngay trước $4$ là $5$.",
        "Số đứng ngay sau $6$ là $7$.",
        "Đếm ngược từ $5$ thì số tiếp theo là $6$."
      ],
      "truth": [
        true,
        false,
        true,
        false
      ]
    }
  },
  "so-sanh": {
    "prompt": "Lan có $6$ cái kẹo, Hoa có $9$ cái kẹo và Nam có $6$ cái kẹo. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Hoa hơn Lan $9-6=3$ cái. Lan và Nam đều có $6$ cái nên bằng nhau, không ai nhiều hơn. Đầu nhọn của dấu chỉ về số bé, nên $6<9$ mới đúng, còn $6>9$ là viết ngược dấu.",
    "checks": [
      {
        "expr": "9-6",
        "expect": "3"
      },
      {
        "expr": "6-6",
        "expect": "0"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Viết $6>9$ là đúng.",
        "Lan và Nam có số kẹo bằng nhau.",
        "Hoa có nhiều kẹo hơn Lan $3$ cái.",
        "Lan có nhiều kẹo hơn Nam."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "cong-10": {
    "prompt": "Hà có $3$ quả cam, mẹ cho thêm $2$ quả nữa. Xét các ý sau về phép cộng:",
    "answer": "Ý a đúng, ý b sai, ý c sai, ý d đúng.",
    "why": "Gộp $3$ quả và $2$ quả được $3+2=5$ quả. Khi đếm tiếp từ $3$ phải đếm đủ hai bước là $4$ rồi $5$, nên không dừng ở $4$. Phép $4+3$ bằng $7$ chứ không phải $8$, còn $6+4=10$ là đúng.",
    "checks": [
      {
        "expr": "3+2",
        "expect": "5"
      },
      {
        "expr": "4+3",
        "expect": "7"
      },
      {
        "expr": "6+4",
        "expect": "10"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tính $6+4$ được $10$.",
        "Tính $4+3$ được $8$.",
        "Với $3+2$, đếm $3$ rồi đếm tiếp $4$ thì dừng, nên $3+2=4$.",
        "Hà có tất cả $5$ quả cam."
      ],
      "truth": [
        true,
        false,
        false,
        true
      ]
    }
  },
  "tru-10": {
    "prompt": "Tuấn có $7$ viên bi, cho bạn $3$ viên. Xét các ý sau về phép trừ:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Cho bạn $3$ viên là bớt đi, nên Tuấn còn $7-3=4$ viên, không phải $10$ viên như khi cộng. Kiểm tra bằng $4+3=7$ là đúng. Tính $10-6$ phải được $4$ vì $4+6=10$, nên $6$ là sai.",
    "checks": [
      {
        "expr": "7-3",
        "expect": "4"
      },
      {
        "expr": "4+3",
        "expect": "7"
      },
      {
        "expr": "10-6",
        "expect": "4"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tính $10-6$ được $6$.",
        "Tuấn còn $4$ viên bi.",
        "Từ $7-3=4$ ta kiểm tra được $4+3=7$.",
        "Tuấn còn $10$ viên bi."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "chuc": {
    "prompt": "Mai bó que tính thành từng bó, mỗi bó $10$ que, gọi là một chục. Xét các ý sau về chục và đơn vị:",
    "answer": "Ý a đúng, ý b sai, ý c đúng, ý d đúng.",
    "why": "Số $34$ có chữ số $3$ ở hàng chục và chữ số $4$ ở hàng đơn vị, nên gồm $3$ chục và $4$ đơn vị, tức là $30+4$. Hai chục là $2\\times 10=20$ và $50+7=57$ đúng; chỉ ý đổi chỗ hai chữ số của $34$ là sai.",
    "checks": [
      {
        "expr": "3*10+4",
        "expect": "34"
      },
      {
        "expr": "2*10",
        "expect": "20"
      },
      {
        "expr": "50+7",
        "expect": "57"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Chữ số $3$ trong số $34$ chỉ $3$ chục, tức là $30$.",
        "Số $34$ gồm $4$ chục và $3$ đơn vị.",
        "Hai chục bằng $20$.",
        "Tính $50+7$ được $57$."
      ],
      "truth": [
        true,
        false,
        true,
        true
      ]
    }
  },
  "so-sanh-chuc": {
    "prompt": "Mai so sánh các số có hai chữ số trên những thẻ số: nhìn số chục trước, số chục bằng nhau mới nhìn số lẻ. Xét các ý sau về kết quả so sánh:",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Hai số $46$ và $38$ có số chục khác nhau nên so số chục: $4$ chục nhiều hơn $3$ chục, vậy $46>38$ dù $8$ lớn hơn $6$. Hai số $61$ và $67$ cùng $6$ chục nên so số lẻ, $1<7$. Số $52$ có $5$ chục nên lớn hơn $25$.",
    "checks": [
      {
        "expr": "46-38",
        "expect": "8"
      },
      {
        "expr": "67-61",
        "expect": "6"
      },
      {
        "expr": "52-25",
        "expect": "27"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "$52<25$.",
        "$61<67$.",
        "$38>46$ vì chữ số $8$ lớn hơn chữ số $6$.",
        "$46>38$ vì $4$ chục nhiều hơn $3$ chục."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "cong-khong-nho": {
    "prompt": "Bình tính $42+35$ bằng cách đặt tính thẳng cột: đơn vị dưới đơn vị, chục dưới chục. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Hàng đơn vị cộng $2+5=7$ và hàng chục cộng $4+3=7$ nên $42+35=77$, không phải $12$ ở hàng chục. Với $14+5$ phải đặt $5$ thẳng cột với chữ số $4$ để được $19$; đặt lệch cột sẽ cộng nhầm hàng.",
    "checks": [
      {
        "expr": "2+5",
        "expect": "7"
      },
      {
        "expr": "4+3",
        "expect": "7"
      },
      {
        "expr": "42+35",
        "expect": "77"
      },
      {
        "expr": "14+5",
        "expect": "19"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Khi tính $14+5$, đặt $5$ thẳng cột với chữ số $1$ vẫn ra kết quả đúng.",
        "Kết quả của $42+35$ là $77$.",
        "Hàng đơn vị cộng được $2+5=7$.",
        "Hàng chục cộng được $4+3=12$."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "tru-khong-nho": {
    "prompt": "Nam tính các phép trừ không mượn bằng cách đặt tính thẳng cột rồi trừ hàng đơn vị trước, hàng chục sau. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c sai, ý d đúng.",
    "why": "Với $57-24$ ta có $7-4=3$ ở hàng đơn vị và $5-2=3$ ở hàng chục, nên kết quả là $33$. Phép $68-35$ phải trừ cả hàng đơn vị $8-5=3$ nên bằng $33$, không phải $30$. Còn $90-40=50$ là đúng.",
    "checks": [
      {
        "expr": "7-4",
        "expect": "3"
      },
      {
        "expr": "50-20",
        "expect": "30"
      },
      {
        "expr": "68-35",
        "expect": "33"
      },
      {
        "expr": "90-40",
        "expect": "50"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tính $68-35$ được $30$.",
        "Tính $90-40$ được $50$.",
        "Với $57-24$, hàng chục trừ được $5-2=7$.",
        "Với $57-24$, hàng đơn vị trừ được $7-4=3$."
      ],
      "truth": [
        false,
        true,
        false,
        true
      ]
    }
  },
  "hinh-quen": {
    "prompt": "Bình vẽ các hình: một hình tam giác, một hình vuông và một hình tròn. Xét các ý sau về các hình đó:",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Hình vuông có $4$ cạnh bằng nhau và hình tam giác có $3$ cạnh, nên hai hình có $3+4=7$ cạnh chứ không phải $8$. Xoay hình đi thì số cạnh không đổi nên tên hình không đổi. Hình tròn chỉ có đường cong, không có cạnh thẳng.",
    "checks": [
      {
        "expr": "3+4",
        "expect": "7"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Hình tròn không có cạnh thẳng nào.",
        "Hình vuông có $4$ cạnh dài bằng nhau.",
        "Xoay hình tam giác ngược lại thì nó không còn là hình tam giác.",
        "Một hình tam giác và một hình vuông có tất cả $8$ cạnh."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "do-cm": {
    "prompt": "Hà đặt đầu bút chì thẳng với vạch $0$ của thước và đọc được vạch $12$ ở đầu kia. Cục tẩy dài $3$ cm. Xét các ý sau:",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Đầu bút ở vạch $0$ và đầu kia ở vạch $12$ nên bút dài $12$ cm, hơn cục tẩy $12-3=9$ cm, không phải $12+3=15$ cm. Nếu đầu bút ở vạch $1$ thì bút chỉ dài $12-1=11$ cm.",
    "checks": [
      {
        "expr": "12-3",
        "expect": "9"
      },
      {
        "expr": "12+3",
        "expect": "15"
      },
      {
        "expr": "12-1",
        "expect": "11"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Bút chì dài $12$ cm.",
        "Bút chì dài hơn cục tẩy $9$ cm.",
        "Bút chì dài hơn cục tẩy $15$ cm.",
        "Nếu đặt đầu bút ở vạch $1$ mà vẫn đọc vạch $12$ ở đầu kia thì bút dài $12$ cm."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "xem-gio": {
    "prompt": "Nam đến trường lúc $7$ giờ đúng và về lúc $11$ giờ đúng. Kim ngắn chỉ giờ, kim dài chỉ phút. Xét các ý sau:",
    "answer": "Ý a sai, ý b sai, ý c đúng, ý d đúng.",
    "why": "Giờ đúng thì kim dài chỉ số $12$ và kim ngắn chỉ số của giờ, tức là $7$. Nam ở trường từ $7$ giờ đến $11$ giờ, được $11-7=4$ giờ; không cộng hai mốc giờ lại thành $18$.",
    "checks": [
      {
        "expr": "11-7",
        "expect": "4"
      },
      {
        "expr": "11+7",
        "expect": "18"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Lúc $7$ giờ đúng, kim ngắn chỉ số $12$.",
        "Nam ở trường $18$ giờ.",
        "Lúc $7$ giờ đúng, kim dài chỉ số $12$.",
        "Nam ở trường $4$ giờ."
      ],
      "truth": [
        false,
        false,
        true,
        true
      ]
    }
  },
  "xem-lich": {
    "prompt": "Tháng $4$ có $30$ ngày. Hôm nay là ngày $12$ trong tháng, đúng thứ Hai. Thứ Hai tuần trước là ngày $5$. Xét các ý sau:",
    "answer": "Ý a sai, ý b đúng, ý c đúng, ý d sai.",
    "why": "Một tuần có $7$ ngày nên hai tuần có $2\\times 7=14$ ngày. Tháng $4$ còn $30-12=18$ ngày, không phải $30+12=42$ ngày. Từ thứ Hai ngày $5$ đến thứ Bảy là thêm $5$ ngày nên ngày $10$. Có tháng $31$ ngày, nên không phải tháng nào cũng $30$ ngày.",
    "checks": [
      {
        "expr": "2*7",
        "expect": "14"
      },
      {
        "expr": "30-12",
        "expect": "18"
      },
      {
        "expr": "5+5",
        "expect": "10"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Tháng nào cũng có $30$ ngày.",
        "Thứ Bảy cùng tuần với thứ Hai ngày $5$ là ngày $10$.",
        "Hai tuần có $14$ ngày.",
        "Từ hôm nay đến hết tháng $4$ còn $42$ ngày."
      ],
      "truth": [
        false,
        true,
        true,
        false
      ]
    }
  },
  "doi-the": {
    "prompt": "Ở hội chợ, Hà có $9$ thẻ. Một nhãn dán đổi hết $4$ thẻ, một cái kẹp đổi hết $3$ thẻ. Xét các ý sau:",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Đổi nhãn dán hết $4$ thẻ nên còn $9-4=5$ thẻ. Đổi thêm kẹp hết $3$ thẻ nên còn $5-3=2$ thẻ. Hai món hết $4+3=7$ thẻ, không phải $12$ thẻ, và thẻ đã đổi quà thì không dùng lại được.",
    "checks": [
      {
        "expr": "9-4",
        "expect": "5"
      },
      {
        "expr": "9-4-3",
        "expect": "2"
      },
      {
        "expr": "4+3",
        "expect": "7"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "Đổi cả một nhãn dán và một cái kẹp xong, Hà còn $2$ thẻ.",
        "Đổi một nhãn dán xong, Hà còn $5$ thẻ.",
        "Đổi cả hai món hết $12$ thẻ.",
        "Thẻ đã đổi nhãn dán rồi vẫn dùng để đổi thêm quà được."
      ],
      "truth": [
        true,
        true,
        false,
        false
      ]
    }
  },
  "gom-the": {
    "prompt": "Lan góp $2$ thẻ, An góp $4$ thẻ và Bình góp $3$ thẻ để cùng chọn quà. Xét các ý sau:",
    "answer": "Ý a đúng, ý b đúng, ý c sai, ý d sai.",
    "why": "Gộp cả ba bạn được $2+4+3=9$ thẻ. Lan và An góp $2+4=6$ thẻ, không phải $7$ thẻ; An và Bình góp $4+3=7$ thẻ. Khi gộp, mỗi thẻ chỉ đếm đúng một lần.",
    "checks": [
      {
        "expr": "2+4+3",
        "expect": "9"
      },
      {
        "expr": "2+4",
        "expect": "6"
      },
      {
        "expr": "4+3",
        "expect": "7"
      }
    ],
    "stars": 2,
    "ask": {
      "kind": "truefalse",
      "statements": [
        "An và Bình góp được $7$ thẻ.",
        "Cả ba bạn góp được $9$ thẻ.",
        "Khi gộp thẻ, mỗi thẻ được đếm hai lần.",
        "Lan và An góp được $7$ thẻ."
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
