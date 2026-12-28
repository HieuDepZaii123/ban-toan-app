import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 6, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "thu-tu-tinh": {
    prompt: "Tính $36-4\\cdot(2+3)^2:5$.",
    answer: "Giá trị bằng $16$.",
    checks: [
      {
        expr: "36-4*(2+3)**2/5",
        expect: "16",
      },
    ],
    why: "Làm trong ngoặc $2+3=5$, lũy thừa $5^2=25$, rồi $4\\cdot 25:5=20$. Cuối cùng $36-20=16$.",
  },
  "luy-thua": {
    prompt: "Viết $2^3\\cdot 2^4$ thành một lũy thừa của $2$ rồi tính giá trị.",
    answer: "Tích bằng $2^7=128$.",
    checks: [
      {
        expr: "2**3*2**4",
        expect: "128",
      },
    ],
    why: "Nhân các lũy thừa cùng cơ số thì cộng số mũ: $3+4=7$, và $2^7=128$.",
  },
  ucln: {
    prompt:
      "An cứ $6$ ngày trực nhật một lần, Bình cứ $8$ ngày trực nhật một lần. Hôm nay hai bạn cùng trực. Sau ít nhất bao nhiêu ngày nữa hai bạn lại cùng trực?",
    answer: "Sau ít nhất $24$ ngày.",
    checks: [
      {
        expr: "lcm(6,8)",
        expect: "24",
      },
    ],
    why: "Số ngày phải là bội chung của $6$ và $8$. Bội chung nhỏ nhất là $24$.",
  },
  "so-nguyen-to": {
    prompt: "Số nguyên tố nhỏ nhất lớn hơn $50$ là số nào?",
    answer: "Số đó là $53$.",
    checks: [
      {
        expr: "nextprime(50)",
        expect: "53",
      },
    ],
    why: "Số $51=3\\cdot 17$ và số $52$ chia hết cho $2$ nên không nguyên tố. Số $53$ không chia hết cho $2$, $3$, $5$, $7$ nên là số nguyên tố.",
  },
  "cong-tru-nguyen": {
    prompt: "Tính $(-4)\\cdot 5+(-3)\\cdot(-6)$.",
    answer: "Giá trị bằng $-2$.",
    checks: [
      {
        expr: "(-4)*5+(-3)*(-6)",
        expect: "-2",
      },
    ],
    why: "Ta có $(-4)\\cdot 5=-20$ và $(-3)\\cdot(-6)=18$, cộng lại được $-20+18=-2$.",
  },
  "tri-tuyet-doi": {
    prompt: "Tính $|-7|-|3-10|+|-2|$.",
    answer: "Giá trị bằng $2$.",
    checks: [
      {
        expr: "Abs(-7)-Abs(3-10)+Abs(-2)",
        expect: "2",
      },
    ],
    why: "Ta có $|-7|=7$, $|3-10|=|-7|=7$ và $|-2|=2$, nên giá trị là $7-7+2=2$.",
  },
  "phan-am": {
    prompt:
      "Tính $\\left(-\\frac{2}{3}\\right)\\cdot\\left(-\\frac{9}{4}\\right)$.",
    answer: "Tích bằng $\\frac{3}{2}$.",
    checks: [
      {
        expr: "Rational(-2,3)*Rational(-9,4)",
        expect: "3/2",
      },
    ],
    why: "Hai số cùng âm nên tích dương: $\\frac{2\\cdot 9}{3\\cdot 4}=\\frac{18}{12}=\\frac{3}{2}$.",
  },
  "hon-so": {
    prompt: "Tính $2\\frac{1}{3}\\cdot 1\\frac{1}{2}$.",
    answer: "Tích bằng $\\frac{7}{2}$, tức $3\\frac{1}{2}$.",
    checks: [
      {
        expr: "Rational(7,3)*Rational(3,2)",
        expect: "7/2",
      },
    ],
    why: "Đổi ra phân số: $2\\frac{1}{3}=\\frac{7}{3}$ và $1\\frac{1}{2}=\\frac{3}{2}$. Nhân lại được $\\frac{7}{3}\\cdot\\frac{3}{2}=\\frac{7}{2}$.",
  },
  "thap-phan-am": {
    prompt: "Tính $-3{,}6+(-2{,}4)-(-1{,}5)$.",
    answer: "Giá trị bằng $-4{,}5$.",
    checks: [
      {
        expr: "-Rational(36,10)-Rational(24,10)+Rational(15,10)",
        expect: "-9/2",
      },
    ],
    why: "Ta có $-3{,}6+(-2{,}4)=-6$. Trừ $-1{,}5$ là cộng $1{,}5$, nên $-6+1{,}5=-4{,}5$.",
  },
  "uoc-luong": {
    prompt:
      "Ước lượng $397+204$ bằng cách làm tròn đến hàng trăm. Tổng đúng hơn ước lượng bao nhiêu đơn vị?",
    answer: "Tổng đúng hơn ước lượng $1$ đơn vị.",
    checks: [
      {
        expr: "(397+204)-(400+200)",
        expect: "1",
      },
    ],
    why: "Làm tròn $397\\approx 400$ và $204\\approx 200$ nên ước lượng là $600$. Tổng đúng là $601$, hơn $1$ đơn vị.",
  },
  "ti-so-phan-tram": {
    prompt:
      "Giá một món hàng tăng từ $80$ nghìn đồng lên $92$ nghìn đồng. Giá tăng bao nhiêu phần trăm so với giá cũ?",
    answer: "Giá tăng $15\\%$.",
    checks: [
      {
        expr: "(92-80)/80*100",
        expect: "15",
      },
    ],
    why: "Giá tăng $92-80=12$ nghìn đồng, và $\\frac{12}{80}\\cdot 100\\%=15\\%$.",
  },
  "so-sanh-ti-so": {
    prompt:
      "Lớp A có $21$ nữ trong $30$ bạn, lớp B có $17$ nữ trong $25$ bạn. Tỉ lệ nữ của lớp A cao hơn lớp B bao nhiêu điểm phần trăm?",
    answer: "Cao hơn $2$ điểm phần trăm.",
    checks: [
      {
        expr: "Rational(21,30)*100-Rational(17,25)*100",
        expect: "2",
      },
    ],
    why: "Lớp A có $\\frac{21}{30}=70\\%$ nữ, lớp B có $\\frac{17}{25}=68\\%$ nữ. Hiệu là $2$ điểm phần trăm.",
  },
  "so-do-goc": {
    prompt:
      "Ba góc kề nhau gộp thành một góc bẹt. Hai góc đầu là $50^\\circ$ và $75^\\circ$. Góc thứ ba bằng bao nhiêu độ?",
    answer: "Góc thứ ba bằng $55^\\circ$.",
    checks: [
      {
        expr: "180-50-75",
        expect: "55",
      },
    ],
    why: "Góc bẹt bằng $180^\\circ$, nên góc thứ ba là $180^\\circ-50^\\circ-75^\\circ=55^\\circ$.",
  },
  "hinh-deu": {
    prompt:
      "Lục giác đều có chu vi $42$ xentimét. Tam giác đều có cạnh bằng cạnh của lục giác đó thì chu vi bằng bao nhiêu?",
    answer: "Chu vi tam giác đều bằng $21$ xentimét.",
    checks: [
      {
        expr: "42/6*3",
        expect: "21",
      },
    ],
    why: "Cạnh lục giác là $42:6=7$ cm. Tam giác đều có $3$ cạnh nên chu vi là $3\\cdot 7=21$ cm.",
  },
  "diem-duong": {
    prompt:
      "Có $5$ điểm, không có ba điểm nào thẳng hàng. Có bao nhiêu đường thẳng đi qua hai trong các điểm đó?",
    answer: "Có $10$ đường thẳng.",
    checks: [
      {
        expr: "binomial(5,2)",
        expect: "10",
      },
    ],
    why: "Mỗi cặp điểm xác định đúng một đường thẳng, nên số đường thẳng là $\\frac{5\\cdot 4}{2}=10$.",
  },
  "hinh-hop-6": {
    prompt:
      "Hình hộp chữ nhật dài 5, rộng 3, cao 2 xentimét. Tổng độ dài 12 cạnh bằng bao nhiêu xentimét?",
    answer: "Tổng độ dài 12 cạnh bằng 40 xentimét.",
    checks: [
      {
        expr: "4*(5+3+2)",
        expect: "40",
      },
    ],
    why: "Có 4 cạnh cho mỗi kích thước, nên tổng độ dài là 4 nhân tổng ba kích thước, bằng 4 nhân 10 bằng 40 xentimét.",
  },
  "thu-thap": {
    prompt:
      "Số liệu giả định. Khảo sát $30$ bạn: $12$ bạn thích A, $9$ bạn thích B, còn lại thích C. Có bao nhiêu bạn thích C?",
    answer: "Có $9$ bạn thích C.",
    checks: [
      {
        expr: "30-12-9",
        expect: "9",
      },
    ],
    why: "Cỡ mẫu là $30$ nên số bạn thích C là $30-12-9=9$.",
  },
  "bieu-dien-6": {
    prompt:
      "Số liệu giả định. Biểu đồ cột có bốn cột cao $6$, $9$, $4$ và $11$. Cột cao nhất hơn trung bình cộng của bốn cột bao nhiêu đơn vị?",
    answer: "Cột cao nhất hơn $3{,}5$ đơn vị.",
    checks: [
      {
        expr: "11-Rational(6+9+4+11,4)",
        expect: "7/2",
      },
    ],
    why: "Tổng bốn cột là $30$, trung bình cộng là $7{,}5$. Cột cao nhất hơn $11-7{,}5=3{,}5$ đơn vị.",
  },
  "xs-thuc-nghiem": {
    prompt:
      "Số liệu giả định. Tung đồng xu $50$ lần, mặt ngửa xuất hiện $28$ lần, mỗi lần ra đúng một mặt. Xác suất thực nghiệm của mặt sấp bằng bao nhiêu?",
    answer: "Bằng $\\frac{11}{25}$.",
    checks: [
      {
        expr: "Rational(50-28,50)",
        expect: "11/25",
      },
    ],
    why: "Mặt sấp xuất hiện $50-28=22$ lần, nên xác suất thực nghiệm là $\\frac{22}{50}=\\frac{11}{25}$.",
  },
  "don-gia": {
    prompt:
      "Gói A giá 72 nghìn đồng nặng 4 kg, gói B giá 96 nghìn đồng nặng 6 kg. Mua 12 kg theo giá của gói rẻ hơn thì phải trả bao nhiêu nghìn đồng?",
    answer: "Kết quả là 192 nghìn đồng.",
    checks: [
      {
        expr: "12*Min(Rational(72,4),Rational(96,6))",
        expect: "192",
      },
    ],
    why: "Gói A có giá 18 nghìn đồng mỗi kg, gói B có giá 16 nghìn đồng mỗi kg. Gói B rẻ hơn nên 12 kg giá 192 nghìn đồng.",
  },
  "so-du-quy": {
    prompt:
      "Số dư ban đầu là 120 nghìn đồng. Ngày một thu 50 và chi 80, ngày hai thu 30 và chi 95. Số dư cuối là bao nhiêu nghìn đồng?",
    answer: "Kết quả là 25 nghìn đồng.",
    checks: [
      {
        expr: "120+(50-80)+(30-95)",
        expect: "25",
      },
    ],
    why: "Ngày một thay đổi -30, ngày hai thay đổi -65. Số dư cuối là 120 trừ 30 trừ 65 bằng 25 nghìn đồng.",
  },
};

export default fourth;
