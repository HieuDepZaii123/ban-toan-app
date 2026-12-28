import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ năm của lớp 5, theo mã bài: tìm lỗi sai hoặc xét đúng sai (chuyển từ #29). */
const fifth: Record<string, GradeDrill> = {
  "nhan-thap-phan": {
    "prompt": "Bạn An tính $0{,}6\\times 0{,}7$ bằng cách làm $6\\times 7=42$ rồi viết ngay kết quả là $4{,}2$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $0{,}42$.",
    "checks": [
      {
        "expr": "Rational(6,10)*Rational(7,10)",
        "expect": "Rational(42,100)"
      }
    ],
    "why": "Hai thừa số có tất cả $2$ chữ số sau dấu phẩy nên tích $42$ phải có $2$ chữ số sau dấu phẩy, tức là $0{,}42$. Bạn An đặt dấu phẩy sai chỗ, còn $0{,}042$ thì có tới ba chữ số thập phân.",
    "ask": {
      "kind": "choice",
      "options": [
        "$4{,}2$",
        "$0{,}42$",
        "$0{,}042$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "lam-tron": {
    "prompt": "Bạn Bình làm tròn $5{,}449$ đến hàng phần mười như sau: chữ số $9$ nên $5{,}449\\approx5{,}45$, rồi $5{,}45\\approx5{,}5$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $5{,}4$.",
    "checks": [
      {
        "expr": "floor(Rational(5449,1000)*10)/10",
        "expect": "Rational(27,5)"
      }
    ],
    "why": "Chỉ cần nhìn chữ số ngay sau hàng phần mười, là chữ số phần trăm $4$. Vì $4<5$ nên giữ nguyên chữ số phần mười và được $5{,}4$. Bạn Bình làm tròn hai lần liên tiếp nên ra $5{,}5$, còn $5{,}45$ là kết quả làm tròn đến hàng phần trăm.",
    "ask": {
      "kind": "choice",
      "options": [
        "$5{,}4$",
        "$5{,}5$",
        "$5{,}45$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "mot-phan-tram": {
    "prompt": "Bạn Hà tính $20\\%$ của $150$ bằng cách làm $150\\times 20=3000$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $30$.",
    "checks": [
      {
        "expr": "150*20/100",
        "expect": "30"
      }
    ],
    "why": "Có $20\\%$ của một số là nhân số đó với $\\frac{20}{100}$, nên $150\\times\\frac{20}{100}=30$. Bạn Hà quên chia cho $100$ nên ra $3000$. Nếu lấy $150:20$ thì ra $7{,}5$, đó là phép chia chứ không phải tìm phần trăm.",
    "ask": {
      "kind": "choice",
      "options": [
        "$7{,}5$",
        "$30$",
        "$3000$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "doi-phan-tram": {
    "prompt": "Bạn Khoa đổi $\\frac{3}{20}$ thành phần trăm: $3:20=0{,}15$ nên bằng $0{,}15\\%$. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $15\\%$.",
    "checks": [
      {
        "expr": "Rational(3,20)*100",
        "expect": "15"
      }
    ],
    "why": "Đổi sang phần trăm thì nhân với $100$: $0{,}15\\times 100=15$, nên $\\frac{3}{20}=15\\%$. Bạn Khoa viết thẳng $0{,}15$ rồi thêm dấu phần trăm mà quên nhân $100$. Nhân nhầm với $1000$ thì ra $150\\%$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$15\\%$",
        "$0{,}15\\%$",
        "$150\\%$"
      ],
      "correct": 0
    },
    "stars": 3
  },
  "tam-giac-thang": {
    "prompt": "Bạn Lan tính diện tích hình thang có hai đáy $6$ và $10$, chiều cao $4$ bằng $(6+10)\\times 4=64$. Kết quả đúng là bao nhiêu?",
    "answer": "Diện tích đúng là $32$.",
    "checks": [
      {
        "expr": "(6+10)*4/2",
        "expect": "32"
      }
    ],
    "why": "Diện tích hình thang bằng tổng hai đáy nhân chiều cao rồi chia $2$: $(6+10)\\times 4:2=32$. Bạn Lan quên chia $2$ nên ra $64$. Nếu chỉ chia đôi một đáy, tức tính $(6+10:2)\\times 4$, thì ra $44$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$64$",
        "$44$",
        "$32$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "hinh-tron-5": {
    "prompt": "Bạn Minh tính diện tích hình tròn bán kính $4$ xentimét (lấy $3{,}14$) bằng $3{,}14\\times 4\\times 2=25{,}12$ xentimét vuông. Kết quả đúng là bao nhiêu?",
    "answer": "Diện tích đúng là $50{,}24$ xentimét vuông.",
    "checks": [
      {
        "expr": "Rational(314,100)*4*4",
        "expect": "Rational(1256,25)"
      }
    ],
    "why": "Diện tích hình tròn là $3{,}14\\times r\\times r=3{,}14\\times 4\\times 4=50{,}24$ xentimét vuông. Bạn Minh nhân $r$ với $2$ thay vì với $r$, nên ra $25{,}12$. Nếu chỉ tính $3{,}14\\times 4$ thì ra $12{,}56$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$25{,}12$",
        "$50{,}24$",
        "$12{,}56$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "hop": {
    "prompt": "Bạn Nam tính thể tích hình hộp chữ nhật dài $6$ xentimét, rộng $4$ xentimét, cao $3$ xentimét bằng $6+4+3=13$ xentimét khối. Kết quả đúng là bao nhiêu?",
    "answer": "Thể tích đúng là $72$ xentimét khối.",
    "checks": [
      {
        "expr": "6*4*3",
        "expect": "72"
      }
    ],
    "why": "Thể tích hình hộp chữ nhật bằng tích ba kích thước: $6\\times 4\\times 3=72$ xentimét khối. Bạn Nam cộng ba kích thước nên ra $13$. Nếu bỏ chiều cao, chỉ tính $6\\times 4$, thì ra $24$ là diện tích đáy chứ không phải thể tích.",
    "ask": {
      "kind": "choice",
      "options": [
        "$13$ xentimét khối.",
        "$24$ xentimét khối.",
        "$72$ xentimét khối."
      ],
      "correct": 2
    },
    "stars": 3
  },
  "lap-phuong": {
    "prompt": "Bạn Phúc tính diện tích toàn phần của hình lập phương cạnh $3$ bằng $3\\times 3\\times 3=27$. Kết quả đúng là bao nhiêu?",
    "answer": "Diện tích toàn phần đúng là $54$.",
    "checks": [
      {
        "expr": "6*3**2",
        "expect": "54"
      }
    ],
    "why": "Diện tích toàn phần bằng sáu lần diện tích một mặt: $6\\times 3\\times 3=54$. Bạn Phúc tính $3\\times 3\\times 3=27$ là thể tích. Nếu chỉ nhân $6\\times 3$ thì ra $18$, quên rằng mỗi mặt có diện tích $3\\times 3$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$27$",
        "$18$",
        "$54$"
      ],
      "correct": 2
    },
    "stars": 3
  },
  "ti-so-5": {
    "prompt": "Bạn Quân giải $3:5=x:20$ như sau: mẫu tăng thêm $20-5=15$ nên tử cũng tăng thêm $15$, được $x=3+15=18$. Giá trị đúng của $x$ là bao nhiêu?",
    "answer": "Giá trị đúng là $x=12$.",
    "checks": [
      {
        "expr": "3*20/5",
        "expect": "12"
      }
    ],
    "why": "Hai tỉ số bằng nhau khi hai số cùng được nhân lên với một số: $5\\times 4=20$ nên $x=3\\times 4=12$. Bạn Quân cộng thêm cùng một số vào hai số hạng, cách đó không giữ nguyên tỉ số. Giá trị $15$ chính là hiệu $20-5$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$18$",
        "$12$",
        "$15$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "ban-do": {
    "prompt": "Bản đồ có tỉ lệ $1:50\\,000$. Bạn Hà đổi đoạn $3$ xentimét trên bản đồ như sau: $3\\times 50\\,000=150\\,000$ xentimét, chia $1000$ được $150$ kilômét. Độ dài thực đúng là bao nhiêu?",
    "answer": "Độ dài thực đúng là $1{,}5$ kilômét.",
    "checks": [
      {
        "expr": "3*50000/100000",
        "expect": "Rational(3,2)"
      }
    ],
    "why": "Một kilômét bằng $100\\,000$ xentimét, nên $150\\,000$ xentimét là $150\\,000:100\\,000=1{,}5$ kilômét. Bạn Hà chia cho $1000$ như khi đổi mét ra kilômét nên ra $150$. Chia cho $10\\,000$ thì ra $15$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$150$ kilômét.",
        "$15$ kilômét.",
        "$1{,}5$ kilômét."
      ],
      "correct": 2
    },
    "stars": 3
  },
  "chuyen-dong": {
    "prompt": "Bạn Dũng tính thời gian xe đi $90$ kilômét với vận tốc $45$ kilômét mỗi giờ bằng $90\\times 45=4050$ giờ. Thời gian đúng là bao nhiêu?",
    "answer": "Thời gian đúng là $2$ giờ.",
    "checks": [
      {
        "expr": "90/45",
        "expect": "2"
      }
    ],
    "why": "Thời gian bằng quãng đường chia vận tốc: $90:45=2$ giờ. Bạn Dũng nhân hai số với nhau. Nếu chia ngược, lấy $45:90$, thì ra $0{,}5$ giờ, đó là phần quãng đường đi được trong một giờ chứ không phải thời gian.",
    "ask": {
      "kind": "choice",
      "options": [
        "$2$ giờ.",
        "$0{,}5$ giờ.",
        "$4050$ giờ."
      ],
      "correct": 0
    },
    "stars": 3
  },
  "doi-gio": {
    "prompt": "Bạn Lan đổi $2{,}5$ giờ ra phút như sau: $2$ giờ là $120$ phút, cộng $5$ phút được $125$ phút. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $150$ phút.",
    "checks": [
      {
        "expr": "Rational(5,2)*60",
        "expect": "150"
      }
    ],
    "why": "Phần $0{,}5$ giờ là nửa giờ, tức $30$ phút chứ không phải $5$ phút. Vậy $2{,}5$ giờ là $120+30=150$ phút, hay $2{,}5\\times 60=150$. Bạn Lan đọc $0{,}5$ thành $5$ phút. Nhân $2{,}5$ với $100$ thì ra $250$ là nhầm một giờ với $100$ phút.",
    "ask": {
      "kind": "choice",
      "options": [
        "$125$ phút.",
        "$150$ phút.",
        "$250$ phút."
      ],
      "correct": 1
    },
    "stars": 3
  },
  "khoang-gio": {
    "prompt": "Bạn Minh tính khoảng thời gian từ $8$ giờ $45$ phút đến $10$ giờ $15$ phút như sau: $10-8=2$ giờ, $45-15=30$ phút, nên là $2$ giờ $30$ phút. Kết quả đúng là bao nhiêu?",
    "answer": "Kết quả đúng là $1$ giờ $30$ phút.",
    "checks": [
      {
        "expr": "(10*60+15)-(8*60+45)",
        "expect": "90"
      }
    ],
    "why": "Đổi cả hai mốc ra phút: $10\\times 60+15=615$ và $8\\times 60+45=525$, hiệu là $90$ phút, tức $1$ giờ $30$ phút. Bạn Minh lấy $45-15$, tức trừ số phút của mốc đầu cho số phút của mốc sau, mà không mượn $1$ giờ. Khi mượn $1$ giờ phải đổi thành $60$ phút, nếu đổi thành $100$ phút sẽ ra $1$ giờ $70$ phút.",
    "ask": {
      "kind": "choice",
      "options": [
        "$2$ giờ $30$ phút.",
        "$1$ giờ $70$ phút.",
        "$1$ giờ $30$ phút."
      ],
      "correct": 2
    },
    "stars": 3
  },
  "quat-5": {
    "prompt": "Bạn Phúc nói quạt chiếm $25\\%$ cả hình tròn thì có góc $25^\\circ$ vì $25\\%$ là $25$. Góc quạt đúng là bao nhiêu?",
    "answer": "Góc quạt đúng là $90^\\circ$.",
    "checks": [
      {
        "expr": "360*25/100",
        "expect": "90"
      }
    ],
    "why": "Cả hình tròn là $360^\\circ$ nên $25\\%$ của nó là $360^\\circ\\times\\frac{25}{100}=90^\\circ$. Bạn Phúc lẫn phần trăm với độ. Nếu lấy $25\\%$ của nửa hình tròn, tức $180^\\circ$, thì ra $45^\\circ$.",
    "ask": {
      "kind": "choice",
      "options": [
        "$25^\\circ$",
        "$90^\\circ$",
        "$45^\\circ$"
      ],
      "correct": 1
    },
    "stars": 3
  },
  "doc-quat": {
    "prompt": "Nhóm có $60$ bạn. Bạn Chi tính số bạn ở quạt $90^\\circ$ bằng $60\\times 90:180=30$ bạn. Số bạn đúng là bao nhiêu?",
    "answer": "Số bạn đúng là $15$ bạn.",
    "checks": [
      {
        "expr": "60*90/360",
        "expect": "15"
      }
    ],
    "why": "Cả hình tròn là $360^\\circ$ ứng với cả nhóm, nên quạt $90^\\circ$ có $60\\times 90:360=15$ bạn. Bạn Chi chia cho $180$ là góc của nửa hình tròn. Còn $360:90=4$ chỉ cho biết quạt đó là một phần tư cả hình tròn chứ không phải số bạn.",
    "ask": {
      "kind": "choice",
      "options": [
        "$30$ bạn.",
        "$15$ bạn.",
        "$4$ bạn."
      ],
      "correct": 1
    },
    "stars": 3
  },
  "giam-gia": {
    "prompt": "Áo giá 200 nghìn đồng, giảm 15%. Bạn Minh tính số tiền phải trả bằng $200-15=185$ nghìn đồng. Số tiền phải trả đúng là bao nhiêu?",
    "answer": "Số tiền phải trả đúng là 170 nghìn đồng.",
    "checks": [
      {
        "expr": "200-200*15/100",
        "expect": "170"
      }
    ],
    "why": "Số tiền được giảm là $200\\times\\frac{15}{100}=30$ nghìn đồng, nên phải trả $200-30=170$ nghìn đồng. Bạn Minh trừ thẳng $15$ như thể giảm $15$ nghìn đồng. Còn $30$ nghìn đồng chỉ là số tiền được giảm.",
    "ask": {
      "kind": "choice",
      "options": [
        "185 nghìn đồng.",
        "30 nghìn đồng.",
        "170 nghìn đồng."
      ],
      "correct": 2
    },
    "stars": 3
  },
  "ti-le-chi": {
    "prompt": "Quỹ có 250 nghìn đồng, chi 50 nghìn đồng mua giấy. Bạn Chi tính $250:50=5$ nên nói tiền giấy chiếm 5% quỹ. Tỉ lệ phần trăm đúng là bao nhiêu?",
    "answer": "Tỉ lệ đúng là 20% quỹ.",
    "checks": [
      {
        "expr": "Rational(50,250)*100",
        "expect": "20"
      }
    ],
    "why": "Tiền giấy chiếm $50:250=0{,}2=20\\%$ quỹ. Bạn Chi chia quỹ cho tiền giấy, tức chia ngược số bị chia và số chia, nên ra $5$. Rồi nhân $5$ với $100$ lại ra $500\\%$ là lớn hơn cả quỹ, không thể đúng.",
    "ask": {
      "kind": "choice",
      "options": [
        "$20\\%$",
        "$5\\%$",
        "$500\\%$"
      ],
      "correct": 0
    },
    "stars": 3
  }
};

export default fifth;
