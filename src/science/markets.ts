import type { ScienceLayer } from "./lessons.ts";

type Pair = [string, string];
type Topic = { title: Pair; theory: Pair; example: Pair; drill: ScienceLayer["drill"] };
export const markets: Record<"basic" | "exam" | "adv", Topic[]> = {
  basic: [
    {
      title: ["Giá mua, giá bán và pip","Bid, ask and pip"],
      theory: ["Bid là giá mua tốt nhất đang chờ, ask là giá bán tốt nhất. Người mua ngay thường trả ask, người bán ngay nhận bid nếu đủ khối lượng. Spread = ask − bid. Pip là đơn vị quy ước của cặp tiền, thường 0,0001 với EUR/USD và 0,01 với USD/JPY. Bước báo giá nhỏ nhất có thể chỉ bằng 1/10 pip.","Bid is the best resting buy price and ask the best resting sell price. With sufficient depth, immediate buyers pay the ask and sellers receive the bid. Spread = ask − bid. A conventional pip is 0.0001 for EUR/USD and 0.01 for USD/JPY. The smallest quote increment may be a tenth of a pip."],
      example: ["EUR/USD báo 1,1000 / 1,1002. Mua rồi bán ngay 10.000 EUR khi giá đứng yên mất 2 pip, tức 2 USD trước phí. Giá trị một pip = số đơn vị tiền cơ sở × kích thước pip, tính bằng tiền định giá. Nếu tài khoản dùng đồng khác, cần quy đổi.","EUR/USD quotes 1.1000 / 1.1002. An immediate round trip of 10,000 EUR at unchanged quotes costs 2 pips or USD 2 before fees. Pip value equals base units times pip size, in quote currency. Convert if the account currency differs."],
      drill: {
        q: "Mua 20.000 USD ở 150,12 JPY/USD, bán ở 150,05. Một pip là 0,01. Tính biến động và lãi lỗ trước phí.",
        qEn: "Buy USD 20,000 at 150.12 JPY/USD and sell at 150.05. One pip is 0.01. Find the move and gross result.",
        steps: ["Lấy giá bán trừ giá mua, giữ nguyên dấu.","−0,07/0,01 = −7 pip. Mỗi pip trị giá 20.000 × 0,01 = 200 JPY."],
        stepsEn: ["Subtract entry from exit and keep the sign.","−0.07/0.01 = −7 pips. Each pip is worth 20,000 × 0.01 = JPY 200."],
        answer: "Giảm 7 pip, lỗ 1.400 JPY.",
        answerEn: "Down 7 pips, loss of JPY 1,400.",
      },
    },
    {
      title: ["Market và limit","Market and limit"],
      theory: ["Lệnh thị trường (market) ưu tiên khớp ngay khi có thanh khoản, giá có thể thay đổi. Lệnh giới hạn (limit) mua đặt giá trần, bán đặt giá sàn cho chính lệnh đó. Có thể khớp một phần hoặc không khớp. Tick là bước giá tối thiểu theo quy định của sản phẩm tại mức giá đang xét.","A market order seeks immediate execution when liquidity exists, with uncertain price. A buy limit sets a maximum price and a sell limit sets a minimum. Partial fills or no fills are possible. A tick is the minimum permitted price increment for the product at that price."],
      example: ["Sổ lệnh có 2 đơn vị bán ở 100 và 3 ở 101. Mua market 5 đơn vị có giá bình quân (2×100 + 3×101)/5 = 100,6. Mua limit 100 chỉ khớp 2 ngay. Giả sử sổ đứng yên, không có lệnh cạnh tranh.","Two units are offered at 100 and three at 101. Buying five at market averages (2×100 + 3×101)/5 = 100.6. A limit of 100 fills only two immediately. Assume a static book and no competition."],
      drill: {
        q: "Có 4 đơn vị bán ở 50 và 6 ở 50,5. So sánh mua 8 market với mua 8 limit 50 nếu sổ đứng yên.",
        qEn: "Four units are offered at 50 and six at 50.5. Compare buying eight at market with a limit of 50 in a static book.",
        steps: ["Ghép từ mức bán thấp nhất. Chỉ tính phần khớp ngay.","Market dùng 4 đơn vị mỗi mức, tổng tiền 402. Limit loại mức 50,5."],
        stepsEn: ["Start at the lowest ask. Count immediate fills only.","Market takes four at each level for 402 total. The limit excludes 50.5."],
        answer: "Market bình quân 50,25. Limit khớp 4 ở 50, còn 4 chưa khớp.",
        answerEn: "Market averages 50.25. Limit fills four at 50, leaving four unfilled.",
      },
    },
    {
      title: ["Stop và khoảng trống giá","Stops and price gaps"],
      theory: ["Trong mô hình này, stop bán kích hoạt khi giá giao dịch ≤ ngưỡng, stop mua khi ≥ ngưỡng. Stop-market chuyển thành lệnh thị trường. Stop-limit chuyển thành lệnh giới hạn. Sàn và nhà môi giới có thể dùng giá kích hoạt khác nhau.","Here a sell stop triggers on a trade at or below its threshold, a buy stop at or above. A stop-market becomes a market order. A stop-limit becomes a limit order. Trigger conventions vary by venue and broker."],
      example: ["Giá nhảy từ 100 xuống 94 qua stop bán 98. Nếu chỉ có người mua ở 94, stop-market có thể bán ở 94. Stop-limit với giới hạn 97 chưa bán được và vị thế vẫn chịu rủi ro.","Price jumps from 100 to 94 through a sell stop at 98. With bids only at 94, a stop-market may sell at 94. A stop-limit with limit 97 cannot fill yet and exposure remains."],
      drill: {
        q: "Mua 30 cổ phiếu giá 80, stop bán 78, thực khớp 75. Lỗ vượt kế hoạch bao nhiêu trước phí?",
        qEn: "Buy 30 shares at 80 with sell stop 78, filled at 75. How much extra loss occurs before fees?",
        steps: ["So sánh hai giá thoát trên cùng số lượng.","Dự tính mất 30×2 = 60. Thực tế mất 30×5 = 150."],
        stepsEn: ["Compare the two exits on the same quantity.","Planned loss is 30×2 = 60. Actual loss is 30×5 = 150."],
        answer: "Lỗ thêm 90 đơn vị tiền.",
        answerEn: "Extra loss of 90 monetary units.",
      },
    },
  ],
  exam: [
    {
      title: ["Hợp đồng tương lai và ký quỹ","Futures and margin"],
      theory: ["Futures ràng buộc hai bên theo hợp đồng chuẩn hóa. Nếu giữ tới hạn, xem quy định giao nhận hoặc thanh toán tiền. Với hợp đồng tuyến tính, giá trị danh nghĩa = giá × hệ số nhân × số hợp đồng. Lãi lỗ vị thế mua bằng biến động giá nhân hệ số và số hợp đồng, vị thế bán đảo dấu. Lãi lỗ được quyết toán hằng ngày. Ký quỹ ban đầu là tài sản bảo đảm. Dưới mức duy trì có thể phải nộp thêm hoặc bị đóng vị thế. Lỗ có thể vượt tiền ký quỹ.","Futures bind both parties under standardized terms. Check delivery or cash settlement if held to expiry. For linear contracts, notional equals price times multiplier times contract count. Long profit equals the price change times multiplier and count, shorts reverse the sign. Gains and losses settle daily. Initial margin is collateral. Falling below maintenance can trigger a call or liquidation. Losses can exceed margin."],
      example: ["Bán 2 hợp đồng giá 800, hệ số 20 USD/điểm, tick 0,25 điểm. Mỗi tick trị giá 5 USD mỗi hợp đồng. Mua lại ở 799 được 2×4×5 = 40 USD trước phí. Bán futures có thể phòng hộ hàng tồn kho, nhưng chênh lệch giữa giá giao ngay và giá futures có thể thay đổi.","Short two contracts at 800 with USD 20 per point and a 0.25 tick. One tick is USD 5 per contract. Covering at 799 earns 2×4×5 = USD 40 before fees. Short futures can hedge inventory, but the spot minus futures basis can change."],
      drill: {
        q: "Mua 3 hợp đồng ở 120, giá quyết toán 118,5, hệ số 50 USD/điểm. Tài khoản 1.000 USD, mức duy trì tổng 800 USD. Bỏ qua phí. Có xuống dưới ngưỡng không?",
        qEn: "Buy three at 120, settlement 118.5, USD 50 per point. Equity starts at USD 1,000 with total maintenance USD 800. Ignore fees. Is equity below maintenance?",
        steps: ["Tính lãi lỗ trước khi so với ngưỡng.","3×50×(118,5−120) = −225 USD. Số dư 1.000−225 = 775 USD."],
        stepsEn: ["Calculate profit or loss before comparing with maintenance.","3×50×(118.5−120) = −225 USD. Equity is 1,000−225 = USD 775."],
        answer: "Thấp hơn 25 USD. Số phải nộp còn tùy quy định.",
        answerEn: "USD 25 below maintenance. The actual call depends on the rules.",
      },
    },
    {
      title: ["Quyền chọn mua và bán","Call and put options"],
      theory: ["Người mua call có quyền mua, người mua put có quyền bán theo giá thực hiện K. Bên bán nhận phí và có nghĩa vụ khi được chỉ định. Với giá tài sản S lúc đáo hạn và phí p mỗi đơn vị, lãi ròng trước chi phí khác của người mua là max(S−K, 0)−p cho call và max(K−S, 0)−p cho put. Nhân với quy mô hợp đồng. Trước hạn, giá còn chịu ảnh hưởng của thời gian và biến động kỳ vọng.","A call buyer may buy and a put buyer may sell at strike K. Writers receive premium and must perform if assigned. At expiry with underlying price S and premium p per unit, buyer profit before other costs is max(S−K, 0)−p for calls and max(K−S, 0)−p for puts. Scale by contract size. Before expiry, time and expected volatility also affect prices."],
      example: ["Call K = 100, p = 6, S = 104 có giá trị nội tại 4 nhưng vẫn lỗ 2 mỗi đơn vị. Hòa vốn ở 106. Người mua có thể mất toàn bộ phí. Bán call cổ phiếu không có tài sản bảo đảm tương ứng có thể lỗ không giới hạn khi giá tăng.","A call with K = 100, p = 6, S = 104 has intrinsic value 4 but loses 2 per unit. Break-even is 106. Buyers can lose the full premium. An uncovered stock call writer faces potentially unlimited loss as the price rises."],
      drill: {
        q: "Mua một put K = 50, phí 3, quy mô 100 đơn vị. Khi đáo hạn S = 42. Tính lãi và giá hòa vốn, bỏ qua phí khác.",
        qEn: "Buy one put with K = 50, premium 3 and size 100. At expiry S = 42. Find profit and break-even ignoring other costs.",
        steps: ["Trừ phí một lần trên mỗi đơn vị.","Giá trị nội tại 50−42 = 8. Lãi mỗi đơn vị 8−3 = 5. Hòa vốn khi 50−S = 3."],
        stepsEn: ["Subtract premium once per unit.","Intrinsic value is 50−42 = 8. Profit per unit is 8−3 = 5. Break-even requires 50−S = 3."],
        answer: "Lãi 500 đơn vị tiền, hòa vốn ở 47.",
        answerEn: "Profit of 500 monetary units, break-even at 47.",
      },
    },
    {
      title: ["Quản trị rủi ro vị thế","Position risk management"],
      theory: ["Đặt ngân sách lỗ giả định B. Với d tick đến stop, v tiền mỗi tick và c chi phí hai chiều mỗi hợp đồng, lỗ dự tính mỗi hợp đồng L = d×v+c. Nếu L > 0, số hợp đồng theo ngân sách là phần nguyên dưới của B/L. Kiểm tra riêng ký quỹ, thanh khoản, đòn bẩy và rủi ro các vị thế cùng chiều. Stop không chặn được mọi mức lỗ.","Set a hypothetical loss budget B. With d ticks to stop, tick value v and round-trip costs c per contract, planned loss per contract is L = d×v+c. For L > 0, budget count is floor(B/L). Check margin, liquidity, leverage and correlated positions separately. Stops cannot cap every loss."],
      example: ["B = 200 USD, d = 8, v = 5 USD, c = 4 USD. Bốn hợp đồng dự tính mất 176 USD. Nếu mỗi hợp đồng trượt thêm 3 tick, lỗ thành 236 USD, vượt ngân sách.","B = USD 200, d = 8, v = USD 5, c = USD 4. Four contracts risk USD 176 as planned. Three extra ticks of slippage per contract raise loss to USD 236, above budget."],
      drill: {
        q: "Vốn 12.000 USD, ngân sách giả định 0,5%, stop 6 tick, mỗi tick 10 USD, phí hai chiều 2 USD mỗi hợp đồng. Có đủ cho một hợp đồng không?",
        qEn: "Equity USD 12,000, illustrative budget 0.5%, stop six ticks, USD 10 per tick, round-trip fees USD 2 per contract. Does one contract fit?",
        steps: ["Đổi phần trăm sang số tiền. Không làm tròn số hợp đồng lên.","B = 12.000×0,005 = 60 USD. Một hợp đồng cần 6×10+2 = 62 USD."],
        stepsEn: ["Convert the percentage to cash. Never round the count up.","B = 12,000×0.005 = USD 60. One contract needs 6×10+2 = USD 62."],
        answer: "0 hợp đồng theo ngân sách này.",
        answerEn: "Zero contracts fit this budget.",
      },
    },
  ],
  adv: [
    {
      title: ["Kỳ vọng và kiểm định ngoài mẫu","Expectancy and out-of-sample testing"],
      theory: ["Với hai kết quả thắng hoặc thua, xác suất thắng p, mức thắng trung bình W và độ lớn lỗ trung bình L trước phí, kỳ vọng ròng mỗi lần là pW−(1−p)L−c với c là chi phí bình quân. Khi kiểm định trên dữ liệu lịch sử, chia theo thời gian, chỉ dùng thông tin đã công bố, giữ cả tài sản bị hủy niêm yết. Chốt quy tắc trước khi thử trên đoạn dữ liệu mới và tính cả chênh lệch giá, phí, trượt giá.","For wins and losses with win probability p, average gross win W and average loss magnitude L, net expectancy per trial is pW−(1−p)L−c with mean cost c. Split historical data chronologically, use only information then available and retain delisted assets. Freeze rules before testing on unseen data and include spreads, fees and slippage."],
      example: ["Thắng 60% với W = 2, L = 3, c = 0,1 cho kỳ vọng 1,2−1,2−0,1 = −0,1. Tỉ lệ thắng cao vẫn có thể đi kèm lỗ. Kết quả quá khứ không bảo đảm tương lai.","Winning 60% with W = 2, L = 3, c = 0.1 gives 1.2−1.2−0.1 = −0.1. A high win rate can coexist with losses. Past results do not guarantee future performance."],
      drill: {
        q: "Mẫu kiểm tra có 40 lần lãi 5 và 60 lần lỗ 2 trước phí, chi phí 0,5 mỗi lần. Tính lãi ròng bình quân.",
        qEn: "A test sample has 40 wins of 5 and 60 losses of 2 before costs of 0.5 per trial. Find mean net profit.",
        steps: ["Chia tổng lãi ròng cho toàn bộ số lần.","Tổng ròng = 40×5−60×2−100×0,5 = 30. Chia cho 100."],
        stepsEn: ["Divide total net profit by all trials.","Net total = 40×5−60×2−100×0.5 = 30. Divide by 100."],
        answer: "Bình quân mẫu 0,3 đơn vị tiền mỗi lần.",
        answerEn: "Sample mean of 0.3 monetary units per trial.",
      },
    },
    {
      title: ["Sharpe và sụt giảm tối đa","Sharpe and maximum drawdown"],
      theory: ["Với lợi suất vượt lãi phi rủi ro cùng kỳ, Sharpe mẫu bằng trung bình chia độ lệch chuẩn mẫu, cần ít nhất hai kỳ và mẫu số dương. Không tự động quy đổi năm khi lợi suất có tự tương quan. Với chuỗi giá trị dương đã điều chỉnh dòng vốn, mức sụt giảm tại mỗi thời điểm bằng 1 trừ giá trị hiện tại chia đỉnh từ đầu tới thời điểm đó. Lấy mức lớn nhất để có maximum drawdown.","For same-period returns in excess of the risk-free rate, sample Sharpe equals the mean divided by sample standard deviation, requiring at least two periods and positive deviation. Avoid automatic annualization with serial correlation. On a positive flow-adjusted wealth series, drawdown is one minus current wealth divided by the running peak. Take the largest drawdown."],
      example: ["Lợi suất vượt trội tháng 0%, 1%, 2% có trung bình 1%, độ lệch chuẩn mẫu 1%, Sharpe tháng bằng 1. Chuỗi 100 → 125 → 100 mất 20% từ đỉnh và cần tăng 25% để trở lại 125.","Monthly excess returns of 0%, 1%, 2% have mean 1%, sample deviation 1% and monthly Sharpe 1. A path of 100 → 125 → 100 loses 20% from peak and needs 25% to recover."],
      drill: {
        q: "Giá trị một chứng chỉ không chia cổ tức lần lượt 100, 120, 90, 135, 108. Tính sụt giảm tối đa.",
        qEn: "A non-distributing fund unit follows 100, 120, 90, 135, 108. Find maximum drawdown.",
        steps: ["Chỉ dùng đỉnh đã xuất hiện trước hoặc tại mỗi mốc.","Hai lần giảm là 1−90/120 = 25% và 1−108/135 = 20%. Không ghép đáy 90 với đỉnh 135 đến sau."],
        stepsEn: ["Use only peaks known at each observation.","Declines are 1−90/120 = 25% and 1−108/135 = 20%. The later peak of 135 cannot precede 90."],
        answer: "Sụt giảm tối đa 25%.",
        answerEn: "Maximum drawdown of 25%.",
      },
    },
    {
      title: ["Quản lý quỹ và tái cân bằng","Fund management and rebalancing"],
      theory: ["NAV mỗi chứng chỉ = (tài sản − nợ phải trả)/số chứng chỉ lưu hành dương. Phí đã ghi nhận trong nợ không trừ lần nữa. Đánh giá theo chỉ số tham chiếu cùng kỳ, cùng tiền tệ và cùng cách tính cổ tức. Tách dòng nộp rút bằng cách chia kỳ tại mỗi dòng tiền rồi nhân các hệ số tăng trưởng từng kỳ. Theo dõi giới hạn tập trung và dự trữ thanh khoản để đáp ứng mua lại.","NAV per unit equals assets less liabilities divided by positive units outstanding. Do not deduct accrued fees already included in liabilities twice. Match benchmark period, currency and dividend treatment. Split at external cash flows and compound subperiod growth factors. Monitor concentration limits and liquidity for redemptions."],
      example: ["Quỹ có tài sản 105 triệu, nợ 5 triệu và 10.000 chứng chỉ, NAV mỗi chứng chỉ là 10.000 đồng. Hai kỳ lãi 10% rồi lỗ 10% cho lợi suất theo thời gian 1,1×0,9−1 = −1%, dù có nộp tiền giữa kỳ.","Assets of VND 105 million, liabilities of 5 million and 10,000 units imply VND 10,000 per unit. A 10% gain followed by a 10% loss gives a time-weighted return of 1.1×0.9−1 = −1% even with a contribution between periods."],
      drill: {
        q: "Quỹ có 72 triệu cổ phiếu và 48 triệu trái phiếu. Nhận thêm 30 triệu tiền mặt. Mục tiêu giả định 55% cổ phiếu, 45% trái phiếu. Phân bổ tiền mới thế nào nếu giá đứng yên và không có phí?",
        qEn: "A fund holds 72 million in stocks and 48 million in bonds. It receives 30 million cash. With hypothetical targets of 55% stocks and 45% bonds, how is new cash allocated at unchanged prices without fees?",
        steps: ["Tính mục tiêu trên tổng tài sản sau khi nhận tiền.","Tổng 150 triệu. Mục tiêu lần lượt 82,5 và 67,5 triệu. Trừ số đang có, kiểm tra tổng mua bằng 30 triệu."],
        stepsEn: ["Apply target weights to assets after the inflow.","Total is 150 million. Targets are 82.5 and 67.5 million. Subtract holdings and check purchases sum to 30 million."],
        answer: "Thêm 10,5 triệu cổ phiếu và 19,5 triệu trái phiếu.",
        answerEn: "Add 10.5 million in stocks and 19.5 million in bonds.",
      },
    },
  ],
};
