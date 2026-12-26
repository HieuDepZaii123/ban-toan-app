import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 9, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "rut-gon-can": {
    prompt: "Hà tính $\\sqrt{9+16}=\\sqrt{9}+\\sqrt{16}=7$. Lỗi sai nằm ở đâu?",
    answer:
      "Căn của một tổng không bằng tổng các căn: $\\sqrt{9+16}=\\sqrt{25}=5$.",
    checks: [
      {
        expr: "sqrt(9+16)",
        expect: "5",
      },
    ],
    why: "Phép nhân và chia mới tách được qua dấu căn, còn phép cộng thì không. Cộng trước được $\\sqrt{25}=5$, không phải $7$.",
    ask: {
      kind: "choice",
      options: [
        "Không có lỗi, vì $3+4=7$.",
        "Căn của một tổng không bằng tổng các căn: $\\sqrt{9+16}=\\sqrt{25}=5$.",
        "Phải tính $\\sqrt{9}\\cdot\\sqrt{16}=12$.",
      ],
      correct: 1,
    },
  },
  "nhan-can": {
    prompt: "Với $x\\ge 0$, rút gọn $(\\sqrt{x}+3)(\\sqrt{x}-3)$.",
    answer: "Kết quả bằng $x-9$.",
    checks: [
      {
        expr: "expand((sqrt(x)+3)*(sqrt(x)-3))",
        expect: "x-9",
      },
    ],
    why: "Đây là hiệu hai bình phương: $(\\sqrt{x})^2-3^2$. Vì $x\\ge0$ nên $(\\sqrt{x})^2=x$, và kết quả là $x-9$.",
  },
  "y-ax2": {
    prompt: "Parabol $y=ax^2$ đi qua điểm $A(2;-12)$. Tìm hệ số $a$.",
    answer: "Hệ số $a$ bằng $-3$.",
    checks: [
      {
        expr: "solve(a*2**2+12, a)[0]",
        expect: "-3",
      },
    ],
    why: "Thay $x=2$, $y=-12$ vào được $4a=-12$, nên $a=-3$. Hệ số âm nên parabol hướng xuống.",
  },
  "doi-xung": {
    prompt:
      "Điểm $M(3;18)$ thuộc đồ thị $y=ax^2$. Điểm nào sau đây cũng thuộc đồ thị đó?",
    answer: "Điểm $N(-3;18)$, vì đồ thị đối xứng qua trục tung.",
    checks: [
      {
        expr: "Rational(18,3**2)*(-3)**2",
        expect: "18",
      },
    ],
    why: "Từ $18=a\\cdot9$ được $a=2$. Khi đó $y=2\\cdot(-3)^2=18$, nên $N(-3;18)$ thuộc đồ thị, còn hai điểm kia thì không.",
    ask: {
      kind: "choice",
      options: [
        "Điểm $N(3;-18)$, vì đồ thị đối xứng qua trục hoành.",
        "Điểm $N(-3;-18)$, vì đồ thị đối xứng qua gốc tọa độ.",
        "Điểm $N(-3;18)$, vì đồ thị đối xứng qua trục tung.",
      ],
      correct: 2,
    },
  },
  "he-hai-an": {
    prompt: "Giải hệ $2x+3y=12$ và $2x-y=4$. Tìm $y$.",
    answer: "Giá trị cần tìm là $y=2$.",
    checks: [
      {
        expr: "solve([2*x+3*y-12, 2*x-y-4],[x,y])[y]",
        expect: "2",
      },
    ],
    why: "Trừ vế theo vế được $4y=8$ nên $y=2$, rồi thế lại được $x=3$.",
  },
  "he-the": {
    prompt:
      "Hệ phương trình $x+y=5$ và $2x-my=4$ có nghiệm $(x;y)$ với $x=3$. Tìm $m$.",
    answer: "Giá trị $m$ bằng $1$.",
    checks: [
      {
        expr: "solve(2*3-m*(5-3)-4, m)[0]",
        expect: "1",
      },
    ],
    why: "Từ $x+y=5$ và $x=3$ suy ra $y=2$. Thế vào phương trình thứ hai: $6-2m=4$, nên $m=1$.",
  },
  delta: {
    prompt: "Tìm giá trị của $m$ để phương trình $x^2-6x+m=0$ có nghiệm kép.",
    answer: "Giá trị cần tìm là $m=9$.",
    checks: [
      {
        expr: "solve(6**2-4*1*m, m)[0]",
        expect: "9",
      },
    ],
    why: "Nghiệm kép khi $\\Delta=36-4m=0$, nên $m=9$. Khi đó phương trình là $(x-3)^2=0$.",
  },
  viete: {
    prompt:
      "Phương trình $x^2-5x+3=0$ có hai nghiệm $x_1$, $x_2$. Tính $\\frac{1}{x_1}+\\frac{1}{x_2}$.",
    answer: "Giá trị bằng $\\frac{5}{3}$.",
    checks: [
      {
        expr: "Rational(-(-5),3)",
        expect: "5/3",
      },
    ],
    why: "Quy đồng được $\\frac{x_1+x_2}{x_1x_2}$. Theo Vi-ét, tổng bằng $5$ và tích bằng $3$, nên giá trị là $\\frac{5}{3}$.",
  },
  "bpt-mot-an": {
    prompt: "Tìm số nguyên lớn nhất thỏa bất phương trình $2x-7<9$.",
    answer: "Số nguyên lớn nhất là $7$.",
    checks: [
      {
        expr: "ceiling(Rational(9+7,2))-1",
        expect: "7",
      },
    ],
    why: "Giải được $2x<16$, tức $x<8$. Dấu nhỏ hơn loại $x=8$, nên số nguyên lớn nhất là $7$.",
  },
  "bpt-am": {
    prompt:
      "Lan giải bất phương trình $-3x<9$ và viết $x<-3$. Lỗi sai nằm ở đâu?",
    answer: "Chia hai vế cho số âm phải đổi chiều: $x>-3$.",
    checks: [
      {
        expr: "solve_univariate_inequality(-3*x-9<0, x, relational=False)",
        expect: "Interval.open(-3, oo)",
      },
    ],
    why: "Chia cả hai vế cho $-3$ là chia cho số âm nên dấu đổi chiều, được $x>-3$. Thử $x=0$: $0<9$ đúng, còn $x<-3$ thì sai.",
    ask: {
      kind: "choice",
      options: [
        "Chia hai vế cho số âm phải đổi chiều: $x>-3$.",
        "Phải chia cho $9$ chứ không chia cho $-3$.",
        "Không có lỗi, vì $9:(-3)=-3$.",
      ],
      correct: 0,
    },
  },
  "ti-so-lg": {
    prompt:
      "Cho góc nhọn $\\alpha$ có $\\tan\\alpha=\\frac{3}{4}$. Tính $\\sin\\alpha$.",
    answer: "Giá trị $\\sin\\alpha$ bằng $\\frac{3}{5}$.",
    checks: [
      {
        expr: "Rational(3, sqrt(3**2+4**2))",
        expect: "3/5",
      },
    ],
    why: "Dựng tam giác vuông có cạnh đối $3$ và cạnh kề $4$, thì cạnh huyền là $\\sqrt{9+16}=5$. Vậy $\\sin\\alpha=\\frac{3}{5}$.",
  },
  "canh-lg": {
    prompt:
      "Tam giác $ABC$ vuông tại $A$ có $BC=20$ và $\\cos B=\\frac{3}{5}$. Tính $AC$.",
    answer: "Độ dài $AC$ bằng $16$.",
    checks: [
      {
        expr: "sqrt(20**2-(20*Rational(3,5))**2)",
        expect: "16",
      },
    ],
    why: "Cạnh kề góc $B$ là $AB=20\\cdot\\frac{3}{5}=12$. Theo Pythagore, $AC=\\sqrt{20^2-12^2}=16$.",
  },
  "tiep-tuyen": {
    prompt:
      "Từ điểm $M$ ngoài đường tròn $(O;6)$ kẻ hai tiếp tuyến $MA$ và $MB$. Biết $OM=10$. Tính chu vi tứ giác $OAMB$.",
    answer: "Chu vi bằng $28$.",
    checks: [
      {
        expr: "2*(6+sqrt(10**2-6**2))",
        expect: "28",
      },
    ],
    why: "Tam giác $OAM$ vuông tại $A$ nên $MA=\\sqrt{10^2-6^2}=8$, và $MB=MA=8$. Chu vi là $2(6+8)=28$.",
  },
  "goc-noi-tiep": {
    prompt:
      "Tam giác $ABC$ nội tiếp đường tròn đường kính $AB$, và góc $A$ gấp đôi góc $B$. Tính góc $B$.",
    answer: "Góc $B$ bằng $30^\\circ$.",
    checks: [
      {
        expr: "90/(1+2)",
        expect: "30",
      },
    ],
    why: "Góc $C$ chắn nửa đường tròn nên bằng $90^\\circ$. Gọi góc $B$ là $x$ thì $x+2x=90^\\circ$, nên $x=30^\\circ$.",
  },
  tru: {
    prompt:
      "Hình trụ có chu vi đáy bằng $8\\pi$ và thể tích bằng $80\\pi$. Tính chiều cao.",
    answer: "Chiều cao bằng $5$.",
    checks: [
      {
        expr: "80*pi/(pi*(8*pi/(2*pi))**2)",
        expect: "5",
      },
    ],
    why: "Chu vi đáy $2\\pi r=8\\pi$ cho $r=4$. Từ $\\pi\\cdot16\\cdot h=80\\pi$ suy ra $h=5$.",
  },
  "non-cau": {
    prompt:
      "Hình cầu bán kính $3$ có thể tích bằng thể tích hình nón có bán kính đáy $6$. Tính chiều cao hình nón.",
    answer: "Chiều cao hình nón bằng $3$.",
    checks: [
      {
        expr: "Rational(4,3)*pi*3**3/(Rational(1,3)*pi*6**2)",
        expect: "3",
      },
    ],
    why: "Thể tích cầu là $\\frac{4}{3}\\pi\\cdot27=36\\pi$. Thể tích nón là $\\frac{1}{3}\\pi\\cdot36\\cdot h=12\\pi h$, nên $12\\pi h=36\\pi$ và $h=3$.",
  },
  "hinh-cau-9": {
    prompt: "Hình cầu bán kính $3$ có thể tích bằng bao nhiêu?",
    answer: "Thể tích bằng $36\\pi$.",
    why: "Lấy bốn phần ba nhân $\\pi$ rồi nhân lập phương bán kính. Ta tính được $\\frac{4}{3}\\pi\\cdot 3^3=36\\pi$.",
    checks: [
      {
        expr: "4/3*pi*3**3",
        expect: "36*pi",
      },
    ],
  },
  "tan-so-tuong-doi": {
    prompt:
      "Trong mẫu $40$ học sinh, tần số tương đối của điểm $8$ là $\\frac{3}{8}$. Có bao nhiêu học sinh được điểm $8$?",
    answer: "Có $15$ học sinh được điểm $8$.",
    checks: [
      {
        expr: "Rational(3,8)*40",
        expect: "15",
      },
    ],
    why: "Tần số bằng tần số tương đối nhân cỡ mẫu: $\\frac{3}{8}\\cdot40=15$.",
  },
  "tong-tuong-doi": {
    prompt:
      "Bảng có ba nhóm với tần số tương đối lần lượt là $\\frac{1}{4}$, $x$ và $2x$. Tìm $x$.",
    answer: "Giá trị $x$ bằng $\\frac{1}{4}$.",
    checks: [
      {
        expr: "solve(Rational(1,4)+x+2*x-1, x)[0]",
        expect: "1/4",
      },
    ],
    why: "Tổng các tần số tương đối bằng $1$ nên $\\frac{1}{4}+x+2x=1$, tức $3x=\\frac{3}{4}$ và $x=\\frac{1}{4}$.",
  },
  "hoa-von": {
    prompt:
      "Tiền thuê quầy là 300 nghìn đồng. Mỗi chai bán 25 nghìn đồng và tốn 10 nghìn đồng để làm. Không có chi phí khác. Bán bao nhiêu chai thì hòa vốn?",
    answer: "Kết quả là 20 chai.",
    why: "Chia tiền thuê cho phần mỗi chai đóng góp sau khi trừ chi phí làm. Ta tính được $300: (25-10)=20$.",
    checks: [
      {
        expr: "300/(25-10)",
        expect: "20",
      },
    ],
  },
  "he-gia-ve": {
    prompt:
      "Thu 340 nghìn đồng từ 14 vé. Vé thường giá 20 nghìn đồng, vé ưu tiên giá 30 nghìn đồng. Đã bán bao nhiêu vé ưu tiên?",
    answer: "Kết quả là 6 vé ưu tiên.",
    why: "Trừ tiền giả định nếu toàn vé thường rồi chia cho chênh lệch giá vé. Ta tính được $(340-14\\cdot 20): (30-20)=6$.",
    checks: [
      {
        expr: "(340-14*20)/(30-20)",
        expect: "6",
      },
    ],
  },
};

export default fourth;
