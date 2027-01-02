import { problem, type Extension } from "./types.ts";

export const chance = {
  "combo": {
    title: ["Đếm theo người giữ vai trò đặc biệt", "Counting by a distinguished role"],
    reasoning: ["Chọn nhóm $k$ người từ $n$ người rồi cử một trưởng nhóm, với $1\\le k\\le n$. Ta cũng có thể chọn trưởng nhóm trước rồi chọn $k-1$ người còn lại. Hai cách đếm cùng một tập kết quả nên $k\\binom nk=n\\binom{n-1}{k-1}$.", "Choose a team of $k$ from $n$ people and appoint a captain, with $1\\le k\\le n$. Equivalently choose the captain first and then the other $k-1$ members. Both count the same outcomes, so $k\\binom nk=n\\binom{n-1}{k-1}$."],
    example: ["Với 6 người và nhóm 3 người, có 20 nhóm, mỗi nhóm có 3 cách chọn trưởng nhóm. Chọn trưởng nhóm trước cũng cho $6\\cdot 10=60$ cách.", "With 6 people and a team of 3, there are 20 teams and 3 captain choices per team. Captain first also gives $6\\cdot 10=60$ choices."],
    caution: ["Các thành viên thường không có thứ tự. Nếu xếp họ vào ghế đánh số thì số cách sẽ khác.", "Ordinary members are unordered. Assigning numbered seats would change the count."],
    exercises: [
      problem(105, ["Chọn nhóm 3 trong 7 người, có một trưởng nhóm. Bao nhiêu cách?", "Choose 3 of 7 people with one captain. How many ways?"],
        ["Chọn trưởng nhóm trước.", "Choose the captain first."], "$7\\binom62=7\\cdot 15=105$."),
      problem(30, ["Trong 6 người, chọn nhóm 4 người có trưởng nhóm. Chỉ 3 người đủ điều kiện làm trưởng nhóm. Có bao nhiêu cách?", "Choose 4 of 6 people with a captain. Only 3 are eligible to lead. How many ways?"],
        ["Người đủ điều kiện vẫn có thể làm thành viên thường.", "Eligible candidates can still be ordinary members."], "$3\\binom53=30$."),
    ],
  },
  "probability": {
    title: ["Đảo điều kiện bằng bảng số đếm", "Reversing a conditional probability with counts"],
    reasoning: ["Khi biết một sản phẩm bị máy báo lỗi, mẫu số là tất cả sản phẩm bị báo lỗi. Trong đó có cả hàng tốt bị báo nhầm. Lập bảng theo tình trạng thật và kết quả máy để thấy rõ nhóm này.", "Given a machine alert, the denominator is all flagged products, including good items flagged by mistake. Cross-tabulate actual quality and alerts to see this group."],
    example: ["Trong 1.000 sản phẩm, có 20 lỗi. Máy phát hiện 18 lỗi và báo nhầm 49 hàng tốt. Chọn đều một sản phẩm trong nhóm bị báo, xác suất lỗi thật là $18/(18+49)=18/67$.", "Among 1,000 products, 20 are defective. The machine detects 18 and flags 49 good items. A uniformly chosen flagged item is defective with probability $18/(18+49)=18/67$."],
    caution: ["Tỉ lệ phát hiện $18/20$ trả lời câu hỏi khác vì đã biết sản phẩm lỗi thật.", "The detection rate $18/20$ conditions on an actual defect, answering a different question."],
    exercises: [
      problem(0.75, ["Có 30 cảnh báo đúng và 10 cảnh báo nhầm. Xác suất một cảnh báo chọn đều là đúng?", "There are 30 true and 10 false alerts. Probability a uniformly sampled alert is true?"],
        ["Đếm tất cả cảnh báo.", "Count all alerts."], "$30/(30+10)=3/4$."),
      problem(0.4, ["Trong 500 món có 50 món lỗi. Máy phát hiện 80% số lỗi và báo nhầm 60 món tốt. Tỉ lệ lỗi thật trong nhóm bị báo (dạng số thập phân)?", "Of 500 items, 50 are defective. A detector catches 80% of defects and flags 60 good items. What fraction of flagged items are defective?"],
        ["Tính số cảnh báo đúng trước.", "Find the true alert count first."], "$50\\cdot 0.8=40$, $40/(40+60)=0.4$."),
    ],
  },
  "thong-ke": {
    title: ["Khi gộp nhóm làm đảo kết luận", "When pooling reverses a comparison"],
    reasoning: ["Tỉ lệ gộp bằng tổng số lần thành công chia tổng số lần thử. Mỗi nhóm có trọng số bằng phần số lượt thử của nó. Nếu cơ cấu nhóm khác nhau giữa hai phương án, thứ hạng có thể đảo.", "A pooled rate divides total successes by total attempts. Each group is weighted by its share of attempts. Different group mixtures can reverse the ranking of two options."],
    example: ["Bài dễ, A đúng 9/10 và B đúng 80/100. Bài khó, A đúng 30/100 và B đúng 2/10. A tốt hơn ở cả hai nhóm nhưng khi gộp, A đạt 39/110 còn B đạt 82/110. A làm nhiều bài khó hơn.", "On easy items A scores 9/10 and B 80/100. On hard items A scores 30/100 and B 2/10. A leads both groups, yet overall A gets 39/110 and B 82/110. A faces more hard items."],
    caution: ["Muốn so sánh trên cùng độ khó, hãy chọn cùng trọng số cho cả hai và nói rõ vì sao chọn chúng.", "To compare at the same difficulty mix, use common weights and explain their choice."],
    exercises: [
      problem(70, ["Một lớp đúng 8/10 bài dễ và 6/10 bài khó. Tỉ lệ đúng gộp là bao nhiêu phần trăm?", "A class solves 8/10 easy and 6/10 hard items. Overall percentage correct?"],
        ["Gộp số đúng và tổng số bài.", "Combine counts of correct answers and attempts."], "$100(8+6)/(10+10)=70$."),
      problem(50, ["Nếu 1/3 đề là bài dễ, A đúng 90% bài dễ và 30% bài khó. Tỉ lệ đúng dự kiến của A là bao nhiêu phần trăm?", "If one third of a test is easy and A solves 90% of easy and 30% of hard items, what percentage is expected correct?"],
        ["Phần khó có trọng số 2/3.", "Hard items have weight 2/3."], "$90/3+2\\cdot 30/3=50$."),
    ],
  },
  "probability-advanced": {
    title: ["Kỳ vọng của số lần trùng khớp", "Expected matches without independence"],
    reasoning: ["Gán cho mỗi vị trí một biến chỉ báo bằng 1 nếu trùng và 0 nếu khác. Tổng các biến là số lần trùng. Tính tuyến tính của kỳ vọng cho phép cộng xác suất trùng từng vị trí dù các sự kiện phụ thuộc.", "Assign each position an indicator equal to 1 for a match and 0 otherwise. Their sum counts matches. Linearity of expectation lets us add match probabilities even when events depend on one another."],
    example: ["Trộn đều 8 lá thư vào 8 phong bì, mỗi bì một thư. Mỗi thư có xác suất 1/8 vào đúng bì nên kỳ vọng số thư đúng bì là $8\\cdot (1/8)=1$.", "Assign 8 letters uniformly at random to 8 envelopes, one per envelope. Each letter has probability 1/8 of a match, giving $8\\cdot (1/8)=1$ expected match."],
    caution: ["Kỳ vọng bằng 1 không đảm bảo mỗi lần đều có một thư đúng. Phương sai còn cần xét các cặp chỉ báo.", "An expectation of 1 does not guarantee one match on each trial. Variance also involves indicator pairs."],
    exercises: [
      problem(0.4, ["Với 10 thư và 10 bì ghép đều ngẫu nhiên, xét riêng 4 thư đầu. Kỳ vọng số thư đúng bì trong 4 thư đó?", "For a uniform matching of 10 letters to 10 envelopes, how many of the first 4 letters are expected to match?"],
        ["Mỗi thư vẫn có 10 bì có thể nhận.", "Each letter still has 10 possible destinations."], "$4\\cdot (1/10)=0.4$."),
      problem(2, ["Xáo đều 12 thẻ phân biệt gồm 6 thẻ đỏ và 6 thẻ đen. Kỳ vọng số thẻ đỏ trong 4 vị trí đầu sau khi xáo?", "Shuffle 12 distinct cards uniformly. Six are red and six are black. Expected red cards in the first 4 places?"],
        ["Mỗi vị trí có xác suất đỏ bằng 6/12.", "Each position is red with probability 6/12."], "$4\\cdot 6/12=2$."),
    ],
  },
  "distributions": {
    title: ["Chờ thêm bao lâu sau khi đã chờ?", "Waiting after an uneventful period"],
    reasoning: ["Nếu thời gian chờ $T$ có phân phối mũ với tốc độ $\\lambda>0$, ta có $P(T>t)=e^{-\\lambda t}$ với $t\\ge0$. Chia xác suất sống sót đến $s+t$ cho xác suất đến $s$ thu được $e^{-\\lambda t}$, độc lập với thời gian đã chờ $s\\ge0$.", "For an exponential wait $T$ with rate $\\lambda>0$, $P(T>t)=e^{-\\lambda t}$ for $t\\ge0$. Divide survival at $s+t$ by survival at $s$ to obtain $e^{-\\lambda t}$, regardless of elapsed time $s\\ge0$."],
    example: ["Nếu xác suất phải chờ quá 5 phút là 1/2, sau 8 phút chưa có khách, xác suất phải chờ thêm quá 5 phút vẫn là 1/2.", "If the chance of waiting over 5 minutes is 1/2, then after 8 minutes without a customer the chance of waiting another 5 minutes or more is still 1/2."],
    caution: ["Chỉ dùng tính không nhớ khi mô hình phù hợp. Xe buýt chạy đúng lịch cách nhau 10 phút không tuân theo giả định này.", "Check the memoryless assumption. Buses running on a strict ten-minute timetable do not meet it."],
    exercises: [
      problem(0.25, ["Thời gian chờ mũ có $P(T>5)=1/2$. Tính $P(T>10)$.", "An exponential wait has $P(T>5)=1/2$. Find $P(T>10)$."],
        ["Tách thành hai khoảng bằng nhau.", "Use two equal intervals."], "$P(T>10)=(1/2)^2=1/4$."),
      problem(0.125, ["Với cùng mô hình, biết đã chờ 7 phút. Xác suất tổng thời gian chờ vượt 22 phút?", "In the same model, after waiting 7 minutes, what is the chance the total wait exceeds 22 minutes?"],
        ["Còn 15 phút, tức ba khoảng 5 phút.", "There are three more five-minute intervals."], "$P(T>22\\mid T>7)=P(T>15)=1/8$."),
    ],
  },
  "stats": {
    title: ["Muốn giảm một nửa sai số cần bao nhiêu dữ liệu?", "How much data halves the margin of error?"],
    reasoning: ["Với mẫu ngẫu nhiên độc lập từ tổng thể chuẩn có độ lệch chuẩn đã biết $\\sigma$, biên sai số của khoảng tin cậy hai phía cho trung bình là $E=z\\sigma/\\sqrt n$. Giữ mức tin cậy cố định, muốn giảm $E$ đi $k$ lần với $k>1$ cần tăng cỡ mẫu lên $k^2$ lần.", "For independent observations from a normal population with known standard deviation $\\sigma$, the two-sided confidence interval for the mean has margin $E=z\\sigma/\\sqrt n$. At fixed confidence, reducing $E$ by a factor of $k$ takes $k^2$ times the sample size."],
    example: ["Dùng $z=1.96$, $\\sigma=10$ và $n=100$, biên sai số bằng 1,96. Với 400 quan sát độc lập, biên giảm còn 0,98.", "With $z=1.96$, $\\sigma=10$ and $n=100$, the margin is 1.96. With 400 independent observations it falls to 0.98."],
    caution: ["Cỡ mẫu lớn không tự khắc phục thiên lệch chọn mẫu. Biên sai số là nửa độ dài khoảng.", "Larger samples do not fix selection bias. The margin is half the interval width."],
    exercises: [
      problem(1.96, ["Dùng $z=1.96$, $\\sigma=8$, $n=64$. Biên sai số là bao nhiêu?", "With $z=1.96$, $\\sigma=8$, $n=64$, what is the margin?"],
        ["Tính sai số chuẩn trước.", "Find the standard error first."], "$1.96\\cdot 8/\\sqrt{64}=1.96$."),
      problem(97, ["Dùng $z=1.96$, $\\sigma=10$. Cỡ mẫu nguyên nhỏ nhất để biên sai số không vượt 2?", "With $z=1.96$ and $\\sigma=10$, find the smallest integer sample size for a margin at most 2."],
        ["Bình phương rồi làm tròn lên.", "Square and round up."], "$n\\ge(1.96\\cdot 10/2)^2=96.04$, $n_{min}=97$."),
    ],
  },
  "stochastic": {
    title: ["Vì sao bình phương chuyển động Brown có độ trôi?", "Why squared Brownian motion has drift"],
    reasoning: ["Với chuyển động Brown chuẩn $W$, viết $W_{t+h}=W_t+\\Delta W$ với $h>0$. Khi biết lịch sử đến $t$, số gia độc lập có trung bình 0 và phương sai $h$. Khai triển bình phương, hạng chéo có kỳ vọng có điều kiện bằng 0, còn bình phương số gia đóng góp $h$.", "For standard Brownian motion $W$, write $W_{t+h}=W_t+\\Delta W$ with $h>0$. Given the history up to $t$, the independent increment has mean zero and variance $h$. In the square expansion the cross term has conditional mean zero while the squared increment contributes $h$."],
    example: ["Nếu giá trị hiện tại là 2, sau 0,5 đơn vị thời gian, kỳ vọng có điều kiện của bình phương là $2^2+0.5=4.5$. Trừ đi thời gian làm mất phần tăng dự kiến, nên $W_t^2-t$ là martingale.", "Starting from a current reading of 2, the conditional second moment half a time unit later is $2^2+0.5=4.5$. Subtracting elapsed time cancels the expected increase, so $W_t^2-t$ is a martingale."],
    caution: ["Bình phương của kỳ vọng bỏ mất phần phương sai. Độ trôi mô tả kỳ vọng, từng quỹ đạo vẫn có thể đi xuống.", "Squaring the mean drops the variance. Drift concerns expectation, and individual paths can still fall."],
    exercises: [
      problem(3, ["Với Brown chuẩn xuất phát tại 0, tính $E[W_3^2]$.", "For standard Brownian motion starting at zero, find $E[W_3^2]$."],
        ["Dùng phương sai tại thời điểm 3.", "Use the variance at time 3."], "$E[W_3^2]=3+0^2=3$."),
      problem(7, ["Tại thời điểm 2, quan sát $W_2=-3$. Kỳ vọng có điều kiện của $W_5^2-5$ bằng bao nhiêu?", "At time 2 observe $W_2=-3$. Find the conditional expectation of $W_5^2-5$."],
        ["Dùng martingale hoặc cộng phương sai của 3 đơn vị thời gian.", "Use the martingale or add three units of variance."], "$(-3)^2+(5-2)-5=7$."),
    ],
  },
} satisfies Record<string, Extension>;
