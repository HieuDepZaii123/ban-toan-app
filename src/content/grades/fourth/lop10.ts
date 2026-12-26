import type { GradeDrill } from "../types.ts";

/** Bài luyện thứ tư của lớp 10, theo mã bài: khó hơn ba bài sẵn có một bậc (chuyển từ #29). */
const fourth: Record<string, GradeDrill> = {
  "menh-de-bai": {
    prompt:
      'Mệnh đề "$7^2-1=48$" có phủ định là mệnh đề nào, và phủ định đó đúng hay sai?',
    answer: 'Phủ định là "$7^2-1\\ne48$", và phủ định này sai.',
    checks: [
      {
        expr: "7**2-1",
        expect: "48",
      },
    ],
    why: "Ta có $7^2-1=48$ nên mệnh đề đã cho đúng, do đó phủ định của nó sai. Lấy phủ định chỉ đổi dấu bằng thành khác, không đổi giá trị đúng sai của phép tính.",
    ask: {
      kind: "choice",
      options: [
        'Phủ định là "$7^2-1\\ne48$", và phủ định này sai.',
        'Phủ định là "$7^2-1=48$", và phủ định này đúng.',
        'Phủ định là "$7^2-1\\ne48$", và phủ định này đúng.',
      ],
      correct: 0,
    },
  },
  "phep-tap": {
    prompt:
      "Lớp có $40$ học sinh, trong đó $25$ bạn thích bóng đá, $18$ bạn thích bóng rổ và $6$ bạn không thích môn nào. Có bao nhiêu bạn thích cả hai môn?",
    answer: "Có $9$ bạn thích cả hai môn.",
    checks: [
      {
        expr: "25+18-(40-6)",
        expect: "9",
      },
    ],
    why: "Số bạn thích ít nhất một môn là $40-6=34$. Áp dụng $n(A\\cap B)=n(A)+n(B)-n(A\\cup B)$ được $25+18-34=9$.",
  },
  "bpt-hai": {
    prompt:
      "Tìm giá trị nguyên lớn nhất của $m$ để điểm $(2;\\ m)$ thuộc miền nghiệm của bất phương trình $3x+2y\\le14$.",
    answer: "Giá trị lớn nhất là $m=4$.",
    checks: [
      {
        expr: "solve(3*2+2*x-14, x)[0]",
        expect: "4",
      },
    ],
    why: "Thay $x=2$ vào được $6+2m\\le14$, tức $m\\le4$. Giá trị $m=4$ làm hai vế bằng nhau nên điểm nằm trên đường biên và vẫn thuộc miền nghiệm.",
  },
  "he-bpt": {
    prompt:
      "Miền nghiệm của hệ $x\\ge0$, $y\\ge0$, $x+y\\le6$, $x\\le4$ có đỉnh $(4;\\ 2)$ là giao của hai đường biên. Giá trị lớn nhất của $F=3x+2y$ trên miền này bằng bao nhiêu?",
    answer: "Giá trị lớn nhất bằng $16$, tại $(4;\\ 2)$.",
    checks: [
      {
        expr: "3*4+2*(6-4)",
        expect: "16",
      },
    ],
    why: "Bốn đỉnh là $(0;\\ 0)$, $(4;\\ 0)$, $(4;\\ 2)$, $(0;\\ 6)$ cho $F$ lần lượt bằng $0$, $12$, $16$, $12$. Giá trị lớn nhất nằm ở một đỉnh của miền, và đó là $16$.",
  },
  "tap-xac-dinh": {
    prompt:
      "Tìm số nguyên $m$ nhỏ nhất để hàm số $y=\\frac{1}{x^2-4x+m}$ xác định với mọi số thực $x$.",
    answer: "Giá trị nhỏ nhất là $m=5$.",
    checks: [
      {
        expr: "floor(solve((-4)**2-4*x, x)[0])+1",
        expect: "5",
      },
    ],
    why: "Mẫu phải khác $0$ với mọi $x$, nên tam thức $x^2-4x+m$ vô nghiệm, tức $\\Delta=16-4m<0$ hay $m>4$. Số nguyên nhỏ nhất thỏa $m>4$ là $5$.",
  },
  "chan-le": {
    prompt: "Hàm số nào sau đây là hàm số lẻ?",
    answer: "Hàm số $y=x|x|$.",
    checks: [
      {
        expr: "2*Abs(2)+(-2)*Abs(-2)",
        expect: "0",
      },
    ],
    why: "Với $f(x)=x|x|$ ta có $f(-x)=-x|x|=-f(x)$. Hàm $x^3+1$ có $f(-x)=-x^3+1$ khác $-f(x)$, hàm $x^2-|x|$ là hàm chẵn, còn $\\sqrt{x}$ có tập xác định không đối xứng.",
    ask: {
      kind: "choice",
      options: ["$y=x^3+1$", "$y=x|x|$", "$y=x^2-|x|$", "$y=\\sqrt{x}$"],
      correct: 1,
    },
  },
  "tinh-tien-do-thi": {
    prompt:
      "Đồ thị $y=x^2-4x$ tịnh tiến sang trái $1$ đơn vị rồi lên trên $3$ đơn vị. Tìm tọa độ đỉnh của đồ thị mới.",
    answer: "Đỉnh mới là $(1;\\ -1)$.",
    checks: [
      {
        expr: "expand((x+1)**2-4*(x+1)+3)",
        expect: "x**2-2*x",
      },
      {
        expr: "1**2-2*1",
        expect: "-1",
      },
    ],
    why: "Hàm số mới là $y=(x+1)^2-4(x+1)+3=x^2-2x$, có đỉnh $(1;\\ -1)$. Cũng có thể dịch đỉnh cũ $(2;\\ -4)$ sang trái $1$ và lên $3$ để được $(1;\\ -1)$.",
  },
  "don-dieu-bac-hai": {
    prompt:
      "Tìm giá trị lớn nhất của $m$ để hàm số $y=x^2-2(m-1)x+3$ đồng biến trên khoảng $(2;\\ +\\infty)$.",
    answer: "Giá trị lớn nhất là $m=3$.",
    checks: [
      {
        expr: "solve(x-1-2, x)[0]",
        expect: "3",
      },
    ],
    why: "Parabol có bề lõm hướng lên, đồng biến bên phải hoành độ đỉnh $x=m-1$. Cần $(2;\\ +\\infty)$ nằm bên phải đỉnh, tức $m-1\\le2$ hay $m\\le3$.",
  },
  "do-thi": {
    prompt: "Cho hàm số $y=x^2-4x+3$. Xét tính đúng sai của từng ý.",
    answer: "Ý a đúng, ý b sai, ý c đúng, ý d sai.",
    checks: [
      {
        expr: "solve(diff(x**2-4*x+3, x), x)[0]",
        expect: "2",
      },
      {
        expr: "2**2-4*2+3",
        expect: "-1",
      },
    ],
    why: "Đỉnh có hoành độ $\\frac{4}{2}=2$ và tung độ $-1$, nên trục đối xứng là $x=2$ chứ không phải $x=-2$. Phương trình $x^2-4x+3=0$ có nghiệm $1$ và $3$, và hàm số nghịch biến trên $(-\\infty;\\ 2)$ vì bề lõm hướng lên.",
    ask: {
      kind: "truefalse",
      statements: [
        "Đỉnh của parabol là $I(2;\\ -1)$.",
        "Trục đối xứng của parabol là đường $x=-2$.",
        "Đồ thị cắt trục hoành tại $(1;\\ 0)$ và $(3;\\ 0)$.",
        "Hàm số đồng biến trên khoảng $(-\\infty;\\ 2)$.",
      ],
      truth: [true, false, true, false],
    },
  },
  "dau-tam-thuc": {
    prompt: "Lan viết $x^2-4>0\\iff x>2$. Lỗi sai nằm ở đâu?",
    answer: "Thiếu trường hợp $x<-2$, vì $x=-3$ cũng cho $x^2-4>0$.",
    checks: [
      {
        expr: "(-3)**2-4",
        expect: "5",
      },
    ],
    why: "Với $x=-3$ ta có $(-3)^2-4=5>0$, nên tập nghiệm là $x<-2$ hoặc $x>2$.",
    ask: {
      kind: "choice",
      options: [
        "Thiếu trường hợp $x<-2$, vì $x=-3$ cũng cho $x^2-4>0$.",
        "Phải là $x>4$.",
        "Không có lỗi, vì $x=-3$ không thỏa bất phương trình.",
      ],
      correct: 0,
    },
  },
  "bpt-bac-hai": {
    prompt:
      "Có bao nhiêu số nguyên $x$ thỏa mãn bất phương trình $-x^2+3x+10>0$?",
    answer: "Có $6$ số nguyên.",
    checks: [
      {
        expr: "5-(-2)-1",
        expect: "6",
      },
    ],
    why: "Nhân hai vế với $-1$ và đổi chiều được $x^2-3x-10<0$, tức $(x+2)(x-5)<0$ nên $-2<x<5$. Các số nguyên là $-1;\\ 0;\\ 1;\\ 2;\\ 3;\\ 4$, có $6$ số.",
  },
  "quy-ve-bac-hai": {
    prompt: "Tính tổng các nghiệm của phương trình $|2x-1|=x+2$.",
    answer:
      "Hai nghiệm là $3$ và $-\\frac{1}{3}$, nên tổng bằng $\\frac{8}{3}$.",
    checks: [
      {
        expr: "solve(2*x-1-(x+2), x)[0]+solve(1-2*x-(x+2), x)[0]",
        expect: "8/3",
      },
    ],
    why: "Chia hai trường hợp: $2x-1=x+2$ cho $x=3$, và $1-2x=x+2$ cho $x=-\\frac13$. Cả hai đều thỏa điều kiện $x+2\\ge0$, nên tổng là $3-\\frac13=\\frac83$.",
  },
  "doanh-thu-b2": {
    prompt:
      "Số sản phẩm bán được là $60-2x$. Tìm giá $x$ để doanh thu $x(60-2x)$ lớn nhất, rồi tính doanh thu đó.",
    answer: "Giá $x=15$, doanh thu lớn nhất bằng $450$.",
    checks: [
      {
        expr: "-60/(2*(-2))",
        expect: "15",
      },
      {
        expr: "15*(60-2*15)",
        expect: "450",
      },
    ],
    why: "Hàm $-2x^2+60x$ có hoành độ đỉnh $-\\frac{60}{2\\cdot(-2)}=15$ và giá trị tại đó là $15\\cdot 30=450$.",
  },
  "quy-dao-b2": {
    prompt: "Vật ném theo quỹ đạo $y=-x^2+6x$. Độ cao lớn nhất bằng bao nhiêu?",
    answer: "Độ cao lớn nhất bằng $9$.",
    checks: [
      {
        expr: "-3**2+6*3",
        expect: "9",
      },
    ],
    why: "Đỉnh có hoành độ $-\\frac{6}{2\\cdot(-1)}=3$ và $y(3)=-9+18=9$.",
  },
  gtlg: {
    prompt:
      "Cho góc $\\alpha$ với $90^\\circ<\\alpha<180^\\circ$ và $\\sin\\alpha=\\frac{3}{5}$. Giá trị của $\\cos\\alpha$ bằng bao nhiêu?",
    answer: "Côsin bằng $-\\frac{4}{5}$.",
    checks: [
      {
        expr: "-sqrt(1-Rational(3,5)**2)",
        expect: "-4/5",
      },
    ],
    why: "Từ $\\sin^2\\alpha+\\cos^2\\alpha=1$ có $\\cos^2\\alpha=\\frac{16}{25}$ nên $\\cos\\alpha=\\pm\\frac45$. Góc tù có côsin âm nên $\\cos\\alpha=-\\frac45$.",
    ask: {
      kind: "choice",
      options: [
        "$-\\frac{4}{5}$",
        "$\\frac{4}{5}$",
        "$-\\frac{3}{5}$",
        "$-\\frac{3}{4}$",
      ],
      correct: 0,
    },
  },
  "dinh-li-sin": {
    prompt:
      "Tam giác $ABC$ có $\\widehat A=45^\\circ$, $\\widehat B=75^\\circ$ và $BC=4\\sqrt{2}$. Tính độ dài cạnh $AB$.",
    answer: "Cạnh $AB$ bằng $4\\sqrt{3}$.",
    checks: [
      {
        expr: "4*sqrt(2)*sin(pi/3)/sin(pi/4)",
        expect: "4*sqrt(3)",
      },
    ],
    why: "Góc $C=180^\\circ-45^\\circ-75^\\circ=60^\\circ$. Theo định lí sin, $AB=\\frac{BC\\cdot\\sin C}{\\sin A}=\\frac{4\\sqrt2\\cdot\\frac{\\sqrt3}{2}}{\\frac{\\sqrt2}{2}}=4\\sqrt3$.",
  },
  "giai-tam-giac": {
    prompt:
      "Tam giác $ABC$ có $AB=5$, $AC=3$ và $\\widehat A=120^\\circ$. Tính độ dài cạnh $BC$.",
    answer: "Cạnh $BC$ bằng $7$.",
    checks: [
      {
        expr: "sqrt(3**2+5**2-2*3*5*cos(2*pi/3))",
        expect: "7",
      },
    ],
    why: "Theo định lí côsin, $BC^2=5^2+3^2-2\\cdot5\\cdot3\\cdot\\cos120^\\circ=34+15=49$. Vì $\\cos120^\\circ=-\\frac12$ nên số hạng cuối được cộng chứ không trừ, và $BC=7$.",
  },
  "tong-hieu": {
    prompt:
      "Cho $\\vec a=(2;\\ 1)$ và $\\vec b=(0;\\ 1)$. Biết $\\vec c=(4;\\ 5)$ được viết là $\\vec c=m\\vec a+n\\vec b$. Tìm $n$.",
    answer: "Giá trị cần tìm là $n=3$.",
    checks: [
      {
        expr: "5-1*solve(2*x-4, x)[0]",
        expect: "3",
      },
    ],
    why: "Hoành độ cho $2m=4$ nên $m=2$. Tung độ cho $m+n=5$ nên $n=5-2=3$.",
  },
  "tich-vh": {
    prompt:
      "Cho $|\\vec a|=2$, $|\\vec b|=3$ và góc giữa hai vectơ bằng $120^\\circ$. Tích vô hướng $\\vec a\\cdot\\vec b$ bằng bao nhiêu?",
    answer: "Tích vô hướng bằng $-3$.",
    checks: [
      {
        expr: "2*3*cos(2*pi/3)",
        expect: "-3",
      },
    ],
    why: "Ta có $\\vec a\\cdot\\vec b=|\\vec a||\\vec b|\\cos120^\\circ=2\\cdot3\\cdot\\left(-\\frac12\\right)=-3$. Góc tù cho tích vô hướng âm.",
    ask: {
      kind: "choice",
      options: ["$-3$", "$3$", "$-3\\sqrt{3}$", "$6$"],
      correct: 0,
    },
  },
  "toa-do-vt": {
    prompt:
      "Cho $A(1;\\ 1)$, $B(3;\\ 4)$ và $C(7;\\ 5)$. Tìm tọa độ điểm $D$ để $ABCD$ là hình bình hành.",
    answer: "Điểm $D$ có tọa độ $(5;\\ 2)$.",
    checks: [
      {
        expr: "1+7-3",
        expect: "5",
      },
      {
        expr: "1+5-4",
        expect: "2",
      },
    ],
    why: "Hình bình hành $ABCD$ có $\\overrightarrow{AD}=\\overrightarrow{BC}=(4;\\ 1)$. Do đó $D=A+(4;\\ 1)=(5;\\ 2)$.",
  },
  "trung-diem-trong-tam": {
    prompt:
      "Tam giác $ABC$ có $A(1;\\ 4)$, $B(5;\\ -2)$ và trọng tâm $G(2;\\ 1)$. Tìm tọa độ đỉnh $C$.",
    answer: "Đỉnh $C$ có tọa độ $(0;\\ 1)$.",
    checks: [
      {
        expr: "3*2-1-5",
        expect: "0",
      },
      {
        expr: "3*1-4-(-2)",
        expect: "1",
      },
    ],
    why: "Từ $x_G=\\frac{x_A+x_B+x_C}{3}$ có $x_C=3\\cdot2-1-5=0$. Tương tự $y_C=3\\cdot1-4-(-2)=1$.",
  },
  "goc-hai-vt": {
    prompt:
      "Tìm $m>0$ để góc giữa hai vectơ $\\vec a=(1;\\ m)$ và $\\vec b=(1;\\ 0)$ bằng $60^\\circ$.",
    answer: "Giá trị cần tìm là $m=\\sqrt{3}$.",
    checks: [
      {
        expr: "Max(*solve(1+x**2-4, x))",
        expect: "sqrt(3)",
      },
    ],
    why: "Ta có $\\cos60^\\circ=\\frac{1}{\\sqrt{1+m^2}}=\\frac12$ nên $1+m^2=4$ và $m^2=3$. Vì $m>0$ nên $m=\\sqrt3$.",
  },
  "dk-song-song-vuong": {
    prompt:
      "Cho $A(1;\\ 1)$, $B(3;\\ 2)$ và $C(2;\\ m)$. Tìm $m$ để tam giác $ABC$ vuông tại $A$.",
    answer: "Giá trị cần tìm là $m=-1$.",
    checks: [
      {
        expr: "solve(2*1+1*(x-1), x)[0]",
        expect: "-1",
      },
    ],
    why: "Ta có $\\overrightarrow{AB}=(2;\\ 1)$ và $\\overrightarrow{AC}=(1;\\ m-1)$. Vuông tại $A$ khi $2\\cdot1+1\\cdot(m-1)=0$, tức $m=-1$.",
  },
  "duong-thang": {
    prompt:
      "Tìm $m>0$ để khoảng cách từ $M(1;\\ 2)$ đến đường thẳng $3x+4y+m=0$ bằng $3$.",
    answer: "Giá trị cần tìm là $m=4$.",
    checks: [
      {
        expr: "solve(3*1+4*2+x-15, x)[0]",
        expect: "4",
      },
    ],
    why: "Khoảng cách là $\\frac{|3+8+m|}{5}=3$ nên $|11+m|=15$, cho $m=4$ hoặc $m=-26$. Chỉ $m=4$ dương.",
  },
  "vi-tri-hai-dt": {
    prompt:
      "Hai đường thẳng $mx+4y-5=0$ và $x+my+1=0$ song song với nhau (không trùng) với những giá trị $m$ nào?",
    answer: "Với $m=2$ hoặc $m=-2$.",
    checks: [
      {
        expr: "Max(*solve(x**2-4, x))",
        expect: "2",
      },
      {
        expr: "Min(*solve(x**2-4, x))",
        expect: "-2",
      },
    ],
    why: "Hai đường song song khi $m\\cdot m-4\\cdot1=0$, tức $m=\\pm2$. Với cả hai giá trị, hệ số tự do $-5$ và $1$ không tỉ lệ với các hệ số còn lại nên hai đường không trùng.",
    ask: {
      kind: "choice",
      options: ["Với $m=2$ hoặc $m=-2$.", "Chỉ với $m=2$.", "Chỉ với $m=4$."],
      correct: 0,
    },
  },
  "goc-hai-dt": {
    prompt:
      "Gọi $\\varphi$ là góc giữa hai đường thẳng $x+y=0$ và $2x-y+3=0$. Tính $\\cos\\varphi$.",
    answer: "Côsin bằng $\\frac{\\sqrt{10}}{10}$.",
    checks: [
      {
        expr: "Abs(1*2+1*(-1))/(sqrt(2)*sqrt(5))",
        expect: "sqrt(10)/10",
      },
    ],
    why: "Hai pháp tuyến là $(1;\\ 1)$ và $(2;\\ -1)$ nên $\\cos\\varphi=\\frac{|2-1|}{\\sqrt2\\cdot\\sqrt5}=\\frac{1}{\\sqrt{10}}=\\frac{\\sqrt{10}}{10}$.",
  },
  "kc-hai-song-song": {
    prompt:
      "Hai đường thẳng $3x-4y+1=0$ và $3x-4y+m=0$ cách nhau $2$. Tính tổng các giá trị của $m$.",
    answer: "Hai giá trị là $m=11$ và $m=-9$, nên tổng bằng $2$.",
    checks: [
      {
        expr: "solve(x-1-10, x)[0]+solve(x-1+10, x)[0]",
        expect: "2",
      },
    ],
    why: "Khoảng cách giữa hai đường là $\\frac{|m-1|}{5}=2$ nên $|m-1|=10$, cho $m=11$ hoặc $m=-9$. Tổng là $11+(-9)=2$.",
  },
  "lap-pt-dt": {
    prompt:
      "Đường thẳng đi qua $M(1;\\ 2)$ cắt hai trục $Ox$ và $Oy$ tại $A$ và $B$ sao cho $M$ là trung điểm của $AB$. Phương trình đường thẳng có dạng $2x+y+c=0$. Tìm $c$.",
    answer: "Giá trị cần tìm là $c=-4$.",
    checks: [
      {
        expr: "-(2*2+1*0)",
        expect: "-4",
      },
    ],
    why: "Vì $M$ là trung điểm nên $A(2;\\ 0)$ và $B(0;\\ 4)$. Đường $2x+y+c=0$ đi qua $A$ cho $4+c=0$, tức $c=-4$; điểm $B$ cũng thỏa $0+4-4=0$.",
  },
  "ba-conic": {
    prompt:
      "Elip $\\frac{x^2}{25}+\\frac{y^2}{9}=1$ có tiêu cự bằng bao nhiêu?",
    answer: "Tiêu cự bằng $8$.",
    why: "Ta có $c^2=25-9=16$ nên $c=4$ và tiêu cự là $2c=8$.",
    checks: [
      {
        expr: "2*sqrt(25-9)",
        expect: "8",
      },
    ],
  },
  "duong-tron": {
    prompt:
      "Viết phương trình đường tròn đường kính $AB$ với $A(1;\\ 2)$ và $B(5;\\ 4)$.",
    answer: "Phương trình là $(x-3)^2+(y-3)^2=5$.",
    checks: [
      {
        expr: "((5-1)**2+(4-2)**2)/4",
        expect: "5",
      },
      {
        expr: "(1+5)/2",
        expect: "3",
      },
    ],
    why: "Tâm là trung điểm $I(3;\\ 3)$. Bán kính bình phương bằng $\\frac{AB^2}{4}=\\frac{16+4}{4}=5$.",
  },
  "ung-dung-conic": {
    prompt:
      "Hai trạm vô tuyến cách nhau $100$ km. Một tàu có hiệu khoảng cách đến hai trạm luôn bằng $60$ km nên chạy trên một nhánh hypebol nhận hai trạm làm tiêu điểm. Tính độ dài bán trục ảo $b$ của hypebol đó theo km.",
    answer: "Bán trục ảo $b=40$ km.",
    checks: [
      {
        expr: "sqrt(50**2-30**2)",
        expect: "40",
      },
    ],
    why: "Hiệu khoảng cách bằng $2a=60$ nên $a=30$, và tiêu cự $2c=100$ nên $c=50$. Từ $b^2=c^2-a^2=2500-900=1600$ có $b=40$.",
  },
  "quy-tac": {
    prompt: "Có bao nhiêu số tự nhiên chẵn có ba chữ số đôi một khác nhau?",
    answer: "Có $328$ số.",
    checks: [
      {
        expr: "9*8+4*8*8",
        expect: "328",
      },
    ],
    why: "Nếu chữ số hàng đơn vị là $0$ thì có $9\\cdot8=72$ số. Nếu hàng đơn vị là một trong $4$ chữ số chẵn khác $0$ thì hàng trăm có $8$ cách (khác $0$ và khác hàng đơn vị), hàng chục có $8$ cách, được $4\\cdot8\\cdot8=256$ số; tổng là $328$.",
  },
  "hoan-vi": {
    prompt:
      "Nam tính số cách xếp $4$ bạn thành một hàng là $4^2=16$. Lỗi sai nằm ở đâu?",
    answer: "Phải là hoán vị: $4!=24$.",
    checks: [
      {
        expr: "factorial(4)",
        expect: "24",
      },
    ],
    why: "Mỗi bạn chỉ đứng một vị trí nên số cách là $4\\cdot3\\cdot2\\cdot1=24$.",
    hints: [
      "Nếu một bạn đã đứng đầu hàng, những ai còn có thể đứng ở vị trí thứ hai?",
      "Thử vẽ các ô cho từng vị trí và ghi số lựa chọn còn lại vào mỗi ô.",
    ],
    ask: {
      kind: "choice",
      options: [
        "Phải là $4+4=8$.",
        "Phải là hoán vị: $4!=24$.",
        "Không có lỗi, vì mỗi vị trí có $4$ lựa chọn.",
      ],
      correct: 1,
    },
  },
  "to-hop-bai": {
    prompt:
      "Một tổ có $6$ bạn nam và $4$ bạn nữ. Chọn $4$ bạn lập nhóm sao cho có ít nhất một bạn nữ. Có bao nhiêu cách?",
    answer: "Có $195$ cách.",
    checks: [
      {
        expr: "binomial(10,4)-binomial(6,4)",
        expect: "195",
      },
    ],
    why: "Số cách chọn tùy ý là $C_{10}^4=210$. Số cách chọn toàn nam là $C_6^4=15$, nên có $210-15=195$ cách chọn ít nhất một bạn nữ.",
  },
  "nhi-thuc": {
    prompt: "Tìm hệ số của $x^2$ trong khai triển $(2x-1)^5$.",
    answer: "Hệ số bằng $-40$.",
    checks: [
      {
        expr: "binomial(5,2)*2**2*(-1)**3",
        expect: "-40",
      },
    ],
    why: "Số hạng chứa $x^2$ ứng với $k=2$: $C_5^2(2x)^2(-1)^3=10\\cdot4x^2\\cdot(-1)=-40x^2$. Dấu âm đến từ lũy thừa lẻ của $-1$.",
  },
  "sai-so": {
    prompt:
      "Đo chiều dài một sân được $12{,}5$ m với sai số tuyệt đối không vượt quá $0{,}05$ m. Sai số tương đối tối đa là bao nhiêu phần trăm?",
    answer: "Sai số tương đối tối đa là $0{,}4\\%$.",
    checks: [
      {
        expr: "Rational(5,100)/Rational(125,10)*100",
        expect: "2/5",
      },
    ],
    why: "Sai số tương đối không vượt quá $\\frac{0{,}05}{12{,}5}=0{,}004$, tức $0{,}4\\%$.",
  },
  "phuong-sai": {
    prompt:
      "Một mẫu số liệu có số trung bình bằng $5$ và trung bình của các bình phương số liệu bằng $29$. Độ lệch chuẩn của mẫu bằng bao nhiêu?",
    answer: "Độ lệch chuẩn bằng $2$.",
    checks: [
      {
        expr: "sqrt(29-5**2)",
        expect: "2",
      },
    ],
    why: "Phương sai bằng trung bình bình phương trừ bình phương trung bình: $29-5^2=4$. Độ lệch chuẩn là căn bậc hai của $4$, tức $2$.",
  },
  "so-trung-binh": {
    prompt:
      "Lớp $10$A có $20$ học sinh với điểm trung bình $7{,}5$, lớp $10$B có $30$ học sinh với điểm trung bình $8$. Điểm trung bình chung của hai lớp bằng bao nhiêu?",
    answer: "Điểm trung bình chung bằng $7{,}8$.",
    checks: [
      {
        expr: "(20*Rational(15,2)+30*8)/50",
        expect: "39/5",
      },
    ],
    why: "Tổng điểm hai lớp là $20\\cdot7{,}5+30\\cdot8=150+240=390$. Chia cho $50$ học sinh được $7{,}8$, chứ không phải trung bình cộng $7{,}75$ của hai số.",
  },
  "so-ngoai-le": {
    prompt:
      "Mẫu số liệu đã xếp $2;\\ 4;\\ 5;\\ 6;\\ 7;\\ 9;\\ 30$ có $Q_1=4$ và $Q_3=9$. Mẫu có bao nhiêu giá trị ngoại lệ?",
    answer: "Có $1$ giá trị ngoại lệ, là $30$.",
    checks: [
      {
        expr: "9+Rational(3,2)*(9-4)",
        expect: "33/2",
      },
    ],
    why: "Khoảng tứ phân vị là $9-4=5$. Cận trên là $9+1{,}5\\cdot5=16{,}5$ và cận dưới là $4-7{,}5=-3{,}5$. Chỉ $30$ vượt cận trên nên có đúng một giá trị ngoại lệ.",
  },
  "liet-ke": {
    prompt:
      "Chọn ngẫu nhiên hai số khác nhau từ tập $\\{1;\\ 2;\\ 3;\\ 4;\\ 5\\}$. Xác suất để tổng hai số là số chẵn bằng bao nhiêu?",
    answer: "Xác suất bằng $\\frac{2}{5}$.",
    checks: [
      {
        expr: "(binomial(3,2)+binomial(2,2))/binomial(5,2)",
        expect: "2/5",
      },
    ],
    why: "Có $C_5^2=10$ cặp. Tổng chẵn khi hai số cùng lẻ ($C_3^2=3$ cặp) hoặc cùng chẵn ($C_2^2=1$ cặp), tức $4$ cặp, nên xác suất là $\\frac{4}{10}=\\frac25$.",
  },
  "bien-co-doi": {
    prompt:
      "Gieo hai con xúc xắc cân đối. Tính xác suất để có ít nhất một con xuất hiện mặt $6$ chấm.",
    answer: "Xác suất bằng $\\frac{11}{36}$.",
    checks: [
      {
        expr: "1-Rational(5,6)**2",
        expect: "11/36",
      },
    ],
    why: "Biến cố đối là không con nào ra mặt $6$, có $5\\cdot5=25$ kết quả trong $36$ kết quả. Vậy xác suất cần tìm là $1-\\frac{25}{36}=\\frac{11}{36}$.",
  },
  "vdc-xs-10": {
    prompt:
      "Rút ngẫu nhiên $3$ thẻ từ $10$ thẻ đánh số $1;\\ 2;\\ \\dots;\\ 10$. Tính xác suất để có ít nhất một thẻ mang số chẵn.",
    answer: "Xác suất bằng $\\frac{11}{12}$.",
    checks: [
      {
        expr: "1-binomial(5,3)/binomial(10,3)",
        expect: "11/12",
      },
    ],
    why: "Biến cố đối là cả ba thẻ đều lẻ, có $C_5^3=10$ cách trong $C_{10}^3=120$ cách. Xác suất cần tìm là $1-\\frac{10}{120}=\\frac{11}{12}$.",
  },
  "hinh-hop-10": {
    prompt:
      "Khối hộp chữ nhật có ba kích thước $2$, $3$ và $4$. Diện tích toàn phần bằng bao nhiêu?",
    answer: "Diện tích toàn phần bằng $52$.",
    why: "Cộng diện tích ba cặp mặt đối diện rồi nhân đôi. Ta tính được $2(2\\cdot 3+3\\cdot 4+2\\cdot 4)=52$.",
    checks: [
      {
        expr: "2*(2*3+3*4+2*4)",
        expect: "52",
      },
    ],
  },
  "da-dien-10": {
    prompt: "Khối chóp tứ giác có bao nhiêu mặt?",
    answer: "Khối chóp tứ giác có $5$ mặt.",
    why: "Có một mặt đáy tứ giác và bốn mặt bên tam giác, tổng cộng năm mặt.",
    checks: [
      {
        expr: "1+4",
        expect: "5",
      },
    ],
  },
};

export default fourth;
