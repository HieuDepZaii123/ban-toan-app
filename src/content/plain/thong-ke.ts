import type { Pair, PlainConcept } from "./types.ts";

const R = String.raw;
const o = (vi: string, en: string): Pair => ({ vi, en });

export const thongKePlain: PlainConcept[] = [
  {
    id: "do-phan-tan",
    name: o("Độ phân tán: số liệu tản ra cỡ nào", "Spread: how scattered the data is"),
    idea: o(
      R`Số trung bình cho biết chỗ giữa ở đâu, nhưng không cho biết số liệu đều hay lệch. Khoảng biến thiên $R$ bằng giá trị lớn nhất trừ nhỏ nhất, đo toàn bộ độ trải. Khoảng tứ phân vị $\Delta_Q=Q_3-Q_1$ đo độ trải của nửa số liệu nằm giữa, nên không bị một giá trị bất thường kéo đi.`,
      R`The mean tells you where the middle is, but not whether the data is tight or scattered. The range $R$, largest minus smallest, measures the full spread. The interquartile range $\Delta_Q=Q_3-Q_1$ measures the spread of the middle half, so one odd value cannot drag it around.`,
    ),
    life: o(
      R`Hai quán cơm đều có thời gian chờ trung bình $10$ phút. Quán A lúc nào cũng từ $9$ đến $11$ phút, quán B có hôm $2$ phút có hôm $25$ phút. Nếu bạn chỉ có $15$ phút nghỉ trưa thì chọn quán A chắc hơn: độ phân tán nhỏ nghĩa là dễ đoán trước.`,
      R`Two lunch places both have an average wait of $10$ minutes. Place A is always $9$ to $11$ minutes; place B is sometimes $2$ and sometimes $25$. With only a $15$ minute break, A is the safer pick: a small spread means predictable.`,
    ),
    use: [
      o("Sắp xếp số liệu theo thứ tự tăng dần.", "Sort the data in increasing order."),
      o(R`Khoảng biến thiên: $R$ bằng giá trị lớn nhất trừ giá trị nhỏ nhất.`, R`Range: $R$ is the largest value minus the smallest.`),
      o(R`$Q_2$ là trung vị. $Q_1$ là trung vị của nửa dưới, $Q_3$ là trung vị của nửa trên (khi số giá trị lẻ thì không tính $Q_2$ vào hai nửa). Lấy $\Delta_Q=Q_3-Q_1$.`, R`$Q_2$ is the median. $Q_1$ is the median of the lower half and $Q_3$ of the upper half (with an odd count, leave $Q_2$ out of both halves). Then $\Delta_Q=Q_3-Q_1$.`),
    ],
    worked: {
      ask: o(
        R`Tám lần chờ ở quán B (phút), đã sắp xếp: $2, 5, 7, 9, 10, 11, 11, 25$. Tìm khoảng biến thiên và khoảng tứ phân vị.`,
        R`Eight waits at place B (minutes), sorted: $2, 5, 7, 9, 10, 11, 11, 25$. Find the range and the interquartile range.`,
      ),
      steps: [
        o(R`$R=25-2=23$ phút.`, R`$R=25-2=23$ minutes.`),
        o(R`Nửa dưới $2, 5, 7, 9$ cho $Q_1=\dfrac{5+7}{2}=6$. Nửa trên $10, 11, 11, 25$ cho $Q_3=\dfrac{11+11}{2}=11$.`, R`The lower half $2, 5, 7, 9$ gives $Q_1=\dfrac{5+7}{2}=6$. The upper half $10, 11, 11, 25$ gives $Q_3=\dfrac{11+11}{2}=11$.`),
        o(R`$\Delta_Q=11-6=5$ phút.`, R`$\Delta_Q=11-6=5$ minutes.`),
      ],
      answer: o("Khoảng biến thiên 23 phút, khoảng tứ phân vị 5 phút.", "Range 23 minutes, interquartile range 5 minutes."),
    },
    trap: o(
      R`Quên sắp xếp trước khi tìm trung vị và tứ phân vị là lỗi hay gặp nhất. Ngoài ra, $R$ rất nhạy với giá trị bất thường: bỏ lần chờ $25$ phút thì $R$ giảm từ $23$ xuống $9$, còn $\Delta_Q$ chỉ đổi từ $5$ thành $6$.`,
      R`Forgetting to sort before finding the median and quartiles is the most common slip. Also, $R$ is very sensitive to one odd value: drop the $25$ minute wait and $R$ falls from $23$ to $9$, while $\Delta_Q$ only moves from $5$ to $6$.`,
    ),
    check: {
      ask: o(
        R`Mẫu $3, 4, 4, 5, 5, 6, 6, 7, 30$ có một giá trị bất thường là $30$. Nếu thay $30$ bằng $8$ thì số đo nào không đổi?`,
        R`The data $3, 4, 4, 5, 5, 6, 6, 7, 30$ has one odd value, $30$. If $30$ is replaced by $8$, which measure stays the same?`,
      ),
      options: [o("Khoảng tứ phân vị", "The interquartile range"), o("Khoảng biến thiên", "The range"), o("Số trung bình", "The mean")],
      answer: 0,
      why: o(
        R`Cả hai trường hợp đều có $Q_1=4$ và $Q_3=6{,}5$, nên $\Delta_Q=2{,}5$ không đổi. Khoảng biến thiên giảm từ $27$ xuống $5$, còn số trung bình giảm từ khoảng $7{,}78$ xuống khoảng $5{,}33$.`,
        R`Both versions have $Q_1=4$ and $Q_3=6.5$, so $\Delta_Q=2.5$ stays put. The range drops from $27$ to $5$, and the mean from about $7.78$ to about $5.33$.`,
      ),
    },
    checks: [
      { expr: "(2 + 5 + 7 + 9 + 10 + 11 + 11 + 25)/Integer(8)", expect: "10" },
      { expr: "25 - 2", expect: "23" },
      { expr: "Rational(11 + 11, 2) - Rational(5 + 7, 2)", expect: "5" },
      { expr: "11 - 2", expect: "9" },
      { expr: "11 - 5", expect: "6" },
      { expr: "Rational(6 + 7, 2) - Rational(4 + 4, 2)", expect: "Rational(5, 2)" },
      { expr: "30 - 3", expect: "27" },
      { expr: "8 - 3", expect: "5" },
      { expr: "floor(100*Rational(3 + 4 + 4 + 5 + 5 + 6 + 6 + 7 + 30, 9) + Rational(1, 2))", expect: "778" },
      { expr: "floor(100*Rational(3 + 4 + 4 + 5 + 5 + 6 + 6 + 7 + 8, 9) + Rational(1, 2))", expect: "533" },
    ],
  },
  {
    id: "do-lech-chuan",
    name: o("Độ lệch chuẩn: trung bình mỗi giá trị lệch bao xa", "Standard deviation: how far a typical value strays"),
    idea: o(
      R`Lấy từng giá trị trừ số trung bình để biết nó lệch bao nhiêu, bình phương để bỏ dấu âm, rồi lấy trung bình các bình phương: đó là phương sai $s^2$. Độ lệch chuẩn $s=\sqrt{s^2}$ đưa về cùng đơn vị với số liệu và đọc là: mỗi giá trị thường lệch khỏi trung bình khoảng $s$.`,
      R`Subtract the mean from each value to see how far it strays, square to remove the signs, and average the squares: that is the variance $s^2$. The standard deviation $s=\sqrt{s^2}$ brings it back to the data's own unit and reads as: a typical value is about $s$ away from the mean.`,
    ),
    life: o(
      R`An và Bình cùng có điểm trung bình $7$ qua bốn lần thi thử. An được $7, 7, 7, 7$, Bình được $5, 9, 6, 8$. Độ lệch chuẩn của An bằng $0$, của Bình khoảng $1{,}58$: phong độ của An ổn định, của Bình lên xuống nhiều. Cùng điểm trung bình nhưng không giống nhau.`,
      R`An and Binh both average $7$ over four mock exams. An scored $7, 7, 7, 7$; Binh scored $5, 9, 6, 8$. An's standard deviation is $0$ and Binh's is about $1.58$: An is steady, Binh swings a lot. The same average, but not the same story.`,
    ),
    use: [
      o(R`Tính số trung bình $\bar{x}$.`, R`Work out the mean $\bar{x}$.`),
      o(R`Tính bình phương độ lệch $(x_i-\bar{x})^2$ cho từng giá trị. Với mẫu ghép nhóm, dùng giá trị đại diện là điểm giữa mỗi nhóm và nhân với tần số.`, R`Work out the squared deviation $(x_i-\bar{x})^2$ for each value. For grouped data, use each group's midpoint and multiply by its frequency.`),
      o(R`Phương sai là trung bình các bình phương đó (sách giáo khoa phổ thông chia cho số giá trị $n$), độ lệch chuẩn là căn bậc hai của phương sai.`, R`The variance is the average of those squares (the Vietnamese school textbook divides by the count $n$), and the standard deviation is its square root.`),
    ],
    worked: {
      ask: o(R`Tính độ lệch chuẩn của bốn điểm thi thử của Bình: $5, 9, 6, 8$.`, R`Find the standard deviation of Binh's four scores: $5, 9, 6, 8$.`),
      steps: [
        o(R`Trung bình $\bar{x}=\dfrac{5+9+6+8}{4}=7$.`, R`Mean $\bar{x}=\dfrac{5+9+6+8}{4}=7$.`),
        o(R`Độ lệch là $-2, 2, -1, 1$, bình phương lên được $4, 4, 1, 1$.`, R`The deviations are $-2, 2, -1, 1$, and their squares $4, 4, 1, 1$.`),
        o(R`$s^2=\dfrac{4+4+1+1}{4}=2{,}5$ và $s=\sqrt{2{,}5}\approx 1{,}58$.`, R`$s^2=\dfrac{4+4+1+1}{4}=2.5$ and $s=\sqrt{2.5}\approx 1.58$.`),
      ],
      answer: o(R`Khoảng $1{,}58$ điểm.`, R`About $1.58$ points.`),
    },
    trap: o(
      R`Dừng ở phương sai rồi nói «lệch $2{,}5$ điểm». Phương sai có đơn vị là điểm bình phương, phải lấy căn mới ra độ lệch theo điểm. Một lỗi khác là cộng độ lệch mà không bình phương: tổng các $x_i-\bar{x}$ luôn bằng $0$, như $-2+2-1+1=0$.`,
      R`Stopping at the variance and saying «off by $2.5$ points». The variance is in squared points; take the square root to get a spread in points. Another slip is adding the deviations without squaring: the $x_i-\bar{x}$ always sum to $0$, as in $-2+2-1+1=0$.`,
    ),
    check: {
      ask: o(R`Độ lệch chuẩn của mẫu $2, 4, 6$ là bao nhiêu?`, R`What is the standard deviation of the data $2, 4, 6$?`),
      options: [o(R`$\sqrt{\dfrac{8}{3}}$`, R`$\sqrt{\dfrac{8}{3}}$`), o(R`$\dfrac{8}{3}$`, R`$\dfrac{8}{3}$`), o(R`$0$`, R`$0$`)],
      answer: 0,
      why: o(
        R`Trung bình là $4$, bình phương độ lệch là $4, 0, 4$, phương sai $\dfrac{8}{3}$, nên độ lệch chuẩn là $\sqrt{\dfrac{8}{3}}\approx 1{,}63$. Số $\dfrac{8}{3}$ là phương sai chưa lấy căn, còn $0$ là tổng độ lệch chưa bình phương.`,
        R`The mean is $4$, the squared deviations are $4, 0, 4$ and the variance is $\dfrac{8}{3}$, so the standard deviation is $\sqrt{\dfrac{8}{3}}\approx 1.63$. The $\dfrac{8}{3}$ is the variance before the root, and $0$ is the sum of unsquared deviations.`,
      ),
    },
    checks: [
      { expr: "Rational(5 + 9 + 6 + 8, 4)", expect: "7" },
      { expr: "Rational((5 - 7)**2 + (9 - 7)**2 + (6 - 7)**2 + (8 - 7)**2, 4)", expect: "Rational(5, 2)" },
      { expr: "floor(100*sqrt(Rational(5, 2)) + Rational(1, 2))", expect: "158" },
      { expr: "(5 - 7) + (9 - 7) + (6 - 7) + (8 - 7)", expect: "0" },
      { expr: "Rational((2 - 4)**2 + 0 + (6 - 4)**2, 3)", expect: "Rational(8, 3)" },
      { expr: "floor(100*sqrt(Rational(8, 3)) + Rational(1, 2))", expect: "163" },
    ],
  },
];
