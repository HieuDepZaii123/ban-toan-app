import type { Applications } from "../types.ts";

const bank: Applications = {
  "Khái niệm và ý nghĩa của đạo hàm": {
    "Đạo hàm tại một điểm": {
      answer: 13,
      vi: ["Điện tích $Q(t)=2t^2+t$ tính bằng coulomb, với $t$ tính bằng giây. Dùng định nghĩa đạo hàm để tính tốc độ biến thiên điện tích lúc $t=3$ theo C/s.", "Khai triển $Q(3+h)-Q(3)$ rồi chia cho $h$ trước khi lấy giới hạn.", "Ta có $Q(3+h)-Q(3)=13h+2h^2$. Khi $h\\to0$, thương $13+2h$ tiến đến 13 C/s."],
      en: ["A charge of $Q(t)=2t^2+t$ coulombs varies with time $t$ in seconds. Use the definition of the derivative to find its rate of change at $t=3$ in C/s.", "Expand $Q(3+h)-Q(3)$ and divide by $h$ before taking the limit.", "The difference is $13h+2h^2$. As $h\\to0$, the quotient $13+2h$ approaches 13 C/s."],
    },
    "Ý nghĩa hình học": {
      answer: -3 / 4,
      vi: ["Tiếp tuyến của đường cong $y=f(x)$ tại $x=5$ đi qua $(1,8)$ và $(9,2)$. Tính $f'(5)$.", "Đạo hàm tại tiếp điểm bằng hệ số góc của đường thẳng qua hai điểm đã cho.", "Khi $x$ tăng 8 thì tung độ trên tiếp tuyến giảm 6. Do đó $f'(5)=(2-8)/(9-1)=-3/4$."],
      en: ["The tangent to $y=f(x)$ at $x=5$ passes through $(1,8)$ and $(9,2)$. Find $f'(5)$.", "The derivative is the slope of the line through the two given points.", "As $x$ increases by 8, the tangent drops by 6. Thus $f'(5)=(2-8)/(9-1)=-3/4$."],
    },
    "Ý nghĩa vật lí": {
      answer: 16,
      vi: ["Một xe chạy thẳng có tọa độ $s(t)=t^3-4t^2+12t$ mét sau $t$ giây. Tính gia tốc lúc $t=4$ theo m/s².", "Lấy đạo hàm của tọa độ để tìm vận tốc, rồi lấy đạo hàm lần nữa.", "Vận tốc là $v(t)=3t^2-8t+12$, nên $a(t)=6t-8$. Lúc 4 giây, gia tốc là $24-8=16$ m/s²."],
      en: ["A cart moves along a line with position $s(t)=t^3-4t^2+12t$ metres after $t$ seconds. Find its acceleration at $t=4$ in m/s².", "Differentiate position to get velocity, then differentiate once more.", "Velocity is $v(t)=3t^2-8t+12$, so $a(t)=6t-8$. At 4 seconds the acceleration is $24-8=16$ m/s²."],
    },
    "Có đạo hàm thì liên tục": {
      answer: 4,
      vi: ["Một đường ray có độ cao $x^2+8$ khi $x<2$ và $4x+c$ khi $x\\ge2$. Tìm $c$ để hàm độ cao có đạo hàm tại chỗ nối.", "Hai nhánh phải nối liền ở $x=2$. Sau đó kiểm tra độ dốc hai bên.", "Tính liên tục đòi hỏi $4+8=8+c$, nên $c=4$. Hai đạo hàm một phía đều bằng 4, vì vậy đường ray thỏa yêu cầu."],
      en: ["A track has height $x^2+8$ for $x<2$ and $4x+c$ for $x\\ge2$. Find $c$ so the height is differentiable at the join.", "The branches must meet at $x=2$. Then compare the slopes on both sides.", "Continuity requires $4+8=8+c$, so $c=4$. Both one-sided derivatives equal 4, so this value works."],
    },
  },
  "Bảng đạo hàm": {
    "Đạo hàm của hàm ngược": {
      answer: 0.25,
      vi: ["Với $f(x)=4x-3$, tìm $(f^{-1})'(5)$.","Đạo hàm của hàm gốc là hằng số.","Hàm tăng trên toàn trục và có đạo hàm 4, nên đạo hàm hàm ngược là $1/4$."],
      en: ["For $f(x)=4x-3$, find $(f^{-1})'(5)$.","The original derivative is constant.","The function increases everywhere with slope 4, so the inverse slope is $1/4$."],
    },
    "Tìm điểm gốc trước khi lấy nghịch đảo": {
      answer: 0.1,
      vi: ["Cho $f(x)=x^2$ trên $(0,+\\infty)$. Tính $(f^{-1})'(25)$.","Tìm số dương có bình phương bằng 25.","Vì $f(5)=25$ và $f'(5)=10$, đáp số là $1/10$."],
      en: ["Let $f(x)=x^2$ on $(0,+\\infty)$. Find $(f^{-1})'(25)$.","Find the positive square root of 25.","Since $f(5)=25$ and $f'(5)=10$, the answer is $1/10$."],
    },
    "Hàm đa thức và căn": {
      answer: 35 / 4,
      vi: ["Một cảm biến cho tín hiệu $S(x)=x^2+3\\sqrt{x}+7$. Tính độ nhạy $S'(4)$.", "Dùng quy tắc lũy thừa cho $x^2$ và viết đạo hàm của căn bậc hai dưới dạng phân số.", "Ta có $S'(x)=2x+3/(2\\sqrt{x})$, nên $S'(4)=8+3/4=35/4$."],
      en: ["A sensor produces a signal $S(x)=x^2+3\\sqrt{x}+7$. Find its sensitivity $S'(4)$.", "Use the power rule on $x^2$ and write the derivative of the square root as a fraction.", "We get $S'(x)=2x+3/(2\\sqrt{x})$, so $S'(4)=8+3/4=35/4$."],
    },
    "Hàm lượng giác": {
      answer: -5,
      vi: ["Độ cao của một điểm trên bánh xe là $h(\\theta)=10+3\\sin\\theta+5\\cos\\theta$ cm. Tính $h'(\\pi/2)$ theo cm/radian.", "Chú ý dấu của đạo hàm hàm cosin.", "Ta có $h'(\\theta)=3\\cos\\theta-5\\sin\\theta$. Tại $\\pi/2$, kết quả là $3\\cdot0-5\\cdot1=-5$ cm/radian."],
      en: ["A point on a wheel has height $h(\\theta)=10+3\\sin\\theta+5\\cos\\theta$ cm. Find $h'(\\pi/2)$ in cm per radian.", "Watch the sign when differentiating cosine.", "We have $h'(\\theta)=3\\cos\\theta-5\\sin\\theta$. At $\\pi/2$ this gives $3\\cdot0-5\\cdot1=-5$ cm per radian."],
    },
    "Hàm mũ và logarit": {
      answer: 9 / 2,
      vi: ["Một mô hình có đầu ra $R(x)=\\frac{2^x}{\\ln 2}+\\ln x$ với $x>0$. Tính tốc độ thay đổi $R'(2)$.", "Đạo hàm của $2^x$ có một thừa số trùng với mẫu của số hạng đầu.", "Vì $(2^x)'=2^x\\ln 2$ nên $R'(x)=2^x+1/x$. Suy ra $R'(2)=4+1/2=9/2$."],
      en: ["A model outputs $R(x)=\\frac{2^x}{\\ln 2}+\\ln x$ for $x>0$. Find the rate of change $R'(2)$.", "Differentiating $2^x$ produces a factor that cancels the first denominator.", "Since $(2^x)'=2^x\\ln 2$, we get $R'(x)=2^x+1/x$. Hence $R'(2)=4+1/2=9/2$."],
    },
  },
  "Quy tắc tính đạo hàm": {
    "Tổng và hằng số nhân": {
      answer: 15,
      vi: ["Chi phí sản xuất $x$ tấn hàng là $C(x)=2x^3-8x^2+9x+40$ triệu đồng. Tính chi phí biên $C'(3)$ theo triệu đồng mỗi tấn.", "Giữ nguyên hệ số khi lấy đạo hàm từng hạng tử. Chi phí cố định có đạo hàm bằng 0.", "Ta có $C'(x)=6x^2-16x+9$, nên $C'(3)=54-48+9=15$ triệu đồng mỗi tấn."],
      en: ["Producing $x$ tonnes of goods costs $C(x)=2x^3-8x^2+9x+40$ million VND. Find the marginal cost $C'(3)$ in million VND per tonne.", "Keep each coefficient when differentiating its term. Fixed costs have zero derivative.", "We get $C'(x)=6x^2-16x+9$, so $C'(3)=54-48+9=15$ million VND per tonne."],
    },
    "Tích": {
      answer: 30,
      vi: ["Hai cạnh của một hình chữ nhật dài $2t+1$ và $t^2+1$ cm sau $t$ giây. Diện tích tăng bao nhiêu cm²/s tại $t=2$?", "Diện tích là tích hai độ dài đang thay đổi. Áp dụng quy tắc đạo hàm của tích.", "Với $A=(2t+1)(t^2+1)$, ta có $A'=2(t^2+1)+(2t+1)2t$. Tại $t=2$, tốc độ tăng là $10+20=30$ cm²/s."],
      en: ["A rectangle has side lengths $2t+1$ and $t^2+1$ cm after $t$ seconds. How fast is its area growing at $t=2$ in cm²/s?", "The area is the product of two changing lengths. Use the product rule.", "For $A=(2t+1)(t^2+1)$, we get $A'=2(t^2+1)+(2t+1)2t$. At $t=2$ the rate is $10+20=30$ cm²/s."],
    },
    "Thương": {
      answer: 5 / 18,
      vi: ["Sau $t$ phút, bể chứa $4t+6$ gam muối trong $t+4$ lít dung dịch. Tính tốc độ thay đổi nồng độ theo g/L mỗi phút tại $t=2$.", "Viết nồng độ dưới dạng khối lượng chia cho thể tích. Cả hai đều phụ thuộc vào thời gian.", "Với $C=(4t+6)/(t+4)$, ta có $C'=[4(t+4)-(4t+6)]/(t+4)^2$. Do đó $C'(2)=10/36=5/18$ g/L mỗi phút."],
      en: ["After $t$ minutes a tank contains $4t+6$ grams of salt in $t+4$ litres of solution. Find the rate of change of concentration in g/L per minute at $t=2$.", "Write concentration as mass divided by volume. Both depend on time.", "For $C=(4t+6)/(t+4)$, we get $C'=[4(t+4)-(4t+6)]/(t+4)^2$. Thus $C'(2)=10/36=5/18$ g/L per minute."],
    },
    "Hàm hợp": {
      answer: 54,
      vi: ["Năng lượng của một hệ là $E(t)=(t^2+2)^3$ joule sau $t$ giây. Tính công suất tức thời $E'(1)$ theo watt.", "Đặt $u=t^2+2$. Nhân đạo hàm của $u^3$ theo $u$ với tốc độ thay đổi của $u$.", "Theo quy tắc chuỗi, $E'(t)=3(t^2+2)^2\\cdot2t$. Tại $t=1$ ta được $3\\cdot9\\cdot2=54$ W."],
      en: ["A system has energy $E(t)=(t^2+2)^3$ joules after $t$ seconds. Find the instantaneous power $E'(1)$ in watts.", "Set $u=t^2+2$. Multiply the derivative of $u^3$ with respect to $u$ by the rate of change of $u$.", "By the chain rule, $E'(t)=3(t^2+2)^2\\cdot2t$. At $t=1$ this gives $3\\cdot9\\cdot2=54$ W."],
    },
    "Nhận ra cấu trúc": {
      answer: 1,
      choices: { vi: ["Quy tắc tổng rồi quy tắc tích", "Quy tắc tích rồi quy tắc chuỗi", "Quy tắc thương rồi quy tắc tổng"], en: ["Sum rule then product rule", "Product rule then chain rule", "Quotient rule then sum rule"] },
      vi: ["Cần lấy đạo hàm $y=(x+1)\\sin(x^2)$. Nếu giữ nguyên biểu thức, nên dùng các quy tắc theo thứ tự nào?", "Xác định phép toán nối hai thừa số trước khi xét biểu thức bên trong hàm sin.", "Hai thừa số là $x+1$ và $\\sin(x^2)$. Dùng quy tắc tích, rồi quy tắc chuỗi cho thừa số sau, được $y'=\\sin(x^2)+2x(x+1)\\cos(x^2)$."],
      en: ["Differentiate $y=(x+1)\\sin(x^2)$ as written. Which sequence of rules fits its structure?", "Identify the operation joining the two factors before looking inside the sine.", "The factors are $x+1$ and $\\sin(x^2)$. Use the product rule, then the chain rule on the second factor to obtain $y'=\\sin(x^2)+2x(x+1)\\cos(x^2)$."],
    },
  },
  "Phương trình tiếp tuyến": {
    "Định lí giá trị trung bình Lagrange": {
      answer: 3,
      vi: ["Với $f(x)=x^2$ trên $[1,5]$, tìm điểm $c$ trong định lí Lagrange.","Tính hệ số góc cát tuyến.","Đa thức thỏa giả thiết. Từ $2c=(25-1)/4=6$ suy ra $c=3$ thuộc khoảng."],
      en: ["For $f(x)=x^2$ on $[1,5]$, find the mean value point $c$.","Compute the secant slope.","The polynomial meets the hypotheses. Solving $2c=(25-1)/4=6$ gives the interior point $c=3$."],
    },
    "Tiếp tuyến tại một điểm": {
      answer: 11,
      vi: ["Đường thẳng tiếp xúc với đường cong $y=x^2+3$ tại $x=2$. Tìm tung độ trên đường thẳng tại $x=3$.", "Tính độ cao và độ dốc ở tiếp điểm, rồi dùng phương trình tiếp tuyến.", "Tiếp điểm là $(2,7)$, hệ số góc là $2\\cdot2=4$. Trên tiếp tuyến $y=7+4(x-2)$, thay $x=3$ được $y=11$."],
      en: ["A straight path is tangent to $y=x^2+3$ at $x=2$ and extends to $x=3$. Find its height there.", "Find the height and slope at the point of contact, then use the tangent equation.", "The point of contact is $(2,7)$ and the slope is $2\\cdot2=4$. Substituting $x=3$ into the tangent $y=7+4(x-2)$ gives $y=11$."],
    },
    "Tiếp tuyến có hệ số góc cho trước": {
      answer: -11,
      vi: ["Tiếp tuyến của $y=x^2-2x-2$ có hệ số góc 4. Tìm tung độ giao điểm của tiếp tuyến với trục tung.", "Giải $f'(a)=4$ để tìm tiếp điểm, rồi cho $x=0$ trên tiếp tuyến.", "Từ $2a-2=4$ suy ra $a=3$ và $f(3)=1$. Tiếp tuyến $y=4(x-3)+1$ cắt trục tung tại $y=-11$."],
      en: ["A tangent to $y=x^2-2x-2$ has slope 4. What is its vertical intercept?", "Solve $f'(a)=4$ for the point of contact, then set $x=0$ on the tangent.", "From $2a-2=4$ we get $a=3$ and $f(3)=1$. The tangent $y=4(x-3)+1$ meets the vertical axis at $y=-11$."],
    },
    "Tiếp tuyến đi qua một điểm": {
      answer: 6,
      vi: ["Từ điểm $(0,-9)$ kẻ hai tiếp tuyến đến parabol $y=x^2$. Tính hệ số góc của tiếp tuyến đi lên từ trái sang phải.", "Gọi $a$ là hoành độ tiếp điểm. Viết phương trình tiếp tuyến theo $a$ rồi thay tọa độ điểm đã cho.", "Tiếp tuyến là $y=2a(x-a)+a^2=2ax-a^2$. Vì $-a^2=-9$ nên $a=\\pm3$. Hệ số góc dương là $2\\cdot3=6$."],
      en: ["Two tangents to $y=x^2$ pass through $(0,-9)$. Find the slope of the tangent that rises from left to right.", "Let $a$ be the horizontal coordinate of contact. Write the tangent in terms of $a$ and substitute the given point.", "The tangent is $y=2a(x-a)+a^2=2ax-a^2$. Since $-a^2=-9$, we have $a=\\pm3$. The positive slope is $2\\cdot3=6$."],
    },
    "Song song và vuông góc": {
      answer: 2,
      vi: ["Một tia sáng đi theo đường thẳng $y=-x/4+17/2$. Tại hoành độ nào tiếp tuyến của $y=x^2+4$ vuông góc với tia này?", "Tích hai hệ số góc phải bằng $-1$.", "Hệ số góc của tiếp tuyến là $2x$. Giải $(2x)(-1/4)=-1$ được $x=2$."],
      en: ["A light ray follows the line $y=-x/4+17/2$. At what horizontal coordinate is the tangent to $y=x^2+4$ perpendicular to the ray?", "The slopes of perpendicular lines have product $-1$.", "The tangent has slope $2x$. Solving $(2x)(-1/4)=-1$ gives $x=2$."],
    },
  },
  "Đạo hàm và chiều biến thiên, cực trị": {
    "Dấu của đạo hàm": {
      answer: 4,
      vi: ["Trong 8 giờ đầu, lượng nước trong hồ có đạo hàm $V'(t)=(t-2)(t-6)$, với $t$ tính bằng giờ. Lượng nước giảm trong tổng cộng bao nhiêu giờ?", "Tìm khoảng mà hai thừa số của đạo hàm trái dấu.", "Đạo hàm âm khi $2<t<6$, dương ở hai khoảng còn lại. Lượng nước giảm trong $6-2=4$ giờ."],
      en: ["During the first 8 hours, the volume of water in a reservoir satisfies $V'(t)=(t-2)(t-6)$, with $t$ in hours. For how many hours in total is the volume decreasing?", "Find where the two factors of the derivative have opposite signs.", "The derivative is negative for $2<t<6$ and positive on the other two intervals. The volume decreases for $6-2=4$ hours."],
    },
    "Điều kiện cực trị": {
      answer: 5,
      vi: ["Một tín hiệu có $f'(t)=(t-2)^2(10-2t)$. Tại thời điểm nào tín hiệu đạt cực đại?", "Kiểm tra dấu của đạo hàm ở hai phía của từng nghiệm, nhất là nghiệm kép.", "Tại $t=2$ đạo hàm vẫn dương ở cả hai phía. Khi qua $t=5$, đạo hàm đổi từ dương sang âm, nên tín hiệu đạt cực đại tại $t=5$."],
      en: ["A signal satisfies $f'(t)=(t-2)^2(10-2t)$. At what time does it reach a local maximum?", "Check the derivative on both sides of each zero, especially the double zero.", "The derivative is positive on both sides of $t=2$. At $t=5$ it changes from positive to negative, giving a local maximum at $t=5$."],
    },
    "Đạo hàm cấp hai": {
      answer: 3,
      vi: ["Dùng đạo hàm cấp hai để tìm hoành độ điểm cực tiểu của đường cong $y=x^3-6x^2+9x+2$.", "Tìm nghiệm của $y'=0$, rồi chọn nghiệm làm $y''$ dương.", "Vì $y'=3(x-1)(x-3)$ nên xét 1 và 3. Với $y''=6x-12$, ta có $y''(1)=-6$ và $y''(3)=6$. Cực tiểu tại $x=3$."],
      en: ["Use the second derivative to find the horizontal coordinate of the local minimum of $y=x^3-6x^2+9x+2$.", "Solve $y'=0$, then choose the root where $y''$ is positive.", "Since $y'=3(x-1)(x-3)$, check 1 and 3. With $y''=6x-12$, we have $y''(1)=-6$ and $y''(3)=6$. The local minimum is at $x=3$."],
    },
    "Giá trị lớn nhất, nhỏ nhất trên đoạn": {
      answer: 18,
      vi: ["Tìm giá trị lớn nhất của $f(x)=x^3-3x$ trên đoạn $[-2,3]$.", "So sánh giá trị tại hai đầu mút với giá trị tại các nghiệm của $f'=0$.", "Từ $f'=3(x^2-1)$ được hai điểm cần xét thêm là $-1$ và 1. Các giá trị tại $-2,-1,1,3$ lần lượt là $-2,2,-2,18$. Lớn nhất là 18."],
      en: ["Find the maximum value of $f(x)=x^3-3x$ on $[-2,3]$.", "Compare the endpoint values with those at the zeros of $f'$.", "Since $f'=3(x^2-1)$, also check $-1$ and 1. The values at $-2,-1,1,3$ are $-2,2,-2,18$ respectively. The maximum is 18."],
    },
  },
  "Ứng dụng tối ưu và tốc độ thay đổi": {
    "Quy trình bài tối ưu": {
      answer: 72,
      vi: ["Một vườn hình chữ nhật dựa vào tường nên chỉ cần rào ba cạnh bằng 24 m lưới. Diện tích lớn nhất có thể là bao nhiêu m²?", "Gọi $x$ là chiều dài mỗi cạnh vuông góc với tường. Biểu diễn cạnh còn lại theo $x$.", "Diện tích $A=x(24-2x)$ với $0<x<12$. Đạo hàm $24-4x$ đổi từ dương sang âm tại $x=6$. Diện tích lớn nhất là $6\\cdot12=72$ m²."],
      en: ["A rectangular garden uses a wall as one side and 24 m of fencing for the other three. What is its maximum area in m²?", "Let $x$ be the length of each side perpendicular to the wall. Express the remaining side in terms of $x$.", "The area is $A=x(24-2x)$ for $0<x<12$. Its derivative $24-4x$ changes from positive to negative at $x=6$. The maximum area is $6\\cdot12=72$ m²."],
    },
  },
  "Gradient descent và học máy": {
    "Hàm mất mát": {
      answer: 14 / 3,
      vi: ["Mô hình dự đoán số đơn hàng trong ba ngày lần lượt là 4, 8 và 9. Số thực tế là 5, 6 và 12. Tính trung bình bình phương sai số.", "Tính sai số từng ngày rồi bình phương trước khi lấy trung bình.", "Các sai số là $1,-2,3$. Hàm mất mát có giá trị $(1^2+(-2)^2+3^2)/3=14/3$."],
      en: ["A model predicts 4, 8 and 9 orders over three days. Actual counts are 5, 6 and 12. Find the mean squared error.", "Find each day's error and square it before averaging.", "The errors are $1,-2,3$. The loss is $(1^2+(-2)^2+3^2)/3=14/3$."],
    },
    "Bước giảm gradient": {
      answer: 5,
      vi: ["Với mất mát $L(w)=(w-7)^2$, bắt đầu ở $w=3$ và dùng tốc độ học $1/4$. Tính trọng số sau một bước giảm gradient.", "Tính $L'(3)$ rồi trừ đi tích của tốc độ học và đạo hàm đó.", "Ta có $L'(3)=2(3-7)=-8$. Trọng số mới là $3-(1/4)(-8)=5$."],
      en: ["For loss $L(w)=(w-7)^2$, start at $w=3$ with learning rate $1/4$. Find the weight after one gradient descent step.", "Compute $L'(3)$ and subtract the learning rate times that derivative from the current weight.", "We get $L'(3)=2(3-7)=-8$. The new weight is $3-(1/4)(-8)=5$."],
    },
    "Gradient và đường mức": {
      answer: 2,
      choices: { vi: ["$(1,1)$", "$(1,-1)$", "$(-1,-1)$"], en: ["$(1,1)$", "$(1,-1)$", "$(-1,-1)$"] },
      vi: ["Trên bản đồ độ cao $H(x,y)=x^2+2y^2$, hướng nào từ $(2,1)$ cho độ cao giảm nhanh nhất?", "Tính hai đạo hàm riêng tại điểm đã cho. Hướng xuống dốc nhất ngược với gradient.", "Gradient tại $(2,1)$ là $(2x,4y)=(4,4)$. Hướng ngược lại là $(-4,-4)$, cùng hướng với $(-1,-1)$."],
      en: ["On the elevation map $H(x,y)=x^2+2y^2$, which direction from $(2,1)$ gives the steepest descent?", "Evaluate both partial derivatives at the point. Steepest descent is opposite the gradient.", "The gradient at $(2,1)$ is $(2x,4y)=(4,4)$. Its opposite $(-4,-4)$ points in the direction $(-1,-1)$."],
    },
    "Kiểm tra một bước cập nhật": {
      answer: 12,
      vi: ["Cho $L(w)=(w-1)^2$, $w_0=5$ và tốc độ học $1/4$. Sau một bước giảm gradient, mất mát giảm bao nhiêu?", "Tìm trọng số mới trước, rồi tính $L(w_0)-L(w_1)$.", "Vì $L'(5)=8$ nên $w_1=5-8/4=3$. Mất mát giảm từ 16 xuống 4, tức giảm 12."],
      en: ["Let $L(w)=(w-1)^2$ with $w_0=5$ and learning rate $1/4$. By how much does the loss decrease after one gradient descent step?", "Find the new weight first, then compute $L(w_0)-L(w_1)$.", "Since $L'(5)=8$, we get $w_1=5-8/4=3$. The loss falls from 16 to 4, a decrease of 12."],
    },
    "Lan truyền ngược là quy tắc chuỗi": {
      answer: 72,
      vi: ["Một mạng tính $z=3w$, $p=z^2$ rồi $L=(p-7)^2$. Tính $dL/dw$ tại $w=1$.", "Tính các giá trị theo chiều thuận, rồi nhân ba đạo hàm từ $L$ về $w$.", "Tại $w=1$ có $z=3$ và $p=9$. Theo quy tắc chuỗi, $dL/dw=2(p-7)\\cdot2z\\cdot3=4\\cdot6\\cdot3=72$."],
      en: ["A network computes $z=3w$, then $p=z^2$, then $L=(p-7)^2$. Find $dL/dw$ at $w=1$.", "Compute the forward values, then multiply the three derivatives working back from $L$ to $w$.", "At $w=1$ we have $z=3$ and $p=9$. By the chain rule, $dL/dw=2(p-7)\\cdot2z\\cdot3=4\\cdot6\\cdot3=72$."],
    },
    "Hai bước giảm gradient": {
      answer: 4,
      vi: ["Huấn luyện mô hình với $L(w)=(w-2)^2$, $w_0=10$ và tốc độ học $1/4$. Tính $w_2$ sau hai bước giảm gradient.", "Sau bước đầu, tính lại đạo hàm tại trọng số vừa tìm được.", "Ta có $L'(w)=2(w-2)$. Lần đầu $w_1=10-16/4=6$. Lần sau $w_2=6-8/4=4$."],
      en: ["Train a model with $L(w)=(w-2)^2$, $w_0=10$ and learning rate $1/4$. Find $w_2$ after two gradient descent steps.", "After the first step, evaluate the derivative again at the updated weight.", "Here $L'(w)=2(w-2)$. First $w_1=10-16/4=6$. Then $w_2=6-8/4=4$."],
    },
  },
};

export default bank;
