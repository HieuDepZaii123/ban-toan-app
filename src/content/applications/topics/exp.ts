import type { Applications } from "../types.ts";

const bank: Applications = {
  "Lũy thừa và căn": {
    "Số mũ nguyên": {
      answer: 12,
      vi: ["Một ảnh rộng 96 cm được thu theo tỉ lệ $2^{-3}$ ở mỗi chiều. Chiều rộng mới là bao nhiêu cm?", "Đổi lũy thừa có số mũ âm thành phân số.", "Vì $2^{-3}=1/2^3=1/8$ nên chiều rộng mới là $96/8=12$ cm."],
      en: ["A 96 cm wide image is scaled by a factor of $2^{-3}$ in each dimension. How wide is the new image in centimetres?", "Rewrite the negative power as a fraction.", "Since $2^{-3}=1/2^3=1/8$, the new width is $96/8=12$ cm."],
    },
    "Số mũ hữu tỉ": {
      answer: 27,
      vi: ["Một mô hình cho điểm $S=n^{3/4}$. Khi $n=81$, điểm số bằng bao nhiêu?", "Lấy căn bậc bốn trước rồi nâng lên lũy thừa bậc ba.", "Ta có $81^{3/4}=(\\sqrt[4]{81})^3=3^3=27$."],
      en: ["A model assigns a score $S=n^{3/4}$. What score does $n=81$ receive?", "Take the fourth root first, then cube the result.", "We have $81^{3/4}=(\\sqrt[4]{81})^3=3^3=27$."],
    },
    "Quy tắc lũy thừa": {
      answer: 5,
      vi: ["Viết $\\dfrac{(5^2)^4\\cdot5^3}{5^6}=5^k$. Tìm $k$.", "Nhân số mũ khi nâng một lũy thừa lên lũy thừa, rồi xử lý tích và thương.", "Số mũ của tử là $2\\cdot4+3=11$. Chia cho $5^6$ được $k=11-6=5$."],
      en: ["Write $\\dfrac{(5^2)^4\\cdot5^3}{5^6}=5^k$. Find $k$.", "Multiply the exponents for a power of a power, then handle the product and quotient.", "The numerator has exponent $2\\cdot4+3=11$. Dividing by $5^6$ gives $k=11-6=5$."],
    },
    "So sánh hai lũy thừa cùng cơ số": {
      answer: 1 / 9,
      vi: ["Trong ba số $(1/3)^5,(1/3)^2,(1/3)^4$, số lớn nhất có giá trị bao nhiêu?", "Khi cơ số nằm giữa 0 và 1, số mũ tăng thì giá trị thay đổi thế nào?", "Vì $0<1/3<1$, số mũ nhỏ nhất cho giá trị lớn nhất. Ta được $(1/3)^2=1/9$."],
      en: ["What is the largest value among $(1/3)^5,(1/3)^2,(1/3)^4$?", "How does a power change as its exponent grows when the base lies between 0 and 1?", "Since $0<1/3<1$, the smallest exponent gives the largest value. This is $(1/3)^2=1/9$."],
    },
  },
  "Hàm số mũ": {
    "Hàm số mũ": {
      answer: 125,
      vi: ["Đồ thị $y=a^x$ với $a>0$ đi qua điểm $(2,25)$. Tìm tung độ tại $x=3$.", "Dùng điểm đã biết để lập phương trình theo $a$.", "Ta có $a^2=25$. Vì $a>0$ nên $a=5$. Tại $x=3$, tung độ là $5^3=125$."],
      en: ["The graph $y=a^x$ with $a>0$ passes through $(2,25)$. What is its height at $x=3$?", "Use the given point to write an equation for $a$.", "We have $a^2=25$. Since $a>0$, the base is $a=5$. At $x=3$ the height is $5^3=125$."],
    },
    "Chiều biến thiên và đồ thị": {
      answer: 4,
      vi: ["Tìm giá trị lớn nhất của $f(x)=(1/2)^x$ trên đoạn $[-2,3]$.", "Xác định chiều biến thiên từ cơ số rồi chọn đầu mút phù hợp.", "Vì $0<1/2<1$, hàm số nghịch biến. Giá trị lớn nhất ở đầu trái là $f(-2)=(1/2)^{-2}=4$."],
      en: ["Find the maximum of $f(x)=(1/2)^x$ on $[-2,3]$.", "Use the base to determine monotonicity and select an endpoint.", "Since $0<1/2<1$, the function decreases. Its maximum is at the left endpoint, where $f(-2)=(1/2)^{-2}=4$."],
    },
    "Số e và đạo hàm": {
      answer: 12,
      vi: ["Một đại lượng biến thiên theo $Q(t)=12e^t+7$ với $t$ tính bằng giờ. Tốc độ tăng tại $t=0$ là bao nhiêu đơn vị mỗi giờ?", "Lấy đạo hàm trước khi thay thời điểm ban đầu.", "Vì $(e^t)'=e^t$ và đạo hàm của 7 bằng 0 nên $Q'(t)=12e^t$. Do đó $Q'(0)=12$ đơn vị mỗi giờ."],
      en: ["A quantity follows $Q(t)=12e^t+7$, with $t$ in hours. What is its instantaneous growth rate at $t=0$ in units per hour?", "Differentiate before substituting the initial time.", "Since $(e^t)'=e^t$ and the derivative of 7 is 0, $Q'(t)=12e^t$. Thus $Q'(0)=12$ units per hour."],
    },
    "Lãi kép và phân rã": {
      answer: 2205,
      vi: ["Một tài khoản có 2 000 điểm và được cộng thêm 5% vào số dư cuối mỗi tháng. Sau 2 tháng, tài khoản có bao nhiêu điểm nếu không chi tiêu?", "Tháng thứ hai được tính trên số dư đã tăng sau tháng đầu.", "Mỗi tháng số dư nhân với $1{,}05$. Sau 2 tháng có $2000\\cdot1{,}05^2=2205$ điểm."],
      en: ["An account holds 2,000 points and earns a 5% bonus on its balance at the end of each month. How many points are there after 2 months with no spending?", "The second month's bonus applies to the increased balance after the first month.", "The balance is multiplied by $1.05$ each month. After 2 months there are $2000\\cdot1.05^2=2205$ points."],
    },
  },
  "Logarit và các tính chất": {
    "Logarit": {
      answer: -3,
      vi: ["Tính $\\log_4(1/64)$ bằng định nghĩa logarit.", "Tìm số mũ để lũy thừa của 4 bằng $1/64$.", "Vì $4^3=64$ nên $4^{-3}=1/64$. Vậy $\\log_4(1/64)=-3$."],
      en: ["Evaluate $\\log_4(1/64)$ using the definition of a logarithm.", "Find the exponent that raises 4 to $1/64$.", "Since $4^3=64$, we have $4^{-3}=1/64$. Therefore $\\log_4(1/64)=-3$."],
    },
    "Giá trị đặc biệt": {
      answer: 18,
      vi: ["Rút gọn $3^{\\log_3 17}+\\log_7 7-\\log_5 1$.", "Xét cặp phép toán ngược nhau trong hạng tử đầu, rồi viết 7 và 1 dưới dạng lũy thừa.", "Ta có $3^{\\log_3 17}=17$, $\\log_7 7=1$ và $\\log_5 1=0$. Kết quả là $17+1-0=18$."],
      en: ["Simplify $3^{\\log_3 17}+\\log_7 7-\\log_5 1$.", "Look for inverse operations in the first term, then write 7 and 1 as powers.", "We have $3^{\\log_3 17}=17$, $\\log_7 7=1$ and $\\log_5 1=0$. This gives $17+1-0=18$."],
    },
    "Quy tắc tính": {
      answer: 3,
      vi: ["Không dùng máy tính, hãy tìm $\\log_3 54+\\log_3 2-\\log_3 4$.", "Gộp hai số hạng đầu bằng quy tắc tích rồi dùng quy tắc thương.", "Biểu thức bằng $\\log_3(54\\cdot2/4)=\\log_3 27=3$."],
      en: ["Evaluate $\\log_3 54+\\log_3 2-\\log_3 4$ without a calculator.", "Combine the first two terms using the product rule, then apply the quotient rule.", "The expression equals $\\log_3(54\\cdot2/4)=\\log_3 27=3$."],
    },
    "Đổi cơ số": {
      answer: 2 / 3,
      vi: ["Đổi về cơ số 2 để tính chính xác $\\log_8 4$.", "Viết thương của hai logarit có cơ số 2, chú ý thứ tự tử và mẫu.", "Ta có $\\log_8 4=\\dfrac{\\log_2 4}{\\log_2 8}=\\dfrac23$."],
      en: ["Change to base 2 to find the exact value of $\\log_8 4$.", "Form a ratio of two base-2 logarithms, keeping track of the numerator and denominator.", "We get $\\log_8 4=\\dfrac{\\log_2 4}{\\log_2 8}=\\dfrac23$."],
    },
    "Hai cơ số đặc biệt": {
      answer: 3,
      vi: ["Hai phép đo được kết hợp thành $S=\\lg(0{,}01)+\\ln(e^5)$. Tính $S$.", "Xác định cơ số ứng với từng kí hiệu logarit.", "Vì $0{,}01=10^{-2}$ nên $\\lg(0{,}01)=-2$. Mặt khác $\\ln(e^5)=5$ nên $S=-2+5=3$."],
      en: ["Two readings are combined as $S=\\lg(0.01)+\\ln(e^5)$, where $\\lg$ denotes the common logarithm. Find $S$.", "Identify the base used by each logarithm.", "Since $0.01=10^{-2}$, we have $\\lg(0.01)=-2$. Also $\\ln(e^5)=5$, so $S=-2+5=3$."],
    },
  },
  "Hàm số logarit": {
    "Hàm số logarit": {
      answer: 1 / 16,
      vi: ["Trên đồ thị $y=\\log_4 x$, điểm có tung độ $-2$ có hoành độ bao nhiêu?", "Dùng quan hệ giữa hàm logarit và hàm mũ ngược của nó.", "Vì $\\log_4 x=-2$ nên $x=4^{-2}=1/16$. Giá trị này dương nên thuộc tập xác định."],
      en: ["A point on $y=\\log_4 x$ has $y$ coordinate $-2$. What is its $x$ coordinate?", "Use the inverse relationship between logarithmic and exponential functions.", "Since $\\log_4 x=-2$, we have $x=4^{-2}=1/16$. This is positive and belongs to the domain."],
    },
    "Chiều biến thiên và đồ thị": {
      answer: -3,
      vi: ["Với $1/4\\le x\\le8$, giá trị nhỏ nhất của $\\log_{1/2}x$ là bao nhiêu?", "Dựa vào cơ số để xác định đầu mút cho giá trị nhỏ hơn.", "Hàm nghịch biến vì $0<1/2<1$. Giá trị nhỏ nhất là $\\log_{1/2}8=-3$ vì $(1/2)^{-3}=8$."],
      en: ["For $1/4\\le x\\le8$, what is the minimum of $\\log_{1/2}x$?", "Use the base to decide which endpoint gives the lower value.", "The function decreases because $0<1/2<1$. Its minimum is $\\log_{1/2}8=-3$ since $(1/2)^{-3}=8$."],
    },
    "Đạo hàm": {
      answer: 3 / 2,
      vi: ["Chỉ số $I(x)=9\\ln x$ thay đổi theo $x>0$. Tính hệ số góc tiếp tuyến của đồ thị tại $x=6$.", "Hệ số góc tại một điểm bằng đạo hàm ở hoành độ đó.", "Vì $(\\ln x)'=1/x$ nên $I'(x)=9/x$. Do đó $I'(6)=9/6=3/2$."],
      en: ["An index follows $I(x)=9\\ln x$ for $x>0$. Find the slope of its tangent at $x=6$.", "The tangent slope is the derivative at the given coordinate.", "Since $(\\ln x)'=1/x$, we get $I'(x)=9/x$. Thus $I'(6)=9/6=3/2$."],
    },
    "Điều kiện xác định": {
      answer: 5,
      vi: ["Có bao nhiêu số nguyên $x$ để $\\ln(x-1)+\\log_2(7-x)$ xác định?", "Mỗi biểu thức bên trong logarit phải dương cùng lúc.", "Cần $x-1>0$ và $7-x>0$, tức $1<x<7$. Có 5 giá trị nguyên từ 2 đến 6."],
      en: ["How many integers $x$ are in the domain of $\\ln(x-1)+\\log_2(7-x)$?", "Both logarithm arguments must be positive at the same time.", "We need $x-1>0$ and $7-x>0$, hence $1<x<7$. There are 5 integers from 2 through 6."],
    },
  },
  "Phương trình và bất phương trình mũ": {
    "Đưa về cùng cơ số": {
      answer: 2,
      vi: ["Giải phương trình $4^{x+1}=8^2$.", "Viết 4 và 8 dưới dạng lũy thừa của 2.", "Ta có $2^{2(x+1)}=2^6$, nên $2(x+1)=6$. Suy ra $x=2$."],
      en: ["Solve $4^{x+1}=8^2$.", "Express both 4 and 8 as powers of 2.", "We get $2^{2(x+1)}=2^6$, so $2(x+1)=6$. Hence $x=2$."],
    },
    "Đặt ẩn phụ": {
      answer: 2,
      vi: ["Tìm nghiệm lớn hơn của $9^x-12\\cdot3^x+27=0$.", "Đặt $u=3^x>0$ rồi viết $9^x$ theo $u$.", "Ta có $u^2-12u+27=(u-3)(u-9)=0$. Từ $3^x=3$ hoặc $3^x=9$ suy ra $x=1$ hoặc $x=2$. Nghiệm lớn hơn là 2."],
      en: ["Find the larger solution to $9^x-12\\cdot3^x+27=0$.", "Set $u=3^x>0$ and express $9^x$ in terms of $u$.", "We get $u^2-12u+27=(u-3)(u-9)=0$. Then $3^x=3$ or $3^x=9$, so $x=1$ or $x=2$. The larger solution is 2."],
    },
    "Lấy logarit hai vế": {
      answer: 2.58,
      vi: ["Một tín hiệu đạt mức 17 khi $3^t=17$. Tìm $t$, làm tròn đến hai chữ số thập phân.", "Lấy logarit tự nhiên hai vế rồi đưa số mũ xuống làm hệ số.", "Ta có $t\\ln3=\\ln17$, nên $t=\\ln17/\\ln3\\approx2{,}5789$. Làm tròn được $2{,}58$."],
      en: ["A signal reaches level 17 when $3^t=17$. Find $t$ to two decimal places.", "Take natural logarithms on both sides and bring the exponent down as a factor.", "We have $t\\ln3=\\ln17$, so $t=\\ln17/\\ln3\\approx2.5789$. This rounds to $2.58$."],
    },
    "Bất phương trình mũ": {
      answer: 4,
      vi: ["Sau $n$ lớp lọc, tỉ lệ ánh sáng còn lại là $(1/3)^n$. Cần ít nhất bao nhiêu lớp để tỉ lệ này nhỏ hơn $1/27$?", "Viết ngưỡng dưới dạng lũy thừa của $1/3$ rồi chú ý dấu bất đẳng thức.", "Vì $(1/3)^n<(1/3)^3$ và cơ số nhỏ hơn 1 nên $n>3$. Số lớp ít nhất là 4."],
      en: ["After $n$ filters, the fraction of light remaining is $(1/3)^n$. How many filters are needed at minimum to reduce this fraction below $1/27$?", "Write the threshold as a power of $1/3$ and watch the inequality direction.", "Since $(1/3)^n<(1/3)^3$ and the base is less than 1, we need $n>3$. The minimum is 4 filters."],
    },
  },
  "Phương trình và bất phương trình logarit": {
    "Đặt điều kiện trước": {
      answer: 6,
      vi: ["Giải $\\log_2(3x-9)=\\log_2(2x-3)$ với điều kiện xác định của cả hai vế.", "Tìm phần chung của hai điều kiện dương, rồi cho hai biểu thức trong logarit bằng nhau.", "Cần $3x-9>0$ và $2x-3>0$, tức $x>3$. Giải $3x-9=2x-3$ được $x=6$, thỏa điều kiện."],
      en: ["Solve $\\log_2(3x-9)=\\log_2(2x-3)$, accounting for both domains.", "Find where both arguments are positive, then equate them.", "We need $3x-9>0$ and $2x-3>0$, hence $x>3$. Solving $3x-9=2x-3$ gives $x=6$, which is valid."],
    },
    "Mũ hóa hai vế": {
      answer: 13,
      vi: ["Một thiết bị hiển thị $\\log_5(2x-1)$. Khi màn hình hiện số 2, giá trị đầu vào $x$ là bao nhiêu?", "Dùng cơ số 5 để chuyển phương trình logarit sang dạng mũ.", "Cần $2x-1>0$. Màn hình hiện 2 khi $2x-1=5^2=25$, nên $x=13$, thỏa điều kiện."],
      en: ["A device displays $\\log_5(2x-1)$. What input $x$ makes the display read 2?", "Use base 5 to convert the logarithmic equation into exponential form.", "We need $2x-1>0$. The reading is 2 when $2x-1=5^2=25$, so $x=13$, which is valid."],
    },
    "Bất phương trình logarit": {
      answer: 5,
      vi: ["Tìm số nguyên lớn nhất thỏa $\\log_{1/2}(x-2)>-2$.", "Giữ điều kiện $x-2>0$ và chú ý hàm logarit này nghịch biến.", "Vì cơ số nhỏ hơn 1 nên $0<x-2<(1/2)^{-2}=4$. Suy ra $2<x<6$, số nguyên lớn nhất là 5."],
      en: ["Find the largest integer satisfying $\\log_{1/2}(x-2)>-2$.", "Keep the restriction $x-2>0$ and note that this logarithm decreases.", "Since the base is less than 1, we have $0<x-2<(1/2)^{-2}=4$. Thus $2<x<6$, and the largest integer is 5."],
    },
    "Nghiệm ngoại lai": {
      answer: 5,
      vi: ["Giải $\\log_2(x-3)+\\log_2(x+3)=4$. Nhập nghiệm thỏa phương trình ban đầu.", "Gộp hai logarit rồi thử từng nghiệm vào điều kiện của cả hai logarit ban đầu.", "Điều kiện là $x>3$. Ta có $(x-3)(x+3)=16$ nên $x^2=25$. Loại $-5$ vì $-5<3$, chỉ còn $x=5$."],
      en: ["Solve $\\log_2(x-3)+\\log_2(x+3)=4$. Enter the root that satisfies the original equation.", "Combine the logarithms and check each candidate against both original domain restrictions.", "The domain requires $x>3$. We get $(x-3)(x+3)=16$, hence $x^2=25$. Reject $-5$ because $-5<3$, leaving $x=5$."],
    },
  },
  "Ứng dụng: lãi kép, phân rã, thang đo logarit": {
    "Thời gian gấp đôi": {
      answer: 8,
      vi: ["Một quỹ giả định tăng 10% vào cuối mỗi năm, không có khoản nộp hay rút. Sau ít nhất bao nhiêu năm trọn vẹn thì số dư đạt gấp đôi ban đầu?", "Tìm ngưỡng $n$ từ $(1{,}1)^n\\ge2$, rồi chọn số năm nguyên phù hợp.", "Ta cần $n\\ge\\ln2/\\ln(1{,}1)\\approx7{,}27$. Lần tăng thứ 8 mới đưa số dư lên ít nhất gấp đôi."],
      en: ["A hypothetical fund grows by 10% at each year-end, with no deposits or withdrawals. How many full years are needed for the balance to at least double?", "Find the threshold from $(1.1)^n\\ge2$, then select an integer number of years.", "We need $n\\ge\\ln2/\\ln(1.1)\\approx7.27$. The eighth increase is the first to bring the balance to at least twice its starting value."],
    },
    "Chu kì bán rã": {
      answer: 15,
      vi: ["Một mẫu có khối lượng ban đầu 240 mg và chu kì bán rã 5 giờ. Sau bao nhiêu giờ mẫu còn 30 mg?", "Tính tỉ lệ còn lại rồi biểu diễn dưới dạng lũy thừa của $1/2$.", "Ta có $30/240=1/8=(1/2)^3$. Ba chu kì kéo dài $3\\cdot5=15$ giờ."],
      en: ["A 240 mg sample has a half-life of 5 hours. How many hours pass before only 30 mg remains?", "Find the fraction remaining and express it as a power of $1/2$.", "We have $30/240=1/8=(1/2)^3$. Three half-lives take $3\\cdot5=15$ hours."],
    },
    "Thang đo logarit": {
      answer: 1000,
      vi: ["Mức cường độ âm tăng từ 50 dB lên 80 dB. Với cùng mốc tham chiếu và $L=10\\lg(I/I_0)$, cường độ âm tăng lên gấp bao nhiêu lần?", "Trừ hai mức đo để thu được logarit của tỉ số hai cường độ.", "Ta có $80-50=10\\lg(I_2/I_1)$ nên $\\lg(I_2/I_1)=3$. Tỉ số là $10^3=1000$."],
      en: ["A sound level rises from 50 dB to 80 dB. With the same reference and $L=10\\log_{10}(I/I_0)$, by what factor does the intensity increase?", "Subtract the levels to get a logarithm of the intensity ratio.", "We have $80-50=10\\log_{10}(I_2/I_1)$, so $\\log_{10}(I_2/I_1)=3$. The ratio is $10^3=1000$."],
    },
  },
  "Căn thức và số mũ": {
    "Căn bậc n": {
      answer: -3,
      vi: ["Một cảm biến có đầu ra $y=x^5$. Khi $y=-243$, giá trị thực của $x$ bằng bao nhiêu?", "Căn bậc lẻ của một số âm mang dấu gì?", "Vì $(-3)^5=-243$ và căn bậc năm là duy nhất trên tập số thực nên $x=\\sqrt[5]{-243}=-3$."],
      en: ["A sensor has output $y=x^5$. When $y=-243$, what is the real input $x$?", "What sign does an odd root of a negative number have?", "Since $(-3)^5=-243$ and the real fifth root is unique, $x=\\sqrt[5]{-243}=-3$."],
    },
    "Căn viết thành số mũ": {
      answer: 5 / 6,
      vi: ["Với $a>1$, tìm $k$ sao cho $\\sqrt a\\cdot\\sqrt[3]a=a^k$.", "Viết từng căn thành một lũy thừa có cùng cơ số.", "Ta có $a^{1/2}a^{1/3}=a^{1/2+1/3}=a^{5/6}$. Vậy $k=5/6$."],
      en: ["For $a>1$, find $k$ such that $\\sqrt a\\cdot\\sqrt[3]a=a^k$.", "Express each radical as a power of the same base.", "We have $a^{1/2}a^{1/3}=a^{1/2+1/3}=a^{5/6}$. Therefore $k=5/6$."],
    },
    "Quy tắc căn của tích và thương": {
      answer: 12,
      vi: ["Tính chính xác $\\dfrac{\\sqrt{18}\\cdot\\sqrt{40}}{\\sqrt5}$.", "Đưa tích và thương vào cùng một dấu căn trước khi tính.", "Các số dưới căn đều dương nên biểu thức bằng $\\sqrt{18\\cdot40/5}=\\sqrt{144}=12$."],
      en: ["Find the exact value of $\\dfrac{\\sqrt{18}\\cdot\\sqrt{40}}{\\sqrt5}$.", "Combine the product and quotient under one radical before evaluating.", "All radicands are positive, so the expression equals $\\sqrt{18\\cdot40/5}=\\sqrt{144}=12$."],
    },
    "Căn của bình phương": {
      answer: 11,
      vi: ["Hai điểm trên trục số có tọa độ $x=-4$ và 7. Dùng $\\sqrt{(x-7)^2}$ để tính khoảng cách giữa chúng.", "Xét dấu của $x-7$ trước khi bỏ căn.", "Ta có $\\sqrt{(x-7)^2}=|x-7|=|-4-7|=11$."],
      en: ["Two points on a number line have coordinates $x=-4$ and 7. Use $\\sqrt{(x-7)^2}$ to find their distance.", "Check the sign of $x-7$ before removing the square root.", "We get $\\sqrt{(x-7)^2}=|x-7|=|-4-7|=11$."],
    },
    "Trục căn thức ở mẫu": {
      answer: 2,
      vi: ["Sau khi trục căn thức ở mẫu, $\\dfrac8{\\sqrt7-\\sqrt3}=k(\\sqrt7+\\sqrt3)$. Tìm $k$.", "Nhân cả tử và mẫu với biểu thức liên hợp của mẫu.", "Mẫu mới là $(\\sqrt7-\\sqrt3)(\\sqrt7+\\sqrt3)=7-3=4$. Vậy $k=8/4=2$."],
      en: ["After rationalising the denominator, $\\dfrac8{\\sqrt7-\\sqrt3}=k(\\sqrt7+\\sqrt3)$. Find $k$.", "Multiply the numerator and denominator by the conjugate of the denominator.", "The new denominator is $(\\sqrt7-\\sqrt3)(\\sqrt7+\\sqrt3)=7-3=4$. Thus $k=8/4=2$."],
    },
    "Rút gọn căn": {
      answer: 3,
      vi: ["Rút gọn $\\sqrt{72}-\\sqrt{18}$ thành $a\\sqrt2$. Tìm $a$.", "Tách thừa số chính phương lớn nhất trong mỗi số dưới căn.", "Ta có $\\sqrt{72}=6\\sqrt2$ và $\\sqrt{18}=3\\sqrt2$. Lấy hiệu được $3\\sqrt2$ nên $a=3$."],
      en: ["Simplify $\\sqrt{72}-\\sqrt{18}$ to the form $a\\sqrt2$. Find $a$.", "Factor out the largest perfect square from each radicand.", "We have $\\sqrt{72}=6\\sqrt2$ and $\\sqrt{18}=3\\sqrt2$. Their difference is $3\\sqrt2$, so $a=3$."],
    },
  },
};

export default bank;
