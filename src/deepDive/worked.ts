import type { Bi, ThptId } from "./types.ts";

type Investigation = {
  ask: Bi;
  steps: readonly [Bi, Bi, Bi];
};
/** A second, independent challenge. The learner can stop after each clue. */
export const WORKED: Record<ThptId, Investigation> = {
  quadratic: {
    ask: ["Bóng ở độ cao $h(t)=-5t^2+10t+1$ mét sau $t$ giây. Máy quay chỉ ghi khi bóng cao ít nhất 4 m. Đoạn phim dài bao lâu?",
      "A ball is $h(t)=-5t^2+10t+1$ metres high after $t$ seconds. The camera records only at heights of at least 4 m. How long is the clip?"],
    steps: [
      ["Tính từ lúc ném nên $t\\ge0$. Viết $h(t)=6-5(t-1)^2$. Hai thời điểm bóng ở độ cao 4 m đối xứng qua $t=1$.",
        "Time starts at release, so $t\\ge0$. Write $h(t)=6-5(t-1)^2$. The crossings are symmetric about $t=1$."],
      ["Từ $h(t)\\ge4$ suy ra $(t-1)^2\\le 2/5$. Máy bật khi $t=1-\\sqrt{2/5}$ và tắt khi $t=1+\\sqrt{2/5}$.",
        "The condition $h(t)\\ge4$ gives $(t-1)^2\\le 2/5$. Recording starts at $t=1-\\sqrt{2/5}$ and ends at $t=1+\\sqrt{2/5}$."],
      ["Cả hai mốc đều dương và đều cho $h=4$. Lấy lúc tắt trừ lúc bật được $2\\sqrt{2/5}\\approx1{,}265$ giây.",
        "Both times are positive and give $h=4$. Subtract the start from the end to get $2\\sqrt{2/5}\\approx1.265$ seconds."],
    ],
  },
  ineq: {
    ask: ["Có 40 m hàng rào để quây đủ bốn cạnh một vườn chữ nhật. Có thể quây được 105 m² không?",
      "You have 40 m of fencing for all four sides of a rectangular garden. Can you enclose 105 m²?"],
    steps: [
      ["Gọi hai cạnh là $a,b>0$ (m). Khi dùng hết rào, $a+b=20$; nói chung $a+b\\le20$.",
        "Let the side lengths be $a,b>0$ metres. Using all the fence gives $a+b=20$. In general $a+b\\le20$."],
      ["Vì $(a-b)^2\\ge0$ nên $4ab\\le(a+b)^2\\le400$. Diện tích $ab$ nhiều nhất là 100 m².",
        "Since $(a-b)^2\\ge0$, we have $4ab\\le(a+b)^2\\le400$. The area $ab$ cannot exceed 100 m²."],
      ["Chọn $a=b=10$ thì đạt đúng 100 m² và dùng hết 40 m rào. Vậy 100 là giá trị lớn nhất. Mục tiêu 105 m² bất khả thi.",
        "Choose $a=b=10$ to attain 100 m² and use all 40 m of fence. The bound is a maximum, so 105 m² is impossible."],
    ],
  },
  exp: {
    ask: ["Trong mô hình giấy dày 0,1 mm và dày gấp đôi sau mỗi lần gấp, lần đầu vượt 384 400 km là lần nào?",
      "A sheet starts 0.1 mm thick and doubles with every imaginary fold. When does it first exceed 384,400 km?"],
    steps: [
      ["Đổi cùng đơn vị. Độ dày ban đầu là $10^{-7}$ km. Cần tìm số nguyên $n\\ge0$ nhỏ nhất sao cho $10^{-7}\\cdot2^n>384400$.",
        "Use one unit. Initial thickness is $10^{-7}$ km. Find the smallest integer $n\\ge0$ with $10^{-7}\\cdot2^n>384400$."],
      ["Vì $2>1$ nên lấy logarit cơ số 2 giữ nguyên chiều. Ta cần $n>\\log_2(384400\\cdot10^7)\\approx41{,}81$.",
        "Base 2 is greater than 1, so the logarithm preserves the sign. We need $n>\\log_2(384400\\cdot10^7)\\approx41.81$."],
      ["Lần 41 dày khoảng 219 902 km, lần 42 khoảng 439 805 km. Vậy cần 42 lần. Kiểm hai số nguyên kề nhau giúp tránh làm tròn sai.",
        "Fold 41 gives about 219,902 km, fold 42 about 439,805 km. So 42 is the first. Checking adjacent integers avoids a rounding error."],
    ],
  },
  sequence: {
    ask: ["Bóng rơi từ 10 m. Sau mỗi cú chạm đất, nó nảy lên bằng nửa độ cao trước. Tổng đường đi trong mô hình vô hạn có vượt 30 m không?",
      "A ball drops from 10 m and rebounds to half its previous height at every impact. Can the infinite path exceed 30 m?"],
    steps: [
      ["Lần rơi đầu chỉ đi xuống 10 m. Từ đó mỗi độ cao 5 m, 2,5 m, … được đi qua hai lượt, lên rồi xuống.",
        "The initial 10 m is downward only. Each rebound height, 5 m, 2.5 m and so on, counts twice, up and down."],
      ["Sau $n$ lần nảy trọn vẹn, $S_n=10+2\\cdot5\\dfrac{1-(1/2)^n}{1-1/2}=30-20\\cdot2^{-n}$ mét.",
        "After $n$ full rebounds, $S_n=10+2\\cdot5\\dfrac{1-(1/2)^n}{1-1/2}=30-20\\cdot2^{-n}$ metres."],
      ["Phần còn lại $20\\cdot2^{-n}$ luôn dương và tiến về 0. Tổng vô hạn đúng bằng 30 m. Không tổng hữu hạn nào chạm 30 m.",
        "The remaining $20\\cdot2^{-n}$ is positive and tends to zero. The infinite sum is 30 m. No finite sum reaches it."],
    ],
  },
  trig: {
    ask: ["Đu quay có $h(t)=22-20\\cos(\\pi t/5)$ mét, $t$ tính bằng phút. Trong vòng đầu, bạn ở cao hơn 32 m bao lâu?",
      "A wheel follows $h(t)=22-20\\cos(\\pi t/5)$ metres, with $t$ in minutes. How long are you above 32 m on the first turn?"],
    steps: [
      ["Xét $0\\le t\\le10$. Đặt $u=\\pi t/5$. Chia bất đẳng thức cho $-20$ phải đổi chiều, ta được $\\cos u<-1/2$.",
        "Take $0\\le t\\le10$ and set $u=\\pi t/5$. Dividing by $-20$ reverses the inequality, giving $\\cos u<-1/2$."],
      ["Trên đường tròn đơn vị, hoành độ nhỏ hơn $-1/2$ trên cung $2\\pi/3<u<4\\pi/3$. Đổi về thời gian được $10/3<t<20/3$.",
        "On the unit circle the horizontal coordinate is below $-1/2$ for $2\\pi/3<u<4\\pi/3$. In minutes, $10/3<t<20/3$."],
      ["Khoảng thời gian dài $10/3$ phút, tức 3 phút 20 giây. Đúng một phần ba vòng, dù ngưỡng nằm ở ba phần tư chiều cao tính từ đáy.",
        "The interval lasts $10/3$ minutes, or 3 minutes 20 seconds. That is a third of a turn, even though the level is three quarters of the way up."],
    ],
  },
  limit: {
    ask: ["Hai số cùng tăng vô hạn. Vì sao $\\sqrt{x^2+x}-x$ tiến đến một số khác 0 khi $x\\to+\\infty$?",
      "Both terms grow without bound. Why does $\\sqrt{x^2+x}-x$ approach a nonzero number as $x\\to+\\infty$?"],
    steps: [
      ["Với $x>0$, nhân cả tử và mẫu với biểu thức liên hợp $\\sqrt{x^2+x}+x>0$. Hiệu trở thành $\\dfrac{x}{\\sqrt{x^2+x}+x}$.",
        "For $x>0$, multiply by the conjugate $\\sqrt{x^2+x}+x>0$ above and below. The difference becomes $\\dfrac{x}{\\sqrt{x^2+x}+x}$."],
      ["Chia tử và mẫu cho $x$. Vì $x>0$ nên $\\sqrt{x^2}=x$. Phân thức còn $\\dfrac{1}{\\sqrt{1+1/x}+1}$.",
        "Divide by $x$. Here $x>0$ so $\\sqrt{x^2}=x$. The quotient is $\\dfrac{1}{\\sqrt{1+1/x}+1}$."],
      ["Mẫu tiến về $2\\ne0$, nên giới hạn là $1/2$. Tỉ số hai số tiến về 1 vẫn cho phép chúng cách nhau một khoảng khác 0.",
        "The denominator tends to $2\\ne0$, so the limit is $1/2$. A ratio tending to 1 still allows a nonzero gap."],
    ],
  },
  derivative: {
    ask: ["Từ điểm $P(0;-4)$ vẽ được mấy tiếp tuyến tới parabol $y=x^2$? Thử đoán trước khi tìm tiếp điểm.",
      "How many tangents to $y=x^2$ pass through $P(0,-4)$? Predict before locating the contact points."],
    steps: [
      ["Gọi tiếp điểm $M(a;a^2)$ với $a\\in\\mathbb R$. Độ dốc tại $M$ là $2a$, nên tiếp tuyến có dạng $y=2ax-a^2$.",
        "Let the contact point be $M(a,a^2)$ with $a\\in\\mathbb R$. The slope at $M$ is $2a$, giving $y=2ax-a^2$."],
      ["Đường thẳng đi qua $P$ nên $-4=-a^2$. Có hai nghiệm $a=2$ và $a=-2$.",
        "The line passes through $P$, so $-4=-a^2$. There are two solutions, $a=2$ and $a=-2$."],
      ["Hai đường là $y=4x-4$ và $y=-4x-4$. Thử giao với parabol cho $(x-2)^2=0$ hoặc $(x+2)^2=0$. Mỗi đường tiếp xúc đúng một điểm.",
        "The lines are $y=4x-4$ and $y=-4x-4$. Intersecting them with the parabola gives $(x-2)^2=0$ or $(x+2)^2=0$. Each touches once."],
    ],
  },
  survey: {
    ask: ["Ở mỗi góc tấm bìa 30 × 20 cm, cắt đi một hình vuông cạnh $x$ cm rồi gấp thành hộp không nắp. Phương trình $V'(x)=0$ có hai nghiệm. Vì sao chỉ một nghiệm dùng được?",
      "Cut a square of side $x$ cm from each corner of a 30 × 20 cm sheet and fold an open box. The equation $V'(x)=0$ has two roots. Why is only one usable?"],
    steps: [
      ["Đáy có kích thước $30-2x$ và $20-2x$, cao $x$. Cả ba phải dương nên $0<x<10$. Thể tích $V=x(30-2x)(20-2x)$.",
        "The base measures $30-2x$ by $20-2x$ and the height is $x$. All are positive, so $0<x<10$. Then $V=x(30-2x)(20-2x)$."],
      ["Giải $12x^2-200x+600=0$ được $x=(25\\pm5\\sqrt7)/3$. Nghiệm lớn xấp xỉ 12,74 cm, khiến chiều rộng đáy âm.",
        "Solving $12x^2-200x+600=0$ gives $x=(25\\pm5\\sqrt7)/3$. The larger root is about 12.74 cm and would make the base width negative."],
      ["Trong miền cho phép, $V'$ đổi từ dương sang âm qua nghiệm nhỏ. Vậy cắt $x\\approx3{,}92$ cm là tối ưu. Thay nghiệm chính xác được $V_{\\max}\\approx1056{,}3$ cm³.",
        "In the feasible interval $V'$ changes from positive to negative at the smaller root. The best cut is $x\\approx3.92$ cm. Using the exact root gives $V_{\\max}\\approx1056.3$ cm³."],
    ],
  },
  integral: {
    ask: ["Robot chạy trên đường thẳng với $v(t)=2t-4$ m/s trong 4 giây đầu. Nó trở về chỗ cũ. Đồng hồ đo quãng đường có chỉ 0 không?",
      "A robot moves along a line with $v(t)=2t-4$ m/s for the first four seconds. It ends where it started. Does its odometer read zero?"],
    steps: [
      ["Giải $v(t)=0$ được $t=2$. Trong hai giây đầu vận tốc âm, hai giây cuối vận tốc dương. Robot đổi chiều.",
        "Solving $v(t)=0$ gives $t=2$. Velocity is negative for the first two seconds and positive for the next two. The robot turns back."],
      ["Độ dời là $\\int_0^4(2t-4)\\,dt=[t^2-4t]_0^4=0$ m. Hai phần có dấu ngược nhau triệt tiêu.",
        "Displacement is $\\int_0^4(2t-4)\\,dt=[t^2-4t]_0^4=0$ m. The signed parts cancel."],
      ["Quãng đường là $\\int_0^2(4-2t)\\,dt+\\int_2^4(2t-4)\\,dt=4+4=8$ m. Đồng hồ cộng cả lượt đi và lượt về.",
        "Distance is $\\int_0^2(4-2t)\\,dt+\\int_2^4(2t-4)\\,dt=4+4=8$ m. The odometer counts both legs."],
    ],
  },
  vector: {
    ask: ["Sông rộng 120 m, dòng chảy dọc bờ 3 m/s. Thuyền đi 5 m/s so với nước. Lái thế nào để cập đúng điểm đối diện?",
      "A 120 m wide river flows at 3 m/s along its banks. Your boat travels at 5 m/s relative to water. How can you arrive directly opposite?"],
    steps: [
      ["Giả sử hai bờ song song và các vận tốc không đổi. Chọn $Ox$ xuôi dòng, $Oy$ hướng sang bờ bên kia. Nước có vectơ vận tốc $(3;0)$.",
        "Assume parallel banks and constant velocities. Take $Ox$ downstream and $Oy$ across. Water velocity is $(3,0)$."],
      ["Để triệt tiêu dòng chảy, thuyền phải hướng chếch ngược dòng với vectơ $(-3;b)$. Từ $9+b^2=25$ và $b>0$ suy ra $b=4$.",
        "To cancel the current, steer upstream with velocity $(-3,b)$. Since $9+b^2=25$ and $b>0$, we get $b=4$."],
      ["So với bờ, vận tốc là $(-3;4)+(3;0)=(0;4)$ m/s. Thời gian qua sông là $120/4=30$ giây.",
        "Ground velocity is $(-3,4)+(3,0)=(0,4)$ m/s. The crossing takes $120/4=30$ seconds."],
    ],
  },
  analytic: {
    ask: ["Bờ sông là trục $Ox$. Từ $A(1;3)$ ghé $P(x;0)$ rồi đến $B(7;5)$. Tìm $x$ để đường đi ngắn nhất, mỗi đơn vị là 1 km.",
      "The bank is the $x$-axis. Walk from $A(1,3)$ via $P(x,0)$ to $B(7,5)$. Find the best $x$ in kilometres."],
    steps: [
      ["Phản chiếu $B$ qua $Ox$ được $B'(7;-5)$. Với mọi $P$ trên bờ, $PB=PB'$, nên $AP+PB\\ge AB'$.",
        "Reflect $B$ in the axis to get $B'(7,-5)$. For any stop on the bank $PB=PB'$, so $AP+PB\\ge AB'$."],
      ["Dấu bằng xảy ra khi $P$ nằm trên đoạn $AB'$. Từ $A$ xuống bờ là 3 trong tổng độ giảm 8, nên đi được $3/8$ đoạn đó.",
        "Equality holds when $P$ is on segment $AB'$. The bank is 3 of the 8 units of vertical drop from $A$, hence $3/8$ along the segment."],
      ["Do đó $x=1+6\\cdot3/8=13/4$. Quãng đường ngắn nhất là $\\sqrt{6^2+8^2}=10$ km. Điểm tốt nhất lệch về phía nhà gần sông hơn.",
        "Thus $x=1+6\\cdot3/8=13/4$. The minimum is $\\sqrt{6^2+8^2}=10$ km. The stop lies closer to the foot of the nearer house."],
    ],
  },
  triangle: {
    ask: ["Kim tự tháp đáy vuông cạnh 6 m, đỉnh nằm trên đường vuông góc qua tâm đáy. Mỗi cạnh bên dài 5 m. Khối này có thể tích 60 m³ không?",
      "A square pyramid has base side 6 m. Its apex is directly above the centre. Each lateral edge is 5 m. Is its volume 60 m³?"],
    steps: [
      ["Gọi $S$ là đỉnh, $O$ là tâm đáy và $A$ là một đỉnh đáy. Nửa đường chéo $OA=3\\sqrt2$ m.",
        "Let $S$ be the apex, $O$ the base centre and $A$ a base vertex. Half the diagonal is $OA=3\\sqrt2$ m."],
      ["Tam giác $SOA$ vuông tại $O$. Chiều cao $SO=\\sqrt{5^2-(3\\sqrt2)^2}=\\sqrt7$ m. Cạnh bên 5 m là cạnh huyền.",
        "Triangle $SOA$ is right at $O$. The height is $SO=\\sqrt{5^2-(3\\sqrt2)^2}=\\sqrt7$ m. The 5 m edge is the hypotenuse."],
      ["$V=\\dfrac13\\cdot6^2\\cdot\\sqrt7=12\\sqrt7\\approx31{,}75$ m³. Con số 60 xuất hiện nếu dùng nhầm cạnh bên làm chiều cao.",
        "$V=\\dfrac13\\cdot6^2\\cdot\\sqrt7=12\\sqrt7\\approx31.75$ m³. Using the sloping edge as height would produce 60."],
    ],
  },
  combo: {
    ask: ["Có 5 ca sĩ, 3 nhạc công, mỗi người chỉ thuộc một nhóm. Lập ban biểu diễn 3 người, có ít nhất một nhạc công. Có bao nhiêu cách?",
      "Five singers and three instrumentalists form two disjoint groups. How many trios have at least one instrumentalist?"],
    steps: [
      ["Đổi vị trí ba người vẫn là cùng một nhóm. Chọn không lặp và không phân vai nên tổng số nhóm là $\\binom83=56$.",
        "Reordering the three people leaves the same trio. Without repetition or roles, there are $\\binom83=56$ trios."],
      ["Nhóm không đạt yêu cầu chỉ có ca sĩ. Có $\\binom53=10$ nhóm như vậy. Lấy phần bù còn $56-10=46$ nhóm.",
        "The excluded groups are all singers. There are $\\binom53=10$, leaving $56-10=46$ trios."],
      ["Kiểm bằng cách chia theo số nhạc công 1, 2, 3. Ba trường hợp rời nhau cho $3\\cdot10+3\\cdot5+1=46$.",
        "Check by counting trios with 1, 2 or 3 instrumentalists. The disjoint cases give $3\\cdot10+3\\cdot5+1=46$."],
    ],
  },
  probability: {
    ask: ["Máy A in 800 vé, lỗi 8 vé. Máy B in 200 vé, lỗi 10 vé. Lấy đều ngẫu nhiên một vé trong cả lô và thấy vé lỗi. Vé ấy có khả năng đến từ máy nào cao hơn?",
      "Printer A produces 800 tickets with 8 defects. B prints 200 with 10 defects. A uniformly sampled ticket is defective. Which printer is more likely to have made it?"],
    steps: [
      ["Gọi $D$ là biến cố vé lỗi. Trước khi xem vé, $P(B)=200/1000$. Khi đã biết $D$, không gian mẫu thu về $8+10=18$ vé lỗi.",
        "Let $D$ mean defective. Before inspection $P(B)=200/1000$. Given $D$, the sample space narrows to the $8+10=18$ faulty tickets."],
      ["Trong 18 vé ấy, 10 vé từ B. Vậy $P(B\\mid D)=10/18=5/9$, lớn hơn $P(A\\mid D)=4/9$.",
        "Of those 18, 10 came from B. Thus $P(B\\mid D)=10/18=5/9$, greater than $P(A\\mid D)=4/9$."],
      ["Kiểm bằng Bayes. $P(D\\mid B)=10/200$. Nhân với $P(B)$ rồi chia cho $P(D)=18/1000$ vẫn ra $5/9$. Tỉ lệ lỗi của B và tỉ lệ B trong số vé lỗi có hai mẫu số khác nhau.",
        "Check with Bayes. Multiply $P(D\\mid B)=10/200$ by $P(B)$ and divide by $P(D)=18/1000$ to recover $5/9$. Reversing the condition changes the denominator."],
    ],
  },
  "thong-ke": {
    ask: ["Hai đội thi ba lượt. Điểm của A là 6, 7, 8 và của B là 4, 7, 10. Cùng trung bình 7, đội nào ổn định hơn theo độ lệch chuẩn?",
      "Team A scores 6, 7, 8 and B scores 4, 7, 10. Both average 7. Which has the smaller standard deviation?"],
    steps: [
      ["Trừ trung bình 7. Đội A lệch $-1,0,1$ và đội B lệch $-3,0,3$. Cộng độ lệch đều ra 0 vì dấu âm và dương bù nhau.",
        "Subtract 7. Deviations are $-1,0,1$ for A and $-3,0,3$ for B. Both sums vanish because positive and negative deviations cancel."],
      ["Bình phương rồi chia tổng cho 3 theo quy ước mô tả ba lượt. $s_A^2=2/3$, còn $s_B^2=18/3=6$.",
        "Square, sum and divide by 3 to describe these rounds. We get $s_A^2=2/3$ and $s_B^2=18/3=6$."],
      ["Lấy căn được $s_B=3s_A$. Điểm của A ít phân tán hơn trong ba lượt này. Ba lượt chưa đủ để khẳng định ai sẽ thắng lượt sau.",
        "Taking roots gives $s_B=3s_A$. A is less spread out across these three rounds. This alone cannot predict the next winner."],
    ],
  },
};
