export type FormulaPair = readonly [string, string];

export type FinanceFormula = {
  name: FormulaPair;
  abbr?: string;
  formula: string;
  meaning: FormulaPair;
  when: FormulaPair;
  read: FormulaPair;
  example: FormulaPair;
};

export type FormulaGroup = { title: FormulaPair; items: FinanceFormula[] };

export const financeFormulas: FormulaGroup[] = [
  {
    title: ["Cân đối và lợi nhuận", "Balance sheet and profit"],
    items: [
      {
        name: ["Phương trình kế toán", "Accounting equation"],
        formula: "A = L + E",
        meaning: [
          "Mọi tài sản đều có nguồn hình thành: hoặc do chủ góp, hoặc do đi vay. Không có đồng tài sản nào tự xuất hiện.",
          "Every asset is funded either by the owners or by lenders. No asset appears on its own.",
        ],
        when: [
          "Dùng khi kiểm tra một bảng cân đối đã cân chưa, hoặc khi cần thấy một giao dịch làm thay đổi hai dòng cùng lúc.",
          "Use it to check that a balance sheet balances, or to see which two lines a transaction moves together.",
        ],
        read: [
          "Đọc theo hai cột: tài sản bên trái, nguồn vốn bên phải. Mua hàng bằng tiền mặt đổi 3 triệu tiền thành 3 triệu hàng, tổng không đổi. Lệch một đồng nghĩa là có bút toán thiếu hoặc ghi trùng.",
          "Read it in two columns: assets on the left, funding on the right. Paying 3 million cash for stock swaps cash for inventory, so the total stays put. A one-unit mismatch means an entry is missing or duplicated.",
        ],
        example: [
          "Tài sản 100 triệu, nợ phải trả 40 triệu thì vốn chủ sở hữu là 60 triệu.",
          "Assets of 100 million and liabilities of 40 million leave equity of 60 million.",
        ],
      },
      {
        name: ["Lợi nhuận", "Profit"],
        formula: "\\pi = R - C",
        meaning: [
          "Lợi nhuận là phần còn lại của doanh thu sau khi trừ chi phí của đúng kỳ đó. Đây là con số kế toán, không phải tiền trong két.",
          "Profit is what remains of revenue after the expenses of the same period. It is an accounting figure, not cash in the drawer.",
        ],
        when: [
          "Dùng khi đánh giá một kỳ kinh doanh, hoặc so hai phương án cùng doanh thu nhưng khác chi phí.",
          "Use it to judge a period, or to compare two options with the same revenue but different costs.",
        ],
        read: [
          "Trừ đúng kỳ và đúng khoản: máy dùng nhiều năm thì chỉ phần khấu hao của năm nay vào chi phí. Doanh thu ghi khi đã giao hàng, nên lãi có thể xuất hiện trước khi khách trả tiền.",
          "Match the period and the item: a machine used for years puts only this year's depreciation into expense. Revenue is recognised on delivery, so profit can arrive before the customer pays.",
        ],
        example: [
          "Doanh thu 100 triệu, tổng chi phí kể cả thuế 85 triệu thì lợi nhuận ròng là 15 triệu.",
          "Revenue of 100 million and total expenses including tax of 85 million leave a net profit of 15 million.",
        ],
      },
      {
        name: ["Giá vốn hàng bán", "Cost of goods sold"],
        abbr: "COGS",
        formula: "\\mathrm{COGS} = \\mathrm{Inv}_{0} + P - \\mathrm{Inv}_{1}",
        meaning: [
          "Giá vốn là chi phí của đúng số hàng đã bán trong kỳ. Inv0 là tồn đầu kỳ, P là hàng mua thêm, Inv1 là tồn cuối kỳ.",
          "Cost of goods sold is the cost of the units actually sold this period. Inv0 is opening stock, P is purchases, Inv1 is closing stock.",
        ],
        when: [
          "Dùng khi cần tách chi phí hàng đã bán khỏi phần hàng còn nằm trong kho.",
          "Use it to separate the cost of goods sold from the stock still sitting in the warehouse.",
        ],
        read: [
          "Kiểm tra hàng tồn cuối kỳ đã kiểm kê thật chưa. Tồn cuối bị thổi lên thì giá vốn giảm và lãi tăng giả tạo. Đơn vị phải thống nhất: cùng là giá nhập, không trộn giá bán.",
          "Check that closing stock was actually counted. Inflating it lowers cost of sales and invents profit. Keep one unit basis: purchase cost throughout, never a mix with selling prices.",
        ],
        example: [
          "Tồn đầu 20 triệu, mua 70 triệu, tồn cuối 30 triệu thì giá vốn là 60 triệu.",
          "Opening stock of 20 million, purchases of 70 million and closing stock of 30 million give a cost of sales of 60 million.",
        ],
      },
      {
        name: ["Biên lợi nhuận gộp", "Gross margin"],
        abbr: "GM",
        formula: "\\mathrm{GM} = \\dfrac{R - \\mathrm{COGS}}{R}",
        meaning: [
          "Mỗi 100 đồng doanh thu còn lại bao nhiêu sau khi trả tiền hàng, trước khi trả thuê, lương và lãi vay.",
          "How much of every 100 in sales is left after paying for the goods, before rent, wages and interest.",
        ],
        when: [
          "Dùng để so sức mạnh giá của sản phẩm, hoặc theo dõi một mặt hàng qua các tháng.",
          "Use it to compare the pricing power of products, or to track one product across months.",
        ],
        read: [
          "Chỉ so cùng ngành và cùng cách tính giá vốn; bán lẻ và sản xuất có biên rất khác. Biên giảm có thể do hạ giá bán, do giá nhập tăng, hoặc do trộn thêm hàng rẻ.",
          "Compare only within an industry and with the same cost definition; retail and manufacturing differ widely. A falling margin can come from price cuts, dearer inputs or a cheaper product mix.",
        ],
        example: [
          "Doanh thu 100 triệu, giá vốn 70 triệu thì biên gộp là 30%.",
          "Sales of 100 million and a cost of sales of 70 million give a 30% gross margin.",
        ],
      },
      {
        name: ["Biên lợi nhuận ròng", "Net margin"],
        abbr: "NM",
        formula: "\\mathrm{NM} = \\dfrac{\\pi}{R}",
        meaning: [
          "Một đồng doanh thu mang về bao nhiêu lãi cuối cùng, sau mọi chi phí và thuế.",
          "How much final profit one unit of sales brings, after every expense and tax.",
        ],
        when: [
          "Dùng khi so hai doanh nghiệp cùng doanh thu nhưng khác cơ cấu chi phí.",
          "Use it to compare two businesses with the same sales but different cost structures.",
        ],
        read: [
          "Doanh thu bằng 0 thì tỷ lệ không xác định, đừng đọc thành 0%. Bán nhiều với biên mỏng vẫn lãi lớn nếu vòng quay nhanh, nên đọc kèm vòng quay tài sản.",
          "Zero sales leave the ratio undefined, which is not the same as 0%. Thin margins on fast turnover can still earn well, so read it with asset turnover.",
        ],
        example: [
          "Lãi ròng 15 triệu trên doanh thu 100 triệu thì biên ròng là 15%.",
          "A net profit of 15 million on sales of 100 million gives a 15% net margin.",
        ],
      },
      {
        name: ["Dòng tiền kinh doanh gián tiếp", "Indirect operating cash flow"],
        abbr: "CFO",
        formula: "\\mathrm{CFO} = \\pi + D - \\Delta\\mathrm{NWC}",
        meaning: [
          "Bắt đầu từ lãi kế toán, cộng lại khấu hao vì khoản đó không chi tiền, rồi trừ phần vốn lưu động tăng thêm như hàng tồn và phải thu.",
          "Start from accounting profit, add back depreciation because it spends no cash, then subtract the increase in working capital such as stock and receivables.",
        ],
        when: [
          "Dùng khi chỉ có báo cáo lãi lỗ và bảng cân đối mà cần ước lượng tiền thật từ hoạt động.",
          "Use it when you have only a profit statement and a balance sheet and need to estimate real operating cash.",
        ],
        read: [
          "Đây là bản rút gọn, còn phải điều chỉnh các khoản không bằng tiền khác. Lãi dương mà CFO âm thường do phải thu và tồn kho phình ra, tức lãi đang nằm ở khách và ở kho.",
          "This is a shortened version and still needs other non-cash adjustments. Positive profit with negative CFO usually means receivables and stock are swelling, so the profit sits with customers and on shelves.",
        ],
        example: [
          "Lãi 15 triệu, khấu hao 5 triệu, vốn lưu động tăng 4 triệu thì CFO xấp xỉ 16 triệu.",
          "Profit of 15 million, depreciation of 5 million and a 4 million rise in working capital give a CFO of about 16 million.",
        ],
      },
    ],
  },
  {
    title: ["Chi phí, hòa vốn và khấu hao", "Cost, break-even and depreciation"],
    items: [
      {
        name: ["Số dư đảm phí", "Contribution margin"],
        formula: "cm = p - v, \\quad \\mathrm{CMR} = \\dfrac{cm}{p}",
        meaning: [
          "Mỗi đơn vị bán ra góp bao nhiêu để trả chi phí cố định; phần vượt qua định phí mới là lãi. CMR là tỷ lệ đảm phí trên giá bán.",
          "Each unit sold contributes this much towards fixed costs; only what exceeds them becomes profit. CMR is that contribution as a share of price.",
        ],
        when: [
          "Dùng trước khi quyết định giảm giá hoặc nhận thêm đơn hàng, vì nó cho biết mức sàn của giá.",
          "Use it before cutting a price or accepting an extra order, because it shows the floor for the price.",
        ],
        read: [
          "cm dương nhưng nhỏ thì bán nhiều vẫn lỗ nếu định phí lớn. Giảm giá làm cm giảm trên từng đơn vị, nên câu hỏi tiếp theo luôn là phải bán thêm bao nhiêu để bù.",
          "A small positive contribution still loses money when fixed costs are large. A price cut reduces contribution per unit, so the next question is always how much more must be sold to recover it.",
        ],
        example: [
          "Giá 50 nghìn, biến phí 30 nghìn thì cm là 20 nghìn mỗi cuốn và CMR là 40%.",
          "A price of 50 thousand and a variable cost of 30 thousand give a contribution of 20 thousand per unit and a 40% CMR.",
        ],
      },
      {
        name: ["Sản lượng hòa vốn", "Break-even units"],
        abbr: "Q*",
        formula: "Q^{*} = \\dfrac{\\mathrm{FC}}{p - v}",
        meaning: [
          "Số đơn vị tối thiểu phải bán để lợi nhuận bằng 0, khi mỗi đơn vị góp đúng cm vào định phí FC.",
          "The minimum number of units to sell for zero profit, when each unit contributes cm towards fixed costs FC.",
        ],
        when: [
          "Dùng khi định phí và biến phí đơn vị đã rõ và cần một con số bán tối thiểu.",
          "Use it when fixed costs and unit variable cost are known and you need a minimum sales quantity.",
        ],
        read: [
          "Mẫu phải dương; nếu p không lớn hơn v thì bán thêm chỉ lỗ thêm. Kết quả lẻ thì làm tròn lên, vì bán 149,5 cuốn là chuyện không có.",
          "The denominator must be positive; if p does not exceed v, extra sales only add losses. Round a fractional result up, since 149.5 units cannot be sold.",
        ],
        example: [
          "Định phí 3 triệu đồng, cm 20 nghìn đồng thì Q* = 150 cuốn.",
          "Fixed costs of 3 million VND and a contribution of 20 thousand VND give Q* = 150 units.",
        ],
      },
      {
        name: ["Doanh thu hòa vốn", "Break-even revenue"],
        abbr: "R*",
        formula: "R^{*} = \\dfrac{\\mathrm{FC}}{1 - v/p} = \\dfrac{\\mathrm{FC}}{\\mathrm{CMR}}",
        meaning: [
          "Mức doanh thu cần đạt để trang trải định phí, biểu diễn bằng tỷ lệ đảm phí thay vì số lượng.",
          "The sales level that covers fixed costs, expressed through the contribution ratio instead of unit counts.",
        ],
        when: [
          "Dùng khi cửa hàng bán nhiều mặt hàng và không muốn quy tất cả về một sản phẩm.",
          "Use it when a shop sells many products and you do not want to reduce everything to one unit.",
        ],
        read: [
          "Với nhiều mặt hàng, CMR là bình quân theo doanh thu, nên đổi cơ cấu hàng bán là đổi kết quả. Đơn vị của R* là tiền, không phải số lượng.",
          "With several products CMR is a sales-weighted average, so a change in product mix changes the answer. R* is money, not a quantity.",
        ],
        example: [
          "Định phí 3 triệu đồng và CMR 40% cho doanh thu hòa vốn 7,5 triệu đồng.",
          "Fixed costs of 3 million VND and a 40% CMR give break-even revenue of 7.5 million VND.",
        ],
      },
      {
        name: ["Sản lượng đạt lợi nhuận mục tiêu", "Target profit units"],
        formula: "Q = \\dfrac{\\mathrm{FC} + \\pi_{\\mathrm{target}}}{p - v}",
        meaning: [
          "Số đơn vị cần bán để không chỉ hòa vốn mà còn đạt mức lãi đã đặt ra.",
          "The number of units needed not merely to break even but to reach a chosen profit.",
        ],
        when: [
          "Dùng khi chủ doanh nghiệp đặt mục tiêu lãi cho tháng hoặc quý và cần biết mục tiêu đó có khả thi.",
          "Use it when an owner sets a monthly or quarterly profit target and needs to know whether it is reachable.",
        ],
        read: [
          "Lợi nhuận mục tiêu phải cùng gốc với chi phí: dùng lãi trước thuế thì không trừ thuế hai lần. Muốn lãi sau thuế, chia thêm cho (1 − thuế suất).",
          "Keep the target on the same basis as the costs: a pre-tax target must not be taxed twice. For an after-tax target, divide further by (1 - tax rate).",
        ],
        example: [
          "Muốn lãi 1 triệu với định phí 3 triệu và cm 20 nghìn thì cần bán 200 cuốn.",
          "A 1 million profit target with 3 million of fixed costs and a 20 thousand contribution needs 200 units.",
        ],
      },
      {
        name: ["Đòn bẩy hoạt động", "Degree of operating leverage"],
        abbr: "DOL",
        formula: "\\mathrm{DOL} = \\dfrac{\\mathrm{CM}}{\\mathrm{EBIT}} = \\dfrac{\\mathrm{CM}}{\\mathrm{CM} - \\mathrm{FC}}",
        meaning: [
          "Mỗi 1% doanh thu thay đổi kéo lợi nhuận hoạt động thay đổi bao nhiêu phần trăm. Định phí càng lớn, đòn bẩy càng cao.",
          "How many percent operating profit moves for each 1% move in sales. Larger fixed costs give higher leverage.",
        ],
        when: [
          "Dùng khi so hai mô hình kinh doanh, ví dụ tự mua máy với định phí cao và thuê ngoài với biến phí cao.",
          "Use it to compare two business models, such as owning machines with high fixed costs versus outsourcing with high variable costs.",
        ],
        read: [
          "Đòn bẩy cao khuếch đại cả lên lẫn xuống. Con số chỉ đúng tại mức doanh thu đang xét, không phải hằng số cho cả năm.",
          "High leverage amplifies both gains and losses. The figure holds only at the sales level being examined, not for the whole year.",
        ],
        example: [
          "CM 4 triệu, EBIT 1 triệu thì DOL = 4: doanh thu tăng 10% thì EBIT tăng khoảng 40%.",
          "A contribution of 4 million and EBIT of 1 million give a DOL of 4: a 10% rise in sales lifts EBIT by about 40%.",
        ],
      },
      {
        name: ["Khấu hao đường thẳng", "Straight-line depreciation"],
        formula: "D = \\dfrac{C - S}{n}",
        meaning: [
          "Chia đều chênh lệch giữa nguyên giá C và giá trị thanh lý dự kiến S cho n năm sử dụng.",
          "Spread the difference between cost C and expected salvage value S evenly over n years of use.",
        ],
        when: [
          "Dùng cho tài sản hao mòn đều qua các năm và khi cần cách tính đơn giản, dễ kiểm tra.",
          "Use it for assets that wear evenly over time and when a simple, checkable calculation is enough.",
        ],
        read: [
          "Khấu hao là phân bổ chi phí, không phải để dành tiền mặt. Đất thường không khấu hao; tài sản vô hình có thời hạn thì phân bổ theo thời hạn đó.",
          "Depreciation allocates cost; it does not set cash aside. Land is usually not depreciated, while intangible assets with a finite life are amortised over that life.",
        ],
        example: [
          "Máy 100 triệu, giá trị thanh lý 10 triệu, dùng 3 năm thì mỗi năm 30 triệu.",
          "A machine costing 100 million with a 10 million salvage value over 3 years costs 30 million a year.",
        ],
      },
    ],
  },
  {
    title: ["Hiệu quả, thanh khoản và nợ", "Efficiency, liquidity and debt"],
    items: [
      {
        name: ["Vòng quay hàng tồn kho", "Inventory turnover"],
        formula: "\\mathrm{IT} = \\dfrac{\\mathrm{COGS}}{\\overline{\\mathrm{Inv}}}, \\quad \\mathrm{DIO} \\approx \\dfrac{365}{\\mathrm{IT}}",
        meaning: [
          "Một năm hàng tồn quay được mấy vòng, và DIO là số ngày hàng nằm trong kho trước khi bán.",
          "How many times stock turns over in a year, with DIO as the days stock sits before being sold.",
        ],
        when: [
          "Dùng để phát hiện hàng ế hoặc mua quá tay, nhất là khi so cùng ngành.",
          "Use it to spot slow-moving or overbought stock, especially against industry peers.",
        ],
        read: [
          "Dùng tồn kho bình quân, không phải tồn cuối kỳ, để tránh méo do mùa vụ. Vòng quay quá cao cũng có thể do giữ quá ít hàng và mất đơn.",
          "Use average stock, not the closing balance, to avoid seasonal distortion. Very high turnover can also mean too little stock and lost orders.",
        ],
        example: [
          "Giá vốn 360 triệu, tồn bình quân 60 triệu thì 6 vòng một năm, khoảng 61 ngày.",
          "A cost of sales of 360 million and average stock of 60 million give six turns a year, about 61 days.",
        ],
      },
      {
        name: ["Vòng quay khoản phải thu", "Receivable turnover"],
        formula: "\\mathrm{RT} = \\dfrac{R}{\\overline{\\mathrm{AR}}}, \\quad \\mathrm{DSO} \\approx \\dfrac{365}{\\mathrm{RT}}",
        meaning: [
          "Mỗi năm thu được mấy vòng công nợ khách hàng, và DSO là số ngày bình quân để thu tiền.",
          "How many times customer debt is collected in a year, with DSO as the average days to collect.",
        ],
        when: [
          "Dùng khi kiểm tra chính sách bán chịu, hoặc khi lãi đẹp mà tiền không về.",
          "Use it to check credit policy, or when profit looks good while the cash does not arrive.",
        ],
        read: [
          "Doanh thu dồn tích gồm cả hàng bán chịu, nên DSO cao nghĩa là tiền đang nằm ở khách. Doanh thu có thuế hay không thuế phải nhất quán với khoản phải thu.",
          "Accrual revenue includes credit sales, so a high DSO means the money is still with customers. Revenue with or without tax must match how receivables are recorded.",
        ],
        example: [
          "Doanh thu 1.200 triệu, phải thu bình quân 200 triệu thì 6 vòng, khoảng 61 ngày.",
          "Sales of 1,200 million and average receivables of 200 million give six turns, about 61 days.",
        ],
      },
      {
        name: ["Hệ số thanh toán hiện hành", "Current ratio"],
        formula: "\\mathrm{CR} = \\dfrac{\\mathrm{CA}}{\\mathrm{CL}}",
        meaning: [
          "Mỗi đồng nợ ngắn hạn có bao nhiêu đồng tài sản ngắn hạn đứng sau.",
          "How many units of current assets stand behind each unit of short-term debt.",
        ],
        when: [
          "Dùng khi xem doanh nghiệp có đủ nguồn trả các khoản đến hạn trong mười hai tháng tới.",
          "Use it to see whether a business can cover what falls due within twelve months.",
        ],
        read: [
          "Cao chưa chắc tốt: tài sản ngắn hạn có thể nằm hết trong hàng khó bán. Dưới 1 không có nghĩa phá sản ngay nếu dòng tiền đều đặn.",
          "High is not automatically good: current assets may all be slow-moving stock. Below 1 does not mean immediate failure when cash flow is steady.",
        ],
        example: [
          "Tài sản ngắn hạn 90 triệu, nợ ngắn hạn 60 triệu thì CR = 1,5.",
          "Current assets of 90 million and current liabilities of 60 million give a current ratio of 1.5.",
        ],
      },
      {
        name: ["Hệ số thanh toán nhanh", "Quick ratio"],
        formula: "\\mathrm{QR} = \\dfrac{\\mathrm{CA} - \\mathrm{Inv}}{\\mathrm{CL}}",
        meaning: [
          "Bỏ hàng tồn kho ra, còn bao nhiêu tài sản gần tiền để trả nợ ngắn hạn.",
          "Strips stock out to show how much near-cash covers short-term debt.",
        ],
        when: [
          "Dùng khi hàng tồn khó bán nhanh, ví dụ hàng thời trang theo mùa hoặc máy chuyên dụng.",
          "Use it when stock is hard to sell quickly, such as seasonal fashion or specialised machinery.",
        ],
        read: [
          "Tử số vẫn gồm phải thu, mà phải thu cũng có thể không thu được. Dưới 1 là dấu hiệu cần xem thêm dòng tiền và lịch trả nợ.",
          "Receivables remain in the numerator and they too may fail to arrive. Below 1 calls for a look at cash flow and the repayment schedule.",
        ],
        example: [
          "Tài sản ngắn hạn 90 triệu, tồn kho 45 triệu, nợ ngắn hạn 60 triệu thì QR = 0,75.",
          "Current assets of 90 million, stock of 45 million and current liabilities of 60 million give a quick ratio of 0.75.",
        ],
      },
      {
        name: ["Nợ vay trên vốn chủ", "Debt to equity"],
        abbr: "D/E",
        formula: "D/E = \\dfrac{D}{E}",
        meaning: [
          "Mỗi đồng vốn chủ được hỗ trợ bởi bao nhiêu đồng nợ vay chịu lãi.",
          "How much interest-bearing debt supports each unit of equity.",
        ],
        when: [
          "Dùng khi so mức rủi ro tài chính giữa các doanh nghiệp cùng ngành.",
          "Use it to compare financial risk across businesses in one industry.",
        ],
        read: [
          "Phải nói rõ đang dùng nợ vay hay tổng nợ phải trả, vì hai cách cho số rất khác. Vốn chủ âm làm tỷ lệ mất ý nghĩa thông thường.",
          "State whether the debt is interest-bearing or total liabilities, since the two differ widely. Negative equity makes the ratio meaningless in the usual sense.",
        ],
        example: [
          "Nợ vay 120 triệu, vốn chủ 80 triệu thì D/E = 1,5 lần.",
          "Interest-bearing debt of 120 million and equity of 80 million give D/E of 1.5 times.",
        ],
      },
      {
        name: ["Khả năng trả lãi", "Interest coverage"],
        formula: "\\mathrm{ICR} = \\dfrac{\\mathrm{EBIT}}{I}",
        meaning: [
          "Lợi nhuận hoạt động gấp mấy lần chi phí lãi vay trong cùng kỳ.",
          "How many times operating profit covers interest expense in the same period.",
        ],
        when: [
          "Dùng khi đánh giá doanh nghiệp vay nhiều, hoặc khi lãi suất thị trường tăng.",
          "Use it to judge a heavily borrowed business, or when market rates rise.",
        ],
        read: [
          "Chưa tính trả gốc, thuế và thời điểm thu tiền. Hệ số 4 nghe an toàn, nhưng nếu EBIT toàn là phải thu thì vẫn căng.",
          "It ignores principal repayments, tax and collection timing. A coverage of 4 sounds safe, yet it is tight when EBIT is all receivables.",
        ],
        example: [
          "EBIT 20 triệu, lãi vay 5 triệu thì ICR = 4 lần.",
          "EBIT of 20 million and interest of 5 million give coverage of 4 times.",
        ],
      },
      {
        name: ["Tỷ suất sinh lời trên tài sản", "Return on assets"],
        abbr: "ROA",
        formula: "\\mathrm{ROA} = \\dfrac{\\pi}{\\overline{A}}",
        meaning: [
          "Cứ 100 đồng tài sản bình quân tạo ra bao nhiêu đồng lãi ròng.",
          "How much net profit each 100 of average assets produces.",
        ],
        when: [
          "Dùng để so hiệu quả sử dụng tài sản giữa các doanh nghiệp cùng ngành, ít bị đòn bẩy làm nhiễu.",
          "Use it to compare asset productivity within an industry with less distortion from leverage.",
        ],
        read: [
          "Lấy tài sản bình quân và lãi ròng cùng kỳ. Ngành thâm dụng vốn như điện hay thép thường có ROA thấp hơn bán lẻ.",
          "Use average assets and net profit from the same period. Capital-heavy sectors such as power or steel usually run lower ROA than retail.",
        ],
        example: [
          "Lãi ròng 12 triệu, tài sản bình quân 200 triệu thì ROA = 6%.",
          "Net profit of 12 million on average assets of 200 million gives a 6% ROA.",
        ],
      },
      {
        name: ["Tỷ suất sinh lời trên vốn chủ", "Return on equity"],
        abbr: "ROE",
        formula: "\\mathrm{ROE} = \\dfrac{\\pi}{\\overline{E}}",
        meaning: [
          "Cứ 100 đồng vốn chủ tạo ra bao nhiêu đồng lãi ròng cho cổ đông.",
          "How much net profit each 100 of equity earns for shareholders.",
        ],
        when: [
          "Dùng khi nhà đầu tư muốn biết một đồng vốn của mình sinh lời bao nhiêu.",
          "Use it when an investor wants to know what one unit of their capital earns.",
        ],
        read: [
          "Vay nhiều làm ROE tăng dù kinh doanh không giỏi hơn, nên đọc cùng ROA và D/E. Vốn chủ âm làm ROE không còn nghĩa thông thường.",
          "Borrowing lifts ROE without better operations, so read it with ROA and D/E. Negative equity removes the usual meaning.",
        ],
        example: [
          "Lãi ròng 12 triệu, vốn chủ bình quân 80 triệu thì ROE = 15%.",
          "Net profit of 12 million on average equity of 80 million gives a 15% ROE.",
        ],
      },
      {
        name: ["Phân tích DuPont", "DuPont identity"],
        formula: "\\mathrm{ROE} = \\dfrac{\\pi}{R} \\cdot \\dfrac{R}{\\overline{A}} \\cdot \\dfrac{\\overline{A}}{\\overline{E}}",
        meaning: [
          "Tách ROE thành ba động cơ: biên lợi nhuận, vòng quay tài sản và đòn bẩy tài chính.",
          "Splits ROE into three drivers: profit margin, asset turnover and financial leverage.",
        ],
        when: [
          "Dùng khi ROE thay đổi mà chưa biết vì đâu: bán tốt hơn, quay vòng nhanh hơn hay vay nhiều hơn.",
          "Use it when ROE moves and you do not yet know why: better selling, faster turnover or more borrowing.",
        ],
        read: [
          "Ba thừa số bù trừ nhau được: biên mỏng bù bằng vòng quay nhanh là mô hình bán lẻ. ROE cao nhờ thừa số thứ ba là rủi ro, không phải hiệu quả.",
          "The three factors trade off: thin margins offset by fast turnover is the retail model. A high ROE from the third factor is risk, not efficiency.",
        ],
        example: [
          "Biên 5%, vòng quay tài sản 1,5 và đòn bẩy 2 thì ROE = 15%.",
          "A 5% margin, asset turnover of 1.5 and leverage of 2 give a 15% ROE.",
        ],
      },
    ],
  },
  {
    title: ["Giá trị thời gian của tiền", "Time value of money"],
    items: [
      {
        name: ["Lãi đơn", "Simple interest"],
        formula: "A = P(1 + rt)",
        meaning: [
          "Lãi chỉ tính trên vốn gốc, không nhập lãi vào gốc để sinh lãi tiếp.",
          "Interest accrues only on the principal, never on interest already earned.",
        ],
        when: [
          "Dùng cho kỳ hạn ngắn, hoặc khi hợp đồng ghi rõ lãi đơn.",
          "Use it for short terms, or when a contract explicitly states simple interest.",
        ],
        read: [
          "t và r phải cùng đơn vị thời gian: 6% một năm với 9 tháng thì t = 0,75. Trả trước hạn theo lãi đơn thường được tính lại theo số ngày thực tế.",
          "t and r must share a time unit: 6% a year over 9 months means t = 0.75. Early repayment under simple interest is often recalculated on actual days.",
        ],
        example: [
          "100 triệu, 6% một năm, 9 tháng: 100 × (1 + 0,06 × 0,75) = 104,5 triệu.",
          "100 million at 6% a year for 9 months gives 100 × (1 + 0.06 × 0.75) = 104.5 million.",
        ],
      },
      {
        name: ["Lãi kép", "Compound interest"],
        formula: "A = P\\left(1 + \\dfrac{r}{n}\\right)^{nt}",
        meaning: [
          "Lãi được nhập vào gốc mỗi kỳ, nên kỳ sau tính lãi trên cả phần lãi cũ.",
          "Interest joins the principal each period, so later periods earn on earlier interest.",
        ],
        when: [
          "Dùng cho tiết kiệm, vay dài hạn, hoặc bất kỳ khoản nào có lãi nhập gốc.",
          "Use it for savings, long loans, or any balance where interest compounds.",
        ],
        read: [
          "n là số lần ghép lãi mỗi năm, không phải số năm. Cùng 8% một năm, ghép quý cho kết quả cao hơn ghép năm, nên lãi suất danh nghĩa bằng nhau chưa chắc chi phí bằng nhau.",
          "n is the number of compounding periods per year, not the number of years. At the same 8% a year, quarterly compounding pays more than annual, so equal nominal rates need not cost the same.",
        ],
        example: [
          "100 triệu, 8% một năm, ghép quý, 2 năm: 100 × 1,02^8 ≈ 117,17 triệu.",
          "100 million at 8% a year compounded quarterly for 2 years gives 100 × 1.02^8 ≈ 117.17 million.",
        ],
      },
      {
        name: ["Tốc độ tăng trưởng kép hằng năm", "Compound annual growth rate"],
        abbr: "CAGR",
        formula: "\\mathrm{CAGR} = \\left(\\dfrac{V_n}{V_0}\\right)^{1/n} - 1",
        meaning: [
          "Tốc độ tăng trưởng đều mỗi năm quy đổi từ điểm đầu và điểm cuối của cả giai đoạn.",
          "The steady yearly growth that would connect the start and end values of the whole period.",
        ],
        when: [
          "Dùng khi so tăng trưởng qua nhiều năm mà các năm lên xuống khác nhau.",
          "Use it to compare growth over several years when individual years swing.",
        ],
        read: [
          "CAGR là con số tưởng tượng, không phải năm nào cũng tăng đúng mức đó. Nó bỏ qua đường đi ở giữa, nên phải đọc kèm biến động từng năm. V0 phải dương.",
          "CAGR is a synthetic figure; no year need grow exactly that much. It ignores the path in between, so read it with yearly volatility. V0 must be positive.",
        ],
        example: [
          "100 triệu lên 133,1 triệu sau 3 năm thì CAGR = 10% một năm.",
          "100 million growing to 133.1 million in 3 years implies a CAGR of 10% a year.",
        ],
      },
      {
        name: ["Giá trị hiện tại", "Present value"],
        abbr: "PV",
        formula: "\\mathrm{PV} = \\dfrac{\\mathrm{FV}}{(1 + r)^{n}}",
        meaning: [
          "Số tiền nhận trong tương lai quy về giá trị hôm nay theo suất chiết khấu r.",
          "What future money is worth today at discount rate r.",
        ],
        when: [
          "Dùng khi so sánh các khoản tiền nằm ở những thời điểm khác nhau.",
          "Use it to compare amounts that arrive at different times.",
        ],
        read: [
          "r phải cùng kỳ với n và phản ánh rủi ro của đúng khoản tiền đó. r càng cao thì tiền tương lai càng rẻ hôm nay, nên đổi r là đổi toàn bộ kết luận.",
          "r must match the period of n and reflect the risk of that specific cash flow. A higher r makes future money cheaper today, so changing r changes the conclusion.",
        ],
        example: [
          "121 triệu sau 2 năm với r = 10% thì PV = 100 triệu.",
          "121 million in 2 years at r = 10% has a present value of 100 million.",
        ],
      },
      {
        name: ["Giá trị tương lai chuỗi tiền đều", "Future value of an annuity"],
        formula: "\\mathrm{FV} = \\mathrm{PMT} \\cdot \\dfrac{(1 + r)^{n} - 1}{r}",
        meaning: [
          "Gửi đều mỗi kỳ một khoản PMT, sau n kỳ nhận được bao nhiêu, tính cả lãi của từng lần gửi.",
          "Paying a fixed PMT each period grows to this amount after n periods, including interest on every payment.",
        ],
        when: [
          "Dùng cho kế hoạch tiết kiệm đều, quỹ dự phòng, hoặc khoản trả góp đều.",
          "Use it for regular savings plans, reserve funds or equal instalments.",
        ],
        read: [
          "Công thức giả định gửi cuối mỗi kỳ; gửi đầu kỳ thì nhân thêm (1 + r). Khi r = 0, kết quả đơn giản là PMT × n.",
          "The formula assumes end-of-period payments; for payments at the start, multiply by (1 + r). At r = 0 the result is simply PMT × n.",
        ],
        example: [
          "Gửi 10 triệu cuối mỗi năm, 8% một năm, 10 năm: 10 × 14,4866 ≈ 144,87 triệu.",
          "Saving 10 million at each year-end for 10 years at 8% gives 10 × 14.4866 ≈ 144.87 million.",
        ],
      },
      {
        name: ["Giá trị hiện tại ròng", "Net present value"],
        abbr: "NPV",
        formula: "\\mathrm{NPV} = -C_0 + \\sum_{t=1}^{n} \\dfrac{CF_t}{(1 + r)^{t}}",
        meaning: [
          "Tổng giá trị hôm nay của mọi khoản thu, trừ vốn đầu tư ban đầu.",
          "The present value of all inflows less the initial outlay.",
        ],
        when: [
          "Dùng khi quyết định có nên làm một dự án, hoặc chọn giữa các dự án loại trừ nhau.",
          "Use it to decide whether to take a project, or to choose between mutually exclusive ones.",
        ],
        read: [
          "Dương nghĩa là dự án tạo giá trị hơn chi phí vốn với giả định đã chọn; âm thì không. Đổi r là đổi kết luận, nên phải nói rõ r là chi phí vốn nào. So NPV giữa các dự án cùng quy mô và cùng thời hạn.",
          "Positive means the project beats its cost of capital under the stated assumptions; negative does not. Changing r changes the answer, so name which cost of capital r is. Compare NPV across projects of similar size and life.",
        ],
        example: [
          "Chi 100 triệu, thu 60 triệu cuối mỗi năm trong 2 năm, r = 10%: NPV ≈ +4,13 triệu.",
          "Pay 100 million and receive 60 million at each year-end for 2 years at r = 10%: NPV ≈ +4.13 million.",
        ],
      },
      {
        name: ["Tỷ suất hoàn vốn nội bộ", "Internal rate of return"],
        abbr: "IRR",
        formula: "\\mathrm{NPV}(\\mathrm{IRR}) = 0",
        meaning: [
          "Suất chiết khấu làm NPV bằng 0, tức tỷ suất sinh lời của dự án theo dòng tiền dự kiến.",
          "The discount rate that makes NPV zero, that is the project return implied by its forecast cash flows.",
        ],
        when: [
          "Dùng khi cần một con số tỷ lệ dễ so với chi phí vốn.",
          "Use it when a percentage is easier to compare with the cost of capital.",
        ],
        read: [
          "Dòng tiền đổi dấu nhiều lần có thể cho nhiều IRR hoặc không có nghiệm. IRR cao ở dự án nhỏ chưa chắc tốt hơn NPV lớn ở dự án lớn, nên hãy kiểm tra NPV tại chi phí vốn thật.",
          "Several cash-flow sign changes can produce multiple IRRs or none. A high IRR on a small project may lose to a larger NPV, so check NPV at the real cost of capital.",
        ],
        example: [
          "Chi 100 triệu, thu 112 triệu sau một năm thì IRR = 12%.",
          "Paying 100 million for 112 million in one year implies an IRR of 12%.",
        ],
      },
    ],
  },
  {
    title: ["Chi phí vốn, tăng trưởng và định giá", "Cost of capital, growth and valuation"],
    items: [
      {
        name: ["Lợi suất thực", "Real return"],
        formula: "1 + r_{\\mathrm{real}} = \\dfrac{1 + r_{\\mathrm{nom}}}{1 + \\pi}",
        meaning: [
          "Sau lạm phát, sức mua thật sự tăng bao nhiêu.",
          "How much purchasing power actually grows after inflation.",
        ],
        when: [
          "Dùng khi so một khoản đầu tư với giá cả hàng hóa, hoặc khi lãi suất danh nghĩa cao chủ yếu vì lạm phát.",
          "Use it to compare an investment with prices, or when a high nominal rate mostly reflects inflation.",
        ],
        read: [
          "Đừng trừ thẳng lãi trừ lạm phát khi số lớn: 10% và 4% cho 5,77%, không phải 6%. Phải cùng kỳ và cùng rổ giá mới so được.",
          "Do not simply subtract inflation for large numbers: 10% against 4% gives 5.77%, not 6%. Match the period and the price basket.",
        ],
        example: [
          "Lãi 10%, lạm phát 4%: 1,10/1,04 − 1 ≈ 5,77%.",
          "A 10% return with 4% inflation gives 1.10/1.04 - 1 ≈ 5.77%.",
        ],
      },
      {
        name: ["Chi phí vốn bình quân gia quyền", "Weighted average cost of capital"],
        abbr: "WACC",
        formula: "\\mathrm{WACC} = \\dfrac{E}{V} r_e + \\dfrac{D}{V} r_d (1 - T)",
        meaning: [
          "Chi phí bình quân của mỗi đồng vốn huy động, pha trộn vốn chủ và nợ vay sau khi trừ lá chắn thuế.",
          "The average cost of each unit of funding, blending equity and debt after the tax shield.",
        ],
        when: [
          "Dùng làm suất chiết khấu cho dòng tiền của cả doanh nghiệp, hoặc làm mốc so sánh dự án.",
          "Use it as the discount rate for firm-wide cash flows, or as a hurdle for projects.",
        ],
        read: [
          "Trọng số nên theo giá trị thị trường, không theo sổ sách. Chỉ trừ thuế trên lãi vay khi doanh nghiệp có lãi chịu thuế; đang lỗ thì lá chắn chưa dùng được.",
          "Weights should use market values, not book values. Deduct tax on interest only when the firm has taxable profit; a loss-making firm cannot use the shield yet.",
        ],
        example: [
          "E 60, D 40, r_e 15%, r_d 8%, T 20%: 0,6 × 15% + 0,4 × 8% × 0,8 = 11,56%.",
          "E 60, D 40, r_e 15%, r_d 8% and T 20% give 0.6 × 15% + 0.4 × 8% × 0.8 = 11.56%.",
        ],
      },
      {
        name: ["Mô hình định giá tài sản vốn", "Capital asset pricing model"],
        abbr: "CAPM",
        formula: "r_e = r_f + \\beta (r_m - r_f)",
        meaning: [
          "Lợi suất vốn chủ yêu cầu bằng lãi suất phi rủi ro cộng phần bù rủi ro thị trường nhân độ nhạy beta.",
          "The required equity return is the risk-free rate plus the market risk premium times beta.",
        ],
        when: [
          "Dùng khi ước lượng chi phí vốn chủ để tính WACC hoặc định giá.",
          "Use it to estimate the cost of equity for WACC or valuation.",
        ],
        read: [
          "Beta đo độ nhạy với thị trường, không đo rủi ro riêng của công ty. Chọn r_f cùng kỳ hạn và phần bù thị trường dài hạn; đổi giả định là đổi kết quả.",
          "Beta measures sensitivity to the market, not company-specific risk. Match the horizon of r_f and use a long-run market premium; changing assumptions changes the answer.",
        ],
        example: [
          "r_f 3%, beta 1,2, phần bù 6%: r_e = 3% + 1,2 × 6% = 10,2%.",
          "With r_f 3%, beta 1.2 and a 6% premium, r_e = 3% + 1.2 × 6% = 10.2%.",
        ],
      },
      {
        name: ["Mô hình chiết khấu cổ tức Gordon", "Gordon dividend model"],
        formula: "P_0 = \\dfrac{D_1}{r - g}",
        meaning: [
          "Giá trị cổ phiếu bằng cổ tức năm tới chia cho chênh lệch giữa lợi suất yêu cầu và tăng trưởng đều.",
          "A share is worth next year's dividend divided by the gap between required return and steady growth.",
        ],
        when: [
          "Dùng cho doanh nghiệp trả cổ tức ổn định, tăng trưởng đều và thấp hơn lợi suất yêu cầu.",
          "Use it for a stable dividend payer growing steadily below the required return.",
        ],
        read: [
          "Điều kiện r > g bắt buộc; g tiến sát r làm giá bùng nổ phi thực tế. Dùng D1, không dùng cổ tức vừa trả. Kết quả rất nhạy với hai giả định.",
          "r > g is required; g close to r sends the price to unrealistic levels. Use D1, not the dividend just paid. The result is very sensitive to both assumptions.",
        ],
        example: [
          "D1 3.000 đồng, r 12%, g 7%: P0 = 3.000/0,05 = 60.000 đồng.",
          "D1 of 3,000 VND, r 12% and g 7% give P0 = 3,000/0.05 = 60,000 VND.",
        ],
      },
      {
        name: ["Tăng trưởng bền vững", "Sustainable growth"],
        formula: "g = b \\cdot \\mathrm{ROE}, \\quad b = 1 - \\dfrac{\\mathrm{DPS}}{\\mathrm{EPS}}",
        meaning: [
          "Tốc độ lớn tối đa khi giữ nguyên cơ cấu vốn và tỷ lệ chia cổ tức, không phát hành thêm cổ phiếu. b là tỷ lệ lợi nhuận giữ lại.",
          "The fastest growth that keeps the capital structure and payout unchanged without issuing new shares. b is the retention ratio.",
        ],
        when: [
          "Dùng để kiểm tra giả định g trong mô hình Gordon có hợp lý không.",
          "Use it to test whether the g assumed in a Gordon model is plausible.",
        ],
        read: [
          "Đây là mức trần lý thuyết: ROE cao nhờ đòn bẩy thì g cũng mong manh. Muốn tăng nhanh hơn phải tăng vốn hoặc vay thêm, và cả hai đều đổi rủi ro.",
          "This is a theoretical ceiling: an ROE lifted by leverage makes g fragile too. Growing faster needs more capital or debt, and both change risk.",
        ],
        example: [
          "Giữ lại 50% lợi nhuận, ROE 15% thì g = 7,5%.",
          "Retaining 50% of profit with a 15% ROE gives g = 7.5%.",
        ],
      },
      {
        name: ["Thu nhập trên mỗi cổ phiếu", "Earnings per share"],
        abbr: "EPS",
        formula: "\\mathrm{EPS} = \\dfrac{\\pi - \\mathrm{Div}_{\\mathrm{pref}}}{\\mathrm{Shares}}",
        meaning: [
          "Lãi thuộc cổ đông phổ thông chia cho số cổ phiếu phổ thông bình quân trong kỳ.",
          "Profit belonging to ordinary shareholders divided by average ordinary shares in the period.",
        ],
        when: [
          "Dùng để tính P/E và so lợi nhuận trên mỗi cổ phiếu qua các quý.",
          "Use it for P/E and for comparing profit per share across quarters.",
        ],
        read: [
          "Dùng số cổ phiếu bình quân, không phải số cuối kỳ, vì phát hành thêm làm loãng. EPS cao không nói cổ phiếu rẻ hay đắt; phải so với giá.",
          "Use average shares, not the closing count, because new issues dilute. A high EPS says nothing about cheap or expensive; compare it with the price.",
        ],
        example: [
          "Lãi 2 tỷ đồng, không có cổ tức ưu đãi, 1 triệu cổ phiếu: EPS = 2.000 đồng.",
          "Profit of 2 billion VND with no preferred dividend and 1 million shares gives EPS of 2,000 VND.",
        ],
      },
      {
        name: ["Hệ số giá trên thu nhập", "Price to earnings"],
        abbr: "P/E",
        formula: "P/E = \\dfrac{P}{EPS}",
        meaning: [
          "Thị trường trả bao nhiêu đồng cho một đồng lãi mỗi năm.",
          "How many units the market pays for one unit of yearly earnings.",
        ],
        when: [
          "Dùng để so nhanh các cổ phiếu cùng ngành, hoặc xem kỳ vọng tăng trưởng đang được định giá thế nào.",
          "Use it for a quick comparison within an industry, or to see what growth is priced in.",
        ],
        read: [
          "EPS bằng 0 thì không tính được; EPS âm làm tỷ lệ vô nghĩa. P/E thấp có thể là rẻ, cũng có thể là thị trường biết lợi nhuận sắp giảm.",
          "An EPS of zero makes the ratio undefined, and a negative EPS makes it meaningless. A low P/E can be cheap, or the market may expect earnings to fall.",
        ],
        example: [
          "Giá 30.000 đồng, EPS 2.000 đồng: P/E = 15 lần.",
          "A price of 30,000 VND and EPS of 2,000 VND give P/E of 15 times.",
        ],
      },
    ],
  },
];
