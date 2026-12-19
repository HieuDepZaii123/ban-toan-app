import type { TopicDang } from "./types.ts";

const R = String.raw;

export const probabilityAdvancedDang: TopicDang = {
  id: "probability-advanced",
  title: "Xác suất nâng cao",
  dang: [
    {
      name: "Tính kỳ vọng biến rời rạc",
      nhanDang: "Dạng bài cho bảng giá trị và xác suất của biến ngẫu nhiên rời rạc.",
      phuongPhap: "Tính $E[X]=\\sum xP(X=x)$ bằng cách nhân từng giá trị với xác suất rồi cộng.",
      viDu: {
        prompt: R`Biến $X$ nhận $0,1,2$ với xác suất $0{,}2;0{,}5;0{,}3$. Tính $E[X]$.`,
        steps: [
          { claim: R`Tính $E[X]=0\cdot0{,}2+1\cdot0{,}5+2\cdot0{,}3$.`, why: R`Mỗi số hạng là giá trị nhân với xác suất tương ứng.` },
          { claim: R`Kết quả bằng $1{,}1$.`, why: R`Tính tổng $0+0{,}5+0{,}6$ được $1{,}1$.` },
        ],
        ket: R`Kỳ vọng $E[X]$ bằng $1{,}1$.`,
        check: { expr: "0*Rational(1,5)+1*Rational(1,2)+2*Rational(3,10)", expect: "Rational(11,10)" },
      },
      loi: R`Lấy trung bình cộng các giá trị mà quên trọng số xác suất sẽ cho kết quả sai.`,
      luyen: {
        prompt: R`Biến $Y$ nhận $1,2,3$ với xác suất $0{,}2;0{,}3;0{,}5$. Tính $E[Y]$.`,
        think: R`Nhân từng giá trị với xác suất rồi cộng lại.`,
        answer: R`Kỳ vọng bằng $2{,}3$.`,
        steps: [
          { claim: R`Tính $E[Y]=1\cdot0{,}2+2\cdot0{,}3+3\cdot0{,}5$.`, why: R`Áp dụng công thức kỳ vọng cho biến rời rạc.` },
          { claim: R`Kết quả bằng $2{,}3$.`, why: R`Tính tổng $0{,}2+0{,}6+1{,}5$ được $2{,}3$.` },
        ],
        check: { expr: "1*Rational(1,5)+2*Rational(3,10)+3*Rational(1,2)", expect: "Rational(23,10)" },
        kind: "luyen",
      },
    },
    {
      name: "Tính phương sai từ kỳ vọng",
      nhanDang: "Dạng bài cho $E[X]$ và $E[X^2]$ hoặc cho bảng phân phối để tính phương sai.",
      phuongPhap: "Dùng công thức $\\operatorname{Var}(X)=E[X^2]-(E[X])^2$.",
      viDu: {
        prompt: R`Cho $E[X]=2$ và $E[X^2]=5$. Tính $\operatorname{Var}(X)$.`,
        steps: [
          { claim: R`Bình phương kỳ vọng cho $(E[X])^2=4$.`, why: R`Tính $2^2=4$.` },
          { claim: R`Theo công thức, $\operatorname{Var}(X)=5-4=1$.`, why: R`Lấy $E[X^2]$ trừ bình phương kỳ vọng.` },
        ],
        ket: R`Phương sai bằng $1$.`,
        check: { expr: "5-2**2", expect: "1" },
      },
      loi: R`Quên bình phương $E[X]$ hoặc trừ nhầm thứ tự là lỗi phổ biến.`,
      luyen: {
        prompt: R`Cho $E[X]=1$ và $E[X^2]=2$. Tính $\operatorname{Var}(X)$.`,
        think: R`Lấy moment bậc hai trừ bình phương kỳ vọng.`,
        answer: R`Phương sai bằng $1$.`,
        steps: [
          { claim: R`Bình phương kỳ vọng cho $(E[X])^2=1$.`, why: R`Tính $1^2=1$.` },
          { claim: R`$\operatorname{Var}(X)=1$.`, why: R`Tính $2-1=1$.` },
        ],
        check: { expr: "2-1**2", expect: "1" },
        kind: "luyen",
      },
    },
    {
      name: "Tính xác suất nhị thức",
      nhanDang: "Dạng bài có số phép thử cố định, hai kết quả, độc lập và cùng xác suất.",
      phuongPhap: "Dùng công thức $P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$.",
      viDu: {
        prompt: R`Với $X\sim \operatorname{Bin}(4,0{,}5)$, tính $P(X=2)$.`,
        steps: [
          { claim: R`Có $\binom{4}{2}=6$ cách chọn vị trí thành công.`, why: R`Chọn 2 trong 4 phép thử là $C_4^2=6$.` },
          { claim: R`Nên $P(X=2)=6\cdot(0{,}5)^4=3/8$.`, why: R`Nhân hệ số tổ hợp với $p^2(1-p)^2=(0{,}5)^4$.` },
        ],
        ket: R`Xác suất bằng $\frac{3}{8}$.`,
        check: { expr: "binomial(4,2)*Rational(1,16)", expect: "Rational(3,8)" },
      },
      loi: R`Quên hệ số tổ hợp $\binom{n}{k}$ sẽ làm thiếu số trường hợp thuận lợi.`,
      luyen: {
        prompt: R`Với $X\sim \operatorname{Bin}(3,0{,}5)$, tính $P(X=1)$.`,
        think: R`Chọn 1 phép thử thành công trong 3 phép thử.`,
        answer: R`Xác suất bằng $\frac{3}{8}$.`,
        steps: [
          { claim: R`Có $\binom{3}{1}=3$ cách chọn vị trí thành công.`, why: R`Chọn 1 trong 3 phép thử là $C_3^1=3$.` },
          { claim: R`Nên $P(X=1)=3\cdot(0{,}5)^3=3/8$.`, why: R`Nhân $\binom{3}{1}$ với $p(1-p)^2=(0{,}5)^3$.` },
        ],
        check: { expr: "binomial(3,1)*Rational(1,8)", expect: "Rational(3,8)" },
        kind: "luyen",
      },
    },
  ],
  sangTao: [
    {
      prompt: R`Số liệu giả định: một trò chơi cho $0,1,2$ điểm với xác suất $0{,}3;0{,}4;0{,}3$. Tính điểm kỳ vọng.`,
      think: R`Nhân điểm với xác suất rồi cộng.`,
      answer: R`Điểm kỳ vọng bằng 1 điểm.`,
      steps: [
        { claim: R`Tính $E[X]=0\cdot0{,}3+1\cdot0{,}4+2\cdot0{,}3$.`, why: R`Áp dụng công thức kỳ vọng cho bảng phân phối.` },
        { claim: R`Kết quả bằng $1$.`, why: R`Tính $0+0{,}4+0{,}6=1$.` },
      ],
      check: { expr: "0*Rational(3,10)+1*Rational(2,5)+2*Rational(3,10)", expect: "1" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: tỷ lệ sản phẩm đạt là $0{,}8$ trong 5 lần kiểm tra độc lập. Tính kỳ vọng số sản phẩm đạt.`,
      think: R`Đây là nhị thức nên dùng $E[X]=np$.`,
      answer: R`Kỳ vọng bằng 4 sản phẩm.`,
      steps: [
        { claim: R`Mô hình là $\operatorname{Bin}(5,0{,}8)$.`, why: R`Có 5 phép thử độc lập, mỗi phép có xác suất đạt $0{,}8$.` },
        { claim: R`$E[X]=4$.`, why: R`Áp dụng $np=5\cdot0{,}8=4$.` },
      ],
      check: { expr: "5*Rational(4,5)", expect: "4" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: biến $X$ có $E[X]=3$ và $E[X^2]=10$. Tính phương sai.`,
      think: R`Dùng công thức $E[X^2]-(E[X])^2$.`,
      answer: R`Phương sai bằng 1 đơn vị bình phương.`,
      steps: [
        { claim: R`$(E[X])^2=9$.`, why: R`Bình phương $3$ cho $9$.` },
        { claim: R`Phương sai bằng $1$.`, why: R`Tính $10-9=1$.` },
      ],
      check: { expr: "10-3**2", expect: "1" },
      kind: "thuc-te",
    },
    {
      prompt: R`Số liệu giả định: một bài kiểm tra có 2 câu đúng sai, đoán ngẫu nhiên. Tính xác suất đúng đúng 1 câu.`,
      think: R`Dùng nhị thức với $n=2,k=1,p=1/2$.`,
      answer: R`Xác suất bằng 1/2 lần.`,
      steps: [
        { claim: R`Có $\binom{2}{1}=2$ cách chọn câu đúng.`, why: R`Chọn 1 trong 2 câu là $C_2^1=2$.` },
        { claim: R`Xác suất bằng $1/2$.`, why: R`Tính $2\cdot(1/2)^2=2/4=1/2$.` },
      ],
      check: { expr: "binomial(2,1)*Rational(1,4)", expect: "Rational(1,2)" },
      kind: "thuc-te",
    },
    {
      prompt: R`Thay giả thiết phân phối $0,1,2$ bằng một phân phối có tham số $p$. Hãy tự ra một giá trị $p$ và dự đoán kỳ vọng.`,
      think: R`Chọn $P(X=0)=p,P(X=1)=1-p$ với $p=0{,}25$, khi đó $E[X]=0{,}75$.`,
      answer: R`Với $p=0{,}25$, kỳ vọng bằng $0{,}75$.`,
      steps: [
        { claim: R`Với Bernoulli, $E[X]=0\cdot p+1\cdot(1-p)=1-p$.`, why: R`Thay xác suất $p$ và $1-p$ vào công thức kỳ vọng.` },
        { claim: R`Với $p=0{,}25$ thì $E[X]=0{,}75$.`, why: R`Thay $p=0{,}25$ vào $1-p$ được $0{,}75$.` },
      ],
      check: { expr: "1-Rational(1,4)", expect: "Rational(3,4)" },
      kind: "tu-ra-de",
    },
  ],
};
