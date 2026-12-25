import type { Lesson, Question } from "./types.ts";

const R = String.raw;

export const probabilityLesson: Lesson = {
  basic: [
    { k: "mo", vi: R`Trong không gian mẫu hữu hạn, khác rỗng với các kết quả đồng khả năng, $P(A)=|A|/|\Omega|$. Nếu đồng xu lệch có xác suất ngửa $0{,}8$, đếm hai mặt sẽ cho kết quả sai.`, en: R`In a finite, nonempty sample space with equally likely outcomes, $P(A)=|A|/|\Omega|$. Counting faces fails for a biased coin with head probability $0.8$.` },
    { k: "dinh", vi: R`$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ khi $P(B)>0$. Với các kết quả đồng khả năng trong không gian hữu hạn, chia cả $|A\cap B|/|\Omega|$ cho $|B|/|\Omega|$ ta được $|A\cap B|/|B|$.`, en: R`$P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$ when $P(B)>0$. For finitely many equally likely outcomes, dividing $|A\cap B|/|\Omega|$ by $|B|/|\Omega|$ gives $|A\cap B|/|B|$.` },
    { k: "vd", vi: R`Tung độc lập ba đồng xu cân đối. Lấy một trừ xác suất cả ba đều sấp, ta được xác suất có ít nhất một mặt ngửa: $1-\left(\dfrac12\right)^3=\dfrac78$.`, en: R`Toss three fair coins independently. Subtract the probability of three tails from one to get the probability of at least one head: $1-\left(\dfrac12\right)^3=\dfrac78$.` },
  ],
  exam: [
    { k: "dinh", vi: R`Gieo độc lập hai xúc xắc cân đối, biết có ít nhất một mặt $6$: còn $36-25=11$ cặp, không còn $36$.`, en: R`Roll two fair dice independently. Given at least one $6$: $36-25=11$ pairs remain, not $36$.` },
    { k: "vd", vi: R`Trong $11$ cặp đó chỉ có $(6;6)$. Xác suất cả hai đều $6$ là $\dfrac{1}{11}$.`, en: R`Among those $11$ pairs only $(6;6)$ works. The probability both are $6$ is $\dfrac{1}{11}$.` },
    { k: "loi", vi: R`Chia $1$ cặp cho $36$ ra $\dfrac{1}{36}$. Mẫu còn $11$ cặp, nên đúng là $\dfrac{1}{11}$.`, en: R`Dividing $1$ pair by $36$ gives $\dfrac{1}{36}$. Eleven pairs remain, so the probability is $\dfrac{1}{11}$.` },
    { k: "kiem", vi: R`$10\,000$ người, bệnh $1\%$, độ nhạy $99\%$, dương giả $5\%$: $\dfrac{99}{99+495}=\dfrac16$.`, en: R`$10\,000$ people, prevalence $1\%$, sensitivity $99\%$, false positives $5\%$: $\dfrac{99}{99+495}=\dfrac16$.` },
  ],
};

