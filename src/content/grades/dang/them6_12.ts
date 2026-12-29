/**
 * Dạng bài bổ sung cho lớp 6–12 (trừ lớp 8 đã đủ 16 dạng), viết thật dễ hiểu: mỗi dạng có phần
 * "Hiểu thật dễ" và một câu chuyện hoặc mẩu lịch sử ngắn. Đáp số kiểm bằng sympy.
 */
import type { Bi, GradeDang } from "./types.ts";
import { b } from "./types.ts";

const R = String.raw;

export const them6to12: Record<number, GradeDang[]> = {
  6: [
    {
      name: b(R`Nhận biết số nguyên tố bằng sàng Eratosthenes`, R`Finding primes with the sieve of Eratosthenes`),
      easy: b(
        R`Số nguyên tố là số lớn hơn $1$ chỉ chia hết cho $1$ và chính nó, giống như viên gạch không thể tách nhỏ hơn. Muốn tìm hết số nguyên tố nhỏ, ta viết các số ra rồi gạch dần bội của $2$, của $3$, của $5$...; số nào còn sót lại là số nguyên tố.`,
        R`A prime is a number greater than $1$ whose only divisors are $1$ and itself, like a brick that cannot be split. To find the small primes, write the numbers down and cross out multiples of $2$, of $3$, of $5$ and so on; whatever survives is prime.`,
      ),
      story: b(
        R`Eratosthenes là nhà bác học Hi Lạp sống ở Alexandria vào thế kỉ thứ ba trước Công nguyên. Ông nghĩ ra cách "sàng" số nguyên tố này, và còn ước lượng được chu vi Trái Đất bằng cách so bóng nắng ở hai thành phố.`,
        R`Eratosthenes was a Greek scholar in Alexandria in the third century BC. He invented this way of "sieving" primes, and he also estimated the circumference of the Earth by comparing shadows in two cities.`,
      ),
      spot: b(R`Đề hỏi một số có phải số nguyên tố không, hoặc liệt kê các số nguyên tố nhỏ hơn một số cho trước.`, R`The problem asks whether a number is prime, or asks you to list the primes below a given number.`),
      method: [
        b(R`Viết các số từ $2$ đến số cần xét.`, R`Write the numbers from $2$ up to the limit.`),
        b(R`Khoanh $2$ rồi gạch mọi bội của $2$; khoanh số chưa gạch tiếp theo rồi gạch bội của nó; lặp lại.`, R`Circle $2$ and cross out the multiples of $2$; circle the next uncrossed number and cross out its multiples; repeat.`),
        b(R`Để kiểm tra một số $n$, chỉ cần thử chia cho các số nguyên tố có bình phương không vượt quá $n$.`, R`To test a single number $n$, try dividing only by primes whose square is at most $n$.`),
      ],
      example: {
        prompt: b(R`Có bao nhiêu số nguyên tố nhỏ hơn $30$?`, R`How many primes are there below $30$?`),
        steps: [
          b(R`Gạch bội của $2$, $3$ và $5$; vì $7\cdot 7=49>30$ nên dừng lại.`, R`Cross out the multiples of $2$, $3$ and $5$; since $7\cdot 7=49>30$ we can stop.`),
          b(R`Các số còn lại: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$.`, R`The numbers left are $2, 3, 5, 7, 11, 13, 17, 19, 23, 29$.`),
        ],
        ket: b(R`Có $10$ số nguyên tố nhỏ hơn $30$.`, R`There are $10$ primes below $30$.`),
        checks: [{ expr: "primepi(29)", expect: "10" }],
      },
      mistake: b(R`Coi $1$ là số nguyên tố, hoặc thấy số lẻ như $91$ liền cho là số nguyên tố mà không thử chia cho $7$.`, R`Treating $1$ as prime, or assuming an odd number like $91$ is prime without trying $7$.`),
      use: b(R`Mã hóa trên mạng dựa vào việc nhân hai số nguyên tố lớn thì dễ, còn tách ngược lại thì rất khó.`, R`Online encryption relies on the fact that multiplying two large primes is easy while splitting the product back is very hard.`),
      skill: b(R`Làm theo thuật toán từng bước, nhận ra bội số và kiểm tra chia hết.`, R`Following an algorithm step by step, spotting multiples and testing divisibility.`),
      drill: {
        prompt: b(R`Số $91$ có phải là số nguyên tố không?`, R`Is $91$ a prime number?`),
        answer: b(R`Không, vì $91=7\cdot 13$.`, R`No, because $91=7\cdot 13$.`),
        checks: [{ expr: "7*13", expect: "91" }],
      },
    },
    {
      name: b(R`Diện tích hình bình hành và hình thoi`, R`Area of a parallelogram and a rhombus`),
      easy: b(
        R`Cắt một hình tam giác ở đầu hình bình hành rồi ghép sang đầu kia, ta được một hình chữ nhật cùng đáy, cùng chiều cao. Vì vậy diện tích hình bình hành là đáy nhân chiều cao. Hình thoi thì bằng nửa tích hai đường chéo.`,
        R`Cut a triangle off one end of a parallelogram and slide it to the other end: you get a rectangle with the same base and height. So a parallelogram's area is base times height. A rhombus's area is half the product of its diagonals.`,
      ),
      story: b(
        R`Người Ai Cập cổ sống ven sông Nile. Mỗi năm nước lũ xóa mất bờ ruộng, nên người ta phải đo lại đất để chia cho từng nhà. Chữ "hình học" trong tiếng Hi Lạp là "geometria", nghĩa là "đo đất".`,
        R`The ancient Egyptians lived along the Nile. Each year the flood washed away field boundaries, so the land had to be measured again for every family. The Greek word "geometria" means "measuring the earth".`,
      ),
      spot: b(R`Đề cho đáy và chiều cao của hình bình hành, hoặc hai đường chéo của hình thoi, rồi hỏi diện tích.`, R`The problem gives the base and height of a parallelogram, or the two diagonals of a rhombus, and asks for the area.`),
      method: [
        b(R`Hình bình hành: $S=a\cdot h$, với $h$ là chiều cao ứng với đáy $a$.`, R`Parallelogram: $S=a\cdot h$, where $h$ is the height to base $a$.`),
        b(R`Hình thoi: $S=\frac{d_1\cdot d_2}{2}$ với $d_1, d_2$ là hai đường chéo.`, R`Rhombus: $S=\frac{d_1\cdot d_2}{2}$, where $d_1, d_2$ are the diagonals.`),
      ],
      example: {
        prompt: b(R`Hình bình hành có đáy $8$ cm, chiều cao $5$ cm. Hình thoi có hai đường chéo $6$ cm và $10$ cm. Tính diện tích mỗi hình.`, R`A parallelogram has base $8$ cm and height $5$ cm. A rhombus has diagonals $6$ cm and $10$ cm. Find each area.`),
        steps: [
          b(R`Hình bình hành: $S=8\cdot 5=40$ cm².`, R`Parallelogram: $S=8\cdot 5=40$ cm².`),
          b(R`Hình thoi: $S=\frac{6\cdot 10}{2}=30$ cm².`, R`Rhombus: $S=\frac{6\cdot 10}{2}=30$ cm².`),
        ],
        ket: b(R`Diện tích là $40$ cm² và $30$ cm².`, R`The areas are $40$ cm² and $30$ cm².`),
        checks: [{ expr: "8*5", expect: "40" }, { expr: "6*10/2", expect: "30" }],
      },
      mistake: b(R`Nhân đáy với cạnh bên thay vì với chiều cao, nên diện tích bị lớn hơn thật.`, R`Multiplying the base by the slanted side instead of the height, which makes the area too big.`),
      use: b(R`Tính diện tích mảnh đất xiên, lượng gạch lát nền hình thoi hay vải may cánh diều.`, R`Working out the area of a slanted plot, rhombus floor tiles or the fabric for a kite.`),
      skill: b(R`Cắt ghép hình để đưa về hình đã biết, một cách nghĩ rất hay dùng trong hình học.`, R`Cutting and rearranging shapes into a known one, a very common idea in geometry.`),
      drill: {
        prompt: b(R`Hình bình hành có đáy $12$ m, chiều cao $7$ m. Tính diện tích.`, R`A parallelogram has base $12$ m and height $7$ m. Find its area.`),
        answer: b(R`Diện tích là $84$ m², vì $12\cdot 7=84$.`, R`The area is $84$ m², because $12\cdot 7=84$.`),
        checks: [{ expr: "12*7", expect: "84" }],
      },
    },
  ],
  7: [
    {
      name: b(R`Bất đẳng thức tam giác`, R`The triangle inequality`),
      easy: b(
        R`Đi thẳng từ nhà đến trường luôn ngắn hơn đi vòng qua nhà bạn. Trong tam giác cũng vậy: một cạnh luôn ngắn hơn tổng hai cạnh còn lại. Ba que tính chỉ ghép được thành tam giác khi que dài nhất ngắn hơn tổng hai que kia.`,
        R`Walking straight from home to school is always shorter than going round by a friend's house. A triangle is the same: each side is shorter than the other two put together. Three sticks make a triangle only when the longest is shorter than the other two combined.`,
      ),
      story: b(
        R`Euclid đã chứng minh điều này trong bộ "Cơ sở" khoảng năm 300 trước Công nguyên. Có người thời xưa đùa rằng định lí này hiển nhiên đến mức con lừa cũng biết, vì nó luôn đi thẳng tới bó cỏ chứ không đi vòng.`,
        R`Euclid proved this in his "Elements" around 300 BC. Some ancient writers joked that it was so obvious even a donkey knows it, since a donkey walks straight to the hay rather than going round.`,
      ),
      spot: b(R`Đề cho ba độ dài và hỏi có tạo thành tam giác không, hoặc hỏi một cạnh có thể dài trong khoảng nào.`, R`The problem gives three lengths and asks whether they form a triangle, or asks what range a side can lie in.`),
      method: [
        b(R`Sắp ba độ dài từ nhỏ đến lớn.`, R`Order the three lengths from smallest to largest.`),
        b(R`So sánh: tạo được tam giác khi và chỉ khi tổng hai cạnh nhỏ lớn hơn cạnh lớn nhất.`, R`Compare: they form a triangle exactly when the two smaller add up to more than the largest.`),
        b(R`Nếu hỏi khoảng của cạnh thứ ba $c$ thì $|a-b|<c<a+b$.`, R`For the range of a third side $c$, use $|a-b|<c<a+b$.`),
      ],
      example: {
        prompt: b(R`Ba đoạn $3$ cm, $5$ cm, $7$ cm có ghép được thành tam giác không? Còn $2$ cm, $4$ cm, $7$ cm thì sao?`, R`Can lengths $3$ cm, $5$ cm, $7$ cm form a triangle? What about $2$ cm, $4$ cm, $7$ cm?`),
        steps: [
          b(R`Bộ thứ nhất: $3+5=8>7$, nên tạo được tam giác.`, R`First set: $3+5=8>7$, so they form a triangle.`),
          b(R`Bộ thứ hai: $2+4=6<7$, hai que ngắn không chạm tới nhau nên không tạo được tam giác.`, R`Second set: $2+4=6<7$; the short sticks cannot meet, so there is no triangle.`),
        ],
        ket: b(R`Bộ $3$, $5$, $7$ tạo được tam giác; bộ $2$, $4$, $7$ thì không.`, R`The set $3$, $5$, $7$ forms a triangle; the set $2$, $4$, $7$ does not.`),
        checks: [{ expr: "3+5", expect: "8" }, { expr: "2+4", expect: "6" }],
      },
      mistake: b(R`Chỉ kiểm tra một cặp cạnh bất kì mà không lấy hai cạnh nhỏ nhất so với cạnh lớn nhất.`, R`Checking just any pair instead of the two smallest against the largest.`),
      use: b(R`Biết đường tắt có thật sự ngắn hơn không, hay khi làm khung tam giác cho kệ sách thì cắt thanh dài bao nhiêu là hợp lí.`, R`Knowing whether a shortcut really is shorter, or how long to cut the bars for a triangular shelf frame.`),
      skill: b(R`So sánh độ dài, lập luận "khi và chỉ khi" và kiểm tra điều kiện trước khi tính.`, R`Comparing lengths, reasoning with "exactly when" and checking a condition before calculating.`),
      drill: {
        prompt: b(R`Tam giác có hai cạnh $4$ cm và $9$ cm. Cạnh thứ ba là số nguyên. Cạnh đó có thể dài nhất là bao nhiêu?`, R`A triangle has sides $4$ cm and $9$ cm, and the third side is a whole number. What is its largest possible length?`),
        answer: b(R`Cạnh thứ ba nhỏ hơn $4+9=13$, nên dài nhất là $12$ cm.`, R`The third side is less than $4+9=13$, so the longest it can be is $12$ cm.`),
        checks: [{ expr: "4+9-1", expect: "12" }],
      },
    },
    {
      name: b(R`Số thập phân hữu hạn và vô hạn tuần hoàn`, R`Terminating and repeating decimals`),
      easy: b(
        R`Chia $1$ cho $4$ thì phép chia dừng lại: $0{,}25$. Chia $1$ cho $3$ thì cứ ra mãi chữ số $3$: $0{,}333\dots$, viết gọn là $0{,}(3)$. Phân số tối giản có mẫu chỉ gồm thừa số $2$ và $5$ thì cho số thập phân hữu hạn; có thừa số khác thì cho số thập phân vô hạn tuần hoàn.`,
        R`Dividing $1$ by $4$ stops: $0.25$. Dividing $1$ by $3$ gives $3$s forever: $0.333\dots$, written $0.(3)$. A fraction in lowest terms whose denominator has only the factors $2$ and $5$ gives a terminating decimal; any other factor gives a repeating one.`,
      ),
      story: b(
        R`Phân số $\frac{1}{7}=0{,}(142857)$ có một bí mật thú vị: nhân $142857$ với $2$, $3$, $4$, $5$ hay $6$, ta vẫn thấy đúng sáu chữ số ấy chỉ đổi vị trí theo vòng, chẳng hạn $142857\cdot 2=285714$. Người ta gọi nó là "số vòng".`,
        R`The fraction $\frac{1}{7}=0.(142857)$ hides a curious secret: multiply $142857$ by $2$, $3$, $4$, $5$ or $6$ and the same six digits come back, just rotated, for example $142857\cdot 2=285714$. It is called a "cyclic number".`,
      ),
      spot: b(R`Đề cho một phân số và hỏi nó viết được thành số thập phân hữu hạn hay vô hạn tuần hoàn, hoặc yêu cầu viết ra.`, R`The problem gives a fraction and asks whether it is a terminating or repeating decimal, or asks you to write it out.`),
      method: [
        b(R`Rút gọn phân số về tối giản.`, R`Reduce the fraction to lowest terms.`),
        b(R`Phân tích mẫu ra thừa số nguyên tố: chỉ có $2$ và $5$ thì hữu hạn, có thừa số khác thì vô hạn tuần hoàn.`, R`Factor the denominator: only $2$ and $5$ means terminating; any other factor means repeating.`),
        b(R`Chia tử cho mẫu để viết ra; khi một số dư lặp lại thì phần chữ số cũng lặp lại.`, R`Divide the top by the bottom to write it out; once a remainder repeats, the digits repeat too.`),
      ],
      example: {
        prompt: b(R`Viết $\frac{3}{8}$ và $\frac{5}{12}$ thành số thập phân.`, R`Write $\frac{3}{8}$ and $\frac{5}{12}$ as decimals.`),
        steps: [
          b(R`Ta có $8=2^3$ chỉ có thừa số $2$, nên $\frac{3}{8}=0{,}375$ là số thập phân hữu hạn.`, R`We have $8=2^3$ with only the factor $2$, so $\frac{3}{8}=0.375$ terminates.`),
          b(R`Ta có $12=2^2\cdot 3$ có thừa số $3$, nên $\frac{5}{12}=0{,}41666\dots=0{,}41(6)$ là số thập phân vô hạn tuần hoàn.`, R`We have $12=2^2\cdot 3$ with the factor $3$, so $\frac{5}{12}=0.41666\dots=0.41(6)$ repeats.`),
        ],
        ket: b(R`Kết quả là $\frac{3}{8}=0{,}375$ và $\frac{5}{12}=0{,}41(6)$.`, R`So $\frac{3}{8}=0.375$ and $\frac{5}{12}=0.41(6)$.`),
        checks: [{ expr: "Rational(3,8)", expect: "Rational(375,1000)" }, { expr: "Rational(41,100)+Rational(6,900)", expect: "Rational(5,12)" }],
      },
      mistake: b(R`Xét mẫu khi phân số chưa tối giản: $\frac{3}{6}$ có mẫu chứa $3$ nhưng vẫn bằng $0{,}5$.`, R`Looking at the denominator before reducing: $\frac{3}{6}$ has a $3$ in the denominator yet equals $0.5$.`),
      use: b(R`Hiểu vì sao máy tính hiện $0{,}3333333$ khi chia $1$ cho $3$, và vì sao tiền thường được làm tròn đến đơn vị nhỏ nhất.`, R`Seeing why a calculator shows $0.3333333$ for $1$ divided by $3$, and why money is rounded to the smallest unit.`),
      skill: b(R`Phân tích ra thừa số nguyên tố, nhận ra quy luật lặp và suy luận từ số dư.`, R`Factoring into primes, spotting repeating patterns and reasoning from remainders.`),
      drill: {
        prompt: b(R`Phân số $\frac{7}{20}$ viết được thành số thập phân hữu hạn không? Nếu được, đó là số nào?`, R`Is $\frac{7}{20}$ a terminating decimal? If so, which one?`),
        answer: b(R`Có, vì $20=2^2\cdot 5$; ta có $\frac{7}{20}=0{,}35$.`, R`Yes, because $20=2^2\cdot 5$; we get $\frac{7}{20}=0.35$.`),
        checks: [{ expr: "Rational(7,20)", expect: "Rational(35,100)" }],
      },
    },
  ],
  9: [
    {
      name: b(R`Bất đẳng thức Cô-si và bài toán lớn nhất, nhỏ nhất`, R`The AM–GM inequality and maximum or minimum problems`),
      easy: b(
        R`Với hai số dương, trung bình cộng không bao giờ nhỏ hơn trung bình nhân: $\frac{a+b}{2}\ge\sqrt{ab}$. Dấu bằng xảy ra khi hai số bằng nhau. Nói vui: khi tổng không đổi, hai số "chia đều" thì tích lớn nhất; khi tích không đổi, hai số bằng nhau thì tổng nhỏ nhất.`,
        R`For two positive numbers the arithmetic mean is never less than the geometric mean: $\frac{a+b}{2}\ge\sqrt{ab}$, with equality when the numbers are equal. Put simply: with a fixed sum, the product is largest when the two are equal; with a fixed product, the sum is smallest when they are equal.`,
      ),
      story: b(
        R`Ở Việt Nam bất đẳng thức này mang tên Cô-si theo tên nhà toán học Pháp Augustin-Louis Cauchy, người đã chứng minh nó cho $n$ số trong giáo trình giải tích xuất bản năm 1821. Ở nhiều nước khác, người ta gọi nó là bất đẳng thức giữa trung bình cộng và trung bình nhân.`,
        R`In Vietnam this inequality is named after the French mathematician Augustin-Louis Cauchy, who proved it for $n$ numbers in his analysis course published in 1821. In many other countries it is simply called the inequality of arithmetic and geometric means.`,
      ),
      spot: b(R`Đề hỏi giá trị lớn nhất hoặc nhỏ nhất của một biểu thức với các số dương, thường có tổng hoặc tích không đổi.`, R`The problem asks for the largest or smallest value of an expression in positive numbers, usually with a fixed sum or product.`),
      method: [
        b(R`Tìm hai số dương có tổng hoặc tích không đổi trong biểu thức.`, R`Find two positive quantities with a fixed sum or product.`),
        b(R`Áp dụng $a+b\ge 2\sqrt{ab}$ để chặn biểu thức.`, R`Apply $a+b\ge 2\sqrt{ab}$ to bound the expression.`),
        b(R`Tìm khi nào dấu bằng xảy ra ($a=b$) để chắc chắn giá trị đó đạt được.`, R`Find when equality holds ($a=b$) to be sure the value is reached.`),
      ],
      example: {
        prompt: b(R`Với $x>0$, tìm giá trị nhỏ nhất của $x+\frac{9}{x}$.`, R`For $x>0$, find the smallest value of $x+\frac{9}{x}$.`),
        steps: [
          b(R`Hai số $x$ và $\frac{9}{x}$ dương, có tích bằng $9$ không đổi.`, R`The numbers $x$ and $\frac{9}{x}$ are positive with a fixed product $9$.`),
          b(R`Theo Cô-si: $x+\frac{9}{x}\ge 2\sqrt{9}=6$.`, R`By AM–GM: $x+\frac{9}{x}\ge 2\sqrt{9}=6$.`),
          b(R`Dấu bằng khi $x=\frac{9}{x}$, tức $x=3$.`, R`Equality when $x=\frac{9}{x}$, that is $x=3$.`),
        ],
        ket: b(R`Giá trị nhỏ nhất là $6$, đạt khi $x=3$.`, R`The smallest value is $6$, reached at $x=3$.`),
        checks: [{ expr: "3+9/3", expect: "6" }, { expr: "2*sqrt(9)", expect: "6" }],
      },
      mistake: b(R`Dùng Cô-si cho số âm, hoặc tìm được chặn dưới nhưng quên kiểm tra dấu bằng có xảy ra không.`, R`Using AM–GM on negative numbers, or finding a lower bound but forgetting to check that equality can happen.`),
      use: b(R`Rào vườn sao cho rộng nhất, làm hộp tốn ít vật liệu nhất, hay chia quãng đường để tiết kiệm thời gian.`, R`Fencing the biggest garden, making a box with the least material, or splitting a journey to save time.`),
      skill: b(R`Chặn một đại lượng bằng bất đẳng thức và kiểm tra điều kiện đạt được, nền tảng của bài toán tối ưu.`, R`Bounding a quantity with an inequality and checking it can be reached, the basis of optimisation.`),
      drill: {
        prompt: b(R`Hai số dương có tích bằng $16$. Tổng của chúng nhỏ nhất là bao nhiêu?`, R`Two positive numbers have product $16$. What is their smallest possible sum?`),
        answer: b(R`Tổng nhỏ nhất là $8$, khi hai số đều bằng $4$.`, R`The smallest sum is $8$, when both numbers are $4$.`),
        checks: [{ expr: "2*sqrt(16)", expect: "8" }, { expr: "4*4", expect: "16" }],
      },
    },
    {
      name: b(R`Bảng tần số ghép nhóm và tần số tương đối`, R`Grouped frequency tables and relative frequency`),
      easy: b(
        R`Khi có nhiều số liệu, ta chia chúng vào các "ngăn kéo" như $[150;155)$, $[155;160)$ rồi đếm mỗi ngăn có bao nhiêu. Tần số tương đối là phần trăm số liệu nằm trong ngăn đó: lấy tần số chia cho tổng rồi nhân $100$.`,
        R`With lots of data we sort it into "drawers" such as $[150;155)$, $[155;160)$ and count how many land in each. The relative frequency is the percentage in that drawer: divide its count by the total and multiply by $100$.`,
      ),
      story: b(
        R`Năm 1858, y tá Florence Nightingale dùng biểu đồ để chỉ cho chính phủ Anh thấy rằng nhiều binh sĩ chết vì bệnh ở bệnh viện dã chiến hơn là vì vết thương. Nhờ những con số được trình bày rõ ràng, các bệnh viện được cải thiện vệ sinh.`,
        R`In 1858 the nurse Florence Nightingale used charts to show the British government that more soldiers died of disease in field hospitals than of their wounds. Because the numbers were shown so clearly, hospital hygiene was improved.`,
      ),
      spot: b(R`Đề cho bảng chia số liệu thành các nhóm có dạng $[a;b)$ kèm tần số và hỏi tổng, tần số tương đối hay nhóm có nhiều số liệu nhất.`, R`The problem gives a table of groups $[a;b)$ with frequencies and asks for the total, a relative frequency or the most common group.`),
      method: [
        b(R`Cộng các tần số để có cỡ mẫu $n$.`, R`Add the frequencies to get the sample size $n$.`),
        b(R`Nhóm có tần số $f$ thì tần số tương đối là $\frac{f}{n}\cdot 100\%$.`, R`A group with frequency $f$ has relative frequency $\frac{f}{n}\cdot 100\%$.`),
      ],
      example: {
        prompt: b(R`Chiều cao (cm) của $40$ học sinh: $[150;155)$ có $8$ bạn, $[155;160)$ có $14$ bạn, $[160;165)$ có $12$ bạn, $[165;170)$ có $6$ bạn. Tính tần số tương đối của nhóm $[155;160)$.`, R`Heights (cm) of $40$ students: $[150;155)$ has $8$, $[155;160)$ has $14$, $[160;165)$ has $12$, $[165;170)$ has $6$. Find the relative frequency of the group $[155;160)$.`),
        steps: [
          b(R`Kiểm tra cỡ mẫu: $8+14+12+6=40$.`, R`Check the sample size: $8+14+12+6=40$.`),
          b(R`Tần số tương đối: $\frac{14}{40}\cdot 100\%=35\%$.`, R`Relative frequency: $\frac{14}{40}\cdot 100\%=35\%$.`),
        ],
        ket: b(R`Nhóm $[155;160)$ chiếm $35\%$ số học sinh.`, R`The group $[155;160)$ makes up $35\%$ of the students.`),
        checks: [{ expr: "8+14+12+6", expect: "40" }, { expr: "Rational(14,40)*100", expect: "35" }],
      },
      mistake: b(R`Xếp một bạn cao đúng $155$ cm vào nhóm $[150;155)$, quên rằng đầu mút bên phải không thuộc nhóm.`, R`Putting a student exactly $155$ cm tall into $[150;155)$, forgetting that the right endpoint is not in the group.`),
      use: b(R`Đọc báo cáo điểm thi, cân nặng trẻ em theo nhóm tuổi hay thống kê thu nhập trên báo.`, R`Reading exam score reports, child weights by age group or income statistics in the news.`),
      skill: b(R`Tổ chức dữ liệu, tính tỉ lệ phần trăm và đọc bảng thống kê đúng cách.`, R`Organising data, computing percentages and reading statistical tables correctly.`),
      drill: {
        prompt: b(R`Với bảng trên, bao nhiêu phần trăm học sinh cao từ $160$ cm trở lên?`, R`Using the table above, what percentage of students are at least $160$ cm tall?`),
        answer: b(R`Có $12+6=18$ bạn, chiếm $\frac{18}{40}\cdot 100\%=45\%$.`, R`There are $12+6=18$ students, which is $\frac{18}{40}\cdot 100\%=45\%$.`),
        checks: [{ expr: "Rational(12+6,40)*100", expect: "45" }],
      },
    },
  ],
  10: [
    {
      name: b(R`Mệnh đề, phủ định và mệnh đề chứa kí hiệu với mọi, tồn tại`, R`Statements, negation, and "for all" and "there exists"`),
      easy: b(
        R`Mệnh đề là câu khẳng định hoặc đúng hoặc sai, không có kiểu "nửa đúng nửa sai". Phủ định của "mọi con mèo đều đen" không phải "mọi con mèo đều trắng" mà là "có ít nhất một con mèo không đen". Muốn bác bỏ một câu "với mọi", chỉ cần một phản ví dụ.`,
        R`A statement is a claim that is either true or false, never half and half. The negation of "every cat is black" is not "every cat is white" but "at least one cat is not black". To refute a "for all" claim, one counterexample is enough.`,
      ),
      story: b(
        R`Năm 1854, nhà toán học người Anh George Boole viết cuốn "Các quy luật của tư duy", biến các câu đúng sai thành phép tính với hai giá trị $0$ và $1$. Gần một trăm năm sau, đại số Boole trở thành nền tảng cho mạch điện của máy tính.`,
        R`In 1854 the English mathematician George Boole wrote "The Laws of Thought", turning true and false statements into calculations with two values, $0$ and $1$. Nearly a hundred years later Boolean algebra became the basis of computer circuits.`,
      ),
      spot: b(R`Đề hỏi một câu có là mệnh đề không, nó đúng hay sai, hoặc yêu cầu viết mệnh đề phủ định, nhất là khi có kí hiệu $\forall$ hoặc $\exists$.`, R`The problem asks whether a sentence is a statement, whether it is true, or asks for its negation, especially with the symbols $\forall$ or $\exists$.`),
      method: [
        b(R`Phủ định của "$P$ đúng" là "$P$ sai": thêm hoặc bỏ chữ "không".`, R`The negation of "$P$ holds" is "$P$ fails": add or remove "not".`),
        b(R`Đổi $\forall$ thành $\exists$ và ngược lại, rồi phủ định phần tính chất phía sau.`, R`Swap $\forall$ and $\exists$, then negate the property that follows.`),
        b(R`Để chứng tỏ câu "với mọi" sai, đưa ra một phản ví dụ cụ thể.`, R`To show a "for all" claim is false, give one concrete counterexample.`),
      ],
      example: {
        prompt: b(R`Viết phủ định của mệnh đề "$\forall x\in\mathbb{R},\ x^2\ge 0$" và cho biết mệnh đề nào đúng.`, R`Write the negation of "$\forall x\in\mathbb{R},\ x^2\ge 0$" and say which statement is true.`),
        steps: [
          b(R`Đổi $\forall$ thành $\exists$ và $\ge$ thành $<$: phủ định là "$\exists x\in\mathbb{R},\ x^2<0$".`, R`Swap $\forall$ for $\exists$ and $\ge$ for $<$: the negation is "$\exists x\in\mathbb{R},\ x^2<0$".`),
          b(R`Bình phương của mọi số thực đều không âm, nên mệnh đề ban đầu đúng và phủ định của nó sai.`, R`Every real square is non-negative, so the original statement is true and its negation is false.`),
        ],
        ket: b(R`Mệnh đề gốc đúng; phủ định "$\exists x\in\mathbb{R},\ x^2<0$" sai.`, R`The original statement is true; its negation "$\exists x\in\mathbb{R},\ x^2<0$" is false.`),
        checks: [{ expr: "(-3)**2", expect: "9" }],
      },
      mistake: b(R`Phủ định "mọi số chẵn chia hết cho $4$" thành "mọi số chẵn không chia hết cho $4$", trong khi phủ định đúng là "có một số chẵn không chia hết cho $4$".`, R`Negating "every even number is divisible by $4$" as "no even number is divisible by $4$", when the correct negation is "some even number is not divisible by $4$".`),
      use: b(R`Viết điều kiện trong lập trình, đọc kĩ điều khoản hợp đồng, và nhận ra lập luận sai trong tranh luận.`, R`Writing conditions in programs, reading contract terms carefully, and spotting faulty reasoning in arguments.`),
      skill: b(R`Suy luận chặt chẽ, dùng phản ví dụ và đọc đúng các kí hiệu logic.`, R`Reasoning precisely, using counterexamples and reading logical symbols correctly.`),
      drill: {
        prompt: b(R`Mệnh đề "Mọi số chẵn đều chia hết cho $4$" đúng hay sai? Nêu một phản ví dụ.`, R`Is "every even number is divisible by $4$" true or false? Give a counterexample.`),
        answer: b(R`Sai. Ví dụ $6$ là số chẵn nhưng chia cho $4$ dư $2$.`, R`False. For example $6$ is even, but dividing it by $4$ leaves remainder $2$.`),
        checks: [{ expr: "Mod(6,4)", expect: "2" }],
      },
    },
    {
      name: b(R`Nhị thức Newton với số mũ đến $5$`, R`The binomial theorem up to power $5$`),
      easy: b(
        R`Khai triển $(a+b)^n$ là chọn $a$ hoặc $b$ từ mỗi ngoặc rồi nhân lại. Hệ số của $a^{n-k}b^k$ chính là số cách chọn $k$ ngoặc lấy $b$, tức $C_n^k$. Các hệ số này xếp thành tam giác Pascal: mỗi số bằng tổng hai số ngay phía trên.`,
        R`Expanding $(a+b)^n$ means picking $a$ or $b$ from each bracket and multiplying. The coefficient of $a^{n-k}b^k$ is the number of ways to pick $k$ brackets for $b$, that is $C_n^k$. These coefficients form Pascal's triangle: each number is the sum of the two just above it.`,
      ),
      story: b(
        R`Tam giác số này mang tên Blaise Pascal, người viết về nó năm 1654, nhưng nhà toán học Trung Quốc Dương Huy đã vẽ nó trong một cuốn sách năm 1261, và các nhà toán học Ba Tư, Ấn Độ còn biết đến nó từ sớm hơn nữa.`,
        R`This number triangle is named after Blaise Pascal, who wrote about it in 1654, but the Chinese mathematician Yang Hui drew it in a book in 1261, and Persian and Indian mathematicians knew it even earlier.`,
      ),
      spot: b(R`Đề yêu cầu khai triển $(a+b)^n$ với $n\le 5$ hoặc tìm hệ số của một số hạng.`, R`The problem asks you to expand $(a+b)^n$ with $n\le 5$ or to find the coefficient of one term.`),
      method: [
        b(R`Viết số hạng tổng quát $C_n^k a^{n-k}b^k$.`, R`Write the general term $C_n^k a^{n-k}b^k$.`),
        b(R`Chọn $k$ sao cho lũy thừa của biến đúng như đề hỏi.`, R`Choose $k$ so the power of the variable matches the question.`),
        b(R`Thay số và tính, nhớ nâng cả hệ số của $b$ lên lũy thừa $k$.`, R`Substitute and compute, remembering to raise the coefficient in $b$ to the power $k$.`),
      ],
      example: {
        prompt: b(R`Tìm hệ số của $x^2$ trong khai triển $(x+2)^4$.`, R`Find the coefficient of $x^2$ in the expansion of $(x+2)^4$.`),
        steps: [
          b(R`Số hạng tổng quát là $C_4^k x^{4-k}2^k$; cần $4-k=2$ nên $k=2$.`, R`The general term is $C_4^k x^{4-k}2^k$; we need $4-k=2$, so $k=2$.`),
          b(R`Hệ số là $C_4^2\cdot 2^2=6\cdot 4=24$.`, R`The coefficient is $C_4^2\cdot 2^2=6\cdot 4=24$.`),
        ],
        ket: b(R`Hệ số của $x^2$ là $24$.`, R`The coefficient of $x^2$ is $24$.`),
        checks: [{ expr: "binomial(4,2)*2**2", expect: "24" }, { expr: "expand((x+2)**4)", expect: "x**4+8*x**3+24*x**2+32*x+16" }],
      },
      mistake: b(R`Quên nâng số $2$ lên lũy thừa, ghi hệ số là $C_4^2=6$ thay vì $24$.`, R`Forgetting to raise the $2$ to a power and writing the coefficient as $C_4^2=6$ instead of $24$.`),
      use: b(R`Tính nhanh xác suất khi tung đồng xu nhiều lần, hoặc ước lượng $(1{,}02)^5$ khi tính lãi.`, R`Quickly working out probabilities for repeated coin tosses, or estimating $(1.02)^5$ for interest.`),
      skill: b(R`Liên hệ đếm tổ hợp với đại số và nhìn ra quy luật trong bảng số.`, R`Linking counting with algebra and seeing patterns in a table of numbers.`),
      drill: {
        prompt: b(R`Tìm hệ số của $a^3b^2$ trong khai triển $(a+b)^5$.`, R`Find the coefficient of $a^3b^2$ in $(a+b)^5$.`),
        answer: b(R`Hệ số là $C_5^2=10$.`, R`The coefficient is $C_5^2=10$.`),
        checks: [{ expr: "binomial(5,2)", expect: "10" }],
      },
    },
  ],
  11: [
    {
      name: b(R`Số $e$ và lãi kép liên tục`, R`The number $e$ and continuous compounding`),
      easy: b(
        R`Gửi $1$ đồng với lãi $100\%$ một năm thì cuối năm được $2$ đồng. Nếu chia làm $12$ kì, mỗi kì lãi $\frac{1}{12}$ rồi nhập vốn, ta được $\left(1+\frac{1}{12}\right)^{12}\approx 2{,}613$. Chia càng nhỏ, kết quả càng tiến gần một số đặc biệt $e\approx 2{,}718$.`,
        R`Deposit $1$ at $100\%$ a year and you have $2$ at the end of the year. Split the year into $12$ periods, adding $\frac{1}{12}$ interest each time, and you get $\left(1+\frac{1}{12}\right)^{12}\approx 2.613$. The finer the split, the closer you get to a special number $e\approx 2.718$.`,
      ),
      story: b(
        R`Năm 1683, nhà toán học Thụy Sĩ Jacob Bernoulli đặt câu hỏi: nếu tính lãi kép thật dày, mỗi giây, mỗi khoảnh khắc, tiền có tăng mãi không? Ông thấy kết quả chỉ tiến tới một giới hạn, chính là số mà sau này Euler kí hiệu là $e$.`,
        R`In 1683 the Swiss mathematician Jacob Bernoulli asked: if interest is compounded ever more often, every second, every instant, does the money grow without limit? He found it only approaches a limit, the number Euler later called $e$.`,
      ),
      spot: b(R`Đề nói lãi được nhập vốn liên tục, hoặc mô hình tăng trưởng dạng $A=Pe^{rt}$.`, R`The problem talks about interest compounded continuously, or a growth model of the form $A=Pe^{rt}$.`),
      method: [
        b(R`Lãi kép theo kì: $A=P(1+r)^t$. Lãi kép liên tục: $A=Pe^{rt}$.`, R`Compounded per period: $A=P(1+r)^t$. Continuously: $A=Pe^{rt}$.`),
        b(R`Thay $P$, lãi suất $r$ (dạng thập phân) và thời gian $t$ rồi dùng máy tính bấm $e^{x}$.`, R`Substitute $P$, the rate $r$ (as a decimal) and the time $t$, then use the calculator's $e^{x}$ key.`),
      ],
      example: {
        prompt: b(R`Gửi $100$ triệu đồng, lãi $6\%$ một năm trong $10$ năm. So sánh tiền nhận được khi nhập lãi mỗi năm và khi nhập lãi liên tục.`, R`Deposit $100$ million VND at $6\%$ a year for $10$ years. Compare yearly compounding with continuous compounding.`),
        steps: [
          b(R`Nhập lãi mỗi năm: $100\cdot 1{,}06^{10}\approx 179{,}08$ triệu đồng.`, R`Yearly: $100\cdot 1.06^{10}\approx 179.08$ million VND.`),
          b(R`Nhập lãi liên tục: $100\cdot e^{0{,}6}\approx 182{,}21$ triệu đồng.`, R`Continuously: $100\cdot e^{0.6}\approx 182.21$ million VND.`),
        ],
        ket: b(R`Lãi liên tục cho thêm khoảng $3{,}1$ triệu đồng, không nhiều như nhiều người nghĩ.`, R`Continuous compounding gives about $3.1$ million VND more, less than many people expect.`),
        checks: [
          { expr: "Abs(100*Rational(106,100)**10 - Rational(17908,100)) < Rational(1,100)", expect: "True" },
          { expr: "Abs(100*exp(Rational(6,10)) - Rational(18221,100)) < Rational(1,100)", expect: "True" },
        ],
      },
      mistake: b(R`Thay lãi suất $6$ thay vì $0{,}06$ vào công thức, nên kết quả lớn khủng khiếp.`, R`Substituting $6$ instead of $0.06$ for the rate, which gives an absurdly large result.`),
      use: b(R`So sánh các gói tiết kiệm, ước lượng dân số hay số vi khuẩn tăng theo thời gian.`, R`Comparing savings plans, estimating how a population or a bacteria count grows over time.`),
      skill: b(R`Hiểu giới hạn qua một ví dụ đời thường và dùng hàm mũ để mô hình hóa tăng trưởng.`, R`Understanding a limit through an everyday example and modelling growth with exponentials.`),
      drill: {
        prompt: b(R`Tính $\left(1+\frac{1}{12}\right)^{12}$ đến ba chữ số thập phân.`, R`Compute $\left(1+\frac{1}{12}\right)^{12}$ to three decimal places.`),
        answer: b(R`Khoảng $2{,}613$, đã gần với $e\approx 2{,}718$.`, R`About $2.613$, already close to $e\approx 2.718$.`),
        checks: [{ expr: "Abs((1+Rational(1,12))**12 - Rational(2613,1000)) < Rational(1,1000)", expect: "True" }],
      },
    },
    {
      name: b(R`Trung vị và tứ phân vị của mẫu số liệu ghép nhóm`, R`Median and quartiles of grouped data`),
      easy: b(
        R`Trung vị là giá trị "đứng giữa": một nửa số liệu nhỏ hơn, một nửa lớn hơn. Với số liệu ghép nhóm, ta không biết từng số, nên tìm nhóm chứa vị trí giữa rồi giả sử số liệu trải đều trong nhóm đó để ước lượng.`,
        R`The median is the "middle" value: half the data is below it, half above. With grouped data we do not know each value, so we find the group holding the middle position and assume the data is spread evenly inside it.`,
      ),
      story: b(
        R`Năm 1977, nhà thống kê người Mĩ John Tukey phổ biến biểu đồ hộp trong cuốn sách về phân tích dữ liệu khám phá. Chiếc hộp nhỏ ấy dùng trung vị và hai tứ phân vị để cho thấy ngay dữ liệu tập trung ở đâu và có giá trị bất thường nào không.`,
        R`In 1977 the American statistician John Tukey popularised the box plot in his book on exploratory data analysis. The little box uses the median and the two quartiles to show at a glance where data clusters and whether there are outliers.`,
      ),
      spot: b(R`Đề cho bảng ghép nhóm $[a;b)$ với tần số và hỏi trung vị $M_e$, tứ phân vị $Q_1$ hoặc $Q_3$.`, R`The problem gives grouped classes $[a;b)$ with frequencies and asks for the median $M_e$ or a quartile $Q_1$ or $Q_3$.`),
      method: [
        b(R`Tính cỡ mẫu $n$ và vị trí cần tìm: $\frac{n}{2}$ cho trung vị, $\frac{n}{4}$ cho $Q_1$.`, R`Find $n$ and the target position: $\frac{n}{2}$ for the median, $\frac{n}{4}$ for $Q_1$.`),
        b(R`Cộng dồn tần số để tìm nhóm $[u;v)$ chứa vị trí đó; gọi $C$ là tần số cộng dồn trước nhóm, $f$ là tần số nhóm.`, R`Add up frequencies to find the class $[u;v)$ holding that position; let $C$ be the cumulative frequency before it and $f$ its frequency.`),
        b(R`Với $p$ là vị trí cần tìm, tính $u+\frac{p-C}{f}\cdot(v-u)$.`, R`With $p$ the target position, compute $u+\frac{p-C}{f}\cdot(v-u)$.`),
      ],
      example: {
        prompt: b(R`Thời gian (phút) tự học mỗi ngày của $40$ bạn: $[0;10)$ có $5$, $[10;20)$ có $12$, $[20;30)$ có $15$, $[30;40)$ có $8$. Tìm trung vị.`, R`Daily study time (minutes) for $40$ students: $[0;10)$ has $5$, $[10;20)$ has $12$, $[20;30)$ has $15$, $[30;40)$ has $8$. Find the median.`),
        steps: [
          b(R`Vị trí giữa là $\frac{40}{2}=20$. Tần số cộng dồn: $5$, $17$, $32$, nên vị trí $20$ nằm trong nhóm $[20;30)$ với $C=17$, $f=15$.`, R`The middle position is $\frac{40}{2}=20$. Cumulative frequencies: $5$, $17$, $32$, so position $20$ is in $[20;30)$ with $C=17$, $f=15$.`),
          b(R`Trung vị: $20+\frac{20-17}{15}\cdot 10=22$.`, R`Median: $20+\frac{20-17}{15}\cdot 10=22$.`),
        ],
        ket: b(R`Trung vị khoảng $22$ phút.`, R`The median is about $22$ minutes.`),
        checks: [{ expr: "20+Rational(20-17,15)*10", expect: "22" }],
      },
      mistake: b(R`Lấy luôn giữa nhóm, ở đây là $25$, làm trung vị mà không tính phần lệch theo tần số cộng dồn.`, R`Taking the class midpoint, here $25$, as the median without adjusting for the cumulative frequency.`),
      use: b(R`Đọc báo cáo thu nhập trung vị, thời gian chờ khám bệnh hay điểm chuẩn theo nhóm điểm.`, R`Reading reports on median income, waiting times at clinics or admission cut-offs by score band.`),
      skill: b(R`Nội suy tuyến tính, đọc bảng tần số cộng dồn và chọn số đo phù hợp với dữ liệu lệch.`, R`Linear interpolation, reading cumulative tables and choosing the right summary for skewed data.`),
      drill: {
        prompt: b(R`Với bảng trên, tìm tứ phân vị thứ nhất $Q_1$.`, R`Using the table above, find the first quartile $Q_1$.`),
        answer: b(R`Vị trí $\frac{40}{4}=10$ nằm trong $[10;20)$, nên $Q_1=10+\frac{10-5}{12}\cdot 10=\frac{85}{6}\approx 14{,}17$ phút.`, R`Position $\frac{40}{4}=10$ is in $[10;20)$, so $Q_1=10+\frac{10-5}{12}\cdot 10=\frac{85}{6}\approx 14.17$ minutes.`),
        checks: [{ expr: "10+Rational(10-5,12)*10", expect: "Rational(85,6)" }],
      },
    },
  ],
  12: [
    {
      name: b(R`Phương sai và độ lệch chuẩn của mẫu số liệu ghép nhóm`, R`Variance and standard deviation of grouped data`),
      easy: b(
        R`Độ lệch chuẩn cho biết số liệu "tản ra" quanh số trung bình nhiều hay ít. Hai lớp cùng điểm trung bình $7$, nhưng lớp có độ lệch chuẩn nhỏ thì các bạn có điểm sát nhau, lớp có độ lệch chuẩn lớn thì có bạn rất cao, có bạn rất thấp.`,
        R`The standard deviation tells how far data spreads around the mean. Two classes may both average $7$, but in the one with a small standard deviation scores are close together, while in the one with a large standard deviation some are very high and some very low.`,
      ),
      story: b(
        R`Thuật ngữ "độ lệch chuẩn" được nhà thống kê người Anh Karl Pearson dùng trong một bài giảng năm 1893 và in ra năm 1894. Ngày nay nó có mặt ở khắp nơi, từ kiểm soát chất lượng trong nhà máy đến đo mức rủi ro của một khoản đầu tư.`,
        R`The term "standard deviation" was used by the English statistician Karl Pearson in a lecture in 1893 and appeared in print in 1894. Today it is everywhere, from quality control in factories to measuring the risk of an investment.`,
      ),
      spot: b(R`Đề cho bảng ghép nhóm và hỏi phương sai $s^2$, độ lệch chuẩn $s$ hoặc so sánh độ phân tán của hai mẫu.`, R`The problem gives a grouped table and asks for the variance $s^2$, the standard deviation $s$, or compares the spread of two samples.`),
      method: [
        b(R`Lấy giá trị đại diện $x_i$ là trung điểm mỗi nhóm.`, R`Use the class midpoint $x_i$ to represent each class.`),
        b(R`Tính trung bình $\bar{x}=\frac{\sum n_ix_i}{n}$.`, R`Compute the mean $\bar{x}=\frac{\sum n_ix_i}{n}$.`),
        b(R`Tính $s^2=\frac{\sum n_ix_i^2}{n}-\bar{x}^2$ rồi $s=\sqrt{s^2}$.`, R`Compute $s^2=\frac{\sum n_ix_i^2}{n}-\bar{x}^2$, then $s=\sqrt{s^2}$.`),
      ],
      example: {
        prompt: b(R`Mẫu ghép nhóm $[0;10)$ có $2$, $[10;20)$ có $3$, $[20;30)$ có $5$ giá trị. Tính trung bình và độ lệch chuẩn.`, R`A grouped sample has $2$ values in $[0;10)$, $3$ in $[10;20)$ and $5$ in $[20;30)$. Find the mean and standard deviation.`),
        steps: [
          b(R`Trung điểm là $5$, $15$, $25$; trung bình $\bar{x}=\frac{2\cdot 5+3\cdot 15+5\cdot 25}{10}=18$.`, R`The midpoints are $5$, $15$, $25$; the mean is $\bar{x}=\frac{2\cdot 5+3\cdot 15+5\cdot 25}{10}=18$.`),
          b(R`Phương sai: $s^2=\frac{2\cdot 25+3\cdot 225+5\cdot 625}{10}-18^2=385-324=61$.`, R`Variance: $s^2=\frac{2\cdot 25+3\cdot 225+5\cdot 625}{10}-18^2=385-324=61$.`),
          b(R`Độ lệch chuẩn: $s=\sqrt{61}\approx 7{,}81$.`, R`Standard deviation: $s=\sqrt{61}\approx 7.81$.`),
        ],
        ket: b(R`Trung bình là $18$ và độ lệch chuẩn khoảng $7{,}81$.`, R`The mean is $18$ and the standard deviation is about $7.81$.`),
        checks: [
          { expr: "(2*5+3*15+5*25)/10", expect: "18" },
          { expr: "(2*25+3*225+5*625)/10 - 18**2", expect: "61" },
          { expr: "Abs(sqrt(61) - Rational(781,100)) < Rational(1,100)", expect: "True" },
        ],
      },
      mistake: b(R`Quên trừ $\bar{x}^2$, hoặc lấy căn của trung bình thay vì của phương sai.`, R`Forgetting to subtract $\bar{x}^2$, or taking the square root of the mean instead of the variance.`),
      use: b(R`So sánh độ ổn định điểm số của hai bạn, độ đều của sản phẩm trong nhà máy, hay rủi ro của hai khoản đầu tư.`, R`Comparing how steady two students' scores are, how uniform a factory's products are, or the risk of two investments.`),
      skill: b(R`Tính có hệ thống với bảng, hiểu ý nghĩa của độ phân tán và so sánh hai mẫu.`, R`Computing systematically with a table, understanding spread and comparing two samples.`),
      drill: {
        prompt: b(R`Mẫu ghép nhóm có các nhóm $[10;20)$, $[20;30)$, $[30;40)$, nhóm nào cũng có số liệu. Khoảng biến thiên của mẫu là bao nhiêu?`, R`A grouped sample has classes $[10;20)$, $[20;30)$, $[30;40)$, each containing data. What is its range?`),
        answer: b(R`Khoảng biến thiên là $40-10=30$.`, R`The range is $40-10=30$.`),
        checks: [{ expr: "40-10", expect: "30" }],
      },
    },
    {
      name: b(R`Bài toán tối ưu thực tế bằng đạo hàm`, R`Real-world optimisation with derivatives`),
      easy: b(
        R`Khi một đại lượng tăng rồi giảm, ở đỉnh nó dừng lại một chút: đạo hàm bằng $0$. Vì vậy muốn tìm "nhiều nhất" hay "ít nhất", ta viết đại lượng thành hàm số, giải đạo hàm bằng $0$, rồi so các giá trị tại điểm đó và ở hai đầu.`,
        R`When a quantity rises and then falls, it pauses at the top: the derivative is $0$. So to find "the most" or "the least", write the quantity as a function, solve derivative equals $0$, then compare the values there and at the ends.`,
      ),
      story: b(
        R`Khoảng năm 1636, Pierre de Fermat, một luật sư người Pháp say mê toán, tìm ra cách xác định cực đại và cực tiểu bằng cách xét hai giá trị rất gần nhau của hàm số. Ý tưởng ấy là tiền thân của đạo hàm mà Newton và Leibniz phát triển sau này.`,
        R`Around 1636, Pierre de Fermat, a French lawyer who loved mathematics, found a way to locate maxima and minima by comparing two very close values of a function. That idea was a forerunner of the derivative later developed by Newton and Leibniz.`,
      ),
      spot: b(R`Đề hỏi kích thước để thể tích, diện tích hay lợi nhuận lớn nhất, hoặc chi phí nhỏ nhất.`, R`The problem asks for dimensions that make a volume, area or profit as large as possible, or a cost as small as possible.`),
      method: [
        b(R`Chọn ẩn $x$, nêu điều kiện của $x$ và viết đại lượng cần tối ưu thành hàm $f(x)$.`, R`Choose the variable $x$, state the allowed range of $x$ and write the quantity as a function $f(x)$.`),
        b(R`Giải $f'(x)=0$ trong khoảng cho phép.`, R`Solve $f'(x)=0$ in that range.`),
        b(R`So sánh $f$ tại nghiệm và tại hai đầu khoảng để kết luận.`, R`Compare $f$ at the solution and at the ends of the range to conclude.`),
      ],
      example: {
        prompt: b(R`Từ tấm bìa vuông cạnh $12$ cm, cắt bốn hình vuông cạnh $x$ ở bốn góc rồi gấp thành hộp không nắp. Tìm $x$ để hộp có thể tích lớn nhất.`, R`From a square card of side $12$ cm, cut squares of side $x$ from the corners and fold an open box. Find $x$ for the largest volume.`),
        steps: [
          b(R`Thể tích $V(x)=x(12-2x)^2$ với $0<x<6$.`, R`The volume is $V(x)=x(12-2x)^2$ with $0<x<6$.`),
          b(R`Ta có $V'(x)=(12-2x)(12-6x)$, bằng $0$ khi $x=2$ (loại $x=6$).`, R`We have $V'(x)=(12-2x)(12-6x)$, which is $0$ at $x=2$ (reject $x=6$).`),
          b(R`Khi $x=2$ thì $V=2\cdot 8^2=128$ cm³, lớn hơn giá trị gần hai đầu khoảng.`, R`At $x=2$, $V=2\cdot 8^2=128$ cm³, bigger than near the ends of the range.`),
        ],
        ket: b(R`Cắt $x=2$ cm thì hộp lớn nhất, thể tích $128$ cm³.`, R`Cut $x=2$ cm for the largest box, with volume $128$ cm³.`),
        checks: [
          { expr: "diff(x*(12-2*x)**2, x).subs(x, 2)", expect: "0" },
          { expr: "2*(12-4)**2", expect: "128" },
        ],
      },
      mistake: b(R`Giải $V'(x)=0$ được $x=2$ và $x=6$ rồi giữ cả hai, quên rằng $x=6$ làm đáy hộp bằng $0$.`, R`Solving $V'(x)=0$, getting $x=2$ and $x=6$ and keeping both, forgetting that $x=6$ makes the base of the box $0$.`),
      use: b(R`Thiết kế bao bì tốn ít vật liệu, chọn giá bán cho lợi nhuận cao nhất, hay tìm tốc độ lái xe tiết kiệm nhiên liệu nhất.`, R`Designing packaging that uses the least material, choosing a price for the highest profit, or finding the most fuel-efficient driving speed.`),
      skill: b(R`Mô hình hóa bài toán thực tế thành hàm số và dùng đạo hàm để ra quyết định.`, R`Turning a real problem into a function and using the derivative to decide.`),
      drill: {
        prompt: b(R`Làm như trên với tấm bìa cạnh $18$ cm. Cắt bao nhiêu để thể tích lớn nhất, và thể tích đó là bao nhiêu?`, R`Do the same with a card of side $18$ cm. How much should be cut for the largest volume, and what is it?`),
        answer: b(R`Cắt $x=3$ cm, thể tích $3\cdot 12^2=432$ cm³.`, R`Cut $x=3$ cm, giving volume $3\cdot 12^2=432$ cm³.`),
        checks: [{ expr: "diff(x*(18-2*x)**2, x).subs(x, 3)", expect: "0" }, { expr: "3*12**2", expect: "432" }],
      },
    },
  ],
};

