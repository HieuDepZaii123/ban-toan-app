import type { Applications } from "../types.ts";

const bank: Applications = {
  "Chuỗi số và hội tụ": {
    "Chuỗi vô hạn": {
      answer: 9,
      vi: ["Tổng quãng đường sau $N$ chặng là $S_N=18N/(2N+1)$ mét. Nếu tiếp tục vô hạn, tổng quãng đường bằng bao nhiêu mét?", "Chia cả tử và mẫu của tổng riêng cho $N$.", "Ta có $S_N=18/(2+1/N)$. Khi $N$ tăng vô hạn, $1/N$ tiến về 0 nên tổng là $18/2=9$ mét."],
      en: ["The total distance after $N$ stages is $S_N=18N/(2N+1)$ meters. What is the total distance in meters over infinitely many stages?", "Divide the numerator and denominator of the partial sum by $N$.", "We have $S_N=18/(2+1/N)$. As $N$ grows, $1/N$ tends to 0 and the total is $18/2=9$ meters."],
    },
    "Điều kiện cần": {
      answer: 3 / 2,
      vi: ["Để kiểm tra điều kiện cần cho chuỗi có số hạng $a_n=(6n+1)/(4n+5)$, hãy tính giới hạn của $a_n$.", "Chia cả tử và mẫu cho $n$, rồi so sánh giới hạn với 0.", "Tỉ số $(6+1/n)/(4+5/n)$ tiến về $3/2$. Giới hạn khác 0 nên chuỗi phân kỳ."],
      en: ["To test the necessary condition for convergence of a series with terms $a_n=(6n+1)/(4n+5)$, find the limit of $a_n$.", "Divide the numerator and denominator by $n$, then compare the limit with zero.", "The ratio $(6+1/n)/(4+5/n)$ tends to $3/2$. This is nonzero, so the series diverges."],
    },
    "Chuỗi hình học": {
      answer: 18,
      vi: ["Lượt đầu một máy in dùng 12 ml mực. Mỗi lượt sau dùng một phần ba lượng mực của lượt trước. Theo mô hình này, vô hạn lượt dùng tổng cộng bao nhiêu ml?", "Xác định số hạng đầu và công bội rồi dùng công thức tổng hình học.", "Công bội $1/3$ có trị tuyệt đối nhỏ hơn 1. Tổng lượng mực là $12/(1-1/3)=18$ ml."],
      en: ["A printer uses 12 ml of ink on its first pass and one third as much on each successive pass. Under this model, how many ml do infinitely many passes use in total?", "Identify the first term and common ratio, then use the geometric sum formula.", "The common ratio $1/3$ has magnitude below 1. Total ink use is $12/(1-1/3)=18$ ml."],
    },
    "Số hạng tiến về 0": {
      answer: 2,
      choices: { vi: ["Tổng bằng 0 vì số hạng tiến về 0", "Tổng bằng 5 vì số hạng đầu bằng 5", "Tổng phân kỳ vì đây là bội dương của chuỗi điều hòa"], en: ["The sum is 0 because the terms tend to 0", "The sum is 5 because the first term is 5", "The series diverges as a positive multiple of the harmonic series"] },
      vi: ["Ngày thứ $n$, một kho nhận $5/n$ kg nguyên liệu. Một bạn cho rằng tổng lượng nhận qua vô hạn ngày hữu hạn vì $5/n$ tiến về 0. Nhận xét nào đúng?", "Đưa hệ số 5 ra ngoài tổng và nhận dạng chuỗi còn lại.", "Tổng bằng 5 lần chuỗi điều hòa. Chuỗi này phân kỳ dù từng số hạng tiến về 0, nên tổng không có giới hạn hữu hạn."],
      en: ["On day $n$, a warehouse receives $5/n$ kg of material. A student claims the total over infinitely many days is finite because $5/n$ tends to zero. Which assessment is correct?", "Factor 5 out of the sum and identify the remaining series.", "The total is 5 times the harmonic series. That series diverges even though its terms tend to zero, so the total has no finite limit."],
    },
    "Quy trình kiểm tra": {
      answer: 0,
      choices: { vi: ["So sánh trên với chuỗi có số hạng $1/n^2$", "Chỉ dùng điều kiện $a_n\\to0$", "Dùng công bội cố định $1/2$"], en: ["Bound the terms above by $1/n^2$ and use comparison", "Use only the condition $a_n\\to0$", "Use a constant ratio of $1/2$"] },
      vi: ["Số hạng $a_n=1/(n^2+2)$ tiến về 0. Lập luận nào chứng minh được chuỗi $\\sum_{n=1}^{\\infty}a_n$ hội tụ?", "Tìm một chuỗi hội tụ có số hạng lớn hơn $a_n$.", "Với $n\\ge1$, ta có $0<a_n\\le1/n^2$. Chuỗi đối chiếu có $p=2>1$, nên tiêu chuẩn so sánh cho kết luận hội tụ."],
      en: ["The terms $a_n=1/(n^2+2)$ tend to zero. Which argument proves that $\\sum_{n=1}^{\\infty}a_n$ converges?", "Look for a convergent series whose terms dominate $a_n$.", "For $n\\ge1$, we have $0<a_n\\le1/n^2$. The comparison series has $p=2>1$, so convergence follows by direct comparison."],
    },
  },
  "Chuỗi p và tiêu chuẩn cơ bản": {
    "Chuỗi p": {
      answer: 5 / 2,
      vi: ["Viết số hạng $1/(n^2\\sqrt n)$ dưới dạng $1/n^p$ để chọn chuỗi đối chiếu. Tìm $p$.", "Viết căn bậc hai dưới dạng lũy thừa rồi cộng các số mũ cùng cơ số.", "Vì $n^2\\sqrt n=n^{2+1/2}=n^{5/2}$, ta được $p=5/2$."],
      en: ["Rewrite the term $1/(n^2\\sqrt n)$ as $1/n^p$ to identify a comparison series. Find $p$.", "Express the square root as a power and add exponents of the same base.", "Since $n^2\\sqrt n=n^{2+1/2}=n^{5/2}$, we get $p=5/2$."],
    },
    "Hội tụ của chuỗi p": {
      answer: 4,
      vi: ["Tìm số nguyên dương nhỏ nhất $k$ để chuỗi $\\sum_{n=1}^{\\infty}1/n^{k/3}$ hội tụ.", "Giải bất đẳng thức nghiêm ngặt cho số mũ của chuỗi p.", "Điều kiện $k/3>1$ cho $k>3$. Số nguyên nhỏ nhất thỏa mãn là 4."],
      en: ["Find the smallest positive integer $k$ for which $\\sum_{n=1}^{\\infty}1/n^{k/3}$ converges.", "Solve the strict inequality for the exponent of a p-series.", "The condition $k/3>1$ gives $k>3$. The smallest qualifying integer is 4."],
    },
    "So sánh tốc độ": {
      answer: 64,
      vi: ["Hai mô hình sai số có $a_n=1/n^2$ và $b_n=1/n^4$. Ở bước thứ 8, $a_n$ lớn gấp bao nhiêu lần $b_n$?", "Rút gọn tỉ số hai số hạng trước khi thay $n$.", "Tỉ số $a_n/b_n=n^4/n^2=n^2$. Tại $n=8$, tỉ số bằng $8^2=64$."],
      en: ["Two error models give $a_n=1/n^2$ and $b_n=1/n^4$. At step 8, how many times as large as $b_n$ is $a_n$?", "Simplify the ratio of the two terms before substituting for $n$.", "The ratio is $a_n/b_n=n^4/n^2=n^2$. At $n=8$, this is $8^2=64$."],
    },
    "Đừng nhầm với hình học": {
      answer: 1,
      choices: { vi: ["Chỉ chuỗi đầu", "Chỉ chuỗi sau", "Cả hai chuỗi"], en: ["Only the first", "Only the second", "Both series"] },
      vi: ["Xét hai chuỗi từ $n=1$ với số hạng lần lượt là $1/\\sqrt n$ và $(1/\\sqrt2)^n$. Chuỗi nào hội tụ?", "Xác định chuỗi nào có số mũ cố định và chuỗi nào có công bội cố định.", "Chuỗi đầu có $p=1/2\\le1$ nên phân kỳ. Chuỗi sau có công bội $1/\\sqrt2<1$ dương nên hội tụ."],
      en: ["Two series starting at $n=1$ have terms $1/\\sqrt n$ and $(1/\\sqrt2)^n$, respectively. Which series converge?", "Identify which has a fixed exponent and which has a fixed ratio.", "The first has $p=1/2\\le1$ and diverges. The second has positive common ratio $1/\\sqrt2<1$ and converges."],
    },
  },
  "Đạo hàm riêng và gradient": {
    "Đạo hàm riêng": {
      answer: 12,
      vi: ["Nhiệt độ trên một tấm kim loại là $T(x,y)=x^2y+4y$. Tại $(2,3)$, nhiệt độ thay đổi với tốc độ nào theo $x$ khi giữ $y$ cố định?", "Thay $y=3$ trước khi lấy đạo hàm theo $x$.", "Trên đường $y=3$, ta có $T=3x^2+12$. Đạo hàm là $6x$, bằng 12 tại $x=2$."],
      en: ["Temperature on a metal plate is $T(x,y)=x^2y+4y$. At $(2,3)$, what is the rate of change with respect to $x$ while $y$ stays fixed?", "Substitute $y=3$ before differentiating with respect to $x$.", "Along $y=3$, we have $T=3x^2+12$. Its derivative is $6x$, equal to 12 at $x=2$."],
    },
    "Gradient": {
      answer: 5,
      vi: ["Độ cao địa hình là $h(x,y)=x^2+3y$. Từ $(2,1)$, tốc độ tăng độ cao lớn nhất trên mỗi đơn vị quãng đường ngang là bao nhiêu?", "Tính độ dài gradient tại điểm xuất phát.", "Ta có $\\nabla h=(2x,3)$, nên tại $(2,1)$ gradient là $(4,3)$. Tốc độ lớn nhất là $\\sqrt{4^2+3^2}=5$."],
      en: ["Terrain height is $h(x,y)=x^2+3y$. Starting at $(2,1)$, what is the greatest rate of height gain per unit of horizontal distance?", "Find the length of the gradient at the starting point.", "We have $\\nabla h=(2x,3)$, so the gradient at $(2,1)$ is $(4,3)$. Its length gives the maximum rate $\\sqrt{4^2+3^2}=5$."],
    },
    "Tính đạo hàm riêng": {
      answer: -8,
      vi: ["Cho $f(x,y)=xy^2-2y+x^3$. Tính $f_y(3,-1)$.", "Giữ $x$ cố định và xác định số hạng nào biến mất sau khi đạo hàm.", "Ta có $f_y=2xy-2$ vì $x^3$ là hằng số theo $y$. Thay điểm đã cho được $2\\cdot3\\cdot(-1)-2=-8$."],
      en: ["For $f(x,y)=xy^2-2y+x^3$, compute $f_y(3,-1)$.", "Hold $x$ fixed and identify the term that vanishes on differentiation.", "We get $f_y=2xy-2$ because $x^3$ is constant with respect to $y$. Substitution gives $2\\cdot3\\cdot(-1)-2=-8$."],
    },
    "Đạo hàm riêng chưa đủ": {
      answer: 1 / 2,
      vi: ["Đặt $f(0,0)=0$ và $f(x,y)=xy/(x^2+y^2)$ ngoài gốc. Hai đạo hàm riêng tại gốc đều bằng 0. Để kiểm tra tính khả vi, tính giới hạn của $f(t,t)$ khi $t\\to0$.", "Thay cả $x$ và $y$ bằng $t$ rồi rút gọn với $t\\ne0$.", "Ta có $f(t,t)=t^2/(2t^2)=1/2$. Giới hạn $1/2$ khác $f(0,0)$, nên hàm không liên tục và không khả vi tại gốc."],
      en: ["Let $f(0,0)=0$ and $f(x,y)=xy/(x^2+y^2)$ elsewhere. Both partial derivatives at the origin vanish. To test differentiability, find the limit of $f(t,t)$ as $t\\to0$.", "Substitute $t$ for both variables and simplify for $t\\ne0$.", "We have $f(t,t)=t^2/(2t^2)=1/2$. The limit $1/2$ differs from $f(0,0)$, so the function is discontinuous and hence not differentiable at the origin."],
    },
  },
  "Tích phân bội": {
    "Tích phân kép": {
      answer: 12,
      vi: ["Miền $D$ là tam giác có các đỉnh $(0,0)$, $(6,0)$ và $(0,4)$. Tính $\\iint_D1\\,dA$.", "Tích phân của 1 trên một miền bằng diện tích miền đó.", "Tam giác vuông có hai cạnh góc vuông dài 6 và 4. Tích phân bằng diện tích $6\\cdot4/2=12$."],
      en: ["Region $D$ is the triangle with vertices $(0,0)$, $(6,0)$ and $(0,4)$. Evaluate $\\iint_D1\\,dA$.", "Integrating 1 over a region gives its area.", "The right triangle has legs of lengths 6 and 4. The integral equals its area $6\\cdot4/2=12$."],
    },
    "Fubini trên hình chữ nhật": {
      answer: 16,
      vi: ["Dùng định lý Fubini đổi thứ tự rồi tính $\\int_0^2\\int_1^3 2xy\\,dy\\,dx$.", "Miền là hình chữ nhật. Sau khi đổi thứ tự, tính theo $x$ trước với $y$ cố định.", "Ta được $\\int_1^3\\int_0^2 2xy\\,dx\\,dy=\\int_1^3 4y\\,dy=2(9-1)=16$."],
      en: ["Use Fubini's theorem to reverse the order and evaluate $\\int_0^2\\int_1^3 2xy\\,dy\\,dx$.", "The region is rectangular. After reversing the order, integrate in $x$ first with $y$ fixed.", "We get $\\int_1^3\\int_0^2 2xy\\,dx\\,dy=\\int_1^3 4y\\,dy=2(9-1)=16$."],
    },
    "Tính tích phân lặp": {
      answer: 27 / 2,
      vi: ["Tính tích phân lặp $\\int_0^3\\int_0^x(x+y)\\,dy\\,dx$.", "Khi tính theo $y$, xem $x$ là hằng số ở cả hàm và cận trên.", "Tích phân trong là $x^2+x^2/2=3x^2/2$. Tích phân ngoài bằng $\\int_0^3(3x^2/2)\\,dx=3^3/2=27/2$."],
      en: ["Evaluate the iterated integral $\\int_0^3\\int_0^x(x+y)\\,dy\\,dx$.", "While integrating in $y$, treat $x$ as a constant in both the integrand and the upper limit.", "The inner integral is $x^2+x^2/2=3x^2/2$. The outer integral is $\\int_0^3(3x^2/2)\\,dx=3^3/2=27/2$."],
    },
    "Cận tích phân": {
      answer: 2,
      vi: ["Miền tích phân có $0\\le x\\le3$ và $x^2\\le y\\le9$. Khi đổi sang tích phân theo $x$ trước, cận trên của $x$ tại $y=4$ là bao nhiêu?", "Cắt miền bằng đường ngang và giải $x^2\\le y$ với $x\\ge0$.", "Cận mới là $0\\le y\\le9$ và $0\\le x\\le\\sqrt y$. Tại $y=4$, cận trên là $\\sqrt4=2$."],
      en: ["An integration region satisfies $0\\le x\\le3$ and $x^2\\le y\\le9$. After switching to integrate in $x$ first, what is the upper limit for $x$ at $y=4$?", "Take a horizontal slice and solve $x^2\\le y$ with $x\\ge0$.", "The new bounds are $0\\le y\\le9$ and $0\\le x\\le\\sqrt y$. At $y=4$, the upper limit is $\\sqrt4=2$."],
    },
  },
  "Ứng dụng và kiểm tra": {
    "Tuyến tính của tích phân": {
      answer: 17,
      vi: ["Tổng lượng hai chất trên cùng miền $D$ là $\\iint_D f\\,dA=9$ và $\\iint_D g\\,dA=5$. Tính $\\iint_D(3f-2g)\\,dA$.", "Tách tích phân thành hai phần rồi đưa hệ số ra ngoài.", "Theo tính tuyến tính, tích phân bằng $3\\cdot9-2\\cdot5=27-10=17$."],
      en: ["Two substances have totals $\\iint_D f\\,dA=9$ and $\\iint_D g\\,dA=5$ on the same region $D$. Find $\\iint_D(3f-2g)\\,dA$.", "Split the integral into two parts and factor out the constants.", "By linearity the integral equals $3\\cdot9-2\\cdot5=27-10=17$."],
    },
    "Kiểm tra bằng trường hợp đặc biệt": {
      answer: 6,
      vi: ["Một chương trình báo $\\iint_D2\\,dA=18$ với $D=[-1,3]\\times[1,4]$. Kiểm tra bằng hàm hằng và tìm sai số tuyệt đối của kết quả đó.", "Nhân hai độ dài cạnh với giá trị hàm rồi lấy độ lớn của hiệu so với kết quả được báo.", "Diện tích là $4\\cdot3=12$, nên giá trị đúng là $2\\cdot12=24$. Sai số tuyệt đối là $\\lvert18-24\\rvert=6$."],
      en: ["A program reports $\\iint_D2\\,dA=18$ for $D=[-1,3]\\times[1,4]$. Use the constant function check to find the absolute error.", "Multiply the side lengths by the constant value and take the absolute difference from the reported result.", "The area is $4\\cdot3=12$, so the correct value is $2\\cdot12=24$. The absolute error is $\\lvert18-24\\rvert=6$."],
    },
    "Miền xác định": {
      answer: 4,
      vi: ["Mô hình độ cao $h(x,y)=\\sqrt{25-x^2-y^2}$ chỉ nhận giá trị thực. Khi $y=3$, giá trị lớn nhất cho phép của $x$ là bao nhiêu?", "Biểu thức dưới dấu căn phải không âm, kể cả ở biên.", "Ta cần $25-x^2-9\\ge0$, tức $x^2\\le16$. Vì vậy $-4\\le x\\le4$ và giá trị lớn nhất là 4."],
      en: ["The height model $h(x,y)=\\sqrt{25-x^2-y^2}$ must have real values. When $y=3$, what is the greatest permissible $x$?", "The expression under the square root must be nonnegative, including at the boundary.", "We need $25-x^2-9\\ge0$, or $x^2\\le16$. Thus $-4\\le x\\le4$ and the maximum is 4."],
    },
  },
};

export default bank;
