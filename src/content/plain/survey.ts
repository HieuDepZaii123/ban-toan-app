import type { Pair, PlainConcept } from "./types.ts";

const R = String.raw;
const o = (vi: string, en: string): Pair => ({ vi, en });

export const surveyPlain: PlainConcept[] = [
  {
    id: "len-xuong-cuc-tri",
    name: o("Dấu của đạo hàm cho biết đồ thị đang lên hay xuống", "The sign of the derivative tells you up or down"),
    idea: o(
      R`Trên khoảng nào $f'(x)>0$ thì đồ thị đi lên, $f'(x)<0$ thì đi xuống. Chỗ $f'$ đổi dấu là đỉnh hoặc đáy, gọi là cực đại hoặc cực tiểu.`,
      R`Where $f'(x)>0$ the graph goes up, and where $f'(x)<0$ it goes down. Where $f'$ changes sign you find a peak or a dip, called a local maximum or minimum.`,
    ),
    life: o(
      R`Đi xe qua đèo Hải Vân: đoạn leo có độ dốc dương, đoạn đổ xuống có độ dốc âm. Đỉnh đèo là chỗ độ dốc bằng $0$ và đổi từ dương sang âm. Đọc dấu của độ dốc là biết mình đang leo, đang xuống hay vừa qua đỉnh.`,
      R`Riding over the Hai Van Pass: the climb has a positive slope and the descent a negative one. The top is where the slope is $0$ and turns from positive to negative. Reading the sign of the slope tells you whether you are climbing, descending or just past the top.`,
    ),
    use: [
      o(R`Tính $f'(x)$ rồi tìm những chỗ $f'(x)=0$ hoặc $f'$ không xác định.`, R`Work out $f'(x)$ and find where $f'(x)=0$ or where $f'$ is undefined.`),
      o("Chia trục số tại các điểm đó, thử một số bất kỳ trong mỗi khoảng để biết dấu của đạo hàm.", "Split the number line at those points and try any number in each interval to get the sign of the derivative."),
      o(R`Dương thì hàm tăng, âm thì giảm. Đổi từ $+$ sang $-$ là cực đại, từ $-$ sang $+$ là cực tiểu.`, R`Positive means increasing, negative means decreasing. A change from $+$ to $-$ is a maximum, from $-$ to $+$ a minimum.`),
    ],
    worked: {
      ask: o(R`Hàm $f(x)=x^3-3x^2$ tăng, giảm ở đâu và có cực trị nào?`, R`Where does $f(x)=x^3-3x^2$ increase or decrease, and what are its extrema?`),
      steps: [
        o(R`$f'(x)=3x^2-6x=3x(x-2)$, bằng $0$ tại $x=0$ và $x=2$.`, R`$f'(x)=3x^2-6x=3x(x-2)$, which is $0$ at $x=0$ and $x=2$.`),
        o(R`Thử $x=-1$: $f'(-1)=9>0$. Thử $x=1$: $f'(1)=-3<0$. Thử $x=3$: $f'(3)=9>0$.`, R`Try $x=-1$: $f'(-1)=9>0$. Try $x=1$: $f'(1)=-3<0$. Try $x=3$: $f'(3)=9>0$.`),
        o(R`Vậy hàm tăng trên $(-\infty;0)$ và $(2;+\infty)$, giảm trên $(0;2)$.`, R`So it increases on $(-\infty,0)$ and $(2,+\infty)$ and decreases on $(0,2)$.`),
      ],
      answer: o(R`Cực đại $f(0)=0$, cực tiểu $f(2)=-4$.`, R`Local maximum $f(0)=0$, local minimum $f(2)=-4$.`),
    },
    trap: o(
      R`Thấy $f'(a)=0$ là kết luận ngay có cực trị. Hàm $y=x^3$ có $y'(0)=0$ nhưng $y'$ dương ở cả hai bên, hàm vẫn tăng qua $0$. Luôn kiểm tra đạo hàm có đổi dấu hay không.`,
      R`Concluding there is an extremum as soon as $f'(a)=0$. For $y=x^3$, $y'(0)=0$ but $y'$ is positive on both sides, so the function keeps rising through $0$. Always check that the derivative changes sign.`,
    ),
    check: {
      ask: o(
        R`Đạo hàm $f'$ âm khi $x<1$, bằng $0$ tại $x=1$ và dương khi $x>1$. Tại $x=1$ hàm số có gì?`,
        R`The derivative $f'$ is negative for $x<1$, $0$ at $x=1$ and positive for $x>1$. What happens at $x=1$?`,
      ),
      options: [o("Cực tiểu", "A local minimum"), o("Cực đại", "A local maximum"), o("Không có cực trị", "No extremum")],
      answer: 0,
      why: o(
        R`Đồ thị đi xuống rồi đi lên, nên $x=1$ là đáy. Đổi dấu từ $-$ sang $+$ là cực tiểu.`,
        R`The graph goes down and then up, so $x=1$ is a dip. A change from $-$ to $+$ is a minimum.`,
      ),
    },
    checks: [
      { expr: "factor(diff(x**3 - 3*x**2, x))", expect: "3*x*(x - 2)" },
      { expr: "diff(x**3 - 3*x**2, x).subs(x, -1)", expect: "9" },
      { expr: "diff(x**3 - 3*x**2, x).subs(x, 1)", expect: "-3" },
      { expr: "diff(x**3 - 3*x**2, x).subs(x, 3)", expect: "9" },
      { expr: "(x**3 - 3*x**2).subs(x, 2)", expect: "-4" },
    ],
  },
  {
    id: "lon-nhat-nho-nhat",
    name: o("Giá trị lớn nhất, nhỏ nhất: chỉ cần so vài con số", "Largest and smallest values: compare a few numbers"),
    idea: o(
      R`Trên một đoạn $[a;b]$, giá trị lớn nhất và nhỏ nhất của một hàm liên tục chỉ có thể nằm ở hai đầu mút hoặc ở những chỗ $f'=0$ bên trong đoạn. Vì thế không cần vẽ cả đồ thị, chỉ cần tính và so vài con số.`,
      R`On an interval $[a,b]$, the largest and smallest values of a continuous function can only sit at the two endpoints or where $f'=0$ inside. So there is no need to draw the whole graph: work out a few numbers and compare them.`,
    ),
    life: o(
      R`Gấp một tấm bìa vuông cạnh $60$ cm thành hộp không nắp bằng cách cắt bốn góc là bốn hình vuông cạnh $x$. Cắt ít thì hộp nông, cắt nhiều thì đáy nhỏ. Có đúng một cỡ cắt cho hộp đựng nhiều nhất, và đạo hàm tìm ra nó.`,
      R`Fold a $60$ cm square of card into an open box by cutting a square of side $x$ from each corner. Cut too little and the box is shallow; cut too much and the base is tiny. One cut gives the biggest box, and the derivative finds it.`,
    ),
    use: [
      o("Đặt ẩn, viết đại lượng cần lớn nhất hoặc nhỏ nhất thành hàm một biến, và ghi rõ ẩn được chạy trong khoảng nào.", "Choose the unknown, write the quantity to maximise or minimise as a one-variable function, and state the range of the unknown."),
      o(R`Tìm các điểm $f'=0$ nằm trong khoảng đó, bỏ những điểm nằm ngoài.`, R`Find the points where $f'=0$ inside that range and drop any outside it.`),
      o("Tính giá trị của hàm tại các điểm đó và tại hai đầu, số lớn nhất là giá trị lớn nhất, số nhỏ nhất là giá trị nhỏ nhất.", "Work out the function at those points and at the two ends. The biggest number is the maximum and the smallest is the minimum."),
    ],
    worked: {
      ask: o(R`Với tấm bìa cạnh $60$ cm ở trên, cắt góc cạnh $x$ bằng bao nhiêu thì hộp có thể tích lớn nhất?`, R`For the $60$ cm card above, what corner cut $x$ gives the largest volume?`),
      steps: [
        o(R`Đáy hộp là hình vuông cạnh $60-2x$, chiều cao $x$, nên $V(x)=x(60-2x)^2$ với $0<x<30$.`, R`The base is a square of side $60-2x$ and the height is $x$, so $V(x)=x(60-2x)^2$ with $0<x<30$.`),
        o(R`$V'(x)=(60-2x)(60-6x)$, bằng $0$ tại $x=10$ trong khoảng đang xét.`, R`$V'(x)=(60-2x)(60-6x)$, which is $0$ at $x=10$ inside the range.`),
        o(R`Gần hai đầu $x=0$ và $x=30$ hộp có thể tích về $0$, còn $V(10)=10\cdot 40^2=16000$.`, R`Near the two ends $x=0$ and $x=30$ the volume shrinks to $0$, while $V(10)=10\cdot 40^2=16000$.`),
      ],
      answer: o(R`Cắt $x=10$ cm, hộp chứa $16000$ cm³, tức $16$ lít.`, R`Cut $x=10$ cm and the box holds $16000$ cm³, that is $16$ litres.`),
    },
    trap: o(
      R`Quên so với đầu mút, hoặc dùng cả điểm nằm ngoài đoạn. Với $f(x)=x^3-3x$ trên $[0;2]$: $f'=0$ tại $x=\pm 1$ nhưng $x=-1$ không thuộc đoạn. So $f(0)=0$, $f(1)=-2$, $f(2)=2$ thì giá trị lớn nhất là $2$, nằm ở đầu mút chứ không ở chỗ $f'=0$.`,
      R`Forgetting the endpoints, or using a point outside the interval. For $f(x)=x^3-3x$ on $[0,2]$: $f'=0$ at $x=\pm 1$, but $x=-1$ is not in the interval. Comparing $f(0)=0$, $f(1)=-2$, $f(2)=2$, the maximum is $2$, at an endpoint and not where $f'=0$.`,
    ),
    check: {
      ask: o(
        R`Hàm $f$ liên tục trên $[0;4]$, $f'=0$ chỉ tại $x=1$, và $f(0)=3$, $f(1)=-1$, $f(4)=5$. Giá trị lớn nhất của $f$ trên đoạn là bao nhiêu?`,
        R`$f$ is continuous on $[0,4]$, $f'=0$ only at $x=1$, and $f(0)=3$, $f(1)=-1$, $f(4)=5$. What is the largest value of $f$ on the interval?`,
      ),
      options: [o("5", "5"), o("3", "3"), o("−1", "−1")],
      answer: 0,
      why: o(
        R`So cả ba con số ở hai đầu mút và ở chỗ $f'=0$: lớn nhất là $f(4)=5$. Điểm $x=1$ cho giá trị nhỏ nhất, không phải lớn nhất.`,
        R`Compare all three numbers, at the two ends and where $f'=0$: the largest is $f(4)=5$. The point $x=1$ gives the minimum, not the maximum.`,
      ),
    },
    checks: [
      { expr: "expand(diff(x*(60 - 2*x)**2, x))", expect: "expand((60 - 2*x)*(60 - 6*x))" },
      { expr: "(x*(60 - 2*x)**2).subs(x, 10)", expect: "16000" },
      { expr: "(x**3 - 3*x).subs(x, 1)", expect: "-2" },
      { expr: "(x**3 - 3*x).subs(x, 2)", expect: "2" },
      { expr: "factor(diff(x**3 - 3*x, x))", expect: "3*(x - 1)*(x + 1)" },
    ],
  },
  {
    id: "tiem-can",
    name: o("Tiệm cận: đường mà đồ thị bám theo khi đi xa", "Asymptotes: lines the graph hugs far away"),
    idea: o(
      R`Tiệm cận ngang $y=L$: khi $x$ rất lớn, giá trị của hàm tiến sát $L$. Tiệm cận đứng $x=a$: khi $x$ tiến tới $a$, giá trị của hàm lớn không giới hạn, theo chiều dương hoặc âm.`,
      R`A horizontal asymptote $y=L$: as $x$ gets very large, the function gets closer and closer to $L$. A vertical asymptote $x=a$: as $x$ approaches $a$, the function grows without bound, up or down.`,
    ),
    life: o(
      R`In $x$ cuốn sách tốn $5$ triệu đồng làm khuôn in cộng $20$ nghìn đồng giấy mực mỗi cuốn. Giá trung bình mỗi cuốn là $\dfrac{20x+5000}{x}$ nghìn đồng. In càng nhiều thì tiền khuôn được chia cho nhiều cuốn, giá mỗi cuốn tiến sát $20$ nghìn nhưng không bao giờ xuống dưới. Đường $y=20$ là tiệm cận ngang.`,
      R`Printing $x$ books costs $5$ million dong for the printing plates plus $20$ thousand dong of paper and ink per book. The average cost per book is $\dfrac{20x+5000}{x}$ thousand dong. The more you print, the thinner the plate cost is spread, so the price per book creeps towards $20$ thousand but never drops below it. The line $y=20$ is a horizontal asymptote.`,
    ),
    use: [
      o(R`Tiệm cận ngang: tìm giới hạn khi $x\to\pm\infty$. Với phân thức có tử và mẫu cùng bậc, lấy tỉ số hai hệ số của số hạng bậc cao nhất.`, R`Horizontal: find the limit as $x\to\pm\infty$. For a fraction whose top and bottom have the same degree, take the ratio of the leading coefficients.`),
      o("Tiệm cận đứng: tìm chỗ mẫu bằng 0 mà tử khác 0.", "Vertical: find where the denominator is 0 but the numerator is not 0."),
      o("Rút gọn phân thức trước, vì nhân tử chung bị triệt tiêu thì không tạo tiệm cận đứng.", "Simplify the fraction first, because a common factor that cancels does not give a vertical asymptote."),
    ],
    worked: {
      ask: o(R`Tìm các tiệm cận của $y=\dfrac{2x+1}{x-1}$.`, R`Find the asymptotes of $y=\dfrac{2x+1}{x-1}$.`),
      steps: [
        o(R`Tử và mẫu cùng bậc một, tỉ số hệ số là $\dfrac{2}{1}=2$, nên có tiệm cận ngang $y=2$.`, R`Top and bottom both have degree one and the coefficient ratio is $\dfrac{2}{1}=2$, so $y=2$ is a horizontal asymptote.`),
        o(R`Mẫu bằng $0$ tại $x=1$, lúc đó tử bằng $3\neq 0$, nên có tiệm cận đứng $x=1$.`, R`The denominator is $0$ at $x=1$, where the numerator is $3\neq 0$, so $x=1$ is a vertical asymptote.`),
      ],
      answer: o(R`Tiệm cận ngang $y=2$, tiệm cận đứng $x=1$.`, R`Horizontal asymptote $y=2$, vertical asymptote $x=1$.`),
    },
    trap: o(
      R`Thấy mẫu bằng $0$ là kết luận có tiệm cận đứng. Hàm $y=\dfrac{x^2-1}{x-1}$ rút gọn được thành $x+1$ khi $x\neq 1$: đồ thị chỉ là một đường thẳng bị khuyết một điểm, không có tiệm cận đứng $x=1$.`,
      R`Calling every point where the denominator is $0$ a vertical asymptote. $y=\dfrac{x^2-1}{x-1}$ simplifies to $x+1$ for $x\neq 1$: the graph is a line with one point missing, with no vertical asymptote at $x=1$.`,
    ),
    check: {
      ask: o(R`Tiệm cận ngang của $y=\dfrac{3x-6}{x+2}$ là đường nào?`, R`What is the horizontal asymptote of $y=\dfrac{3x-6}{x+2}$?`),
      options: [o(R`$y=3$`, R`$y=3$`), o(R`$y=-2$`, R`$y=-2$`), o(R`$y=-3$`, R`$y=-3$`)],
      answer: 0,
      why: o(
        R`Tỉ số hai hệ số bậc cao nhất là $\dfrac{3}{1}=3$. Số $-2$ đến từ tiệm cận đứng $x=-2$, còn $-3$ là lấy nhầm $\dfrac{-6}{2}$.`,
        R`The ratio of the leading coefficients is $\dfrac{3}{1}=3$. The $-2$ belongs to the vertical asymptote $x=-2$, and $-3$ comes from wrongly taking $\dfrac{-6}{2}$.`,
      ),
    },
    checks: [
      { expr: "limit((20*x + 5000)/x, x, oo)", expect: "20" },
      { expr: "limit((2*x + 1)/(x - 1), x, oo)", expect: "2" },
      { expr: "(2*x + 1).subs(x, 1)", expect: "3" },
      { expr: "limit((x**2 - 1)/(x - 1), x, 1)", expect: "2" },
      { expr: "limit((3*x - 6)/(x + 2), x, oo)", expect: "3" },
    ],
  },
];
