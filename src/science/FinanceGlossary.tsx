import { useState } from "react";
import { useLang } from "../ui/useLang.ts";

const groups = [
  { title: ["Tiền và lãi","Money and interest"], items: [
    ["Vốn gốc","Principal","Số tiền ban đầu bạn gửi hoặc vay. Gửi 10 triệu, nhận 10,6 triệu thì gốc là 10 triệu.","The amount originally deposited or borrowed. Deposit 10 million and receive 10.6 million back. The principal was 10 million."],
    ["Lãi đơn","Simple interest","Chỉ tính lãi trên gốc ban đầu. Gửi 100 với lãi đơn 5% mỗi năm, sau hai năm có 110.","Interest accrues only on the original principal. At 5% a year, 100 becomes 110 in two years."],
    ["Lãi kép","Compound interest","Lãi được nhập vào gốc để sinh lãi tiếp. Với 5% mỗi năm, 100 thành 105 rồi 110,25.","Interest earns interest. With annual compounding at 5%, 100 grows to 105 and then 110.25."],
    ["Lạm phát","Inflation","Mức giá chung tăng khiến cùng số tiền mua được ít hàng hơn. Một giỏ hàng từ 100 lên 105 là tăng 5%.","A rise in the general price level reduces purchasing power. A representative basket rising from 100 to 105 costs 5% more."],
    ["Lợi suất thực","Real return","Mức tăng sức mua sau lạm phát. Lãi 10%, giá tăng 5% thì sức mua tăng 1,10/1,05 − 1 ≈ 4,76%.","Growth in purchasing power. With a 10% return and 5% inflation, real growth is 1.10/1.05 − 1 ≈ 4.76%."],
    ["Thanh khoản","Liquidity","Khả năng đổi tài sản thành tiền nhanh mà ít phải giảm giá. Một căn nhà có giá cao vẫn có thể mất nhiều tháng mới bán được.","How quickly you can sell an asset with little price concession. A valuable home can take months to sell."],
  ] },
  { title: ["Doanh nghiệp","Business"], items: [
    ["Tài sản","Assets","Nguồn lực doanh nghiệp kiểm soát có thể mang lại lợi ích, như tiền, máy móc và hàng tồn kho.","Resources the business controls that can generate benefits, such as cash, equipment and inventory."],
    ["Nợ phải trả","Liabilities","Nghĩa vụ doanh nghiệp phải thanh toán, gồm cả tiền vay và tiền còn nợ nhà cung cấp.","Obligations the business must settle, including loans and unpaid supplier bills."],
    ["Vốn chủ sở hữu","Equity","Trên bảng cân đối, lấy tài sản trừ nợ phải trả. Tài sản 100, nợ 40 thì vốn chủ sổ sách là 60. Giá thị trường có thể khác.","Book equity equals assets less liabilities. With assets of 100 and liabilities of 40, book equity is 60. Market value can differ."],
    ["Khoản phải thu khách hàng","Accounts receivable","Tiền khách còn nợ cho hàng đã mua hoặc dịch vụ đã nhận. Đây là tài sản nhưng chưa dùng ngay để trả lương được.","Amounts customers still owe for goods or services received. This asset cannot yet be spent as cash."],
    ["Giá vốn hàng bán","COGS · Cost of goods sold","Chi phí của số hàng đã bán trong kỳ. Mua 100 cuốn sổ cùng giá và bán 60 cuốn thì chỉ giá vốn của 60 cuốn được tính vào kỳ này.","Cost of the goods sold this period. Buy 100 identical notebooks at the same price and sell 60. Only the cost of those 60 enters this period’s cost of sales."],
    ["Lợi nhuận gộp","Gross profit","Doanh thu thuần trừ giá vốn hàng bán. Khoản này còn phải trang trải các chi phí khác như tiền thuê cửa hàng.","Net sales minus the cost of goods sold. This amount must still cover other expenses such as shop rent."],
    ["Dòng tiền từ hoạt động kinh doanh","Operating cash flow · CFO","Tiền thực thu trừ tiền thực chi từ hoạt động kinh doanh trong kỳ. Tiền khách trả nợ mua hàng được tính vào đây. Tiền vay ngân hàng thuộc dòng tiền tài chính.","Cash received less cash paid in operations during the period. Customer collections count here. Bank borrowing is a financing cash flow."],
    ["Doanh thu","Revenue","Giá trị hàng hóa hoặc dịch vụ đã bán và đủ điều kiện ghi nhận. Giao hàng bán chịu hôm nay có thể tạo doanh thu trước khi thu tiền.","Income earned from sales. Delivering goods on credit can create revenue before cash arrives."],
    ["Lợi nhuận ròng","Net income","Phần còn lại sau khi tính mọi thu nhập, chi phí và thuế. Tổng thu nhập 100, tổng chi phí kể cả thuế 85 thì lãi 15.","Earnings after all expenses and taxes. Income of 100 less expenses including tax of 85 leaves 15."],
    ["Biên lợi nhuận ròng","Net profit margin","Mỗi 100 đồng doanh thu giữ lại bao nhiêu đồng lãi ròng? Lãi 15 trên doanh thu 100 cho biên 15%.","Net income per unit of revenue. Earning 15 on sales of 100 gives a 15% margin."],
    ["Dòng tiền","Cash flow","Tiền thực sự vào và ra. Thu 80, chi 60 thì dòng tiền ròng là +20. Vay tiền cũng tạo dòng tiền vào dù không tạo doanh thu.","Money actually received or paid. Receipts of 80 and payments of 60 give net cash flow of +20. Borrowing brings in cash without creating revenue."],
    ["Lợi nhuận trước lãi vay và thuế","EBIT · Earnings before interest and taxes","Kết quả trước chi phí lãi vay và thuế thu nhập. Nếu chỉ còn trừ 2 tiền lãi và 3 tiền thuế từ EBIT 12 thì lãi ròng là 7.","Earnings before interest and income taxes. If the only remaining deductions are 2 of interest and 3 of tax, EBIT of 12 leaves 7."],
    ["Vốn lưu động ròng","Net working capital","Tài sản ngắn hạn trừ nợ ngắn hạn. Có 90 và phải trả 70 thì còn chênh lệch 20, một phần có thể nằm trong hàng tồn kho.","Current assets less current liabilities. A surplus of 90 − 70 = 20 may partly be tied up in inventory."],
  ] },
  { title: ["Đầu tư","Investing"], items: [
    ["Cổ phiếu","Stock","Chứng khoán thể hiện quyền sở hữu một phần công ty. Nắm 10 trong 1.000 cổ phần cùng loại duy nhất tương ứng 1%.","An ownership stake in a company. Holding 10 of 1,000 shares in a single-class company gives a 1% stake."],
    ["Cổ tức","Dividend","Phần công ty phân phối cho cổ đông. Có 100 cổ phiếu nhận 2.000 đồng mỗi cổ phiếu thì được 200.000 đồng trước thuế.","A distribution to shareholders. A dividend of 2,000 VND on each of 100 shares pays 200,000 VND before tax."],
    ["Trái phiếu","Bond","Bạn cho tổ chức phát hành vay theo điều khoản đã định. Khả năng nhận đủ gốc và lãi phụ thuộc vào khả năng trả nợ của họ.","You lend to the issuer under agreed terms. Receiving promised payments depends on the issuer’s ability to pay."],
    ["Lãi suất trái phiếu","Coupon rate","Tỷ lệ tính tiền lãi trên mệnh giá. Coupon 6% trên mệnh giá 100 trả 6 mỗi năm dù bạn mua với giá 95.","Annual interest as a percentage of face value. A 6% coupon on 100 pays 6 annually even if you paid 95."],
    ["Tỷ suất sinh lời thực tế","Actual return","Kết quả đã xảy ra. Mua giá 100, bán 108 và nhận cổ tức 2 thì lãi 10% trước phí và thuế.","The result you realized. Buy for 100, sell for 108 and collect 2 in dividends for a 10% return before fees and tax."],
    ["Tỷ suất sinh lời kỳ vọng","Expected return","Trung bình theo xác suất. Nếu lãi 20% hoặc lỗ 10% với cơ hội ngang nhau, kỳ vọng là 5% dù cả hai kết quả đều khác 5%.","A probability-weighted average. Equal chances of gaining 20% or losing 10% give a 5% expected return even though neither outcome is 5%."],
    ["Tỷ suất sinh lời yêu cầu","Required return","Mức sinh lời bạn đòi hỏi để chấp nhận rủi ro. Nếu cần 8% mà chỉ kỳ vọng 5%, giá hiện tại chưa đáp ứng yêu cầu của bạn.","The return you demand for taking risk. If you require 8% and expect 5%, the current price falls short of your target."],
    ["Đa dạng hóa","Diversification","Chia vốn cho các khoản đầu tư có biến động khác nhau để giảm ảnh hưởng của một khoản thua lỗ. Cả thị trường vẫn có thể cùng giảm.","Spreading money across investments that move differently limits exposure to individual losses. The whole market can still fall."],
  ] },
  { title: ["Định giá và vốn","Valuation and capital"], items: [
    ["Giá trị hiện tại","PV · Present value","Giá trị hôm nay của tiền nhận sau này. Với suất chiết khấu 10% mỗi năm, 110 nhận sau một năm đáng giá 100 hôm nay.","What future money is worth today. At a 10% annual discount rate, 110 in one year is worth 100 today."],
    ["Suất chiết khấu","Discount rate","Tỷ lệ dùng để quy tiền tương lai về hôm nay, phản ánh thời gian và rủi ro. Tỷ lệ càng cao, khoản thu cố định trong tương lai càng ít giá trị hôm nay.","The rate used to convert future money into today’s value, reflecting time and risk. A higher rate lowers the present value of a fixed future receipt."],
    ["Chiết khấu dòng tiền","DCF · Discounted cash flow","Ước tính giá trị bằng cách quy từng dòng tiền về cùng thời điểm rồi cộng lại. Với 10% mỗi năm, nhận 110 cuối năm một và 121 cuối năm hai có giá trị hôm nay là 100 + 100.","Value cash flows by discounting each to the same date and adding them. At 10% annually, 110 after one year and 121 after two are worth 100 + 100 today."],
    ["Giá trị hiện tại ròng","NPV · Net present value","Cộng giá trị hiện tại của cả thu và chi. Bỏ 180 hôm nay để nhận các khoản có tổng giá trị hiện tại 200 thì NPV là +20 theo giả định đã chọn.","Add discounted inflows and outflows. Paying 180 today for receipts worth 200 today gives an NPV of +20 under the chosen assumptions."],
    ["Đòn bẩy tài chính","Financial leverage","Vay thêm để đầu tư. Dùng 50 vốn tự có và vay 50 mua tài sản 100. Nếu giá giảm 10, bạn mất 20% vốn tự có trước lãi vay.","Using debt to invest. Buy an asset for 100 with 50 of your own and 50 borrowed. A drop of 10 costs 20% of your equity before interest."],
    ["Lá chắn thuế","Tax shield","Thuế tiết kiệm nhờ khoản được khấu trừ. Nếu đủ thu nhập chịu thuế và được trừ toàn bộ 100 tiền lãi vay, thuế suất 20% giúp tiết kiệm 20 tiền thuế.","Tax saved through a deduction. With sufficient taxable income, fully deductible interest of 100 saves 20 in tax at a 20% rate."],
    ["Chi phí vốn bình quân gia quyền","WACC · Weighted average cost of capital","Bình quân chi phí từng nguồn vốn theo tỷ trọng giá trị thị trường. Khi không có thuế, 40% nợ có chi phí 5% và 60% vốn chủ yêu cầu 15% cho WACC 11%.","Average funding cost weighted by market values. Without taxes, 40% debt costing 5% and 60% equity requiring 15% give an 11% WACC."],
    ["Thu nhập trên mỗi cổ phiếu","EPS · Earnings per share","EPS cơ bản chia lợi nhuận dành cho cổ đông phổ thông cho số cổ phiếu phổ thông lưu hành bình quân gia quyền. 2 tỷ đồng chia 1 triệu cổ phiếu được 2.000 đồng.","Basic EPS divides earnings attributable to ordinary shareholders by weighted average ordinary shares outstanding. 2 billion VND over 1 million shares gives 2,000 VND."],
    ["Hệ số giá trên thu nhập","P/E · Price to earnings","Giá cổ phiếu chia cho EPS cùng đơn vị. Giá 30.000 đồng và EPS 2.000 đồng cho P/E 15 lần. Khi EPS bằng 0 thì không tính được. EPS âm khiến cách so sánh thông thường mất ý nghĩa.","Share price divided by EPS in the same currency. A price of 30,000 and EPS of 2,000 give 15 times earnings. Zero EPS makes the ratio undefined and negative EPS limits ordinary comparisons."],
  ] },
  { title: ["Hiệu quả kinh doanh","Operating performance"], items: [
    ["Biên lợi nhuận gộp","Gross margin","Mỗi 100 đồng doanh thu thuần còn bao nhiêu sau giá vốn? Cửa hàng bán 100, giá vốn 70 thì biên gộp là (100 − 70)/100 = 30%, trước tiền thuê và các chi phí khác.","How much of each 100 in net sales remains after cost of goods sold? Sales of 100 less costs of goods sold of 70 give a 30% gross margin before rent and other expenses."],
    ["Tỷ suất sinh lời trên tài sản","ROA · Return on assets","Đo lãi ròng tạo ra trên mỗi đồng tài sản bình quân trong kỳ. Lãi năm 12 trên tài sản bình quân 200 cho ROA 6%. Nên so sánh các doanh nghiệp cùng ngành.","Net income per unit of average assets over the period. Annual earnings of 12 on average assets of 200 give a 6% ROA. Compare similar businesses."],
    ["Tỷ suất sinh lời trên vốn chủ","ROE · Return on equity","Lãi ròng dành cho cổ đông phổ thông chia vốn chủ phổ thông bình quân. Lãi 12 trên vốn 80 cho ROE 15%. Vay nhiều có thể làm ROE tăng dù hiệu quả sử dụng tài sản không đổi. Vốn chủ âm khiến tỷ lệ khó diễn giải.","Earnings for ordinary shareholders divided by average common equity. Earnings of 12 on 80 give a 15% ROE. Leverage can lift ROE without improving asset productivity. Negative equity makes the ratio difficult to interpret."],
    ["Vòng quay hàng tồn kho","Inventory turnover","Giá vốn hàng bán trong kỳ chia tồn kho bình quân theo giá vốn. Giá vốn năm 360 và tồn kho bình quân 60 tương ứng 6 vòng mỗi năm. Quay nhanh cũng có thể do giữ quá ít hàng.","Cost of goods sold divided by average inventory at cost. Annual cost of sales of 360 on average stock of 60 means six turns per year. Very high turnover can also signal too little stock."],
    ["Lợi nhuận trước lãi vay, thuế và khấu hao","EBITDA · Earnings before interest, taxes, depreciation and amortization","Theo cách tính từ EBIT, cộng lại khấu hao tài sản hữu hình và phân bổ tài sản vô hình. EBIT 20 cộng 5 được EBITDA 25. Khách chưa thanh toán vẫn có thể góp vào con số này.","Add depreciation and amortization back to EBIT. EBIT of 20 plus 5 gives EBITDA of 25. Sales still awaiting customer payment can contribute to this figure."],
  ] },
  { title: ["Thanh khoản và nợ","Liquidity and debt"], items: [
    ["Hệ số thanh toán hiện hành","Current ratio","Tài sản ngắn hạn chia nợ ngắn hạn. Có 90 tài sản ngắn hạn và nợ ngắn hạn 60 thì mỗi đồng nợ được đối ứng bằng 1,5 đồng tài sản. Hàng tồn kho có thể chưa bán kịp ngày trả nợ.","Current assets divided by current liabilities. With 90 against 60, the firm has 1.5 in current assets per unit due. Inventory may not sell before bills fall due."],
    ["Hệ số thanh toán nhanh","Quick ratio · Acid test","Chỉ tính tiền và tương đương tiền, đầu tư ngắn hạn dễ bán và phải thu ngắn hạn có thể thu hồi, rồi chia nợ ngắn hạn. Nếu 90 gồm 30 tiền, 15 phải thu và 45 hàng tồn, nợ 60 thì hệ số là 45/60 = 0,75.","Divide cash and equivalents, marketable short-term investments and collectible current receivables by current liabilities. With 30 cash, 15 receivables, 45 inventory and 60 due, the quick ratio is 45/60 = 0.75."],
    ["Tỷ lệ nợ vay trên vốn chủ","D/E · Debt to equity","Ở đây dùng nợ vay chịu lãi chia vốn chủ theo sổ sách. Nợ vay 120 và vốn chủ 80 cho D/E = 1,5 lần. Khi so sánh, kiểm tra xem nguồn dữ liệu có dùng tổng nợ phải trả thay cho nợ vay hay không.","Here interest-bearing debt is divided by book equity. Debt of 120 against equity of 80 gives 1.5 times. Check whether a data source uses total liabilities instead."],
    ["Khả năng trả lãi","Interest coverage ratio","EBIT chia chi phí lãi vay cùng kỳ. EBIT 20 và lãi vay 5 cho hệ số 4 lần. Chỉ số này chưa tính tiền gốc đến hạn hay thời điểm thu tiền.","EBIT divided by interest expense for the same period. EBIT of 20 and interest of 5 give four times coverage. This omits principal repayments and cash collection timing."],
  ] },
  { title: ["Dòng tiền và giá thị trường","Cash flow and market value"], items: [
    ["Chi tiêu vốn","CAPEX · Capital expenditures","Tiền chi để mua hoặc nâng cấp tài sản dài hạn. Mua máy 50 trả ngay làm tiền giảm 50, dù chi phí máy thường được phân bổ qua nhiều kỳ.","Spending to acquire or improve long-lived assets. Paying 50 for a machine uses 50 in cash now even though its cost is typically spread over several periods."],
    ["Dòng tiền tự do","FCF · Free cash flow","Một cách tính phổ biến là dòng tiền kinh doanh trừ tiền chi đầu tư tài sản dài hạn. Thuần từ kinh doanh 35, chi mua máy 20 thì còn 15. Khi định giá cần kiểm tra đang dùng dòng tiền cho doanh nghiệp hay cho cổ đông.","One common measure is operating cash flow less capital spending. Operations generate 35 and equipment costs 20, leaving 15. For valuation, check whether cash flows are for the firm or equity holders."],
    ["Vốn hóa thị trường","Market capitalization · Market cap","Giá một cổ phiếu nhân số cổ phiếu đang lưu hành nếu chỉ có một loại. Hai triệu cổ phiếu giá 30.000 đồng cho vốn hóa 60 tỷ đồng. Đây là giá trị thị trường của phần cổ đông.","For one share class, multiply price by shares outstanding. Two million shares at 30,000 VND give a market equity value of 60 billion VND."],
    ["Giá trị doanh nghiệp","EV · Enterprise value","Trong ví dụ chỉ có cổ phần phổ thông, nợ vay và tiền dư, lấy vốn hóa cộng giá trị thị trường nợ vay rồi trừ tiền dư. Vốn hóa 60 tỷ, nợ 25 tỷ, tiền dư 5 tỷ cho EV 80 tỷ. Tiền dư làm giảm chi phí mua lại ròng.","With only common equity, debt and surplus cash, add market debt value to market cap and subtract surplus cash. Market cap of 60 billion, debt of 25 billion and surplus cash of 5 billion give EV of 80 billion. Surplus cash reduces the net acquisition cost."],
    ["Bội số giá trị doanh nghiệp trên EBITDA","EV/EBITDA · Enterprise value to EBITDA","EV 80 tỷ chia EBITDA 12 tháng gần nhất 10 tỷ bằng 8 lần. Con số này không cho biết mất 8 năm để hoàn vốn vì EBITDA chưa trừ thuế, đầu tư thay thế và nhu cầu vốn lưu động.","EV of 80 billion divided by trailing annual EBITDA of 10 billion gives 8 times. This does not imply an eight-year payback because EBITDA ignores taxes, replacement investment and working capital needs."],
  ] },
  { title: ["Rủi ro và lợi suất","Risk and return"], items: [
    ["Lãi suất phi rủi ro","Risk-free rate","Mức sinh lời dùng làm mốc khi khoản thanh toán được coi là chắc chắn. Ví dụ, nhận chắc chắn 103 sau một năm với giá hôm nay 100 tương ứng 3% một năm. Khi so sánh, cần cùng đồng tiền và kỳ hạn.","A benchmark return for a payment treated as certain. Paying 100 for a certain 103 in one year implies 3% annually. Match the currency and horizon when comparing returns."],
    ["Phần bù rủi ro","Risk premium","Mức sinh lời kỳ vọng vượt lãi suất phi rủi ro. Nếu kỳ vọng 9% và lãi suất phi rủi ro là 3% cùng kỳ, phần bù là 6 điểm phần trăm. Khoản chênh lệch này không được đảm bảo.","Expected return above the risk-free rate. A 9% expected return versus 3% risk-free over the same period gives a premium of 6 percentage points. The extra return is not guaranteed."],
    ["Mức sụt giảm tối đa","MDD · Maximum drawdown","Mức giảm theo tỷ lệ lớn nhất từ một đỉnh xuống đáy sau đó trong kỳ quan sát. Danh mục đi từ 100 lên 120, xuống 90 rồi về 110. Mức giảm lớn nhất là (120 − 90)/120 = 25% dù cả kỳ vẫn lãi 10%.","The largest percentage drop from a peak to a subsequent low during the period. A portfolio moving from 100 to 120 to 90 to 110 suffers a 25% drawdown despite ending 10% higher."],
  ] },
  { title: ["Đọc giá trái phiếu","Understanding bond prices"], items: [
    ["Mệnh giá trái phiếu","Face value · Par value","Số gốc tổ chức phát hành cam kết hoàn trả khi đáo hạn với trái phiếu trả gốc một lần. Bạn mua giá 95 nhưng mệnh giá 100 thì gốc được hứa trả là 100.","The principal promised at maturity on a bullet bond. Paying 95 for a bond with a face value of 100 still leaves a promised principal payment of 100."],
    ["Ngày đáo hạn","Maturity date","Ngày đến hạn trả phần gốc còn lại. Với trái phiếu trả gốc một lần còn đúng một năm, mệnh giá 100 và lãi cuối năm 5, khoản phải trả vào ngày đó là 105.","The date the remaining principal falls due. A bullet bond with one year left, face value 100 and final interest of 5 promises 105 on that date."],
    ["Lợi suất hiện hành","Current yield","Tiền lãi trái phiếu một năm chia giá mua hiện tại. Trả 95 để nhận 5 tiền lãi mỗi năm cho 5/95 ≈ 5,26%. Chỉ số này bỏ qua chênh lệch giữa giá mua và tiền gốc hoàn trả.","Annual coupon divided by the current price. Paying 95 for an annual coupon of 5 gives 5/95 ≈ 5.26%. This ignores any gain or loss on redemption."],
    ["Lợi suất đến đáo hạn","YTM · Yield to maturity","Suất chiết khấu khiến giá trị hiện tại của các khoản trả theo hợp đồng bằng giá mua. Nếu trả 95 hôm nay và chỉ còn một lần nhận 105 sau đúng một năm, YTM = 105/95 − 1 ≈ 10,53%. Nếu bên vay trả thiếu, lợi suất thực nhận sẽ thấp hơn.","The discount rate that makes the promised payments worth the price paid. Pay 95 now for a single payment of 105 in one year and YTM is 105/95 − 1 ≈ 10.53%. A shortfall in that payment lowers the realized return."],
  ] },
  { title: ["Lựa chọn dự án","Project selection"], items: [
    ["Chi phí cơ hội","Opportunity cost","Giá trị của phương án tốt nhất phải bỏ qua. Nếu dùng kho trống cho dự án thay vì cho thuê thu ròng 60 triệu đồng mỗi năm, dự án làm mất 60 triệu mỗi năm dù bạn không trả tiền thuê cho chính mình.","The value of the best alternative forgone. Using a vacant warehouse for a project gives up 60 million VND per year if renting it out would have earned that much net, even though you pay yourself no rent."],
    ["Chi phí chìm","Sunk cost","Khoản đã chi và không thể thu hồi dù chọn phương án nào. Đã trả 10 triệu đồng khảo sát, không được hoàn lại. Khi quyết định có triển khai tiếp hay không, chỉ tính các khoản thay đổi theo quyết định mới.","A past cost that cannot be recovered under either choice. A nonrefundable 10 million VND survey fee is already spent. When deciding whether to proceed, compare only amounts that change with the decision."],
    ["Tỷ suất hoàn vốn nội bộ","IRR · Internal rate of return","Suất chiết khấu làm NPV bằng 0. Chi 100 hôm nay và chỉ thu 112 sau một năm thì IRR là 12% vì 112/1,12 = 100. Nếu dòng tiền đổi dấu nhiều lần, có thể có nhiều IRR. Hãy kiểm tra NPV tại suất sinh lời yêu cầu.","The discount rate that makes NPV zero. Pay 100 now and receive only 112 in a year. IRR is 12% because 112/1.12 = 100. Multiple cash flow sign changes can produce several IRRs. Check NPV at the required return."],
  ] },
  { title: ["Đánh giá hiệu quả danh mục","Portfolio performance"], items: [
    ["Alpha (α) · Lợi suất vượt mức sau điều chỉnh rủi ro","Alpha · Jensen’s alpha","Alpha là phần lợi suất bình quân còn lại sau khi tính đến rủi ro thị trường. Dùng dữ liệu cùng kỳ, đặt X = lợi suất thị trường trừ lãi suất phi rủi ro, Y = lợi suất danh mục trừ cùng lãi suất đó. Trong hồi quy Y = α + βX + ε, ε là sai số. Nếu trung bình tháng của Y là 1,5%, của X là 1% và β = 1,2 thì α = 1,5% − 1,2 × 1% = 0,3% mỗi tháng. Alpha dương trong mẫu chưa chứng minh kỹ năng quản lý.","Alpha estimates average performance after accounting for market exposure. For matching periods, subtract the risk-free rate from market and portfolio returns to obtain X and Y respectively. In Y = α + βX + ε, ε is the residual. With monthly means of 1.5% for Y and 1% for X and β = 1.2, α = 1.5% − 1.2 × 1% = 0.3% per month. Positive sample alpha alone does not establish skill."],
    ["Beta (β) · Độ nhạy với thị trường","Beta · Market sensitivity","Gọi X và Y là lợi suất thị trường và danh mục sau khi cùng trừ lãi suất phi rủi ro. Với dữ liệu cùng kỳ và Var(X) > 0, β = Cov(X,Y)/Var(X), tức hiệp phương sai chia cho phương sai thị trường vượt mức. Nếu β = 1,2, khi X tăng 1 điểm phần trăm thì Y ước tính tăng 1,2 điểm phần trăm. Từng tháng có thể khác vì danh mục còn chịu tác động riêng.","Let X and Y be market and portfolio returns in excess of the risk-free rate. With matched observations and Var(X) > 0, β = Cov(X,Y)/Var(X). A beta of 1.2 means that a 1 percentage point increase in X corresponds to a 1.2 percentage point rise in fitted Y. Actual monthly returns can differ due to portfolio-specific factors."],
    ["R² · Hệ số xác định","R² · R-squared · Coefficient of determination","Mô hình giải thích được bao nhiêu biến động của lợi suất danh mục vượt lãi suất phi rủi ro? Khi hồi quy tuyến tính bình phương tối thiểu có hệ số chặn và một biến giải thích là lợi suất thị trường vượt lãi suất phi rủi ro, R² = r² nếu cả hai chuỗi đều có biến động. Với tương quan Pearson r = 0,8, R² = 0,64. Mô hình giải thích 64% biến thiên trong mẫu, còn 36% chưa giải thích. Con số 64% không phải xác suất có lãi.","How much variation in portfolio excess returns does the model explain? In a one-factor ordinary least squares regression with an intercept and market excess returns as the predictor, R² = r² when both series vary. With Pearson correlation r = 0.8, R² = 0.64. The model explains 64% of the sample variation and leaves 36% unexplained. This is not a 64% probability of profit."],
  ] },
  { title: ["Quản lý danh mục","Portfolio management"], items: [
    ["Tỷ trọng danh mục","Portfolio weight","Phần giá trị danh mục nằm trong một khoản đầu tư. Nếu có 60 triệu cổ phiếu và 40 triệu trái phiếu, tỷ trọng cổ phiếu là 60%. Khi giá thay đổi, tỷ trọng cũng có thể đổi dù bạn không giao dịch.","The share of a portfolio held in one investment. With 60 million in stocks and 40 million in bonds, stocks have a 60% weight. Price changes can shift weights even without trading."],
    ["Tái cân bằng danh mục","Portfolio rebalancing","Đưa tỷ trọng về mức mục tiêu. Nếu cổ phiếu tăng lên 80 triệu và trái phiếu vẫn là 40 triệu, tổng là 120 triệu. Để trở về tỷ lệ 60/40, cần chuyển 8 triệu từ cổ phiếu sang trái phiếu, còn 72 và 48 triệu. Ví dụ bỏ qua phí và thuế.","Restoring target weights. If stocks rise to 80 million while bonds stay at 40 million, the total is 120 million. Moving 8 million from stocks to bonds restores the 60/40 mix at 72 and 48 million, ignoring fees and taxes."],
    ["Chuẩn tham chiếu","Benchmark","Mốc để đánh giá kết quả đầu tư. Danh mục lãi 9% và chuẩn lãi 7% thì danh mục vượt chuẩn 2 điểm phần trăm. Nên chọn chuẩn có cơ cấu tài sản tương đương và so cùng kỳ, cùng cách tính cổ tức.","A reference for evaluating performance. A 9% portfolio return beats a 7% benchmark by 2 percentage points. Match the asset mix, time period and treatment of dividends."],
    ["Độ biến động","Volatility","Thường đo bằng độ lệch chuẩn của lợi suất. Hai tháng lãi 10% rồi lỗ 10% có trung bình cộng 0% nhưng biến động lớn hơn hai tháng đều 0%. Vốn 100 đi từ 100 lên 110 rồi còn 99.","Usually measured by the standard deviation of returns. Gaining 10% then losing 10% has the same arithmetic average as two flat months but higher volatility. An initial 100 rises to 110 and ends at 99."],
    ["Tương quan lợi suất","Return correlation","Hệ số Pearson từ −1 đến 1 mô tả mức độ hai chuỗi lợi suất cùng biến động theo quan hệ tuyến tính. Ví dụ, −0,6 cho thấy chúng có xu hướng đi ngược chiều. Giá trị 0 vẫn có thể đi kèm quan hệ phi tuyến. Nếu một chuỗi không đổi thì hệ số không xác định.","Pearson correlation ranges from −1 to 1 and measures linear co-movement of returns. For example, −0.6 suggests a tendency to move in opposite directions. Zero can coexist with nonlinear dependence. Correlation is undefined if either series is constant."],
    ["Giá trị tài sản ròng mỗi đơn vị","NAV per unit","Tổng tài sản của quỹ trừ nợ phải trả, chia cho số đơn vị đang lưu hành. Quỹ có tài sản 110 tỷ, nợ 10 tỷ và 10 triệu đơn vị thì NAV là 10.000 đồng mỗi đơn vị. Mua với giá cao hơn NAV là trả thêm một khoản so với giá trị tài sản nhận được.","Fund assets minus liabilities divided by units outstanding. Assets of 110 billion, liabilities of 10 billion and 10 million units give 10,000 VND per unit. Paying more than NAV means paying above the underlying asset value."],
    ["Phí quản lý","Management fee","Khoản quỹ trừ đều trên tài sản để trả cho đơn vị quản lý, thường tính theo phần trăm giá trị mỗi năm. Phí 1% trên 100 triệu là 1 triệu mỗi năm. Phí nhỏ vẫn cộng dồn qua nhiều năm nên cần gộp cả phí giao dịch khi so sánh hai quỹ.","A regular charge on fund assets paid to the manager, usually a yearly percentage. A 1% fee on 100 million VND is 1 million per year. Small fees compound over many years, so compare total costs including trading expenses."],
    ["Tỷ lệ Sharpe","Sharpe ratio","Lợi suất vượt lãi suất phi rủi ro chia cho độ lệch chuẩn của lợi suất cùng kỳ: (Rp − Rf)/σp. Với Rp = 9%, Rf = 3% và σp = 12% thì tỷ lệ bằng 0,5. Chia cho 0 hoặc dùng kỳ không khớp làm chỉ số vô nghĩa; tỷ lệ cao hơn trong mẫu không đảm bảo kết quả tương lai.","Excess return over the risk-free rate divided by the standard deviation of returns for the same period: (Rp − Rf)/σp. With Rp = 9%, Rf = 3% and σp = 12%, the ratio is 0.5. Dividing by zero or mixing periods makes it meaningless, and a higher sample ratio does not guarantee future results."],
    ["Sai số bám sát","Tracking error","Độ lệch chuẩn của hiệu lợi suất giữa danh mục và chuẩn tham chiếu qua các kỳ bằng nhau. Nếu chênh lệch tháng là 1% và −1% thì sai số bám sát là 1 điểm phần trăm. Con số lớn cho thấy danh mục đi xa chuẩn, không tự động nghĩa là kém hơn.","The standard deviation of the return difference between a portfolio and its benchmark over matching periods. Monthly gaps of 1% and −1% give a tracking error of 1 percentage point. A large value means the portfolio departs from the benchmark, not that it is automatically worse."],
  ] },
  { title: ["Định giá cổ phiếu","Equity valuation"], items: [
    ["Tỷ suất cổ tức","Dividend yield","Cổ tức tiền mặt mỗi cổ phiếu trong 12 tháng qua chia cho giá hiện tại. Cổ tức 1.500 đồng và giá 30.000 đồng cho tỷ suất 5%. Chỉ số này chưa tính lãi lỗ do giá cổ phiếu thay đổi.","Cash dividends per share over the past 12 months divided by the current price. A dividend of 1,500 VND on a price of 30,000 VND gives 5%. This excludes share price gains and losses."],
    ["Tỷ lệ chi trả cổ tức","Dividend payout ratio","Bao nhiêu phần lợi nhuận được chia cho cổ đông? Với số cổ phiếu không đổi, cổ tức 1.500 đồng và EPS 3.000 đồng cùng năm cho tỷ lệ 50%. Nếu EPS bằng 0 thì không thể tính theo cách này.","How much of earnings is distributed? With a constant share count, dividends of 1,500 VND and EPS of 3,000 VND for the same year give a 50% payout ratio. This calculation is undefined at zero EPS."],
    ["Giá trị sổ sách mỗi cổ phiếu","BVPS · Book value per share","Lấy vốn chủ sổ sách thuộc cổ đông phổ thông chia số cổ phiếu phổ thông đang lưu hành tại cùng thời điểm. Với 20 tỷ đồng và 1 triệu cổ phiếu, BVPS là 20.000 đồng. Khi thanh lý, số tiền thực nhận có thể khác.","Divide common shareholders’ book equity by common shares outstanding on the same date. With 20 billion VND and 1 million shares, BVPS is 20,000 VND. Liquidation proceeds can differ."],
    ["Hệ số giá trên giá trị sổ sách","P/B · Price to book","Giá cổ phiếu chia BVPS. Giá 30.000 đồng và BVPS 20.000 đồng cho P/B 1,5 lần. Thị trường trả 1,5 đồng cho mỗi đồng vốn chủ sổ sách. P/B thấp có thể phản ánh triển vọng sinh lời yếu. Khi BVPS bằng 0, tỷ số không xác định.","Share price divided by BVPS. A price of 30,000 VND and BVPS of 20,000 VND give a P/B of 1.5 times. A low multiple may reflect weak earnings prospects. The ratio is undefined at zero BVPS."],
    ["Mô hình chiết khấu cổ tức","DDM · Dividend discount model","Ước tính giá trị cổ phiếu bằng giá trị hiện tại của cổ tức tương lai. Trong mô hình Gordon, nếu cổ tức năm tới là 1.500 đồng, tăng đều 4% mỗi năm mãi mãi và lợi suất yêu cầu là 10% mỗi năm, giá trị ước tính là 1.500/(10% − 4%) = 25.000 đồng. Công thức này yêu cầu lợi suất cao hơn tốc độ tăng trưởng.","Estimate a share’s value from the present value of future dividends. Under the Gordon model, a dividend of 1,500 VND next year growing at 4% annually forever with a 10% annual required return gives 1,500/(10% − 4%) = 25,000 VND. This formula requires the return to exceed the growth rate."],
  ] },
] as const;

