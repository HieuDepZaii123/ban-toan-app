/** Lớp Sáng tạo, thêm bên cạnh Cơ bản và Chuẩn thi đã có trên tờ. */
export const advanced: Record<string, { lines: string[]; drill: string; answer: string; steps: string[] }> = {
  quadratic: {
    lines: ["Tìm $m$ để có hai nghiệm thỏa điều kiện: cần $\\Delta>0$ rồi dùng Viète.", "GTLN–GTNN trên đoạn: so sánh hai đầu mút và đỉnh nếu đỉnh nằm trong đoạn."],
    drill: "GTNN của $y=x^2-4x+1$.",
    answer: "$-3$",
    steps: ["Đỉnh $x=2$.", "$y(2)=-3$.", "$a>0$ nên đây là giá trị nhỏ nhất."],
  },
  ineq: {
    lines: ["AM–GM chỉ chốt khi điểm rơi đạt được.", "Có thể đổi sang khảo sát một hàm một biến."],
    drill: "$x>0$. GTNN của $x+4/x$.",
    answer: "$4$",
    steps: ["$x+4/x\\ge 2\\sqrt{4}=4$.", "Dấu bằng khi $x=2$."],
  },
  exp: {
    lines: ["Lãi kép $T=A(1+r)^n$.", "Đặt $t=a^x>0$ khi phương trình đổi bậc."],
    drill: "Giải $\\log_3(x+2)=2$.",
    answer: "$x=7$",
    steps: ["Điều kiện $x>-2$.", "$x+2=9$.", "$x=7$ thỏa."],
  },
  sequence: {
    lines: ["CSN lùi vô hạn khi $|q|<1$: $S=u_1/(1-q)$.", "Ba số lập cấp số cộng khi số giữa là trung bình cộng."],
    drill: "$1+1/2+1/4+\\cdots$",
    answer: "$2$",
    steps: ["$u_1=1$, $q=1/2$.", "$S=1/(1-1/2)=2$."],
  },
  trig: {
    lines: ["$a\\sin x+b\\cos x$ có nghiệm khi $a^2+b^2\\ge c^2$.", "Giá trị lớn nhất là $\\sqrt{a^2+b^2}$."],
    drill: "GTLN của $3\\sin x+4\\cos x$.",
    answer: "$5$",
    steps: ["$\\sqrt{3^2+4^2}=5$."],
  },
  limit: {
    lines: ["Căn thức: nhân liên hợp.", "Tại vô cực: chia cho lũy thừa cao nhất."],
    drill: "$\\lim_{x\\to 0}(\\sqrt{x+4}-2)/x$.",
    answer: "$1/4$",
    steps: ["Nhân liên hợp.", "Còn $1/(\\sqrt{x+4}+2)$.", "Thế $x=0$ được $1/4$."],
  },
  derivative: {
    lines: ["Bài tối ưu: lập một hàm một biến trên miền xác định.", "Hàm hợp: đạo hàm lớp ngoài nhân đạo hàm lớp trong."],
    drill: "$f(x)=(x^2+1)^3$. Tính $f'(1)$.",
    answer: "$24$",
    steps: ["$f'=3(x^2+1)^2\\cdot 2x$.", "$f'(1)=3\\cdot 4\\cdot 2=24$."],
  },
  survey: {
    lines: ["Bậc ba có hai cực trị khi $y'=0$ có hai nghiệm phân biệt.", "Tiệm cận của phân thức bậc nhất: đứng và ngang."],
    drill: "GTLN của $y=-x^2+4x$ trên $[0;3]$.",
    answer: "$4$",
    steps: ["$y'=0$ tại $x=2$, nằm trong đoạn.", "$y(2)=4$ lớn hơn hai đầu mút."],
  },
  integral: {
    lines: ["Từng phần: $\\int u\\,dv=uv-\\int v\\,du$.", "Thể tích tròn xoay $V=\\pi\\int_a^b y^2\\,dx$."],
    drill: "Diện tích giữa $y=x$ và $y=x^2$ trên $[0;1]$.",
    answer: "$1/6$",
    steps: ["Trên đoạn, $x\\ge x^2$.", "$\\int_0^1(x-x^2)dx=1/2-1/3=1/6$."],
  },
  vector: {
    lines: ["Vuông góc khi tích vô hướng bằng 0.", "Độ dài là căn bậc hai của tổng bình phương tọa độ."],
    drill: "$A(1;0)$, $B(3;4)$. Tính $AB$.",
    answer: "$2\\sqrt{5}$",
    steps: ["$\\vec{AB}=(2;4)$.", "$AB=\\sqrt{20}=2\\sqrt{5}$."],
  },
  analytic: {
    lines: ["Khoảng cách điểm–mặt phẳng dùng pháp tuyến ở mẫu.", "Mặt cầu: hoàn thành bình phương để ra tâm và bán kính."],
    drill: "Khoảng cách từ $O$ đến $3x+4y-10=0$.",
    answer: "$2$",
    steps: ["$|-10|/\\sqrt{9+16}=10/5=2$."],
  },
  triangle: {
    lines: ["Chóp $V=\\dfrac13 Sh$, lăng trụ $V=Sh$.", "Đường chéo lập phương cạnh $a$ là $a\\sqrt{3}$."],
    drill: "Chóp tứ giác đều, cạnh đáy 2, cao 3. Tính $V$.",
    answer: "$4$",
    steps: ["Diện tích đáy $4$.", "$V=\\dfrac13\\cdot 4\\cdot 3=4$."],
  },
  combo: {
    lines: ["Có thứ tự thì chỉnh hợp, không thứ tự thì tổ hợp.", "Hệ số trong nhị thức lấy đúng số mũ cần tìm."],
    drill: "Hệ số của $x^2$ trong $(1+2x)^5$.",
    answer: "$40$",
    steps: ["Chọn $k=2$.", "$C_5^2\\cdot 2^2=40$."],
  },
  probability: {
    lines: ["Xác suất có điều kiện đổi mẫu số.", "Câu «ít nhất» thường đi đường biến cố đối."],
    drill: "Tung 3 đồng xu. Xác suất có ít nhất một mặt ngửa.",
    answer: "$7/8$",
    steps: ["Cả ba sấp có xác suất $1/8$.", "$1-1/8=7/8$."],
  },
  "thong-ke": {
    lines: ["Cộng cùng số vào mọi điểm thì trung bình dịch chuyển nhưng phương sai không đổi.", "Hệ số Pearson $r$ đo mức độ liên hệ tuyến tính, không chứng minh nhân quả."],
    drill: "Dãy $2,4,4,6,8$. Tính phương sai quần thể.",
    answer: "$\\dfrac{104}{25}=4{,}16$",
    steps: ["Trung bình $\\bar x=(2+4+4+6+8)/5=4{,}8$.", "Tổng bình phương độ lệch là $20{,}8$.", "Chia cho $n=5$ được $4{,}16=104/25$."],
  },
  "linear-algebra": {
    lines: ["Hệ $Ax=b$ có nghiệm duy nhất khi $\\det(A)\\neq0$; nếu $\\det(A)=0$ cần kiểm tra hạng.", "Giá trị riêng thỏa $A v=\\lambda v$, với $v\\neq0$."],
    drill: "Tính định thức của $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$.",
    answer: "$-2$",
    steps: ["Áp dụng $ad-bc$.", "$1\\cdot4-2\\cdot3=4-6=-2$."],
  },
  "calculus-advanced": {
    lines: ["Chuỗi hình học $\\sum r^n$ hội tụ khi $|r|<1$.", "Đạo hàm riêng lấy theo một biến, coi biến còn lại là hằng."],
    drill: "Cho $f(x,y)=x^2y$. Tính $\\partial f/\\partial x$ tại $(2,3)$.",
    answer: "$12$",
    steps: ["$\\partial f/\\partial x=2xy$.", "Thay $(2,3)$: $2\\cdot2\\cdot3=12$."],
  },
  "probability-advanced": {
    lines: ["$E[X]=\\sum xP(X=x)$, $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.", "CLT: trung bình mẫu lớn xấp xỉ chuẩn khi phương sai hữu hạn."],
    drill: "Cho $P(X=0)=0{,}5$, $P(X=2)=0{,}5$. Tính $E[X]$.",
    answer: "$1$",
    steps: ["$E[X]=0\\cdot0{,}5+2\\cdot0{,}5$.", "Kết quả $1$."],
  },
  linearalgebra: {
    lines: ["Hệ phương trình Ax=b có nghiệm khi rank(A) = rank M.", "Định thức không bằng 0 nghĩa là ma trận khả nghịch."],
    drill: "Xác định xem hệ $\\begin{cases} x+y=2 \\\\ x-y=0 \\end{cases}$ có nghiệm không.",
    answer: "Có nghiệm duy nhất $x=y=1$.",
    steps: ["Ma trận $A=\\begin{pmatrix}1&1\\\\1&-1\\\\end{pmatrix}$, định thức $-2\\neq0$, nên khả nghịch.", "Giải hệ được $x=y=1$.", "Hệ có nghiệm duy nhất."],
  },
  calculusadvanced: {
    lines: ["Tích phân bất định có hằng số C trên mỗi khoảng liên thông.", "Quy tắc thay thế: $\\int f(g(x))g'(x)dx = \\int f(u)du$ với $u=g(x)$."],
    drill: "Tính $\\int 2x\\cos(x^2)dx$.",
    answer: "$\\sin(x^2) + C$.",
    steps: ["Thay $u=x^2$, $du=2x\\,dx$.", "$\\int \\cos u\\,du=\\sin u+C=\\sin(x^2)+C$.", "Kết quả."],
  },
  probabilityadvanced: {
    lines: ["Phân phối chuẩn: hàm mật độ $f(x)=\\dfrac{1}{\\sqrt{2\\pi\\sigma^2}}e^{-\\dfrac{(x-\\mu)^2}{2\\sigma^2}}$.", "Quy tắc 68–95–99,7 cho phân phối chuẩn."],
    drill: "Xác suất biến ngẫu nhiên $X\\sim N(0,1)$ nằm trong $[-1;1]$ là bao nhiêu?",
    answer: "Khoảng $68\\%$.",
    steps: ["Khoảng $68\\%$ giá trị nằm trong một độ lệch chuẩn quanh trung bình.", "Với $\\mu=0$, $\\sigma=1$, đoạn $[-1;1]$ là $\\pm1$ độ lệch chuẩn.", "Kết quả khoảng $68\\%$."],
  },
};

