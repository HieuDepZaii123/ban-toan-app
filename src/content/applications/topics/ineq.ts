import type { Applications } from "../types.ts";

const bank: Applications = {
  "Tính chất cơ bản của bất đẳng thức": {
    "So sánh hai số": {
      answer: 1 / 24,
      vi: ["Hai bạn chạy được $7/8$ và $5/6$ cùng một đường đua. Họ cách nhau bao nhiêu phần đường đua?", "Quy đồng mẫu số rồi xét dấu của hiệu.", "Vì $7/8-5/6=(21-20)/24=1/24>0$ nên bạn đầu dẫn trước $1/24$ đường đua."],
      en: ["Two runners have covered $7/8$ and $5/6$ of the same course. What fraction of the course separates them?", "Use a common denominator and check the sign of the difference.", "Since $7/8-5/6=(21-20)/24=1/24>0$, the first runner leads by $1/24$ of the course."],
    },
    "Cộng, nhân với một số": {
      answer: 4,
      vi: ["Mỗi lỗi bị trừ 3 điểm từ số điểm ban đầu là 19. Để còn ít nhất 7 điểm, em được mắc tối đa bao nhiêu lỗi?", "Gọi số lỗi là $x$. Chú ý chiều bất đẳng thức khi chia cho số âm.", "Từ $19-3x\\ge7$ suy ra $-3x\\ge-12$. Chia cho $-3$ được $x\\le4$, nên tối đa 4 lỗi."],
      en: ["You start with 19 points and lose 3 per mistake. How many mistakes can you make at most and still have at least 7 points?", "Let $x$ count mistakes. Watch the inequality sign when dividing by a negative number.", "From $19-3x\\ge7$ we get $-3x\\ge-12$. Dividing by $-3$ gives $x\\le4$, so at most 4 mistakes are allowed."],
    },
    "Cộng và nhân hai bất đẳng thức": {
      answer: 54,
      vi: ["Một tấm vải chữ nhật rộng ít nhất 6 dm và dài ít nhất 9 dm. Diện tích nhỏ nhất là bao nhiêu dm²?", "Nhân hai bất đẳng thức cùng chiều có các vế dương.", "Vì $a\\ge6$ và $b\\ge9$ nên $ab\\ge6\\cdot9=54$. Tấm vải 6 dm × 9 dm đạt 54 dm²."],
      en: ["A rectangular cloth is at least 6 dm wide and at least 9 dm long. What is its smallest possible area in dm²?", "Both dimensions are positive, so multiply their lower bounds.", "Since $a\\ge6$ and $b\\ge9$, we get $ab\\ge6\\cdot9=54$. A cloth measuring 6 dm by 9 dm attains 54 dm²."],
    },
    "Lũy thừa và căn": {
      answer: 13,
      vi: ["Một ô vuông có diện tích không quá 169 cm². Cạnh dài nhất có thể bằng bao nhiêu cm?", "Lấy căn hai vế của bất đẳng thức về diện tích.", "Từ $s^2\\le169$ và $s\\ge0$ suy ra $s\\le\\sqrt{169}=13$. Cạnh 13 cm đạt giới hạn này."],
      en: ["A square has area at most 169 cm². What is its greatest possible side length in centimetres?", "Take square roots on both sides of the area inequality.", "From $s^2\\le169$ and $s\\ge0$ we get $s\\le\\sqrt{169}=13$. A side of 13 cm attains this bound."],
    },
    "Nghịch đảo": {
      answer: 3 / 4,
      vi: ["Xe đi 45 km với vận tốc trung bình ít nhất 60 km/h. Thời gian đi tối đa là bao nhiêu giờ?", "Thời gian bằng quãng đường nhân với nghịch đảo của vận tốc.", "Vì $v\\ge60>0$ nên $1/v\\le1/60$. Do đó $t=45/v\\le45/60=3/4$ giờ, đạt khi $v=60$."],
      en: ["A car travels 45 km at an average speed of at least 60 km/h. What is the longest possible travel time in hours?", "Multiply distance by the reciprocal of speed.", "Since $v\\ge60>0$, we have $1/v\\le1/60$. Thus $t=45/v\\le45/60=3/4$ hour, attained at $v=60$."],
    },
  },
  "Bình phương không âm và giá trị tuyệt đối": {
    "Bình phương không âm": {
      answer: 18,
      vi: ["Hai số thực $a,b$ có tích bằng 9. Tìm giá trị nhỏ nhất của $a^2+b^2$.", "Khai triển $(a-b)^2\\ge0$.", "Từ $(a-b)^2\\ge0$ suy ra $a^2+b^2\\ge2ab=18$. Dấu bằng đạt được khi $a=b=3$."],
      en: ["Two real numbers $a,b$ have product 9. What is the minimum of $a^2+b^2$?", "Expand $(a-b)^2\\ge0$.", "From $(a-b)^2\\ge0$ we get $a^2+b^2\\ge2ab=18$. Taking $a=b=3$ achieves equality."],
    },
    "Bình phương ba số": {
      answer: 48,
      vi: ["Biết $a^2+b^2+c^2=48$ với $a,b,c$ thực. Giá trị lớn nhất của $ab+bc+ca$ là bao nhiêu?", "Xét tổng bình phương của ba hiệu $a-b,b-c,c-a$.", "Vì $2(48-ab-bc-ca)=(a-b)^2+(b-c)^2+(c-a)^2\\ge0$ nên tổng không vượt quá 48. Lấy $a=b=c=4$ thì đạt 48."],
      en: ["For real $a,b,c$ with $a^2+b^2+c^2=48$, what is the maximum of $ab+bc+ca$?", "Sum the squares of the differences $a-b,b-c,c-a$.", "Since $2(48-ab-bc-ca)=(a-b)^2+(b-c)^2+(c-a)^2\\ge0$, the sum is at most 48. Setting $a=b=c=4$ gives 48."],
    },
    "Bất đẳng thức tam giác": {
      answer: 11,
      vi: ["Hai lần chỉnh vị trí trên một trục có độ dời $a,b$ tính bằng mm, với $|a|\\le4$ và $|b|\\le7$. Điểm cuối cách điểm đầu tối đa bao nhiêu mm?", "Xét $|a+b|$ khi hai lần chỉnh cùng chiều.", "Theo bất đẳng thức tam giác, $|a+b|\\le|a|+|b|\\le4+7=11$. Chọn $a=4,b=7$ thì đạt 11 mm."],
      en: ["Two adjustments move a point along a line by $a,b$ millimetres, with $|a|\\le4$ and $|b|\\le7$. What is the greatest final distance from its start in millimetres?", "Consider $|a+b|$ for two moves in the same direction.", "By the triangle inequality, $|a+b|\\le|a|+|b|\\le4+7=11$. Taking $a=4,b=7$ gives 11 mm."],
    },
    "Giá trị tuyệt đối với một hằng": {
      answer: 23,
      vi: ["Chiều dài $x$ tính bằng mm phải thỏa $|2x-40|\\le6$. Chiều dài lớn nhất được chấp nhận là bao nhiêu mm?", "Viết điều kiện dưới dạng bất đẳng thức kép.", "Ta có $-6\\le2x-40\\le6$, suy ra $17\\le x\\le23$. Chiều dài lớn nhất là 23 mm."],
      en: ["A length $x$ in millimetres must satisfy $|2x-40|\\le6$. What is the greatest acceptable length in millimetres?", "Rewrite the condition as a double inequality.", "We get $-6\\le2x-40\\le6$, hence $17\\le x\\le23$. The greatest acceptable length is 23 mm."],
    },
    "Chứng minh bằng xét hiệu": {
      answer: 5,
      vi: ["Hai biểu thức $A=2x^2+14$ và $B=x^2+6x$ với $x$ thực chênh nhau ít nhất bao nhiêu?", "Xét hiệu $A-B$ rồi hoàn thành bình phương.", "Ta có $A-B=x^2-6x+14=(x-3)^2+5\\ge5$. Tại $x=3$ hiệu đạt 5."],
      en: ["What is the smallest possible gap between $A=2x^2+14$ and $B=x^2+6x$ for real $x$?", "Complete the square in $A-B$.", "We have $A-B=x^2-6x+14=(x-3)^2+5\\ge5$. At $x=3$ the difference reaches 5."],
    },
  },
  "Bất đẳng thức Cauchy giữa trung bình cộng và trung bình nhân": {
    "Hai số không âm": {
      answer: 7,
      vi: ["Hai số dương có tích bằng 49. Trung bình cộng nhỏ nhất của chúng là bao nhiêu?", "So sánh trung bình cộng với trung bình nhân.", "Theo Cauchy, $(a+b)/2\\ge\\sqrt{ab}=\\sqrt{49}=7$. Hai số cùng bằng 7 thì đạt cận này."],
      en: ["Two positive numbers have product 49. What is their smallest possible arithmetic mean?", "Compare the arithmetic and geometric means.", "By AM–GM, $(a+b)/2\\ge\\sqrt{ab}=\\sqrt{49}=7$. Two values of 7 attain this bound."],
    },
    "Vì sao đúng": {
      answer: 9,
      vi: ["Với $a=64,b=25$, tổng $a+b$ lớn hơn $2\\sqrt{ab}$ bao nhiêu?", "Viết hiệu thành bình phương của hiệu hai căn.", "Ta có $a+b-2\\sqrt{ab}=(\\sqrt a-\\sqrt b)^2=(8-5)^2=9$."],
      en: ["For $a=64,b=25$, by how much does $a+b$ exceed $2\\sqrt{ab}$?", "Write the difference as the square of a difference of roots.", "We get $a+b-2\\sqrt{ab}=(\\sqrt a-\\sqrt b)^2=(8-5)^2=9$."],
    },
    "Các dạng hay dùng": {
      answer: 12,
      vi: ["Một hộp chữ nhật có thể tích 64 dm³. Tổng nhỏ nhất của chiều dài, chiều rộng và chiều cao là bao nhiêu dm?", "Áp dụng Cauchy cho ba kích thước.", "Ta có $a+b+c\\ge3\\sqrt[3]{abc}=3\\cdot4=12$. Hộp lập phương cạnh 4 dm đạt tổng 12 dm."],
      en: ["A rectangular box has volume 64 dm³. What is the smallest possible sum of its length, width and height in decimetres?", "Apply AM–GM to the three dimensions.", "We get $a+b+c\\ge3\\sqrt[3]{abc}=3\\cdot4=12$. A cube of side 4 dm attains a sum of 12 dm."],
    },
    "Tổng và tích": {
      answer: 144,
      vi: ["Chia 24 học sinh thành hai đội. Mỗi bạn ở đội này đấu một trận với từng bạn ở đội kia. Có thể tổ chức tối đa bao nhiêu trận?", "Số trận là tích hai số người, còn tổng số người cố định.", "Vì $a+b=24$ nên $ab\\le(24/2)^2=144$. Chia đều mỗi đội 12 bạn thì có 144 trận."],
      en: ["Split 24 students into two teams. Each student plays every student on the other team once. What is the greatest possible number of games?", "The number of games is the product of the team sizes, whose sum is fixed.", "Since $a+b=24$, we have $ab\\le(24/2)^2=144$. Two teams of 12 give 144 games."],
    },
    "Ba điều kiện": {
      answer: 0,
      choices: { vi: ["Cận đúng nhưng không đạt được", "Đạt giá trị 6 tại $x=5$", "Không áp dụng được vì $9/x$ âm"], en: ["The bound holds but cannot be attained", "The value 6 occurs at $x=5$", "The inequality fails because $9/x$ is negative"] },
      vi: ["Với $x\\ge5$, một bạn dùng $x+9/x\\ge6$ rồi kết luận giá trị nhỏ nhất là 6. Nhận xét nào đúng?", "Tìm giá trị của $x$ để hai số hạng bằng nhau rồi đối chiếu với miền đã cho.", "Dấu bằng đòi hỏi $x=9/x$, nên $x=3$ vì $x>0$. Giá trị này nằm ngoài miền $x\\ge5$, do đó 6 chỉ là một cận dưới."],
      en: ["For $x\\ge5$, a student uses $x+9/x\\ge6$ and concludes that the minimum is 6. Which assessment is correct?", "Find when the two terms are equal and check that value against the domain.", "Equality requires $x=9/x$, giving $x=3$ since $x>0$. This lies outside $x\\ge5$, so 6 is only a lower bound."],
    },
    "Điểm rơi": {
      answer: 10,
      vi: ["Với $x\\ge8$, hãy tìm giá trị nhỏ nhất của $x+16/x$ bằng cách tách hạng tử.", "Tách $x$ sao cho một phần bằng $16/x$ tại $x=8$.", "Viết $x+16/x=(x/4+16/x)+3x/4$. Theo Cauchy, ngoặc đầu ít nhất là $2\\sqrt4=4$. Phần còn lại ít nhất là 6. Tại $x=8$, tổng đạt $4+6=10$."],
      en: ["For $x\\ge8$, split a term to find the minimum of $x+16/x$.", "Split $x$ so that one part equals $16/x$ at $x=8$.", "Write $x+16/x=(x/4+16/x)+3x/4$. By AM–GM, the parentheses contribute at least $2\\sqrt4=4$. The remaining term is at least 6. At $x=8$ the sum reaches $4+6=10$."],
    },
  },
  "Bất đẳng thức Cauchy–Schwarz": {
    "Dạng hai cặp số": {
      answer: 65,
      vi: ["Với $x^2+y^2=5$, giá trị lớn nhất của $(2x+3y)^2$ là bao nhiêu?", "Áp dụng Cauchy–Schwarz cho hai cặp $(2,3)$ và $(x,y)$.", "Ta có $(2x+3y)^2\\le(4+9)\\cdot5=65$. Lấy $(x,y)=\\sqrt{5/13}(2,3)$ thì hai cặp tỉ lệ và đạt 65."],
      en: ["If $x^2+y^2=5$, what is the maximum of $(2x+3y)^2$?", "Apply Cauchy–Schwarz to the pairs $(2,3)$ and $(x,y)$.", "We have $(2x+3y)^2\\le(4+9)\\cdot5=65$. Taking $(x,y)=\\sqrt{5/13}(2,3)$ makes the pairs proportional and attains 65."],
    },
    "Vì sao đúng": {
      answer: 49,
      vi: ["Tính nhanh hiệu $(3^2+2^2)(4^2+5^2)-(3\\cdot4+2\\cdot5)^2$.", "Dùng hằng đẳng thức trong chứng minh Cauchy–Schwarz với $a=3,b=2,x=4,y=5$.", "Hiệu bằng $(ay-bx)^2=(3\\cdot5-2\\cdot4)^2=(15-8)^2=49$."],
      en: ["Evaluate $(3^2+2^2)(4^2+5^2)-(3\\cdot4+2\\cdot5)^2$ using a shortcut.", "Use the identity behind Cauchy–Schwarz with $a=3,b=2,x=4,y=5$.", "The difference is $(ay-bx)^2=(3\\cdot5-2\\cdot4)^2=(15-8)^2=49$."],
    },
    "Dạng cộng mẫu": {
      answer: 3,
      vi: ["Chia 12 giờ thành hai khoảng $x,y>0$ để thực hiện hai việc. Giá trị nhỏ nhất của chi phí $4/x+16/y$ là bao nhiêu?", "Viết các tử số thành bình phương rồi dùng dạng cộng mẫu của Cauchy–Schwarz.", "Ta có $4/x+16/y\\ge(2+4)^2/(x+y)=36/12=3$. Chọn $x=4,y=8$ thì $2/x=4/y$, nên chi phí đạt 3."],
      en: ["Divide 12 hours into two positive time slots $x,y$ for two tasks. What is the minimum cost $4/x+16/y$?", "Write the numerators as squares and apply the fractional form of Cauchy–Schwarz.", "We have $4/x+16/y\\ge(2+4)^2/(x+y)=36/12=3$. Taking $x=4,y=8$ gives $2/x=4/y$, so the cost reaches 3."],
    },
    "Giá trị lớn nhất của một biểu thức bậc nhất": {
      answer: 50,
      vi: ["Một điểm chạy trên đường tròn $x^2+y^2=100$. Điểm số $3x-4y$ lớn nhất bằng bao nhiêu?", "Tìm điểm có vectơ vị trí cùng hướng với $(3,-4)$.", "Theo Cauchy–Schwarz, $3x-4y\\le10\\sqrt{3^2+4^2}=50$. Điểm $(6,-8)$ thuộc đường tròn và cho điểm số $18+32=50$."],
      en: ["A point moves on the circle $x^2+y^2=100$. What is its greatest possible score $3x-4y$?", "Find a position vector pointing in the direction of $(3,-4)$.", "By Cauchy–Schwarz, $3x-4y\\le10\\sqrt{3^2+4^2}=50$. The point $(6,-8)$ lies on the circle and scores $18+32=50$."],
    },
  },
  "Tìm giá trị lớn nhất và nhỏ nhất": {
    "Giá trị lớn nhất": {
      answer: 1,
      choices: { vi: ["Điểm lớn nhất là 9", "Điểm có cận trên 9 nhưng không có giá trị lớn nhất", "Điểm lớn nhất là 7"], en: ["The maximum score is 9", "The score is bounded above by 9 but has no maximum", "The maximum score is 7"] },
      vi: ["Trên miền $0\\le t<4$, điểm thưởng là $P(t)=2t+1$. Kết luận nào đúng?", "Xét xem có giá trị $t$ hợp lệ nào cho điểm cao nhất hay không.", "Mọi $t<4$ đều cho $P(t)<9$. Ta luôn có thể tăng $t$ lên $(t+4)/2$ để được điểm cao hơn. Vì vậy không có giá trị lớn nhất."],
      en: ["A bonus score is $P(t)=2t+1$ for $0\\le t<4$. Which conclusion is correct?", "Check whether an allowed value of $t$ actually achieves the highest score.", "Every $t<4$ gives $P(t)<9$. Replacing $t$ by $(t+4)/2$ always gives a higher score. Thus there is no maximum."],
    },
    "Hai bước của một bài cực trị": {
      answer: 3,
      vi: ["Chi phí $C(x)=(x-2)^2+(x-4)^2$ với $x$ thực nhỏ nhất tại $x$ bằng bao nhiêu?", "Viết hai bình phương theo độ lệch của $x$ so với trung điểm của 2 và 4.", "Khai triển được $C(x)=2(x-3)^2+2\\ge2$. Dấu bằng đạt được đúng khi $x=3$."],
      en: ["For which real $x$ is the cost $C(x)=(x-2)^2+(x-4)^2$ smallest?", "Use the distance from $x$ to the midpoint of 2 and 4.", "Expanding gives $C(x)=2(x-3)^2+2\\ge2$. Equality holds exactly at $x=3$."],
    },
    "Đưa về một biến": {
      answer: 18,
      vi: ["Hai số dương $x,y$ thỏa $2x+y=12$. Tích $xy$ lớn nhất bằng bao nhiêu?", "Thay $y$ theo $x$ rồi hoàn thành bình phương.", "Ta có $y=12-2x$, nên $xy=12x-2x^2=18-2(x-3)^2\\le18$. Chọn $x=3,y=6$ thì đạt 18."],
      en: ["Two positive numbers satisfy $2x+y=12$. What is the greatest possible product $xy$?", "Express $y$ in terms of $x$ and complete the square.", "We have $y=12-2x$, so $xy=12x-2x^2=18-2(x-3)^2\\le18$. Taking $x=3,y=6$ gives 18."],
    },
    "Miền của biến": {
      answer: 40,
      vi: ["Một hình chữ nhật có chu vi 28 cm và chiều rộng không quá 4 cm. Diện tích lớn nhất bằng bao nhiêu cm²?", "Đặt chiều rộng là $x$ và kiểm tra xem hình vuông có thỏa điều kiện không.", "Diện tích là $x(14-x)=49-(x-7)^2$. Với $0<x\\le4$, giá trị $x$ gần 7 nhất là 4. Diện tích lớn nhất là $4\\cdot10=40$ cm²."],
      en: ["A rectangle has perimeter 28 cm and width at most 4 cm. What is its greatest possible area in cm²?", "Call the width $x$ and check whether a square is allowed.", "The area is $x(14-x)=49-(x-7)^2$. For $0<x\\le4$, the closest $x$ to 7 is 4. The maximum area is $4\\cdot10=40$ cm²."],
    },
  },
  "Các loại trung bình và chuỗi bất đẳng thức": {
    "Chuỗi bốn trung bình": {
      answer: 6,
      vi: ["Xếp bốn trung bình điều hòa, nhân, cộng và bình phương của 4 và 9 từ bé đến lớn. Giá trị đứng thứ hai là bao nhiêu?", "Dùng thứ tự của bốn trung bình để chỉ cần tính một giá trị.", "Vì $4\\ne9$, trung bình điều hòa nhỏ nhất, kế đến là trung bình nhân, rồi trung bình cộng và trung bình bình phương. Giá trị thứ hai là $\\sqrt{4\\cdot9}=6$."],
      en: ["Order the harmonic, geometric, arithmetic and quadratic means of 4 and 9 from smallest to largest. What is the second value?", "Use the ordering of means to identify the only one you need to calculate.", "Since $4\\ne9$, the harmonic mean is smallest, followed by the geometric, arithmetic and quadratic means. The second value is $\\sqrt{4\\cdot9}=6$."],
    },
    "Tích tổng nghịch đảo": {
      answer: 1 / 5,
      vi: ["Hai máy cần lần lượt $a,b$ giờ để hoàn thành riêng một công việc, với $a+b=20$. Năng suất chung nhỏ nhất là bao nhiêu công việc mỗi giờ?", "Nhân năng suất chung $1/a+1/b$ với tổng thời gian.", "Vì $(a+b)(1/a+1/b)\\ge4$, năng suất chung ít nhất là $4/20=1/5$. Khi $a=b=10$, hai máy đạt mức này."],
      en: ["Two machines individually take $a,b$ hours to do a job, with $a+b=20$. What is their lowest combined rate in jobs per hour?", "Multiply their combined rate $1/a+1/b$ by the sum of the times.", "Since $(a+b)(1/a+1/b)\\ge4$, the combined rate is at least $4/20=1/5$. This is attained when $a=b=10$."],
    },
    "Chuỗi dấu bằng": {
      answer: 12,
      vi: ["Với $x>0$, tìm giá trị nhỏ nhất của $(x+4/x)+(2x+8/x)$.", "Áp dụng Cauchy cho từng ngoặc rồi kiểm tra hai điều kiện dấu bằng có trùng nhau không.", "Hai ngoặc lần lượt ít nhất bằng $2\\sqrt4=4$ và $2\\sqrt{16}=8$. Cả $x=4/x$ và $2x=8/x$ đều đúng khi $x=2$, nên tổng nhỏ nhất là 12."],
      en: ["For $x>0$, find the minimum of $(x+4/x)+(2x+8/x)$.", "Apply AM–GM to each pair and check whether both equality conditions hold at the same point.", "The pairs are bounded below by $2\\sqrt4=4$ and $2\\sqrt{16}=8$. Both $x=4/x$ and $2x=8/x$ hold at $x=2$, so the minimum is 12."],
    },
  },
};

export default bank;