/** Phần "Hiểu thật dễ" và câu chuyện thêm cho hai dạng sẵn có của lớp 8 (lớp 8 đã đủ 16 dạng). */
export const them8: Record<string, { easy: Bi; story: Bi }> = {
  "Định lí Pythagore": {
    easy: b(
      R`Vẽ ba hình vuông dựng trên ba cạnh của một tam giác vuông. Diện tích hình vuông trên cạnh huyền đúng bằng tổng diện tích hai hình vuông nhỏ: $a^2+b^2=c^2$. Ví dụ tam giác có hai cạnh góc vuông $3$ và $4$ thì cạnh huyền là $5$, vì $9+16=25$.`,
      R`Draw squares on the three sides of a right triangle. The square on the hypotenuse has exactly the area of the two small squares together: $a^2+b^2=c^2$. For example, legs $3$ and $4$ give hypotenuse $5$, because $9+16=25$.`,
    ),
    story: b(
      R`Định lí mang tên Pythagoras, người Hi Lạp sống vào thế kỉ thứ sáu trước Công nguyên, nhưng tấm đất sét Plimpton 322 của người Babylon, có từ khoảng năm 1800 trước Công nguyên, đã ghi nhiều bộ ba số thỏa mãn $a^2+b^2=c^2$, hơn một nghìn năm trước ông.`,
      R`The theorem is named after Pythagoras, a Greek of the sixth century BC, yet the Babylonian clay tablet Plimpton 322, from about 1800 BC, already lists many triples satisfying $a^2+b^2=c^2$, more than a thousand years before him.`,
    ),
  },
  "Định lí Thalès, đường trung bình và đường phân giác": {
    easy: b(
      R`Kẻ một đường song song với một cạnh tam giác thì được một tam giác nhỏ "giống hệt" tam giác lớn nhưng thu nhỏ. Vì vậy các đoạn bị cắt ra theo cùng một tỉ lệ. Đường trung bình là trường hợp cắt đúng giữa: nó song song và bằng nửa cạnh đáy.`,
      R`Draw a line parallel to one side of a triangle and you get a smaller triangle that is the same shape, just shrunk. So the cut pieces are in the same ratio. The midline is the case of cutting exactly halfway: it is parallel to the base and half as long.`,
    ),
    story: b(
      R`Tương truyền Thalès, nhà hiền triết Hi Lạp ở thế kỉ thứ sáu trước Công nguyên, đã đo chiều cao kim tự tháp Ai Cập mà không cần trèo lên: ông chờ lúc bóng một cây gậy dài đúng bằng cây gậy, khi đó bóng kim tự tháp cũng dài bằng chiều cao của nó.`,
      R`Tradition says Thales, a Greek sage of the sixth century BC, measured the height of an Egyptian pyramid without climbing it: he waited until a stick's shadow was as long as the stick, and at that moment the pyramid's shadow was as long as its height.`,
    ),
  },
};
