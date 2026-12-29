import type { Applications } from "../types.ts";

const bank: Applications = {
  "Biến ngẫu nhiên và phân phối": {
    "Biến ngẫu nhiên": [{
      answer: 5,
      vi: ["Tung đồng xu ba lần. Biến ngẫu nhiên $X$ cộng 3 điểm cho mỗi mặt ngửa và trừ 1 điểm cho mỗi mặt sấp. Tìm $X$ khi kết quả là ngửa, sấp, ngửa.", "Đếm số lần xuất hiện của mỗi mặt rồi áp dụng quy tắc tính điểm.", "Có hai lần ngửa và một lần sấp. Biến ngẫu nhiên gán cho kết quả này giá trị $X=2\\cdot3-1=5$."],
      en: ["Flip a coin three times. A random variable $X$ awards 3 points per head and subtracts 1 per tail. Find $X$ for heads, tails, heads.", "Count the outcomes of each type and apply the scoring rule.", "There are two heads and one tail. The random variable assigns this outcome the value $X=2\\cdot3-1=5$."],
    }, {
      answer: 6,
      vi: ["Gieo hai xúc xắc sáu mặt. Gọi X là số chấm lớn hơn, lấy số chung nếu hai mặt bằng nhau. X có thể nhận bao nhiêu giá trị?", "Xét cả trường hợp hai mặt giống nhau.", "X có thể là mọi số từ 1 đến 6 nhờ các cặp giống nhau. Có 6 giá trị."],
      en: ["Roll two six-sided dice and let X be the larger result, using the common result for ties. How many distinct values can X take?", "Consider doubles.", "Doubles realize every value from 1 to 6. That gives 6 possibilities."],
    }],
    "Hàm khối xác suất": [{
      answer: 1 / 6,
      vi: ["Số bưu kiện $X$ chỉ nhận các giá trị 0, 1, 2 với xác suất tương ứng $c,2c,3c$. Tìm $c$.", "Tổng tất cả các giá trị của hàm khối xác suất phải bằng 1.", "Ta có $c+2c+3c=6c=1$, do đó $c=1/6$."],
      en: ["The parcel count $X$ can only be 0, 1 or 2, with probabilities $c,2c,3c$ respectively. Find $c$.", "The values of the probability mass function must sum to 1.", "We have $c+2c+3c=6c=1$, so $c=1/6$."],
    }, {
      answer: 0.55,
      vi: ["Số tin nhắn X có hàm khối xác suất tại 0, 1, 2, 3 lần lượt là 0,15, 0,30, 0,35, 0,20. Tính $P(X\\ge2)$.", "Cộng xác suất các giá trị thỏa điều kiện.", "Chỉ 2 và 3 thỏa mãn nên xác suất là 0,35 + 0,20 = 0,55."],
      en: ["Message count X has probability masses 0.15, 0.30, 0.35, 0.20 at 0, 1, 2, 3 respectively. Find $P(X\\ge2)$.", "Sum masses of qualifying values.", "Only 2 and 3 qualify, giving 0.35 + 0.20 = 0.55."],
    }],
    "Hàm mật độ": [{
      answer: 3 / 4,
      vi: ["Thời gian xử lý $X$ tính bằng phút có mật độ $f(x)=2x$ trên $[0,1]$ và bằng 0 bên ngoài. Tính xác suất thời gian vượt nửa phút.", "Lấy tích phân mật độ từ nửa phút đến cận trên của miền giá trị.", "Ta có $P(X>1/2)=\\int_{1/2}^1 2x\\,dx=1-(1/2)^2=3/4$."],
      en: ["Processing time $X$ in minutes has density $f(x)=2x$ on $[0,1]$ and zero elsewhere. What is the probability it exceeds half a minute?", "Integrate the density from half a minute to the upper endpoint of the support.", "We have $P(X>1/2)=\\int_{1/2}^1 2x\\,dx=1-(1/2)^2=3/4$."],
    }, {
      answer: 3 / 8,
      vi: ["Mật độ $f(x)=cx^2$ trên $[0,2]$ và bằng 0 ở ngoài. Tìm c.", "Diện tích dưới mật độ bằng 1.", "Tích phân trên đoạn là $8c/3=1$ nên c = 3/8."],
      en: ["A density is $f(x)=cx^2$ on $[0,2]$ and zero elsewhere. Find c.", "The area under a density is 1.", "Integration over the interval gives $8c/3=1$, so c = 3/8."],
    }],
    "Xác suất tại một điểm": [{
      answer: 0,
      vi: ["Thời điểm một xe đến phân phối đều liên tục trên khoảng từ 0 đến 10 phút. Xác suất xe đến đúng phút thứ 3, không làm tròn, bằng bao nhiêu?", "Hãy xét độ dài của khoảng chỉ chứa duy nhất thời điểm cần tìm.", "Một điểm có độ dài bằng 0, nên $P(X=3)=\\int_3^3(1/10)\\,dx=0$."],
      en: ["A vehicle's arrival time is continuously uniform between 0 and 10 minutes. What is the probability it arrives at exactly 3 minutes, with no rounding?", "Consider the length of the interval containing just the specified time.", "A single point has length zero, so $P(X=3)=\\int_3^3(1/10)\\,dx=0$."],
    }, {
      answer: 0.4,
      vi: ["Biến X có mật độ liên tục và $P(X\\le7)=0{,}4$. Tính $P(X<7)$.", "Hai biến cố chỉ khác nhau tại 7.", "Vì $P(X=7)=0$ nên xác suất cần tìm là 0,4 − 0 = 0,4."],
      en: ["X has a continuous density and $P(X\\le7)=0.4$. Find $P(X<7)$.", "The events differ only at 7.", "Since $P(X=7)=0$, the result is 0.4 − 0 = 0.4."],
    }],
    "Kiểm tra phân phối": [{
      answer: 2,
      choices: { vi: ["Có, vì hàm liên tục trên đoạn $[0,2]$", "Không, vì tích phân lớn hơn 1", "Không, vì hàm có phần âm và tích phân bằng 0"], en: ["Yes, because the function is continuous on $[0,2]$", "No, because the integral exceeds 1", "No, because the function takes negative values and integrates to 0"] },
      vi: ["Hàm $f(x)=x-1$ trên $[0,2]$ và bằng 0 bên ngoài có thể làm mật độ xác suất không? Chọn lý do đúng.", "Kiểm tra cả dấu của hàm trên đoạn đầu và tích phân toàn miền.", "Trên $[0,1)$ hàm âm. Ngoài ra $\\int_0^2(x-1)\\,dx=2-2=0$, nên cả hai điều kiện của mật độ đều bị vi phạm."],
      en: ["Can $f(x)=x-1$ on $[0,2]$ and zero elsewhere be a probability density? Choose the correct reasoning.", "Check its sign near the left endpoint and its integral over the full support.", "The function is negative on $[0,1)$. Also $\\int_0^2(x-1)\\,dx=2-2=0$, so both density requirements fail."],
    }, {
      answer: 1,
      choices: { vi: ["20%, 30%, 40%", "20%, 30%, 50%", "−10%, 50%, 60%"], en: ["20%, 30%, 40%", "20%, 30%, 50%", "−10%, 50%, 60%"] },
      vi: ["Bảng nào có thể là phân phối xác suất đầy đủ của biến nhận ba giá trị?", "Kiểm tra dấu và tổng ba xác suất.", "Chỉ bảng thứ hai có mọi phần tử không âm và tổng 0,2 + 0,3 + 0,5 = 1."],
      en: ["Which table can be a full probability distribution on three values?", "Check the signs and the sum.", "Only the second table has nonnegative entries summing to 0.2 + 0.3 + 0.5 = 1."],
    }],
  },
  "Kỳ vọng và phương sai": {
    "Kỳ vọng rời rạc": [{
      answer: 7 / 2,
      vi: ["Một đơn hàng chứa 1, 3 hoặc 7 cuốn sách với xác suất lần lượt $1/4,1/2,1/4$. Số sách kỳ vọng trong một đơn hàng là bao nhiêu?", "Nhân mỗi số sách với xác suất tương ứng rồi cộng lại.", "Kỳ vọng là $1\\cdot(1/4)+3\\cdot(1/2)+7\\cdot(1/4)=14/4=7/2$ cuốn."],
      en: ["An order contains 1, 3 or 7 books with probabilities $1/4,1/2,1/4$ respectively. What is the expected number of books per order?", "Multiply each book count by its probability and add the products.", "The expectation is $1\\cdot(1/4)+3\\cdot(1/2)+7\\cdot(1/4)=14/4=7/2$ books."],
    }, {
      answer: 10,
      vi: ["Một trò chơi cho 2 điểm với xác suất 0,75, còn lại cho x điểm. Nếu kỳ vọng là 4 điểm thì x bằng bao nhiêu?", "Dùng xác suất còn lại làm trọng số của x.", "Ta có 2 × 0,75 + 0,25x = 4 nên x = 2,5/0,25 = 10."],
      en: ["A game awards 2 points with probability 0.75 and x points otherwise. If the expected score is 4, find x.", "Use the remaining probability as the weight of x.", "We have 2 × 0.75 + 0.25x = 4, so x = 2.5/0.25 = 10."],
    }],
    "Phương sai": [{
      answer: 9,
      vi: ["Thời gian chờ là 2 hoặc 8 phút với xác suất bằng nhau. Tính phương sai theo đơn vị phút bình phương.", "Tìm kỳ vọng rồi lấy trung bình các bình phương độ lệch so với kỳ vọng.", "Trung bình là $(2+8)/2=5$. Phương sai bằng $((2-5)^2+(8-5)^2)/2=9$ phút bình phương."],
      en: ["Waiting time is either 2 or 8 minutes with equal probability. Find its variance in minutes squared.", "Find the mean and average the squared deviations from it.", "The mean is $(2+8)/2=5$. The variance is $((2-5)^2+(8-5)^2)/2=9$ minutes squared."],
    }, {
      answer: 3,
      vi: ["Một lượt chơi đạt 0 hoặc 4 điểm với xác suất lần lượt 0,75 và 0,25. Tính phương sai theo điểm².", "Tìm kỳ vọng rồi lấy trung bình có trọng số của bình phương độ lệch.", "Kỳ vọng là 1. Phương sai bằng 0,75 × 1² + 0,25 × 3² = 3 điểm²."],
      en: ["One play gives 0 or 4 points with probabilities 0.75 and 0.25. Find the variance in points squared.", "Find the mean, then weight the squared deviations.", "The mean is 1. The variance is 0.75 × 1² + 0.25 × 3² = 3 points squared."],
    }],
    "Biến đổi tuyến tính": [{
      answer: 36,
      vi: ["Một cảm biến trả về $Y=20-3X$. Nếu $\\operatorname{Var}(X)=4$, hãy tìm $\\operatorname{Var}(Y)$.", "Hằng số cộng chỉ dịch chuyển trung bình. Bình phương hệ số của $X$ khi tính phương sai.", "Ta có $\\operatorname{Var}(Y)=(-3)^2\\operatorname{Var}(X)=9\\cdot4=36$."],
      en: ["A sensor outputs $Y=20-3X$. If $\\operatorname{Var}(X)=4$, find $\\operatorname{Var}(Y)$.", "Adding a constant only shifts the mean. Square the coefficient of $X$ when computing variance.", "We have $\\operatorname{Var}(Y)=(-3)^2\\operatorname{Var}(X)=9\\cdot4=36$."],
    }, {
      answer: 26,
      vi: ["Phí giao hàng là Y = 5 + 3X nghìn đồng với X là số km. Nếu quãng đường kỳ vọng là 7 km, phí kỳ vọng là bao nhiêu nghìn đồng?", "Áp dụng tính tuyến tính của kỳ vọng.", "Kỳ vọng phí là 5 + 3 × 7 = 26 nghìn đồng."],
      en: ["Delivery costs Y = 5 + 3X thousand dong for X km. If expected distance is 7 km, what is the expected fee in thousands of dong?", "Use linearity of expectation.", "The expected fee is 5 + 3 × 7 = 26 thousand dong."],
    }],
    "Kỳ vọng không phải mode": [{
      answer: 2,
      vi: ["Số khách mỗi lượt là 1 với xác suất $3/4$ hoặc 9 với xác suất $1/4$. Kỳ vọng lớn hơn giá trị thường gặp nhất bao nhiêu?", "Tìm giá trị có xác suất cao nhất trước, rồi tính trung bình có trọng số.", "Giá trị thường gặp nhất là 1. Kỳ vọng là $1\\cdot3/4+9\\cdot1/4=3$. Hiệu là $3-1=2$."],
      en: ["A group has 1 visitor with probability $3/4$ or 9 visitors with probability $1/4$. By how much does the mean exceed the mode?", "Identify the most probable value first, then compute the weighted average.", "The mode is 1. The mean is $1\\cdot3/4+9\\cdot1/4=3$. The difference is $3-1=2$."],
    }, {
      answer: 0,
      choices: { vi: ["0,5 rồi 0", "0 rồi 0,5", "0,5 rồi 1"], en: ["0.5 then 0", "0 then 0.5", "0.5 then 1"] },
      vi: ["Số bàn thắng X nhận 0, 1, 2 với xác suất 0,6, 0,3, 0,1. Cặp nào ghi đúng kỳ vọng rồi đến mốt?", "Mốt là giá trị có xác suất cao nhất.", "Kỳ vọng là 0,3 + 2 × 0,1 = 0,5. Xác suất 0,6 cao nhất ứng với mốt 0."],
      en: ["Goals X take values 0, 1, 2 with probabilities 0.6, 0.3, 0.1. Which pair gives the mean followed by the mode?", "The mode has highest probability.", "The mean is 0.3 + 2 × 0.1 = 0.5. Probability 0.6 is largest, making 0 the mode."],
    }],
    "Tính phương sai nhanh": [{
      answer: 5,
      vi: ["Biến $X$ nhận 0, 3, 6 với xác suất tương ứng $1/6,1/3,1/2$. Dùng mômen bậc hai để tính nhanh phương sai.", "Tính riêng $E[X^2]$ và $E[X]$, rồi trừ bình phương của kỳ vọng khỏi mômen bậc hai.", "Ta có $E[X]=3/3+6/2=4$ và $E[X^2]=9/3+36/2=21$. Phương sai là $21-4^2=5$."],
      en: ["The values of $X$ are 0, 3 and 6 with probabilities $1/6,1/3,1/2$ respectively. Use the second moment to find the variance.", "Compute $E[X^2]$ and $E[X]$ separately, then subtract the squared mean from the second moment.", "We have $E[X]=3/3+6/2=4$ and $E[X^2]=9/3+36/2=21$. The variance is $21-4^2=5$."],
    }, {
      answer: 41,
      vi: ["Số khách X có kỳ vọng 5 và phương sai 16. Tìm $E[X^2]$.", "Biến đổi công thức tính nhanh phương sai.", "Từ $16=E[X^2]-5^2$ suy ra $E[X^2]=16+25=41$."],
      en: ["Customer count X has mean 5 and variance 16. Find $E[X^2]$.", "Rearrange the variance identity.", "Since $16=E[X^2]-5^2$, we get $E[X^2]=16+25=41$."],
    }],
  },
  "Phân phối nhị thức": {
    "Thử Bernoulli": [{
      answer: 3 / 20,
      vi: ["Một kiện hàng đến đúng hẹn với xác suất $17/20$. Đặt $X=1$ nếu đúng hẹn và $X=0$ nếu trễ. Tính $P(X=0)$.", "Hai kết quả của phép thử Bernoulli là hai biến cố đối nhau.", "Xác suất giao trễ là $1-P(X=1)=1-17/20=3/20$."],
      en: ["A parcel arrives on time with probability $17/20$. Set $X=1$ for an on-time delivery and $X=0$ for a late one. Find $P(X=0)$.", "The two outcomes of a Bernoulli trial are complementary.", "The probability of a late delivery is $1-P(X=1)=1-17/20=3/20$."],
    }, {
      answer: 0.21,
      vi: ["Gọi X là biến Bernoulli chỉ báo khách quay lại, xác suất quay lại là 0,7. Tính phương sai của X.", "Với biến chỉ báo, $X^2=X$.", "Phương sai là p(1 − p) = 0,7 × 0,3 = 0,21."],
      en: ["Let X be the Bernoulli indicator of a customer returning, with return probability 0.7. Find its variance.", "For an indicator, $X^2=X$.", "The variance is p(1 − p) = 0.7 × 0.3 = 0.21."],
    }],
    "Xác suất nhị thức": [{
      answer: 27 / 128,
      vi: ["Mỗi hạt trong 4 hạt giống nảy mầm độc lập với xác suất $1/4$. Xác suất đúng 2 hạt nảy mầm là bao nhiêu?", "Đếm cách chọn hai hạt nảy mầm và nhân với xác suất của một cách cụ thể.", "Có $\\binom42=6$ cách. Xác suất là $6(1/4)^2(3/4)^2=54/256=27/128$."],
      en: ["Each of 4 seeds sprouts independently with probability $1/4$. What is the probability that exactly 2 sprout?", "Count the ways to choose two sprouting seeds and multiply by the probability of one configuration.", "There are $\\binom42=6$ choices. The probability is $6(1/4)^2(3/4)^2=54/256=27/128$."],
    }, {
      answer: 0.73728,
      vi: ["Năm đèn hỏng độc lập với xác suất 0,2 mỗi đèn. Xác suất có nhiều nhất một đèn hỏng là bao nhiêu?", "Xét riêng 0 và 1 đèn hỏng.", "Cộng hai xác suất nhị thức được $0{,}8^5+5\\cdot0{,}2\\cdot0{,}8^4=0{,}73728$."],
      en: ["Five lamps fail independently with probability 0.2 each. What is the probability at most one fails?", "Consider zero and one failure separately.", "The two binomial probabilities sum to $0.8^5+5\\cdot0.2\\cdot0.8^4=0.73728$."],
    }],
    "Kỳ vọng và phương sai nhị thức": [{
      answer: 6,
      vi: ["Trong 32 lượt chơi độc lập, mỗi lượt có xác suất thắng $1/4$. Phương sai của số lượt thắng bằng bao nhiêu?", "Tính kỳ vọng nhị thức $np$ rồi nhân với xác suất thua.", "Số lượt thắng kỳ vọng là $32/4=8$. Phương sai là $8(1-1/4)=6$."],
      en: ["In 32 independent games, the win probability is $1/4$ per game. What is the variance of the number of wins?", "Compute the binomial mean $np$ and multiply by the probability of a loss.", "The expected win count is $32/4=8$. Its variance is $8(1-1/4)=6$."],
    }, {
      answer: 0.25,
      vi: ["Một biến nhị thức có kỳ vọng 12 và phương sai 9. Xác suất thành công mỗi lần bằng bao nhiêu?", "Chia phương sai cho kỳ vọng để khử n.", "Ta có 1 − p = 9/12 nên p = 1/4."],
      en: ["A binomial variable has mean 12 and variance 9. What is the success probability per trial?", "Divide variance by mean to eliminate n.", "We have 1 − p = 9/12, so p = 1/4."],
    }],
    "Điều kiện áp dụng": [{
      answer: 0,
      choices: { vi: ["Rút 4 lần, hoàn lại bi và trộn đều mỗi lần", "Rút 4 lần, không hoàn lại bi", "Rút có hoàn lại đến khi gặp bi xanh đầu tiên"], en: ["Draw 4 times, replacing and mixing each time", "Draw 4 times without replacement", "Draw with replacement until the first blue ball"] },
      vi: ["Một túi có 5 bi đỏ và 3 bi xanh. Quy trình nào cho số bi đỏ được rút có phân phối nhị thức? Các viên bi trong túi có cơ hội được chọn như nhau ở mỗi lần rút.", "Kiểm tra xem số lần rút có cố định và xác suất rút đỏ có giữ nguyên sau mỗi lần không.", "Hoàn lại bi và trộn đều sau mỗi lần giúp các lần rút độc lập với xác suất đỏ $5/8$. Với 4 lần cố định, số bi đỏ có phân phối nhị thức."],
      en: ["A bag has 5 red and 3 blue balls. Which procedure yields a binomial count of red balls? Each draw is uniform at random.", "Check whether the number of draws is fixed and whether the probability of red stays the same after each draw.", "Replacing the ball and mixing after every draw gives independent trials with red probability $5/8$. With 4 fixed draws, the red count is binomial."],
    }, {
      answer: 2,
      choices: { vi: ["Số lần thử cố định", "Các lần thử độc lập", "Xác suất thành công không đổi"], en: ["Fixed trial count", "Independent trials", "Constant success probability"] },
      vi: ["Mười câu hỏi được trả lời độc lập. Xác suất đúng là 0,8 cho năm câu đầu và 0,5 cho năm câu sau. Điều kiện nhị thức nào bị vi phạm khi đếm tổng số câu đúng?", "So sánh các xác suất thành công.", "Hai nhóm có xác suất đúng khác nhau nên không có một p chung cho cả 10 câu."],
      en: ["Ten questions are answered independently. Success probabilities are 0.8 for the first five and 0.5 for the last five. Which binomial condition fails for the total correct?", "Compare success probabilities.", "The two groups differ, so there is no common p for all 10 questions."],
    }],
  },
  "Phân phối chuẩn": {
    "Phân phối chuẩn": [{
      answer: 1 / 3,
      vi: ["Gọi $f$ là mật độ của $X\\sim N(12,9)$, trong đó 9 là phương sai. Tính $\\sqrt{2\\pi}\\,f(12)$.", "Tại trung bình, số mũ bằng 0. Đổi phương sai sang độ lệch chuẩn trước khi thế số.", "Vì $\\sigma=\\sqrt9=3$ và $e^0=1$, ta có $f(12)=1/(3\\sqrt{2\\pi})$. Nhân với $\\sqrt{2\\pi}$ được $1/3$."],
      en: ["Let $f$ be the density of $X\\sim N(12,9)$, where 9 is the variance. Compute $\\sqrt{2\\pi}\\,f(12)$.", "At the mean the exponent vanishes. Convert variance to standard deviation before substituting.", "Since $\\sigma=\\sqrt9=3$ and $e^0=1$, we have $f(12)=1/(3\\sqrt{2\\pi})$. Multiplying by $\\sqrt{2\\pi}$ gives $1/3$."],
    }, {
      answer: 0.5,
      vi: ["Khối lượng X phân phối chuẩn với trung bình 80 g và độ lệch chuẩn 6 g. Tính xác suất một sản phẩm nhẹ hơn 80 g.", "Xét tính đối xứng quanh trung bình.", "Hai phía trung bình có xác suất bằng nhau và xác suất tại 80 bằng 0. Mỗi phía có xác suất 1/2."],
      en: ["Weight X is normal with mean 80 g and standard deviation 6 g. What is the probability a product weighs under 80 g?", "Use symmetry around the mean.", "Both sides have equal probability and 80 has zero point mass. Each side has probability 1/2."],
    }],
    "Đối xứng và tham số": [{
      answer: 46,
      vi: ["Điểm số có phân phối chuẩn với trung bình 40. Tìm ngưỡng $b$ sao cho xác suất điểm trên $b$ bằng xác suất điểm dưới 34.", "Hai đuôi có cùng xác suất khi hai ngưỡng đối xứng qua trung bình.", "Ngưỡng 34 cách trung bình $40-34=6$ điểm về bên trái. Ngưỡng đối xứng là $b=40+6=46$."],
      en: ["Scores are normally distributed with mean 40. Find the cutoff $b$ such that the probability of scoring above $b$ equals the probability of scoring below 34.", "Equal tail probabilities correspond to cutoffs reflected across the mean.", "The cutoff 34 is $40-34=6$ points below the mean. Its reflection is $b=40+6=46$."],
    }, {
      answer: 45,
      vi: ["Biến chuẩn X có $P(X<32)=P(X>58)$. Trung bình của X bằng bao nhiêu?", "Hai ngưỡng đối xứng qua trung bình.", "Trung bình là trung điểm (32 + 58)/2 = 45."],
      en: ["A normal variable X satisfies $P(X<32)=P(X>58)$. What is its mean?", "The two cutoffs mirror each other across the mean.", "Their midpoint is (32 + 58)/2 = 45."],
    }],
    "Chuẩn hóa": [{
      answer: -1.5,
      vi: ["Thời gian chạy có phân phối chuẩn với trung bình 80 giây và phương sai 36 giây bình phương. Điểm chuẩn hóa của thành tích 71 giây là bao nhiêu?", "Lấy sai lệch so với trung bình chia cho căn bậc hai của phương sai.", "Độ lệch chuẩn là $\\sqrt{36}=6$ giây. Điểm chuẩn hóa là $(71-80)/6=-1{,}5$."],
      en: ["Run times are normal with mean 80 seconds and variance 36 seconds squared. What is the z-score for a time of 71 seconds?", "Divide the deviation from the mean by the square root of the variance.", "The standard deviation is $\\sqrt{36}=6$ seconds. The z-score is $(71-80)/6=-1.5$."],
    }, {
      answer: 69,
      vi: ["Điểm thi có trung bình 60 và độ lệch chuẩn 6. Điểm chuẩn hóa z = 1,5 ứng với bao nhiêu điểm gốc?", "Đổi số độ lệch chuẩn thành điểm.", "Điểm gốc là 60 + 1,5 × 6 = 69."],
      en: ["Test scores have mean 60 and standard deviation 6. Which raw score corresponds to z = 1.5?", "Convert standard deviations back to points.", "The raw score is 60 + 1.5 × 6 = 69."],
    }],
    "Quy tắc 68–95–99,7": [{
      answer: 10,
      vi: ["Khối lượng sản phẩm phân phối chuẩn với trung bình 100 g và độ lệch chuẩn 3 g. Theo quy tắc 68–95–99,7, trong 400 sản phẩm có khoảng bao nhiêu sản phẩm nặng hơn 106 g?", "Xác định 106 g cách trung bình mấy độ lệch chuẩn, rồi chia đều phần ngoài khoảng cho hai đuôi.", "Mốc 106 g cao hơn trung bình 2 độ lệch chuẩn. Khoảng 95% nằm giữa hai mốc đối xứng nên đuôi trên chiếm khoảng 2,5%. Ước tính $400\\cdot0{,}025=10$ sản phẩm."],
      en: ["Product weights are normal with mean 100 g and standard deviation 3 g. Using the 68–95–99.7 rule, about how many of 400 products weigh more than 106 g?", "Express 106 g in standard deviations from the mean, then split the probability outside the central interval between the tails.", "The threshold is 2 standard deviations above the mean. About 95% lies in the central interval, leaving about 2.5% in the upper tail. The estimate is $400\\cdot0.025=10$ products."],
    }, {
      answer: 13.5,
      vi: ["Với phân phối chuẩn, theo quy tắc 68–95–99,7, khoảng từ 1 đến 2 độ lệch chuẩn phía trên trung bình chứa khoảng bao nhiêu phần trăm số liệu?", "Trừ hai tỉ lệ trung tâm rồi chia đôi.", "Hai phía cộng lại chiếm 95% − 68% = 27%. Một phía chiếm 13,5%."],
      en: ["For a normal distribution, about what percentage lies between 1 and 2 standard deviations above the mean by the 68–95–99.7 rule?", "Subtract central percentages and halve.", "Both bands total 95% − 68% = 27%. One band contains 13.5%."],
    }],
    "Tính xác suất chuẩn": [{
      answer: 0.1587,
      vi: ["Chiều dài $X$ có phân phối chuẩn với trung bình 50 cm và độ lệch chuẩn 4 cm. Dùng $\\Phi(1)\\approx0{,}8413$ để tính $P(X>54)$, làm tròn đến 4 chữ số thập phân.", "Chuẩn hóa mốc 54 rồi lấy phần bù của xác suất tích lũy.", "Mốc chuẩn hóa là $(54-50)/4=1$. Vậy $P(X>54)=1-\\Phi(1)\\approx1-0{,}8413=0{,}1587$."],
      en: ["Length $X$ is normal with mean 50 cm and standard deviation 4 cm. Use $\\Phi(1)\\approx0.8413$ to find $P(X>54)$ to 4 decimal places.", "Standardize 54 and take the complement of the cumulative probability.", "The standardized cutoff is $(54-50)/4=1$. Thus $P(X>54)=1-\\Phi(1)\\approx1-0.8413=0.1587$."],
    }, {
      answer: 0.6827,
      vi: ["X phân phối chuẩn với trung bình 20 và độ lệch chuẩn 5. Dùng giá trị tra bảng $\\Phi(1)\\approx0{,}84134$ để ước tính $P(15<X<25)$ đến 4 chữ số thập phân.", "Chuẩn hóa hai cận và dùng đối xứng.", "Hai cận thành −1 và 1. Xác suất là 2 × 0,84134 − 1 = 0,68268, làm tròn thành 0,6827."],
      en: ["X is normal with mean 20 and standard deviation 5. Using the table value $\\Phi(1)\\approx0.84134$, estimate $P(15<X<25)$ to four decimal places.", "Standardize both endpoints and use symmetry.", "The bounds become −1 and 1. The probability is 2 × 0.84134 − 1 = 0.68268, which rounds to 0.6827."],
    }],
  },
  "Định lý giới hạn trung tâm": {
    "CLT": [{
      answer: 30,
      vi: ["Mỗi kiện trong 100 kiện độc lập có khối lượng cùng phân phối, trung bình 8 kg và độ lệch chuẩn 3 kg. Khi dùng định lý giới hạn trung tâm để xấp xỉ tổng khối lượng, độ lệch chuẩn của tổng là bao nhiêu kg?", "Cộng phương sai của các kiện độc lập rồi lấy căn bậc hai.", "Phương sai của tổng là $100\\cdot3^2=900$. Xấp xỉ chuẩn cho tổng có trung bình 800 kg và độ lệch chuẩn $\\sqrt{900}=30$ kg."],
      en: ["The weights of 100 parcels are independent and identically distributed with mean 8 kg and standard deviation 3 kg. For a central limit theorem approximation, what is the standard deviation of their total weight in kg?", "Add variances for the independent parcels and take the square root.", "The variance of the sum is $100\\cdot3^2=900$. The normal approximation for the sum has mean 800 kg and standard deviation $\\sqrt{900}=30$ kg."],
    }, {
      answer: 900,
      vi: ["Sáu mươi đơn độc lập cùng phân phối có thời gian xử lý trung bình 15 phút và phương sai hữu hạn. Theo CLT, phân phối chuẩn xấp xỉ tổng thời gian có tâm ở bao nhiêu phút?", "Cộng kỳ vọng của các đơn.", "Trung bình tổng là 60 × 15 = 900 phút."],
      en: ["Sixty independent, identically distributed orders have mean processing time 15 minutes and finite variance. Where is the CLT normal approximation to their total centered, in minutes?", "Add the individual expectations.", "The expected total is 60 × 15 = 900 minutes."],
    }],
    "Ý nghĩa thực hành": [{
      answer: 1,
      choices: { vi: ["Thời gian của lượt đầu tiên", "Thời gian trung bình mỗi ngày", "Thời gian lớn nhất mỗi ngày"], en: ["The first service time", "The daily mean service time", "The daily maximum service time"] },
      vi: ["Thời gian phục vụ có phân phối lệch phải với phương sai hữu hạn. Mỗi ngày, một nhóm lấy trung bình 1.000 lượt độc lập cùng phân phối. Đại lượng nào có thể xấp xỉ chuẩn nhờ định lý giới hạn trung tâm khi mẫu đủ lớn?", "Xét đại lượng thu được bằng cách cộng nhiều quan sát rồi chia cho cỡ mẫu.", "Trung bình ngày tổng hợp 1.000 quan sát độc lập cùng phân phối. Định lý cho phép xấp xỉ chuẩn phân phối của trung bình này khi cỡ mẫu đủ lớn."],
      en: ["Service times are right-skewed with finite variance. Each day a team averages 1,000 independent, identically distributed observations. Which quantity can the central limit theorem approximate by a normal distribution for a sufficiently large sample?", "Identify the quantity formed by summing many observations and dividing by the sample size.", "The daily mean combines 1,000 independent, identically distributed observations. The theorem allows a normal approximation to its distribution for sufficiently large samples."],
    }, {
      answer: 4,
      vi: ["Các quan sát độc lập cùng phân phối có phương sai hữu hạn dương. Khi tăng cỡ mẫu từ 25 lên 400, sai số chuẩn của trung bình mẫu giảm bao nhiêu lần?", "Sai số chuẩn tỉ lệ nghịch với căn cỡ mẫu.", "Tỉ số cũ trên mới là $\\sqrt{400/25}=4$, nên giảm 4 lần."],
      en: ["Independent, identically distributed observations have finite positive variance. By what factor does the sample mean’s standard error shrink as sample size grows from 25 to 400?", "Standard error scales inversely with the square root of sample size.", "The old-to-new ratio is $\\sqrt{400/25}=4$, a fourfold reduction."],
    }],
    "Không áp dụng mù quáng": [{
      answer: 2,
      choices: { vi: ["Vì 500 luôn là cỡ mẫu quá nhỏ", "Vì định lý chỉ áp dụng cho số nguyên", "Vì các bản sao phụ thuộc hoàn toàn vào cùng số đo"], en: ["Because 500 is always too small a sample", "Because the theorem only applies to integers", "Because the copies all depend on the same measurement"] },
      vi: ["Một cảm biến chỉ đo một lần mỗi giờ rồi sao chép cùng giá trị đó thành 500 dòng. Vì sao không thể dùng định lý giới hạn trung tâm cho 500 quan sát độc lập để xấp xỉ trung bình giờ đó?", "So sánh trung bình của 500 bản sao với số đo ban đầu.", "Cả 500 dòng đều là cùng một số đo nên trung bình vẫn bằng số đo đó. Việc sao chép không tạo thêm quan sát độc lập."],
      en: ["A sensor measures once per hour and copies the same reading into 500 rows. Why is the central limit theorem for 500 independent observations unjustified for that hour's mean?", "Compare the mean of 500 copies with the original reading.", "All 500 rows contain one measurement, so their mean equals that reading. Copying creates no additional independent observations."],
    }, {
      answer: 1,
      choices: { vi: ["CLT chỉ áp dụng cho biến chuẩn", "Thiếu phương sai hữu hạn", "Cần cỡ mẫu lẻ"], en: ["The CLT requires normal data", "Finite variance is missing", "The sample size must be odd"] },
      vi: ["Các quan sát độc lập cùng phân phối nhưng có phương sai vô hạn. Vì sao tăng cỡ mẫu chưa đủ để áp dụng CLT cổ điển?", "Kiểm tra giả định về mômen bậc hai.", "CLT cổ điển cho các biến độc lập cùng phân phối cần phương sai hữu hạn. Cỡ mẫu lớn không thay đổi phương sai tổng thể."],
      en: ["Independent, identically distributed observations have infinite variance. Why is increasing the sample size insufficient for the classical CLT?", "Check the second moment assumption.", "The classical i.i.d. CLT requires finite variance. A larger sample does not change population variance."],
    }],
    "Dùng CLT": [{
      answer: 0.9772,
      vi: ["Lấy 100 quan sát độc lập cùng phân phối có trung bình 30 và độ lệch chuẩn 10. Dùng xấp xỉ chuẩn cho trung bình mẫu để tìm $P(\\bar X<32)$ đến 4 chữ số thập phân. Cho $P(0<Z<2)\\approx0{,}4772$ với $Z$ chuẩn tắc.", "Tính sai số chuẩn của trung bình và chuẩn hóa mốc 32. Dùng tính đối xứng của phân phối chuẩn tắc.", "Sai số chuẩn là $10/\\sqrt{100}=1$, nên $z=(32-30)/1=2$. Xác suất xấp xỉ $0{,}5+0{,}4772=0{,}9772$."],
      en: ["Take 100 independent and identically distributed observations with mean 30 and standard deviation 10. Use a normal approximation to estimate $P(\\bar X<32)$ to 4 decimal places. For standard normal $Z$, take $P(0<Z<2)\\approx0.4772$.", "Compute the standard error of the mean and standardize 32. Use symmetry of the standard normal distribution.", "The standard error is $10/\\sqrt{100}=1$, so $z=(32-30)/1=2$. The probability is approximately $0.5+0.4772=0.9772$."],
    }, {
      answer: 0.1587,
      vi: ["Có 64 kiện độc lập cùng phân phối, mỗi kiện có trung bình 4 kg và độ lệch chuẩn 2 kg. Dùng CLT ước tính xác suất tổng vượt 272 kg đến 4 chữ số thập phân, biết $\\Phi(1)\\approx0{,}8413$.", "Chuẩn hóa tổng thay vì trung bình.", "Tổng có trung bình 256 kg và độ lệch chuẩn 16 kg. Ta có z = (272 − 256)/16 = 1 nên xác suất xấp xỉ 1 − 0,8413 = 0,1587."],
      en: ["For 64 independent, identically distributed parcels with mean 4 kg and standard deviation 2 kg each, use the CLT to estimate the chance the total exceeds 272 kg to four decimals. Use $\\Phi(1)\\approx0.8413$.", "Standardize the total.", "The total has mean 256 kg and standard deviation 16 kg. Thus z = (272 − 256)/16 = 1, giving approximately 1 − 0.8413 = 0.1587."],
    }],
  },
  "Học máy và xác suất": {
    "Hợp lý cực đại": [{
      answer: 3 / 4,
      vi: ["Trong 8 phép thử Bernoulli độc lập cùng xác suất thành công $p$, có 6 lần thành công. Tìm ước lượng hợp lý cực đại của $p$.", "Lấy logarit của $p^6(1-p)^2$ rồi cho đạo hàm bằng 0.", "Đạo hàm của log hợp lý là $6/p-2/(1-p)$. Cho bằng 0 được $6(1-p)=2p$, nên $p=6/8=3/4$. Đạo hàm bậc hai âm nên đây là điểm cực đại."],
      en: ["Eight independent Bernoulli trials with common success probability $p$ yield 6 successes. Find the maximum likelihood estimate of $p$.", "Take the logarithm of $p^6(1-p)^2$ and set its derivative to zero.", "The log-likelihood derivative is $6/p-2/(1-p)$. Setting it to zero gives $6(1-p)=2p$, so $p=6/8=3/4$. The second derivative is negative, confirming a maximum."],
    }, {
      answer: 4,
      vi: ["Số cuộc gọi trong bốn giờ độc lập tuân theo cùng phân phối Poisson, lần lượt là 2, 5, 6 và 3. Tìm ước lượng hợp lý cực đại của số cuộc gọi trung bình mỗi giờ.", "Với Poisson, ước lượng hợp lý cực đại là trung bình mẫu.", "Tổng là 16 cuộc trong 4 giờ nên ước lượng là 16/4 = 4 cuộc mỗi giờ."],
      en: ["Independent hourly call counts from the same Poisson distribution are 2, 5, 6 and 3. Find the maximum likelihood estimate of the hourly mean.", "For Poisson data the maximum likelihood estimate is the sample mean.", "The 16 calls over 4 hours give 16/4 = 4 calls per hour."],
    }],
    "Entropy chéo": [{
      answer: 2,
      vi: ["Mô hình gán cho lớp đúng xác suất $e^{-2}$. Tính mất mát entropy chéo của mẫu này bằng logarit tự nhiên.", "Với nhãn chỉ thuộc một lớp, chỉ thành phần của lớp đúng đóng góp vào tổng.", "Mất mát là $-\\ln(e^{-2})=-(-2)=2$."],
      en: ["A model assigns probability $e^{-2}$ to the true class. Compute the cross-entropy loss for this example using natural logarithms.", "With a one-hot label, only the true class contributes to the sum.", "The loss is $-\\ln(e^{-2})=-(-2)=2$."],
    }, {
      answer: 1.5,
      vi: ["Hai mẫu được gán xác suất cho lớp đúng lần lượt là 1/2 và 1/4. Tính entropy chéo trung bình theo bit, dùng logarit cơ số 2.", "Lấy âm logarit từng xác suất trước khi tính trung bình.", "Hai mất mát là 1 và 2 bit. Trung bình là (1 + 2)/2 = 1,5 bit."],
      en: ["Two samples get true-class probabilities 1/2 and 1/4. Find mean cross-entropy in bits using base-2 logarithms.", "Take negative logarithms before averaging.", "The losses are 1 and 2 bits. Their mean is (1 + 2)/2 = 1.5 bits."],
    }],
    "Bayes cho bộ phân loại": [{
      answer: 2 / 3,
      vi: ["Trong kho thư, $1/3$ số thư là quảng cáo. Từ khóa $x$ xuất hiện trong 80% thư quảng cáo và 20% thư còn lại. Nếu một thư có $x$, xác suất đó là thư quảng cáo bằng bao nhiêu?", "Nhân xác suất tiên nghiệm của từng lớp với xác suất xuất hiện từ khóa trong lớp đó rồi chuẩn hóa.", "Hai trọng số là $(1/3)(4/5)=4/15$ và $(2/3)(1/5)=2/15$. Xác suất hậu nghiệm là $4/(4+2)=2/3$."],
      en: ["One third of emails are promotional. Keyword $x$ appears in 80% of promotional emails and 20% of the others. Given that an email contains $x$, what is the probability it is promotional?", "Multiply each class prior by the probability of the keyword in that class, then normalize.", "The weights are $(1/3)(4/5)=4/15$ and $(2/3)(1/5)=2/15$. The posterior probability is $4/(4+2)=2/3$."],
    }, {
      answer: 0.8,
      vi: ["Có 20% ảnh chứa mèo. Bộ phân loại báo có mèo ở 80% ảnh có mèo và 5% ảnh không mèo. Khi máy báo có mèo, xác suất ảnh thực sự có mèo là bao nhiêu?", "So sánh số báo đúng và báo nhầm trong 100 ảnh điển hình.", "Trong 100 ảnh, dự kiến 20 × 0,8 = 16 báo đúng và 80 × 0,05 = 4 báo nhầm. Xác suất là 16/20 = 0,8."],
      en: ["Cats appear in 20% of images. A classifier flags 80% of cat images and 5% of others. Given a flag, what is the probability a cat is present?", "Compare expected true and false flags per 100 images.", "Expect 20 × 0.8 = 16 true flags and 80 × 0.05 = 4 false ones. The posterior is 16/20 = 0.8."],
    }],
    "Đánh giá mô hình": [{
      answer: 15,
      vi: ["Một mô hình đoán đúng 392 trong 400 mẫu huấn luyện và 83 trong 100 mẫu kiểm tra độc lập. Độ chính xác huấn luyện cao hơn độ chính xác kiểm tra bao nhiêu điểm phần trăm?", "Chia số lần đúng cho tổng số mẫu ở từng tập trước khi lấy hiệu.", "Độ chính xác huấn luyện là $392/400=98\\%$, còn độ chính xác kiểm tra là $83/100=83\\%$. Chênh lệch 15 điểm phần trăm là dấu hiệu cần kiểm tra khả năng học quá khớp."],
      en: ["A model correctly classifies 392 of 400 training examples and 83 of 100 independent test examples. How many percentage points higher is its training accuracy than its test accuracy?", "Divide each correct count by its own dataset size before subtracting.", "Training accuracy is $392/400=98\\%$ and test accuracy is $83/100=83\\%$. The 15 percentage point gap suggests checking for overfitting."],
    }, {
      answer: 0.75,
      vi: ["Mô hình phát hiện đúng 45 thư rác và bỏ sót 15 thư rác. Độ thu hồi của lớp thư rác bằng bao nhiêu, dưới dạng số thập phân?", "Chia số phát hiện đúng cho tổng số thư rác thật.", "Có 45 + 15 = 60 thư rác thật. Độ thu hồi là 45/60 = 0,75."],
      en: ["A classifier detects 45 spam emails and misses 15 spam emails. What is spam recall as a decimal?", "Divide true detections by all actual spam.", "There are 45 + 15 = 60 spam emails, so recall is 45/60 = 0.75."],
    }],
    "So với đường cơ sở": [{
      answer: 7,
      vi: ["Tập kiểm tra gồm 150 ảnh mèo và 50 ảnh chó. Mô hình đoán đúng 164 ảnh. Độ chính xác cao hơn cách luôn đoán lớp đa số bao nhiêu điểm phần trăm?", "Tính số ảnh đúng khi luôn đoán mèo rồi so sánh hai tỉ lệ trên cùng tập kiểm tra.", "Luôn đoán mèo cho $150/200=75\\%$. Mô hình đạt $164/200=82\\%$, cao hơn $82-75=7$ điểm phần trăm."],
      en: ["A test set contains 150 cat photos and 50 dog photos. A model gets 164 correct. By how many percentage points does its accuracy exceed the majority-class baseline?", "Find the correct count for always predicting cat and compare both rates on the same test set.", "Always predicting cat gives $150/200=75\\%$. The model scores $164/200=82\\%$, a gain of $82-75=7$ percentage points."],
    }, {
      answer: 181,
      vi: ["Trong 200 mẫu có 180 mẫu lớp A và 20 mẫu lớp B. Cần dự đoán đúng ít nhất bao nhiêu mẫu để vượt độ chính xác của cách luôn đoán A?", "Phải vượt hẳn số dự đoán đúng của cách cơ sở.", "Luôn đoán A đúng 180 mẫu. Muốn vượt phải đúng ít nhất 180 + 1 = 181 mẫu."],
      en: ["Of 200 cases, 180 are class A and 20 class B. What is the fewest correct predictions needed to beat always predicting A?", "Strictly exceed the baseline count.", "Always predicting A gets 180 correct. Beating it takes at least 180 + 1 = 181 correct."],
    }],
    "Cái giá của một dự đoán sai đầy tự tin": [{
      answer: 4,
      vi: ["Với cùng một mẫu, xác suất gán cho lớp đúng giảm từ $1/2$ xuống $1/16$. Mất mát $-\\ln p$ mới gấp bao nhiêu lần mất mát cũ?", "Viết cả hai xác suất dưới dạng lũy thừa của 2 rồi lấy tỉ số hai mất mát.", "Mất mát cũ là $\\ln2$, còn mất mát mới là $\\ln16=4\\ln2$. Tỉ số là 4."],
      en: ["For the same example, the probability assigned to the correct class drops from $1/2$ to $1/16$. How many times as large is the new loss $-\\ln p$ as the old loss?", "Write both probabilities as powers of 2 and take the ratio of the losses.", "The old loss is $\\ln2$ and the new loss is $\\ln16=4\\ln2$. Their ratio is 4."],
    }, {
      answer: 1 / 32,
      vi: ["Một mô hình ban đầu gán xác suất 1/4 cho lớp đúng. Sau khi chỉnh mô hình, mất mát $-\\log_2 p$ tăng thêm 3 bit. Xác suất mới gán cho lớp đúng là bao nhiêu?", "Mỗi bit mất mát tăng thêm làm xác suất lớp đúng giảm một nửa.", "Mất mát ban đầu là 2 bit, sau đó là 5 bit. Xác suất mới là $2^{-5}=1/32$."],
      en: ["A model initially assigns probability 1/4 to the correct class. After tuning, its loss $-\\log_2 p$ increases by 3 bits. What probability does it now assign to the correct class?", "Each additional bit of loss halves the true-class probability.", "Loss rises from 2 to 5 bits. The new probability is $2^{-5}=1/32$."],
    }],
  },
};

export default bank;
