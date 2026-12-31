import type { Dive } from "../types.ts";

const R = String.raw;

export const chanceDives: readonly Dive[] = [
  {
    id: "combo",
    grade: 10,
    nickname: ["Đếm không cần liệt kê", "Counting without listing"],
    hook: [
      "Quy tắc nhân đếm hàng tỉ khả năng chỉ trong một dòng.",
      "The multiplication rule counts billions of possibilities in one line.",
    ],
    puzzle: {
      ask: [
        "Lớp có 30 bạn, chọn 2 bạn đi trực nhật (không phân vai). Có bao nhiêu cách chọn?",
        "A class of 30 picks 2 students for cleaning duty (no separate roles). In how many ways?",
      ],
      choices: [["60", "60"], ["435", "435"], ["870", "870"], ["900", "900"]],
      answer: 1,
      hint: ["Đếm cách chọn có thứ tự rồi chia cho số cách xếp 2 bạn.", "Count ordered picks, then divide by the ways to order two people."],
      why: [
        R`$\dfrac{30\cdot29}{2}=435=\dbinom{30}{2}$.`,
        R`$\dfrac{30\cdot29}{2}=435=\dbinom{30}{2}$.`,
      ],
    },
    idea: [
      [
        "Khi mỗi lựa chọn ở bước trước đều có cùng số cách đi tiếp, ta nhân số cách từng bước. Với các trường hợp rời nhau, ta cộng.",
        "Multiply when each earlier choice has the same number of continuations. Add counts for disjoint cases.",
      ],
      [
        R`Chọn $k$ trong $n$ phần tử phân biệt, không lặp. Có thứ tự là chỉnh hợp $A_n^k$; không thứ tự là tổ hợp $C_n^k=\dfrac{A_n^k}{k!}$.`,
        R`Pick $k$ distinct items from $n$ without replacement. When order matters it is an arrangement $A_n^k$; when it does not, a combination $C_n^k=\dfrac{A_n^k}{k!}$.`,
      ],
    ],
    facts: [
      [
        [R`$A_n^k=\dfrac{n!}{(n-k)!}$, $C_n^k=\dfrac{n!}{k!\,(n-k)!}$.`, R`$A_n^k=\dfrac{n!}{(n-k)!}$, $C_n^k=\dfrac{n!}{k!\,(n-k)!}$.`],
        [R`Số nguyên $0\le k\le n$; quy ước $0!=1$.`, R`Integers with $0\le k\le n$; by convention $0!=1$.`],
      ],
      [
        [R`Nhị thức: $(a+b)^n=\displaystyle\sum_{k=0}^{n}C_n^k\,a^{n-k}b^k$.`, R`Binomial: $(a+b)^n=\displaystyle\sum_{k=0}^{n}C_n^k\,a^{n-k}b^k$.`],
        [R`$n$ nguyên không âm (chương trình phổ thông dùng $n$ nhỏ).`, R`$n$ a non-negative integer (school work uses small $n$).`],
      ],
      [
        [R`$|A\cup B|=|A|+|B|-|A\cap B|$.`, R`$|A\cup B|=|A|+|B|-|A\cap B|$.`],
        [R`Chỉ cộng thẳng khi $A$ và $B$ không giao nhau.`, R`Plain addition only when $A$ and $B$ do not overlap.`],
      ],
    ],
    traps: [
      [
        [R`“Ít nhất một nữ” = chọn một nữ rồi chọn thêm tùy ý.`, R`“At least one girl” = pick one girl, then anyone else.`],
        [R`Cách đó đếm trùng. Lấy tổng số cách trừ số cách không có nữ.`, R`That counts some groups twice. Subtract the groups with no girl from the total.`],
      ],
      [
        [R`Lẫn chỉnh hợp với tổ hợp.`, R`Mix up arrangements and combinations.`],
        [R`Đổi chỗ hai người mà ra kết quả khác thì có thứ tự.`, R`If swapping two people gives a different outcome, order matters.`],
      ],
      [
        [R`Số có 3 chữ số khác nhau lấy từ $\{0,1,2,3,4\}$: $5\cdot4\cdot3$.`, R`3-digit numbers with distinct digits from $\{0,1,2,3,4\}$: $5\cdot4\cdot3$.`],
        [R`Chữ số đầu không được là 0: $4\cdot4\cdot3=48$.`, R`The first digit cannot be 0: $4\cdot4\cdot3=48$.`],
      ],
    ],
    moves: [
      [
        [R`Đề có chữ “ít nhất một”.`, R`The question says “at least one”.`],
        [R`Đếm phần bù.`, R`Count the complement.`],
      ],
      [
        [R`Một số người phải đứng cạnh nhau.`, R`Some people must stand together.`],
        [R`Gộp họ thành một khối, rồi nhân số cách xếp bên trong khối.`, R`Glue them into one block, then multiply by the orders inside it.`],
      ],
      [
        [R`Một số người không được đứng cạnh nhau.`, R`Some people must not be adjacent.`],
        [R`Xếp nhóm còn lại trước, rồi chèn vào các khe.`, R`Seat the others first, then slot them into the gaps.`],
      ],
    ],
    life: [
      "Xếp đội, phân vai hoặc lập lịch đấu vòng tròn một lượt. $n$ đội có $C_n^2$ trận.",
      "Form teams, assign roles or plan a round robin. $n$ teams play $C_n^2$ matches.",
    ],
    ml: [
      R`$n$ đặc trưng có $2^n$ cách chọn tập con, quá nhiều để thử hết khi $n$ lớn, nên học máy phải chọn lọc thông minh.`,
      R`$n$ features give $2^n$ subsets, too many to try when $n$ is large, so machine learning has to select cleverly.`,
    ],
    needs: [],
  },
  {
    id: "probability",
    grade: 12,
    nickname: ["Đo sự may rủi", "Measuring chance"],
    hook: [
      "Đo sự không chắc chắn, và cập nhật niềm tin khi có thêm thông tin.",
      "Measure uncertainty, and update what you believe when new information arrives.",
    ],
    puzzle: {
      ask: [
        "Gieo độc lập hai xúc xắc cân đối, mỗi viên có sáu mặt đánh số từ 1 đến 6. Biết rằng có ít nhất một mặt 6. Xác suất tổng bằng 12 là?",
        "Two fair six-sided dice are rolled independently. Given that at least one shows 6, what is the probability the total is 12?",
      ],
      choices: [["1/6", "1/6"], ["1/11", "1/11"], ["1/36", "1/36"], ["2/11", "2/11"]],
      answer: 1,
      hint: ["Đếm lại các kết quả còn lại sau khi đã biết điều kiện.", "Count which outcomes remain once the condition is known."],
      why: [
        "Từ 36 cặp đồng khả năng, giữ hàng 6 và cột 6. Cặp (6, 6) nằm trên cả hai nên còn 6 + 6 − 1 = 11 cặp. Chỉ (6, 6) có tổng 12, vậy xác suất là 1/11.",
        "Of 36 equally likely pairs keep row 6 and column 6. They overlap at (6, 6), leaving 6 + 6 − 1 = 11 pairs. Only (6, 6) totals 12, giving probability 1/11.",
      ],
    },
    idea: [
      [
        "Khi các kết quả đồng khả năng: xác suất bằng số kết quả thuận lợi chia tổng số kết quả.",
        "When outcomes are equally likely, probability is the favourable count over the total count.",
      ],
      [
        R`Có điều kiện: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$, tức thu không gian mẫu về $B$.`,
        R`Conditioning: $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$, which shrinks the sample space to $B$.`,
      ],
    ],
    facts: [
      [
        [R`$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$.`, R`$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$.`],
        [R`$P(B)>0$.`, R`$P(B)>0$.`],
      ],
      [
        [R`Toàn phần: $P(B)=\displaystyle\sum_iP(A_i)\,P(B\mid A_i)$.`, R`Total probability: $P(B)=\displaystyle\sum_iP(A_i)\,P(B\mid A_i)$.`],
        [R`Các $A_i$ đôi một xung khắc, hợp lại là cả không gian mẫu, $P(A_i)>0$.`, R`The $A_i$ are disjoint, cover the sample space, and $P(A_i)>0$.`],
      ],
      [
        [R`Độc lập: $P(A\cap B)=P(A)\,P(B)$.`, R`Independence: $P(A\cap B)=P(A)\,P(B)$.`],
        [R`Khác xung khắc: hai biến cố xung khắc có xác suất dương thì không độc lập.`, R`Not the same as disjoint: two disjoint events with positive probability are not independent.`],
      ],
    ],
    traps: [
      [
        [R`$P(A\mid B)=P(B\mid A)$.`, R`$P(A\mid B)=P(B\mid A)$.`],
        [R`“Dương tính khi có bệnh” khác hẳn “có bệnh khi dương tính”.`, R`“Positive given ill” is very different from “ill given positive”.`],
      ],
      [
        [R`Ra mặt ngửa 5 lần liền thì lần sau dễ ra sấp hơn.`, R`Five heads in a row make tails more likely next.`],
        [R`Với đồng xu cân đối, các lần tung độc lập: lần sau vẫn $\tfrac12$.`, R`With a fair coin the tosses are independent: still $\tfrac12$.`],
      ],
      [
        [R`Coi mọi tổng của hai xúc xắc là đồng khả năng.`, R`Treat every total of two dice as equally likely.`],
        [R`Tổng 7 có 6 cách, tổng 2 chỉ có 1 cách.`, R`A total of 7 has 6 ways; a total of 2 has only 1.`],
      ],
    ],
    moves: [
      [
        [R`Nhiều nguồn (máy A, máy B) rồi hỏi về sản phẩm lỗi.`, R`Several sources (machine A, machine B) and a faulty item.`],
        [R`Công thức toàn phần; hỏi ngược lại nguồn thì dùng Bayes.`, R`Total probability; to ask which source, use Bayes.`],
      ],
      [
        [R`Hai bước diễn ra nối tiếp.`, R`Two stages one after the other.`],
        [R`Vẽ sơ đồ cây: nhân dọc nhánh, cộng các nhánh thỏa đề.`, R`Draw a tree: multiply along branches, add the branches that count.`],
      ],
      [
        [R`Hỏi “ít nhất một lần”.`, R`The question says “at least once”.`],
        [R`Lấy $1-P(\text{không lần nào})$.`, R`Take $1-P(\text{never})$.`],
      ],
    ],
    life: [
      "Đọc kết quả xét nghiệm y khoa, dự báo “70% có mưa”, tính phí bảo hiểm.",
      "Reading a medical test result, a “70% chance of rain” forecast, pricing insurance.",
    ],
    ml: [
      "Bộ lọc thư rác Naive Bayes dùng đúng công thức Bayes; mô hình ngôn ngữ đoán từ tiếp theo bằng xác suất có điều kiện.",
      "A naive-Bayes spam filter is Bayes' rule; a language model predicts the next word with conditional probabilities.",
    ],
    needs: [["combo", ["Đếm kết quả thuận lợi cần tổ hợp.", "Counting favourable outcomes needs combinatorics."]]],
  },
  {
    id: "thong-ke",
    grade: 12,
    nickname: ["Kể chuyện bằng số", "Stories in numbers"],
    hook: [
      "Một con số trung bình có thể làm ta hiểu lầm: phải xem cả trung tâm lẫn độ phân tán.",
      "An average can mislead: look at the centre and the spread together.",
    ],
    puzzle: {
      ask: [
        "Năm người có lương (triệu đồng): 8, 9, 10, 11, 62. Con số nào tả “người ở giữa” tốt nhất?",
        "Five people earn (million dong): 8, 9, 10, 11, 62. Which number best describes the person in the middle?",
      ],
      choices: [
        ["Trung bình, bằng 20", "The mean, 20"],
        ["Trung vị, bằng 10", "The median, 10"],
        ["Mốt", "The mode"],
        ["Số lớn nhất, 62", "The maximum, 62"],
      ],
      answer: 1,
      hint: ["Xếp tăng dần rồi lấy số đứng giữa.", "Sort them and take the middle one."],
      why: [
        "Một người lương 62 kéo trung bình lên 20, cao hơn lương của 4 trong 5 người. Trung vị 10 không bị kéo theo.",
        "One salary of 62 drags the mean to 20, above four of the five people. The median of 10 is not dragged.",
      ],
    },
    idea: [
      [
        "Trung bình: nếu gom hết rồi chia đều, mỗi người được bao nhiêu. Để tìm trung vị, xếp dữ liệu tăng dần rồi lấy giá trị giữa hoặc trung bình hai giá trị giữa nếu có chẵn phần tử. Mốt: giá trị gặp nhiều nhất.",
        "Mean: the share each would get if everything were pooled and split evenly. The median is the middle of the sorted values, or the mean of the two middle ones for an even count. Mode: the value seen most often.",
      ],
      [
        "Phương sai là trung bình của bình phương độ lệch khỏi trung bình; độ lệch chuẩn là căn của nó, cùng đơn vị với dữ liệu, cho biết dữ liệu thường nằm cách trung bình cỡ bao nhiêu.",
        "Variance is the average squared distance from the mean; the standard deviation is its square root, in the data's own unit, saying roughly how far values usually sit from the mean.",
      ],
      [
        R`Tứ phân vị chia dữ liệu đã xếp thành bốn phần; khoảng tứ phân vị $Q_3-Q_1$ là bề rộng của nửa ở giữa.`,
        R`Quartiles cut the sorted data into four parts; the interquartile range $Q_3-Q_1$ is the width of the middle half.`,
      ],
    ],
    facts: [
      [
        [R`$\bar x=\dfrac{x_1+\dots+x_n}{n}$.`, R`$\bar x=\dfrac{x_1+\dots+x_n}{n}$.`],
        [R`Dữ liệu dạng số; nhạy với giá trị ngoại lai.`, R`Numeric data; sensitive to outliers.`],
      ],
      [
        [R`$s^2=\dfrac1n\displaystyle\sum_{i=1}^{n}(x_i-\bar x)^2$.`, R`$s^2=\dfrac1n\displaystyle\sum_{i=1}^{n}(x_i-\bar x)^2$.`],
        [R`Công thức mô tả mẫu trong SGK; suy diễn thống kê thường chia cho $n-1$.`, R`The descriptive formula in the textbook; statistical inference usually divides by $n-1$.`],
      ],
      [
        [R`Ước lượng trung bình và phương sai từ dữ liệu ghép nhóm bằng trung điểm từng nhóm, có tính tần số.`, R`For grouped means and variances, weight each class midpoint by its frequency.`],
        [R`Kết quả chỉ xấp xỉ, vì mất vị trí chính xác trong nhóm.`, R`The results are approximate: exact positions inside a class are lost.`],
      ],
    ],
    traps: [
      [
        [R`Hai lớp cùng điểm trung bình thì học như nhau.`, R`Two classes with the same mean learn alike.`],
        [R`Xem thêm độ lệch chuẩn: một lớp đồng đều, một lớp phân cực.`, R`Look at the standard deviation: one class may be even, the other split.`],
      ],
      [
        [R`Hai đại lượng tương quan mạnh thì cái này gây ra cái kia.`, R`A strong correlation means one causes the other.`],
        [R`Hệ số Pearson đo liên hệ tuyến tính khi cả hai độ lệch chuẩn đều dương; nhân quả cần thí nghiệm hoặc lập luận thêm.`, R`Pearson’s r measures linear association when both standard deviations are positive; causation needs experiments or further argument.`],
      ],
      [
        [R`Chỉ nhìn hệ số tương quan $r$, không vẽ đồ thị.`, R`Read the correlation $r$ and never plot.`],
        [R`Bộ Anscombe: bốn tập dữ liệu gần như cùng trung bình và $r\approx0{,}816$ mà hình hoàn toàn khác.`, R`Anscombe's quartet: four data sets with almost the same means and $r\approx0.816$, yet completely different shapes.`],
      ],
    ],
    moves: [
      [
        [R`Dữ liệu có vài giá trị cực lớn.`, R`A few extreme values.`],
        [R`Báo cáo trung vị và khoảng tứ phân vị.`, R`Report the median and interquartile range.`],
      ],
      [
        [R`So độ ổn định của hai dãy số cùng đơn vị, trung bình gần nhau.`, R`Compare steadiness of two sets with similar means and the same unit.`],
        [R`So độ lệch chuẩn: nhỏ hơn là đều hơn.`, R`Compare standard deviations: smaller means steadier.`],
      ],
      [
        [R`Mẫu số liệu ghép nhóm.`, R`A grouped sample.`],
        [R`Lập bảng tần số, giá trị đại diện, tần số tích lũy rồi mới tính.`, R`Build the table of frequencies, midpoints and cumulative frequencies, then compute.`],
      ],
    ],
    life: [
      "Đọc lương trung bình, điểm thi, giá nhà: luôn hỏi thêm trung vị và độ rộng.",
      "Average salary, exam results, house prices: ask for the median and the spread too.",
    ],
    ml: [
      "Chuẩn hóa dữ liệu (trừ trung bình, chia cho độ lệch chuẩn khác 0) thường giúp mô hình học ổn định hơn.",
      "Standardising data (subtract the mean, divide by the nonzero standard deviation) often makes training more stable.",
    ],
    needs: [],
  },
];
