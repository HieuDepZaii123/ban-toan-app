import type { Application } from "./types.ts";

const bank: Record<string, Application> = {
  "Phương trình kế toán": {
    answer: 130,
    vi: ["Sau khi dùng 25 triệu đồng tiền mặt trả nợ, xưởng còn 280 triệu đồng tài sản và 175 triệu đồng vốn chủ sở hữu. Nợ phải trả trước giao dịch là bao nhiêu triệu đồng?", "Dùng phương trình kế toán để tìm nợ sau giao dịch rồi cộng lại phần vừa trả.", "Sau giao dịch, nợ là $280-175=105$ triệu đồng. Trước đó, nợ là $105+25=130$ triệu đồng."],
    en: ["After repaying 25 million VND of debt in cash, a workshop has assets of 280 million VND and equity of 175 million VND. What were its liabilities before repayment, in million VND?", "Use the accounting equation to find liabilities after repayment, then add back the amount repaid.", "Liabilities after repayment are $280-175=105$ million VND. Before repayment they were $105+25=130$ million VND."],
  },
  "Lợi nhuận": {
    answer: 24,
    vi: ["Trong quý, một tiệm bánh có doanh thu 186 triệu đồng và lãi ròng 24 triệu đồng. Các chi phí ngoài tiền thuê, kể cả thuế, là 138 triệu đồng. Tiền thuê quý này là bao nhiêu triệu đồng?", "Tìm tổng chi phí từ doanh thu và lợi nhuận, rồi trừ các khoản đã biết.", "Tổng chi phí là $186-24=162$ triệu đồng. Tiền thuê là $162-138=24$ triệu đồng."],
    en: ["A bakery has quarterly revenue of 186 million VND and net profit of 24 million VND. All costs except rent, including taxes, total 138 million VND. What is quarterly rent in million VND?", "Find total costs from revenue and profit, then subtract the known costs.", "Total costs are $186-24=162$ million VND. Rent is $162-138=24$ million VND."],
  },
  "Giá vốn hàng bán": {
    answer: 42,
    vi: ["Đầu tháng cửa hàng có 35 triệu đồng hàng tồn kho, trong tháng nhập thêm 127 triệu đồng và ghi nhận giá vốn hàng bán 120 triệu đồng. Tồn cuối tháng theo giá vốn là bao nhiêu triệu đồng?", "Hàng sẵn để bán gồm tồn đầu kỳ và hàng mua trong kỳ.", "Tổng giá vốn hàng sẵn để bán là $35+127=162$ triệu đồng. Tồn cuối tháng là $162-120=42$ triệu đồng."],
    en: ["A store opens the month with 35 million VND in stock, buys 127 million VND more and records cost of goods sold of 120 million VND. What is closing inventory at cost, in million VND?", "Goods available for sale consist of opening inventory plus purchases.", "Goods available for sale cost $35+127=162$ million VND. Closing inventory is $162-120=42$ million VND."],
  },
  "Biên lợi nhuận gộp": {
    answer: 144,
    vi: ["Một đợt bán hàng có giá vốn 96 triệu đồng và lợi nhuận gộp bằng một phần ba doanh thu. Doanh thu là bao nhiêu triệu đồng?", "Xác định giá vốn chiếm bao nhiêu phần doanh thu.", "Biên gộp là $1/3$, nên giá vốn bằng $2/3$ doanh thu. Doanh thu là $96/(2/3)=144$ triệu đồng."],
    en: ["A sales campaign has cost of goods sold of 96 million VND. Gross profit is one third of revenue. Find revenue in million VND.", "Determine the fraction of sales represented by cost of goods sold.", "Gross margin is $1/3$, so cost of goods sold is $2/3$ of sales. Revenue is $96/(2/3)=144$ million VND."],
  },
  "Biên lợi nhuận ròng": {
    answer: -4,
    vi: ["Một xưởng có doanh thu 240 triệu đồng và tổng chi phí kể cả thuế 249,6 triệu đồng. Biên lợi nhuận ròng là bao nhiêu phần trăm? Giữ nguyên dấu của kết quả.", "Tính lãi hoặc lỗ ròng rồi chia cho doanh thu và đổi sang phần trăm.", "Lợi nhuận ròng là $240-249{,}6=-9{,}6$ triệu đồng. Biên ròng là $-9{,}6/240=-4\\%$."],
    en: ["A workshop reports revenue of 240 million VND and total expenses including tax of 249.6 million VND. Find its net margin as a signed percentage.", "Find net profit or loss, then divide by revenue and convert to a percentage.", "Net profit is $240-249.6=-9.6$ million VND. The net margin is $-9.6/240=-4\\%$."],
  },
  "Dòng tiền kinh doanh gián tiếp": {
    answer: 9,
    vi: ["Một công ty lãi ròng 42 triệu đồng, khấu hao 7 triệu đồng và có dòng tiền kinh doanh 40 triệu đồng. Nếu chỉ điều chỉnh khấu hao và vốn lưu động ròng, vốn lưu động ròng tăng bao nhiêu triệu đồng?", "Cộng lại khấu hao vào lãi ròng rồi so với dòng tiền kinh doanh.", "Ta có $40=42+7-\\Delta NWC$. Vậy vốn lưu động ròng tăng $49-40=9$ triệu đồng."],
    en: ["A company reports net profit of 42 million VND, depreciation of 7 million VND and operating cash flow of 40 million VND. If depreciation and net working capital are the only adjustments, how much did net working capital rise in million VND?", "Add depreciation back to profit and compare with operating cash flow.", "We have $40=42+7-\\Delta NWC$. Net working capital rose by $49-40=9$ million VND."],
  },
  "Số dư đảm phí": {
    answer: 48,
    vi: ["Một vé bán giá 80 nghìn đồng, tỷ lệ số dư đảm phí là 40%. Biến phí mỗi vé là bao nhiêu nghìn đồng?", "Tìm số dư đảm phí mỗi vé từ tỷ lệ và giá bán.", "Mỗi vé đóng góp $80\\cdot0{,}4=32$ nghìn đồng. Biến phí là $80-32=48$ nghìn đồng."],
    en: ["A ticket sells for 80 thousand VND with a contribution margin ratio of 40%. Find the variable cost per ticket in thousand VND.", "Use the ratio and price to find the contribution per ticket.", "Each ticket contributes $80\\cdot0.4=32$ thousand VND. Variable cost is $80-32=48$ thousand VND."],
  },
  "Sản lượng hòa vốn": {
    answer: 167,
    vi: ["Một quầy hàng có định phí 5 triệu đồng, bán mỗi hộp 75 nghìn đồng với biến phí 45 nghìn đồng. Cần bán ít nhất bao nhiêu hộp nguyên để không lỗ?", "Đổi mọi khoản về nghìn đồng, chia định phí cho số dư đảm phí mỗi hộp rồi làm tròn lên.", "Mỗi hộp góp $75-45=30$ nghìn đồng. Vì $5000/30=166+2/3$, cần ít nhất 167 hộp."],
    en: ["A stall has fixed costs of 5 million VND. Each box sells for 75 thousand VND and costs 45 thousand VND in variable expenses. What is the smallest whole number of boxes that avoids a loss?", "Use thousand VND throughout, divide fixed costs by contribution per box and round up.", "Each box contributes $75-45=30$ thousand VND. Since $5000/30=166+2/3$, at least 167 boxes are needed."],
  },
  "Doanh thu hòa vốn": {
    answer: 60,
    vi: ["Một cửa hàng có định phí 21 triệu đồng. Nhóm A chiếm 60% doanh thu với tỷ lệ đảm phí 25%, nhóm B chiếm 40% với tỷ lệ 50%. Nếu cơ cấu này giữ nguyên, doanh thu hòa vốn là bao nhiêu triệu đồng?", "Tính tỷ lệ đảm phí bình quân theo tỷ trọng doanh thu của hai nhóm.", "Tỷ lệ chung là $0{,}6\\cdot25\\%+0{,}4\\cdot50\\%=35\\%$. Doanh thu hòa vốn là $21/0{,}35=60$ triệu đồng."],
    en: ["A shop has fixed costs of 21 million VND. Group A earns 60% of sales at a 25% contribution margin ratio and group B earns 40% at 50%. At this mix, what is break-even revenue in million VND?", "Weight the contribution margin ratios by each group's share of sales.", "The overall ratio is $0.6\\cdot25\\%+0.4\\cdot50\\%=35\\%$. Break-even revenue is $21/0.35=60$ million VND."],
  },
  "Sản lượng đạt lợi nhuận mục tiêu": {
    answer: 350,
    vi: ["Một xưởng có định phí 9 triệu đồng mỗi tháng. Giá bán và biến phí mỗi chiếc lần lượt là 100 và 60 nghìn đồng. Để lãi trước thuế 5 triệu đồng mỗi tháng, xưởng phải bán bao nhiêu chiếc?", "Tổng số dư đảm phí phải trang trải cả định phí lẫn lợi nhuận mục tiêu.", "Tính theo nghìn đồng, số chiếc cần bán là $(9000+5000)/(100-60)=350$."],
    en: ["A workshop has monthly fixed costs of 9 million VND. Each unit sells for 100 thousand VND with a variable cost of 60 thousand VND. How many units yield a monthly pre-tax profit of 5 million VND?", "Total contribution must cover fixed costs and the profit target.", "Working in thousand VND, required sales are $(9000+5000)/(100-60)=350$ units."],
  },
  "Đòn bẩy hoạt động": {
    answer: 12,
    vi: ["Tổng số dư đảm phí là 72 triệu đồng, định phí 48 triệu đồng. Nếu doanh thu tăng 4% trong khi tỷ lệ đảm phí và định phí không đổi, lợi nhuận hoạt động tăng bao nhiêu phần trăm?", "Chia tổng số dư đảm phí cho lợi nhuận hoạt động ban đầu để tìm đòn bẩy hoạt động.", "Lợi nhuận ban đầu là $72-48=24$ triệu đồng. Đòn bẩy bằng $72/24=3$, nên lợi nhuận tăng $3\\cdot4\\%=12\\%$."],
    en: ["Total contribution is 72 million VND and fixed costs are 48 million VND. Sales rise by 4% with the contribution ratio and fixed costs unchanged. What is the percentage increase in operating profit?", "Divide total contribution by initial operating profit to find operating leverage.", "Initial profit is $72-48=24$ million VND. Leverage is $72/24=3$, so profit rises by $3\\cdot4\\%=12\\%$."],
  },
  "Khấu hao đường thẳng": {
    answer: 18,
    vi: ["Một máy giá 138 triệu đồng được khấu hao đường thẳng 15 triệu đồng mỗi năm trong 8 năm. Giá trị thu hồi ước tính cuối kỳ là bao nhiêu triệu đồng?", "Lấy nguyên giá trừ tổng khấu hao trong thời gian sử dụng.", "Tổng khấu hao là $8\\cdot15=120$ triệu đồng. Giá trị thu hồi là $138-120=18$ triệu đồng."],
    en: ["A machine costing 138 million VND is depreciated on a straight-line basis at 15 million VND per year over 8 years. What is its estimated residual value in million VND?", "Subtract total depreciation over the useful life from the initial cost.", "Total depreciation is $8\\cdot15=120$ million VND. The residual value is $138-120=18$ million VND."],
  },
  "Vòng quay hàng tồn kho": {
    answer: 50,
    vi: ["Giá vốn cả năm là 730 triệu đồng. Tồn kho đầu và cuối năm là 80 và 120 triệu đồng. Dùng bình quân hai mốc và năm 365 ngày, tính số ngày tồn kho bình quân.", "Tìm vòng quay bằng cách chia giá vốn cho tồn kho bình quân.", "Tồn kho bình quân là $(80+120)/2=100$ triệu đồng. Vòng quay là $730/100=7{,}3$ lần, tương ứng $365/7{,}3=50$ ngày."],
    en: ["Annual cost of goods sold is 730 million VND. Opening and closing inventories are 80 and 120 million VND. Using their average and a 365-day year, find days inventory outstanding.", "Divide cost of goods sold by average inventory to find turnover.", "Average inventory is $(80+120)/2=100$ million VND. Turnover is $730/100=7.3$ times, giving $365/7.3=50$ days."],
  },
  "Vòng quay khoản phải thu": {
    answer: 140,
    vi: ["Doanh thu bán chịu thuần cả năm là 960 triệu đồng, vòng quay phải thu là 8 lần. Phải thu đầu năm là 100 triệu đồng. Nếu lấy bình quân hai mốc, phải thu cuối năm là bao nhiêu triệu đồng?", "Chia doanh thu bán chịu cho vòng quay để tìm phải thu bình quân.", "Phải thu bình quân là $960/8=120$ triệu đồng. Cuối năm là $2\\cdot120-100=140$ triệu đồng."],
    en: ["Annual net credit sales are 960 million VND and receivables turnover is 8 times. Opening receivables are 100 million VND. Using a two-point average, find closing receivables in million VND.", "Divide credit sales by turnover to find average receivables.", "Average receivables are $960/8=120$ million VND. Closing receivables are $2\\cdot120-100=140$ million VND."],
  },
  "Hệ số thanh toán hiện hành": {
    answer: 2,
    vi: ["Doanh nghiệp có 260 triệu đồng tài sản ngắn hạn và 140 triệu đồng nợ ngắn hạn. Nếu dùng 20 triệu đồng tiền mặt để trả nợ ngắn hạn, hệ số thanh toán hiện hành mới là bao nhiêu lần?", "Giao dịch làm giảm cả tài sản ngắn hạn và nợ ngắn hạn cùng một lượng.", "Hệ số mới bằng $(260-20)/(140-20)=240/120=2$ lần."],
    en: ["A firm has current assets of 260 million VND and current liabilities of 140 million VND. It pays 20 million VND of current liabilities in cash. What is the new current ratio?", "The payment reduces current assets and current liabilities by the same amount.", "The new ratio is $(260-20)/(140-20)=240/120=2$ times."],
  },
  "Hệ số thanh toán nhanh": {
    answer: 70,
    vi: ["Tài sản ngắn hạn là 250 triệu đồng, nợ ngắn hạn là 120 triệu đồng. Hệ số thanh toán nhanh bằng 1,5 lần khi chỉ loại hàng tồn kho. Hàng tồn kho trị giá bao nhiêu triệu đồng?", "Nhân hệ số thanh toán nhanh với nợ ngắn hạn để tìm giá trị tài sản sau khi loại tồn kho.", "Tài sản sau khi loại tồn kho là $1{,}5\\cdot120=180$ triệu đồng. Tồn kho bằng $250-180=70$ triệu đồng."],
    en: ["Current assets are 250 million VND and current liabilities are 120 million VND. The quick ratio is 1.5 when only inventory is excluded. Find inventory in million VND.", "Multiply the quick ratio by current liabilities to recover quick assets.", "Quick assets are $1.5\\cdot120=180$ million VND. Inventory is $250-180=70$ million VND."],
  },
  "Nợ vay trên vốn chủ": {
    answer: 0.6,
    vi: ["Công ty có nợ vay 90 triệu đồng và vốn chủ 120 triệu đồng. Chủ sở hữu góp thêm 30 triệu đồng, nợ vay không đổi. Hệ số nợ vay trên vốn chủ mới là bao nhiêu lần?", "Cập nhật mẫu số trước khi chia số nợ vay cho vốn chủ.", "Vốn chủ mới là $120+30=150$ triệu đồng. Hệ số mới là $90/150=0{,}6$ lần."],
    en: ["A company has debt of 90 million VND and equity of 120 million VND. Owners contribute another 30 million VND while debt stays unchanged. What is the new debt-to-equity ratio?", "Update the denominator before dividing debt by equity.", "New equity is $120+30=150$ million VND. The new ratio is $90/150=0.6$ times."],
  },
  "Khả năng trả lãi": {
    answer: 18,
    vi: ["Lợi nhuận trước lãi vay và thuế là 108 triệu đồng. Hệ số khả năng trả lãi là 6 lần. Chi phí lãi vay trong kỳ bằng bao nhiêu triệu đồng?", "Hệ số trả lãi bằng EBIT chia cho chi phí lãi vay.", "Gọi chi phí lãi vay là $I$. Từ $108/I=6$ suy ra $I=108/6=18$ triệu đồng."],
    en: ["Earnings before interest and tax are 108 million VND and interest coverage is 6 times. Find the period's interest expense in million VND.", "Interest coverage equals EBIT divided by interest expense.", "Let interest expense be $I$. From $108/I=6$ we get $I=108/6=18$ million VND."],
  },
  "Tỷ suất sinh lời trên tài sản": {
    answer: 8,
    vi: ["Lợi nhuận ròng cả năm là 32 triệu đồng. Tổng tài sản đầu và cuối năm lần lượt là 360 và 440 triệu đồng. Dùng bình quân hai mốc để tính ROA theo phần trăm.", "Chia lợi nhuận ròng cho tài sản bình quân rồi đổi sang phần trăm.", "Tài sản bình quân là $(360+440)/2=400$ triệu đồng. Do đó $ROA=32/400=8\\%$."],
    en: ["Annual net income is 32 million VND. Total assets at the start and end of the year are 360 and 440 million VND. Find ROA as a percentage using their average.", "Divide net income by average assets, then convert to a percentage.", "Average assets are $(360+440)/2=400$ million VND. Thus $ROA=32/400=8\\%$."],
  },
  "Tỷ suất sinh lời trên vốn chủ": {
    answer: 310,
    vi: ["ROE năm là 18% với lãi ròng 45 triệu đồng. Vốn chủ đầu năm là 190 triệu đồng. Nếu dùng bình quân đầu và cuối năm, vốn chủ cuối năm là bao nhiêu triệu đồng?", "Từ ROE và lãi ròng, tìm vốn chủ bình quân trước.", "Vốn chủ bình quân là $45/0{,}18=250$ triệu đồng. Cuối năm là $2\\cdot250-190=310$ triệu đồng."],
    en: ["Annual ROE is 18% on net income of 45 million VND. Opening equity is 190 million VND. Using the average of opening and closing equity, find closing equity in million VND.", "Recover average equity from ROE and net income first.", "Average equity is $45/0.18=250$ million VND. Closing equity is $2\\cdot250-190=310$ million VND."],
  },
  "Phân tích DuPont": {
    answer: 2.5,
    vi: ["Theo mô hình DuPont, doanh nghiệp có biên ròng 6%, vòng quay tài sản 1,2 lần và ROE 18%. Hệ số nhân vốn chủ sở hữu bằng bao nhiêu lần?", "ROE là tích của biên ròng, vòng quay tài sản và hệ số cần tìm.", "Tích hai yếu tố đầu là $0{,}06\\cdot1{,}2=0{,}072$. Hệ số nhân là $0{,}18/0{,}072=2{,}5$ lần."],
    en: ["Under the DuPont model, a firm has a 6% net margin, 1.2 times asset turnover and 18% ROE. Find the equity multiplier.", "ROE is the product of net margin, asset turnover and the unknown multiplier.", "The first two factors give $0.06\\cdot1.2=0.072$. The multiplier is $0.18/0.072=2.5$ times."],
  },
  "Lãi đơn": {
    answer: 9,
    vi: ["Vốn 30 triệu đồng tăng thành 31,8 triệu đồng với lãi đơn 8% mỗi năm. Nếu không có dòng tiền khác, thời gian tính lãi là bao nhiêu tháng?", "Tìm số tiền lãi rồi chia cho tiền lãi một tháng.", "Tiền lãi là $31{,}8-30=1{,}8$ triệu đồng. Mỗi tháng có $30\\cdot0{,}08/12=0{,}2$ triệu đồng tiền lãi, nên thời gian là 9 tháng."],
    en: ["A principal of 30 million VND grows to 31.8 million VND at 8% annual simple interest. With no other cash flows, how many months elapsed?", "Find total interest and divide by one month's interest.", "Interest is $31.8-30=1.8$ million VND. Monthly interest is $30\\cdot0.08/12=0.2$ million VND, so 9 months elapsed."],
  },
  "Lãi kép": {
    answer: 20,
    vi: ["Một khoản tiền đạt 22,05 triệu đồng sau một năm với lãi suất danh nghĩa 10% một năm, ghép lãi mỗi sáu tháng. Nếu chỉ có lãi nhập gốc, vốn ban đầu là bao nhiêu triệu đồng?", "Có hai kỳ ghép lãi trong năm, mỗi kỳ hưởng một nửa lãi suất danh nghĩa.", "Hệ số tăng là $(1+0{,}10/2)^2=1{,}1025$. Vốn ban đầu là $22{,}05/1{,}1025=20$ triệu đồng."],
    en: ["A balance reaches 22.05 million VND after one year at a nominal annual rate of 10% compounded semiannually. With interest as the only change, find the initial principal in million VND.", "There are two compounding periods, each at half the nominal annual rate.", "The growth factor is $(1+0.10/2)^2=1.1025$. Initial principal is $22.05/1.1025=20$ million VND."],
  },
  "Tốc độ tăng trưởng kép hằng năm": {
    answer: 10,
    vi: ["Doanh thu tăng từ 100 lên 133,1 triệu đồng sau đúng 3 năm. Tính tốc độ tăng trưởng kép hằng năm theo phần trăm.", "Lấy căn bậc ba của tỷ số doanh thu cuối và đầu kỳ.", "Ta có $(1+g)^3=133{,}1/100=1{,}331$. Vì $1{,}1^3=1{,}331$ nên $g=10\\%$ mỗi năm."],
    en: ["Revenue rises from 100 to 133.1 million VND over exactly 3 years. Find the compound annual growth rate as a percentage.", "Take the cube root of the final-to-initial revenue ratio.", "We have $(1+g)^3=133.1/100=1.331$. Since $1.1^3=1.331$, the annual rate is $g=10\\%$."],
  },
  "Giá trị hiện tại": {
    answer: 50,
    vi: ["Một hợp đồng trả 60,5 triệu đồng sau đúng 2 năm. Với tỷ lệ chiết khấu 10% mỗi năm, khoản tiền đó có giá trị hiện tại bao nhiêu triệu đồng?", "Chiết khấu ngược về hôm nay qua hai kỳ một năm.", "Giá trị hiện tại là $60{,}5/(1+0{,}10)^2=60{,}5/1{,}21=50$ triệu đồng."],
    en: ["A contract pays 60.5 million VND in exactly 2 years. At an annual discount rate of 10%, what is its present value in million VND?", "Discount the payment back to today over two annual periods.", "Present value is $60.5/(1+0.10)^2=60.5/1.21=50$ million VND."],
  },
  "Giá trị tương lai chuỗi tiền đều": {
    answer: 3,
    vi: ["Từ số dư 0, mỗi cuối năm gửi cùng một khoản vào tài khoản hưởng lãi kép 10% mỗi năm. Ngay sau lần gửi thứ ba, số dư là 9,93 triệu đồng. Mỗi lần gửi bao nhiêu triệu đồng?", "Khoản đầu sinh lãi hai năm, khoản thứ hai sinh lãi một năm và khoản cuối chưa sinh lãi.", "Gọi số tiền mỗi lần gửi là $P$. Từ $P(1{,}1^2+1{,}1+1)=9{,}93$, suy ra $P=9{,}93/3{,}31=3$ triệu đồng."],
    en: ["Starting from zero, equal deposits are made at each year-end into an account earning 10% compounded annually. Immediately after the third deposit, the balance is 9.93 million VND. Find each deposit in million VND.", "The first deposit earns interest for two years, the second for one and the last for none.", "For deposit $P$, we have $P(1.1^2+1.1+1)=9.93$, so $P=9.93/3.31=3$ million VND."],
  },
  "Giá trị hiện tại ròng": {
    answer: 10,
    vi: ["Một dự án chi 90 triệu đồng hôm nay, thu ròng 55 triệu đồng cuối năm thứ nhất và 60,5 triệu đồng cuối năm thứ hai. Với tỷ lệ chiết khấu 10% mỗi năm, NPV bằng bao nhiêu triệu đồng?", "Chiết khấu từng khoản thu theo đúng số năm rồi trừ vốn ban đầu.", "Hai khoản thu có giá trị hiện tại lần lượt là $55/1{,}1=50$ và $60{,}5/1{,}1^2=50$ triệu đồng. NPV là $50+50-90=10$ triệu đồng."],
    en: ["A project costs 90 million VND today and returns net cash flows of 55 million VND at year one and 60.5 million VND at year two. At a 10% annual discount rate, find NPV in million VND.", "Discount each inflow over its own time horizon and subtract the initial cost.", "The inflows have present values of $55/1.1=50$ and $60.5/1.1^2=50$ million VND. NPV is $50+50-90=10$ million VND."],
  },
  "Tỷ suất hoàn vốn nội bộ": {
    answer: 20,
    vi: ["Dự án chi 100 triệu đồng ban đầu và chỉ thu một lần 144 triệu đồng sau 2 năm. Tính IRR hằng năm theo phần trăm, với $1+r>0$.", "Đặt giá trị hiện tại ròng bằng 0 và giải phương trình theo $1+r$.", "Từ $-100+144/(1+r)^2=0$ suy ra $1+r=\\sqrt{1{,}44}=1{,}2$. Vậy IRR là 20% mỗi năm."],
    en: ["A project costs 100 million VND initially and pays only once, 144 million VND after 2 years. Find the annual IRR as a percentage, with $1+r>0$.", "Set net present value to zero and solve for $1+r$.", "From $-100+144/(1+r)^2=0$ we get $1+r=\\sqrt{1.44}=1.2$. The annual IRR is 20%."],
  },
  "Lợi suất thực": {
    answer: 5,
    vi: ["Trong một năm, lợi suất danh nghĩa là 9,2% và lạm phát là 4%. Tính chính xác lợi suất thực theo phần trăm.", "Chia hệ số tăng danh nghĩa cho hệ số tăng mức giá rồi trừ 1.", "Ta có $1+r=1{,}092/1{,}04=1{,}05$. Do đó lợi suất thực là 5%."],
    en: ["The nominal return for a year is 9.2% and inflation is 4%. Find the exact real return as a percentage.", "Divide the nominal growth factor by the price growth factor and subtract 1.", "We get $1+r=1.092/1.04=1.05$. The real return is 5%."],
  },
  "Chi phí vốn bình quân gia quyền": {
    answer: 9.6,
    vi: ["Một doanh nghiệp có 60% vốn chủ và 40% nợ vay theo giá trị thị trường. Chi phí vốn chủ là 12% một năm, chi phí nợ trước thuế là 7,5% một năm và thuế suất giả định là 20%. Tính WACC theo phần trăm mỗi năm.", "Điều chỉnh chi phí nợ sau thuế trước khi tính bình quân gia quyền.", "Chi phí nợ sau thuế là $7{,}5\\%(1-0{,}2)=6\\%$. WACC bằng $0{,}6\\cdot12\\%+0{,}4\\cdot6\\%=9{,}6\\%$ mỗi năm."],
    en: ["A firm's market-value funding mix is 60% equity and 40% debt. Annual equity cost is 12%, annual pre-tax debt cost is 7.5% and the assumed tax rate is 20%. Find annual WACC as a percentage.", "Adjust the debt cost for tax before weighting the two costs.", "After-tax debt cost is $7.5\\%(1-0.2)=6\\%$. Annual WACC is $0.6\\cdot12\\%+0.4\\cdot6\\%=9.6\\%$."],
  },
  "Mô hình định giá tài sản vốn": {
    answer: 1.5,
    vi: ["Trong mô hình CAPM, lãi suất phi rủi ro là 4%, lợi suất kỳ vọng của thị trường là 10% và của cổ phiếu là 13% mỗi năm. Tìm hệ số beta của cổ phiếu.", "Tính phần bù rủi ro của cổ phiếu và thị trường so với mức phi rủi ro.", "Theo CAPM, $13-4=\\beta(10-4)$ khi tính theo điểm phần trăm. Vậy $\\beta=9/6=1{,}5$."],
    en: ["Under CAPM the annual risk-free rate is 4%, the expected market return is 10% and the stock's expected return is 13%. Find the stock's beta.", "Find the stock and market risk premiums above the risk-free rate.", "In percentage points, CAPM gives $13-4=\\beta(10-4)$. Thus $\\beta=9/6=1.5$."],
  },
  "Mô hình chiết khấu cổ tức Gordon": {
    answer: 2400,
    vi: ["Theo mô hình Gordon, giá hiện tại là 40 000 đồng mỗi cổ phiếu. Tỷ suất sinh lời yêu cầu là 11% và cổ tức tăng đều 5% mỗi năm. Cổ tức dự kiến năm tới là bao nhiêu đồng mỗi cổ phiếu?", "Nhân giá hiện tại với hiệu giữa tỷ suất sinh lời yêu cầu và tốc độ tăng cổ tức.", "Vì $r>g$, suy ra $D_1=P_0(r-g)=40000(0{,}11-0{,}05)=2400$ đồng mỗi cổ phiếu."],
    en: ["Under the Gordon model, the current price is 40,000 VND per share. The annual required return is 11% and dividends grow steadily at 5% per year. Find next year's dividend in VND per share.", "Multiply the current price by the difference between required return and dividend growth.", "Since $r>g$, we obtain $D_1=P_0(r-g)=40000(0.11-0.05)=2400$ VND per share."],
  },
  "Tăng trưởng bền vững": {
    answer: 9,
    vi: ["Mỗi cổ phiếu có thu nhập 3 000 đồng và cổ tức 1 200 đồng. Nếu ROE giữ ở mức 15% mỗi năm, tốc độ tăng trưởng bền vững theo mô hình giữ lại lợi nhuận là bao nhiêu phần trăm mỗi năm?", "Tính tỷ lệ lợi nhuận giữ lại từ cổ tức và thu nhập trên mỗi cổ phiếu.", "Tỷ lệ giữ lại là $1-1200/3000=0{,}6$. Tốc độ tăng trưởng là $0{,}6\\cdot15\\%=9\\%$ mỗi năm."],
    en: ["Earnings are 3,000 VND per share and dividends are 1,200 VND per share. At a constant annual ROE of 15%, what is the sustainable annual growth rate as a percentage under the retention model?", "Use dividends and earnings per share to find the retention ratio.", "The retention ratio is $1-1200/3000=0.6$. Annual growth is $0.6\\cdot15\\%=9\\%$."],
  },
  "Thu nhập trên mỗi cổ phiếu": {
    answer: 2400,
    vi: ["Công ty lãi ròng 12,6 tỷ đồng, trả cổ tức ưu đãi 0,6 tỷ đồng. Có 4 triệu cổ phiếu phổ thông lưu hành nửa năm đầu và 6 triệu nửa năm sau. Tính EPS cơ bản theo đồng mỗi cổ phiếu.", "Trừ cổ tức ưu đãi và tính số cổ phiếu phổ thông bình quân theo thời gian.", "Lợi nhuận dành cho cổ đông phổ thông là $12{,}6-0{,}6=12$ tỷ đồng. Bình quân có $(4+6)/2=5$ triệu cổ phiếu, nên EPS bằng $12000/5=2400$ đồng."],
    en: ["A firm earns 12.6 billion VND in net income and pays 0.6 billion VND in preferred dividends. It has 4 million common shares outstanding in the first half and 6 million in the second. Find basic EPS in VND per share.", "Subtract preferred dividends and time-weight the common shares.", "Common shareholders' earnings are $12.6-0.6=12$ billion VND. Average shares are $(4+6)/2=5$ million, so EPS is $12000/5=2400$ VND."],
  },
  "Hệ số giá trên thu nhập": {
    answer: 12,
    vi: ["Giá cổ phiếu giữ ở 36 000 đồng trong khi EPS tăng 20% từ mức 2 500 đồng. Hệ số P/E sau khi EPS tăng là bao nhiêu lần?", "Tính EPS mới trước khi chia giá cổ phiếu cho EPS.", "EPS mới là $2500\\cdot1{,}2=3000$ đồng. Do đó $P/E=36000/3000=12$ lần."],
    en: ["A stock's price stays at 36,000 VND while EPS rises by 20% from 2,500 VND. What is the new P/E multiple?", "Update EPS before dividing the share price by earnings per share.", "New EPS is $2500\\cdot1.2=3000$ VND. Thus $P/E=36000/3000=12$ times."],
  },
};

export default bank;
