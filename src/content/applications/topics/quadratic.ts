import type { Applications } from "../types.ts";

const bank: Applications = {
  "Định nghĩa và hình dạng đồ thị": {
    "Hàm số bậc hai": [{
      answer: 3,
      vi: ["Với $m$ bằng bao nhiêu thì $y=(4m-12)x^2+5x-1$ là hàm bậc nhất?", "Xét hệ số của $x^2$.", "Cần $4m-12=0$, tức $m=3$. Khi đó $y=5x-1$."],
      en: ["For which $m$ is $y=(4m-12)x^2+5x-1$ a straight line?", "Examine the coefficient of $x^2$.", "Set $4m-12=0$ to get $m=3$. This leaves $y=5x-1$."],
    }, {
      answer: 1,
      choices: { vi: ["$5t+1$", "$(t+1)(5-t)$", "$t^2-t(t-5)$"], en: ["$5t+1$", "$(t+1)(5-t)$", "$t^2-t(t-5)$"] },
      vi: ["Với $t$ tính bằng giây, công thức độ cao nào là hàm bậc hai theo $t$?", "Khai triển rồi gom các số hạng cùng bậc.", "Chỉ $(t+1)(5-t)=-t^2+4t+5$ còn số hạng bậc hai. Hai công thức kia đều bậc nhất."],
      en: ["Which height formula is quadratic in time $t$ in seconds?", "Expand and collect like terms.", "Only $(t+1)(5-t)=-t^2+4t+5$ retains a quadratic term. The others are linear."],
    }],
    "Hướng của parabol": [{
      answer: 1,
      choices: { vi: ["Mở xuống và rộng hơn", "Mở xuống và hẹp hơn", "Mở lên và hẹp hơn"], en: ["Opens downward and is wider", "Opens downward and is narrower", "Opens upward and is narrower"] },
      vi: ["So với vòm $y=-x^2+6$, vòm $y=-3x^2+6$ có hình dạng nào?", "Dùng dấu và độ lớn của hệ số bậc hai.", "Hệ số $-3$ âm nên vòm mở xuống. Vì $3>1$, vòm hẹp hơn ở cùng độ cao dưới đỉnh."],
      en: ["How does the arch $y=-3x^2+6$ compare with $y=-x^2+6$?", "Use the sign and magnitude of the leading coefficient.", "The negative coefficient makes it open downward. Since $3>1$, it is narrower at any given height below the vertex."],
    }, {
      answer: -2,
      vi: ["Vòm cầu có dạng $h=ax^2+12$ mét. Cách tâm 2 m, vòm cao 4 m. Tìm $a$.", "Thay khoảng cách và độ cao vào công thức.", "$4=4a+12$ nên $a=-2$. Hệ số âm cho vòm quay xuống."],
      en: ["A bridge arch follows $h=ax^2+12$ in metres. It is 4 m high at 2 m from the centre. Find $a$.", "Substitute the distance and height.", "$4=4a+12$ gives $a=-2$. The negative sign makes the arch open downwards."],
    }],
    "Trục đối xứng": [{
      answer: 9,
      vi: ["Trên parabol $y=2x^2-20x+7$, hoành độ nào khác cho cùng tung độ với $x=1$?", "Hai hoành độ có trung bình cộng bằng hoành độ đỉnh.", "Trục đối xứng là $x=20/4=5$. Hoành độ cần tìm là $2\\cdot5-1=9$."],
      en: ["On $y=2x^2-20x+7$, what other $x$ gives the same height as $x=1$?", "The two coordinates average to the vertex's $x$ coordinate.", "The axis of symmetry is $x=20/4=5$. The other coordinate is $2\\cdot5-1=9$."],
    }, {
      answer: 7,
      vi: ["Một dây cáp parabol cao bằng nhau tại vị trí 2 m và 12 m trên thước ngang. Trục đối xứng đi qua vạch bao nhiêu mét?", "Tìm trung điểm của dây cung ngang.", "Trục đi qua vạch $(2+12)/2=7$ m."],
      en: ["A parabolic cable has equal heights at the 2 m and 12 m marks. Where is its axis of symmetry in metres?", "Bisect the horizontal chord.", "The axis passes through the $(2+12)/2=7$ m mark."],
    }],
    "Giao với trục tung": [{
      answer: 11,
      vi: ["Độ cao của bóng sau $t$ giây là $h(t)=-2(t-2)^2+19$ mét. Bóng được ném từ độ cao bao nhiêu mét?", "Thời điểm ném ứng với giao điểm của đồ thị với trục tung.", "Thay $t=0$ được $h(0)=-2\\cdot4+19=11$ m."],
      en: ["A ball's height after $t$ seconds is $h(t)=-2(t-2)^2+19$ metres. How many metres above the ground was it released?", "The release height is the vertical intercept.", "Substitute $t=0$ to get $h(0)=-2\\cdot4+19=11$ m."],
    }, {
      answer: 8,
      vi: ["Chi phí sản xuất $x$ lô là $C(x)=x^2+4x+b$ triệu đồng. Hai lô tốn 20 triệu. Chi phí cố định bằng bao nhiêu triệu đồng?", "Tìm $b$ rồi xét $C(0)$.", "$20=4+8+b$ nên $C(0)=b=8$ triệu đồng."],
      en: ["Producing $x$ batches costs $C(x)=x^2+4x+b$ million đồng. Two batches cost 20 million. Find the fixed cost in millions.", "Find $b$ and evaluate $C(0)$.", "$20=4+8+b$, so $C(0)=b=8$ million."],
    }],
  },
  "Đỉnh, giá trị lớn nhất và nhỏ nhất": {
    "Tọa độ đỉnh": [{
      answer: 17,
      vi: ["Đỉnh của parabol $y=-3x^2+12x+5$ có tung độ bằng bao nhiêu?", "Tìm hoành độ đỉnh trước rồi thay vào hàm số.", "Hoành độ đỉnh là $-12/(-6)=2$. Tung độ là $-3\\cdot2^2+12\\cdot2+5=17$."],
      en: ["What is the $y$ coordinate of the vertex of $y=-3x^2+12x+5$?", "Find the vertex's $x$ coordinate first and substitute it into the function.", "The vertex has $x=-12/(-6)=2$, so $y=-3\\cdot2^2+12\\cdot2+5=17$."],
    }, {
      answer: 3,
      vi: ["Bóng bay theo độ cao $h(t)=-2t^2+12t+1$ mét. Sau mấy giây bóng lên cao nhất nếu $t$ tính bằng giây?", "Tìm hoành độ đỉnh.", "Parabol quay xuống nên đạt cực đại tại $t=-12/(2\\cdot(-2))=3$ giây."],
      en: ["A ball's height is $h(t)=-2t^2+12t+1$ metres after $t$ seconds. When does it peak in seconds?", "Find the vertex's horizontal coordinate.", "The parabola opens downwards and peaks at $t=-12/(2\\cdot(-2))=3$ seconds."],
    }],
    "Vì sao có công thức đỉnh": [{
      answer: -13,
      vi: ["Khi hoàn thành bình phương $2x^2+12x+5=2(x+h)^2+k$, ta được $k$ bằng bao nhiêu?", "Đặt 2 ra ngoài hai hạng tử đầu rồi xét bình phương của $x+3$.", "Vì $x^2+6x=(x+3)^2-9$, biểu thức bằng $2(x+3)^2+5-18$. Do đó $k=-13$."],
      en: ["Complete the square in $2x^2+12x+5=2(x+h)^2+k$. What is $k$?", "Factor 2 out of the first two terms and examine the square of $x+3$.", "Since $x^2+6x=(x+3)^2-9$, the expression becomes $2(x+3)^2+5-18$. Thus $k=-13$."],
    }, {
      answer: 4,
      vi: ["Đặt $x=u+h$ để mô hình chi phí $3x^2-24x+70$ không còn số hạng bậc nhất theo $u$. Tìm $h$.", "Tìm hệ số của $u$ sau khi thay biến.", "Hệ số là $6h-24$. Cho hệ số bằng 0 được $h=4$, tức hoành độ đỉnh."],
      en: ["Set $x=u+h$ to eliminate the linear term in $u$ from the cost model $3x^2-24x+70$. Find $h$.", "Collect the terms in $u$ after substitution.", "The coefficient is $6h-24$. Setting it to zero gives $h=4$, the vertex's horizontal coordinate."],
    }],
    "Dạng đỉnh": [{
      answer: 8,
      vi: ["Dịch đồ thị $y=-2x^2$ sang phải 4 đơn vị và lên 16 đơn vị. Tại $x=6$, tung độ mới là bao nhiêu?", "Viết hàm theo dạng đỉnh sau khi dịch.", "Đỉnh mới là $(4,16)$ nên $y=-2(x-4)^2+16$. Thay $x=6$ được $y=-8+16=8$."],
      en: ["Shift the graph of $y=-2x^2$ right 4 units and up 16 units. What is the new height at $x=6$?", "Write the shifted function in vertex form.", "The new vertex is $(4,16)$, so $y=-2(x-4)^2+16$. At $x=6$, this gives $y=-8+16=8$."],
    }, {
      answer: 3,
      vi: ["Máng nước có tiết diện parabol với đáy tại $(4,5)$ và đi qua $(6,17)$ theo đơn vị cm. Trong $y=a(x-4)^2+5$, tìm $a$.", "Dùng điểm nằm ngoài đỉnh.", "$17=a(6-4)^2+5$ nên $a=12/4=3$."],
      en: ["A parabolic trough has its bottom at $(4,5)$ and passes through $(6,17)$ in cm. Find $a$ in $y=a(x-4)^2+5$.", "Use the point away from the vertex.", "$17=a(6-4)^2+5$ gives $a=12/4=3$."],
    }],
    "Giá trị lớn nhất và nhỏ nhất trên cả trục số": [{
      answer: 4,
      vi: ["Sai số của một mô hình là $E(x)=x^2-10x+29$ với $x$ thực. Sai số nhỏ nhất bằng bao nhiêu?", "Viết sai số dưới dạng một bình phương cộng hằng số.", "Ta có $E(x)=(x-5)^2+4\\ge4$. Khi $x=5$, sai số đạt mức nhỏ nhất là 4."],
      en: ["A model has error $E(x)=x^2-10x+29$ for real $x$. What is the minimum error?", "Write the error as a square plus a constant.", "We have $E(x)=(x-5)^2+4\\ge4$. At $x=5$ the error reaches its minimum of 4."],
    }, {
      answer: 32,
      vi: ["Với mọi độ lệch thực $x$, điểm hiệu chỉnh là $P(x)=14+6x-0{,}5x^2$. Điểm cao nhất bằng bao nhiêu?", "Viết thành hằng số trừ một bình phương có hệ số dương.", "$P(x)=32-0{,}5(x-6)^2\\le32$. Đạt 32 khi $x=6$."],
      en: ["For any real offset $x$, the calibration score is $P(x)=14+6x-0.5x^2$. Find the highest score.", "Write a constant minus a positive multiple of a square.", "$P(x)=32-0.5(x-6)^2\\le32$, with equality at $x=6$."],
    }],
    "Trên một đoạn cho trước": [{
      answer: 7,
      vi: ["Nhiệt độ trong tủ là $T(t)=11-(t-7)^2$ °C với $2\\le t\\le5$. Nhiệt độ cao nhất trong khoảng này là bao nhiêu độ C?", "Kiểm tra xem thời điểm ứng với đỉnh có nằm trong khoảng theo dõi không.", "Đỉnh ứng với $t=7$, ngoài khoảng theo dõi. Nhiệt độ tăng trên đoạn đã cho nên lớn nhất tại $t=5$, bằng $11-4=7$ °C."],
      en: ["A cabinet's temperature is $T(t)=11-(t-7)^2$ °C for $2\\le t\\le5$. What is the highest temperature in degrees Celsius during that interval?", "Check whether the vertex falls within the observation period.", "The vertex at $t=7$ lies outside the interval. The temperature rises throughout the interval, reaching $11-4=7$ °C at $t=5$."],
    }, {
      answer: 11,
      vi: ["Trong ca từ giờ thứ 1 đến giờ thứ 8, độ ồn là $L(t)=t^2-6t+20$ dB. Mức thấp nhất là bao nhiêu dB?", "Kiểm tra xem đỉnh có thuộc đoạn không.", "$L(t)=(t-3)^2+11$. Vì $3\\in[1,8]$, mức thấp nhất là 11 dB."],
      en: ["During hours 1 through 8, the noise level is $L(t)=t^2-6t+20$ dB. Find the lowest level in dB.", "Check whether the vertex lies in the interval.", "$L(t)=(t-3)^2+11$. Since $3\\in[1,8]$, the minimum is 11 dB."],
    }],
  },
  "Phương trình bậc hai và biệt thức": {
    "Công thức nghiệm": [{
      answer: 5 / 2,
      vi: ["Tìm nghiệm lớn hơn của $2x^2-7x+5=0$ bằng công thức nghiệm.", "Tính biệt thức rồi chú ý dấu của mẫu khi chọn nghiệm.", "Ta có $\\Delta=49-40=9$. Vì $2a=4>0$, nghiệm lớn hơn là $(7+3)/4=5/2$."],
      en: ["Use the quadratic formula to find the larger root of $2x^2-7x+5=0$.", "Compute the discriminant and check the denominator's sign before choosing a root.", "The discriminant is $\\Delta=49-40=9$. Since $2a=4>0$, the larger root is $(7+3)/4=5/2$."],
    }, {
      answer: 4,
      vi: ["Mảnh vườn rộng $x$ mét, dài hơn rộng 3 m và có diện tích 28 m². Dùng công thức nghiệm tìm chiều rộng theo mét.", "Đưa $x(x+3)=28$ về dạng chuẩn.", "$x^2+3x-28=0$ cho $x=(-3\\pm11)/2$. Loại $-7$, còn 4 m."],
      en: ["A garden is $x$ metres wide and 3 m longer than it is wide. Its area is 28 m². Use the quadratic formula to find its width in metres.", "Put $x(x+3)=28$ in standard form.", "$x^2+3x-28=0$ gives $x=(-3\\pm11)/2$. Discard $-7$, leaving 4 m."],
    }],
    "Số nghiệm theo biệt thức": [{
      answer: 4,
      vi: ["Với giá trị nào của $k$ thì đồ thị $y=9x^2+12x+k$ có đúng một điểm chung với trục hoành?", "Một điểm chung tương ứng với một nghiệm kép.", "Cần $\\Delta=12^2-4\\cdot9k=0$, nên $k=144/36=4$."],
      en: ["For which value of $k$ does $y=9x^2+12x+k$ meet the horizontal axis at exactly one point?", "A single intersection corresponds to a repeated root.", "We need $\\Delta=12^2-4\\cdot9k=0$, so $k=144/36=4$."],
    }, {
      answer: 0,
      vi: ["Lợi nhuận $P(x)=-2x^2+6x-5$ bằng 0 tại bao nhiêu giá trị thực của $x$?", "Xét dấu của biệt thức.", "$\\Delta=6^2-4(-2)(-5)=-4<0$ nên không có điểm hòa vốn."],
      en: ["For how many real values of $x$ does the profit $P(x)=-2x^2+6x-5$ equal zero?", "Check the discriminant's sign.", "$\\Delta=6^2-4(-2)(-5)=-4<0$, so there are no break-even points."],
    }],
    "Biệt thức thu gọn": [{
      answer: 1 / 3,
      vi: ["Dùng biệt thức thu gọn để tìm nghiệm nhỏ hơn của $3x^2-10x+3=0$.", "Chia hệ số của $x$ cho 2 trước khi tính $\\Delta'$.", "Với $b'=-5$, ta có $\\Delta'=25-9=16$. Nghiệm nhỏ hơn là $(5-4)/3=1/3$."],
      en: ["Use the half-coefficient version of the quadratic formula to find the smaller root of $3x^2-10x+3=0$.", "Halve the coefficient of $x$ before computing $\\Delta'$.", "With $b'=-5$, we get $\\Delta'=25-9=16$. The smaller root is $(5-4)/3=1/3$."],
    }, {
      answer: 25,
      vi: ["Tín hiệu chạm ngưỡng khi $t^2-12t+11=0$. Tính biệt thức thu gọn $\\Delta'$ của phương trình này.", "Dùng một nửa hệ số của $t$.", "$b'=-6$ nên $\\Delta'=(-6)^2-1\\cdot11=25$."],
      en: ["A signal hits a threshold when $t^2-12t+11=0$. Find the reduced discriminant $\\Delta'$.", "Halve the coefficient of $t$.", "$b'=-6$, so $\\Delta'=(-6)^2-1\\cdot11=25$."],
    }],
    "Hệ thức Viète": [{
      answer: 26,
      vi: ["Hai kích thước tính bằng mét của một mảnh đất chữ nhật là hai nghiệm của $3x^2-39x+120=0$. Chu vi mảnh đất bằng bao nhiêu mét?", "Chu vi bằng hai lần tổng hai nghiệm. Dùng hệ thức Viète.", "Theo Viète, tổng hai kích thước là $39/3=13$ m. Chu vi là $2\\cdot13=26$ m."],
      en: ["The side lengths of a rectangular plot in metres are the roots of $3x^2-39x+120=0$. What is its perimeter in metres?", "The perimeter is twice the sum of the roots. Use Vieta's formulas.", "By Vieta's formulas, the lengths sum to $39/3=13$ m. The perimeter is $2\\cdot13=26$ m."],
    }, {
      answer: 18,
      vi: ["Hai cạnh của tấm kính chữ nhật tính theo dm là nghiệm của $3x^2-33x+54=0$. Diện tích tấm kính là bao nhiêu dm²?", "Cần tích hai nghiệm.", "Theo Viète, diện tích bằng $x_1x_2=54/3=18$ dm²."],
      en: ["The sides of a rectangular pane in dm are the roots of $3x^2-33x+54=0$. Find its area in dm².", "Use the product of the roots.", "By Viète's formulas the area is $x_1x_2=54/3=18$ dm²."],
    }],
    "Nhẩm nghiệm": [{
      answer: 7 / 3,
      vi: ["Nhẩm nghiệm dương của $3x^2-4x-7=0$ mà không tính biệt thức.", "Thử $x=-1$ rồi dùng tích hai nghiệm.", "Vì $3+4-7=0$ nên $-1$ là một nghiệm. Tích hai nghiệm là $-7/3$ nên nghiệm dương là $7/3$."],
      en: ["Find the positive root of $3x^2-4x-7=0$ mentally, without computing the discriminant.", "Test $x=-1$ and use the product of the roots.", "Since $3+4-7=0$, one root is $-1$. The roots multiply to $-7/3$, so the positive root is $7/3$."],
    }, {
      answer: 5 / 2,
      vi: ["Cảm biến báo hai lần khi $4t^2-14t+10=0$ với $t$ tính bằng giây. Nhẩm thời điểm báo sau theo giây.", "Tổng ba hệ số bằng 0.", "Có nghiệm $t=1$. Tích hai nghiệm là $10/4$, nên lần sau ở $t=5/2$ giây."],
      en: ["A sensor beeps twice when $4t^2-14t+10=0$, with $t$ in seconds. Find the later time mentally.", "The coefficients sum to zero.", "One root is $t=1$. The product is $10/4$, so the later time is $5/2$ seconds."],
    }],
    "Biểu thức đối xứng của hai nghiệm": [{
      answer: 32,
      vi: ["Cho $u,v$ là hai nghiệm của $x^2-6x+2=0$. Tính $u^2+v^2$ mà không tìm từng nghiệm.", "Khai triển $(u+v)^2$ rồi dùng Viète.", "Ta có $u+v=6$ và $uv=2$. Vậy $u^2+v^2=6^2-2\\cdot2=32$."],
      en: ["Let $u,v$ be the roots of $x^2-6x+2=0$. Find $u^2+v^2$ without solving for each root.", "Expand $(u+v)^2$ and apply Vieta's formulas.", "We have $u+v=6$ and $uv=2$. Thus $u^2+v^2=6^2-2\\cdot2=32$."],
    }, {
      answer: 5 / 6,
      vi: ["Thời gian chạy riêng của hai máy theo giờ là hai nghiệm của $t^2-5t+6=0$. Hai máy làm cùng một loại việc. Cả hai làm được bao nhiêu việc mỗi giờ?", "Cộng nghịch đảo hai nghiệm.", "Năng suất chung là $1/u+1/v=(u+v)/(uv)=5/6$ việc mỗi giờ."],
      en: ["Two machines take the roots of $t^2-5t+6=0$ hours to finish one job each. How many jobs per hour can they complete together?", "Add the reciprocals of the roots.", "The combined rate is $1/u+1/v=(u+v)/(uv)=5/6$ jobs per hour."],
    }],
  },
  "Dấu của tam thức bậc hai": {
    "Định lí về dấu": [{
      answer: 2,
      choices: { vi: ["$A(x)>B(x)$", "$A(x)=B(x)$", "$A(x)<B(x)$"], en: ["$A(x)>B(x)$", "$A(x)=B(x)$", "$A(x)<B(x)$"] },
      vi: ["Hai mô hình thỏa $A(x)-B(x)=-2x^2+4x-5$. Kết luận nào đúng với mọi $x$ thực?", "Xét biệt thức và hệ số bậc hai của hiệu.", "Vì $\\Delta=16-40=-24<0$ và hệ số bậc hai âm nên hiệu luôn âm, tức $A(x)<B(x)$."],
      en: ["Two models satisfy $A(x)-B(x)=-2x^2+4x-5$. Which statement holds for every real $x$?", "Check the discriminant and leading coefficient of the difference.", "Since $\\Delta=16-40=-24<0$ and the leading coefficient is negative, the difference is always negative. Thus $A(x)<B(x)$."],
    }, {
      answer: 2,
      choices: { vi: ["Luôn dương", "Đổi dấu tại $3/2$", "Luôn không âm"], en: ["Always positive", "Changes sign at $3/2$", "Always nonnegative"] },
      vi: ["Sai số $E(x)=4x^2-12x+9$ có dấu thế nào trên trục số?", "Xét nghiệm kép.", "$E(x)=(2x-3)^2$ chỉ bằng 0 tại $x=3/2$, còn lại luôn dương."],
      en: ["What sign does the error $E(x)=4x^2-12x+9$ have on the real line?", "Look for a double root.", "$E(x)=(2x-3)^2$ vanishes only at $x=3/2$ and is positive elsewhere."],
    }],
    "Trong trái, ngoài cùng": [{
      answer: 6,
      vi: ["Tín hiệu $S(t)=-(t-2)(t-8)$ dương trong bao nhiêu giây nếu $t$ tính bằng giây?", "Xét dấu giữa hai nghiệm khi hệ số bậc hai âm.", "Hai nghiệm là 2 và 8. Tín hiệu dương khi $2<t<8$ nên kéo dài $8-2=6$ giây."],
      en: ["For how many seconds is the signal $S(t)=-(t-2)(t-8)$ positive if $t$ is measured in seconds?", "Check the sign between the roots when the leading coefficient is negative.", "The roots are 2 and 8. The signal is positive for $2<t<8$, a duration of $8-2=6$ seconds."],
    }, {
      answer: 4,
      vi: ["Trong 10 phút đầu, máy bật khi $(t-3)(t-9)>0$ với $t$ tính bằng phút. Máy bật tổng cộng mấy phút?", "Xét hai khoảng ngoài các nghiệm.", "Máy bật khi $0\\le t<3$ hoặc $9<t\\le10$, tổng cộng $3+1=4$ phút."],
      en: ["During the first 10 minutes, a machine runs when $(t-3)(t-9)>0$ for time $t$ in minutes. How many minutes does it run?", "Consider both outer intervals.", "It runs for $0\\le t<3$ and $9<t\\le10$, totalling $3+1=4$ minutes."],
    }],
    "Giải bất phương trình bậc hai": [{
      answer: 8,
      vi: ["Có bao nhiêu số nguyên $x$ thỏa $x^2-3x-10\\le0$?", "Phân tích thành nhân tử và chú ý hai đầu mút.", "Ta có $(x+2)(x-5)\\le0$ khi $-2\\le x\\le5$. Có $5-(-2)+1=8$ số nguyên."],
      en: ["How many integers $x$ satisfy $x^2-3x-10\\le0$?", "Factor the quadratic and pay attention to both endpoints.", "We have $(x+2)(x-5)\\le0$ for $-2\\le x\\le5$. This gives $5-(-2)+1=8$ integers."],
    }, {
      answer: 8,
      vi: ["Chi phí $n^2-5n+30$ nghìn đồng không được vượt 54 nghìn. Mua tối đa mấy món?", "Chuyển 54 sang trái rồi phân tích.", "$(n-8)(n+3)\\le0$ nên $-3\\le n\\le8$. Mua tối đa 8 món."],
      en: ["Buying $n$ items costs $n^2-5n+30$ thousand đồng. With 54 thousand available, how many items can you buy at most?", "Subtract 54 and factor.", "$(n-8)(n+3)\\le0$ gives $-3\\le n\\le8$, so at most 8 items."],
    }],
    "Luôn dương, luôn không âm": [{
      answer: 17,
      vi: ["Tìm số nguyên $m$ nhỏ nhất để $x^2-8x+m>0$ với mọi $x$ thực.", "Đồ thị phải nằm hoàn toàn phía trên trục hoành.", "Hệ số bậc hai dương nên cần $\\Delta=64-4m<0$. Suy ra $m>16$, số nguyên nhỏ nhất là 17."],
      en: ["Find the smallest integer $m$ for which $x^2-8x+m>0$ for every real $x$.", "The graph must lie entirely above the horizontal axis.", "The leading coefficient is positive, so we need $\\Delta=64-4m<0$. Thus $m>16$, and the smallest integer is 17."],
    }, {
      answer: 9,
      vi: ["Với hệ số $k\\ge0$, sai số $x^2-2kx+81$ phải không âm với mọi $x$ thực. Tìm $k$ lớn nhất.", "Cho phép biệt thức bằng 0.", "$\\Delta'=k^2-81\\le0$ nên $0\\le k\\le9$. Chọn $k=9$."],
      en: ["For $k\\ge0$, the error $x^2-2kx+81$ must be nonnegative for every real $x$. Find the largest $k$.", "Allow a zero discriminant.", "$\\Delta'=k^2-81\\le0$ gives $0\\le k\\le9$. Take $k=9$."],
    }],
  },
  "Parabol và đường thẳng, so sánh nghiệm với một số": {
    "Giao điểm với đường thẳng": [{
      answer: 12,
      vi: ["Parabol $y=x^2-x$ cắt đường thẳng $y=2x+4$ tại hai điểm. Tìm tung độ của điểm bên phải.", "Cho hai biểu thức của $y$ bằng nhau rồi chọn hoành độ lớn hơn.", "Ta được $x^2-3x-4=(x-4)(x+1)=0$. Điểm bên phải có $x=4$, nên $y=2\\cdot4+4=12$."],
      en: ["The parabola $y=x^2-x$ meets the line $y=2x+4$ at two points. Find the height of the rightmost point.", "Equate the two expressions for $y$ and select the larger $x$.", "We get $x^2-3x-4=(x-4)(x+1)=0$. The rightmost point has $x=4$, so $y=2\\cdot4+4=12$."],
    }, {
      answer: 6,
      vi: ["Đường ngang $y=16$ cắt vòm $y=10x-x^2$ tại hai điểm. Khoảng cách giữa chúng bằng bao nhiêu mét nếu mỗi đơn vị là 1 m?", "Hai điểm có cùng tung độ.", "$x^2-10x+16=(x-2)(x-8)=0$. Khoảng cách là $8-2=6$ m."],
      en: ["The line $y=16$ crosses the arch $y=10x-x^2$ twice. How far apart are the crossings in metres if each unit is 1 m?", "Both points have the same height.", "$x^2-10x+16=(x-2)(x-8)=0$. The distance is $8-2=6$ m."],
    }],
    "Hai nghiệm ở hai phía của một số": [{
      answer: 11,
      vi: ["Số nguyên $m$ lớn nhất nào khiến hai nghiệm của $x^2-8x+m=0$ nằm ở hai phía của 2?", "Xét dấu của tam thức tại $x=2$ so với dấu của hệ số bậc hai.", "Parabol mở lên nên cần $f(2)=4-16+m<0$, tức $m<12$. Số nguyên lớn nhất là 11."],
      en: ["What is the largest integer $m$ for which the roots of $x^2-8x+m=0$ lie on opposite sides of 2?", "Compare the sign at $x=2$ with that of the leading coefficient.", "The parabola opens upward, so we need $f(2)=4-16+m<0$. This gives $m<12$ and the largest integer is 11."],
    }, {
      answer: 1,
      choices: { vi: ["$t^2-8t+17$", "$t^2-8t+15$", "$t^2-8t+16$"], en: ["$t^2-8t+17$", "$t^2-8t+15$", "$t^2-8t+16$"] },
      vi: ["Ở mô hình nào hai thời điểm hòa vốn nằm hai phía của năm thứ 4?", "Với hệ số đầu dương, xét dấu lợi nhuận tại $t=4$.", "Ba giá trị lần lượt là $1,-1,0$. Chỉ mô hình thứ hai âm tại 4 nên có hai nghiệm kẹp 4."],
      en: ["Which profit model has break-even times on opposite sides of year 4?", "Check the sign at $t=4$ for these upward-opening parabolas.", "The values are $1,-1,0$. Only the second is negative at 4, so its roots straddle 4."],
    }],
    "Hai nghiệm cùng phía của một số": [{
      answer: 22,
      vi: ["Tìm số nguyên $m$ nhỏ nhất để $x^2-10x+m=0$ có hai nghiệm phân biệt đều lớn hơn 3.", "Xét biệt thức, vị trí trục đối xứng và dấu tại $x=3$.", "Trục $x=5$ ở bên phải 3. Cần $\\Delta=100-4m>0$ và $f(3)=m-21>0$. Vậy $21<m<25$, số nguyên nhỏ nhất là 22."],
      en: ["Find the smallest integer $m$ for which $x^2-10x+m=0$ has two distinct roots both greater than 3.", "Check the discriminant, the axis of symmetry and the sign at $x=3$.", "The axis $x=5$ lies to the right of 3. We need $\\Delta=100-4m>0$ and $f(3)=m-21>0$. Hence $21<m<25$, and the smallest integer is 22."],
    }, {
      answer: 2,
      choices: { vi: ["$t^2-12t+35=0$", "$t^2-6t+9=0$", "$t^2-6t+8=0$"], en: ["$t^2-12t+35=0$", "$t^2-6t+9=0$", "$t^2-6t+8=0$"] },
      vi: ["Phương trình nào cho hai thời điểm phân biệt đều trước giờ thứ 5?", "Cần hai nghiệm, trục bên trái 5 và giá trị tại 5 dương.", "Phương trình cuối có $\\Delta=4$, trục $t=3$ và giá trị vế trái tại 5 là 3. Hai nghiệm là 2 và 4."],
      en: ["Which equation gives two distinct times both before hour 5?", "Look for two roots, an axis left of 5 and a positive value at 5.", "The last has $\\Delta=4$, axis $t=3$ and value 3 at 5. Its roots are 2 and 4."],
    }],
  },
  "Ứng dụng và những lỗi hay gặp": {
    "Bài tối ưu": [{
      answer: 200,
      vi: ["Dùng 40 m rào để quây ba cạnh của một vườn chữ nhật sát tường. Tường thay cho cạnh thứ tư. Diện tích lớn nhất là bao nhiêu mét vuông?", "Gọi chiều dài mỗi cạnh vuông góc với tường là $x$ rồi tính cạnh còn lại theo $x$.", "Diện tích là $x(40-2x)=200-2(x-10)^2$ với $0<x<20$. Khi $x=10$, diện tích lớn nhất là 200 m²."],
      en: ["A gardener has 40 m of fencing for three sides of a rectangle. A wall forms the fourth side. What is the maximum area in square metres?", "Let $x$ be the length of each side perpendicular to the wall and express the remaining side in terms of $x$.", "The area is $x(40-2x)=200-2(x-10)^2$ for $0<x<20$. It reaches 200 m² at $x=10$."],
    }, {
      answer: 15,
      vi: ["Vé giá $x$ nghìn đồng bán được $60-2x$ vé với $0\\le x\\le30$. Giá nào tính bằng nghìn đồng cho doanh thu cao nhất?", "Nhân giá vé với số vé bán được.", "Doanh thu $-2x^2+60x$ đạt đỉnh tại $x=60/4=15$ nghìn đồng."],
      en: ["A price of $x$ thousand đồng sells $60-2x$ tickets for $0\\le x\\le30$. Which price in thousands maximizes revenue?", "Multiply price by sales.", "Revenue $-2x^2+60x$ peaks at $x=60/4=15$ thousand đồng."],
    }],
  },
  "Đa thức và hằng đẳng thức đáng nhớ": {
    "Đa thức một biến": [{
      answer: 7,
      vi: ["Tìm $m$ để $(2x+m)(x+2)$ và $2x^2+11x+14$ là hai đa thức bằng nhau.", "Khai triển tích rồi so sánh hệ số của $x$.", "Ta được $2x^2+(m+4)x+2m$. Vì $m+4=11$ nên $m=7$, khi đó $2m=14$ cũng đúng."],
      en: ["Find $m$ so that $(2x+m)(x+2)$ and $2x^2+11x+14$ are identical polynomials.", "Expand the product and compare coefficients of $x$.", "The product is $2x^2+(m+4)x+2m$. Since $m+4=11$, we get $m=7$, which also gives $2m=14$."],
    }, {
      answer: 9,
      vi: ["Vật liệu cho $x$ bộ khung là $3x(x+4)-3x$ mét. Thu gọn rồi tìm hệ số của $x$.", "Phân phối $3x$ vào ngoặc.", "$3x^2+12x-3x=3x^2+9x$, nên hệ số cần tìm là 9."],
      en: ["Making $x$ frames uses $3x(x+4)-3x$ metres of stock. Simplify and find the coefficient of $x$.", "Distribute $3x$.", "$3x^2+12x-3x=3x^2+9x$, so the coefficient is 9."],
    }],
    "Bậc và nghiệm": [{
      answer: -14,
      vi: ["Đa thức $P(x)=x^3+3x+k$ có nghiệm $x=2$. Tìm $k$.", "Giá trị đa thức tại một nghiệm bằng bao nhiêu?", "Ta cần $P(2)=8+6+k=0$, nên $k=-14$."],
      en: ["The polynomial $P(x)=x^3+3x+k$ has a root at $x=2$. Find $k$.", "What value does a polynomial take at a root?", "We need $P(2)=8+6+k=0$, so $k=-14$."],
    }, {
      answer: 2,
      vi: ["Mức tín hiệu $P(t)=(t-2)^3(t-5)$ bằng 0 tại bao nhiêu thời điểm phân biệt?", "Một nhân tử lặp lại chỉ cho một thời điểm.", "Hai nhân tử triệt tiêu tại 2 và 5. Vậy có 2 thời điểm."],
      en: ["At how many distinct times is the signal $P(t)=(t-2)^3(t-5)$ zero?", "A repeated factor gives just one time.", "The factors vanish at 2 and 5, giving 2 distinct times."],
    }],
    "Bình phương và hiệu hai bình phương": [{
      answer: 160,
      vi: ["Một khung ảnh vuông có cạnh ngoài 22 cm và ô trống hình vuông cạnh 18 cm. Diện tích phần khung là bao nhiêu cm²?", "Dùng hiệu hai bình phương để trừ hai diện tích.", "Diện tích khung là $22^2-18^2=(22-18)(22+18)=160$ cm²."],
      en: ["A square picture frame has an outer side of 22 cm and a square opening of side 18 cm. What is the area of the frame in cm²?", "Use the difference of squares to subtract the areas.", "The frame covers $22^2-18^2=(22-18)(22+18)=160$ cm²."],
    }, {
      answer: 12,
      vi: ["Thang dài 13 m tựa vào tường thẳng đứng, chân cách tường 5 m trên nền ngang. Dùng hiệu hai bình phương tìm độ cao theo mét.", "Viết $h^2=13^2-5^2$.", "$h^2=(13-5)(13+5)=144$ nên $h=12$ m."],
      en: ["A 13 m ladder rests against a vertical wall with its foot 5 m away on level ground. Use a difference of squares to find the height in metres.", "Write $h^2=13^2-5^2$.", "$h^2=(13-5)(13+5)=144$, so $h=12$ m."],
    }],
    "Lập phương, tổng và hiệu hai lập phương": [{
      answer: 331,
      vi: ["Tăng cạnh một khối lập phương từ 10 cm lên 11 cm. Thể tích tăng bao nhiêu cm³?", "Phân tích hiệu hai lập phương để tận dụng việc hai cạnh hơn kém nhau 1 cm.", "Thể tích tăng $11^3-10^3=(11-10)(121+110+100)=331$ cm³."],
      en: ["A cube's edge grows from 10 cm to 11 cm. How many cubic centimetres of volume are added?", "Factor the difference of cubes to use the 1 cm difference in edge lengths.", "The increase is $11^3-10^3=(11-10)(121+110+100)=331$ cm³."],
    }, {
      answer: 91,
      vi: ["Hai hộp lập phương cạnh 4 dm và 3 dm có tổng thể tích bao nhiêu dm³? Dùng tổng hai lập phương.", "Tách nhân tử là tổng hai cạnh.", "$4^3+3^3=(4+3)(16-12+9)=91$ dm³."],
      en: ["Two cubic boxes have sides 4 dm and 3 dm. Use the sum of cubes to find their total volume in dm³.", "Factor out the sum of the sides.", "$4^3+3^3=(4+3)(16-12+9)=91$ dm³."],
    }],
    "Phân tích thành nhân tử": [{
      answer: 6,
      vi: ["Phân tích thành nhân tử để tìm nghiệm dương của $2x^3-72x=0$.", "Đặt nhân tử chung ra ngoài rồi tìm hiệu hai bình phương.", "Ta có $2x(x^2-36)=2x(x-6)(x+6)=0$. Các nghiệm là $0,6,-6$ nên nghiệm dương là 6."],
      en: ["Factor $2x^3-72x=0$ to find its positive root.", "Take out the common factor and look for a difference of squares.", "We get $2x(x^2-36)=2x(x-6)(x+6)=0$. The roots are $0,6,-6$, so the positive root is 6."],
    }, {
      answer: 5,
      vi: ["Tấm bìa diện tích $3x^2+10x+8$ cm² có chiều rộng $x+2$ cm và chiều dài 19 cm. Tìm $x$.", "Tách $10x=6x+4x$.", "Diện tích bằng $(x+2)(3x+4)$. Do $3x+4=19$ nên $x=5$."],
      en: ["A card of area $3x^2+10x+8$ cm² is $x+2$ cm wide and 19 cm long. Find $x$.", "Split $10x=6x+4x$.", "The area is $(x+2)(3x+4)$. Since $3x+4=19$, $x=5$."],
    }],
    "Lỗi hay gặp": [{
      answer: 48,
      vi: ["Mai tính diện tích hình vuông cạnh $8+3$ cm bằng $8^2+3^2$ cm². Mai tính thiếu bao nhiêu cm²?", "So sánh khai triển của $(a+b)^2$ với $a^2+b^2$.", "Mai bỏ sót hạng tử $2ab$. Phần diện tích thiếu là $2\\cdot8\\cdot3=48$ cm²."],
      en: ["Mai uses $8^2+3^2$ cm² for the area of a square of side $8+3$ cm. By how many cm² does she underestimate the area?", "Compare the expansion of $(a+b)^2$ with $a^2+b^2$.", "Mai left out the term $2ab$. The missing area is $2\\cdot8\\cdot3=48$ cm²."],
    }, {
      answer: 36,
      vi: ["Cắt bớt 4 cm mỗi chiều của tờ giấy vuông cạnh 10 cm. An tính diện tích còn lại là $10^2-4^2$. Diện tích đúng bằng bao nhiêu cm²?", "Bình phương độ dài cạnh mới.", "Cạnh mới là $10-4=6$ cm, nên diện tích là $6^2=36$ cm²."],
      en: ["A 10 cm square sheet loses 4 cm in each dimension. An claims its new area is $10^2-4^2$. Find the correct area in cm².", "Square the new side length.", "The new side is $10-4=6$ cm, so the area is $6^2=36$ cm²."],
    }],
    "Tính nhanh bằng hằng đẳng thức": [{
      answer: 39951,
      vi: ["Tính nhẩm $193\\cdot207$ bằng một hằng đẳng thức.", "Hai thừa số cách đều số tròn trăm nào?", "Ta có $(200-7)(200+7)=200^2-7^2=40000-49=39951$."],
      en: ["Use an algebraic identity to calculate $193\\cdot207$ mentally.", "Which multiple of 100 lies halfway between the factors?", "We have $(200-7)(200+7)=200^2-7^2=40000-49=39951$."],
    }, {
      answer: 9801,
      vi: ["Kho có 99 thùng, mỗi thùng 99 gói. Dùng bình phương một hiệu để nhẩm tổng số gói.", "Viết 99 gần số tròn trăm.", "$99^2=(100-1)^2=10000-200+1=9801$ gói."],
      en: ["A warehouse has 99 cartons of 99 packets each. Use the square of a difference to find the total mentally.", "Write 99 using the nearest hundred.", "$99^2=(100-1)^2=10000-200+1=9801$ packets."],
    }],
  },
};

export default bank;
