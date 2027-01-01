import type { Pair, PlainConcept } from "./types.ts";

const R = String.raw;
const o = (vi: string, en: string): Pair => ({ vi, en });

export const probabilityPlain: PlainConcept[] = [
  {
    id: "co-dieu-kien",
    name: o("Xác suất có điều kiện: khi đã biết thêm một điều", "Conditional probability: once you know something more"),
    idea: o(
      R`$P(A\mid B)$ là xác suất xảy ra $A$ khi đã biết chắc $B$ xảy ra. Biết $B$ rồi thì chỉ còn nhìn trong nhóm $B$, nên $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$.`,
      R`$P(A\mid B)$ is the probability of $A$ once you know for sure that $B$ happened. Knowing $B$ shrinks the world to the group $B$, so $P(A\mid B)=\dfrac{P(A\cap B)}{P(B)}$.`,
    ),
    life: o(
      R`Lớp có $40$ học sinh, $25$ bạn đi xe buýt, trong đó $10$ bạn hay đến trễ. Gặp ngẫu nhiên một bạn mà biết bạn ấy đi xe buýt, xác suất bạn ấy hay đến trễ là $\dfrac{10}{25}$: ta chỉ đếm trong $25$ bạn đi xe buýt, không đếm cả lớp $40$ bạn.`,
      R`A class has $40$ students; $25$ take the bus, and $10$ of those are often late. Meet a random student who you know takes the bus, and the chance they are often late is $\dfrac{10}{25}$: you count only among the $25$ bus riders, not the whole class of $40$.`,
    ),
    use: [
      o(R`Xác định điều đã biết, đứng sau dấu $\mid$. Đó là nhóm mới để đếm.`, R`Identify what is already known, after the bar $\mid$. That is the new group to count in.`),
      o("Đếm hoặc tính phần vừa thuộc nhóm đó vừa có điều cần hỏi.", "Count or compute the part that is in that group and also has the property asked about."),
      o("Chia cho cỡ của nhóm đã biết.", "Divide by the size of the known group."),
    ],
    worked: {
      ask: o(
        R`Một quán cà phê có $200$ khách: $120$ khách gọi cà phê, trong đó $90$ khách gọi thêm bánh; $80$ khách gọi trà sữa, trong đó $20$ khách gọi thêm bánh. Chọn ngẫu nhiên một khách có gọi bánh. Xác suất khách đó gọi cà phê là bao nhiêu?`,
        R`A cafe has $200$ customers: $120$ order coffee, and $90$ of them also order cake; $80$ order milk tea, and $20$ of them also order cake. Pick a random customer who ordered cake. What is the chance they ordered coffee?`,
      ),
      steps: [
        o(R`Điều đã biết là khách có gọi bánh: có $90+20=110$ khách như vậy.`, R`What we know is that the customer ordered cake: there are $90+20=110$ such customers.`),
        o(R`Trong $110$ khách đó, $90$ khách gọi cà phê.`, R`Of those $110$, $90$ ordered coffee.`),
        o(R`Xác suất là $\dfrac{90}{110}=\dfrac{9}{11}\approx 0{,}82$.`, R`The probability is $\dfrac{90}{110}=\dfrac{9}{11}\approx 0.82$.`),
      ],
      answer: o(R`$\dfrac{9}{11}$, khoảng $82\%$.`, R`$\dfrac{9}{11}$, about $82\%$.`),
    },
    trap: o(
      R`Đảo ngược điều kiện. Gọi $A$ là gọi cà phê, $B$ là gọi bánh. Ở ví dụ trên $P(A\mid B)=\dfrac{9}{11}$, còn $P(B\mid A)=\dfrac{90}{120}=0{,}75$: hai câu hỏi khác nhau, hai nhóm để đếm khác nhau.`,
      R`Swapping the condition. Let $A$ be ordering coffee and $B$ ordering cake. Above, $P(A\mid B)=\dfrac{9}{11}$, while $P(B\mid A)=\dfrac{90}{120}=0.75$: two different questions with two different groups to count in.`,
    ),
    check: {
      ask: o(
        R`Tung hai đồng xu. Biết rằng có ít nhất một đồng ngửa, xác suất cả hai đồng đều ngửa là bao nhiêu?`,
        R`Two coins are tossed. Given that at least one shows heads, what is the chance that both show heads?`,
      ),
      options: [o(R`$\dfrac{1}{3}$`, R`$\dfrac{1}{3}$`), o(R`$\dfrac{1}{2}$`, R`$\dfrac{1}{2}$`), o(R`$\dfrac{1}{4}$`, R`$\dfrac{1}{4}$`)],
      answer: 0,
      why: o(
        R`Nhóm đã biết có ba khả năng như nhau: ngửa ngửa, ngửa sấp, sấp ngửa. Chỉ một khả năng là cả hai ngửa, nên xác suất là $\dfrac{1}{3}$. Số $\dfrac{1}{4}$ là khi chưa biết gì thêm.`,
        R`The known group has three equally likely outcomes: heads-heads, heads-tails, tails-heads. Only one is two heads, so the chance is $\dfrac{1}{3}$. The $\dfrac{1}{4}$ is the answer before you know anything.`,
      ),
    },
    checks: [
      { expr: "Rational(90, 90 + 20)", expect: "Rational(9, 11)" },
      { expr: "floor(100*Rational(9, 11))", expect: "81" },
      { expr: "floor(100*Rational(9, 11) + Rational(1, 2))", expect: "82" },
      { expr: "Rational(90, 120)", expect: "Rational(3, 4)" },
      { expr: "Rational(1, 4)/Rational(3, 4)", expect: "Rational(1, 3)" },
    ],
  },
  {
    id: "toan-phan",
    name: o("Xác suất toàn phần: chia trường hợp rồi cộng lại", "Total probability: split into cases, then add"),
    idea: o(
      R`Khi một kết quả $A$ có thể đến theo nhiều đường, tính xác suất đi theo từng đường rồi cộng lại: $P(A)=P(B)\,P(A\mid B)+P(\overline{B})\,P(A\mid\overline{B})$. Mỗi đường được cân theo độ phổ biến của nó.`,
      R`When an outcome $A$ can come about in several ways, work out the chance along each way and add them: $P(A)=P(B)\,P(A\mid B)+P(\overline{B})\,P(A\mid\overline{B})$. Each way is weighted by how common it is.`,
    ),
    life: o(
      R`Bạn đi học bằng xe buýt $60\%$ số ngày và bằng xe đạp $40\%$ số ngày. Đi xe buýt thì $20\%$ số lần bị trễ, đi xe đạp thì $5\%$. Muốn biết một ngày bất kỳ bạn bị trễ với xác suất bao nhiêu, phải tính cả hai đường rồi cộng.`,
      R`You go to school by bus on $60\%$ of days and by bike on $40\%$. By bus you are late $20\%$ of the time, by bike $5\%$. To know the chance of being late on a random day, you work through both ways and add.`,
    ),
    use: [
      o("Liệt kê các trường hợp không trùng nhau và phủ hết mọi khả năng, rồi vẽ sơ đồ cây.", "List cases that do not overlap and cover every possibility, then draw a tree."),
      o("Trên mỗi nhánh, nhân xác suất của trường hợp với xác suất xảy ra kết quả trong trường hợp đó.", "On each branch, multiply the chance of the case by the chance of the outcome within that case."),
      o("Cộng các tích của những nhánh dẫn tới kết quả cần tìm.", "Add the products of the branches that lead to the outcome."),
    ],
    worked: {
      ask: o(R`Với số liệu đi học ở trên, xác suất một ngày bất kỳ bạn bị trễ là bao nhiêu?`, R`With the school numbers above, what is the chance of being late on a random day?`),
      steps: [
        o(R`Nhánh xe buýt: $0{,}6\cdot 0{,}2=0{,}12$.`, R`Bus branch: $0.6\cdot 0.2=0.12$.`),
        o(R`Nhánh xe đạp: $0{,}4\cdot 0{,}05=0{,}02$.`, R`Bike branch: $0.4\cdot 0.05=0.02$.`),
        o(R`Cộng lại: $0{,}12+0{,}02=0{,}14$.`, R`Add: $0.12+0.02=0.14$.`),
      ],
      answer: o(R`$0{,}14$, tức khoảng $14\%$ số ngày.`, R`$0.14$, about $14\%$ of days.`),
    },
    trap: o(
      R`Cộng thẳng $0{,}2+0{,}05$ hoặc lấy trung bình hai con số mà quên nhân với tỉ lệ số ngày của mỗi cách đi. Một mẹo kiểm: xác suất của các trường hợp ở gốc cây phải cộng lại bằng $1$.`,
      R`Adding $0.2+0.05$ directly, or averaging the two, without weighting by how often each way is used. A quick check: the chances of the cases at the root of the tree must add up to $1$.`,
    ),
    check: {
      ask: o(
        R`Máy I làm $70\%$ số sản phẩm với $2\%$ bị lỗi, máy II làm $30\%$ với $4\%$ bị lỗi. Tỉ lệ sản phẩm lỗi chung là bao nhiêu?`,
        R`Machine I makes $70\%$ of the items with $2\%$ faulty, machine II makes $30\%$ with $4\%$ faulty. What share of all items is faulty?`,
      ),
      options: [o(R`$2{,}6\%$`, R`$2.6\%$`), o(R`$6\%$`, R`$6\%$`), o(R`$3\%$`, R`$3\%$`)],
      answer: 0,
      why: o(
        R`$0{,}7\cdot 0{,}02+0{,}3\cdot 0{,}04=0{,}014+0{,}012=0{,}026$. Con số $6\%$ là cộng thẳng hai tỉ lệ lỗi, còn $3\%$ là trung bình của chúng mà không cân theo lượng hàng mỗi máy làm.`,
        R`$0.7\cdot 0.02+0.3\cdot 0.04=0.014+0.012=0.026$. The $6\%$ adds the two fault rates, and $3\%$ averages them without weighting by how much each machine makes.`,
      ),
    },
    checks: [
      { expr: "Rational(6, 10)*Rational(2, 10) + Rational(4, 10)*Rational(5, 100)", expect: "Rational(14, 100)" },
      { expr: "Rational(7, 10)*Rational(2, 100) + Rational(3, 10)*Rational(4, 100)", expect: "Rational(26, 1000)" },
    ],
  },
  {
    id: "bayes",
    name: o("Công thức Bayes: lật ngược câu hỏi", "Bayes' formula: turning the question around"),
    idea: o(
      R`Bayes trả lời câu hỏi ngược: đã thấy kết quả $A$, khả năng nó đến từ nguồn $B$ là bao nhiêu? $P(B\mid A)=\dfrac{P(B)\,P(A\mid B)}{P(A)}$, trong đó $P(A)$ tính bằng công thức xác suất toàn phần. Nói gọn: nhánh cần hỏi chia cho tổng các nhánh dẫn tới $A$.`,
      R`Bayes answers the reverse question: having seen the outcome $A$, how likely is it that it came from source $B$? $P(B\mid A)=\dfrac{P(B)\,P(A\mid B)}{P(A)}$, where $P(A)$ comes from total probability. In short: the branch you ask about divided by all branches that lead to $A$.`,
    ),
    life: o(
      R`Một loại que thử nhanh: bệnh hiếm, chỉ $1\%$ số người mắc. Que phát hiện đúng $90\%$ người bệnh nhưng cũng báo nhầm dương tính cho $5\%$ người khỏe. Thử ra dương tính thì khả năng thật sự mắc bệnh chỉ khoảng $15\%$, vì người khỏe đông hơn rất nhiều nên số lần báo nhầm lấn át.`,
      R`A quick test for a rare illness that only $1\%$ of people have. It catches $90\%$ of sick people but also wrongly flags $5\%$ of healthy ones. A positive result means only about a $15\%$ chance of really being ill, because healthy people are so much more numerous that the false alarms swamp the true ones.`,
    ),
    use: [
      o("Vẽ các nhánh như ở công thức xác suất toàn phần.", "Draw the branches as for total probability."),
      o("Cộng tất cả các nhánh dẫn tới kết quả đã thấy.", "Add up every branch that leads to the outcome you saw."),
      o("Lấy nhánh của nguồn cần hỏi chia cho tổng đó. Mẹo: tưởng tượng 10 000 người rồi đếm số người, dễ hơn nhân số thập phân.", "Divide the branch of the source you ask about by that total. Tip: imagine 10,000 people and count heads instead of multiplying decimals."),
    ],
    worked: {
      ask: o(R`Với que thử ở trên, một người thử ra dương tính. Xác suất người đó thật sự mắc bệnh là bao nhiêu?`, R`With the test above, someone tests positive. What is the chance they are really ill?`),
      steps: [
        o(R`Trong $10\,000$ người có $100$ người bệnh, que báo đúng $90$ người.`, R`Of $10\,000$ people, $100$ are ill, and the test flags $90$ of them.`),
        o(R`Có $9\,900$ người khỏe, que báo nhầm $5\%$ tức $495$ người.`, R`There are $9\,900$ healthy people, and $5\%$ of them, that is $495$, are wrongly flagged.`),
        o(R`Số người dương tính là $90+495=585$, trong đó $90$ người thật sự bệnh: $\dfrac{90}{585}=\dfrac{2}{13}\approx 0{,}15$.`, R`The positives number $90+495=585$, of whom $90$ are really ill: $\dfrac{90}{585}=\dfrac{2}{13}\approx 0.15$.`),
      ],
      answer: o(R`$\dfrac{2}{13}$, khoảng $15\%$.`, R`$\dfrac{2}{13}$, about $15\%$.`),
    },
    trap: o(
      "Nghĩ rằng que đúng 90% thì dương tính nghĩa là 90% có bệnh. Đó là nhầm «xác suất dương tính khi có bệnh» với «xác suất có bệnh khi đã dương tính». Con số thứ hai còn phụ thuộc bệnh hiếm hay phổ biến.",
      "Thinking that a test that is 90% right means a positive result is 90% likely to be illness. That confuses «the chance of a positive when ill» with «the chance of being ill when positive». The second number also depends on how rare the illness is.",
    ),
    check: {
      ask: o(
        R`Với hai máy ở phần trước (máy I làm $70\%$, lỗi $2\%$; máy II làm $30\%$, lỗi $4\%$), lấy ra một sản phẩm lỗi. Xác suất nó do máy II làm là bao nhiêu?`,
        R`With the two machines from before (machine I makes $70\%$, $2\%$ faulty; machine II makes $30\%$, $4\%$ faulty), you pick a faulty item. What is the chance machine II made it?`,
      ),
      options: [o(R`$\dfrac{6}{13}$`, R`$\dfrac{6}{13}$`), o(R`$0{,}04$`, R`$0.04$`), o(R`$0{,}3$`, R`$0.3$`)],
      answer: 0,
      why: o(
        R`Nhánh máy II là $0{,}3\cdot 0{,}04=0{,}012$, tổng các nhánh lỗi là $0{,}026$, nên xác suất là $\dfrac{0{,}012}{0{,}026}=\dfrac{6}{13}$. Số $0{,}04$ là xác suất lỗi khi đã biết là máy II, còn $0{,}3$ là khi chưa biết sản phẩm có lỗi.`,
        R`Machine II's branch is $0.3\cdot 0.04=0.012$ and all faulty branches total $0.026$, so the chance is $\dfrac{0.012}{0.026}=\dfrac{6}{13}$. The $0.04$ is the fault rate given machine II, and $0.3$ is the answer before you know the item is faulty.`,
      ),
    },
    checks: [
      { expr: "Rational(1, 100)*Rational(9, 10)/(Rational(1, 100)*Rational(9, 10) + Rational(99, 100)*Rational(5, 100))", expect: "Rational(2, 13)" },
      { expr: "Rational(90, 90 + 495)", expect: "Rational(2, 13)" },
      { expr: "9900*Rational(5, 100)", expect: "495" },
      { expr: "floor(100*Rational(2, 13))", expect: "15" },
      { expr: "Rational(3, 10)*Rational(4, 100)/Rational(26, 1000)", expect: "Rational(6, 13)" },
    ],
  },
];
