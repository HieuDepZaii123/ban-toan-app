import type { ExerciseSet } from "./types.ts";

const bank: Record<string, ExerciseSet> = {
  "Vốn gốc": [{
    answer: 33,
    vi: ["Khi tất toán một khoản gửi, An nhận 36 triệu đồng, trong đó có 3 triệu đồng tiền lãi. An không gửi thêm hay rút bớt. Vốn gốc là bao nhiêu triệu đồng?", "Tách tiền lãi ra khỏi tổng tiền nhận về.", "Khoản nhận về gồm gốc và lãi. Vốn gốc là $36-3=33$ triệu đồng."],
    en: ["An receives 36 million VND when a deposit matures, including 3 million VND in interest. There were no other deposits or withdrawals. What was the principal in million VND?", "Separate the interest from the total received.", "The payment consists of principal and interest. The principal is $36-3=33$ million VND."],
  }, {
    answer: 40,
    vi: ["Sau đúng một năm, tiền lãi 6% là 2,4 triệu đồng. Nếu không thay đổi khoản gửi, vốn gốc là bao nhiêu triệu?", "Tiền lãi bằng gốc nhân lãi suất.", "Gốc = 2,4/0,06 = 40 triệu."],
    en: ["One year of interest at 6% is 2.4 million VND. With no deposits or withdrawals, find the principal in millions.", "Interest equals principal times rate.", "Principal = 2.4/0.06 = 40 million."],
  }],
  "Lãi đơn": [{
    answer: 3.6,
    vi: ["Khoản vay 30 triệu đồng tính lãi đơn 4% mỗi năm. Nếu trả toàn bộ gốc sau 3 năm thì tổng tiền lãi là bao nhiêu triệu đồng?", "Mỗi năm tính lãi trên cùng một số tiền gốc.", "Mỗi năm phát sinh $30\\cdot0{,}04=1{,}2$ triệu đồng tiền lãi. Ba năm có $1{,}2\\cdot3=3{,}6$ triệu đồng tiền lãi."],
    en: ["A 30 million VND loan charges 4% simple interest per year. If the principal is repaid in full after 3 years, how much total interest is due in million VND?", "Use the same principal each year.", "Annual interest is $30\\cdot0.04=1.2$ million VND. Over 3 years it totals $1.2\\cdot3=3.6$ million VND."],
  }, {
    answer: 4,
    vi: ["Gửi 20 triệu theo lãi đơn 5% mỗi năm. Mất bao nhiêu năm để số lãi cộng dồn đạt 4 triệu đồng?", "Lãi mỗi năm cố định.", "Mỗi năm lãi 1 triệu. Cần 4/1 = 4 năm."],
    en: ["How many years does 20 million VND at 5% simple annual interest need to earn 4 million?", "Annual interest is fixed.", "Each year earns 1 million. It takes 4/1 = 4 years."],
  }],
  "Lãi kép": [{
    answer: 54.08,
    vi: ["Một khoản gửi 50 triệu đồng hưởng lãi kép 4% mỗi năm, nhập lãi cuối năm. Không có giao dịch khác. Sau 2 năm, số dư là bao nhiêu triệu đồng?", "Dùng số dư cuối năm đầu làm gốc cho năm thứ hai.", "Sau năm đầu có $50\\cdot1{,}04=52$ triệu đồng. Sau năm thứ hai có $52\\cdot1{,}04=54{,}08$ triệu đồng."],
    en: ["A 50 million VND deposit earns 4% per year, compounded annually. With no other transactions, what is the balance after 2 years in million VND?", "Use the first year's closing balance as the second year's principal.", "After one year the balance is $50\\cdot1.04=52$ million VND. After two years it is $52\\cdot1.04=54.08$ million VND."],
  }, {
    answer: 1.1,
    vi: ["Gửi 10 triệu đồng, lãi kép 10% nhập gốc cuối mỗi năm. Riêng năm thứ hai phát sinh bao nhiêu triệu tiền lãi?", "Dùng số dư đầu năm thứ hai.", "Sau năm đầu có 11 triệu. Lãi năm sau là 11 × 10% = 1,1 triệu."],
    en: ["A 10 million VND deposit compounds annually at 10%. How many millions of interest accrue in the second year alone?", "Use the second year’s opening balance.", "Year one ends at 11 million. The next year earns 11 × 10% = 1.1 million."],
  }],
  "Lạm phát": [{
    answer: 8,
    vi: ["Cùng một giỏ hàng đại diện có giá 750 nghìn đồng năm trước và 810 nghìn đồng năm nay. Theo giỏ hàng này, lạm phát năm nay là bao nhiêu phần trăm?", "Lấy mức tăng giá chia cho giá năm trước.", "Giỏ hàng tăng $810-750=60$ nghìn đồng. Tỉ lệ tăng là $60/750\\cdot100=8$%."],
    en: ["The same representative basket cost 750 thousand VND last year and 810 thousand VND this year. What is the annual inflation rate as a percentage for this basket?", "Divide the price increase by last year's price.", "The increase is $810-750=60$ thousand VND. The inflation rate is $60/750\\cdot100=8$%."],
  }, {
    answer: 120,
    vi: ["Chỉ số giá sau khi tăng 5% là 126. Trước khi tăng, chỉ số bằng bao nhiêu?", "Chia chỉ số cuối cho hệ số tăng.", "126/1,05 = 120."],
    en: ["A price index is 126 after rising 5%. What was the original index?", "Divide by the growth factor.", "126/1.05 = 120."],
  }],
  "Lợi suất thực": [{
    answer: 8,
    vi: ["Trong một năm, số tiền tăng 13,4% còn mức giá chung tăng 5%. Tính chính xác lợi suất thực theo phần trăm.", "Chia hệ số tăng của số tiền cho hệ số tăng giá rồi trừ 1.", "Sức mua tăng theo hệ số $1{,}134/1{,}05=1{,}08$. Lợi suất thực là $(1{,}08-1)\\cdot100=8$%."],
    en: ["Over one year a balance grows by 13.4% and the price level rises by 5%. What is the exact real return as a percentage?", "Divide the balance growth factor by the price growth factor, then subtract 1.", "Purchasing power grows by a factor of $1.134/1.05=1.08$. The real return is $(1.08-1)\\cdot100=8$%."],
  }, {
    answer: 7.12,
    vi: ["Lạm phát 4% trong năm. Muốn sức mua tăng 3%, lợi suất danh nghĩa phải đạt bao nhiêu %?", "Nhân hai hệ số tăng trưởng.", "1,04 × 1,03 − 1 = 0,0712, tức 7,12%."],
    en: ["Inflation is 4%. What nominal percentage return yields a 3% gain in purchasing power?", "Multiply the two growth factors.", "1.04 × 1.03 − 1 = 0.0712, or 7.12%."],
  }],
  "Thanh khoản": [{
    answer: 2,
    choices: { vi: ["A bán ngay được 85 triệu đồng", "B bán sau ba tháng được 99 triệu đồng", "C bán ngay được 99 triệu đồng"], en: ["A sells today for 85 million VND", "B sells in three months for 99 million VND", "C sells today for 99 million VND"] },
    vi: ["Ba tài sản đều được định giá 100 triệu đồng. Với các đề nghị mua dưới đây, tài sản nào có thanh khoản tốt nhất?", "So sánh cả thời gian nhận tiền lẫn mức giảm giá so với định giá.", "Bán C thu 99 triệu đồng ngay hôm nay, chỉ thấp hơn định giá 1 triệu đồng. Bán A ngay phải giảm 15 triệu đồng, còn B mất ba tháng."],
    en: ["Three assets are each valued at 100 million VND. Given the offers below, which asset is the most liquid?", "Compare both the time to receive cash and the discount from the valuation.", "C brings in 99 million VND today, just 1 million below its valuation. An immediate sale of A requires a 15 million discount, and B takes three months."],
  }, {
    answer: 7,
    vi: ["Cửa hàng cần 30 triệu ngày mai. Có 8 triệu tiền mặt, 15 triệu bán hàng thu ngay và 12 triệu phải thu tuần sau. Ngày mai còn thiếu bao nhiêu triệu?", "Chỉ cộng tiền có trước hạn.", "Kịp dùng 8 + 15 = 23 triệu, thiếu 30 − 23 = 7 triệu."],
    en: ["A shop owes 30 million tomorrow. It has 8 million cash, 15 million immediate sales proceeds and 12 million due next week. Find the shortfall in millions.", "Count funds available by the deadline.", "8 + 15 = 23 is available, leaving 30 − 23 = 7 million."],
  }],
  "Tài sản": [{
    answer: 37,
    vi: ["Một tiệm may có 7 triệu đồng tiền mặt, 12 triệu đồng vải tồn kho và 18 triệu đồng máy móc. Tiệm còn nợ 5 triệu đồng. Tổng tài sản là bao nhiêu triệu đồng?", "Xác định các nguồn lực tiệm kiểm soát và cộng giá trị của chúng.", "Tiền, vải và máy móc là tài sản, tổng cộng $7+12+18=37$ triệu đồng. Khoản nợ được ghi riêng."],
    en: ["A tailor has 7 million VND in cash, 12 million in fabric inventory and 18 million in equipment. The shop owes 5 million. What are total assets in million VND?", "Identify the resources the shop controls and add their values.", "Cash, fabric and equipment total $7+12+18=37$ million VND. The debt is recorded separately."],
  }, {
    answer: 0,
    vi: ["Xưởng lấy 12 triệu tiền mặt mua máy trị giá 12 triệu đồng. Tổng tài sản thay đổi bao nhiêu triệu ngay sau khi mua?", "Xét cả tiền và máy.", "Máy tăng 12, tiền giảm 12. Tổng thay đổi bằng 0."],
    en: ["A workshop spends 12 million cash on equipment worth 12 million. What is the immediate change in total assets in millions?", "Account for cash and equipment.", "Equipment rises by 12 and cash falls by 12. The net change is 0."],
  }],
  "Nợ phải trả": [{
    answer: 44,
    vi: ["Một cửa hàng còn vay ngân hàng 30 triệu đồng, nợ nhà cung cấp 14 triệu đồng và có 6 triệu đồng khách chưa trả. Tổng nợ phải trả của cửa hàng là bao nhiêu triệu đồng?", "Phân biệt tiền cửa hàng phải trả với tiền cửa hàng sẽ thu.", "Nợ ngân hàng và nợ nhà cung cấp cộng lại là $30+14=44$ triệu đồng. Khoản 6 triệu đồng là khoản phải thu."],
    en: ["A shop owes a bank 30 million VND and a supplier 14 million. Customers owe the shop 6 million. What are the shop's total liabilities in million VND?", "Separate what the shop owes from what customers owe it.", "Bank debt and supplier bills total $30+14=44$ million VND. The 6 million owed by customers is a receivable."],
  }, {
    answer: 24,
    vi: ["Đầu tháng nợ 30 triệu. Công ty trả 10 triệu tiền gốc và mua chịu 4 triệu, không có thay đổi khác. Cuối tháng nợ bao nhiêu triệu?", "Phân biệt trả nợ với phát sinh nợ mới.", "30 − 10 + 4 = 24 triệu."],
    en: ["Liabilities start at 30 million. A firm repays 10 million principal and buys 4 million on credit. With no other changes, find closing liabilities in millions.", "Separate repayments from new debt.", "30 − 10 + 4 = 24 million."],
  }],
  "Vốn chủ sở hữu": [{
    answer: 144,
    vi: ["Bảng cân đối của một xưởng ghi tổng tài sản 230 triệu đồng và tổng nợ phải trả 86 triệu đồng. Vốn chủ sở hữu theo sổ sách là bao nhiêu triệu đồng?", "Dùng đẳng thức giữa tài sản, nợ phải trả và vốn chủ sở hữu.", "Vốn chủ sở hữu bằng tài sản trừ nợ phải trả, tức $230-86=144$ triệu đồng."],
    en: ["A workshop reports total assets of 230 million VND and liabilities of 86 million VND. What is its book equity in million VND?", "Use the balance sheet equation relating assets, liabilities and equity.", "Book equity equals assets less liabilities, or $230-86=144$ million VND."],
  }, {
    answer: 67,
    vi: ["Vốn chủ đầu năm 60 triệu. Công ty lãi ròng 12 triệu, chia cổ tức 5 triệu. Không có biến động khác. Vốn chủ cuối năm là bao nhiêu triệu?", "Chỉ phần lợi nhuận giữ lại làm tăng vốn chủ.", "60 + 12 − 5 = 67 triệu."],
    en: ["Opening equity is 60 million. Net income is 12 million and dividends are 5 million. Find closing equity in millions with no other changes.", "Add retained profit.", "60 + 12 − 5 = 67 million."],
  }],
  "Khoản phải thu khách hàng": [{
    answer: 9,
    vi: ["Đầu tháng khách còn nợ 5 triệu đồng. Trong tháng cửa hàng bán chịu thêm 20 triệu đồng và thu được 16 triệu đồng từ các hóa đơn bán chịu. Cuối tháng còn phải thu bao nhiêu triệu đồng?", "Bắt đầu từ khoản phải thu đầu tháng, cộng bán chịu và trừ tiền đã thu.", "Sau khi bán chịu, số phải thu tăng lên $5+20=25$ triệu đồng. Thu 16 triệu đồng thì còn $25-16=9$ triệu đồng."],
    en: ["Customers owe a shop 5 million VND at the start of the month. New credit sales total 20 million and collections on credit invoices total 16 million. What are closing receivables in million VND?", "Start with opening receivables, add credit sales and subtract collections.", "Credit sales bring receivables to $5+20=25$ million VND. Collections leave $25-16=9$ million VND."],
  }, {
    answer: 18,
    vi: ["Phải thu đầu kỳ 7 triệu, bán chịu 25 triệu, cuối kỳ còn phải thu 14 triệu. Nếu chỉ có bán chịu và thu nợ thì đã thu bao nhiêu triệu?", "Trừ khoản còn nợ khỏi tổng phải thu trong kỳ.", "7 + 25 − 14 = 18 triệu."],
    en: ["Receivables start at 7 million and end at 14 million after credit sales of 25 million. With only sales and collections, how many millions were collected?", "Subtract ending receivables from the total due.", "7 + 25 − 14 = 18 million."],
  }],
  "Giá vốn hàng bán": [{
    answer: 600,
    vi: ["Một cửa hàng nhập 120 chiếc cốc với giá vốn 8 nghìn đồng mỗi chiếc và bán được 75 chiếc. Giá vốn hàng bán kỳ này là bao nhiêu nghìn đồng?", "Chỉ tính chi phí của số cốc đã bán.", "Có 75 cốc đã bán nên giá vốn hàng bán là $75\\cdot8=600$ nghìn đồng. 45 cốc còn lại thuộc hàng tồn kho."],
    en: ["A shop buys 120 cups at a cost of 8 thousand VND each and sells 75. What is the cost of goods sold in thousand VND for the period?", "Include the cost of only the cups sold.", "The 75 cups sold cost $75\\cdot8=600$ thousand VND. The other 45 cups remain in inventory."],
  }, {
    answer: 60,
    vi: ["Một lô hàng giá vốn 80 triệu, cuối kỳ còn lại hàng giá vốn 20 triệu. Không hao hụt. Giá vốn phần đã bán là bao nhiêu triệu?", "Loại phần hàng chưa bán.", "80 − 20 = 60 triệu."],
    en: ["A batch costs 80 million. Unsold units cost 20 million in total. With no losses, what is the cost of goods sold in millions?", "Exclude unsold goods.", "80 − 20 = 60 million."],
  }],
  "Lợi nhuận gộp": [{
    answer: 45,
    vi: ["Tiệm bánh có doanh thu thuần 125 triệu đồng, giá vốn hàng bán 80 triệu đồng và chi phí quảng cáo 9 triệu đồng. Lợi nhuận gộp là bao nhiêu triệu đồng?", "Xác định khoản chi được trừ ngay khi tính lãi gộp.", "Trừ giá vốn khỏi doanh thu thuần được $125-80=45$ triệu đồng. Chi phí quảng cáo được trừ ở bước sau."],
    en: ["A bakery has net sales of 125 million VND, cost of goods sold of 80 million and advertising costs of 9 million. What is gross profit in million VND?", "Identify the expense deducted at the gross profit stage.", "Deducting cost of goods sold from net sales gives $125-80=45$ million VND. Advertising is deducted later."],
  }, {
    answer: 125,
    vi: ["Một xưởng có lãi gộp 45 triệu và giá vốn hàng bán 80 triệu đồng. Doanh thu thuần là bao nhiêu triệu?", "Cộng lại phần giá vốn đã trừ.", "45 + 80 = 125 triệu."],
    en: ["A workshop reports gross profit of 45 million and cost of sales of 80 million. Find net sales in millions.", "Add the cost of sales back.", "45 + 80 = 125 million."],
  }],
  "Dòng tiền từ hoạt động kinh doanh": [{
    answer: 19,
    vi: ["Một xưởng thu 95 triệu đồng từ khách, trả nhà cung cấp 36 triệu đồng, trả lương 40 triệu đồng và nhận tiền vay 20 triệu đồng. Dòng tiền kinh doanh ròng là bao nhiêu triệu đồng?", "Phân loại tiền vay trước khi cộng trừ các khoản thu chi kinh doanh.", "Tiền vay thuộc hoạt động tài chính. Dòng tiền kinh doanh ròng là $95-36-40=19$ triệu đồng."],
    en: ["A workshop collects 95 million VND from customers, pays suppliers 36 million and staff 40 million, and borrows 20 million. What is net operating cash flow in million VND?", "Classify the loan before adding up operating receipts and payments.", "The loan is a financing inflow. Net operating cash flow is $95-36-40=19$ million VND."],
  }, {
    answer: 2,
    choices: { vi: ["Nhận tiền vay", "Mua máy đóng sách dài hạn", "Thu tiền bán sách"], en: ["Loan proceeds", "Purchase of long-lived binding equipment", "Cash collected for books sold"] },
    vi: ["Khoản nào thuộc dòng tiền kinh doanh của cửa hàng sách?", "Xác định giao dịch tạo doanh thu thông thường.", "Thu tiền bán sách là hoạt động kinh doanh. Vay là tài trợ, mua máy dài hạn là đầu tư."],
    en: ["Which cash flow belongs to a bookstore’s operations?", "Identify the routine sale.", "Book receipts are operating cash flow. Borrowing is financing and equipment purchases are investing."],
  }],
  "Doanh thu": [{
    answer: 29,
    vi: ["Tháng này, một studio hoàn thành và bàn giao hai hợp đồng đủ điều kiện ghi nhận doanh thu, trị giá 18 và 11 triệu đồng. Khách mới thanh toán hợp đồng đầu. Doanh thu tháng này là bao nhiêu triệu đồng?", "Xét những hợp đồng đã hoàn thành và đủ điều kiện ghi nhận.", "Cả hai hợp đồng đều được ghi nhận nên doanh thu là $18+11=29$ triệu đồng. Khoản 11 triệu đồng còn phải thu."],
    en: ["A studio completes two contracts worth 18 and 11 million VND this month. Both qualify for revenue recognition, but only the first has been paid. What is this month's revenue in million VND?", "Identify the contracts completed and eligible for recognition.", "Both contracts count, giving revenue of $18+11=29$ million VND. The remaining 11 million is a receivable."],
  }, {
    answer: 30,
    vi: ["Trung tâm thu trước 60 triệu cho 6 tháng dạy đều nhau. Sau 3 tháng đã dạy đủ, doanh thu lũy kế của hợp đồng là bao nhiêu triệu?", "Phân bổ theo thời gian đã dạy.", "Mỗi tháng ghi nhận 10 triệu. Ba tháng là 30 triệu."],
    en: ["A school collects 60 million upfront for six equal months of lessons. How many millions of revenue are earned after three months?", "Allocate by months taught.", "Each month earns 10 million, so three earn 30 million."],
  }],
  "Lợi nhuận ròng": [{
    answer: 18,
    vi: ["Một quán ăn có doanh thu 120 triệu đồng. Giá vốn, chi phí vận hành khác, lãi vay và thuế lần lượt là 77, 18, 4 và 3 triệu đồng. Không có khoản khác. Lợi nhuận ròng là bao nhiêu triệu đồng?", "Cộng toàn bộ chi phí, kể cả lãi vay và thuế.", "Tổng chi phí là $77+18+4+3=102$ triệu đồng. Lợi nhuận ròng là $120-102=18$ triệu đồng."],
    en: ["A café earns 120 million VND in revenue. Cost of sales, other operating costs, interest and tax are 77, 18, 4 and 3 million VND respectively. With no other items, what is net income in million VND?", "Add all expenses, including interest and tax.", "Expenses total $77+18+4+3=102$ million VND. Net income is $120-102=18$ million VND."],
  }, {
    answer: 36,
    vi: ["Lợi nhuận trước thuế 45 triệu, thuế bằng 20% khoản này. Tính lợi nhuận ròng theo triệu đồng.", "Trừ thuế khỏi lợi nhuận trước thuế.", "Thuế là 9 triệu, lãi ròng 45 − 9 = 36 triệu."],
    en: ["Pretax profit is 45 million and tax is 20% of that amount. Find net income in millions.", "Deduct tax from pretax profit.", "Tax is 9 million, so net income is 45 − 9 = 36 million."],
  }],
  "Biên lợi nhuận ròng": [{
    answer: 15,
    vi: ["Doanh thu một quý là 180 triệu đồng và lợi nhuận ròng là 27 triệu đồng. Biên lợi nhuận ròng quý đó bằng bao nhiêu phần trăm?", "Tìm phần lợi nhuận ròng trong mỗi 100 đồng doanh thu.", "Lấy lợi nhuận ròng chia cho doanh thu rồi đổi sang phần trăm được $27/180\\cdot100=15$%."],
    en: ["Quarterly revenue is 180 million VND and net income is 27 million. What is the net profit margin as a percentage?", "Find how much net income remains per 100 VND of revenue.", "Divide net income by revenue and convert to a percentage to get $27/180\\cdot100=15$%."],
  }, {
    answer: 15,
    vi: ["Cửa hàng đạt doanh thu 250 triệu với biên ròng 6%. Lãi ròng bao nhiêu triệu?", "Nhân doanh thu với biên ròng.", "250 × 0,06 = 15 triệu."],
    en: ["A store earns a 6% net margin on sales of 250 million. Find net profit in millions.", "Multiply revenue by the margin.", "250 × 0.06 = 15 million."],
  }],
  "Dòng tiền": [{
    answer: -6,
    vi: ["Trong tuần, một cửa hàng thu từ khách 39 triệu đồng, vay thêm 12 triệu đồng và chi tổng cộng 57 triệu đồng. Dòng tiền ròng cả tuần là bao nhiêu triệu đồng?", "Cộng tất cả tiền thực nhận, kể cả tiền vay, rồi trừ tiền thực chi.", "Tổng tiền vào là $39+12=51$ triệu đồng. Dòng tiền ròng là $51-57=-6$ triệu đồng, tức tiền mặt giảm 6 triệu đồng."],
    en: ["During a week a shop collects 39 million VND from customers, borrows 12 million and makes total payments of 57 million. What is its net cash flow in million VND?", "Include all cash received, including borrowed money, then deduct cash paid.", "Cash inflows total $39+12=51$ million VND. Net cash flow is $51-57=-6$ million VND, a decrease of 6 million."],
  }, {
    answer: -8,
    vi: ["Tiền đầu tháng 30 triệu, cuối tháng 22 triệu. Bỏ qua tỷ giá. Dòng tiền thuần có dấu trong tháng là bao nhiêu triệu?", "Lấy số cuối kỳ trừ đầu kỳ.", "22 − 30 = −8 triệu, tức tiền giảm."],
    en: ["Cash falls from 30 million to 22 million. Ignore exchange effects. Find signed net cash flow in millions.", "Subtract opening cash from closing cash.", "22 − 30 = −8 million, a cash outflow."],
  }],
  "Lợi nhuận trước lãi vay và thuế": [{
    answer: 46,
    vi: ["Một công ty lãi ròng 33 triệu đồng sau khi trừ 5 triệu đồng lãi vay và 8 triệu đồng thuế thu nhập khỏi EBIT. EBIT bằng bao nhiêu triệu đồng?", "Đảo ngược hai phép trừ để tìm lợi nhuận trước lãi vay và thuế.", "Cộng lại lãi vay và thuế vào lãi ròng được $33+5+8=46$ triệu đồng."],
    en: ["A company reports net income of 33 million VND after deducting 5 million in interest and 8 million in income tax from EBIT. What was EBIT in million VND?", "Reverse the two deductions to find earnings before interest and tax.", "Adding interest and tax back to net income gives $33+5+8=46$ million VND."],
  }, {
    answer: 24,
    vi: ["Doanh thu 100 triệu, giá vốn 55 triệu, chi phí hoạt động khác 21 triệu và lãi vay 4 triệu. Không còn khoản khác. EBIT bằng bao nhiêu triệu?", "EBIT đo lợi nhuận trước khi trừ lãi vay.", "100 − 55 − 21 = 24 triệu."],
    en: ["Sales are 100 million, cost of sales 55 million, other operating costs 21 million and interest 4 million. With no other items, find EBIT in millions.", "Stop before deducting interest.", "100 − 55 − 21 = 24 million."],
  }],
  "Vốn lưu động ròng": [{
    answer: 22,
    vi: ["Một tiệm có 14 triệu đồng tiền mặt, 23 triệu đồng phải thu ngắn hạn, 35 triệu đồng hàng tồn kho và 50 triệu đồng nợ ngắn hạn. Vốn lưu động ròng là bao nhiêu triệu đồng?", "Cộng ba tài sản ngắn hạn trước khi trừ nợ ngắn hạn.", "Tài sản ngắn hạn là $14+23+35=72$ triệu đồng. Vốn lưu động ròng là $72-50=22$ triệu đồng."],
    en: ["A shop has 14 million VND in cash, 23 million in short-term receivables, 35 million in inventory and 50 million in current liabilities. What is net working capital in million VND?", "Add the three current assets before deducting current liabilities.", "Current assets total $14+23+35=72$ million VND. Net working capital is $72-50=22$ million VND."],
  }, {
    answer: 0,
    vi: ["Doanh nghiệp vay ngắn hạn 8 triệu và giữ toàn bộ bằng tiền mặt. Vốn lưu động ròng thay đổi bao nhiêu triệu?", "Xét cả tài sản và nợ ngắn hạn.", "Cả hai cùng tăng 8 nên chênh lệch thay đổi 8 − 8 = 0."],
    en: ["A firm takes a short-term loan of 8 million and keeps all proceeds as cash. Find the change in net working capital in millions.", "Track both current assets and current liabilities.", "Both rise by 8, so the change is 8 − 8 = 0."],
  }],
  "Cổ phiếu": [{
    answer: 3,
    vi: ["Một công ty chỉ có một loại cổ phiếu với 5 000 cổ phiếu đang lưu hành. Nắm giữ 150 cổ phiếu tương ứng với bao nhiêu phần trăm quyền sở hữu?", "So sánh số cổ phiếu nắm giữ với tổng số đang lưu hành.", "Tỉ lệ sở hữu là $150/5000\\cdot100=3$%."],
    en: ["A company has a single class of stock with 5,000 shares outstanding. What percentage of the company does a holding of 150 shares represent?", "Compare the shares held with the total outstanding.", "The ownership percentage is $150/5000\\cdot100=3$%."],
  }, {
    answer: 4,
    vi: ["Lan giữ 100 cổ phiếu trong 2 000 cổ phiếu đang lưu hành. Công ty phát hành thêm 500 cùng loại cho người khác. Lan còn sở hữu bao nhiêu %?", "Mẫu số là số cổ phiếu sau phát hành.", "100/2 500 = 4%."],
    en: ["Lan owns 100 of 2,000 shares. The firm issues 500 more identical shares to others. What percentage does Lan now own?", "Use the new outstanding share count.", "100/2,500 = 4%."],
  }],
  "Cổ tức": [{
    answer: 300000,
    vi: ["Công ty trả cổ tức tiền mặt 1 200 đồng mỗi cổ phiếu. Người có 250 cổ phiếu đủ điều kiện nhận bao nhiêu đồng trước thuế?", "Mỗi cổ phiếu đủ điều kiện nhận cùng một khoản tiền.", "Cổ tức trước thuế là $250\\cdot1200=300000$ đồng."],
    en: ["A company pays a cash dividend of 1,200 VND per share. How many VND does a holder of 250 eligible shares receive before tax?", "Each eligible share earns the same payment.", "The gross dividend is $250\\cdot1200=300000$ VND."],
  }, {
    answer: 800,
    vi: ["Minh nhận 480 nghìn đồng cổ tức cho 600 cổ phiếu trước thuế. Mỗi cổ phiếu được bao nhiêu đồng?", "Đổi tổng số tiền sang đồng.", "480 000/600 = 800 đồng."],
    en: ["Minh receives 480 thousand VND in gross dividends on 600 shares. Find VND per share.", "Convert the total to VND.", "480,000/600 = 800 VND."],
  }],
  "Trái phiếu": [{
    answer: 21,
    vi: ["Mỗi trái phiếu hoàn trả 5 triệu đồng tiền gốc và 0,25 triệu đồng tiền lãi cuối kỳ vào ngày đáo hạn. Nếu bên phát hành trả đủ, 4 trái phiếu mang về tổng cộng bao nhiêu triệu đồng hôm đó?", "Tính tiền gốc và lãi của một trái phiếu trước.", "Mỗi trái phiếu trả $5+0{,}25=5{,}25$ triệu đồng. Bốn trái phiếu trả $4\\cdot5{,}25=21$ triệu đồng."],
    en: ["Each bond pays 5 million VND of principal and a final 0.25 million VND interest payment at maturity. If the issuer pays in full, how much do 4 bonds pay that day in million VND?", "Find the principal plus interest on one bond first.", "Each bond pays $5+0.25=5.25$ million VND. Four bonds pay $4\\cdot5.25=21$ million VND."],
  }, {
    answer: 0,
    choices: { vi: ["Đòi gốc và lãi theo hợp đồng", "Biểu quyết như cổ đông", "Tự quyết cổ tức"], en: ["Claim agreed principal and interest", "Vote as a shareholder", "Set dividends"] },
    vi: ["Doanh nghiệp phát hành trái phiếu thường, không chuyển đổi. Người mua có quyền nào theo hợp đồng?", "Phân biệt chủ nợ với cổ đông.", "Trái chủ là chủ nợ có quyền đòi các khoản thanh toán theo điều khoản trái phiếu."],
    en: ["A firm issues ordinary nonconvertible bonds. Which contractual right does a buyer acquire?", "Distinguish lenders from shareholders.", "A bondholder is a creditor entitled to the contractual payments."],
  }],
  "Lãi suất trái phiếu": [{
    answer: 7,
    vi: ["Một trái phiếu mệnh giá 2 triệu đồng được mua với giá 1,9 triệu đồng. Tiền lãi cố định là 140 000 đồng mỗi năm. Lãi suất coupon là bao nhiêu phần trăm mỗi năm?", "Dùng mệnh giá làm mẫu số khi tính lãi suất coupon.", "Đổi mệnh giá ra đồng rồi tính $140000/2000000\\cdot100=7$% mỗi năm. Giá mua không ảnh hưởng đến coupon."],
    en: ["A bond with a face value of 2 million VND is purchased for 1.9 million VND. It pays 140,000 VND in fixed annual interest. What is its annual coupon rate as a percentage?", "Use the face value as the denominator for the coupon rate.", "Convert the face value to VND and compute $140000/2000000\\cdot100=7$% per year. The purchase price does not affect the coupon."],
  }, {
    answer: 6,
    vi: ["Trái phiếu mệnh giá 2 triệu trả lãi 60 nghìn đồng mỗi nửa năm. Lãi suất coupon năm bằng bao nhiêu %?", "Cộng hai kỳ lãi rồi chia mệnh giá.", "120 000/2 000 000 = 6%."],
    en: ["A bond with face value 2 million pays 60 thousand every six months. What is the annual coupon rate in percent?", "Divide two payments by face value.", "120,000/2,000,000 = 6%."],
  }],
  "Tỷ suất sinh lời thực tế": [{
    answer: -6,
    vi: ["Một cổ phiếu được mua với giá 50 000 đồng, trả cổ tức 2 000 đồng rồi bán với giá 45 000 đồng. Bỏ qua phí và thuế, tỷ suất sinh lời thực tế là bao nhiêu phần trăm?", "Cộng cổ tức vào phần thay đổi giá rồi so với vốn ban đầu.", "Kết quả là $45000-50000+2000=-3000$ đồng. Tỷ suất sinh lời là $-3000/50000\\cdot100=-6$%."],
    en: ["A share bought for 50,000 VND pays a 2,000 VND dividend and sells for 45,000 VND. Ignoring fees and taxes, what was the actual return as a percentage?", "Add the dividend to the price change and compare with the initial cost.", "The net change is $45000-50000+2000=-3000$ VND. The return is $-3000/50000\\cdot100=-6$%."],
  }, {
    answer: 51,
    vi: ["Mua cổ phiếu giá 50 nghìn, nhận 2 nghìn cổ tức. Muốn tổng lợi suất kỳ đó là 6% trước phí và thuế, giá bán cần bao nhiêu nghìn đồng?", "Tính tổng tiền cuối kỳ rồi trừ cổ tức.", "50 × 1,06 − 2 = 51 nghìn."],
    en: ["A share costs 50 thousand and pays 2 thousand in dividends. What sale price in thousands gives a 6% total return before fees and taxes?", "Subtract dividends from the required final proceeds.", "50 × 1.06 − 2 = 51 thousand."],
  }],
  "Tỷ suất sinh lời kỳ vọng": [{
    answer: 7,
    vi: ["Một mô hình cho xác suất 75% lãi 12% và 25% lỗ 8%. Tỷ suất sinh lời kỳ vọng bằng bao nhiêu phần trăm?", "Gán dấu âm cho mức lỗ rồi lấy trung bình theo xác suất.", "Lợi suất kỳ vọng là $0{,}75\\cdot12+0{,}25\\cdot(-8)=9-2=7$%."],
    en: ["A model gives a 75% chance of a 12% gain and a 25% chance of an 8% loss. What is the expected return as a percentage?", "Give the loss a negative sign and weight the outcomes by their probabilities.", "The expected return is $0.75\\cdot12+0.25\\cdot(-8)=9-2=7$%."],
  }, {
    answer: 0.6,
    vi: ["Một mô hình cho lợi suất 8% hoặc −2%. Để lợi suất kỳ vọng là 4%, xác suất của kịch bản 8% bằng bao nhiêu?", "Đặt hai xác suất là p và 1 − p.", "8p − 2(1 − p) = 4 cho p = 0,6."],
    en: ["A model returns 8% or −2%. What probability of the 8% outcome gives an expected return of 4%?", "Use probabilities p and 1 − p.", "8p − 2(1 − p) = 4 gives p = 0.6."],
  }],
  "Tỷ suất sinh lời yêu cầu": [{
    answer: 56,
    vi: ["Một dự án có vốn ban đầu 50 triệu đồng và tỷ suất sinh lời yêu cầu 12% trong một năm. Nếu chỉ thu tiền một lần vào cuối năm, cần thu tối thiểu bao nhiêu triệu đồng để đạt yêu cầu?", "Khoản thu phải bao gồm cả gốc và phần sinh lời yêu cầu.", "Phần sinh lời cần có là $50\\cdot0{,}12=6$ triệu đồng. Tổng tiền thu tối thiểu là $50+6=56$ triệu đồng."],
    en: ["A project costs 50 million VND and has a required one-year return of 12%. With a single payment at year-end, what minimum payment in million VND meets the requirement?", "The payment must cover both the initial cost and the required gain.", "The required gain is $50\\cdot0.12=6$ million VND. The minimum payment is $50+6=56$ million VND."],
  }, {
    answer: 50,
    vi: ["Một dự án chỉ thu 55 triệu sau một năm. Với lợi suất yêu cầu 10%, vốn đầu tư hôm nay tối đa bao nhiêu triệu để vừa đạt mốc?", "Chiết khấu về hiện tại theo lợi suất yêu cầu.", "55/1,10 = 50 triệu."],
    en: ["A project pays only 55 million in one year. What maximum initial cost in millions meets a required 10% return?", "Discount the payoff at the required rate.", "55/1.10 = 50 million."],
  }],
  "Đa dạng hóa": [{
    answer: 5,
    vi: ["Một danh mục chia đều vốn cho 4 tài sản. Một tài sản giảm 20%, ba tài sản còn lại giữ nguyên giá trị. Cả danh mục giảm bao nhiêu phần trăm?", "Chỉ phần vốn nằm trong tài sản giảm giá chịu lỗ.", "Tài sản đó chiếm $1/4$ tổng vốn, nên danh mục giảm $20/4=5$%."],
    en: ["A portfolio is split equally among 4 assets. One drops 20% while the others are unchanged. By what percentage does the portfolio fall?", "Only the portion held in the falling asset loses value.", "The asset accounts for $1/4$ of the initial value, so the portfolio falls by $20/4=5$%."],
  }, {
    answer: 1,
    choices: { vi: ["A", "B", "Như nhau"], en: ["A", "B", "Equal"] },
    vi: ["Danh mục A gồm 5 cổ phiếu cùng ngành. B gồm 5 cổ phiếu thuộc 5 ngành khác nhau, tỷ trọng bằng nhau. Nếu một ngành gặp khó khăn riêng, danh mục nào ít tập trung theo ngành hơn?", "Đếm số ngành chia sẻ rủi ro.", "B trải vốn trên 5 ngành. Biến động chung của thị trường vẫn có thể ảnh hưởng cả hai."],
    en: ["A holds five stocks in one industry. B holds five equally weighted stocks from five industries. Which is less concentrated in a single industry?", "Count the industries represented.", "B spreads exposure across five industries. Both still face market risk."],
  }],
  "Giá trị hiện tại": [{
    answer: 40,
    vi: ["Một khoản thu 48,4 triệu đồng sẽ về sau 2 năm. Với suất chiết khấu 10% mỗi năm, giá trị hôm nay của khoản thu là bao nhiêu triệu đồng?", "Chia cho hệ số tăng trưởng của cả hai năm.", "Hệ số hai năm là $1{,}1^2=1{,}21$. Giá trị hiện tại là $48{,}4/1{,}21=40$ triệu đồng."],
    en: ["A payment of 48.4 million VND is due in 2 years. At a 10% annual discount rate, what is its present value in million VND?", "Divide by the growth factor over both years.", "The two-year factor is $1.1^2=1.21$. Present value is $48.4/1.21=40$ million VND."],
  }, {
    answer: 88,
    vi: ["Một khoản thu sau một năm có giá trị hiện tại 80 triệu khi chiết khấu 10% mỗi năm. Khoản thu là bao nhiêu triệu?", "Đảo chiều phép chiết khấu.", "80 × 1,10 = 88 triệu."],
    en: ["A payment due in one year has a present value of 80 million at a 10% annual discount rate. Find the payment in millions.", "Reverse the discounting.", "80 × 1.10 = 88 million."],
  }],
  "Suất chiết khấu": [{
    answer: 8,
    vi: ["Khoản thu 54 triệu đồng sau 1 năm được định giá 50 triệu đồng hôm nay. Suất chiết khấu một năm đã dùng là bao nhiêu phần trăm?", "Tìm $r$ sao cho $50(1+r)=54$.", "Ta có $1+r=54/50=1{,}08$, nên $r=0{,}08$, tức 8%."],
    en: ["A payment of 54 million VND in one year is valued at 50 million VND today. What annual discount rate was used, as a percentage?", "Find $r$ such that $50(1+r)=54$.", "We have $1+r=54/50=1.08$, so $r=0.08$, or 8%."],
  }, {
    answer: 5,
    vi: ["Khoản thu 110,25 triệu sau 2 năm có giá trị hiện tại 100 triệu. Tìm suất chiết khấu kép hằng năm theo %.", "Lấy căn bậc hai của tỉ số giá trị cuối và đầu.", "1 + r = √1,1025 = 1,05 nên r = 5%."],
    en: ["A payment of 110.25 million in two years is worth 100 million now. Find the annual compound discount rate in percent.", "Take the square root of the value ratio.", "1 + r = √1.1025 = 1.05 gives r = 5%."],
  }],
  "Chiết khấu dòng tiền": [{
    answer: 50,
    vi: ["Một hợp đồng trả 22 triệu đồng cuối năm đầu và 36,3 triệu đồng cuối năm thứ hai. Với suất chiết khấu 10% mỗi năm, tổng giá trị hiện tại là bao nhiêu triệu đồng?", "Chiết khấu từng khoản theo đúng thời điểm nhận rồi cộng lại.", "Khoản đầu có giá trị $22/1{,}1=20$ triệu đồng. Khoản sau có giá trị $36{,}3/1{,}1^2=30$ triệu đồng. Tổng là 50 triệu đồng."],
    en: ["A contract pays 22 million VND at the end of year one and 36.3 million at the end of year two. At a 10% annual discount rate, what is the total present value in million VND?", "Discount each payment for the correct number of years, then add.", "The first payment is worth $22/1.1=20$ million VND today. The second is worth $36.3/1.1^2=30$ million VND. Together they are worth 50 million VND."],
  }, {
    answer: 30,
    vi: ["Hợp đồng trả ngay 10 triệu và trả thêm 24,2 triệu sau hai năm. Với suất chiết khấu 10% mỗi năm, tổng giá trị hiện tại là bao nhiêu triệu?", "Khoản trả ngay không cần chiết khấu.", "10 + 24,2/1,1² = 10 + 20 = 30 triệu."],
    en: ["A contract pays 10 million now and 24.2 million in two years. At 10% per year, find the total present value in millions.", "Leave the immediate payment undiscounted.", "10 + 24.2/1.1² = 10 + 20 = 30 million."],
  }],
  "Giá trị hiện tại ròng": [{
    answer: -2,
    vi: ["Một dự án chi 62 triệu đồng hôm nay và chỉ thu 63 triệu đồng sau 1 năm. Với suất chiết khấu 5% mỗi năm, NPV bằng bao nhiêu triệu đồng?", "Quy khoản thu về hôm nay rồi trừ khoản chi ban đầu.", "Khoản thu có giá trị hiện tại $63/1{,}05=60$ triệu đồng. NPV là $60-62=-2$ triệu đồng."],
    en: ["A project costs 62 million VND today and pays only 63 million VND one year later. At a 5% annual discount rate, what is its NPV in million VND?", "Discount the receipt to today, then subtract the upfront cost.", "The receipt is worth $63/1.05=60$ million VND today. NPV is $60-62=-2$ million VND."],
  }, {
    answer: 75,
    vi: ["Tổng giá trị hiện tại của dòng tiền thuần tương lai là 90 triệu. Muốn NPV bằng 15 triệu, cần chi ban đầu bao nhiêu triệu?", "NPV đã trừ khoản đầu tư ban đầu.", "90 − x = 15 nên x = 75 triệu."],
    en: ["Future net cash flows have a present value of 90 million. What initial investment in millions gives an NPV of 15 million?", "NPV deducts the initial investment.", "90 − x = 15 gives x = 75 million."],
  }],
  "Đòn bẩy tài chính": [{
    answer: 25,
    vi: ["Một tài sản giá 120 triệu đồng được mua bằng 80 triệu đồng tiền vay và phần còn lại là vốn tự có. Giá giảm còn 110 triệu đồng, dư nợ giữ nguyên. Bỏ qua lãi vay, vốn tự có giảm bao nhiêu phần trăm?", "So khoản giảm giá với vốn tự có ban đầu.", "Vốn tự có giảm từ $120-80=40$ xuống $110-80=30$ triệu đồng. Tỷ lệ giảm là $10/40\\cdot100=25$%."],
    en: ["An asset costing 120 million VND is funded with an 80 million VND loan and the rest in equity. Its price drops to 110 million with the debt unchanged. Ignoring interest, by what percentage does equity fall?", "Compare the loss with the initial equity.", "Equity falls from $120-80=40$ to $110-80=30$ million VND. The decline is $10/40\\cdot100=25$%."],
  }, {
    answer: -25,
    vi: ["Tài sản giá 100 triệu được mua bằng 40 triệu vốn chủ và 60 triệu vay. Giá giảm còn 90 triệu, nợ giữ nguyên. Lợi suất vốn chủ theo % có dấu là bao nhiêu nếu bỏ qua lãi và phí?", "Tính vốn chủ còn lại sau khi trừ nợ.", "Vốn chủ còn 30 triệu. Lợi suất là (30 − 40)/40 = −25%."],
    en: ["An asset costing 100 million uses 40 million equity and 60 million debt. Its price drops to 90 million, with debt unchanged. Ignoring interest and fees, find the signed equity return in percent.", "Subtract debt from the new asset value.", "Equity falls to 30 million. Return is (30 − 40)/40 = −25%."],
  }],
  "Lá chắn thuế": [{
    answer: 3,
    vi: ["Giả sử toàn bộ 15 triệu đồng lãi vay được trừ khi tính thu nhập chịu thuế. Doanh nghiệp có đủ thu nhập chịu thuế và thuế suất là 20%. Lá chắn thuế này tiết kiệm bao nhiêu triệu đồng?", "Nhân phần thu nhập được giảm với thuế suất giả định.", "Thu nhập chịu thuế giảm 15 triệu đồng nên số thuế giảm $15\\cdot0{,}2=3$ triệu đồng."],
    en: ["Assume all 15 million VND in interest is deductible, the firm has enough taxable income and the tax rate is 20%. How much tax does this shield save in million VND?", "Multiply the deduction by the assumed tax rate.", "Taxable income falls by 15 million VND, reducing tax by $15\\cdot0.2=3$ million VND."],
  }, {
    answer: 20,
    vi: ["Một mô hình giả định lãi vay được khấu trừ toàn bộ và đủ thu nhập chịu thuế. Với thuế suất 20%, tiết kiệm thuế 4 triệu ứng với bao nhiêu triệu tiền lãi?", "Chia khoản tiết kiệm cho thuế suất.", "4/0,20 = 20 triệu."],
    en: ["Assume fully deductible interest and sufficient taxable profit. At a 20% tax rate, how many millions of interest save 4 million in tax?", "Divide the saving by the tax rate.", "4/0.20 = 20 million."],
  }],
  "Chi phí vốn bình quân gia quyền": [{
    answer: 10,
    vi: ["Theo giá trị thị trường, nợ chiếm 25% và vốn chủ chiếm 75% tổng vốn. Chi phí nợ là 4% và chi phí vốn chủ là 12% mỗi năm. Bỏ qua thuế, WACC là bao nhiêu phần trăm mỗi năm?", "Nhân chi phí từng nguồn vốn với tỷ trọng tương ứng rồi cộng lại.", "Chi phí vốn bình quân là $0{,}25\\cdot4+0{,}75\\cdot12=1+9=10$% mỗi năm."],
    en: ["By market value, debt accounts for 25% of capital and equity for 75%. Annual debt and equity costs are 4% and 12% respectively. Ignoring taxes, what is annual WACC as a percentage?", "Weight each source's cost by its share of capital, then add.", "The weighted cost is $0.25\\cdot4+0.75\\cdot12=1+9=10$% per year."],
  }, {
    answer: 12,
    vi: ["Nợ và vốn chủ chiếm tỷ trọng bằng nhau. Chi phí nợ sau thuế 6%, WACC 9%. Chi phí vốn chủ bằng bao nhiêu %?", "WACC là trung bình cộng trong trường hợp này.", "(6 + x)/2 = 9 nên x = 12%."],
    en: ["Debt and equity have equal weights. After-tax debt costs 6% and WACC is 9%. Find the equity cost in percent.", "Here WACC is the arithmetic mean.", "(6 + x)/2 = 9 gives x = 12%."],
  }],
  "Thu nhập trên mỗi cổ phiếu": [{
    answer: 3000,
    vi: ["Lợi nhuận năm dành cho cổ đông phổ thông là 2,4 tỷ đồng. Số cổ phiếu phổ thông lưu hành bình quân gia quyền là 800 000. EPS cơ bản là bao nhiêu đồng mỗi cổ phiếu?", "Đổi lợi nhuận ra đồng trước khi chia cho số cổ phiếu bình quân.", "Lợi nhuận là 2 400 000 000 đồng. EPS bằng $2400000000/800000=3000$ đồng mỗi cổ phiếu."],
    en: ["Annual earnings attributable to ordinary shareholders are 2.4 billion VND. Weighted average ordinary shares outstanding are 800,000. What is basic EPS in VND per share?", "Convert earnings to VND before dividing by the average share count.", "Earnings are 2,400,000,000 VND. Basic EPS is $2400000000/800000=3000$ VND per share."],
  }, {
    answer: 6,
    vi: ["EPS cơ bản 3 000 đồng trên 2 triệu cổ phiếu phổ thông bình quân. Lợi nhuận dành cho cổ đông phổ thông bằng bao nhiêu tỷ đồng?", "Nhân EPS với số cổ phiếu bình quân.", "3 000 × 2 000 000 = 6 tỷ đồng."],
    en: ["Basic EPS is 3,000 VND on 2 million weighted average common shares. Find profit attributable to common shareholders in billion VND.", "Multiply EPS by the weighted average shares.", "3,000 × 2,000,000 = 6 billion VND."],
  }],
  "Hệ số giá trên thu nhập": [{
    answer: 12,
    vi: ["Một cổ phiếu có giá 42 000 đồng và EPS trong 12 tháng qua là 3 500 đồng. Hệ số P/E của cổ phiếu bằng bao nhiêu lần?", "So sánh giá một cổ phiếu với thu nhập của chính một cổ phiếu.", "Cả hai số cùng đơn vị đồng mỗi cổ phiếu, nên P/E bằng $42000/3500=12$ lần."],
    en: ["A share trades for 42,000 VND and its EPS over the last 12 months is 3,500 VND. What is its P/E multiple?", "Compare the price per share with earnings per share.", "Both are in VND per share, so the P/E multiple is $42000/3500=12$."],
  }, {
    answer: 36,
    vi: ["P/E của một cổ phiếu là 12 lần khi EPS là 3 nghìn đồng. Giá cổ phiếu bằng bao nhiêu nghìn đồng?", "Đảo công thức P/E = giá chia EPS.", "Giá = 12 × 3 = 36 nghìn đồng."],
    en: ["A stock trades at 12 times earnings with EPS of 3 thousand VND. Find its price in thousands of VND.", "Rearrange price divided by EPS.", "Price = 12 × 3 = 36 thousand VND."],
  }],
  "Biên lợi nhuận gộp": [{
    answer: 35,
    vi: ["Một tiệm bánh có doanh thu thuần 240 triệu đồng, giá vốn hàng bán 156 triệu và tiền thuê 18 triệu. Biên lợi nhuận gộp bằng bao nhiêu phần trăm?", "Tính phần doanh thu còn lại sau giá vốn. Tiền thuê được tính sau lợi nhuận gộp.", "Lợi nhuận gộp là $240-156=84$ triệu đồng. Biên gộp bằng $84/240\\times100=35$%."],
    en: ["A bakery has net sales of 240 million VND, cost of goods sold of 156 million and rent of 18 million. What is its gross margin as a percentage?", "Find what remains after the cost of goods sold. Rent is deducted after gross profit.", "Gross profit is $240-156=84$ million VND. Gross margin is $84/240\\times100=35$%."],
  }, {
    answer: 84,
    vi: ["Doanh thu thuần 120 triệu đồng và biên gộp 30%. Giá vốn hàng bán là bao nhiêu triệu?", "Phần còn lại sau biên gộp là tỷ lệ giá vốn.", "120 × (1 − 0,30) = 84 triệu."],
    en: ["Net sales are 120 million with a 30% gross margin. Find cost of sales in millions.", "Use the share of sales left after gross profit.", "120 × (1 − 0.30) = 84 million."],
  }],
  "Tỷ suất sinh lời trên tài sản": [{
    answer: 8,
    vi: ["Xưởng may lãi ròng 24 triệu đồng trong năm. Tài sản đầu năm là 260 triệu, cuối năm là 340 triệu. Dùng trung bình hai mốc, tính ROA theo phần trăm.", "Tính tài sản bình quân trước khi chia lợi nhuận ròng cho con số đó.", "Tài sản bình quân là $(260+340)/2=300$ triệu đồng. ROA bằng $24/300\\times100=8$%."],
    en: ["A clothing workshop earns 24 million VND in a year. Assets start at 260 million and end at 340 million. Using the mean of those two balances, find ROA as a percentage.", "Average the asset balances before dividing net income by that amount.", "Average assets are $(260+340)/2=300$ million VND. ROA is $24/300\\times100=8$%."],
  }, {
    answer: 18,
    vi: ["Tổng tài sản bình quân 200 tỷ, ROA 9% tính theo lãi ròng. Lãi ròng bằng bao nhiêu tỷ?", "Nhân ROA với tài sản bình quân.", "0,09 × 200 = 18 tỷ."],
    en: ["Average assets are 200 billion and net-income ROA is 9%. Find net income in billions.", "Multiply ROA by average assets.", "0.09 × 200 = 18 billion."],
  }],
  "Tỷ suất sinh lời trên vốn chủ": [{
    answer: 12,
    vi: ["Một công ty lãi ròng 32 tỷ đồng, trong đó 2 tỷ dành cho cổ đông ưu đãi. Vốn chủ phổ thông bình quân là 250 tỷ. ROE của cổ đông phổ thông bằng bao nhiêu phần trăm?", "Tách phần lợi nhuận dành cho cổ đông phổ thông trước khi tính tỷ lệ.", "Lợi nhuận dành cho cổ đông phổ thông là $32-2=30$ tỷ đồng. ROE bằng $30/250\\times100=12$%."],
    en: ["A company earns 32 billion VND in net income, with 2 billion attributable to preferred shareholders. Average common equity is 250 billion. What is the return on common equity as a percentage?", "Identify the earnings attributable to common shareholders first.", "Earnings attributable to common shareholders are $32-2=30$ billion VND. ROE is $30/250\\times100=12$%."],
  }, {
    answer: 150,
    vi: ["Lợi nhuận dành cho cổ đông phổ thông 24 tỷ, ROE phổ thông 16%. Vốn phổ thông bình quân là bao nhiêu tỷ?", "Chia lợi nhuận tương ứng cho ROE.", "24/0,16 = 150 tỷ."],
    en: ["Earnings for common shareholders are 24 billion and common ROE is 16%. Find average common equity in billions.", "Divide the matching earnings by ROE.", "24/0.16 = 150 billion."],
  }],
  "Vòng quay hàng tồn kho": [{
    answer: 8,
    vi: ["Nhà sách có giá vốn hàng bán cả năm 480 triệu đồng. Tồn kho theo giá vốn đầu năm là 50 triệu, cuối năm là 70 triệu. Lấy trung bình hai mốc, tính số vòng quay hàng tồn kho trong năm.", "Lấy giá vốn cả năm chia cho giá trị tồn kho bình quân.", "Tồn kho bình quân là $(50+70)/2=60$ triệu đồng. Hàng tồn kho quay $480/60=8$ vòng trong năm."],
    en: ["A bookstore has annual cost of goods sold of 480 million VND. Inventory at cost starts at 50 million and ends at 70 million. Using the mean of those balances, how many times does inventory turn over this year?", "Divide annual cost of goods sold by average inventory.", "Average inventory is $(50+70)/2=60$ million VND. Inventory turns over $480/60=8$ times during the year."],
  }, {
    answer: 90,
    vi: ["Kho quay 4 vòng mỗi năm. Dùng quy ước 360 ngày một năm, thời gian tồn kho bình quân là bao nhiêu ngày?", "Chia số ngày trong năm cho số vòng quay.", "360/4 = 90 ngày."],
    en: ["Inventory turns four times a year. Using a 360-day year, find average days in inventory.", "Divide days per year by turns.", "360/4 = 90 days."],
  }],
  "Lợi nhuận trước lãi vay, thuế và khấu hao": [{
    answer: 49,
    vi: ["Một hãng phim có EBIT 38 tỷ đồng sau khi trừ 8 tỷ khấu hao thiết bị và 3 tỷ phân bổ tài sản vô hình. EBITDA là bao nhiêu tỷ đồng?", "Xác định hai khoản chi phí cần cộng lại vào EBIT.", "Cộng lại khấu hao và phân bổ đã trừ, ta có EBITDA bằng $38+8+3=49$ tỷ đồng."],
    en: ["A film studio reports EBIT of 38 billion VND after equipment depreciation of 8 billion and amortization of intangibles of 3 billion. What is EBITDA in billions of VND?", "Identify both expenses that must be added back to EBIT.", "Adding depreciation and amortization back gives EBITDA of $38+8+3=49$ billion VND."],
  }, {
    answer: 26,
    vi: ["EBITDA 36 tỷ, khấu hao tài sản hữu hình 7 tỷ và phân bổ tài sản vô hình 3 tỷ. EBIT bằng bao nhiêu tỷ nếu không có điều chỉnh khác?", "Loại hai khoản đã cộng lại khi tính EBITDA.", "36 − 7 − 3 = 26 tỷ."],
    en: ["EBITDA is 36 billion, depreciation 7 billion and amortization 3 billion. With no other adjustments, find EBIT in billions.", "Remove both add-backs.", "36 − 7 − 3 = 26 billion."],
  }],
  "Hệ số thanh toán hiện hành": [{
    answer: 1.8,
    vi: ["Tài sản ngắn hạn của cửa hàng chỉ gồm 25 triệu đồng tiền mặt, 45 triệu hàng tồn kho và 20 triệu phải thu. Nợ ngắn hạn là 50 triệu. Hệ số thanh toán hiện hành là bao nhiêu lần?", "Cộng đủ các tài sản ngắn hạn, kể cả hàng tồn kho.", "Tài sản ngắn hạn là $25+45+20=90$ triệu đồng. Hệ số bằng $90/50=1{,}8$ lần."],
    en: ["A shop's current assets consist of 25 million VND in cash, 45 million in inventory and 20 million in current receivables. Current liabilities are 50 million. What is its current ratio?", "Add all current assets, including inventory.", "Current assets total $25+45+20=90$ million VND. The current ratio is $90/50=1.8$."],
  }, {
    answer: 2.5,
    vi: ["Công ty dùng 20 triệu tiền mặt trả nợ ngắn hạn. Trước đó tài sản ngắn hạn 120 triệu, nợ ngắn hạn 60 triệu. Hệ số thanh toán hiện hành mới là bao nhiêu?", "Cả tử và mẫu đều giảm cùng số tiền.", "(120 − 20)/(60 − 20) = 100/40 = 2,5."],
    en: ["A firm pays 20 million of current liabilities in cash. Current assets were 120 million and current liabilities 60 million. Find the new current ratio.", "Reduce both numerator and denominator.", "(120 − 20)/(60 − 20) = 100/40 = 2.5."],
  }],
  "Hệ số thanh toán nhanh": [{
    answer: 1.2,
    vi: ["Một cửa hàng có 18 triệu đồng tiền mặt, 6 triệu chứng khoán ngắn hạn dễ bán, 24 triệu phải thu ngắn hạn có thể thu hồi và 32 triệu hàng tồn kho. Với 40 triệu nợ ngắn hạn, hệ số thanh toán nhanh bằng bao nhiêu?", "Chọn các tài sản có thể dùng để thanh toán nhanh mà không cần bán hàng tồn kho.", "Tài sản thanh toán nhanh là $18+6+24=48$ triệu đồng. Hệ số bằng $48/40=1{,}2$."],
    en: ["A store has 18 million VND in cash, 6 million in short-term marketable securities, 24 million in collectible current receivables and 32 million in inventory. With 40 million in current liabilities, what is its quick ratio?", "Select assets available for quick payment without selling inventory.", "Quick assets total $18+6+24=48$ million VND. The quick ratio is $48/40=1.2$."],
  }, {
    answer: 15,
    vi: ["Tiền và phải thu đủ điều kiện là 35 triệu, nợ ngắn hạn 50 triệu. Cần bổ sung ít nhất bao nhiêu triệu tiền mặt từ vốn chủ để hệ số nhanh đạt 1 nếu không có tài sản nhanh khác?", "Tài sản nhanh khi đó phải bằng nợ ngắn hạn.", "50 − 35 = 15 triệu."],
    en: ["Eligible cash and receivables total 35 million against current liabilities of 50 million. With no other quick assets, how much new equity cash in millions raises the quick ratio to 1?", "Quick assets must equal current liabilities.", "50 − 35 = 15 million."],
  }],
  "Tỷ lệ nợ vay trên vốn chủ": [{
    answer: 0.8,
    vi: ["Một doanh nghiệp vay ngắn hạn 30 tỷ đồng và vay dài hạn 50 tỷ, đều chịu lãi. Doanh nghiệp còn nợ nhà cung cấp 20 tỷ không chịu lãi. Với vốn chủ sổ sách 100 tỷ, tính D/E chỉ dùng nợ vay chịu lãi.", "Cộng hai khoản vay rồi chia cho vốn chủ sổ sách.", "Nợ vay chịu lãi là $30+50=80$ tỷ đồng. Khoản phải trả nhà cung cấp được loại ra, nên D/E bằng $80/100=0{,}8$."],
    en: ["A firm has 30 billion VND of short-term loans and 50 billion of long-term loans, all interest-bearing. It also owes suppliers 20 billion interest-free. Book equity is 100 billion. Find D/E using interest-bearing debt only.", "Combine the loans and divide by book equity.", "Interest-bearing debt totals $30+50=80$ billion VND. Excluding supplier balances gives D/E of $80/100=0.8$."],
  }, {
    answer: 60,
    vi: ["Tỷ lệ nợ vay trên vốn chủ bằng 0,75. Vốn chủ là 80 tỷ. Nợ vay bằng bao nhiêu tỷ?", "Nhân tỷ lệ với vốn chủ.", "0,75 × 80 = 60 tỷ."],
    en: ["Debt to equity is 0.75 and equity is 80 billion. Find debt in billions.", "Multiply the ratio by equity.", "0.75 × 80 = 60 billion."],
  }],
  "Khả năng trả lãi": [{
    answer: 6,
    vi: ["Năm nay, một xưởng gỗ có EBIT 54 triệu đồng, chi phí lãi vay 9 triệu và tiền gốc đến hạn 15 triệu. EBIT đủ trang trải chi phí lãi vay bao nhiêu lần?", "Ở mẫu số, chỉ tính chi phí lãi vay cùng kỳ.", "Tiền gốc đến hạn không thuộc chi phí lãi. Hệ số trả lãi bằng $54/9=6$ lần."],
    en: ["This year a woodworking shop has EBIT of 54 million VND, interest expense of 9 million and principal due of 15 million. How many times does EBIT cover interest expense?", "Use only interest expense for the same period in the denominator.", "Principal due is excluded from interest expense. Interest coverage is $54/9=6$ times."],
  }, {
    answer: 12,
    vi: ["EBIT 48 tỷ đồng, yêu cầu hệ số trả lãi ít nhất 4 lần. Chi phí lãi vay dương tối đa là bao nhiêu tỷ?", "Chia EBIT cho mức bảo đảm tối thiểu.", "48/I ≥ 4 cho I ≤ 12 tỷ."],
    en: ["EBIT is 48 billion. Interest coverage must be at least 4. What is the largest positive interest expense in billions?", "Divide EBIT by minimum coverage.", "48/I ≥ 4 gives I ≤ 12 billion."],
  }],
  "Chi tiêu vốn": [{
    answer: 85,
    vi: ["Một xưởng trả ngay 72 triệu đồng mua máy mới, 13 triệu nâng cấp máy cũ để tăng công suất và 4 triệu bảo dưỡng định kỳ. CAPEX trong kỳ là bao nhiêu triệu đồng?", "Tách khoản mua hoặc nâng cấp tài sản dài hạn khỏi chi phí bảo dưỡng thường xuyên.", "Mua máy và nâng cấp tăng công suất đều là đầu tư dài hạn. CAPEX bằng $72+13=85$ triệu đồng."],
    en: ["A workshop pays 72 million VND for a new machine, 13 million for a capacity upgrade to an old machine and 4 million for routine maintenance. What is CAPEX in millions of VND?", "Separate purchases and upgrades of long-lived assets from routine maintenance.", "The machine and capacity upgrade are capital investments. CAPEX is $72+13=85$ million VND."],
  }, {
    answer: 45,
    vi: ["Xưởng mua máy 38 triệu, trả 7 triệu lắp đặt được vốn hóa và 3 triệu bảo trì thường xuyên ghi chi phí. CapEx bằng bao nhiêu triệu?", "Chỉ cộng các khoản được vốn hóa.", "38 + 7 = 45 triệu. Bảo trì thường xuyên là chi phí kỳ này."],
    en: ["A workshop pays 38 million for machinery, 7 million for capitalized installation and 3 million for routine maintenance expensed immediately. Find CapEx in millions.", "Sum only capitalized amounts.", "38 + 7 = 45 million. Routine maintenance is expensed."],
  }],
  "Dòng tiền tự do": [{
    answer: -7,
    vi: ["Một xưởng in có dòng tiền thuần từ kinh doanh 46 triệu đồng và chi 53 triệu mua thiết bị dài hạn. Tính dòng tiền tự do theo cách lấy dòng tiền kinh doanh trừ CAPEX, đơn vị triệu đồng.", "So sánh dòng tiền tạo ra với số tiền đầu tư và giữ nguyên dấu của hiệu.", "Dòng tiền tự do bằng $46-53=-7$ triệu đồng vì tiền đầu tư vượt dòng tiền kinh doanh 7 triệu."],
    en: ["A print shop generates 46 million VND in net operating cash flow and spends 53 million on long-lived equipment. Find free cash flow in millions of VND using operating cash flow less CAPEX.", "Compare cash generated with capital spending and keep the sign of the difference.", "Free cash flow is $46-53=-7$ million VND because capital spending exceeds operating cash flow by 7 million."],
  }, {
    answer: 28,
    vi: ["Theo quy ước FCF = dòng tiền kinh doanh − CapEx, nếu doanh nghiệp có dòng tiền kinh doanh 70 tỷ và FCF 42 tỷ thì đã chi đầu tư bao nhiêu tỷ?", "Đưa CapEx sang vế còn lại.", "CapEx = 70 − 42 = 28 tỷ."],
    en: ["Under FCF = operating cash flow minus CapEx, a firm has operating cash flow of 70 billion and FCF of 42 billion. Find CapEx in billions.", "Rearrange for CapEx.", "CapEx = 70 − 42 = 28 billion."],
  }],
  "Vốn hóa thị trường": [{
    answer: 72,
    vi: ["Một công ty chỉ có một loại cổ phiếu, với 3 triệu cổ phiếu đang lưu hành và giá 24.000 đồng mỗi cổ phiếu. Vốn hóa thị trường là bao nhiêu tỷ đồng?", "Nhân giá mỗi cổ phiếu với số cổ phiếu lưu hành rồi đổi từ đồng sang tỷ đồng.", "Vốn hóa bằng $24\\,000\\times3\\,000\\,000=72\\,000\\,000\\,000$ đồng, tức 72 tỷ đồng."],
    en: ["A company has a single share class with 3 million shares outstanding at 24,000 VND each. What is its market capitalization in billions of VND?", "Multiply the share price by shares outstanding, then convert VND to billions.", "Market capitalization is $24\\,000\\times3\\,000\\,000=72\\,000\\,000\\,000$ VND, or 72 billion VND."],
  }, {
    answer: 24,
    vi: ["Doanh nghiệp có một loại cổ phiếu, vốn hóa 120 tỷ đồng và 5 triệu cổ phiếu lưu hành. Giá mỗi cổ phiếu bằng bao nhiêu nghìn đồng?", "Chia vốn hóa cho số cổ phiếu rồi đổi đơn vị.", "120 tỷ chia 5 triệu bằng 24 000 đồng, tức 24 nghìn."],
    en: ["A single-class company has market capitalization of 120 billion VND and 5 million shares outstanding. Find price in thousands of VND.", "Divide market cap by shares and convert units.", "120 billion divided by 5 million is 24,000 VND, or 24 thousand."],
  }],
  "Giá trị doanh nghiệp": [{
    answer: 121,
    vi: ["Một công ty có vốn hóa cổ phần phổ thông 95 tỷ đồng, giá trị thị trường nợ vay 34 tỷ và tiền dư 8 tỷ. Nếu chỉ có ba thành phần này, EV là bao nhiêu tỷ đồng?", "Khoản nợ làm tăng EV, còn tiền dư làm giảm EV.", "Cộng nợ vào vốn hóa rồi trừ tiền dư, ta có EV bằng $95+34-8=121$ tỷ đồng."],
    en: ["A company has a common equity market value of 95 billion VND, debt worth 34 billion at market prices and 8 billion in surplus cash. Using only these components, what is EV in billions of VND?", "Debt increases EV and surplus cash reduces it.", "Add debt to market capitalization and subtract surplus cash to get EV of $95+34-8=121$ billion VND."],
  }, {
    answer: 84,
    vi: ["Theo EV = vốn hóa + nợ vay − tiền mặt, nếu EV là 110 tỷ, nợ vay 35 tỷ và tiền mặt 9 tỷ thì vốn hóa là bao nhiêu tỷ?", "Tách vốn hóa trong công thức.", "110 − 35 + 9 = 84 tỷ."],
    en: ["Use EV = market cap + debt − cash. EV is 110 billion, debt 35 billion and cash 9 billion. Find market cap in billions.", "Isolate market cap.", "110 − 35 + 9 = 84 billion."],
  }],
  "Bội số giá trị doanh nghiệp trên EBITDA": [{
    answer: 7.5,
    vi: ["Một hãng vận tải có EV 135 tỷ đồng và EBITDA 18 tỷ đồng trong 12 tháng gần nhất. EV gấp bao nhiêu lần EBITDA của kỳ này?", "Hai số cùng đơn vị, nên có thể tính trực tiếp tỷ số giữa chúng.", "Chia EV cho EBITDA 12 tháng gần nhất được $135/18=7{,}5$ lần."],
    en: ["A transport company has EV of 135 billion VND and EBITDA of 18 billion VND over the past 12 months. How many times trailing EBITDA is its EV?", "The quantities share a unit, so take their ratio directly.", "Divide EV by trailing 12-month EBITDA to get $135/18=7.5$ times."],
  }, {
    answer: 144,
    vi: ["EV/EBITDA bằng 8 lần và EBITDA là 18 tỷ đồng. EV theo tỷ đồng là bao nhiêu?", "Nhân bội số với EBITDA.", "8 × 18 = 144 tỷ."],
    en: ["EV/EBITDA is 8 and EBITDA is 18 billion. Find EV in billions.", "Multiply EBITDA by the multiple.", "8 × 18 = 144 billion."],
  }],
  "Lãi suất phi rủi ro": [{
    answer: 4,
    vi: ["Trong một mô hình, trả 200 triệu đồng hôm nay để nhận chắc chắn 208 triệu đúng một năm sau, không có khoản thu chi nào khác. Lãi suất phi rủi ro giả định là bao nhiêu phần trăm một năm?", "So sánh phần tăng thêm với khoản trả ban đầu.", "Khoản tăng là $208-200=8$ triệu đồng. Lãi suất giả định bằng $8/200\\times100=4$% một năm."],
    en: ["In a model, paying 200 million VND today guarantees 208 million VND in exactly one year, with no other cash flows. What annual risk-free rate is implied, in percent?", "Compare the gain with the initial outlay.", "The gain is $208-200=8$ million VND. The implied rate is $8/200\\times100=4$% per year."],
  }, {
    answer: 1,
    choices: { vi: ["USD kỳ hạn 1 năm", "VND kỳ hạn 1 năm", "VND kỳ hạn 5 năm"], en: ["One-year USD", "One-year VND", "Five-year VND"] },
    vi: ["Trong mô hình định giá dòng tiền VND sau một năm, giả sử các mốc sau đều phi rủi ro. Mốc nào khớp cả kỳ hạn và đồng tiền?", "Đối chiếu đồng tiền và thời điểm thanh toán.", "Dòng tiền VND một năm cần mốc VND cùng kỳ hạn một năm."],
    en: ["A model values VND due in one year. Assume each candidate rate is risk-free. Which matches currency and maturity?", "Check the currency and payment date.", "The payment calls for a one-year VND rate."],
  }],
  "Phần bù rủi ro": [{
    answer: 6.5,
    vi: ["Một danh mục có lợi suất kỳ vọng 10,5% trong một năm. Lãi suất phi rủi ro cùng kỳ và cùng đồng tiền là 4%. Phần bù rủi ro kỳ vọng bằng bao nhiêu điểm phần trăm?", "Tìm chênh lệch giữa lợi suất kỳ vọng và mức phi rủi ro.", "Phần bù rủi ro là $10{,}5-4=6{,}5$ điểm phần trăm. Đây là chênh lệch kỳ vọng."],
    en: ["A portfolio has an expected one-year return of 10.5%. The risk-free rate for the same year and currency is 4%. What is the expected risk premium in percentage points?", "Find the difference between the expected return and the risk-free rate.", "The expected risk premium is $10.5-4=6.5$ percentage points."],
  }, {
    answer: 9,
    vi: ["Trong một mô hình, lãi suất phi rủi ro là 3% và phần bù rủi ro là 6 điểm phần trăm. Lợi suất yêu cầu bằng bao nhiêu %?", "Cộng phần bù vào mốc phi rủi ro.", "3 + 6 = 9%."],
    en: ["A model uses a 3% risk-free rate and a six-percentage-point premium. Find the required return in percent.", "Add the premium to the base rate.", "3 + 6 = 9%."],
  }],
  "Mức sụt giảm tối đa": [{
    answer: 30,
    vi: ["Giá trị một danh mục lần lượt là 100, 125, 100, 150, 105 và 140 triệu đồng. Tính độ lớn của mức sụt giảm tối đa theo phần trăm.", "Tại mỗi đáy, so với đỉnh cao nhất đã xuất hiện trước đó. So sánh các tỷ lệ giảm.", "Từ 125 xuống 100 là giảm $25/125=20$%. Từ 150 xuống 105 là giảm $45/150=30$%. Mức giảm lớn nhất là 30%."],
    en: ["A portfolio is worth 100, 125, 100, 150, 105 and 140 million VND in sequence. Find the magnitude of the maximum drawdown as a percentage.", "At each low, compare the value with the highest preceding peak. Compare the percentage drops.", "The drop from 125 to 100 is $25/125=20$%. The drop from 150 to 105 is $45/150=30$%. The largest drop is 30%."],
  }, {
    answer: 120,
    vi: ["Một chuỗi giá trị có duy nhất một đỉnh 150 rồi giảm liên tục đến đáy. Nếu mức sụt giảm tối đa là 20%, giá trị đáy bằng bao nhiêu?", "Tính phần còn lại so với đỉnh.", "150 × (1 − 0,20) = 120."],
    en: ["A series peaks at 150 then declines steadily to its trough. With maximum drawdown of 20%, what is the trough value?", "Find the fraction of peak value remaining.", "150 × (1 − 0.20) = 120."],
  }],
  "Mệnh giá trái phiếu": [{
    answer: 24,
    vi: ["Một lô gồm 12 trái phiếu trả gốc một lần, mỗi trái phiếu mệnh giá 2 triệu đồng và giá mua 1,9 triệu. Theo hợp đồng, tổng tiền gốc đến hạn là bao nhiêu triệu đồng?", "Phân biệt số gốc cam kết hoàn trả và số tiền đã bỏ ra khi mua.", "Tiền gốc mỗi trái phiếu bằng mệnh giá 2 triệu đồng. Cả lô có tổng gốc $12\\times2=24$ triệu đồng."],
    en: ["A lot contains 12 bonds with all principal due at maturity. Each has a face value of 2 million VND and a purchase price of 1.9 million. How much principal is due in total, in millions of VND?", "Distinguish the promised repayment from the purchase price.", "Each bond promises its face value of 2 million VND in principal. The lot has $12\\times2=24$ million VND in principal."],
  }, {
    answer: 1000,
    vi: ["Một trái phiếu trả coupon năm 80 nghìn với lãi suất coupon 8%. Tìm mệnh giá theo nghìn đồng.", "Coupon tính trên mệnh giá.", "80/0,08 = 1 000 nghìn đồng."],
    en: ["A bond pays an annual coupon of 80 thousand at an 8% coupon rate. Find face value in thousands.", "The coupon rate applies to face value.", "80/0.08 = 1,000 thousand."],
  }],
  "Ngày đáo hạn": [{
    answer: 53,
    vi: ["Một trái phiếu đáo hạn ngày 30 tháng 6. Đúng ngày đó, tổ chức phát hành phải trả 50 triệu đồng gốc còn lại và 3 triệu tiền lãi cuối kỳ. Tổng số tiền đến hạn ngày 30 tháng 6 là bao nhiêu triệu đồng?", "Xác định các khoản gốc và lãi cùng đến hạn vào ngày đáo hạn.", "Khoản phải trả khi đáo hạn gồm gốc và lãi cuối kỳ, tổng cộng $50+3=53$ triệu đồng."],
    en: ["A bond matures on June 30. On that date the issuer owes 50 million VND in remaining principal and a final interest payment of 3 million. How much is due on June 30 in millions of VND?", "Identify the principal and interest due on the same maturity date.", "The maturity payment includes both principal and final interest, totaling $50+3=53$ million VND."],
  }, {
    answer: 2029,
    vi: ["Một trái phiếu kỳ hạn 4 năm phát hành ngày 1 tháng 7 năm 2025, trả gốc một lần đúng hạn. Năm đáo hạn là năm nào?", "Cộng đủ số năm kể từ ngày phát hành.", "Ngày 1 tháng 7 năm 2025 cộng 4 năm là ngày 1 tháng 7 năm 2029."],
    en: ["A four-year bond issued on July 1, 2025 repays principal at maturity. In what year does it mature?", "Add the full term to the issue date.", "Four years after July 1, 2025 is July 1, 2029."],
  }],
  "Lợi suất hiện hành": [{
    answer: 6,
    vi: ["Một trái phiếu giá 900.000 đồng trả lãi 27.000 đồng mỗi sáu tháng. Lợi suất hiện hành theo năm bằng bao nhiêu phần trăm?", "Tính tổng tiền lãi trong một năm rồi chia cho giá hiện tại.", "Hai kỳ trả tổng cộng $2\\times27\\,000=54\\,000$ đồng. Lợi suất hiện hành bằng $54\\,000/900\\,000\\times100=6$%."],
    en: ["A bond priced at 900,000 VND pays 27,000 VND in interest every six months. What is its annual current yield in percent?", "Add up a year's interest payments, then divide by the current price.", "Two payments total $2\\times27\\,000=54\\,000$ VND. Current yield is $54\\,000/900\\,000\\times100=6$%."],
  }, {
    answer: 800,
    vi: ["Trái phiếu trả coupon năm 64 nghìn đồng. Lợi suất hiện hành 8% ứng với giá thị trường bao nhiêu nghìn đồng?", "Lợi suất hiện hành lấy coupon năm chia giá.", "Giá = 64/0,08 = 800 nghìn."],
    en: ["A bond pays 64 thousand a year. What price in thousands corresponds to an 8% current yield?", "Current yield divides annual coupon by price.", "Price = 64/0.08 = 800 thousand."],
  }],
  "Lợi suất đến đáo hạn": [{
    answer: 8,
    vi: ["Một trái phiếu giá 96 triệu đồng chỉ còn một lần trả sau đúng một năm, gồm gốc 100 triệu và lãi 3,68 triệu. YTM theo năm bằng bao nhiêu phần trăm?", "Quy tổng tiền nhận cuối năm về mức giá hôm nay bằng một lần chiết khấu.", "Giải $96=103{,}68/(1+r)$ được $r=103{,}68/96-1=0{,}08$. YTM là 8% một năm."],
    en: ["A bond costs 96 million VND and has one payment left in exactly one year, comprising 100 million in principal and 3.68 million in interest. What is its annual YTM in percent?", "Discount the entire final payment back one year to the current price.", "Solving $96=103.68/(1+r)$ gives $r=103.68/96-1=0.08$. The annual YTM is 8%."],
  }, {
    answer: 10,
    vi: ["Trái phiếu không coupon giá 100 triệu trả 121 triệu sau hai năm. Lợi suất đến đáo hạn ghép lãi năm bằng bao nhiêu %?", "Giải phương trình tăng trưởng cho hai kỳ.", "100(1 + r)² = 121 nên 1 + r = 1,1 và r = 10%."],
    en: ["A zero-coupon bond costs 100 million and pays 121 million in two years. What is its annually compounded yield to maturity in percent?", "Solve for the two-period growth factor.", "100(1 + r)² = 121 gives 1 + r = 1.1, so r = 10%."],
  }],
  "Chi phí cơ hội": [{
    answer: 42,
    vi: ["Nếu không dùng sân cho hội chợ, chủ sân có thể cho thuê thu 48 triệu đồng và tốn 6 triệu chi phí, hoặc làm bãi xe thu ròng 35 triệu cùng kỳ. Chi phí cơ hội của việc tổ chức hội chợ là bao nhiêu triệu đồng?", "So sánh thu nhập ròng của hai phương án bị bỏ qua.", "Cho thuê thu ròng $48-6=42$ triệu đồng, cao hơn 35 triệu từ bãi xe. Chi phí cơ hội là 42 triệu đồng."],
    en: ["Instead of hosting a fair, a venue could earn 48 million VND in rent with 6 million in expenses, or earn 35 million net from parking over the same period. What is the opportunity cost of hosting the fair in millions of VND?", "Compare the net benefits of the two alternatives forgone.", "Rental income nets $48-6=42$ million VND, more than the 35 million from parking. The opportunity cost is 42 million VND."],
  }, {
    answer: 32,
    vi: ["Một ca máy có thể làm 4 bàn lãi góp 8 triệu mỗi bàn hoặc 5 tủ lãi góp 6 triệu mỗi tủ. Dùng cả ca cho việc khác thì bỏ qua lãi góp tối đa bao nhiêu triệu?", "So sánh tổng lãi góp của hai phương án loại trừ nhau.", "Bàn góp 32 triệu, tủ góp 30 triệu. Chi phí cơ hội là 32 triệu."],
    en: ["One shift makes 4 tables contributing 8 million each or 5 cabinets contributing 6 million each. If used elsewhere, how many millions of contribution are forgone at best?", "Compare the two mutually exclusive totals.", "Tables contribute 32 million and cabinets 30 million. Opportunity cost is 32 million."],
  }],
  "Chi phí chìm": [{
    answer: 15,
    vi: ["Một dự án đã chi 12 triệu đồng khảo sát không hoàn lại. Làm tiếp sẽ thu thêm 44 triệu và chi thêm 29 triệu so với dừng ngay. Bỏ qua giá trị thời gian của tiền, làm tiếp tạo thêm bao nhiêu triệu đồng ròng?", "Chỉ tính các khoản thay đổi khi chọn làm tiếp thay vì dừng.", "Phí khảo sát là chi phí chìm trong cả hai phương án. Phần tăng ròng là $44-29=15$ triệu đồng."],
    en: ["A project has paid a nonrefundable survey fee of 12 million VND. Continuing would bring in 44 million and cost 29 million more than stopping now. Ignoring the time value of money, how many additional net millions of VND would continuing generate?", "Include only amounts that change with the decision.", "The survey fee is sunk under either choice. The incremental net amount is $44-29=15$ million VND."],
  }, {
    answer: 8,
    vi: ["Một dự án đã trả 5 triệu khảo sát và 3 triệu thiết kế, cả hai đều không thể thu hồi. Nếu tiếp tục sẽ tốn thêm 20 triệu. Chi phí chìm hiện là bao nhiêu triệu?", "Chỉ xét các khoản đã mất và không thể thu hồi.", "5 + 3 = 8 triệu. Khoản 20 triệu còn có thể tránh được."],
    en: ["A project has paid 5 million for a survey and 3 million for design, both unrecoverable. Continuing would cost another 20 million. Find sunk cost in millions.", "Include only irreversible past costs.", "5 + 3 = 8 million. The 20 million remains avoidable."],
  }],
  "Tỷ suất hoàn vốn nội bộ": [{
    answer: 10,
    vi: ["Một dự án chi 200 triệu đồng hôm nay và thu duy nhất 242 triệu sau hai năm. Tính IRR theo phần trăm mỗi năm với lãi kép năm.", "Đặt NPV bằng 0 rồi giải phương trình theo $(1+r)^2$ với $r>-1$.", "Từ $200=242/(1+r)^2$ suy ra $1+r=\\sqrt{1{,}21}=1{,}1$. Vậy IRR là 10% mỗi năm."],
    en: ["A project costs 200 million VND today and pays only 242 million in two years. Find the annual IRR in percent with annual compounding.", "Set NPV to zero and solve for $(1+r)^2$ with $r>-1$.", "From $200=242/(1+r)^2$, we obtain $1+r=\\sqrt{1.21}=1.1$. The annual IRR is 10%."],
  }, {
    answer: 110,
    vi: ["Dự án chỉ chi 100 triệu hôm nay và thu một lần sau một năm. Để IRR bằng 10%, khoản thu cần bao nhiêu triệu?", "Đặt NPV bằng 0 tại mức IRR.", "x/1,1 = 100 nên x = 110 triệu."],
    en: ["A project costs 100 million now and pays once in one year. What payment in millions yields a 10% IRR?", "Set NPV to zero at the IRR.", "x/1.1 = 100 gives x = 110 million."],
  }],
  "Alpha (α) · Lợi suất vượt mức sau điều chỉnh rủi ro": [{
    answer: -0.2,
    vi: ["Trong cùng mẫu tháng, lợi suất bình quân vượt mức phi rủi ro của danh mục là 1% và của thị trường là 0,8%. Nếu beta ước tính là 1,5, alpha Jensen mỗi tháng bằng bao nhiêu phần trăm?", "Trừ phần lợi suất vượt mức do beta giải thích khỏi lợi suất vượt mức của danh mục.", "Phần do thị trường giải thích là $1{,}5\\times0{,}8=1{,}2$%. Vậy alpha là $1-1{,}2=-0{,}2$% mỗi tháng."],
    en: ["Over the same months, average returns above the risk-free rate are 1% for a portfolio and 0.8% for the market. With estimated beta of 1.5, what is monthly Jensen's alpha in percent?", "Subtract the excess return explained by beta from the portfolio's excess return.", "The market component is $1.5\\times0.8=1.2$%. Alpha is $1-1.2=-0.2$% per month."],
  }, {
    answer: 1.5,
    vi: ["Trong hồi quy lợi suất vượt mức có hệ số chặn, lợi suất vượt mức trung bình của quỹ và thị trường cùng là 6% mỗi kỳ, β = 0,75. Alpha bằng bao nhiêu điểm phần trăm mỗi kỳ?", "Trừ phần giải thích bởi beta khỏi trung bình của quỹ.", "α = 6 − 0,75 × 6 = 1,5 điểm."],
    en: ["In a regression with an intercept, mean excess returns for fund and market both equal 6% per period and β = 0.75. Find alpha in percentage points per period.", "Remove the beta contribution from the fund mean.", "α = 6 − 0.75 × 6 = 1.5 points."],
  }],
  "Beta (β) · Độ nhạy với thị trường": [{
    answer: 1.25,
    vi: ["Lợi suất vượt mức của thị trường có phương sai 0,002. Hiệp phương sai giữa lợi suất vượt mức của thị trường và danh mục là 0,0025 trên cùng mẫu. Tính beta của danh mục.", "Dùng phương sai của thị trường làm mẫu số.", "Beta bằng hiệp phương sai chia phương sai thị trường, tức $0{,}0025/0{,}002=1{,}25$."],
    en: ["Market excess returns have variance 0.002. The covariance between market and portfolio excess returns is 0.0025 over the same sample. Find portfolio beta.", "Use the market variance in the denominator.", "Beta is covariance divided by market variance, giving $0.0025/0.002=1.25$."],
  }, {
    answer: -3,
    vi: ["Mô hình tuyến tính có beta 1,5. Nếu lợi suất vượt mức thị trường giảm 2 điểm phần trăm, dự báo lợi suất vượt mức của quỹ thay đổi có dấu bao nhiêu điểm khi alpha giữ nguyên?", "Dùng beta như độ dốc của đường hồi quy.", "1,5 × (−2) = −3 điểm phần trăm."],
    en: ["A linear model has beta 1.5. Market excess return falls by two percentage points. With fixed alpha, what is the signed change in predicted fund excess return in points?", "Beta is the regression slope.", "1.5 × (−2) = −3 percentage points."],
  }],
  "R² · Hệ số xác định": [{
    answer: 36,
    vi: ["Hồi quy tuyến tính bình phương tối thiểu có hệ số chặn dùng lợi suất vượt mức của thị trường làm biến giải thích duy nhất. Tương quan với lợi suất vượt mức của danh mục là $-0{,}6$. Mô hình giải thích bao nhiêu phần trăm biến thiên trong mẫu?", "Trong mô hình này, bình phương hệ số tương quan cho $R^2$.", "Ta có $R^2=(-0{,}6)^2=0{,}36$. Mô hình giải thích 36% biến thiên trong mẫu."],
    en: ["An ordinary least squares regression with an intercept uses market excess returns as its only predictor. Their correlation with portfolio excess returns is $-0.6$. What percentage of the sample variation does the model explain?", "In this model, square the correlation to obtain $R^2$.", "We have $R^2=(-0.6)^2=0.36$. The model explains 36% of the sample variation."],
  }, {
    answer: 75,
    vi: ["Hồi quy có hệ số chặn cho tổng bình phương phần dư 20 và tổng bình phương toàn phần 80. Mô hình giải thích bao nhiêu % biến thiên trong mẫu?", "Lấy 1 trừ tỷ lệ chưa giải thích.", "R² = 1 − 20/80 = 0,75, tức 75%."],
    en: ["A regression with intercept has residual sum of squares 20 and total sum of squares 80. What percent of in-sample variation is explained?", "Subtract the unexplained fraction from one.", "R² = 1 − 20/80 = 0.75, or 75%."],
  }],
  "Tỷ trọng danh mục": [{
    answer: 45,
    vi: ["Một danh mục gồm 54 triệu đồng cổ phiếu, 48 triệu trái phiếu và 18 triệu tiền mặt. Cổ phiếu chiếm bao nhiêu phần trăm giá trị danh mục?", "Tính tổng giá trị cả ba phần trước khi tính tỷ trọng cổ phiếu.", "Tổng giá trị là $54+48+18=120$ triệu đồng. Tỷ trọng cổ phiếu là $54/120\\times100=45$%."],
    en: ["A portfolio holds 54 million VND in stocks, 48 million in bonds and 18 million in cash. What percentage of the portfolio is in stocks?", "Add all three components before computing the weight of stocks.", "The portfolio totals $54+48+18=120$ million VND. The stock weight is $54/120\\times100=45$%."],
  }, {
    answer: 30,
    vi: ["Danh mục 100 triệu được bổ sung 20 triệu. Để tiền mặt chiếm 25% tổng mới, cần giữ bao nhiêu triệu tiền mặt?", "Tính tổng sau khi nộp tiền.", "(100 + 20) × 25% = 30 triệu."],
    en: ["A 100 million portfolio receives 20 million. How many millions in cash would be 25% of the new total?", "Update the total first.", "(100 + 20) × 25% = 30 million."],
  }],
  "Tái cân bằng danh mục": [{
    answer: 12,
    vi: ["Một danh mục có 84 triệu đồng cổ phiếu và 36 triệu trái phiếu. Để khôi phục tỷ trọng cổ phiếu 60% mà không đổi tổng vốn, cần chuyển bao nhiêu triệu đồng từ cổ phiếu sang trái phiếu? Bỏ qua phí và thuế.", "Tính giá trị cổ phiếu mục tiêu rồi so với số đang có.", "Tổng vốn là 120 triệu đồng. Mức mục tiêu là $0{,}6\\times120=72$ triệu, nên cần chuyển $84-72=12$ triệu đồng."],
    en: ["A portfolio has 84 million VND in stocks and 36 million in bonds. How many million VND must move from stocks to bonds to restore a 60% stock weight without changing total capital? Ignore fees and taxes.", "Find the target stock value and compare it with current holdings.", "Total capital is 120 million VND. The target is $0.6\\times120=72$ million, so the transfer is $84-72=12$ million VND."],
  }, {
    answer: 20,
    vi: ["Mô hình có 80 triệu cổ phiếu và 60 triệu trái phiếu. Chỉ nộp thêm tiền mua trái phiếu, giá không đổi. Cần nộp bao nhiêu triệu để hai nhóm có tỷ trọng bằng nhau?", "Vốn cổ phiếu giữ nguyên.", "Trái phiếu cần tăng từ 60 lên 80 triệu, tức thêm 20 triệu."],
    en: ["A model holds 80 million in stocks and 60 million in bonds. At unchanged prices, what deposit in millions into bonds alone would equalize weights?", "The stock amount stays fixed.", "Bonds must rise from 60 to 80 million, a deposit of 20 million."],
  }],
  "Chuẩn tham chiếu": [{
    answer: 3,
    vi: ["Trong cùng quý, danh mục giảm 4% còn chuẩn tham chiếu giảm 7%. Cả hai cùng tính cổ tức. Danh mục vượt chuẩn bao nhiêu điểm phần trăm?", "Ghi cả hai lợi suất với dấu âm rồi lấy lợi suất danh mục trừ lợi suất chuẩn.", "Chênh lệch là $-4-(-7)=3$ điểm phần trăm. Danh mục giảm ít hơn chuẩn."],
    en: ["In the same quarter, a portfolio falls 4% and its benchmark falls 7%, both including dividends. By how many percentage points did the portfolio outperform the benchmark?", "Write both returns as negative numbers, then subtract the benchmark return from the portfolio return.", "The difference is $-4-(-7)=3$ percentage points. The portfolio fell less than the benchmark."],
  }, {
    answer: 0,
    choices: { vi: ["Tổng lợi suất VND cùng năm", "Chỉ số giá VND cùng năm", "Tổng lợi suất USD cùng tháng"], en: ["Same-year VND total return", "Same-year VND price return", "Same-month USD total return"] },
    vi: ["Quỹ báo tổng lợi suất năm bằng VND, có tái đầu tư cổ tức. Nếu các chỉ số cùng thị trường, mốc nào so sánh sát nhất?", "Khớp đồng tiền, kỳ và cách tính cổ tức.", "Chỉ số tổng lợi suất VND cùng năm khớp cả ba điều kiện."],
    en: ["A fund reports annual total return in VND with dividends reinvested. Which index for the same market is most comparable?", "Match currency, period and dividend treatment.", "The VND total return index for the same year matches all three."],
  }],
  "Độ biến động": [{
    answer: 4,
    vi: ["Lợi suất hai tháng lần lượt là 6% và $-2$%. Coi hai tháng là toàn bộ tổng thể, hãy tính độ lệch chuẩn của lợi suất tháng theo điểm phần trăm.", "Tìm trung bình, bình phương từng độ lệch, lấy trung bình hai bình phương rồi khai căn.", "Trung bình là 2%, nên hai độ lệch là 4 và $-4$ điểm phần trăm. Độ lệch chuẩn là $\\sqrt{(16+16)/2}=4$ điểm phần trăm."],
    en: ["Two monthly returns are 6% and $-2$%. Treating these two months as the entire population, find the standard deviation of monthly returns in percentage points.", "Find the mean, square each deviation, average those squares and take the square root.", "The mean is 2%, so the deviations are 4 and $-4$ percentage points. The standard deviation is $\\sqrt{(16+16)/2}=4$ percentage points."],
  }, {
    answer: 4,
    vi: ["Phương sai lợi suất tháng viết dưới dạng số thập phân là 0,0016. Độ biến động tháng bằng bao nhiêu %?", "Độ biến động là căn bậc hai của phương sai.", "√0,0016 = 0,04 = 4%."],
    en: ["Monthly returns expressed as decimals have variance 0.0016. Find monthly volatility in percent.", "Take the square root of variance.", "√0.0016 = 0.04 = 4%."],
  }],
  "Tương quan lợi suất": [{
    answer: -1,
    vi: ["Trong ba tháng, lợi suất của A lần lượt là 1%, 3%, 5% và của B là 6%, 2%, $-2$%. Tìm hệ số tương quan Pearson giữa hai chuỗi.", "So sánh độ lệch của từng chuỗi so với trung bình của chính nó.", "Độ lệch của A là $(-2,0,2)$ và của B là $(4,0,-4)$ theo điểm phần trăm. Mỗi độ lệch của B bằng $-2$ lần độ lệch của A, nên $r=-1$."],
    en: ["Over three months A returns 1%, 3%, 5% and B returns 6%, 2%, $-2$%, respectively. Find the Pearson correlation between the series.", "Compare each series' deviations from its own mean.", "The deviations are $(-2,0,2)$ for A and $(4,0,-4)$ for B in percentage points. Each deviation for B is $-2$ times that for A, giving $r=-1$."],
  }, {
    answer: 0.5,
    vi: ["Hai lợi suất cùng kỳ có độ lệch chuẩn 0,10 và 0,06, hiệp phương sai 0,003. Hệ số tương quan bằng bao nhiêu?", "Chia hiệp phương sai cho tích hai độ lệch chuẩn.", "0,003/(0,10 × 0,06) = 0,5."],
    en: ["Two returns have standard deviations 0.10 and 0.06 and covariance 0.003 over matching periods. Find the correlation.", "Divide covariance by the product of standard deviations.", "0.003/(0.10 × 0.06) = 0.5."],
  }],
  "Tỷ suất cổ tức": [{
    answer: 6,
    vi: ["Trong 12 tháng qua, một cổ phiếu trả hai đợt cổ tức tiền mặt 700 đồng và 1.100 đồng. Với giá hiện tại 30.000 đồng, tỷ suất cổ tức bằng bao nhiêu phần trăm?", "Cộng cả hai đợt cổ tức trên mỗi cổ phiếu rồi chia cho giá hiện tại.", "Tổng cổ tức là $700+1\\,100=1\\,800$ đồng. Tỷ suất cổ tức là $1\\,800/30\\,000\\times100=6$%."],
    en: ["Over the past 12 months a stock paid cash dividends of 700 VND and 1,100 VND per share. At a current price of 30,000 VND, what is the dividend yield in percent?", "Combine both payments per share, then divide by the current price.", "Dividends total $700+1\\,100=1\\,800$ VND. Dividend yield is $1\\,800/30\\,000\\times100=6$%."],
  }, {
    answer: 1500,
    vi: ["Cổ phiếu giá 30 000 đồng, tỷ suất cổ tức tiền mặt năm qua là 5%. Mỗi cổ phiếu đã trả bao nhiêu đồng?", "Nhân giá với tỷ suất.", "30 000 × 5% = 1 500 đồng."],
    en: ["A share trades at 30,000 VND with a trailing cash dividend yield of 5%. How many VND were paid per share?", "Multiply price by yield.", "30,000 × 5% = 1,500 VND."],
  }],
  "Tỷ lệ chi trả cổ tức": [{
    answer: 40,
    vi: ["Trong năm, công ty giữ nguyên số cổ phiếu, có EPS 4.000 đồng và trả cổ tức 1.600 đồng mỗi cổ phiếu từ lợi nhuận năm đó. Tỷ lệ chi trả cổ tức bằng bao nhiêu phần trăm?", "So sánh cổ tức mỗi cổ phiếu với thu nhập mỗi cổ phiếu cùng năm.", "Cổ đông được chia $1\\,600$ đồng trên mỗi $4\\,000$ đồng thu nhập. Tỷ lệ chi trả là $1\\,600/4\\,000\\times100=40$%."],
    en: ["A company with a constant share count reports annual EPS of 4,000 VND and distributes 1,600 VND per share from that year's earnings. What is the dividend payout ratio in percent?", "Compare the dividend per share with earnings per share for the same year.", "Shareholders receive $1\\,600$ VND out of each $4\\,000$ VND earned per share. The payout ratio is $1\\,600/4\\,000\\times100=40$%."],
  }, {
    answer: 12,
    vi: ["Công ty phân phối 40% trong 30 tỷ lợi nhuận dành cho cổ đông phổ thông. Tổng cổ tức phổ thông bằng bao nhiêu tỷ?", "Áp dụng tỷ lệ chi trả lên lợi nhuận tương ứng.", "30 × 0,40 = 12 tỷ."],
    en: ["A company distributes 40% of its 30 billion earnings for common shareholders. Find total common dividends in billions.", "Apply the payout ratio to the corresponding earnings.", "30 × 0.40 = 12 billion."],
  }],
  "Giá trị sổ sách mỗi cổ phiếu": [{
    answer: 18000,
    vi: ["Cuối năm, vốn chủ sổ sách thuộc cổ đông phổ thông là 54 tỷ đồng và có 3 triệu cổ phiếu phổ thông lưu hành. Giá trị sổ sách mỗi cổ phiếu là bao nhiêu đồng?", "Đổi vốn chủ sang đồng rồi chia cho số cổ phiếu lưu hành tại cùng thời điểm.", "Ta có $\\mathrm{BVPS}=54\\,000\\,000\\,000/3\\,000\\,000=18\\,000$ đồng mỗi cổ phiếu."],
    en: ["At year-end, common shareholders' book equity is 54 billion VND and 3 million common shares are outstanding. What is book value per share in VND?", "Convert equity to VND and divide by shares outstanding on the same date.", "We have $\\mathrm{BVPS}=54\\,000\\,000\\,000/3\\,000\\,000=18\\,000$ VND per share."],
  }, {
    answer: 45,
    vi: ["Giá trị sổ sách mỗi cổ phiếu phổ thông 15 000 đồng, có 3 triệu cổ phiếu phổ thông lưu hành. Vốn sổ sách phổ thông là bao nhiêu tỷ đồng?", "Nhân số cổ phiếu với giá trị sổ sách mỗi cổ phiếu.", "15 000 × 3 triệu = 45 tỷ đồng."],
    en: ["Book value per common share is 15,000 VND with 3 million common shares outstanding. Find common book equity in billion VND.", "Multiply shares by book value per share.", "15,000 × 3 million = 45 billion VND."],
  }],
  "Hệ số giá trên giá trị sổ sách": [{
    answer: 1.8,
    vi: ["Một cổ phiếu có giá thị trường 32.400 đồng và giá trị sổ sách mỗi cổ phiếu 18.000 đồng. Thị trường định giá cổ phiếu gấp bao nhiêu lần giá trị sổ sách?", "Đặt giá thị trường ở tử số khi tính P/B.", "Hai giá trị cùng đơn vị đồng mỗi cổ phiếu nên P/B bằng $32\\,400/18\\,000=1{,}8$ lần."],
    en: ["A stock trades at 32,400 VND with book value of 18,000 VND per share. How many times book value is its market price?", "Use the market price in the numerator of P/B.", "Both figures are in VND per share, so P/B is $32\\,400/18\\,000=1.8$ times."],
  }, {
    answer: 20,
    vi: ["Cổ phiếu có giá 30 nghìn đồng và P/B bằng 1,5. Giá trị sổ sách mỗi cổ phiếu bằng bao nhiêu nghìn đồng?", "Chia giá cho P/B.", "30/1,5 = 20 nghìn đồng."],
    en: ["A share costs 30 thousand VND and trades at 1.5 times book value. Find book value per share in thousands.", "Divide price by P/B.", "30/1.5 = 20 thousand VND."],
  }],
  "Mô hình chiết khấu cổ tức": [{
    answer: 30000,
    vi: ["Trong mô hình Gordon, cổ tức năm tới là 2.100 đồng mỗi cổ phiếu và tăng đều 3% mỗi năm mãi mãi. Với lợi suất yêu cầu 10% mỗi năm, mô hình cho giá trị bao nhiêu đồng mỗi cổ phiếu hôm nay?", "Kiểm tra lợi suất yêu cầu lớn hơn tốc độ tăng trưởng rồi dùng hiệu hai tỷ lệ dưới dạng thập phân.", "Ta có $0{,}10>0{,}03$. Chia cổ tức năm tới cho chênh lệch này được $2\\,100/(0{,}10-0{,}03)=30\\,000$ đồng mỗi cổ phiếu."],
    en: ["In the Gordon model, next year's dividend is 2,100 VND per share and dividends grow at 3% annually forever. With a required annual return of 10%, what is the modeled value per share today in VND?", "Check that the required return exceeds the growth rate and use their difference in decimal form.", "We have $0.10>0.03$. Dividing next year's dividend by this spread gives $2\\,100/(0.10-0.03)=30\\,000$ VND per share."],
  }, {
    answer: 10,
    vi: ["Trong mô hình Gordon, giá 40 000 đồng, cổ tức năm tới 2 400 đồng và tốc độ tăng cổ tức dài hạn 4%. Tìm tỷ suất sinh lời yêu cầu theo %.", "Đưa r về một vế trong P = D₁/(r − g).", "r = 2 400/40 000 + 0,04 = 10%."],
    en: ["In the Gordon model, price is 40,000 VND, next year’s dividend is 2,400 VND and perpetual growth is 4%. Find the required return in percent.", "Solve P = D₁/(r − g) for r.", "r = 2,400/40,000 + 0.04 = 10%."],
  }],
};

export default bank;