/** Môn Đại học - Chứa nội dung đầu vào năm nhất Đại học Toán, thích hợp cho sinh viên hoặc học sinh nâng cao. */
export const university: Record<string, { lines: string[]; drill: string; answer: string; steps: string[] }> = {
  linearalgebra: {
    lines: ["Với ma trận vuông $A$, hệ $Ax=b$ có nghiệm duy nhất khi và chỉ khi $\\det(A)\\ne 0$.", "Với $v\\ne 0$, nếu $Av=\\lambda v$ thì $v$ là vectơ riêng ứng với giá trị riêng $\\lambda$."],
    drill: "Tính định thức và các giá trị riêng của $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$.",
    answer: "$\\det A=-2$. Hai giá trị riêng là $\\dfrac{5+\\sqrt{33}}{2}\\approx 5{,}37$ và $\\dfrac{5-\\sqrt{33}}{2}\\approx -0{,}37$.",
    steps: ["Định thức bằng $1\\cdot 4-2\\cdot 3=-2$.", "Ta có $\\det(A-\\lambda I)=(1-\\lambda)(4-\\lambda)-6=\\lambda^2-5\\lambda-2$.", "Giải $\\lambda^2-5\\lambda-2=0$ được $\\lambda=\\dfrac{5\\pm\\sqrt{33}}{2}$. Tổng hai nghiệm bằng $5$, tích bằng $-2$, đúng bằng vết và định thức của $A$."],
  },
  calculusadvanced: {
    lines: ["Tích phân bất định có hằng số C trên mỗi khoảng liên thông.", "Quy tắc thay thế: $\\int f(g(x))g'(x)dx = \\int f(u)du$ với $u=g(x)$.", "Chuỗi hình học $\\sum_{n=0}^\\infty r^n$ hội tụ khi $|r|<1$ với tổng $\\frac{1}{1-r}$."],
    drill: "Tính $\\int_0^1 e^x dx$ hoặc $\\sum_{n=0}^\\infty (\\frac{1}{2})^n$.",
    answer: "$\\int_0^1 e^x dx = e-1$ hoặc $\\sum_{n=0}^\\infty (\\frac{1}{2})^n = 2$",
    steps: ["Dùng fundamental theorem of calculus.", "Thay $u=x$, $du=dx$.", "Dùng công thức tổng vô cực $|r|<1$: $S=\\frac{a}{1-r}$."],
  },
  probabilityadvanced: {
    lines: ["Phân phối chuẩn: hàm mật độ $f(x)=\\dfrac{1}{\\sqrt{2\\pi\\sigma^2}}e^{-\\dfrac{(x-\\mu)^2}{2\\sigma^2}}$.", "Quy tắc 68–95–99,7: khoảng $\\pm1\\sigma$ chứa ~68\\%, $\\pm2\\sigma$ ~95\\%, $\\pm3\\sigma$ ~99,7\\%.", "CLT: trung bình mẫu $\\bar X$ tiến tới chuẩn khi $n\\to\\infty$ dù phân phối gốc không chuẩn."],
    drill: "Cho $X\\sim N(5,4)$. Tính $P(X\\in [3;7])$.",
    answer: "$P(X\\in [3;7]) = P(\\frac{3-5}{2}\\le Z\\le \\frac{7-5}{2}) = P(-1\\le Z\\le 1) \\approx 68\\%$",
    steps: [" Chuẩn hóa: $Z = \\frac{X-\\mu}{\\sigma} = \\frac{X-5}{2}$.", "Đoạn $[3;7]$ tương ứng với $Z\\in [-1;1]$.", "Theo quy tắc 68–95–99,7, xác suất khoảng $68\\%$."],
  },
};
