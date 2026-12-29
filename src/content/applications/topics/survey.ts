import type { Applications } from "../types.ts";

const bank: Applications = {
  "Quy trình khảo sát một hàm số": {
    "Từ độ dốc đến chiều cong": [{
      answer: 2,
      vi: ["Tìm hoành độ điểm uốn của $y=x^3-6x^2$.","Xét dấu đạo hàm cấp hai.","Ta có $y''=6x-12$ đổi dấu từ âm sang dương tại 2."],
      en: ["Find the inflection abscissa for $y=x^3-6x^2$.","Check the sign of the second derivative.","The sign of $y''=6x-12$ changes from negative to positive at 2."],
    }, {
      answer: 4,
      vi: ["Mặt đường có độ dốc $h'(x)=x^2-8x+9$. Từ x = 0 đến x = 6, độ dốc giảm trong bao nhiêu đơn vị chiều dài theo trục x?", "Xét dấu của h″.", "h″ = 2x − 8 âm trước 4 nên độ dốc giảm trong 4 đơn vị."],
      en: ["A road has slope $h'(x)=x^2-8x+9$. From x = 0 to x = 6, over how many horizontal units is slope decreasing?", "Check the sign of h″.", "h″ = 2x − 8 is negative before 4, so the slope decreases over 4 units."],
    }],
    "Một nghiệm chưa đủ": [{
      answer: 0,
      vi: ["Đồ thị $y=(x-1)^4$ có bao nhiêu điểm uốn?","Xét dấu hai bên điểm có đạo hàm cấp hai bằng không.","Ta có $y''=12(x-1)^2$ không đổi dấu, nên số điểm uốn bằng 0."],
      en: ["How many inflection points does $y=(x-1)^4$ have?","Check both sides of the zero of the second derivative.","Since $y''=12(x-1)^2$ never changes sign, the count is 0."],
    }, {
      answer: 3,
      vi: ["Cánh tay máy có $s''(t)=(t-1)^2(2t-6)$. Đồ thị tọa độ đổi chiều cong ở giây thứ mấy?", "Kiểm tra dấu ở hai phía mỗi nghiệm.", "Thừa số bình phương không đổi dấu. Chỉ t = 3 làm s″ đổi dấu."],
      en: ["A robotic arm satisfies $s''(t)=(t-1)^2(2t-6)$. At what time in seconds does its position graph change concavity?", "Test signs around each root.", "The squared factor keeps its sign. Only t = 3 changes the sign of s″."],
    }],
    "Bảy bước": [{
      answer: 0,
      choices: { vi: ["Vẽ hai nhánh giảm, ngăn bởi tiệm cận đứng $x=1$", "Giữ đường liền và đánh dấu cực tiểu tại $x=1$", "Vẽ hai nhánh tăng ở hai phía của $x=1$"], en: ["Draw two decreasing branches separated by the vertical asymptote $x=1$", "Keep the curve continuous and mark a local minimum at $x=1$", "Draw two increasing branches on either side of $x=1$"] },
      vi: ["Khi khảo sát $y=(x+2)/(x-1)$, một bạn vẽ đường liền qua $x=1$ vì $y'<0$ tại mọi điểm xác định. Cần sửa thế nào?", "Xét mẫu số và giới hạn một phía trước khi nối các điểm.", "Viết $y=1+3/(x-1)$. Hai giới hạn tại 1 là $-\\infty$ và $+\\infty$. Vì $y'=-3/(x-1)^2<0$, mỗi nhánh đều đi xuống."],
      en: ["A student sketches $y=(x+2)/(x-1)$ continuously through $x=1$ because $y'<0$ wherever defined. How should the sketch be corrected?", "Check the denominator and one-sided limits before joining points.", "Write $y=1+3/(x-1)$. The one-sided limits at 1 are $-\\infty$ and $+\\infty$. Since $y'=-3/(x-1)^2<0$, each branch decreases."],
    }, {
      answer: 1,
      choices: { vi: ["Tiệm cận đứng x = 3", "Điểm (3, 0)", "Nhánh x < 3"], en: ["Vertical asymptote x = 3", "Point (3, 0)", "A branch for x < 3"] },
      vi: ["Khi khảo sát $y=\\sqrt{x-3}$, một bạn chỉ vẽ nhánh x > 3 vì đạo hàm không xác định tại 3. Cần bổ sung gì?", "Kiểm tra miền xác định của hàm gốc.", "Hàm nhận x = 3 và có giá trị 0 nên cần thêm điểm đầu (3, 0)."],
      en: ["A sketch of $y=\\sqrt{x-3}$ includes only x > 3 because the derivative is undefined at 3. What should be added?", "Check the original domain.", "The function accepts x = 3 and returns 0. Include the endpoint (3, 0)."],
    }],
    "Bảng biến thiên": [{
      answer: 9,
      vi: ["Bảng biến thiên của hàm liên tục cho thấy hàm tăng từ 3 đến 8, giảm đến $-1$ rồi tăng đến 5. Giá trị cực đại và cực tiểu chênh nhau bao nhiêu?", "Tìm hai giá trị tại những chỗ mũi tên đổi chiều.", "Cực đại tại chỗ chuyển từ tăng sang giảm là 8. Cực tiểu tại chỗ chuyển từ giảm sang tăng là $-1$. Hiệu là $8-(-1)=9$."],
      en: ["A continuous function's variation table shows a rise from 3 to 8, a fall to $-1$ and a rise to 5. How far apart are the local maximum and minimum values?", "Find where the arrows change direction.", "The rise followed by a fall gives a local maximum of 8. The fall followed by a rise gives a local minimum of $-1$. The difference is $8-(-1)=9$."],
    }, {
      answer: 17,
      vi: ["Thang máy đi từ tầng 2 lên 9, xuống 4 rồi lên 9. Từ bảng biến thiên độ cao, tính tổng số khoảng tầng đã đi.", "Cộng độ lớn các thay đổi.", "Tổng là (9 − 2) + (9 − 4) + (9 − 4) = 17."],
      en: ["An elevator rises from floor 2 to 9, descends to 4 and rises to 9. How many floor intervals does it travel in all?", "Add absolute changes.", "The total is (9 − 2) + (9 − 4) + (9 − 4) = 17."],
    }],
    "Cực đại và cực tiểu": [{
      answer: 17,
      vi: ["Độ cao đường mòn gần mốc $x=2$ là $h(x)=(x-2)^2+17$ mét. Tìm giá trị cực tiểu của độ cao trong vùng này.", "So sánh bình phương tại mốc với bình phương ở các vị trí lân cận.", "Vì $(x-2)^2\\ge0$ và chỉ bằng 0 tại $x=2$, mọi vị trí khác gần đó đều cao hơn. Giá trị cực tiểu là $h(2)=17$ m."],
      en: ["Near the marker $x=2$, a trail has elevation $h(x)=(x-2)^2+17$ metres. Find the local minimum elevation.", "Compare the squared term at the marker with its values nearby.", "Since $(x-2)^2\\ge0$ with equality only at $x=2$, all other points nearby are higher. The local minimum is $h(2)=17$ m."],
    }, {
      answer: 5,
      vi: ["Độ sáng đèn là $B(t)=20t-2t^2$ trong 10 giây đầu. Đèn sáng nhất ở giây thứ mấy?", "Tìm nơi B′ chuyển từ dương sang âm.", "B′ = 20 − 4t đổi từ dương sang âm tại t = 5."],
      en: ["Lamp brightness is $B(t)=20t-2t^2$ over the first 10 seconds. When in seconds is it brightest?", "Find where B′ switches from positive to negative.", "B′ = 20 − 4t changes from positive to negative at t = 5."],
    }],
    "Điểm uốn": [{
      answer: 6,
      vi: ["Tìm tung độ điểm uốn của đường cong $y=x^3-6x^2+9x+4$.", "Tìm nơi đạo hàm cấp hai đổi dấu, rồi thay hoành độ đó vào hàm ban đầu.", "Ta có $y''=6x-12$, đổi dấu khi qua $x=2$. Tung độ điểm uốn là $8-24+18+4=6$."],
      en: ["Find the vertical coordinate of the inflection point of $y=x^3-6x^2+9x+4$.", "Find where the second derivative changes sign, then substitute that coordinate into the function.", "Here $y''=6x-12$ changes sign at $x=2$. The vertical coordinate is $8-24+18+4=6$."],
    }, {
      answer: -3,
      vi: ["Tìm độ dốc tại điểm uốn của đường dẫn $y=x^3-3x^2+4$.", "Tìm điểm đổi dấu của y″ rồi tính y′.", "y″ = 6x − 6 đổi dấu tại 1. Khi đó y′ = 3 − 6 = −3."],
      en: ["Find the slope at the inflection point of the path $y=x^3-3x^2+4$.", "Locate the sign change of y″, then evaluate y′.", "y″ = 6x − 6 changes sign at 1. There y′ = 3 − 6 = −3."],
    }],
  },
  "Hàm số bậc ba": {
    "Hàm bậc ba": [{
      answer: 2,
      vi: ["Đường cong bậc ba $y=ax^3-3x^2+3x+1$ có hệ số góc tiếp tuyến bằng 15 tại $x=2$. Tìm $a$.", "Đạo hàm là một tam thức bậc hai. Thay $x=2$ sau khi lấy đạo hàm.", "Ta có $y'=3ax^2-6x+3$, nên $12a-12+3=15$. Suy ra $12a=24$ và $a=2$."],
      en: ["The cubic $y=ax^3-3x^2+3x+1$ has tangent slope 15 at $x=2$. Find $a$.", "The derivative is a quadratic. Substitute $x=2$ after differentiating.", "We have $y'=3ax^2-6x+3$, so $12a-12+3=15$. Hence $12a=24$ and $a=2$."],
    }, {
      answer: 9,
      vi: ["Đồ thị $y=-x^3+bx^2+2$ đổi chiều cong tại x = 3. Tìm b.", "Dùng đạo hàm cấp hai.", "y″(3) = −18 + 2b = 0 nên b = 9."],
      en: ["The graph $y=-x^3+bx^2+2$ changes concavity at x = 3. Find b.", "Use the second derivative.", "y″(3) = −18 + 2b = 0 gives b = 9."],
    }],
    "Số cực trị": [{
      answer: 5,
      vi: ["Tìm số nguyên $m$ lớn nhất để $y=2x^3+6x^2+mx+1$ có hai điểm cực trị.", "Đạo hàm phải có hai nghiệm phân biệt. Dùng điều kiện $b^2-3ac>0$ của hàm bậc ba.", "Điều kiện là $6^2-3\\cdot2m>0$, tức $m<6$. Số nguyên lớn nhất thỏa mãn là 5."],
      en: ["Find the largest integer $m$ for which $y=2x^3+6x^2+mx+1$ has two local extrema.", "The derivative must have two distinct roots. Use the cubic criterion $b^2-3ac>0$.", "The condition is $6^2-3\\cdot2m>0$, giving $m<6$. The largest such integer is 5."],
    }, {
      answer: 3,
      vi: ["Với m nguyên từ −2 đến 3, có bao nhiêu giá trị để $y=x^3-mx$ không có cực trị?", "Xét khi đạo hàm luôn không âm.", "$y'=3x^2-m$ không đổi dấu khi m ≤ 0. Có ba giá trị −2, −1, 0."],
      en: ["For integer m from −2 to 3, how many values make $y=x^3-mx$ have no local extrema?", "Check when the derivative stays nonnegative.", "$y'=3x^2-m$ keeps its sign for m ≤ 0. The three values are −2, −1, 0."],
    }],
    "Giới hạn ở vô cực": [{
      answer: 1,
      choices: { vi: ["Cả hai đầu đều hướng lên", "Đầu trái hướng lên, đầu phải hướng xuống", "Đầu trái hướng xuống, đầu phải hướng lên"], en: ["Both ends rise", "The left end rises and the right end falls", "The left end falls and the right end rises"] },
      vi: ["Khi thu nhỏ hình vẽ $y=-2x^3+50x^2-7$, hai đầu đồ thị về phía nào?", "Xét dấu của số hạng bậc cao nhất khi độ lớn của $x$ tăng vô hạn.", "Số hạng $-2x^3$ chi phối. Khi $x\\to-\\infty$, $y\\to+\\infty$. Khi $x\\to+\\infty$, $y\\to-\\infty$."],
      en: ["As you zoom out on $y=-2x^3+50x^2-7$, where do the two ends of the graph go?", "Check the sign of the leading term for large positive and negative inputs.", "The term $-2x^3$ dominates. As $x\\to-\\infty$, $y\\to+\\infty$. As $x\\to+\\infty$, $y\\to-\\infty$."],
    }, {
      answer: 5,
      vi: ["Hiệu suất được mô hình hóa bởi $R(x)=(15x^3+4)/(3x^3+2x)$. Khi x tăng vô hạn, R tiến tới số nào?", "Chia cả tử và mẫu cho lũy thừa cao nhất.", "Các số hạng bậc thấp biến mất sau phép chia, còn 15/3 = 5."],
      en: ["Efficiency follows $R(x)=(15x^3+4)/(3x^3+2x)$. What does R approach as x grows without bound?", "Divide both parts by the highest power.", "Lower terms vanish after division, leaving 15/3 = 5."],
    }],
    "Tâm đối xứng": [{
      answer: 5,
      vi: ["Điểm $A$ có hoành độ $-1$ trên đồ thị $y=x^3-6x^2+2x+3$. Tìm hoành độ của điểm đối xứng với $A$ qua tâm đối xứng của đồ thị.", "Hoành độ tâm là $-b/(3a)$ và cũng là trung bình hai hoành độ đối xứng.", "Tâm có hoành độ $6/3=2$. Gọi hoành độ cần tìm là $u$, ta có $(-1+u)/2=2$ nên $u=5$."],
      en: ["Point $A$ has horizontal coordinate $-1$ on the graph of $y=x^3-6x^2+2x+3$. Find the horizontal coordinate of its reflection through the graph's centre of symmetry.", "The centre's horizontal coordinate is $-b/(3a)$, the average of the two reflected coordinates.", "The centre has horizontal coordinate $6/3=2$. If the reflected coordinate is $u$, then $(-1+u)/2=2$, giving $u=5$."],
    }, {
      answer: 14,
      vi: ["Đồ thị bậc ba có tâm đối xứng (3, 8). Nếu f(1) = 2 thì f(5) bằng bao nhiêu?", "Tâm là trung điểm của hai điểm đối xứng.", "Hai hoành độ có trung bình 3 nên f(5) = 2 × 8 − 2 = 14."],
      en: ["A cubic graph is symmetric about (3, 8). If f(1) = 2, find f(5).", "The center bisects each pair of reflected points.", "The x-values average 3, so f(5) = 2 × 8 − 2 = 14."],
    }],
    "Nhận dạng bốn kiểu đồ thị": [{
      answer: 2,
      choices: { vi: ["Đồng biến trên toàn trục số", "Nghịch biến trên toàn trục số", "Đầu phải hướng xuống và có hai điểm cực trị"], en: ["Increasing everywhere", "Decreasing everywhere", "Right end falling with two local extrema"] },
      vi: ["Chọn mô tả đúng cho đồ thị $y=-x^3+12x+1$.", "Dựa vào hệ số bậc ba và xét dấu của đạo hàm ở hai phía của từng nghiệm.", "Hệ số bậc ba âm nên đầu phải hướng xuống. Đạo hàm $12-3x^2$ đổi dấu tại $-2$ và 2, tạo hai cực trị."],
      en: ["Which description fits the graph of $y=-x^3+12x+1$?", "Check the leading coefficient and the sign of the derivative on either side of each root.", "The negative leading coefficient makes the right end fall. The derivative $12-3x^2$ changes sign at $-2$ and 2, giving two local extrema."],
    }, {
      answer: 0,
      choices: { vi: ["$y=x^3$", "$y=x^3+x$", "$y=-x^3$"], en: ["$y=x^3$", "$y=x^3+x$", "$y=-x^3$"] },
      vi: ["Đồ thị bậc ba nào luôn đi lên và có tiếp tuyến ngang tại gốc tọa độ?", "Tìm đạo hàm không âm và bằng 0 tại gốc.", "$y=x^3$ có $y'=3x^2$ chỉ bằng 0 tại gốc và dương ở các điểm khác."],
      en: ["Which cubic rises throughout and has a horizontal tangent at the origin?", "Seek a nonnegative derivative vanishing at zero.", "$y=x^3$ has $y'=3x^2$, zero only at the origin and positive elsewhere."],
    }],
  },
  "Hàm số bậc bốn trùng phương": {
    "Hàm trùng phương": [{
      answer: -20,
      vi: ["Một cổng có biên dạng $h(x)=x^4-3x^2+8$. Dùng tính đối xứng của đồ thị để tính độ dốc $h'(-2)$ từ độ dốc bên phải.", "Hai tiếp tuyến ở hai vị trí đối xứng qua trục tung có hệ số góc đối nhau.", "Đạo hàm $h'(x)=4x^3-6x$ cho $h'(2)=32-12=20$. Vì $h$ chẵn nên $h'(-2)=-20$."],
      en: ["A gate has profile $h(x)=x^4-3x^2+8$. Use symmetry to find $h'(-2)$ from the slope on the right.", "Tangents at points mirrored across the vertical axis have opposite slopes.", "The derivative $h'(x)=4x^3-6x$ gives $h'(2)=32-12=20$. Since $h$ is even, $h'(-2)=-20$."],
    }, {
      answer: 13,
      vi: ["Mặt cắt khuôn là $h(x)=x^4-2x^2+5$. Hai mép tại x = ±2 có cùng độ cao nào tính theo cm?", "Hàm chỉ chứa lũy thừa chẵn.", "h(−2) = h(2) = 16 − 8 + 5 = 13 cm."],
      en: ["A mold has profile $h(x)=x^4-2x^2+5$ in cm. What common height in cm do the edges at x = ±2 have?", "Only even powers occur.", "h(−2) = h(2) = 16 − 8 + 5 = 13 cm."],
    }],
    "Số cực trị": [{
      answer: 4,
      vi: ["Với $m$ nguyên từ 0 đến 5, có bao nhiêu giá trị $m$ để $y=-x^4+(m-1)x^2+3$ có ba điểm cực trị?", "Hai hệ số của $x^4$ và $x^2$ phải trái dấu.", "Vì hệ số của $x^4$ là $-1$, cần $m-1>0$. Có bốn giá trị phù hợp là 2, 3, 4 và 5."],
      en: ["For integer $m$ from 0 to 5, how many values of $m$ give $y=-x^4+(m-1)x^2+3$ three local extrema?", "The coefficients of $x^4$ and $x^2$ must have opposite signs.", "The coefficient of $x^4$ is $-1$, so we need $m-1>0$. The four possible values are 2, 3, 4 and 5."],
    }, {
      answer: 6,
      vi: ["Mặt cắt $y=x^4-18x^2$ có hai đáy. Nếu x đo bằng mét, hai đáy cách nhau theo phương ngang bao nhiêu mét?", "Tìm hai nghiệm khác 0 của y′.", "$y'=4x(x^2-9)$ đổi từ âm sang dương tại ±3. Khoảng cách là 3 − (−3) = 6."],
      en: ["The profile $y=x^4-18x^2$ has two valleys. With x in meters, what is their horizontal separation in meters?", "Find the two nonzero roots of y′.", "$y'=4x(x^2-9)$ switches from negative to positive at ±3. Separation is 3 − (−3) = 6."],
    }],
    "Hình dạng đồ thị": [{
      answer: 0,
      choices: { vi: ["Chữ M với hai đỉnh", "Chữ W với hai đáy", "Vòm úp với một đỉnh"], en: ["M shape with two peaks", "W shape with two valleys", "Inverted arch with one peak"] },
      vi: ["Một khuôn có mặt cắt $y=-2x^4+8x^2+1$. Hình nào mô tả đúng mặt cắt?", "Xét hướng hai đầu và số nghiệm phân biệt của đạo hàm.", "Hệ số bậc bốn âm nên hai đầu hướng xuống. Đạo hàm $-8x(x^2-2)$ đổi dấu ba lần, tạo hai đỉnh và một đáy ở giữa."],
      en: ["A mould has cross section $y=-2x^4+8x^2+1$. Which shape describes it?", "Check the end behaviour and the number of distinct roots of the derivative.", "The negative leading coefficient makes both ends fall. The derivative $-8x(x^2-2)$ changes sign three times, giving two peaks with a dip between them."],
    }, {
      answer: 2,
      choices: { vi: ["Hai đáy", "Một đỉnh", "Một đáy"], en: ["Two valleys", "One peak", "One valley"] },
      vi: ["Đồ thị $y=x^4+4x^2+1$ có hình dạng nào?", "Xét dấu của đạo hàm ở hai bên gốc.", "$y'=4x(x^2+2)$ âm bên trái và dương bên phải nên có đúng một đáy."],
      en: ["What shape does $y=x^4+4x^2+1$ have?", "Check derivative signs on both sides of zero.", "$y'=4x(x^2+2)$ is negative on the left and positive on the right, giving just one valley."],
    }],
    "Giao với trục hoành": [{
      answer: 3,
      vi: ["Đồ thị $y=x^4-9x^2$ có bao nhiêu điểm chung phân biệt với trục hoành, kể cả tiếp điểm?", "Đặt $t=x^2$ rồi đếm riêng số nghiệm $x$ cho mỗi giá trị $t$.", "Từ $t(t-9)=0$ có $t=0$ hoặc $t=9$. Suy ra $x=0$ hoặc $x=\\pm3$, tức có 3 điểm chung."],
      en: ["How many distinct points does $y=x^4-9x^2$ share with the horizontal axis, including points of tangency?", "Set $t=x^2$, then count the values of $x$ for each value of $t$.", "From $t(t-9)=0$ we get $t=0$ or $t=9$. Thus $x=0$ or $x=\\pm3$, giving 3 points."],
    }, {
      answer: 4,
      vi: ["Vòm cổng có $h(x)=4+3x^2-x^4$ mét với x tính bằng mét. Hai chân vòm trên mặt đất h = 0 cách nhau bao nhiêu mét?", "Đặt $u=x^2$ và loại nghiệm âm của u.", "$(4-u)(u+1)=0$ cho u = 4. Hai chân ở ±2 nên rộng 4 m."],
      en: ["An arch has height $h(x)=4+3x^2-x^4$ meters, with x in meters. How far apart are its feet at h = 0?", "Set $u=x^2$ and reject negative u.", "$(4-u)(u+1)=0$ gives u = 4. The feet are at ±2, so width is 4 m."],
    }],
  },
  "Hàm phân thức bậc nhất trên bậc nhất": {
    "Hàm phân thức": [{
      answer: 15,
      vi: ["Tìm giá trị $b$ khiến $y=(6x+b)/(2x+5)$ là hàm hằng trên tập xác định của nó.", "Để thương không đổi, tử và mẫu phải tỉ lệ với cùng một hệ số.", "Hệ số của $x$ cho tỉ lệ $6/2=3$. Vì vậy $6x+b=3(2x+5)$, tức $b=15$. Khi đó $y=3$ với $x\\ne-5/2$."],
      en: ["Find the value of $b$ that makes $y=(6x+b)/(2x+5)$ constant on its domain.", "The numerator and denominator must be proportional for the quotient to stay constant.", "The ratio of the coefficients of $x$ is $6/2=3$. Hence $6x+b=3(2x+5)$, so $b=15$. Then $y=3$ for $x\\ne-5/2$."],
    }, {
      answer: 12,
      vi: ["Điểm đo (4, 3) thuộc đường hiệu chuẩn $y=(1.5x+b)/(x+2)$. Tìm b.", "Thay tọa độ vào phương trình.", "3 × 6 = 6 + b nên b = 12."],
      en: ["The calibration curve $y=(1.5x+b)/(x+2)$ contains (4, 3). Find b.", "Substitute the coordinates.", "3 × 6 = 6 + b, so b = 12."],
    }],
    "Đạo hàm và chiều biến thiên": [{
      answer: -3 / 4,
      vi: ["Chi phí trung bình mỗi sản phẩm là $C(x)=(3x+18)/(x+2)$ nghìn đồng khi quy mô sản xuất là $x>0$. Tính $C'(2)$, giữ nguyên dấu để biết chiều biến thiên.", "Với phân thức bậc nhất trên bậc nhất, tử của đạo hàm là $ad-bc$.", "Ta có $C'(x)=(3\\cdot2-18)/(x+2)^2=-12/(x+2)^2$. Tại $x=2$, đạo hàm là $-3/4$, nên chi phí trung bình đang giảm."],
      en: ["Average cost in thousands of VND is $C(x)=(3x+18)/(x+2)$ at production scale $x>0$. Find $C'(2)$, keeping the sign to show the direction of change.", "For a ratio of linear functions, the derivative has numerator $ad-bc$.", "We have $C'(x)=(3\\cdot2-18)/(x+2)^2=-12/(x+2)^2$. At $x=2$ the derivative is $-3/4$, so average cost is falling."],
    }, {
      answer: 0,
      choices: { vi: ["Luôn tăng", "Luôn giảm", "Tăng rồi giảm"], en: ["Always rises", "Always falls", "Rises then falls"] },
      vi: ["Với x > 0, hiệu suất $E(x)=8x/(x+5)$ thay đổi thế nào khi tăng x?", "Xét dấu tử của E′.", "$E'=40/(x+5)^2$ luôn dương nên hiệu suất tăng."],
      en: ["For x > 0, how does efficiency $E(x)=8x/(x+5)$ change as x increases?", "Check the numerator of E′.", "$E'=40/(x+5)^2$ is positive throughout, so efficiency rises."],
    }],
    "Tiệm cận": [{
      answer: 7,
      vi: ["Hai tiệm cận của $y=(6x+1)/(2x-8)$ cắt nhau tại $(p,q)$. Tính $p+q$.", "Tìm nghiệm của mẫu để xác định tiệm cận đứng, rồi so sánh hai hệ số của $x$.", "Mẫu bằng 0 tại $x=4$ và tỉ số hai hệ số đầu là $6/2=3$. Hai tiệm cận là $x=4$ và $y=3$, nên $p+q=7$."],
      en: ["The asymptotes of $y=(6x+1)/(2x-8)$ meet at $(p,q)$. Find $p+q$.", "Set the denominator to zero for the vertical asymptote, then compare the leading coefficients.", "The denominator vanishes at $x=4$ and the leading coefficient ratio is $6/2=3$. The asymptotes are $x=4$ and $y=3$, so $p+q=7$."],
    }, {
      answer: 18,
      vi: ["Đường đáp ứng $y=(ax+2)/(3x+1)$ có tiệm cận ngang y = 6. Tìm a.", "Dùng tỉ số hệ số bậc cao nhất.", "a/3 = 6 nên a = 18."],
      en: ["The response curve $y=(ax+2)/(3x+1)$ has horizontal asymptote y = 6. Find a.", "Use the leading coefficient ratio.", "a/3 = 6 gives a = 18."],
    }],
  },
  "Tương giao và biện luận số nghiệm": {

    "Giao điểm của hai đồ thị": [{
      answer: 5,
      vi: ["Hai đồ thị $y=(x+4)/(x-2)$ và $y=x$ cắt nhau tại hai điểm. Tính khoảng cách giữa hai hình chiếu của chúng trên trục hoành.", "Cho hai biểu thức của $y$ bằng nhau rồi lấy hiệu tuyệt đối của hai nghiệm hợp lệ.", "Với $x\\ne2$, ta có $x+4=x(x-2)$ hay $(x-4)(x+1)=0$. Hai hoành độ là 4 và $-1$, cách nhau $4-(-1)=5$."],
      en: ["The graphs of $y=(x+4)/(x-2)$ and $y=x$ meet at two points. Find the horizontal distance between them.", "Equate the expressions for $y$ and take the absolute difference of the valid roots.", "For $x\\ne2$, we get $x+4=x(x-2)$ or $(x-4)(x+1)=0$. The horizontal coordinates are 4 and $-1$, a distance of $4-(-1)=5$ apart."],
    }, {
      answer: 4,
      vi: ["Doanh thu $R(x)=24x/(x+2)$ và chi phí C(x) = 4x tính cùng đơn vị. Tìm sản lượng x dương để hòa vốn.", "Chia phương trình cho x dương.", "24/(x + 2) = 4 nên x + 2 = 6 và x = 4."],
      en: ["Revenue $R(x)=24x/(x+2)$ and cost C(x) = 4x use the same units. Find the positive break-even output x.", "Divide by positive x.", "24/(x + 2) = 4 gives x + 2 = 6 and x = 4."],
    }],
    "Biện luận số nghiệm theo tham số": [{
      answer: 5,
      vi: ["Một hàm bậc ba có giá trị cực đại 4 và giá trị cực tiểu $-2$. Có bao nhiêu số nguyên $m$ để $f(x)=m$ có ba nghiệm thực phân biệt?", "Hình dung một đường ngang di chuyển qua hai mức cực trị. Tại mỗi mức cực trị, hai giao điểm trùng nhau.", "Đường ngang cắt cả ba nhánh tại ba điểm khác nhau khi $-2<m<4$. Các số nguyên là $-1,0,1,2,3$, tổng cộng 5 số."],
      en: ["A cubic has local maximum value 4 and local minimum value $-2$. For how many integers $m$ does $f(x)=m$ have three distinct real roots?", "Slide a horizontal line past the two extrema. At either extreme level two intersections merge.", "The line meets all three branches at distinct points when $-2<m<4$. The integers are $-1,0,1,2,3$, giving 5 values."],
    }, {
      answer: 3,
      vi: ["Biểu đồ $y=(x^2-4)^2$ được cắt bởi đường y = 16. Có bao nhiêu giao điểm phân biệt?", "Xét cả hai dấu khi lấy căn.", "$x^2-4=\\pm4$ cho $x^2=8$ hoặc 0. Có ba giao điểm."],
      en: ["A horizontal line y = 16 meets $y=(x^2-4)^2$. How many distinct intersections are there?", "Consider both signs after taking roots.", "$x^2-4=\\pm4$ gives $x^2=8$ or 0. There are three intersections."],
    }],
    "Điều kiện tiếp xúc": [{
      answer: -5,
      vi: ["Tìm $b$ để đường thẳng $y=6x+b$ tiếp xúc với parabol $y=x^2+4$.", "Tại tiếp điểm, hai đồ thị có cùng hệ số góc và cùng tung độ.", "Từ $2x=6$ được $x=3$. Tại đó $18+b=3^2+4=13$, suy ra $b=-5$."],
      en: ["Find $b$ so that the line $y=6x+b$ is tangent to the parabola $y=x^2+4$.", "At contact the graphs have equal slopes and equal heights.", "From $2x=6$ we get $x=3$. There $18+b=3^2+4=13$, so $b=-5$."],
    }, {
      answer: 4,
      vi: ["Từ gốc tọa độ, một tia có hệ số góc dương tiếp xúc với $y=x^2+4$. Tìm hệ số góc.", "Phương trình giao điểm phải có nghiệm kép.", "$x^2-mx+4=0$ có biệt thức $m^2-16=0$. Chọn m = 4."],
      en: ["A ray from the origin with positive slope touches $y=x^2+4$. Find its slope.", "The intersection equation needs a double root.", "$x^2-mx+4=0$ has discriminant $m^2-16=0$. Choose m = 4."],
    }],
  },
  "Đọc bảng biến thiên và đồ thị": {
    "Từ bảng suy ra gì": [{
      answer: 2,
      vi: ["Bảng biến thiên của mực nước liên tục trong ngày ghi $2\\nearrow7\\searrow3\\nearrow5$ mét. Mực nước bằng 6 m bao nhiêu lần nếu mỗi đoạn đều tăng hoặc giảm nghiêm ngặt?", "Xét xem 6 có nằm giữa hai giá trị ở mỗi đầu mũi tên hay không.", "Mực nước qua 6 m một lần khi tăng từ 2 lên 7 và một lần khi giảm từ 7 xuống 3. Đoạn cuối chỉ lên tới 5 m. Tổng cộng có 2 lần."],
      en: ["A continuous water level follows the pattern $2\\nearrow7\\searrow3\\nearrow5$ metres during a day. How many times does it equal 6 m if each segment is strictly increasing or decreasing?", "Check whether 6 lies between the values at the two ends of each arrow.", "The water crosses 6 m once on the rise from 2 to 7 and once on the fall from 7 to 3. The last rise only reaches 5 m. There are 2 crossings."],
    }, {
      answer: 2,
      vi: ["Nhiệt độ liên tục lần lượt tăng từ 1 lên 8, giảm xuống 3 rồi tăng lên 6 °C. Nếu mỗi đoạn đơn điệu nghiêm ngặt, nhiệt độ bằng 3 °C mấy lần?", "Đếm điểm nối chỉ một lần.", "Có một lần trên đoạn tăng đầu và một lần tại đáy 3 °C, tổng là 2."],
      en: ["Temperature rises continuously from 1 to 8, falls to 3 and rises to 6 °C. Each stage is strictly monotone. How often does it equal 3 °C?", "Count the shared endpoint once.", "It occurs once during the first rise and once at the 3 °C trough, totaling 2."],
    }],
    "Cực trị khác giá trị lớn nhất": [{
      answer: 16,
      vi: ["Trên $[0,5]$, hàm $f(x)=x^3-6x^2+9x+4$ đạt cực đại tại $x=1$. Giá trị lớn nhất trên đoạn vượt giá trị cực đại này bao nhiêu?", "Tìm các điểm dừng và nhớ so sánh cả hai đầu mút.", "Vì $f'=3(x-1)(x-3)$, xét $x=0,1,3,5$. Các giá trị tương ứng là 4, 8, 4, 24. Chênh lệch là $24-8=16$."],
      en: ["On $[0,5]$, the function $f(x)=x^3-6x^2+9x+4$ has a local maximum at $x=1$. By how much does its absolute maximum exceed that local maximum?", "Find the stationary points and remember to compare both endpoints.", "Since $f'=3(x-1)(x-3)$, check $x=0,1,3,5$. The values are 4, 8, 4, 24 respectively. The difference is $24-8=16$."],
    }, {
      answer: 2,
      vi: ["Lượng hàng tăng từ 7 lên 12, giảm xuống 9 rồi tăng lên 13 tấn. Giá trị cực tiểu trong khoảng cao hơn mức thấp nhất cả kỳ bao nhiêu tấn?", "So sánh đáy bên trong với mức đầu kỳ.", "Đáy bên trong là 9, thấp nhất cả kỳ là 7. Chênh lệch 9 − 7 = 2 tấn."],
      en: ["Stock rises from 7 to 12, falls to 9 and rises to 13 tonnes. How many tonnes above the overall minimum is the interior local minimum?", "Compare the interior trough with the starting value.", "The interior low is 9 and the overall minimum is 7. The gap is 9 − 7 = 2 tonnes."],
    }],
    "Nhận dạng đồ thị": [{
      answer: 1,
      choices: { vi: ["$y=x^3+3x+2$", "$y=x^3-3x+2$", "$y=-x^3+3x-2$"], en: ["$y=x^3+3x+2$", "$y=x^3-3x+2$", "$y=-x^3+3x-2$"] },
      vi: ["Đồ thị hàm bậc ba có đầu phải hướng lên, có hai điểm cực trị và cắt trục tung tại $(0,2)$. Hàm nào phù hợp?", "Kiểm tra hệ số bậc ba, hệ số tự do rồi xét số lần đạo hàm đổi dấu.", "Hàm $x^3-3x+2$ có hệ số đầu dương và giá trị tại 0 bằng 2. Đạo hàm $3(x^2-1)$ đổi dấu tại $-1$ và 1 nên có hai cực trị."],
      en: ["A cubic rises at its right end, has two local extrema and crosses the vertical axis at $(0,2)$. Which function fits?", "Check the leading and constant coefficients, then count the sign changes of the derivative.", "The function $x^3-3x+2$ has positive leading coefficient and value 2 at zero. Its derivative $3(x^2-1)$ changes sign at $-1$ and 1, giving two local extrema."],
    }, {
      answer: 1,
      choices: { vi: ["$y=x^2-1$", "$y=(x^2-1)^2$", "$y=(x-1)^2$"], en: ["$y=x^2-1$", "$y=(x^2-1)^2$", "$y=(x-1)^2$"] },
      vi: ["Đồ thị nào đối xứng qua trục tung và chạm trục hoành tại cả −1 và 1?", "Tìm hai nghiệm kép đối nhau.", "$(x^2-1)^2$ là hàm chẵn, luôn không âm và có hai nghiệm kép ±1."],
      en: ["Which graph is symmetric about the y-axis and touches the x-axis at both −1 and 1?", "Look for opposite double roots.", "$(x^2-1)^2$ is even, nonnegative and has double roots at ±1."],
    }],
    "Hàm chẵn và hàm lẻ": [{
      answer: 11,
      vi: ["Hai tín hiệu $f$ chẵn và $g$ lẻ có $f(3)=7$ và $g(3)=-4$. Tính $f(-3)+g(-3)$.", "Đổi dấu đầu vào giữ nguyên giá trị hàm chẵn và đảo dấu giá trị hàm lẻ.", "Vì $f(-3)=7$ và $g(-3)=-g(3)=4$, tổng cần tìm là $7+4=11$."],
      en: ["An even signal $f$ and an odd signal $g$ satisfy $f(3)=7$ and $g(3)=-4$. Find $f(-3)+g(-3)$.", "Negating the input preserves an even function's value and reverses an odd function's sign.", "We have $f(-3)=7$ and $g(-3)=4$, so the sum is $7+4=11$."],
    }, {
      answer: 5,
      vi: ["Tín hiệu S là tổng của phần chẵn và phần lẻ. Biết S(2) = 16, S(−2) = 6. Phần lẻ tại 2 bằng bao nhiêu?", "Trừ hai giá trị để khử phần chẵn.", "Hiệu bằng hai lần phần lẻ nên cần (16 − 6)/2 = 5."],
      en: ["A signal S is the sum of even and odd parts. S(2) = 16 and S(−2) = 6. What is the odd part at 2?", "Subtract to cancel the even part.", "The difference is twice the odd part, giving (16 − 6)/2 = 5."],
    }],
  },
};

export default bank;
