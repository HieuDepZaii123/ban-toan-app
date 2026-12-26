import type { Applications } from "../types.ts";

const bank: Applications = {
  "Các phân phối rời rạc": {
    "Nhị thức": {
      answer: 12,
      vi: ["Mỗi người trong 30 người trả lời khảo sát độc lập có xác suất $2/5$ chọn đi xe buýt. Số người chọn xe buýt có kỳ vọng bằng bao nhiêu?", "Xác định số phép thử và xác suất thành công của mô hình nhị thức.", "Với $X\\sim\\operatorname{Bin}(30,2/5)$, số người kỳ vọng là $E[X]=30\\cdot2/5=12$."],
      en: ["Each of 30 survey respondents independently chooses the bus with probability $2/5$. What is the expected number who choose the bus?", "Identify the number of trials and the success probability in the binomial model.", "For $X\\sim\\operatorname{Bin}(30,2/5)$, the expected count is $E[X]=30\\cdot2/5=12$."],
    },
    "Poisson": {
      answer: 5,
      vi: ["Số cuộc gọi trong một ca có phân phối Poisson với trung bình 25 cuộc. Tính độ lệch chuẩn của số cuộc gọi trong một ca.", "Tìm phương sai từ trung bình Poisson trước khi lấy căn.", "Với phân phối Poisson, phương sai bằng trung bình là 25. Độ lệch chuẩn bằng $\\sqrt{25}=5$ cuộc."],
      en: ["The number of calls per shift follows a Poisson distribution with mean 25. Find the standard deviation of the call count per shift.", "Find the variance from the Poisson mean before taking a square root.", "The Poisson variance equals its mean of 25. The standard deviation is $\\sqrt{25}=5$ calls."],
    },
    "Xác suất nhị thức": {
      answer: 0.375,
      vi: ["Tung độc lập 4 đồng xu cân đối. Xác suất có đúng 2 mặt ngửa, viết dưới dạng số thập phân, là bao nhiêu?", "Dùng công thức nhị thức với $n=4$, $k=2$ và $p=\\frac12$.", "Ta có $P(X=2)=\\binom42\\left(\\frac12\\right)^4=\\frac{6}{16}=0{,}375$."],
      en: ["Toss 4 fair coins independently. What is the probability of exactly 2 heads, as a decimal?", "Use the binomial formula with $n=4$, $k=2$ and $p=\\frac12$.", "We get $P(X=2)=\\binom42\\left(\\frac12\\right)^4=\\frac{6}{16}=0.375$."],
    },
    "Xác suất Poisson": {
      answer: 4,
      vi: ["Số tin nhắn đến trong một phút có phân phối Poisson với tham số $\\lambda=4$. Tỉ số $\\frac{P(X=1)}{P(X=0)}$ bằng bao nhiêu?", "Viết hai xác suất theo công thức Poisson rồi chia, thừa số $e^{-\\lambda}$ sẽ triệt tiêu.", "Ta có $\\frac{P(X=1)}{P(X=0)}=\\frac{e^{-4}\\cdot4/1!}{e^{-4}\\cdot1}=4$, đúng bằng $\\lambda$."],
      en: ["The number of messages per minute is Poisson with parameter $\\lambda=4$. What is the ratio $\\frac{P(X=1)}{P(X=0)}$?", "Write both probabilities with the Poisson formula and divide. The factor $e^{-\\lambda}$ cancels.", "We get $\\frac{P(X=1)}{P(X=0)}=\\frac{e^{-4}\\cdot4/1!}{e^{-4}\\cdot1}=4$, which equals $\\lambda$."],
    },
    "Poisson là giới hạn của nhị thức": {
      answer: 2,
      vi: ["Một nhà máy làm 1000 sản phẩm, mỗi sản phẩm lỗi độc lập với xác suất $0{,}002$. Nếu xấp xỉ số sản phẩm lỗi bằng phân phối Poisson thì tham số $\\lambda$ bằng bao nhiêu?", "Tham số Poisson giữ đúng kỳ vọng của nhị thức.", "Ta lấy $\\lambda=np=1000\\cdot0{,}002=2$. Khi đó xác suất không có sản phẩm lỗi xấp xỉ $e^{-2}\\approx0{,}135$."],
      en: ["A factory makes 1000 items, each defective independently with probability $0.002$. If the number of defects is approximated by a Poisson distribution, what is the parameter $\\lambda$?", "The Poisson parameter keeps the binomial mean.", "We take $\\lambda=np=1000\\cdot0.002=2$. Then the chance of no defect is about $e^{-2}\\approx0.135$."],
    },
  },
  "Các phân phối liên tục": {
    "Chuẩn": {
      answer: 112,
      vi: ["Một đại lượng có phân phối $N(100,16)$ với phương sai 16. Theo quy tắc 68–95–99,7, cận trên của khoảng đối xứng chứa khoảng 99,7% giá trị là bao nhiêu?", "Tìm độ lệch chuẩn rồi cộng ba lần độ lệch chuẩn vào trung bình.", "Độ lệch chuẩn là $\\sqrt{16}=4$. Cận trên cần tìm là $100+3\\cdot4=112$."],
      en: ["A measurement follows $N(100,16)$ with variance 16. Using the 68–95–99.7 rule, what is the upper endpoint of the central interval covering about 99.7% of values?", "Find the standard deviation and add three standard deviations to the mean.", "The standard deviation is $\\sqrt{16}=4$. The upper endpoint is $100+3\\cdot4=112$."],
    },
    "Đều và mũ": {
      answer: 3,
      vi: ["Thời gian chờ ở quầy A phân phối đều trên $[2,10]$ phút, còn ở quầy B có phân phối mũ với tốc độ $1/3$ mỗi phút. Kỳ vọng ở A dài hơn ở B bao nhiêu phút?", "Dùng trung điểm của đoạn cho phân phối đều và nghịch đảo tốc độ cho phân phối mũ.", "Thời gian chờ kỳ vọng ở A là $(2+10)/2=6$ phút, ở B là $1/(1/3)=3$ phút. Hiệu là $6-3=3$ phút."],
      en: ["Waiting time at desk A is uniform on $[2,10]$ minutes. At desk B it is exponential with rate $1/3$ per minute. How many minutes longer is the expected wait at A?", "Use the interval midpoint for the uniform distribution and the reciprocal rate for the exponential distribution.", "The expected waits are $(2+10)/2=6$ minutes at A and $1/(1/3)=3$ minutes at B. The difference is $6-3=3$ minutes."],
    },
    "Hạt giống": {
      answer: 0,
      choices: { vi: ["Khởi tạo lại với cùng hạt giống", "Đổi hạt giống và giữ nguyên cỡ mẫu", "Tiếp tục lấy 100 mẫu kế tiếp mà không khởi tạo lại"], en: ["Reset to the same seed", "Change the seed and keep the sample size", "Continue with the next 100 draws without resetting"] },
      vi: ["Hai bạn muốn tái tạo đúng 100 mẫu đầu của một mô phỏng chuẩn. Cả hai dùng cùng phiên bản phần mềm, bộ sinh, tham số và thứ tự lệnh. Cách nào giúp tái tạo đúng dãy mẫu?", "Phân biệt việc lặp lại một dãy cụ thể với việc lấy mẫu từ cùng phân phối.", "Khởi tạo lại cùng bộ sinh với cùng hạt giống cho cùng trạng thái ban đầu. Với cùng thứ tự lệnh, cả hai thu được cùng dãy số."],
      en: ["Two students want to reproduce the exact first 100 draws of a normal simulation. Both use the same software version, generator, parameters and call order. Which step reproduces the sequence?", "Distinguish reproducing one sequence from sampling the same distribution.", "Resetting the same generator to the same seed restores its initial state. With identical call order, both students get the same sequence."],
    },
    "Kỳ vọng của phân phối mũ": {
      answer: 15,
      vi: ["Xe đến trạm sạc theo quá trình Poisson với 4 xe mỗi giờ. Thời gian chờ trung bình đến xe tiếp theo là bao nhiêu phút?", "Kỳ vọng của thời gian chờ mũ là nghịch đảo của tốc độ.", "Thời gian chờ trung bình là $\\frac14$ giờ, tức $60\\cdot\\frac14=15$ phút."],
      en: ["Cars reach a charging station as a Poisson process at 4 cars per hour. What is the mean wait for the next car in minutes?", "The mean of an exponential waiting time is the reciprocal of the rate.", "The mean wait is $\\frac14$ hour, that is $60\\cdot\\frac14=15$ minutes."],
    },
    "Tính không nhớ": {
      answer: 0,
      choices: { vi: ["$P(T>3)$", "$P(T>8)$", "$P(T>8)-P(T>5)$"], en: ["$P(T>3)$", "$P(T>8)$", "$P(T>8)-P(T>5)$"] },
      vi: ["Thời gian chờ T có phân phối mũ. Bạn đã chờ 5 phút mà chưa có lượt nào. Xác suất phải chờ thêm hơn 3 phút nữa bằng biểu thức nào?", "Viết xác suất có điều kiện $P(T>8\\mid T>5)$ rồi dùng $P(T>t)=e^{-rt}$.", "Ta có $P(T>8\\mid T>5)=\\frac{e^{-8r}}{e^{-5r}}=e^{-3r}=P(T>3)$. Thời gian đã chờ không làm thay đổi phần còn lại."],
      en: ["A waiting time T is exponential. You have already waited 5 minutes with no arrival. Which expression gives the probability of waiting more than 3 further minutes?", "Write the conditional probability $P(T>8\\mid T>5)$ and use $P(T>t)=e^{-rt}$.", "We get $P(T>8\\mid T>5)=\\frac{e^{-8r}}{e^{-5r}}=e^{-3r}=P(T>3)$. The time already spent does not change the remaining wait."],
    },
  },
  "Đối chiếu mô phỏng với lý thuyết": {
    "Đọc histogram": {
      answer: 0.3,
      vi: ["Trên biểu đồ tần suất có trục đứng biểu diễn mật độ, cột từ 5 đến 7 có chiều cao $0{,}15$. Tần suất tương đối của cột dưới dạng số thập phân là bao nhiêu?", "Khi trục đứng là mật độ, hãy tính diện tích cột.", "Chiều rộng là $7-5=2$. Diện tích cột bằng $2\\cdot0{,}15=0{,}30$, tức 30% số quan sát."],
      en: ["On a density histogram, the bar from 5 to 7 has height $0.15$. What is the relative frequency of this bin as a decimal?", "When the vertical axis shows density, compute the area of the bar.", "The width is $7-5=2$. The bar area is $2\\cdot0.15=0.30$, representing 30% of observations."],
    },
    "Sai số chuẩn của trung bình mẫu": {
      answer: 1.5,
      vi: ["Một mô phỏng tạo 64 quan sát độc lập cùng phân phối với phương sai 144. Sai số chuẩn của trung bình mẫu bằng bao nhiêu?", "Từ phương sai, tính độ lệch chuẩn của một quan sát rồi chia cho căn cỡ mẫu.", "Độ lệch chuẩn của một quan sát là $\\sqrt{144}=12$. Sai số chuẩn của trung bình là $12/\\sqrt{64}=12/8=1{,}5$."],
      en: ["A simulation produces 64 independent and identically distributed observations with variance 144. What is the standard error of the sample mean?", "Find the standard deviation of one observation and divide it by the square root of the sample size.", "One observation has standard deviation $\\sqrt{144}=12$. The standard error of the mean is $12/\\sqrt{64}=12/8=1.5$."],
    },
  },
  "Chọn mô hình từ cách thu thập dữ liệu": {
    "Trước khi chọn công thức, hãy mô tả một quan sát và ghi đơn vị của nó. Số khách đến trong một giờ là biến đếm. Khoảng thời gian từ lúc mở cửa đến khi gặp khách đầu tiên là biến liên tục dù cả hai được ghi tại cùng một quầy.": {
      answer: 1,
      choices: { vi: ["Số xe trong một giờ", "Số phút giữa hai lần xe đến liên tiếp", "Số hành khách trên một xe"], en: ["Buses per hour", "Minutes between consecutive bus arrivals", "Passengers on one bus"] },
      vi: ["Một trạm ghi lại thời điểm từng xe buýt đến. Muốn nghiên cứu khoảng chờ giữa hai xe liên tiếp khi thời gian được đo liên tục, nên chọn đại lượng nào làm một quan sát?", "Xác định xem câu hỏi yêu cầu đếm xe hay đo khoảng thời gian.", "Lấy thời điểm xe sau trừ thời điểm xe trước. Hiệu này là thời gian chờ, đo bằng phút và có thể nhận giá trị lẻ."],
      en: ["A station records each bus arrival time. To study the gap between successive buses with continuous time measurements, what should one observation be?", "Decide whether the question calls for a count of buses or a duration.", "Subtract the earlier arrival time from the later one. The result is a duration in minutes that may include a fractional part."],
    },
    "Trong n phép thử độc lập cùng xác suất thành công p, xác suất không lần nào thành công là $(1-p)^n$. Biến cố đối cho xác suất thành công ít nhất một lần bằng $1-(1-p)^n$. Công thức vẫn đúng khi p bằng không hoặc một và n là số nguyên dương.": {
      answer: 37 / 64,
      vi: ["Một người ném bóng 3 lần độc lập, mỗi lần có xác suất trúng đích $1/4$. Xác suất trúng ít nhất một lần bằng bao nhiêu?", "Tính xác suất trượt cả ba lần rồi lấy phần bù.", "Xác suất trượt cả ba lần là $(3/4)^3=27/64$. Xác suất trúng ít nhất một lần là $1-27/64=37/64$."],
      en: ["A player makes 3 independent throws with a $1/4$ chance of hitting the target on each throw. What is the probability of at least one hit?", "Find the probability of three misses and take its complement.", "Three misses have probability $(3/4)^3=27/64$. At least one hit has probability $1-27/64=37/64$."],
    },
    "Khi các lượt đến tuân theo quá trình Poisson đồng nhất với tốc độ r trên một đơn vị thời gian, số lượt trong khoảng dài t có tham số $rt$. Kỳ vọng và phương sai của số lượt đều bằng tham số này. Cần đo t theo đúng đơn vị của tốc độ.": {
      answer: 6,
      vi: ["Các yêu cầu đến máy chủ theo quá trình Poisson đồng nhất với tốc độ 18 yêu cầu mỗi giờ. Phương sai của số yêu cầu trong 20 phút là bao nhiêu?", "Đổi số phút sang giờ trước khi tính tham số Poisson cho khoảng quan sát.", "Khoảng thời gian là $20/60=1/3$ giờ. Tham số Poisson là $18/3=6$ và phương sai cũng bằng 6."],
      en: ["Requests reach a server as a homogeneous Poisson process at 18 requests per hour. What is the variance of the request count over 20 minutes?", "Convert minutes to hours before finding the Poisson parameter for this interval.", "The interval lasts $20/60=1/3$ hour. The Poisson parameter is $18/3=6$ and the variance is also 6."],
    },
  },
  "Từ mật độ đến xác suất trên một khoảng": {
    "Mật độ mô tả mức tập trung của xác suất quanh một điểm. Với biến có mật độ, xác suất tại một điểm riêng lẻ bằng không. Muốn tính xác suất đo được một giá trị sau khi làm tròn, hãy xét cả khoảng làm tròn về giá trị đó.": {
      answer: 1 / 8,
      vi: ["Chiều dài thật của một chi tiết phân phối đều liên tục từ 2 đến 10 cm. Máy làm tròn đến xentimét gần nhất. Xác suất màn hình hiện 6 cm là bao nhiêu?", "Tìm cả khoảng độ dài cùng làm tròn thành 6 cm.", "Các giá trị từ $5{,}5$ đến $6{,}5$ cm làm tròn thành 6, bỏ qua hai đầu mút có xác suất 0. Xác suất là $(6{,}5-5{,}5)/(10-2)=1/8$."],
      en: ["A part's true length is continuously uniform between 2 and 10 cm. A device rounds to the nearest centimeter. What is the probability that it displays 6 cm?", "Determine the whole interval of lengths that round to 6 cm.", "Lengths between $5.5$ and $6.5$ cm round to 6, ignoring endpoints of probability zero. The probability is $(6.5-5.5)/(10-2)=1/8$."],
    },
    "Với phân phối đều liên tục trên đoạn từ a đến b và a nhỏ hơn b, xác suất thuộc đoạn con từ c đến d là $(d-c)/(b-a)$. Nếu khoảng hỏi vượt ra ngoài miền giá trị thì trước hết phải lấy phần giao với đoạn ban đầu.": {
      answer: 3 / 8,
      vi: ["Xe đến sau thời gian $X$ phân phối đều liên tục trên $[4,12]$ phút. Tính $P(2\\le X\\le7)$.", "Lấy phần giao giữa khoảng cần xét và miền giá trị của $X$.", "Khoảng có thể xảy ra là $[4,7]$, dài 3 phút. Chia cho độ dài toàn miền được $(7-4)/(12-4)=3/8$."],
      en: ["A bus arrives after a time $X$ that is continuously uniform on $[4,12]$ minutes. Find $P(2\\le X\\le7)$.", "Intersect the requested interval with the support of $X$.", "The feasible interval is $[4,7]$, of length 3 minutes. Dividing by the total length gives $(7-4)/(12-4)=3/8$."],
    },
    "Với biến chuẩn có độ lệch chuẩn dương, trừ trung bình khỏi từng đầu mút rồi chia cho độ lệch chuẩn. Tra hàm phân phối chuẩn tắc tại hai giá trị mới. Lấy kết quả ở cận trên trừ kết quả ở cận dưới.": {
      answer: 0.81859,
      vi: ["Cho $X\\sim N(20,4)$ với phương sai 4. Tính $P(18<X<24)$ đến 5 chữ số thập phân, biết $\\Phi(-1)\\approx0{,}15866$ và $\\Phi(2)\\approx0{,}97725$.", "Chuẩn hóa cả hai cận bằng độ lệch chuẩn rồi lấy hiệu hai giá trị tích lũy.", "Vì $\\sigma=2$, các cận mới là $(18-20)/2=-1$ và $(24-20)/2=2$. Hiệu $0{,}97725-0{,}15866=0{,}81859$ cho xác suất xấp xỉ cần tìm."],
      en: ["Let $X\\sim N(20,4)$ with variance 4. Find $P(18<X<24)$ to 5 decimal places given $\\Phi(-1)\\approx0.15866$ and $\\Phi(2)\\approx0.97725$.", "Standardize both endpoints using the standard deviation, then subtract the two cumulative values.", "Since $\\sigma=2$, the new endpoints are $(18-20)/2=-1$ and $(24-20)/2=2$. The difference $0.97725-0.15866=0.81859$ gives the required approximation."],
    },
    "Với thời gian chờ mũ có tốc độ r dương, xác suất chờ lâu hơn t bằng $e^{-rt}$ khi t không âm. Nếu chuyển từ giờ sang phút, số đo thời gian nhân với sáu mươi còn tốc độ phải chia cho sáu mươi để tích không đổi.": {
      answer: 1 / 2,
      vi: ["Thời gian chờ $T$ có phân phối mũ với tốc độ $2\\ln 2$ mỗi giờ. Tính xác suất chờ lâu hơn 30 phút.", "Đổi thời gian sang giờ rồi dùng xác suất đuôi $e^{-rt}$.", "Vì 30 phút bằng nửa giờ, ta có $P(T>1/2)=e^{-(2\\ln 2)(1/2)}=e^{-\\ln 2}=1/2$ khi $T$ tính bằng giờ."],
      en: ["Waiting time $T$ is exponential with rate $2\\ln 2$ per hour. What is the probability of waiting longer than 30 minutes?", "Convert time to hours and use the tail probability $e^{-rt}$.", "Since 30 minutes is half an hour, $P(T>1/2)=e^{-(2\\ln 2)(1/2)}=e^{-\\ln 2}=1/2$ with $T$ in hours."],
    },
  },
  "Từ nhị thức đến phân phối chuẩn": {
    "Xấp xỉ chuẩn của nhị thức": {
      answer: 10,
      vi: ["Tung đồng xu cân đối 400 lần. Khi xấp xỉ số mặt ngửa bằng phân phối chuẩn, độ lệch chuẩn của phân phối chuẩn đó bằng bao nhiêu?", "Độ lệch chuẩn của nhị thức là $\\sqrt{np(1-p)}$.", "Ta có $\\sqrt{400\\cdot\\frac12\\cdot\\frac12}=\\sqrt{100}=10$, nên số mặt ngửa thường nằm trong $200\\pm20$."],
      en: ["Toss a fair coin 400 times. When the number of heads is approximated by a normal distribution, what is its standard deviation?", "The binomial standard deviation is $\\sqrt{np(1-p)}$.", "We get $\\sqrt{400\\cdot\\frac12\\cdot\\frac12}=\\sqrt{100}=10$, so the number of heads usually lies within $200\\pm20$."],
    },
    "Hiệu chỉnh liên tục": {
      answer: 30.5,
      vi: ["Để xấp xỉ $P(X\\le30)$ của một biến nhị thức bằng phân phối chuẩn có hiệu chỉnh liên tục, ta thay 30 bằng cận nào?", "Mỗi giá trị nguyên là một cột rộng 1 đơn vị, và cột của 30 kéo dài đến nửa đơn vị bên phải.", "Ta dùng cận $30+0{,}5=30{,}5$ để giữ trọn cột của giá trị 30."],
      en: ["To approximate $P(X\\le30)$ for a binomial variable by a normal distribution with a continuity correction, which bound replaces 30?", "Each integer value is a bar 1 unit wide, and the bar for 30 extends half a unit to the right.", "We use the bound $30+0.5=30.5$ so the whole bar for 30 is kept."],
    },
  },
};

export default bank;
