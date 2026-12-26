import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 5, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "nhan-thap-phan": {
    prompt:
      "Một mảnh vườn hình chữ nhật dài $12{,}5$ m, rộng $3{,}2$ m. Diện tích mảnh vườn bằng bao nhiêu mét vuông?",
    answer: "Diện tích bằng $40$ mét vuông.",
    checks: [
      {
        expr: "Rational(125,10)*Rational(32,10)",
        expect: "40",
      },
    ],
    why: "Nhân $125\\times 32=4\\,000$. Hai thừa số có tất cả hai chữ số sau dấu phẩy, nên tích là $40{,}00=40$.",
  },
  "lam-tron": {
    prompt: "Làm tròn $12{,}496$ đến hàng phần trăm.",
    answer: "Kết quả là $12{,}50$.",
    checks: [
      {
        expr: "floor(Rational(12496,1000)*100+Rational(1,2))/100",
        expect: "25/2",
      },
    ],
    why: "Chữ số hàng phần nghìn là $6$, từ $5$ trở lên nên tăng chữ số hàng phần trăm $9$ thêm $1$, được $12{,}50$.",
  },
  "mot-phan-tram": {
    prompt:
      "Một cửa hàng có $240$ kg gạo, buổi sáng bán $35\\%$ số gạo đó. Cửa hàng còn lại bao nhiêu kilôgam gạo?",
    answer: "Còn lại $156$ kg gạo.",
    checks: [
      {
        expr: "240-240*Rational(35,100)",
        expect: "156",
      },
    ],
    why: "Số gạo đã bán là $240\\times 0{,}35=84$ kg, nên còn lại $240-84=156$ kg.",
  },
  "doi-phan-tram": {
    prompt: "Đổi $\\frac{3}{8}$ thành phần trăm.",
    answer: "Bằng $37{,}5\\%$.",
    checks: [
      {
        expr: "Rational(3,8)*100",
        expect: "75/2",
      },
    ],
    why: "Nhân $\\frac{3}{8}$ với $100$ được $37{,}5$, nên phân số đó bằng $37{,}5\\%$.",
  },
  "tam-giac-thang": {
    prompt:
      "Hình thang có hai đáy $14$ và $6$, diện tích bằng $50$. Chiều cao bằng bao nhiêu?",
    answer: "Chiều cao bằng $5$.",
    checks: [
      {
        expr: "2*50/(14+6)",
        expect: "5",
      },
    ],
    why: "Diện tích là $(14+6)\\times h:2=50$, nên $h=50\\times 2:20=5$.",
  },
  "hinh-tron-5": {
    prompt:
      "Hình tròn có chu vi $31{,}4$ xentimét, lấy $3{,}14$. Bán kính bằng bao nhiêu xentimét?",
    answer: "Bán kính bằng $5$ xentimét.",
    checks: [
      {
        expr: "Rational(314,10)/(2*Rational(314,100))",
        expect: "5",
      },
    ],
    why: "Chu vi là $2\\times 3{,}14\\times r=31{,}4$, nên $r=31{,}4:6{,}28=5$.",
  },
  hop: {
    prompt:
      "Một bể hình hộp chữ nhật dài $50$ xentimét, rộng $30$ xentimét, nước cao $20$ xentimét. Biết $1$ lít bằng $1000$ xentimét khối. Bể chứa bao nhiêu lít nước?",
    answer: "Bể chứa $30$ lít nước.",
    checks: [
      {
        expr: "50*30*20/1000",
        expect: "30",
      },
    ],
    why: "Thể tích nước là $50\\times 30\\times 20=30000$ xentimét khối. Chia cho $1000$ được $30$ lít.",
  },
  "lap-phuong": {
    prompt:
      "Hình lập phương có diện tích toàn phần $216$. Cạnh của nó dài bao nhiêu?",
    answer: "Cạnh dài $6$.",
    checks: [
      {
        expr: "sqrt(216/6)",
        expect: "6",
      },
    ],
    why: "Một mặt có diện tích $216:6=36$. Vì $36=6\\times 6$ nên cạnh dài $6$.",
  },
  "ti-so-5": {
    prompt:
      "Tỉ số số bút đỏ và số bút xanh là $3:4$. Có $12$ bút đỏ. Có bao nhiêu bút xanh?",
    answer: "Có $16$ bút xanh.",
    checks: [
      {
        expr: "12*4/3",
        expect: "16",
      },
    ],
    why: "Cứ $3$ bút đỏ thì có $4$ bút xanh. Vì $12=3\\times 4$ nên số bút xanh là $4\\times 4=16$.",
  },
  "ban-do": {
    prompt:
      "Bản đồ tỉ lệ $1:200\\,000$. Hai thành phố cách nhau $7{,}5$ xentimét trên bản đồ. Khoảng cách thực bằng bao nhiêu kilômét?",
    answer: "Khoảng cách thực là $15$ kilômét.",
    checks: [
      {
        expr: "Rational(15,2)*200000/100000",
        expect: "15",
      },
    ],
    why: "Độ dài thực là $7{,}5\\times 200\\,000=1\\,500\\,000$ xentimét. Đổi ra kilômét thì được $15$.",
  },
  "chuyen-dong": {
    prompt:
      "Một xe đi đều $100$ km trong $2$ giờ $30$ phút. Vận tốc của xe bằng bao nhiêu kilômét mỗi giờ?",
    answer: "Vận tốc bằng $40$ kilômét mỗi giờ.",
    checks: [
      {
        expr: "100/Rational(5,2)",
        expect: "40",
      },
    ],
    why: "Đổi $2$ giờ $30$ phút là $2{,}5$ giờ, nên vận tốc là $100:2{,}5=40$ km/giờ.",
  },
  "doi-gio": {
    prompt: "Đổi $5400$ giây ra giờ.",
    answer: "Bằng $1{,}5$ giờ.",
    checks: [
      {
        expr: "Rational(5400,3600)",
        expect: "3/2",
      },
    ],
    why: "Một giờ có $3600$ giây, nên $5400:3600=1{,}5$ giờ.",
  },
  "khoang-gio": {
    prompt:
      "Một chuyến tàu khởi hành lúc $22$ giờ $15$ phút và đến nơi lúc $5$ giờ $40$ phút sáng hôm sau. Hành trình dài bao nhiêu phút?",
    answer: "Hành trình dài $445$ phút.",
    checks: [
      {
        expr: "(24*60-(22*60+15))+(5*60+40)",
        expect: "445",
      },
    ],
    why: "Từ $22$ giờ $15$ phút đến nửa đêm là $105$ phút, từ nửa đêm đến $5$ giờ $40$ phút là $340$ phút. Cộng lại được $445$ phút.",
  },
  "quat-5": {
    prompt:
      "Một quạt trên biểu đồ hình quạt có góc $108^\\circ$. Quạt đó chiếm bao nhiêu phần trăm cả hình tròn?",
    answer: "Quạt chiếm $30\\%$.",
    checks: [
      {
        expr: "Rational(108,360)*100",
        expect: "30",
      },
    ],
    why: "Phần của quạt là $108:360=0{,}3$, tức là $30\\%$.",
  },
  "doc-quat": {
    prompt: "Một quạt $90$ độ ứng với $18$ bạn. Cả nhóm có bao nhiêu bạn?",
    answer: "Cả nhóm có $72$ bạn.",
    checks: [
      {
        expr: "18*360/90",
        expect: "72",
      },
    ],
    why: "Quạt $90$ độ là $\\frac{1}{4}$ hình tròn, nên cả nhóm gấp $4$ lần $18$ bạn, tức $72$ bạn.",
  },
  "giam-gia": {
    prompt:
      "Áo giá 250 nghìn đồng, giảm 20%, rồi giảm tiếp 10% trên giá đã giảm. Phải trả bao nhiêu nghìn đồng?",
    answer: "Kết quả là 180 nghìn đồng.",
    checks: [
      {
        expr: "250*Rational(80,100)*Rational(90,100)",
        expect: "180",
      },
    ],
    why: "Sau lần giảm đầu còn 250 nhân 80% bằng 200. Lần hai còn 90% của 200, tức 180 nghìn đồng.",
  },
  "ti-le-chi": {
    prompt:
      "Quỹ 200 nghìn đồng: chi 25% mua giấy, rồi chi 30 nghìn đồng mua bút. Số tiền còn lại chiếm bao nhiêu phần trăm quỹ ban đầu?",
    answer: "Kết quả là 60 phần trăm.",
    checks: [
      {
        expr: "(200-200*Rational(25,100)-30)/200*100",
        expect: "60",
      },
    ],
    why: "Tiền giấy là 25% của 200, tức 50 nghìn đồng. Còn lại 200 trừ 50 trừ 30 bằng 120 nghìn đồng, chiếm 60 phần trăm quỹ.",
  },
};

export default fourth;
