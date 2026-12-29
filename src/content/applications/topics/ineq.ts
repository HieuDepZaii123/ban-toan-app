import type { Applications } from "../types.ts";

const bank: Applications = {
  "Tính chất cơ bản của bất đẳng thức": {
    "So sánh hai số": [{
      answer: 1 / 24,
      vi: ["Hai bạn chạy được $7/8$ và $5/6$ cùng một đường đua. Họ cách nhau bao nhiêu phần đường đua?", "Quy đồng mẫu số rồi xét dấu của hiệu.", "Vì $7/8-5/6=(21-20)/24=1/24>0$ nên bạn đầu dẫn trước $1/24$ đường đua."],
      en: ["Two runners have covered $7/8$ and $5/6$ of the same course. What fraction of the course separates them?", "Use a common denominator and check the sign of the difference.", "Since $7/8-5/6=(21-20)/24=1/24>0$, the first runner leads by $1/24$ of the course."],
    }, {
      answer: 2,
      vi: ["Mua 6 bút giá 48 nghìn hoặc 7 bút giá 42 nghìn. Chọn gói có đơn giá thấp hơn thì tiết kiệm bao nhiêu nghìn đồng mỗi bút?", "So sánh hai đơn giá.", "Mỗi bút giá $48/6=8$ hoặc $42/7=6$ nghìn. Chênh lệch là 2 nghìn đồng."],
      en: ["Six pens cost 48 thousand đồng and seven cost 42 thousand. How many thousand đồng per pen does the better deal save?", "Compare unit prices.", "Each pen costs $48/6=8$ or $42/7=6$ thousand. The saving is 2 thousand."],
    }],
    "Cộng, nhân với một số": [{
      answer: 4,
      vi: ["Mỗi lỗi bị trừ 3 điểm từ số điểm ban đầu là 19. Để còn ít nhất 7 điểm, em được mắc tối đa bao nhiêu lỗi?", "Gọi số lỗi là $x$. Chú ý chiều bất đẳng thức khi chia cho số âm.", "Từ $19-3x\\ge7$ suy ra $-3x\\ge-12$. Chia cho $-3$ được $x\\le4$, nên tối đa 4 lỗi."],
      en: ["You start with 19 points and lose 3 per mistake. How many mistakes can you make at most and still have at least 7 points?", "Let $x$ count mistakes. Watch the inequality sign when dividing by a negative number.", "From $19-3x\\ge7$ we get $-3x\\ge-12$. Dividing by $-3$ gives $x\\le4$, so at most 4 mistakes are allowed."],
    }, {
      answer: 7,
      vi: ["Đã có 10 lít nước, mỗi phút bơm thêm 6 lít. Sau ít nhất mấy phút trọn vẹn mới có từ 50 lít trở lên?", "Lập bất đẳng thức cho tổng lượng nước.", "$10+6t\\ge50$ cho $t\\ge20/3$, nên cần 7 phút trọn vẹn."],
      en: ["Starting with 10 litres, a pump adds 6 litres per minute. How many whole minutes are needed to reach at least 50 litres?", "Bound the total volume.", "$10+6t\\ge50$ gives $t\\ge20/3$, so 7 whole minutes are needed."],
    }],
    "Cộng và nhân hai bất đẳng thức": [{
      answer: 54,
      vi: ["Một tấm vải chữ nhật rộng ít nhất 6 dm và dài ít nhất 9 dm. Diện tích nhỏ nhất là bao nhiêu dm²?", "Nhân hai bất đẳng thức cùng chiều có các vế dương.", "Vì $a\\ge6$ và $b\\ge9$ nên $ab\\ge6\\cdot9=54$. Tấm vải 6 dm × 9 dm đạt 54 dm²."],
      en: ["A rectangular cloth is at least 6 dm wide and at least 9 dm long. What is its smallest possible area in dm²?", "Both dimensions are positive, so multiply their lower bounds.", "Since $a\\ge6$ and $b\\ge9$, we get $ab\\ge6\\cdot9=54$. A cloth measuring 6 dm by 9 dm attains 54 dm²."],
    }, {
      answer: 86,
      vi: ["Bưu kiện có mặt đáy chữ nhật rộng tối đa 15 cm, dài tối đa 28 cm. Chu vi đáy lớn nhất bao nhiêu cm?", "Cộng hai cận trên rồi nhân đôi.", "$2(a+b)\\le2(15+28)=86$ cm, đạt được khi cả hai cạnh dài tối đa."],
      en: ["A rectangular parcel base is at most 15 cm wide and 28 cm long. Find its largest possible perimeter in cm.", "Add the upper bounds and double.", "$2(a+b)\\le2(15+28)=86$ cm, attained when both sides reach their limits."],
    }],
    "Lũy thừa và căn": [{
      answer: 13,
      vi: ["Một ô vuông có diện tích không quá 169 cm². Cạnh dài nhất có thể bằng bao nhiêu cm?", "Lấy căn hai vế của bất đẳng thức về diện tích.", "Từ $s^2\\le169$ và $s\\ge0$ suy ra $s\\le\\sqrt{169}=13$. Cạnh 13 cm đạt giới hạn này."],
      en: ["A square has area at most 169 cm². What is its greatest possible side length in centimetres?", "Take square roots on both sides of the area inequality.", "From $s^2\\le169$ and $s\\ge0$ we get $s\\le\\sqrt{169}=13$. A side of 13 cm attains this bound."],
    }, {
      answer: 216,
      vi: ["Cạnh khối lập phương dài ít nhất 6 dm. Thể tích nhỏ nhất bằng bao nhiêu lít?", "Một dm³ bằng một lít.", "Với $a\\ge6$, ta có $a^3\\ge6^3=216$ dm³. Cạnh 6 dm cho 216 lít."],
      en: ["A cube has side length at least 6 dm. Find its minimum volume in litres.", "One cubic dm is one litre.", "For $a\\ge6$, $a^3\\ge6^3=216$ dm³. A 6 dm side gives 216 litres."],
    }],
    "Nghịch đảo": [{
      answer: 3 / 4,
      vi: ["Xe đi 45 km với vận tốc trung bình ít nhất 60 km/h. Thời gian đi tối đa là bao nhiêu giờ?", "Thời gian bằng quãng đường nhân với nghịch đảo của vận tốc.", "Vì $v\\ge60>0$ nên $1/v\\le1/60$. Do đó $t=45/v\\le45/60=3/4$ giờ, đạt khi $v=60$."],
      en: ["A car travels 45 km at an average speed of at least 60 km/h. What is the longest possible travel time in hours?", "Multiply distance by the reciprocal of speed.", "Since $v\\ge60>0$, we have $1/v\\le1/60$. Thus $t=45/v\\le45/60=3/4$ hour, attained at $v=60$."],
    }, {
      answer: 15,
      vi: ["Máy hoàn thành mỗi chu trình trong tối đa 4 giây. Nếu chạy liên tục, trong một phút máy hoàn thành ít nhất mấy chu trình?", "Thời gian mỗi chu trình càng ngắn thì số chu trình càng lớn.", "Vì $0<t\\le4$, ta có $60/t\\ge60/4=15$."],
      en: ["A machine takes at most 4 seconds per cycle. What is the minimum number of cycles it completes in one minute of continuous operation?", "Shorter cycles allow more completions.", "Since $0<t\\le4$, we have $60/t\\ge60/4=15$."],
    }],
  },
  "Bình phương không âm và giá trị tuyệt đối": {
    "Bình phương không âm": [{
      answer: 18,
      vi: ["Hai số thực $a,b$ có tích bằng 9. Tìm giá trị nhỏ nhất của $a^2+b^2$.", "Khai triển $(a-b)^2\\ge0$.", "Từ $(a-b)^2\\ge0$ suy ra $a^2+b^2\\ge2ab=18$. Dấu bằng đạt được khi $a=b=3$."],
      en: ["Two real numbers $a,b$ have product 9. What is the minimum of $a^2+b^2$?", "Expand $(a-b)^2\\ge0$.", "From $(a-b)^2\\ge0$ we get $a^2+b^2\\ge2ab=18$. Taking $a=b=3$ achieves equality."],
    }, {
      answer: 72,
      vi: ["Hai tải $a,b$ có tổng 12. Mức hao phí $a^2+b^2$ nhỏ nhất bằng bao nhiêu?", "Dùng $(a-b)^2\\ge0$.", "$2(a^2+b^2)=12^2+(a-b)^2\\ge144$. Chia đều mỗi tải 6 cho mức 72."],
      en: ["Two loads $a,b$ total 12. Minimize the loss $a^2+b^2$.", "Use $(a-b)^2\\ge0$.", "$2(a^2+b^2)=12^2+(a-b)^2\\ge144$. Equal loads of 6 give 72."],
    }],
    "Bình phương ba số": [{
      answer: 48,
      vi: ["Biết $a^2+b^2+c^2=48$ với $a,b,c$ thực. Giá trị lớn nhất của $ab+bc+ca$ là bao nhiêu?", "Xét tổng bình phương của ba hiệu $a-b,b-c,c-a$.", "Vì $2(48-ab-bc-ca)=(a-b)^2+(b-c)^2+(c-a)^2\\ge0$ nên tổng không vượt quá 48. Lấy $a=b=c=4$ thì đạt 48."],
      en: ["For real $a,b,c$ with $a^2+b^2+c^2=48$, what is the maximum of $ab+bc+ca$?", "Sum the squares of the differences $a-b,b-c,c-a$.", "Since $2(48-ab-bc-ca)=(a-b)^2+(b-c)^2+(c-a)^2\\ge0$, the sum is at most 48. Setting $a=b=c=4$ gives 48."],
    }, {
      answer: 75,
      vi: ["Chia 15 đơn hàng cho ba xe. Tổng bình phương số đơn mỗi xe nhỏ nhất bằng bao nhiêu?", "So sánh bình phương tổng với ba lần tổng bình phương.", "$a^2+b^2+c^2\\ge15^2/3=75$, đạt được khi mỗi xe chở 5 đơn."],
      en: ["Split 15 orders among three vans. Minimize the sum of the squared order counts.", "Compare the squared total with three times the sum of squares.", "$a^2+b^2+c^2\\ge15^2/3=75$, attained with 5 orders per van."],
    }],
    "Bất đẳng thức tam giác": [{
      answer: 11,
      vi: ["Hai lần chỉnh vị trí trên một trục có độ dời $a,b$ tính bằng mm, với $|a|\\le4$ và $|b|\\le7$. Điểm cuối cách điểm đầu tối đa bao nhiêu mm?", "Xét $|a+b|$ khi hai lần chỉnh cùng chiều.", "Theo bất đẳng thức tam giác, $|a+b|\\le|a|+|b|\\le4+7=11$. Chọn $a=4,b=7$ thì đạt 11 mm."],
      en: ["Two adjustments move a point along a line by $a,b$ millimetres, with $|a|\\le4$ and $|b|\\le7$. What is the greatest final distance from its start in millimetres?", "Consider $|a+b|$ for two moves in the same direction.", "By the triangle inequality, $|a+b|\\le|a|+|b|\\le4+7=11$. Taking $a=4,b=7$ gives 11 mm."],
    }, {
      answer: 5,
      vi: ["Đi 13 km rồi đi tiếp 8 km theo hướng tùy chọn. Điểm cuối cách điểm đầu ít nhất bao nhiêu km?", "Dùng bất đẳng thức tam giác đảo.", "Khoảng cách ít nhất là $|13-8|=5$ km, đạt được khi quay ngược lại."],
      en: ["Travel 13 km then 8 km in any direction. Find the minimum possible distance from the start in km.", "Use the reverse triangle inequality.", "The distance is at least $|13-8|=5$ km, attained by reversing direction."],
    }],
    "Giá trị tuyệt đối với một hằng": [{
      answer: 23,
      vi: ["Chiều dài $x$ tính bằng mm phải thỏa $|2x-40|\\le6$. Chiều dài lớn nhất được chấp nhận là bao nhiêu mm?", "Viết điều kiện dưới dạng bất đẳng thức kép.", "Ta có $-6\\le2x-40\\le6$, suy ra $17\\le x\\le23$. Chiều dài lớn nhất là 23 mm."],
      en: ["A length $x$ in millimetres must satisfy $|2x-40|\\le6$. What is the greatest acceptable length in millimetres?", "Rewrite the condition as a double inequality.", "We get $-6\\le2x-40\\le6$, hence $17\\le x\\le23$. The greatest acceptable length is 23 mm."],
    }, {
      answer: 4,
      vi: ["Kho lạnh phải giữ nhiệt độ $T$ từ 14 đến 22 °C. Viết điều kiện thành $|T-18|\\le r$. Tìm $r$ theo °C.", "Tìm khoảng cách từ tâm đến mỗi đầu mút.", "$22-18=18-14=4$ nên $r=4$ °C."],
      en: ["A storeroom must stay between 14 and 22 °C inclusive. Write this as $|T-18|\\le r$. Find $r$ in °C.", "Measure from the centre to either end.", "$22-18=18-14=4$, so $r=4$ °C."],
    }],
    "Chứng minh bằng xét hiệu": [{
      answer: 5,
      vi: ["Hai biểu thức $A=2x^2+14$ và $B=x^2+6x$ với $x$ thực chênh nhau ít nhất bao nhiêu?", "Xét hiệu $A-B$ rồi hoàn thành bình phương.", "Ta có $A-B=x^2-6x+14=(x-3)^2+5\\ge5$. Tại $x=3$ hiệu đạt 5."],
      en: ["What is the smallest possible gap between $A=2x^2+14$ and $B=x^2+6x$ for real $x$?", "Complete the square in $A-B$.", "We have $A-B=x^2-6x+14=(x-3)^2+5\\ge5$. At $x=3$ the difference reaches 5."],
    }, {
      answer: 6,
      vi: ["Hai gói cước có giá $A=5x+10$ và $B=2x+28$ nghìn đồng cho $x$ giờ. Sau bao nhiêu giờ hai gói bằng giá?", "Xét khi hiệu đổi dấu.", "$A-B=3(x-6)$ âm trước 6 giờ, bằng 0 tại 6 giờ rồi dương."],
      en: ["Two plans cost $A=5x+10$ and $B=2x+28$ thousand đồng for $x$ hours. At how many hours do they cost the same?", "Find where the difference changes sign.", "$A-B=3(x-6)$ is negative before 6 hours, zero at 6 and positive afterwards."],
    }],
  },
  "Bất đẳng thức Cauchy giữa trung bình cộng và trung bình nhân": {
    "Hai số không âm": [{
      answer: 7,
      vi: ["Hai số dương có tích bằng 49. Trung bình cộng nhỏ nhất của chúng là bao nhiêu?", "So sánh trung bình cộng với trung bình nhân.", "Theo Cauchy, $(a+b)/2\\ge\\sqrt{ab}=\\sqrt{49}=7$. Hai số cùng bằng 7 thì đạt cận này."],
      en: ["Two positive numbers have product 49. What is their smallest possible arithmetic mean?", "Compare the arithmetic and geometric means.", "By AM–GM, $(a+b)/2\\ge\\sqrt{ab}=\\sqrt{49}=7$. Two values of 7 attain this bound."],
    }, {
      answer: 20,
      vi: ["Với tốc độ $v>0$, chi phí là $4v+25/v$. Tìm chi phí thấp nhất.", "Áp dụng bất đẳng thức trung bình cộng và trung bình nhân cho hai hạng tử.", "$4v+25/v\\ge2\\sqrt{100}=20$. Dấu bằng khi $v=5/2$."],
      en: ["At speed $v>0$, cost is $4v+25/v$. Find the minimum cost.", "Apply AM–GM to the two terms.", "$4v+25/v\\ge2\\sqrt{100}=20$, with equality at $v=5/2$."],
    }],
    "Vì sao đúng": [{
      answer: 9,
      vi: ["Với $a=64,b=25$, tổng $a+b$ lớn hơn $2\\sqrt{ab}$ bao nhiêu?", "Viết hiệu thành bình phương của hiệu hai căn.", "Ta có $a+b-2\\sqrt{ab}=(\\sqrt a-\\sqrt b)^2=(8-5)^2=9$."],
      en: ["For $a=64,b=25$, by how much does $a+b$ exceed $2\\sqrt{ab}$?", "Write the difference as the square of a difference of roots.", "We get $a+b-2\\sqrt{ab}=(\\sqrt a-\\sqrt b)^2=(8-5)^2=9$."],
    }, {
      answer: 49,
      vi: ["Hai ô vuông có diện tích 16 và $b>16$ cm². Biết $16+b-2\\sqrt{16b}=9$. Tìm $b$.", "Viết vế trái theo hiệu độ dài hai cạnh.", "$(\\sqrt b-4)^2=9$ và $\\sqrt b>4$, nên $\\sqrt b=7$ và $b=49$."],
      en: ["Two squares have areas 16 and $b>16$ cm². Given $16+b-2\\sqrt{16b}=9$, find $b$.", "Use the difference of their side lengths.", "$(\\sqrt b-4)^2=9$ and $\\sqrt b>4$, so $\\sqrt b=7$ and $b=49$."],
    }],
    "Các dạng hay dùng": [{
      answer: 12,
      vi: ["Một hộp chữ nhật có thể tích 64 dm³. Tổng nhỏ nhất của chiều dài, chiều rộng và chiều cao là bao nhiêu dm?", "Áp dụng Cauchy cho ba kích thước.", "Ta có $a+b+c\\ge3\\sqrt[3]{abc}=3\\cdot4=12$. Hộp lập phương cạnh 4 dm đạt tổng 12 dm."],
      en: ["A rectangular box has volume 64 dm³. What is the smallest possible sum of its length, width and height in decimetres?", "Apply AM–GM to the three dimensions.", "We get $a+b+c\\ge3\\sqrt[3]{abc}=3\\cdot4=12$. A cube of side 4 dm attains a sum of 12 dm."],
    }, {
      answer: 8,
      vi: ["Cắt thanh dài 6 dm thành ba đoạn làm chiều dài, rộng và cao của một hộp chữ nhật. Thể tích lớn nhất của hộp là bao nhiêu dm³?", "Dùng trung bình nhân của ba chiều.", "$abc\\le((a+b+c)/3)^3=8$. Cắt ba đoạn dài 2 dm thì đạt 8 dm³."],
      en: ["Cut a 6 dm rod into the three dimensions of a rectangular box. Find the maximum volume in dm³.", "Use the geometric mean of the dimensions.", "$abc\\le((a+b+c)/3)^3=8$. Three 2 dm pieces give 8 dm³."],
    }],
    "Tổng và tích": [{
      answer: 144,
      vi: ["Chia 24 học sinh thành hai đội. Mỗi bạn ở đội này đấu một trận với từng bạn ở đội kia. Có thể tổ chức tối đa bao nhiêu trận?", "Số trận là tích hai số người, còn tổng số người cố định.", "Vì $a+b=24$ nên $ab\\le(24/2)^2=144$. Chia đều mỗi đội 12 bạn thì có 144 trận."],
      en: ["Split 24 students into two teams. Each student plays every student on the other team once. What is the greatest possible number of games?", "The number of games is the product of the team sizes, whose sum is fixed.", "Since $a+b=24$, we have $ab\\le(24/2)^2=144$. Two teams of 12 give 144 games."],
    }, {
      answer: 26,
      vi: ["Một lưới chữ nhật có đúng 169 ô. Tổng số hàng và số cột nhỏ nhất bằng bao nhiêu?", "Tích hai số là số ô.", "$m+n\\ge2\\sqrt{169}=26$. Lưới $13\\times13$ đạt cận này."],
      en: ["A rectangular grid has exactly 169 cells. Minimize the number of rows plus the number of columns.", "Their product counts cells.", "$m+n\\ge2\\sqrt{169}=26$. A $13\\times13$ grid attains this bound."],
    }],
    "Ba điều kiện": [{
      answer: 0,
      choices: { vi: ["Cận đúng nhưng không đạt được", "Đạt giá trị 6 tại $x=5$", "Không áp dụng được vì $9/x$ âm"], en: ["The bound holds but cannot be attained", "The value 6 occurs at $x=5$", "The inequality fails because $9/x$ is negative"] },
      vi: ["Với $x\\ge5$, một bạn dùng $x+9/x\\ge6$ rồi kết luận giá trị nhỏ nhất là 6. Nhận xét nào đúng?", "Tìm giá trị của $x$ để hai số hạng bằng nhau rồi đối chiếu với miền đã cho.", "Dấu bằng đòi hỏi $x=9/x$, nên $x=3$ vì $x>0$. Giá trị này nằm ngoài miền $x\\ge5$, do đó 6 chỉ là một cận dưới."],
      en: ["For $x\\ge5$, a student uses $x+9/x\\ge6$ and concludes that the minimum is 6. Which assessment is correct?", "Find when the two terms are equal and check that value against the domain.", "Equality requires $x=9/x$, giving $x=3$ since $x>0$. This lies outside $x\\ge5$, so 6 is only a lower bound."],
    }, {
      answer: 0,
      choices: { vi: ["Tích lớn nhất là 20", "Tích lớn nhất là 20,25", "Hai hàng có thể bằng nhau"], en: ["Maximum product is 20", "Maximum product is 20.25", "The rows can be equal"] },
      vi: ["Khi chia 9 ghế thành hai hàng có số ghế nguyên dương $a,b$, nhận xét nào đúng?", "Xem có thể đạt $a=b$ hay không.", "$ab\\le(9/2)^2=20{,}25$. Tích nguyên nên tối đa là 20, đạt tại 4 và 5."],
      en: ["Nine chairs are split into rows of positive integer sizes $a,b$. Which statement is true?", "Check if $a=b$ is possible.", "$ab\\le(9/2)^2=20.25$. The product is integral, so its maximum is 20 at 4 and 5."],
    }],
    "Điểm rơi": [{
      answer: 10,
      vi: ["Với $x\\ge8$, hãy tìm giá trị nhỏ nhất của $x+16/x$ bằng cách tách hạng tử.", "Tách $x$ sao cho một phần bằng $16/x$ tại $x=8$.", "Viết $x+16/x=(x/4+16/x)+3x/4$. Theo Cauchy, ngoặc đầu ít nhất là $2\\sqrt4=4$. Phần còn lại ít nhất là 6. Tại $x=8$, tổng đạt $4+6=10$."],
      en: ["For $x\\ge8$, split a term to find the minimum of $x+16/x$.", "Split $x$ so that one part equals $16/x$ at $x=8$.", "Write $x+16/x=(x/4+16/x)+3x/4$. By AM–GM, the parentheses contribute at least $2\\sqrt4=4$. The remaining term is at least 6. At $x=8$ the sum reaches $4+6=10$."],
    }, {
      answer: 17,
      vi: ["Máy chạy ở tốc độ $0<v\\le3$, tốn $v+42/v$ điểm. Tìm mức tiêu hao thấp nhất.", "Tách $42/v$ để có dấu bằng tại 3.", "$v+9/v+33/v\\ge6+11=17$. Đạt được khi $v=3$."],
      en: ["A machine at speed $0<v\\le3$ uses $v+42/v$ points. Minimize consumption.", "Split $42/v$ to get equality at 3.", "$v+9/v+33/v\\ge6+11=17$, attained at $v=3$."],
    }],
  },
  "Bất đẳng thức Cauchy–Schwarz": {
    "Dạng hai cặp số": [{
      answer: 65,
      vi: ["Với $x^2+y^2=5$, giá trị lớn nhất của $(2x+3y)^2$ là bao nhiêu?", "Áp dụng Cauchy–Schwarz cho hai cặp $(2,3)$ và $(x,y)$.", "Ta có $(2x+3y)^2\\le(4+9)\\cdot5=65$. Lấy $(x,y)=\\sqrt{5/13}(2,3)$ thì hai cặp tỉ lệ và đạt 65."],
      en: ["If $x^2+y^2=5$, what is the maximum of $(2x+3y)^2$?", "Apply Cauchy–Schwarz to the pairs $(2,3)$ and $(x,y)$.", "We have $(2x+3y)^2\\le(4+9)\\cdot5=65$. Taking $(x,y)=\\sqrt{5/13}(2,3)$ makes the pairs proportional and attains 65."],
    }, {
      answer: 25,
      vi: ["Hai đầu ra thỏa $3x+4y=25$. Tìm năng lượng nhỏ nhất $x^2+y^2$.", "Dùng Cauchy–Schwarz cho $(3,4)$ và $(x,y)$.", "$25^2\\le25(x^2+y^2)$ nên mức thấp nhất là 25 tại $(3,4)$."],
      en: ["Two outputs satisfy $3x+4y=25$. Minimize energy $x^2+y^2$.", "Apply Cauchy–Schwarz to $(3,4)$ and $(x,y)$.", "$25^2\\le25(x^2+y^2)$ gives a minimum of 25 at $(3,4)$."],
    }],
    "Vì sao đúng": [{
      answer: 49,
      vi: ["Tính nhanh hiệu $(3^2+2^2)(4^2+5^2)-(3\\cdot4+2\\cdot5)^2$.", "Dùng hằng đẳng thức trong chứng minh Cauchy–Schwarz với $a=3,b=2,x=4,y=5$.", "Hiệu bằng $(ay-bx)^2=(3\\cdot5-2\\cdot4)^2=(15-8)^2=49$."],
      en: ["Evaluate $(3^2+2^2)(4^2+5^2)-(3\\cdot4+2\\cdot5)^2$ using a shortcut.", "Use the identity behind Cauchy–Schwarz with $a=3,b=2,x=4,y=5$.", "The difference is $(ay-bx)^2=(3\\cdot5-2\\cdot4)^2=(15-8)^2=49$."],
    }, {
      answer: 6,
      vi: ["Tìm $x$ để $(4^2+6^2)(x^2+9^2)=(4x+54)^2$.", "Viết hiệu hai vế thành bình phương.", "Hiệu là $(36-6x)^2$. Nó bằng 0 khi $x=6$."],
      en: ["Find $x$ such that $(4^2+6^2)(x^2+9^2)=(4x+54)^2$.", "Write the difference as a square.", "The difference is $(36-6x)^2$, zero when $x=6$."],
    }],
    "Dạng cộng mẫu": [{
      answer: 3,
      vi: ["Chia 12 giờ thành hai khoảng $x,y>0$ để thực hiện hai việc. Giá trị nhỏ nhất của chi phí $4/x+16/y$ là bao nhiêu?", "Viết các tử số thành bình phương rồi dùng dạng cộng mẫu của Cauchy–Schwarz.", "Ta có $4/x+16/y\\ge(2+4)^2/(x+y)=36/12=3$. Chọn $x=4,y=8$ thì $2/x=4/y$, nên chi phí đạt 3."],
      en: ["Divide 12 hours into two positive time slots $x,y$ for two tasks. What is the minimum cost $4/x+16/y$?", "Write the numerators as squares and apply the fractional form of Cauchy–Schwarz.", "We have $4/x+16/y\\ge(2+4)^2/(x+y)=36/12=3$. Taking $x=4,y=8$ gives $2/x=4/y$, so the cost reaches 3."],
    }, {
      answer: 12,
      vi: ["Chia 12 giờ thành $a,b,c>0$. Tìm chi phí nhỏ nhất $4/a+16/b+36/c$.", "Cộng ba mẫu theo bất đẳng thức Cauchy.", "Chi phí ít nhất là $(2+4+6)^2/12=12$, đạt tại $(2,4,6)$."],
      en: ["Divide 12 hours into $a,b,c>0$. Minimize cost $4/a+16/b+36/c$.", "Apply the Engel form of Cauchy–Schwarz.", "Cost is at least $(2+4+6)^2/12=12$, attained at $(2,4,6)$."],
    }],
    "Giá trị lớn nhất của một biểu thức bậc nhất": [{
      answer: 50,
      vi: ["Một điểm chạy trên đường tròn $x^2+y^2=100$. Điểm số $3x-4y$ lớn nhất bằng bao nhiêu?", "Tìm điểm có vectơ vị trí cùng hướng với $(3,-4)$.", "Theo Cauchy–Schwarz, $3x-4y\\le10\\sqrt{3^2+4^2}=50$. Điểm $(6,-8)$ thuộc đường tròn và cho điểm số $18+32=50$."],
      en: ["A point moves on the circle $x^2+y^2=100$. What is its greatest possible score $3x-4y$?", "Find a position vector pointing in the direction of $(3,-4)$.", "By Cauchy–Schwarz, $3x-4y\\le10\\sqrt{3^2+4^2}=50$. The point $(6,-8)$ lies on the circle and scores $18+32=50$."],
    }, {
      answer: 8,
      vi: ["Khi điểm số $4x+3y$ đạt lớn nhất với $x^2+y^2\\le100$, $x$ bằng bao nhiêu?", "Vectơ tối ưu cùng hướng với $(4,3)$.", "Điểm tối đa là $5\\cdot10$ tại $(x,y)=2(4,3)$, nên $x=8$."],
      en: ["When $4x+3y$ is maximized under $x^2+y^2\\le100$, find $x$.", "The optimal vector points along $(4,3)$.", "The maximum is $5\\cdot10$ at $(x,y)=2(4,3)$, so $x=8$."],
    }],
  },
  "Tìm giá trị lớn nhất và nhỏ nhất": {
    "Giá trị lớn nhất": [{
      answer: 1,
      choices: { vi: ["Điểm lớn nhất là 9", "Điểm có cận trên 9 nhưng không có giá trị lớn nhất", "Điểm lớn nhất là 7"], en: ["The maximum score is 9", "The score is bounded above by 9 but has no maximum", "The maximum score is 7"] },
      vi: ["Trên miền $0\\le t<4$, điểm thưởng là $P(t)=2t+1$. Kết luận nào đúng?", "Xét xem có giá trị $t$ hợp lệ nào cho điểm cao nhất hay không.", "Mọi $t<4$ đều cho $P(t)<9$. Ta luôn có thể tăng $t$ lên $(t+4)/2$ để được điểm cao hơn. Vì vậy không có giá trị lớn nhất."],
      en: ["A bonus score is $P(t)=2t+1$ for $0\\le t<4$. Which conclusion is correct?", "Check whether an allowed value of $t$ actually achieves the highest score.", "Every $t<4$ gives $P(t)<9$. Replacing $t$ by $(t+4)/2$ always gives a higher score. Thus there is no maximum."],
    }, {
      answer: 10,
      vi: ["Điểm $P(n)=11-(n-3)^2$ chỉ tính cho số chẵn $n$ từ 0 đến 8. Điểm cao nhất bằng bao nhiêu?", "Tìm số chẵn gần 3 nhất.", "Cả 2 và 4 cách 3 một đơn vị nên điểm cao nhất là $11-1=10$."],
      en: ["Only even $n$ from 0 to 8 earn a score $P(n)=11-(n-3)^2$. Find the maximum score.", "Find the even numbers nearest 3.", "Both 2 and 4 are one unit away, giving a maximum of $11-1=10$."],
    }],
    "Hai bước của một bài cực trị": [{
      answer: 3,
      vi: ["Chi phí $C(x)=(x-2)^2+(x-4)^2$ với $x$ thực nhỏ nhất tại $x$ bằng bao nhiêu?", "Viết hai bình phương theo độ lệch của $x$ so với trung điểm của 2 và 4.", "Khai triển được $C(x)=2(x-3)^2+2\\ge2$. Dấu bằng đạt được đúng khi $x=3$."],
      en: ["For which real $x$ is the cost $C(x)=(x-2)^2+(x-4)^2$ smallest?", "Use the distance from $x$ to the midpoint of 2 and 4.", "Expanding gives $C(x)=2(x-3)^2+2\\ge2$. Equality holds exactly at $x=3$."],
    }, {
      answer: 5,
      vi: ["Với $x$ thực, tìm giá trị lớn nhất của $\\sqrt{25-(x-2)^2}$ trên miền xác định.", "Tìm cận trên rồi kiểm tra dấu bằng.", "Biểu thức dưới căn không vượt 25. Khi $x=2$, căn bằng 5 nên cực đại là 5."],
      en: ["Maximize $\\sqrt{25-(x-2)^2}$ over its real domain.", "Bound the expression and check equality.", "The radicand is at most 25. At $x=2$ the root equals 5, proving the maximum is 5."],
    }],
    "Đưa về một biến": [{
      answer: 18,
      vi: ["Hai số dương $x,y$ thỏa $2x+y=12$. Tích $xy$ lớn nhất bằng bao nhiêu?", "Thay $y$ theo $x$ rồi hoàn thành bình phương.", "Ta có $y=12-2x$, nên $xy=12x-2x^2=18-2(x-3)^2\\le18$. Chọn $x=3,y=6$ thì đạt 18."],
      en: ["Two positive numbers satisfy $2x+y=12$. What is the greatest possible product $xy$?", "Express $y$ in terms of $x$ and complete the square.", "We have $y=12-2x$, so $xy=12x-2x^2=18-2(x-3)^2\\le18$. Taking $x=3,y=6$ gives 18."],
    }, {
      answer: 24,
      vi: ["Hai kho chứa tổng cộng 6 tấn hàng. Nếu lượng hàng lần lượt là $x,y$ tấn, tìm chi phí nhỏ nhất $2x^2+y^2$.", "Thay $y=6-x$.", "$2x^2+(6-x)^2=3(x-2)^2+24$. Chi phí nhỏ nhất là 24 khi $x=2$ và $y=4$."],
      en: ["Two depots hold 6 tonnes in total. For loads $x,y$ in tonnes, minimize cost $2x^2+y^2$.", "Substitute $y=6-x$.", "$2x^2+(6-x)^2=3(x-2)^2+24$. The minimum cost is 24 for $x=2$ and $y=4$."],
    }],
    "Miền của biến": [{
      answer: 40,
      vi: ["Một hình chữ nhật có chu vi 28 cm và chiều rộng không quá 4 cm. Diện tích lớn nhất bằng bao nhiêu cm²?", "Đặt chiều rộng là $x$ và kiểm tra xem hình vuông có thỏa điều kiện không.", "Diện tích là $x(14-x)=49-(x-7)^2$. Với $0<x\\le4$, giá trị $x$ gần 7 nhất là 4. Diện tích lớn nhất là $4\\cdot10=40$ cm²."],
      en: ["A rectangle has perimeter 28 cm and width at most 4 cm. What is its greatest possible area in cm²?", "Call the width $x$ and check whether a square is allowed.", "The area is $x(14-x)=49-(x-7)^2$. For $0<x\\le4$, the closest $x$ to 7 is 4. The maximum area is $4\\cdot10=40$ cm²."],
    }, {
      answer: 4,
      vi: ["Xe chở tối đa 5 thùng mỗi chuyến. Với 19 thùng, số chuyến ít nhất là bao nhiêu?", "Số chuyến phải nguyên.", "$5n\\ge19$ nên $n\\ge3{,}8$. Bốn chuyến đủ chỗ."],
      en: ["A van carries at most 5 crates per trip. Find the minimum trips for 19 crates.", "Trips must be whole numbers.", "$5n\\ge19$ implies $n\\ge3.8$. Four trips suffice."],
    }],
  },
  "Các loại trung bình và chuỗi bất đẳng thức": {
    "Chuỗi bốn trung bình": [{
      answer: 6,
      vi: ["Xếp bốn trung bình điều hòa, nhân, cộng và bình phương của 4 và 9 từ bé đến lớn. Giá trị đứng thứ hai là bao nhiêu?", "Dùng thứ tự của bốn trung bình để chỉ cần tính một giá trị.", "Vì $4\\ne9$, trung bình điều hòa nhỏ nhất, kế đến là trung bình nhân, rồi trung bình cộng và trung bình bình phương. Giá trị thứ hai là $\\sqrt{4\\cdot9}=6$."],
      en: ["Order the harmonic, geometric, arithmetic and quadratic means of 4 and 9 from smallest to largest. What is the second value?", "Use the ordering of means to identify the only one you need to calculate.", "Since $4\\ne9$, the harmonic mean is smallest, followed by the geometric, arithmetic and quadratic means. The second value is $\\sqrt{4\\cdot9}=6$."],
    }, {
      answer: 8,
      vi: ["Trong bốn trung bình điều hòa, nhân, cộng và bình phương của 6 và 12, giá trị nhỏ nhất là bao nhiêu?", "Trung bình điều hòa đứng đầu chuỗi tăng dần.", "$H=2/(1/6+1/12)=8$ là nhỏ nhất."],
      en: ["Find the smallest of the harmonic, geometric, arithmetic and quadratic means of 6 and 12.", "The harmonic mean comes first in ascending order.", "$H=2/(1/6+1/12)=8$ is the smallest."],
    }],
    "Tích tổng nghịch đảo": [{
      answer: 1 / 5,
      vi: ["Hai máy cần lần lượt $a,b$ giờ để hoàn thành riêng một công việc, với $a+b=20$. Năng suất chung nhỏ nhất là bao nhiêu công việc mỗi giờ?", "Nhân năng suất chung $1/a+1/b$ với tổng thời gian.", "Vì $(a+b)(1/a+1/b)\\ge4$, năng suất chung ít nhất là $4/20=1/5$. Khi $a=b=10$, hai máy đạt mức này."],
      en: ["Two machines individually take $a,b$ hours to do a job, with $a+b=20$. What is their lowest combined rate in jobs per hour?", "Multiply their combined rate $1/a+1/b$ by the sum of the times.", "Since $(a+b)(1/a+1/b)\\ge4$, the combined rate is at least $4/20=1/5$. This is attained when $a=b=10$."],
    }, {
      answer: 9,
      vi: ["Với ba tải dương $a,b,c$, tìm mức nhỏ nhất của $(a+b+c)(1/a+1/b+1/c)$.", "Ghép từng căn với nghịch đảo của nó.", "Theo Cauchy, tích ít nhất là $(1+1+1)^2=9$, đạt khi $a=b=c$."],
      en: ["For three positive loads $a,b,c$, minimize $(a+b+c)(1/a+1/b+1/c)$.", "Pair each square root with its reciprocal.", "By Cauchy the product is at least $(1+1+1)^2=9$, attained for $a=b=c$."],
    }],
    "Chuỗi dấu bằng": [{
      answer: 12,
      vi: ["Với $x>0$, tìm giá trị nhỏ nhất của $(x+4/x)+(2x+8/x)$.", "Áp dụng Cauchy cho từng ngoặc rồi kiểm tra hai điều kiện dấu bằng có trùng nhau không.", "Hai ngoặc lần lượt ít nhất bằng $2\\sqrt4=4$ và $2\\sqrt{16}=8$. Cả $x=4/x$ và $2x=8/x$ đều đúng khi $x=2$, nên tổng nhỏ nhất là 12."],
      en: ["For $x>0$, find the minimum of $(x+4/x)+(2x+8/x)$.", "Apply AM–GM to each pair and check whether both equality conditions hold at the same point.", "The pairs are bounded below by $2\\sqrt4=4$ and $2\\sqrt{16}=8$. Both $x=4/x$ and $2x=8/x$ hold at $x=2$, so the minimum is 12."],
    }, {
      answer: 3,
      vi: ["Với $x>0$, để $(x-3)^2+x+9/x$ đạt cận 6 thì $x$ bằng bao nhiêu?", "Cần đồng thời đạt hai dấu bằng.", "Bình phương bằng 0 và $x=9/x$ cùng xảy ra tại $x=3$."],
      en: ["For $x>0$, when does $(x-3)^2+x+9/x$ attain its lower bound of 6?", "Both bounds must be sharp together.", "The square vanishes and $x=9/x$ holds simultaneously at $x=3$."],
    }],
  },
};

export default bank;
