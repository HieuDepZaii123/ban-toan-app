import type { Applications } from "../types.ts";

const bank: Applications = {
  "Xác suất cổ điển và biến cố đối": {
    "Phép thử và biến cố": [{
      answer: 4,
      vi: ["Gieo một xúc xắc đỏ và một xúc xắc xanh, mỗi xúc xắc có các mặt từ 1 đến 6. Có bao nhiêu kết quả thuộc biến cố tổng số chấm bằng 5?", "Viết từng kết quả thành cặp có thứ tự với số chấm đỏ đứng trước.", "Các cặp là (1, 4), (2, 3), (3, 2) và (4, 1). Do phân biệt hai màu nên có 4 kết quả."],
      en: ["Roll a red die and a blue die, each numbered 1 through 6. How many outcomes belong to the event that the sum is 5?", "Write each outcome as an ordered pair with the red die first.", "The pairs are (1, 4), (2, 3), (3, 2) and (4, 1). The colors distinguish the dice, so there are 4 outcomes."],
    }, {
      answer: 6,
      vi: ["Tung đồng xu bốn lần, ghi kết quả theo thứ tự. Biến cố có đúng hai lần ngửa gồm bao nhiêu kết quả?", "Chọn vị trí của hai lần ngửa.", "Chọn 2 trong 4 vị trí cho mặt ngửa được $\\binom{4}{2}=6$ kết quả."],
      en: ["Flip a coin four times and record the sequence. How many outcomes have exactly two heads?", "Choose the positions of the heads.", "Choose 2 of 4 positions for heads to get $\\binom{4}{2}=6$ outcomes."],
    }],
    "Xác suất cổ điển": [{
      answer: 3 / 14,
      vi: ["Hộp có 4 thẻ xanh và 4 thẻ đỏ. Chọn ngẫu nhiên 2 thẻ khác nhau sao cho mọi cặp đều đồng khả năng. Xác suất lấy được cả hai thẻ xanh là bao nhiêu?", "Đếm số cặp thẻ xanh rồi chia cho số cặp thẻ có thể chọn.", "Có $C_4^2=6$ cặp xanh trong $C_8^2=28$ cặp. Xác suất là $6/28=3/14$."],
      en: ["A box holds 4 green and 4 red cards. Choose two distinct cards with every pair equally likely. What is the probability that both are green?", "Count green pairs and divide by the number of possible pairs.", "There are $\\binom{4}{2}=6$ green pairs among $\\binom{8}{2}=28$ pairs, giving a probability of $6/28=3/14$."],
    }, {
      answer: 3 / 10,
      vi: ["Rút đều một thẻ trong 20 thẻ đánh số từ 1 đến 20. Xác suất số trên thẻ chia hết cho 3 là bao nhiêu?", "Đếm các bội dương của 3 không vượt 20.", "Có 6 bội từ 3 đến 18, nên xác suất là 6/20 = 3/10."],
      en: ["Draw uniformly from 20 cards numbered 1 to 20. What is the probability the number is divisible by 3?", "Count positive multiples of 3 up to 20.", "There are 6 multiples from 3 through 18, giving 6/20 = 3/10."],
    }],
    "Các tính chất cơ bản": [{
      answer: 1,
      vi: ["Vòng quay luôn dừng ở một trong các số từ 1 đến 6. Xác suất số được chọn có số dư 0, 1 hoặc 2 khi chia cho 3 là bao nhiêu?", "Có số dư nào khác khi chia một số nguyên cho 3 không?", "Mọi số nguyên khi chia cho 3 đều dư 0, 1 hoặc 2. Biến cố bao trùm cả không gian mẫu nên có xác suất 1."],
      en: ["A spinner always lands on a number from 1 to 6. What is the probability that the result leaves remainder 0, 1 or 2 when divided by 3?", "Can an integer have any other remainder when divided by 3?", "Every integer has remainder 0, 1 or 2 modulo 3. The event covers the whole sample space and has probability 1."],
    }, {
      answer: 0.28,
      vi: ["Xác suất xe đến trước 8 giờ là 0,45 và trước 9 giờ là 0,73. Xác suất xe đến từ 8 giờ đến trước 9 giờ là bao nhiêu?", "Biến cố đầu nằm trong biến cố sau.", "Loại phần trước 8 giờ khỏi phần trước 9 giờ được 0,73 − 0,45 = 0,28."],
      en: ["A bus arrives before 8 am with probability 0.45 and before 9 am with probability 0.73. What is the probability it arrives from 8 am up to but excluding 9 am?", "The earlier event is contained in the later one.", "Subtract the earlier probability to get 0.73 − 0.45 = 0.28."],
    }],
    "Biến cố đối": [{
      answer: 7 / 10,
      vi: ["Trong 5 phong bì có 2 phong bì chứa vé thưởng. Chọn ngẫu nhiên 2 phong bì khác nhau, mọi cặp đều đồng khả năng. Tính xác suất nhận ít nhất một vé thưởng.", "Xét trường hợp cả hai phong bì đều thuộc nhóm không có thưởng.", "Có $C_3^2=3$ cặp không trúng trong $C_5^2=10$ cặp. Xác suất trúng ít nhất một vé là $1-3/10=7/10$."],
      en: ["Two of 5 envelopes contain prize tickets. Pick 2 different envelopes with all pairs equally likely. What is the probability of getting at least one ticket?", "Consider the case where both envelopes are empty.", "There are $\\binom{3}{2}=3$ empty pairs among $\\binom{5}{2}=10$ pairs. The chance of at least one prize is $1-3/10=7/10$."],
    }, {
      answer: 0.08,
      vi: ["Xác suất kiện hàng đến trong tối đa 3 ngày là 0,92. Xác suất phải chờ hơn 3 ngày là bao nhiêu?", "Hai khoảng thời gian có bao phủ mọi khả năng không?", "Chờ hơn 3 ngày là biến cố đối nên xác suất bằng 1 − 0,92 = 0,08."],
      en: ["A parcel arrives within 3 days with probability 0.92. What is the probability of waiting longer than 3 days?", "Do the two time intervals cover every possibility?", "Waiting longer is the complement, so its probability is 1 − 0.92 = 0.08."],
    }],
    "Điều kiện đồng khả năng": [{
      answer: 1 / 2,
      vi: ["Vòng quay có ba vùng đỏ, vàng, xanh với góc ở tâm lần lượt là 90°, 90°, 180°. Mọi hướng dừng của kim đều đồng khả năng. Xác suất kim dừng ở vùng xanh là bao nhiêu?", "Chia vòng quay thành các phần 90° đồng khả năng rồi đếm số phần màu xanh.", "Vùng xanh chiếm 2 trong 4 phần bằng nhau nên xác suất là $2/4=1/2$. Ba màu có diện tích khác nhau nên không thể dùng $1/3$."],
      en: ["A spinner has red, yellow and blue sectors measuring 90°, 90° and 180° respectively. All stopping directions are equally likely. What is the probability of blue?", "Split the circle into equally likely 90° sectors and count the blue ones.", "Blue covers 2 of 4 equal sectors, so its probability is $2/4=1/2$. The colors cover unequal areas, ruling out $1/3$."],
    }, {
      answer: 1,
      choices: { vi: ["Hai màu", "Mười viên riêng lẻ", "Cả hai cách phân loại"], en: ["The two colors", "The ten individual marbles", "Both classifications"] },
      vi: ["Một túi có 8 bi trắng và 2 bi đen giống nhau về kích thước. Rút đều một viên. Những kết quả nào đồng khả năng?", "Phân biệt từng viên với nhóm màu.", "Mỗi viên có xác suất 1/10. Hai màu có xác suất 8/10 và 2/10."],
      en: ["A bag holds 8 white and 2 black marbles of equal size. One marble is drawn uniformly. Which outcomes are equally likely?", "Distinguish individual marbles from colors.", "Each marble has probability 1/10. The color probabilities are 8/10 and 2/10."],
    }],
  },
  "Quy tắc cộng xác suất": {
    "Quy tắc cộng tổng quát": [{
      answer: 3 / 4,
      vi: ["Trong 40 học sinh, 19 bạn chơi cầu lông, 16 bạn bơi và 5 bạn chơi cả hai môn. Chọn ngẫu nhiên một bạn, mỗi bạn có cơ hội như nhau. Xác suất bạn ấy chơi ít nhất một trong hai môn là bao nhiêu?", "Những bạn chơi cả hai môn được tính mấy lần khi cộng hai nhóm?", "Trừ phần trùng một lần được 19 + 16 − 5 = 30 bạn. Xác suất là $30/40=3/4$."],
      en: ["Of 40 students, 19 play badminton, 16 swim and 5 do both. If a student is chosen uniformly at random, what is the probability they do at least one of the two sports?", "How many times does adding the two counts include students who do both?", "Subtracting the overlap once gives 19 + 16 − 5 = 30 students. The probability is $30/40=3/4$."],
    }, {
      answer: 0.15,
      vi: ["Xác suất khách mua bánh là 0,4, mua trà là 0,55 và mua ít nhất một trong hai là 0,8. Tính xác suất mua cả hai.", "Trong tổng hai xác suất riêng, nhóm nào được đếm hai lần?", "Xác suất mua cả hai bằng 0,4 + 0,55 − 0,8 = 0,15."],
      en: ["A customer buys cake with probability 0.4, tea with 0.55 and at least one with 0.8. What is the probability of buying both?", "Which group is counted twice when adding?", "The overlap is 0.4 + 0.55 − 0.8 = 0.15."],
    }],
    "Biến cố xung khắc": [{
      answer: 5 / 12,
      vi: ["Có 12 phiếu, mỗi phiếu chỉ có một màu. Trong đó có 3 phiếu tím, 2 phiếu cam và 7 phiếu trắng. Rút ngẫu nhiên một phiếu. Tính xác suất rút được phiếu tím hoặc cam.", "Một phiếu có thể vừa tím vừa cam không?", "Hai biến cố xung khắc nên cộng xác suất được $3/12+2/12=5/12$."],
      en: ["Each of 12 slips has just one color. There are 3 purple, 2 orange and 7 white slips. What is the probability that one uniformly random draw gives purple or orange?", "Could one slip be both purple and orange?", "The events are mutually exclusive, so their probabilities add to $3/12+2/12=5/12$."],
    }, {
      answer: 0.21,
      vi: ["Một đội thắng hoặc hòa với xác suất 0,65. Xác suất thắng là 0,44. Tính xác suất hòa.", "Một trận có thể vừa thắng vừa hòa không?", "Hai biến cố xung khắc nên xác suất hòa là 0,65 − 0,44 = 0,21."],
      en: ["A team wins or draws with probability 0.65. It wins with probability 0.44. Find its draw probability.", "Can a game be both a win and a draw?", "These events are disjoint, so the draw probability is 0.65 − 0.44 = 0.21."],
    }],
  },
  "Xác suất có điều kiện và quy tắc nhân": {
    "Xác suất có điều kiện": [{
      answer: 3 / 5,
      vi: ["Trong 36 thành viên, 15 người biết đàn và 9 người vừa biết đàn vừa biết hát. Một thành viên được chọn ngẫu nhiên và cho biết mình biết đàn. Xác suất người ấy biết hát là bao nhiêu?", "Sau khi biết người được chọn biết đàn, còn bao nhiêu người có thể được chọn?", "Trong 15 người biết đàn có 9 người biết hát. Xác suất có điều kiện là $9/15=3/5$."],
      en: ["Of 36 members, 15 play an instrument and 9 both play and sing. A randomly chosen member plays an instrument. What is the probability they also sing?", "How many members remain possible once you know the member plays an instrument?", "Of the 15 instrumentalists, 9 sing. The conditional probability is $9/15=3/5$."],
    }, {
      answer: 2 / 3,
      vi: ["Gieo xúc xắc cân đối sáu mặt, biết số chấm lớn hơn 3. Xác suất số chấm chẵn là bao nhiêu?", "Chỉ xét các mặt thỏa điều kiện.", "Trong 3 mặt 4, 5, 6 có 2 mặt chẵn nên xác suất là 2/3."],
      en: ["A fair six-sided die shows more than 3. What is the probability the result is even?", "Restrict the sample space.", "Of the 3 possible faces 4, 5 and 6, two are even, giving 2/3."],
    }],
    "Quy tắc nhân": [{
      answer: 2 / 9,
      vi: ["Túi có 4 bi vàng, 4 bi xanh và 1 bi đỏ. Rút ngẫu nhiên lần lượt hai viên, không hoàn lại. Tính xác suất viên đầu vàng và viên sau xanh.", "Sau khi rút một viên vàng, đếm lại số bi xanh và tổng số bi còn trong túi.", "Xác suất rút vàng là $4/9$. Khi đó còn 4 viên xanh trong 8 viên. Xác suất cần tìm là $(4/9)(4/8)=2/9$."],
      en: ["A bag contains 4 yellow, 4 blue and 1 red marble. Draw twice at random without replacement. What is the probability of yellow first and blue second?", "After drawing yellow, recount the blue marbles and the total left in the bag.", "The first draw is yellow with probability $4/9$. Then 4 of 8 remaining marbles are blue. The probability is $(4/9)(4/8)=2/9$."],
    }, {
      answer: 0.7,
      vi: ["Có 60% thí sinh qua vòng một và 42% qua cả hai vòng. Trong số đã qua vòng một, xác suất qua vòng hai là bao nhiêu?", "Viết xác suất qua cả hai dưới dạng tích.", "Gọi xác suất cần tìm là p. Từ 0,6p = 0,42 suy ra p = 0,7."],
      en: ["Of all entrants, 60% pass round one and 42% pass both rounds. Given a first-round pass, what is the probability of passing round two?", "Express the joint probability as a product.", "Let p be the conditional probability. Since 0.6p = 0.42, p = 0.7."],
    }],
    "Hai biến cố độc lập": [{
      answer: 3 / 10,
      vi: ["Hai bạn giải một câu đố độc lập với nhau. Xác suất giải được của An là $3/5$ và của Bình là $1/2$. Xác suất cả hai cùng giải được là bao nhiêu?", "Kết quả của An có làm thay đổi cơ hội của Bình không?", "Hai biến cố độc lập nên xác suất cùng xảy ra là $(3/5)(1/2)=3/10$."],
      en: ["An and Bình solve a puzzle independently. Their chances of success are $3/5$ and $1/2$, respectively. What is the probability both succeed?", "Does An’s result change Bình’s chance of success?", "By independence the probability of both successes is $(3/5)(1/2)=3/10$."],
    }, {
      answer: 0.72,
      vi: ["Hai chuông báo độc lập có xác suất reo là 0,3 và 0,6. Tính xác suất ít nhất một chuông reo.", "Tìm xác suất cả hai im lặng.", "Cả hai im lặng với xác suất 0,7 × 0,4 = 0,28. Lấy 1 − 0,28 = 0,72."],
      en: ["Two independent alarms ring with probabilities 0.3 and 0.6. What is the probability at least one rings?", "Find the probability both stay silent.", "Both stay silent with probability 0.7 × 0.4 = 0.28. Subtract from 1 to get 0.72."],
    }],
    "Độc lập khác xung khắc": [{
      answer: 2,
      choices: { vi: ["Xung khắc và phụ thuộc", "Không xung khắc và phụ thuộc", "Không xung khắc và độc lập"], en: ["Mutually exclusive and dependent", "Overlapping and dependent", "Overlapping and independent"] },
      vi: ["Gieo một xúc xắc cân đối có các mặt ghi số từ 1 đến 6. Gọi A là biến cố được số chẵn và B là biến cố được bội của 3. Hai biến cố có quan hệ gì?", "Tìm mặt thuộc cả A và B, rồi so sánh $P(A\\cap B)$ với $P(A)P(B)$.", "Mặt 6 thuộc cả hai biến cố nên chúng không xung khắc. Vì $1/6=(3/6)(2/6)$ nên chúng độc lập."],
      en: ["Roll a fair die numbered 1 to 6. Event A is an even result and event B is a multiple of 3. How are A and B related?", "Identify the face in both events, then compare $P(A\\cap B)$ with $P(A)P(B)$.", "A roll of 6 belongs to both events, so they overlap. Since $1/6=(3/6)(2/6)$, they are independent."],
    }, {
      answer: 2,
      choices: { vi: ["Độc lập và xung khắc", "Độc lập và không xung khắc", "Xung khắc và phụ thuộc"], en: ["Independent and disjoint", "Independent and overlapping", "Disjoint and dependent"] },
      vi: ["Rút ngẫu nhiên một lá bài từ bộ 52 lá chuẩn. A là rút được lá cơ, B là rút được lá rô. Quan hệ nào đúng?", "So sánh xác suất giao với tích hai xác suất.", "Không lá nào vừa cơ vừa rô nên xác suất giao là 0, khác 1/4 × 1/4. Hai biến cố xung khắc và phụ thuộc."],
      en: ["Draw a card uniformly from a standard deck. A means hearts and B means diamonds. How are A and B related?", "Compare the intersection with the product of probabilities.", "No card is both, so the intersection probability is 0, unequal to 1/4 × 1/4. The events are disjoint and dependent."],
    }],
  },
  "Xác suất toàn phần và công thức Bayes": {
    "Công thức xác suất toàn phần": [{
      answer: 7 / 20,
      vi: ["Ba phần tư số đơn hàng đến từ ứng dụng, còn lại từ cửa hàng. Tỉ lệ dùng mã giảm giá tương ứng là 40% và 20%. Chọn ngẫu nhiên một đơn, tính xác suất đơn đó dùng mã.", "Tính phần đóng góp của từng kênh vào tổng số đơn dùng mã.", "Kênh ứng dụng đóng góp $(3/4)(2/5)=3/10$, cửa hàng đóng góp $(1/4)(1/5)=1/20$. Tổng xác suất là $7/20$."],
      en: ["Three quarters of orders come through an app and the rest in store. Coupon use is 40% and 20%, respectively. What is the probability that a random order uses a coupon?", "Weight each channel’s coupon rate by its share of orders.", "The app contributes $(3/4)(2/5)=3/10$ and the store contributes $(1/4)(1/5)=1/20$. Adding gives $7/20$."],
    }, {
      answer: 0.6,
      vi: ["Xe đúng giờ với xác suất 0,9 khi trời khô và 0,5 khi mưa. Nếu chỉ có hai kiểu thời tiết và xác suất đúng giờ chung là 0,74, xác suất trời khô là bao nhiêu?", "Gọi xác suất trời khô là p.", "Ta có 0,9p + 0,5(1 − p) = 0,74 nên p = 0,24/0,4 = 0,6."],
      en: ["A bus is on time with probability 0.9 in dry weather and 0.5 in rain. These are the only conditions. If overall punctuality is 0.74, what is the probability of dry weather?", "Let p denote the dry probability.", "From 0.9p + 0.5(1 − p) = 0.74, p = 0.24/0.4 = 0.6."],
    }],
    "Công thức Bayes": [{
      answer: 2 / 3,
      vi: ["Vườn A cung cấp 60% số táo, vườn B cung cấp phần còn lại. Tỉ lệ táo đỏ ở A là 40%, ở B là 30%. Biết một quả táo chọn ngẫu nhiên có màu đỏ, xác suất nó đến từ A là bao nhiêu?", "Lấy tỉ lệ táo vừa đỏ vừa từ A chia cho tỉ lệ táo đỏ của cả hai vườn.", "Táo đỏ từ A chiếm 0,6 × 0,4 = 0,24 và từ B chiếm 0,4 × 0,3 = 0,12. Theo Bayes, xác suất là $0{,}24/(0{,}24+0{,}12)=2/3$."],
      en: ["Orchard A supplies 60% of the apples and B supplies the rest. Red apples make up 40% of A’s crop and 30% of B’s. Given that a random apple is red, what is the probability it came from A?", "Divide the share of apples that are red and from A by the total share of red apples.", "Red apples from A account for 0.6 × 0.4 = 0.24 of all apples and those from B for 0.4 × 0.3 = 0.12. Bayes’ rule gives $0.24/(0.24+0.12)=2/3$."],
    }, {
      answer: 1 / 3,
      vi: ["Chọn đều một trong hai hộp rồi rút ngẫu nhiên một bi. Hộp 1 có 25% bi xanh, hộp 2 có 50%. Biết bi rút ra xanh, xác suất đã chọn hộp 1 là bao nhiêu?", "So sánh hai nhánh cho bi xanh.", "Hai nhánh có xác suất 1/8 và 1/4. Xác suất cần tìm là (1/8)/(3/8) = 1/3."],
      en: ["Pick one of two boxes uniformly and draw a random marble. Box 1 has 25% blue and box 2 has 50% blue. Given blue, what is the probability of box 1?", "Compare the two blue branches.", "Their probabilities are 1/8 and 1/4. The posterior is (1/8)/(3/8) = 1/3."],
    }],
    "Sơ đồ cây": [{
      answer: 13 / 20,
      vi: ["Ở lượt đầu, xác suất thắng là 0,6. Xác suất thắng lượt hai là 0,25 nếu đã thắng lượt đầu và 0,5 nếu đã thua. Mỗi lượt chỉ có thắng hoặc thua. Dùng sơ đồ cây tính xác suất thắng đúng một lượt.", "Xét hai đường đi trên cây, một đường thắng rồi thua và một đường thua rồi thắng.", "Nhánh thắng rồi thua có xác suất 0,6 × 0,75 = 0,45. Nhánh thua rồi thắng cho 0,4 × 0,5 = 0,2. Tổng là 0,65 = 13/20."],
      en: ["The chance of winning round one is 0.6. The chance of winning round two is 0.25 after a win and 0.5 after a loss. Each round ends in a win or loss. Use a tree to find the probability of exactly one win.", "Trace the win–loss and loss–win paths.", "The win–loss path has probability 0.6 × 0.75 = 0.45. The loss–win path gives 0.4 × 0.5 = 0.2. Their sum is 0.65 = 13/20."],
    }, {
      answer: 0.62,
      vi: ["Hôm nay mưa với xác suất 0,7. Mai mưa với xác suất 0,8 nếu hôm nay mưa và 0,2 nếu hôm nay khô. Dùng sơ đồ cây tìm xác suất mai mưa.", "Theo cả hai nhánh kết thúc bằng mưa.", "Cộng hai đường đi được 0,7 × 0,8 + 0,3 × 0,2 = 0,62."],
      en: ["Rain today has probability 0.7. Tomorrow’s rain probability is 0.8 after rain and 0.2 after a dry day. Use a tree to find tomorrow’s rain probability.", "Trace both paths ending in rain.", "Add their products to get 0.7 × 0.8 + 0.3 × 0.2 = 0.62."],
    }],
    "Nhận ra toàn phần hay Bayes": [{
      answer: 0,
      choices: { vi: ["(0,3 × 0,05)/(0,7 × 0,02 + 0,3 × 0,05)", "0,7 × 0,02 + 0,3 × 0,05", "0,3 × 0,05"], en: ["(0.3 × 0.05)/(0.7 × 0.02 + 0.3 × 0.05)", "0.7 × 0.02 + 0.3 × 0.05", "0.3 × 0.05"] },
      vi: ["Máy A và B in lần lượt 70% và 30% số tờ. Tỉ lệ in nhòe tương ứng là 2% và 5%. Một tờ chọn ngẫu nhiên bị nhòe. Biểu thức nào cho xác suất tờ đó do B in?", "Điều kiện đã biết là tờ in bị nhòe. Hãy chọn mẫu số tính đến mọi nguồn gây nhòe.", "Tử số là xác suất tờ in vừa từ B vừa bị nhòe, bằng 0,3 × 0,05. Theo Bayes, chia số này cho xác suất in nhòe từ cả hai máy là 0,7 × 0,02 + 0,3 × 0,05."],
      en: ["Printers A and B produce 70% and 30% of sheets, with smudge rates of 2% and 5%, respectively. A randomly selected sheet is smudged. Which expression gives the probability B printed it?", "The known outcome is a smudge. Look for a denominator covering every source of smudges.", "The probability of a smudged sheet from B is 0.3 × 0.05. By Bayes’ rule, divide this by the overall probability of a smudge, 0.7 × 0.02 + 0.3 × 0.05."],
    }, {
      answer: 0,
      choices: { vi: ["Xác suất toàn phần", "Bayes", "Nhân hai tỉ lệ muộn"], en: ["Total probability", "Bayes’ rule", "Multiply the two late rates"] },
      vi: ["Biết tỉ lệ khách đi tàu và đi xe cùng xác suất đến muộn của mỗi nhóm. Muốn tính xác suất đến muộn chung cho hai nhóm, dùng công thức nào trực tiếp nhất?", "Cần gộp các nhóm hay suy ngược nhóm?", "Cộng xác suất mỗi nhóm nhân với xác suất muộn trong nhóm. Đó là xác suất toàn phần."],
      en: ["You know the shares of rail and road travelers and each group’s late rate. Which formula directly gives the overall late rate?", "Are you pooling groups or inferring group membership?", "Sum each group’s share times its late rate. This is total probability."],
    }],
    "Nhóm đầy đủ": [{
      answer: 0.18,
      vi: ["Mỗi chuyến tàu thuộc đúng một trong ba nhóm đến sớm, đúng giờ, đến muộn. Xác suất đến sớm là 0,47 và đúng giờ là 0,35. Tính xác suất đến muộn.", "Ba nhóm loại trừ nhau và bao quát mọi chuyến tàu nên tổng xác suất bằng bao nhiêu?", "Ba nhóm lập thành một nhóm đầy đủ. Xác suất còn thiếu là 1 − 0,47 − 0,35 = 0,18."],
      en: ["Each train arrives early, on time or late. The probabilities of being early and on time are 0.47 and 0.35. What is the probability of a late arrival?", "The three cases are mutually exclusive and cover all trains. What must their probabilities sum to?", "The cases form a partition. The missing probability is 1 − 0.47 − 0.35 = 0.18."],
    }, {
      answer: 0.2,
      vi: ["Một đơn chỉ có thể bị hủy, đang xử lý hoặc đã giao. Xác suất đã giao là 0,4 và xác suất đang xử lý gấp đôi xác suất hủy. Tính xác suất hủy.", "Tổng xác suất ba trạng thái bằng 1.", "Gọi xác suất hủy là p. Khi đó p + 2p = 1 − 0,4 nên p = 0,2."],
      en: ["An order is canceled, pending or delivered. Delivery has probability 0.4 and pending is twice as likely as cancellation. Find the cancellation probability.", "The three probabilities sum to 1.", "Let p be the cancellation probability. Then p + 2p = 1 − 0.4, so p = 0.2."],
    }],
  },
  "Biến cố độc lập và phép thử lặp": {
    "Nhiều biến cố độc lập": [{
      answer: 0.504,
      vi: ["Ba cảm biến hoạt động độc lập với xác suất ghi được tín hiệu lần lượt là 0,9, 0,8 và 0,7. Tính xác suất cả ba cùng ghi được tín hiệu.", "Áp dụng quy tắc nhân cho cả ba biến cố độc lập.", "Xác suất cả ba cùng ghi được tín hiệu là 0,9 × 0,8 × 0,7 = 0,504."],
      en: ["Three independent sensors detect a signal with probabilities 0.9, 0.8 and 0.7. What is the probability all three detect it?", "Apply the multiplication rule to all three independent events.", "The probability of all three detections is 0.9 × 0.8 × 0.7 = 0.504."],
    }, {
      answer: 0.45,
      vi: ["Ba bạn đến muộn độc lập với xác suất 0,2, 0,5 và 0,5. Tính xác suất đúng một bạn đến muộn.", "Chia theo người đến muộn.", "Trường hợp đầu có xác suất 0,2 × 0,5² = 0,05. Mỗi trường hợp còn lại có xác suất 0,8 × 0,5² = 0,2. Tổng là 0,45."],
      en: ["Three friends arrive late independently with probabilities 0.2, 0.5 and 0.5. Find the probability exactly one is late.", "Split by who is late.", "The first case gives 0.2 × 0.5² = 0.05. Each other case gives 0.8 × 0.5² = 0.2. The sum is 0.45."],
    }],
    "Phép thử lặp": [{
      answer: 27 / 128,
      vi: ["Một người ném vòng 4 lần độc lập, mỗi lần trúng với xác suất $1/4$. Tính xác suất trúng đúng 2 lần.", "Chọn hai lượt trúng, rồi tính xác suất của một trình tự gồm hai lần trúng và hai lần trượt.", "Có $C_4^2=6$ cách chọn lượt trúng. Xác suất là $6(1/4)^2(3/4)^2=54/256=27/128$."],
      en: ["A player throws four rings independently, each with a $1/4$ chance of landing on target. What is the probability of exactly two hits?", "Choose the two hits, then find the probability of a particular sequence of two hits and two misses.", "There are $\\binom{4}{2}=6$ ways to place the hits. The probability is $6(1/4)^2(3/4)^2=54/256=27/128$."],
    }, {
      answer: 0.128,
      vi: ["Mỗi lần thử độc lập có xác suất thành công 0,2. Xác suất thành công lần đầu ở lượt thứ ba là bao nhiêu?", "Hai lượt đầu phải ra sao?", "Hai lần thất bại rồi một lần thành công có xác suất 0,8² × 0,2 = 0,128."],
      en: ["Independent trials succeed with probability 0.2 each. What is the probability of first succeeding on trial three?", "What must happen twice first?", "Two failures followed by success have probability 0.8² × 0.2 = 0.128."],
    }],
    "Ít nhất một lần thành công": [{
      answer: 19 / 27,
      vi: ["Mỗi lần quay độc lập có xác suất trúng quà là $1/3$. Quay 3 lần, xác suất trúng quà ít nhất một lần là bao nhiêu?", "Tính xác suất trượt cả ba lần trước.", "Xác suất trượt cả ba lần là $(2/3)^3=8/27$. Biến cố đối có xác suất $1-8/27=19/27$."],
      en: ["Each independent spin has a $1/3$ chance of winning a prize. What is the probability of at least one prize in 3 spins?", "Find the probability of losing all three spins first.", "Losing all three has probability $(2/3)^3=8/27$. The complementary probability is $1-8/27=19/27$."],
    }, {
      answer: 4,
      vi: ["Tung đồng xu cân đối độc lập. Cần ít nhất mấy lần để xác suất có mặt ngửa đạt từ 93,75% trở lên?", "Xét xác suất toàn mặt sấp.", "Cần $(1/2)^n\\le1/16$. Với n = 3 vẫn được 1/8 nên nhỏ nhất là n = 4."],
      en: ["How many independent fair coin flips are needed at minimum for at least a 93.75% chance of seeing heads?", "Consider all tails.", "We need $(1/2)^n\\le1/16$. Three flips still give 1/8, so the minimum is 4."],
    }],
  },
  "Thống kê cho mẫu số liệu ghép nhóm": {
    "Mẫu số liệu ghép nhóm": [{
      answer: 35,
      vi: ["Các chuyến giao hàng từ 30 phút đến dưới 40 phút được gộp vào một nhóm. Dùng trung điểm làm giá trị đại diện, mỗi chuyến trong nhóm được tính là bao nhiêu phút?", "Tìm số cách đều hai đầu mút 30 và 40.", "Trung điểm của nhóm là (30 + 40)/2 = 35 phút."],
      en: ["Delivery times from 30 up to but excluding 40 minutes form one class. Using the class midpoint, how many minutes does each delivery in the class represent?", "Find the value halfway between 30 and 40.", "The class midpoint is (30 + 40)/2 = 35 minutes."],
    }, {
      answer: 28,
      vi: ["Một nhóm thời gian có cận dưới 16 phút và trung điểm 22 phút. Cận trên là bao nhiêu phút?", "Trung điểm cách đều hai cận.", "Nửa độ rộng là 22 − 16 = 6. Cận trên là 22 + 6 = 28 phút."],
      en: ["A time interval has lower boundary 16 minutes and midpoint 22 minutes. What is its upper boundary in minutes?", "The midpoint is equally far from both ends.", "The half-width is 22 − 16 = 6. The upper boundary is 22 + 6 = 28 minutes."],
    }],
    "Số trung bình": [{
      answer: 14,
      vi: ["Số khách chờ từ 0 đến dưới 10 phút, từ 10 đến dưới 20 phút, từ 20 đến dưới 30 phút lần lượt là 3, 5, 2. Dùng trung điểm nhóm để ước tính thời gian chờ trung bình theo phút.", "Nhân mỗi trung điểm với số khách trong nhóm rồi chia tổng cho số khách.", "Ba trung điểm là 5, 15, 25. Trung bình ước tính là $(3\\cdot5+5\\cdot15+2\\cdot25)/10=14$ phút."],
      en: ["Waiting times fall in three intervals of 0–10, 10–20 and 20–30 minutes, each excluding its upper end. The counts are 3, 5 and 2. Estimate the mean wait in minutes using midpoints.", "Weight each midpoint by its count and divide the total by the number of customers.", "The midpoints are 5, 15 and 25. The estimated mean is $(3\\cdot5+5\\cdot15+2\\cdot25)/10=14$ minutes."],
    }, {
      answer: 6,
      vi: ["Hai nhóm có trung điểm 5 và 15 kg. Nhóm đầu có 4 kiện. Nếu trung bình ước tính là 11 kg, nhóm sau có mấy kiện?", "Gọi tần số thứ hai là n và lập trung bình có trọng số.", "Từ 20 + 15n = 11(4 + n) suy ra 4n = 24 nên n = 6."],
      en: ["Two classes have midpoints 5 and 15 kg. The first has 4 parcels. If the estimated mean is 11 kg, how many parcels are in the second?", "Use n for the second frequency in the weighted mean.", "From 20 + 15n = 11(4 + n), we have 4n = 24, giving n = 6."],
    }],
    "Trung vị và tứ phân vị": [{
      answer: 35,
      vi: ["Trong mẫu ghép nhóm gồm 40 số đo, có 24 số đo dưới 30 và 12 số đo thuộc nhóm từ 30 đến dưới 40. Nội suy để tìm $Q_3$.", "Xác định vị trí $3n/4$ và phần quãng đường từ đầu nhóm tới vị trí đó.", "Vị trí cần tìm là 30, tức đã đi qua $(30-24)/12=1/2$ nhóm rộng 10. Vậy $Q_3=30+10/2=35$."],
      en: ["In a grouped sample of 40 measurements, 24 fall below 30 and 12 fall in the class from 30 up to 40. Interpolate to find $Q_3$.", "Find the position $3n/4$ and its fractional distance into the class.", "The target position is 30, or $(30-24)/12=1/2$ of the way through a class of width 10. Hence $Q_3=30+10/2=35$."],
    }, {
      answer: 14,
      vi: ["Trong 60 số đo, 9 số dưới 10 và 15 số thuộc nhóm $[10,20)$. Nội suy tìm $Q_1$.", "Xác định vị trí một phần tư mẫu.", "Vị trí là 60/4 = 15. Nội suy được 10 + 10 × (15 − 9)/15 = 14."],
      en: ["Of 60 measurements, 9 are below 10 and 15 lie in $[10,20)$. Interpolate $Q_1$.", "Find the quarter-sample position.", "The position is 60/4 = 15. Interpolation gives 10 + 10 × (15 − 9)/15 = 14."],
    }],
    "Phương sai": [{
      answer: 8,
      vi: ["Ba nhóm có trung điểm 4, 8, 12 và tần số lần lượt là 2, 4, 2. Tính phương sai ghép nhóm với mẫu số bằng tổng tần số.", "Tìm trung bình có trọng số rồi nhân bình phương độ lệch của mỗi trung điểm với tần số tương ứng.", "Trung bình là $(2\\cdot4+4\\cdot8+2\\cdot12)/8=8$. Phương sai là $(2\\cdot16+4\\cdot0+2\\cdot16)/8=8$."],
      en: ["Three classes have midpoints 4, 8 and 12 with frequencies 2, 4 and 2. Find the grouped variance using the total frequency as the denominator.", "Find the weighted mean and multiply each midpoint’s squared deviation by its frequency.", "The mean is $(2\\cdot4+4\\cdot8+2\\cdot12)/8=8$. The variance is $(2\\cdot16+4\\cdot0+2\\cdot16)/8=8$."],
    }, {
      answer: 9,
      vi: ["Một bảng ghép nhóm có 10 quan sát, trung bình ước tính 5 và tổng bình phương trung điểm nhân tần số là 340. Tính phương sai với mẫu số 10.", "Dùng trung bình bình phương trừ bình phương trung bình.", "Phương sai là 340/10 − 5² = 34 − 25 = 9."],
      en: ["A grouped table has 10 observations, estimated mean 5 and frequency-weighted sum of squared midpoints 340. Find the variance with divisor 10.", "Subtract the squared mean from the mean square.", "The variance is 340/10 − 5² = 34 − 25 = 9."],
    }],
    "Tìm nhóm chứa phân vị": [{
      answer: 15,
      vi: ["Bốn nhóm liên tiếp cùng độ rộng 15 bắt đầu ở 0, có tần số lần lượt 6, 9, 17, 8. Cận dưới của nhóm chứa $Q_1$ là bao nhiêu?", "Cộng dồn tần số đến khi đạt ít nhất một phần tư cỡ mẫu.", "Tổng tần số là 40 nên cần vị trí 10. Tần số tích lũy tăng từ 6 lên 15 ở nhóm thứ hai. Nhóm này có cận dưới 0 + 15 = 15."],
      en: ["Four consecutive classes of width 15 start at 0 and have frequencies 6, 9, 17 and 8. What is the lower bound of the class containing $Q_1$?", "Accumulate frequencies until the count reaches at least one quarter of the sample size.", "The total is 40, so the target position is 10. The cumulative count rises from 6 to 15 in the second class. Its lower bound is 0 + 15 = 15."],
    }, {
      answer: 3,
      vi: ["Bốn nhóm đánh số từ 1 có tần số tích lũy lần lượt 8, 21, 34, 40. Nhóm thứ mấy chứa $Q_3$?", "So sánh vị trí 75% với tần số tích lũy.", "Vị trí 0,75 × 40 = 30 vượt 21 nhưng không vượt 34 nên thuộc nhóm 3."],
      en: ["Four classes numbered from 1 have cumulative counts 8, 21, 34, 40. Which class contains $Q_3$?", "Compare the 75% position with the cumulative counts.", "The position 0.75 × 40 = 30 exceeds 21 but not 34, so it falls in class 3."],
    }],
  },
};

export default bank;
