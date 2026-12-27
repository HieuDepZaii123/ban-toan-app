import type { Applications } from "../types.ts";

const bank: Applications = {
  "Biến ngẫu nhiên và phân phối": {
    "Biến ngẫu nhiên": {
      answer: 5,
      vi: ["Tung đồng xu ba lần. Biến ngẫu nhiên $X$ cộng 3 điểm cho mỗi mặt ngửa và trừ 1 điểm cho mỗi mặt sấp. Tìm $X$ khi kết quả là ngửa, sấp, ngửa.", "Đếm số lần xuất hiện của mỗi mặt rồi áp dụng quy tắc tính điểm.", "Có hai lần ngửa và một lần sấp. Biến ngẫu nhiên gán cho kết quả này giá trị $X=2\\cdot3-1=5$."],
      en: ["Flip a coin three times. A random variable $X$ awards 3 points per head and subtracts 1 per tail. Find $X$ for heads, tails, heads.", "Count the outcomes of each type and apply the scoring rule.", "There are two heads and one tail. The random variable assigns this outcome the value $X=2\\cdot3-1=5$."],
    },
    "Hàm khối xác suất": {
      answer: 1 / 6,
      vi: ["Số bưu kiện $X$ chỉ nhận các giá trị 0, 1, 2 với xác suất tương ứng $c,2c,3c$. Tìm $c$.", "Tổng tất cả các giá trị của hàm khối xác suất phải bằng 1.", "Ta có $c+2c+3c=6c=1$, do đó $c=1/6$."],
      en: ["The parcel count $X$ can only be 0, 1 or 2, with probabilities $c,2c,3c$ respectively. Find $c$.", "The values of the probability mass function must sum to 1.", "We have $c+2c+3c=6c=1$, so $c=1/6$."],
    },
    "Hàm mật độ": {
      answer: 3 / 4,
      vi: ["Thời gian xử lý $X$ tính bằng phút có mật độ $f(x)=2x$ trên $[0,1]$ và bằng 0 bên ngoài. Tính xác suất thời gian vượt nửa phút.", "Lấy tích phân mật độ từ nửa phút đến cận trên của miền giá trị.", "Ta có $P(X>1/2)=\\int_{1/2}^1 2x\\,dx=1-(1/2)^2=3/4$."],
      en: ["Processing time $X$ in minutes has density $f(x)=2x$ on $[0,1]$ and zero elsewhere. What is the probability it exceeds half a minute?", "Integrate the density from half a minute to the upper endpoint of the support.", "We have $P(X>1/2)=\\int_{1/2}^1 2x\\,dx=1-(1/2)^2=3/4$."],
    },
    "Xác suất tại một điểm": {
      answer: 0,
      vi: ["Thời điểm một xe đến phân phối đều liên tục trên khoảng từ 0 đến 10 phút. Xác suất xe đến đúng phút thứ 3, không làm tròn, bằng bao nhiêu?", "Hãy xét độ dài của khoảng chỉ chứa duy nhất thời điểm cần tìm.", "Một điểm có độ dài bằng 0, nên $P(X=3)=\\int_3^3(1/10)\\,dx=0$."],
      en: ["A vehicle's arrival time is continuously uniform between 0 and 10 minutes. What is the probability it arrives at exactly 3 minutes, with no rounding?", "Consider the length of the interval containing just the specified time.", "A single point has length zero, so $P(X=3)=\\int_3^3(1/10)\\,dx=0$."],
    },
    "Kiểm tra phân phối": {
      answer: 2,
      choices: { vi: ["Có, vì hàm liên tục trên đoạn $[0,2]$", "Không, vì tích phân lớn hơn 1", "Không, vì hàm có phần âm và tích phân bằng 0"], en: ["Yes, because the function is continuous on $[0,2]$", "No, because the integral exceeds 1", "No, because the function takes negative values and integrates to 0"] },
      vi: ["Hàm $f(x)=x-1$ trên $[0,2]$ và bằng 0 bên ngoài có thể làm mật độ xác suất không? Chọn lý do đúng.", "Kiểm tra cả dấu của hàm trên đoạn đầu và tích phân toàn miền.", "Trên $[0,1)$ hàm âm. Ngoài ra $\\int_0^2(x-1)\\,dx=2-2=0$, nên cả hai điều kiện của mật độ đều bị vi phạm."],
      en: ["Can $f(x)=x-1$ on $[0,2]$ and zero elsewhere be a probability density? Choose the correct reasoning.", "Check its sign near the left endpoint and its integral over the full support.", "The function is negative on $[0,1)$. Also $\\int_0^2(x-1)\\,dx=2-2=0$, so both density requirements fail."],
    },
  },
  "Kỳ vọng và phương sai": {
    "Kỳ vọng rời rạc": {
      answer: 7 / 2,
      vi: ["Một đơn hàng chứa 1, 3 hoặc 7 cuốn sách với xác suất lần lượt $1/4,1/2,1/4$. Số sách kỳ vọng trong một đơn hàng là bao nhiêu?", "Nhân mỗi số sách với xác suất tương ứng rồi cộng lại.", "Kỳ vọng là $1\\cdot(1/4)+3\\cdot(1/2)+7\\cdot(1/4)=14/4=7/2$ cuốn."],
      en: ["An order contains 1, 3 or 7 books with probabilities $1/4,1/2,1/4$ respectively. What is the expected number of books per order?", "Multiply each book count by its probability and add the products.", "The expectation is $1\\cdot(1/4)+3\\cdot(1/2)+7\\cdot(1/4)=14/4=7/2$ books."],
    },
    "Phương sai": {
      answer: 9,
      vi: ["Thời gian chờ là 2 hoặc 8 phút với xác suất bằng nhau. Tính phương sai theo đơn vị phút bình phương.", "Tìm kỳ vọng rồi lấy trung bình các bình phương độ lệch so với kỳ vọng.", "Trung bình là $(2+8)/2=5$. Phương sai bằng $((2-5)^2+(8-5)^2)/2=9$ phút bình phương."],
      en: ["Waiting time is either 2 or 8 minutes with equal probability. Find its variance in minutes squared.", "Find the mean and average the squared deviations from it.", "The mean is $(2+8)/2=5$. The variance is $((2-5)^2+(8-5)^2)/2=9$ minutes squared."],
    },
    "Biến đổi tuyến tính": {
      answer: 36,
      vi: ["Một cảm biến trả về $Y=20-3X$. Nếu $\\operatorname{Var}(X)=4$, hãy tìm $\\operatorname{Var}(Y)$.", "Hằng số cộng chỉ dịch chuyển trung bình. Bình phương hệ số của $X$ khi tính phương sai.", "Ta có $\\operatorname{Var}(Y)=(-3)^2\\operatorname{Var}(X)=9\\cdot4=36$."],
      en: ["A sensor outputs $Y=20-3X$. If $\\operatorname{Var}(X)=4$, find $\\operatorname{Var}(Y)$.", "Adding a constant only shifts the mean. Square the coefficient of $X$ when computing variance.", "We have $\\operatorname{Var}(Y)=(-3)^2\\operatorname{Var}(X)=9\\cdot4=36$."],
    },
    "Kỳ vọng không phải mode": {
      answer: 2,
      vi: ["Số khách mỗi lượt là 1 với xác suất $3/4$ hoặc 9 với xác suất $1/4$. Kỳ vọng lớn hơn giá trị thường gặp nhất bao nhiêu?", "Tìm giá trị có xác suất cao nhất trước, rồi tính trung bình có trọng số.", "Giá trị thường gặp nhất là 1. Kỳ vọng là $1\\cdot3/4+9\\cdot1/4=3$. Hiệu là $3-1=2$."],
      en: ["A group has 1 visitor with probability $3/4$ or 9 visitors with probability $1/4$. By how much does the mean exceed the mode?", "Identify the most probable value first, then compute the weighted average.", "The mode is 1. The mean is $1\\cdot3/4+9\\cdot1/4=3$. The difference is $3-1=2$."],
    },
    "Tính phương sai nhanh": {
      answer: 5,
      vi: ["Biến $X$ nhận 0, 3, 6 với xác suất tương ứng $1/6,1/3,1/2$. Dùng mômen bậc hai để tính nhanh phương sai.", "Tính riêng $E[X^2]$ và $E[X]$, rồi trừ bình phương của kỳ vọng khỏi mômen bậc hai.", "Ta có $E[X]=3/3+6/2=4$ và $E[X^2]=9/3+36/2=21$. Phương sai là $21-4^2=5$."],
      en: ["The values of $X$ are 0, 3 and 6 with probabilities $1/6,1/3,1/2$ respectively. Use the second moment to find the variance.", "Compute $E[X^2]$ and $E[X]$ separately, then subtract the squared mean from the second moment.", "We have $E[X]=3/3+6/2=4$ and $E[X^2]=9/3+36/2=21$. The variance is $21-4^2=5$."],
    },
  },
  "Phân phối nhị thức": {
    "Thử Bernoulli": {
      answer: 3 / 20,
      vi: ["Một kiện hàng đến đúng hẹn với xác suất $17/20$. Đặt $X=1$ nếu đúng hẹn và $X=0$ nếu trễ. Tính $P(X=0)$.", "Hai kết quả của phép thử Bernoulli là hai biến cố đối nhau.", "Xác suất giao trễ là $1-P(X=1)=1-17/20=3/20$."],
      en: ["A parcel arrives on time with probability $17/20$. Set $X=1$ for an on-time delivery and $X=0$ for a late one. Find $P(X=0)$.", "The two outcomes of a Bernoulli trial are complementary.", "The probability of a late delivery is $1-P(X=1)=1-17/20=3/20$."],
    },
    "Xác suất nhị thức": {
      answer: 27 / 128,
      vi: ["Mỗi hạt trong 4 hạt giống nảy mầm độc lập với xác suất $1/4$. Xác suất đúng 2 hạt nảy mầm là bao nhiêu?", "Đếm cách chọn hai hạt nảy mầm và nhân với xác suất của một cách cụ thể.", "Có $\\binom42=6$ cách. Xác suất là $6(1/4)^2(3/4)^2=54/256=27/128$."],
      en: ["Each of 4 seeds sprouts independently with probability $1/4$. What is the probability that exactly 2 sprout?", "Count the ways to choose two sprouting seeds and multiply by the probability of one configuration.", "There are $\\binom42=6$ choices. The probability is $6(1/4)^2(3/4)^2=54/256=27/128$."],
    },
    "Kỳ vọng và phương sai nhị thức": {
      answer: 6,
      vi: ["Trong 32 lượt chơi độc lập, mỗi lượt có xác suất thắng $1/4$. Phương sai của số lượt thắng bằng bao nhiêu?", "Tính kỳ vọng nhị thức $np$ rồi nhân với xác suất thua.", "Số lượt thắng kỳ vọng là $32/4=8$. Phương sai là $8(1-1/4)=6$."],
      en: ["In 32 independent games, the win probability is $1/4$ per game. What is the variance of the number of wins?", "Compute the binomial mean $np$ and multiply by the probability of a loss.", "The expected win count is $32/4=8$. Its variance is $8(1-1/4)=6$."],
    },
    "Điều kiện áp dụng": {
      answer: 0,
      choices: { vi: ["Rút 4 lần, hoàn lại bi và trộn đều mỗi lần", "Rút 4 lần, không hoàn lại bi", "Rút có hoàn lại đến khi gặp bi xanh đầu tiên"], en: ["Draw 4 times, replacing and mixing each time", "Draw 4 times without replacement", "Draw with replacement until the first blue ball"] },
      vi: ["Một túi có 5 bi đỏ và 3 bi xanh. Quy trình nào cho số bi đỏ được rút có phân phối nhị thức? Các viên bi trong túi có cơ hội được chọn như nhau ở mỗi lần rút.", "Kiểm tra xem số lần rút có cố định và xác suất rút đỏ có giữ nguyên sau mỗi lần không.", "Hoàn lại bi và trộn đều sau mỗi lần giúp các lần rút độc lập với xác suất đỏ $5/8$. Với 4 lần cố định, số bi đỏ có phân phối nhị thức."],
      en: ["A bag has 5 red and 3 blue balls. Which procedure yields a binomial count of red balls? Each draw is uniform at random.", "Check whether the number of draws is fixed and whether the probability of red stays the same after each draw.", "Replacing the ball and mixing after every draw gives independent trials with red probability $5/8$. With 4 fixed draws, the red count is binomial."],
    },
  },
  "Phân phối chuẩn": {
    "Phân phối chuẩn": {
      answer: 1 / 3,
      vi: ["Gọi $f$ là mật độ của $X\\sim N(12,9)$, trong đó 9 là phương sai. Tính $\\sqrt{2\\pi}\\,f(12)$.", "Tại trung bình, số mũ bằng 0. Đổi phương sai sang độ lệch chuẩn trước khi thế số.", "Vì $\\sigma=\\sqrt9=3$ và $e^0=1$, ta có $f(12)=1/(3\\sqrt{2\\pi})$. Nhân với $\\sqrt{2\\pi}$ được $1/3$."],
      en: ["Let $f$ be the density of $X\\sim N(12,9)$, where 9 is the variance. Compute $\\sqrt{2\\pi}\\,f(12)$.", "At the mean the exponent vanishes. Convert variance to standard deviation before substituting.", "Since $\\sigma=\\sqrt9=3$ and $e^0=1$, we have $f(12)=1/(3\\sqrt{2\\pi})$. Multiplying by $\\sqrt{2\\pi}$ gives $1/3$."],
    },
    "Đối xứng và tham số": {
      answer: 46,
      vi: ["Điểm số có phân phối chuẩn với trung bình 40. Tìm ngưỡng $b$ sao cho xác suất điểm trên $b$ bằng xác suất điểm dưới 34.", "Hai đuôi có cùng xác suất khi hai ngưỡng đối xứng qua trung bình.", "Ngưỡng 34 cách trung bình $40-34=6$ điểm về bên trái. Ngưỡng đối xứng là $b=40+6=46$."],
      en: ["Scores are normally distributed with mean 40. Find the cutoff $b$ such that the probability of scoring above $b$ equals the probability of scoring below 34.", "Equal tail probabilities correspond to cutoffs reflected across the mean.", "The cutoff 34 is $40-34=6$ points below the mean. Its reflection is $b=40+6=46$."],
    },
    "Chuẩn hóa": {
      answer: -1.5,
      vi: ["Thời gian chạy có phân phối chuẩn với trung bình 80 giây và phương sai 36 giây bình phương. Điểm chuẩn hóa của thành tích 71 giây là bao nhiêu?", "Lấy sai lệch so với trung bình chia cho căn bậc hai của phương sai.", "Độ lệch chuẩn là $\\sqrt{36}=6$ giây. Điểm chuẩn hóa là $(71-80)/6=-1{,}5$."],
      en: ["Run times are normal with mean 80 seconds and variance 36 seconds squared. What is the z-score for a time of 71 seconds?", "Divide the deviation from the mean by the square root of the variance.", "The standard deviation is $\\sqrt{36}=6$ seconds. The z-score is $(71-80)/6=-1.5$."],
    },
    "Quy tắc 68–95–99,7": {
      answer: 10,
      vi: ["Khối lượng sản phẩm phân phối chuẩn với trung bình 100 g và độ lệch chuẩn 3 g. Theo quy tắc 68–95–99,7, trong 400 sản phẩm có khoảng bao nhiêu sản phẩm nặng hơn 106 g?", "Xác định 106 g cách trung bình mấy độ lệch chuẩn, rồi chia đều phần ngoài khoảng cho hai đuôi.", "Mốc 106 g cao hơn trung bình 2 độ lệch chuẩn. Khoảng 95% nằm giữa hai mốc đối xứng nên đuôi trên chiếm khoảng 2,5%. Ước tính $400\\cdot0{,}025=10$ sản phẩm."],
      en: ["Product weights are normal with mean 100 g and standard deviation 3 g. Using the 68–95–99.7 rule, about how many of 400 products weigh more than 106 g?", "Express 106 g in standard deviations from the mean, then split the probability outside the central interval between the tails.", "The threshold is 2 standard deviations above the mean. About 95% lies in the central interval, leaving about 2.5% in the upper tail. The estimate is $400\\cdot0.025=10$ products."],
    },
    "Tính xác suất chuẩn": {
      answer: 0.1587,
      vi: ["Chiều dài $X$ có phân phối chuẩn với trung bình 50 cm và độ lệch chuẩn 4 cm. Dùng $\\Phi(1)\\approx0{,}8413$ để tính $P(X>54)$, làm tròn đến 4 chữ số thập phân.", "Chuẩn hóa mốc 54 rồi lấy phần bù của xác suất tích lũy.", "Mốc chuẩn hóa là $(54-50)/4=1$. Vậy $P(X>54)=1-\\Phi(1)\\approx1-0{,}8413=0{,}1587$."],
      en: ["Length $X$ is normal with mean 50 cm and standard deviation 4 cm. Use $\\Phi(1)\\approx0.8413$ to find $P(X>54)$ to 4 decimal places.", "Standardize 54 and take the complement of the cumulative probability.", "The standardized cutoff is $(54-50)/4=1$. Thus $P(X>54)=1-\\Phi(1)\\approx1-0.8413=0.1587$."],
    },
  },
  "Định lý giới hạn trung tâm": {
    "CLT": {
      answer: 30,
      vi: ["Mỗi kiện trong 100 kiện độc lập có khối lượng cùng phân phối, trung bình 8 kg và độ lệch chuẩn 3 kg. Khi dùng định lý giới hạn trung tâm để xấp xỉ tổng khối lượng, độ lệch chuẩn của tổng là bao nhiêu kg?", "Cộng phương sai của các kiện độc lập rồi lấy căn bậc hai.", "Phương sai của tổng là $100\\cdot3^2=900$. Xấp xỉ chuẩn cho tổng có trung bình 800 kg và độ lệch chuẩn $\\sqrt{900}=30$ kg."],
      en: ["The weights of 100 parcels are independent and identically distributed with mean 8 kg and standard deviation 3 kg. For a central limit theorem approximation, what is the standard deviation of their total weight in kg?", "Add variances for the independent parcels and take the square root.", "The variance of the sum is $100\\cdot3^2=900$. The normal approximation for the sum has mean 800 kg and standard deviation $\\sqrt{900}=30$ kg."],
    },
    "Ý nghĩa thực hành": {
      answer: 1,
      choices: { vi: ["Thời gian của lượt đầu tiên", "Thời gian trung bình mỗi ngày", "Thời gian lớn nhất mỗi ngày"], en: ["The first service time", "The daily mean service time", "The daily maximum service time"] },
      vi: ["Thời gian phục vụ có phân phối lệch phải với phương sai hữu hạn. Mỗi ngày, một nhóm lấy trung bình 1.000 lượt độc lập cùng phân phối. Đại lượng nào có thể xấp xỉ chuẩn nhờ định lý giới hạn trung tâm khi mẫu đủ lớn?", "Xét đại lượng thu được bằng cách cộng nhiều quan sát rồi chia cho cỡ mẫu.", "Trung bình ngày tổng hợp 1.000 quan sát độc lập cùng phân phối. Định lý cho phép xấp xỉ chuẩn phân phối của trung bình này khi cỡ mẫu đủ lớn."],
      en: ["Service times are right-skewed with finite variance. Each day a team averages 1,000 independent, identically distributed observations. Which quantity can the central limit theorem approximate by a normal distribution for a sufficiently large sample?", "Identify the quantity formed by summing many observations and dividing by the sample size.", "The daily mean combines 1,000 independent, identically distributed observations. The theorem allows a normal approximation to its distribution for sufficiently large samples."],
    },
    "Không áp dụng mù quáng": {
      answer: 2,
      choices: { vi: ["Vì 500 luôn là cỡ mẫu quá nhỏ", "Vì định lý chỉ áp dụng cho số nguyên", "Vì các bản sao phụ thuộc hoàn toàn vào cùng số đo"], en: ["Because 500 is always too small a sample", "Because the theorem only applies to integers", "Because the copies all depend on the same measurement"] },
      vi: ["Một cảm biến chỉ đo một lần mỗi giờ rồi sao chép cùng giá trị đó thành 500 dòng. Vì sao không thể dùng định lý giới hạn trung tâm cho 500 quan sát độc lập để xấp xỉ trung bình giờ đó?", "So sánh trung bình của 500 bản sao với số đo ban đầu.", "Cả 500 dòng đều là cùng một số đo nên trung bình vẫn bằng số đo đó. Việc sao chép không tạo thêm quan sát độc lập."],
      en: ["A sensor measures once per hour and copies the same reading into 500 rows. Why is the central limit theorem for 500 independent observations unjustified for that hour's mean?", "Compare the mean of 500 copies with the original reading.", "All 500 rows contain one measurement, so their mean equals that reading. Copying creates no additional independent observations."],
    },
    "Dùng CLT": {
      answer: 0.9772,
      vi: ["Lấy 100 quan sát độc lập cùng phân phối có trung bình 30 và độ lệch chuẩn 10. Dùng xấp xỉ chuẩn cho trung bình mẫu để tìm $P(\\bar X<32)$ đến 4 chữ số thập phân. Cho $P(0<Z<2)\\approx0{,}4772$ với $Z$ chuẩn tắc.", "Tính sai số chuẩn của trung bình và chuẩn hóa mốc 32. Dùng tính đối xứng của phân phối chuẩn tắc.", "Sai số chuẩn là $10/\\sqrt{100}=1$, nên $z=(32-30)/1=2$. Xác suất xấp xỉ $0{,}5+0{,}4772=0{,}9772$."],
      en: ["Take 100 independent and identically distributed observations with mean 30 and standard deviation 10. Use a normal approximation to estimate $P(\\bar X<32)$ to 4 decimal places. For standard normal $Z$, take $P(0<Z<2)\\approx0.4772$.", "Compute the standard error of the mean and standardize 32. Use symmetry of the standard normal distribution.", "The standard error is $10/\\sqrt{100}=1$, so $z=(32-30)/1=2$. The probability is approximately $0.5+0.4772=0.9772$."],
    },
  },
  "Học máy và xác suất": {
    "Hợp lý cực đại": {
      answer: 3 / 4,
      vi: ["Trong 8 phép thử Bernoulli độc lập cùng xác suất thành công $p$, có 6 lần thành công. Tìm ước lượng hợp lý cực đại của $p$.", "Lấy logarit của $p^6(1-p)^2$ rồi cho đạo hàm bằng 0.", "Đạo hàm của log hợp lý là $6/p-2/(1-p)$. Cho bằng 0 được $6(1-p)=2p$, nên $p=6/8=3/4$. Đạo hàm bậc hai âm nên đây là điểm cực đại."],
      en: ["Eight independent Bernoulli trials with common success probability $p$ yield 6 successes. Find the maximum likelihood estimate of $p$.", "Take the logarithm of $p^6(1-p)^2$ and set its derivative to zero.", "The log-likelihood derivative is $6/p-2/(1-p)$. Setting it to zero gives $6(1-p)=2p$, so $p=6/8=3/4$. The second derivative is negative, confirming a maximum."],
    },
    "Entropy chéo": {
      answer: 2,
      vi: ["Mô hình gán cho lớp đúng xác suất $e^{-2}$. Tính mất mát entropy chéo của mẫu này bằng logarit tự nhiên.", "Với nhãn chỉ thuộc một lớp, chỉ thành phần của lớp đúng đóng góp vào tổng.", "Mất mát là $-\\ln(e^{-2})=-(-2)=2$."],
      en: ["A model assigns probability $e^{-2}$ to the true class. Compute the cross-entropy loss for this example using natural logarithms.", "With a one-hot label, only the true class contributes to the sum.", "The loss is $-\\ln(e^{-2})=-(-2)=2$."],
    },
    "Bayes cho bộ phân loại": {
      answer: 2 / 3,
      vi: ["Trong kho thư, $1/3$ số thư là quảng cáo. Từ khóa $x$ xuất hiện trong 80% thư quảng cáo và 20% thư còn lại. Nếu một thư có $x$, xác suất đó là thư quảng cáo bằng bao nhiêu?", "Nhân xác suất tiên nghiệm của từng lớp với xác suất xuất hiện từ khóa trong lớp đó rồi chuẩn hóa.", "Hai trọng số là $(1/3)(4/5)=4/15$ và $(2/3)(1/5)=2/15$. Xác suất hậu nghiệm là $4/(4+2)=2/3$."],
      en: ["One third of emails are promotional. Keyword $x$ appears in 80% of promotional emails and 20% of the others. Given that an email contains $x$, what is the probability it is promotional?", "Multiply each class prior by the probability of the keyword in that class, then normalize.", "The weights are $(1/3)(4/5)=4/15$ and $(2/3)(1/5)=2/15$. The posterior probability is $4/(4+2)=2/3$."],
    },
    "Đánh giá mô hình": {
      answer: 15,
      vi: ["Một mô hình đoán đúng 392 trong 400 mẫu huấn luyện và 83 trong 100 mẫu kiểm tra độc lập. Độ chính xác huấn luyện cao hơn độ chính xác kiểm tra bao nhiêu điểm phần trăm?", "Chia số lần đúng cho tổng số mẫu ở từng tập trước khi lấy hiệu.", "Độ chính xác huấn luyện là $392/400=98\\%$, còn độ chính xác kiểm tra là $83/100=83\\%$. Chênh lệch 15 điểm phần trăm là dấu hiệu cần kiểm tra khả năng học quá khớp."],
      en: ["A model correctly classifies 392 of 400 training examples and 83 of 100 independent test examples. How many percentage points higher is its training accuracy than its test accuracy?", "Divide each correct count by its own dataset size before subtracting.", "Training accuracy is $392/400=98\\%$ and test accuracy is $83/100=83\\%$. The 15 percentage point gap suggests checking for overfitting."],
    },
    "So với đường cơ sở": {
      answer: 7,
      vi: ["Tập kiểm tra gồm 150 ảnh mèo và 50 ảnh chó. Mô hình đoán đúng 164 ảnh. Độ chính xác cao hơn cách luôn đoán lớp đa số bao nhiêu điểm phần trăm?", "Tính số ảnh đúng khi luôn đoán mèo rồi so sánh hai tỉ lệ trên cùng tập kiểm tra.", "Luôn đoán mèo cho $150/200=75\\%$. Mô hình đạt $164/200=82\\%$, cao hơn $82-75=7$ điểm phần trăm."],
      en: ["A test set contains 150 cat photos and 50 dog photos. A model gets 164 correct. By how many percentage points does its accuracy exceed the majority-class baseline?", "Find the correct count for always predicting cat and compare both rates on the same test set.", "Always predicting cat gives $150/200=75\\%$. The model scores $164/200=82\\%$, a gain of $82-75=7$ percentage points."],
    },
    "Cái giá của một dự đoán sai đầy tự tin": {
      answer: 4,
      vi: ["Với cùng một mẫu, xác suất gán cho lớp đúng giảm từ $1/2$ xuống $1/16$. Mất mát $-\\ln p$ mới gấp bao nhiêu lần mất mát cũ?", "Viết cả hai xác suất dưới dạng lũy thừa của 2 rồi lấy tỉ số hai mất mát.", "Mất mát cũ là $\\ln2$, còn mất mát mới là $\\ln16=4\\ln2$. Tỉ số là 4."],
      en: ["For the same example, the probability assigned to the correct class drops from $1/2$ to $1/16$. How many times as large is the new loss $-\\ln p$ as the old loss?", "Write both probabilities as powers of 2 and take the ratio of the losses.", "The old loss is $\\ln2$ and the new loss is $\\ln16=4\\ln2$. Their ratio is 4."],
    },
  },
};

export default bank;
