import type { Applications } from "../types.ts";

const bank: Applications = {
  "Định nghĩa và hình dạng đồ thị": {
    "Hàm số bậc hai": {
      answer: 3,
      vi: ["Với $m$ bằng bao nhiêu thì $y=(4m-12)x^2+5x-1$ là hàm bậc nhất?", "Xét hệ số của $x^2$.", "Cần $4m-12=0$, tức $m=3$. Khi đó $y=5x-1$."],
      en: ["For which $m$ is $y=(4m-12)x^2+5x-1$ a straight line?", "Examine the coefficient of $x^2$.", "Set $4m-12=0$ to get $m=3$. This leaves $y=5x-1$."],
    },
    "Hướng của parabol": {
      answer: 1,
      choices: { vi: ["Mở xuống và rộng hơn", "Mở xuống và hẹp hơn", "Mở lên và hẹp hơn"], en: ["Opens downward and is wider", "Opens downward and is narrower", "Opens upward and is narrower"] },
      vi: ["So với vòm $y=-x^2+6$, vòm $y=-3x^2+6$ có hình dạng nào?", "Dùng dấu và độ lớn của hệ số bậc hai.", "Hệ số $-3$ âm nên vòm mở xuống. Vì $3>1$, vòm hẹp hơn ở cùng độ cao dưới đỉnh."],
      en: ["How does the arch $y=-3x^2+6$ compare with $y=-x^2+6$?", "Use the sign and magnitude of the leading coefficient.", "The negative coefficient makes it open downward. Since $3>1$, it is narrower at any given height below the vertex."],
    },
    "Trục đối xứng": {
      answer: 9,
      vi: ["Trên parabol $y=2x^2-20x+7$, hoành độ nào khác cho cùng tung độ với $x=1$?", "Hai hoành độ có trung bình cộng bằng hoành độ đỉnh.", "Trục đối xứng là $x=20/4=5$. Hoành độ cần tìm là $2\\cdot5-1=9$."],
      en: ["On $y=2x^2-20x+7$, what other $x$ gives the same height as $x=1$?", "The two coordinates average to the vertex's $x$ coordinate.", "The axis of symmetry is $x=20/4=5$. The other coordinate is $2\\cdot5-1=9$."],
    },
    "Giao với trục tung": {
      answer: 11,
      vi: ["Độ cao của bóng sau $t$ giây là $h(t)=-2(t-2)^2+19$ mét. Bóng được ném từ độ cao bao nhiêu mét?", "Thời điểm ném ứng với giao điểm của đồ thị với trục tung.", "Thay $t=0$ được $h(0)=-2\\cdot4+19=11$ m."],
      en: ["A ball's height after $t$ seconds is $h(t)=-2(t-2)^2+19$ metres. How many metres above the ground was it released?", "The release height is the vertical intercept.", "Substitute $t=0$ to get $h(0)=-2\\cdot4+19=11$ m."],
    },
  },
  "Đỉnh, giá trị lớn nhất và nhỏ nhất": {
    "Tọa độ đỉnh": {
      answer: 17,
      vi: ["Đỉnh của parabol $y=-3x^2+12x+5$ có tung độ bằng bao nhiêu?", "Tìm hoành độ đỉnh trước rồi thay vào hàm số.", "Hoành độ đỉnh là $-12/(-6)=2$. Tung độ là $-3\\cdot2^2+12\\cdot2+5=17$."],
      en: ["What is the $y$ coordinate of the vertex of $y=-3x^2+12x+5$?", "Find the vertex's $x$ coordinate first and substitute it into the function.", "The vertex has $x=-12/(-6)=2$, so $y=-3\\cdot2^2+12\\cdot2+5=17$."],
    },
    "Vì sao có công thức đỉnh": {
      answer: -13,
      vi: ["Khi hoàn thành bình phương $2x^2+12x+5=2(x+h)^2+k$, ta được $k$ bằng bao nhiêu?", "Đặt 2 ra ngoài hai hạng tử đầu rồi xét bình phương của $x+3$.", "Vì $x^2+6x=(x+3)^2-9$, biểu thức bằng $2(x+3)^2+5-18$. Do đó $k=-13$."],
      en: ["Complete the square in $2x^2+12x+5=2(x+h)^2+k$. What is $k$?", "Factor 2 out of the first two terms and examine the square of $x+3$.", "Since $x^2+6x=(x+3)^2-9$, the expression becomes $2(x+3)^2+5-18$. Thus $k=-13$."],
    },
    "Dạng đỉnh": {
      answer: 8,
      vi: ["Dịch đồ thị $y=-2x^2$ sang phải 4 đơn vị và lên 16 đơn vị. Tại $x=6$, tung độ mới là bao nhiêu?", "Viết hàm theo dạng đỉnh sau khi dịch.", "Đỉnh mới là $(4,16)$ nên $y=-2(x-4)^2+16$. Thay $x=6$ được $y=-8+16=8$."],
      en: ["Shift the graph of $y=-2x^2$ right 4 units and up 16 units. What is the new height at $x=6$?", "Write the shifted function in vertex form.", "The new vertex is $(4,16)$, so $y=-2(x-4)^2+16$. At $x=6$, this gives $y=-8+16=8$."],
    },
    "Giá trị lớn nhất và nhỏ nhất trên cả trục số": {
      answer: 4,
      vi: ["Sai số của một mô hình là $E(x)=x^2-10x+29$ với $x$ thực. Sai số nhỏ nhất bằng bao nhiêu?", "Viết sai số dưới dạng một bình phương cộng hằng số.", "Ta có $E(x)=(x-5)^2+4\\ge4$. Khi $x=5$, sai số đạt mức nhỏ nhất là 4."],
      en: ["A model has error $E(x)=x^2-10x+29$ for real $x$. What is the minimum error?", "Write the error as a square plus a constant.", "We have $E(x)=(x-5)^2+4\\ge4$. At $x=5$ the error reaches its minimum of 4."],
    },
    "Trên một đoạn cho trước": {
      answer: 7,
      vi: ["Nhiệt độ trong tủ là $T(t)=11-(t-7)^2$ °C với $2\\le t\\le5$. Nhiệt độ cao nhất trong khoảng này là bao nhiêu độ C?", "Kiểm tra xem thời điểm ứng với đỉnh có nằm trong khoảng theo dõi không.", "Đỉnh ứng với $t=7$, ngoài khoảng theo dõi. Nhiệt độ tăng trên đoạn đã cho nên lớn nhất tại $t=5$, bằng $11-4=7$ °C."],
      en: ["A cabinet's temperature is $T(t)=11-(t-7)^2$ °C for $2\\le t\\le5$. What is the highest temperature in degrees Celsius during that interval?", "Check whether the vertex falls within the observation period.", "The vertex at $t=7$ lies outside the interval. The temperature rises throughout the interval, reaching $11-4=7$ °C at $t=5$."],
    },
  },
  "Phương trình bậc hai và biệt thức": {
    "Công thức nghiệm": {
      answer: 5 / 2,
      vi: ["Tìm nghiệm lớn hơn của $2x^2-7x+5=0$ bằng công thức nghiệm.", "Tính biệt thức rồi chú ý dấu của mẫu khi chọn nghiệm.", "Ta có $\\Delta=49-40=9$. Vì $2a=4>0$, nghiệm lớn hơn là $(7+3)/4=5/2$."],
      en: ["Use the quadratic formula to find the larger root of $2x^2-7x+5=0$.", "Compute the discriminant and check the denominator's sign before choosing a root.", "The discriminant is $\\Delta=49-40=9$. Since $2a=4>0$, the larger root is $(7+3)/4=5/2$."],
    },
    "Số nghiệm theo biệt thức": {
      answer: 4,
      vi: ["Với giá trị nào của $k$ thì đồ thị $y=9x^2+12x+k$ có đúng một điểm chung với trục hoành?", "Một điểm chung tương ứng với một nghiệm kép.", "Cần $\\Delta=12^2-4\\cdot9k=0$, nên $k=144/36=4$."],
      en: ["For which value of $k$ does $y=9x^2+12x+k$ meet the horizontal axis at exactly one point?", "A single intersection corresponds to a repeated root.", "We need $\\Delta=12^2-4\\cdot9k=0$, so $k=144/36=4$."],
    },
    "Biệt thức thu gọn": {
      answer: 1 / 3,
      vi: ["Dùng biệt thức thu gọn để tìm nghiệm nhỏ hơn của $3x^2-10x+3=0$.", "Chia hệ số của $x$ cho 2 trước khi tính $\\Delta'$.", "Với $b'=-5$, ta có $\\Delta'=25-9=16$. Nghiệm nhỏ hơn là $(5-4)/3=1/3$."],
      en: ["Use the half-coefficient version of the quadratic formula to find the smaller root of $3x^2-10x+3=0$.", "Halve the coefficient of $x$ before computing $\\Delta'$.", "With $b'=-5$, we get $\\Delta'=25-9=16$. The smaller root is $(5-4)/3=1/3$."],
    },
    "Hệ thức Viète": {
      answer: 26,
      vi: ["Hai kích thước tính bằng mét của một mảnh đất chữ nhật là hai nghiệm của $3x^2-39x+120=0$. Chu vi mảnh đất bằng bao nhiêu mét?", "Chu vi bằng hai lần tổng hai nghiệm. Dùng hệ thức Viète.", "Theo Viète, tổng hai kích thước là $39/3=13$ m. Chu vi là $2\\cdot13=26$ m."],
      en: ["The side lengths of a rectangular plot in metres are the roots of $3x^2-39x+120=0$. What is its perimeter in metres?", "The perimeter is twice the sum of the roots. Use Vieta's formulas.", "By Vieta's formulas, the lengths sum to $39/3=13$ m. The perimeter is $2\\cdot13=26$ m."],
    },
    "Nhẩm nghiệm": {
      answer: 7 / 3,
      vi: ["Nhẩm nghiệm dương của $3x^2-4x-7=0$ mà không tính biệt thức.", "Thử $x=-1$ rồi dùng tích hai nghiệm.", "Vì $3+4-7=0$ nên $-1$ là một nghiệm. Tích hai nghiệm là $-7/3$ nên nghiệm dương là $7/3$."],
      en: ["Find the positive root of $3x^2-4x-7=0$ mentally, without computing the discriminant.", "Test $x=-1$ and use the product of the roots.", "Since $3+4-7=0$, one root is $-1$. The roots multiply to $-7/3$, so the positive root is $7/3$."],
    },
    "Biểu thức đối xứng của hai nghiệm": {
      answer: 32,
      vi: ["Cho $u,v$ là hai nghiệm của $x^2-6x+2=0$. Tính $u^2+v^2$ mà không tìm từng nghiệm.", "Khai triển $(u+v)^2$ rồi dùng Viète.", "Ta có $u+v=6$ và $uv=2$. Vậy $u^2+v^2=6^2-2\\cdot2=32$."],
      en: ["Let $u,v$ be the roots of $x^2-6x+2=0$. Find $u^2+v^2$ without solving for each root.", "Expand $(u+v)^2$ and apply Vieta's formulas.", "We have $u+v=6$ and $uv=2$. Thus $u^2+v^2=6^2-2\\cdot2=32$."],
    },
  },
  "Dấu của tam thức bậc hai": {
    "Định lí về dấu": {
      answer: 2,
      choices: { vi: ["$A(x)>B(x)$", "$A(x)=B(x)$", "$A(x)<B(x)$"], en: ["$A(x)>B(x)$", "$A(x)=B(x)$", "$A(x)<B(x)$"] },
      vi: ["Hai mô hình thỏa $A(x)-B(x)=-2x^2+4x-5$. Kết luận nào đúng với mọi $x$ thực?", "Xét biệt thức và hệ số bậc hai của hiệu.", "Vì $\\Delta=16-40=-24<0$ và hệ số bậc hai âm nên hiệu luôn âm, tức $A(x)<B(x)$."],
      en: ["Two models satisfy $A(x)-B(x)=-2x^2+4x-5$. Which statement holds for every real $x$?", "Check the discriminant and leading coefficient of the difference.", "Since $\\Delta=16-40=-24<0$ and the leading coefficient is negative, the difference is always negative. Thus $A(x)<B(x)$."],
    },
    "Trong trái, ngoài cùng": {
      answer: 6,
      vi: ["Tín hiệu $S(t)=-(t-2)(t-8)$ dương trong bao nhiêu giây nếu $t$ tính bằng giây?", "Xét dấu giữa hai nghiệm khi hệ số bậc hai âm.", "Hai nghiệm là 2 và 8. Tín hiệu dương khi $2<t<8$ nên kéo dài $8-2=6$ giây."],
      en: ["For how many seconds is the signal $S(t)=-(t-2)(t-8)$ positive if $t$ is measured in seconds?", "Check the sign between the roots when the leading coefficient is negative.", "The roots are 2 and 8. The signal is positive for $2<t<8$, a duration of $8-2=6$ seconds."],
    },
    "Giải bất phương trình bậc hai": {
      answer: 8,
      vi: ["Có bao nhiêu số nguyên $x$ thỏa $x^2-3x-10\\le0$?", "Phân tích thành nhân tử và chú ý hai đầu mút.", "Ta có $(x+2)(x-5)\\le0$ khi $-2\\le x\\le5$. Có $5-(-2)+1=8$ số nguyên."],
      en: ["How many integers $x$ satisfy $x^2-3x-10\\le0$?", "Factor the quadratic and pay attention to both endpoints.", "We have $(x+2)(x-5)\\le0$ for $-2\\le x\\le5$. This gives $5-(-2)+1=8$ integers."],
    },
    "Luôn dương, luôn không âm": {
      answer: 17,
      vi: ["Tìm số nguyên $m$ nhỏ nhất để $x^2-8x+m>0$ với mọi $x$ thực.", "Đồ thị phải nằm hoàn toàn phía trên trục hoành.", "Hệ số bậc hai dương nên cần $\\Delta=64-4m<0$. Suy ra $m>16$, số nguyên nhỏ nhất là 17."],
      en: ["Find the smallest integer $m$ for which $x^2-8x+m>0$ for every real $x$.", "The graph must lie entirely above the horizontal axis.", "The leading coefficient is positive, so we need $\\Delta=64-4m<0$. Thus $m>16$, and the smallest integer is 17."],
    },
  },
  "Parabol và đường thẳng, so sánh nghiệm với một số": {
    "Giao điểm với đường thẳng": {
      answer: 12,
      vi: ["Parabol $y=x^2-x$ cắt đường thẳng $y=2x+4$ tại hai điểm. Tìm tung độ của điểm bên phải.", "Cho hai biểu thức của $y$ bằng nhau rồi chọn hoành độ lớn hơn.", "Ta được $x^2-3x-4=(x-4)(x+1)=0$. Điểm bên phải có $x=4$, nên $y=2\\cdot4+4=12$."],
      en: ["The parabola $y=x^2-x$ meets the line $y=2x+4$ at two points. Find the height of the rightmost point.", "Equate the two expressions for $y$ and select the larger $x$.", "We get $x^2-3x-4=(x-4)(x+1)=0$. The rightmost point has $x=4$, so $y=2\\cdot4+4=12$."],
    },
    "Hai nghiệm ở hai phía của một số": {
      answer: 11,
      vi: ["Số nguyên $m$ lớn nhất nào khiến hai nghiệm của $x^2-8x+m=0$ nằm ở hai phía của 2?", "Xét dấu của tam thức tại $x=2$ so với dấu của hệ số bậc hai.", "Parabol mở lên nên cần $f(2)=4-16+m<0$, tức $m<12$. Số nguyên lớn nhất là 11."],
      en: ["What is the largest integer $m$ for which the roots of $x^2-8x+m=0$ lie on opposite sides of 2?", "Compare the sign at $x=2$ with that of the leading coefficient.", "The parabola opens upward, so we need $f(2)=4-16+m<0$. This gives $m<12$ and the largest integer is 11."],
    },
    "Hai nghiệm cùng phía của một số": {
      answer: 22,
      vi: ["Tìm số nguyên $m$ nhỏ nhất để $x^2-10x+m=0$ có hai nghiệm phân biệt đều lớn hơn 3.", "Xét biệt thức, vị trí trục đối xứng và dấu tại $x=3$.", "Trục $x=5$ ở bên phải 3. Cần $\\Delta=100-4m>0$ và $f(3)=m-21>0$. Vậy $21<m<25$, số nguyên nhỏ nhất là 22."],
      en: ["Find the smallest integer $m$ for which $x^2-10x+m=0$ has two distinct roots both greater than 3.", "Check the discriminant, the axis of symmetry and the sign at $x=3$.", "The axis $x=5$ lies to the right of 3. We need $\\Delta=100-4m>0$ and $f(3)=m-21>0$. Hence $21<m<25$, and the smallest integer is 22."],
    },
  },
  "Ứng dụng và những lỗi hay gặp": {
    "Bài tối ưu": {
      answer: 200,
      vi: ["Dùng 40 m rào để quây ba cạnh của một vườn chữ nhật sát tường. Tường thay cho cạnh thứ tư. Diện tích lớn nhất là bao nhiêu mét vuông?", "Gọi chiều dài mỗi cạnh vuông góc với tường là $x$ rồi tính cạnh còn lại theo $x$.", "Diện tích là $x(40-2x)=200-2(x-10)^2$ với $0<x<20$. Khi $x=10$, diện tích lớn nhất là 200 m²."],
      en: ["A gardener has 40 m of fencing for three sides of a rectangle. A wall forms the fourth side. What is the maximum area in square metres?", "Let $x$ be the length of each side perpendicular to the wall and express the remaining side in terms of $x$.", "The area is $x(40-2x)=200-2(x-10)^2$ for $0<x<20$. It reaches 200 m² at $x=10$."],
    },
  },
  "Đa thức và hằng đẳng thức đáng nhớ": {
    "Đa thức một biến": {
      answer: 7,
      vi: ["Tìm $m$ để $(2x+m)(x+2)$ và $2x^2+11x+14$ là hai đa thức bằng nhau.", "Khai triển tích rồi so sánh hệ số của $x$.", "Ta được $2x^2+(m+4)x+2m$. Vì $m+4=11$ nên $m=7$, khi đó $2m=14$ cũng đúng."],
      en: ["Find $m$ so that $(2x+m)(x+2)$ and $2x^2+11x+14$ are identical polynomials.", "Expand the product and compare coefficients of $x$.", "The product is $2x^2+(m+4)x+2m$. Since $m+4=11$, we get $m=7$, which also gives $2m=14$."],
    },
    "Bậc và nghiệm": {
      answer: -14,
      vi: ["Đa thức $P(x)=x^3+3x+k$ có nghiệm $x=2$. Tìm $k$.", "Giá trị đa thức tại một nghiệm bằng bao nhiêu?", "Ta cần $P(2)=8+6+k=0$, nên $k=-14$."],
      en: ["The polynomial $P(x)=x^3+3x+k$ has a root at $x=2$. Find $k$.", "What value does a polynomial take at a root?", "We need $P(2)=8+6+k=0$, so $k=-14$."],
    },
    "Bình phương và hiệu hai bình phương": {
      answer: 160,
      vi: ["Một khung ảnh vuông có cạnh ngoài 22 cm và ô trống hình vuông cạnh 18 cm. Diện tích phần khung là bao nhiêu cm²?", "Dùng hiệu hai bình phương để trừ hai diện tích.", "Diện tích khung là $22^2-18^2=(22-18)(22+18)=160$ cm²."],
      en: ["A square picture frame has an outer side of 22 cm and a square opening of side 18 cm. What is the area of the frame in cm²?", "Use the difference of squares to subtract the areas.", "The frame covers $22^2-18^2=(22-18)(22+18)=160$ cm²."],
    },
    "Lập phương, tổng và hiệu hai lập phương": {
      answer: 331,
      vi: ["Tăng cạnh một khối lập phương từ 10 cm lên 11 cm. Thể tích tăng bao nhiêu cm³?", "Phân tích hiệu hai lập phương để tận dụng việc hai cạnh hơn kém nhau 1 cm.", "Thể tích tăng $11^3-10^3=(11-10)(121+110+100)=331$ cm³."],
      en: ["A cube's edge grows from 10 cm to 11 cm. How many cubic centimetres of volume are added?", "Factor the difference of cubes to use the 1 cm difference in edge lengths.", "The increase is $11^3-10^3=(11-10)(121+110+100)=331$ cm³."],
    },
    "Phân tích thành nhân tử": {
      answer: 6,
      vi: ["Phân tích thành nhân tử để tìm nghiệm dương của $2x^3-72x=0$.", "Đặt nhân tử chung ra ngoài rồi tìm hiệu hai bình phương.", "Ta có $2x(x^2-36)=2x(x-6)(x+6)=0$. Các nghiệm là $0,6,-6$ nên nghiệm dương là 6."],
      en: ["Factor $2x^3-72x=0$ to find its positive root.", "Take out the common factor and look for a difference of squares.", "We get $2x(x^2-36)=2x(x-6)(x+6)=0$. The roots are $0,6,-6$, so the positive root is 6."],
    },
    "Lỗi hay gặp": {
      answer: 48,
      vi: ["Mai tính diện tích hình vuông cạnh $8+3$ cm bằng $8^2+3^2$ cm². Mai tính thiếu bao nhiêu cm²?", "So sánh khai triển của $(a+b)^2$ với $a^2+b^2$.", "Mai bỏ sót hạng tử $2ab$. Phần diện tích thiếu là $2\\cdot8\\cdot3=48$ cm²."],
      en: ["Mai uses $8^2+3^2$ cm² for the area of a square of side $8+3$ cm. By how many cm² does she underestimate the area?", "Compare the expansion of $(a+b)^2$ with $a^2+b^2$.", "Mai left out the term $2ab$. The missing area is $2\\cdot8\\cdot3=48$ cm²."],
    },
    "Tính nhanh bằng hằng đẳng thức": {
      answer: 39951,
      vi: ["Tính nhẩm $193\\cdot207$ bằng một hằng đẳng thức.", "Hai thừa số cách đều số tròn trăm nào?", "Ta có $(200-7)(200+7)=200^2-7^2=40000-49=39951$."],
      en: ["Use an algebraic identity to calculate $193\\cdot207$ mentally.", "Which multiple of 100 lies halfway between the factors?", "We have $(200-7)(200+7)=200^2-7^2=40000-49=39951$."],
    },
  },
};

export default bank;
