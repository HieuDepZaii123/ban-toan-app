import type { Applications } from "../types.ts";

const bank: Applications = {
  "Dãy số và cách cho dãy số": {
    "Dãy số": {
      answer: 42,
      vi: ["Ở bước $n$, một mô hình có $u_n=n(n+1)$ ô vuông. Bước thứ 6 có bao nhiêu ô?", "Chỉ số của số hạng là số thứ tự của bước.", "Thay $n=6$ vào công thức được $u_6=6\\cdot7=42$ ô."],
      en: ["At step $n$, a pattern has $u_n=n(n+1)$ squares. How many squares are there at step 6?", "Use the step number as the term index.", "Substitute $n=6$ to get $u_6=6\\cdot7=42$ squares."],
    },
    "Ba cách cho một dãy": {
      answer: 31,
      vi: ["Hình đầu có 3 chấm. Mỗi hình sau ghép hai bản sao của hình trước rồi thêm 1 chấm. Hình thứ 4 có bao nhiêu chấm?", "Viết quy tắc bằng lời thành công thức tính $u_{n+1}$ từ $u_n$.", "Ta có $u_1=3$ và $u_{n+1}=2u_n+1$. Lần lượt được $u_2=7$, $u_3=15$, $u_4=31$."],
      en: ["The first pattern has 3 dots. Each new pattern joins two copies of the previous one and adds 1 dot. How many dots are in the fourth pattern?", "Turn the description into a rule for $u_{n+1}$ in terms of $u_n$.", "We have $u_1=3$ and $u_{n+1}=2u_n+1$. This gives $u_2=7$, $u_3=15$, and $u_4=31$."],
    },
    "Dãy tăng, giảm, bị chặn": {
      answer: 1,
      choices: { vi: ["Dãy giảm và bị chặn dưới bởi 5", "Dãy tăng và bị chặn trên bởi 8", "Dãy tăng không bị chặn trên"], en: ["It decreases and is bounded below by 5", "It increases and is bounded above by 8", "It increases without an upper bound"] },
      vi: ["Số đo ở lần thứ $n$ là $u_n=8-3/n$ với $n\\ge1$. Nhận xét nào đúng?", "Xét xem $3/n$ thay đổi thế nào và so sánh nó với 0.", "Khi $n$ tăng, $3/n$ giảm và luôn dương. Do đó $u_n$ tăng và luôn nhỏ hơn 8."],
      en: ["Reading $n$ is $u_n=8-3/n$ for $n\\ge1$. Which statement is true?", "Track how $3/n$ changes and compare it with zero.", "As $n$ increases, $3/n$ decreases and stays positive. Hence $u_n$ increases and stays below 8."],
    },
  },
  "Cấp số cộng": {
    "Cấp số cộng": {
      answer: -7,
      vi: ["Ba vạch liên tiếp trên một thang đo đều ghi 56, 49, 42 theo chiều đọc. Tìm công sai của dãy theo chiều đó.", "Lấy số sau trừ số trước và kiểm tra cả hai khoảng.", "Hai hiệu $49-56$ và $42-49$ đều bằng $-7$, nên $d=-7$."],
      en: ["Three consecutive marks on a uniform scale read 56, 49, 42 in that order. Find the common difference.", "Subtract each reading from the next and check both gaps.", "Both $49-56$ and $42-49$ equal $-7$, so $d=-7$."],
    },
    "Số hạng tổng quát": {
      answer: 47,
      vi: ["Hàng ghế đầu có 14 chỗ. Mỗi hàng sau có thêm 3 chỗ so với hàng trước. Hàng thứ 12 có bao nhiêu chỗ?", "Đếm số lần tăng từ hàng đầu tới hàng thứ 12.", "Từ hàng 1 đến hàng 12 có 11 lần tăng. Vậy $u_{12}=14+11\\cdot3=47$ chỗ."],
      en: ["The front row has 14 seats. Each successive row has 3 more seats than the previous one. How many seats are in row 12?", "Count the increases from the first row to row 12.", "There are 11 increases from row 1 to row 12, so $u_{12}=14+11\\cdot3=47$ seats."],
    },
    "Quan hệ giữa hai số hạng bất kì": {
      answer: 65,
      vi: ["Các cọc tiêu cách đều nhau 4 m. Cọc số 4 cách điểm xuất phát 37 m. Nếu số thứ tự tăng theo chiều đi, cọc số 11 cách điểm xuất phát bao nhiêu mét?", "Dùng cọc số 4 làm mốc và đếm số khoảng giữa hai cọc.", "Có $11-4=7$ khoảng, nên cọc số 11 cách điểm xuất phát $37+7\\cdot4=65$ m."],
      en: ["Markers are spaced 4 m apart. Marker 4 is 37 m from the start. If the numbers increase along the route, how many meters from the start is marker 11?", "Start at marker 4 and count the gaps between the markers.", "There are $11-4=7$ gaps. Marker 11 is $37+7\\cdot4=65$ m from the start."],
    },
    "Số hạng giữa": {
      answer: 28,
      vi: ["Ba kệ liên tiếp cách đều nhau theo chiều cao. Kệ dưới cao 23 cm và kệ trên cao 33 cm so với sàn. Kệ giữa cao bao nhiêu xentimét?", "Độ cao của kệ giữa cách đều hai độ cao đã biết.", "Ba độ cao lập thành cấp số cộng, nên độ cao ở giữa là $(23+33)/2=28$ cm."],
      en: ["Three consecutive shelves are equally spaced vertically. The bottom and top shelves are 23 cm and 33 cm above the floor. How high is the middle shelf in centimeters?", "The middle height is equally far from both known heights.", "The heights form an arithmetic sequence, so the middle height is $(23+33)/2=28$ cm."],
    },
    "Tìm số hạng đầu và công sai từ hai số hạng": {
      answer: 12,
      vi: ["Số phút tập mỗi ngày tăng đều. Ngày thứ 4 tập 27 phút, ngày thứ 8 tập 47 phút. Ngày đầu tập bao nhiêu phút?", "Tìm mức tăng mỗi ngày rồi lùi từ ngày 4 về ngày 1.", "Công sai $d=(47-27)/(8-4)=5$. Ngày đầu tập $27-3\\cdot5=12$ phút."],
      en: ["Daily practice time increases by a fixed amount. Practice lasts 27 minutes on day 4 and 47 minutes on day 8. How many minutes did it last on day 1?", "Find the daily increase, then work back from day 4.", "The daily increase is $d=(47-27)/(8-4)=5$. Day 1 took $27-3\\cdot5=12$ minutes."],
    },
  },
  "Tổng của cấp số cộng": {
    "Tổng của các số hạng đầu": {
      answer: 180,
      vi: ["Một bức khảm có 10 hàng. Hàng đầu dùng 9 viên gạch và mỗi hàng sau thêm 2 viên. Cả bức khảm dùng bao nhiêu viên gạch?", "Tìm số viên ở hàng cuối rồi dùng tổng của cấp số cộng.", "Hàng cuối có $9+9\\cdot2=27$ viên. Tổng là $10(9+27)/2=180$ viên."],
      en: ["A mosaic has 10 rows. The first row uses 9 tiles and each successive row uses 2 more. How many tiles are in the mosaic?", "Find the last row size, then sum the arithmetic sequence.", "The last row has $9+9\\cdot2=27$ tiles. The total is $10(9+27)/2=180$ tiles."],
    },
    "Vì sao có công thức": {
      answer: 532,
      vi: ["Có 14 bó hoa, số bông mỗi bó lập thành cấp số cộng từ 12 đến 64. Hãy ghép các bó từ hai đầu để tính tổng số bông.", "Ghép bó đầu với bó cuối, bó thứ hai với bó áp cuối, rồi đếm số cặp.", "Mỗi cặp có $12+64=76$ bông vì một bó tăng bao nhiêu thì bó kia giảm bấy nhiêu. Có 7 cặp, tổng cộng $7\\cdot76=532$ bông."],
      en: ["The flower counts in 14 bouquets form an arithmetic sequence from 12 to 64. Pair bouquets from opposite ends to find the total number of flowers.", "Pair the first bouquet with the last and the second with the next to last. Count the pairs.", "Each pair has $12+64=76$ flowers because the increase at one end offsets the decrease at the other. The 7 pairs contain $7\\cdot76=532$ flowers."],
    },
    "Tổng là hàm bậc hai của chỉ số": {
      answer: 33,
      vi: ["Sau $n$ ngày, Lan đã đọc tổng cộng $S_n=2n^2+3n$ trang. Riêng ngày thứ 8 Lan đọc bao nhiêu trang?", "So sánh tổng số trang đã đọc sau ngày 8 và sau ngày 7.", "Ta có $S_8=152$ và $S_7=119$. Số trang đọc ngày thứ 8 là $S_8-S_7=33$."],
      en: ["After $n$ days, Lan has read a total of $S_n=2n^2+3n$ pages. How many pages did she read on day 8 alone?", "Compare the cumulative totals after days 8 and 7.", "We have $S_8=152$ and $S_7=119$. The number of pages read on day 8 is $S_8-S_7=33$."],
    },
    "Đếm đủ số số hạng": {
      answer: 117,
      vi: ["Hàng thứ $n$ có $n+3$ cây. Từ hàng thứ 6 đến hết hàng thứ 14 có tổng cộng bao nhiêu cây?", "Đếm cả hai hàng ở đầu và cuối đoạn rồi tính trung bình số cây mỗi hàng.", "Có $14-6+1=9$ hàng. Hai hàng đầu và cuối có 9 và 17 cây, nên tổng là $9(9+17)/2=117$ cây."],
      en: ["Row $n$ has $n+3$ trees. How many trees are in rows 6 through 14 inclusive?", "Count both end rows, then find the average number of trees per row.", "There are $14-6+1=9$ rows. The first and last have 9 and 17 trees, so the total is $9(9+17)/2=117$ trees."],
    },
  },
  "Cấp số nhân": {
    "Cấp số nhân": {
      answer: 3 / 4,
      vi: ["Qua ba lần đo liên tiếp, cường độ ánh sáng lần lượt là 80, 60, 45 đơn vị. Tìm công bội của cấp số nhân này.", "Chia mỗi số đo sau cho số đo ngay trước nó.", "Ta có $60/80=45/60=3/4$, nên công bội là $3/4$."],
      en: ["Three consecutive light intensity readings are 80, 60, and 45 units. Find the common ratio of this geometric sequence.", "Divide each reading by the preceding one.", "We have $60/80=45/60=3/4$, so the common ratio is $3/4$."],
    },
    "Số hạng tổng quát": {
      answer: 486,
      vi: ["Tầng đầu của một mô hình có 6 nhánh. Mỗi tầng sau có số nhánh gấp ba tầng trước. Tầng thứ 5 có bao nhiêu nhánh?", "Số mũ của 3 bằng số lần chuyển tầng.", "Từ tầng 1 tới tầng 5 có 4 lần nhân ba, nên $u_5=6\\cdot3^4=486$ nhánh."],
      en: ["The first level of a model has 6 branches. Each new level has three times as many branches as the previous one. How many branches are on level 5?", "The exponent of 3 counts the transitions between levels.", "There are 4 transitions from level 1 to level 5, so $u_5=6\\cdot3^4=486$ branches."],
    },
    "Số hạng giữa": {
      answer: 18,
      vi: ["Ba đoạn dây có độ dài lập thành cấp số nhân tăng. Đoạn đầu dài 8 cm, đoạn cuối dài 40,5 cm. Đoạn giữa dài bao nhiêu xentimét?", "Bình phương độ dài ở giữa bằng tích hai độ dài còn lại.", "Gọi độ dài cần tìm là $b$. Từ $b^2=8\\cdot40{,}5=324$ và $b>0$, suy ra $b=18$ cm."],
      en: ["Three cord lengths form an increasing geometric sequence. The first is 8 cm and the last is 40.5 cm. How long is the middle cord in centimeters?", "The square of the middle length equals the product of the other two.", "Let the middle length be $b$. Since $b^2=8\\cdot40.5=324$ and $b>0$, we get $b=18$ cm."],
    },
    "Chiều biến thiên": {
      answer: 2,
      choices: { vi: ["Giảm dần và luôn dương", "Đổi dấu và có độ lớn tăng dần", "Đổi dấu và có độ lớn giảm dần"], en: ["Decreases and stays positive", "Alternates in sign with increasing magnitude", "Alternates in sign with decreasing magnitude"] },
      vi: ["Độ lệch của một con lắc ở các lần đo là $u_n=12(-1/2)^{n-1}$. Dãy thay đổi thế nào?", "Tách ảnh hưởng của dấu công bội và độ lớn của nó.", "Mỗi lần nhân với $-1/2$ làm độ lệch đổi dấu và độ lớn giảm một nửa. Dãy không đơn điệu."],
      en: ["A pendulum's measured displacements are $u_n=12(-1/2)^{n-1}$. How does this sequence behave?", "Consider the sign and magnitude of the common ratio separately.", "Multiplying by $-1/2$ reverses the sign and halves the magnitude each time. The sequence is not monotone."],
    },
  },
  "Tổng của cấp số nhân và tổng vô hạn": {
    "Tổng của các số hạng đầu": {
      answer: 155,
      vi: ["Vòng đầu có 5 người tham gia trò chơi. Mỗi vòng sau có số người gấp đôi vòng trước. Sau 5 vòng có tổng cộng bao nhiêu lượt tham gia?", "Cộng số lượt của cả 5 vòng bằng công thức tổng cấp số nhân.", "Với $u_1=5$ và $q=2$, ta có $S_5=5(2^5-1)/(2-1)=155$ lượt."],
      en: ["A game has 5 players in the first round and twice as many in each successive round. Counting a player once per round played, how many entries are there across 5 rounds?", "Sum all 5 terms using the finite geometric series formula.", "With $u_1=5$ and $q=2$, we get $S_5=5(2^5-1)/(2-1)=155$ entries."],
    },
    "Vì sao có công thức": {
      answer: 364,
      vi: ["Dùng phép trừ để tính $S=1+3+9+27+81+243$.", "Viết $3S$ ngay trên $S$ rồi trừ để các số hạng chung triệt tiêu.", "Ta có $3S-S=729-1$ vì các số từ 3 đến 243 triệt tiêu. Suy ra $S=728/2=364$."],
      en: ["Use subtraction to evaluate $S=1+3+9+27+81+243$.", "Write $3S$ above $S$, then subtract to cancel the shared terms.", "The terms from 3 to 243 cancel, leaving $3S-S=729-1$. Hence $S=728/2=364$."],
    },
    "Tổng vô hạn": {
      answer: 24,
      vi: ["Một rô-bốt đi thẳng 18 m ở chặng đầu. Mỗi chặng sau dài bằng một phần tư chặng trước. Tổng quãng đường tiến tới bao nhiêu mét nếu rô-bốt đi mãi?", "Kiểm tra độ lớn của công bội trước khi tính tổng vô hạn.", "Vì $0<q=1/4<1$, tổng hội tụ về $18/(1-1/4)=24$ m."],
      en: ["A robot moves 18 m in a straight line on its first leg. Each subsequent leg is one quarter as long as the previous one. What total distance in meters does it approach if it keeps going?", "Check the magnitude of the ratio before summing the infinite series.", "Since $0<q=1/4<1$, the sum converges to $18/(1-1/4)=24$ m."],
    },
  },
  "Quy nạp và hệ thức truy hồi": {
    "Nguyên lí quy nạp": {
      answer: 0,
      choices: { vi: ["Giả sử $2^k>k^2$ rồi nhân hai vế với 2", "Chỉ kiểm tra thêm $n=6$", "Giả sử ngay $2^{k+1}>(k+1)^2$"], en: ["Assume $2^k>k^2$ and multiply both sides by 2", "Check only the additional case $n=6$", "Assume $2^{k+1}>(k+1)^2$ directly"] },
      vi: ["Để chứng minh $2^n>n^2$ với mọi số nguyên $n\\ge5$, ta đã kiểm tra $2^5>5^2$. Biết $2k^2>(k+1)^2$ với $k\\ge5$, bước nào hoàn tất chứng minh quy nạp?", "Giả sử mệnh đề đúng ở $k$, rồi viết $2^{k+1}$ theo $2^k$.", "Từ $2^k>k^2$, nhân hai vế với 2 được $2^{k+1}>2k^2>(k+1)^2$. Kết hợp với trường hợp đầu là đủ."],
      en: ["To prove $2^n>n^2$ for every integer $n\\ge5$, we have checked $2^5>5^2$. Given $2k^2>(k+1)^2$ for $k\\ge5$, which step completes the induction?", "Assume the claim for $k$, then express $2^{k+1}$ in terms of $2^k$.", "Multiply $2^k>k^2$ by 2 to get $2^{k+1}>2k^2>(k+1)^2$. This step and the base case prove the claim."],
    },
    "Mẫu chứng minh": {
      answer: 1,
      choices: { vi: ["$k(k+1)+2k$", "$k(k+1)+2(k+1)$", "$k(k+1)+(k+1)$"], en: ["$k(k+1)+2k$", "$k(k+1)+2(k+1)$", "$k(k+1)+(k+1)$"] },
      vi: ["Khi chứng minh $2+4+\\cdots+2n=n(n+1)$, đã biết tổng $k$ số hạng đầu là $k(k+1)$. Tổng nào cho đúng bước tiếp theo?", "Xác định số chẵn thứ $k+1$ rồi cộng vào tổng đã biết.", "Số hạng mới là $2(k+1)$. Ta được $k(k+1)+2(k+1)=(k+1)(k+2)$, đúng công thức ở $k+1$."],
      en: ["In a proof of $2+4+\\cdots+2n=n(n+1)$, the first $k$ terms sum to $k(k+1)$. Which sum gives the next induction step?", "Identify the next even number and add it to the known sum.", "The new term is $2(k+1)$. We obtain $k(k+1)+2(k+1)=(k+1)(k+2)$, the formula for $k+1$."],
    },
    "Dãy cho bằng truy hồi": {
      answer: 127,
      vi: ["Một dãy thẻ có $u_1=1$ và $u_{n+1}=2u_n+1$. Tìm số ghi trên thẻ thứ 7 bằng cách xét $u_n+1$.", "Cộng 1 vào hai vế của hệ thức và đặt nhân tử chung.", "Đặt $v_n=u_n+1$. Khi đó $v_1=2$ và $v_{n+1}=2v_n$, nên $v_n=2^n$. Vậy $u_7=2^7-1=127$."],
      en: ["A deck is numbered by $u_1=1$ and $u_{n+1}=2u_n+1$. Find the number on card 7 by considering $u_n+1$.", "Add 1 to each side of the recurrence and factor.", "Set $v_n=u_n+1$. Then $v_1=2$ and $v_{n+1}=2v_n$, so $v_n=2^n$. Thus $u_7=2^7-1=127$."],
    },
  },
};

export default bank;
