/**
 * Kinh tế theo mạch Giáo dục kinh tế và pháp luật lớp 10–12 (GDPT 2018): thị trường và giá, thuế,
 * tín dụng và lãi suất thực, tài chính cá nhân, lạm phát và thất nghiệp, tăng trưởng, bảo hiểm,
 * kế hoạch kinh doanh. Phần định nghĩa bám sách giáo khoa; số liệu trong bài là số tự đặt để luyện tính,
 * không phải số liệu thống kê hay lời khuyên đầu tư. Mỗi đáp số được kiểm bằng SymPy.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const kinhTe: ChuyenDe[] = [
  {
    id: "thi-truong-gia-ca",
    area: "kinh-te",
    title: ["Lớp 10–11 · Chủ thể kinh tế, thị trường, cung cầu và giá cả", "Grades 10–11 · Economic agents, markets, supply, demand and prices"],
    giaiThich: {
      vi: [
        R`Sách giáo khoa chia chủ thể kinh tế theo vai trò: chủ thể sản xuất, chủ thể tiêu dùng, chủ thể trung gian (ngân hàng, môi giới, sàn thương mại điện tử) và Nhà nước. Một hộ gia đình có thể vừa sản xuất vừa tiêu dùng. Thị trường có ba chức năng: thừa nhận giá trị hàng hóa, cung cấp thông tin, điều tiết và kích thích sản xuất.`,
        R`Cầu là lượng hàng người mua muốn mua và có khả năng thanh toán ở mỗi mức giá; cung là lượng người bán muốn bán và có khả năng bán. Giá tăng làm lượng cầu giảm, đó là đi dọc đường cầu. Còn thu nhập, thị hiếu hay giá hàng thay thế thay đổi thì cả đường cầu dịch chuyển. Cầu tăng làm giá và lượng cân bằng cùng tăng; cung giảm làm giá tăng nhưng lượng giảm.`,
        R`Giá là tín hiệu của sự khan hiếm. Nếu ép giá trần thấp hơn giá cân bằng, lượng cầu vượt lượng cung: hàng thiếu, phải xếp hàng hoặc xuất hiện chợ đen; sự khan hiếm không mất đi mà đổi hình thức. Vì vậy Nhà nước thường dùng bình ổn, công khai giá và hỗ trợ có mục tiêu thay vì ép giá cứng.`,
      ],
      en: [
        R`The textbook groups economic agents by role: producers, consumers, intermediaries (banks, brokers, e-commerce platforms) and the State. One household can both produce and consume. Markets have three functions: confirming the value of goods, providing information, and regulating and spurring production.`,
        R`Demand is how much buyers want and can afford to buy at each price; supply is how much sellers want and are able to sell. A higher price lowers the quantity demanded, a move along the demand curve. Changes in income, tastes or the price of substitutes shift the whole curve. Rising demand raises both equilibrium price and quantity; falling supply raises the price but lowers the quantity.`,
        R`Price signals scarcity. A price ceiling below equilibrium makes quantity demanded exceed quantity supplied: shortages, queues or black markets appear, and scarcity changes form rather than disappearing. So governments usually stabilise prices, publish them and give targeted support rather than fixing prices rigidly.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao vé máy bay dịp Tết đắt, vì sao giá thịt lợn tăng sau dịch bệnh, vì sao giá xe công nghệ tăng giờ cao điểm, và trả lời câu hỏi chủ thể, cung cầu trong đề Kinh tế và pháp luật.",
      "Understand why Tet flights are expensive, why pork prices rise after an outbreak and why ride-hailing surges at rush hour, and answer the agents and supply–demand questions in economics and law exams.",
    ],
    kyNang: [
      "Phân biệt đi dọc đường với dịch chuyển đường, giải hệ hai phương trình bậc nhất và đọc kết quả bằng lời.",
      "Tell a movement along a curve from a shift of the curve, solve two linear equations and explain the result in words.",
    ],
    luyen: [
      {
        q: R`Cầu $Q_d=120-4p$ và cung $Q_s=20+6p$ ($p$ tính bằng nghìn đồng, $Q$ tính bằng sản phẩm). Tìm điểm cân bằng. Thu nhập tăng làm cầu thành $Q_d=140-4p$; điểm cân bằng mới là bao nhiêu?`,
        qEn: R`Demand is $Q_d=120-4p$ and supply $Q_s=20+6p$ ($p$ in thousands of VND, $Q$ in units). Find the equilibrium. Higher incomes shift demand to $Q_d=140-4p$; what is the new equilibrium?`,
        answer: R`Ban đầu giá $10$ nghìn đồng, lượng $80$. Sau khi cầu tăng: giá $12$ nghìn đồng, lượng $92$; cả giá lẫn lượng đều tăng.`,
        answerEn: R`Initially price $10$ thousand VND, quantity $80$. After demand rises: price $12$ thousand, quantity $92$; both rise.`,
        steps: [
          R`Ban đầu: $120-4p=20+6p$ nên $p=10$ và $Q=80$.`,
          R`Sau khi cầu dịch chuyển: $140-4p=20+6p$ nên $p=12$ và $Q=92$.`,
        ],
        stepsEn: [
          R`Initially: $120-4p=20+6p$, so $p=10$ and $Q=80$.`,
          R`After the shift: $140-4p=20+6p$, so $p=12$ and $Q=92$.`,
        ],
        checks: [
          { expr: "solve(Eq(120-4*p, 20+6*p), p)[0]", expect: "10" },
          { expr: "20 + 6*solve(Eq(140-4*p, 20+6*p), p)[0]", expect: "92" },
        ],
      },
      {
        q: R`Với $Q_d=100-2p$ và $Q_s=10+p$, Nhà nước đặt giá trần $20$ nghìn đồng. Tính lượng thiếu hụt.`,
        qEn: R`With $Q_d=100-2p$ and $Q_s=10+p$, the government sets a price ceiling of $20$ thousand VND. Find the shortage.`,
        answer: R`Thiếu $30$ sản phẩm (giá cân bằng là $30$ nghìn đồng).`,
        answerEn: R`A shortage of $30$ units (the equilibrium price is $30$ thousand VND).`,
        steps: [
          R`Cân bằng: $100-2p=10+p$ nên $p=30$, cao hơn giá trần.`,
          R`Ở giá $20$: lượng cầu $60$, lượng cung $30$, thiếu $30$ sản phẩm.`,
        ],
        stepsEn: [
          R`Equilibrium: $100-2p=10+p$, so $p=30$, above the ceiling.`,
          R`At a price of $20$: quantity demanded $60$, supplied $30$, a shortage of $30$.`,
        ],
        checks: [
          { expr: "solve(Eq(100-2*p, 10+p), p)[0]", expect: "30" },
          { expr: "(100-2*20) - (10+20)", expect: "30" },
        ],
      },
    ],
  },
  {
    id: "ngan-sach-thue",
    area: "kinh-te",
    title: ["Lớp 10 · Ngân sách nhà nước và thuế", "Grade 10 · The state budget and taxes"],
    giaiThich: {
      vi: [
        R`Ngân sách nhà nước là toàn bộ các khoản thu, chi của Nhà nước được dự toán và thực hiện trong một thời gian nhất định, do Quốc hội quyết định. Ngân sách không hoàn trả trực tiếp cho từng người nộp mà dùng cho lợi ích chung: đường sá, trường học, quốc phòng, an sinh.`,
        R`Thuế là khoản nộp bắt buộc theo luật. Thuế trực thu đánh vào thu nhập, người nộp cũng là người chịu (thu nhập cá nhân, thu nhập doanh nghiệp). Thuế gián thu cộng vào giá hàng, doanh nghiệp nộp nhưng người tiêu dùng chịu (giá trị gia tăng, tiêu thụ đặc biệt, xuất nhập khẩu). Câu "thuế là giá của dịch vụ công" chỉ là cách ví von, không phải định nghĩa.`,
        R`Vì sao thuế phải bắt buộc? Hàng hóa công như đèn đường không loại trừ được người không trả tiền, nên nếu tự nguyện thì ai cũng muốn đi nhờ. Thuế gián thu dễ thu nhưng có thể lũy thoái: cùng một khoản thuế chiếm tỉ lệ thu nhập lớn hơn ở người nghèo. Thuế thu nhập cá nhân theo biểu lũy tiến từng phần giúp phân phối lại.`,
      ],
      en: [
        R`The state budget is all the government's planned and executed revenue and spending over a set period, decided by the National Assembly. It is not repaid to individual taxpayers but funds shared needs: roads, schools, defence, social protection.`,
        R`A tax is a compulsory payment set by law. Direct taxes fall on income and the payer bears them (personal and corporate income tax). Indirect taxes are added to prices: firms pay them but consumers bear them (value-added, special consumption, import and export duties). Calling tax "the price of public services" is a metaphor, not a definition.`,
        R`Why must tax be compulsory? Public goods such as street lights cannot exclude people who do not pay, so voluntary payment invites free riding. Indirect taxes are easy to collect but can be regressive: the same tax is a larger share of a poor person's income. A progressive personal income tax schedule helps redistribute.`,
      ],
    },
    ungDung: [
      "Đọc dòng thuế trên hóa đơn điện tử, hiểu ai thật sự trả thuế khi giá xăng hay thuốc lá tăng, và phân biệt trực thu với gián thu trong câu Đúng/Sai của đề thi.",
      "Read the tax line on an e-invoice, see who really pays when fuel or tobacco taxes rise, and tell direct from indirect taxes in true/false exam items.",
    ],
    kyNang: [
      "Tính phần trăm trên giá trước thuế, so sánh gánh nặng theo tỉ lệ thu nhập và phân biệt người nộp với người chịu.",
      "Compute percentages on pre-tax prices, compare burdens as shares of income and separate who pays from who bears.",
    ],
    luyen: [
      {
        q: R`Một món hàng giá chưa thuế $500$ nghìn đồng, thuế giá trị gia tăng giả định $10\%$. Người mua trả bao nhiêu? Ai nộp và ai chịu khoản thuế này?`,
        qEn: R`An item costs $500$ thousand VND before tax, with an assumed value-added tax of $10\%$. How much does the buyer pay? Who pays this tax and who bears it?`,
        answer: R`Người mua trả $550$ nghìn đồng. Cửa hàng nộp $50$ nghìn đồng thuế, nhưng người mua là người chịu.`,
        answerEn: R`The buyer pays $550$ thousand VND. The shop remits the $50$ thousand of tax, but the buyer bears it.`,
        steps: [
          R`Tiền thuế: $500\cdot10\%=50$ nghìn đồng, giá thanh toán $550$ nghìn đồng.`,
          R`Đây là thuế gián thu: doanh nghiệp nộp hộ vào ngân sách, người tiêu dùng chịu qua giá.`,
        ],
        stepsEn: [
          R`Tax: $500\cdot10\%=50$ thousand VND, so the price paid is $550$ thousand.`,
          R`This is an indirect tax: the business remits it to the budget and the consumer bears it through the price.`,
        ],
        checks: [{ expr: "500*(1+Rational(10,100))", expect: "550" }],
      },
      {
        q: R`Hai người có thu nhập $5$ triệu và $50$ triệu đồng mỗi tháng cùng mua một nhu yếu phẩm và chịu $100$ nghìn đồng thuế gián thu trong tháng. Khoản thuế này chiếm bao nhiêu phần trăm thu nhập mỗi người?`,
        qEn: R`Two people earning $5$ million and $50$ million VND a month buy the same necessity and bear $100$ thousand VND of indirect tax in the month. What share of each income is this tax?`,
        answer: R`Lần lượt $2\%$ và $0{,}2\%$: thuế gián thu đè nặng hơn lên người thu nhập thấp.`,
        answerEn: R`$2\%$ and $0.2\%$ respectively: the indirect tax weighs more on the lower income.`,
        steps: [
          R`Người thứ nhất: $0{,}1/5=2\%$. Người thứ hai: $0{,}1/50=0{,}2\%$.`,
          R`Cùng một số tiền thuế nhưng tỉ lệ gấp $10$ lần, đó là tính lũy thoái.`,
        ],
        stepsEn: [
          R`First person: $0.1/5=2\%$. Second: $0.1/50=0.2\%$.`,
          R`The same tax amount is a ten times larger share for the first, which is what regressive means.`,
        ],
        checks: [
          { expr: "Rational(1,10)/5", expect: "Rational(2,100)" },
          { expr: "(Rational(1,10)/5)/(Rational(1,10)/50)", expect: "10" },
        ],
      },
    ],
  },
  {
    id: "tin-dung-lai-thuc",
    area: "kinh-te",
    title: ["Lớp 10 · Tín dụng, lãi suất danh nghĩa và lãi suất thực", "Grade 10 · Credit, nominal and real interest rates"],
    giaiThich: {
      vi: [
        R`Tín dụng là quan hệ giữa người cho vay và người vay, trong đó người vay được dùng một lượng vốn trong thời gian nhất định và phải hoàn trả cả gốc lẫn lãi. Tín dụng dựa trên lòng tin, có tính tạm thời và có kỳ hạn. Các dịch vụ thường gặp: vay tín chấp, vay thế chấp, mua trả góp, thẻ tín dụng.`,
        R`Lãi suất ghi trên hợp đồng là lãi suất danh nghĩa $i$. Khi giá cả tăng với tỉ lệ lạm phát $\pi$, sức mua thật của tiền thay đổi theo lãi suất thực $r=\dfrac{1+i}{1+\pi}-1$, xấp xỉ $i-\pi$ khi các tỉ lệ nhỏ. Gửi tiền với lãi danh nghĩa dương vẫn có thể mất sức mua nếu lạm phát cao hơn.`,
        R`Lãi tính theo tháng nghe nhỏ nhưng cộng dồn thành rất lớn: $10\%$ mỗi tháng ghép lãi trong một năm là $(1{,}1)^{12}-1\approx213{,}8\%$. Bộ luật Dân sự 2015, Điều 468, giới hạn lãi suất thỏa thuận trong vay dân sự ở mức $20\%$ một năm; tổ chức tín dụng theo quy định riêng. Trước khi vay, hãy đổi mọi khoản phí ra lãi suất năm để so sánh.`,
      ],
      en: [
        R`Credit is a relationship in which a borrower uses a lender's money for a set time and repays principal plus interest. It rests on trust, is temporary and has a term. Common services: unsecured loans, mortgages, instalment purchases and credit cards.`,
        R`The rate in a contract is the nominal rate $i$. With inflation $\pi$, the real purchasing power of money changes at the real rate $r=\dfrac{1+i}{1+\pi}-1$, roughly $i-\pi$ when rates are small. A deposit with a positive nominal rate can still lose purchasing power if inflation is higher.`,
        R`Monthly interest sounds small but compounds hugely: $10\%$ a month compounded for a year is $(1.1)^{12}-1\approx213.8\%$. Vietnam's 2015 Civil Code, Article 468, caps agreed interest in civil loans at $20\%$ a year; credit institutions follow separate rules. Before borrowing, convert every fee into an annual rate to compare.`,
      ],
    },
    ungDung: [
      "Biết khoản tiết kiệm có thật sự giữ được sức mua không, nhận ra ứng dụng cho vay nhanh lãi cắt cổ, và so sánh trả góp với trả ngay.",
      "Tell whether savings really keep their purchasing power, spot predatory quick-loan apps and compare paying in instalments with paying up front.",
    ],
    kyNang: [
      "Chia hai hệ số tăng trưởng thay vì trừ hai tỉ lệ, làm việc với lũy thừa và đổi lãi suất theo kỳ ra lãi suất năm.",
      "Divide two growth factors instead of subtracting rates, work with powers and convert a periodic rate to an annual one.",
    ],
    luyen: [
      {
        q: R`Gửi $100$ triệu đồng kỳ hạn $1$ năm với lãi suất $6\%$, trong năm lạm phát $4\%$. Tính lãi suất thực và sức mua của khoản tiền sau $1$ năm theo giá đầu năm.`,
        qEn: R`Deposit $100$ million VND for $1$ year at $6\%$ while inflation is $4\%$. Find the real interest rate and the purchasing power after $1$ year at start-of-year prices.`,
        answer: R`Lãi suất thực khoảng $1{,}92\%$; sức mua khoảng $101{,}92$ triệu đồng theo giá đầu năm.`,
        answerEn: R`The real rate is about $1.92\%$; purchasing power about $101.92$ million VND at start-of-year prices.`,
        steps: [
          R`Hệ số thực: $\dfrac{1{,}06}{1{,}04}=\dfrac{53}{52}\approx1{,}0192$, nên lãi suất thực khoảng $1{,}92\%$.`,
          R`Sức mua: $106/1{,}04\approx101{,}92$ triệu đồng. Cách trừ xấp xỉ $6\%-4\%=2\%$ cho kết quả hơi cao.`,
        ],
        stepsEn: [
          R`Real factor: $\dfrac{1.06}{1.04}=\dfrac{53}{52}\approx1.0192$, so the real rate is about $1.92\%$.`,
          R`Purchasing power: $106/1.04\approx101.92$ million VND. The shortcut $6\%-4\%=2\%$ is slightly high.`,
        ],
        checks: [{ expr: "Rational(106,100)/Rational(104,100)", expect: "Rational(53,52)" }],
      },
      {
        q: R`Một ứng dụng cho vay thu tổng phí và lãi $10\%$ mỗi tháng, ghép vào nợ. Lãi suất năm tương đương là bao nhiêu? So với mức trần $20\%$ một năm trong vay dân sự thì gấp bao nhiêu lần?`,
        qEn: R`A lending app charges fees plus interest of $10\%$ a month, added to the debt. What is the equivalent annual rate, and how many times the $20\%$ civil-loan cap is it?`,
        answer: R`Khoảng $213{,}8\%$ một năm, gấp hơn $10$ lần mức trần $20\%$.`,
        answerEn: R`About $213.8\%$ a year, more than $10$ times the $20\%$ cap.`,
        steps: [
          R`Hệ số sau $12$ tháng: $1{,}1^{12}\approx3{,}138$, tức lãi năm khoảng $213{,}8\%$.`,
          R`Chia cho $20\%$: $213{,}8/20\approx10{,}7$ lần.`,
        ],
        stepsEn: [
          R`Factor after $12$ months: $1.1^{12}\approx3.138$, an annual rate of about $213.8\%$.`,
          R`Divide by $20\%$: $213.8/20\approx10.7$ times.`,
        ],
        checks: [{ expr: "floor((Rational(11,10)**12 - 1)*1000)", expect: "2138" }, { expr: "floor((Rational(11,10)**12 - 1)*100/20)", expect: "10" }],
      },
    ],
  },
  {
    id: "ke-hoach-tai-chinh",
    area: "kinh-te",
    title: ["Lớp 10 và 12 · Kế hoạch tài chính cá nhân và quản lý thu chi gia đình", "Grades 10 and 12 · Personal financial planning and household budgeting"],
    giaiThich: {
      vi: [
        R`Kế hoạch tài chính cá nhân là bản kế hoạch quản lý thu, chi, tiết kiệm và đầu tư để đạt mục tiêu của bản thân. Theo thời gian có kế hoạch ngắn hạn (dưới $3$ tháng), trung hạn ($3$ đến $6$ tháng) và dài hạn (trên $6$ tháng). Các bước: đặt mục tiêu cụ thể, đo được, có hạn chót; ghi lại thu chi thật; lập kế hoạch; thực hiện; đánh giá và điều chỉnh.`,
        R`Một quy tắc dễ nhớ là $50/30/20$: khoảng $50\%$ thu nhập cho nhu cầu thiết yếu, $30\%$ cho mong muốn, $20\%$ để tiết kiệm. Trước khi mua tài sản biến động mạnh, nên có quỹ dự phòng khoảng $3$ đến $6$ tháng chi tiêu thiết yếu và trả xong các khoản nợ lãi cao.`,
        R`Trong gia đình, quản lý thu chi là cân đối các khoản thu (lương, kinh doanh, trợ cấp) với các khoản chi thiết yếu, không thiết yếu và tiết kiệm. Bàn bạc công khai giúp mọi người hiểu giới hạn chung và giảm chi tiêu bốc đồng. Học sinh có thể góp phần bằng cách ghi chép và chi tiêu có kế hoạch.`,
      ],
      en: [
        R`A personal financial plan manages income, spending, saving and investing to reach your own goals. By horizon there are short-term plans (under $3$ months), medium-term ($3$ to $6$ months) and long-term (over $6$ months). Steps: set specific, measurable, time-bound goals; record real income and spending; plan; carry it out; review and adjust.`,
        R`An easy rule is $50/30/20$: about $50\%$ of income for needs, $30\%$ for wants and $20\%$ for saving. Before buying highly volatile assets, build an emergency fund of about $3$ to $6$ months of essential spending and pay off high-interest debt.`,
        R`At home, budgeting balances income (wages, business, benefits) against essential spending, non-essential spending and saving. Talking openly helps everyone understand shared limits and cuts impulse buying. Students can help by keeping records and spending to a plan.`,
      ],
    },
    ungDung: [
      "Tự lập ngân sách tháng từ tiền tiêu vặt hay lương làm thêm, biết mất bao lâu để có quỹ dự phòng, và tránh dồn tiền vào tài sản rủi ro khi chưa có khoản dự phòng.",
      "Build a monthly budget from pocket money or a part-time wage, know how long an emergency fund takes, and avoid pouring money into risky assets before having one.",
    ],
    kyNang: [
      "Chia một tổng theo tỉ lệ phần trăm, đặt mục tiêu bằng con số và tính thời gian cần để đạt mục tiêu.",
      "Split a total by percentages, set goals as numbers and work out the time needed to reach them.",
    ],
    luyen: [
      {
        q: R`Thu nhập $8$ triệu đồng mỗi tháng chia theo quy tắc $50/30/20$. Mỗi phần bao nhiêu? Nếu muốn có quỹ dự phòng bằng $3$ tháng chi thiết yếu chỉ từ phần tiết kiệm thì cần bao nhiêu tháng?`,
        qEn: R`An income of $8$ million VND a month is split by the $50/30/20$ rule. How much goes to each part? If an emergency fund of $3$ months of needs is built only from savings, how many months does it take?`,
        answer: R`Thiết yếu $4$ triệu, mong muốn $2{,}4$ triệu, tiết kiệm $1{,}6$ triệu; quỹ $12$ triệu cần $7{,}5$ tháng, tức khoảng $8$ tháng.`,
        answerEn: R`Needs $4$ million, wants $2.4$ million, savings $1.6$ million; the $12$ million fund takes $7.5$ months, so about $8$ months.`,
        steps: [
          R`Ba phần: $8\cdot0{,}5=4$; $8\cdot0{,}3=2{,}4$; $8\cdot0{,}2=1{,}6$ triệu đồng.`,
          R`Quỹ dự phòng: $3\cdot4=12$ triệu. Thời gian: $12/1{,}6=7{,}5$, cần tròn lên $8$ tháng.`,
        ],
        stepsEn: [
          R`Three parts: $8\cdot0.5=4$; $8\cdot0.3=2.4$; $8\cdot0.2=1.6$ million VND.`,
          R`Emergency fund: $3\cdot4=12$ million. Time: $12/1.6=7.5$, rounded up to $8$ months.`,
        ],
        checks: [
          { expr: "8*Rational(3,10)", expect: "Rational(24,10)" },
          { expr: "3*8*Rational(1,2)/(8*Rational(2,10))", expect: "Rational(15,2)" },
        ],
      },
      {
        q: R`Bạn muốn mua chiếc máy tính $15$ triệu đồng sau $10$ tháng, hiện đã có $3$ triệu. Mỗi tháng cần để dành bao nhiêu? Đây là kế hoạch ngắn, trung hay dài hạn theo sách giáo khoa?`,
        qEn: R`You want a $15$ million VND laptop in $10$ months and already have $3$ million. How much must you save each month? Is this a short-, medium- or long-term plan by the textbook?`,
        answer: R`Cần để dành $1{,}2$ triệu đồng mỗi tháng; đây là kế hoạch dài hạn vì trên $6$ tháng.`,
        answerEn: R`Save $1.2$ million VND a month; it is a long-term plan because it is over $6$ months.`,
        steps: [
          R`Còn thiếu $15-3=12$ triệu đồng.`,
          R`Chia đều $10$ tháng: $12/10=1{,}2$ triệu mỗi tháng. Thời gian $10$ tháng vượt $6$ tháng nên là dài hạn.`,
        ],
        stepsEn: [
          R`Still needed: $15-3=12$ million VND.`,
          R`Spread over $10$ months: $12/10=1.2$ million a month. Ten months exceeds $6$, so it is long-term.`,
        ],
        checks: [{ expr: "(15-3)/10", expect: "Rational(6,5)" }],
      },
    ],
  },
  {
    id: "lam-phat-that-nghiep",
    area: "kinh-te",
    title: ["Lớp 11 · Lạm phát và thất nghiệp", "Grade 11 · Inflation and unemployment"],
    giaiThich: {
      vi: [
        R`Lạm phát là sự tăng lên liên tục của mức giá chung, đo bằng chỉ số giá tiêu dùng CPI. Tỉ lệ lạm phát $=\dfrac{\text{CPI}_1-\text{CPI}_0}{\text{CPI}_0}$. Theo mức độ: lạm phát vừa phải dưới $10\%$ một năm, phi mã từ $10\%$ đến dưới $1000\%$, siêu lạm phát từ $1000\%$ trở lên. Giá một mặt hàng tăng chưa phải là lạm phát.`,
        R`Nguyên nhân thường gặp: cầu kéo (tổng cầu tăng vượt khả năng cung), chi phí đẩy (giá đầu vào như xăng dầu, nguyên liệu nhập tăng) và cung tiền tăng quá mức. Lạm phát làm giảm sức mua, có lợi cho người vay lãi cố định và bất lợi cho người gửi tiết kiệm, người hưởng lương cứng.`,
        R`Thất nghiệp là tình trạng người có khả năng lao động, muốn làm việc nhưng chưa tìm được việc. Học sinh hay người nghỉ hưu không tìm việc thì không tính. Tỉ lệ thất nghiệp bằng số người thất nghiệp chia cho lực lượng lao động (người có việc cộng người thất nghiệp). Theo nguồn gốc có thất nghiệp tạm thời (đang chuyển việc, mới ra trường), cơ cấu (kỹ năng không khớp nhu cầu) và chu kỳ (kinh tế suy giảm).`,
      ],
      en: [
        R`Inflation is a sustained rise in the general price level, measured by the consumer price index (CPI). The inflation rate is $\dfrac{\text{CPI}_1-\text{CPI}_0}{\text{CPI}_0}$. By severity: moderate inflation is under $10\%$ a year, galloping from $10\%$ to under $1000\%$, and hyperinflation $1000\%$ or more. One product getting dearer is not inflation.`,
        R`Common causes: demand-pull (total demand outruns supply capacity), cost-push (input prices such as fuel or imported materials rise) and excessive money growth. Inflation cuts purchasing power, helps fixed-rate borrowers and hurts savers and people on fixed wages.`,
        R`Unemployment means people able and willing to work cannot find a job. Students or retirees who are not looking do not count. The unemployment rate is the number unemployed divided by the labour force (employed plus unemployed). By cause there is frictional unemployment (between jobs, new graduates), structural (skills do not match demand) and cyclical (economic downturn).`,
      ],
    },
    ungDung: [
      "Đọc thông cáo giá hằng tháng và biết con số ấy nói gì về túi tiền của mình, phân biệt các loại thất nghiệp khi chọn ngành học, và trả lời câu phân loại trong đề.",
      "Read the monthly price release and know what it means for your own spending, tell types of unemployment apart when choosing a field of study, and answer classification items on the exam.",
    ],
    kyNang: [
      "Tính tỉ lệ thay đổi từ chỉ số, xếp loại theo ngưỡng và xác định đúng mẫu số của một tỉ lệ.",
      "Compute a rate of change from an index, classify by thresholds and pick the right denominator for a ratio.",
    ],
    luyen: [
      {
        q: R`CPI tăng từ $100$ lên $104{,}5$ trong một năm. Tính tỉ lệ lạm phát và xếp loại theo sách giáo khoa. Nếu năm sau CPI lên $115$ thì tỉ lệ lạm phát năm sau là bao nhiêu?`,
        qEn: R`The CPI rises from $100$ to $104.5$ in a year. Find the inflation rate and classify it by the textbook. If the CPI reaches $115$ the next year, what is that year's inflation?`,
        answer: R`Năm đầu $4{,}5\%$, lạm phát vừa phải. Năm sau khoảng $10{,}05\%$, đã sang mức phi mã.`,
        answerEn: R`First year $4.5\%$, moderate. Next year about $10.05\%$, now galloping.`,
        steps: [
          R`Năm đầu: $(104{,}5-100)/100=4{,}5\%$, dưới $10\%$ nên vừa phải.`,
          R`Năm sau tính trên CPI mới: $(115-104{,}5)/104{,}5\approx10{,}05\%$. Lấy $115-100=15\%$ là sai mốc.`,
        ],
        stepsEn: [
          R`First year: $(104.5-100)/100=4.5\%$, under $10\%$ so moderate.`,
          R`Next year uses the new CPI as base: $(115-104.5)/104.5\approx10.05\%$. Using $115-100=15\%$ takes the wrong base.`,
        ],
        checks: [
          { expr: "(Rational(1045,10)-100)/100", expect: "Rational(45,1000)" },
          { expr: "(115-Rational(1045,10))/Rational(1045,10)", expect: "Rational(21,209)" },
        ],
      },
      {
        q: R`Một tỉnh có $2$ triệu người trong lực lượng lao động, trong đó $1{,}956$ triệu người có việc làm. Tính tỉ lệ thất nghiệp. Một kỹ sư mới tốt nghiệp đang nộp hồ sơ thuộc loại thất nghiệp nào?`,
        qEn: R`A province has $2$ million people in the labour force, of whom $1.956$ million are employed. Find the unemployment rate. Which type is a new engineering graduate sending out applications?`,
        answer: R`Tỉ lệ thất nghiệp $2{,}2\%$; kỹ sư mới ra trường thuộc thất nghiệp tạm thời.`,
        answerEn: R`The unemployment rate is $2.2\%$; the new graduate is frictionally unemployed.`,
        steps: [
          R`Số người thất nghiệp: $2-1{,}956=0{,}044$ triệu, tỉ lệ $0{,}044/2=2{,}2\%$.`,
          R`Người mới ra trường đang tìm việc phù hợp là thất nghiệp tạm thời; nếu kỹ năng không khớp nhu cầu thì mới là cơ cấu.`,
        ],
        stepsEn: [
          R`Unemployed: $2-1.956=0.044$ million, a rate of $0.044/2=2.2\%$.`,
          R`A graduate looking for a suitable job is frictionally unemployed; it is structural only if skills do not match demand.`,
        ],
        checks: [{ expr: "(2-Rational(1956,1000))/2", expect: "Rational(22,1000)" }],
      },
    ],
  },
  {
    id: "tang-truong-phat-trien",
    area: "kinh-te",
    title: ["Lớp 12 · Tăng trưởng, phát triển kinh tế và hội nhập", "Grade 12 · Economic growth, development and integration"],
    giaiThich: {
      vi: [
        R`Tăng trưởng kinh tế là sự gia tăng quy mô sản lượng, đo bằng GDP hoặc GNI (tổng và bình quân đầu người). GDP tính giá trị sản xuất trên lãnh thổ; GNI cộng thêm thu nhập ròng từ nước ngoài, nên khi lợi nhuận doanh nghiệp nước ngoài chuyển về nước họ nhiều thì GNI có thể thấp hơn GDP.`,
        R`Phát triển kinh tế là tăng trưởng gắn với chuyển dịch cơ cấu hợp lý và tiến bộ xã hội (thu nhập, giáo dục, y tế, công bằng). Phát triển bền vững kết hợp hài hòa ba trụ cột kinh tế, xã hội và môi trường. Có thể tăng trưởng mà chưa phát triển, ví dụ khi ô nhiễm tăng và chênh lệch giàu nghèo nới rộng.`,
        R`Hội nhập kinh tế quốc tế là gắn nền kinh tế với các nước theo luật chơi chung, ở cấp song phương (như hiệp định với EU), khu vực (ASEAN, RCEP) và toàn cầu (WTO), qua thương mại, đầu tư và dịch vụ thu ngoại tệ như du lịch, kiều hối. Thuế giảm chỉ là cánh cửa; đạt chuẩn xuất xứ, chất lượng mới là vé vào thị trường.`,
      ],
      en: [
        R`Economic growth is a rise in total output, measured by GDP or GNI (total and per person). GDP counts production on the territory; GNI adds net income from abroad, so when foreign firms send home large profits GNI can be below GDP.`,
        R`Economic development is growth combined with sensible structural change and social progress (income, education, health, fairness). Sustainable development balances three pillars: economic, social and environmental. Growth without development is possible, for instance when pollution rises and inequality widens.`,
        R`International economic integration links an economy to others under shared rules, bilaterally (such as agreements with the EU), regionally (ASEAN, RCEP) and globally (WTO), through trade, investment and foreign-currency services such as tourism and remittances. Lower tariffs only open the door; meeting origin and quality standards is the real ticket in.`,
      ],
    },
    ungDung: [
      "Đọc tin tăng trưởng GDP và biết hỏi thêm câu gì, hiểu vì sao xuất khẩu nông sản sang EU cần kiểm dư lượng, và trả lời câu phân biệt tăng trưởng với phát triển trong đề.",
      "Read GDP growth news and know what to ask next, see why farm exports to the EU need residue testing, and answer the growth-versus-development items on the exam.",
    ],
    kyNang: [
      "Tính tốc độ tăng, tách tăng tổng với tăng bình quân đầu người và nhìn một chỉ tiêu trong bối cảnh của nhiều chỉ tiêu.",
      "Compute growth rates, separate total from per-person growth and read one indicator alongside others.",
    ],
    luyen: [
      {
        q: R`GDP thực của một nước tăng từ $10\,000$ lên $10\,650$ nghìn tỷ đồng, dân số tăng $1\%$. Tính tốc độ tăng GDP và tốc độ tăng GDP bình quân đầu người.`,
        qEn: R`A country's real GDP rises from $10\,000$ to $10\,650$ trillion VND while its population grows $1\%$. Find GDP growth and growth of GDP per person.`,
        answer: R`GDP tăng $6{,}5\%$; GDP bình quân đầu người tăng khoảng $5{,}45\%$.`,
        answerEn: R`GDP grows $6.5\%$; GDP per person grows about $5.45\%$.`,
        steps: [
          R`Tốc độ tăng GDP: $650/10\,000=6{,}5\%$.`,
          R`Bình quân đầu người: $\dfrac{1{,}065}{1{,}01}-1\approx5{,}45\%$, thấp hơn vì phải chia cho nhiều người hơn.`,
        ],
        stepsEn: [
          R`GDP growth: $650/10\,000=6.5\%$.`,
          R`Per person: $\dfrac{1.065}{1.01}-1\approx5.45\%$, lower because output is shared among more people.`,
        ],
        checks: [
          { expr: "Rational(650,10000)", expect: "Rational(65,1000)" },
          { expr: "Rational(1065,1000)/Rational(101,100) - 1", expect: "Rational(11,202)" },
        ],
      },
      {
        q: R`GDP một năm là $10\,650$ nghìn tỷ đồng. Thu nhập công dân nhận từ nước ngoài là $250$, thu nhập chuyển ra nước ngoài (chủ yếu lợi nhuận doanh nghiệp nước ngoài) là $550$ nghìn tỷ đồng. Tính GNI và nhận xét.`,
        qEn: R`Annual GDP is $10\,650$ trillion VND. Income received from abroad is $250$ and income sent abroad (mostly foreign firms' profits) is $550$ trillion VND. Find GNI and comment.`,
        answer: R`GNI bằng $10\,350$ nghìn tỷ đồng, thấp hơn GDP $300$ nghìn tỷ đồng.`,
        answerEn: R`GNI is $10\,350$ trillion VND, $300$ trillion below GDP.`,
        steps: [
          R`Thu nhập ròng từ nước ngoài: $250-550=-300$.`,
          R`GNI $=10\,650-300=10\,350$. Phần giá trị tạo ra trong nước nhưng không ở lại trong nước càng lớn thì khoảng cách này càng rộng.`,
        ],
        stepsEn: [
          R`Net income from abroad: $250-550=-300$.`,
          R`GNI $=10\,650-300=10\,350$. The more value made at home but not kept at home, the wider this gap.`,
        ],
        checks: [{ expr: "10650 + 250 - 550", expect: "10350" }],
      },
    ],
  },
  {
    id: "bao-hiem-an-sinh",
    area: "kinh-te",
    title: ["Lớp 12 · Bảo hiểm và an sinh xã hội", "Grade 12 · Insurance and social protection"],
    giaiThich: {
      vi: [
        R`Bảo hiểm là cách chia sẻ rủi ro của một số người cho cả cộng đồng có nguy cơ gặp rủi ro cùng loại: mỗi người đóng vào quỹ chung, ai gặp rủi ro thì được bù. Các loại thường gặp: bảo hiểm xã hội (bắt buộc và tự nguyện), bảo hiểm y tế, bảo hiểm thất nghiệp và bảo hiểm thương mại (nhân thọ, phi nhân thọ).`,
        R`Về toán, phí bảo hiểm thuần bằng thiệt hại kỳ vọng: xác suất gặp rủi ro nhân với mức chi trả. Công ty còn cộng chi phí quản lý và lợi nhuận. Nhờ luật số lớn, quỹ đông người thì tổng chi trả mỗi năm ổn định và dễ dự đoán, dù từng người không biết mình có gặp rủi ro hay không.`,
        R`An sinh xã hội là hệ thống chính sách của Nhà nước và xã hội nhằm bảo đảm mức tối thiểu về thu nhập, giảm rủi ro và bảo vệ người yếu thế: hỗ trợ việc làm và giảm nghèo, các loại bảo hiểm xã hội, trợ giúp xã hội và dịch vụ xã hội cơ bản. Trợ giúp xã hội khác bảo hiểm ở chỗ người nhận không cần đóng phí trước.`,
      ],
      en: [
        R`Insurance spreads the risk of a few across everyone facing the same kind of risk: each person pays into a common fund and those who suffer a loss are compensated. Common types: social insurance (compulsory and voluntary), health insurance, unemployment insurance and commercial insurance (life and non-life).`,
        R`Mathematically, the pure premium equals the expected loss: probability of the event times the payout. Insurers add running costs and profit. By the law of large numbers, a large pool pays out a stable, predictable total each year, even though no individual knows whether they will be hit.`,
        R`Social protection is the system of state and social policies that guarantees minimum income, reduces risk and protects vulnerable people: job support and poverty reduction, social insurance schemes, social assistance and basic social services. Social assistance differs from insurance in that recipients need not have paid in.`,
      ],
    },
    ungDung: [
      "Hiểu vì sao thẻ bảo hiểm y tế học sinh đáng mua, biết phí bảo hiểm xe máy được tính thế nào, và phân biệt bảo hiểm với trợ giúp xã hội trong câu Đúng/Sai.",
      "See why student health insurance is worth having and how motorbike insurance premiums are set, and tell insurance from social assistance in true/false items.",
    ],
    kyNang: [
      "Tính giá trị kỳ vọng, hiểu vai trò của số đông trong việc giảm bất định và phân biệt có đóng góp với không đóng góp.",
      "Compute expected values, see how large numbers reduce uncertainty and separate contributory from non-contributory schemes.",
    ],
    luyen: [
      {
        q: R`Mỗi năm, một chiếc xe có xác suất $1\%$ gặp sự cố với thiệt hại trung bình $50$ triệu đồng. Tính phí bảo hiểm thuần. Nếu công ty cộng thêm $20\%$ cho chi phí và lợi nhuận thì phí là bao nhiêu?`,
        qEn: R`Each year a vehicle has a $1\%$ chance of an incident costing on average $50$ million VND. Find the pure premium. If the insurer adds $20\%$ for costs and profit, what is the premium?`,
        answer: R`Phí thuần $500$ nghìn đồng; phí thực thu $600$ nghìn đồng.`,
        answerEn: R`Pure premium $500$ thousand VND; the charged premium $600$ thousand.`,
        steps: [
          R`Thiệt hại kỳ vọng: $1\%\cdot50=0{,}5$ triệu, tức $500$ nghìn đồng.`,
          R`Cộng $20\%$: $500\cdot1{,}2=600$ nghìn đồng.`,
        ],
        stepsEn: [
          R`Expected loss: $1\%\cdot50=0.5$ million, or $500$ thousand VND.`,
          R`Add $20\%$: $500\cdot1.2=600$ thousand VND.`,
        ],
        checks: [
          { expr: "Rational(1,100)*50000", expect: "500" },
          { expr: "Rational(1,100)*50000*Rational(12,10)", expect: "600" },
        ],
      },
      {
        q: R`Quỹ có $10\,000$ người tham gia, mỗi người đóng phí thuần ở bài trên. Trung bình mỗi năm quỹ phải chi trả cho bao nhiêu vụ và tổng quỹ thu được có đủ không?`,
        qEn: R`A pool has $10\,000$ members each paying the pure premium above. On average how many claims does it pay each year, and does the total collected cover them?`,
        answer: R`Trung bình $100$ vụ, chi $5$ tỷ đồng, đúng bằng $5$ tỷ đồng thu được từ phí thuần.`,
        answerEn: R`On average $100$ claims costing $5$ billion VND, exactly the $5$ billion collected in pure premiums.`,
        steps: [
          R`Số vụ kỳ vọng: $10\,000\cdot1\%=100$, tổng chi $100\cdot50=5000$ triệu đồng.`,
          R`Tổng phí thuần: $10\,000\cdot0{,}5=5000$ triệu đồng. Khoản cộng thêm $20\%$ giúp quỹ chịu được những năm nhiều sự cố hơn trung bình.`,
        ],
        stepsEn: [
          R`Expected claims: $10\,000\cdot1\%=100$, total payout $100\cdot50=5000$ million VND.`,
          R`Total pure premiums: $10\,000\cdot0.5=5000$ million VND. The extra $20\%$ lets the fund survive years with more incidents than average.`,
        ],
        checks: [
          { expr: "10000*Rational(1,100)*50", expect: "5000" },
          { expr: "10000*Rational(1,2)", expect: "5000" },
        ],
      },
    ],
  },
  {
    id: "ke-hoach-kinh-doanh",
    area: "kinh-te",
    title: ["Lớp 11–12 · Khởi sự, kế hoạch kinh doanh, điểm hòa vốn và trách nhiệm xã hội", "Grades 11–12 · Starting a business, business plans, break-even and social responsibility"],
    giaiThich: {
      vi: [
        R`Ý tưởng kinh doanh đến từ lợi thế bên trong (đam mê, hiểu biết, kỹ năng) và cơ hội bên ngoài (nhu cầu thị trường, chính sách, vị trí). Một cơ hội tốt cần hấp dẫn, ổn định, đúng thời điểm và phù hợp nguồn lực. Kế hoạch kinh doanh nêu mục tiêu, phân tích thị trường, khách hàng, đối thủ, nguồn lực, chiến lược, tài chính và phương án dự phòng rủi ro.`,
        R`Điểm hòa vốn là sản lượng mà doanh thu vừa đủ bù chi phí: $Q^*=\dfrac{FC}{P-VC}$, với $FC$ là chi phí cố định mỗi kỳ, $P$ là giá bán và $VC$ là chi phí biến đổi mỗi sản phẩm. Kế hoạch tốt luôn có kịch bản xấu, ví dụ chỉ đạt $80\%$ doanh số dự kiến, và tách giả định (doanh thu mong đợi) khỏi bằng chứng (đơn hàng thật). Lợi nhuận gộp, lợi nhuận sau thuế được tính kỹ ở phần Kế toán.`,
        R`Trách nhiệm xã hội của doanh nghiệp gồm bốn hình thức: kinh tế (sản phẩm tốt, việc làm), pháp lý (tuân thủ luật thuế, lao động, môi trường), đạo đức (làm điều đúng dù luật chưa buộc) và nhân văn (đóng góp cộng đồng tự nguyện). Tài trợ một lễ hội không bù được việc xả thải trái phép; quảng bá "xanh" quá mức thực làm gọi là tẩy xanh.`,
      ],
      en: [
        R`Business ideas come from inner strengths (passion, knowledge, skills) and outside opportunities (market demand, policy, location). A good opportunity is attractive, durable, well timed and matched to your resources. A business plan sets out goals, analyses the market, customers and competitors, and covers resources, strategy, finances and risk contingencies.`,
        R`The break-even point is the output at which revenue just covers costs: $Q^*=\dfrac{FC}{P-VC}$, with $FC$ the fixed cost per period, $P$ the price and $VC$ the variable cost per unit. A good plan always has a bad case, such as reaching only $80\%$ of forecast sales, and separates assumptions (expected revenue) from evidence (real orders). Gross and after-tax profit are covered in detail in the Accounting section.`,
        R`Corporate social responsibility has four forms: economic (good products, jobs), legal (obeying tax, labour and environmental law), ethical (doing right where the law does not yet require it) and philanthropic (voluntary community support). Sponsoring a festival does not make up for illegal dumping; advertising more greenness than is real is greenwashing.`,
      ],
    },
    ungDung: [
      "Tính xem quán nước hay gian hàng hội chợ trường cần bán bao nhiêu để không lỗ, thử kịch bản xấu trước khi bỏ vốn, và nhận ra quảng cáo tẩy xanh.",
      "Work out how much a drinks stall or school-fair stand must sell to avoid a loss, test the bad case before investing, and spot greenwashing.",
    ],
    kyNang: [
      "Lập phương trình lợi nhuận theo sản lượng, tìm nghiệm và làm phép thử độ nhạy khi giả định thay đổi.",
      "Write profit as a function of output, solve for the break-even and test sensitivity when assumptions change.",
    ],
    luyen: [
      {
        q: R`Một quán nước có chi phí cố định $30$ triệu đồng mỗi tháng, giá bán $25$ nghìn đồng một ly, chi phí nguyên liệu $10$ nghìn đồng một ly. Tính sản lượng hòa vốn mỗi tháng.`,
        qEn: R`A drinks stall has fixed costs of $30$ million VND a month, sells cups at $25$ thousand VND and spends $10$ thousand on ingredients per cup. Find the monthly break-even output.`,
        answer: R`Cần bán $2000$ ly mỗi tháng, khoảng $67$ ly mỗi ngày.`,
        answerEn: R`$2000$ cups a month, about $67$ a day.`,
        steps: [
          R`Mỗi ly góp $25-10=15$ nghìn đồng vào bù chi phí cố định.`,
          R`Sản lượng hòa vốn: $30\,000/15=2000$ ly; chia $30$ ngày được khoảng $67$ ly mỗi ngày.`,
        ],
        stepsEn: [
          R`Each cup contributes $25-10=15$ thousand VND towards fixed costs.`,
          R`Break-even: $30\,000/15=2000$ cups; over $30$ days that is about $67$ a day.`,
        ],
        checks: [{ expr: "30000/(25-10)", expect: "2000" }],
      },
      {
        q: R`Quán trên dự kiến bán $2500$ ly mỗi tháng. Tính lợi nhuận dự kiến, và lợi nhuận nếu chỉ đạt $80\%$ dự kiến.`,
        qEn: R`The stall forecasts $2500$ cups a month. Find the expected profit, and the profit if it reaches only $80\%$ of the forecast.`,
        answer: R`Dự kiến lãi $7{,}5$ triệu đồng; nếu chỉ đạt $80\%$ (tức $2000$ ly) thì vừa hòa vốn, lãi bằng $0$.`,
        answerEn: R`Expected profit $7.5$ million VND; at $80\%$ ($2000$ cups) it just breaks even, with zero profit.`,
        steps: [
          R`Dự kiến: $2500\cdot15-30\,000=7500$ nghìn đồng.`,
          R`Kịch bản xấu: $0{,}8\cdot2500=2000$ ly, lợi nhuận $2000\cdot15-30\,000=0$. Kế hoạch cần nêu trước sẽ cắt chi phí nào nếu doanh số thấp hơn nữa.`,
        ],
        stepsEn: [
          R`Forecast: $2500\cdot15-30\,000=7500$ thousand VND.`,
          R`Bad case: $0.8\cdot2500=2000$ cups, profit $2000\cdot15-30\,000=0$. The plan should say in advance which costs to cut if sales fall further.`,
        ],
        checks: [
          { expr: "2500*15 - 30000", expect: "7500" },
          { expr: "Rational(8,10)*2500*15 - 30000", expect: "0" },
        ],
      },
    ],
  },
];
