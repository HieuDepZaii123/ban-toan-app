import type { Applications } from "../types.ts";

const bank: Applications = {
  "Nguyên hàm": {
    "Nguyên hàm": [{
      answer: 4,
      vi: ["Tìm $a$ để $F(x)=ax^3+5x-8$ là một nguyên hàm của $f(x)=12x^2+5$.", "Lấy đạo hàm của $F$ rồi so sánh hệ số của $x^2$.", "Điều kiện $F'=f$ cho $3ax^2+5=12x^2+5$ với mọi $x$. Do đó $3a=12$ và $a=4$."],
      en: ["Find $a$ so that $F(x)=ax^3+5x-8$ is an antiderivative of $f(x)=12x^2+5$.", "Differentiate $F$ and compare the coefficients of $x^2$.", "The condition $F'=f$ gives $3ax^2+5=12x^2+5$ for every $x$. Thus $3a=12$ and $a=4$."],
    }, {
      answer: 17,
      vi: ["Xe có vận tốc 4t − 1 m/s và tọa độ ban đầu 2 m. Tìm tọa độ theo mét sau 3 giây.", "Lấy nguyên hàm vận tốc rồi dùng điều kiện đầu.", "$s(t)=2t^2-t+2$ nên s(3) = 18 − 3 + 2 = 17."],
      en: ["A cart has velocity 4t − 1 m/s and initial position 2 m. Find its position in meters after 3 seconds.", "Integrate velocity and apply the initial condition.", "$s(t)=2t^2-t+2$, so s(3) = 18 − 3 + 2 = 17."],
    }],
    "Sai khác một hằng số": [{
      answer: 17,
      vi: ["Hai nguyên hàm $F,G$ của cùng một hàm trên $\\mathbb R$ thỏa $F(1)=8$, $G(1)=3$ và $G(4)=12$. Tìm $F(4)$.", "Hiệu $F-G$ không đổi trên toàn trục số.", "Ta có $F-G=8-3=5$. Do đó $F(4)=G(4)+5=17$."],
      en: ["Two antiderivatives $F,G$ of the same function on $\\mathbb R$ satisfy $F(1)=8$, $G(1)=3$ and $G(4)=12$. Find $F(4)$.", "The difference $F-G$ is constant on the real line.", "We have $F-G=8-3=5$. Thus $F(4)=G(4)+5=17$."],
    }, {
      answer: 9,
      vi: ["Hai bộ đếm F, G có cùng đạo hàm trên mọi thời điểm. F(0) = 12, G(0) = 6 và F(4) + G(4) = 24. Tìm G(4).", "Hiệu hai bộ đếm không đổi.", "F(4) − G(4) = 6 nên G(4) = (24 − 6)/2 = 9."],
      en: ["Two counters F and G have equal derivatives at all times. F(0) = 12, G(0) = 6 and F(4) + G(4) = 24. Find G(4).", "Their difference stays constant.", "F(4) − G(4) = 6 gives G(4) = (24 − 6)/2 = 9."],
    }],
    "Bảng nguyên hàm cơ bản": [{
      answer: 9,
      vi: ["Cho $F'(x)=7/x$ trên $x>0$ và $F(1)=2$. Tính $F(e)$.", "Dùng nguyên hàm của $1/x$ trên nửa trục dương.", "Ta có $F(x)=7\\ln x+C$. Vì $\\ln1=0$ nên $C=2$. Suy ra $F(e)=7+2=9$."],
      en: ["Let $F'(x)=7/x$ for $x>0$ with $F(1)=2$. Find $F(e)$.", "Use the antiderivative of $1/x$ on the positive half-line.", "We get $F(x)=7\\ln x+C$. Since $\\ln1=0$, we have $C=2$. Hence $F(e)=7+2=9$."],
    }, {
      answer: 8,
      vi: ["Một vật có vận tốc $3\\sin t$ m/s, tọa độ ban đầu 5 m. Tìm tọa độ theo mét lúc $t=\\pi/2$ giây.", "Nguyên hàm sin là âm cos.", "$s(t)=-3\\cos t+C$. Từ s(0) = 5 được C = 8 nên $s(\\pi/2)=8$."],
      en: ["An object moves at $3\\sin t$ m/s from position 5 m. Find its position in meters at $t=\\pi/2$ seconds.", "An antiderivative of sine is negative cosine.", "$s(t)=-3\\cos t+C$. Since s(0) = 5, C = 8 and $s(\\pi/2)=8$."],
    }],
    "Tính tuyến tính": [{
      answer: 21,
      vi: ["Bể có 5 lít nước lúc $t=0$. Nước chảy vào với lưu lượng $3t^2+4t$ lít/phút và không chảy ra. Sau 2 phút bể có bao nhiêu lít?", "Tìm nguyên hàm từng hạng tử và dùng lượng nước ban đầu để xác định hằng số.", "Thể tích là $V(t)=t^3+2t^2+5$. Sau 2 phút, $V(2)=8+8+5=21$ lít."],
      en: ["A tank starts with 5 litres of water at $t=0$. Water flows in at $3t^2+4t$ litres per minute with no outflow. How many litres are in the tank after 2 minutes?", "Integrate each term and use the initial volume to set the constant.", "The volume is $V(t)=t^3+2t^2+5$. After 2 minutes, $V(2)=8+8+5=21$ litres."],
    }, {
      answer: 19,
      vi: ["Trong một giờ, một bơm cấp 11 lít và một van xả 3 lít. Nếu dùng hai bơm giống hệt cùng một van, tích phân lưu lượng ròng trong giờ đó bằng bao nhiêu lít?", "Dùng tính tuyến tính cho tổng lưu lượng.", "Lượng nước ròng là 2 × 11 − 3 = 19 lít."],
      en: ["Over an hour one pump adds 11 liters and a valve drains 3. With two identical pumps and one valve, what is the integral of net flow in liters over that hour?", "Apply linearity to the combined rates.", "Net water added is 2 × 11 − 3 = 19 liters."],
    }],
    "Biến trong là bậc nhất": [{
      answer: 3,
      vi: ["Một vật có vận tốc $12\\cos(4t)$ m/s và tọa độ ban đầu bằng 0. Tìm tọa độ theo mét sau $\\pi/8$ giây.", "Khi lấy nguyên hàm, chia cho hệ số của $t$ bên trong hàm cosin.", "Tọa độ là $s(t)=3\\sin(4t)$ vì $s(0)=0$. Do đó $s(\\pi/8)=3\\sin(\\pi/2)=3$ m."],
      en: ["An object has velocity $12\\cos(4t)$ m/s and starts at position zero. Find its position in metres after $\\pi/8$ seconds.", "When integrating, divide by the coefficient of $t$ inside the cosine.", "Position is $s(t)=3\\sin(4t)$ since $s(0)=0$. Thus $s(\\pi/8)=3\\sin(\\pi/2)=3$ m."],
    }, {
      answer: 4,
      vi: ["Tính $\\int_0^{(3e-3)/2}8/(2t+3)\\,dt$.", "Nguyên hàm chứa logarit của mẫu.", "Giá trị là $4[\\ln(3e)-\\ln3]=4$."],
      en: ["Evaluate $\\int_0^{(3e-3)/2}8/(2t+3)\\,dt$.", "Use the logarithm of the denominator.", "The value is $4[\\ln(3e)-\\ln3]=4$."],
    }],
  },
  "Tích phân xác định và định lí cơ bản": {
    "Công thức Newton–Leibniz": [{
      answer: 30,
      vi: ["Một máy bơm có lưu lượng $3t^2+2$ lít/phút. Máy bơm được bao nhiêu lít từ $t=1$ đến $t=3$ phút?", "Dùng hiệu hai giá trị của một nguyên hàm tại thời điểm cuối và đầu.", "Một nguyên hàm là $t^3+2t$. Lượng nước bơm được là $(27+6)-(1+2)=30$ lít."],
      en: ["A pump delivers $3t^2+2$ litres per minute. How many litres does it deliver from $t=1$ to $t=3$ minutes?", "Subtract the initial value of an antiderivative from its final value.", "An antiderivative is $t^3+2t$. The volume delivered is $(27+6)-(1+2)=30$ litres."],
    }, {
      answer: 4,
      vi: ["Một bơm có lưu lượng 2t lít/phút. Từ t = 1 phút đến t = b phút bơm được 15 lít. Tìm b.", "Lấy hiệu nguyên hàm tại hai cận.", "$b^2-1=15$ và b > 1 nên b = 4."],
      en: ["A pump delivers 2t liters/minute. It pumps 15 liters from t = 1 minute to t = b minutes. Find b.", "Subtract antiderivative values.", "$b^2-1=15$ with b > 1 gives b = 4."],
    }],
    "Ý nghĩa là diện tích có dấu": [{
      answer: -3,
      vi: ["Đồ thị $f$ trên một đoạn tạo với trục hoành hai tam giác. Tam giác phía trên có đáy 2, cao 3. Tam giác phía dưới có đáy 3, cao 4. Tính tích phân của $f$ từ trái sang phải trên đoạn đó.", "Tính diện tích từng tam giác rồi xét dấu theo vị trí so với trục hoành.", "Phần trên đóng góp $2\\cdot3/2=3$. Phần dưới đóng góp $-3\\cdot4/2=-6$. Tích phân bằng $3-6=-3$."],
      en: ["The graph of $f$ and the horizontal axis form two triangles on an interval. The upper one has base 2 and height 3. The lower one has base 3 and height 4. Find the integral from left to right over that interval.", "Find each triangle's area and assign its sign according to its position.", "The upper triangle contributes $2\\cdot3/2=3$. The lower one contributes $-3\\cdot4/2=-6$. The integral is $3-6=-3$."],
    }, {
      answer: -2,
      vi: ["Băng chuyền chạy với vận tốc 2 m/s trong 3 giây rồi −4 m/s trong 2 giây. Tính tích phân vận tốc theo mét.", "Dùng hai hình chữ nhật có dấu.", "Độ dời là 2 × 3 − 4 × 2 = −2 m."],
      en: ["A conveyor runs at 2 m/s for 3 seconds and −4 m/s for 2 seconds. Integrate velocity over this time in meters.", "Use two signed rectangles.", "Displacement is 2 × 3 − 4 × 2 = −2 m."],
    }],
    "Các tính chất": [{
      answer: -7,
      vi: ["Biết $\\int_0^5 f(x)\\,dx=12$ và $\\int_0^2 f(x)\\,dx=5$. Tính $\\int_5^2 f(x)\\,dx$.", "Tách tích phân dài tại 2 và để ý thứ tự hai cận cần tìm.", "Ta có $\\int_2^5 f(x)\\,dx=12-5=7$. Đảo cận làm đổi dấu, nên kết quả là $-7$."],
      en: ["Given $\\int_0^5 f(x)\\,dx=12$ and $\\int_0^2 f(x)\\,dx=5$, find $\\int_5^2 f(x)\\,dx$.", "Split the longer integral at 2 and check the requested order of the limits.", "We have $\\int_2^5 f(x)\\,dx=12-5=7$. Reversing the limits changes the sign, giving $-7$."],
    }, {
      answer: 22,
      vi: ["Biết $\\int_1^5 f(x)\\,dx=10$. Tính $\\int_1^5(3f(x)-2)\\,dx$.", "Tách tích phân hằng số.", "Giá trị là 3 × 10 − 2 × (5 − 1) = 22."],
      en: ["Given $\\int_1^5 f(x)\\,dx=10$, find $\\int_1^5(3f(x)-2)\\,dx$.", "Separate the constant term.", "The result is 3 × 10 − 2 × (5 − 1) = 22."],
    }],
    "Giá trị trung bình": [{
      answer: 23,
      vi: ["Nhiệt độ phòng sau $t$ giờ là $T(t)=20+t^2$ °C. Tính nhiệt độ trung bình trong 3 giờ đầu theo °C.", "Chia tích phân của nhiệt độ cho thời gian theo dõi.", "Nhiệt độ trung bình là $\\frac13[20t+t^3/3]_0^3=(60+9)/3=23$ °C."],
      en: ["Room temperature after $t$ hours is $T(t)=20+t^2$ °C. Find the average temperature in °C over the first 3 hours.", "Divide the integral of temperature by the observation time.", "The average temperature is $\\frac13[20t+t^3/3]_0^3=(60+9)/3=23$ °C."],
    }, {
      answer: 30,
      vi: ["Từ giờ thứ 2 đến giờ thứ 6, tích phân công suất tiêu thụ là 120 kWh. Công suất trung bình bằng bao nhiêu kW?", "Chia cho độ dài khoảng thời gian.", "Công suất trung bình là 120/(6 − 2) = 30 kW."],
      en: ["From hour 2 to hour 6 the integral of power consumption is 120 kWh. Find average power in kW.", "Divide by the interval length.", "Average power is 120/(6 − 2) = 30 kW."],
    }],
    "Diện tích có dấu": [{
      answer: 12,
      vi: ["Đồ thị có tổng diện tích các miền phía trên trục hoành là 18. Tích phân từ trái sang phải trên toàn đoạn bằng 6. Tổng diện tích các miền phía dưới trục hoành bằng bao nhiêu?", "Gọi diện tích cần tìm là $B$ và viết tích phân theo $B$.", "Phần dưới đóng góp $-B$, nên $18-B=6$. Do đó $B=12$ đơn vị diện tích."],
      en: ["The regions above the horizontal axis have total area 18. The integral from left to right over the whole interval is 6. What is the total area below the axis?", "Let $B$ denote the unknown area and express the integral in terms of $B$.", "The lower regions contribute $-B$, so $18-B=6$. Thus $B=12$ square units."],
    }, {
      answer: 15,
      vi: ["Tổng diện tích hình học giữa đồ thị và trục hoành là 24. Tích phân từ trái sang phải bằng 6. Diện tích phía trên trục hoành bằng bao nhiêu?", "Cộng tổng diện tích và diện tích có dấu.", "Gọi hai diện tích là P, N. Vì P + N = 24 và P − N = 6 nên P = 15."],
      en: ["Total area between a graph and the x-axis is 24. Its left-to-right integral is 6. How much area lies above the axis?", "Add the total and signed areas.", "For areas P and N, P + N = 24 and P − N = 6 give P = 15."],
    }],
  },
  "Phương pháp đổi biến số": {
    "Nguyên tắc": [{
      answer: 3,
      vi: ["Tìm $k$ để $F(x)=k\\ln(x^2+1)$ là nguyên hàm của $6x/(x^2+1)$.", "Đặt $u=x^2+1$ rồi biểu diễn $6x\\,dx$ theo $du$.", "Vì $du=2x\\,dx$ nên tích phân trở thành $3\\int du/u=3\\ln(x^2+1)+C$. Vậy $k=3$."],
      en: ["Find $k$ so that $F(x)=k\\ln(x^2+1)$ is an antiderivative of $6x/(x^2+1)$.", "Set $u=x^2+1$ and express $6x\\,dx$ in terms of $du$.", "Since $du=2x\\,dx$, the integral becomes $3\\int du/u=3\\ln(x^2+1)+C$. Hence $k=3$."],
    }, {
      answer: 4,
      vi: ["Đặt $u=x^3+2$ để viết $\\int12x^2\\cos(x^3+2)\\,dx=k\\int\\cos u\\,du$. Tìm k.", "Tính du.", "$du=3x^2dx$ nên $12x^2dx=4du$, tức k = 4."],
      en: ["Set $u=x^3+2$ to write $\\int12x^2\\cos(x^3+2)\\,dx=k\\int\\cos u\\,du$. Find k.", "Compute du.", "$du=3x^2dx$, so $12x^2dx=4du$ and k = 4."],
    }],
    "Với tích phân xác định": [{
      answer: 122 / 3,
      vi: ["Tính $\\int_0^3 2x\\sqrt{x^2+16}\\,dx$ bằng cách đổi biến và đổi cận.", "Đặt $u=x^2+16$. Tính giá trị của $u$ tại cả hai cận của $x$.", "Với $du=2x\\,dx$, cận mới là 16 và 25. Tích phân bằng $\\int_{16}^{25}\\sqrt u\\,du=\\frac23(125-64)=122/3$."],
      en: ["Evaluate $\\int_0^3 2x\\sqrt{x^2+16}\\,dx$ by changing the variable and limits.", "Set $u=x^2+16$. Evaluate $u$ at both endpoints for $x$.", "With $du=2x\\,dx$, the new limits are 16 and 25. The integral is $\\int_{16}^{25}\\sqrt u\\,du=\\frac23(125-64)=122/3$."],
    }, {
      answer: 1 / 2,
      vi: ["Tính $\\int_1^e \\frac{\\ln x}{x}\\,dx$ bằng đổi biến.", "Đặt $u=\\ln x$.", "Cận mới là 0 và 1. Tích phân là $\\int_0^1u\\,du=1/2$."],
      en: ["Use substitution to evaluate $\\int_1^e \\frac{\\ln x}{x}\\,dx$.", "Set $u=\\ln x$.", "New bounds are 0 and 1. The integral becomes $\\int_0^1u\\,du=1/2$."],
    }],
  },
  "Tích phân từng phần": {
    "Công thức": [{
      answer: -2,
      vi: ["Tính $\\int_0^\\pi x\\cos x\\,dx$ bằng phương pháp tích phân từng phần.", "Chọn $u=x$ và $dv=\\cos x\\,dx$ rồi tính số hạng ở hai cận.", "Với $v=\\sin x$, ta có $[x\\sin x]_0^\\pi-\\int_0^\\pi\\sin x\\,dx=0-2=-2$."],
      en: ["Evaluate $\\int_0^\\pi x\\cos x\\,dx$ by integration by parts.", "Take $u=x$ and $dv=\\cos x\\,dx$, then evaluate the boundary term.", "With $v=\\sin x$, we get $[x\\sin x]_0^\\pi-\\int_0^\\pi\\sin x\\,dx=0-2=-2$."],
    }, {
      answer: 1,
      vi: ["Tính $\\int_0^1 te^t\\,dt$ bằng tích phân từng phần.", "Chọn u = t.", "Nguyên hàm là $(t-1)e^t$. Hiệu hai giá trị là 0 − (−1) = 1."],
      en: ["Evaluate $\\int_0^1 te^t\\,dt$ by parts.", "Choose u = t.", "An antiderivative is $(t-1)e^t$. The difference is 0 − (−1) = 1."],
    }],
    "Chọn phần để lấy đạo hàm": [{
      answer: 1,
      vi: ["Tính $\\int_1^e\\ln x\\,dx$ bằng cách chọn phần thích hợp để lấy đạo hàm.", "Viết $\\ln x=1\\cdot\\ln x$ và xét xem đạo hàm của logarit giúp đơn giản hóa tích phân ra sao.", "Đặt $u=\\ln x$, $dv=dx$ thì $v=x$ và $v\\,du=dx$. Kết quả là $[x\\ln x-x]_1^e=0-(-1)=1$."],
      en: ["Evaluate $\\int_1^e\\ln x\\,dx$ by choosing a suitable factor to differentiate.", "Write $\\ln x=1\\cdot\\ln x$ and consider how differentiating the logarithm simplifies the integral.", "Set $u=\\ln x$ and $dv=dx$. Then $v=x$ and $v\\,du=dx$. The result is $[x\\ln x-x]_1^e=0-(-1)=1$."],
    }, {
      answer: 2,
      choices: { vi: ["$x^2$", "$x$", "$\\ln x$"], en: ["$x^2$", "$x$", "$\\ln x$"] },
      vi: ["Để tính $\\int x^2\\ln x\\,dx$ với x > 0 bằng từng phần một lần rồi chỉ còn đa thức, nên chọn u nào để lấy đạo hàm?", "Đạo hàm nào loại bỏ logarit?", "Với $u=\\ln x$, ta có $v=x^3/3$ nên $v\\,du=x^2dx/3$."],
      en: ["For $\\int x^2\\ln x\\,dx$ with x > 0, which u leaves only a polynomial after one integration by parts?", "Which derivative removes the logarithm?", "With $u=\\ln x$, $v=x^3/3$ gives $v\\,du=x^2dx/3$."],
    }],
    "Áp dụng lặp lại": [{
      answer: -2,
      vi: ["Biết $\\int_0^\\pi x^2\\cos x\\,dx=k\\pi$. Dùng tích phân từng phần hai lần để tìm $k$.", "Mỗi lần hãy lấy đạo hàm của thừa số đa thức để giảm bậc.", "Lần đầu thu được $-2\\int_0^\\pi x\\sin x\\,dx$. Lần hai cho $-2[-x\\cos x+\\sin x]_0^\\pi=-2\\pi$, nên $k=-2$."],
      en: ["Given $\\int_0^\\pi x^2\\cos x\\,dx=k\\pi$, use integration by parts twice to find $k$.", "Differentiate the polynomial factor each time to lower its degree.", "The first step gives $-2\\int_0^\\pi x\\sin x\\,dx$. The second gives $-2[-x\\cos x+\\sin x]_0^\\pi=-2\\pi$, so $k=-2$."],
    }, {
      answer: 2,
      vi: ["Cho $F(x)=-(x^2+2x+k)e^{-x}$ là nguyên hàm của $x^2e^{-x}$. Dùng từng phần hai lần để tìm k.", "Mỗi lần lấy đạo hàm đa thức.", "Hai lần từng phần cho $-x^2e^{-x}-2xe^{-x}-2e^{-x}+C$ nên k = 2."],
      en: ["Let $F(x)=-(x^2+2x+k)e^{-x}$ be an antiderivative of $x^2e^{-x}$. Use parts twice to find k.", "Differentiate the polynomial each time.", "Two steps give $-x^2e^{-x}-2xe^{-x}-2e^{-x}+C$, so k = 2."],
    }],
  },
  "Diện tích hình phẳng": {
    "Diện tích dưới một đồ thị": [{
      answer: 16 / 3,
      vi: ["Tính diện tích miền giới hạn bởi $y=x^2-4$, trục hoành và hai đường $x=0$, $x=2$.", "Xét xem đồ thị nằm ở phía nào của trục hoành trong khoảng này.", "Vì $x^2-4\\le0$ trên $[0,2]$, diện tích là $\\int_0^2(4-x^2)\\,dx=8-8/3=16/3$."],
      en: ["Find the area bounded by $y=x^2-4$, the horizontal axis and the lines $x=0$ and $x=2$.", "Check which side of the horizontal axis the curve lies on over this interval.", "Since $x^2-4\\le0$ on $[0,2]$, the area is $\\int_0^2(4-x^2)\\,dx=8-8/3=16/3$."],
    }, {
      answer: 64 / 3,
      vi: ["Tấm gỗ có chiều cao $\\sqrt{2x}$ dm từ x = 0 đến x = 8 dm. Tính diện tích theo dm².", "Đưa hằng số ra ngoài tích phân.", "$\\int_0^8\\sqrt{2x}\\,dx=[(2x)^{3/2}/3]_0^8=64/3$."],
      en: ["A panel has height $\\sqrt{2x}$ dm from x = 0 to x = 8 dm. Find its area in dm².", "Pull the constant factor outside the integral.", "$\\int_0^8\\sqrt{2x}\\,dx=[(2x)^{3/2}/3]_0^8=64/3$."],
    }],
    "Diện tích giữa hai đồ thị": [{
      answer: 4 / 3,
      vi: ["Một tấm trang trí có hai mép $y=2x$ và $y=x^2$ nối nhau tại hai giao điểm. Tính diện tích tấm theo cm² nếu hai trục đều đo bằng cm.", "Giải phương trình giao điểm rồi lấy hàm phía trên trừ hàm phía dưới.", "Từ $2x=x^2$ suy ra $x=0$ hoặc $x=2$. Đường thẳng ở trên giữa hai điểm, nên diện tích là $\\int_0^2(2x-x^2)\\,dx=4-8/3=4/3$ cm²."],
      en: ["A decorative panel has edges $y=2x$ and $y=x^2$ joined at their two intersections. Find its area in cm² if both axes are in cm.", "Solve for the intersections, then subtract the lower curve from the upper one.", "The equation $2x=x^2$ gives $x=0$ or $x=2$. The line lies above the parabola between them, so the area is $\\int_0^2(2x-x^2)\\,dx=4-8/3=4/3$ cm²."],
    }, {
      answer: 32 / 3,
      vi: ["Cửa sổ có mép trên $y=5-x^2$ và mép dưới y = 1, đơn vị mét. Tính diện tích theo m² giữa hai giao điểm.", "Tìm giao điểm và dùng đối xứng.", "Hai mép gặp nhau tại x = ±2. Diện tích là $2\\int_0^2(4-x^2)\\,dx=32/3$."],
      en: ["A window has top $y=5-x^2$ and bottom y = 1 in meters. Find its area in m² between the intersections.", "Find intersections and use symmetry.", "The edges meet at x = ±2. Area is $2\\int_0^2(4-x^2)\\,dx=32/3$."],
    }],
    "Bỏ dấu giá trị tuyệt đối": [{
      answer: 13,
      vi: ["Tính diện tích giữa $y=x$ và $y=4-x$ trên đoạn $[0,5]$.", "Tách tích phân của $|2x-4|$ tại điểm hai đường đổi vị trí trên và dưới.", "Hai đường cắt nhau tại $x=2$. Diện tích là $\\int_0^2(4-2x)\\,dx+\\int_2^5(2x-4)\\,dx=4+9=13$."],
      en: ["Find the area between $y=x$ and $y=4-x$ on $[0,5]$.", "Split the integral of $|2x-4|$ where the lines exchange positions.", "The lines cross at $x=2$. The area is $\\int_0^2(4-2x)\\,dx+\\int_2^5(2x-4)\\,dx=4+9=13$."],
    }, {
      answer: 2,
      vi: ["Tính $\\int_0^2|x^2-1|\\,dx$.", "Tách tại nghiệm trong đoạn.", "$\\int_0^1(1-x^2)\\,dx+\\int_1^2(x^2-1)\\,dx=2/3+4/3=2$."],
      en: ["Evaluate $\\int_0^2|x^2-1|\\,dx$.", "Split at the root inside the interval.", "$\\int_0^1(1-x^2)\\,dx+\\int_1^2(x^2-1)\\,dx=2/3+4/3=2$."],
    }],
  },
  "Thể tích khối tròn xoay và các ứng dụng khác": {
    "Quay quanh trục hoành": [{
      answer: 9,
      vi: ["Quay miền dưới $y=x$ trên $[0,3]$ quanh trục hoành. Nếu thể tích khối tạo thành là $k\\pi$ cm³ với hai trục đo bằng cm, tìm $k$.", "Mỗi lát cắt vuông góc với trục hoành là một đĩa bán kính $x$.", "Thể tích là $\\pi\\int_0^3x^2\\,dx=\\pi[x^3/3]_0^3=9\\pi$ cm³. Vậy $k=9$."],
      en: ["Rotate the region under $y=x$ on $[0,3]$ about the horizontal axis. Both axes are in cm. If the volume is $k\\pi$ cm³, find $k$.", "Each cross section perpendicular to the horizontal axis is a disc of radius $x$.", "The volume is $\\pi\\int_0^3x^2\\,dx=\\pi[x^3/3]_0^3=9\\pi$ cm³. Thus $k=9$."],
    }, {
      answer: 8,
      vi: ["Tiện khối gỗ bằng cách quay miền dưới $y=\\sqrt x$ trên [0, 4] quanh trục hoành, đơn vị cm. Thể tích bằng bao nhiêu lần π cm³?", "Bình phương bán kính từng lát.", "$V/\\pi=\\int_0^4x\\,dx=4^2/2=8$."],
      en: ["Turn a wood blank by revolving the region under $y=\\sqrt x$ on [0, 4] about the x-axis, in cm. Find the volume in multiples of π cm³.", "Square each disk radius.", "$V/\\pi=\\int_0^4x\\,dx=4^2/2=8$."],
    }],
    "Quãng đường và độ dời": [{
      answer: 10,
      vi: ["Một xe đồ chơi có vận tốc $v(t)=2t-6$ m/s. Trong 4 giây đầu xe đi được tổng cộng bao nhiêu mét?", "Xác định thời điểm đổi chiều rồi tích phân tốc độ $|v(t)|$ trên từng phần.", "Xe đổi chiều tại $t=3$. Quãng đường là $\\int_0^3(6-2t)\\,dt+\\int_3^4(2t-6)\\,dt=9+1=10$ m."],
      en: ["A toy car has velocity $v(t)=2t-6$ m/s. How many metres does it travel in total during the first 4 seconds?", "Locate the change of direction, then integrate speed $|v(t)|$ on each part.", "The car reverses at $t=3$. The distance is $\\int_0^3(6-2t)\\,dt+\\int_3^4(2t-6)\\,dt=9+1=10$ m."],
    }, {
      answer: 6,
      vi: ["Robot đi thẳng với vận tốc 5 m/s trong 2 giây rồi −3 m/s trong 1 giây. Quãng đường vượt độ lớn độ dời bao nhiêu mét?", "So sánh tích phân tốc độ và tích phân vận tốc.", "Quãng đường là 10 + 3 = 13 m. Độ dời là 10 − 3 = 7 m. Hiệu là 6 m."],
      en: ["A robot moves at 5 m/s for 2 seconds and then −3 m/s for 1 second. By how many meters does distance exceed displacement magnitude?", "Compare the integrals of speed and velocity.", "Distance is 10 + 3 = 13 m. Displacement is 10 − 3 = 7 m. The gap is 6 m."],
    }],
  },
  "Tổng Riemann và sai số khi tính gần đúng": {
    "Tổng Riemann trên lưới đều": [{
      answer: 2,
      vi: ["Chia đoạn $[2,14]$ thành 6 khoảng đều. Bề rộng mỗi hình chữ nhật là bao nhiêu?","Chia độ dài đoạn cho số khoảng.","Ta được $(14-2)/6=2$."],
      en: ["Divide $[2,14]$ into six equal parts. What is the rectangle width?","Divide the interval length by six.","The width is $(14-2)/6=2$."],
    }, {
      answer: 12,
      vi: ["Lấy mẫu lưu lượng từ phút 3 đến phút 9 với bước 0,5 phút. Tổng Riemann dùng bao nhiêu khoảng?", "Chia thời lượng cho độ rộng bước.", "Số khoảng là (9 − 3)/0,5 = 12."],
      en: ["Sample flow from minute 3 to minute 9 every 0.5 minute. How many intervals enter the Riemann sum?", "Divide duration by step width.", "There are (9 − 3)/0.5 = 12 intervals."],
    }],
    "Từ tổng đến tích phân": [{
      answer: 9,
      vi: ["Các tổng Riemann của $2x$ trên $[0,3]$ tiến tới số nào khi chia đều ngày càng mịn?","Tính tích phân của hàm liên tục.","Nguyên hàm là $x^2$, nên giới hạn bằng $3^2-0^2=9$."],
      en: ["What is the limit of uniform Riemann sums for $2x$ on $[0,3]$?","Integrate the continuous function.","An antiderivative is $x^2$, giving $3^2-0^2=9$."],
    }, {
      answer: 1 / 3,
      vi: ["Tìm giới hạn của $\\frac1n\\sum_{i=1}^n(i/n)^2$ khi n tiến tới vô hạn.", "Nhận ra tổng phải trên [0, 1].", "Giới hạn là $\\int_0^1x^2\\,dx=1/3$."],
      en: ["Find the limit of $\\frac1n\\sum_{i=1}^n(i/n)^2$ as n tends to infinity.", "Identify a right sum on [0, 1].", "The limit is $\\int_0^1x^2\\,dx=1/3$."],
    }],
    "Kẹp tích phân bằng hai tổng": [{
      answer: 3,
      vi: ["Với $f(x)=3x$ trên $[0,2]$ và 4 khoảng đều, tính $R_4-L_4$.","Các giá trị bên trong triệt tiêu.","Ta có $h=1/2$ nên hiệu là $(6-0)/2=3$."],
      en: ["For $f(x)=3x$ on $[0,2]$ with four equal parts, find $R_4-L_4$.","Interior terms cancel.","The width is $1/2$, so the difference is $(6-0)/2=3$."],
    }, {
      answer: 0,
      choices: { vi: ["Tổng phải", "Tổng trái", "Cả hai"], en: ["Right sum", "Left sum", "Both"] },
      vi: ["Lưu lượng giảm nghiêm ngặt. Trên cùng lưới đều, tổng nào đánh giá thấp lượng nước thực tế?", "So sánh mỗi mẫu với các giá trị trước nó.", "Mẫu ở đầu phải là nhỏ nhất trên mỗi khoảng nên tổng phải thấp hơn tích phân."],
      en: ["Flow strictly decreases. On the same uniform grid, which sum underestimates total water?", "Compare each sample to preceding values.", "The right endpoint gives each interval’s minimum, so the right sum lies below the integral."],
    }],
    "Bốn hình chữ nhật": [{
      answer: 14,
      vi: ["Tính tổng trái của $x^2$ trên $[0,4]$ với 4 khoảng đều.","Lấy các đầu trái 0, 1, 2, 3.","Bề rộng là 1 nên tổng bằng $0+1+4+9=14$."],
      en: ["Find the left sum for $x^2$ on $[0,4]$ with four equal parts.","Use the left endpoints 0, 1, 2, 3.","The width is 1, so the sum is $0+1+4+9=14$."],
    }, {
      answer: 32,
      vi: ["Dùng 4 hình chữ nhật đều lấy mẫu tại trung điểm để ước tính $\\int_0^8x\\,dx$.", "Tìm tâm mỗi khoảng rộng 2.", "Tổng là 2 × (1 + 3 + 5 + 7) = 32."],
      en: ["Use four equal midpoint rectangles to estimate $\\int_0^8x\\,dx$.", "Locate the centers of intervals of width 2.", "The sum is 2 × (1 + 3 + 5 + 7) = 32."],
    }],
    "Quy tắc hình thang": [{
      answer: 17,
      vi: ["Trên cùng lưới đều, tổng trái là 14, tổng phải là 20. Tính tổng hình thang.","Lấy trung bình hai tổng.","Kết quả là $(14+20)/2=17$."],
      en: ["On one uniform grid the left sum is 14 and the right sum is 20. Find the trapezoidal sum.","Average the two sums.","This gives $(14+20)/2=17$."],
    }, {
      answer: 20,
      vi: ["Tại các phút 0, 2, 4, lưu lượng lần lượt là 2, 6, 6 lít/phút. Ước tính tổng số lít theo quy tắc hình thang.", "Mẫu ở giữa được tính hai lần.", "Tổng là 2 × (2 + 2 × 6 + 6)/2 = 20 lít."],
      en: ["Flow at minutes 0, 2, 4 is 2, 6, 6 liters/minute. Estimate total liters by the trapezoidal rule.", "Count the middle sample twice.", "The estimate is 2 × (2 + 2 × 6 + 6)/2 = 20 liters."],
    }],
  },
};

export default bank;
