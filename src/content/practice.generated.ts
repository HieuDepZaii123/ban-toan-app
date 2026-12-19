// Generated from content-rust/src/library. Run npm run content:generate.
import type { GradeQuestion } from "../grades/practiceBank.ts";

export const handPractice: GradeQuestion[] = [
  {
    "id": "l1-cong",
    "grade": 1,
    "prompt": "Tính $4+3$.",
    "choices": [
      "$7$",
      "$6$",
      "$8$",
      "$5$"
    ],
    "answer": 0,
    "steps": [
      "Gộp nhóm $4$ với nhóm $3$.",
      "Đếm tiếp: $5, 6, 7$.",
      "Tổng là $7$."
    ],
    "check": "4+3",
    "expect": "7"
  },
  {
    "id": "l1-tru",
    "grade": 1,
    "prompt": "Tính $9-2$.",
    "choices": [
      "$7$",
      "$11$",
      "$6$",
      "$8$"
    ],
    "answer": 0,
    "steps": [
      "Từ $9$ bớt đi $2$.",
      "Đếm lùi: $8$, rồi $7$.",
      "Hiệu là $7$. Lấy $7+2$ lại được $9$."
    ],
    "check": "9-2",
    "expect": "7"
  },
  {
    "id": "l1-qua",
    "grade": 1,
    "prompt": "Có $3$ quả cam, thêm $2$ quả. Hỏi có tất cả bao nhiêu quả?",
    "choices": [
      "$5$ quả",
      "$6$ quả",
      "$4$ quả",
      "$1$ quả"
    ],
    "answer": 0,
    "steps": [
      "Thêm là phép cộng.",
      "$3+2=5$.",
      "Có $5$ quả cam."
    ],
    "check": "3+2",
    "expect": "5"
  },
  {
    "id": "l1-lon",
    "grade": 1,
    "prompt": "Số nào lớn hơn, $2$ hay $9$?",
    "choices": [
      "Số $9$",
      "Số $2$",
      "Hai số bằng nhau",
      "Số $1$"
    ],
    "answer": 0,
    "steps": [
      "Trên dãy đếm, $9$ đứng sau $2$.",
      "Số đứng sau thì lớn hơn.",
      "Số $9$ lớn hơn số $2$."
    ],
    "check": "9",
    "expect": "9"
  },
  {
    "id": "l2-cong",
    "grade": 2,
    "prompt": "Tính $23+14$.",
    "choices": [
      "$37$",
      "$47$",
      "$27$",
      "$36$"
    ],
    "answer": 0,
    "steps": [
      "Cộng hàng đơn vị: $3+4=7$.",
      "Cộng hàng chục: $2+1=3$.",
      "Tổng là $37$."
    ],
    "check": "23+14",
    "expect": "37"
  },
  {
    "id": "l2-tru",
    "grade": 2,
    "prompt": "Tính $40-16$.",
    "choices": [
      "$24$",
      "$36$",
      "$26$",
      "$14$"
    ],
    "answer": 0,
    "steps": [
      "$40$ bớt $10$ còn $30$.",
      "Bớt thêm $6$ còn $24$.",
      "Hiệu là $24$."
    ],
    "check": "40-16",
    "expect": "24"
  },
  {
    "id": "l2-tui",
    "grade": 2,
    "prompt": "Có $3$ túi, mỗi túi $6$ viên bi. Hỏi có tất cả bao nhiêu viên?",
    "choices": [
      "$18$ viên",
      "$9$ viên",
      "$36$ viên",
      "$12$ viên"
    ],
    "answer": 0,
    "steps": [
      "Mỗi túi $6$ viên, có $3$ túi.",
      "$6+6+6=18$.",
      "Cũng là $3\\times 6=18$ viên."
    ],
    "check": "3*6",
    "expect": "18"
  },
  {
    "id": "l2-chu-vi",
    "grade": 2,
    "prompt": "Hình chữ nhật dài $5$ cm, rộng $2$ cm. Chu vi bằng bao nhiêu?",
    "choices": [
      "$14$ cm",
      "$10$ cm",
      "$7$ cm",
      "$20$ cm"
    ],
    "answer": 0,
    "steps": [
      "Chu vi là vòng quanh hình: hai cạnh dài và hai cạnh rộng.",
      "$5+2+5+2=14$.",
      "Chu vi bằng $14$ cm."
    ],
    "check": "2*(5+2)",
    "expect": "14"
  },
  {
    "id": "l3-nhan",
    "grade": 3,
    "prompt": "Tính $46\\times 3$.",
    "choices": [
      "$138$",
      "$148$",
      "$128$",
      "$136$"
    ],
    "answer": 0,
    "steps": [
      "$40\\times 3=120$.",
      "$6\\times 3=18$.",
      "Cộng lại $120+18=138$."
    ],
    "check": "46*3",
    "expect": "138"
  },
  {
    "id": "l3-chia",
    "grade": 3,
    "prompt": "Tính $84\\div 4$.",
    "choices": [
      "$21$",
      "$20$",
      "$24$",
      "$18$"
    ],
    "answer": 0,
    "steps": [
      "$4\\times 20=80$.",
      "Còn $4$, tức thêm $1$ lần.",
      "Thương là $21$."
    ],
    "check": "84/4",
    "expect": "21"
  },
  {
    "id": "l3-chu-vi",
    "grade": 3,
    "prompt": "Hình chữ nhật cạnh $5$ cm và $3$ cm. Chu vi bằng bao nhiêu?",
    "choices": [
      "$16$ cm",
      "$15$ cm",
      "$8$ cm",
      "$30$ cm"
    ],
    "answer": 0,
    "steps": [
      "Chu vi $=2\\times(5+3)$.",
      "$5+3=8$, rồi $2\\times 8=16$.",
      "Chu vi bằng $16$ cm, không phải diện tích $15$ cm²."
    ],
    "check": "2*(5+3)",
    "expect": "16"
  },
  {
    "id": "l3-nua",
    "grade": 3,
    "prompt": "Một nửa của $8$ cái kẹo là bao nhiêu cái?",
    "choices": [
      "$4$ cái",
      "$8$ cái",
      "$2$ cái",
      "$16$ cái"
    ],
    "answer": 0,
    "steps": [
      "Một nửa là chia cho $2$.",
      "$8\\div 2=4$.",
      "Một nửa là $4$ cái kẹo."
    ],
    "check": "8/2",
    "expect": "4"
  },
  {
    "id": "l4-phan-so",
    "grade": 4,
    "prompt": "Tính $\\dfrac{1}{2}+\\dfrac{1}{4}$.",
    "choices": [
      "$\\dfrac{3}{4}$",
      "$\\dfrac{2}{6}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{2}{4}$"
    ],
    "answer": 0,
    "steps": [
      "Quy đồng mẫu $4$: $\\dfrac{1}{2}=\\dfrac{2}{4}$.",
      "$\\dfrac{2}{4}+\\dfrac{1}{4}=\\dfrac{3}{4}$.",
      "Tổng là $\\dfrac{3}{4}$."
    ],
    "check": "Rational(1,2)+Rational(1,4)",
    "expect": "Rational(3,4)"
  },
  {
    "id": "l4-dien-tich",
    "grade": 4,
    "prompt": "Hình chữ nhật dài $6$ cm, rộng $4$ cm. Diện tích bằng bao nhiêu?",
    "choices": [
      "$24$ cm²",
      "$20$ cm²",
      "$10$ cm²",
      "$48$ cm²"
    ],
    "answer": 0,
    "steps": [
      "Diện tích hình chữ nhật là dài nhân rộng.",
      "$6\\times 4=24$.",
      "Diện tích bằng $24$ cm². Chu vi mới là $20$ cm."
    ],
    "check": "6*4",
    "expect": "24"
  },
  {
    "id": "l4-gio",
    "grade": 4,
    "prompt": "$2$ giờ bằng bao nhiêu phút?",
    "choices": [
      "$120$ phút",
      "$60$ phút",
      "$100$ phút",
      "$200$ phút"
    ],
    "answer": 0,
    "steps": [
      "Mỗi giờ có $60$ phút.",
      "$2\\times 60=120$.",
      "$2$ giờ bằng $120$ phút."
    ],
    "check": "2*60",
    "expect": "120"
  },
  {
    "id": "l4-nhan",
    "grade": 4,
    "prompt": "Tính $125\\times 8$.",
    "choices": [
      "$1000$",
      "$800$",
      "$100$",
      "$132$"
    ],
    "answer": 0,
    "steps": [
      "$125\\times 8=1000$ vì một phần tám của $1000$ là $125$.",
      "Hoặc $100\\times 8+25\\times 8=800+200$.",
      "Tích bằng $1000$."
    ],
    "check": "125*8",
    "expect": "1000"
  },
  {
    "id": "l5-thap-phan",
    "grade": 5,
    "prompt": "Tính $2{,}5\\times 4$.",
    "choices": [
      "$10$",
      "$8$",
      "$6$",
      "$12$"
    ],
    "answer": 0,
    "steps": [
      "$2\\times 4=8$ và $0{,}5\\times 4=2$.",
      "Cộng $8+2=10$.",
      "Tích bằng $10$."
    ],
    "check": "Rational(5,2)*4",
    "expect": "10"
  },
  {
    "id": "l5-phan",
    "grade": 5,
    "prompt": "$\\dfrac{3}{4}$ của $20$ bằng bao nhiêu?",
    "choices": [
      "$15$",
      "$12$",
      "$16$",
      "$5$"
    ],
    "answer": 0,
    "steps": [
      "Một phần tư của $20$ là $5$.",
      "Ba phần tư là $3\\times 5$.",
      "Kết quả bằng $15$."
    ],
    "check": "Rational(3,4)*20",
    "expect": "15"
  },
  {
    "id": "l5-tam-giac",
    "grade": 5,
    "prompt": "Tam giác đáy $6$ cm, cao $4$ cm. Diện tích bằng bao nhiêu?",
    "choices": [
      "$12$ cm²",
      "$24$ cm²",
      "$10$ cm²",
      "$8$ cm²"
    ],
    "answer": 0,
    "steps": [
      "Diện tích tam giác bằng nửa đáy nhân cao.",
      "$\\dfrac{1}{2}\\times 6\\times 4=12$.",
      "Diện tích bằng $12$ cm². Bỏ $\\dfrac{1}{2}$ thì ra $24$ cm²."
    ],
    "check": "Rational(1,2)*6*4",
    "expect": "12"
  },
  {
    "id": "l5-phan-tram",
    "grade": 5,
    "prompt": "$20\\%$ của $50$ bằng bao nhiêu?",
    "choices": [
      "$10$",
      "$20$",
      "$25$",
      "$70$"
    ],
    "answer": 0,
    "steps": [
      "$20\\%$ là $\\dfrac{20}{100}=\\dfrac{1}{5}$.",
      "$\\dfrac{1}{5}$ của $50$ là $10$.",
      "Kết quả bằng $10$."
    ],
    "check": "Rational(20,100)*50",
    "expect": "10"
  },
  {
    "id": "l6-am",
    "grade": 6,
    "prompt": "Tính $-7+12$.",
    "choices": [
      "$5$",
      "$-5$",
      "$19$",
      "$4$"
    ],
    "answer": 0,
    "steps": [
      "Từ $-7$ đi thêm $12$ đơn vị về phía dương.",
      "Bù $7$ để tới $0$, còn $5$.",
      "Kết quả là $5$."
    ],
    "check": "-7+12",
    "expect": "5"
  },
  {
    "id": "l6-phan",
    "grade": 6,
    "prompt": "Tính $\\dfrac{2}{3}+\\dfrac{1}{6}$.",
    "choices": [
      "$\\dfrac{5}{6}$",
      "$\\dfrac{3}{9}$",
      "$\\dfrac{3}{6}$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "steps": [
      "Quy đồng mẫu $6$: $\\dfrac{2}{3}=\\dfrac{4}{6}$.",
      "$\\dfrac{4}{6}+\\dfrac{1}{6}=\\dfrac{5}{6}$.",
      "Tổng là $\\dfrac{5}{6}$."
    ],
    "check": "Rational(2,3)+Rational(1,6)",
    "expect": "Rational(5,6)"
  },
  {
    "id": "l6-tuyet-doi",
    "grade": 6,
    "prompt": "$|-8|$ bằng",
    "choices": [
      "$8$",
      "$-8$",
      "$0$",
      "$16$"
    ],
    "answer": 0,
    "steps": [
      "Trị tuyệt đối là khoảng cách tới $0$.",
      "$-8$ cách $0$ đúng $8$ đơn vị.",
      "$|-8|=8$, không còn dấu trừ."
    ],
    "check": "Abs(-8)",
    "expect": "8"
  },
  {
    "id": "l6-vuong",
    "grade": 6,
    "prompt": "Hình vuông cạnh $5$ cm. Chu vi bằng bao nhiêu?",
    "choices": [
      "$20$ cm",
      "$25$ cm",
      "$10$ cm",
      "$15$ cm"
    ],
    "answer": 0,
    "steps": [
      "Hình vuông có $4$ cạnh bằng nhau.",
      "$4\\times 5=20$.",
      "Chu vi bằng $20$ cm. Diện tích mới là $25$ cm²."
    ],
    "check": "4*5",
    "expect": "20"
  },
  {
    "id": "l7-pt",
    "grade": 7,
    "prompt": "Giải $2x+3=11$.",
    "choices": [
      "$x=4$",
      "$x=7$",
      "$x=8$",
      "$x=5$"
    ],
    "answer": 0,
    "steps": [
      "Chuyển $3$ sang vế kia: $2x=11-3=8$.",
      "Chia hai vế cho $2$: $x=4$.",
      "Thử lại: $2\\times 4+3=11$."
    ],
    "check": "solve(2*x+3-11, x)[0]",
    "expect": "4"
  },
  {
    "id": "l7-am",
    "grade": 7,
    "prompt": "Tính $(-3)\\times(-4)$.",
    "choices": [
      "$12$",
      "$-12$",
      "$7$",
      "$-7$"
    ],
    "answer": 0,
    "steps": [
      "Hai số âm nhân nhau được số dương.",
      "$3\\times 4=12$.",
      "Tích bằng $12$."
    ],
    "check": "(-3)*(-4)",
    "expect": "12"
  },
  {
    "id": "l7-goc",
    "grade": 7,
    "prompt": "Tam giác có hai góc $50^\\circ$ và $60^\\circ$. Góc thứ ba bằng bao nhiêu?",
    "choices": [
      "$70^\\circ$",
      "$110^\\circ$",
      "$90^\\circ$",
      "$50^\\circ$"
    ],
    "answer": 0,
    "steps": [
      "Tổng ba góc trong tam giác là $180^\\circ$.",
      "$180-50-60=70$.",
      "Góc còn lại bằng $70^\\circ$."
    ],
    "check": "180-50-60",
    "expect": "70"
  },
  {
    "id": "l7-phan-tram",
    "grade": 7,
    "prompt": "$15\\%$ của $200$ bằng bao nhiêu?",
    "choices": [
      "$30$",
      "$15$",
      "$20$",
      "$35$"
    ],
    "answer": 0,
    "steps": [
      "$15\\%=\\dfrac{15}{100}$.",
      "$\\dfrac{15}{100}\\times 200=30$.",
      "Kết quả bằng $30$."
    ],
    "check": "Rational(15,100)*200",
    "expect": "30"
  },
  {
    "id": "l8-hieu-binh",
    "grade": 8,
    "prompt": "Giá trị của $(x-2)(x+2)$ tại $x=5$ bằng",
    "choices": [
      "$21$",
      "$25$",
      "$10$",
      "$9$"
    ],
    "answer": 0,
    "steps": [
      "$(x-2)(x+2)=x^2-4$.",
      "Tại $x=5$: $25-4=21$.",
      "Không nhân nhầm thành $5\\times 2-2=8$."
    ],
    "check": "(5-2)*(5+2)",
    "expect": "21"
  },
  {
    "id": "l8-can",
    "grade": 8,
    "prompt": "$\\sqrt{81}$ bằng",
    "choices": [
      "$9$",
      "$8$",
      "$3$",
      "$27$"
    ],
    "answer": 0,
    "steps": [
      "Tìm số không âm có bình phương bằng $81$.",
      "$9\\times 9=81$.",
      "$\\sqrt{81}=9$."
    ],
    "check": "sqrt(81)",
    "expect": "9"
  },
  {
    "id": "l8-mu",
    "grade": 8,
    "prompt": "$2^3\\times 2^2$ bằng",
    "choices": [
      "$32$",
      "$64$",
      "$12$",
      "$16$"
    ],
    "answer": 0,
    "steps": [
      "Cùng cơ số thì cộng số mũ: $2^{3+2}=2^5$.",
      "$2^5=32$.",
      "Nhân hai số mũ $3\\times 2$ thì ra $2^6=64$, sai quy tắc."
    ],
    "check": "2**3 * 2**2",
    "expect": "32"
  },
  {
    "id": "l8-pyta",
    "grade": 8,
    "prompt": "Tam giác vuông cạnh góc vuông $3$ cm và $4$ cm. Cạnh huyền bằng bao nhiêu?",
    "choices": [
      "$5$ cm",
      "$7$ cm",
      "$6$ cm",
      "$12$ cm"
    ],
    "answer": 0,
    "steps": [
      "Pytago: $c^2=3^2+4^2=9+16=25$.",
      "$c=\\sqrt{25}=5$ vì độ dài dương.",
      "Cạnh huyền bằng $5$ cm."
    ],
    "check": "sqrt(3**2+4**2)",
    "expect": "5"
  },
  {
    "id": "l9-tich",
    "grade": 9,
    "prompt": "Phương trình $x^2-3x+2=0$ có tích hai nghiệm bằng",
    "choices": [
      "$2$",
      "$3$",
      "$-2$",
      "$1$"
    ],
    "answer": 0,
    "steps": [
      "$\\Delta=9-8=1$, hai nghiệm $x=\\dfrac{3\\pm 1}{2}$.",
      "Nghiệm là $2$ và $1$.",
      "Tích bằng $2$, đúng Viète $\\dfrac{c}{a}=2$. Tổng $3$ là đáp án khác."
    ],
    "check": "2*1",
    "expect": "2"
  },
  {
    "id": "l9-binh-phuong",
    "grade": 9,
    "prompt": "$(3+1)^2$ bằng",
    "choices": [
      "$16$",
      "$10$",
      "$9$",
      "$12$"
    ],
    "answer": 0,
    "steps": [
      "$(3+1)^2=4^2=16$.",
      "Hoặc $3^2+2\\cdot 3\\cdot 1+1^2=9+6+1=16$.",
      "Bỏ số hạng $2\\cdot 3\\cdot 1$ thì chỉ còn $10$, sai."
    ],
    "check": "(3+1)**2",
    "expect": "16"
  },
  {
    "id": "l9-he",
    "grade": 9,
    "prompt": "Hệ $x+y=5$, $x-y=1$ có nghiệm $x$ bằng",
    "choices": [
      "$3$",
      "$4$",
      "$2$",
      "$5$"
    ],
    "answer": 0,
    "steps": [
      "Cộng hai phương trình: $2x=6$, nên $x=3$.",
      "Thế vào $x+y=5$: $y=2$.",
      "Thử $x-y=3-2=1$, đúng."
    ],
    "check": "(5+1)/2",
    "expect": "3"
  },
  {
    "id": "l9-xs",
    "grade": 9,
    "prompt": "Hộp có $2$ bi đỏ và $1$ bi xanh. Lấy ngẫu nhiên $1$ bi. Xác suất được bi đỏ là",
    "choices": [
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": 0,
    "steps": [
      "Có $3$ bi, mỗi bi một khả năng như nhau.",
      "Bi đỏ có $2$ viên.",
      "$P=\\dfrac{2}{3}$. Bi xanh mới là $\\dfrac{1}{3}$."
    ],
    "check": "Rational(2,3)",
    "expect": "Rational(2,3)"
  },
  {
    "id": "l10-taphop",
    "grade": 10,
    "prompt": "Cho $A=\\{1,2,3,4\\}$, $B=\\{3,4,5\\}$. Tổng các phần tử của $A\\cap B$ bằng",
    "choices": [
      "$7$",
      "$15$",
      "$3$",
      "$5$"
    ],
    "answer": 0,
    "steps": [
      "Giao của hai tập là các phần tử thuộc cả $A$ và $B$.",
      "Phần tử chung là $3$ và $4$, nên $A\\cap B=\\{3,4\\}$.",
      "Tổng các phần tử là $3+4=7$."
    ],
    "check": "3+4",
    "expect": "7"
  },
  {
    "id": "l10-dinh",
    "grade": 10,
    "prompt": "Đỉnh của parabol $y=x^2-2x-3$ có hoành độ bằng",
    "choices": [
      "$1$",
      "$-1$",
      "$2$",
      "$-4$"
    ],
    "answer": 0,
    "steps": [
      "Với $y=ax^2+bx+c$, hoành độ đỉnh là $x=-\\dfrac{b}{2a}$.",
      "Ở đây $a=1$, $b=-2$, nên $x=-\\dfrac{-2}{2}=1$.",
      "Hoành độ đỉnh là $1$; tung độ khi đó là $-4$."
    ],
    "check": "-(-2)/(2*1)",
    "expect": "1"
  },
  {
    "id": "l10-bpt",
    "grade": 10,
    "prompt": "Điểm nào dưới đây thuộc miền nghiệm của $2x+y\\le 6$?",
    "choices": [
      "$(1,2)$",
      "$(2,3)$",
      "$(3,2)$",
      "$(4,1)$"
    ],
    "answer": 0,
    "steps": [
      "Thay tọa độ từng điểm vào $2x+y$.",
      "Với $(1,2)$: $2\\cdot 1+2=4\\le 6$, đúng.",
      "Các điểm còn lại cho $7,8,9$, đều lớn hơn $6$."
    ],
    "check": "2*1+2",
    "expect": "4"
  },
  {
    "id": "l10-cosin",
    "grade": 10,
    "prompt": "Tam giác có $a=3$, $b=4$, $\\widehat C=60^\\circ$. Khi đó $c^2$ bằng",
    "choices": [
      "$13$",
      "$25$",
      "$37$",
      "$7$"
    ],
    "answer": 0,
    "steps": [
      "Theo định lí cosin: $c^2=a^2+b^2-2ab\\cos C$.",
      "$\\cos 60^\\circ=\\dfrac{1}{2}$, nên $c^2=9+16-2\\cdot 3\\cdot 4\\cdot \\dfrac{1}{2}=13$.",
      "Vậy $c^2=13$, không phải $25$ (đó là khi $\\cos C=0$)."
    ],
    "check": "3**2+4**2-2*3*4*cos(pi/3)",
    "expect": "13"
  },
  {
    "id": "l11-limvc",
    "grade": 11,
    "prompt": "Giới hạn $\\lim\\limits_{n\\to +\\infty}\\dfrac{2n+1}{n+3}$ bằng",
    "choices": [
      "$2$",
      "$1$",
      "$\\dfrac{1}{3}$",
      "$+\\infty$"
    ],
    "answer": 0,
    "steps": [
      "Chia cả tử và mẫu cho $n$: $\\dfrac{2+1/n}{1+3/n}$.",
      "Khi $n\\to+\\infty$, $1/n\\to 0$ và $3/n\\to 0$.",
      "Giới hạn bằng $\\dfrac{2}{1}=2$."
    ],
    "check": "limit((2*n+1)/(n+3), n, oo)",
    "expect": "2"
  },
  {
    "id": "l11-daoham",
    "grade": 11,
    "prompt": "Cho $f(x)=x^3$. Giá trị $f'(2)$ bằng",
    "choices": [
      "$12$",
      "$8$",
      "$6$",
      "$4$"
    ],
    "answer": 0,
    "steps": [
      "Đạo hàm của $x^3$ là $3x^2$.",
      "Thay $x=2$: $f'(2)=3\\cdot 2^2=12$.",
      "Giá trị $f(2)=8$ là giá trị hàm, không phải đạo hàm."
    ],
    "check": "diff(x**3,x).subs(x,2)",
    "expect": "12"
  },
  {
    "id": "l11-log",
    "grade": 11,
    "prompt": "Giá trị của $\\log_2 8$ bằng",
    "choices": [
      "$3$",
      "$4$",
      "$2$",
      "$8$"
    ],
    "answer": 0,
    "steps": [
      "Tìm số mũ $x$ sao cho $2^x=8$.",
      "Vì $2^3=8$ nên $x=3$.",
      "Vậy $\\log_2 8=3$."
    ],
    "check": "log(8,2)",
    "expect": "3"
  },
  {
    "id": "l11-xsdoclap",
    "grade": 11,
    "prompt": "Hai biến cố độc lập $A,B$ có $P(A)=\\dfrac{1}{2}$, $P(B)=\\dfrac{1}{3}$. Khi đó $P(AB)$ bằng",
    "choices": [
      "$\\dfrac{1}{6}$",
      "$\\dfrac{5}{6}$",
      "$\\dfrac{1}{5}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": 0,
    "steps": [
      "Với hai biến cố độc lập, $P(AB)=P(A)P(B)$.",
      "$P(AB)=\\dfrac{1}{2}\\cdot\\dfrac{1}{3}=\\dfrac{1}{6}$.",
      "Không cộng xác suất; cộng là quy tắc khác và cần xét giao."
    ],
    "check": "Rational(1,2)*Rational(1,3)",
    "expect": "Rational(1,6)"
  },
  {
    "id": "l12-cucdai",
    "grade": 12,
    "prompt": "Giá trị lớn nhất của hàm $y=-x^2+4x+1$ là",
    "choices": [
      "$5$",
      "$4$",
      "$1$",
      "$9$"
    ],
    "answer": 0,
    "steps": [
      "Đây là parabol có $a=-1<0$ nên có giá trị lớn nhất tại đỉnh.",
      "Hoành độ đỉnh $x=-\\dfrac{4}{2(-1)}=2$.",
      "Giá trị tại đỉnh: $y=-(2)^2+4\\cdot 2+1=5$."
    ],
    "check": "maximum(-x**2+4*x+1, x)",
    "expect": "5"
  },
  {
    "id": "l12-nguyenham",
    "grade": 12,
    "prompt": "Tích phân $\\int_0^1 2x\\,dx$ bằng",
    "choices": [
      "$1$",
      "$2$",
      "$0$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "steps": [
      "Nguyên hàm của $2x$ là $x^2$.",
      "Tính $x^2\\big|_0^1=1^2-0^2=1$.",
      "Tích phân bằng $1$."
    ],
    "check": "integrate(2*x,(x,0,1))",
    "expect": "1"
  },
  {
    "id": "l12-kc3d",
    "grade": 12,
    "prompt": "Trong không gian $Oxyz$, khoảng cách từ $O(0,0,0)$ đến $M(1,2,2)$ bằng",
    "choices": [
      "$3$",
      "$5$",
      "$\\sqrt{5}$",
      "$9$"
    ],
    "answer": 0,
    "steps": [
      "Khoảng cách $OM=\\sqrt{x^2+y^2+z^2}$.",
      "$OM=\\sqrt{1^2+2^2+2^2}=\\sqrt{9}$.",
      "Vậy $OM=3$."
    ],
    "check": "sqrt(1**2+2**2+2**2)",
    "expect": "3"
  },
  {
    "id": "l12-dieukien",
    "grade": 12,
    "prompt": "Cho $P(B)=0{,}4$, $P(AB)=0{,}2$. Xác suất $P(A\\mid B)$ bằng",
    "choices": [
      "$0{,}5$",
      "$0{,}2$",
      "$0{,}8$",
      "$0{,}08$"
    ],
    "answer": 0,
    "steps": [
      "Công thức xác suất có điều kiện: $P(A\\mid B)=\\dfrac{P(AB)}{P(B)}$ khi $P(B)>0$.",
      "Thay số: $P(A\\mid B)=\\dfrac{0{,}2}{0{,}4}$.",
      "Kết quả bằng $0{,}5$. Không nhân hai xác suất."
    ],
    "check": "Rational(2,10)/Rational(4,10)",
    "expect": "Rational(1,2)"
  }
];