function normalize(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/α/g, "alpha").replace(/β/g, "beta").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/[^a-z0-9]/g, "");
}

export function FinanceGlossary() {
  const vi = useLang() === "vi";
  const [query, setQuery] = useState("");
  const key = normalize(query);
  const exact = groups.some(group => group.items.some(([, en]) =>
    en.split(" · ").some(name => normalize(name) === key)));
  const matches = groups.map(({title, items}) => ({
    title,
    items: items.filter(([vn, en]) => exact
      ? en.split(" · ").some(name => normalize(name) === key)
      : normalize(vn).includes(key) || normalize(en).includes(key)),
  }));
  const count = matches.reduce((n, group) => n + group.items.length, 0);
  return (
    <details style={{marginBlock: "1rem"}}>
      <summary style={{cursor: "pointer", fontWeight: 600}}>
        {vi ? "Tra cứu thuật ngữ tài chính" : "Financial glossary"}
      </summary>
      <label>
        {vi ? "Tìm theo tên hoặc chữ viết tắt" : "Search by name or abbreviation"}
        <input type="search" value={query} onChange={e => setQuery(e.target.value)}
          placeholder={vi ? "Ví dụ: lai kep, tax shield, WACC" : "Try compound interest, tax shield, WACC"}
          style={{display:"block", width:"100%", boxSizing:"border-box", padding:"0.65rem", font:"inherit"}} />
      </label>
      <p aria-live="polite">{count ? count + (vi ? " thuật ngữ" : count === 1 ? " term" : " terms") :
        (vi ? "Không tìm thấy. Thử nhập tên ngắn hơn." : "No matches. Try a shorter name.")}</p>
      {matches.map(({title, items}) => items.length > 0 && (
        <div key={title[0]}>
          <h3>{title[vi ? 0 : 1]}</h3>
          {title[1] === "Business" && <CreditSale vi={vi} />}
          <dl>
            {items.map(([vn, en, meaning, translation]) => (
              <div key={vn} style={{marginBottom:"1rem"}}>
                <dt><strong>{vi ? vn : en}</strong> · {vi ? en : vn}</dt>
                <dd style={{margin:"0.25rem 0"}}>{vi ? meaning : translation}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </details>
  );
}

function CreditSale({ vi }: { vi: boolean }) {
  const [paid, setPaid] = useState(60);
  const cost = 70;
  const rent = 10;
  const cash = paid - cost - rent;
  return (
    <details>
      <summary style={{cursor: "pointer"}}>
        {vi ? "Thử bán chịu · Có lãi mà vẫn thiếu tiền?" : "Try a credit sale · Profitable but short of cash?"}
      </summary>
      <p>{vi
        ? "Đơn vị là triệu đồng. Tháng này cửa hàng mua hàng giá 70 rồi bán hết với giá 100. Cửa hàng đã trả đủ tiền hàng và 10 tiền thuê. Bỏ qua thuế và các giao dịch khác. Khách sẽ trả hết phần còn nợ vào tháng sau."
        : "Amounts in million VND. This month a shop buys goods for 70 and sells them all for 100. It pays the supplier in full and pays 10 in rent. Ignore taxes and other transactions. Customers settle the balance next month."}</p>
      <label>
        {vi ? "Khách trả trong tháng" : "Collected this month"} · {paid}
        <input style={{width:"100%"}} type="range" min={0} max={100} step={5}
          value={paid} onChange={e => setPaid(Number(e.target.value))} />
      </label>
      <p>{vi ? "Lãi gộp" : "Gross profit"} = 100 − {cost} = {100-cost}. {vi ? "Lãi sau tiền thuê" : "Profit after rent"} = {100-cost} − {rent} = {100-cost-rent}.</p>
      <div aria-live="polite">
        <p>{vi ? "Phải thu" : "Receivables"} = 100 − {paid} = {100-paid}.</p>
        <p>{vi ? "Dòng tiền kinh doanh" : "Operating cash flow"} = {paid} − {cost} − {rent} = <strong>{cash}</strong>.</p>
        <p>{vi
          ? `Tiền mặt ${cash < 0 ? "giảm " + -cash : cash > 0 ? "tăng " + cash : "không đổi"}. Tháng sau thu thêm ${100-paid}, khoản phải thu giảm tương ứng. Doanh thu đã ghi nhận khi bán nên không ghi lần hai.`
          : `Cash ${cash < 0 ? "falls by " + -cash : cash > 0 ? "rises by " + cash : "stays flat"}. Next month the shop collects ${100-paid}, reducing receivables by that amount. The sale was already recorded, so revenue is not counted twice.`}</p>
      </div>
    </details>
  );
}