export const probabilityQuestions: Question[] = [
  {
    id: "prob-dice",
    prompt: "Gieo độc lập hai xúc xắc cân đối. Biết có ít nhất một mặt 6. Xác suất cả hai đều là 6 bằng bao nhiêu?",
    promptEn: "Two fair dice are rolled independently. Given that at least one face is 6, what is the probability that both are 6?",
    choices: [R`$\dfrac{1}{11}$`, R`$\dfrac{1}{6}$`, R`$\dfrac{1}{36}$`, R`$\dfrac{1}{2}$`],
    choicesEn: [R`$\dfrac{1}{11}$`, R`$\dfrac{1}{6}$`, R`$\dfrac{1}{36}$`, R`$\dfrac{1}{2}$`],
    answer: 0,
    hint: "Liệt kê các cặp còn lại. Mẫu không còn là 36.",
    hintEn: "List the pairs that remain. Do not divide by 6 or by 36.",
    steps: [
      R`Mẫu gốc có $36$ cặp.`,
      R`Sáu cặp có xúc xắc thứ nhất là $6$, sáu cặp có xúc xắc thứ hai là $6$. Cặp $(6; 6)$ bị đếm hai lần, nên còn $11$.`,
      R`Chỉ một cặp là cả hai mặt $6$. Xác suất $\dfrac{1}{11}$. $\dfrac{1}{6}$ là coi như đã biết đúng một viên. $\dfrac{1}{36}$ là quên điều kiện. $\dfrac{1}{2}$ là đoán.`,
    ],
    stepsEn: [
      R`The original sample has $36$ pairs.`,
      R`Six pairs have the first die equal to $6$, six have the second equal to $6$. The pair $(6, 6)$ is counted twice, so $11$ remain.`,
      R`Only one pair is double six. The probability is $\dfrac{1}{11}$. $\dfrac{1}{6}$ pretends a particular die is known. $\dfrac{1}{36}$ forgets the condition. $\dfrac{1}{2}$ is a guess.`,
    ],
  },
  {
    id: "prob-count",
    prompt: "Gieo hai xúc xắc sáu mặt đánh số từ 1 đến 6. Có bao nhiêu cặp có thứ tự chứa ít nhất một mặt 6?",
    promptEn: "Roll two dice numbered 1 through 6. How many ordered pairs contain at least one 6?",
    choices: [R`$11$`, R`$12$`, R`$6$`, R`$36$`],
    choicesEn: [R`$11$`, R`$12$`, R`$6$`, R`$36$`],
    answer: 0,
    hint: "Cộng hai nhóm, rồi trừ phần bị đếm hai lần.",
    hintEn: "Add the two lines, then subtract the pair that was counted twice.",
    steps: [
      R`Sáu cặp có xúc xắc A là $6$, sáu cặp có xúc xắc B là $6$.`,
      R`Cặp $(6; 6)$ nằm trong cả hai nhóm.`,
      R`$12 - 1 = 11$. Số $36$ là chưa thu mẫu. Số $6$ chỉ là một hàng.`,
    ],
    stepsEn: [
      R`Six pairs have die A equal to $6$, and six have die B equal to $6$.`,
      R`The pair $(6, 6)$ sits in both groups.`,
      R`$12 - 1 = 11$. The number $36$ has not yet been reduced. The number $6$ is only one line.`,
    ],
  },
  {
    id: "prob-boys",
    prompt: "Chọn ngẫu nhiên một gia đình hai con. Giả sử mỗi con có xác suất là trai bằng 1/2, độc lập với con kia. Biết có ít nhất một bé trai. Xác suất cả hai là trai bằng bao nhiêu?",
    promptEn: "Pick a two-child family at random. Assume each child independently has probability 1/2 of being a boy. Given that at least one is a boy, what is the probability that both are boys?",
    choices: [R`$\dfrac{1}{3}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{1}{4}$`, R`$\dfrac{2}{3}$`],
    choicesEn: [R`$\dfrac{1}{3}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{1}{4}$`, R`$\dfrac{2}{3}$`],
    answer: 0,
    hint: "Bốn khả năng BB, BG, GB, GG ngang nhau. Bỏ GG.",
    hintEn: "The four outcomes BB, BG, GB, GG are equally likely. Drop GG.",
    steps: [
      R`Thứ tự sinh phân biệt BG và GB.`,
      R`Biết có ít nhất một trai thì bỏ GG. Còn ba trường hợp.`,
      R`Chỉ BB là cả hai trai, nên $\dfrac{1}{3}$. $\dfrac{1}{2}$ là quên mất một trong BG và GB. $\dfrac{1}{4}$ là xác suất khi chưa có điều kiện. $\dfrac{2}{3}$ là tỉ lệ có đúng một trai.`,
    ],
    stepsEn: [
      R`Birth order distinguishes BG from GB.`,
      R`Knowing there is at least one boy drops GG. Three outcomes remain.`,
      R`Only BB is two boys, so $\dfrac{1}{3}$. $\dfrac{1}{2}$ forgets one of BG and GB. $\dfrac{1}{4}$ is the probability with no condition. $\dfrac{2}{3}$ is the share with exactly one boy.`,
    ],
  },
  {
    id: "prob-bayes",
    prompt: R`Trong $10000$ người có $1\%$ bệnh. Xét nghiệm phát hiện $99\%$ người bệnh và báo dương nhầm $5\%$ người khỏe. Chọn đều một người trong nhóm. Biết kết quả dương, xác suất người đó bệnh là bao nhiêu?`,
    promptEn: R`Of $10000$ people, $1\%$ are ill. A test detects $99\%$ of ill people and gives a false positive for $5\%$ of healthy people. Pick one person uniformly at random. Given a positive result, what is the probability the person is ill?`,
    choices: [R`$\dfrac{1}{6}$`, R`$99\%$`, R`$1\%$`, R`$95\%$`],
    choicesEn: [R`$\dfrac{1}{6}$`, R`$99\%$`, R`$1\%$`, R`$95\%$`],
    answer: 0,
    hint: "Mẫu số là số dương thật cộng số dương giả.",
    hintEn: "Count the true positives and the false positives. The denominator is their sum.",
    steps: [
      R`$1\%$ của $10000$ là $100$ người bệnh. Dương thật: $0{,}99 \cdot 100 = 99$.`,
      R`$9900$ người khỏe, $5\%$ dương giả: $495$.`,
      R`$\dfrac{99}{99+495} = \dfrac{99}{594} = \dfrac{1}{6}$. $99\%$ là độ nhạy $P(+\mid B)$ (B: bị bệnh), nhầm với $P(B\mid +)$. $1\%$ là tỉ lệ gốc, trước khi xét nghiệm. $95\%$ là độ đặc hiệu, không phải xác suất bệnh khi đã dương.`,
    ],
    stepsEn: [
      R`$1\%$ of $10000$ is $100$ ill people. True positives: $0.99 \cdot 100 = 99$.`,
      R`Of $9900$ healthy people, $5\%$ are false positives: $495$.`,
      R`$\dfrac{99}{99+495} = \dfrac{99}{594} = \dfrac{1}{6}$. $99\%$ is the sensitivity $P(+\mid B)$ (B: ill), confused with $P(B\mid +)$. $1\%$ is the base rate, before the test. $95\%$ is the specificity, not the chance of illness after a positive result.`,
    ],
  },
  {
    id: "prob-binom",
    prompt: "Tung một đồng xu cân đối 3 lần độc lập. Xác suất đúng hai mặt ngửa bằng bao nhiêu?",
    promptEn: "A fair coin is tossed independently 3 times. What is the probability of exactly two heads?",
    choices: [R`$\dfrac{3}{8}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{1}{8}$`, R`$\dfrac{2}{3}$`],
    choicesEn: [R`$\dfrac{3}{8}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{1}{8}$`, R`$\dfrac{2}{3}$`],
    answer: 0,
    hint: R`Có $C(3,2)$ dãy, mỗi dãy xác suất $\dfrac18$.`,
    hintEn: "There are C(3, 2) sequences. Each sequence has probability 1/8.",
    steps: [
      R`Mỗi lần xác suất $\dfrac{1}{2}$, nên một dãy cụ thể có xác suất $\dfrac{1}{8}$.`,
      R`Đúng hai ngửa: NNS, NSN, SNN, tức $C(3,2) = 3$ dãy.`,
      R`$\dfrac{3}{8}$. $\dfrac{1}{8}$ là chỉ một dãy. $\dfrac{1}{2}$ là xác suất một lần tung. $\dfrac{2}{3}$ là đếm “2 ngửa trong 3 lần” thành một phân số, không đếm các dãy.`,
    ],
    stepsEn: [
      R`Each toss has probability $\dfrac{1}{2}$, so one particular sequence has probability $\dfrac{1}{8}$.`,
      R`Exactly two heads: HHT, HTH, THH, that is $C(3,2) = 3$ sequences.`,
      R`$\dfrac{3}{8}$. $\dfrac{1}{8}$ is a single sequence. $\dfrac{1}{2}$ is one toss. $\dfrac{2}{3}$ reads “2 heads out of 3 tosses” as a fraction instead of counting sequences.`,
    ],
  },
  {
    id: "prob-least",
    prompt: "Tung độc lập một đồng xu cân đối ba lần. Xác suất có ít nhất một mặt ngửa bằng bao nhiêu?",
    promptEn: "Toss a fair coin independently three times. What is the probability of at least one head?",
    choices: [R`$\dfrac{7}{8}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{3}{8}$`, R`$\dfrac{1}{8}$`],
    choicesEn: [R`$\dfrac{7}{8}$`, R`$\dfrac{1}{2}$`, R`$\dfrac{3}{8}$`, R`$\dfrac{1}{8}$`],
    answer: 0,
    hint: "Lấy phần bù: xác suất không có mặt ngửa nào.",
    hintEn: "Use the complement: no heads at all.",
    steps: [
      R`Không ngửa nào nghĩa là cả ba sấp, xác suất $\dfrac{1}{8}$.`,
      R`Ít nhất một ngửa: $1 - \dfrac{1}{8} = \dfrac{7}{8}$.`,
      R`$\dfrac{3}{8}$ là đúng hai ngửa. $\dfrac{1}{8}$ là không ngửa nào, hoặc đúng ba ngửa. $\dfrac{1}{2}$ là một lần tung.`,
    ],
    stepsEn: [
      R`No heads means three tails, probability $\dfrac{1}{8}$.`,
      R`At least one head: $1 - \dfrac{1}{8} = \dfrac{7}{8}$.`,
      R`$\dfrac{3}{8}$ is exactly two heads. $\dfrac{1}{8}$ is no heads, or exactly three heads. $\dfrac{1}{2}$ is a single toss.`,
    ],
  },
];
