import type { Pair, PlainConcept } from "./types.ts";

const R = String.raw;
const o = (vi: string, en: string): Pair => ({ vi, en });

export const expPlain: PlainConcept[] = [
  {
    id: "tang-theo-phan-tram",
    name: o("Hàm mũ: tăng theo phần trăm chứ không theo số cố định", "Exponential growth: by a percentage, not a fixed amount"),
    idea: o(
      R`Cộng thêm một lượng cố định mỗi kỳ là tăng đều. Nhân thêm một tỉ lệ cố định mỗi kỳ, như tăng $4\%$ tức nhân với $1{,}04$, là tăng theo hàm mũ: $A=A_0(1+r)^n$. Ban đầu trông chậm, về sau tăng rất nhanh vì phần tăng thêm cũng được tính phần trăm.`,
      R`Adding a fixed amount each period is steady growth. Multiplying by a fixed rate each period, such as growing $4\%$, that is multiplying by $1.04$, is exponential growth: $A=A_0(1+r)^n$. It looks slow at first and then speeds up, because the growth itself earns a percentage too.`,
    ),
    life: o(
      R`Một bát phở giá $50$ nghìn đồng, mỗi năm giá tăng $4\%$. Sau $10$ năm giá khoảng $50\cdot 1{,}04^{10}\approx 74$ nghìn đồng, chứ không phải $70$ nghìn như khi cộng thêm $2$ nghìn mỗi năm. Tiền gửi tiết kiệm có lãi nhập vốn, dân số, số người xem một video lan truyền đều tăng theo kiểu này.`,
      R`A bowl of pho costs $50$ thousand dong and its price rises $4\%$ a year. After $10$ years it is about $50\cdot 1.04^{10}\approx 74$ thousand, not the $70$ thousand you get by adding $2$ thousand a year. Savings with compound interest, populations and views of a viral video all grow this way.`,
    ),
    use: [
      o(R`Tìm tỉ lệ thay đổi mỗi kỳ $r$: tăng thì nhân với $1+r$, giảm thì nhân với $1-r$.`, R`Find the rate per period $r$: growth multiplies by $1+r$, decline by $1-r$.`),
      o(R`Đếm số kỳ $n$ cho khớp đơn vị với tỉ lệ: lãi theo năm thì đếm năm, lãi theo tháng thì đếm tháng.`, R`Count the periods $n$ in the same unit as the rate: a yearly rate counts years, a monthly rate counts months.`),
      o(R`Thế vào $A=A_0(1+r)^n$.`, R`Substitute into $A=A_0(1+r)^n$.`),
    ],
    worked: {
      ask: o(
        R`Gửi $100$ triệu đồng, lãi suất $6\%$ một năm, lãi nhập vốn. Sau $3$ năm có bao nhiêu tiền?`,
        R`You deposit $100$ million dong at $6\%$ a year, compounded yearly. How much is there after $3$ years?`,
      ),
      steps: [
        o(R`Mỗi năm số tiền nhân với $1{,}06$, qua $3$ năm là nhân $1{,}06^3$.`, R`Each year the money is multiplied by $1.06$, so over $3$ years by $1.06^3$.`),
        o(R`$100\cdot 1{,}06^3=100\cdot 1{,}191016=119{,}1016$.`, R`$100\cdot 1.06^3=100\cdot 1.191016=119.1016$.`),
      ],
      answer: o(R`Khoảng $119{,}1$ triệu đồng.`, R`About $119.1$ million dong.`),
    },
    trap: o(
      R`Nghĩ rằng giảm rồi tăng cùng một phần trăm thì về chỗ cũ. Hàng giảm giá $20\%$ rồi tăng lại $20\%$ chỉ còn $100\cdot 0{,}8\cdot 1{,}2=96$ phần trăm giá ban đầu, vì lần tăng tính trên giá đã giảm.`,
      R`Thinking that a drop and a rise of the same percentage cancel out. A price cut by $20\%$ and then raised by $20\%$ ends at $100\cdot 0.8\cdot 1.2=96$ percent of the start, because the rise is taken on the lower price.`,
    ),
    check: {
      ask: o(
        R`Một chiếc xe máy mất giá $10\%$ mỗi năm. Sau $2$ năm, giá trị của xe bằng bao nhiêu phần trăm giá mua?`,
        R`A scooter loses $10\%$ of its value each year. After $2$ years, what percentage of the purchase price is it worth?`,
      ),
      options: [o(R`$81\%$`, R`$81\%$`), o(R`$80\%$`, R`$80\%$`), o(R`$90\%$`, R`$90\%$`)],
      answer: 0,
      why: o(
        R`Mỗi năm nhân với $0{,}9$, hai năm là $0{,}9^2=0{,}81$. Con số $80\%$ là trừ hai lần $10\%$ của giá mua, nhưng năm thứ hai chỉ mất $10\%$ của giá còn lại.`,
        R`Each year multiplies by $0.9$, so two years give $0.9^2=0.81$. The $80\%$ subtracts $10\%$ of the purchase price twice, but the second year only loses $10\%$ of what is left.`,
      ),
    },
    checks: [
      { expr: "floor(50*Rational(104, 100)**10)", expect: "74" },
      { expr: "100*Rational(106, 100)**3", expect: "Rational(1191016, 10000)" },
      { expr: "100*Rational(8, 10)*Rational(12, 10)", expect: "96" },
      { expr: "Rational(9, 10)**2", expect: "Rational(81, 100)" },
    ],
  },
  {
    id: "logarit-bao-nhieu-lan",
    name: o("Logarit trả lời: phải nhân bao nhiêu lần?", "A logarithm answers: how many times do you multiply?"),
    idea: o(
      R`$\log_a b$ là số lần phải nhân $a$ với chính nó để được $b$. Ví dụ $\log_2 8=3$ vì $2\cdot 2\cdot 2=8$. Logarit là phép ngược của hàm mũ, dùng khi ẩn nằm trên số mũ.`,
      R`$\log_a b$ is how many times you multiply $a$ by itself to reach $b$. For example $\log_2 8=3$ because $2\cdot 2\cdot 2=8$. The logarithm undoes the exponential, and you reach for it when the unknown sits in the exponent.`,
    ),
    life: o(
      R`Gửi tiết kiệm lãi $7\%$ một năm thì bao lâu tiền gấp đôi? Cần $1{,}07^n=2$, tức $n=\log_{1{,}07}2\approx 10{,}2$, nên phải gửi đủ $11$ năm. Độ pH cũng là một thang logarit: nước có pH bằng $3$ chua gấp $10$ lần nước có pH bằng $4$.`,
      R`Saving at $7\%$ a year, how long until the money doubles? You need $1.07^n=2$, so $n=\log_{1.07}2\approx 10.2$, which means a full $11$ years. The pH scale is logarithmic too: water at pH $3$ is $10$ times as acidic as water at pH $4$.`,
    ),
    use: [
      o(R`Đưa phương trình về dạng $a^x=b$: chia hai vế để lũy thừa đứng một mình.`, R`Bring the equation to the form $a^x=b$: divide so the power stands alone.`),
      o(R`Lấy $x=\log_a b=\dfrac{\ln b}{\ln a}$, bấm máy tính nếu cần.`, R`Take $x=\log_a b=\dfrac{\ln b}{\ln a}$, with a calculator if needed.`),
      o("Nếu ẩn là số kỳ gửi hay số năm, làm tròn lên số nguyên, vì phải đủ kỳ mới được tính lãi.", "If the unknown counts periods or years, round up to a whole number, because interest only comes at the end of a full period."),
    ],
    worked: {
      ask: o(
        R`Dân số một tỉnh là $2$ triệu người và tăng $1{,}5\%$ mỗi năm. Sau ít nhất bao nhiêu năm dân số đạt $2{,}5$ triệu?`,
        R`A province has $2$ million people, growing $1.5\%$ a year. After how many years at least does it reach $2.5$ million?`,
      ),
      steps: [
        o(R`Cần $2\cdot 1{,}015^n\geq 2{,}5$, tức $1{,}015^n\geq 1{,}25$.`, R`You need $2\cdot 1.015^n\geq 2.5$, that is $1.015^n\geq 1.25$.`),
        o(R`$n\geq\dfrac{\ln 1{,}25}{\ln 1{,}015}\approx 14{,}99$.`, R`$n\geq\dfrac{\ln 1.25}{\ln 1.015}\approx 14.99$.`),
        o(R`Số năm là số nguyên nên làm tròn lên.`, R`Years are whole numbers, so round up.`),
      ],
      answer: o("Sau 15 năm.", "After 15 years."),
    },
    trap: o(
      R`Tách logarit của một tổng. $\log(a+b)$ không bằng $\log a+\log b$; tổng hai logarit là logarit của tích. Ví dụ $\log 10+\log 10=2=\log 100$, còn $\log(10+10)=\log 20\approx 1{,}3$.`,
      R`Splitting the logarithm of a sum. $\log(a+b)$ is not $\log a+\log b$; a sum of logarithms is the logarithm of a product. For example $\log 10+\log 10=2=\log 100$, while $\log(10+10)=\log 20\approx 1.3$.`,
    ),
    check: {
      ask: o(R`Nếu $2^x=32$ thì $x$ bằng bao nhiêu?`, R`If $2^x=32$, what is $x$?`),
      options: [o("5", "5"), o("16", "16"), o("4", "4")],
      answer: 0,
      why: o(
        R`Nhân $2$ với chính nó năm lần được $32$, nên $x=\log_2 32=5$. Số $16$ là lấy $32$ chia $2$, còn $2^4$ chỉ bằng $16$.`,
        R`Multiplying $2$ by itself five times gives $32$, so $x=\log_2 32=5$. The $16$ is $32$ divided by $2$, and $2^4$ is only $16$.`,
      ),
    },
    checks: [
      { expr: "log(8, 2)", expect: "3" },
      { expr: "floor(10*log(2)/log(Rational(107, 100)))", expect: "102" },
      { expr: "ceiling(log(2)/log(Rational(107, 100)))", expect: "11" },
      { expr: "ceiling(log(Rational(5, 4))/log(Rational(203, 200)))", expect: "15" },
      { expr: "floor(100*log(Rational(5, 4))/log(Rational(203, 200)))", expect: "1498" },
      { expr: "Rational(203, 200)**15 >= Rational(5, 4)", expect: "True" },
      { expr: "Rational(203, 200)**14 < Rational(5, 4)", expect: "True" },
      { expr: "log(100, 10)", expect: "2" },
      { expr: "floor(10*log(20, 10))", expect: "13" },
      { expr: "log(32, 2)", expect: "5" },
    ],
  },
];
