import type { Dive } from "../types.ts";

const R = String.raw;

export const algebraDives: readonly Dive[] = [
  {
    id: "quadratic",
    grade: 10,
    nickname: ["Cú ném parabol", "The parabola's flight"],
    hook: [
      "Ba hệ số đủ kể cả đường bay quả bóng rổ lẫn mức giá lãi nhiều nhất trong một mô hình đơn giản.",
      "Three coefficients describe a basketball shot and, in a simple model, the price that earns the most.",
    ],
    puzzle: {
      ask: [
        R`Một quả bóng được ném lên, độ cao (mét) sau $t$ giây là $h(t)=-5t^2+10t+1$ (mô hình bỏ qua sức cản không khí). Bóng lên cao nhất bao nhiêu mét?`,
        R`A ball is thrown up; after $t$ seconds its height in metres is $h(t)=-5t^2+10t+1$ (air resistance ignored). What is its greatest height?`,
      ],
      choices: [["5 m", "5 m"], ["6 m", "6 m"], ["10 m", "10 m"], ["11 m", "11 m"]],
      answer: 1,
      hint: [R`Đỉnh parabol $y=at^2+bt+c$ nằm tại $t=-\dfrac{b}{2a}$.`, R`The vertex of $y=at^2+bt+c$ is at $t=-\dfrac{b}{2a}$.`],
      why: [
        R`Đỉnh ở $t=1$, nên $h(1)=6$ m. Viết $h(t)=-5(t-1)^2+6$ là thấy ngay.`,
        R`The vertex is at $t=1$, so $h(1)=6$ m. Writing $h(t)=-5(t-1)^2+6$ shows it at once.`,
      ],
    },
    idea: [
      [
        R`Mọi parabol $y=ax^2+bx+c$ (với $a\neq0$) là parabol $y=ax^2$ được tịnh tiến: $y=a(x-h)^2+k$, trong đó $h=-\dfrac{b}{2a}$ và $k=c-\dfrac{b^2}{4a}$. Đọc dạng này là biết đỉnh, trục đối xứng và giá trị lớn nhất hoặc nhỏ nhất.`,
        R`Every parabola $y=ax^2+bx+c$ (with $a\neq0$) is $y=ax^2$ shifted: $y=a(x-h)^2+k$, where $h=-\dfrac{b}{2a}$ and $k=c-\dfrac{b^2}{4a}$. That form shows the vertex, the axis and the greatest or least value.`,
      ],
      [
        R`Dấu của $a$ quyết định bề lõm, $|a|$ lớn thì parabol hẹp hơn, còn $\Delta=b^2-4ac$ cho biết đồ thị cắt trục hoành 2, 1 hay 0 điểm.`,
        R`The sign of $a$ sets which way it opens, a larger $|a|$ makes it narrower, and $\Delta=b^2-4ac$ tells whether it meets the $x$-axis twice, once or never.`,
      ],
    ],
    facts: [
      [
        [R`Nghiệm: $x=\dfrac{-b\pm\sqrt{\Delta}}{2a}$.`, R`Roots: $x=\dfrac{-b\pm\sqrt{\Delta}}{2a}$.`],
        [R`Chỉ khi $a\neq0$ và $\Delta\ge0$ (xét trong số thực).`, R`Only when $a\neq0$ and $\Delta\ge0$ (in the real numbers).`],
      ],
      [
        [R`Viète: $x_1+x_2=-\dfrac{b}{a}$, $x_1x_2=\dfrac{c}{a}$.`, R`Vieta: $x_1+x_2=-\dfrac{b}{a}$, $x_1x_2=\dfrac{c}{a}$.`],
        [R`Cần phương trình có nghiệm: $a\neq0$ và $\Delta\ge0$.`, R`The equation must have roots: $a\neq0$ and $\Delta\ge0$.`],
      ],
      [
        [R`Nếu $\Delta<0$ thì tam thức cùng dấu với $a$ với mọi $x$.`, R`If $\Delta<0$, the quadratic has the sign of $a$ for every $x$.`],
        [R`$a\neq0$. Khi $\Delta=0$ vẫn cùng dấu $a$, trừ tại nghiệm kép (bằng 0).`, R`$a\neq0$. If $\Delta=0$ it still has the sign of $a$, except at the double root, where it is 0.`],
      ],
    ],
    traps: [
      [
        [R`$\Delta<0$ nên tam thức âm.`, R`$\Delta<0$, so the quadratic is negative.`],
        [R`$\Delta<0$ chỉ nói nó không đổi dấu; dấu là dấu của $a$.`, R`$\Delta<0$ only says the sign never changes; it is the sign of $a$.`],
      ],
      [
        [R`Bình phương hai vế rồi nhận mọi nghiệm.`, R`Square both sides and keep every root.`],
        [R`Bình phương chỉ cho điều kiện cần; phải thử lại vào phương trình gốc.`, R`Squaring only gives a necessary condition; test each root in the original equation.`],
      ],
      [
        [R`Tìm $m$ để có hai nghiệm, quên trường hợp hệ số $x^2$ bằng 0.`, R`Find $m$ for two roots and forget the case where the $x^2$ coefficient is 0.`],
        [R`Khi hệ số của $x^2$ chứa $m$, xét riêng giá trị làm nó bằng 0.`, R`When the $x^2$ coefficient depends on $m$, check the value that makes it 0 separately.`],
      ],
    ],
    moves: [
      [
        [R`Hỏi giá trị lớn nhất, nhỏ nhất trên đoạn $[m;n]$.`, R`Greatest or least value on $[m,n]$.`],
        [R`Xem đỉnh có nằm trong đoạn không, rồi so giá trị ở đỉnh (nếu có) với hai đầu mút.`, R`See whether the vertex lies inside, then compare its value (if it does) with the two ends.`],
      ],
      [
        [R`Bất phương trình bậc hai.`, R`A quadratic inequality.`],
        [R`Xét $a$, tính $\Delta$, lập bảng xét dấu, để ý dấu bằng.`, R`Check $a$, find $\Delta$, make a sign table, and watch whether equality counts.`],
      ],
      [
        [R`Bài thực tế: giá bán, quỹ đạo, rào vườn.`, R`A real situation: price, flight path, fencing.`],
        [R`Đặt biến có đơn vị, ghi miền có nghĩa, rồi mới tìm đỉnh.`, R`Name the variable with its unit, state the sensible domain, then find the vertex.`],
      ],
    ],
    life: [
      "Đường bay của quả bóng, tia nước; chọn giá để doanh thu lớn nhất khi lượng bán giảm đều theo giá (một mô hình giả định).",
      "The arc of a ball or a fountain; choosing the price that maximises revenue when sales fall evenly with price (a modelling assumption).",
    ],
    ml: [
      "Sai số bình phương trong hồi quy tuyến tính là một hàm bậc hai theo tham số: tìm đáy parabol chính là tìm tham số tốt nhất.",
      "The squared error of linear regression is a quadratic in the parameters: finding the bottom of the parabola is finding the best fit.",
    ],
    needs: [],
  },
  {
    id: "ineq",
    grade: 10,
    nickname: ["Trọng tài lớn nhỏ", "The referee of bigger and smaller"],
    hook: [
      "Không cần tính đúng giá trị vẫn biết chắc bên nào lớn hơn, và khi nào hai bên bằng nhau.",
      "You can be sure which side is bigger without computing either, and know exactly when they tie.",
    ],
    puzzle: {
      ask: [
        "Đi từ nhà đến trường ở tốc độ 40 km/h và về cùng đường ở tốc độ 60 km/h, không tính thời gian dừng. Tốc độ trung bình cả đi lẫn về là bao nhiêu?",
        "You drive to school at 40 km/h and back over the same road at 60 km/h. What is the average speed for the whole trip?",
      ],
      choices: [["48 km/h", "48 km/h"], ["49 km/h", "49 km/h"], ["50 km/h", "50 km/h"], ["52 km/h", "52 km/h"]],
      answer: 0,
      hint: ["Tốc độ trung bình bằng tổng quãng đường chia tổng thời gian.", "Average speed is total distance divided by total time."],
      why: [
        R`Mỗi chiều dài $d$: thời gian là $\dfrac{d}{40}+\dfrac{d}{60}$, nên tốc độ trung bình là $\dfrac{2\cdot40\cdot60}{40+60}=48$ km/h. Đó là trung bình điều hòa, không phải trung bình cộng.`,
        R`Each way is $d$ long, the time is $\dfrac{d}{40}+\dfrac{d}{60}$, so the average is $\dfrac{2\cdot40\cdot60}{40+60}=48$ km/h: the harmonic mean, not the ordinary average.`,
      ],
    },
    idea: [
      [
        "Một bất đẳng thức so sánh hai biểu thức. Muốn chứng minh nó đúng trên cả miền, hãy tìm lập luận bao quát mọi trường hợp. Thử vài số chỉ giúp phỏng đoán.",
        "An inequality compares two expressions. A proof must cover the whole domain. A few examples may suggest a pattern.",
      ],
      [
        R`Gốc của rất nhiều bất đẳng thức là: bình phương số thực không âm. Từ $(\sqrt a-\sqrt b)^2\ge0$ suy ra ngay $\dfrac{a+b}{2}\ge\sqrt{ab}$ khi $a,b\ge0$.`,
        R`Many inequalities grow from one fact: a real square is never negative. From $(\sqrt a-\sqrt b)^2\ge0$ follows $\dfrac{a+b}{2}\ge\sqrt{ab}$ for $a,b\ge0$.`,
      ],
    ],
    facts: [
      [
        [R`AM–GM: $\dfrac{a+b}{2}\ge\sqrt{ab}$.`, R`AM–GM: $\dfrac{a+b}{2}\ge\sqrt{ab}$.`],
        [R`$a,b\ge0$. Dấu bằng khi và chỉ khi $a=b$.`, R`$a,b\ge0$. Equality exactly when $a=b$.`],
      ],
      [
        [R`Cauchy–Schwarz: $(ac+bd)^2\le(a^2+b^2)(c^2+d^2)$.`, R`Cauchy–Schwarz: $(ac+bd)^2\le(a^2+b^2)(c^2+d^2)$.`],
        [R`Mọi số thực. Dấu bằng khi $(a,b)$ và $(c,d)$ tỉ lệ (kể cả khi một bộ bằng 0).`, R`All real numbers. Equality when $(a,b)$ and $(c,d)$ are proportional (including when one is zero).`],
      ],
      [
        [R`Nhân hoặc chia hai vế cho số dương giữ chiều, cho số âm thì đổi chiều.`, R`Multiplying or dividing by a positive number keeps the direction; by a negative number reverses it.`],
        [R`Phải biết chắc dấu của biểu thức; không chia cho 0.`, R`You must know the sign of the expression, and never divide by 0.`],
      ],
    ],
    traps: [
      [
        [R`Dùng AM–GM tìm giá trị nhỏ nhất mà không kiểm dấu bằng.`, R`Use AM–GM for a minimum without checking equality.`],
        [R`Phải có giá trị biến làm dấu bằng xảy ra, nếu không con số đó chỉ là một cận dưới.`, R`Some value must make it an equality, otherwise the number is only a lower bound.`],
      ],
      [
        [R`$x+\dfrac1x\ge2$ với mọi $x\neq0$.`, R`$x+\dfrac1x\ge2$ for all $x\neq0$.`],
        [R`Chỉ đúng khi $x>0$; khi $x<0$ thì $x+\dfrac1x\le-2$.`, R`True only for $x>0$; for $x<0$, $x+\dfrac1x\le-2$.`],
      ],
      [
        [R`$a>b$ nên $a^2>b^2$.`, R`$a>b$, so $a^2>b^2$.`],
        [R`Khi $a>b$, dấu của $a^2-b^2=(a-b)(a+b)$ phụ thuộc vào $a+b$. Ví dụ $1>-2$ nhưng $1<4$.`, R`For $a>b$, the sign of $a^2-b^2=(a-b)(a+b)$ depends on $a+b$. For example $1>-2$ but $1<4$.`],
      ],
    ],
    moves: [
      [
        [R`Biểu thức dạng $x+\dfrac{k}{x}$ với $x>0,\;k>0$.`, R`An expression like $x+\dfrac{k}{x}$ with $x>0,\;k>0$.`],
        [R`AM–GM: $x+\dfrac{k}{x}\ge2\sqrt{k}$, bằng khi $x=\sqrt{k}$.`, R`AM–GM: $x+\dfrac{k}{x}\ge2\sqrt{k}$, with equality at $x=\sqrt{k}$.`],
      ],
      [
        [R`Tổng bình phương và tích chéo.`, R`Sums of squares and cross products.`],
        [R`Thử Cauchy–Schwarz hoặc đưa hiệu hai vế về tổng bình phương.`, R`Try Cauchy–Schwarz, or write the difference of the sides as a sum of squares.`],
      ],
      [
        [R`Tìm giá trị lớn nhất, nhỏ nhất trên một khoảng mà bất đẳng thức không đủ chặt.`, R`A greatest or least value on an interval where the inequality is not sharp.`],
        [R`Đổi công cụ: đỉnh parabol hoặc đạo hàm.`, R`Change tools: the vertex of a parabola or the derivative.`],
      ],
    ],
    life: [
      "Tốc độ trung bình cả chuyến; với cùng một chu vi, hình vuông là hình chữ nhật rộng nhất.",
      "The average speed of a round trip; among rectangles with the same perimeter, the square has the most area.",
    ],
    ml: [
      "Một bất đẳng thức tên Jensen bảo đảm “độ lệch” KL giữa hai phân phối xác suất không bao giờ âm, nên có thể dùng nó làm thứ để giảm khi huấn luyện.",
      "Jensen's inequality guarantees that the KL divergence between two distributions is never negative, so training can safely minimise it.",
    ],
    needs: [["quadratic", ["Dấu tam thức và hoàn thành bình phương là gốc của nhiều chứng minh.", "Sign of a quadratic and completing the square underlie many proofs."]]],
  },
  {
    id: "exp",
    grade: 11,
    nickname: ["Cỗ máy nhân đôi", "The doubling machine"],
    hook: [
      "Tăng theo cấp số nhân thì chậm lúc đầu rồi vượt cả Mặt Trăng. Logarit là nút tua ngược.",
      "Exponential growth starts slowly and then shoots past the Moon. The logarithm is the rewind button.",
    ],
    puzzle: {
      ask: [
        "Bèo trong ao mỗi ngày phủ diện tích gấp đôi hôm trước (giả định). Ngày thứ 30 thì phủ kín ao. Ngày nào bèo phủ nửa ao?",
        "Weed on a pond covers twice as much each day (an assumption). On day 30 it covers the whole pond. On which day is half covered?",
      ],
      choices: [["Ngày 15", "Day 15"], ["Ngày 29", "Day 29"], ["Ngày 28", "Day 28"], ["Ngày 20", "Day 20"]],
      answer: 1,
      hint: ["Đi lùi từ ngày 30.", "Work backwards from day 30."],
      why: [
        "Ngày 30 gấp đôi ngày 29, nên ngày 29 phủ đúng nửa ao.",
        "Day 30 is double day 29, so day 29 covers exactly half.",
      ],
    },
    idea: [
      [
        R`Hàm mũ $y=a^x$ (với $a>0$, $a\neq1$) nhân cùng một hệ số mỗi khi $x$ tăng cùng một bước. Hàm tăng nếu $a>1$ và giảm nếu $0<a<1$.`,
        R`The exponential $y=a^x$ (with $a>0$, $a\neq1$) multiplies by the same factor for every equal step in $x$. It grows for $a>1$ and decays for $0<a<1$.`,
      ],
      [
        R`Logarit trả lời câu hỏi ngược: phải lấy số mũ nào? $\log_a b=x$ khi và chỉ khi $a^x=b$ (với $b>0$).`,
        R`The logarithm asks the reverse question: which exponent? $\log_a b=x$ exactly when $a^x=b$ (with $b>0$).`,
      ],
    ],
    facts: [
      [
        [R`$\log_a(xy)=\log_a x+\log_a y$.`, R`$\log_a(xy)=\log_a x+\log_a y$.`],
        [R`$a>0$, $a\neq1$, $x>0$, $y>0$.`, R`$a>0$, $a\neq1$, $x>0$, $y>0$.`],
      ],
      [
        [R`$\log_a(x^2)=2\log_a|x|$.`, R`$\log_a(x^2)=2\log_a|x|$.`],
        [R`$a>0$, $a\ne1$, $x\neq0$. Chỉ khi $x>0$ mới bỏ được trị tuyệt đối.`, R`$a>0$, $a\ne1$, $x\neq0$. The bars can be dropped only when $x>0$.`],
      ],
      [
        [R`$a^x>a^y\iff x>y$ khi $a>1$; chiều ngược lại khi $0<a<1$.`, R`$a^x>a^y\iff x>y$ when $a>1$; the reverse when $0<a<1$.`],
        [R`$a>0$ và $a\neq1$.`, R`$a>0$ and $a\neq1$.`],
      ],
    ],
    traps: [
      [
        [R`$\log(x+y)=\log x+\log y$.`, R`$\log(x+y)=\log x+\log y$.`],
        [R`Công thức đúng là $\log(xy)=\log x+\log y$ với $x,y>0$.`, R`The true rule is $\log(xy)=\log x+\log y$ for $x,y>0$.`],
      ],
      [
        [R`Giải $\log(x-1)+\log(x+1)=\log 3$ mà quên điều kiện.`, R`Solve $\log(x-1)+\log(x+1)=\log 3$ and forget the domain.`],
        [R`Điều kiện $x>1$. Phương trình $x^2-1=3$ cho $x=\pm2$, chỉ nhận $x=2$.`, R`The domain is $x>1$. $x^2-1=3$ gives $x=\pm2$; only $x=2$ counts.`],
      ],
      [
        [R`Bỏ cơ số nhỏ hơn 1 mà giữ nguyên chiều.`, R`Drop a base below 1 and keep the direction.`],
        [R`Phải đổi chiều: $\left(\tfrac12\right)^x>\left(\tfrac12\right)^3\iff x<3$.`, R`Reverse it: $\left(\tfrac12\right)^x>\left(\tfrac12\right)^3\iff x<3$.`],
      ],
    ],
    moves: [
      [
        [R`Phương trình có $4^x$ và $2^x$.`, R`An equation with both $4^x$ and $2^x$.`],
        [R`Đặt $t=2^x>0$, giải bậc hai theo $t$, chỉ nhận $t$ dương.`, R`Let $t=2^x>0$, solve the quadratic in $t$, keep positive roots only.`],
      ],
      [
        [R`Ẩn nằm trên số mũ, hai cơ số khác nhau.`, R`The unknown sits in exponents with different bases.`],
        [R`Lấy logarit hai vế (khi hai vế đều dương).`, R`Take logarithms of both sides (when both are positive).`],
      ],
      [
        [R`Lãi kép, phân rã, tăng dân số.`, R`Compound interest, decay, population growth.`],
        [R`Viết $A=P(1+r)^n$; tìm $n$ bằng logarit rồi làm tròn theo đúng câu hỏi.`, R`Write $A=P(1+r)^n$; find $n$ with a logarithm, then round the way the question asks.`],
      ],
    ],
    life: [
      "Lãi kép tiết kiệm, phân rã phóng xạ để định tuổi cổ vật; thang pH và thang Richter là thang logarit.",
      "Compound savings, radioactive dating; the pH and Richter scales are logarithmic.",
    ],
    ml: [
      R`Hàm softmax dùng $e^x$ để biến điểm số thành xác suất; hàm mất mát cross-entropy lấy logarit của xác suất đó.`,
      R`Softmax uses $e^x$ to turn scores into probabilities; the cross-entropy loss takes the logarithm of those probabilities.`,
    ],
    needs: [["sequence", ["Nhìn $2^x$ tại các số nguyên liên tiếp sẽ thấy cấp số nhân công bội 2.", "At consecutive integers, $2^x$ gives a geometric sequence with ratio 2."]]],
  },
  {
    id: "sequence",
    grade: 11,
    nickname: ["Hàng quân domino", "The domino line"],
    hook: [
      "Biết quy luật đi từ số này sang số kia là tới được số thứ một triệu.",
      "Know the rule that takes one term to the next and you can reach the millionth.",
    ],
    puzzle: {
      ask: [R`Tính $1+2+3+\dots+100$.`, R`Work out $1+2+3+\dots+100$.`],
      choices: [["5000", "5000"], ["5050", "5050"], ["5100", "5100"], ["10100", "10100"]],
      answer: 1,
      hint: ["Ghép số đầu với số cuối: 1 + 100, 2 + 99, …", "Pair the first with the last: 1 + 100, 2 + 99, …"],
      why: [
        R`Có 50 cặp, mỗi cặp bằng 101, được 5050. Tổng quát: $\dfrac{n(n+1)}{2}$.`,
        R`There are 50 pairs of 101, giving 5050. In general: $\dfrac{n(n+1)}{2}$.`,
      ],
    },
    idea: [
      [
        "Dãy số là hàm số trên các số nguyên dương, cho bằng công thức hoặc truy hồi (số sau tính từ số trước).",
        "A sequence is a function on the positive integers, given by a formula or by recursion (each term from the one before).",
      ],
      [
        R`Cấp số cộng đổi đều một lượng $d$; cấp số nhân nhân cùng một hệ số $q$. Quy nạp chứng minh cho mọi $n$: bước đầu, rồi bước chuyển từ $k$ sang $k+1$.`,
        R`An arithmetic sequence changes by a fixed $d$; a geometric one multiplies by a fixed $q$. Induction proves a claim for all $n$: a base case, then the step from $k$ to $k+1$.`,
      ],
    ],
    facts: [
      [
        [R`Cấp số cộng: $u_n=u_1+(n-1)d$, $S_n=\dfrac{n(u_1+u_n)}{2}$.`, R`Arithmetic: $u_n=u_1+(n-1)d$, $S_n=\dfrac{n(u_1+u_n)}{2}$.`],
        [R`$n$ nguyên dương.`, R`$n$ a positive integer.`],
      ],
      [
        [R`Cấp số nhân: $u_n=u_1q^{n-1}$, $S_n=\dfrac{u_1(1-q^n)}{1-q}$.`, R`Geometric: $u_n=u_1q^{n-1}$, $S_n=\dfrac{u_1(1-q^n)}{1-q}$.`],
        [R`$q\neq1$; khi $q=1$ thì $S_n=nu_1$.`, R`$q\neq1$; when $q=1$, $S_n=nu_1$.`],
      ],
      [
        [R`Tổng cấp số nhân lùi vô hạn: $S=\dfrac{u_1}{1-q}$.`, R`Infinite geometric sum: $S=\dfrac{u_1}{1-q}$.`],
        [R`Với $u_1\ne0$ cần $|q|<1$. Nếu $u_1=0$, mọi số hạng đều bằng 0.`, R`For $u_1\ne0$, we need $|q|<1$. If $u_1=0$ all terms vanish.`],
      ],
    ],
    traps: [
      [
        [R`Dùng $S=\dfrac{u_1}{1-q}$ khi $q=2$.`, R`Use $S=\dfrac{u_1}{1-q}$ with $q=2$.`],
        [R`Khi $|q|\ge1$ (và $u_1\neq0$) tổng vô hạn không hội tụ.`, R`When $|q|\ge1$ (and $u_1\neq0$), the infinite sum does not converge.`],
      ],
      [
        [R`Đúng với $n=1,2,3$ nên đúng với mọi $n$.`, R`True for $n=1,2,3$, so true for all $n$.`],
        [R`$n^2-n+41$ là số nguyên tố với $n=1,\dots,40$ nhưng $n=41$ cho $41^2$. Phải chứng minh.`, R`$n^2-n+41$ is prime for $n=1,\dots,40$, but $n=41$ gives $41^2$. A proof is required.`],
      ],
      [
        [R`Lấy $u_n=S_n-S_{n-1}$ cho cả $n=1$.`, R`Use $u_n=S_n-S_{n-1}$ even for $n=1$.`],
        [R`Nếu đề chỉ cho $S_n$ với $n\ge1$, tính riêng $u_1=S_1$. Nếu đặt $S_0=0$ thì dùng được cả ở $n=1$.`, R`If only $S_n$ for $n\ge1$ is given, use $u_1=S_1$. If we set $S_0=0$, the difference works at $n=1$ too.`],
      ],
    ],
    moves: [
      [
        [R`Hiệu hai số liên tiếp không đổi.`, R`Consecutive differences are constant.`],
        [R`Cấp số cộng: tìm $u_1$ và $d$.`, R`Arithmetic: find $u_1$ and $d$.`],
      ],
      [
        [R`Mỗi số hạng sau bằng số hạng trước nhân cùng một hằng số.`, R`Each term is a fixed multiple of its predecessor.`],
        [R`Cấp số nhân: tìm $u_1$ và $q$.`, R`Geometric: find $u_1$ and $q$.`],
      ],
      [
        [R`Đề yêu cầu chứng minh “với mọi $n$”.`, R`Prove something “for all $n$”.`],
        [R`Quy nạp: kiểm $n$ đầu, giả sử đúng với $n=k$, chứng minh với $n=k+1$.`, R`Induction: check the first $n$, assume it for $n=k$, prove it for $n=k+1$.`],
      ],
    ],
    life: [
      "Gửi góp đều hằng tháng và trả góp đều là các tổng cấp số nhân.",
      "Regular monthly saving and equal loan payments are geometric sums.",
    ],
    ml: [
      R`Trong học tăng cường, phần thưởng tương lai bị giảm theo $\gamma^n$ ($0\le\gamma<1$), nhờ vậy tổng vô hạn vẫn hữu hạn khi phần thưởng bị chặn.`,
      R`In reinforcement learning, future rewards are discounted by $\gamma^n$ ($0\le\gamma<1$), so the infinite total stays finite when rewards are bounded.`,
    ],
    needs: [],
  },
];
