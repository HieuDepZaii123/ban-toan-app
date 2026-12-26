import type { Applications } from "../types.ts";

const bank: Applications = {
  "Nguyên hàm": {
    "Nguyên hàm": {
      answer: 4,
      vi: ["Tìm $a$ để $F(x)=ax^3+5x-8$ là một nguyên hàm của $f(x)=12x^2+5$.", "Lấy đạo hàm của $F$ rồi so sánh hệ số của $x^2$.", "Điều kiện $F'=f$ cho $3ax^2+5=12x^2+5$ với mọi $x$. Do đó $3a=12$ và $a=4$."],
      en: ["Find $a$ so that $F(x)=ax^3+5x-8$ is an antiderivative of $f(x)=12x^2+5$.", "Differentiate $F$ and compare the coefficients of $x^2$.", "The condition $F'=f$ gives $3ax^2+5=12x^2+5$ for every $x$. Thus $3a=12$ and $a=4$."],
    },
    "Sai khác một hằng số": {
      answer: 17,
      vi: ["Hai nguyên hàm $F,G$ của cùng một hàm trên $\\mathbb R$ thỏa $F(1)=8$, $G(1)=3$ và $G(4)=12$. Tìm $F(4)$.", "Hiệu $F-G$ không đổi trên toàn trục số.", "Ta có $F-G=8-3=5$. Do đó $F(4)=G(4)+5=17$."],
      en: ["Two antiderivatives $F,G$ of the same function on $\\mathbb R$ satisfy $F(1)=8$, $G(1)=3$ and $G(4)=12$. Find $F(4)$.", "The difference $F-G$ is constant on the real line.", "We have $F-G=8-3=5$. Thus $F(4)=G(4)+5=17$."],
    },
    "Bảng nguyên hàm cơ bản": {
      answer: 9,
      vi: ["Cho $F'(x)=7/x$ trên $x>0$ và $F(1)=2$. Tính $F(e)$.", "Dùng nguyên hàm của $1/x$ trên nửa trục dương.", "Ta có $F(x)=7\\ln x+C$. Vì $\\ln1=0$ nên $C=2$. Suy ra $F(e)=7+2=9$."],
      en: ["Let $F'(x)=7/x$ for $x>0$ with $F(1)=2$. Find $F(e)$.", "Use the antiderivative of $1/x$ on the positive half-line.", "We get $F(x)=7\\ln x+C$. Since $\\ln1=0$, we have $C=2$. Hence $F(e)=7+2=9$."],
    },
    "Tính tuyến tính": {
      answer: 21,
      vi: ["Bể có 5 lít nước lúc $t=0$. Nước chảy vào với lưu lượng $3t^2+4t$ lít/phút và không chảy ra. Sau 2 phút bể có bao nhiêu lít?", "Tìm nguyên hàm từng hạng tử và dùng lượng nước ban đầu để xác định hằng số.", "Thể tích là $V(t)=t^3+2t^2+5$. Sau 2 phút, $V(2)=8+8+5=21$ lít."],
      en: ["A tank starts with 5 litres of water at $t=0$. Water flows in at $3t^2+4t$ litres per minute with no outflow. How many litres are in the tank after 2 minutes?", "Integrate each term and use the initial volume to set the constant.", "The volume is $V(t)=t^3+2t^2+5$. After 2 minutes, $V(2)=8+8+5=21$ litres."],
    },
    "Biến trong là bậc nhất": {
      answer: 3,
      vi: ["Một vật có vận tốc $12\\cos(4t)$ m/s và tọa độ ban đầu bằng 0. Tìm tọa độ theo mét sau $\\pi/8$ giây.", "Khi lấy nguyên hàm, chia cho hệ số của $t$ bên trong hàm cosin.", "Tọa độ là $s(t)=3\\sin(4t)$ vì $s(0)=0$. Do đó $s(\\pi/8)=3\\sin(\\pi/2)=3$ m."],
      en: ["An object has velocity $12\\cos(4t)$ m/s and starts at position zero. Find its position in metres after $\\pi/8$ seconds.", "When integrating, divide by the coefficient of $t$ inside the cosine.", "Position is $s(t)=3\\sin(4t)$ since $s(0)=0$. Thus $s(\\pi/8)=3\\sin(\\pi/2)=3$ m."],
    },
  },
  "Tích phân xác định và định lí cơ bản": {
    "Công thức Newton–Leibniz": {
      answer: 30,
      vi: ["Một máy bơm có lưu lượng $3t^2+2$ lít/phút. Máy bơm được bao nhiêu lít từ $t=1$ đến $t=3$ phút?", "Dùng hiệu hai giá trị của một nguyên hàm tại thời điểm cuối và đầu.", "Một nguyên hàm là $t^3+2t$. Lượng nước bơm được là $(27+6)-(1+2)=30$ lít."],
      en: ["A pump delivers $3t^2+2$ litres per minute. How many litres does it deliver from $t=1$ to $t=3$ minutes?", "Subtract the initial value of an antiderivative from its final value.", "An antiderivative is $t^3+2t$. The volume delivered is $(27+6)-(1+2)=30$ litres."],
    },
    "Ý nghĩa là diện tích có dấu": {
      answer: -3,
      vi: ["Đồ thị $f$ trên một đoạn tạo với trục hoành hai tam giác. Tam giác phía trên có đáy 2, cao 3. Tam giác phía dưới có đáy 3, cao 4. Tính tích phân của $f$ từ trái sang phải trên đoạn đó.", "Tính diện tích từng tam giác rồi xét dấu theo vị trí so với trục hoành.", "Phần trên đóng góp $2\\cdot3/2=3$. Phần dưới đóng góp $-3\\cdot4/2=-6$. Tích phân bằng $3-6=-3$."],
      en: ["The graph of $f$ and the horizontal axis form two triangles on an interval. The upper one has base 2 and height 3. The lower one has base 3 and height 4. Find the integral from left to right over that interval.", "Find each triangle's area and assign its sign according to its position.", "The upper triangle contributes $2\\cdot3/2=3$. The lower one contributes $-3\\cdot4/2=-6$. The integral is $3-6=-3$."],
    },
    "Các tính chất": {
      answer: -7,
      vi: ["Biết $\\int_0^5 f(x)\\,dx=12$ và $\\int_0^2 f(x)\\,dx=5$. Tính $\\int_5^2 f(x)\\,dx$.", "Tách tích phân dài tại 2 và để ý thứ tự hai cận cần tìm.", "Ta có $\\int_2^5 f(x)\\,dx=12-5=7$. Đảo cận làm đổi dấu, nên kết quả là $-7$."],
      en: ["Given $\\int_0^5 f(x)\\,dx=12$ and $\\int_0^2 f(x)\\,dx=5$, find $\\int_5^2 f(x)\\,dx$.", "Split the longer integral at 2 and check the requested order of the limits.", "We have $\\int_2^5 f(x)\\,dx=12-5=7$. Reversing the limits changes the sign, giving $-7$."],
    },
    "Giá trị trung bình": {
      answer: 23,
      vi: ["Nhiệt độ phòng sau $t$ giờ là $T(t)=20+t^2$ °C. Tính nhiệt độ trung bình trong 3 giờ đầu theo °C.", "Chia tích phân của nhiệt độ cho thời gian theo dõi.", "Nhiệt độ trung bình là $\\frac13[20t+t^3/3]_0^3=(60+9)/3=23$ °C."],
      en: ["Room temperature after $t$ hours is $T(t)=20+t^2$ °C. Find the average temperature in °C over the first 3 hours.", "Divide the integral of temperature by the observation time.", "The average temperature is $\\frac13[20t+t^3/3]_0^3=(60+9)/3=23$ °C."],
    },
    "Diện tích có dấu": {
      answer: 12,
      vi: ["Đồ thị có tổng diện tích các miền phía trên trục hoành là 18. Tích phân từ trái sang phải trên toàn đoạn bằng 6. Tổng diện tích các miền phía dưới trục hoành bằng bao nhiêu?", "Gọi diện tích cần tìm là $B$ và viết tích phân theo $B$.", "Phần dưới đóng góp $-B$, nên $18-B=6$. Do đó $B=12$ đơn vị diện tích."],
      en: ["The regions above the horizontal axis have total area 18. The integral from left to right over the whole interval is 6. What is the total area below the axis?", "Let $B$ denote the unknown area and express the integral in terms of $B$.", "The lower regions contribute $-B$, so $18-B=6$. Thus $B=12$ square units."],
    },
  },
  "Phương pháp đổi biến số": {
    "Nguyên tắc": {
      answer: 3,
      vi: ["Tìm $k$ để $F(x)=k\\ln(x^2+1)$ là nguyên hàm của $6x/(x^2+1)$.", "Đặt $u=x^2+1$ rồi biểu diễn $6x\\,dx$ theo $du$.", "Vì $du=2x\\,dx$ nên tích phân trở thành $3\\int du/u=3\\ln(x^2+1)+C$. Vậy $k=3$."],
      en: ["Find $k$ so that $F(x)=k\\ln(x^2+1)$ is an antiderivative of $6x/(x^2+1)$.", "Set $u=x^2+1$ and express $6x\\,dx$ in terms of $du$.", "Since $du=2x\\,dx$, the integral becomes $3\\int du/u=3\\ln(x^2+1)+C$. Hence $k=3$."],
    },
    "Với tích phân xác định": {
      answer: 122 / 3,
      vi: ["Tính $\\int_0^3 2x\\sqrt{x^2+16}\\,dx$ bằng cách đổi biến và đổi cận.", "Đặt $u=x^2+16$. Tính giá trị của $u$ tại cả hai cận của $x$.", "Với $du=2x\\,dx$, cận mới là 16 và 25. Tích phân bằng $\\int_{16}^{25}\\sqrt u\\,du=\\frac23(125-64)=122/3$."],
      en: ["Evaluate $\\int_0^3 2x\\sqrt{x^2+16}\\,dx$ by changing the variable and limits.", "Set $u=x^2+16$. Evaluate $u$ at both endpoints for $x$.", "With $du=2x\\,dx$, the new limits are 16 and 25. The integral is $\\int_{16}^{25}\\sqrt u\\,du=\\frac23(125-64)=122/3$."],
    },
  },
  "Tích phân từng phần": {
    "Công thức": {
      answer: -2,
      vi: ["Tính $\\int_0^\\pi x\\cos x\\,dx$ bằng phương pháp tích phân từng phần.", "Chọn $u=x$ và $dv=\\cos x\\,dx$ rồi tính số hạng ở hai cận.", "Với $v=\\sin x$, ta có $[x\\sin x]_0^\\pi-\\int_0^\\pi\\sin x\\,dx=0-2=-2$."],
      en: ["Evaluate $\\int_0^\\pi x\\cos x\\,dx$ by integration by parts.", "Take $u=x$ and $dv=\\cos x\\,dx$, then evaluate the boundary term.", "With $v=\\sin x$, we get $[x\\sin x]_0^\\pi-\\int_0^\\pi\\sin x\\,dx=0-2=-2$."],
    },
    "Chọn phần để lấy đạo hàm": {
      answer: 1,
      vi: ["Tính $\\int_1^e\\ln x\\,dx$ bằng cách chọn phần thích hợp để lấy đạo hàm.", "Viết $\\ln x=1\\cdot\\ln x$ và xét xem đạo hàm của logarit giúp đơn giản hóa tích phân ra sao.", "Đặt $u=\\ln x$, $dv=dx$ thì $v=x$ và $v\\,du=dx$. Kết quả là $[x\\ln x-x]_1^e=0-(-1)=1$."],
      en: ["Evaluate $\\int_1^e\\ln x\\,dx$ by choosing a suitable factor to differentiate.", "Write $\\ln x=1\\cdot\\ln x$ and consider how differentiating the logarithm simplifies the integral.", "Set $u=\\ln x$ and $dv=dx$. Then $v=x$ and $v\\,du=dx$. The result is $[x\\ln x-x]_1^e=0-(-1)=1$."],
    },
    "Áp dụng lặp lại": {
      answer: -2,
      vi: ["Biết $\\int_0^\\pi x^2\\cos x\\,dx=k\\pi$. Dùng tích phân từng phần hai lần để tìm $k$.", "Mỗi lần hãy lấy đạo hàm của thừa số đa thức để giảm bậc.", "Lần đầu thu được $-2\\int_0^\\pi x\\sin x\\,dx$. Lần hai cho $-2[-x\\cos x+\\sin x]_0^\\pi=-2\\pi$, nên $k=-2$."],
      en: ["Given $\\int_0^\\pi x^2\\cos x\\,dx=k\\pi$, use integration by parts twice to find $k$.", "Differentiate the polynomial factor each time to lower its degree.", "The first step gives $-2\\int_0^\\pi x\\sin x\\,dx$. The second gives $-2[-x\\cos x+\\sin x]_0^\\pi=-2\\pi$, so $k=-2$."],
    },
  },
  "Diện tích hình phẳng": {
    "Diện tích dưới một đồ thị": {
      answer: 16 / 3,
      vi: ["Tính diện tích miền giới hạn bởi $y=x^2-4$, trục hoành và hai đường $x=0$, $x=2$.", "Xét xem đồ thị nằm ở phía nào của trục hoành trong khoảng này.", "Vì $x^2-4\\le0$ trên $[0,2]$, diện tích là $\\int_0^2(4-x^2)\\,dx=8-8/3=16/3$."],
      en: ["Find the area bounded by $y=x^2-4$, the horizontal axis and the lines $x=0$ and $x=2$.", "Check which side of the horizontal axis the curve lies on over this interval.", "Since $x^2-4\\le0$ on $[0,2]$, the area is $\\int_0^2(4-x^2)\\,dx=8-8/3=16/3$."],
    },
    "Diện tích giữa hai đồ thị": {
      answer: 4 / 3,
      vi: ["Một tấm trang trí có hai mép $y=2x$ và $y=x^2$ nối nhau tại hai giao điểm. Tính diện tích tấm theo cm² nếu hai trục đều đo bằng cm.", "Giải phương trình giao điểm rồi lấy hàm phía trên trừ hàm phía dưới.", "Từ $2x=x^2$ suy ra $x=0$ hoặc $x=2$. Đường thẳng ở trên giữa hai điểm, nên diện tích là $\\int_0^2(2x-x^2)\\,dx=4-8/3=4/3$ cm²."],
      en: ["A decorative panel has edges $y=2x$ and $y=x^2$ joined at their two intersections. Find its area in cm² if both axes are in cm.", "Solve for the intersections, then subtract the lower curve from the upper one.", "The equation $2x=x^2$ gives $x=0$ or $x=2$. The line lies above the parabola between them, so the area is $\\int_0^2(2x-x^2)\\,dx=4-8/3=4/3$ cm²."],
    },
    "Bỏ dấu giá trị tuyệt đối": {
      answer: 13,
      vi: ["Tính diện tích giữa $y=x$ và $y=4-x$ trên đoạn $[0,5]$.", "Tách tích phân của $|2x-4|$ tại điểm hai đường đổi vị trí trên và dưới.", "Hai đường cắt nhau tại $x=2$. Diện tích là $\\int_0^2(4-2x)\\,dx+\\int_2^5(2x-4)\\,dx=4+9=13$."],
      en: ["Find the area between $y=x$ and $y=4-x$ on $[0,5]$.", "Split the integral of $|2x-4|$ where the lines exchange positions.", "The lines cross at $x=2$. The area is $\\int_0^2(4-2x)\\,dx+\\int_2^5(2x-4)\\,dx=4+9=13$."],
    },
  },
  "Thể tích khối tròn xoay và các ứng dụng khác": {
    "Quay quanh trục hoành": {
      answer: 9,
      vi: ["Quay miền dưới $y=x$ trên $[0,3]$ quanh trục hoành. Nếu thể tích khối tạo thành là $k\\pi$ cm³ với hai trục đo bằng cm, tìm $k$.", "Mỗi lát cắt vuông góc với trục hoành là một đĩa bán kính $x$.", "Thể tích là $\\pi\\int_0^3x^2\\,dx=\\pi[x^3/3]_0^3=9\\pi$ cm³. Vậy $k=9$."],
      en: ["Rotate the region under $y=x$ on $[0,3]$ about the horizontal axis. Both axes are in cm. If the volume is $k\\pi$ cm³, find $k$.", "Each cross section perpendicular to the horizontal axis is a disc of radius $x$.", "The volume is $\\pi\\int_0^3x^2\\,dx=\\pi[x^3/3]_0^3=9\\pi$ cm³. Thus $k=9$."],
    },
    "Quãng đường và độ dời": {
      answer: 10,
      vi: ["Một xe đồ chơi có vận tốc $v(t)=2t-6$ m/s. Trong 4 giây đầu xe đi được tổng cộng bao nhiêu mét?", "Xác định thời điểm đổi chiều rồi tích phân tốc độ $|v(t)|$ trên từng phần.", "Xe đổi chiều tại $t=3$. Quãng đường là $\\int_0^3(6-2t)\\,dt+\\int_3^4(2t-6)\\,dt=9+1=10$ m."],
      en: ["A toy car has velocity $v(t)=2t-6$ m/s. How many metres does it travel in total during the first 4 seconds?", "Locate the change of direction, then integrate speed $|v(t)|$ on each part.", "The car reverses at $t=3$. The distance is $\\int_0^3(6-2t)\\,dt+\\int_3^4(2t-6)\\,dt=9+1=10$ m."],
    },
  },
  "Tổng Riemann và sai số khi tính gần đúng": {
    "Tổng Riemann trên lưới đều": {
      answer: 2,
      vi: ["Chia đoạn $[2,14]$ thành 6 khoảng đều. Bề rộng mỗi hình chữ nhật là bao nhiêu?","Chia độ dài đoạn cho số khoảng.","Ta được $(14-2)/6=2$."],
      en: ["Divide $[2,14]$ into six equal parts. What is the rectangle width?","Divide the interval length by six.","The width is $(14-2)/6=2$."],
    },
    "Từ tổng đến tích phân": {
      answer: 9,
      vi: ["Các tổng Riemann của $2x$ trên $[0,3]$ tiến tới số nào khi chia đều ngày càng mịn?","Tính tích phân của hàm liên tục.","Nguyên hàm là $x^2$, nên giới hạn bằng $3^2-0^2=9$."],
      en: ["What is the limit of uniform Riemann sums for $2x$ on $[0,3]$?","Integrate the continuous function.","An antiderivative is $x^2$, giving $3^2-0^2=9$."],
    },
    "Kẹp tích phân bằng hai tổng": {
      answer: 3,
      vi: ["Với $f(x)=3x$ trên $[0,2]$ và 4 khoảng đều, tính $R_4-L_4$.","Các giá trị bên trong triệt tiêu.","Ta có $h=1/2$ nên hiệu là $(6-0)/2=3$."],
      en: ["For $f(x)=3x$ on $[0,2]$ with four equal parts, find $R_4-L_4$.","Interior terms cancel.","The width is $1/2$, so the difference is $(6-0)/2=3$."],
    },
    "Bốn hình chữ nhật": {
      answer: 14,
      vi: ["Tính tổng trái của $x^2$ trên $[0,4]$ với 4 khoảng đều.","Lấy các đầu trái 0, 1, 2, 3.","Bề rộng là 1 nên tổng bằng $0+1+4+9=14$."],
      en: ["Find the left sum for $x^2$ on $[0,4]$ with four equal parts.","Use the left endpoints 0, 1, 2, 3.","The width is 1, so the sum is $0+1+4+9=14$."],
    },
    "Quy tắc hình thang": {
      answer: 17,
      vi: ["Trên cùng lưới đều, tổng trái là 14, tổng phải là 20. Tính tổng hình thang.","Lấy trung bình hai tổng.","Kết quả là $(14+20)/2=17$."],
      en: ["On one uniform grid the left sum is 14 and the right sum is 20. Find the trapezoidal sum.","Average the two sums.","This gives $(14+20)/2=17$."],
    },
  },
};

export default bank;
