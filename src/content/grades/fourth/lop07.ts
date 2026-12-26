import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 7, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "huu-ti-bai": {
    prompt:
      "Nam tính $\\frac{1}{2}+\\frac{1}{3}=\\frac{2}{5}$. Lỗi sai nằm ở đâu?",
    answer:
      "Phải quy đồng mẫu: $\\frac{1}{2}+\\frac{1}{3}=\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$.",
    checks: [
      {
        expr: "Rational(1,2)+Rational(1,3)",
        expect: "5/6",
      },
    ],
    why: "Hai phân số khác mẫu phải quy đồng trước khi cộng, nên tổng đúng là $\\frac{5}{6}$. Không được cộng tử với tử và mẫu với mẫu.",
    ask: {
      kind: "choice",
      options: [
        "Phải nhân hai phân số, kết quả là $\\frac{1}{6}$.",
        "Phải quy đồng mẫu: $\\frac{1}{2}+\\frac{1}{3}=\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$.",
        "Không có lỗi, vì $\\frac{2}{5}$ là kết quả đúng.",
      ],
      correct: 1,
    },
  },
  "so-thuc": {
    prompt: "Tìm số $x\\ge 0$ thỏa $\\sqrt{x}+3=7$.",
    answer: "Số cần tìm là $x=16$.",
    checks: [
      {
        expr: "solve(sqrt(x)+3-7, x)[0]",
        expect: "16",
      },
    ],
    why: "Chuyển $3$ sang vế phải được $\\sqrt{x}=4$. Căn bậc hai số học bằng $4$ thì $x=4^2=16$.",
  },
  "ti-le-thuc": {
    prompt: "Tìm $x$ biết $\\frac{x+1}{4}=\\frac{9}{6}$.",
    answer: "Giá trị $x$ bằng $5$.",
    checks: [
      {
        expr: "solve((x+1)*6-4*9, x)[0]",
        expect: "5",
      },
    ],
    why: "Nhân chéo được $6(x+1)=4\\cdot9=36$, nên $x+1=6$ và $x=5$.",
  },
  "dai-luong-ti-le": {
    prompt:
      "Ba người làm xong một công việc trong $10$ ngày. Sau $2$ ngày làm, có thêm $3$ người cùng năng suất đến làm tiếp. Cả nhóm làm nốt phần việc còn lại trong bao nhiêu ngày?",
    answer: "Cả nhóm làm nốt trong $4$ ngày.",
    checks: [
      {
        expr: "(3*10-3*2)/(3+3)",
        expect: "4",
      },
    ],
    why: "Cả việc cần $3\\cdot10=30$ người-ngày, đã làm $3\\cdot2=6$, còn $24$. Với $6$ người thì cần $24:6=4$ ngày.",
  },
  "gia-tri-bt": {
    prompt: "Tính giá trị của $2x^2-3xy+y^2$ khi $x=2$ và $y=-1$.",
    answer: "Giá trị bằng $15$.",
    checks: [
      {
        expr: "2*2**2-3*2*(-1)+(-1)**2",
        expect: "15",
      },
    ],
    why: "Thay vào được $2\\cdot4-3\\cdot2\\cdot(-1)+1=8+6+1=15$. Chú ý dấu của $y$ khi nhân.",
  },
  "da-thuc": {
    prompt: "Mai tính $(x+2)(x+3)=x^2+6$. Lỗi sai nằm ở đâu?",
    answer: "Thiếu số hạng $5x$: kết quả đúng là $x^2+5x+6$.",
    checks: [
      {
        expr: "expand((x+2)*(x+3))",
        expect: "x**2+5*x+6",
      },
    ],
    why: "Nhân từng cặp được $x^2+3x+2x+6=x^2+5x+6$.",
    ask: {
      kind: "choice",
      options: [
        "Kết quả đúng là $x^2+5$.",
        "Thiếu số hạng $5x$: kết quả đúng là $x^2+5x+6$.",
        "Không có lỗi.",
      ],
      correct: 1,
    },
  },
  "tong-goc": {
    prompt:
      "Trong tam giác $ABC$, góc $A$ gấp đôi góc $B$ và góc $C$ gấp ba góc $B$. Tính góc $B$.",
    answer: "Góc $B$ bằng $30^\\circ$.",
    checks: [
      {
        expr: "180/(2+1+3)",
        expect: "30",
      },
    ],
    why: "Gọi góc $B$ là $x$ thì $2x+x+3x=180^\\circ$, nên $6x=180^\\circ$ và $x=30^\\circ$.",
  },
  "bang-nhau": {
    prompt:
      "Tam giác $ABC$ bằng tam giác $DEF$ với $A\\leftrightarrow D$, $B\\leftrightarrow E$, $C\\leftrightarrow F$. Biết $AB=5$, $BC=7$ và chu vi tam giác $DEF$ bằng $20$. Tính $DF$.",
    answer: "Độ dài $DF$ bằng $8$.",
    checks: [
      {
        expr: "20-5-7",
        expect: "8",
      },
    ],
    why: "Hai tam giác bằng nhau nên chu vi bằng nhau, suy ra $AC=20-5-7=8$. Cạnh $DF$ tương ứng với $AC$ nên $DF=8$.",
  },
  "can-deu": {
    prompt:
      "Tam giác cân có mỗi góc ở đáy gấp đôi góc ở đỉnh. Tính góc ở đỉnh.",
    answer: "Góc ở đỉnh bằng $36^\\circ$.",
    checks: [
      {
        expr: "180/(1+2+2)",
        expect: "36",
      },
    ],
    why: "Gọi góc ở đỉnh là $x$ thì hai góc đáy mỗi góc $2x$, nên $x+2x+2x=180^\\circ$. Suy ra $5x=180^\\circ$ và $x=36^\\circ$.",
  },
  "doan-thang": {
    prompt:
      "Doanh thu bốn tháng liên tiếp là $12;\\ 15;\\ 11;\\ 18$ (triệu đồng). Giữa hai tháng liên tiếp, mức thay đổi lớn nhất bằng bao nhiêu triệu đồng?",
    answer: "Mức thay đổi lớn nhất là $7$ triệu đồng.",
    checks: [
      {
        expr: "Max(Abs(15-12), Abs(11-15), Abs(18-11))",
        expect: "7",
      },
    ],
    why: "Các mức thay đổi là $15-12=3$, $11-15=-4$ và $18-11=7$. Trị tuyệt đối lớn nhất là $7$, ứng với đoạn đi lên cuối cùng.",
  },
  "quat-tron": {
    prompt:
      "Trong biểu đồ quạt tròn, một hình quạt có góc ở tâm $108^\\circ$ ứng với $27$ học sinh. Cả nhóm khảo sát có bao nhiêu học sinh?",
    answer: "Cả nhóm có $90$ học sinh.",
    checks: [
      {
        expr: "27*360/108",
        expect: "90",
      },
    ],
    why: "Quạt $108^\\circ$ chiếm $\\frac{108}{360}=\\frac{3}{10}$ cả nhóm. Vậy cả nhóm có $27:\\frac{3}{10}=90$ học sinh.",
  },
  "xs-bien-co": {
    prompt:
      "Hộp có $4$ bi đỏ, $5$ bi xanh và $x$ bi vàng. Xác suất lấy ngẫu nhiên được bi vàng bằng $\\frac{1}{4}$. Tìm $x$.",
    answer: "Hộp có $x=3$ bi vàng.",
    checks: [
      {
        expr: "solve(x/(4+5+x)-Rational(1,4), x)[0]",
        expect: "3",
      },
    ],
    why: "Xác suất là $\\frac{x}{9+x}=\\frac{1}{4}$, nên $4x=9+x$ và $x=3$. Thử lại: $\\frac{3}{12}=\\frac{1}{4}$.",
  },
  "hop-lap-phuong-7": {
    prompt:
      "Hình hộp chữ nhật đáy $6$ và $4$, cao $5$ có thể tích bằng bao nhiêu?",
    answer: "Thể tích bằng $120$.",
    why: "Nhân hai kích thước đáy với chiều cao. Ta tính được $6\\cdot 4\\cdot 5=120$.",
    checks: [
      {
        expr: "6*4*5",
        expect: "120",
      },
    ],
  },
  "lang-tru-dung-7": {
    prompt:
      "Lăng trụ đứng có đáy là tam giác vuông với hai cạnh góc vuông $3$ và $4$, chiều cao lăng trụ là $10$. Thể tích bằng bao nhiêu?",
    answer: "Thể tích bằng $60$.",
    why: "Diện tích đáy là $3\\cdot 4: 2=6$, rồi nhân với chiều cao $10$ được $60$.",
    checks: [
      {
        expr: "(3*4/2)*10",
        expect: "60",
      },
    ],
  },
  "nang-suat-in": {
    prompt:
      "Có 4 máy in xong một đơn hàng trong 9 giờ. Dùng 6 máy cùng năng suất, chia đều việc và không có thời gian chờ thì cần mấy giờ?",
    answer: "Kết quả là 6 giờ.",
    why: "Số máy nhân thời gian là không đổi nên $4\\cdot 9=6\\cdot t$, suy ra $t=6$.",
    checks: [
      {
        expr: "4*9/6",
        expect: "6",
      },
    ],
  },
  "gia-ti-le": {
    prompt:
      "Một đơn giá 252 nghìn đồng cho 9 áo. Cùng đơn giá, mua 5 áo hết bao nhiêu nghìn đồng?",
    answer: "Kết quả là 140 nghìn đồng.",
    why: "Tìm giá một áo rồi nhân với số áo cần mua. Ta tính được $252: 9\\cdot 5=140$.",
    checks: [
      {
        expr: "252/9*5",
        expect: "140",
      },
    ],
  },
};

export default fourth;
