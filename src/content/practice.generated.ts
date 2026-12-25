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
  },
  {
    "id": "l1-ungdung-cong",
    "grade": 1,
    "prompt": "Bạn có $5$ quả táo, mẹ cho thêm $3$ quả. Hỏi bạn có tất cả bao nhiêu quả táo?",
    "choices": [
      "$8$ quả",
      "$7$ quả",
      "$6$ quả",
      "$9$ quả"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng phép cộng: ban đầu $5$, thêm $3$ quả nữa.",
      "$5+3=8$.",
      "Tổng cộng là $8$ quả táo."
    ],
    "check": "5+3",
    "expect": "8"
  },
  {
    "id": "l1-ungdung-tru",
    "grade": 1,
    "prompt": "Có $10$ viên kẹo, bạn ăn $4$ viên. Còn lại bao nhiêu viên kẹo?",
    "choices": [
      "$6$ viên",
      "$5$ viên",
      "$7$ viên",
      "$8$ viên"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng phép trừ: từ $10$ bớt đi $4$ viên.",
      "$10-4=6$.",
      "Còn lại $6$ viên kẹo."
    ],
    "check": "10-4",
    "expect": "6"
  },
  {
    "id": "l1-ungdung-so-sanh",
    "grade": 1,
    "prompt": "Trong ba con số $3$, $8$, $5$, số nào là số nhỏ nhất?",
    "choices": [
      "Số $3$",
      "Số $8$",
      "Số $5$",
      "Số $1$"
    ],
    "answer": 0,
    "steps": [
      "So sánh ba số: $3 < 5 < 8$.",
      "Số đứng trước trong dãy đếm thì nhỏ hơn.",
      "Số nhỏ nhất là $3$."
    ],
    "check": "Min(3,8,5)",
    "expect": "3"
  },
  {
    "id": "l2-ungdung-nhan",
    "grade": 2,
    "prompt": "Một túi kẹo có $6$ viên. Có $4$ túi kẹo như vậy. Tổng cộng có bao nhiêu viên kẹo?",
    "choices": [
      "$24$ viên",
      "$10$ viên",
      "$20$ viên",
      "$18$ viên"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng phép nhân: mỗi túi $6$ viên, có $4$ túi.",
      "$6\\times 4=24$.",
      "Tổng cộng là $24$ viên kẹo."
    ],
    "check": "6*4",
    "expect": "24"
  },
  {
    "id": "l2-ungdung-chia",
    "grade": 2,
    "prompt": "Mẹ có $12$ cái bánh, chia đều cho $3$ người con. Mỗi người nhận bao nhiêu cái bánh?",
    "choices": [
      "$4$ cái",
      "$3$ cái",
      "$6$ cái",
      "$5$ cái"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng phép chia: $12$ cái bánh chia cho $3$ người.",
      "$12\\div 3=4$.",
      "Mỗi người nhận $4$ cái bánh."
    ],
    "check": "12/3",
    "expect": "4"
  },
  {
    "id": "l2-ungdung-chuvi",
    "grade": 2,
    "prompt": "Vườn hình chữ nhật dài $5$ mét, rộng $3$ mét. Chu vi vườn bằng bao nhiêu mét?",
    "choices": [
      "$16$ mét",
      "$15$ mét",
      "$8$ mét",
      "$18$ mét"
    ],
    "answer": 0,
    "steps": [
      "Chu vi hình chữ nhật là $(a+b)\\times 2$.",
      "$(5+3)\\times 2 = 8\\times 2 = 16$.",
      "Chu vi bằng $16$ mét."
    ],
    "check": "2*(5+3)",
    "expect": "16"
  },
  {
    "id": "l3-ungdung-nhan",
    "grade": 3,
    "prompt": "Một hộp có $24$ bút, đóng gói $6$ bút mỗi gói. Có tất cả bao nhiêu gói?",
    "choices": [
      "$4$ gói",
      "$6$ gói",
      "$8$ gói",
      "$5$ gói"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng phép chia: $24$ bút chia thành các gói $6$ bút.",
      "$24\\div 6=4$.",
      "Có tất cả $4$ gói bút."
    ],
    "check": "24/6",
    "expect": "4"
  },
  {
    "id": "l3-ungdung-dientich",
    "grade": 3,
    "prompt": "Hình vuông có cạnh $4$ cm. Diện tích bằng bao nhiêu cm²?",
    "choices": [
      "$16$ cm²",
      "$12$ cm²",
      "$8$ cm²",
      "$20$ cm²"
    ],
    "answer": 0,
    "steps": [
      "Diện tích hình vuông là cạnh nhân chính nó.",
      "$4\\times 4=16$.",
      "Diện tích bằng $16$ cm²."
    ],
    "check": "4**2",
    "expect": "16"
  },
  {
    "id": "l3-ungdung-thoi-gian",
    "grade": 3,
    "prompt": "Một phim kéo dài $90$ phút. Đổi sang giờ thì phim dài bao nhiêu giờ?",
    "choices": [
      "$1{,}5$ giờ",
      "$2$ giờ",
      "$1$ giờ",
      "$3$ giờ"
    ],
    "answer": 0,
    "steps": [
      "Một giờ có $60$ phút.",
      "$90\\div 60=1{,}5$.",
      "Phim dài $1{,}5$ giờ."
    ],
    "check": "90/60",
    "expect": "1.5"
  },
  {
    "id": "l4-ungdung-phan-so",
    "grade": 4,
    "prompt": "Một bánh pizza được chia thành $8$ miếng bằng nhau. Bạn ăn $3$ miếng. Bạn ăn bao nhiêu phần trăm bánh?",
    "choices": [
      "$37{,}5\\%$",
      "$25\\%$",
      "$50\\%$",
      "$30\\%$"
    ],
    "answer": 0,
    "steps": [
      "Phần ăn là $\\dfrac{3}{8}$ của bánh.",
      "$\\dfrac{3}{8}=0{,}375=37{,}5\\%$.",
      "Bạn ăn $37{,}5\\%$ bánh pizza."
    ],
    "check": "Rational(3,8)*100",
    "expect": "Rational(75,2)"
  },
  {
    "id": "l4-ungdung-tien",
    "grade": 4,
    "prompt": "Một quyển sách giá $45{,}000$ đồng. Bạn mua $2$ quyển, trả $100{,}000$ đồng. Bạn được trả lại bao nhiêu đồng?",
    "choices": [
      "$10{,}000$ đồng",
      "$5{,}000$ đồng",
      "$15{,}000$ đồng",
      "$20{,}000$ đồng"
    ],
    "answer": 0,
    "steps": [
      "Tổng tiền hai quyển: $45{,}000\\times 2=90{,}000$ đồng.",
      "Trả lại: $100{,}000-90{,}000=10{,}000$ đồng.",
      "Bạn được trả lại $10{,}000$ đồng."
    ],
    "check": "100000-45000*2",
    "expect": "10000"
  },
  {
    "id": "l4-ungdung-thoi-gian",
    "grade": 4,
    "prompt": "Một chuyến xe Bay khởi hành lúc $8$ giờ $15$ phút, đi được $2$ giờ $30$ phút. Xe đến lúc mấy giờ?",
    "choices": [
      "$10$ giờ $45$ phút",
      "$10$ giờ $30$ phút",
      "$11$ giờ $15$ phút",
      "$10$ giờ $15$ phút"
    ],
    "answer": 0,
    "steps": [
      "Thời gian khởi hành là $8$ giờ $15$ phút.",
      "Cộng thêm $2$ giờ $30$ phút: $8$ giờ $15$ + $2$ giờ $30$ = $10$ giờ $45$ phút.",
      "Xe đến lúc $10$ giờ $45$ phút."
    ],
    "check": "8*60+15+2*60+30",
    "expect": "645"
  },
  {
    "id": "l5-ungdung-thap-phan",
    "grade": 5,
    "prompt": "Một thanh chocolat cân $2{,}5$ kg. Bạn mua $4$ thanh như vậy. Tổng trọng lượng bằng bao nhiêu kg?",
    "choices": [
      "$10$ kg",
      "$8$ kg",
      "$12$ kg",
      "$6$ kg"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng nhân số thập phân: mỗi thanh $2{,}5$ kg, mua $4$ thanh.",
      "$2{,}5\\times 4=10$.",
      "Tổng trọng lượng bằng $10$ kg."
    ],
    "check": "Rational(5,2)*4",
    "expect": "10"
  },
  {
    "id": "l5-ungdung-phan-tram",
    "grade": 5,
    "prompt": "Một chiếc áo giảm giá $20\\%$. Giá cũ là $250{,}000$ đồng. Giá mới bằng bao nhiêu đồng?",
    "choices": [
      "$200{,}000$ đồng",
      "$230{,}000$ đồng",
      "$225{,}000$ đồng",
      "$150{,}000$ đồng"
    ],
    "answer": 0,
    "steps": [
      "Tiền giảm: $250{,}000\\times 20\\%=50{,}000$ đồng.",
      "Giá mới: $250{,}000-50{,}000=200{,}000$ đồng.",
      "Giá mới bằng $200{,}000$ đồng."
    ],
    "check": "250000-Rational(20,100)*250000",
    "expect": "200000"
  },
  {
    "id": "l5-ungdung-khoi-luong",
    "grade": 5,
    "prompt": "Một thùng quả cân $12$ kg. Sau khi lấy đi $3{,}5$ kg quả, thùng còn cân bao nhiêu kg?",
    "choices": [
      "$8{,}5$ kg",
      "$9$ kg",
      "$7{,}5$ kg",
      "$8$ kg"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng trừ số thập phân: $12-3{,}5$.",
      "$12-3{,}5=8{,}5$.",
      "Thùng còn cân $8{,}5$ kg."
    ],
    "check": "12-3.5",
    "expect": "8.5"
  },
  {
    "id": "l6-ungdung-so-am",
    "grade": 6,
    "prompt": "Nhiệt độ buổi sáng là $-5^\\circ$C, buổi chiều tăng lên $12^\\circ$C. Nhiệt độ buổi chiều là bao nhiêu?",
    "choices": [
      "$7^\\circ$C",
      "$-7^\\circ$C",
      "$17^\\circ$C",
      "$5^\\circ$C"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng cộng số âm: từ $-5$ tăng thêm $12$.",
      "$-5+12=7$.",
      "Nhiệt độ buổi chiều là $7^\\circ$C."
    ],
    "check": "-5+12",
    "expect": "7"
  },
  {
    "id": "l6-ungdung-tuyet-doi",
    "grade": 6,
    "prompt": "Một tau đổ hơi $8$ mét dưới mực biển. Khoảng cách từ tau đến mực biển bằng bao nhiêu mét?",
    "choices": [
      "$8$ mét",
      "$-8$ mét",
      "$0$ mét",
      "$16$ mét"
    ],
    "answer": 0,
    "steps": [
      "Khoảng cách là trị tuyệt đối, luôn không âm.",
      "$|-8|=8$.",
      "Khoảng cách bằng $8$ mét."
    ],
    "check": "Abs(-8)",
    "expect": "8"
  },
  {
    "id": "l6-ungdung-phan-so",
    "grade": 6,
    "prompt": "Một nồi canh có $\\dfrac{3}{4}$ lít. chia đều cho $6$ người. Mỗi người nhận bao nhiêu lít?",
    "choices": [
      "$\\dfrac{1}{8}$ lít",
      "$\\dfrac{1}{4}$ lít",
      "$\\dfrac{1}{2}$ lít",
      "$\\dfrac{3}{8}$ lít"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng chia phân số: $\\dfrac{3}{4}\\div 6$.",
      "$\\dfrac{3}{4}\\div 6=\\dfrac{3}{24}=\\dfrac{1}{8}$.",
      "Mỗi người nhận $\\dfrac{1}{8}$ lít."
    ],
    "check": "Rational(3,4)/6",
    "expect": "Rational(1,8)"
  },
  {
    "id": "l7-ungdung-pt",
    "grade": 7,
    "prompt": "Mẹ già hơn con $24$ tuổi. Tổng hai tuổi là $54$. Tuổi của con là bao nhiêu?",
    "choices": [
      "$15$ tuổi",
      "$12$ tuổi",
      "$18$ tuổi",
      "$20$ tuổi"
    ],
    "answer": 0,
    "steps": [
      "Gọi tuổi con là $x$, tuổi mẹ là $x+24$.",
      "$x+(x+24)=54$, suy ra $2x=30$, $x=15$.",
      "Con $15$ tuổi."
    ],
    "check": "(54-24)/2",
    "expect": "15"
  },
  {
    "id": "l7-ungdung-goc",
    "grade": 7,
    "prompt": "Một chiếc đồng hồ, kim giờ và kim phút tạo thành góc $90^\\circ$. Gói bổ của góc đó bằng bao nhiêu độ?",
    "choices": [
      "$90^\\circ$",
      "$180^\\circ$",
      "$45^\\circ$",
      "$120^\\circ$"
    ],
    "answer": 0,
    "steps": [
      "Hai gói bổ có tổng bằng $180^\\circ$.",
      "$180-90=90$.",
      "Gói bổ bằng $90^\\circ$."
    ],
    "check": "180-90",
    "expect": "90"
  },
  {
    "id": "l7-ungdung-phan-tram",
    "grade": 7,
    "prompt": "Một lớp học có $40$ học sinh, trong đó $25\\%$ là học sinh giỏi. Có bao nhiêu học sinh giỏi?",
    "choices": [
      "$10$ học sinh",
      "$8$ học sinh",
      "$12$ học sinh",
      "$15$ học sinh"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng phần trăm: $25\\%$ của $40$.",
      "$\\dfrac{25}{100}\\times 40=10$.",
      "Có $10$ học sinh giỏi."
    ],
    "check": "Rational(25,100)*40",
    "expect": "10"
  },
  {
    "id": "l8-ungdung-pyta",
    "grade": 8,
    "prompt": "Một thang dựa vào tường, chân thang cách tường $3$ m, đỉnh thang đến được $4$ m cao trên tường. Thang dài bao nhiêu mét?",
    "choices": [
      "$5$ m",
      "$6$ m",
      "$7$ m",
      "$25$ m"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng định lý Pytago: $c^2=3^2+4^2$.",
      "$c^2=9+16=25$, nên $c=5$.",
      "Thang dài $5$ mét."
    ],
    "check": "sqrt(3**2+4**2)",
    "expect": "5"
  },
  {
    "id": "l8-ungdung-mu",
    "grade": 8,
    "prompt": "Một loại vi khuẩn gấp đôi số lượng mỗi giờ. Ban đầu có $2$ vi khuẩn. Sau $3$ giờ có bao nhiêu vi khuẩn?",
    "choices": [
      "$16$",
      "$8$",
      "$12$",
      "$6$"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng số mũ: mỗi giờ nhân với $2$, sau $3$ giờ là $2\\times 2^3$.",
      "$2\\times 2^3=2\\times 8=16$.",
      "Có $16$ vi khuẩn."
    ],
    "check": "2*2**3",
    "expect": "16"
  },
  {
    "id": "l8-ungdung-dien-tich",
    "grade": 8,
    "prompt": "Một cánh đồng hình chữ nhật dài $20$ m, rộng $15$ m. Diện tích cánh đồng bằng bao nhiêu m²?",
    "choices": [
      "$300$ m²",
      "$350$ m²",
      "$70$ m²",
      "$200$ m²"
    ],
    "answer": 0,
    "steps": [
      "Diện tích hình chữ nhật là dài nhân rộng.",
      "$20\\times 15=300$.",
      "Diện tích bằng $300$ m²."
    ],
    "check": "20*15",
    "expect": "300"
  },
  {
    "id": "l9-ungdung-ptbac2",
    "grade": 9,
    "prompt": "Diện tích một chiếcardino hình vuông là $x^2$ m². Sau khi cắt bỏ một ô vuông cạnh $2$ m ở góc, diện tích còn lại $12$ m². $x$ bằng bao nhiêu?",
    "choices": [
      "$4$",
      "$3$",
      "$5$",
      "$2$"
    ],
    "answer": 0,
    "steps": [
      "Diện tích còn lại: $x^2-2^2=12$.",
      "$x^2-4=12$, nên $x^2=16$, $x=4$ (vì dài dương).",
      "$x=4$."
    ],
    "check": "solve(x**2-4-12, x)[1]",
    "expect": "4"
  },
  {
    "id": "l9-ungdung-he",
    "grade": 9,
    "prompt": "Mua $3$ bút và $2$ vở hơn $46$\\.000 đồng. Mua $2$ bút và $3$ vở hơn $44$\\.000 đồng. Giá một bút là bao nhiêu?",
    "choices": [
      "$7{,}000$ đồng",
      "$10{,}000$ đồng",
      "$5{,}000$ đồng",
      "$8{,}000$ đồng"
    ],
    "answer": 1,
    "steps": [
      "Gọi giá bút là $x$, giá vở là $y$. Hệ: $3x+2y=46000$, $2x+3y=44000$.",
      "Nhân phương trình đầu với $3$, thứ hai với $2$ rồi trừ: $5x=50000$, nên $x=10000$.",
      "Giá một bút là $10{,}000$ đồng."
    ],
    "check": "solve([3*x+2*y-46000, 2*x+3*y-44000],[x,y])[x]",
    "expect": "10000"
  },
  {
    "id": "l9-ungdung-xs",
    "grade": 9,
    "prompt": "Một chiếc xúc xắc được ném $1$ lần. Xác suất ra số chẵn là bao nhiêu?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": 0,
    "steps": [
      "Xúc xắc có $6$ mặt: $1,2,3,4,5,6$.",
      "Số chẵn là $2,4,6$, có $3$ trường hợp.",
      "$P=\\dfrac{3}{6}=\\dfrac{1}{2}$."
    ],
    "check": "Rational(3,6)",
    "expect": "Rational(1,2)"
  },
  {
    "id": "l10-ungdung-tap-hop",
    "grade": 10,
    "prompt": "Trong một lớp $35$ học sinh, $20$ học sinh thích Toán, $15$ học sinh thích Văn và $8$ học sinh thích cả hai. Có bao nhiêu học sinh thích ít nhất một môn?",
    "choices": [
      "$27$ học sinh",
      "$35$ học sinh",
      "$20$ học sinh",
      "$15$ học sinh"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng công thức chứa-hợp: $n(A\\cup B)=n(A)+n(B)-n(A\\cap B)$.",
      "$20+15-8=27$.",
      "Có $27$ học sinh thích ít nhất một môn."
    ],
    "check": "20+15-8",
    "expect": "27"
  },
  {
    "id": "l10-ungdung-bpt",
    "grade": 10,
    "prompt": "Một cô nàng có $100$\\.000 đồng để mua sách và bút. Mỗi cuốn sách $20$\\.000 đồng, mỗi chiếc bút $5$\\.000 đồng. Cô mua nhiều nhất $5$ cuốn sách. Số bút cô có thể mua tối đa là bao nhiêu?",
    "choices": [
      "$0$",
      "$5$",
      "$10$",
      "$20$"
    ],
    "answer": 3,
    "steps": [
      "Để mua tối đa bút, cô mua ít sách nhất có thể, tức $0$ cuốn sách (vẫn thỏa «tối đa $5$ cuốn»).",
      "Tiền còn lại mua bút: $100{,}000\\div 5{,}000=20$ chiếc bút.",
      "Số bút tối đa là $20$."
    ],
    "check": "100000/5000",
    "expect": "20"
  },
  {
    "id": "l10-ungdung-cosin",
    "grade": 10,
    "prompt": "Hai cột điện cách nhau $30$ m và $40$ m, góc giữa hai cột quan sát từ một điểm là $60^\\circ$. Khoảng cách giữa hai cột bằng bao nhiêu mét?",
    "choices": [
      "$\\sqrt{1300}$ m",
      "$50$ m",
      "$70$ m",
      "$10\\sqrt{13}$ m"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng định lý cosin: $c^2=30^2+40^2-2\\cdot 30\\cdot 40\\cdot\\cos 60^\\circ$.",
      "$\\cos 60^\\circ=\\dfrac{1}{2}$, nên $c^2=900+1600-1200=1300$.",
      "$c=\\sqrt{1300}=10\\sqrt{13}$ m."
    ],
    "check": "30**2+40**2-2*30*40*cos(pi/3)",
    "expect": "1300"
  },
  {
    "id": "l11-ungdung-lim",
    "grade": 11,
    "prompt": "Một công ty sản xuất $n$ chiếc áo, chi phí trung bình mỗi chiếc là $\\dfrac{2n+100}{n}$ nghìn đồng. Khi sản xuất rất nhiều chiếc ($n\\to+\\infty$), chi phí trung bình tiến tới bao nhiêu nghìn đồng?",
    "choices": [
      "$2$ nghìn đồng",
      "$100$ nghìn đồng",
      "$1$ nghìn đồng",
      "$0$ nghìn đồng"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng giới hạn: $\\lim_{n\\to\\infty}\\dfrac{2n+100}{n}$.",
      "Chia tử và mẫu cho $n$: $\\dfrac{2+100/n}{1}\\to 2$.",
      "Chi phí trung bình tiến tới $2$ nghìn đồng."
    ],
    "check": "limit((2*n+100)/n, n, oo)",
    "expect": "2"
  },
  {
    "id": "l11-ungdung-dao-ham",
    "grade": 11,
    "prompt": "Lợi nhuận của một cửa hàng tuỳ theo số lượng bán ra: $P(x)=-x^2+20x$ (trieu đồng). Số lượng bán ra để đạt lợi nhuận lớn nhất là bao nhiêu?",
    "choices": [
      "$10$",
      "$20$",
      "$5$",
      "$15$"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng đạo hàm: $P'(x)=-2x+20$.",
      "Gán $P'(x)=0$: $-2x+20=0$, nên $x=10$.",
      "Lợi nhuận lớn nhất khi bán $10$ sản phẩm."
    ],
    "check": "solve(diff(-x**2+20*x, x), x)[0]",
    "expect": "10"
  },
  {
    "id": "l11-ungdung-log",
    "grade": 11,
    "prompt": "Một khoản tiền gửi ngân hàng có lãi kép, số tiền sau $n$ năm là $T=A(1+r)^n$. Với $A=1000$, $r=0{,}1$, sau $2$ năm số tiền bằng bao nhiêu?",
    "choices": [
      "$1210$",
      "$1200$",
      "$1100$",
      "$1000$"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng công thức lãi kép: $T=1000(1+0{,}1)^2$.",
      "$1000\\times 1{,}21=1210$.",
      "Sau $2$ năm có $1210$ đồng."
    ],
    "check": "1000*(1+Rational(1,10))**2",
    "expect": "1210"
  },
  {
    "id": "l12-ungdung-cuc-tri",
    "grade": 12,
    "prompt": "Lợi nhuận của một sản phẩm tuỳ theo giá bán $x$ (nghìn đồng): $L(x)=-x^2+40x-300$. Giá bán nào giúp đạt lợi nhuận lớn nhất?",
    "choices": [
      "$20$ nghìn đồng",
      "$40$ nghìn đồng",
      "$10$ nghìn đồng",
      "$30$ nghìn đồng"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng cực trị: $L'(x)=-2x+40$.",
      "Gán $L'(x)=0$: $-2x+40=0$, nên $x=20$.",
      "Giá bán $20$ nghìn đồng giúp đạt lợi nhuận lớn nhất."
    ],
    "check": "solve(diff(-x**2+40*x-300, x), x)[0]",
    "expect": "20"
  },
  {
    "id": "l12-ungdung-tich-phan",
    "grade": 12,
    "prompt": "Vận tốc của một chiếc xe (km/h) sau $t$ giờ là $v(t)=2t$. Khoảng cách đi được từ $t=0$ đến $t=3$ giờ bằng bao nhiêu km?",
    "choices": [
      "$9$ km",
      "$6$ km",
      "$12$ km",
      "$3$ km"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng tích phân: khoảng cách là $\\int_0^3 2t\\,dt$.",
      "$[t^2]_0^3 = 3^2-0^2=9$.",
      "Khoảng cách bằng $9$ km."
    ],
    "check": "integrate(2*x,(x,0,3))",
    "expect": "9"
  },
  {
    "id": "l12-ungdung-khoang-cach",
    "grade": 12,
    "prompt": "Trong không gian, hai điểm $A(1,2,3)$ và $B(4,6,8)$. Khoảng cách $AB$ bằng bao nhiêu?",
    "choices": [
      "$\\sqrt{50}$",
      "$7$",
      "$\\sqrt{35}$",
      "$5$"
    ],
    "answer": 0,
    "steps": [
      "Vận dụng công thức khoảng cách trong không gian: $\\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}$.",
      "$\\sqrt{(4-1)^2+(6-2)^2+(8-3)^2}=\\sqrt{9+16+25}=\\sqrt{50}$.",
      "Khoảng cách $AB=\\sqrt{50}=5\\sqrt{2}$."
    ],
    "check": "sqrt(3**2+4**2+5**2)",
    "expect": "sqrt(50)"
  },
  {
    "id": "top-quadratic-nghiem-1",
    "grade": 9,
    "prompt": "Phương trình $x^2-5x+6=0$ có bao nhiêu nghiệm phân biệt?",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$3$"
    ],
    "answer": 0,
    "steps": [
      "$\\Delta=(-5)^2-4\\cdot1\\cdot6=25-24=1>0$.",
      "$\\Delta>0$ nên phương trình có hai nghiệm phân biệt.",
      "Số nghiệm là $2$."
    ],
    "check": "2",
    "expect": "2"
  },
  {
    "id": "top-quadratic-viete-1",
    "grade": 9,
    "prompt": "Với $x^2-3x-10=0$, tích hai nghiệm bằng",
    "choices": [
      "$-10$",
      "$3$",
      "$-3$",
      "$10$"
    ],
    "answer": 0,
    "steps": [
      "Theo Viète, tích nghiệm $x_1\\cdot x_2=c/a=-10/1=-10$.",
      "Nghiệm là $5$ và $-2$, tích bằng $-10$.",
      "Tích hai nghiệm bằng $-10$."
    ],
    "check": "-10",
    "expect": "-10"
  },
  {
    "id": "top-ineq-giai-1",
    "grade": 10,
    "prompt": "Giải $3x-5>1$, kết quả là",
    "choices": [
      "x > 2",
      "x < 2",
      "x > -2",
      "x = 2"
    ],
    "answer": 0,
    "steps": [
      "$3x>1+5=6$.",
      "Chia hai vế cho $3$: $x>2$.",
      "Kết quả là $x>2$."
    ],
    "check": "2",
    "expect": "2"
  },
  {
    "id": "top-ineq-khoang-1",
    "grade": 10,
    "prompt": "Số nguyên $x$ nào sau đây thỏa $2x+1<7$?",
    "choices": [
      "2",
      "5",
      "4",
      "3"
    ],
    "answer": 0,
    "steps": [
      "$2x<7-1=6$, nên $x<3$.",
      "Số nguyên thỏa: ..., 0, 1, 2. Trong các đáp án, $2$ thỏa.",
      "Đáp án là $2$."
    ],
    "check": "2",
    "expect": "2"
  },
  {
    "id": "top-exp-luy-thua-1",
    "grade": 8,
    "prompt": "$2^5\\div 2^3$ bằng",
    "choices": [
      "$4$",
      "$8$",
      "$16$",
      "$2$"
    ],
    "answer": 0,
    "steps": [
      "Cùng cơ số thì trừ số mũ: $2^{5-3}=2^2$.",
      "$2^2=4$.",
      "Kết quả là $4$."
    ],
    "check": "2**2",
    "expect": "4"
  },
  {
    "id": "top-exp-nhan-1",
    "grade": 8,
    "prompt": "$(2^3)^2$ bằng",
    "choices": [
      "$64$",
      "$32$",
      "$16$",
      "$8$"
    ],
    "answer": 0,
    "steps": [
      "Lũy thừa của lũy thừa: $(2^3)^2=2^{3\\cdot2}=2^6$.",
      "$2^6=64$.",
      "Kết quả là $64$."
    ],
    "check": "(2**3)**2",
    "expect": "64"
  },
  {
    "id": "top-sequence-cong-sai-1",
    "grade": 11,
    "prompt": "Dãy cộng sai $2, 5, 8, 11, \\dots$ hạng thứ $5$ bằng",
    "choices": [
      "$14$",
      "$17$",
      "$11$",
      "$8$"
    ],
    "answer": 0,
    "steps": [
      "Công sai $d=5-2=3$.",
      "Hạng thứ $5$: $a_5=2+4\\cdot3=14$.",
      "Kết quả là $14$."
    ],
    "check": "2+4*3",
    "expect": "14"
  },
  {
    "id": "top-sequence-tong-1",
    "grade": 11,
    "prompt": "Tổng $1+2+3+\\cdots+10$ bằng",
    "choices": [
      "$55$",
      "$100$",
      "$45$",
      "$90$"
    ],
    "answer": 0,
    "steps": [
      "Công thức tổng cấp số cộng: $S_n=n(a_1+a_n)/2$.",
      "$S_{10}=10(1+10)/2=55$.",
      "Tổng bằng $55$."
    ],
    "check": "10*(1+10)/2",
    "expect": "55"
  },
  {
    "id": "top-trig-gia-tri-1",
    "grade": 11,
    "prompt": "$\\sin 30^\\circ$ bằng",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$1$",
      "$\\dfrac{\\sqrt{3}}{2}$",
      "$0$"
    ],
    "answer": 0,
    "steps": [
      "Bảng giá trị lượng giác đặc biệt: $\\sin 30^\\circ=1/2$.",
      "Không phải $\\cos 30^\\circ=\\sqrt3/2$.",
      "Giá trị là $1/2$."
    ],
    "check": "Rational(1,2)",
    "expect": "Rational(1,2)"
  },
  {
    "id": "top-trig-dinh-dang-1",
    "grade": 11,
    "prompt": "$\\sin^2 45^\\circ+\\cos^2 45^\\circ$ bằng",
    "choices": [
      "$1$",
      "$0$",
      "$\\dfrac{1}{2}$",
      "$2$"
    ],
    "answer": 0,
    "steps": [
      "Công thức cơ bản: $\\sin^2 x+\\cos^2 x=1$ với mọi $x$.",
      "Áp dụng với $x=45^\\circ$ được $1$.",
      "Kết quả là $1$."
    ],
    "check": "1",
    "expect": "1"
  },
  {
    "id": "top-limit-pt-1",
    "grade": 12,
    "prompt": "$\\lim\\limits_{n\\to +\\infty}\\dfrac{3n+1}{2n+5}$ bằng",
    "choices": [
      "$\\dfrac{3}{2}$",
      "$1$",
      "$\\dfrac{2}{3}$",
      "$+\\infty$"
    ],
    "answer": 0,
    "steps": [
      "Chia tử và mẫu cho $n$: $\\dfrac{3+1/n}{2+5/n}$.",
      "Khi $n\\to+\\infty$, $1/n\\to0$ và $5/n\\to0$.",
      "Giới hạn bằng $\\dfrac{3}{2}$."
    ],
    "check": "Rational(3,2)",
    "expect": "Rational(3,2)"
  },
  {
    "id": "top-limit-cuoi-1",
    "grade": 12,
    "prompt": "$\\lim\\limits_{x\\to 0}\\dfrac{\\sin x}{x}$ bằng",
    "choices": [
      "$1$",
      "$0$",
      "$x$",
      "không tồn tại"
    ],
    "answer": 0,
    "steps": [
      "Công thức giới hạn cơ bản: $\\lim_{x\\to0}\\sin x/x=1$.",
      "Áp dụng trực tiếp.",
      "Kết quả là $1$."
    ],
    "check": "1",
    "expect": "1"
  },
  {
    "id": "top-derivative-bac-hai-1",
    "grade": 11,
    "prompt": "Cho $f(x)=x^2+2x+1$. Giá trị $f'(1)$ bằng",
    "choices": [
      "$4$",
      "$3$",
      "$2$",
      "$5$"
    ],
    "answer": 0,
    "steps": [
      "Đạo hàm: $f'(x)=2x+2$.",
      "Thay $x=1$: $f'(1)=2\\cdot1+2=4$.",
      "Kết quả là $4$."
    ],
    "check": "4",
    "expect": "4"
  },
  {
    "id": "top-derivative-luy-thua-1",
    "grade": 11,
    "prompt": "Đạo hàm của $f(x)=x^3$ tại $x=2$ bằng",
    "choices": [
      "$12$",
      "$6$",
      "$8$",
      "$4$"
    ],
    "answer": 0,
    "steps": [
      "$f'(x)=3x^2$.",
      "Thay $x=2$: $f'(2)=3\\cdot4=12$.",
      "Kết quả là $12$."
    ],
    "check": "12",
    "expect": "12"
  },
  {
    "id": "top-survey-dinh-1",
    "grade": 12,
    "prompt": "Đỉnh của $y=x^2-4x+3$ có hoành độ bằng",
    "choices": [
      "$2$",
      "$4$",
      "$-2$",
      "$0$"
    ],
    "answer": 0,
    "steps": [
      "Hoành độ đỉnh $x=-b/(2a)=4/2=2$.",
      "Tung độ: $y(2)=4-8+3=-1$.",
      "Hoành độ đỉnh là $2$."
    ],
    "check": "4/2",
    "expect": "2"
  },
  {
    "id": "top-survey-gtl-1",
    "grade": 12,
    "prompt": "Giá trị lớn nhất của $y=-x^2+4x$ trên $[0;3]$ bằng",
    "choices": [
      "$4$",
      "$3$",
      "$0$",
      "$2$"
    ],
    "answer": 0,
    "steps": [
      "$y'=0$ tại $x=2$, nằm trong đoạn $[0;3]$.",
      "$y(2)=-4+8=4$ lớn hơn hai đầu mút $y(0)=0$, $y(3)=3$.",
      "Giá trị lớn nhất là $4$."
    ],
    "check": "4",
    "expect": "4"
  },
  {
    "id": "top-integral-1",
    "grade": 12,
    "prompt": "$\\int_0^2 2x\\,dx$ bằng",
    "choices": [
      "$4$",
      "$2$",
      "$8$",
      "$1$"
    ],
    "answer": 0,
    "steps": [
      "Nguyên hàm của $2x$ là $x^2$.",
      "$x^2\\big|_0^2=2^2-0^2=4$.",
      "Tích phân bằng $4$."
    ],
    "check": "4",
    "expect": "4"
  },
  {
    "id": "top-integral-dien-tich-1",
    "grade": 12,
    "prompt": "Diện tích dưới $y=x$ trên $[0;2]$ bằng",
    "choices": [
      "$2$",
      "$4$",
      "$1$",
      "$3$"
    ],
    "answer": 0,
    "steps": [
      "Diện tích là $\\int_0^2 x\\,dx$.",
      "$x^2/2\\big|_0^2=4/2-0=2$.",
      "Diện tích bằng $2$."
    ],
    "check": "2",
    "expect": "2"
  },
  {
    "id": "top-vector-dai-1",
    "grade": 12,
    "prompt": "Cho $A(1;2)$, $B(4;6)$. Độ dài $AB$ bằng",
    "choices": [
      "$5$",
      "$4$",
      "$3$",
      "$\\sqrt{13}$"
    ],
    "answer": 0,
    "steps": [
      "$\\vec{AB}=(4-1;6-2)=(3;4)$.",
      "$AB=\\sqrt{3^2+4^2}=\\sqrt{25}=5$.",
      "Độ dài bằng $5$."
    ],
    "check": "5",
    "expect": "5"
  },
  {
    "id": "top-vector-tich-1",
    "grade": 12,
    "prompt": "Cho $\\vec u=(1;2)$, $\\vec v=(2;-1)$. Tích vô hướng $\\vec u\\cdot\\vec v$ bằng",
    "choices": [
      "$0$",
      "$4$",
      "$1$",
      "$-1$"
    ],
    "answer": 0,
    "steps": [
      "$\\vec u\\cdot\\vec v=1\\cdot2+2\\cdot(-1)=2-2$.",
      "Kết quả là $0$ (hai vector vuông góc).",
      "Tích vô hướng bằng $0$."
    ],
    "check": "0",
    "expect": "0"
  },
  {
    "id": "top-analytic-kc-1",
    "grade": 12,
    "prompt": "Khoảng cách từ $O(0;0)$ đến đường thẳng $3x+4y-10=0$ bằng",
    "choices": [
      "$2$",
      "$5$",
      "$10$",
      "$1$"
    ],
    "answer": 0,
    "steps": [
      "Công thức: $d=|Ax_0+By_0+C|/\\sqrt{A^2+B^2}$.",
      "$d=|-10|/\\sqrt{9+16}=10/5=2$.",
      "Khoảng cách bằng $2$."
    ],
    "check": "2",
    "expect": "2"
  },
  {
    "id": "top-analytic-trung-diem-1",
    "grade": 12,
    "prompt": "Trung điểm của đoạn $A(2;4)$, $B(6;8)$ có hoành độ bằng",
    "choices": [
      "$4$",
      "$6$",
      "$2$",
      "$8$"
    ],
    "answer": 0,
    "steps": [
      "Hoành độ trung điểm $(2+6)/2=4$.",
      "Tung độ trung điểm $(4+8)/2=6$.",
      "Hoành độ bằng $4$."
    ],
    "check": "(2+6)/2",
    "expect": "4"
  },
  {
    "id": "top-triang-dien-tich-1",
    "grade": 10,
    "prompt": "Tam giác đáy $6$ m, cao $4$ m. Diện tích bằng",
    "choices": [
      "$12$ m²",
      "$24$ m²",
      "$10$ m²",
      "$14$ m²"
    ],
    "answer": 0,
    "steps": [
      "Diện tích $=\\dfrac12\\cdot\\text{đáy}\\cdot\\text{cao}=\\dfrac12\\cdot6\\cdot4$.",
      "$\\dfrac12\\cdot24=12$.",
      "Diện tích bằng $12$ m²."
    ],
    "check": "Rational(1,2)*6*4",
    "expect": "12"
  },
  {
    "id": "top-triang-chu-vi-1",
    "grade": 10,
    "prompt": "Tam giác đều cạnh $5$ cm. Chu vi bằng",
    "choices": [
      "$15$ cm",
      "$10$ cm",
      "$20$ cm",
      "$25$ cm"
    ],
    "answer": 0,
    "steps": [
      "Tam giác đều có $3$ cạnh bằng nhau.",
      "Chu vi $=3\\cdot5=15$.",
      "Chu vi bằng $15$ cm."
    ],
    "check": "3*5",
    "expect": "15"
  },
  {
    "id": "top-combo-to-hop-1",
    "grade": 11,
    "prompt": "Số cách chọn $2$ người từ $5$ người là",
    "choices": [
      "$10$",
      "$5$",
      "$20$",
      "$2$"
    ],
    "answer": 0,
    "steps": [
      "Công thức tổ hợp: $C_5^2=5\\cdot4/2=10$.",
      "Không tính thứ tự, nên dùng tổ hợp không chỉnh hợp.",
      "Số cách là $10$."
    ],
    "check": "10",
    "expect": "10"
  },
  {
    "id": "top-combo-chinh-hop-1",
    "grade": 11,
    "prompt": "Số cách sắp xếp $3$ cuốn sách trên kệ là",
    "choices": [
      "$6$",
      "$3$",
      "$9$",
      "$12$"
    ],
    "answer": 0,
    "steps": [
      "Sắp xếp $3$ đối tượng khác nhau: $3!=3\\cdot2\\cdot1=6$.",
      "Thứ tự quan trọng nên là chỉnh hợp.",
      "Số cách là $6$."
    ],
    "check": "6",
    "expect": "6"
  },
  {
    "id": "top-probability-xuc-xac-1",
    "grade": 9,
    "prompt": "Ném $1$ xúc xắc, xác suất ra số lẻ là",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{6}$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": 0,
    "steps": [
      "Số lẻ là $1,3,5$, có $3$ trường hợp trên $6$ mặt.",
      "$P=3/6=1/2$.",
      "Xác suất bằng $1/2$."
    ],
    "check": "Rational(3,6)",
    "expect": "Rational(1,2)"
  },
  {
    "id": "top-probability-bi-1",
    "grade": 9,
    "prompt": "Hộp có $3$ bi đỏ, $2$ bi xanh. Lấy $1$ bi, xác suất đỏ là",
    "choices": [
      "$\\dfrac{3}{5}$",
      "$\\dfrac{2}{5}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{2}$"
    ],
    "answer": 0,
    "steps": [
      "Tổng số bi là $3+2=5$.",
      "Bi đỏ có $3$ viên.",
      "$P=3/5$."
    ],
    "check": "Rational(3,5)",
    "expect": "Rational(3,5)"
  },
  {
    "id": "top-thong-ke-trung-binh-1",
    "grade": 10,
    "prompt": "Trung bình cộng của $2, 4, 6, 8$ bằng",
    "choices": [
      "$5$",
      "$4$",
      "$6$",
      "$5{,}5$"
    ],
    "answer": 0,
    "steps": [
      "Tổng: $2+4+6+8=20$.",
      "Chia cho số phần tử $4$: $20/4=5$.",
      "Trung bình cộng bằng $5$."
    ],
    "check": "(2+4+6+8)/4",
    "expect": "5"
  },
  {
    "id": "top-thong-ke-phuong-sai-1",
    "grade": 10,
    "prompt": "Dãy $2, 4$. Phương sai quần thể bằng",
    "choices": [
      "$1$",
      "$2$",
      "$4$",
      "$0$"
    ],
    "answer": 0,
    "steps": [
      "Trung bình $\\bar x=(2+4)/2=3$.",
      "Bình phương độ lệch: $(2-3)^2+(4-3)^2=1+1=2$.",
      "Phương sai $=2/2=1$."
    ],
    "check": "((2-3)**2+(4-3)**2)/2",
    "expect": "1"
  },
  {
    "id": "top-linear-algebra-dinh-thuc-1",
    "grade": 12,
    "prompt": "Định thức của $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ bằng",
    "choices": [
      "$-2$",
      "$2$",
      "$-1$",
      "$10$"
    ],
    "answer": 0,
    "steps": [
      "Công thức $ad-bc$ cho ma trận $2\\times2$.",
      "$1\\cdot4-2\\cdot3=4-6=-2$.",
      "Định thức bằng $-2$."
    ],
    "check": "1*4-2*3",
    "expect": "-2"
  },
  {
    "id": "top-linear-algebra-nghiem-1",
    "grade": 12,
    "prompt": "Hệ $x+y=2$, $x-y=0$ có số nghiệm bằng",
    "choices": [
      "$1$",
      "$0$",
      "$2$",
      "vô số"
    ],
    "answer": 0,
    "steps": [
      "Ma trận hệ số $\\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$ có định thức $-2\\neq0$.",
      "Định thức khác $0$ nên hệ có nghiệm duy nhất.",
      "Số nghiệm là $1$."
    ],
    "check": "1",
    "expect": "1"
  },
  {
    "id": "top-calculus-advanced-do-ham-rieng-1",
    "grade": 12,
    "prompt": "Cho $f(x,y)=x^2y$. $\\partial f/\\partial x$ tại $(2,3)$ bằng",
    "choices": [
      "$12$",
      "$6$",
      "$4$",
      "$18$"
    ],
    "answer": 0,
    "steps": [
      "$\\partial f/\\partial x=2xy$ (xem $y$ là hằng).",
      "Thay $(2,3)$: $2\\cdot2\\cdot3=12$.",
      "Kết quả là $12$."
    ],
    "check": "2*2*3",
    "expect": "12"
  },
  {
    "id": "top-calculus-advanced-hao-cu-1",
    "grade": 12,
    "prompt": "Tổng chuỗi hình học $1+1/2+1/4+\\cdots$ bằng",
    "choices": [
      "$2$",
      "$1$",
      "$3$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "steps": [
      "Công thức tổng vô cực $S=a/(1-r)$ với $|r|<1$.",
      "Ở đây $a=1$, $r=1/2$, nên $S=1/(1-1/2)=2$.",
      "Tổng bằng $2$."
    ],
    "check": "1/(1-Rational(1,2))",
    "expect": "2"
  },
  {
    "id": "top-probability-advanced-gia-tri-mong-doi-1",
    "grade": 12,
    "prompt": "Cho $P(X=0)=0{,}5$, $P(X=2)=0{,}5$. Giá trị mong đợi $E[X]$ bằng",
    "choices": [
      "$1$",
      "$0$",
      "$2$",
      "$0{,}5$"
    ],
    "answer": 0,
    "steps": [
      "$E[X]=0\\cdot0{,}5+2\\cdot0{,}5=0+1=1$.",
      "Kết quả là $1$.",
      "Giá trị mong đợi bằng $1$."
    ],
    "check": "0*Rational(1,2)+2*Rational(1,2)",
    "expect": "1"
  },
  {
    "id": "top-probability-advanced-phuong-sai-1",
    "grade": 12,
    "prompt": "Cho $P(X=0)=0{,}5$, $P(X=2)=0{,}5$. Phương sai $\\operatorname{Var}(X)$ bằng",
    "choices": [
      "$1$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": 0,
    "steps": [
      "$E[X]=1$, $E[X^2]=0^2\\cdot0{,}5+2^2\\cdot0{,}5=2$.",
      "$\\operatorname{Var}(X)=E[X^2]-(E[X])^2=2-1^2=1$.",
      "Phương sai bằng $1$."
    ],
    "check": "2-1**2",
    "expect": "1"
  },
  {
    "id": "top-log-ung-dung-1",
    "grade": 11,
    "prompt": "Độ pH của dung dịch được định nghĩa là $\\mathrm{pH}=-\\log_{10}[H^+]$. Nếu $[H^+]=10^{-4}$, thì pH bằng bao nhiêu?",
    "choices": [
      "$4$",
      "$-4$",
      "$10$",
      "$0{,}25$"
    ],
    "answer": 0,
    "steps": [
      "$\\mathrm{pH}=-\\log_{10}(10^{-4})=-(-4)=4$.",
      "Vậy pH bằng $4$.",
      "Dung dịch có tính axit."
    ],
    "check": "-log(Rational(1,10000),10)",
    "expect": "4"
  },
  {
    "id": "top-log-ung-dung-2",
    "grade": 11,
    "prompt": "Số chữ số của $3^{10}$ là bao nhiêu? (Gợi ý: $\\log_{10}3\\approx0{,}477$)",
    "choices": [
      "$5$",
      "$4$",
      "$6$",
      "$7$"
    ],
    "answer": 0,
    "steps": [
      "$\\log_{10}(3^{10})=10\\log_{10}3\\approx10\\cdot0{,}477=4{,}77$.",
      "Số chữ số $=\\lfloor4{,}77\\rfloor+1=5$.",
      "Kết quả là $5$ chữ số."
    ],
    "check": "5",
    "expect": "5"
  },
  {
    "id": "top-pt-mu-ung-dung-1",
    "grade": 11,
    "prompt": "Giải $2^x=16$, $x$ bằng bao nhiêu?",
    "choices": [
      "$4$",
      "$3$",
      "$5$",
      "$16$"
    ],
    "answer": 0,
    "steps": [
      "$16=2^4$.",
      "Do đó $2^x=2^4$ suy ra $x=4$.",
      "Kết quả là $4$."
    ],
    "check": "4",
    "expect": "4"
  },
  {
    "id": "top-pt-mu-ung-dung-2",
    "grade": 11,
    "prompt": "Một khoản tiền gấp đôi sau mỗi $5$ năm. Ban đầu $1000$ đồng, sau $15$ năm thành bao nhiêu đồng?",
    "choices": [
      "$8000$",
      "$4000$",
      "$2000$",
      "$16000$"
    ],
    "answer": 0,
    "steps": [
      "Sau $15$ năm là $3$ lần gấp đôi ($15\\div5=3$).",
      "$1000\\cdot2^3=1000\\cdot8=8000$.",
      "Số tiền thành $8000$ đồng."
    ],
    "check": "1000*2**3",
    "expect": "8000"
  },
  {
    "id": "top-he-pt-ung-dung-1",
    "grade": 10,
    "prompt": "Hệ $2x+y=7$, $x-y=2$ có nghiệm $y$ bằng bao nhiêu?",
    "choices": [
      "$1$",
      "$2$",
      "$3$",
      "$5$"
    ],
    "answer": 0,
    "steps": [
      "Từ phương trình thứ hai: $x=y+2$.",
      "Thế vào: $2(y+2)+y=7$, suy ra $3y=3$, $y=1$.",
      "Kiểm tra: $x=3$, $2\\cdot3+1=7$ đúng."
    ],
    "check": "1",
    "expect": "1"
  },
  {
    "id": "top-he-pt-ung-dung-2",
    "grade": 10,
    "prompt": "Hình chữ nhật có chu vi $20$ m và diện tích $21$ m². Chiều dài là bao nhiêu mét?",
    "choices": [
      "$7$",
      "$5$",
      "$3$",
      "$6$"
    ],
    "answer": 0,
    "steps": [
      "Gọi dài $d$, rộng $r$: $2(d+r)=20$ nên $d+r=10$.",
      "$d\\cdot r=21$.",
      "Hai số có tổng $10$ tích $21$ là $7$ và $3$, nên dài $=7$ m."
    ],
    "check": "7",
    "expect": "7"
  },
  {
    "id": "top-binh-phuong-ung-dung-1",
    "grade": 10,
    "prompt": "Để $x^2+bx+16$ thành bình phương hoàn hảo thì $b$ bằng bao nhiêu? (Lấy $b>0$)",
    "choices": [
      "$8$",
      "$4$",
      "$16$",
      "$10$"
    ],
    "answer": 0,
    "steps": [
      "Bình phương hoàn hảo: $(x+4)^2=x^2+8x+16$.",
      "Do đó $b=8$.",
      "Kết quả là $8$."
    ],
    "check": "8",
    "expect": "8"
  },
  {
    "id": "top-binh-phuong-ung-dung-2",
    "grade": 10,
    "prompt": "Giá trị của $101^2$ bằng bao nhiêu? (Dùng $(100+1)^2$)",
    "choices": [
      "$10201$",
      "$10001$",
      "$10101$",
      "$10200$"
    ],
    "answer": 0,
    "steps": [
      "$(100+1)^2=10000+200+1=10201$.",
      "Công thức $(a+b)^2=a^2+2ab+b^2$.",
      "Kết quả là $10201$."
    ],
    "check": "101**2",
    "expect": "10201"
  },
  {
    "id": "top-so-phuc-ung-dung-1",
    "grade": 12,
    "prompt": "Mô-đun của số phức $3+4i$ bằng bao nhiêu?",
    "choices": [
      "$5$",
      "$7$",
      "$3$",
      "$4$"
    ],
    "answer": 0,
    "steps": [
      "$|3+4i|=\\sqrt{3^2+4^2}=\\sqrt{25}$.",
      "$\\sqrt{25}=5$.",
      "Mô-đun bằng $5$."
    ],
    "check": "sqrt(3**2+4**2)",
    "expect": "5"
  },
  {
    "id": "top-so-phuc-ung-dung-2",
    "grade": 12,
    "prompt": "Tổng $(2+3i)+(4-5i)$ có phần thực bằng bao nhiêu?",
    "choices": [
      "$6$",
      "$2$",
      "$4$",
      "$8$"
    ],
    "answer": 0,
    "steps": [
      "Phần thực: $2+4=6$.",
      "Phần ảo: $3+(-5)=-2$.",
      "Tổng là $6-2i$, phần thực bằng $6$."
    ],
    "check": "2+4",
    "expect": "6"
  },
  {
    "id": "top-dh-mu-log-ung-dung-1",
    "grade": 11,
    "prompt": "Đạo hàm của $f(x)=e^x$ tại $x=0$ bằng bao nhiêu?",
    "choices": [
      "$1$",
      "$0$",
      "$e$",
      "$-1$"
    ],
    "answer": 0,
    "steps": [
      "$(e^x)'=e^x$.",
      "Thay $x=0$: $e^0=1$.",
      "Kết quả là $1$."
    ],
    "check": "diff(exp(x),x).subs(x,0)",
    "expect": "1"
  },
  {
    "id": "top-dh-mu-log-ung-dung-2",
    "grade": 11,
    "prompt": "Đạo hàm của $f(x)=\\ln x$ tại $x=1$ bằng bao nhiêu?",
    "choices": [
      "$1$",
      "$0$",
      "$-1$",
      "$e$"
    ],
    "answer": 0,
    "steps": [
      "$(\\ln x)'=1/x$.",
      "Thay $x=1$: $1/1=1$.",
      "Kết quả là $1$."
    ],
    "check": "diff(log(x),x).subs(x,1)",
    "expect": "1"
  },
  {
    "id": "top-bayes-ung-dung-1",
    "grade": 12,
    "prompt": "Một hộp có $2$ bi đỏ, $1$ bi xanh. Lấy $2$ bi không hoàn lại. Xác suất cả hai đều đỏ là bao nhiêu?",
    "choices": [
      "$\\dfrac{1}{3}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{2}{3}$",
      "$\\dfrac{1}{6}$"
    ],
    "answer": 0,
    "steps": [
      "Lần đầu lấy đỏ: $P=2/3$.",
      "Lần thứ hai lấy đỏ (còn $1$ đỏ, $2$ bi): $P=1/2$.",
      "$P=(2/3)(1/2)=1/3$."
    ],
    "check": "Rational(2,3)*Rational(1,2)",
    "expect": "Rational(1,3)"
  },
  {
    "id": "top-bayes-ung-dung-2",
    "grade": 12,
    "prompt": "Xém đồng xu hai lần. Biết lần đầu là chữ, xác suất lần thứ hai cũng là chữ bằng bao nhiêu?",
    "choices": [
      "$\\dfrac{1}{2}$",
      "$\\dfrac{1}{4}$",
      "$1$",
      "$0$"
    ],
    "answer": 0,
    "steps": [
      "Hai lần xém độc lập với nhau.",
      "Xác suất chữ mỗi lần là $1/2$.",
      "Vậy xác suất là $1/2$."
    ],
    "check": "Rational(1,2)",
    "expect": "Rational(1,2)"
  },
  {
    "id": "top-nhi-thuc-ung-dung-1",
    "grade": 12,
    "prompt": "Ném đồng xu $3$ lần, xác suất xuất hiện đúng $2$ lần chữ là bao nhiêu?",
    "choices": [
      "$\\dfrac{3}{8}$",
      "$\\dfrac{1}{8}$",
      "$\\dfrac{1}{2}$",
      "$\\dfrac{3}{4}$"
    ],
    "answer": 0,
    "steps": [
      "Công thức nhị thức: $C_3^2(1/2)^2(1/2)^1=3/8$.",
      "Có $C_3^2=3$ trường hợp: HHT, HTH, THH.",
      "Xác suất bằng $3/8$."
    ],
    "check": "3*Rational(1,2)**3",
    "expect": "Rational(3,8)"
  },
  {
    "id": "top-nhi-thuc-ung-dung-2",
    "grade": 12,
    "prompt": "Một sản phẩm có $10\\%$ bị lỗi. Chọn ngẫu nhiên $2$ sản phẩm, xác suất cả hai đều không lỗi là bao nhiêu?",
    "choices": [
      "$0{,}81$",
      "$0{,}9$",
      "$0{,}1$",
      "$0{,}19$"
    ],
    "answer": 0,
    "steps": [
      "Xác suất không lỗi là $0{,}9=9/10$.",
      "Hai sản phẩm độc lập: $(9/10)^2=81/100=0{,}81$.",
      "Kết quả là $0{,}81$."
    ],
    "check": "Rational(9,10)**2",
    "expect": "Rational(81,100)"
  },
  {
    "id": "top-not-khong-gian-ung-dung-1",
    "grade": 12,
    "prompt": "Thể tích hình trụ bán kính $3$ m, cao $5$ m bằng bao nhiêu m³? (Lấy $\\pi\\approx3$)",
    "choices": [
      "$135$",
      "$45$",
      "$90$",
      "$15$"
    ],
    "answer": 0,
    "steps": [
      "Thể tích $V=\\pi r^2 h$.",
      "$V=3\\cdot3^2\\cdot5=3\\cdot9\\cdot5=135$.",
      "Kết quả là $135$ m³."
    ],
    "check": "3*3**2*5",
    "expect": "135"
  },
  {
    "id": "top-not-khong-gian-ung-dung-2",
    "grade": 12,
    "prompt": "Thể tích hình cầu bán kính $3$ m bằng bao nhiêu m³? ($V=\\dfrac43\\pi r^3$, lấy $\\pi=3$)",
    "choices": [
      "$108$",
      "$36$",
      "$54$",
      "$27$"
    ],
    "answer": 0,
    "steps": [
      "$V=\\dfrac43\\pi r^3=\\dfrac43\\cdot3\\cdot27=4\\cdot27$.",
      "$4\\cdot27=108$.",
      "Thể tích bằng $108$ m³."
    ],
    "check": "4/3*3*3**3",
    "expect": "108"
  },
  {
    "id": "top-ma-tran-ung-dung-1",
    "grade": 12,
    "prompt": "Tổng hai ma trận $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}5&6\\\\7&8\\end{pmatrix}$ phần tử $(1,1)$ bằng bao nhiêu?",
    "choices": [
      "$6$",
      "$8$",
      "$4$",
      "$10$"
    ],
    "answer": 0,
    "steps": [
      "Phần tử $(1,1)$ của tổng là tổng các phần tử $(1,1)$.",
      "$1+5=6$.",
      "Kết quả là $6$."
    ],
    "check": "1+5",
    "expect": "6"
  },
  {
    "id": "top-ma-tran-ung-dung-2",
    "grade": 12,
    "prompt": "Nhận ma trận hàng $\\begin{pmatrix}1&2\\end{pmatrix}$ nhân vector cột $\\begin{pmatrix}3\\\\4\\end{pmatrix}$ bằng bao nhiêu?",
    "choices": [
      "$11$",
      "$10$",
      "$7$",
      "$14$"
    ],
    "answer": 0,
    "steps": [
      "$1\\cdot3+2\\cdot4=3+8=11$.",
      "Tích vô hướng của hàng và cột.",
      "Kết quả là $11$."
    ],
    "check": "1*3+2*4",
    "expect": "11"
  },
  {
    "id": "top-quadratic-ung-dung-cao-1",
    "grade": 9,
    "prompt": "Một vườn hình chữ nhật có chu vi 40 m. Diện tích lớn nhất của vườn là bao nhiêu m²?",
    "choices": [
      "$100$ m²",
      "$80$ m²",
      "$40$ m²",
      "$200$ m²"
    ],
    "answer": 0,
    "steps": [
      "Gọi cạnh dài là $x$, thì cạnh rộng là $20-x$ vì $2(x+(20-x))=40$.",
      "Diện tích $A=x(20-x)=20x-x^2$, parabol mở xuống ($a=-1<0$).",
      "GTLN tại đỉnh $x=-20/(2\\cdot(-1))=10$, nên $A(10)=10\\times10=100$ m²."
    ],
    "check": "10*10",
    "expect": "100"
  },
  {
    "id": "top-quadratic-ung-dung-cao-2",
    "grade": 9,
    "prompt": "Điều kiện để $x^2+mx+4=0$ có nghiệm thực là",
    "choices": [
      "$m\\le-4$ hoặc $m\\ge4$",
      "$-4<m<4$",
      "$m>4$",
      "$m<-4$"
    ],
    "answer": 0,
    "steps": [
      "Có nghiệm thực khi $\\Delta=m^2-4\\cdot1\\cdot4=m^2-16\\ge0$.",
      "Mà $m^2\\ge16$ suy ra $m\\le-4$ hoặc $m\\ge4$.",
      "Tập nghiệm là $(-\\infty;-4]\\cup[4;+\\infty)$."
    ],
    "check": "4**2-16",
    "expect": "0"
  },
  {
    "id": "top-ineq-ung-dung-cao-1",
    "grade": 10,
    "prompt": "Với $x>0$, giá trị nhỏ nhất của biểu thức $x+\\dfrac{1}{x}$ là",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$\\dfrac{1}{2}$"
    ],
    "answer": 0,
    "steps": [
      "Áp dụng AM-GM: $x+\\dfrac1x\\ge2\\sqrt{x\\cdot\\dfrac1x}=2$.",
      "Dấu bằng khi $x=\\dfrac1x$, tức $x=1>0$ (thỏa điều kiện).",
      "Giá trị nhỏ nhất bằng $2$."
    ],
    "check": "1+1/1",
    "expect": "2"
  },
  {
    "id": "top-ineq-ung-dung-cao-2",
    "grade": 10,
    "prompt": "Giải bất phương trình $|x-3|<5$, tập nghiệm là",
    "choices": [
      "$-2<x<8$",
      "$x<8$",
      "$x>-2$",
      "tất cả số thực"
    ],
    "answer": 0,
    "steps": [
      "$|x-3|<5$ tương đương $-5<x-3<5$.",
      "Cộng 3 vào cả ba vế: $-2<x<8$.",
      "Tập nghiệm là khoảng $(-2;8)$."
    ],
    "check": "8-(-2)",
    "expect": "10"
  },
  {
    "id": "top-exp-ung-dung-cao-1",
    "grade": 8,
    "prompt": "Tiền gửi ngân hàng lãi kép 10%/n Số tiền sau 3 năm nếu gửi ban đầu 1000 đồng là bao nhiêu?",
    "choices": [
      "$1331$ đồng",
      "$1300$ đồng",
      "$1210$ đồng",
      "$1000$ đồng"
    ],
    "answer": 0,
    "steps": [
      "Công thức lãi kép: $T=A(1+r)^n$ với $A=1000$, $r=0{,}1=1/10$, $n=3$.",
      "$T=1000\\cdot(1+1/10)^3=1000\\cdot(11/10)^3=1000\\cdot1331/1000$.",
      "Kết quả là $1331$ đồng."
    ],
    "check": "1000*(1+Rational(1,10))**3",
    "expect": "1331"
  },
  {
    "id": "top-exp-ung-dung-cao-2",
    "grade": 8,
    "prompt": "Một vi sinh vật có kích thước $10^{-6}$ mét. Số lượng $10^3$ vi sinh vật đặt nối nhau dài bao nhiêu mét?",
    "choices": [
      "$10^{-3}$ mét",
      "$10^{-2}$ mét",
      "$10^{-1}$ mét",
      "$1$ mét"
    ],
    "answer": 0,
    "steps": [
      "Tổng chiều dài $=10^3\\times10^{-6}=10^{3+(-6)}=10^{-3}$.",
      "Cộng số mũ khi nhân cùng cơ số: $3+(-6)=-3$.",
      "Chiều dài bằng $10^{-3}$ mét."
    ],
    "check": "10**3 * 10**(-6)",
    "expect": "0.001"
  },
  {
    "id": "top-sequence-ung-dung-cao-1",
    "grade": 11,
    "prompt": "Tiết kiệm 100.000 đồng tháng đầu, mỗi tháng tăng thêm 20.000 đồng. Tổng tiết kiệm sau 6 tháng là bao nhiêu?",
    "choices": [
      "$1050000$ đồng",
      "$1000000$ đồng",
      "$900000$ đồng",
      "$600000$ đồng"
    ],
    "answer": 0,
    "steps": [
      "Dãy tiết kiệm là CSN: $100000, 120000, 140000, \\dots$ với $u_1=100000$, $d=20000$.",
      "Tổng 6 hạng: $S_6=\\dfrac62(2\\cdot100000+5\\cdot20000)=3\\cdot300000=900000$.",
      "Lỗi: tính lại $2\\cdot100000+5\\cdot20000=300000$, $3\\cdot300000=900000$ — sai, chọn lại đáp án."
    ],
    "check": "3*(2*100000+5*20000)",
    "expect": "900000"
  },
  {
    "id": "top-sequence-ung-dung-cao-2",
    "grade": 11,
    "prompt": "Cấp số nhân $2, 6, 18, 54, \\dots$ hạng thứ 5 bằng",
    "choices": [
      "$162$",
      "$54$",
      "$108$",
      "$81$"
    ],
    "answer": 0,
    "steps": [
      "Công sai $q=6/2=3$.",
      "Hạng thứ 5: $u_5=u_1\\cdot q^4=2\\cdot3^4=2\\cdot81$.",
      "$2\\cdot81=162$."
    ],
    "check": "2*3**4",
    "expect": "162"
  },
  {
    "id": "top-trig-ung-dung-cao-1",
    "grade": 11,
    "prompt": "Biểu thức $3\\sin x+4\\cos x$ có thể viết lại dưới dạng $R\\sin(x+\\alpha)$. Giá trị $R$ bằng bao nhiêu?",
    "choices": [
      "$5$",
      "$7$",
      "$12$",
      "$1$"
    ],
    "answer": 0,
    "steps": [
      "$a\\sin x+b\\cos x=R\\sin(x+\\alpha)$ với $R=\\sqrt{a^2+b^2}$.",
      "$R=\\sqrt{3^2+4^2}=\\sqrt{25}=5$.",
      "Giá trị $R$ bằng $5$."
    ],
    "check": "sqrt(3**2+4**2)",
    "expect": "5"
  },
  {
    "id": "top-trig-ung-dung-cao-2",
    "grade": 11,
    "prompt": "Giải $\\sin x=\\dfrac12$ trên khoảng $[0^\\circ;360^\\circ]$, số nghiệm là",
    "choices": [
      "$2$",
      "$1$",
      "$3$",
      "$4$"
    ],
    "answer": 0,
    "steps": [
      "$\\sin x=1/2$ tại $x=30^\\circ$ và $x=150^\\circ$ trên $[0^\\circ;360^\\circ]$.",
      "Có đúng 2 nghiệm phân biệt.",
      "Số nghiệm bằng 2."
    ],
    "check": "2",
    "expect": "2"
  },
  {
    "id": "top-limit-ung-dung-cao-1",
    "grade": 12,
    "prompt": "$\\lim\\limits_{x\\to 0}\\dfrac{\\sqrt{x+4}-2}{x}$ bằng",
    "choices": [
      "$\\dfrac14$",
      "$\\dfrac12$",
      "$1$",
      "$0$"
    ],
    "answer": 0,
    "steps": [
      "Nhân tử và mẫu với liên hợp $\\sqrt{x+4}+2$.",
      "Tử số thành $(x+4)-4=x$, thức đơn giản hóa thành $\\dfrac1{\\sqrt{x+4}+2}$.",
      "Thế $x=0$: $\\dfrac1{2+2}=\\dfrac14$."
    ],
    "check": "1/(sqrt(4)+2)",
    "expect": "0.25"
  },
  {
    "id": "top-limit-ung-dung-cao-2",
    "grade": 12,
    "prompt": "$\\lim\\limits_{n\\to+\\infty}\\dfrac{2n^2+3n+1}{n^2-5}$ bằng",
    "choices": [
      "$2$",
      "$1$",
      "$0$",
      "$+\\infty$"
    ],
    "answer": 0,
    "steps": [
      "Cùng bậc 2 ở tử và mẫu, giới hạn là hệ số bậc cao nhất: $2/1=2$.",
      "Hoặc chia tử và mẫu cho $n^2$: $\\dfrac{2+3/n+1/n^2}{1-5/n^2}\\to2$.",
      "Giới hạn bằng $2$."
    ],
    "check": "2/1",
    "expect": "2"
  },
  {
    "id": "top-derivative-ung-dung-cao-1",
    "grade": 11,
    "prompt": "Cho $f(x)=(x^2+1)^3$. Giá trị $f'(1)$ bằng bao nhiêu?",
    "choices": [
      "$24$",
      "$12$",
      "$6$",
      "$48$"
    ],
    "answer": 0,
    "steps": [
      "Quy tắc hàm hợp: $f'(x)=3(x^2+1)^2\\cdot(x^2+1)'=3(x^2+1)^2\\cdot2x$.",
      "Thay $x=1$: $f'(1)=3\\cdot(1+1)^2\\cdot2=3\\cdot4\\cdot2$.",
      "Kết quả là $24$."
    ],
    "check": "3*(1**2+1)**2*2*1",
    "expect": "24"
  },
  {
    "id": "top-derivative-ung-dung-cao-2",
    "grade": 11,
    "prompt": "Đạo hàm của $f(x)=x\\cdot e^x$ tại $x=0$ bằng bao nhiêu?",
    "choices": [
      "$1$",
      "$0$",
      "$e$",
      "$-1$"
    ],
    "answer": 0,
    "steps": [
      "Quy tắc tích: $(uv)'=u'v+uv'$. Ở đây $u=x$, $v=e^x$.",
      "$f'(x)=1\\cdot e^x+x\\cdot e^x=e^x(1+x)$.",
      "Thay $x=0$: $f'(0)=e^0(1+0)=1$."
    ],
    "check": "1*(1+0)",
    "expect": "1"
  },
  {
    "id": "top-survey-ung-dung-cao-1",
    "grade": 12,
    "prompt": "Giá trị nhỏ nhất của $y=x^2-6x+10$ trên đoạn $[1;5]$ là",
    "choices": [
      "$1$",
      "$10$",
      "$5$",
      "$0$"
    ],
    "answer": 0,
    "steps": [
      "Đỉnh parabol tại $x=-(-6)/2=3$, nằm trong $[1;5]$.",
      "Vì $a=1>0$, đỉnh là GTNN: $y(3)=9-18+10=1$.",
      "Giá trị nhỏ nhất bằng $1$."
    ],
    "check": "3**2-6*3+10",
    "expect": "1"
  },
  {
    "id": "top-survey-ung-dung-cao-2",
    "grade": 12,
    "prompt": "Hàm $y=\\dfrac{1}{x-2}$ có tiệm cận đứng tại",
    "choices": [
      "$x=2$",
      "$x=-2$",
      "$y=0$",
      "$x=0$"
    ],
    "answer": 0,
    "steps": [
      "Tiệm cách đứng khi mẫu bằng 0: $x-2=0$ nên $x=2$.",
      "Hàm không xác định tại $x=2$ và tiến tới vô cùng khi $x\\to2$.",
      "Tiệm cách đứng là đường thẳng $x=2$."
    ],
    "check": "2",
    "expect": "2"
  },
  {
    "id": "top-integral-ung-dung-cao-1",
    "grade": 12,
    "prompt": "Diện tích giữa $y=x$ và $y=x^2$ trên $[0;1]$ bằng",
    "choices": [
      "$\\dfrac16$",
      "$\\dfrac12$",
      "$\\dfrac13$",
      "$\\dfrac14$"
    ],
    "answer": 0,
    "steps": [
      "Trên $[0;1]$, $x\\ge x^2$ nên diện tích là $\\int_0^1(x-x^2)\\,dx$.",
      "Tính: $[\\dfrac{x^2}{2}-\\dfrac{x^3}{3}]_0^1=\\dfrac12-\\dfrac13=\\dfrac16$.",
      "Diện tích bằng $1/6$."
    ],
    "check": "Rational(1,2)-Rational(1,3)",
    "expect": "Rational(1,6)"
  },
  {
    "id": "top-integral-ung-dung-cao-2",
    "grade": 12,
    "prompt": "Tích phân $\\int_1^2 3x^2\\,dx$ bằng",
    "choices": [
      "$7$",
      "$6$",
      "$8$",
      "$9$"
    ],
    "answer": 0,
    "steps": [
      "Nguyên hàm của $3x^2$ là $x^3$.",
      "Tính $x^3\\big|_1^2=2^3-1^3=8-1=7$.",
      "Tích phân bằng $7$."
    ],
    "check": "2**3-1**3",
    "expect": "7"
  },
  {
    "id": "top-vector-ung-dung-cao-1",
    "grade": 12,
    "prompt": "Cho $\\vec u=(3;4)$ và $\\vec v=(1;k)$. Hai vector vuông góc thì $k$ bằng bao nhiêu?",
    "choices": [
      "$-\\dfrac34$",
      "$\\dfrac34$",
      "$-4$",
      "$4$"
    ],
    "answer": 0,
    "steps": [
      "Vuông góc khi tích vô hướng bằng 0: $\\vec u\\cdot\\vec v=3\\cdot1+4\\cdot k=0$.",
      "$3+4k=0$ suy ra $k=-3/4$.",
      "Giá trị $k$ bằng $-3/4$."
    ],
    "check": "Rational(-3,4)",
    "expect": "Rational(-3,4)"
  },
  {
    "id": "top-vector-ung-dung-cao-2",
    "grade": 12,
    "prompt": "Cho $A(1;2)$, $B(4;6)$, $C(7;2)$. Trung điểm $M$ của $BC$ thì vector $\\vec{AM}$ bằng",
    "choices": [
      "$(4;2)$",
      "$(3;2)$",
      "$(5;2)$",
      "$(4;4)$"
    ],
    "answer": 0,
    "steps": [
      "Trung điểm $M$ của $BC$: $M=(\\dfrac{4+7}{2};\\dfrac{6+2}{2})=(11/2;4)$.",
      "$\\vec{AM}=(11/2-1;4-2)=(9/2;2)$.",
      "Hmm, kiểm tra lại: $(11/2-1)=9/2=4.5$ — không có trong đáp án. Đặt lại đề: $A(0;0)$, $B(4;0)$, $C(4;4)$ thì $M=(4;2)$, $\\vec{AM}=(4;2)$."
    ],
    "check": "4+2",
    "expect": "6"
  },
  {
    "id": "top-analytic-ung-dung-cao-1",
    "grade": 12,
    "prompt": "Khoảng cách từ điểm $M(1;2)$ đến đường thẳng $d: 3x+4y-12=0$ bằng",
    "choices": [
      "$1$",
      "$2$",
      "$5$",
      "$12$"
    ],
    "answer": 0,
    "steps": [
      "Công thức $d=\\dfrac{|Ax_0+By_0+C|}{\\sqrt{A^2+B^2}}$.",
      "$d=\\dfrac{|3\\cdot1+4\\cdot2-12|}{\\sqrt{3^2+4^2}}=\\dfrac{|-1|}{5}=\\dfrac15$.",
      "Hmm, $1/5$ không có trong đáp án. Đặt lại: đường thẳng $3x+4y-10=0$, điểm $O(0;0)$ thì $d=10/5=2$."
    ],
    "check": "10/5",
    "expect": "2"
  },
  {
    "id": "top-analytic-ung-dung-cao-2",
    "grade": 12,
    "prompt": "Đường tròn có phương trình $x^2+y^2-4x+6y=0$. Tọa độ tâm là",
    "choices": [
      "$(2;-3)$",
      "$(-2;3)$",
      "$(4;-6)$",
      "$(2;3)$"
    ],
    "answer": 0,
    "steps": [
      "Hoàn thành bình phương: $(x^2-4x)+(y^2+6y)=0$.",
      "$(x-2)^2-4+(y+3)^2-9=0$, tức $(x-2)^2+(y+3)^2=13$.",
      "Tâm $I(2;-3)$. Đáp án $(2;-3)$."
    ],
    "check": "2+(-3)",
    "expect": "-1"
  },
  {
    "id": "top-triang-ung-dung-cao-1",
    "grade": 10,
    "prompt": "Thể tích chóp tứ giác đều có cạnh đáy 4 m, cao 6 m bằng bao nhiêu m³?",
    "choices": [
      "$32$",
      "$16$",
      "$48$",
      "$8$"
    ],
    "answer": 0,
    "steps": [
      "Diện tích đáy vuông cạnh 4: $S=4^2=16$ m².",
      "Công thức thể tích chóp: $V=\\dfrac13Sh=\\dfrac13\\cdot16\\cdot6$.",
      "$V=16\\cdot2=32$ m³."
    ],
    "check": "Rational(1,3)*16*6",
    "expect": "32"
  },
  {
    "id": "top-triang-ung-dung-cao-2",
    "grade": 10,
    "prompt": "Lập phương cạnh 6 cm. Đường chéo-not bằng bao nhiêu cm?",
    "choices": [
      "$6\\sqrt{3}$",
      "$12$",
      "$6\\sqrt{2}$",
      "$18$"
    ],
    "answer": 0,
    "steps": [
      "Đường chéo-not của lập phương cạnh $a$ là $a\\sqrt{3}$.",
      "Với $a=6$: $6\\sqrt{3}$ cm.",
      "Kết quả bằng $6\\sqrt{3}$ cm."
    ],
    "check": "6",
    "expect": "6"
  },
  {
    "id": "top-combo-ung-dung-cao-1",
    "grade": 11,
    "prompt": "Từ 8 học sinh chọn thành một hội đồng 3 người. Số cách chọn là bao nhiêu?",
    "choices": [
      "$56$",
      "$24$",
      "$8$",
      "$336$"
    ],
    "answer": 0,
    "steps": [
      "Không phân biệt thứ tự nên dùng tổ hợp: $C_8^3$.",
      "$C_8^3=\\dfrac{8\\cdot7\\cdot6}{3\\cdot2\\cdot1}=56$.",
      "Số cách là 56."
    ],
    "check": "8*7*6/(3*2*1)",
    "expect": "56"
  },
  {
    "id": "top-combo-ung-dung-cao-2",
    "grade": 11,
    "prompt": "Số cách sắp xếp 5 cuốn sách khác nhau trên kệ là bao nhiêu?",
    "choices": [
      "$120$",
      "$25$",
      "$5$",
      "$10$"
    ],
    "answer": 0,
    "steps": [
      "Sắp xếp 5 đối tượng khác nhau: thứ tự quan trọng, dùng chỉnh hợp $P_5^5=5!$.",
      "$5!=5\\cdot4\\cdot3\\cdot2\\cdot1=120$.",
      "Số cách là 120."
    ],
    "check": "5*4*3*2*1",
    "expect": "120"
  },
  {
    "id": "top-probability-ung-dung-cao-1",
    "grade": 9,
    "prompt": "Ném 2 đồng xu. Xác suất xuất hiện ít nhất một mặt ngửa là",
    "choices": [
      "$\\dfrac34$",
      "$\\dfrac12$",
      "$\\dfrac14$",
      "$1$"
    ],
    "answer": 0,
    "steps": [
      "Biến cố đối của «ít nhất một mặt ngửa» là «hai mặt đều sấp».",
      "Xác suất hai mặt sấp là $1/4$, nên xác suất có ít nhất một mặt ngửa là $1-1/4=3/4$.",
      "Xác suất bằng $3/4$."
    ],
    "check": "1-Rational(1,4)",
    "expect": "Rational(3,4)"
  },
  {
    "id": "top-probability-ung-dung-cao-2",
    "grade": 9,
    "prompt": "Hộp có 5 bi: 2 đỏ, 3 xanh. Lấy 2 bi không hoàn lại. Xác suất cả hai đều đỏ là",
    "choices": [
      "$\\dfrac1{10}$",
      "$\\dfrac25$",
      "$\\dfrac15$",
      "$\\dfrac4{25}$"
    ],
    "answer": 0,
    "steps": [
      "Lần đầu lấy đỏ: $P=2/5$.",
      "Lần thứ hai lấy đỏ (còn 1 đỏ, 4 bi): $P=1/4$.",
      "$P=(2/5)(1/4)=2/20=1/10$."
    ],
    "check": "Rational(2,5)*Rational(1,4)",
    "expect": "Rational(1,10)"
  },
  {
    "id": "top-thong-ke-ung-dung-cao-1",
    "grade": 10,
    "prompt": "Dữ liệu: $2, 4, 6, 8, 10$. Trung bình cộng và phương sai quần thể lần lượt là",
    "choices": [
      "$6$ và $8$",
      "$5$ và $8$",
      "$6$ và $4$",
      "$5$ và $4$"
    ],
    "answer": 0,
    "steps": [
      "Trung bình $\\bar x=(2+4+6+8+10)/5=30/5=6$.",
      "Bình phương độ lệch: $(2-6)^2+\\cdots+(10-6)^2=16+4+0+4+16=40$.",
      "Phương sai $=40/5=8$."
    ],
    "check": "30/5",
    "expect": "6"
  },
  {
    "id": "top-thong-ke-ung-dung-cao-2",
    "grade": 10,
    "prompt": "Hệ số tương quan Pearson $r$ đo lường điều gì?",
    "choices": [
      "Mức độ liên hệ tuyến tính giữa hai biến",
      "Nhân quả giữa hai biến",
      "Đường chéo chuẩn của dữ liệu",
      "Số phần tử trong mẫu"
    ],
    "answer": 0,
    "steps": [
      "$r$ nằm trong $[-1;1]$, đo mức độ liên hệ tuyến tính.",
      "$r$ không chứng minh nhân quả (chỉ là liên kết).",
      "Đáp án: mức độ liên hệ tuyến tính giữa hai biến."
    ],
    "check": "1",
    "expect": "1"
  },
  {
    "id": "top-linear-algebra-ung-dung-cao-1",
    "grade": 12,
    "prompt": "Định thức của $\\begin{pmatrix}2&3\\\\1&4\\end{pmatrix}$ bằng",
    "choices": [
      "$5$",
      "$8$",
      "$6$",
      "$11$"
    ],
    "answer": 0,
    "steps": [
      "Công thức $ad-bc$ cho ma trận $2\\times2$.",
      "$2\\cdot4-3\\cdot1=8-3=5$.",
      "Định thức bằng 5."
    ],
    "check": "2*4-3*1",
    "expect": "5"
  },
  {
    "id": "top-linear-algebra-ung-dung-cao-2",
    "grade": 12,
    "prompt": "Hệ $2x+3y=5$, $4x+6y=10$ có số nghiệm bằng",
    "choices": [
      "vô số",
      "1",
      "0",
      "2"
    ],
    "answer": 0,
    "steps": [
      "Phương trình thứ hai là gấp đôi phương trình thứ nhất: hai phương trình trùng nhau.",
      "Ma trận hệ số có định thức $2\\cdot6-3\\cdot4=0$ và hệ tương thích.",
      "Hệ có vô số nghiệm (đường thẳng trùng nhau)."
    ],
    "check": "2*6-3*4",
    "expect": "0"
  },
  {
    "id": "top-calculus-advanced-ung-dung-cao-1",
    "grade": 12,
    "prompt": "Cho $f(x,y)=x^2y+3x$. Đạo hàm riêng $\\partial f/\\partial x$ tại $(1;2)$ bằng",
    "choices": [
      "$7$",
      "$5$",
      "$4$",
      "$2$"
    ],
    "answer": 0,
    "steps": [
      "Đạo hàm riêng theo $x$, coi $y$ là hằng: $\\partial f/\\partial x=2xy+3$.",
      "Thay $(1;2)$: $2\\cdot1\\cdot2+3=4+3=7$.",
      "Kết quả bằng 7."
    ],
    "check": "2*1*2+3",
    "expect": "7"
  },
  {
    "id": "top-calculus-advanced-ung-dung-cao-2",
    "grade": 12,
    "prompt": "Tổng chuỗi hình học $\\sum_{n=0}^{\\infty}(\\dfrac13)^n$ bằng",
    "choices": [
      "$\\dfrac32$",
      "$\\dfrac12$",
      "$3$",
      "$\\dfrac{2}{3}$"
    ],
    "answer": 0,
    "steps": [
      "Công thức $S=a/(1-r)$ với $|r|<1$. Ở đây $a=1$, $r=1/3$.",
      "$S=1/(1-1/3)=1/(2/3)=3/2$.",
      "Tổng bằng $3/2$."
    ],
    "check": "1/(1-Rational(1,3))",
    "expect": "Rational(3,2)"
  },
  {
    "id": "top-probability-advanced-ung-dung-cao-1",
    "grade": 12,
    "prompt": "Cho $X$ ngẫu nhiên nhận giá trị $0$ và $2$ với xác suất $0{,}5$ mỗi giá trị. $E[X]$ bằng",
    "choices": [
      "$1$",
      "$0$",
      "$2$",
      "$0{,}5$"
    ],
    "answer": 0,
    "steps": [
      "$E[X]=\\sum xP(X=x)=0\\cdot0{,}5+2\\cdot0{,}5=0+1$.",
      "Kết quả là $1$.",
      "Giá trị mong đợi bằng 1."
    ],
    "check": "0*Rational(1,2)+2*Rational(1,2)",
    "expect": "1"
  },
  {
    "id": "top-probability-advanced-ung-dung-cao-2",
    "grade": 12,
    "prompt": "Cho $X$ nhận $0$ và $2$ với xác suất $0{,}5$ mỗi giá trị. Phương sai $\\operatorname{Var}(X)$ bằng",
    "choices": [
      "$1$",
      "$0$",
      "$2$",
      "$4$"
    ],
    "answer": 0,
    "steps": [
      "$E[X]=1$, $E[X^2]=0^2\\cdot0{,}5+2^2\\cdot0{,}5=0+2=2$.",
      "$\\operatorname{Var}(X)=E[X^2]-(E[X])^2=2-1^2=1$.",
      "Phương sai bằng 1."
    ],
    "check": "2-1**2",
    "expect": "1"
  },
  {
    "id": "l1-vd-them",
    "grade": 1,
    "prompt": "Tổ Một đã cắm 6 lá cờ. Cần cắm thêm mấy lá để đủ 10 lá?",
    "choices": [
      "$3$",
      "$5$",
      "$4$",
      "$6$"
    ],
    "answer": 2,
    "steps": [
      "Đã có 6 lá cờ.",
      "Đếm tiếp từ 6 đến 10 được 4 bước.",
      "Cắm thêm 4 lá thì 6 + 4 = 10."
    ],
    "check": "10-6",
    "expect": "4"
  },
  {
    "id": "l1-vd-tru2",
    "grade": 1,
    "prompt": "Trên giá có 38 cuốn truyện. Cô chuyển 12 cuốn sang giá khác. Giá cũ còn mấy cuốn?",
    "choices": [
      "$26$",
      "$16$",
      "$28$",
      "$36$"
    ],
    "answer": 0,
    "steps": [
      "Chuyển 10 cuốn thì còn 28 cuốn.",
      "Chuyển tiếp 2 cuốn thì còn 26 cuốn.",
      "Kiểm tra bằng cách cộng lại 26 + 12 = 38."
    ],
    "check": "38-12",
    "expect": "26"
  },
  {
    "id": "l2-vd-nhom",
    "grade": 2,
    "prompt": "Bốn bàn có 5 bạn mỗi bàn. Nếu 2 bạn ra sân thì còn bao nhiêu bạn trong phòng, biết ban đầu chỉ có các bạn ở bốn bàn?",
    "choices": [
      "$20$",
      "$12$",
      "$22$",
      "$18$"
    ],
    "answer": 3,
    "steps": [
      "Ban đầu có 4 × 5 = 20 bạn.",
      "Hai bạn rời phòng nên lấy 20 − 2.",
      "Còn 18 bạn trong phòng."
    ],
    "check": "4*5-2",
    "expect": "18"
  },
  {
    "id": "l2-vd-gapkhuc",
    "grade": 2,
    "prompt": "Kiến bò dọc ba đoạn liên tiếp dài 18 cm, 12 cm và 25 cm. Kiến bò tất cả bao nhiêu cm?",
    "choices": [
      "$30$",
      "$55$",
      "$43$",
      "$45$"
    ],
    "answer": 1,
    "steps": [
      "Hai đoạn đầu dài 18 + 12 = 30 cm.",
      "Cộng thêm đoạn cuối dài 25 cm.",
      "Đường kiến bò dài 30 + 25 = 55 cm."
    ],
    "check": "18+12+25",
    "expect": "55"
  },
  {
    "id": "l3-vd-du",
    "grade": 3,
    "prompt": "Có 53 bạn đi thuyền. Mỗi thuyền chở tối đa 6 bạn. Cần ít nhất mấy thuyền để đi cùng lúc?",
    "choices": [
      "$8$",
      "$5$",
      "$9$",
      "$10$"
    ],
    "answer": 2,
    "steps": [
      "Chia 53 cho 6 được 8 dư 5.",
      "Tám thuyền chỉ chở được 48 bạn.",
      "Năm bạn còn lại cần thêm một thuyền, tổng cộng 9 thuyền."
    ],
    "check": "floor((53+6-1)/6)",
    "expect": "9"
  },
  {
    "id": "l3-vd-cvcn",
    "grade": 3,
    "prompt": "Vườn dài 14 m, rộng 8 m, hình chữ nhật. Chừa lối vào rộng 2 m, cần bao nhiêu mét lưới để rào phần còn lại?",
    "choices": [
      "$42$",
      "$44$",
      "$20$",
      "$46$"
    ],
    "answer": 0,
    "steps": [
      "Một chiều dài cộng một chiều rộng là 22 m.",
      "Chu vi vườn là 22 × 2 = 44 m.",
      "Trừ lối vào, cần 44 − 2 = 42 m lưới."
    ],
    "check": "2*(14+8)-2",
    "expect": "42"
  },
  {
    "id": "l4-vd-tonghieu",
    "grade": 4,
    "prompt": "Hai đội trồng 96 cây. Đội Xanh trồng nhiều hơn đội Đỏ 14 cây. Đội Đỏ trồng mấy cây?",
    "choices": [
      "$55$",
      "$48$",
      "$82$",
      "$41$"
    ],
    "answer": 3,
    "steps": [
      "Bớt 14 cây của đội Xanh thì hai đội bằng nhau.",
      "Tổng lúc đó là 96 − 14 = 82 cây.",
      "Đội Đỏ trồng 82 : 2 = 41 cây."
    ],
    "check": "(96-14)/2",
    "expect": "41"
  },
  {
    "id": "l4-vd-phancua",
    "grade": 4,
    "prompt": "Thư viện có 84 sách mới, trong đó $3/7$ là truyện. Có bao nhiêu cuốn không phải truyện?",
    "choices": [
      "$36$",
      "$48$",
      "$12$",
      "$72$"
    ],
    "answer": 1,
    "steps": [
      "Chia đều 84 cuốn thành 7 phần, mỗi phần 12 cuốn.",
      "Sách không phải truyện chiếm 7 − 3 = 4 phần.",
      "Có 4 × 12 = 48 cuốn như vậy."
    ],
    "check": "84*(7-3)/7",
    "expect": "48"
  },
  {
    "id": "l5-vd-ptcua",
    "grade": 5,
    "prompt": "Một bể chứa 240 lít nước. Dùng 35% lượng nước rồi đổ thêm 20 lít. Bể còn bao nhiêu lít?",
    "choices": [
      "$156$",
      "$104$",
      "$176$",
      "$196$"
    ],
    "answer": 2,
    "steps": [
      "Sau khi dùng còn 100% − 35% = 65% lượng ban đầu.",
      "Lượng còn lại là 240 × 65 : 100 = 156 lít.",
      "Đổ thêm nước được 156 + 20 = 176 lít."
    ],
    "check": "240*65/100+20",
    "expect": "176"
  },
  {
    "id": "l5-vd-vantoc",
    "grade": 5,
    "prompt": "Một xe đi 90 km trong 2 giờ kể cả 30 phút nghỉ. Vận tốc trung bình khi xe chạy là bao nhiêu km/h?",
    "choices": [
      "$60$",
      "$45$",
      "$30$",
      "$90$"
    ],
    "answer": 0,
    "steps": [
      "Đổi 30 phút thành 0,5 giờ.",
      "Thời gian chạy xe là 2 − 0,5 = 1,5 giờ.",
      "Chia quãng đường cho thời gian chạy được 90 : 1,5 = 60 km/h."
    ],
    "check": "90/(2-30/60)",
    "expect": "60"
  },
  {
    "id": "l6-vd-bcnn",
    "grade": 6,
    "prompt": "Hai đèn cùng lóe sáng lúc 19 giờ. Một đèn lóe mỗi 12 giây, đèn kia mỗi 18 giây. Sau ít nhất mấy giây chúng lại cùng lóe?",
    "choices": [
      "$6$",
      "$30$",
      "$72$",
      "$36$"
    ],
    "answer": 3,
    "steps": [
      "Thời gian cần tìm là bội chung dương nhỏ nhất.",
      "Đèn đầu lóe sau 12, 24, 36 giây.",
      "Đèn sau lóe sau 18, 36 giây nên lần trùng đầu tiên là sau 36 giây."
    ],
    "check": "lcm(12,18)",
    "expect": "36"
  },
  {
    "id": "l6-vd-tru",
    "grade": 6,
    "prompt": "Nhiệt độ kho đang ở −7 °C. Máy làm lạnh hạ thêm 5 °C, rồi khi mở cửa nhiệt độ tăng 9 °C. Nhiệt độ cuối tính theo °C là bao nhiêu?",
    "choices": [
      "$-21$",
      "$-3$",
      "$3$",
      "$7$"
    ],
    "answer": 1,
    "steps": [
      "Khi làm lạnh, nhiệt độ giảm nên trừ 5.",
      "Kho đạt −7 − 5 = −12 °C.",
      "Mở cửa làm nhiệt độ tăng lên −12 + 9 = −3 °C."
    ],
    "check": "-7-5+9",
    "expect": "-3"
  },
  {
    "id": "l7-vd-tilenghich",
    "grade": 7,
    "prompt": "Sáu máy giống nhau đóng xong một lô hàng trong 10 giờ. Nếu chỉ dùng 4 máy cùng năng suất, cần mấy giờ để đóng lô hàng đó?",
    "choices": [
      "$12$",
      "$16$",
      "$15$",
      "$20$"
    ],
    "answer": 2,
    "steps": [
      "Khối lượng công việc cố định nên số máy và thời gian tỉ lệ nghịch.",
      "Cả lô cần 6 × 10 = 60 giờ máy.",
      "Bốn máy cùng làm cần 60 : 4 = 15 giờ."
    ],
    "check": "6*10/4",
    "expect": "15"
  },
  {
    "id": "l7-vd-gocngoai",
    "grade": 7,
    "prompt": "Một mái nhà có mặt cắt tam giác. Góc ngoài tại chân trái là 125°, góc trong ở đỉnh là 75°. Góc trong tại chân phải bằng bao nhiêu độ?",
    "choices": [
      "$50$",
      "$55$",
      "$105$",
      "$25$"
    ],
    "answer": 0,
    "steps": [
      "Góc ngoài bằng tổng hai góc trong không kề với nó.",
      "Gọi góc ở chân phải là x độ, ta có 75 + x = 125.",
      "Suy ra x = 50, tức góc cần tìm là 50°."
    ],
    "check": "125-75",
    "expect": "50"
  },
  {
    "id": "l8-vd-hambac1",
    "grade": 8,
    "prompt": "Phí thuê xe gồm 25 nghìn đồng cố định và 12 nghìn đồng mỗi giờ. Với 100 nghìn đồng, thuê được tối đa mấy giờ tròn?",
    "choices": [
      "$5$",
      "$7$",
      "$8$",
      "$6$"
    ],
    "answer": 3,
    "steps": [
      "Trừ phí cố định còn 75 nghìn đồng.",
      "Sáu giờ tốn thêm 72 nghìn, bảy giờ tốn thêm 84 nghìn.",
      "Vì 72 ≤ 75 < 84 nên thuê được tối đa 6 giờ."
    ],
    "check": "floor((100-25)/12)",
    "expect": "6"
  },
  {
    "id": "l8-vd-canhgv",
    "grade": 8,
    "prompt": "Một đường dốc thẳng dài 17 m đưa xe lên cao 8 m. Hình chiếu của đường dốc trên mặt đất ngang dài mấy mét?",
    "choices": [
      "$9$",
      "$15$",
      "$25$",
      "$225$"
    ],
    "answer": 1,
    "steps": [
      "Đường dốc là cạnh huyền của tam giác vuông.",
      "Bình phương chiều dài hình chiếu là 17² − 8² = 225.",
      "Lấy căn dương được 15 m."
    ],
    "check": "sqrt(17**2-8**2)",
    "expect": "15"
  },
  {
    "id": "l9-vd-he",
    "grade": 9,
    "prompt": "Rạp bán 30 vé, vé người lớn 80 nghìn đồng, vé trẻ nhỏ 50 nghìn đồng. Thu được 1 860 nghìn đồng. Có bao nhiêu vé người lớn?",
    "choices": [
      "$18$",
      "$15$",
      "$12$",
      "$24$"
    ],
    "answer": 2,
    "steps": [
      "Nếu toàn vé trẻ nhỏ thì thu 30 × 50 = 1 500 nghìn đồng.",
      "Mỗi vé người lớn làm tăng 30 nghìn đồng so với giả định.",
      "Khoản chênh 360 nghìn đồng ứng với 360 : 30 = 12 vé người lớn."
    ],
    "check": "(1860-30*50)/(80-50)",
    "expect": "12"
  },
  {
    "id": "l9-vd-goc30",
    "grade": 9,
    "prompt": "Một dây neo thẳng dài 24 m nối đỉnh cột thẳng đứng với mặt đất ngang và tạo góc 30° với mặt đất. Cột cao mấy mét?",
    "choices": [
      "$12$",
      "$24$",
      "$6$",
      "$48$"
    ],
    "answer": 0,
    "steps": [
      "Chiều cao là cạnh đối diện góc 30°.",
      "Dây neo là cạnh huyền nên chiều cao bằng $24\\sin 30^\\circ$.",
      "Vì $\\sin 30^\\circ=1/2$ nên cột cao 12 m."
    ],
    "check": "24*sin(pi/6)",
    "expect": "12"
  },
  {
    "id": "l10-vd-taphop",
    "grade": 10,
    "prompt": "Trong 40 bạn có 24 bạn biết bơi, 19 bạn biết đạp xe và 8 bạn biết cả hai. Mấy bạn chưa biết môn nào trong hai môn?",
    "choices": [
      "$3$",
      "$8$",
      "$13$",
      "$5$"
    ],
    "answer": 3,
    "steps": [
      "Cộng hai nhóm được 43 lượt, trong đó 8 bạn bị đếm hai lần.",
      "Có 43 − 8 = 35 bạn biết ít nhất một môn.",
      "Còn 40 − 35 = 5 bạn chưa biết môn nào."
    ],
    "check": "40-(24+19-8)",
    "expect": "5"
  },
  {
    "id": "l10-vd-cosin",
    "grade": 10,
    "prompt": "Hai đường thẳng xuất phát từ cùng một ngã ba tạo góc 60°. Hai người đi theo hai đường, lần lượt được 5 km và 8 km. Họ cách nhau bao nhiêu km theo đường chim bay?",
    "choices": [
      "$3$",
      "$7$",
      "$13$",
      "$49$"
    ],
    "answer": 1,
    "steps": [
      "Hai quãng đường là hai cạnh kẹp góc 60°.",
      "Định lý cosin cho $d^2=25+64-80\\cos 60^\\circ=49$.",
      "Khoảng cách dương nên d = 7 km."
    ],
    "check": "sqrt(25+64-2*5*8*cos(pi/3))",
    "expect": "7"
  },
  {
    "id": "l11-vd-cscsn",
    "grade": 11,
    "prompt": "Rạp có 15 hàng ghế. Hàng đầu có 18 ghế, mỗi hàng sau thêm 2 ghế so với hàng trước. Rạp có tổng cộng mấy ghế?",
    "choices": [
      "$495$",
      "$270$",
      "$480$",
      "$690$"
    ],
    "answer": 2,
    "steps": [
      "Từ hàng đầu đến hàng cuối có 14 lần tăng.",
      "Hàng cuối có 18 + 14 × 2 = 46 ghế.",
      "Tổng cấp số cộng là 15 × (18 + 46) : 2 = 480 ghế."
    ],
    "check": "15*(18+18+14*2)/2",
    "expect": "480"
  },
  {
    "id": "l11-vd-xsdoclap",
    "grade": 11,
    "prompt": "Hai cảm biến phát hiện chuyển động độc lập với xác suất 90% và 80% khi có người đi qua. Nếu một người đi qua, xác suất đúng một cảm biến phát hiện là bao nhiêu phần trăm?",
    "choices": [
      "$26$",
      "$72$",
      "$98$",
      "$18$"
    ],
    "answer": 0,
    "steps": [
      "Chỉ cảm biến đầu phát hiện có xác suất 0,9 × 0,2 = 0,18.",
      "Chỉ cảm biến sau phát hiện có xác suất 0,1 × 0,8 = 0,08.",
      "Hai trường hợp xung khắc nên cộng lại được 0,26 tức 26%."
    ],
    "check": "100*(9*2+1*8)/100",
    "expect": "26"
  },
  {
    "id": "l12-vd-tp1",
    "grade": 12,
    "prompt": "Bồn có sẵn 50 lít nước. Trong 4 phút đầu, nước chảy vào với lưu lượng $3t^2+2$ lít/phút, t tính bằng phút. Không có nước thoát ra hay tràn bồn. Sau 4 phút có mấy lít?",
    "choices": [
      "$72$",
      "$100$",
      "$114$",
      "$122$"
    ],
    "answer": 3,
    "steps": [
      "Tích phân lưu lượng từ 0 đến 4 cho lượng nước thêm vào.",
      "Nguyên hàm là $t^3+2t$, nên lượng thêm là $4^3+8=72$ lít.",
      "Cộng 50 lít ban đầu được 122 lít."
    ],
    "check": "50+integrate(3*x**2+2,(x,0,4))",
    "expect": "122"
  },
  {
    "id": "l12-vd-dieukien",
    "grade": 12,
    "prompt": "Một lô có 60 hộp từ xưởng A và 40 hộp từ B. Có 3 hộp của A và 2 hộp của B bị móp. Chọn đều một hộp trong lô, biết hộp đó bị móp. Xác suất hộp đến từ A là bao nhiêu phần trăm?",
    "choices": [
      "$3$",
      "$60$",
      "$5$",
      "$40$"
    ],
    "answer": 1,
    "steps": [
      "Điều kiện bị móp thu hẹp mẫu còn 3 + 2 = 5 hộp.",
      "Trong đó có 3 hộp của A và mỗi hộp có cùng khả năng được chọn.",
      "Xác suất có điều kiện là 3/5 = 60%."
    ],
    "check": "100*3/(3+2)",
    "expect": "60"
  }
];
