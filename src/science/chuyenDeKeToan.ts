/**
 * Chuyên đề kế toán mở rộng: doanh thu, chi phí và lợi nhuận; khấu hao; nợ xấu và xóa sổ;
 * bảng cân đối kế toán. Số liệu là ví dụ để học cách tính, đơn vị triệu đồng.
 */
import type { ChuyenDe } from "./chuyenDe.ts";

const R = String.raw;

export const keToan: ChuyenDe[] = [
  {
    id: "doanh-thu-loi-nhuan",
    area: "ke-toan",
    title: ["Doanh thu, chi phí, lợi nhuận và phương trình kế toán mở rộng", "Revenue, expenses, profit and the expanded accounting equation"],
    giaiThich: {
      vi: [
        R`Doanh thu là giá trị doanh nghiệp kiếm được khi đã giao hàng hoặc làm xong dịch vụ, dù khách trả tiền ngay hay trả sau. Đây là nguyên tắc dồn tích: ghi theo lúc phát sinh, không theo lúc nhận tiền. Bán chịu $20$ triệu là có doanh thu $20$ ngay hôm đó, tiền thì vào sau.`,
        R`Chi phí là phần giá trị đã dùng hết để tạo ra doanh thu: giá vốn hàng bán, tiền thuê, lương, khấu hao, lãi vay. Nguyên tắc phù hợp yêu cầu ghi chi phí vào cùng kỳ với doanh thu mà nó tạo ra. Mua máy dùng $5$ năm thì mỗi năm chỉ ghi một phần giá máy vào chi phí.`,
        R`Lợi nhuận đi theo bậc thang: lợi nhuận gộp $=$ doanh thu $-$ giá vốn; lợi nhuận hoạt động $=$ lợi nhuận gộp $-$ chi phí bán hàng và quản lý; lợi nhuận trước thuế $=$ lợi nhuận hoạt động $-$ lãi vay; lợi nhuận sau thuế $=$ lợi nhuận trước thuế $\times(1-t)$ với $t$ là thuế suất, ở Việt Nam thuế thu nhập doanh nghiệp phổ thông là $20\%$.`,
        R`Phương trình kế toán cơ bản là Tài sản $=$ Nợ phải trả $+$ Vốn chủ sở hữu. Vì lợi nhuận làm tăng vốn chủ, ta viết rõ hơn: Tài sản $=$ Nợ phải trả $+$ Vốn góp $+$ Doanh thu $-$ Chi phí $-$ Cổ tức hoặc phần chủ rút. Mỗi nghiệp vụ chỉ dời số giữa các ô, nên hai vế luôn bằng nhau.`,
      ],
      en: [
        R`Revenue is the value a business earns once goods are delivered or a service is done, whether the customer pays now or later. This is the accrual principle: record when it happens, not when cash arrives. A $20$ million credit sale is $20$ of revenue that day; the cash comes later.`,
        R`Expenses are the value used up to earn revenue: cost of goods sold, rent, wages, depreciation, interest. The matching principle puts each expense in the same period as the revenue it helped earn. A machine used for $5$ years puts only part of its price into each year's expenses.`,
        R`Profit comes in steps: gross profit $=$ revenue $-$ cost of goods sold; operating profit $=$ gross profit $-$ selling and admin costs; profit before tax $=$ operating profit $-$ interest; profit after tax $=$ profit before tax $\times(1-t)$ with tax rate $t$, which is $20\%$ for standard corporate income tax in Vietnam.`,
        R`The basic accounting equation is Assets $=$ Liabilities $+$ Equity. Since profit raises equity, we can write more: Assets $=$ Liabilities $+$ Contributed capital $+$ Revenue $-$ Expenses $-$ Dividends or owner withdrawals. Each transaction only moves amounts between boxes, so both sides stay equal.`,
      ],
    },
    ungDung: [
      "Đọc báo cáo kết quả kinh doanh của một công ty niêm yết, biết vì sao công ty có lãi mà vẫn thiếu tiền mặt, và tính lãi thật của một quầy bán hàng ở hội chợ trường.",
      "Read a listed company's income statement, see why a profitable firm can still run short of cash, and work out the real profit of a school fair stall.",
    ],
    kyNang: [
      "Tách thời điểm ghi nhận khỏi thời điểm nhận tiền, tính theo từng bậc và dùng một đẳng thức để tự kiểm tra.",
      "Separate when something is earned from when cash moves, compute in steps and use an identity to check yourself.",
    ],
    luyen: [
      {
        q: "Một cửa hàng có doanh thu 120, giá vốn 70, tiền thuê 12, lương 18, khấu hao 5, lãi vay 3, thuế suất 20% (triệu đồng). Tính lợi nhuận gộp, lợi nhuận hoạt động và lợi nhuận sau thuế.",
        qEn: "A shop has revenue 120, cost of goods sold 70, rent 12, wages 18, depreciation 5, interest 3 and a 20% tax rate (million VND). Find gross profit, operating profit and profit after tax.",
        answer: R`Lợi nhuận gộp $50$, lợi nhuận hoạt động $15$, lợi nhuận sau thuế $9{,}6$ triệu đồng.`,
        answerEn: R`Gross profit $50$, operating profit $15$, profit after tax $9.6$ million VND.`,
        steps: [
          R`Lợi nhuận gộp: $120-70=50$.`,
          R`Lợi nhuận hoạt động: $50-12-18-5=15$.`,
          R`Trước thuế: $15-3=12$; sau thuế: $12\cdot 0{,}8=9{,}6$.`,
        ],
        stepsEn: [
          R`Gross profit: $120-70=50$.`,
          R`Operating profit: $50-12-18-5=15$.`,
          R`Before tax: $15-3=12$; after tax: $12\cdot 0.8=9.6$.`,
        ],
        checks: [
          { expr: "120-70", expect: "50" },
          { expr: "120-70-12-18-5", expect: "15" },
          { expr: "(120-70-12-18-5-3)*Rational(4,5)", expect: "Rational(48,5)" },
        ],
      },
      {
        q: "Đầu năm vốn chủ sở hữu của cửa hàng trên là 60 triệu đồng. Cuối năm chủ rút 4 triệu đồng. Dùng phương trình kế toán mở rộng, tính vốn chủ sở hữu cuối năm.",
        qEn: "The shop above starts the year with equity of 60 million VND. At year end the owner withdraws 4 million. Use the expanded accounting equation to find closing equity.",
        answer: R`$65{,}6$ triệu đồng.`,
        answerEn: R`$65.6$ million VND.`,
        steps: [
          R`Tổng chi phí kể cả thuế: $70+12+18+5+3+2{,}4=110{,}4$, nên doanh thu trừ chi phí bằng $120-110{,}4=9{,}6$.`,
          R`Vốn chủ cuối năm: $60+9{,}6-4=65{,}6$.`,
        ],
        stepsEn: [
          R`Total expenses including tax: $70+12+18+5+3+2.4=110.4$, so revenue less expenses is $120-110.4=9.6$.`,
          R`Closing equity: $60+9.6-4=65.6$.`,
        ],
        checks: [{ expr: "60 + 120 - (70+12+18+5+3+Rational(12,5)) - 4", expect: "Rational(328,5)" }],
      },
    ],
  },
  {
    id: "khau-hao",
    area: "ke-toan",
    title: ["Khấu hao tài sản cố định", "Depreciation of fixed assets"],
    giaiThich: {
      vi: [
        R`Tài sản cố định như máy móc, xe, nhà xưởng được dùng nhiều năm. Khấu hao là chia giá mua (nguyên giá) thành chi phí của từng năm dùng nó. Khấu hao không phải là tiền chi ra hay tiền để dành: tiền đã chi lúc mua máy, khấu hao chỉ phân bổ khoản đó theo thời gian.`,
        R`Khấu hao đường thẳng: mỗi năm $D=\frac{N-S}{n}$ với $N$ là nguyên giá, $S$ là giá trị thanh lý ước tính, $n$ là số năm sử dụng. Khấu hao theo sản lượng: mỗi đơn vị sản phẩm (hay mỗi km) gánh $\frac{N-S}{Q}$ với $Q$ là tổng sản lượng dự kiến.`,
        R`Khấu hao số dư giảm dần: mỗi năm lấy tỉ lệ $r$ nhân với giá trị còn lại đầu năm. Ở Việt Nam $r=\frac1n\cdot k$, với hệ số $k=1{,}5$ khi $n\le 4$, $k=2$ khi $4<n\le 6$, $k=2{,}5$ khi $n>6$. Khi số khấu hao theo cách này nhỏ hơn giá trị còn lại chia số năm còn lại, ta chuyển sang chia đều phần còn lại.`,
        R`Trong sổ, ghi Nợ Chi phí khấu hao, Có Hao mòn lũy kế. Hao mòn lũy kế là tài khoản điều chỉnh giảm tài sản, nên giá trị còn lại trên bảng cân đối $=$ nguyên giá $-$ hao mòn lũy kế. Vì khấu hao làm giảm lợi nhuận mà không làm giảm tiền, khi tính dòng tiền từ lợi nhuận ta cộng lại khoản này.`,
      ],
      en: [
        R`Fixed assets such as machines, vehicles and buildings are used for many years. Depreciation splits the purchase price (cost) into an expense for each year of use. Depreciation is not cash paid or cash saved: the cash went out when the machine was bought, and depreciation only spreads that cost over time.`,
        R`Straight line: each year $D=\frac{N-S}{n}$ with cost $N$, estimated salvage value $S$ and useful life $n$ years. Units of production: each unit (or each km) carries $\frac{N-S}{Q}$ where $Q$ is the total expected output.`,
        R`Declining balance: each year apply a rate $r$ to the value left at the start of the year. In Vietnam $r=\frac1n\cdot k$ with $k=1.5$ when $n\le 4$, $k=2$ when $4<n\le 6$, $k=2.5$ when $n>6$. Once that amount falls below the remaining value divided by the remaining years, switch to splitting the rest evenly.`,
        R`In the books, debit Depreciation expense and credit Accumulated depreciation. Accumulated depreciation reduces an asset, so the balance sheet shows book value $=$ cost $-$ accumulated depreciation. Depreciation lowers profit without lowering cash, so cash flow worked out from profit adds it back.`,
      ],
    },
    ungDung: [
      "Tính giá trị còn lại của chiếc xe máy hay máy tính sau vài năm, so sánh lợi nhuận của hai công ty dùng hai cách khấu hao khác nhau, và hiểu vì sao lãi tăng mà tiền không tăng.",
      "Work out what a motorbike or laptop is worth on the books after a few years, compare the profits of two firms using different methods, and see why profit can rise while cash does not.",
    ],
    kyNang: [
      "Mô hình hóa sự hao mòn bằng hàm bậc nhất và cấp số nhân, và biết khi nào nên đổi cách tính.",
      "Model wear with a linear function and a geometric sequence, and know when to switch between them.",
    ],
    luyen: [
      {
        q: "Một máy có nguyên giá 120 triệu đồng, giá trị thanh lý ước tính 20 triệu đồng, dùng 5 năm. Theo đường thẳng, mỗi năm khấu hao bao nhiêu và giá trị còn lại sau 3 năm là bao nhiêu?",
        qEn: "A machine costs 120 million VND, has an estimated salvage value of 20 million and a 5-year life. Using straight line, find the yearly depreciation and the book value after 3 years.",
        answer: R`Mỗi năm $20$ triệu đồng; sau $3$ năm còn $60$ triệu đồng.`,
        answerEn: R`$20$ million VND a year; $60$ million after $3$ years.`,
        steps: [R`Mỗi năm khấu hao $D=\frac{120-20}{5}=20$.`, R`Giá trị còn lại $=120-3\cdot 20=60$.`],
        stepsEn: [R`$D=\frac{120-20}{5}=20$.`, R`Book value $=120-3\cdot 20=60$.`],
        checks: [{ expr: "(120-20)/5", expect: "20" }, { expr: "120-3*(120-20)/5", expect: "60" }],
      },
      {
        q: "Cùng máy 120 triệu đồng, dùng 5 năm, khấu hao theo số dư giảm dần kiểu Việt Nam. Tính khấu hao từng năm.",
        qEn: "The same 120 million VND machine with a 5-year life uses Vietnam's declining-balance method. Find the depreciation for each year.",
        answer: R`Năm 1 đến năm 5: $48$; $28{,}8$; $17{,}28$; $12{,}96$; $12{,}96$ triệu đồng, cộng lại đúng $120$.`,
        answerEn: R`Years 1 to 5: $48$; $28.8$; $17.28$; $12.96$; $12.96$ million VND, adding up to exactly $120$.`,
        steps: [
          R`$n=5$ nên $k=2$ và $r=\frac15\cdot 2=40\%$.`,
          R`Năm 1: $120\cdot 0{,}4=48$, còn $72$. Năm 2: $72\cdot 0{,}4=28{,}8$, còn $43{,}2$. Năm 3: $43{,}2\cdot 0{,}4=17{,}28$, lớn hơn $43{,}2:3=14{,}4$ nên giữ, còn $25{,}92$.`,
          R`Năm 4: $25{,}92\cdot 0{,}4=10{,}368$ nhỏ hơn $25{,}92:2=12{,}96$, nên chuyển sang chia đều: năm 4 và năm 5 mỗi năm $12{,}96$.`,
        ],
        stepsEn: [
          R`$n=5$ so $k=2$ and $r=\frac15\cdot 2=40\%$.`,
          R`Year 1: $120\cdot 0.4=48$, leaving $72$. Year 2: $72\cdot 0.4=28.8$, leaving $43.2$. Year 3: $43.2\cdot 0.4=17.28$, more than $43.2/3=14.4$ so keep it, leaving $25.92$.`,
          R`Year 4: $25.92\cdot 0.4=10.368$ is below $25.92/2=12.96$, so switch to equal amounts: $12.96$ in each of years 4 and 5.`,
        ],
        checks: [
          { expr: "120*Rational(2,5)*Rational(3,5)**2", expect: "Rational(432,25)" },
          { expr: "120*Rational(3,5)**3/2", expect: "Rational(324,25)" },
          { expr: "48 + Rational(144,5) + Rational(432,25) + 2*Rational(324,25)", expect: "120" },
        ],
      },
      {
        q: "Xe tải nguyên giá 200 triệu đồng, giá trị thanh lý 20 triệu đồng, dự kiến chạy 90 000 km. Năm nay xe chạy 15 000 km. Khấu hao năm nay theo sản lượng là bao nhiêu?",
        qEn: "A truck costs 200 million VND, has a salvage value of 20 million and is expected to run 90,000 km. This year it ran 15,000 km. What is this year's units-of-production depreciation?",
        answer: R`$30$ triệu đồng.`,
        answerEn: R`$30$ million VND.`,
        steps: [R`Mỗi km gánh $\frac{200-20}{90\,000}=0{,}002$ triệu đồng.`, R`Năm nay: $15\,000\cdot 0{,}002=30$.`],
        stepsEn: [R`Each km carries $\frac{200-20}{90\,000}=0.002$ million VND.`, R`This year: $15\,000\cdot 0.002=30$.`],
        checks: [{ expr: "Rational(200-20, 90000)*15000", expect: "30" }],
      },
    ],
  },
  {
    id: "no-xau",
    area: "ke-toan",
    title: ["Nợ xấu, dự phòng và xóa sổ (write-off)", "Bad debts, allowances and write-offs"],
    giaiThich: {
      vi: [
        R`Bán chịu tạo ra khoản phải thu, nhưng không phải khách nào cũng trả. Khoản phải thu khó hoặc không thể thu được gọi là nợ xấu. Nếu cứ ghi đủ khoản phải thu thì tài sản và lợi nhuận đều bị thổi phồng.`,
        R`Phương pháp dự phòng: cuối kỳ ước tính phần có thể mất, ghi Nợ Chi phí dự phòng, Có Dự phòng phải thu khó đòi. Dự phòng là tài khoản điều chỉnh giảm, nên phải thu thuần $=$ phải thu $-$ dự phòng. Doanh nghiệp Việt Nam thường trích theo tuổi nợ: quá hạn từ $6$ tháng đến dưới $1$ năm trích $30\%$, từ $1$ đến dưới $2$ năm $50\%$, từ $2$ đến dưới $3$ năm $70\%$, từ $3$ năm trở lên $100\%$.`,
        R`Xóa sổ (write-off) là khi chắc chắn không thu được một khoản cụ thể: ghi Nợ Dự phòng, Có Phải thu. Phải thu và dự phòng cùng giảm một lượng, nên phải thu thuần và lợi nhuận kỳ này không đổi; chi phí đã được ghi từ lúc lập dự phòng. Nếu sau đó khách lại trả, ta ghi ngược bút toán xóa sổ rồi ghi thu tiền.`,
        R`Ở ngân hàng, nợ xấu là các khoản vay nhóm $3$ đến $5$: quá hạn từ $91$ đến $180$ ngày là nhóm $3$, từ $181$ đến $360$ ngày là nhóm $4$, trên $360$ ngày là nhóm $5$. Tỉ lệ nợ xấu bằng tổng nợ nhóm $3$, $4$, $5$ chia cho tổng dư nợ; đây là một chỉ số người ta theo dõi để đánh giá sức khỏe ngân hàng.`,
      ],
      en: [
        R`Selling on credit creates receivables, but not every customer pays. Amounts that are hard or impossible to collect are bad debts. Keeping receivables at full value would overstate both assets and profit.`,
        R`Allowance method: at period end estimate the likely loss, debit Bad debt expense and credit Allowance for doubtful accounts. The allowance reduces an asset, so net receivables $=$ receivables $-$ allowance. Vietnamese firms often provide by age: $30\%$ for $6$ months to under $1$ year overdue, $50\%$ for $1$ to under $2$ years, $70\%$ for $2$ to under $3$ years, $100\%$ for $3$ years or more.`,
        R`A write-off happens when one specific amount is surely lost: debit Allowance, credit Receivables. Both fall by the same amount, so net receivables and this period's profit do not change; the expense was booked when the allowance was set up. If the customer later pays after all, reverse the write-off, then record the cash.`,
        R`At banks, bad debts are loans in groups $3$ to $5$: $91$ to $180$ days overdue is group $3$, $181$ to $360$ days group $4$, over $360$ days group $5$. The bad-debt ratio, groups $3$, $4$ and $5$ divided by total loans, is one figure people watch to judge a bank's health.`,
      ],
    },
    ungDung: [
      "Đọc phần dự phòng trong báo cáo của một doanh nghiệp, hiểu tin tức về tỉ lệ nợ xấu ngân hàng, và quyết định có nên bán chịu cho khách hay không.",
      "Read the allowance note in a company report, follow news about banks' bad-debt ratios, and decide whether to sell to a customer on credit.",
    ],
    kyNang: [
      "Ước lượng rủi ro theo nhóm, phân biệt lúc ghi chi phí với lúc xóa sổ, và tính tỉ lệ phần trăm trên một tổng.",
      "Estimate risk by group, tell apart when the expense is booked and when the write-off happens, and compute percentages of a total.",
    ],
    luyen: [
      {
        q: "Phải thu cuối năm (triệu đồng): 200 chưa đến hạn, 40 quá hạn 8 tháng, 20 quá hạn 15 tháng, 10 quá hạn 4 năm. Dự phòng đang có 20. Tính dự phòng cần có và số phải trích thêm năm nay.",
        qEn: "Year-end receivables (million VND): 200 not yet due, 40 overdue 8 months, 20 overdue 15 months, 10 overdue 4 years. The allowance stands at 20. Find the allowance needed and the extra expense this year.",
        answer: R`Cần dự phòng $32$, trích thêm $12$ triệu đồng vào chi phí.`,
        answerEn: R`The allowance should be $32$, so $12$ million VND more goes to expense.`,
        steps: [
          R`Dự phòng cần có: $40\cdot 30\%+20\cdot 50\%+10\cdot 100\%=12+10+10=32$.`,
          R`Đã có $20$, nên ghi Nợ Chi phí dự phòng, Có Dự phòng $32-20=12$.`,
        ],
        stepsEn: [
          R`Required allowance: $40\cdot 30\%+20\cdot 50\%+10\cdot 100\%=12+10+10=32$.`,
          R`It holds $20$, so debit Bad debt expense and credit Allowance by $32-20=12$.`,
        ],
        checks: [
          { expr: "40*Rational(3,10) + 20*Rational(1,2) + 10", expect: "32" },
          { expr: "32 - 20", expect: "12" },
        ],
      },
      {
        q: "Sau đó, khoản 10 triệu đồng quá hạn 4 năm được xóa sổ. Phải thu thuần trước và sau khi xóa sổ là bao nhiêu? Lợi nhuận thay đổi thế nào?",
        qEn: "Then the 10 million VND overdue for 4 years is written off. What are net receivables before and after the write-off? How does profit change?",
        answer: R`Phải thu thuần là $238$ cả trước và sau; lợi nhuận không đổi.`,
        answerEn: R`Net receivables are $238$ both before and after; profit does not change.`,
        steps: [
          R`Trước: phải thu $270$, dự phòng $32$, thuần $270-32=238$.`,
          R`Xóa sổ: Nợ Dự phòng $10$, Có Phải thu $10$. Sau: $260-22=238$. Không có tài khoản chi phí nào bị ghi nên lợi nhuận giữ nguyên.`,
        ],
        stepsEn: [
          R`Before: receivables $270$, allowance $32$, net $270-32=238$.`,
          R`Write-off: debit Allowance $10$, credit Receivables $10$. After: $260-22=238$. No expense account is touched, so profit stays the same.`,
        ],
        checks: [{ expr: "(200+40+20+10) - 32", expect: "238" }, { expr: "(270-10) - (32-10)", expect: "238" }],
      },
      {
        q: "Một ngân hàng có tổng dư nợ 1 000 tỉ đồng, trong đó nợ nhóm 3 là 12, nhóm 4 là 8, nhóm 5 là 5 tỉ đồng. Tỉ lệ nợ xấu là bao nhiêu phần trăm?",
        qEn: "A bank has 1,000 billion VND of loans, of which group 3 is 12, group 4 is 8 and group 5 is 5 billion. What is the bad-debt ratio in percent?",
        answer: R`Tỉ lệ nợ xấu là $2{,}5\%$.`,
        answerEn: R`The bad-debt ratio is $2.5\%$.`,
        steps: [R`Nợ xấu $=12+8+5=25$ tỉ đồng.`, R`Tỉ lệ $=\frac{25}{1000}=2{,}5\%$.`],
        stepsEn: [R`Bad debts $=12+8+5=25$ billion VND.`, R`Ratio $=\frac{25}{1000}=2.5\%$.`],
        checks: [{ expr: "100*Rational(12+8+5, 1000)", expect: "Rational(5,2)" }],
      },
    ],
  },
  {
    id: "bang-can-doi",
    area: "ke-toan",
    title: ["Bảng cân đối kế toán", "The balance sheet"],
    giaiThich: {
      vi: [
        R`Bảng cân đối kế toán là ảnh chụp tài chính tại một ngày: bên trái là tài sản (doanh nghiệp đang giữ gì), bên phải là nguồn vốn (tiền đó từ đâu ra). Hai bên luôn bằng nhau vì đó chính là phương trình kế toán Tài sản $=$ Nợ phải trả $+$ Vốn chủ sở hữu.`,
        R`Tài sản chia thành ngắn hạn (tiền, phải thu thuần, hàng tồn kho, dự kiến thành tiền trong $12$ tháng) và dài hạn (tài sản cố định theo giá trị còn lại, đầu tư dài hạn). Nợ phải trả cũng chia ngắn hạn và dài hạn theo mốc $12$ tháng. Vốn chủ sở hữu gồm vốn góp và lợi nhuận sau thuế chưa phân phối.`,
        R`Ba báo cáo nối với nhau: lợi nhuận sau thuế từ báo cáo kết quả kinh doanh, trừ cổ tức, được cộng vào lợi nhuận chưa phân phối trên bảng cân đối; tiền cuối kỳ trên báo cáo lưu chuyển tiền tệ bằng tiền trên bảng cân đối.`,
        R`Hai chỉ số hay dùng: hệ số thanh toán hiện hành bằng tài sản ngắn hạn chia nợ ngắn hạn, lớn hơn $1$ nghĩa là tài sản ngắn hạn đủ trả nợ ngắn hạn; tỉ số nợ trên vốn chủ bằng nợ phải trả chia vốn chủ sở hữu, càng cao thì doanh nghiệp càng dựa vào tiền đi vay.`,
      ],
      en: [
        R`A balance sheet is a financial snapshot on one date: on the left the assets (what the business holds), on the right the sources (where that money came from). The two sides are always equal because that is the accounting equation Assets $=$ Liabilities $+$ Equity.`,
        R`Assets split into current (cash, net receivables, inventory, expected to turn into cash within $12$ months) and non-current (fixed assets at book value, long-term investments). Liabilities also split into current and non-current at $12$ months. Equity holds contributed capital and retained earnings.`,
        R`The three statements link up: profit after tax from the income statement, less dividends, adds to retained earnings on the balance sheet; closing cash on the cash flow statement equals cash on the balance sheet.`,
        R`Two common ratios: the current ratio, current assets divided by current liabilities, where above $1$ means current assets cover current debts; and debt to equity, liabilities divided by equity, where higher means the firm leans more on borrowed money.`,
      ],
    },
    ungDung: [
      "Đọc bảng cân đối của một công ty trước khi mua cổ phiếu hay xin việc, so sánh hai cửa hàng xem bên nào an toàn hơn, và kiểm tra sổ sách câu lạc bộ có khớp không.",
      "Read a company's balance sheet before buying its shares or applying for a job, compare two shops to see which is safer, and check whether a club's books add up.",
    ],
    kyNang: [
      "Sắp xếp thông tin theo nhóm và theo thời hạn, tìm ẩn số từ một đẳng thức, và đọc ý nghĩa của tỉ số.",
      "Group information by kind and by time horizon, solve for an unknown from an identity, and read what a ratio means.",
    ],
    luyen: [
      {
        q: "Một công ty có (triệu đồng): tiền 30, phải thu 50, dự phòng phải thu 5, hàng tồn kho 45, tài sản cố định nguyên giá 200, hao mòn lũy kế 60, phải trả người bán 40, vay ngắn hạn 30, vay dài hạn 70, vốn góp 100. Tìm lợi nhuận chưa phân phối và tổng tài sản.",
        qEn: "A company has (million VND): cash 30, receivables 50, allowance 5, inventory 45, fixed assets at cost 200, accumulated depreciation 60, payables 40, short-term loans 30, long-term loans 70, contributed capital 100. Find retained earnings and total assets.",
        answer: R`Tổng tài sản $260$, lợi nhuận chưa phân phối $20$ triệu đồng.`,
        answerEn: R`Total assets $260$, retained earnings $20$ million VND.`,
        steps: [
          R`Tài sản ngắn hạn: $30+(50-5)+45=120$. Tài sản dài hạn: $200-60=140$. Tổng tài sản $260$.`,
          R`Nợ phải trả: $40+30+70=140$, nên vốn chủ sở hữu $=260-140=120$.`,
          R`Lợi nhuận chưa phân phối $=120-100=20$.`,
        ],
        stepsEn: [
          R`Current assets: $30+(50-5)+45=120$. Non-current assets: $200-60=140$. Total assets $260$.`,
          R`Liabilities: $40+30+70=140$, so equity $=260-140=120$.`,
          R`Retained earnings $=120-100=20$.`,
        ],
        checks: [
          { expr: "30+(50-5)+45 + (200-60)", expect: "260" },
          { expr: "260 - (40+30+70) - 100", expect: "20" },
        ],
      },
      {
        q: "Với công ty trên, tính hệ số thanh toán hiện hành (làm tròn hai chữ số thập phân) và tỉ số nợ trên vốn chủ.",
        qEn: "For the company above, find the current ratio (to two decimal places) and the debt-to-equity ratio.",
        answer: R`Thanh toán hiện hành $\approx 1{,}71$; nợ trên vốn chủ $=\frac76\approx 1{,}17$.`,
        answerEn: R`Current ratio $\approx 1.71$; debt to equity $=\frac76\approx 1.17$.`,
        steps: [
          R`Nợ ngắn hạn $=40+30=70$, nên hệ số $=\frac{120}{70}\approx 1{,}71$: tài sản ngắn hạn đủ trả nợ ngắn hạn.`,
          R`Nợ trên vốn chủ $=\frac{140}{120}=\frac76\approx 1{,}17$: mỗi đồng vốn chủ đi kèm khoảng $1{,}17$ đồng nợ.`,
        ],
        stepsEn: [
          R`Current liabilities $=40+30=70$, so the ratio $=\frac{120}{70}\approx 1.71$: current assets cover current debts.`,
          R`Debt to equity $=\frac{140}{120}=\frac76\approx 1.17$: each unit of equity comes with about $1.17$ of debt.`,
        ],
        checks: [
          { expr: "floor(100*Rational(120,70) + Rational(1,2))", expect: "171" },
          { expr: "Rational(140,120)", expect: "Rational(7,6)" },
        ],
      },
    ],
  },
];
