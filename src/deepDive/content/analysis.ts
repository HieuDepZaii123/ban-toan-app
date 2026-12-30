import type { Dive } from "../types.ts";

const R = String.raw;

export const analysisDives: readonly Dive[] = [
  {
    id: "trig",
    grade: 11,
    nickname: ["Vòng quay bất tận", "The endless circle"],
    hook: [
      "Bạn ngồi yên trong cabin. Vì sao độ cao lúc đổi nhanh, lúc gần như đứng lại, dù đu quay vẫn quay đều?",
      "Your cabin moves at constant speed. Why does its height sometimes change quickly and sometimes barely change?",
    ],
    puzzle: {
      ask: [
        "Một đu quay quay một vòng hết 10 phút (quay đều). Sau 25 phút, cabin của bạn ở đâu so với lúc đầu?",
        "A Ferris wheel takes 10 minutes per turn at a steady speed. After 25 minutes, where is your cabin compared with the start?",
      ],
      choices: [
        ["Về đúng chỗ cũ", "Back where it started"],
        ["Ở vị trí đối diện", "At the opposite point"],
        ["Đi được một phần tư vòng", "A quarter turn on"],
        ["Đi được ba phần tư vòng", "Three quarters of a turn on"],
      ],
      answer: 1,
      hint: ["Bỏ các vòng trọn đi, chỉ giữ phần dư.", "Throw away whole turns and keep the remainder."],
      why: [
        "25 phút là 2 vòng trọn cộng nửa vòng, nên cabin ở vị trí đối diện. Đó là tính tuần hoàn.",
        "25 minutes is two whole turns plus half a turn, so the cabin is opposite. That is periodicity.",
      ],
    },
    idea: [
      [
        R`Lấy điểm $M$ trên đường tròn bán kính 1, quay góc $\alpha$: $\cos\alpha$ là hoành độ, $\sin\alpha$ là tung độ. Mọi đẳng thức lượng giác là chuyện của một điểm đang quay.`,
        R`Take a point $M$ on the unit circle turned through angle $\alpha$: $\cos\alpha$ is its $x$, $\sin\alpha$ its $y$. Every trigonometric identity is a story about one turning point.`,
      ],
      [
        R`Quay thêm một vòng ($2\pi$, tức $360^\circ$) thì về chỗ cũ: sin và cos tuần hoàn chu kỳ $2\pi$.`,
        R`One more turn ($2\pi$, or $360^\circ$) brings you back: sine and cosine have period $2\pi$.`,
      ],
    ],
    facts: [
      [
        [R`$\sin^2x+\cos^2x=1$.`, R`$\sin^2x+\cos^2x=1$.`],
        [R`Mọi số thực $x$.`, R`Every real $x$.`],
      ],
      [
        [R`$\tan x=\dfrac{\sin x}{\cos x}$.`, R`$\tan x=\dfrac{\sin x}{\cos x}$.`],
        [R`$\cos x\neq0$, tức $x\neq\dfrac{\pi}{2}+k\pi$ ($k\in\mathbb Z$).`, R`$\cos x\neq0$, that is $x\neq\dfrac{\pi}{2}+k\pi$ ($k\in\mathbb Z$).`],
      ],
      [
        [R`$\sin x=\sin\alpha\iff x=\alpha+k2\pi$ hoặc $x=\pi-\alpha+k2\pi$.`, R`$\sin x=\sin\alpha\iff x=\alpha+2k\pi$ or $x=\pi-\alpha+2k\pi$.`],
        [R`$k\in\mathbb{Z}$. Hai họ nghiệm trùng nhau khi $\sin\alpha=\pm1$.`, R`$k\in\mathbb{Z}$. The two families coincide when $\sin\alpha=\pm1$.`],
      ],
    ],
    traps: [
      [
        [R`$\sin x=\tfrac12$ chỉ cho $x=\dfrac{\pi}{6}$.`, R`$\sin x=\tfrac12$ gives only $x=\dfrac{\pi}{6}$.`],
        [R`Còn $x=\dfrac{5\pi}{6}$, và cả hai cộng $k2\pi$.`, R`Also $x=\dfrac{5\pi}{6}$, and both plus $2k\pi$.`],
      ],
      [
        [R`Chia hai vế cho $\cos x$ mà không xét $\cos x=0$.`, R`Divide both sides by $\cos x$ without checking $\cos x=0$.`],
        [R`Xét riêng trường hợp $\cos x=0$ trước, rồi mới chia.`, R`Handle $\cos x=0$ separately first, then divide.`],
      ],
      [
        [R`Chu kỳ dương nhỏ nhất của $y=\sin(2x)$ là $2\pi$.`, R`The smallest positive period of $y=\sin(2x)$ is $2\pi$.`],
        [R`Cả $\pi$ và $2\pi$ đều là chu kỳ. Chu kỳ dương nhỏ nhất của $\sin(\omega x)$ là $\dfrac{2\pi}{|\omega|}$ ($\omega\neq0$).`, R`Both $\pi$ and $2\pi$ are periods. The smallest positive period of $\sin(\omega x)$ is $\dfrac{2\pi}{|\omega|}$ ($\omega\neq0$).`],
      ],
    ],
    moves: [
      [
        [R`Phương trình có cả $\sin^2x$ và $\cos x$.`, R`An equation with both $\sin^2x$ and $\cos x$.`],
        [R`Đổi $\sin^2x=1-\cos^2x$, đặt $t=\cos x\in[-1;1]$.`, R`Use $\sin^2x=1-\cos^2x$ and let $t=\cos x\in[-1,1]$.`],
      ],
      [
        [R`Dạng $a\sin x+b\cos x=c$ với $a,b$ không cùng bằng 0.`, R`$a\sin x+b\cos x=c$ with $a,b$ not both zero.`],
        [R`Chia cho $\sqrt{a^2+b^2}$; có nghiệm khi và chỉ khi $c^2\le a^2+b^2$.`, R`Divide by $\sqrt{a^2+b^2}$; it has solutions exactly when $c^2\le a^2+b^2$.`],
      ],
      [
        [R`Bài thực tế tuần hoàn: thủy triều, đu quay, nhiệt độ.`, R`A periodic real situation: tides, wheels, temperature.`],
        [R`Viết $h(t)=A+B\cos\big(\omega(t-t_0)\big)$ với $\omega=\dfrac{2\pi}{T}$.`, R`Write $h(t)=A+B\cos\big(\omega(t-t_0)\big)$ with $\omega=\dfrac{2\pi}{T}$.`],
      ],
    ],
    life: [
      "Thủy triều, dòng điện xoay chiều, âm thanh; đo chiều cao bằng góc nhìn.",
      "Tides, alternating current, sound; measuring heights from a viewing angle.",
    ],
    ml: [
      "Mô hình Transformer (bản gốc 2017) ghi vị trí của từng từ bằng sin và cos; biến đổi Fourier tách âm thanh thành các tần số trước khi nhận giọng nói.",
      "The original Transformer (2017) encodes word positions with sine and cosine; Fourier transforms split audio into frequencies before speech recognition.",
    ],
    needs: [["triangle", ["Tỉ số lượng giác bắt đầu từ tam giác vuông.", "The trigonometric ratios start in a right triangle."]]],
  },
  {
    id: "limit",
    grade: 11,
    nickname: ["Tiến sát mà không cần chạm", "Closer and closer"],
    hook: [
      "Cho biến tiến mãi về một chỗ rồi xem giá trị đi đâu: cửa vào đạo hàm và tích phân.",
      "Let a variable creep toward a point and watch where the values go: the door to derivatives and integrals.",
    ],
    puzzle: {
      ask: [
        "0,999… (số 9 lặp vô hạn) so với 1 thì thế nào?",
        "How does 0.999… (nines forever) compare with 1?",
      ],
      choices: [
        ["Nhỏ hơn 1 một chút", "Slightly less than 1"],
        ["Đúng bằng 1", "Exactly equal to 1"],
        ["Không so sánh được", "Cannot be compared"],
        ["Lớn hơn 1", "Greater than 1"],
      ],
      answer: 1,
      hint: ["Viết thành 9/10 + 9/100 + 9/1000 + …", "Write it as 9/10 + 9/100 + 9/1000 + …"],
      why: [
        R`Đó là giới hạn của 0,9; 0,99; 0,999; …, tức tổng cấp số nhân lùi vô hạn $\dfrac{9/10}{1-1/10}=1$.`,
        R`It is the limit of 0.9, 0.99, 0.999, …, the infinite geometric sum $\dfrac{9/10}{1-1/10}=1$.`,
      ],
    },
    idea: [
      [
        R`$\lim_{x\to a}f(x)=L$ nghĩa là $f(x)$ gần $L$ tùy ý, miễn $x$ đủ gần $a$ và $x\neq a$. Giá trị $f(a)$ không quyết định giới hạn.`,
        R`$\lim_{x\to a}f(x)=L$ means $f(x)$ gets as close to $L$ as you like once $x$ is near enough to $a$, with $x\neq a$. The value $f(a)$ does not decide it.`,
      ],
      [
        R`Gặp dạng $\tfrac00$, $\tfrac\infty\infty$, $\infty-\infty$, $0\cdot\infty$ thì chưa kết luận được gì; phải biến đổi.`,
        R`Forms like $\tfrac00$, $\tfrac\infty\infty$, $\infty-\infty$, $0\cdot\infty$ decide nothing yet; you must rewrite first.`,
      ],
    ],
    facts: [
      [
        [R`$\lim_{x\to0}\dfrac{\sin x}{x}=1$.`, R`$\lim_{x\to0}\dfrac{\sin x}{x}=1$.`],
        [R`$x$ tính bằng radian.`, R`$x$ in radians.`],
      ],
      [
        [R`Nếu $f(a)f(b)<0$ thì $f$ có nghiệm trong $(a;b)$.`, R`If $f(a)f(b)<0$, then $f$ has a zero in $(a,b)$.`],
        [R`$f$ liên tục trên cả đoạn $[a;b]$.`, R`$f$ continuous on the whole of $[a,b]$.`],
      ],
      [
        [R`Giới hạn của tổng, tích, thương bằng tổng, tích, thương các giới hạn.`, R`The limit of a sum, product or quotient is the sum, product or quotient of the limits.`],
        [R`Từng giới hạn hữu hạn; khi chia, giới hạn mẫu khác 0.`, R`Each limit finite; for a quotient, the denominator's limit is not 0.`],
      ],
    ],
    traps: [
      [
        [R`Thay vào được $\tfrac00$ nên giới hạn bằng 0 hoặc 1.`, R`Substitution gives $\tfrac00$, so the limit is 0 or 1.`],
        [R`$\tfrac00$ chưa nói gì: rút gọn hoặc nhân liên hợp rồi mới tính.`, R`$\tfrac00$ says nothing: simplify or use a conjugate first.`],
      ],
      [
        [R`$\sqrt{x^2+x}-x\to0$ vì $\sqrt{x^2+x}\approx x$.`, R`$\sqrt{x^2+x}-x\to0$ because $\sqrt{x^2+x}\approx x$.`],
        [R`Nhân liên hợp: giới hạn khi $x\to+\infty$ là $\tfrac12$.`, R`Multiply by the conjugate: as $x\to+\infty$ the limit is $\tfrac12$.`],
      ],
      [
        [R`Khi $x\to-\infty$ vẫn viết $\sqrt{x^2}=x$.`, R`As $x\to-\infty$, still write $\sqrt{x^2}=x$.`],
        [R`$\sqrt{x^2}=|x|=-x$ khi $x<0$.`, R`$\sqrt{x^2}=|x|=-x$ when $x<0$.`],
      ],
    ],
    moves: [
      [
        [R`Phân thức có tử và mẫu cùng bằng 0 tại $a$.`, R`A fraction whose top and bottom both vanish at $a$.`],
        [R`Đặt nhân tử $(x-a)$ rồi rút gọn.`, R`Factor out $(x-a)$ and cancel.`],
      ],
      [
        [R`Hiệu hai căn, hoặc căn trừ đa thức.`, R`A difference of roots, or a root minus a polynomial.`],
        [R`Nhân liên hợp.`, R`Multiply by the conjugate.`],
      ],
      [
        [R`$x\to\pm\infty$ với phân thức đa thức.`, R`$x\to\pm\infty$ for a rational function.`],
        [R`Chia tử và mẫu cho lũy thừa cao nhất của $x$.`, R`Divide top and bottom by the highest power of $x$.`],
      ],
    ],
    life: [
      "Vận tốc trên đồng hồ xe là giới hạn của vận tốc trung bình; lãi tính từng giây tiến tới lãi liên tục.",
      "A speedometer reading is the limit of average speeds; interest paid every second approaches continuous compounding.",
    ],
    ml: [
      R`Hàm sigmoid $\dfrac{1}{1+e^{-x}}$ tiến tới 0 hoặc 1 nhưng không bao giờ chạm: đầu ra của nó luôn nằm giữa hai số đó.`,
      R`The sigmoid $\dfrac{1}{1+e^{-x}}$ approaches 0 or 1 and never reaches them: its output always lies strictly between.`,
    ],
    needs: [["sequence", ["Giới hạn dãy số đi trước giới hạn hàm số.", "Limits of sequences come before limits of functions."]]],
  },
  {
    id: "derivative",
    grade: 11,
    nickname: ["Đồng hồ tốc độ", "The speedometer"],
    hook: [
      "Đạo hàm đo tốc độ thay đổi ngay tại một khoảnh khắc.",
      "The derivative measures how fast something changes at a single instant.",
    ],
    puzzle: {
      ask: [
        R`Một xe đi được $s(t)=t^2$ mét sau $t$ giây (mô hình). Vận tốc tức thời tại $t=3$ s là?`,
        R`A car covers $s(t)=t^2$ metres in $t$ seconds (a model). What is its instantaneous speed at $t=3$ s?`,
      ],
      choices: [["3 m/s", "3 m/s"], ["6 m/s", "6 m/s"], ["9 m/s", "9 m/s"], ["12 m/s", "12 m/s"]],
      answer: 1,
      hint: [R`Tính vận tốc trung bình trên $[3;3+h]$ rồi cho $h\to0$.`, R`Find the average speed over $[3,3+h]$, then let $h\to0$.`],
      why: [
        R`$\dfrac{s(3+h)-s(3)}{h}=\dfrac{6h+h^2}{h}=6+h\to6$ m/s.`,
        R`$\dfrac{s(3+h)-s(3)}{h}=\dfrac{6h+h^2}{h}=6+h\to6$ m/s.`,
      ],
    },
    idea: [
      [
        R`$f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}{h}$ (nếu giới hạn tồn tại và hữu hạn). Trên hình, đó là hệ số góc của tiếp tuyến.`,
        R`$f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}{h}$, when that limit exists and is finite. On the graph it is the slope of the tangent.`,
      ],
      [
        R`$f'>0$ trên một khoảng thì $f$ đồng biến trên khoảng đó; $f'$ đổi dấu qua một điểm mà $f$ liên tục thì có cực trị tại đó.`,
        R`If $f'>0$ on an interval, $f$ increases there; where $f'$ changes sign at a point of continuity, there is an extremum.`,
      ],
    ],
    facts: [
      [
        [R`$(x^n)'=nx^{n-1}$, $(\sin x)'=\cos x$, $(e^x)'=e^x$, $(\ln x)'=\dfrac1x$.`, R`$(x^n)'=nx^{n-1}$, $(\sin x)'=\cos x$, $(e^x)'=e^x$, $(\ln x)'=\dfrac1x$.`],
        [R`$n$ nguyên dương; $x$ tính bằng radian với sin; $x>0$ với $\ln x$.`, R`$n$ a positive integer; radians for sine; $x>0$ for $\ln x$.`],
      ],
      [
        [R`Hàm hợp: $\big[f(u(x))\big]'=f'(u(x))\cdot u'(x)$.`, R`Chain rule: $\big[f(u(x))\big]'=f'(u(x))\cdot u'(x)$.`],
        [R`$u$ có đạo hàm tại $x$, $f$ có đạo hàm tại $u(x)$.`, R`$u$ differentiable at $x$, $f$ differentiable at $u(x)$.`],
      ],
      [
        [R`Tại cực trị nằm trong khoảng, nếu có đạo hàm thì $f'=0$.`, R`At an interior extremum where $f$ is differentiable, $f'=0$.`],
        [R`Chỉ là điều kiện cần: $x^3$ có $f'(0)=0$ mà không có cực trị.`, R`Necessary, not enough: $x^3$ has $f'(0)=0$ but no extremum.`],
      ],
    ],
    traps: [
      [
        [R`$f'(x_0)=0$ nên $x_0$ là cực trị.`, R`$f'(x_0)=0$, so $x_0$ is an extremum.`],
        [R`Phải kiểm $f'$ có đổi dấu khi đi qua $x_0$.`, R`Check that $f'$ actually changes sign at $x_0$.`],
      ],
      [
        [R`$f'>0$ trên $(-\infty;0)$ và $(0;+\infty)$ nên đồng biến trên cả hợp.`, R`$f'>0$ on $(-\infty,0)$ and $(0,+\infty)$, so it increases on their union.`],
        [R`Chỉ kết luận trên từng khoảng: $y=-\dfrac1x$ có $y(-1)=1>y(1)=-1$.`, R`Only on each interval: $y=-\dfrac1x$ has $y(-1)=1>y(1)=-1$.`],
      ],
      [
        [R`Hàm liên tục thì có đạo hàm.`, R`Continuous means differentiable.`],
        [R`$|x|$ liên tục tại 0 nhưng không có đạo hàm ở đó.`, R`$|x|$ is continuous at 0 but has no derivative there.`],
      ],
    ],
    moves: [
      [
        [R`Giá trị lớn nhất, nhỏ nhất của hàm liên tục trên đoạn $[a;b]$.`, R`Greatest and least value of a continuous function on $[a,b]$.`],
        [R`So giá trị tại các điểm $f'=0$ hoặc không có đạo hàm, và tại hai đầu.`, R`Compare the values where $f'=0$ or does not exist, and at both ends.`],
      ],
      [
        [R`Viết tiếp tuyến tại điểm hoặc qua một điểm.`, R`A tangent at a point, or through a point.`],
        [R`Tại $x_0$: $y=f'(x_0)(x-x_0)+f(x_0)$. Qua điểm cho trước: gọi tiếp điểm $x_0$ rồi thay điểm vào.`, R`At $x_0$: $y=f'(x_0)(x-x_0)+f(x_0)$. Through a given point: name the contact $x_0$, then substitute the point.`],
      ],
      [
        [R`Bài tối ưu thực tế.`, R`A real optimisation problem.`],
        [R`Chọn biến, ghi miền, lập hàm, lập bảng biến thiên.`, R`Choose a variable, state its domain, build the function, make the variation table.`],
      ],
    ],
    life: [
      "Vận tốc, gia tốc; chi phí cận biên trong kinh tế; lạm phát là tốc độ tăng tương đối của chỉ số giá.",
      "Speed and acceleration; marginal cost in economics; inflation is the relative growth rate of a price index.",
    ],
    ml: [
      "Gradient descent đi ngược đạo hàm để giảm sai số; thuật toán lan truyền ngược chính là quy tắc hàm hợp dùng nhiều lần.",
      "Gradient descent steps against the derivative to shrink the error; backpropagation is the chain rule applied again and again.",
    ],
    needs: [["limit", ["Đạo hàm là một giới hạn đặc biệt.", "A derivative is a special limit."]]],
  },
  {
    id: "survey",
    grade: 12,
    nickname: ["Chân dung đồ thị", "Portrait of a graph"],
    hook: [
      "Gom miền xác định, chiều biến thiên, cực trị và tiệm cận thành một bức chân dung.",
      "Domain, monotonicity, extrema and asymptotes, assembled into one portrait.",
    ],
    puzzle: {
      ask: [
        R`Đồ thị $y=\dfrac{2x+1}{x-1}$ có đường tiệm cận ngang nào?`,
        R`Which is the horizontal asymptote of $y=\dfrac{2x+1}{x-1}$?`,
      ],
      choices: [[R`$y=1$`, R`$y=1$`], [R`$y=2$`, R`$y=2$`], [R`$x=1$`, R`$x=1$`], [R`$y=-1$`, R`$y=-1$`]],
      answer: 1,
      hint: [R`Xem $y$ đi đâu khi $x\to\pm\infty$.`, R`See where $y$ goes as $x\to\pm\infty$.`],
      why: [
        R`Chia tử và mẫu cho $x$: $y=\dfrac{2+1/x}{1-1/x}\to2$. Còn $x=1$ là tiệm cận đứng.`,
        R`Divide top and bottom by $x$: $y=\dfrac{2+1/x}{1-1/x}\to2$. The line $x=1$ is the vertical one.`,
      ],
    },
    idea: [
      [
        "Trình tự: miền xác định, đạo hàm và dấu, giới hạn và tiệm cận, bảng biến thiên, vài điểm đặc biệt, rồi vẽ.",
        "The order: domain, derivative and its sign, limits and asymptotes, variation table, a few key points, then draw.",
      ],
      [
        R`Đọc ngược cũng quan trọng: từ đồ thị hay bảng biến thiên suy ra dấu của $f'$ và số nghiệm của $f(x)=m$.`,
        R`Reading backwards matters too: from a graph or table, find the sign of $f'$ and count the roots of $f(x)=m$.`,
      ],
    ],
    facts: [
      [
        [R`Hàm bậc ba $y=ax^3+bx^2+cx+d$ có hai cực trị khi $y'$ có hai nghiệm phân biệt.`, R`A cubic $y=ax^3+bx^2+cx+d$ has two extrema when $y'$ has two distinct roots.`],
        [R`$a\neq0$ và $b^2-3ac>0$.`, R`$a\neq0$ and $b^2-3ac>0$.`],
      ],
      [
        [R`$x=x_0$ là tiệm cận đứng khi một giới hạn một phía tại $x_0$ bằng $\pm\infty$.`, R`$x=x_0$ is a vertical asymptote when a one-sided limit at $x_0$ is $\pm\infty$.`],
        [R`Mẫu bằng 0 chưa đủ: nếu tử cũng bằng 0 thì rút gọn rồi xét.`, R`A zero denominator is not enough: if the top also vanishes, cancel first.`],
      ],
      [
        [R`Số nghiệm của $f(x)=m$ bằng số điểm đồ thị $y=f(x)$ gặp đường $y=m$.`, R`The number of roots of $f(x)=m$ is the number of times $y=f(x)$ meets $y=m$.`],
        [R`Chỉ đếm trong đúng miền của $x$ mà đề hỏi.`, R`Count only over the domain the question asks about.`],
      ],
    ],
    traps: [
      [
        [R`$\dfrac{x^2-1}{x-1}$ có tiệm cận đứng $x=1$.`, R`$\dfrac{x^2-1}{x-1}$ has a vertical asymptote $x=1$.`],
        [R`Với $x\neq1$ nó bằng $x+1$: chỉ có một lỗ thủng tại $(1;2)$.`, R`For $x\neq1$ it equals $x+1$: there is only a hole at $(1,2)$.`],
      ],
      [
        [R`Đồ thị bậc ba luôn cắt trục hoành ba lần.`, R`A cubic always meets the $x$-axis three times.`],
        [R`Ít nhất một lần; đúng ba lần khi có hai cực trị trái dấu.`, R`At least once; exactly three times when the two extreme values have opposite signs.`],
      ],
      [
        [R`Bảng biến thiên nối liền qua điểm hàm không xác định.`, R`Run the variation table straight across an undefined point.`],
        [R`Tại đó kẻ hai gạch đứng và ghi giới hạn hai bên.`, R`Draw a double bar there and write both one-sided limits.`],
      ],
    ],
    moves: [
      [
        [R`Đếm nghiệm theo tham số $m$.`, R`Count roots as the parameter $m$ varies.`],
        [R`Cô lập $m=g(x)$ (để ý khi chia), lập bảng biến thiên của $g$, cắt bằng đường ngang.`, R`Isolate $m=g(x)$ (watch any division), tabulate $g$, cut with a horizontal line.`],
      ],
      [
        [R`Đề cho đồ thị của $f'(x)$.`, R`You are given the graph of $f'(x)$.`],
        [R`Đọc dấu $f'$ theo trên hay dưới trục hoành, đừng đọc như đồ thị của $f$.`, R`Read the sign of $f'$ from above or below the axis; do not read it as the graph of $f$.`],
      ],
      [
        [R`Bài tối ưu có hình.`, R`A geometric optimisation.`],
        [R`Lập hàm một biến, ghi miền, khảo sát đúng trên miền đó.`, R`Build a one-variable function, state its domain, study it on that domain only.`],
      ],
    ],
    life: [
      "Cắt gấp hộp sao cho chứa nhiều nhất, tìm sản lượng lãi nhất trong một mô hình chi phí (giả định).",
      "Folding the roomiest box; finding the most profitable output in a modelled cost curve (an assumption).",
    ],
    ml: [
      "Hàm mất mát cũng là một “đồ thị” nhiều chiều: cần nhận ra cực tiểu địa phương và điểm yên ngựa.",
      "A loss function is a graph in many dimensions: local minima and saddle points must be recognised.",
    ],
    needs: [
      ["derivative", ["Dấu đạo hàm dựng nên bảng biến thiên.", "The derivative's sign builds the variation table."]],
      ["quadratic", [R`$y'$ của hàm bậc ba là một tam thức bậc hai.`, R`A cubic's derivative is a quadratic.`]],
    ],
  },
  {
    id: "integral",
    grade: 12,
    nickname: ["Máy cộng dồn", "The accumulator"],
    hook: [
      "Cộng vô số lát mỏng để ra diện tích, quãng đường hay lượng nước đã chảy.",
      "Add up countless thin slices to get area, distance or water flowed.",
    ],
    puzzle: {
      ask: [
        "Xe tăng tốc đều từ 0 lên 20 m/s trong 10 giây. Trong 10 giây đó xe đi được bao xa?",
        "A car speeds up evenly from 0 to 20 m/s in 10 seconds. How far does it travel in those 10 seconds?",
      ],
      choices: [["200 m", "200 m"], ["100 m", "100 m"], ["20 m", "20 m"], ["50 m", "50 m"]],
      answer: 1,
      hint: ["Quãng đường là diện tích dưới đồ thị vận tốc.", "Distance is the area under the speed graph."],
      why: [
        R`Diện tích tam giác đáy 10, cao 20 bằng 100 m, cũng là $\displaystyle\int_0^{10}2t\,dt=100$.`,
        R`The triangle with base 10 and height 20 has area 100 m, that is $\displaystyle\int_0^{10}2t\,dt=100$.`,
      ],
    },
    idea: [
      [
        R`$\displaystyle\int_a^bf(x)\,dx$ (với $f$ liên tục) là giới hạn của tổng diện tích có dấu của các hình chữ nhật khi chia ngày càng mịn.`,
        R`$\displaystyle\int_a^bf(x)\,dx$, for continuous $f$, is the limit of signed rectangle sums as the slices get finer.`,
      ],
      [
        R`Định lý cơ bản: nếu $F'=f$ thì $\displaystyle\int_a^bf=F(b)-F(a)$. Cộng dồn và đạo hàm là hai chiều của một con đường.`,
        R`The fundamental theorem: if $F'=f$, then $\displaystyle\int_a^bf=F(b)-F(a)$. Accumulating and differentiating are two directions of one road.`,
      ],
    ],
    facts: [
      [
        [R`$\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$.`, R`$\displaystyle\int_a^bf(x)\,dx=F(b)-F(a)$.`],
        [R`$f$ liên tục trên $[a;b]$ và $F'=f$ trên đoạn đó.`, R`$f$ continuous on $[a,b]$ and $F'=f$ there.`],
      ],
      [
        [R`$\displaystyle\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$.`, R`$\displaystyle\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C$.`],
        [R`Với $n$ nguyên khác $-1$, trên từng khoảng mà $x^n$ xác định. Riêng $\displaystyle\int\dfrac{dx}{x}=\ln|x|+C$ trên mỗi khoảng không chứa 0.`, R`For integer $n\neq-1$, on intervals where $x^n$ is defined. Also $\displaystyle\int\dfrac{dx}{x}=\ln|x|+C$ on each interval without 0.`],
      ],
      [
        [R`Diện tích giữa hai đồ thị là $\displaystyle\int_a^b|f-g|\,dx$.`, R`The area between two graphs is $\displaystyle\int_a^b|f-g|\,dx$.`],
        [R`$f,g$ liên tục; chia đoạn tại các giao điểm để bỏ trị tuyệt đối.`, R`$f,g$ continuous; split at the crossing points to drop the bars.`],
      ],
    ],
    traps: [
      [
        [R`$\displaystyle\int_{-1}^{1}\dfrac{dx}{x^2}=\Big[-\dfrac1x\Big]_{-1}^{1}=-2$.`, R`$\displaystyle\int_{-1}^{1}\dfrac{dx}{x^2}=\Big[-\dfrac1x\Big]_{-1}^{1}=-2$.`],
        [R`Hàm không liên tục tại 0, không dùng được công thức; hàm dương thì không thể ra số âm (tích phân này phân kỳ).`, R`The function is not continuous at 0, so the formula does not apply; a positive function cannot give a negative result (this integral diverges).`],
      ],
      [
        [R`Diện tích bằng $\displaystyle\int_a^bf$ kể cả khi $f$ đổi dấu.`, R`The area is $\displaystyle\int_a^bf$ even when $f$ changes sign.`],
        [R`Phần dưới trục mang dấu âm; diện tích là $\displaystyle\int_a^b|f|$.`, R`Parts below the axis count as negative; the area is $\displaystyle\int_a^b|f|$.`],
      ],
      [
        [R`Đổi biến mà giữ nguyên cận cũ.`, R`Substitute but keep the old limits.`],
        [R`Đổi biến thì đổi luôn cận (hoặc trở về biến cũ rồi mới thay).`, R`Change the limits with the variable (or return to the old variable before plugging in).`],
      ],
    ],
    moves: [
      [
        [R`Tích của đa thức với $e^x$, sin, cos hoặc $\ln x$.`, R`A polynomial times $e^x$, sine, cosine or $\ln x$.`],
        [R`Từng phần: chọn $u$ là phần mà đạo hàm làm gọn lại.`, R`Integrate by parts: take $u$ as the part that simplifies when differentiated.`],
      ],
      [
        [R`Biểu thức chứa cả $u(x)$ và $u'(x)$.`, R`Both $u(x)$ and $u'(x)$ appear.`],
        [R`Đổi biến, đổi luôn cận.`, R`Substitute, and change the limits.`],
      ],
      [
        [R`Cho vận tốc, hỏi quãng đường.`, R`Given velocity, find distance.`],
        [R`Quãng đường là $\int|v|\,dt$, độ dời là $\int v\,dt$.`, R`Distance is $\int|v|\,dt$; displacement is $\int v\,dt$.`],
      ],
    ],
    life: [
      "Điện năng tiêu thụ là tích phân của công suất theo thời gian; lượng nước chảy là tích phân của lưu lượng.",
      "Energy used is the integral of power over time; water delivered is the integral of flow rate.",
    ],
    ml: [
      "Xác suất của biến liên tục là diện tích dưới đường mật độ; khi không tính được bằng công thức thì ước lượng bằng Monte Carlo, như thí nghiệm ở đây.",
      "Probabilities of continuous variables are areas under a density; when no formula exists, they are estimated by Monte Carlo, as in the experiment here.",
    ],
    needs: [["derivative", ["Nguyên hàm là đạo hàm chạy ngược.", "An antiderivative is differentiation run backwards."]]],
  },
];
