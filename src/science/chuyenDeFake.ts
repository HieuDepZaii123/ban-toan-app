/**
 * Đọc sách "FAKE: Fake Money, Fake Teachers, Fake Assets" (Robert Kiyosaki, Plata Publishing, 2019) bằng toán.
 * Bàn Toán không chép lời sách: mỗi chuyên đề kể lại một ý chính bằng lời của app, ghi rõ đó là quan điểm của
 * tác giả, rồi đặt cạnh góc nhìn của giới kinh tế học chính thống và nguồn để học sinh tự đối chiếu.
 * Số liệu trong bài là số tự đặt để luyện tính, không phải số liệu thống kê hay lời khuyên đầu tư.
 * Mỗi đáp số được kiểm bằng SymPy.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

const BOOK = { label: "Publishers Weekly, review of Kiyosaki, FAKE (Plata Publishing, 2019)", url: "https://publishersweekly.com/9781612680842" };

export const fake: ChuyenDe[] = [
  {
    id: "fake-tai-san-tieu-san",
    area: "kinh-te",
    title: [
      "Đọc sách \"Fake\" của Kiyosaki · Tài sản, tiêu sản và dòng tiền",
      "Reading Kiyosaki's \"Fake\" · Assets, liabilities and cash flow",
    ],
    giaiThich: {
      vi: [
        R`Cuốn "Fake" (2019) của Robert Kiyosaki xoay quanh ba chữ "giả": tiền giả, thầy giả và tài sản giả. Các chuyên đề này kể lại các ý chính bằng lời của Bàn Toán, ghi rõ đâu là quan điểm của tác giả, rồi dùng toán để kiểm tra. Mục tiêu không phải tin hay bác bỏ cuốn sách, mà là biết tự tính trước khi tin.`,
        R`Kiyosaki dùng một định nghĩa rất gọn: tài sản là thứ đưa tiền vào túi bạn mỗi tháng, tiêu sản (ông gọi là liability) là thứ lấy tiền ra khỏi túi bạn. Theo cách nhìn đó, ngôi nhà đang ở với khoản trả góp hằng tháng là tiêu sản, còn căn hộ cho thuê có tiền thuê lớn hơn mọi chi phí mới là tài sản. Định nghĩa này là định nghĩa theo dòng tiền.`,
        R`Kế toán định nghĩa khác. Theo Khuôn khổ khái niệm IFRS, tài sản là nguồn lực kinh tế hiện tại mà đơn vị kiểm soát do các sự kiện trong quá khứ; nợ phải trả là nghĩa vụ hiện tại phải chuyển giao nguồn lực. Bảng cân đối cho biết giá trị ròng tại một ngày, bằng tổng tài sản trừ tổng nợ. Báo cáo dòng tiền cho biết mỗi tháng tiền vào nhiều hơn hay ít hơn tiền ra.`,
        R`Hai định nghĩa trả lời hai câu hỏi khác nhau, và cả hai đều cần: "tôi có bao nhiêu?" và "mỗi tháng tôi dư hay hụt bao nhiêu?". Một gia đình có thể giàu trên bảng cân đối nhưng hụt tiền mỗi tháng, hoặc ngược lại.`,
      ],
      en: [
        R`Robert Kiyosaki's book "Fake" (2019) is built around three fakes: fake money, fake teachers and fake assets. These topics retell its main ideas in Ban Toan's own words, mark clearly what is the author's view, and then test it with maths. The aim is not to believe or reject the book but to calculate before you believe.`,
        R`Kiyosaki uses a very short definition: an asset puts money into your pocket every month, a liability takes money out of it. On that view the home you live in, with its monthly mortgage payment, is a liability, while a flat that rents for more than all its costs is an asset. It is a cash-flow definition.`,
        R`Accounting defines things differently. Under the IFRS Conceptual Framework an asset is a present economic resource controlled by the entity as a result of past events; a liability is a present obligation to transfer an economic resource. A balance sheet gives net worth on one date, equal to total assets minus total liabilities. A cash-flow statement shows whether money in exceeds money out each month.`,
        R`The two definitions answer different questions, and you need both: "how much do I have?" and "how much do I gain or lose each month?". A family can look rich on its balance sheet yet run short every month, or the other way round.`,
      ],
    },
    phanBien: {
      vi: [
        R`Định nghĩa của Kiyosaki là một quy tắc dễ nhớ để quản lý dòng tiền cá nhân, không phải định nghĩa kế toán. Ngôi nhà đang ở vẫn là tài sản trên bảng cân đối, và nó mang lại một lợi ích kinh tế thật: gia đình không phải trả tiền thuê nhà. Các nhà kinh tế gọi khoản này là tiền thuê ngầm định.`,
        R`Một khoản "đầu tư" cũng có thể có dòng tiền âm trong nhiều năm, như căn hộ cho thuê ở bài luyện 2. Khi đó lợi nhuận chỉ đến nếu giá tăng, tức là đúng kiểu đặt cược vào giá mà chính tác giả phê phán.`,
      ],
      en: [
        R`Kiyosaki's definition is an easy rule for managing personal cash flow, not an accounting definition. The home you live in is still an asset on the balance sheet, and it gives a real economic benefit: the family pays no rent. Economists call this imputed rent.`,
        R`An "investment" can also have negative cash flow for years, like the rental flat in exercise 2. Its profit then depends only on the price rising, which is exactly the kind of price bet the author criticises.`,
      ],
    },
    nguon: [
      BOOK,
      { label: "IFRS Foundation, Conceptual Framework for Financial Reporting, paragraph 4.3", url: "https://www.ifrs.org/content/dam/ifrs/publications/html-standards/english/2025/issued/cf.html" },
    ],
    ungDung: [
      "Tự lập bảng cân đối và báo cáo dòng tiền của gia đình, và đọc một lời mời \"đầu tư căn hộ\" bằng cách tính dòng tiền mỗi năm thay vì chỉ nghe giá sẽ tăng.",
      "Draw up your family's balance sheet and cash-flow statement, and read an offer to \"invest in a flat\" by working out its yearly cash flow instead of only hearing that prices will rise.",
    ],
    kyNang: [
      "Phân loại khoản mục theo hai định nghĩa, cộng trừ có dấu và tách đại lượng tại một thời điểm khỏi đại lượng trong một kỳ.",
      "Classify items under two definitions, add and subtract with signs, and separate a stock at one date from a flow over a period.",
    ],
    luyen: [
      {
        q: R`Một gia đình có nhà trị giá $3000$ triệu đồng, còn nợ ngân hàng $1800$ triệu đồng cho căn nhà, tiền gửi $200$ triệu đồng, xe trị giá $600$ triệu đồng và nợ thẻ tín dụng $50$ triệu đồng. Mỗi tháng: lương $35$ triệu, lãi tiền gửi $1$ triệu, trả góp nhà $18$ triệu, xăng và bảo dưỡng xe $3$ triệu, chi tiêu khác $12$ triệu. Tính giá trị ròng và dòng tiền ròng mỗi tháng. Theo định nghĩa của Kiyosaki, khoản nào là tài sản?`,
        qEn: R`A family owns a home worth $3000$ million VND with $1800$ million still owed to the bank, deposits of $200$ million, a car worth $600$ million and credit-card debt of $50$ million. Each month: salary $35$ million, deposit interest $1$ million, mortgage payment $18$ million, fuel and car upkeep $3$ million, other spending $12$ million. Find the net worth and the monthly net cash flow. Under Kiyosaki's definition, which items are assets?`,
        answer: R`Giá trị ròng $1950$ triệu đồng; dòng tiền ròng $+3$ triệu đồng mỗi tháng. Theo Kiyosaki chỉ tiền gửi là tài sản vì chỉ nó đưa tiền vào; nhà và xe lấy tiền ra nên là tiêu sản, dù kế toán vẫn ghi chúng là tài sản.`,
        answerEn: R`Net worth $1950$ million VND; net cash flow $+3$ million a month. For Kiyosaki only the deposits are an asset because only they bring money in; the home and car take money out, so they are liabilities, although accounting still records them as assets.`,
        steps: [
          R`Tổng tài sản theo kế toán: $3000+200+600=3800$; tổng nợ: $1800+50=1850$; giá trị ròng $3800-1850=1950$ triệu đồng.`,
          R`Dòng tiền tháng: vào $35+1=36$, ra $18+3+12=33$, ròng $36-33=3$ triệu đồng.`,
          R`Phân loại theo dòng tiền: tiền gửi sinh lãi (vào), nhà sinh trả góp (ra), xe sinh chi phí (ra).`,
        ],
        stepsEn: [
          R`Accounting assets: $3000+200+600=3800$; liabilities: $1800+50=1850$; net worth $3800-1850=1950$ million VND.`,
          R`Monthly cash flow: in $35+1=36$, out $18+3+12=33$, net $36-33=3$ million VND.`,
          R`Classify by cash flow: deposits earn interest (in), the home needs mortgage payments (out), the car needs running costs (out).`,
        ],
        checks: [
          { expr: "3000+200+600-1800-50", expect: "1950" },
          { expr: "35+1-18-3-12", expect: "3" },
        ],
      },
      {
        q: R`Một căn hộ cho thuê được quảng cáo là "tài sản". Tiền thuê $16$ triệu đồng mỗi tháng nhưng trung bình mỗi năm trống $1$ tháng; trả góp ngân hàng $14$ triệu đồng mỗi tháng; phí quản lý và sửa chữa $1{,}5$ triệu đồng mỗi tháng. Tính dòng tiền ròng mỗi năm và cho biết theo định nghĩa của Kiyosaki đây là tài sản hay tiêu sản.`,
        qEn: R`A rental flat is advertised as an "asset". Rent is $16$ million VND a month but it stands empty $1$ month a year on average; the mortgage costs $14$ million a month; management and repairs cost $1.5$ million a month. Find the yearly net cash flow and say whether, under Kiyosaki's definition, it is an asset or a liability.`,
        answer: R`Dòng tiền ròng $-10$ triệu đồng mỗi năm, nên theo chính định nghĩa của Kiyosaki đây đang là tiêu sản; nó chỉ có lời nếu giá căn hộ tăng.`,
        answerEn: R`Net cash flow is $-10$ million VND a year, so by Kiyosaki's own definition it is currently a liability; it only pays off if the flat's price rises.`,
        steps: [
          R`Tiền thuê thu được: $16\cdot11=176$ triệu đồng mỗi năm.`,
          R`Chi ra: $14\cdot12+1{,}5\cdot12=168+18=186$ triệu đồng.`,
          R`Dòng tiền ròng: $176-186=-10$ triệu đồng, âm nên tiền đi ra khỏi túi.`,
        ],
        stepsEn: [
          R`Rent received: $16\cdot11=176$ million VND a year.`,
          R`Costs: $14\cdot12+1.5\cdot12=168+18=186$ million VND.`,
          R`Net cash flow: $176-186=-10$ million VND, negative, so money leaves your pocket.`,
        ],
        checks: [{ expr: "16*11-14*12-Rational(3,2)*12", expect: "-10" }],
      },
    ],
  },
  {
    id: "fake-tien-phap-dinh",
    area: "kinh-te",
    title: [
      "Đọc sách \"Fake\" của Kiyosaki · Tiền pháp định, lạm phát và sức mua",
      "Reading Kiyosaki's \"Fake\" · Fiat money, inflation and purchasing power",
    ],
    giaiThich: {
      vi: [
        R`Ngày 15 tháng 8 năm 1971, Tổng thống Mỹ Nixon đóng "cửa sổ vàng": đồng đô la không còn đổi được ra vàng theo giá cố định. Từ đó tiền của các nước là tiền pháp định, có giá trị nhờ luật pháp và niềm tin vào ngân hàng trung ương chứ không nhờ một lượng vàng cụ thể. Kiyosaki gọi đó là "tiền giả" và chia tiền thành ba loại: kim loại quý như vàng, bạc; tiền do nhà nước phát hành; và tiền mã hóa.`,
        R`Lý lẽ chính của ông: tiền pháp định có thể được in thêm, lạm phát làm sức mua giảm dần, nên người chỉ giữ tiền mặt hoặc gửi tiết kiệm sẽ thiệt. Toán giúp ta kiểm tra điều này. Nếu lạm phát là $\pi$ mỗi năm, một khoản tiền $V$ để yên sau $n$ năm chỉ mua được lượng hàng bằng $\dfrac{V}{(1+\pi)^n}$ hôm nay.`,
        R`Nếu khoản tiền được gửi với lãi suất danh nghĩa $i$, lãi suất thực $r$ thỏa $1+r=\dfrac{1+i}{1+\pi}$ (phương trình Fisher). Người gửi chỉ thiệt khi $i<\pi$. Quy tắc 72 cho ước lượng nhanh: với lạm phát $\pi\%$, sức mua giảm một nửa sau khoảng $72/\pi$ năm; số chính xác là $\dfrac{\ln2}{\ln(1+\pi)}$.`,
      ],
      en: [
        R`On 15 August 1971 US President Nixon closed the "gold window": dollars could no longer be exchanged for gold at a fixed price. Since then national currencies have been fiat money, valued through law and trust in the central bank rather than a fixed amount of gold. Kiyosaki calls this "fake money" and sorts money into three kinds: precious metals such as gold and silver, money issued by governments, and cryptocurrency.`,
        R`His main argument: fiat money can be printed, inflation steadily lowers its purchasing power, so people who only hold cash or bank savings lose out. Maths lets us test this. With inflation $\pi$ a year, an amount $V$ left untouched for $n$ years buys only what $\dfrac{V}{(1+\pi)^n}$ buys today.`,
        R`If the money earns a nominal rate $i$, the real rate $r$ satisfies $1+r=\dfrac{1+i}{1+\pi}$ (the Fisher equation). The saver loses only when $i<\pi$. The rule of 72 gives a quick estimate: with inflation of $\pi\%$, purchasing power halves after about $72/\pi$ years; the exact figure is $\dfrac{\ln2}{\ln(1+\pi)}$.`,
      ],
    },
    phanBien: {
      vi: [
        R`Phần lớn các nhà kinh tế không đồng ý rằng quay lại chế độ bản vị vàng sẽ tốt hơn. Trong khảo sát của IGM Forum (Đại học Chicago) năm 2012, không ai trong 36 chuyên gia trả lời đồng ý rằng bản vị vàng sẽ cải thiện ổn định giá và việc làm cho người Mỹ trung bình. Lý do thường nêu: lượng vàng không tăng theo nền kinh tế, và bản vị vàng trói tay ngân hàng trung ương khi có khủng hoảng.`,
        R`Lạm phát vừa phải, ổn định là mục tiêu chủ động của nhiều ngân hàng trung ương, không phải một âm mưu. Còn câu "người tiết kiệm luôn thiệt" chỉ đúng khi lãi suất thực âm; bài luyện 2 cho thấy với lãi suất $6\%$ và lạm phát $4\%$ người gửi vẫn tăng sức mua.`,
      ],
      en: [
        R`Most economists do not agree that returning to a gold standard would be better. In the 2012 IGM Forum survey (University of Chicago), none of the 36 experts who answered agreed that a gold standard would improve price stability and employment for the average American. Common reasons: the gold supply does not grow with the economy, and a gold standard ties the central bank's hands in a crisis.`,
        R`Moderate, stable inflation is a deliberate target for many central banks, not a conspiracy. The claim that savers always lose holds only when the real rate is negative; exercise 2 shows that with a $6\%$ rate and $4\%$ inflation the saver's purchasing power still grows.`,
      ],
    },
    nguon: [
      BOOK,
      { label: "Federal Reserve History, Nixon ends convertibility of US dollars to gold", url: "https://www.federalreservehistory.org/essays/gold-convertibility-ends" },
      { label: "Kent A. Clark Center (IGM Forum), Gold Standard survey, 12 January 2012", url: "https://kentclarkcenter.org/surveys/gold-standard/" },
    ],
    ungDung: [
      "So sánh lãi suất tiết kiệm với lạm phát trước khi kết luận tiền gửi có bị \"ăn mòn\" hay không, và hiểu vì sao giá cả tăng dần qua các năm.",
      "Compare savings rates with inflation before deciding whether deposits are being \"eaten away\", and understand why prices creep up over the years.",
    ],
    kyNang: [
      "Tính lũy thừa và nghịch đảo của lũy thừa, giải phương trình mũ bằng logarit và dùng ước lượng nhanh rồi so với số chính xác.",
      "Work with powers and their reciprocals, solve exponential equations with logarithms, and check a quick estimate against the exact value.",
    ],
    luyen: [
      {
        q: R`Bạn để $100$ triệu đồng tiền mặt trong két suốt $10$ năm, lạm phát $4\%$ mỗi năm. Sau $10$ năm, số tiền đó mua được lượng hàng bằng bao nhiêu tiền hôm nay?`,
        qEn: R`You keep $100$ million VND in cash in a safe for $10$ years with inflation at $4\%$ a year. After $10$ years, that money buys what how much buys today?`,
        answer: R`Khoảng $67{,}56$ triệu đồng theo giá hôm nay, tức mất gần một phần ba sức mua.`,
        answerEn: R`About $67.56$ million VND at today's prices, almost a third of its purchasing power lost.`,
        steps: [
          R`Giá cả sau $10$ năm gấp $1{,}04^{10}\approx1{,}4802$ lần.`,
          R`Sức mua: $\dfrac{100}{1{,}04^{10}}\approx67{,}56$ triệu đồng.`,
        ],
        stepsEn: [
          R`After $10$ years prices are $1.04^{10}\approx1.4802$ times higher.`,
          R`Purchasing power: $\dfrac{100}{1.04^{10}}\approx67.56$ million VND.`,
        ],
        checks: [{ expr: "floor(100*100/Rational(104,100)**10+Rational(1,2))", expect: "6756" }],
      },
      {
        q: R`Thay vì để két, bạn gửi $100$ triệu đồng với lãi suất $6\%$ mỗi năm (lãi nhập gốc), lạm phát vẫn $4\%$. Tính lãi suất thực và sức mua sau $10$ năm. Nếu lãi suất chỉ $3\%$ thì lãi suất thực là bao nhiêu?`,
        qEn: R`Instead of the safe you deposit $100$ million VND at $6\%$ a year (compounded), with inflation still $4\%$. Find the real rate and the purchasing power after $10$ years. If the rate were only $3\%$, what would the real rate be?`,
        answer: R`Lãi suất thực khoảng $1{,}92\%$ mỗi năm; sau $10$ năm sức mua khoảng $120{,}98$ triệu đồng theo giá hôm nay, tức tăng chứ không mất. Với lãi suất $3\%$, lãi suất thực khoảng $-0{,}96\%$: lúc đó người gửi mới thiệt.`,
        answerEn: R`The real rate is about $1.92\%$ a year; after $10$ years the purchasing power is about $120.98$ million VND at today's prices, a gain, not a loss. At $3\%$ the real rate is about $-0.96\%$: only then does the saver lose.`,
        steps: [
          R`Phương trình Fisher: $1+r=\dfrac{1{,}06}{1{,}04}\approx1{,}0192$, nên $r\approx1{,}92\%$.`,
          R`Sức mua sau $10$ năm: $100\cdot\left(\dfrac{1{,}06}{1{,}04}\right)^{10}\approx120{,}98$ triệu đồng.`,
          R`Với $i=3\%$: $\dfrac{1{,}03}{1{,}04}-1\approx-0{,}0096$.`,
        ],
        stepsEn: [
          R`Fisher equation: $1+r=\dfrac{1.06}{1.04}\approx1.0192$, so $r\approx1.92\%$.`,
          R`Purchasing power after $10$ years: $100\cdot\left(\dfrac{1.06}{1.04}\right)^{10}\approx120.98$ million VND.`,
          R`With $i=3\%$: $\dfrac{1.03}{1.04}-1\approx-0.0096$.`,
        ],
        checks: [
          { expr: "floor(10000*(Rational(106,104)-1)+Rational(1,2))", expect: "192" },
          { expr: "floor(100*100*Rational(106,104)**10+Rational(1,2))", expect: "12098" },
          { expr: "floor(10000*(Rational(103,104)-1)+Rational(1,2))", expect: "-96" },
        ],
      },
      {
        q: R`Với lạm phát $6\%$ mỗi năm, dùng quy tắc 72 ước lượng sau bao lâu sức mua của tiền giảm một nửa, rồi tính số năm chính xác.`,
        qEn: R`With inflation at $6\%$ a year, use the rule of 72 to estimate how long it takes for money's purchasing power to halve, then find the exact number of years.`,
        answer: R`Ước lượng $12$ năm; chính xác khoảng $11{,}9$ năm.`,
        answerEn: R`An estimate of $12$ years; exactly about $11.9$ years.`,
        steps: [
          R`Quy tắc 72: $72/6=12$ năm.`,
          R`Giải $1{,}06^n=2$: $n=\dfrac{\ln2}{\ln1{,}06}\approx11{,}9$ năm.`,
        ],
        stepsEn: [
          R`Rule of 72: $72/6=12$ years.`,
          R`Solve $1.06^n=2$: $n=\dfrac{\ln2}{\ln1.06}\approx11.9$ years.`,
        ],
        checks: [
          { expr: "72/6", expect: "12" },
          { expr: "floor(10*log(2)/log(Rational(106,100))+Rational(1,2))", expect: "119" },
        ],
      },
    ],
  },
  {
    id: "fake-no-va-don-bay",
    area: "kinh-te",
    title: [
      "Đọc sách \"Fake\" của Kiyosaki · Tiền sinh ra từ nợ, khoản vay và đòn bẩy",
      "Reading Kiyosaki's \"Fake\" · Money made from debt, loans and leverage",
    ],
    giaiThich: {
      vi: [
        R`Kiyosaki nhấn mạnh rằng trong hệ thống ngày nay, tiền mới phần lớn sinh ra cùng với nợ: khi ngân hàng cho vay, một khoản tiền gửi mới xuất hiện trong tài khoản người vay. Ông kết luận người hiểu luật chơi nên dùng nợ "tốt" để mua thứ tạo dòng tiền, còn nợ "xấu" là vay để tiêu dùng.`,
        R`Để biết một khoản vay nặng hay nhẹ, ta tính khoản trả góp đều. Vay $P$ với lãi suất $r$ mỗi kỳ, trả trong $n$ kỳ, mỗi kỳ trả $A=\dfrac{Pr}{1-(1+r)^{-n}}$. Tổng tiền lãi là $nA-P$. Công thức này đến từ tổng của cấp số nhân: giá trị hiện tại của $n$ khoản $A$ phải bằng số tiền vay.`,
        R`Đòn bẩy là dùng tiền vay để mua tài sản lớn hơn vốn tự có $E$. Nếu tài sản trị giá $V$, vay $D=V-E$ với lãi suất $i$, và giá tài sản thay đổi $g$ trong một năm, thì tỉ suất lợi nhuận trên vốn tự có là $\dfrac{gV-iD}{E}$. Đòn bẩy phóng đại cả lãi lẫn lỗ.`,
      ],
      en: [
        R`Kiyosaki stresses that in today's system most new money is created together with debt: when a bank lends, a new deposit appears in the borrower's account. He concludes that people who understand the rules should use "good" debt to buy things that produce cash flow, while "bad" debt is borrowing to consume.`,
        R`To see how heavy a loan is, compute the equal instalment. Borrowing $P$ at rate $r$ per period over $n$ periods, each payment is $A=\dfrac{Pr}{1-(1+r)^{-n}}$. Total interest is $nA-P$. The formula comes from a geometric series: the present value of the $n$ payments $A$ must equal the amount borrowed.`,
        R`Leverage means using borrowed money to buy an asset larger than your own capital $E$. If the asset is worth $V$, you borrow $D=V-E$ at rate $i$, and its price changes by $g$ in a year, the return on your own capital is $\dfrac{gV-iD}{E}$. Leverage magnifies both gains and losses.`,
      ],
    },
    phanBien: {
      vi: [
        R`Ý tiền sinh ra từ cho vay là đúng và được chính ngân hàng trung ương mô tả: bài viết năm 2014 của Ngân hàng Trung ương Anh cho biết phần lớn tiền trong nền kinh tế do ngân hàng thương mại tạo ra khi cho vay. Nhưng bài đó cũng nói lượng tiền bị giới hạn bởi chính sách tiền tệ (chủ yếu là lãi suất), quy định an toàn của ngân hàng và nhu cầu vay của người dân, chứ không tăng tùy ý.`,
        R`"Nợ tốt" chỉ tốt khi dòng tiền đủ trả nợ cả lúc lãi suất tăng hoặc thu nhập giảm. Bài luyện 2 cho thấy cùng một mức giá thay đổi $15\%$, đòn bẩy biến lời $15\%$ thành lời $26{,}7\%$, nhưng cũng biến lỗ $15\%$ thành lỗ $73{,}3\%$ vốn tự có. Học sinh chưa có thu nhập không nên vay để đầu tư.`,
      ],
      en: [
        R`The idea that lending creates money is correct and described by central banks themselves: a 2014 Bank of England article explains that most money in the economy is created by commercial banks when they lend. But the same article says the amount is limited by monetary policy (mainly interest rates), banking safety rules and how much people want to borrow, so it does not grow at will.`,
        R`"Good debt" is good only if the cash flow can repay it even when rates rise or income falls. Exercise 2 shows that for the same $15\%$ price change, leverage turns a $15\%$ gain into a $26.7\%$ gain, but also turns a $15\%$ loss into a $73.3\%$ loss of your own capital. Students without income should not borrow to invest.`,
      ],
    },
    nguon: [
      BOOK,
      { label: "McLeay, Radia and Thomas, Money creation in the modern economy, Bank of England Quarterly Bulletin 2014 Q1", url: "https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy" },
    ],
    ungDung: [
      "Tính trước khoản trả góp và tổng tiền lãi khi vay mua nhà, mua xe hay mua điện thoại trả góp, và thử kịch bản xấu trước khi dùng đòn bẩy.",
      "Work out the instalment and total interest before borrowing for a home, a motorbike or a phone on credit, and test the bad case before using leverage.",
    ],
    kyNang: [
      "Dùng tổng cấp số nhân để lập công thức trả góp, tính lũy thừa số mũ âm và so sánh tỉ lệ phần trăm có dấu.",
      "Use a geometric series to build the instalment formula, compute negative powers and compare signed percentages.",
    ],
    luyen: [
      {
        q: R`Vay $1$ tỉ đồng mua nhà, lãi suất $12\%$ mỗi năm tính theo tháng ($1\%$ mỗi tháng), trả đều trong $20$ năm. Tính khoản trả mỗi tháng và tổng tiền lãi.`,
        qEn: R`You borrow $1$ billion VND for a home at $12\%$ a year charged monthly ($1\%$ a month), repaid in equal instalments over $20$ years. Find the monthly payment and the total interest.`,
        answer: R`Khoảng $11{,}01$ triệu đồng mỗi tháng; tổng lãi khoảng $1643$ triệu đồng, nhiều hơn cả số tiền vay.`,
        answerEn: R`About $11.01$ million VND a month; total interest about $1643$ million VND, more than the amount borrowed.`,
        steps: [
          R`Số kỳ $n=240$, $r=0{,}01$: $A=\dfrac{10^9\cdot0{,}01}{1-1{,}01^{-240}}\approx11\,010\,861$ đồng.`,
          R`Tổng tiền trả: $240A\approx2643$ triệu đồng; tiền lãi $\approx2643-1000=1643$ triệu đồng.`,
        ],
        stepsEn: [
          R`With $n=240$ and $r=0.01$: $A=\dfrac{10^9\cdot0.01}{1-1.01^{-240}}\approx11\,010\,861$ VND.`,
          R`Total repaid: $240A\approx2643$ million VND; interest $\approx2643-1000=1643$ million VND.`,
        ],
        checks: [
          { expr: "floor(10**9*Rational(1,100)/(1-Rational(101,100)**(-240))+Rational(1,2))", expect: "11010861" },
          { expr: "floor((240*10**9*Rational(1,100)/(1-Rational(101,100)**(-240))-10**9)/10**6+Rational(1,2))", expect: "1643" },
        ],
      },
      {
        q: R`Mua một tài sản giá $1000$ triệu đồng với vốn tự có $300$ triệu, vay $700$ triệu lãi $10\%$ một năm. Tài sản không tạo dòng tiền. Sau một năm giá tăng $15\%$ hoặc giảm $15\%$. Tính tỉ suất lợi nhuận trên vốn tự có trong mỗi trường hợp, và so với khi không vay.`,
        qEn: R`You buy an asset for $1000$ million VND with $300$ million of your own and a $700$ million loan at $10\%$ a year. The asset produces no cash flow. After a year its price is up $15\%$ or down $15\%$. Find the return on your own capital in each case and compare with not borrowing.`,
        answer: R`Giá tăng: lời $80$ triệu, tức khoảng $26{,}7\%$ vốn tự có. Giá giảm: lỗ $220$ triệu, tức khoảng $-73{,}3\%$. Không vay thì chỉ là $+15\%$ hoặc $-15\%$.`,
        answerEn: R`Price up: a gain of $80$ million, about $26.7\%$ of your capital. Price down: a loss of $220$ million, about $-73.3\%$. Without the loan it is only $+15\%$ or $-15\%$.`,
        steps: [
          R`Tiền lãi vay: $0{,}1\cdot700=70$ triệu đồng; giá thay đổi $\pm0{,}15\cdot1000=\pm150$ triệu đồng.`,
          R`Giá tăng: $\dfrac{150-70}{300}=\dfrac{4}{15}\approx26{,}7\%$. Giá giảm: $\dfrac{-150-70}{300}=-\dfrac{11}{15}\approx-73{,}3\%$.`,
        ],
        stepsEn: [
          R`Loan interest: $0.1\cdot700=70$ million VND; price change $\pm0.15\cdot1000=\pm150$ million VND.`,
          R`Up: $\dfrac{150-70}{300}=\dfrac{4}{15}\approx26.7\%$. Down: $\dfrac{-150-70}{300}=-\dfrac{11}{15}\approx-73.3\%$.`,
        ],
        checks: [
          { expr: "(150-70)/300", expect: "4/15" },
          { expr: "(-150-70)/300", expect: "-11/15" },
        ],
      },
    ],
  },
  {
    id: "fake-tai-san-that-gia",
    area: "kinh-te",
    title: [
      "Đọc sách \"Fake\" của Kiyosaki · \"Tài sản thật\", \"tài sản giả\" và lợi suất kép",
      "Reading Kiyosaki's \"Fake\" · \"Real\" assets, \"fake\" assets and compound returns",
    ],
    giaiThich: {
      vi: [
        R`Kiyosaki xếp vào nhóm "tài sản giả" những thứ trên giấy mà người khác quản lý thay bạn: cổ phiếu, trái phiếu, quỹ đầu tư, quỹ hưu trí. Ông cho rằng "tài sản thật" là doanh nghiệp, bất động sản tạo dòng tiền, và hàng hóa hữu hình như vàng, bạc. Đây là quan điểm của tác giả; Bàn Toán không khuyên mua hay bán bất kỳ loại nào.`,
        R`Để so sánh các loại tài sản, ta tách lợi nhuận thành hai phần: dòng tiền (tiền thuê, cổ tức, lãi) và thay đổi giá. Tỉ suất dòng tiền bằng dòng tiền một năm chia cho giá. Vàng không tạo dòng tiền, nên toàn bộ lợi nhuận của nó đến từ việc giá tăng.`,
        R`Khi giá lên xuống nhiều năm liền, không được lấy trung bình cộng các tỉ lệ. Nếu lợi suất các năm là $g_1,\dots,g_n$ thì cả kỳ tăng theo hệ số $(1+g_1)\cdots(1+g_n)$, và lợi suất kép mỗi năm là $\sqrt[n]{(1+g_1)\cdots(1+g_n)}-1$. Ví dụ tăng $50\%$ rồi giảm $50\%$ thì còn $1{,}5\cdot0{,}5=0{,}75$, tức lỗ $25\%$ dù trung bình cộng bằng $0$.`,
      ],
      en: [
        R`Kiyosaki calls "fake assets" the paper holdings that other people manage for you: shares, bonds, mutual funds, pension funds. He argues that "real assets" are businesses, cash-flowing property and tangible goods such as gold and silver. This is the author's view; Ban Toan does not advise buying or selling any of them.`,
        R`To compare assets, split the return into two parts: cash flow (rent, dividends, interest) and price change. The cash yield is the yearly cash flow divided by the price. Gold produces no cash flow, so all of its return comes from the price rising.`,
        R`When prices move up and down over several years, you must not average the percentages. If the yearly returns are $g_1,\dots,g_n$, the whole period grows by the factor $(1+g_1)\cdots(1+g_n)$, and the compound yearly return is $\sqrt[n]{(1+g_1)\cdots(1+g_n)}-1$. Rising $50\%$ then falling $50\%$ leaves $1.5\cdot0.5=0.75$, a $25\%$ loss even though the average is $0$.`,
      ],
    },
    phanBien: {
      vi: [
        R`Theo chính định nghĩa dòng tiền của Kiyosaki, vàng không đưa tiền vào túi mỗi tháng, nên khó gọi là "tài sản" theo nghĩa của ông. Nghiên cứu của Erb và Harvey (2013) cho thấy vàng có thể giữ sức mua qua nhiều thế kỷ nhưng là công cụ chống lạm phát không đáng tin trong những khoảng thời gian mà người đầu tư thực sự nắm giữ.`,
        R`Nhiều nhà kinh tế cho rằng với người tiết kiệm bình thường, một danh mục đa dạng, chi phí thấp là lựa chọn hợp lý hơn việc dồn vào một loại tài sản, vì đa dạng hóa làm giảm rủi ro mà không cần đoán đúng tương lai (xem chuyên đề danh mục hai tài sản ở phần Định giá). Mọi loại tài sản, kể cả bất động sản, vàng và tiền mã hóa, đều có thể mất giá mạnh.`,
      ],
      en: [
        R`By Kiyosaki's own cash-flow definition, gold puts no money in your pocket each month, so it is hard to call it an "asset" in his sense. Research by Erb and Harvey (2013) finds that gold may keep its purchasing power over centuries but is an unreliable inflation hedge over the periods investors actually hold it.`,
        R`Many economists argue that for ordinary savers a diversified, low-cost portfolio is more sensible than putting everything into one kind of asset, because diversification lowers risk without needing to predict the future (see the two-asset portfolio topic in the Valuation section). Every kind of asset, including property, gold and cryptocurrency, can lose a lot of value.`,
      ],
    },
    nguon: [
      BOOK,
      { label: "Erb and Harvey, The Golden Dilemma, NBER Working Paper 18706 (2013)", url: "https://www.nber.org/papers/w18706" },
    ],
    ungDung: [
      "Đọc đúng các con số \"lãi bình quân mỗi năm\" trong quảng cáo, và tách phần dòng tiền khỏi phần đặt cược vào giá khi nghe ai đó gọi một thứ là \"tài sản thật\".",
      "Read \"average yearly return\" figures in adverts correctly, and separate cash flow from a price bet when someone calls something a \"real asset\".",
    ],
    kyNang: [
      "Nhân các hệ số tăng trưởng, tính căn bậc $n$ để ra trung bình nhân và phân biệt trung bình cộng với trung bình nhân.",
      "Multiply growth factors, take an $n$th root to get the geometric mean, and tell the arithmetic mean from the geometric mean.",
    ],
    luyen: [
      {
        q: R`Giá một tài sản không tạo dòng tiền thay đổi lần lượt $+30\%$, $-20\%$, $+10\%$ trong ba năm. Tính lợi nhuận cả ba năm, trung bình cộng và lợi suất kép mỗi năm. So với gửi tiết kiệm $5\%$ mỗi năm trong cùng ba năm.`,
        qEn: R`An asset with no cash flow changes in price by $+30\%$, $-20\%$, $+10\%$ over three years. Find the total return, the arithmetic average and the compound yearly return. Compare with a $5\%$ yearly deposit over the same three years.`,
        answer: R`Cả kỳ $+14{,}4\%$; trung bình cộng khoảng $6{,}67\%$ nhưng lợi suất kép chỉ khoảng $4{,}59\%$ mỗi năm. Gửi $5\%$ được $+15{,}76\%$, nhiều hơn.`,
        answerEn: R`Total $+14.4\%$; the arithmetic average is about $6.67\%$ but the compound return is only about $4.59\%$ a year. The $5\%$ deposit gives $+15.76\%$, which is more.`,
        steps: [
          R`Hệ số cả kỳ: $1{,}3\cdot0{,}8\cdot1{,}1=1{,}144$, tức $+14{,}4\%$.`,
          R`Trung bình cộng: $\dfrac{30-20+10}{3}\approx6{,}67\%$; lợi suất kép: $\sqrt[3]{1{,}144}-1\approx4{,}59\%$.`,
          R`Tiền gửi: $1{,}05^3=1{,}157625$, tức $+15{,}76\%$.`,
        ],
        stepsEn: [
          R`Overall factor: $1.3\cdot0.8\cdot1.1=1.144$, that is $+14.4\%$.`,
          R`Arithmetic average: $\dfrac{30-20+10}{3}\approx6.67\%$; compound return: $\sqrt[3]{1.144}-1\approx4.59\%$.`,
          R`Deposit: $1.05^3=1.157625$, that is $+15.76\%$.`,
        ],
        checks: [
          { expr: "Rational(13,10)*Rational(8,10)*Rational(11,10)", expect: "143/125" },
          { expr: "floor(10000*(Rational(143,125)**Rational(1,3)-1)+Rational(1,2))", expect: "459" },
          { expr: "Rational(105,100)**3", expect: "9261/8000" },
        ],
      },
      {
        q: R`Một căn nhà giá $2000$ triệu đồng cho thuê thu ròng $80$ triệu đồng mỗi năm; một cổ phiếu giá $50$ nghìn đồng trả cổ tức $2$ nghìn đồng mỗi năm; một lượng vàng không trả gì. Tính tỉ suất dòng tiền của từng thứ. Nếu một thứ tăng giá $50\%$ rồi giảm $50\%$ thì còn bao nhiêu phần trăm giá ban đầu?`,
        qEn: R`A house costing $2000$ million VND earns net rent of $80$ million a year; a share costing $50$ thousand VND pays a $2$ thousand dividend a year; some gold pays nothing. Find each cash yield. If something rises $50\%$ and then falls $50\%$, what percentage of its starting price is left?`,
        answer: R`Căn nhà $4\%$, cổ phiếu $4\%$, vàng $0\%$. Tăng $50\%$ rồi giảm $50\%$ còn $75\%$ giá ban đầu.`,
        answerEn: R`House $4\%$, share $4\%$, gold $0\%$. Up $50\%$ then down $50\%$ leaves $75\%$ of the starting price.`,
        steps: [
          R`Căn nhà: $\dfrac{80}{2000}=0{,}04$; cổ phiếu: $\dfrac{2}{50}=0{,}04$; vàng không có dòng tiền nên tỉ suất bằng $0$.`,
          R`Hai năm: $1{,}5\cdot0{,}5=0{,}75$, tức còn $75\%$.`,
        ],
        stepsEn: [
          R`House: $\dfrac{80}{2000}=0.04$; share: $\dfrac{2}{50}=0.04$; gold has no cash flow, so its yield is $0$.`,
          R`Two years: $1.5\cdot0.5=0.75$, so $75\%$ is left.`,
        ],
        checks: [
          { expr: "80/2000", expect: "1/25" },
          { expr: "Rational(2,50)", expect: "1/25" },
          { expr: "Rational(3,2)*Rational(1,2)", expect: "3/4" },
        ],
      },
    ],
  },
  {
    id: "fake-giao-duc-tai-chinh",
    area: "kinh-te",
    title: [
      "Đọc sách \"Fake\" của Kiyosaki · \"Thầy giả\", phí và cách kiểm một lời hứa lợi nhuận",
      "Reading Kiyosaki's \"Fake\" · \"Fake teachers\", fees and how to test a promised return",
    ],
    giaiThich: {
      vi: [
        R`Phần "thầy giả" của cuốn sách cho rằng trường học hầu như không dạy về tiền, và nhiều người khuyên ta về tiền (người bán sản phẩm tài chính, người nổi tiếng) không thật sự hiểu hoặc có lợi ích riêng. Kiyosaki muốn người đọc tự học về tài chính thay vì giao hết cho người khác.`,
        R`Một cách tự kiểm là tính chi phí. Nếu khoản đầu tư sinh lời $r$ mỗi năm và bạn trả phí $f$ mỗi năm, giá trị sau $n$ năm xấp xỉ $V_0(1+r-f)^n$. Chênh lệch nhỏ mỗi năm thành chênh lệch lớn sau nhiều năm vì lãi kép tác động lên cả phần phí.`,
        R`Cách kiểm thứ hai là quy đổi lời hứa ra cùng một đơn vị. Lãi $3\%$ mỗi tháng nghe nhỏ, nhưng nếu nhập gốc thì một năm là $1{,}03^{12}-1\approx42{,}6\%$, cao gấp nhiều lần lãi tiết kiệm. Lời hứa lợi nhuận cao và "chắc chắn" là dấu hiệu thường gặp của mô hình lừa đảo kiểu Ponzi.`,
      ],
      en: [
        R`The "fake teachers" part of the book argues that schools hardly teach about money, and that many people who advise us on money (sellers of financial products, celebrities) do not really understand it or have their own interests. Kiyosaki wants readers to learn about money themselves instead of handing it all to others.`,
        R`One self-check is to work out the costs. If an investment earns $r$ a year and you pay a fee $f$ a year, its value after $n$ years is about $V_0(1+r-f)^n$. A small yearly gap becomes a large gap over many years because compounding acts on the fee too.`,
        R`A second check is to convert a promise into the same unit. $3\%$ a month sounds small, but compounded over a year it is $1.03^{12}-1\approx42.6\%$, many times a savings rate. A high, "guaranteed" return is a common sign of a Ponzi-style scam.`,
      ],
    },
    phanBien: {
      vi: [
        R`Ý rằng nên học về tài chính được nghiên cứu ủng hộ: phân tích tổng hợp của Kaiser, Lusardi, Menkhoff và Urban (2022) trên $76$ thí nghiệm ngẫu nhiên với hơn $160\,000$ người tham gia cho thấy giáo dục tài chính cải thiện cả hiểu biết lẫn hành vi tài chính. Nghĩa là trường học dạy về tiền có tác dụng, và chính các bài như thế này là một phần của giáo dục đó.`,
        R`Một người thầy đáng tin được đánh giá bằng bằng chứng, sự minh bạch về chi phí và việc họ có lợi ích riêng hay không, chứ không phải bằng việc họ giàu hay nghèo. Câu hỏi đó cũng nên đặt cho chính các tác giả sách làm giàu, kể cả Kiyosaki.`,
      ],
      en: [
        R`The idea that people should learn about money is backed by research: a meta-analysis by Kaiser, Lusardi, Menkhoff and Urban (2022) of $76$ randomised experiments with over $160\,000$ participants finds that financial education improves both financial knowledge and financial behaviour. So teaching money at school does work, and lessons like these are part of that education.`,
        R`A trustworthy teacher is judged by evidence, openness about costs and whether they have their own interests, not by whether they are rich or poor. The same question should be put to authors of get-rich books, Kiyosaki included.`,
      ],
    },
    nguon: [
      BOOK,
      { label: "Kaiser, Lusardi, Menkhoff and Urban, Financial Education Affects Financial Knowledge and Downstream Behaviors, NBER Working Paper 27057 (Journal of Financial Economics, 2022)", url: "https://www.nber.org/papers/w27057" },
      { label: "US SEC Investor.gov, How fees and expenses affect your investment portfolio", url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated" },
    ],
    ungDung: [
      "Hỏi rõ mọi khoản phí trước khi mua một sản phẩm tài chính, và tự quy đổi lãi theo tháng ra lãi theo năm khi nghe một lời mời \"lợi nhuận cao, chắc chắn\".",
      "Ask about every fee before buying a financial product, and convert a monthly rate to a yearly one yourself when you hear an offer of \"high, guaranteed returns\".",
    ],
    kyNang: [
      "Tính lũy thừa lớn, so sánh hai đường tăng trưởng mũ và quy đổi lãi suất giữa các kỳ hạn.",
      "Compute large powers, compare two exponential growth paths and convert interest rates between periods.",
    ],
    luyen: [
      {
        q: R`Hai quỹ cùng sinh lời $8\%$ mỗi năm trước phí. Quỹ A thu phí $0{,}5\%$ mỗi năm, quỹ B thu $2\%$ mỗi năm. Bỏ $100$ triệu đồng vào mỗi quỹ trong $30$ năm, dùng công thức gần đúng $V_0(1+r-f)^n$, mỗi quỹ còn bao nhiêu?`,
        qEn: R`Two funds both earn $8\%$ a year before fees. Fund A charges $0.5\%$ a year, fund B charges $2\%$. Putting $100$ million VND in each for $30$ years and using the approximation $V_0(1+r-f)^n$, how much does each end with?`,
        answer: R`Quỹ A khoảng $875$ triệu đồng, quỹ B khoảng $574$ triệu đồng: chênh khoảng $301$ triệu đồng chỉ vì phí.`,
        answerEn: R`Fund A about $875$ million VND, fund B about $574$ million VND: a gap of about $301$ million VND from fees alone.`,
        steps: [
          R`Quỹ A: $100\cdot1{,}075^{30}\approx875$ triệu đồng.`,
          R`Quỹ B: $100\cdot1{,}06^{30}\approx574$ triệu đồng; chênh $875-574=301$ triệu đồng.`,
        ],
        stepsEn: [
          R`Fund A: $100\cdot1.075^{30}\approx875$ million VND.`,
          R`Fund B: $100\cdot1.06^{30}\approx574$ million VND; the gap is $875-574=301$ million VND.`,
        ],
        checks: [
          { expr: "floor(100*Rational(1075,1000)**30+Rational(1,2))", expect: "875" },
          { expr: "floor(100*Rational(106,100)**30+Rational(1,2))", expect: "574" },
        ],
      },
      {
        q: R`Một người mời bạn góp vốn với lời hứa "lãi chắc chắn $3\%$ mỗi tháng". Quy đổi ra lãi một năm nếu lãi nhập gốc, và giải thích vì sao con số này là dấu hiệu cảnh báo.`,
        qEn: R`Someone invites you to invest with a promise of "a guaranteed $3\%$ a month". Convert this to a yearly rate with compounding and explain why the figure is a warning sign.`,
        answer: R`Khoảng $42{,}58\%$ mỗi năm. Lợi nhuận cao như vậy lại được hứa "chắc chắn" là dấu hiệu thường gặp của lừa đảo, vì lợi nhuận cao luôn đi kèm rủi ro cao.`,
        answerEn: R`About $42.58\%$ a year. Such a high return promised as "guaranteed" is a common sign of fraud, because high returns always come with high risk.`,
        steps: [
          R`Một năm có $12$ kỳ: $1{,}03^{12}\approx1{,}4258$.`,
          R`Lãi năm: $1{,}4258-1\approx42{,}58\%$, gấp nhiều lần lãi tiết kiệm thông thường mà lại không có rủi ro nào được nêu.`,
        ],
        stepsEn: [
          R`A year has $12$ periods: $1.03^{12}\approx1.4258$.`,
          R`Yearly rate: $1.4258-1\approx42.58\%$, many times a normal savings rate, with no risk mentioned.`,
        ],
        checks: [{ expr: "floor(10000*(Rational(103,100)**12-1)+Rational(1,2))", expect: "4258" }],
      },
    ],
  },
];
