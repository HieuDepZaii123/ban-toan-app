import type { Applications } from "../types.ts";

const bank: Applications = {
  "Quy trình khảo sát một hàm số": {
    "Từ độ dốc đến chiều cong": {
      answer: 2,
      vi: ["Tìm hoành độ điểm uốn của $y=x^3-6x^2$.","Xét dấu đạo hàm cấp hai.","Ta có $y''=6x-12$ đổi dấu từ âm sang dương tại 2."],
      en: ["Find the inflection abscissa for $y=x^3-6x^2$.","Check the sign of the second derivative.","The sign of $y''=6x-12$ changes from negative to positive at 2."],
    },
    "Một nghiệm chưa đủ": {
      answer: 0,
      vi: ["Đồ thị $y=(x-1)^4$ có bao nhiêu điểm uốn?","Xét dấu hai bên điểm có đạo hàm cấp hai bằng không.","Ta có $y''=12(x-1)^2$ không đổi dấu, nên số điểm uốn bằng 0."],
      en: ["How many inflection points does $y=(x-1)^4$ have?","Check both sides of the zero of the second derivative.","Since $y''=12(x-1)^2$ never changes sign, the count is 0."],
    },
    "Bảy bước": {
      answer: 0,
      choices: { vi: ["Vẽ hai nhánh giảm, ngăn bởi tiệm cận đứng $x=1$", "Giữ đường liền và đánh dấu cực tiểu tại $x=1$", "Vẽ hai nhánh tăng ở hai phía của $x=1$"], en: ["Draw two decreasing branches separated by the vertical asymptote $x=1$", "Keep the curve continuous and mark a local minimum at $x=1$", "Draw two increasing branches on either side of $x=1$"] },
      vi: ["Khi khảo sát $y=(x+2)/(x-1)$, một bạn vẽ đường liền qua $x=1$ vì $y'<0$ tại mọi điểm xác định. Cần sửa thế nào?", "Xét mẫu số và giới hạn một phía trước khi nối các điểm.", "Viết $y=1+3/(x-1)$. Hai giới hạn tại 1 là $-\\infty$ và $+\\infty$. Vì $y'=-3/(x-1)^2<0$, mỗi nhánh đều đi xuống."],
      en: ["A student sketches $y=(x+2)/(x-1)$ continuously through $x=1$ because $y'<0$ wherever defined. How should the sketch be corrected?", "Check the denominator and one-sided limits before joining points.", "Write $y=1+3/(x-1)$. The one-sided limits at 1 are $-\\infty$ and $+\\infty$. Since $y'=-3/(x-1)^2<0$, each branch decreases."],
    },
    "Bảng biến thiên": {
      answer: 9,
      vi: ["Bảng biến thiên của hàm liên tục cho thấy hàm tăng từ 3 đến 8, giảm đến $-1$ rồi tăng đến 5. Giá trị cực đại và cực tiểu chênh nhau bao nhiêu?", "Tìm hai giá trị tại những chỗ mũi tên đổi chiều.", "Cực đại tại chỗ chuyển từ tăng sang giảm là 8. Cực tiểu tại chỗ chuyển từ giảm sang tăng là $-1$. Hiệu là $8-(-1)=9$."],
      en: ["A continuous function's variation table shows a rise from 3 to 8, a fall to $-1$ and a rise to 5. How far apart are the local maximum and minimum values?", "Find where the arrows change direction.", "The rise followed by a fall gives a local maximum of 8. The fall followed by a rise gives a local minimum of $-1$. The difference is $8-(-1)=9$."],
    },
    "Cực đại và cực tiểu": {
      answer: 17,
      vi: ["Độ cao đường mòn gần mốc $x=2$ là $h(x)=(x-2)^2+17$ mét. Tìm giá trị cực tiểu của độ cao trong vùng này.", "So sánh bình phương tại mốc với bình phương ở các vị trí lân cận.", "Vì $(x-2)^2\\ge0$ và chỉ bằng 0 tại $x=2$, mọi vị trí khác gần đó đều cao hơn. Giá trị cực tiểu là $h(2)=17$ m."],
      en: ["Near the marker $x=2$, a trail has elevation $h(x)=(x-2)^2+17$ metres. Find the local minimum elevation.", "Compare the squared term at the marker with its values nearby.", "Since $(x-2)^2\\ge0$ with equality only at $x=2$, all other points nearby are higher. The local minimum is $h(2)=17$ m."],
    },
    "Điểm uốn": {
      answer: 6,
      vi: ["Tìm tung độ điểm uốn của đường cong $y=x^3-6x^2+9x+4$.", "Tìm nơi đạo hàm cấp hai đổi dấu, rồi thay hoành độ đó vào hàm ban đầu.", "Ta có $y''=6x-12$, đổi dấu khi qua $x=2$. Tung độ điểm uốn là $8-24+18+4=6$."],
      en: ["Find the vertical coordinate of the inflection point of $y=x^3-6x^2+9x+4$.", "Find where the second derivative changes sign, then substitute that coordinate into the function.", "Here $y''=6x-12$ changes sign at $x=2$. The vertical coordinate is $8-24+18+4=6$."],
    },
  },
  "Hàm số bậc ba": {
    "Hàm bậc ba": {
      answer: 2,
      vi: ["Đường cong bậc ba $y=ax^3-3x^2+3x+1$ có hệ số góc tiếp tuyến bằng 15 tại $x=2$. Tìm $a$.", "Đạo hàm là một tam thức bậc hai. Thay $x=2$ sau khi lấy đạo hàm.", "Ta có $y'=3ax^2-6x+3$, nên $12a-12+3=15$. Suy ra $12a=24$ và $a=2$."],
      en: ["The cubic $y=ax^3-3x^2+3x+1$ has tangent slope 15 at $x=2$. Find $a$.", "The derivative is a quadratic. Substitute $x=2$ after differentiating.", "We have $y'=3ax^2-6x+3$, so $12a-12+3=15$. Hence $12a=24$ and $a=2$."],
    },
    "Số cực trị": {
      answer: 5,
      vi: ["Tìm số nguyên $m$ lớn nhất để $y=2x^3+6x^2+mx+1$ có hai điểm cực trị.", "Đạo hàm phải có hai nghiệm phân biệt. Dùng điều kiện $b^2-3ac>0$ của hàm bậc ba.", "Điều kiện là $6^2-3\\cdot2m>0$, tức $m<6$. Số nguyên lớn nhất thỏa mãn là 5."],
      en: ["Find the largest integer $m$ for which $y=2x^3+6x^2+mx+1$ has two local extrema.", "The derivative must have two distinct roots. Use the cubic criterion $b^2-3ac>0$.", "The condition is $6^2-3\\cdot2m>0$, giving $m<6$. The largest such integer is 5."],
    },
    "Giới hạn ở vô cực": {
      answer: 1,
      choices: { vi: ["Cả hai đầu đều hướng lên", "Đầu trái hướng lên, đầu phải hướng xuống", "Đầu trái hướng xuống, đầu phải hướng lên"], en: ["Both ends rise", "The left end rises and the right end falls", "The left end falls and the right end rises"] },
      vi: ["Khi thu nhỏ hình vẽ $y=-2x^3+50x^2-7$, hai đầu đồ thị về phía nào?", "Xét dấu của số hạng bậc cao nhất khi độ lớn của $x$ tăng vô hạn.", "Số hạng $-2x^3$ chi phối. Khi $x\\to-\\infty$, $y\\to+\\infty$. Khi $x\\to+\\infty$, $y\\to-\\infty$."],
      en: ["As you zoom out on $y=-2x^3+50x^2-7$, where do the two ends of the graph go?", "Check the sign of the leading term for large positive and negative inputs.", "The term $-2x^3$ dominates. As $x\\to-\\infty$, $y\\to+\\infty$. As $x\\to+\\infty$, $y\\to-\\infty$."],
    },
    "Tâm đối xứng": {
      answer: 5,
      vi: ["Điểm $A$ có hoành độ $-1$ trên đồ thị $y=x^3-6x^2+2x+3$. Tìm hoành độ của điểm đối xứng với $A$ qua tâm đối xứng của đồ thị.", "Hoành độ tâm là $-b/(3a)$ và cũng là trung bình hai hoành độ đối xứng.", "Tâm có hoành độ $6/3=2$. Gọi hoành độ cần tìm là $u$, ta có $(-1+u)/2=2$ nên $u=5$."],
      en: ["Point $A$ has horizontal coordinate $-1$ on the graph of $y=x^3-6x^2+2x+3$. Find the horizontal coordinate of its reflection through the graph's centre of symmetry.", "The centre's horizontal coordinate is $-b/(3a)$, the average of the two reflected coordinates.", "The centre has horizontal coordinate $6/3=2$. If the reflected coordinate is $u$, then $(-1+u)/2=2$, giving $u=5$."],
    },
    "Nhận dạng bốn kiểu đồ thị": {
      answer: 2,
      choices: { vi: ["Đồng biến trên toàn trục số", "Nghịch biến trên toàn trục số", "Đầu phải hướng xuống và có hai điểm cực trị"], en: ["Increasing everywhere", "Decreasing everywhere", "Right end falling with two local extrema"] },
      vi: ["Chọn mô tả đúng cho đồ thị $y=-x^3+12x+1$.", "Dựa vào hệ số bậc ba và xét dấu của đạo hàm ở hai phía của từng nghiệm.", "Hệ số bậc ba âm nên đầu phải hướng xuống. Đạo hàm $12-3x^2$ đổi dấu tại $-2$ và 2, tạo hai cực trị."],
      en: ["Which description fits the graph of $y=-x^3+12x+1$?", "Check the leading coefficient and the sign of the derivative on either side of each root.", "The negative leading coefficient makes the right end fall. The derivative $12-3x^2$ changes sign at $-2$ and 2, giving two local extrema."],
    },
  },
  "Hàm số bậc bốn trùng phương": {
    "Hàm trùng phương": {
      answer: -20,
      vi: ["Một cổng có biên dạng $h(x)=x^4-3x^2+8$. Dùng tính đối xứng của đồ thị để tính độ dốc $h'(-2)$ từ độ dốc bên phải.", "Hai tiếp tuyến ở hai vị trí đối xứng qua trục tung có hệ số góc đối nhau.", "Đạo hàm $h'(x)=4x^3-6x$ cho $h'(2)=32-12=20$. Vì $h$ chẵn nên $h'(-2)=-20$."],
      en: ["A gate has profile $h(x)=x^4-3x^2+8$. Use symmetry to find $h'(-2)$ from the slope on the right.", "Tangents at points mirrored across the vertical axis have opposite slopes.", "The derivative $h'(x)=4x^3-6x$ gives $h'(2)=32-12=20$. Since $h$ is even, $h'(-2)=-20$."],
    },
    "Số cực trị": {
      answer: 4,
      vi: ["Với $m$ nguyên từ 0 đến 5, có bao nhiêu giá trị $m$ để $y=-x^4+(m-1)x^2+3$ có ba điểm cực trị?", "Hai hệ số của $x^4$ và $x^2$ phải trái dấu.", "Vì hệ số của $x^4$ là $-1$, cần $m-1>0$. Có bốn giá trị phù hợp là 2, 3, 4 và 5."],
      en: ["For integer $m$ from 0 to 5, how many values of $m$ give $y=-x^4+(m-1)x^2+3$ three local extrema?", "The coefficients of $x^4$ and $x^2$ must have opposite signs.", "The coefficient of $x^4$ is $-1$, so we need $m-1>0$. The four possible values are 2, 3, 4 and 5."],
    },
    "Hình dạng đồ thị": {
      answer: 0,
      choices: { vi: ["Chữ M với hai đỉnh", "Chữ W với hai đáy", "Vòm úp với một đỉnh"], en: ["M shape with two peaks", "W shape with two valleys", "Inverted arch with one peak"] },
      vi: ["Một khuôn có mặt cắt $y=-2x^4+8x^2+1$. Hình nào mô tả đúng mặt cắt?", "Xét hướng hai đầu và số nghiệm phân biệt của đạo hàm.", "Hệ số bậc bốn âm nên hai đầu hướng xuống. Đạo hàm $-8x(x^2-2)$ đổi dấu ba lần, tạo hai đỉnh và một đáy ở giữa."],
      en: ["A mould has cross section $y=-2x^4+8x^2+1$. Which shape describes it?", "Check the end behaviour and the number of distinct roots of the derivative.", "The negative leading coefficient makes both ends fall. The derivative $-8x(x^2-2)$ changes sign three times, giving two peaks with a dip between them."],
    },
    "Giao với trục hoành": {
      answer: 3,
      vi: ["Đồ thị $y=x^4-9x^2$ có bao nhiêu điểm chung phân biệt với trục hoành, kể cả tiếp điểm?", "Đặt $t=x^2$ rồi đếm riêng số nghiệm $x$ cho mỗi giá trị $t$.", "Từ $t(t-9)=0$ có $t=0$ hoặc $t=9$. Suy ra $x=0$ hoặc $x=\\pm3$, tức có 3 điểm chung."],
      en: ["How many distinct points does $y=x^4-9x^2$ share with the horizontal axis, including points of tangency?", "Set $t=x^2$, then count the values of $x$ for each value of $t$.", "From $t(t-9)=0$ we get $t=0$ or $t=9$. Thus $x=0$ or $x=\\pm3$, giving 3 points."],
    },
  },
  "Hàm phân thức bậc nhất trên bậc nhất": {
    "Hàm phân thức": {
      answer: 15,
      vi: ["Tìm giá trị $b$ khiến $y=(6x+b)/(2x+5)$ là hàm hằng trên tập xác định của nó.", "Để thương không đổi, tử và mẫu phải tỉ lệ với cùng một hệ số.", "Hệ số của $x$ cho tỉ lệ $6/2=3$. Vì vậy $6x+b=3(2x+5)$, tức $b=15$. Khi đó $y=3$ với $x\\ne-5/2$."],
      en: ["Find the value of $b$ that makes $y=(6x+b)/(2x+5)$ constant on its domain.", "The numerator and denominator must be proportional for the quotient to stay constant.", "The ratio of the coefficients of $x$ is $6/2=3$. Hence $6x+b=3(2x+5)$, so $b=15$. Then $y=3$ for $x\\ne-5/2$."],
    },
    "Đạo hàm và chiều biến thiên": {
      answer: -3 / 4,
      vi: ["Chi phí trung bình mỗi sản phẩm là $C(x)=(3x+18)/(x+2)$ nghìn đồng khi quy mô sản xuất là $x>0$. Tính $C'(2)$, giữ nguyên dấu để biết chiều biến thiên.", "Với phân thức bậc nhất trên bậc nhất, tử của đạo hàm là $ad-bc$.", "Ta có $C'(x)=(3\\cdot2-18)/(x+2)^2=-12/(x+2)^2$. Tại $x=2$, đạo hàm là $-3/4$, nên chi phí trung bình đang giảm."],
      en: ["Average cost in thousands of VND is $C(x)=(3x+18)/(x+2)$ at production scale $x>0$. Find $C'(2)$, keeping the sign to show the direction of change.", "For a ratio of linear functions, the derivative has numerator $ad-bc$.", "We have $C'(x)=(3\\cdot2-18)/(x+2)^2=-12/(x+2)^2$. At $x=2$ the derivative is $-3/4$, so average cost is falling."],
    },
    "Tiệm cận": {
      answer: 7,
      vi: ["Hai tiệm cận của $y=(6x+1)/(2x-8)$ cắt nhau tại $(p,q)$. Tính $p+q$.", "Tìm nghiệm của mẫu để xác định tiệm cận đứng, rồi so sánh hai hệ số của $x$.", "Mẫu bằng 0 tại $x=4$ và tỉ số hai hệ số đầu là $6/2=3$. Hai tiệm cận là $x=4$ và $y=3$, nên $p+q=7$."],
      en: ["The asymptotes of $y=(6x+1)/(2x-8)$ meet at $(p,q)$. Find $p+q$.", "Set the denominator to zero for the vertical asymptote, then compare the leading coefficients.", "The denominator vanishes at $x=4$ and the leading coefficient ratio is $6/2=3$. The asymptotes are $x=4$ and $y=3$, so $p+q=7$."],
    },
  },
  "Tương giao và biện luận số nghiệm": {

    "Giao điểm của hai đồ thị": {
      answer: 5,
      vi: ["Hai đồ thị $y=(x+4)/(x-2)$ và $y=x$ cắt nhau tại hai điểm. Tính khoảng cách giữa hai hình chiếu của chúng trên trục hoành.", "Cho hai biểu thức của $y$ bằng nhau rồi lấy hiệu tuyệt đối của hai nghiệm hợp lệ.", "Với $x\\ne2$, ta có $x+4=x(x-2)$ hay $(x-4)(x+1)=0$. Hai hoành độ là 4 và $-1$, cách nhau $4-(-1)=5$."],
      en: ["The graphs of $y=(x+4)/(x-2)$ and $y=x$ meet at two points. Find the horizontal distance between them.", "Equate the expressions for $y$ and take the absolute difference of the valid roots.", "For $x\\ne2$, we get $x+4=x(x-2)$ or $(x-4)(x+1)=0$. The horizontal coordinates are 4 and $-1$, a distance of $4-(-1)=5$ apart."],
    },
    "Biện luận số nghiệm theo tham số": {
      answer: 5,
      vi: ["Một hàm bậc ba có giá trị cực đại 4 và giá trị cực tiểu $-2$. Có bao nhiêu số nguyên $m$ để $f(x)=m$ có ba nghiệm thực phân biệt?", "Hình dung một đường ngang di chuyển qua hai mức cực trị. Tại mỗi mức cực trị, hai giao điểm trùng nhau.", "Đường ngang cắt cả ba nhánh tại ba điểm khác nhau khi $-2<m<4$. Các số nguyên là $-1,0,1,2,3$, tổng cộng 5 số."],
      en: ["A cubic has local maximum value 4 and local minimum value $-2$. For how many integers $m$ does $f(x)=m$ have three distinct real roots?", "Slide a horizontal line past the two extrema. At either extreme level two intersections merge.", "The line meets all three branches at distinct points when $-2<m<4$. The integers are $-1,0,1,2,3$, giving 5 values."],
    },
    "Điều kiện tiếp xúc": {
      answer: -5,
      vi: ["Tìm $b$ để đường thẳng $y=6x+b$ tiếp xúc với parabol $y=x^2+4$.", "Tại tiếp điểm, hai đồ thị có cùng hệ số góc và cùng tung độ.", "Từ $2x=6$ được $x=3$. Tại đó $18+b=3^2+4=13$, suy ra $b=-5$."],
      en: ["Find $b$ so that the line $y=6x+b$ is tangent to the parabola $y=x^2+4$.", "At contact the graphs have equal slopes and equal heights.", "From $2x=6$ we get $x=3$. There $18+b=3^2+4=13$, so $b=-5$."],
    },
  },
  "Đọc bảng biến thiên và đồ thị": {
    "Từ bảng suy ra gì": {
      answer: 2,
      vi: ["Bảng biến thiên của mực nước liên tục trong ngày ghi $2\\nearrow7\\searrow3\\nearrow5$ mét. Mực nước bằng 6 m bao nhiêu lần nếu mỗi đoạn đều tăng hoặc giảm nghiêm ngặt?", "Xét xem 6 có nằm giữa hai giá trị ở mỗi đầu mũi tên hay không.", "Mực nước qua 6 m một lần khi tăng từ 2 lên 7 và một lần khi giảm từ 7 xuống 3. Đoạn cuối chỉ lên tới 5 m. Tổng cộng có 2 lần."],
      en: ["A continuous water level follows the pattern $2\\nearrow7\\searrow3\\nearrow5$ metres during a day. How many times does it equal 6 m if each segment is strictly increasing or decreasing?", "Check whether 6 lies between the values at the two ends of each arrow.", "The water crosses 6 m once on the rise from 2 to 7 and once on the fall from 7 to 3. The last rise only reaches 5 m. There are 2 crossings."],
    },
    "Cực trị khác giá trị lớn nhất": {
      answer: 16,
      vi: ["Trên $[0,5]$, hàm $f(x)=x^3-6x^2+9x+4$ đạt cực đại tại $x=1$. Giá trị lớn nhất trên đoạn vượt giá trị cực đại này bao nhiêu?", "Tìm các điểm dừng và nhớ so sánh cả hai đầu mút.", "Vì $f'=3(x-1)(x-3)$, xét $x=0,1,3,5$. Các giá trị tương ứng là 4, 8, 4, 24. Chênh lệch là $24-8=16$."],
      en: ["On $[0,5]$, the function $f(x)=x^3-6x^2+9x+4$ has a local maximum at $x=1$. By how much does its absolute maximum exceed that local maximum?", "Find the stationary points and remember to compare both endpoints.", "Since $f'=3(x-1)(x-3)$, check $x=0,1,3,5$. The values are 4, 8, 4, 24 respectively. The difference is $24-8=16$."],
    },
    "Nhận dạng đồ thị": {
      answer: 1,
      choices: { vi: ["$y=x^3+3x+2$", "$y=x^3-3x+2$", "$y=-x^3+3x-2$"], en: ["$y=x^3+3x+2$", "$y=x^3-3x+2$", "$y=-x^3+3x-2$"] },
      vi: ["Đồ thị hàm bậc ba có đầu phải hướng lên, có hai điểm cực trị và cắt trục tung tại $(0,2)$. Hàm nào phù hợp?", "Kiểm tra hệ số bậc ba, hệ số tự do rồi xét số lần đạo hàm đổi dấu.", "Hàm $x^3-3x+2$ có hệ số đầu dương và giá trị tại 0 bằng 2. Đạo hàm $3(x^2-1)$ đổi dấu tại $-1$ và 1 nên có hai cực trị."],
      en: ["A cubic rises at its right end, has two local extrema and crosses the vertical axis at $(0,2)$. Which function fits?", "Check the leading and constant coefficients, then count the sign changes of the derivative.", "The function $x^3-3x+2$ has positive leading coefficient and value 2 at zero. Its derivative $3(x^2-1)$ changes sign at $-1$ and 1, giving two local extrema."],
    },
    "Hàm chẵn và hàm lẻ": {
      answer: 11,
      vi: ["Hai tín hiệu $f$ chẵn và $g$ lẻ có $f(3)=7$ và $g(3)=-4$. Tính $f(-3)+g(-3)$.", "Đổi dấu đầu vào giữ nguyên giá trị hàm chẵn và đảo dấu giá trị hàm lẻ.", "Vì $f(-3)=7$ và $g(-3)=-g(3)=4$, tổng cần tìm là $7+4=11$."],
      en: ["An even signal $f$ and an odd signal $g$ satisfy $f(3)=7$ and $g(3)=-4$. Find $f(-3)+g(-3)$.", "Negating the input preserves an even function's value and reverses an odd function's sign.", "We have $f(-3)=7$ and $g(-3)=4$, so the sum is $7+4=11$."],
    },
  },
};

export default bank;
