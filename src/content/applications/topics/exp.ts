import type { Applications } from "../types.ts";

const bank: Applications = {
  "Lũy thừa và căn": {
    "Số mũ nguyên": [{
      answer: 12,
      vi: ["Một ảnh rộng 96 cm được thu theo tỉ lệ $2^{-3}$ ở mỗi chiều. Chiều rộng mới là bao nhiêu cm?", "Đổi lũy thừa có số mũ âm thành phân số.", "Vì $2^{-3}=1/2^3=1/8$ nên chiều rộng mới là $96/8=12$ cm."],
      en: ["A 96 cm wide image is scaled by a factor of $2^{-3}$ in each dimension. How wide is the new image in centimetres?", "Rewrite the negative power as a fraction.", "Since $2^{-3}=1/2^3=1/8$, the new width is $96/8=12$ cm."],
    }, {
      answer: 8,
      vi: ["Một bộ nhớ có $2^5$ GB, đã dùng $2^{-2}$ dung lượng. Đã dùng bao nhiêu GB?", "Cộng số mũ khi nhân.", "$2^5\\cdot2^{-2}=2^3=8$ GB."],
      en: ["A $2^5$ GB drive is $2^{-2}$ full. How many GB are used?", "Add exponents when multiplying.", "$2^5\\cdot2^{-2}=2^3=8$ GB."],
    }],
    "Số mũ hữu tỉ": [{
      answer: 27,
      vi: ["Một mô hình cho điểm $S=n^{3/4}$. Khi $n=81$, điểm số bằng bao nhiêu?", "Lấy căn bậc bốn trước rồi nâng lên lũy thừa bậc ba.", "Ta có $81^{3/4}=(\\sqrt[4]{81})^3=3^3=27$."],
      en: ["A model assigns a score $S=n^{3/4}$. What score does $n=81$ receive?", "Take the fourth root first, then cube the result.", "We have $81^{3/4}=(\\sqrt[4]{81})^3=3^3=27$."],
    }, {
      answer: 27,
      vi: ["Mô hình cho diện tích $A=V^{2/3}$. Nếu $A=9$ và $V>0$, tìm $V$.", "Nâng hai vế lên lũy thừa nghịch đảo.", "$V=9^{3/2}=3^3=27$."],
      en: ["A model gives area $A=V^{2/3}$. If $A=9$ and $V>0$, find $V$.", "Raise both sides to the reciprocal power.", "$V=9^{3/2}=3^3=27$."],
    }],
    "Quy tắc lũy thừa": [{
      answer: 5,
      vi: ["Viết $\\dfrac{(5^2)^4\\cdot5^3}{5^6}=5^k$. Tìm $k$.", "Nhân số mũ khi nâng một lũy thừa lên lũy thừa, rồi xử lý tích và thương.", "Số mũ của tử là $2\\cdot4+3=11$. Chia cho $5^6$ được $k=11-6=5$."],
      en: ["Write $\\dfrac{(5^2)^4\\cdot5^3}{5^6}=5^k$. Find $k$.", "Multiply the exponents for a power of a power, then handle the product and quotient.", "The numerator has exponent $2\\cdot4+3=11$. Dividing by $5^6$ gives $k=11-6=5$."],
    }, {
      answer: 16,
      vi: ["Tín hiệu được nhân với $2^3$, rồi $4^2$, sau đó chia 8. Tín hiệu cuối gấp mấy lần ban đầu?", "Đưa về cơ số 2.", "$2^3\\cdot2^4/2^3=2^4=16$ lần."],
      en: ["A signal is multiplied by $2^3$, then by $4^2$, and divided by 8. Find the overall gain factor.", "Convert to base 2.", "$2^3\\cdot2^4/2^3=2^4=16$."],
    }],
    "So sánh hai lũy thừa cùng cơ số": [{
      answer: 1 / 9,
      vi: ["Trong ba số $(1/3)^5,(1/3)^2,(1/3)^4$, số lớn nhất có giá trị bao nhiêu?", "Khi cơ số nằm giữa 0 và 1, số mũ tăng thì giá trị thay đổi thế nào?", "Vì $0<1/3<1$, số mũ nhỏ nhất cho giá trị lớn nhất. Ta được $(1/3)^2=1/9$."],
      en: ["What is the largest value among $(1/3)^5,(1/3)^2,(1/3)^4$?", "How does a power change as its exponent grows when the base lies between 0 and 1?", "Since $0<1/3<1$, the smallest exponent gives the largest value. This is $(1/3)^2=1/9$."],
    }, {
      answer: 6,
      vi: ["Số bản sao là $2^{2n}$ sau $n$ lượt. Cần ít nhất mấy lượt để vượt $2^{11}$ bản?", "Cơ số 2 lớn hơn 1.", "So sánh số mũ cho $2n>11$, nên cần 6 lượt."],
      en: ["There are $2^{2n}$ copies after $n$ rounds. How many rounds are needed to exceed $2^{11}$ copies?", "The base exceeds 1.", "Comparing exponents gives $2n>11$, so the minimum is 6 rounds."],
    }],
  },
  "Hàm số mũ": {
    "Hàm số mũ": [{
      answer: 125,
      vi: ["Đồ thị $y=a^x$ với $a>0$ đi qua điểm $(2,25)$. Tìm tung độ tại $x=3$.", "Dùng điểm đã biết để lập phương trình theo $a$.", "Ta có $a^2=25$. Vì $a>0$ nên $a=5$. Tại $x=3$, tung độ là $5^3=125$."],
      en: ["The graph $y=a^x$ with $a>0$ passes through $(2,25)$. What is its height at $x=3$?", "Use the given point to write an equation for $a$.", "We have $a^2=25$. Since $a>0$, the base is $a=5$. At $x=3$ the height is $5^3=125$."],
    }, {
      answer: 3,
      vi: ["Số lượt xem được mô hình hóa bởi $V(t)=10a^t$ với $a>0$. Sau 3 giờ có 270 lượt. Hệ số tăng mỗi giờ là bao nhiêu?", "Tính $V(3)/V(0)$.", "$a^3=270/10=27$ nên $a=3$."],
      en: ["Views follow $V(t)=10a^t$ with $a>0$. After 3 hours there are 270 views. Find the hourly growth factor.", "Compute $V(3)/V(0)$.", "$a^3=270/10=27$ gives $a=3$."],
    }],
    "Chiều biến thiên và đồ thị": [{
      answer: 4,
      vi: ["Tìm giá trị lớn nhất của $f(x)=(1/2)^x$ trên đoạn $[-2,3]$.", "Xác định chiều biến thiên từ cơ số rồi chọn đầu mút phù hợp.", "Vì $0<1/2<1$, hàm số nghịch biến. Giá trị lớn nhất ở đầu trái là $f(-2)=(1/2)^{-2}=4$."],
      en: ["Find the maximum of $f(x)=(1/2)^x$ on $[-2,3]$.", "Use the base to determine monotonicity and select an endpoint.", "Since $0<1/2<1$, the function decreases. Its maximum is at the left endpoint, where $f(-2)=(1/2)^{-2}=4$."],
    }, {
      answer: 2,
      choices: { vi: ["$8(1{,}3)^t$", "$7(0{,}8)^t$", "$8(0{,}7)^t$"], en: ["$8(1.3)^t$", "$7(0.8)^t$", "$8(0.7)^t$"] },
      vi: ["Đồ thị nào mô tả tín hiệu ban đầu bằng 8 rồi giảm dần về 0 khi $t$ tăng?", "Kiểm tra giá trị tại 0 và cơ số.", "$8(0{,}7)^t$ bắt đầu ở 8 và giảm vì $0<0{,}7<1$."],
      en: ["Which graph models a signal starting at 8 and decreasing towards zero as $t$ increases?", "Check the initial value and base.", "$8(0.7)^t$ starts at 8 and decreases because $0<0.7<1$."],
    }],
    "Số e và đạo hàm": [{
      answer: 12,
      vi: ["Một đại lượng biến thiên theo $Q(t)=12e^t+7$ với $t$ tính bằng giờ. Tốc độ tăng tại $t=0$ là bao nhiêu đơn vị mỗi giờ?", "Lấy đạo hàm trước khi thay thời điểm ban đầu.", "Vì $(e^t)'=e^t$ và đạo hàm của 7 bằng 0 nên $Q'(t)=12e^t$. Do đó $Q'(0)=12$ đơn vị mỗi giờ."],
      en: ["A quantity follows $Q(t)=12e^t+7$, with $t$ in hours. What is its instantaneous growth rate at $t=0$ in units per hour?", "Differentiate before substituting the initial time.", "Since $(e^t)'=e^t$ and the derivative of 7 is 0, $Q'(t)=12e^t$. Thus $Q'(0)=12$ units per hour."],
    }, {
      answer: -6,
      vi: ["Tín hiệu $S(t)=80e^{-0{,}3t}$ với $t$ tính bằng giây. Khi $S=20$, tốc độ biến thiên bằng bao nhiêu đơn vị mỗi giây?", "Viết đạo hàm theo chính $S$.", "$S'=-0{,}3S=-0{,}3\\cdot20=-6$ đơn vị mỗi giây."],
      en: ["A signal follows $S(t)=80e^{-0.3t}$ in seconds. When $S=20$, find the rate of change in units per second.", "Express the derivative in terms of $S$.", "$S'=-0.3S=-0.3\\cdot20=-6$ units per second."],
    }],
    "Lãi kép và phân rã": [{
      answer: 2205,
      vi: ["Một tài khoản có 2 000 điểm và được cộng thêm 5% vào số dư cuối mỗi tháng. Sau 2 tháng, tài khoản có bao nhiêu điểm nếu không chi tiêu?", "Tháng thứ hai được tính trên số dư đã tăng sau tháng đầu.", "Mỗi tháng số dư nhân với $1{,}05$. Sau 2 tháng có $2000\\cdot1{,}05^2=2205$ điểm."],
      en: ["An account holds 2,000 points and earns a 5% bonus on its balance at the end of each month. How many points are there after 2 months with no spending?", "The second month's bonus applies to the increased balance after the first month.", "The balance is multiplied by $1.05$ each month. After 2 months there are $2000\\cdot1.05^2=2205$ points."],
    }, {
      answer: 256,
      vi: ["Mỗi lượt lọc loại 20% số hạt còn lại. Từ 500 hạt, sau 3 lượt còn bao nhiêu hạt?", "Tính tỉ lệ còn lại mỗi lượt.", "Mỗi lượt giữ 80% nên còn $500(0{,}8)^3=256$ hạt."],
      en: ["Each pass removes 20% of the remaining particles. Starting with 500, how many remain after 3 passes?", "Find the retention factor.", "Each pass retains 80%, leaving $500(0.8)^3=256$ particles."],
    }],
  },
  "Logarit và các tính chất": {
    "Logarit": [{
      answer: -3,
      vi: ["Tính $\\log_4(1/64)$ bằng định nghĩa logarit.", "Tìm số mũ để lũy thừa của 4 bằng $1/64$.", "Vì $4^3=64$ nên $4^{-3}=1/64$. Vậy $\\log_4(1/64)=-3$."],
      en: ["Evaluate $\\log_4(1/64)$ using the definition of a logarithm.", "Find the exponent that raises 4 to $1/64$.", "Since $4^3=64$, we have $4^{-3}=1/64$. Therefore $\\log_4(1/64)=-3$."],
    }, {
      answer: 5,
      vi: ["Tìm cơ số $a$ nếu chỉ số $\\log_a125$ bằng 3.", "Đổi sang dạng lũy thừa.", "$a^3=125$ nên $a=5$."],
      en: ["Find base $a$ if the index $\\log_a125$ equals 3.", "Convert to exponential form.", "$a^3=125$ gives $a=5$."],
    }],
    "Giá trị đặc biệt": [{
      answer: 18,
      vi: ["Rút gọn $3^{\\log_3 17}+\\log_7 7-\\log_5 1$.", "Xét cặp phép toán ngược nhau trong hạng tử đầu, rồi viết 7 và 1 dưới dạng lũy thừa.", "Ta có $3^{\\log_3 17}=17$, $\\log_7 7=1$ và $\\log_5 1=0$. Kết quả là $17+1-0=18$."],
      en: ["Simplify $3^{\\log_3 17}+\\log_7 7-\\log_5 1$.", "Look for inverse operations in the first term, then write 7 and 1 as powers.", "We have $3^{\\log_3 17}=17$, $\\log_7 7=1$ and $\\log_5 1=0$. This gives $17+1-0=18$."],
    }, {
      answer: 1,
      vi: ["Tín hiệu ban đầu có cường độ $I_0>0$, sau đó tăng lên $8I_0$. Chỉ số $\\log_8(I/I_0)$ tăng bao nhiêu?", "Tính chỉ số tại tỉ lệ 1 và 8.", "$\\log_8 8-\\log_8 1=1-0=1$."],
      en: ["A signal rises from $I_0>0$ to $8I_0$. By how much does $\\log_8(I/I_0)$ increase?", "Evaluate the index at ratios 1 and 8.", "$\\log_8 8-\\log_8 1=1-0=1$."],
    }],
    "Quy tắc tính": [{
      answer: 3,
      vi: ["Không dùng máy tính, hãy tìm $\\log_3 54+\\log_3 2-\\log_3 4$.", "Gộp hai số hạng đầu bằng quy tắc tích rồi dùng quy tắc thương.", "Biểu thức bằng $\\log_3(54\\cdot2/4)=\\log_3 27=3$."],
      en: ["Evaluate $\\log_3 54+\\log_3 2-\\log_3 4$ without a calculator.", "Combine the first two terms using the product rule, then apply the quotient rule.", "The expression equals $\\log_3(54\\cdot2/4)=\\log_3 27=3$."],
    }, {
      answer: 4,
      vi: ["Điểm nén là $2\\log_2 12-\\log_2 9$. Tính điểm.", "Đưa hệ số 2 vào số mũ.", "$\\log_2(12^2/9)=\\log_2 16=4$."],
      en: ["A compression score is $2\\log_2 12-\\log_2 9$. Find the score.", "Turn the coefficient 2 into an exponent.", "$\\log_2(12^2/9)=\\log_2 16=4$."],
    }],
    "Đổi cơ số": [{
      answer: 2 / 3,
      vi: ["Đổi về cơ số 2 để tính chính xác $\\log_8 4$.", "Viết thương của hai logarit có cơ số 2, chú ý thứ tự tử và mẫu.", "Ta có $\\log_8 4=\\dfrac{\\log_2 4}{\\log_2 8}=\\dfrac23$."],
      en: ["Change to base 2 to find the exact value of $\\log_8 4$.", "Form a ratio of two base-2 logarithms, keeping track of the numerator and denominator.", "We get $\\log_8 4=\\dfrac{\\log_2 4}{\\log_2 8}=\\dfrac23$."],
    }, {
      answer: 4,
      vi: ["Máy chỉ có phím $\\ln$. Tính $\\ln81/\\ln3$ bằng đổi cơ số.", "Xem 3 là cơ số mới.", "Tỉ số bằng $\\log_3 81=4$ vì $3^4=81$."],
      en: ["A calculator only has an $\\ln$ key. Evaluate $\\ln81/\\ln3$ by changing base.", "Use 3 as the new base.", "The ratio equals $\\log_3 81=4$ since $3^4=81$."],
    }],
    "Hai cơ số đặc biệt": [{
      answer: 3,
      vi: ["Hai phép đo được kết hợp thành $S=\\lg(0{,}01)+\\ln(e^5)$. Tính $S$.", "Xác định cơ số ứng với từng kí hiệu logarit.", "Vì $0{,}01=10^{-2}$ nên $\\lg(0{,}01)=-2$. Mặt khác $\\ln(e^5)=5$ nên $S=-2+5=3$."],
      en: ["Two readings are combined as $S=\\lg(0.01)+\\ln(e^5)$, where $\\lg$ denotes the common logarithm. Find $S$.", "Identify the base used by each logarithm.", "Since $0.01=10^{-2}$, we have $\\lg(0.01)=-2$. Also $\\ln(e^5)=5$, so $S=-2+5=3$."],
    }, {
      answer: 1000,
      vi: ["Chỉ số $\\lg x$ bằng $\\ln(e^3)$. Tìm đầu vào $x$.", "Hai cơ số tương ứng là 10 và $e$.", "$\\ln(e^3)=3$ nên $x=10^3=1000$."],
      en: ["An index $\\lg x$ equals $\\ln(e^3)$. Find the input $x$.", "The respective bases are 10 and $e$.", "$\\ln(e^3)=3$, so $x=10^3=1000$."],
    }],
  },
  "Hàm số logarit": {
    "Hàm số logarit": [{
      answer: 1 / 16,
      vi: ["Trên đồ thị $y=\\log_4 x$, điểm có tung độ $-2$ có hoành độ bao nhiêu?", "Dùng quan hệ giữa hàm logarit và hàm mũ ngược của nó.", "Vì $\\log_4 x=-2$ nên $x=4^{-2}=1/16$. Giá trị này dương nên thuộc tập xác định."],
      en: ["A point on $y=\\log_4 x$ has $y$ coordinate $-2$. What is its $x$ coordinate?", "Use the inverse relationship between logarithmic and exponential functions.", "Since $\\log_4 x=-2$, we have $x=4^{-2}=1/16$. This is positive and belongs to the domain."],
    }, {
      answer: 3,
      vi: ["Nếu đầu vào dương của $f(x)=\\log_2 x$ tăng gấp 8, đầu ra tăng mấy đơn vị?", "Xét $f(8x)-f(x)$.", "$\\log_2(8x)-\\log_2 x=\\log_2 8=3$."],
      en: ["When the positive input of $f(x)=\\log_2 x$ grows eightfold, by how many units does the output rise?", "Consider $f(8x)-f(x)$.", "$\\log_2(8x)-\\log_2 x=\\log_2 8=3$."],
    }],
    "Chiều biến thiên và đồ thị": [{
      answer: -3,
      vi: ["Với $1/4\\le x\\le8$, giá trị nhỏ nhất của $\\log_{1/2}x$ là bao nhiêu?", "Dựa vào cơ số để xác định đầu mút cho giá trị nhỏ hơn.", "Hàm nghịch biến vì $0<1/2<1$. Giá trị nhỏ nhất là $\\log_{1/2}8=-3$ vì $(1/2)^{-3}=8$."],
      en: ["For $1/4\\le x\\le8$, what is the minimum of $\\log_{1/2}x$?", "Use the base to decide which endpoint gives the lower value.", "The function decreases because $0<1/2<1$. Its minimum is $\\log_{1/2}8=-3$ since $(1/2)^{-3}=8$."],
    }, {
      answer: 4,
      vi: ["Với tín hiệu $1\\le x\\le81$, chỉ số $\\log_3 x$ lớn nhất bằng bao nhiêu?", "Xét chiều biến thiên theo cơ số.", "Vì $3>1$ nên hàm tăng và đạt $\\log_3 81=4$ ở đầu phải."],
      en: ["For a signal $1\\le x\\le81$, maximize the index $\\log_3 x$.", "Use the base to determine monotonicity.", "Since $3>1$, the function increases to $\\log_3 81=4$ at the right endpoint."],
    }],
    "Đạo hàm": [{
      answer: 3 / 2,
      vi: ["Chỉ số $I(x)=9\\ln x$ thay đổi theo $x>0$. Tính hệ số góc tiếp tuyến của đồ thị tại $x=6$.", "Hệ số góc tại một điểm bằng đạo hàm ở hoành độ đó.", "Vì $(\\ln x)'=1/x$ nên $I'(x)=9/x$. Do đó $I'(6)=9/6=3/2$."],
      en: ["An index follows $I(x)=9\\ln x$ for $x>0$. Find the slope of its tangent at $x=6$.", "The tangent slope is the derivative at the given coordinate.", "Since $(\\ln x)'=1/x$, we get $I'(x)=9/x$. Thus $I'(6)=9/6=3/2$."],
    }, {
      answer: 4,
      vi: ["Lượng dữ liệu $D(t)=10\\ln(t+1)$ MB sau $t$ giây. Tốc độ tải bằng 2 MB/s sau mấy giây?", "Giải $D'(t)=2$.", "$10/(t+1)=2$ cho $t=4$ giây."],
      en: ["Data received after $t$ seconds is $D(t)=10\\ln(t+1)$ MB. After how many seconds is the download rate 2 MB/s?", "Solve $D'(t)=2$.", "$10/(t+1)=2$ gives $t=4$ seconds."],
    }],
    "Điều kiện xác định": [{
      answer: 5,
      vi: ["Có bao nhiêu số nguyên $x$ để $\\ln(x-1)+\\log_2(7-x)$ xác định?", "Mỗi biểu thức bên trong logarit phải dương cùng lúc.", "Cần $x-1>0$ và $7-x>0$, tức $1<x<7$. Có 5 giá trị nguyên từ 2 đến 6."],
      en: ["How many integers $x$ are in the domain of $\\ln(x-1)+\\log_2(7-x)$?", "Both logarithm arguments must be positive at the same time.", "We need $x-1>0$ and $7-x>0$, hence $1<x<7$. There are 5 integers from 2 through 6."],
    }, {
      answer: 4,
      vi: ["Với đầu vào $x$ nguyên dương, giá trị nhỏ nhất để máy tính được $\\ln(x^2-9)$ là bao nhiêu?", "Đối số phải dương.", "$x^2>9$ và $x>0$ nên $x>3$. Số nguyên nhỏ nhất là 4."],
      en: ["Find the least positive integer input $x$ for which a device can evaluate $\\ln(x^2-9)$.", "The argument must be positive.", "$x^2>9$ and $x>0$ imply $x>3$. The least integer is 4."],
    }],
  },
  "Phương trình và bất phương trình mũ": {
    "Đưa về cùng cơ số": [{
      answer: 2,
      vi: ["Giải phương trình $4^{x+1}=8^2$.", "Viết 4 và 8 dưới dạng lũy thừa của 2.", "Ta có $2^{2(x+1)}=2^6$, nên $2(x+1)=6$. Suy ra $x=2$."],
      en: ["Solve $4^{x+1}=8^2$.", "Express both 4 and 8 as powers of 2.", "We get $2^{2(x+1)}=2^6$, so $2(x+1)=6$. Hence $x=2$."],
    }, {
      answer: 3,
      vi: ["Hai tín hiệu $2^t$ và $64(1/2)^t$ bằng nhau sau mấy giây nếu $t$ tính bằng giây?", "Viết cả hai theo cơ số 2.", "$2^t=2^{6-t}$ cho $2t=6$, tức $t=3$ giây."],
      en: ["After how many seconds are the signals $2^t$ and $64(1/2)^t$ equal, with $t$ in seconds?", "Write both in base 2.", "$2^t=2^{6-t}$ gives $2t=6$, hence $t=3$ seconds."],
    }],
    "Đặt ẩn phụ": [{
      answer: 2,
      vi: ["Tìm nghiệm lớn hơn của $9^x-12\\cdot3^x+27=0$.", "Đặt $u=3^x>0$ rồi viết $9^x$ theo $u$.", "Ta có $u^2-12u+27=(u-3)(u-9)=0$. Từ $3^x=3$ hoặc $3^x=9$ suy ra $x=1$ hoặc $x=2$. Nghiệm lớn hơn là 2."],
      en: ["Find the larger solution to $9^x-12\\cdot3^x+27=0$.", "Set $u=3^x>0$ and express $9^x$ in terms of $u$.", "We get $u^2-12u+27=(u-3)(u-9)=0$. Then $3^x=3$ or $3^x=9$, so $x=1$ or $x=2$. The larger solution is 2."],
    }, {
      answer: 2,
      vi: ["Sau $t$ giờ, hai bộ đếm ghi tổng $4^t+2^t=20$. Tìm $t$.", "Đặt $u=2^t>0$.", "$(u-4)(u+5)=0$ nên $u=4$. Vậy $t=2$ giờ."],
      en: ["After $t$ hours two counters total $4^t+2^t=20$. Find $t$.", "Set $u=2^t>0$.", "$(u-4)(u+5)=0$ gives $u=4$. Thus $t=2$ hours."],
    }],
    "Lấy logarit hai vế": [{
      answer: 2.58,
      vi: ["Một tín hiệu đạt mức 17 khi $3^t=17$. Tìm $t$, làm tròn đến hai chữ số thập phân.", "Lấy logarit tự nhiên hai vế rồi đưa số mũ xuống làm hệ số.", "Ta có $t\\ln3=\\ln17$, nên $t=\\ln17/\\ln3\\approx2{,}5789$. Làm tròn được $2{,}58$."],
      en: ["A signal reaches level 17 when $3^t=17$. Find $t$ to two decimal places.", "Take natural logarithms on both sides and bring the exponent down as a factor.", "We have $t\\ln3=\\ln17$, so $t=\\ln17/\\ln3\\approx2.5789$. This rounds to $2.58$."],
    }, {
      answer: 5,
      vi: ["Sau $n$ lượt, bộ lọc giữ lại $0{,}75^n$ lượng sáng ban đầu. Cần ít nhất mấy lượt để còn tối đa 25%?", "Chia hai vế cho $\\ln0{,}75$ phải đổi chiều.", "$n\\ge\\ln(0{,}25)/\\ln(0{,}75)\\approx4{,}82$, nên cần 5 lượt."],
      en: ["After $n$ passes a filter retains $0.75^n$ of the light. How many passes reduce it to at most 25%?", "Dividing by $\\ln0.75$ reverses the inequality.", "$n\\ge\\ln(0.25)/\\ln(0.75)\\approx4.82$, so 5 passes are needed."],
    }],
    "Bất phương trình mũ": [{
      answer: 4,
      vi: ["Sau $n$ lớp lọc, tỉ lệ ánh sáng còn lại là $(1/3)^n$. Cần ít nhất bao nhiêu lớp để tỉ lệ này nhỏ hơn $1/27$?", "Viết ngưỡng dưới dạng lũy thừa của $1/3$ rồi chú ý dấu bất đẳng thức.", "Vì $(1/3)^n<(1/3)^3$ và cơ số nhỏ hơn 1 nên $n>3$. Số lớp ít nhất là 4."],
      en: ["After $n$ filters, the fraction of light remaining is $(1/3)^n$. How many filters are needed at minimum to reduce this fraction below $1/27$?", "Write the threshold as a power of $1/3$ and watch the inequality direction.", "Since $(1/3)^n<(1/3)^3$ and the base is less than 1, we need $n>3$. The minimum is 4 filters."],
    }, {
      answer: 4,
      vi: ["Có $5\\cdot2^n$ tệp sau $n$ lần nhân đôi. Được nhân đôi tối đa mấy lần để không vượt 100 tệp?", "So sánh các lũy thừa của 2 với 20.", "$2^4=16\\le20<32=2^5$ nên tối đa 4 lần."],
      en: ["After $n$ doublings there are $5\\cdot2^n$ files. Find the maximum number of doublings that keeps the count at most 100.", "Compare powers of 2 with 20.", "$2^4=16\\le20<32=2^5$, so at most 4 doublings."],
    }],
  },
  "Phương trình và bất phương trình logarit": {
    "Đặt điều kiện trước": [{
      answer: 6,
      vi: ["Giải $\\log_2(3x-9)=\\log_2(2x-3)$ với điều kiện xác định của cả hai vế.", "Tìm phần chung của hai điều kiện dương, rồi cho hai biểu thức trong logarit bằng nhau.", "Cần $3x-9>0$ và $2x-3>0$, tức $x>3$. Giải $3x-9=2x-3$ được $x=6$, thỏa điều kiện."],
      en: ["Solve $\\log_2(3x-9)=\\log_2(2x-3)$, accounting for both domains.", "Find where both arguments are positive, then equate them.", "We need $3x-9>0$ and $2x-3>0$, hence $x>3$. Solving $3x-9=2x-3$ gives $x=6$, which is valid."],
    }, {
      answer: 8,
      vi: ["Tìm đầu vào $x$ để $\\log_2(3x)-\\log_2(x-2)=2$.", "Đặt điều kiện trước khi gộp logarit.", "Cần $x>2$. Từ $3x=4(x-2)$ được $x=8$, hợp lệ."],
      en: ["Find input $x$ such that $\\log_2(3x)-\\log_2(x-2)=2$.", "Find the domain before combining logs.", "We need $x>2$. Solving $3x=4(x-2)$ gives the valid input $x=8$."],
    }],
    "Mũ hóa hai vế": [{
      answer: 13,
      vi: ["Một thiết bị hiển thị $\\log_5(2x-1)$. Khi màn hình hiện số 2, giá trị đầu vào $x$ là bao nhiêu?", "Dùng cơ số 5 để chuyển phương trình logarit sang dạng mũ.", "Cần $2x-1>0$. Màn hình hiện 2 khi $2x-1=5^2=25$, nên $x=13$, thỏa điều kiện."],
      en: ["A device displays $\\log_5(2x-1)$. What input $x$ makes the display read 2?", "Use base 5 to convert the logarithmic equation into exponential form.", "We need $2x-1>0$. The reading is 2 when $2x-1=5^2=25$, so $x=13$, which is valid."],
    }, {
      answer: 4,
      vi: ["Máy đo báo $\\log_5(x^2+9)=2$. Tìm độ dài $x>0$ theo cm.", "Đưa về lũy thừa cơ số 5.", "$x^2+9=25$ nên $x=\\sqrt{16}=4$ cm."],
      en: ["A meter reads $\\log_5(x^2+9)=2$. Find the positive length $x$ in cm.", "Convert to a power of 5.", "$x^2+9=25$ gives $x=\\sqrt{16}=4$ cm."],
    }],
    "Bất phương trình logarit": [{
      answer: 5,
      vi: ["Tìm số nguyên lớn nhất thỏa $\\log_{1/2}(x-2)>-2$.", "Giữ điều kiện $x-2>0$ và chú ý hàm logarit này nghịch biến.", "Vì cơ số nhỏ hơn 1 nên $0<x-2<(1/2)^{-2}=4$. Suy ra $2<x<6$, số nguyên lớn nhất là 5."],
      en: ["Find the largest integer satisfying $\\log_{1/2}(x-2)>-2$.", "Keep the restriction $x-2>0$ and note that this logarithm decreases.", "Since the base is less than 1, we have $0<x-2<(1/2)^{-2}=4$. Thus $2<x<6$, and the largest integer is 5."],
    }, {
      answer: 7,
      vi: ["Chỉ số $\\log_2(n+1)$ phải đạt ít nhất 3. Cần tối thiểu mấy lượt $n$?", "Cơ số lớn hơn 1 nên giữ chiều.", "$n+1\\ge2^3=8$ nên cần ít nhất 7 lượt."],
      en: ["An index $\\log_2(n+1)$ must reach at least 3. Find the smallest count $n$.", "The base exceeds 1, so preserve the inequality.", "$n+1\\ge2^3=8$ requires at least 7 rounds."],
    }],
    "Nghiệm ngoại lai": [{
      answer: 5,
      vi: ["Giải $\\log_2(x-3)+\\log_2(x+3)=4$. Nhập nghiệm thỏa phương trình ban đầu.", "Gộp hai logarit rồi thử từng nghiệm vào điều kiện của cả hai logarit ban đầu.", "Điều kiện là $x>3$. Ta có $(x-3)(x+3)=16$ nên $x^2=25$. Loại $-5$ vì $-5<3$, chỉ còn $x=5$."],
      en: ["Solve $\\log_2(x-3)+\\log_2(x+3)=4$. Enter the root that satisfies the original equation.", "Combine the logarithms and check each candidate against both original domain restrictions.", "The domain requires $x>3$. We get $(x-3)(x+3)=16$, hence $x^2=25$. Reject $-5$ because $-5<3$, leaving $x=5$."],
    }, {
      answer: -2,
      vi: ["Giải $\\ln(3-x)+\\ln(-x)=\\ln10$. Nhập nghiệm hợp lệ.", "Cả hai đối số bên trái phải dương.", "Cần $x<0$. Phương trình $x^2-3x-10=0$ cho 5 và $-2$, chỉ nhận $-2$."],
      en: ["Solve $\\ln(3-x)+\\ln(-x)=\\ln10$. Enter the valid root.", "Both arguments on the left must be positive.", "We need $x<0$. The roots of $x^2-3x-10=0$ are 5 and $-2$, so keep $-2$."],
    }],
  },
  "Ứng dụng: lãi kép, phân rã, thang đo logarit": {
    "Thời gian gấp đôi": [{
      answer: 8,
      vi: ["Một quỹ giả định tăng 10% vào cuối mỗi năm, không có khoản nộp hay rút. Sau ít nhất bao nhiêu năm trọn vẹn thì số dư đạt gấp đôi ban đầu?", "Tìm ngưỡng $n$ từ $(1{,}1)^n\\ge2$, rồi chọn số năm nguyên phù hợp.", "Ta cần $n\\ge\\ln2/\\ln(1{,}1)\\approx7{,}27$. Lần tăng thứ 8 mới đưa số dư lên ít nhất gấp đôi."],
      en: ["A hypothetical fund grows by 10% at each year-end, with no deposits or withdrawals. How many full years are needed for the balance to at least double?", "Find the threshold from $(1.1)^n\\ge2$, then select an integer number of years.", "We need $n\\ge\\ln2/\\ln(1.1)\\approx7.27$. The eighth increase is the first to bring the balance to at least twice its starting value."],
    }, {
      answer: 4,
      vi: ["Số bản sao tăng theo hàm mũ từ 80 lên 640 trong 12 giờ. Mỗi lần tăng gấp đôi mất mấy giờ?", "Đếm số lần nhân đôi.", "$640/80=8=2^3$, nên mỗi lần mất $12/3=4$ giờ."],
      en: ["A copy count grows exponentially from 80 to 640 in 12 hours. Find the doubling time in hours.", "Count the doublings.", "$640/80=8=2^3$, so each doubling takes $12/3=4$ hours."],
    }],
    "Chu kì bán rã": [{
      answer: 15,
      vi: ["Một mẫu có khối lượng ban đầu 240 mg và chu kì bán rã 5 giờ. Sau bao nhiêu giờ mẫu còn 30 mg?", "Tính tỉ lệ còn lại rồi biểu diễn dưới dạng lũy thừa của $1/2$.", "Ta có $30/240=1/8=(1/2)^3$. Ba chu kì kéo dài $3\\cdot5=15$ giờ."],
      en: ["A 240 mg sample has a half-life of 5 hours. How many hours pass before only 30 mg remains?", "Find the fraction remaining and express it as a power of $1/2$.", "We have $30/240=1/8=(1/2)^3$. Three half-lives take $3\\cdot5=15$ hours."],
    }, {
      answer: 320,
      vi: ["Mẫu có chu kì bán rã 6 giờ. Sau 18 giờ còn 40 mg. Khối lượng ban đầu là bao nhiêu mg?", "Tính ngược qua từng chu kì.", "Qua $18/6=3$ chu kì, nên ban đầu có $40\\cdot2^3=320$ mg."],
      en: ["A sample has a half-life of 6 hours. After 18 hours, 40 mg remain. Find the initial mass in mg.", "Work backwards through each half-life.", "There were $18/6=3$ half-lives, so the original mass was $40\\cdot2^3=320$ mg."],
    }],
    "Thang đo logarit": [{
      answer: 1000,
      vi: ["Mức cường độ âm tăng từ 50 dB lên 80 dB. Với cùng mốc tham chiếu và $L=10\\lg(I/I_0)$, cường độ âm tăng lên gấp bao nhiêu lần?", "Trừ hai mức đo để thu được logarit của tỉ số hai cường độ.", "Ta có $80-50=10\\lg(I_2/I_1)$ nên $\\lg(I_2/I_1)=3$. Tỉ số là $10^3=1000$."],
      en: ["A sound level rises from 50 dB to 80 dB. With the same reference and $L=10\\log_{10}(I/I_0)$, by what factor does the intensity increase?", "Subtract the levels to get a logarithm of the intensity ratio.", "We have $80-50=10\\log_{10}(I_2/I_1)$, so $\\log_{10}(I_2/I_1)=3$. The ratio is $10^3=1000$."],
    }, {
      answer: 20,
      vi: ["Cường độ âm giảm 100 lần. Với $L=10\\lg(I/I_0)$, mức âm giảm bao nhiêu dB?", "Lấy mức đầu trừ mức cuối.", "Độ giảm là $10\\lg100=20$ dB."],
      en: ["Sound intensity falls to one hundredth. For $L=10\\lg(I/I_0)$, how many dB are lost?", "Subtract the final level from the initial level.", "The drop is $10\\lg100=20$ dB."],
    }],
  },
  "Căn thức và số mũ": {
    "Căn bậc n": [{
      answer: -3,
      vi: ["Một cảm biến có đầu ra $y=x^5$. Khi $y=-243$, giá trị thực của $x$ bằng bao nhiêu?", "Căn bậc lẻ của một số âm mang dấu gì?", "Vì $(-3)^5=-243$ và căn bậc năm là duy nhất trên tập số thực nên $x=\\sqrt[5]{-243}=-3$."],
      en: ["A sensor has output $y=x^5$. When $y=-243$, what is the real input $x$?", "What sign does an odd root of a negative number have?", "Since $(-3)^5=-243$ and the real fifth root is unique, $x=\\sqrt[5]{-243}=-3$."],
    }, {
      answer: 6,
      vi: ["Bốn tầng khuếch đại cùng hệ số dương $a$ cho tổng hệ số $a^4=1296$. Tìm $a$.", "Lấy căn bậc bốn.", "$a=\\sqrt[4]{1296}=\\sqrt{36}=6$."],
      en: ["Four stages with equal positive gain $a$ give a combined gain $a^4=1296$. Find $a$.", "Take the fourth root.", "$a=\\sqrt[4]{1296}=\\sqrt{36}=6$."],
    }],
    "Căn viết thành số mũ": [{
      answer: 5 / 6,
      vi: ["Với $a>1$, tìm $k$ sao cho $\\sqrt a\\cdot\\sqrt[3]a=a^k$.", "Viết từng căn thành một lũy thừa có cùng cơ số.", "Ta có $a^{1/2}a^{1/3}=a^{1/2+1/3}=a^{5/6}$. Vậy $k=5/6$."],
      en: ["For $a>1$, find $k$ such that $\\sqrt a\\cdot\\sqrt[3]a=a^k$.", "Express each radical as a power of the same base.", "We have $a^{1/2}a^{1/3}=a^{1/2+1/3}=a^{5/6}$. Therefore $k=5/6$."],
    }, {
      answer: 8,
      vi: ["Đầu ra của cảm biến là $\\sqrt[5]{x^3}$. Viết dưới dạng lũy thừa để tính khi $x=32$.", "Dùng số mũ $3/5$.", "$32^{3/5}=(2^5)^{3/5}=8$."],
      en: ["A sensor outputs $\\sqrt[5]{x^3}$. Use a fractional power to evaluate it at $x=32$.", "Use exponent $3/5$.", "$32^{3/5}=(2^5)^{3/5}=8$."],
    }],
    "Quy tắc căn của tích và thương": [{
      answer: 12,
      vi: ["Tính chính xác $\\dfrac{\\sqrt{18}\\cdot\\sqrt{40}}{\\sqrt5}$.", "Đưa tích và thương vào cùng một dấu căn trước khi tính.", "Các số dưới căn đều dương nên biểu thức bằng $\\sqrt{18\\cdot40/5}=\\sqrt{144}=12$."],
      en: ["Find the exact value of $\\dfrac{\\sqrt{18}\\cdot\\sqrt{40}}{\\sqrt5}$.", "Combine the product and quotient under one radical before evaluating.", "All radicands are positive, so the expression equals $\\sqrt{18\\cdot40/5}=\\sqrt{144}=12$."],
    }, {
      answer: 3,
      vi: ["Hai tấm vuông diện tích 675 và 75 cm². Cạnh tấm lớn gấp mấy lần cạnh tấm nhỏ?", "Lấy căn tỉ số diện tích.", "$\\sqrt{675}/\\sqrt{75}=\\sqrt9=3$ lần."],
      en: ["Two square tiles have areas 675 and 75 cm². How many times as long is the larger side?", "Take the square root of the area ratio.", "$\\sqrt{675}/\\sqrt{75}=\\sqrt9=3$."],
    }],
    "Căn của bình phương": [{
      answer: 11,
      vi: ["Hai điểm trên trục số có tọa độ $x=-4$ và 7. Dùng $\\sqrt{(x-7)^2}$ để tính khoảng cách giữa chúng.", "Xét dấu của $x-7$ trước khi bỏ căn.", "Ta có $\\sqrt{(x-7)^2}=|x-7|=|-4-7|=11$."],
      en: ["Two points on a number line have coordinates $x=-4$ and 7. Use $\\sqrt{(x-7)^2}$ to find their distance.", "Check the sign of $x-7$ before removing the square root.", "We get $\\sqrt{(x-7)^2}=|x-7|=|-4-7|=11$."],
    }, {
      answer: 1,
      choices: { vi: ["$T$", "$-T$", "$0$"], en: ["$T$", "$-T$", "$0$"] },
      vi: ["Với nhiệt độ $T<0$, biểu thức nào bằng $\\sqrt{T^2}$?", "Căn bậc hai số học không âm.", "$\\sqrt{T^2}=|T|=-T$ vì $T$ âm."],
      en: ["For temperature $T<0$, which expression equals $\\sqrt{T^2}$?", "The principal square root is nonnegative.", "$\\sqrt{T^2}=|T|=-T$ since $T$ is negative."],
    }],
    "Trục căn thức ở mẫu": [{
      answer: 2,
      vi: ["Sau khi trục căn thức ở mẫu, $\\dfrac8{\\sqrt7-\\sqrt3}=k(\\sqrt7+\\sqrt3)$. Tìm $k$.", "Nhân cả tử và mẫu với biểu thức liên hợp của mẫu.", "Mẫu mới là $(\\sqrt7-\\sqrt3)(\\sqrt7+\\sqrt3)=7-3=4$. Vậy $k=8/4=2$."],
      en: ["After rationalising the denominator, $\\dfrac8{\\sqrt7-\\sqrt3}=k(\\sqrt7+\\sqrt3)$. Find $k$.", "Multiply the numerator and denominator by the conjugate of the denominator.", "The new denominator is $(\\sqrt7-\\sqrt3)(\\sqrt7+\\sqrt3)=7-3=4$. Thus $k=8/4=2$."],
    }, {
      answer: 4,
      vi: ["Viết chiều dài $12/\\sqrt3$ cm dưới dạng $k\\sqrt3$ cm. Tìm $k$.", "Nhân tử và mẫu với $\\sqrt3$.", "$12/\\sqrt3=12\\sqrt3/3=4\\sqrt3$ nên $k=4$."],
      en: ["Write the length $12/\\sqrt3$ cm as $k\\sqrt3$ cm. Find $k$.", "Multiply top and bottom by $\\sqrt3$.", "$12/\\sqrt3=12\\sqrt3/3=4\\sqrt3$, so $k=4$."],
    }],
    "Rút gọn căn": [{
      answer: 3,
      vi: ["Rút gọn $\\sqrt{72}-\\sqrt{18}$ thành $a\\sqrt2$. Tìm $a$.", "Tách thừa số chính phương lớn nhất trong mỗi số dưới căn.", "Ta có $\\sqrt{72}=6\\sqrt2$ và $\\sqrt{18}=3\\sqrt2$. Lấy hiệu được $3\\sqrt2$ nên $a=3$."],
      en: ["Simplify $\\sqrt{72}-\\sqrt{18}$ to the form $a\\sqrt2$. Find $a$.", "Factor out the largest perfect square from each radicand.", "We have $\\sqrt{72}=6\\sqrt2$ and $\\sqrt{18}=3\\sqrt2$. Their difference is $3\\sqrt2$, so $a=3$."],
    }, {
      answer: 11,
      vi: ["Hai đoạn dây dài $\\sqrt{75}$ m và $\\sqrt{108}$ m. Tổng chiều dài là $k\\sqrt3$ m. Tìm $k$.", "Tách thừa số chính phương.", "$\\sqrt{75}+\\sqrt{108}=(5+6)\\sqrt3$ nên $k=11$."],
      en: ["Two cords measure $\\sqrt{75}$ m and $\\sqrt{108}$ m. Their total is $k\\sqrt3$ m. Find $k$.", "Extract square factors.", "$\\sqrt{75}+\\sqrt{108}=(5+6)\\sqrt3$, so $k=11$."],
    }],
  },
};

export default bank;
