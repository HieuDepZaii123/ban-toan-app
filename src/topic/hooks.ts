/**
 * Câu hỏi mở đầu: mỗi chủ đề mở bằng một câu đoán nhanh lấy từ đời thường,
 * để người học tự đặt cược trước khi đọc lý thuyết. Đoán sai cũng có ích:
 * nó cho người học biết mình đang chờ điều gì trong bài.
 * Mọi đáp số có phép kiểm sympy trong scripts/hooks.test.ts.
 */
import type { CardId } from "../content/cards.ts";

export type Pair = { vi: string; en: string };

export type Hook = {
  ask: Pair;
  options: [Pair, Pair, Pair];
  /** Vị trí đáp án đúng trong options. */
  answer: 0 | 1 | 2;
  why: Pair;
  /** Phần nào của bài sẽ giải thích điều vừa đoán. */
  lead: Pair;
  checks: { expr: string; expect: string }[];
};

const o = (vi: string, en: string = vi): Pair => ({ vi, en });

export const hooks: Record<CardId, Hook> = {
  quadratic: {
    ask: o("Ném quả bóng thẳng lên, độ cao sau $t$ giây là $h = -5t^2 + 20t$ mét. Bóng lên cao nhất vào lúc nào?", "You throw a ball straight up and its height after $t$ seconds is $h = -5t^2 + 20t$ metres. When is it highest?"),
    options: [o("Sau 1 giây", "After 1 second"), o("Sau 2 giây", "After 2 seconds"), o("Sau 4 giây", "After 4 seconds")],
    answer: 1,
    why: o("Bóng chạm đất lúc 0 giây và 4 giây, nên đỉnh nằm đúng giữa: $t = -\\frac{b}{2a} = 2$ giây, khi đó bóng cao 20 m.", "The ball is on the ground at 0 s and 4 s, so the top sits exactly halfway: $t = -\\frac{b}{2a} = 2$ s, where it is 20 m high."),
    lead: o("Bài này chỉ cách tìm đỉnh của mọi parabol.", "This lesson shows how to find the top of any parabola."),
    checks: [{ expr: "-20/(2*(-5))", expect: "2" }, { expr: "-5*2**2 + 20*2", expect: "20" }],
  },
  ineq: {
    ask: o("Bạn có 100 nghìn đồng, mỗi cốc trà sữa giá 30 nghìn. Bạn mua được nhiều nhất mấy cốc?", "You have 100 thousand dong and each bubble tea costs 30 thousand. How many cups can you buy at most?"),
    options: [o("3 cốc", "3 cups"), o("3,33 cốc", "3.33 cups"), o("4 cốc", "4 cups")],
    answer: 0,
    why: o("Bất phương trình $30x \\le 100$ cho $x \\le \\frac{10}{3}$, nhưng số cốc phải là số nguyên, nên nhiều nhất là 3 cốc.", "The inequality $30x \\le 100$ gives $x \\le \\frac{10}{3}$, but cups come in whole numbers, so the most is 3."),
    lead: o("Bài này dạy giải bất phương trình rồi đọc nghiệm theo điều kiện thật của bài toán.", "This lesson solves inequalities and then reads the answer against the real conditions."),
    checks: [{ expr: "floor(Rational(100, 30))", expect: "3" }],
  },
  exp: {
    ask: o("Gửi tiết kiệm lãi 8% mỗi năm, lãi nhập vào gốc. Khoảng bao lâu thì số tiền gấp đôi?", "You save at 8% a year with interest added to the balance. Roughly how long until the money doubles?"),
    options: [o("Khoảng 5 năm", "About 5 years"), o("Khoảng 9 năm", "About 9 years"), o("Khoảng 12,5 năm", "About 12.5 years")],
    answer: 1,
    why: o("Lãi mỗi năm tính trên số tiền đã lớn thêm, nên cần giải $1{,}08^n = 2$, tức $n = \\log_{1{,}08} 2 \\approx 9$ năm. Chia đều 100% cho 8% mỗi năm ra 12,5 năm là bỏ qua lãi của lãi.", "Each year's interest is paid on a bigger balance, so you solve $1.08^n = 2$, giving $n = \\log_{1.08} 2 \\approx 9$ years. Dividing 100% by 8% a year gives 12.5 years only if interest never earns interest."),
    lead: o("Bài này dùng logarit để giải những phương trình có ẩn ở số mũ.", "This lesson uses logarithms to solve equations with the unknown in the exponent."),
    checks: [{ expr: "floor(log(2)/log(Rational(108, 100)))", expect: "9" }],
  },
  sequence: {
    ask: o("Gấp đôi một tờ giấy dày 0,1 mm liên tiếp 10 lần. Xấp giấy dày khoảng bao nhiêu?", "Fold a 0.1 mm sheet of paper in half 10 times in a row. Roughly how thick is the stack?"),
    options: [o("Khoảng 1 mm", "About 1 mm"), o("Khoảng 2 cm", "About 2 cm"), o("Khoảng 10 cm", "About 10 cm")],
    answer: 2,
    why: o("Mỗi lần gấp, độ dày nhân 2, nên sau 10 lần là $0{,}1 \\cdot 2^{10} = 102{,}4$ mm. Cộng thêm đều mỗi lần mới ra 1 mm, còn nhân lên thì lớn rất nhanh.", "Each fold multiplies the thickness by 2, so after 10 folds it is $0.1 \\cdot 2^{10} = 102.4$ mm. Adding the same amount each time would give 1 mm; multiplying grows much faster."),
    lead: o("Bài này phân biệt cấp số cộng với cấp số nhân.", "This lesson tells arithmetic and geometric sequences apart."),
    checks: [{ expr: "Rational(1, 10)*2**10", expect: "Rational(512, 5)" }],
  },
  trig: {
    ask: o("Thang dài 5 m tựa vào tường, chân thang cách tường 2,5 m. Thang nghiêng với mặt đất một góc bao nhiêu?", "A 5 m ladder leans on a wall with its foot 2.5 m from the wall. What angle does it make with the ground?"),
    options: [o("$30^\\circ$"), o("$45^\\circ$"), o("$60^\\circ$")],
    answer: 2,
    why: o("Cạnh kề chia cạnh huyền là $\\cos\\alpha = \\frac{2{,}5}{5} = \\frac{1}{2}$, nên $\\alpha = 60^\\circ$.", "Adjacent over hypotenuse gives $\\cos\\alpha = \\frac{2.5}{5} = \\frac{1}{2}$, so $\\alpha = 60^\\circ$."),
    lead: o("Bài này dùng sin, cos để tìm góc từ độ dài và ngược lại.", "This lesson uses sine and cosine to get angles from lengths and back."),
    checks: [{ expr: "acos(Rational(1, 2))*180/pi", expect: "60" }],
  },
  limit: {
    ask: o("Cộng mãi $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots$ không bao giờ dừng. Tổng tiến tới đâu?", "Keep adding $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots$ forever. What does the sum approach?"),
    options: [o("Lớn mãi không giới hạn", "It grows without bound"), o("Tiến tới 1", "It approaches 1"), o("Tiến tới 2", "It approaches 2")],
    answer: 1,
    why: o("Sau $n$ số hạng, tổng là $1 - \\frac{1}{2^n}$: luôn thiếu 1 đúng một mẩu nhỏ dần về 0. Cộng vô hạn số dương vẫn có thể ra một số hữu hạn.", "After $n$ terms the sum is $1 - \\frac{1}{2^n}$, always short of 1 by a piece that shrinks to 0. Adding infinitely many positive numbers can still give a finite total."),
    lead: o("Bài này nói rõ \"tiến tới\" nghĩa là gì.", "This lesson makes \"approaches\" precise."),
    checks: [{ expr: "limit(1 - Rational(1, 2)**n, n, oo)", expect: "1" }],
  },
  derivative: {
    ask: o("Sau $t$ giây xe đi được $s = t^2$ mét. Đúng lúc $t = 3$ giây, xe chạy nhanh bao nhiêu?", "After $t$ seconds a car has gone $s = t^2$ metres. At exactly $t = 3$ seconds, how fast is it going?"),
    options: [o("3 m/s"), o("6 m/s"), o("9 m/s")],
    answer: 1,
    why: o("9 m chia 3 s là vận tốc trung bình. Vận tốc đúng lúc đó là đạo hàm $s'(t) = 2t$, nên $s'(3) = 6$ m/s.", "9 m over 3 s is the average speed. The speed at that instant is the derivative $s'(t) = 2t$, so $s'(3) = 6$ m/s."),
    lead: o("Bài này cho biết đạo hàm đo tốc độ thay đổi tức thời.", "This lesson shows how the derivative measures change at an instant."),
    checks: [{ expr: "diff(t**2, t).subs(t, 3)", expect: "6" }],
  },
  survey: {
    ask: o("Đồ thị $y = x^3 - 3x$ đổi chiều (đang lên thành xuống hoặc ngược lại) ở mấy chỗ?", "How many times does the graph of $y = x^3 - 3x$ turn around (rising to falling or the other way)?"),
    options: [o("Không chỗ nào", "Never"), o("Một chỗ", "Once"), o("Hai chỗ", "Twice")],
    answer: 2,
    why: o("Đồ thị đổi chiều ở nơi $y' = 3x^2 - 3$ đổi dấu, tức tại $x = -1$ và $x = 1$: một cực đại và một cực tiểu.", "The graph turns where $y' = 3x^2 - 3$ changes sign, at $x = -1$ and $x = 1$: one peak and one dip."),
    lead: o("Bài này dùng bảng biến thiên để vẽ đồ thị mà không cần chấm từng điểm.", "This lesson uses the sign table to sketch graphs without plotting point by point."),
    checks: [{ expr: "solve(3*x**2 - 3, x)", expect: "[-1, 1]" }],
  },
  integral: {
    ask: o("Một vòi nước chảy mạnh dần, sau $t$ phút chảy với tốc độ $2t$ lít mỗi phút. Trong 3 phút đầu vòi chảy được bao nhiêu lít?", "A tap opens gradually and after $t$ minutes it flows at $2t$ litres per minute. How much water comes out in the first 3 minutes?"),
    options: [o("6 lít", "6 litres"), o("9 lít", "9 litres"), o("18 lít", "18 litres")],
    answer: 1,
    why: o("Lượng nước là diện tích dưới đường tốc độ: $\\int_0^3 2t\\,dt = 9$ lít. Lấy tốc độ cuối 6 nhân 3 phút ra 18 là coi như vòi mở hết cỡ từ đầu.", "The water is the area under the rate line: $\\int_0^3 2t\\,dt = 9$ litres. Taking the final rate 6 times 3 minutes gives 18, as if the tap were fully open from the start."),
    lead: o("Bài này cho thấy tích phân cộng dồn những lượng thay đổi liên tục.", "This lesson shows integrals adding up amounts that change continuously."),
    checks: [{ expr: "integrate(2*t, (t, 0, 3))", expect: "9" }],
  },
  vector: {
    ask: o("Bạn bơi vuông góc với bờ sông với vận tốc 3 km/h, nước chảy 4 km/h. So với bờ, bạn thật sự đi nhanh bao nhiêu?", "You swim straight across a river at 3 km/h while the water flows at 4 km/h. How fast are you really moving relative to the bank?"),
    options: [o("1 km/h"), o("5 km/h"), o("7 km/h")],
    answer: 1,
    why: o("Hai vận tốc vuông góc cộng theo quy tắc hình bình hành, không cộng số: $\\sqrt{3^2 + 4^2} = 5$ km/h.", "Two perpendicular velocities add by the parallelogram rule, not as plain numbers: $\\sqrt{3^2 + 4^2} = 5$ km/h."),
    lead: o("Bài này dạy cộng vectơ có cả độ lớn lẫn hướng.", "This lesson adds vectors that have both size and direction."),
    checks: [{ expr: "sqrt(3**2 + 4**2)", expect: "5" }],
  },
  analytic: {
    ask: o("Hai con đường thẳng $y = 2x + 1$ và $y = -x + 7$ gặp nhau tại điểm nào?", "Two straight roads $y = 2x + 1$ and $y = -x + 7$ meet at which point?"),
    options: [o("$(1;\\,3)$", "$(1,\\,3)$"), o("$(2;\\,5)$", "$(2,\\,5)$"), o("$(3;\\,4)$", "$(3,\\,4)$")],
    answer: 1,
    why: o("Giao điểm nằm trên cả hai đường nên $2x + 1 = -x + 7$, ra $x = 2$ và $y = 5$. Điểm $(3;\\,4)$ chỉ nằm trên đường thứ hai.", "The meeting point lies on both lines, so $2x + 1 = -x + 7$, giving $x = 2$ and $y = 5$. The point $(3,\\,4)$ is only on the second line."),
    lead: o("Bài này biến câu hỏi hình học thành phương trình.", "This lesson turns geometry questions into equations."),
    checks: [{ expr: "solve(Eq(2*x + 1, -x + 7), x)", expect: "[2]" }, { expr: "2*2 + 1", expect: "5" }],
  },
  triangle: {
    ask: o("Tam giác có hai cạnh 3 cm và 4 cm. Góc xen giữa hai cạnh bằng bao nhiêu thì diện tích lớn nhất?", "A triangle has sides 3 cm and 4 cm. Which angle between them gives the largest area?"),
    options: [o("$45^\\circ$"), o("$60^\\circ$"), o("$90^\\circ$")],
    answer: 2,
    why: o("Diện tích $S = \\frac{1}{2} \\cdot 3 \\cdot 4 \\cdot \\sin C$ lớn nhất khi $\\sin C = 1$, tức góc vuông, khi đó $S = 6$ cm².", "The area $S = \\frac{1}{2} \\cdot 3 \\cdot 4 \\cdot \\sin C$ is largest when $\\sin C = 1$, a right angle, giving $S = 6$ cm²."),
    lead: o("Bài này dùng các hệ thức lượng để tính tam giác từ cạnh và góc.", "This lesson uses the triangle laws to work out sides, angles and area."),
    checks: [{ expr: "Rational(1, 2)*3*4*sin(pi/2)", expect: "6" }],
  },
  combo: {
    ask: o("Năm bạn gặp nhau, mỗi cặp bắt tay đúng một lần. Có bao nhiêu cái bắt tay?", "Five friends meet and each pair shakes hands once. How many handshakes are there?"),
    options: [o("10"), o("20"), o("25")],
    answer: 0,
    why: o("Mỗi bạn bắt tay 4 người là $5 \\cdot 4 = 20$, nhưng mỗi cái bắt tay bị đếm hai lần, nên còn $C_5^2 = 10$.", "Each friend shakes 4 hands, giving $5 \\cdot 4 = 20$, but every handshake is counted twice, so it is $C_5^2 = 10$."),
    lead: o("Bài này phân biệt khi nào thứ tự có ý nghĩa và khi nào không.", "This lesson tells apart counting where order matters and where it does not."),
    checks: [{ expr: "binomial(5, 2)", expect: "10" }],
  },
  probability: {
    ask: o("Tung hai đồng xu. Xác suất được một mặt sấp và một mặt ngửa là bao nhiêu?", "Toss two coins. What is the chance of one heads and one tails?"),
    options: [o("$\\frac{1}{4}$"), o("$\\frac{1}{3}$"), o("$\\frac{1}{2}$")],
    answer: 2,
    why: o("Có 4 kết quả như nhau: SS, SN, NS, NN. Hai kết quả SN và NS đều cho một sấp một ngửa, nên xác suất là $\\frac{2}{4} = \\frac{1}{2}$. Đếm ba trường hợp \"hai sấp, hai ngửa, mỗi mặt một\" là quên rằng chúng không đều khả năng.", "There are 4 equally likely outcomes: HH, HT, TH, TT. Both HT and TH give one of each, so the chance is $\\frac{2}{4} = \\frac{1}{2}$. Counting three cases \"two heads, two tails, one each\" forgets they are not equally likely."),
    lead: o("Bài này dạy đếm không gian mẫu sao cho các kết quả đều khả năng.", "This lesson builds sample spaces whose outcomes are equally likely."),
    checks: [{ expr: "Rational(2, 4)", expect: "Rational(1, 2)" }],
  },
  "thong-ke": {
    ask: o("Thu nhập tháng của 5 người là 8, 9, 10, 11 và 62 triệu đồng. Con số nào cho biết \"một người bình thường\" kiếm bao nhiêu tốt hơn?", "Five people earn 8, 9, 10, 11 and 62 million dong a month. Which number better describes what \"a typical person\" earns?"),
    options: [o("Số trung bình, 20 triệu", "The mean, 20 million"), o("Trung vị, 10 triệu", "The median, 10 million"), o("Hai số như nhau", "Both are equally good")],
    answer: 1,
    why: o("Bốn trong năm người kiếm dưới 20 triệu, vì một người 62 triệu kéo số trung bình lên. Trung vị lấy người đứng giữa nên không bị một giá trị lớn kéo lệch.", "Four of the five earn under 20 million, because one person at 62 million pulls the mean up. The median takes the middle person, so one large value cannot drag it."),
    lead: o("Bài này cho biết khi nào dùng trung bình, khi nào dùng trung vị.", "This lesson shows when to use the mean and when to use the median."),
    checks: [{ expr: "(8 + 9 + 10 + 11 + 62)/5", expect: "20" }],
  },
  "linear-algebra": {
    ask: o("Quay một điểm quanh gốc tọa độ $90^\\circ$, làm liên tiếp 4 lần. Điểm đó ở đâu?", "Rotate a point $90^\\circ$ about the origin, four times in a row. Where does it end up?"),
    options: [o("Về đúng chỗ cũ", "Back where it started"), o("Xa gốc gấp 4 lần", "Four times as far from the origin"), o("Đối xứng với chỗ cũ qua gốc", "Opposite its start through the origin")],
    answer: 0,
    why: o("Ma trận quay $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ có $R^4 = I$: bốn lần quay $90^\\circ$ là một vòng $360^\\circ$, và phép quay không đổi khoảng cách tới gốc.", "The rotation matrix $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ has $R^4 = I$: four quarter turns make a full $360^\\circ$, and rotations keep the distance to the origin."),
    lead: o("Bài này coi ma trận là một phép biến đổi và nhân ma trận là làm liên tiếp.", "This lesson treats a matrix as a transformation and multiplication as doing one after another."),
    checks: [{ expr: "(Matrix([[0, -1], [1, 0]])**4 - eye(2)).norm()", expect: "0" }],
  },
  "calculus-advanced": {
    ask: o("Vùng nằm dưới đường $y = \\frac{1}{x^2}$, từ $x = 1$ kéo dài mãi về bên phải. Diện tích vùng đó là bao nhiêu?", "The region under $y = \\frac{1}{x^2}$ from $x = 1$ stretches forever to the right. What is its area?"),
    options: [o("Vô hạn, vì vùng dài vô tận", "Infinite, since it never ends"), o("Đúng bằng 1", "Exactly 1"), o("Đúng bằng 2", "Exactly 2")],
    answer: 1,
    why: o("Tích phân suy rộng $\\int_1^{\\infty} \\frac{dx}{x^2} = \\lim_{b \\to \\infty} \\left(1 - \\frac{1}{b}\\right) = 1$. Đường cong hạ xuống đủ nhanh nên vùng dài vô tận vẫn có diện tích hữu hạn.", "The improper integral $\\int_1^{\\infty} \\frac{dx}{x^2} = \\lim_{b \\to \\infty} \\left(1 - \\frac{1}{b}\\right) = 1$. The curve drops fast enough that an endless region still has finite area."),
    lead: o("Bài này dạy tính tích phân trên miền vô hạn và biết khi nào nó hội tụ.", "This lesson computes integrals over endless ranges and tells when they converge."),
    checks: [{ expr: "integrate(1/x**2, (x, 1, oo))", expect: "1" }],
  },
  "probability-advanced": {
    ask: o("Trong một phòng có 23 người, khả năng có ít nhất hai người trùng ngày sinh là khoảng bao nhiêu?", "In a room of 23 people, roughly how likely is it that at least two share a birthday?"),
    options: [o("Khoảng 6%", "About 6%"), o("Khoảng 25%", "About 25%"), o("Khoảng 50%", "About 50%")],
    answer: 2,
    why: o("Ta không so một người với 22 người, mà so mọi cặp: có $C_{23}^2 = 253$ cặp. Xác suất không ai trùng là $\\frac{365}{365} \\cdot \\frac{364}{365} \\cdots \\frac{343}{365} \\approx 0{,}49$, nên khả năng trùng là khoảng 50,7%.", "We are not comparing one person with 22 others but every pair: there are $C_{23}^2 = 253$ pairs. The chance nobody matches is $\\frac{365}{365} \\cdot \\frac{364}{365} \\cdots \\frac{343}{365} \\approx 0.49$, so a match has about a 50.7% chance."),
    lead: o("Bài này dạy dùng biến cố đối khi đếm trực tiếp quá rối.", "This lesson uses the complement when counting directly is messy."),
    checks: [{ expr: "floor(1000*(1 - Product((365 - k)/365, (k, 0, 22)).doit()))", expect: "507" }, { expr: "binomial(23, 2)", expect: "253" }],
  },
  distributions: {
    ask: o("Chiều cao học sinh có phân phối chuẩn. Khoảng bao nhiêu phần trăm học sinh có chiều cao cách trung bình không quá một độ lệch chuẩn?", "Student heights follow a normal distribution. Roughly what share are within one standard deviation of the mean?"),
    options: [o("Khoảng 50%", "About 50%"), o("Khoảng 68%", "About 68%"), o("Khoảng 95%", "About 95%")],
    answer: 1,
    why: o("Với phân phối chuẩn, $P(|X - \\mu| \\le \\sigma) \\approx 68{,}3\\%$. Con số 95% là cho hai độ lệch chuẩn.", "For a normal distribution, $P(|X - \\mu| \\le \\sigma) \\approx 68.3\\%$. The 95% figure is for two standard deviations."),
    lead: o("Bài này dạy đọc phân phối chuẩn và quy tắc 68, 95, 99,7.", "This lesson reads the normal distribution and the 68, 95, 99.7 rule."),
    checks: [{ expr: "floor(1000*erf(1/sqrt(2)))", expect: "682" }, { expr: "floor(100*erf(sqrt(2)))", expect: "95" }],
  },
};
