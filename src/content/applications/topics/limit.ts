import type { Applications } from "../types.ts";

const bank: Applications = {
  "Giới hạn của dãy số": {
    "Dãy có giới hạn": {
      answer: 31,
      vi: ["Ở lần đo thứ $n$, kết quả là $u_n=20+6/n$. Từ lần đo thứ mấy trở đi, sai lệch so với 20 luôn nhỏ hơn $0{,}2$?", "Giải bất đẳng thức $|u_n-20|<0{,}2$ rồi chọn số nguyên dương nhỏ nhất phù hợp.", "Ta cần $6/n<0{,}2$, tức $n>30$. Vì sai lệch giảm dần, từ lần thứ 31 trở đi điều kiện luôn đúng."],
      en: ["Reading $n$ is $u_n=20+6/n$. Starting at which reading does the error from 20 stay strictly below $0.2$?", "Solve $|u_n-20|<0.2$ and choose the smallest positive integer that works.", "We need $6/n<0.2$, or $n>30$. Since the error decreases, the condition holds from reading 31 onward."],
    },
    "Các giới hạn cơ bản": {
      answer: 9,
      vi: ["Một ước lượng được cập nhật theo $u_n=9+4/n^2-2(-1/3)^n$. Khi $n$ tăng vô hạn, ước lượng tiến tới số nào?", "Xét riêng giới hạn của lũy thừa nghịch đảo và lũy thừa có cơ số âm.", "Ta có $1/n^2\\to0$ và $(-1/3)^n\\to0$ vì $|-1/3|<1$. Do đó $u_n\\to9$."],
      en: ["An estimate is updated by $u_n=9+4/n^2-2(-1/3)^n$. What value does it approach as $n$ tends to infinity?", "Consider the reciprocal power and the power with a negative base separately.", "We have $1/n^2\\to0$ and $(-1/3)^n\\to0$ since $|-1/3|<1$. Thus $u_n\\to9$."],
    },
    "Dãy đơn điệu bị chặn": {
      answer: 0,
      choices: { vi: ["Dãy hội tụ đến một số ít nhất bằng 2", "Dãy nhất thiết hội tụ về 2", "Dãy tiến tới âm vô cực"], en: ["It converges to a number at least 2", "It must converge to 2", "It tends to negative infinity"] },
      vi: ["Một thuật toán tạo các giá trị thỏa $2\\le u_{n+1}<u_n$ với mọi $n\\ge1$. Chỉ từ dữ kiện này, kết luận nào chắc chắn đúng?", "Xác định chiều biến thiên và cận dưới trước khi kết luận về giới hạn.", "Dãy giảm và bị chặn dưới bởi 2 nên hội tụ đến một số $L\\ge2$. Chẳng hạn $u_n=3+1/n$ cho thấy $L$ có thể lớn hơn 2."],
      en: ["An algorithm generates values satisfying $2\\le u_{n+1}<u_n$ for every $n\\ge1$. What is guaranteed by this information alone?", "Identify the direction of change and a lower bound before drawing a conclusion.", "The sequence decreases and is bounded below by 2, so it converges to some $L\\ge2$. For example, $u_n=3+1/n$ shows that $L$ can exceed 2."],
    },
    "Giới hạn vô cực": {
      answer: 5,
      vi: ["Điểm đánh giá sau $n$ lượt là $p_n=5-7/(2^n+n^2)$. Khi số lượt tăng vô hạn, điểm tiến tới bao nhiêu?", "Mẫu số tăng không giới hạn. Xét nghịch đảo của nó.", "Vì $2^n+n^2\\to+\\infty$ nên $7/(2^n+n^2)\\to0$. Do đó $p_n\\to5$."],
      en: ["After $n$ rounds the score is $p_n=5-7/(2^n+n^2)$. What score does it approach as the number of rounds grows without bound?", "The denominator grows without bound. Consider its reciprocal.", "Since $2^n+n^2\\to+\\infty$, we have $7/(2^n+n^2)\\to0$. Hence $p_n\\to5$."],
    },
    "Dãy phân thức theo chỉ số": {
      answer: 7 / 3,
      vi: ["Một mô hình dự đoán tỉ số $r_n=(7n^2-2n)/(3n^2+8)$. Tính giới hạn của $r_n$ khi $n\\to\\infty$.", "Chia cả tử và mẫu cho $n^2$.", "Ta có $r_n=(7-2/n)/(3+8/n^2)$. Hai số hạng chứa $1/n$ và $1/n^2$ tiến về 0 nên giới hạn là $7/3$."],
      en: ["A model predicts the ratio $r_n=(7n^2-2n)/(3n^2+8)$. Find its limit as $n\\to\\infty$.", "Divide the numerator and denominator by $n^2$.", "We get $r_n=(7-2/n)/(3+8/n^2)$. The terms involving $1/n$ and $1/n^2$ vanish, so the limit is $7/3$."],
    },
  },
  "Giới hạn của hàm số tại một điểm": {
    "Giới hạn tại một điểm": {
      answer: 7,
      vi: ["Một cảm biến trả về $f(x)=3x+1$ khi $x\\ne2$, nhưng trả về 0 tại $x=2$. Tính $\\lim_{x\\to2}f(x)$.", "Xét công thức của cảm biến tại các điểm gần 2 ở cả hai phía.", "Khi $x$ tiến tới 2 và $x\\ne2$, ta có $f(x)=3x+1\\to7$. Giá trị riêng $f(2)=0$ không ảnh hưởng tới giới hạn."],
      en: ["A sensor returns $f(x)=3x+1$ for $x\\ne2$ but returns 0 at $x=2$. Find $\\lim_{x\\to2}f(x)$.", "Look at the rule for nearby inputs on both sides of 2.", "As $x$ approaches 2 with $x\\ne2$, we have $f(x)=3x+1\\to7$. The isolated value $f(2)=0$ does not affect the limit."],
    },
    "Giới hạn một bên": {
      answer: 2,
      choices: { vi: ["Giới hạn bằng 5", "Giới hạn bằng 3", "Giới hạn hai phía không tồn tại"], en: ["The limit is 5", "The limit is 3", "The two-sided limit does not exist"] },
      vi: ["Cho $f(x)=x+4$ khi $x<1$ và $f(x)=3x$ khi $x\\ge1$. Điều gì xảy ra khi $x$ tiến tới 1?", "Tính riêng giới hạn bằng công thức ở mỗi phía của 1.", "Bên trái, $x+4\\to5$. Bên phải, $3x\\to3$. Hai giới hạn khác nhau nên giới hạn hai phía không tồn tại."],
      en: ["Let $f(x)=x+4$ for $x<1$ and $f(x)=3x$ for $x\\ge1$. What happens as $x$ approaches 1?", "Compute each one-sided limit using the rule for that side.", "From the left, $x+4\\to5$. From the right, $3x\\to3$. The one-sided limits differ, so the two-sided limit does not exist."],
    },
    "Quy tắc tính": {
      answer: -5 / 2,
      vi: ["Khi $x\\to a$, biết $f(x)\\to9$ và $g(x)\\to-2$. Tính giới hạn của $\\frac{\\sqrt{f(x)}+2}{g(x)}$.", "Kiểm tra giới hạn của mẫu trước khi dùng quy tắc thương.", "Vì $g(x)\\to-2\\ne0$, giới hạn cần tìm bằng $(\\sqrt9+2)/(-2)=-5/2$."],
      en: ["As $x\\to a$, suppose $f(x)\\to9$ and $g(x)\\to-2$. Find the limit of $\\frac{\\sqrt{f(x)}+2}{g(x)}$.", "Check the limit of the denominator before applying the quotient rule.", "Since $g(x)\\to-2\\ne0$, the limit is $(\\sqrt9+2)/(-2)=-5/2$."],
    },
    "Thay trực tiếp": {
      answer: 2,
      vi: ["Tính $\\lim_{x\\to4}\\frac{\\sqrt{3x+4}}{x-2}$.", "Kiểm tra biểu thức dưới căn và mẫu số khi $x=4$.", "Tại $x=4$, biểu thức dưới căn bằng 16 và mẫu bằng 2. Thay trực tiếp cho $\\sqrt{16}/2=2$."],
      en: ["Evaluate $\\lim_{x\\to4}\\frac{\\sqrt{3x+4}}{x-2}$.", "Check the radicand and denominator at $x=4$.", "At $x=4$ the radicand is 16 and the denominator is 2. Direct substitution gives $\\sqrt{16}/2=2$."],
    },
  },
  "Các dạng vô định và cách khử": {
    "Dạng vô định": {
      answer: 6,
      vi: ["Tính $\\lim_{x\\to0^+}x(6/x+2)$.", "Tích có dạng vô định $0\\cdot\\infty$. Hãy phân phối $x$ vào trong ngoặc.", "Với $x>0$, ta có $x(6/x+2)=6+2x$. Khi $x\\to0^+$, biểu thức tiến tới 6."],
      en: ["Evaluate $\\lim_{x\\to0^+}x(6/x+2)$.", "The product has the indeterminate form $0\\cdot\\infty$. Distribute $x$ over the sum.", "For $x>0$, we have $x(6/x+2)=6+2x$. As $x\\to0^+$, the expression tends to 6."],
    },
    "Phân thức dạng không chia không": {
      answer: 7,
      vi: ["Tính $\\lim_{x\\to2}\\frac{x^2+3x-10}{x-2}$.", "Tìm hai số có tích bằng $-10$ và tổng bằng 3 để phân tích tử số.", "Tử số bằng $(x-2)(x+5)$. Với $x\\ne2$, thương bằng $x+5$, nên giới hạn là $2+5=7$."],
      en: ["Evaluate $\\lim_{x\\to2}\\frac{x^2+3x-10}{x-2}$.", "Factor the numerator using two numbers whose product is $-10$ and whose sum is 3.", "The numerator factors as $(x-2)(x+5)$. For $x\\ne2$, the quotient is $x+5$, so the limit is $2+5=7$."],
    },
    "Biểu thức có căn dạng không chia không": {
      answer: 1 / 6,
      vi: ["Tính $\\lim_{x\\to5}\\frac{\\sqrt{x+4}-3}{x-5}$.", "Nhân cả tử và mẫu với $\\sqrt{x+4}+3$ để tạo hiệu hai bình phương.", "Tử mới là $x+4-9=x-5$. Rút gọn khi $x\\ne5$ được $1/(\\sqrt{x+4}+3)$, có giới hạn $1/6$."],
      en: ["Evaluate $\\lim_{x\\to5}\\frac{\\sqrt{x+4}-3}{x-5}$.", "Multiply the numerator and denominator by $\\sqrt{x+4}+3$ to form a difference of squares.", "The new numerator is $x+4-9=x-5$. Cancel for $x\\ne5$ to obtain $1/(\\sqrt{x+4}+3)$, whose limit is $1/6$."],
    },
    "Dạng vô cực chia vô cực": {
      answer: -5 / 2,
      vi: ["Tính $\\lim_{x\\to-\\infty}\\frac{-5x^3+7x}{2x^3-3}$.", "Chia hai đa thức cho cùng một lũy thừa bậc ba, kể cả khi $x$ âm.", "Chia cho $x^3$ được $(-5+7/x^2)/(2-3/x^3)$. Các phân thức nhỏ tiến về 0 nên giới hạn là $-5/2$."],
      en: ["Evaluate $\\lim_{x\\to-\\infty}\\frac{-5x^3+7x}{2x^3-3}$.", "Divide both polynomials by the same third power, even when $x$ is negative.", "Dividing by $x^3$ gives $(-5+7/x^2)/(2-3/x^3)$. The reciprocal terms vanish, so the limit is $-5/2$."],
    },
    "Dạng vô cực trừ vô cực": {
      answer: 5,
      vi: ["Tính $\\lim_{x\\to+\\infty}(\\sqrt{x^2+10x}-x)$.", "Nhân và chia cho biểu thức liên hợp rồi đưa $x$ ra ngoài căn ở mẫu.", "Nhân liên hợp được $\\frac{10x}{\\sqrt{x^2+10x}+x}$. Vì $x>0$ khi đủ lớn, chia cho $x$ được $\\frac{10}{\\sqrt{1+10/x}+1}\\to5$."],
      en: ["Evaluate $\\lim_{x\\to+\\infty}(\\sqrt{x^2+10x}-x)$.", "Multiply and divide by the conjugate, then take $x$ outside the square root in the denominator.", "Using the conjugate gives $\\frac{10x}{\\sqrt{x^2+10x}+x}$. For large positive $x$, divide by $x$ to get $\\frac{10}{\\sqrt{1+10/x}+1}\\to5$."],
    },
  },
  "Giới hạn vô cực và tiệm cận": {
    "Tiệm cận đứng": {
      answer: -4,
      vi: ["Tìm hoành độ của tiệm cận đứng của $y=\\frac{x-2}{(x-2)(x+4)}$.", "Rút gọn trước khi xét từng nghiệm của mẫu số.", "Khi $x\\ne2,-4$, ta có $y=1/(x+4)$. Tại 2 giới hạn là $1/6$, còn khi $x\\to-4^+$ thì $y\\to+\\infty$. Tiệm cận đứng là $x=-4$."],
      en: ["Find the horizontal coordinate of the vertical asymptote of $y=\\frac{x-2}{(x-2)(x+4)}$.", "Simplify before examining each zero of the denominator.", "For $x\\ne2,-4$, we get $y=1/(x+4)$. The limit at 2 is $1/6$, whereas $y\\to+\\infty$ as $x\\to-4^+$. The vertical asymptote is $x=-4$."],
    },
    "Tiệm cận ngang": {
      answer: -2,
      vi: ["Khi $x\\to-\\infty$, đồ thị $y=\\sqrt{4x^2+1}/x$ tiến sát đường thẳng $y=L$. Tìm $L$.", "Chú ý $\\sqrt{x^2}=|x|$ khi đưa $x^2$ ra ngoài căn.", "Khi $x<0$, ta có $|x|/x=-1$, nên $y=-\\sqrt{4+1/x^2}\\to-2$. Do đó $L=-2$."],
      en: ["As $x\\to-\\infty$, the graph of $y=\\sqrt{4x^2+1}/x$ approaches the line $y=L$. Find $L$.", "Use $\\sqrt{x^2}=|x|$ when factoring $x^2$ out of the square root.", "For $x<0$ we have $|x|/x=-1$, so $y=-\\sqrt{4+1/x^2}\\to-2$. Thus $L=-2$."],
    },
    "Hàm phân thức hữu tỉ": {
      answer: 5,
      vi: ["Tiệm cận xiên của $y=(2x^2+3x+1)/(x-1)$ có dạng $y=2x+b$. Tìm $b$.", "Chia đa thức ở tử cho $x-1$ rồi xét số dư khi $x$ ra vô cực.", "Phép chia cho $y=2x+5+6/(x-1)$. Vì $6/(x-1)\\to0$ khi $x\\to+\\infty$, tiệm cận xiên là $y=2x+5$, nên $b=5$."],
      en: ["The slant asymptote of $y=(2x^2+3x+1)/(x-1)$ has the form $y=2x+b$. Find $b$.", "Divide the numerator by $x-1$ and examine the remainder term at infinity.", "Division gives $y=2x+5+6/(x-1)$. Since $6/(x-1)\\to0$ as $x\\to+\\infty$, the slant asymptote is $y=2x+5$, so $b=5$."],
    },
    "Vô cực quen thuộc": {
      answer: 1,
      choices: { vi: ["$-\\infty$", "$+\\infty$", "0"], en: ["$-\\infty$", "$+\\infty$", "0"] },
      vi: ["Khi $x\\to3^-$, biểu thức $-2/(x-3)$ tiến tới đâu?", "Xét dấu của mẫu khi $x$ nhỏ hơn 3 một chút, rồi xét dấu của tử.", "Mẫu tiến tới 0 từ phía âm. Chia số âm cho số âm rất gần 0 cho kết quả dương lớn tùy ý, nên giới hạn là $+\\infty$."],
      en: ["As $x\\to3^-$, what does $-2/(x-3)$ approach?", "Check the sign of the denominator just below 3, then consider the numerator.", "The denominator approaches zero through negative values. A negative numerator divided by such a denominator gives arbitrarily large positive values, so the limit is $+\\infty$."],
    },
  },
  "Giới hạn đặc biệt": {
    "Giới hạn của sin và tang": {
      answer: 2 / 5,
      vi: ["Với góc tính bằng radian, tính $\\lim_{x\\to0}\\frac{\\sin(2x)}{\\tan(5x)}$.", "Tạo các tỉ số $\\sin(2x)/(2x)$ và $\\tan(5x)/(5x)$.", "Viết thương thành $\\frac25\\cdot\\frac{\\sin(2x)}{2x}\\cdot\\frac{5x}{\\tan(5x)}$. Hai thừa số sau cùng tiến về 1, nên giới hạn là $2/5$."],
      en: ["With angles in radians, evaluate $\\lim_{x\\to0}\\frac{\\sin(2x)}{\\tan(5x)}$.", "Form the ratios $\\sin(2x)/(2x)$ and $\\tan(5x)/(5x)$.", "Rewrite the quotient as $\\frac25\\cdot\\frac{\\sin(2x)}{2x}\\cdot\\frac{5x}{\\tan(5x)}$. The last two factors tend to 1, giving $2/5$."],
    },
    "Giới hạn của mũ và logarit": {
      answer: 3 / 4,
      vi: ["Tính $\\lim_{x\\to0}\\frac{\\ln(1+3x)}{e^{4x}-1}$.", "Chuẩn hóa tử với $3x$ và mẫu với $4x$ để dùng hai giới hạn cơ bản.", "Ta có $\\ln(1+3x)/(3x)\\to1$ và $(e^{4x}-1)/(4x)\\to1$. Vì $3x/(4x)=3/4$, giới hạn là $3/4$."],
      en: ["Evaluate $\\lim_{x\\to0}\\frac{\\ln(1+3x)}{e^{4x}-1}$.", "Scale the numerator by $3x$ and the denominator by $4x$ to use two standard limits.", "We have $\\ln(1+3x)/(3x)\\to1$ and $(e^{4x}-1)/(4x)\\to1$. Since $3x/(4x)=3/4$, the limit is $3/4$."],
    },
    "Giới hạn định nghĩa số e": {
      answer: 3,
      vi: ["Cho $L=\\lim_{n\\to\\infty}(1+1/n)^{3n}$. Tính $\\ln L$.", "Viết lũy thừa dưới dạng lập phương của biểu thức định nghĩa số $e$.", "Ta có $(1+1/n)^{3n}=[(1+1/n)^n]^3\\to e^3$. Vậy $\\ln L=\\ln(e^3)=3$."],
      en: ["Let $L=\\lim_{n\\to\\infty}(1+1/n)^{3n}$. Find $\\ln L$.", "Write the power as the cube of the expression defining $e$.", "We have $(1+1/n)^{3n}=[(1+1/n)^n]^3\\to e^3$. Thus $\\ln L=\\ln(e^3)=3$."],
    },
    "Đặt biến mới": {
      answer: 8,
      vi: ["Tính $\\lim_{x\\to0}\\frac{1-\\cos(4x)}{x^2}$ với góc đo bằng radian.", "Đặt $u=4x$ rồi viết lại cả $x^2$ theo $u$.", "Vì $x^2=u^2/16$ và $u\\to0$, giới hạn bằng $16\\lim_{u\\to0}(1-\\cos u)/u^2=16\\cdot1/2=8$."],
      en: ["Evaluate $\\lim_{x\\to0}\\frac{1-\\cos(4x)}{x^2}$ with angles in radians.", "Set $u=4x$ and express $x^2$ in terms of $u$ as well.", "Since $x^2=u^2/16$ and $u\\to0$, the limit is $16\\lim_{u\\to0}(1-\\cos u)/u^2=16\\cdot1/2=8$."],
    },
  },
  "Hàm số liên tục": {
    "Liên tục tại một điểm": {
      answer: 0,
      choices: { vi: ["Có, vì giới hạn bằng giá trị hàm", "Không, vì hàm chưa xác định tại 3", "Không, vì giới hạn hai phía khác nhau"], en: ["Yes, the limit equals the function value", "No, the function is undefined at 3", "No, the one-sided limits differ"] },
      vi: ["Cho $f(x)=(x^2-9)/(x-3)$ khi $x\\ne3$ và $f(3)=6$. Hàm có liên tục tại 3 không?", "Rút gọn biểu thức gần 3, tìm giới hạn rồi so với $f(3)$.", "Với $x\\ne3$, ta có $f(x)=x+3$. Giới hạn tại 3 bằng 6 và trùng với $f(3)$, nên hàm liên tục tại 3."],
      en: ["Let $f(x)=(x^2-9)/(x-3)$ for $x\\ne3$ and $f(3)=6$. Is the function continuous at 3?", "Simplify near 3, then compare the limit with $f(3)$.", "For $x\\ne3$, we have $f(x)=x+3$. The limit at 3 is 6 and equals $f(3)$, so the function is continuous there."],
    },
    "Hàm sơ cấp liên tục": {
      answer: 4,
      vi: ["Trong các số nguyên từ $-2$ đến 4, có bao nhiêu điểm mà $f(x)=\\ln(x+1)/(x-2)$ liên tục?", "Tìm điều kiện để logarit xác định và mẫu khác 0.", "Cần $x>-1$ và $x\\ne2$. Thương các hàm liên tục này liên tục tại các số $0,1,3,4$, tổng cộng 4 điểm."],
      en: ["At how many integers from $-2$ through 4 is $f(x)=\\ln(x+1)/(x-2)$ continuous?", "Check the domain of the logarithm and exclude any zero denominator.", "We need $x>-1$ and $x\\ne2$. The quotient of these continuous functions is continuous at $0,1,3,4$, giving 4 points."],
    },
    "Giá trị trung gian": {
      answer: 2,
      choices: { vi: ["$(0,1)$", "$(2,3)$", "$(1,2)$"], en: ["$(0,1)$", "$(2,3)$", "$(1,2)$"] },
      vi: ["Với $f(x)=x^3+x-5$, trên khoảng nào dấu của hai giá trị đầu mút bảo đảm có nghiệm của $f(x)=0$?", "Tính giá trị của đa thức tại các đầu mút và tìm cặp trái dấu.", "Ta có $f(0)=-5$, $f(1)=-3$, $f(2)=5$ và $f(3)=25$. Đa thức liên tục và đổi dấu từ 1 đến 2 nên có ít nhất một nghiệm trong $(1,2)$."],
      en: ["For $f(x)=x^3+x-5$, on which interval do the endpoint signs guarantee a root of $f(x)=0$?", "Evaluate the polynomial at the endpoints and look for opposite signs.", "We have $f(0)=-5$, $f(1)=-3$, $f(2)=5$, and $f(3)=25$. The polynomial is continuous and changes sign from 1 to 2, so it has at least one root in $(1,2)$."],
    },
    "Tìm tham số để liên tục": {
      answer: 4,
      vi: ["Cho $f(x)=x^2+5$ khi $x<2$ và $f(x)=mx+1$ khi $x\\ge2$. Tìm $m$ để đồ thị liền nét tại $x=2$.", "Cho giới hạn bên trái bằng giá trị của nhánh bên phải tại điểm nối.", "Giới hạn trái bằng $2^2+5=9$. Giới hạn phải và $f(2)$ cùng bằng $2m+1$. Giải $2m+1=9$ được $m=4$."],
      en: ["Let $f(x)=x^2+5$ for $x<2$ and $f(x)=mx+1$ for $x\\ge2$. Find $m$ so the graph is continuous at $x=2$.", "Set the left-hand limit equal to the value of the right branch at the join.", "The left-hand limit is $2^2+5=9$. The right-hand limit and $f(2)$ both equal $2m+1$. Solving $2m+1=9$ gives $m=4$."],
    },
  },
  "Định lí kẹp và giới hạn của biểu thức dao động": {
    "Định lí kẹp": {
      answer: 5,
      vi: ["Biết $5-2/n\\le u_n\\le 5+1/n$ với mọi $n\\ge1$. Tìm giới hạn của dãy.","Tìm giới hạn của hai biên.","Hai biên đều tiến tới 5 nên định lí kẹp cho giới hạn 5."],
      en: ["Given $5-2/n\\le u_n\\le 5+1/n$ for all $n\\ge1$, find the limit.","Take the limits of both bounds.","Both bounds approach 5, so the squeeze theorem gives 5."],
    },
    "Ước lượng độ lệch": {
      answer: 21,
      vi: ["Biết $|u_n-7|\\le4/n$. Từ chỉ số nào cận này bắt đầu bảo đảm sai số nhỏ hơn 0,2?","Dùng bất đẳng thức nghiêm ngặt.","Điều kiện $4/n<0.2$ cho $n>20$, nên chọn 21."],
      en: ["If $|u_n-7|\\le4/n$, when does this bound first guarantee an error below 0.2?","Use a strict inequality.","We need $4/n<0.2$, so $n>20$ and the first index is 21."],
    },
    "Dao động trong một dải hẹp": {
      answer: 0,
      vi: ["Tìm giới hạn của $x^2\\sin(5/x)$ khi $x$ tiến về 0.","Chặn trị tuyệt đối của sin.","Giá trị tuyệt đối không quá $x^2$ nên giới hạn là 0."],
      en: ["Find the limit of $x^2\\sin(5/x)$ as $x$ approaches zero.","Bound the absolute value of sine.","The magnitude is at most $x^2$, so the limit is 0."],
    },
    "Hai biên khác nhau": {
      answer: 4,
      vi: ["Với $u_n=2(-1)^n$, hiệu giữa giới hạn dãy con chẵn và giới hạn dãy con lẻ bằng bao nhiêu?","Thay chỉ số chẵn rồi chỉ số lẻ.","Hai dãy con có giá trị 2 và $-2$, hiệu là 4. Dãy gốc phân kì."],
      en: ["For $u_n=2(-1)^n$, subtract the odd subsequence limit from the even one.","Substitute even and odd indices.","The two values are 2 and $-2$, giving a difference of 4. The sequence diverges."],
    },
  },
};

export default bank;
