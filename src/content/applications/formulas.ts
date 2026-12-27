import type { ExerciseSet } from "./types.ts";

const bank: Record<string, ExerciseSet> = {
  "Phương trình kế toán": [{
    answer: 130,
    vi: ["Sau khi dùng 25 triệu đồng tiền mặt trả nợ, xưởng còn 280 triệu đồng tài sản và 175 triệu đồng vốn chủ sở hữu. Nợ phải trả trước giao dịch là bao nhiêu triệu đồng?", "Dùng phương trình kế toán để tìm nợ sau giao dịch rồi cộng lại phần vừa trả.", "Sau giao dịch, nợ là $280-175=105$ triệu đồng. Trước đó, nợ là $105+25=130$ triệu đồng."],
    en: ["After repaying 25 million VND of debt in cash, a workshop has assets of 280 million VND and equity of 175 million VND. What were its liabilities before repayment, in million VND?", "Use the accounting equation to find liabilities after repayment, then add back the amount repaid.", "Liabilities after repayment are $280-175=105$ million VND. Before repayment they were $105+25=130$ million VND."],
  }, {
    answer: 35,
    vi: ["Doanh nghiệp có tài sản 130 tỷ và vốn chủ 80 tỷ. Sau khi chủ góp thêm 15 tỷ tiền mặt, công ty dùng ngay 15 tỷ đó trả nợ. Nợ cuối cùng còn bao nhiêu tỷ?", "Tách việc góp vốn khỏi việc trả nợ.", "Nợ ban đầu là 130 − 80 = 50 tỷ. Sau khi trả còn 50 − 15 = 35 tỷ."],
    en: ["Assets are 130 billion and equity is 80 billion. The owner injects 15 billion cash, immediately used to pay debt. Find final liabilities in billions.", "Separate the contribution from repayment.", "Initial liabilities are 130 − 80 = 50 billion. Repayment leaves 50 − 15 = 35 billion."],
  }],
  "Lợi nhuận": [{
    answer: 24,
    vi: ["Trong quý, một tiệm bánh có doanh thu 186 triệu đồng và lãi ròng 24 triệu đồng. Các chi phí ngoài tiền thuê, kể cả thuế, là 138 triệu đồng. Tiền thuê quý này là bao nhiêu triệu đồng?", "Tìm tổng chi phí từ doanh thu và lợi nhuận, rồi trừ các khoản đã biết.", "Tổng chi phí là $186-24=162$ triệu đồng. Tiền thuê là $162-138=24$ triệu đồng."],
    en: ["A bakery has quarterly revenue of 186 million VND and net profit of 24 million VND. All costs except rent, including taxes, total 138 million VND. What is quarterly rent in million VND?", "Find total costs from revenue and profit, then subtract the known costs.", "Total costs are $186-24=162$ million VND. Rent is $162-138=24$ million VND."],
  }, {
    answer: -2,
    vi: ["Một buổi diễn bán 80 vé giá 250 nghìn đồng, tổng chi phí 22 triệu. Lợi nhuận có dấu bằng bao nhiêu triệu đồng?", "Đổi giá vé sang triệu đồng trước khi nhân.", "Doanh thu 80 × 0,25 = 20 triệu. Lợi nhuận 20 − 22 = −2 triệu."],
    en: ["A show sells 80 tickets at 250 thousand VND each and costs 22 million. Find signed profit in millions.", "Convert ticket price to millions first.", "Sales are 80 × 0.25 = 20 million. Profit is 20 − 22 = −2 million."],
  }],
  "Giá vốn hàng bán": [{
    answer: 42,
    vi: ["Đầu tháng cửa hàng có 35 triệu đồng hàng tồn kho, trong tháng nhập thêm 127 triệu đồng và ghi nhận giá vốn hàng bán 120 triệu đồng. Tồn cuối tháng theo giá vốn là bao nhiêu triệu đồng?", "Hàng sẵn để bán gồm tồn đầu kỳ và hàng mua trong kỳ.", "Tổng giá vốn hàng sẵn để bán là $35+127=162$ triệu đồng. Tồn cuối tháng là $162-120=42$ triệu đồng."],
    en: ["A store opens the month with 35 million VND in stock, buys 127 million VND more and records cost of goods sold of 120 million VND. What is closing inventory at cost, in million VND?", "Goods available for sale consist of opening inventory plus purchases.", "Goods available for sale cost $35+127=162$ million VND. Closing inventory is $162-120=42$ million VND."],
  }, {
    answer: 108,
    vi: ["Tồn đầu kỳ 18 triệu, tồn cuối kỳ 31 triệu và giá vốn hàng bán 95 triệu. Không có hao hụt hay điều chỉnh. Trong kỳ mua thêm bao nhiêu triệu đồng hàng hóa theo giá vốn?", "Mua vào bù phần bán ra và phần tồn tăng.", "95 + 31 − 18 = 108 triệu."],
    en: ["Opening inventory is 18 million, closing inventory 31 million and cost of goods sold 95 million. Without losses or adjustments, find purchases at cost in millions.", "Cover both sales at cost and the inventory increase.", "95 + 31 − 18 = 108 million."],
  }],
  "Biên lợi nhuận gộp": [{
    answer: 144,
    vi: ["Một đợt bán hàng có giá vốn 96 triệu đồng và lợi nhuận gộp bằng một phần ba doanh thu. Doanh thu là bao nhiêu triệu đồng?", "Xác định giá vốn chiếm bao nhiêu phần doanh thu.", "Biên gộp là $1/3$, nên giá vốn bằng $2/3$ doanh thu. Doanh thu là $96/(2/3)=144$ triệu đồng."],
    en: ["A sales campaign has cost of goods sold of 96 million VND. Gross profit is one third of revenue. Find revenue in million VND.", "Determine the fraction of sales represented by cost of goods sold.", "Gross margin is $1/3$, so cost of goods sold is $2/3$ of sales. Revenue is $96/(2/3)=144$ million VND."],
  }, {
    answer: 4,
    vi: ["Doanh thu và giá vốn tháng trước lần lượt là 100 và 64 triệu, tháng này 90 và 54 triệu. Biên gộp thay đổi có dấu bao nhiêu điểm phần trăm?", "Tính riêng từng biên theo doanh thu tháng đó.", "Biên tăng từ 36/100 = 36% lên 36/90 = 40%, tức tăng 4 điểm."],
    en: ["Sales and cost of sales were 100 and 64 million last month, then 90 and 54 million this month. Find the signed change in gross margin in percentage points.", "Divide each gross profit by that month’s sales.", "The margin rises from 36/100 = 36% to 36/90 = 40%, up 4 points."],
  }],
  "Biên lợi nhuận ròng": [{
    answer: -4,
    vi: ["Một xưởng có doanh thu 240 triệu đồng và tổng chi phí kể cả thuế 249,6 triệu đồng. Biên lợi nhuận ròng là bao nhiêu phần trăm? Giữ nguyên dấu của kết quả.", "Tính lãi hoặc lỗ ròng rồi chia cho doanh thu và đổi sang phần trăm.", "Lợi nhuận ròng là $240-249{,}6=-9{,}6$ triệu đồng. Biên ròng là $-9{,}6/240=-4\\%$."],
    en: ["A workshop reports revenue of 240 million VND and total expenses including tax of 249.6 million VND. Find its net margin as a signed percentage.", "Find net profit or loss, then divide by revenue and convert to a percentage.", "Net profit is $240-249.6=-9.6$ million VND. The net margin is $-9.6/240=-4\\%$."],
  }, {
    answer: 12,
    vi: ["Doanh thu giữ ở 300 triệu, lãi ròng hiện 18 triệu. Muốn đạt biên ròng 10%, lãi ròng cần tăng thêm bao nhiêu triệu?", "Tính lãi ròng mục tiêu rồi trừ mức hiện tại.", "300 × 10% − 18 = 12 triệu."],
    en: ["Sales stay at 300 million and current net profit is 18 million. How many more millions of net profit yield a 10% net margin?", "Find target profit and subtract current profit.", "300 × 10% − 18 = 12 million."],
  }],
  "Dòng tiền kinh doanh gián tiếp": [{
    answer: 9,
    vi: ["Một công ty lãi ròng 42 triệu đồng, khấu hao 7 triệu đồng và có dòng tiền kinh doanh 40 triệu đồng. Nếu chỉ điều chỉnh khấu hao và vốn lưu động ròng, vốn lưu động ròng tăng bao nhiêu triệu đồng?", "Cộng lại khấu hao vào lãi ròng rồi so với dòng tiền kinh doanh.", "Ta có $40=42+7-\\Delta NWC$. Vậy vốn lưu động ròng tăng $49-40=9$ triệu đồng."],
    en: ["A company reports net profit of 42 million VND, depreciation of 7 million VND and operating cash flow of 40 million VND. If depreciation and net working capital are the only adjustments, how much did net working capital rise in million VND?", "Add depreciation back to profit and compare with operating cash flow.", "We have $40=42+7-\\Delta NWC$. Net working capital rose by $49-40=9$ million VND."],
  }, {
    answer: 44,
    vi: ["Lãi ròng 40 triệu, khấu hao 6 triệu, phải thu tăng 9 triệu và phải trả người bán tăng 7 triệu. Không có điều chỉnh khác. Dòng tiền kinh doanh bằng bao nhiêu triệu?", "Cộng khấu hao và khoản chưa trả, trừ khoản chưa thu.", "40 + 6 − 9 + 7 = 44 triệu."],
    en: ["Net income is 40 million, depreciation 6 million, receivables rise by 9 million and trade payables rise by 7 million. With no other adjustments, find operating cash flow in millions.", "Add depreciation and increased payables. Deduct increased receivables.", "40 + 6 − 9 + 7 = 44 million."],
  }],
  "Số dư đảm phí": [{
    answer: 48,
    vi: ["Một vé bán giá 80 nghìn đồng, tỷ lệ số dư đảm phí là 40%. Biến phí mỗi vé là bao nhiêu nghìn đồng?", "Tìm số dư đảm phí mỗi vé từ tỷ lệ và giá bán.", "Mỗi vé đóng góp $80\\cdot0{,}4=32$ nghìn đồng. Biến phí là $80-32=48$ nghìn đồng."],
    en: ["A ticket sells for 80 thousand VND with a contribution margin ratio of 40%. Find the variable cost per ticket in thousand VND.", "Use the ratio and price to find the contribution per ticket.", "Each ticket contributes $80\\cdot0.4=32$ thousand VND. Variable cost is $80-32=48$ thousand VND."],
  }, {
    answer: 15,
    vi: ["Bán 500 hộp với giá 80 nghìn và biến phí 50 nghìn mỗi hộp. Tổng số dư đảm phí bằng bao nhiêu triệu đồng?", "Tính số dư mỗi hộp rồi nhân sản lượng.", "500 × (80 − 50) = 15 000 nghìn, tức 15 triệu."],
    en: ["A shop sells 500 boxes at 80 thousand each with variable cost of 50 thousand each. Find total contribution in millions.", "Multiply unit contribution by volume.", "500 × (80 − 50) = 15,000 thousand, or 15 million."],
  }],
  "Sản lượng hòa vốn": [{
    answer: 167,
    vi: ["Một quầy hàng có định phí 5 triệu đồng, bán mỗi hộp 75 nghìn đồng với biến phí 45 nghìn đồng. Cần bán ít nhất bao nhiêu hộp nguyên để không lỗ?", "Đổi mọi khoản về nghìn đồng, chia định phí cho số dư đảm phí mỗi hộp rồi làm tròn lên.", "Mỗi hộp góp $75-45=30$ nghìn đồng. Vì $5000/30=166+2/3$, cần ít nhất 167 hộp."],
    en: ["A stall has fixed costs of 5 million VND. Each box sells for 75 thousand VND and costs 45 thousand VND in variable expenses. What is the smallest whole number of boxes that avoids a loss?", "Use thousand VND throughout, divide fixed costs by contribution per box and round up.", "Each box contributes $75-45=30$ thousand VND. Since $5000/30=166+2/3$, at least 167 boxes are needed."],
  }, {
    answer: 24,
    vi: ["Một xưởng hòa vốn ở 300 chiếc. Giá một chiếc 150 nghìn, biến phí 70 nghìn. Định phí bằng bao nhiêu triệu đồng?", "Tại hòa vốn, tổng số dư đảm phí vừa đủ bù định phí.", "300 × (150 − 70) = 24 000 nghìn, tức 24 triệu."],
    en: ["A shop breaks even at 300 units. Price is 150 thousand and variable cost 70 thousand each. Find fixed costs in millions.", "At break-even, total contribution covers fixed costs.", "300 × 80 thousand = 24 million."],
  }],
  "Doanh thu hòa vốn": [{
    answer: 60,
    vi: ["Một cửa hàng có định phí 21 triệu đồng. Nhóm A chiếm 60% doanh thu với tỷ lệ đảm phí 25%, nhóm B chiếm 40% với tỷ lệ 50%. Nếu cơ cấu này giữ nguyên, doanh thu hòa vốn là bao nhiêu triệu đồng?", "Tính tỷ lệ đảm phí bình quân theo tỷ trọng doanh thu của hai nhóm.", "Tỷ lệ chung là $0{,}6\\cdot25\\%+0{,}4\\cdot50\\%=35\\%$. Doanh thu hòa vốn là $21/0{,}35=60$ triệu đồng."],
    en: ["A shop has fixed costs of 21 million VND. Group A earns 60% of sales at a 25% contribution margin ratio and group B earns 40% at 50%. At this mix, what is break-even revenue in million VND?", "Weight the contribution margin ratios by each group's share of sales.", "The overall ratio is $0.6\\cdot25\\%+0.4\\cdot50\\%=35\\%$. Break-even revenue is $21/0.35=60$ million VND."],
  }, {
    answer: 40,
    vi: ["Doanh thu hòa vốn 80 triệu và định phí 32 triệu. Tỷ lệ số dư đảm phí là bao nhiêu %?", "Lấy định phí chia doanh thu hòa vốn.", "32/80 = 40%."],
    en: ["Break-even sales are 80 million and fixed costs are 32 million. What is the contribution margin ratio in percent?", "Divide fixed costs by break-even sales.", "32/80 = 40%."],
  }],
  "Sản lượng đạt lợi nhuận mục tiêu": [{
    answer: 350,
    vi: ["Một xưởng có định phí 9 triệu đồng mỗi tháng. Giá bán và biến phí mỗi chiếc lần lượt là 100 và 60 nghìn đồng. Để lãi trước thuế 5 triệu đồng mỗi tháng, xưởng phải bán bao nhiêu chiếc?", "Tổng số dư đảm phí phải trang trải cả định phí lẫn lợi nhuận mục tiêu.", "Tính theo nghìn đồng, số chiếc cần bán là $(9000+5000)/(100-60)=350$."],
    en: ["A workshop has monthly fixed costs of 9 million VND. Each unit sells for 100 thousand VND with a variable cost of 60 thousand VND. How many units yield a monthly pre-tax profit of 5 million VND?", "Total contribution must cover fixed costs and the profit target.", "Working in thousand VND, required sales are $(9000+5000)/(100-60)=350$ units."],
  }, {
    answer: 95,
    vi: ["Mỗi tháng bán được 400 sản phẩm. Biến phí 65 nghìn mỗi sản phẩm, định phí 7 triệu. Muốn lãi 5 triệu trước thuế, giá bán cần bao nhiêu nghìn đồng mỗi sản phẩm?", "Cộng biến phí đơn vị và mức đóng góp cần thiết mỗi sản phẩm.", "65 + (7 000 + 5 000)/400 = 95 nghìn đồng."],
    en: ["Monthly sales are 400 units. Variable cost is 65 thousand each and fixed costs are 7 million. Find unit price in thousands for 5 million pretax profit.", "Add variable cost to required contribution per unit.", "65 + (7,000 + 5,000)/400 = 95 thousand."],
  }],
  "Đòn bẩy hoạt động": [{
    answer: 12,
    vi: ["Tổng số dư đảm phí là 72 triệu đồng, định phí 48 triệu đồng. Nếu doanh thu tăng 4% trong khi tỷ lệ đảm phí và định phí không đổi, lợi nhuận hoạt động tăng bao nhiêu phần trăm?", "Chia tổng số dư đảm phí cho lợi nhuận hoạt động ban đầu để tìm đòn bẩy hoạt động.", "Lợi nhuận ban đầu là $72-48=24$ triệu đồng. Đòn bẩy bằng $72/24=3$, nên lợi nhuận tăng $3\\cdot4\\%=12\\%$."],
    en: ["Total contribution is 72 million VND and fixed costs are 48 million VND. Sales rise by 4% with the contribution ratio and fixed costs unchanged. What is the percentage increase in operating profit?", "Divide total contribution by initial operating profit to find operating leverage.", "Initial profit is $72-48=24$ million VND. Leverage is $72/24=3$, so profit rises by $3\\cdot4\\%=12\\%$."],
  }, {
    answer: 3,
    vi: ["Khi sản lượng tăng 5%, lợi nhuận hoạt động tăng 15%. Trong mô hình giá và biến phí đơn vị cùng định phí đều không đổi, đòn bẩy hoạt động ban đầu bằng bao nhiêu lần?", "Chia tỷ lệ tăng lợi nhuận cho tỷ lệ tăng doanh thu.", "Giá không đổi nên doanh thu tăng 5%. Hệ số bằng 15/5 = 3 lần."],
    en: ["Volume rises 5% and operating profit rises 15%. With price, unit variable cost and fixed costs unchanged, find the initial degree of operating leverage.", "Divide percentage profit growth by percentage sales growth.", "With constant price, sales rise 5%. The ratio is 15/5 = 3."],
  }],
  "Khấu hao đường thẳng": [{
    answer: 18,
    vi: ["Một máy giá 138 triệu đồng được khấu hao đường thẳng 15 triệu đồng mỗi năm trong 8 năm. Giá trị thu hồi ước tính cuối kỳ là bao nhiêu triệu đồng?", "Lấy nguyên giá trừ tổng khấu hao trong thời gian sử dụng.", "Tổng khấu hao là $8\\cdot15=120$ triệu đồng. Giá trị thu hồi là $138-120=18$ triệu đồng."],
    en: ["A machine costing 138 million VND is depreciated on a straight-line basis at 15 million VND per year over 8 years. What is its estimated residual value in million VND?", "Subtract total depreciation over the useful life from the initial cost.", "Total depreciation is $8\\cdot15=120$ million VND. The residual value is $138-120=18$ million VND."],
  }, {
    answer: 66,
    vi: ["Máy giá 120 triệu, giá trị thu hồi 12 triệu, khấu hao đường thẳng 6 năm. Giá trị còn lại trên sổ sau 3 năm trọn vẹn là bao nhiêu triệu?", "Trừ khấu hao lũy kế khỏi nguyên giá.", "Mỗi năm khấu hao (120 − 12)/6 = 18 triệu. Còn 120 − 3 × 18 = 66 triệu."],
    en: ["A machine costs 120 million, has residual value 12 million and a six-year straight-line life. Find book value after three full years in millions.", "Deduct accumulated depreciation from cost.", "Annual depreciation is (120 − 12)/6 = 18 million. Book value is 120 − 3 × 18 = 66 million."],
  }],
  "Vòng quay hàng tồn kho": [{
    answer: 50,
    vi: ["Giá vốn cả năm là 730 triệu đồng. Tồn kho đầu và cuối năm là 80 và 120 triệu đồng. Dùng bình quân hai mốc và năm 365 ngày, tính số ngày tồn kho bình quân.", "Tìm vòng quay bằng cách chia giá vốn cho tồn kho bình quân.", "Tồn kho bình quân là $(80+120)/2=100$ triệu đồng. Vòng quay là $730/100=7{,}3$ lần, tương ứng $365/7{,}3=50$ ngày."],
    en: ["Annual cost of goods sold is 730 million VND. Opening and closing inventories are 80 and 120 million VND. Using their average and a 365-day year, find days inventory outstanding.", "Divide cost of goods sold by average inventory to find turnover.", "Average inventory is $(80+120)/2=100$ million VND. Turnover is $730/100=7.3$ times, giving $365/7.3=50$ days."],
  }, {
    answer: 540,
    vi: ["Tồn kho đầu và cuối năm lần lượt 80 và 100 triệu. Nếu vòng quay năm là 6 lần theo trung bình hai mốc, giá vốn hàng bán bằng bao nhiêu triệu?", "Nhân số vòng với tồn kho bình quân.", "6 × (80 + 100)/2 = 540 triệu."],
    en: ["Opening and closing inventories are 80 and 100 million. Turnover is 6 using their mean. Find annual cost of goods sold in millions.", "Multiply turns by average inventory.", "6 × (80 + 100)/2 = 540 million."],
  }],
  "Vòng quay khoản phải thu": [{
    answer: 140,
    vi: ["Doanh thu bán chịu thuần cả năm là 960 triệu đồng, vòng quay phải thu là 8 lần. Phải thu đầu năm là 100 triệu đồng. Nếu lấy bình quân hai mốc, phải thu cuối năm là bao nhiêu triệu đồng?", "Chia doanh thu bán chịu cho vòng quay để tìm phải thu bình quân.", "Phải thu bình quân là $960/8=120$ triệu đồng. Cuối năm là $2\\cdot120-100=140$ triệu đồng."],
    en: ["Annual net credit sales are 960 million VND and receivables turnover is 8 times. Opening receivables are 100 million VND. Using a two-point average, find closing receivables in million VND.", "Divide credit sales by turnover to find average receivables.", "Average receivables are $960/8=120$ million VND. Closing receivables are $2\\cdot120-100=140$ million VND."],
  }, {
    answer: 45,
    vi: ["Doanh thu bán chịu thuần 800 triệu mỗi năm, phải thu bình quân 100 triệu. Theo năm 360 ngày, số ngày thu tiền bình quân là bao nhiêu?", "Tìm số vòng quay trước.", "Một năm quay 800/100 = 8 vòng nên kỳ thu tiền là 360/8 = 45 ngày."],
    en: ["Annual net credit sales are 800 million and average receivables 100 million. Using a 360-day year, find average collection days.", "Find turnover first.", "Turnover is 800/100 = 8, giving 360/8 = 45 days."],
  }],
  "Hệ số thanh toán hiện hành": [{
    answer: 2,
    vi: ["Doanh nghiệp có 260 triệu đồng tài sản ngắn hạn và 140 triệu đồng nợ ngắn hạn. Nếu dùng 20 triệu đồng tiền mặt để trả nợ ngắn hạn, hệ số thanh toán hiện hành mới là bao nhiêu lần?", "Giao dịch làm giảm cả tài sản ngắn hạn và nợ ngắn hạn cùng một lượng.", "Hệ số mới bằng $(260-20)/(140-20)=240/120=2$ lần."],
    en: ["A firm has current assets of 260 million VND and current liabilities of 140 million VND. It pays 20 million VND of current liabilities in cash. What is the new current ratio?", "The payment reduces current assets and current liabilities by the same amount.", "The new ratio is $(260-20)/(140-20)=240/120=2$ times."],
  }, {
    answer: 40,
    vi: ["Tài sản ngắn hạn 200 triệu, nợ ngắn hạn 120 triệu. Vay thêm ngắn hạn và giữ nguyên số tiền vay trong quỹ. Vay bao nhiêu triệu thì hệ số hiện hành bằng 1,5?", "Khoản vay làm tăng cả tử lẫn mẫu.", "(200 + x)/(120 + x) = 1,5 nên 0,5x = 20 và x = 40 triệu."],
    en: ["Current assets are 200 million and current liabilities 120 million. A new short-term loan is held as cash. What loan in millions gives a current ratio of 1.5?", "Increase both numerator and denominator.", "(200 + x)/(120 + x) = 1.5 gives 0.5x = 20, so x = 40 million."],
  }],
  "Hệ số thanh toán nhanh": [{
    answer: 70,
    vi: ["Tài sản ngắn hạn là 250 triệu đồng, nợ ngắn hạn là 120 triệu đồng. Hệ số thanh toán nhanh bằng 1,5 lần khi chỉ loại hàng tồn kho. Hàng tồn kho trị giá bao nhiêu triệu đồng?", "Nhân hệ số thanh toán nhanh với nợ ngắn hạn để tìm giá trị tài sản sau khi loại tồn kho.", "Tài sản sau khi loại tồn kho là $1{,}5\\cdot120=180$ triệu đồng. Tồn kho bằng $250-180=70$ triệu đồng."],
    en: ["Current assets are 250 million VND and current liabilities are 120 million VND. The quick ratio is 1.5 when only inventory is excluded. Find inventory in million VND.", "Multiply the quick ratio by current liabilities to recover quick assets.", "Quick assets are $1.5\\cdot120=180$ million VND. Inventory is $250-180=70$ million VND."],
  }, {
    answer: 1.2,
    vi: ["Cửa hàng có tiền 25 triệu, phải thu có thể thu nhanh 35 triệu, tồn kho 40 triệu và nợ ngắn hạn 50 triệu. Không có khoản khác. Tính hệ số nhanh.", "Chỉ cộng hai khoản có thể dùng nhanh.", "(25 + 35)/50 = 1,2 lần."],
    en: ["A store has cash 25 million, readily collectible receivables 35 million, inventory 40 million and current liabilities 50 million. With no other items, find its quick ratio.", "Include only quick assets.", "(25 + 35)/50 = 1.2."],
  }],
  "Nợ vay trên vốn chủ": [{
    answer: 0.6,
    vi: ["Công ty có nợ vay 90 triệu đồng và vốn chủ 120 triệu đồng. Chủ sở hữu góp thêm 30 triệu đồng, nợ vay không đổi. Hệ số nợ vay trên vốn chủ mới là bao nhiêu lần?", "Cập nhật mẫu số trước khi chia số nợ vay cho vốn chủ.", "Vốn chủ mới là $120+30=150$ triệu đồng. Hệ số mới là $90/150=0{,}6$ lần."],
    en: ["A company has debt of 90 million VND and equity of 120 million VND. Owners contribute another 30 million VND while debt stays unchanged. What is the new debt-to-equity ratio?", "Update the denominator before dividing debt by equity.", "New equity is $120+30=150$ million VND. The new ratio is $90/150=0.6$ times."],
  }, {
    answer: 15,
    vi: ["Nợ vay 90 tỷ và vốn chủ 60 tỷ. Đổi một phần nợ thành vốn chủ theo giá trị sổ sách, bỏ qua phí. Cần đổi bao nhiêu tỷ để nợ vay bằng vốn chủ?", "Một bên giảm đúng bằng mức tăng của bên kia.", "90 − x = 60 + x nên x = 15 tỷ."],
    en: ["Debt is 90 billion and equity is 60 billion. Convert debt to equity at book value without fees. How many billions must convert for debt to equal equity?", "One falls by the same amount the other rises.", "90 − x = 60 + x gives x = 15 billion."],
  }],
  "Khả năng trả lãi": [{
    answer: 18,
    vi: ["Lợi nhuận trước lãi vay và thuế là 108 triệu đồng. Hệ số khả năng trả lãi là 6 lần. Chi phí lãi vay trong kỳ bằng bao nhiêu triệu đồng?", "Hệ số trả lãi bằng EBIT chia cho chi phí lãi vay.", "Gọi chi phí lãi vay là $I$. Từ $108/I=6$ suy ra $I=108/6=18$ triệu đồng."],
    en: ["Earnings before interest and tax are 108 million VND and interest coverage is 6 times. Find the period's interest expense in million VND.", "Interest coverage equals EBIT divided by interest expense.", "Let interest expense be $I$. From $108/I=6$ we get $I=108/6=18$ million VND."],
  }, {
    answer: 4,
    vi: ["EBIT dự kiến giảm từ 50 xuống 40 tỷ, lãi vay vẫn là 10 tỷ. Hệ số trả lãi sau khi EBIT giảm bằng bao nhiêu lần?", "Dùng EBIT sau thay đổi.", "40/10 = 4 lần."],
    en: ["EBIT falls from 50 to 40 billion while interest remains 10 billion. Find coverage after the decline.", "Use the new EBIT.", "40/10 = 4 times."],
  }],
  "Tỷ suất sinh lời trên tài sản": [{
    answer: 8,
    vi: ["Lợi nhuận ròng cả năm là 32 triệu đồng. Tổng tài sản đầu và cuối năm lần lượt là 360 và 440 triệu đồng. Dùng bình quân hai mốc để tính ROA theo phần trăm.", "Chia lợi nhuận ròng cho tài sản bình quân rồi đổi sang phần trăm.", "Tài sản bình quân là $(360+440)/2=400$ triệu đồng. Do đó $ROA=32/400=8\\%$."],
    en: ["Annual net income is 32 million VND. Total assets at the start and end of the year are 360 and 440 million VND. Find ROA as a percentage using their average.", "Divide net income by average assets, then convert to a percentage.", "Average assets are $(360+440)/2=400$ million VND. Thus $ROA=32/400=8\\%$."],
  }, {
    answer: 300,
    vi: ["Tài sản đầu năm 200 tỷ. Với lãi ròng 20 tỷ và ROA 8% tính trên trung bình hai mốc, tài sản cuối năm là bao nhiêu tỷ?", "Từ ROA tìm tài sản bình quân.", "Bình quân là 20/0,08 = 250 tỷ. Cuối năm có 2 × 250 − 200 = 300 tỷ."],
    en: ["Opening assets are 200 billion. Net income is 20 billion and ROA on the endpoint average is 8%. Find closing assets in billions.", "Infer average assets from ROA.", "Average assets are 20/0.08 = 250 billion. Closing assets are 2 × 250 − 200 = 300 billion."],
  }],
  "Tỷ suất sinh lời trên vốn chủ": [{
    answer: 310,
    vi: ["ROE năm là 18% với lãi ròng 45 triệu đồng. Vốn chủ đầu năm là 190 triệu đồng. Nếu dùng bình quân đầu và cuối năm, vốn chủ cuối năm là bao nhiêu triệu đồng?", "Từ ROE và lãi ròng, tìm vốn chủ bình quân trước.", "Vốn chủ bình quân là $45/0{,}18=250$ triệu đồng. Cuối năm là $2\\cdot250-190=310$ triệu đồng."],
    en: ["Annual ROE is 18% on net income of 45 million VND. Opening equity is 190 million VND. Using the average of opening and closing equity, find closing equity in million VND.", "Recover average equity from ROE and net income first.", "Average equity is $45/0.18=250$ million VND. Closing equity is $2\\cdot250-190=310$ million VND."],
  }, {
    answer: 5,
    vi: ["Lãi ròng giữ ở 30 tỷ. Vốn chủ bình quân giảm từ 200 xuống 150 tỷ giữa hai năm. ROE tăng bao nhiêu điểm phần trăm?", "Tính ROE mỗi năm theo mẫu số tương ứng.", "ROE tăng từ 30/200 = 15% lên 30/150 = 20%, tức 5 điểm."],
    en: ["Net income stays at 30 billion while average equity falls from 200 to 150 billion across two years. By how many percentage points does ROE rise?", "Use the correct denominator for each year.", "ROE goes from 30/200 = 15% to 30/150 = 20%, up 5 points."],
  }],
  "Phân tích DuPont": [{
    answer: 2.5,
    vi: ["Theo mô hình DuPont, doanh nghiệp có biên ròng 6%, vòng quay tài sản 1,2 lần và ROE 18%. Hệ số nhân vốn chủ sở hữu bằng bao nhiêu lần?", "ROE là tích của biên ròng, vòng quay tài sản và hệ số cần tìm.", "Tích hai yếu tố đầu là $0{,}06\\cdot1{,}2=0{,}072$. Hệ số nhân là $0{,}18/0{,}072=2{,}5$ lần."],
    en: ["Under the DuPont model, a firm has a 6% net margin, 1.2 times asset turnover and 18% ROE. Find the equity multiplier.", "ROE is the product of net margin, asset turnover and the unknown multiplier.", "The first two factors give $0.06\\cdot1.2=0.072$. The multiplier is $0.18/0.072=2.5$ times."],
  }, {
    answer: 1.5,
    vi: ["Theo DuPont, ROE 18%, biên ròng 6% và hệ số nhân vốn chủ 2. Vòng quay tài sản bằng bao nhiêu lần?", "Chia ROE cho tích hai nhân tố đã biết.", "0,18/(0,06 × 2) = 1,5 lần."],
    en: ["Under DuPont, ROE is 18%, net margin 6% and the equity multiplier 2. Find asset turnover.", "Divide ROE by the product of the known factors.", "0.18/(0.06 × 2) = 1.5 times."],
  }],
  "Lãi đơn": [{
    answer: 9,
    vi: ["Vốn 30 triệu đồng tăng thành 31,8 triệu đồng với lãi đơn 8% mỗi năm. Nếu không có dòng tiền khác, thời gian tính lãi là bao nhiêu tháng?", "Tìm số tiền lãi rồi chia cho tiền lãi một tháng.", "Tiền lãi là $31{,}8-30=1{,}8$ triệu đồng. Mỗi tháng có $30\\cdot0{,}08/12=0{,}2$ triệu đồng tiền lãi, nên thời gian là 9 tháng."],
    en: ["A principal of 30 million VND grows to 31.8 million VND at 8% annual simple interest. With no other cash flows, how many months elapsed?", "Find total interest and divide by one month's interest.", "Interest is $31.8-30=1.8$ million VND. Monthly interest is $30\\cdot0.08/12=0.2$ million VND, so 9 months elapsed."],
  }, {
    answer: 6,
    vi: ["Khoản gửi 40 triệu trong 9 tháng thu 1,8 triệu tiền lãi đơn. Lãi suất năm theo % là bao nhiêu?", "Đổi thời gian sang phần của một năm.", "r = 1,8/(40 × 9/12) = 0,06 = 6%."],
    en: ["A 40 million deposit earns 1.8 million simple interest over nine months. Find the annual rate in percent.", "Express the term in years.", "r = 1.8/(40 × 9/12) = 0.06 = 6%."],
  }],
  "Lãi kép": [{
    answer: 20,
    vi: ["Một khoản tiền đạt 22,05 triệu đồng sau một năm với lãi suất danh nghĩa 10% một năm, ghép lãi mỗi sáu tháng. Nếu chỉ có lãi nhập gốc, vốn ban đầu là bao nhiêu triệu đồng?", "Có hai kỳ ghép lãi trong năm, mỗi kỳ hưởng một nửa lãi suất danh nghĩa.", "Hệ số tăng là $(1+0{,}10/2)^2=1{,}1025$. Vốn ban đầu là $22{,}05/1{,}1025=20$ triệu đồng."],
    en: ["A balance reaches 22.05 million VND after one year at a nominal annual rate of 10% compounded semiannually. With interest as the only change, find the initial principal in million VND.", "There are two compounding periods, each at half the nominal annual rate.", "The growth factor is $(1+0.10/2)^2=1.1025$. Initial principal is $22.05/1.1025=20$ million VND."],
  }, {
    answer: 0.2,
    vi: ["Cùng gửi 20 triệu đồng trong 2 năm ở mức 10% mỗi năm. Lãi kép nhập gốc hằng năm cho nhiều hơn lãi đơn bao nhiêu triệu đồng?", "So sánh hai số dư cuối kỳ.", "Lãi kép cho 20 × 1,1² = 24,2 triệu, lãi đơn cho 24 triệu. Chênh 0,2 triệu."],
    en: ["Compare 20 million at 10% per year for two years. How many millions more does annual compounding pay than simple interest?", "Compare the ending balances.", "Compounding yields 20 × 1.1² = 24.2 million and simple interest yields 24 million. The gap is 0.2 million."],
  }],
  "Tốc độ tăng trưởng kép hằng năm": [{
    answer: 10,
    vi: ["Doanh thu tăng từ 100 lên 133,1 triệu đồng sau đúng 3 năm. Tính tốc độ tăng trưởng kép hằng năm theo phần trăm.", "Lấy căn bậc ba của tỷ số doanh thu cuối và đầu kỳ.", "Ta có $(1+g)^3=133{,}1/100=1{,}331$. Vì $1{,}1^3=1{,}331$ nên $g=10\\%$ mỗi năm."],
    en: ["Revenue rises from 100 to 133.1 million VND over exactly 3 years. Find the compound annual growth rate as a percentage.", "Take the cube root of the final-to-initial revenue ratio.", "We have $(1+g)^3=133.1/100=1.331$. Since $1.1^3=1.331$, the annual rate is $g=10\\%$."],
  }, {
    answer: -10,
    vi: ["Lượng khách giảm từ 200 xuống 162 nghìn sau 2 năm. Tốc độ tăng trưởng kép hằng năm có dấu bằng bao nhiêu %?", "Tìm hệ số mỗi năm rồi trừ 1.", "√(162/200) − 1 = 0,9 − 1 = −10%."],
    en: ["Visitors drop from 200 to 162 thousand over two years. Find the signed compound annual growth rate in percent.", "Find the annual factor and subtract one.", "√(162/200) − 1 = 0.9 − 1 = −10%."],
  }],
  "Giá trị hiện tại": [{
    answer: 50,
    vi: ["Một hợp đồng trả 60,5 triệu đồng sau đúng 2 năm. Với tỷ lệ chiết khấu 10% mỗi năm, khoản tiền đó có giá trị hiện tại bao nhiêu triệu đồng?", "Chiết khấu ngược về hôm nay qua hai kỳ một năm.", "Giá trị hiện tại là $60{,}5/(1+0{,}10)^2=60{,}5/1{,}21=50$ triệu đồng."],
    en: ["A contract pays 60.5 million VND in exactly 2 years. At an annual discount rate of 10%, what is its present value in million VND?", "Discount the payment back to today over two annual periods.", "Present value is $60.5/(1+0.10)^2=60.5/1.21=50$ million VND."],
  }, {
    answer: 5,
    vi: ["Một hợp đồng trả 105 triệu sau một năm. Với tỷ lệ chiết khấu 5%, giá trị hiện tại của khoản này cao hơn 95 triệu nhận ngay bao nhiêu triệu?", "Đưa hai khoản thu về cùng thời điểm.", "105/1,05 − 95 = 100 − 95 = 5 triệu."],
    en: ["A contract pays 105 million in one year. At a 5% discount rate, how many millions more is that worth today than 95 million now?", "Use a common valuation date.", "105/1.05 − 95 = 100 − 95 = 5 million."],
  }],
  "Giá trị tương lai chuỗi tiền đều": [{
    answer: 3,
    vi: ["Từ số dư 0, mỗi cuối năm gửi cùng một khoản vào tài khoản hưởng lãi kép 10% mỗi năm. Ngay sau lần gửi thứ ba, số dư là 9,93 triệu đồng. Mỗi lần gửi bao nhiêu triệu đồng?", "Khoản đầu sinh lãi hai năm, khoản thứ hai sinh lãi một năm và khoản cuối chưa sinh lãi.", "Gọi số tiền mỗi lần gửi là $P$. Từ $P(1{,}1^2+1{,}1+1)=9{,}93$, suy ra $P=9{,}93/3{,}31=3$ triệu đồng."],
    en: ["Starting from zero, equal deposits are made at each year-end into an account earning 10% compounded annually. Immediately after the third deposit, the balance is 9.93 million VND. Find each deposit in million VND.", "The first deposit earns interest for two years, the second for one and the last for none.", "For deposit $P$, we have $P(1.1^2+1.1+1)=9.93$, so $P=9.93/3.31=3$ million VND."],
  }, {
    answer: 12.61,
    vi: ["Từ số dư 0, gửi 4 triệu vào cuối mỗi năm trong 3 năm. Lãi kép 5% mỗi năm. Ngay sau lần gửi thứ ba có bao nhiêu triệu đồng?", "Ba khoản gửi lần lượt sinh lãi trong 2, 1 và 0 năm.", "4 × (1,05² + 1,05 + 1) = 12,61 triệu."],
    en: ["Starting at zero, deposit 4 million at each year-end for three years at 5% annual compound interest. Find the balance in millions just after the third deposit.", "The deposits earn interest for 2, 1 and 0 years.", "4 × (1.05² + 1.05 + 1) = 12.61 million."],
  }],
  "Giá trị hiện tại ròng": [{
    answer: 10,
    vi: ["Một dự án chi 90 triệu đồng hôm nay, thu ròng 55 triệu đồng cuối năm thứ nhất và 60,5 triệu đồng cuối năm thứ hai. Với tỷ lệ chiết khấu 10% mỗi năm, NPV bằng bao nhiêu triệu đồng?", "Chiết khấu từng khoản thu theo đúng số năm rồi trừ vốn ban đầu.", "Hai khoản thu có giá trị hiện tại lần lượt là $55/1{,}1=50$ và $60{,}5/1{,}1^2=50$ triệu đồng. NPV là $50+50-90=10$ triệu đồng."],
    en: ["A project costs 90 million VND today and returns net cash flows of 55 million VND at year one and 60.5 million VND at year two. At a 10% annual discount rate, find NPV in million VND.", "Discount each inflow over its own time horizon and subtract the initial cost.", "The inflows have present values of $55/1.1=50$ and $60.5/1.1^2=50$ million VND. NPV is $50+50-90=10$ million VND."],
  }, {
    answer: 4,
    vi: ["Dự án A chi 46 triệu, thu 55 triệu sau một năm. B chi 48 triệu, thu 52,8 triệu sau một năm. Cùng chiết khấu 10%, NPV của A cao hơn B bao nhiêu triệu?", "Tính giá trị hiện tại ròng từng dự án.", "A có NPV 55/1,1 − 46 = 4 triệu, B có 52,8/1,1 − 48 = 0. Chênh 4 triệu."],
    en: ["Project A costs 46 million and pays 55 million in one year. B costs 48 million and pays 52.8 million in one year. At 10%, by how many millions does A’s NPV exceed B’s?", "Compute each net present value.", "A gives 55/1.1 − 46 = 4 million and B gives 52.8/1.1 − 48 = 0. The difference is 4 million."],
  }],
  "Tỷ suất hoàn vốn nội bộ": [{
    answer: 20,
    vi: ["Dự án chi 100 triệu đồng ban đầu và chỉ thu một lần 144 triệu đồng sau 2 năm. Tính IRR hằng năm theo phần trăm, với $1+r>0$.", "Đặt giá trị hiện tại ròng bằng 0 và giải phương trình theo $1+r$.", "Từ $-100+144/(1+r)^2=0$ suy ra $1+r=\\sqrt{1{,}44}=1{,}2$. Vậy IRR là 20% mỗi năm."],
    en: ["A project costs 100 million VND initially and pays only once, 144 million VND after 2 years. Find the annual IRR as a percentage, with $1+r>0$.", "Set net present value to zero and solve for $1+r$.", "From $-100+144/(1+r)^2=0$ we get $1+r=\\sqrt{1.44}=1.2$. The annual IRR is 20%."],
  }, {
    answer: 1,
    choices: { vi: ["5%", "10%", "15%"], en: ["5%", "10%", "15%"] },
    vi: ["Dự án chi 100 triệu hôm nay, thu 55 triệu cuối năm thứ nhất và 60,5 triệu cuối năm thứ hai. Mức nào làm NPV bằng 0?", "Chiết khấu từng khoản theo đúng số năm.", "Ở 10%, giá trị hiện tại hai khoản là 55/1,1 = 50 và 60,5/1,1² = 50 triệu. Tổng đúng bằng vốn đầu tư."],
    en: ["A project costs 100 million and pays 55 million at year one and 60.5 million at year two. Which rate gives zero NPV?", "Discount each cash flow for its own term.", "At 10%, the present values are 55/1.1 = 50 and 60.5/1.1² = 50 million. They exactly cover the investment."],
  }],
  "Lợi suất thực": [{
    answer: 5,
    vi: ["Trong một năm, lợi suất danh nghĩa là 9,2% và lạm phát là 4%. Tính chính xác lợi suất thực theo phần trăm.", "Chia hệ số tăng danh nghĩa cho hệ số tăng mức giá rồi trừ 1.", "Ta có $1+r=1{,}092/1{,}04=1{,}05$. Do đó lợi suất thực là 5%."],
    en: ["The nominal return for a year is 9.2% and inflation is 4%. Find the exact real return as a percentage.", "Divide the nominal growth factor by the price growth factor and subtract 1.", "We get $1+r=1.092/1.04=1.05$. The real return is 5%."],
  }, {
    answer: 4,
    vi: ["Lợi suất danh nghĩa 9,2% và lợi suất thực 5% cùng năm. Tìm tỷ lệ lạm phát theo %.", "Chia hệ số tăng danh nghĩa cho hệ số tăng thực.", "1,092/1,05 − 1 = 0,04 = 4%."],
    en: ["Nominal return is 9.2% and real return is 5% over the same year. Find inflation in percent.", "Divide the nominal growth factor by the real one.", "1.092/1.05 − 1 = 0.04 = 4%."],
  }],
  "Chi phí vốn bình quân gia quyền": [{
    answer: 9.6,
    vi: ["Một doanh nghiệp có 60% vốn chủ và 40% nợ vay theo giá trị thị trường. Chi phí vốn chủ là 12% một năm, chi phí nợ trước thuế là 7,5% một năm và thuế suất giả định là 20%. Tính WACC theo phần trăm mỗi năm.", "Điều chỉnh chi phí nợ sau thuế trước khi tính bình quân gia quyền.", "Chi phí nợ sau thuế là $7{,}5\\%(1-0{,}2)=6\\%$. WACC bằng $0{,}6\\cdot12\\%+0{,}4\\cdot6\\%=9{,}6\\%$ mỗi năm."],
    en: ["A firm's market-value funding mix is 60% equity and 40% debt. Annual equity cost is 12%, annual pre-tax debt cost is 7.5% and the assumed tax rate is 20%. Find annual WACC as a percentage.", "Adjust the debt cost for tax before weighting the two costs.", "After-tax debt cost is $7.5\\%(1-0.2)=6\\%$. Annual WACC is $0.6\\cdot12\\%+0.4\\cdot6\\%=9.6\\%$."],
  }, {
    answer: 40,
    vi: ["Mô hình gồm nợ có chi phí sau thuế 6% và vốn chủ có chi phí 12%. Với WACC 9,6%, nợ chiếm bao nhiêu % vốn theo giá trị thị trường?", "Gọi tỷ trọng nợ là w, vốn chủ là 1 − w.", "6w + 12(1 − w) = 9,6 nên w = 0,4 = 40%."],
    en: ["After-tax debt costs 6% and equity costs 12%. If these are the only sources and WACC is 9.6%, what percentage of market-value capital is debt?", "Write weights as w and 1 − w.", "6w + 12(1 − w) = 9.6 gives w = 0.4 = 40%."],
  }],
  "Mô hình định giá tài sản vốn": [{
    answer: 1.5,
    vi: ["Trong mô hình CAPM, lãi suất phi rủi ro là 4%, lợi suất kỳ vọng của thị trường là 10% và của cổ phiếu là 13% mỗi năm. Tìm hệ số beta của cổ phiếu.", "Tính phần bù rủi ro của cổ phiếu và thị trường so với mức phi rủi ro.", "Theo CAPM, $13-4=\\beta(10-4)$ khi tính theo điểm phần trăm. Vậy $\\beta=9/6=1{,}5$."],
    en: ["Under CAPM the annual risk-free rate is 4%, the expected market return is 10% and the stock's expected return is 13%. Find the stock's beta.", "Find the stock and market risk premiums above the risk-free rate.", "In percentage points, CAPM gives $13-4=\\beta(10-4)$. Thus $\\beta=9/6=1.5$."],
  }, {
    answer: 9,
    vi: ["CAPM cho lợi suất yêu cầu 12%, lãi suất phi rủi ro 3% và beta 1,5. Lợi suất kỳ vọng thị trường bằng bao nhiêu %?", "Tìm phần bù thị trường trước.", "(12 − 3)/1,5 = 6 điểm. Lợi suất thị trường là 3 + 6 = 9%."],
    en: ["CAPM gives a required return of 12%, a risk-free rate of 3% and beta of 1.5. Find the expected market return in percent.", "Find the market premium first.", "(12 − 3)/1.5 = 6 points. The market return is 3 + 6 = 9%."],
  }],
  "Mô hình chiết khấu cổ tức Gordon": [{
    answer: 2400,
    vi: ["Theo mô hình Gordon, giá hiện tại là 40 000 đồng mỗi cổ phiếu. Tỷ suất sinh lời yêu cầu là 11% và cổ tức tăng đều 5% mỗi năm. Cổ tức dự kiến năm tới là bao nhiêu đồng mỗi cổ phiếu?", "Nhân giá hiện tại với hiệu giữa tỷ suất sinh lời yêu cầu và tốc độ tăng cổ tức.", "Vì $r>g$, suy ra $D_1=P_0(r-g)=40000(0{,}11-0{,}05)=2400$ đồng mỗi cổ phiếu."],
    en: ["Under the Gordon model, the current price is 40,000 VND per share. The annual required return is 11% and dividends grow steadily at 5% per year. Find next year's dividend in VND per share.", "Multiply the current price by the difference between required return and dividend growth.", "Since $r>g$, we obtain $D_1=P_0(r-g)=40000(0.11-0.05)=2400$ VND per share."],
  }, {
    answer: 5,
    vi: ["Mô hình Gordon định giá 40 000 đồng với cổ tức năm tới 2 400 đồng và lợi suất yêu cầu 11%. Tốc độ tăng cổ tức dài hạn bằng bao nhiêu %?", "Tách g từ P = D₁/(r − g).", "g = 0,11 − 2 400/40 000 = 0,05 = 5%, nhỏ hơn 11%."],
    en: ["The Gordon model gives a price of 40,000 with next dividend 2,400 and required return 11%. Find perpetual dividend growth in percent.", "Solve P = D₁/(r − g) for g.", "g = 0.11 − 2,400/40,000 = 0.05 = 5%, below 11%."],
  }],
  "Tăng trưởng bền vững": [{
    answer: 9,
    vi: ["Mỗi cổ phiếu có thu nhập 3 000 đồng và cổ tức 1 200 đồng. Nếu ROE giữ ở mức 15% mỗi năm, tốc độ tăng trưởng bền vững theo mô hình giữ lại lợi nhuận là bao nhiêu phần trăm mỗi năm?", "Tính tỷ lệ lợi nhuận giữ lại từ cổ tức và thu nhập trên mỗi cổ phiếu.", "Tỷ lệ giữ lại là $1-1200/3000=0{,}6$. Tốc độ tăng trưởng là $0{,}6\\cdot15\\%=9\\%$ mỗi năm."],
    en: ["Earnings are 3,000 VND per share and dividends are 1,200 VND per share. At a constant annual ROE of 15%, what is the sustainable annual growth rate as a percentage under the retention model?", "Use dividends and earnings per share to find the retention ratio.", "The retention ratio is $1-1200/3000=0.6$. Annual growth is $0.6\\cdot15\\%=9\\%$."],
  }, {
    answer: 40,
    vi: ["Theo mô hình g = ROE × tỷ lệ giữ lại, ROE ổn định 20%. Muốn tăng trưởng 12% thì tỷ lệ chi trả cổ tức bằng bao nhiêu %?", "Tính tỷ lệ giữ lại rồi lấy phần bù.", "Giữ lại 12/20 = 60%, nên chi trả 100 − 60 = 40%."],
    en: ["Under growth = ROE × retention, ROE stays at 20%. What dividend payout percentage supports 12% growth?", "Compute retention and take its complement.", "Retention is 12/20 = 60%, leaving 100 − 60 = 40% for dividends."],
  }],
  "Thu nhập trên mỗi cổ phiếu": [{
    answer: 2400,
    vi: ["Công ty lãi ròng 12,6 tỷ đồng, trả cổ tức ưu đãi 0,6 tỷ đồng. Có 4 triệu cổ phiếu phổ thông lưu hành nửa năm đầu và 6 triệu nửa năm sau. Tính EPS cơ bản theo đồng mỗi cổ phiếu.", "Trừ cổ tức ưu đãi và tính số cổ phiếu phổ thông bình quân theo thời gian.", "Lợi nhuận dành cho cổ đông phổ thông là $12{,}6-0{,}6=12$ tỷ đồng. Bình quân có $(4+6)/2=5$ triệu cổ phiếu, nên EPS bằng $12000/5=2400$ đồng."],
    en: ["A firm earns 12.6 billion VND in net income and pays 0.6 billion VND in preferred dividends. It has 4 million common shares outstanding in the first half and 6 million in the second. Find basic EPS in VND per share.", "Subtract preferred dividends and time-weight the common shares.", "Common shareholders' earnings are $12.6-0.6=12$ billion VND. Average shares are $(4+6)/2=5$ million, so EPS is $12000/5=2400$ VND."],
  }, {
    answer: 2,
    vi: ["Công ty lãi ròng 12 tỷ, bình quân 4 triệu cổ phiếu phổ thông, EPS cơ bản 2 500 đồng. Nếu chỉ trừ cổ tức ưu đãi, khoản này là bao nhiêu tỷ?", "Từ EPS tính phần lợi nhuận dành cho cổ đông phổ thông.", "Lợi nhuận phổ thông là 2 500 × 4 triệu = 10 tỷ. Cổ tức ưu đãi là 12 − 10 = 2 tỷ."],
    en: ["Net income is 12 billion VND, average common shares 4 million and basic EPS 2,500 VND. If preferred dividends are the only deduction, find them in billions.", "Recover earnings for common shareholders from EPS.", "Common earnings are 2,500 × 4 million = 10 billion. Preferred dividends are 12 − 10 = 2 billion."],
  }],
  "Hệ số giá trên thu nhập": [{
    answer: 12,
    vi: ["Giá cổ phiếu giữ ở 36 000 đồng trong khi EPS tăng 20% từ mức 2 500 đồng. Hệ số P/E sau khi EPS tăng là bao nhiêu lần?", "Tính EPS mới trước khi chia giá cổ phiếu cho EPS.", "EPS mới là $2500\\cdot1{,}2=3000$ đồng. Do đó $P/E=36000/3000=12$ lần."],
    en: ["A stock's price stays at 36,000 VND while EPS rises by 20% from 2,500 VND. What is the new P/E multiple?", "Update EPS before dividing the share price by earnings per share.", "New EPS is $2500\\cdot1.2=3000$ VND. Thus $P/E=36000/3000=12$ times."],
  }, {
    answer: 3000,
    vi: ["Ở mức giá 45 000 đồng và P/E 15 lần, EPS tương ứng là bao nhiêu đồng?", "Tách EPS từ công thức P/E.", "45 000/15 = 3 000 đồng mỗi cổ phiếu."],
    en: ["At a price of 45,000 VND and a P/E of 15, what EPS in VND is implied?", "Rearrange the P/E formula.", "45,000/15 = 3,000 VND per share."],
  }],
};

export default bank;
