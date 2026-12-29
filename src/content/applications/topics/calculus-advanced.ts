import type { Applications } from "../types.ts";

const bank: Applications = {
  "Chuỗi số và hội tụ": {
    "Chuỗi vô hạn": [{
      answer: 9,
      vi: ["Tổng quãng đường sau $N$ chặng là $S_N=18N/(2N+1)$ mét. Nếu tiếp tục vô hạn, tổng quãng đường bằng bao nhiêu mét?", "Chia cả tử và mẫu của tổng riêng cho $N$.", "Ta có $S_N=18/(2+1/N)$. Khi $N$ tăng vô hạn, $1/N$ tiến về 0 nên tổng là $18/2=9$ mét."],
      en: ["The total distance after $N$ stages is $S_N=18N/(2N+1)$ meters. What is the total distance in meters over infinitely many stages?", "Divide the numerator and denominator of the partial sum by $N$.", "We have $S_N=18/(2+1/N)$. As $N$ grows, $1/N$ tends to 0 and the total is $18/2=9$ meters."],
    }, {
      answer: 1 / 4,
      vi: ["Tổng riêng của chuỗi là $S_n=5-1/n$. Phần còn lại sau 4 số hạng có tổng bao nhiêu?", "Lấy giới hạn tổng riêng trừ $S_4$.", "Tổng vô hạn là 5. Phần còn lại bằng 5 − (5 − 1/4) = 1/4."],
      en: ["A series has partial sums $S_n=5-1/n$. What is the sum of the tail after 4 terms?", "Subtract $S_4$ from the limiting sum.", "The infinite sum is 5. The tail is 5 − (5 − 1/4) = 1/4."],
    }],
    "Điều kiện cần": [{
      answer: 3 / 2,
      vi: ["Để kiểm tra điều kiện cần cho chuỗi có số hạng $a_n=(6n+1)/(4n+5)$, hãy tính giới hạn của $a_n$.", "Chia cả tử và mẫu cho $n$, rồi so sánh giới hạn với 0.", "Tỉ số $(6+1/n)/(4+5/n)$ tiến về $3/2$. Giới hạn khác 0 nên chuỗi phân kỳ."],
      en: ["To test the necessary condition for convergence of a series with terms $a_n=(6n+1)/(4n+5)$, find the limit of $a_n$.", "Divide the numerator and denominator by $n$, then compare the limit with zero.", "The ratio $(6+1/n)/(4+5/n)$ tends to $3/2$. This is nonzero, so the series diverges."],
    }, {
      answer: 3,
      vi: ["Muốn chuỗi có số hạng $a_n=(2kn-6n+1)/(n+1)$ thỏa điều kiện cần để hội tụ, k phải bằng bao nhiêu?", "Buộc giới hạn số hạng bằng 0.", "Giới hạn là 2k − 6. Điều kiện 2k − 6 = 0 cho k = 3, chưa đủ kết luận hội tụ."],
      en: ["For a series with $a_n=(2kn-6n+1)/(n+1)$ to pass the necessary term test for convergence, what must k be?", "Set the term limit to zero.", "The limit is 2k − 6. Setting it to zero gives k = 3, which alone does not prove convergence."],
    }],
    "Chuỗi hình học": [{
      answer: 18,
      vi: ["Lượt đầu một máy in dùng 12 ml mực. Mỗi lượt sau dùng một phần ba lượng mực của lượt trước. Theo mô hình này, vô hạn lượt dùng tổng cộng bao nhiêu ml?", "Xác định số hạng đầu và công bội rồi dùng công thức tổng hình học.", "Công bội $1/3$ có trị tuyệt đối nhỏ hơn 1. Tổng lượng mực là $12/(1-1/3)=18$ ml."],
      en: ["A printer uses 12 ml of ink on its first pass and one third as much on each successive pass. Under this model, how many ml do infinitely many passes use in total?", "Identify the first term and common ratio, then use the geometric sum formula.", "The common ratio $1/3$ has magnitude below 1. Total ink use is $12/(1-1/3)=18$ ml."],
    }, {
      answer: 0.75,
      vi: ["Tiếng vang đầu có năng lượng 5 đơn vị. Mỗi tiếng sau bằng r lần tiếng trước, với $0<r<1$. Nếu tổng vô hạn là 20 đơn vị, tìm r.", "Giải công thức tổng hình học theo r.", "Ta có 5/(1 − r) = 20 nên 1 − r = 1/4 và r = 3/4."],
      en: ["The first echo has 5 units of energy. Each later echo has r times the previous energy, with $0<r<1$. If the infinite total is 20 units, find r.", "Solve the geometric sum formula for r.", "Since 5/(1 − r) = 20, we get 1 − r = 1/4 and r = 3/4."],
    }],
    "Số hạng tiến về 0": [{
      answer: 2,
      choices: { vi: ["Tổng bằng 0 vì số hạng tiến về 0", "Tổng bằng 5 vì số hạng đầu bằng 5", "Tổng phân kỳ vì đây là bội dương của chuỗi điều hòa"], en: ["The sum is 0 because the terms tend to 0", "The sum is 5 because the first term is 5", "The series diverges as a positive multiple of the harmonic series"] },
      vi: ["Ngày thứ $n$, một kho nhận $5/n$ kg nguyên liệu. Một bạn cho rằng tổng lượng nhận qua vô hạn ngày hữu hạn vì $5/n$ tiến về 0. Nhận xét nào đúng?", "Đưa hệ số 5 ra ngoài tổng và nhận dạng chuỗi còn lại.", "Tổng bằng 5 lần chuỗi điều hòa. Chuỗi này phân kỳ dù từng số hạng tiến về 0, nên tổng không có giới hạn hữu hạn."],
      en: ["On day $n$, a warehouse receives $5/n$ kg of material. A student claims the total over infinitely many days is finite because $5/n$ tends to zero. Which assessment is correct?", "Factor 5 out of the sum and identify the remaining series.", "The total is 5 times the harmonic series. That series diverges even though its terms tend to zero, so the total has no finite limit."],
    }, {
      answer: 1,
      choices: { vi: ["Luôn hội tụ", "Chưa đủ dữ kiện", "Luôn phân kỳ"], en: ["Always converges", "Insufficient information", "Always diverges"] },
      vi: ["Chỉ biết $a_n\\to0$ thì kết luận được gì về $\\sum a_n$?", "So sánh hai chuỗi có số hạng 1/n và 1/n².", "Cả hai số hạng đều về 0 nhưng chuỗi điều hòa phân kỳ và chuỗi 1/n² hội tụ. Chưa thể kết luận."],
      en: ["Given only $a_n\\to0$, what follows about $\\sum a_n$?", "Compare series with terms 1/n and 1/n².", "Both terms approach zero, yet the harmonic series diverges and the 1/n² series converges. The information is insufficient."],
    }],
    "Quy trình kiểm tra": [{
      answer: 0,
      choices: { vi: ["So sánh trên với chuỗi có số hạng $1/n^2$", "Chỉ dùng điều kiện $a_n\\to0$", "Dùng công bội cố định $1/2$"], en: ["Bound the terms above by $1/n^2$ and use comparison", "Use only the condition $a_n\\to0$", "Use a constant ratio of $1/2$"] },
      vi: ["Số hạng $a_n=1/(n^2+2)$ tiến về 0. Lập luận nào chứng minh được chuỗi $\\sum_{n=1}^{\\infty}a_n$ hội tụ?", "Tìm một chuỗi hội tụ có số hạng lớn hơn $a_n$.", "Với $n\\ge1$, ta có $0<a_n\\le1/n^2$. Chuỗi đối chiếu có $p=2>1$, nên tiêu chuẩn so sánh cho kết luận hội tụ."],
      en: ["The terms $a_n=1/(n^2+2)$ tend to zero. Which argument proves that $\\sum_{n=1}^{\\infty}a_n$ converges?", "Look for a convergent series whose terms dominate $a_n$.", "For $n\\ge1$, we have $0<a_n\\le1/n^2$. The comparison series has $p=2>1$, so convergence follows by direct comparison."],
    }, {
      answer: 0.5,
      vi: ["Kiểm tra chuỗi có số hạng $a_n=n/2^n$ bằng tiêu chuẩn tỉ số. Tìm giới hạn $a_{n+1}/a_n$.", "Rút gọn lũy thừa trước.", "Tỉ số là (n + 1)/(2n), tiến tới 1/2. Vì 1/2 nhỏ hơn 1 nên chuỗi hội tụ."],
      en: ["Apply the ratio test to $a_n=n/2^n$. Find the limit of $a_{n+1}/a_n$.", "Cancel the powers first.", "The ratio (n + 1)/(2n) approaches 1/2. Since 1/2 is below 1, the series converges."],
    }],
  },
  "Chuỗi p và tiêu chuẩn cơ bản": {
    "Chuỗi p": [{
      answer: 5 / 2,
      vi: ["Viết số hạng $1/(n^2\\sqrt n)$ dưới dạng $1/n^p$ để chọn chuỗi đối chiếu. Tìm $p$.", "Viết căn bậc hai dưới dạng lũy thừa rồi cộng các số mũ cùng cơ số.", "Vì $n^2\\sqrt n=n^{2+1/2}=n^{5/2}$, ta được $p=5/2$."],
      en: ["Rewrite the term $1/(n^2\\sqrt n)$ as $1/n^p$ to identify a comparison series. Find $p$.", "Express the square root as a power and add exponents of the same base.", "Since $n^2\\sqrt n=n^{2+1/2}=n^{5/2}$, we get $p=5/2$."],
    }, {
      answer: 1.5,
      vi: ["Viết $\\sqrt n/n^2$ thành $1/n^p$. Số mũ p bằng bao nhiêu?", "Trừ số mũ ở tử khỏi số mũ ở mẫu.", "Vì $\\sqrt n=n^{1/2}$ nên p = 2 − 1/2 = 3/2."],
      en: ["Write $\\sqrt n/n^2$ as $1/n^p$. Find p.", "Subtract the numerator exponent from the denominator exponent.", "Since $\\sqrt n=n^{1/2}$, p = 2 − 1/2 = 3/2."],
    }],
    "Hội tụ của chuỗi p": [{
      answer: 4,
      vi: ["Tìm số nguyên dương nhỏ nhất $k$ để chuỗi $\\sum_{n=1}^{\\infty}1/n^{k/3}$ hội tụ.", "Giải bất đẳng thức nghiêm ngặt cho số mũ của chuỗi p.", "Điều kiện $k/3>1$ cho $k>3$. Số nguyên nhỏ nhất thỏa mãn là 4."],
      en: ["Find the smallest positive integer $k$ for which $\\sum_{n=1}^{\\infty}1/n^{k/3}$ converges.", "Solve the strict inequality for the exponent of a p-series.", "The condition $k/3>1$ gives $k>3$. The smallest qualifying integer is 4."],
    }, {
      answer: 2,
      vi: ["Với $p\\in\\{1/2,1,6/5,2\\}$, có mấy giá trị p làm chuỗi $\\sum_{n=1}^{\\infty}1/n^p$ hội tụ?", "Xét riêng trường hợp p = 1.", "Chuỗi p hội tụ đúng khi p > 1. Chỉ 6/5 và 2 thỏa mãn, nên có 2 chuỗi."],
      en: ["Of four p-series with p equal to 1/2, 1, 6/5 and 2, how many converge?", "Check the boundary p = 1.", "A p-series converges exactly when p > 1. Only 6/5 and 2 qualify, giving 2 series."],
    }],
    "So sánh tốc độ": [{
      answer: 64,
      vi: ["Hai mô hình sai số có $a_n=1/n^2$ và $b_n=1/n^4$. Ở bước thứ 8, $a_n$ lớn gấp bao nhiêu lần $b_n$?", "Rút gọn tỉ số hai số hạng trước khi thay $n$.", "Tỉ số $a_n/b_n=n^4/n^2=n^2$. Tại $n=8$, tỉ số bằng $8^2=64$."],
      en: ["Two error models give $a_n=1/n^2$ and $b_n=1/n^4$. At step 8, how many times as large as $b_n$ is $a_n$?", "Simplify the ratio of the two terms before substituting for $n$.", "The ratio is $a_n/b_n=n^4/n^2=n^2$. At $n=8$, this is $8^2=64$."],
    }, {
      answer: 3,
      vi: ["Sai số $E_n=1/n^p$ giảm còn 1/8 khi tăng gấp đôi n. Tìm p.", "Lập tỉ số $E_{2n}/E_n$.", "Tỉ số là $2^{-p}=1/8=2^{-3}$ nên p = 3."],
      en: ["Error $E_n=1/n^p$ falls to one eighth when n doubles. Find p.", "Form the ratio $E_{2n}/E_n$.", "The ratio is $2^{-p}=1/8=2^{-3}$, giving p = 3."],
    }],
    "Đừng nhầm với hình học": [{
      answer: 1,
      choices: { vi: ["Chỉ chuỗi đầu", "Chỉ chuỗi sau", "Cả hai chuỗi"], en: ["Only the first", "Only the second", "Both series"] },
      vi: ["Xét hai chuỗi từ $n=1$ với số hạng lần lượt là $1/\\sqrt n$ và $(1/\\sqrt2)^n$. Chuỗi nào hội tụ?", "Xác định chuỗi nào có số mũ cố định và chuỗi nào có công bội cố định.", "Chuỗi đầu có $p=1/2\\le1$ nên phân kỳ. Chuỗi sau có công bội $1/\\sqrt2<1$ dương nên hội tụ."],
      en: ["Two series starting at $n=1$ have terms $1/\\sqrt n$ and $(1/\\sqrt2)^n$, respectively. Which series converge?", "Identify which has a fixed exponent and which has a fixed ratio.", "The first has $p=1/2\\le1$ and diverges. The second has positive common ratio $1/\\sqrt2<1$ and converges."],
    }, {
      answer: 0,
      choices: { vi: ["$3^{-n}$", "$n^{-3}$", "$1/(n+3)$"], en: ["$3^{-n}$", "$n^{-3}$", "$1/(n+3)$"] },
      vi: ["Dãy nào có tỉ số giữa hai số hạng liên tiếp cố định với mọi số nguyên n dương?", "Chia số hạng sau cho số hạng trước.", "Với $3^{-n}$, tỉ số luôn là 1/3. Với hai dãy kia, tỉ số phụ thuộc n."],
      en: ["Which sequence has constant consecutive-term ratio for every positive integer n?", "Divide the next term by the current one.", "For $3^{-n}$ the ratio is always 1/3. For the other two it depends on n."],
    }],
  },
  "Đạo hàm riêng và gradient": {
    "Đạo hàm riêng": [{
      answer: 12,
      vi: ["Nhiệt độ trên một tấm kim loại là $T(x,y)=x^2y+4y$. Tại $(2,3)$, nhiệt độ thay đổi với tốc độ nào theo $x$ khi giữ $y$ cố định?", "Thay $y=3$ trước khi lấy đạo hàm theo $x$.", "Trên đường $y=3$, ta có $T=3x^2+12$. Đạo hàm là $6x$, bằng 12 tại $x=2$."],
      en: ["Temperature on a metal plate is $T(x,y)=x^2y+4y$. At $(2,3)$, what is the rate of change with respect to $x$ while $y$ stays fixed?", "Substitute $y=3$ before differentiating with respect to $x$.", "Along $y=3$, we have $T=3x^2+12$. Its derivative is $6x$, equal to 12 at $x=2$."],
    }, {
      answer: 12,
      vi: ["Chi phí sản xuất là $C(x,y)=2xy+y^2$ nghìn đồng. Tại (4, 2), chi phí biên theo y bằng bao nhiêu nghìn đồng mỗi đơn vị?", "Coi x là hằng số.", "Ta có $C_y=2x+2y$. Thay số được 8 + 4 = 12 nghìn đồng mỗi đơn vị."],
      en: ["Production cost is $C(x,y)=2xy+y^2$ thousand dong. At (4, 2), find marginal cost in y in thousands of dong per unit.", "Treat x as constant.", "We have $C_y=2x+2y$. Substitution gives 8 + 4 = 12 thousand dong per unit."],
    }],
    "Gradient": [{
      answer: 5,
      vi: ["Độ cao địa hình là $h(x,y)=x^2+3y$. Từ $(2,1)$, tốc độ tăng độ cao lớn nhất trên mỗi đơn vị quãng đường ngang là bao nhiêu?", "Tính độ dài gradient tại điểm xuất phát.", "Ta có $\\nabla h=(2x,3)$, nên tại $(2,1)$ gradient là $(4,3)$. Tốc độ lớn nhất là $\\sqrt{4^2+3^2}=5$."],
      en: ["Terrain height is $h(x,y)=x^2+3y$. Starting at $(2,1)$, what is the greatest rate of height gain per unit of horizontal distance?", "Find the length of the gradient at the starting point.", "We have $\\nabla h=(2x,3)$, so the gradient at $(2,1)$ is $(4,3)$. Its length gives the maximum rate $\\sqrt{4^2+3^2}=5$."],
    }, {
      answer: 3,
      vi: ["Gradient độ cao tại một điểm là (6, −3). Tính tốc độ thay đổi độ cao theo hướng đơn vị (4/5, 3/5).", "Lấy tích vô hướng với vectơ chỉ hướng.", "Đạo hàm theo hướng bằng 6 × 4/5 − 3 × 3/5 = 15/5 = 3."],
      en: ["The elevation gradient at a point is (6, −3). Find the rate of change along the unit direction (4/5, 3/5).", "Dot the gradient with the direction.", "The directional derivative is 6 × 4/5 − 3 × 3/5 = 15/5 = 3."],
    }],
    "Tính đạo hàm riêng": [{
      answer: -8,
      vi: ["Cho $f(x,y)=xy^2-2y+x^3$. Tính $f_y(3,-1)$.", "Giữ $x$ cố định và xác định số hạng nào biến mất sau khi đạo hàm.", "Ta có $f_y=2xy-2$ vì $x^3$ là hằng số theo $y$. Thay điểm đã cho được $2\\cdot3\\cdot(-1)-2=-8$."],
      en: ["For $f(x,y)=xy^2-2y+x^3$, compute $f_y(3,-1)$.", "Hold $x$ fixed and identify the term that vanishes on differentiation.", "We get $f_y=2xy-2$ because $x^3$ is constant with respect to $y$. Substitution gives $2\\cdot3\\cdot(-1)-2=-8$."],
    }, {
      answer: 1 / 2,
      vi: ["Cho $f(x,y)=\\ln(x+y^2)$. Tính $f_x(1,1)$.", "Đạo hàm logarit và giữ y cố định.", "Ta có $f_x=1/(x+y^2)$ nên tại (1, 1) kết quả là 1/2."],
      en: ["For $f(x,y)=\\ln(x+y^2)$, find $f_x(1,1)$.", "Differentiate the logarithm with y fixed.", "We get $f_x=1/(x+y^2)$, yielding 1/2 at (1, 1)."],
    }],
    "Đạo hàm riêng chưa đủ": [{
      answer: 1 / 2,
      vi: ["Đặt $f(0,0)=0$ và $f(x,y)=xy/(x^2+y^2)$ ngoài gốc. Hai đạo hàm riêng tại gốc đều bằng 0. Để kiểm tra tính khả vi, tính giới hạn của $f(t,t)$ khi $t\\to0$.", "Thay cả $x$ và $y$ bằng $t$ rồi rút gọn với $t\\ne0$.", "Ta có $f(t,t)=t^2/(2t^2)=1/2$. Giới hạn $1/2$ khác $f(0,0)$, nên hàm không liên tục và không khả vi tại gốc."],
      en: ["Let $f(0,0)=0$ and $f(x,y)=xy/(x^2+y^2)$ elsewhere. Both partial derivatives at the origin vanish. To test differentiability, find the limit of $f(t,t)$ as $t\\to0$.", "Substitute $t$ for both variables and simplify for $t\\ne0$.", "We have $f(t,t)=t^2/(2t^2)=1/2$. The limit $1/2$ differs from $f(0,0)$, so the function is discontinuous and hence not differentiable at the origin."],
    }, {
      answer: 2,
      choices: { vi: ["Có vì hai đạo hàm riêng tồn tại", "Có vì f liên tục", "Không vì hàm trên đường chéo không khả vi"], en: ["Yes, both partials exist", "Yes, f is continuous", "No, the diagonal restriction is not differentiable"] },
      vi: ["Cho $f(x,y)=\\sqrt{|xy|}$. Hai đạo hàm riêng tại gốc đều bằng 0. Trên đường x = y = t, ta có $f(t,t)=|t|$. Hàm có khả vi tại gốc không?", "Nếu khả vi thì hàm hạn chế trên mỗi đường thẳng cũng khả vi.", "Hàm $|t|$ có đạo hàm trái −1 và phải 1 tại 0. Vì vậy f không khả vi tại gốc."],
      en: ["Let $f(x,y)=\\sqrt{|xy|}$. Both partial derivatives vanish at the origin. Along x = y = t, $f(t,t)=|t|$. Is f differentiable at the origin?", "Differentiability would imply differentiability along every line.", "At 0, $|t|$ has left derivative −1 and right derivative 1. Thus f is not differentiable at the origin."],
    }],
  },
  "Tích phân bội": {
    "Tích phân kép": [{
      answer: 12,
      vi: ["Miền $D$ là tam giác có các đỉnh $(0,0)$, $(6,0)$ và $(0,4)$. Tính $\\iint_D1\\,dA$.", "Tích phân của 1 trên một miền bằng diện tích miền đó.", "Tam giác vuông có hai cạnh góc vuông dài 6 và 4. Tích phân bằng diện tích $6\\cdot4/2=12$."],
      en: ["Region $D$ is the triangle with vertices $(0,0)$, $(6,0)$ and $(0,4)$. Evaluate $\\iint_D1\\,dA$.", "Integrating 1 over a region gives its area.", "The right triangle has legs of lengths 6 and 4. The integral equals its area $6\\cdot4/2=12$."],
    }, {
      answer: 30,
      vi: ["Một tấm chữ nhật 3 m × 5 m có mật độ khối lượng đều 2 kg/m². Tính khối lượng $\\iint_D 2\\,dA$ theo kg.", "Tích phân mật độ hằng bằng mật độ nhân diện tích.", "Diện tích là 3 × 5 = 15 m². Khối lượng là 2 × 15 = 30 kg."],
      en: ["A 3 m by 5 m sheet has uniform density 2 kg/m². Find the mass $\\iint_D 2\\,dA$ in kg.", "Integrate a constant by multiplying it by area.", "The area is 3 × 5 = 15 m². The mass is 2 × 15 = 30 kg."],
    }],
    "Fubini trên hình chữ nhật": [{
      answer: 16,
      vi: ["Dùng định lý Fubini đổi thứ tự rồi tính $\\int_0^2\\int_1^3 2xy\\,dy\\,dx$.", "Miền là hình chữ nhật. Sau khi đổi thứ tự, tính theo $x$ trước với $y$ cố định.", "Ta được $\\int_1^3\\int_0^2 2xy\\,dx\\,dy=\\int_1^3 4y\\,dy=2(9-1)=16$."],
      en: ["Use Fubini's theorem to reverse the order and evaluate $\\int_0^2\\int_1^3 2xy\\,dy\\,dx$.", "The region is rectangular. After reversing the order, integrate in $x$ first with $y$ fixed.", "We get $\\int_1^3\\int_0^2 2xy\\,dx\\,dy=\\int_1^3 4y\\,dy=2(9-1)=16$."],
    }, {
      answer: 12,
      vi: ["Dùng Fubini tách thành tích hai tích phân rồi tính $\\int_0^2\\int_0^3 x^2y\\,dy\\,dx$.", "Hai nhân tử phụ thuộc hai biến riêng biệt.", "Tích phân theo x cho 8/3, theo y cho 9/2. Tích là 12."],
      en: ["Use Fubini to factor and evaluate $\\int_0^2\\int_0^3 x^2y\\,dy\\,dx$.", "The factors depend on separate variables.", "The x integral gives 8/3 and the y integral gives 9/2. Their product is 12."],
    }],
    "Tính tích phân lặp": [{
      answer: 27 / 2,
      vi: ["Tính tích phân lặp $\\int_0^3\\int_0^x(x+y)\\,dy\\,dx$.", "Khi tính theo $y$, xem $x$ là hằng số ở cả hàm và cận trên.", "Tích phân trong là $x^2+x^2/2=3x^2/2$. Tích phân ngoài bằng $\\int_0^3(3x^2/2)\\,dx=3^3/2=27/2$."],
      en: ["Evaluate the iterated integral $\\int_0^3\\int_0^x(x+y)\\,dy\\,dx$.", "While integrating in $y$, treat $x$ as a constant in both the integrand and the upper limit.", "The inner integral is $x^2+x^2/2=3x^2/2$. The outer integral is $\\int_0^3(3x^2/2)\\,dx=3^3/2=27/2$."],
    }, {
      answer: 4,
      vi: ["Tính $\\int_0^2\\int_0^{y^2}y\\,dx\\,dy$.", "Khi tích phân theo x, y là hằng số.", "Tích phân trong là $y\\cdot y^2=y^3$. Tích phân ngoài bằng $2^4/4=4$."],
      en: ["Evaluate $\\int_0^2\\int_0^{y^2}y\\,dx\\,dy$.", "Treat y as constant in the x integral.", "The inner integral is $y\\cdot y^2=y^3$. The outer integral equals $2^4/4=4$."],
    }],
    "Cận tích phân": [{
      answer: 2,
      vi: ["Miền tích phân có $0\\le x\\le3$ và $x^2\\le y\\le9$. Khi đổi sang tích phân theo $x$ trước, cận trên của $x$ tại $y=4$ là bao nhiêu?", "Cắt miền bằng đường ngang và giải $x^2\\le y$ với $x\\ge0$.", "Cận mới là $0\\le y\\le9$ và $0\\le x\\le\\sqrt y$. Tại $y=4$, cận trên là $\\sqrt4=2$."],
      en: ["An integration region satisfies $0\\le x\\le3$ and $x^2\\le y\\le9$. After switching to integrate in $x$ first, what is the upper limit for $x$ at $y=4$?", "Take a horizontal slice and solve $x^2\\le y$ with $x\\ge0$.", "The new bounds are $0\\le y\\le9$ and $0\\le x\\le\\sqrt y$. At $y=4$, the upper limit is $\\sqrt4=2$."],
    }, {
      answer: 3,
      vi: ["Miền tam giác có $x,y\\ge0$ và $2x+y\\le10$. Khi tích phân theo x trước, cận trên của x tại y = 4 là bao nhiêu?", "Giải bất đẳng thức theo x.", "Từ $x\\le(10-y)/2$ suy ra cận trên tại y = 4 là (10 − 4)/2 = 3."],
      en: ["A triangle satisfies $x,y\\ge0$ and $2x+y\\le10$. When integrating in x first, what is its upper bound at y = 4?", "Solve the inequality for x.", "Since $x\\le(10-y)/2$, the upper bound at y = 4 is (10 − 4)/2 = 3."],
    }],
  },
  "Ứng dụng và kiểm tra": {
    "Tuyến tính của tích phân": [{
      answer: 17,
      vi: ["Tổng lượng hai chất trên cùng miền $D$ là $\\iint_D f\\,dA=9$ và $\\iint_D g\\,dA=5$. Tính $\\iint_D(3f-2g)\\,dA$.", "Tách tích phân thành hai phần rồi đưa hệ số ra ngoài.", "Theo tính tuyến tính, tích phân bằng $3\\cdot9-2\\cdot5=27-10=17$."],
      en: ["Two substances have totals $\\iint_D f\\,dA=9$ and $\\iint_D g\\,dA=5$ on the same region $D$. Find $\\iint_D(3f-2g)\\,dA$.", "Split the integral into two parts and factor out the constants.", "By linearity the integral equals $3\\cdot9-2\\cdot5=27-10=17$."],
    }, {
      answer: 7,
      vi: ["Trên miền D có diện tích 4, biết $\\iint_D(2f+3)\\,dA=26$. Tìm $\\iint_D f\\,dA$.", "Tách phần hằng số của tích phân.", "Phần hằng đóng góp 3 × 4 = 12. Tích phân cần tìm bằng (26 − 12)/2 = 7."],
      en: ["On a region D of area 4, $\\iint_D(2f+3)\\,dA=26$. Find $\\iint_D f\\,dA$.", "Separate the constant part.", "The constant contributes 3 × 4 = 12. The required integral is (26 − 12)/2 = 7."],
    }],
    "Kiểm tra bằng trường hợp đặc biệt": [{
      answer: 6,
      vi: ["Một chương trình báo $\\iint_D2\\,dA=18$ với $D=[-1,3]\\times[1,4]$. Kiểm tra bằng hàm hằng và tìm sai số tuyệt đối của kết quả đó.", "Nhân hai độ dài cạnh với giá trị hàm rồi lấy độ lớn của hiệu so với kết quả được báo.", "Diện tích là $4\\cdot3=12$, nên giá trị đúng là $2\\cdot12=24$. Sai số tuyệt đối là $\\lvert18-24\\rvert=6$."],
      en: ["A program reports $\\iint_D2\\,dA=18$ for $D=[-1,3]\\times[1,4]$. Use the constant function check to find the absolute error.", "Multiply the side lengths by the constant value and take the absolute difference from the reported result.", "The area is $4\\cdot3=12$, so the correct value is $2\\cdot12=24$. The absolute error is $\\lvert18-24\\rvert=6$."],
    }, {
      answer: 8,
      vi: ["Kiểm tra chương trình tính tích phân bằng mật độ hằng 4 kg/m². Chương trình báo khối lượng 32 kg. Diện tích miền theo kết quả này là bao nhiêu m²?", "Khối lượng bằng mật độ nhân diện tích.", "Chia khối lượng cho mật độ được 32/4 = 8 m²."],
      en: ["Test an integration routine with constant density 4 kg/m². It reports mass 32 kg. What area in m² does this imply?", "Mass equals density times area.", "Divide the mass by the density to get 32/4 = 8 m²."],
    }],
    "Miền xác định": [{
      answer: 4,
      vi: ["Mô hình độ cao $h(x,y)=\\sqrt{25-x^2-y^2}$ chỉ nhận giá trị thực. Khi $y=3$, giá trị lớn nhất cho phép của $x$ là bao nhiêu?", "Biểu thức dưới dấu căn phải không âm, kể cả ở biên.", "Ta cần $25-x^2-9\\ge0$, tức $x^2\\le16$. Vì vậy $-4\\le x\\le4$ và giá trị lớn nhất là 4."],
      en: ["The height model $h(x,y)=\\sqrt{25-x^2-y^2}$ must have real values. When $y=3$, what is the greatest permissible $x$?", "The expression under the square root must be nonnegative, including at the boundary.", "We need $25-x^2-9\\ge0$, or $x^2\\le16$. Thus $-4\\le x\\le4$ and the maximum is 4."],
    }, {
      answer: 5,
      vi: ["Với $f(x,y)=\\ln(14-2x-y)$, khi y = 3, số nguyên x lớn nhất trong miền xác định là bao nhiêu?", "Đối số logarit phải dương.", "Cần 11 − 2x > 0 hay x < 5,5. Số nguyên lớn nhất là 5."],
      en: ["For $f(x,y)=\\ln(14-2x-y)$ at y = 3, what is the largest integer x in the domain?", "The logarithm needs a positive argument.", "We need 11 − 2x > 0, or x < 5.5. The largest integer is 5."],
    }],
  },
};

export default bank;
