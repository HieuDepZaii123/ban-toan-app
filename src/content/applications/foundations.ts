import type { Applications } from "./types.ts";

const bank: Applications = {
  "tai-chinh": {
    "Premium và discount": [{
      answer: -10,
      vi: ["Một chứng chỉ có giá 72, giá trị tham chiếu 80. Độ lệch có dấu theo phần trăm là bao nhiêu?", "Chia chênh lệch cho giá tham chiếu.", "(72 − 80)/80 = −0,10. Giá thấp hơn mốc 10%."],
      en: ["A unit trades at 72 against a reference of 80. What is its signed percentage gap?", "Divide the price difference by the reference.", "(72 − 80)/80 = −0.10, a 10% discount."],
    }, {
      answer: 126,
      vi: ["Một trái phiếu có mốc tham chiếu 120 triệu đồng và đang giao dịch cao hơn mốc 5%. Giá giao dịch là bao nhiêu triệu đồng?", "Cộng phần chênh lệch vào mốc.", "120 + 120 × 0,05 = 126 triệu đồng."],
      en: ["A bond trades at a 5% premium to a reference of 120 million VND. Find the price in millions of VND.", "Add the premium to the reference.", "120 + 120 × 0.05 = 126 million VND."],
    }],
    "Chọn đúng mốc": [{
      answer: 1,
      choices: { vi: ["51", "50", "54"], en: ["51", "50", "54"] },
      vi: ["Một chứng chỉ ETF có giá 54, NAV mỗi chứng chỉ 50, giá hôm qua 51. Dùng mốc nào để tính premium so với tài sản ròng?", "Chọn số liệu cùng ngày và cùng đơn vị với giá niêm yết.", "NAV mỗi chứng chỉ là 50. Premium bằng 4/50 = 8%."],
      en: ["An ETF trades at 54 with NAV per share of 50 and yesterday’s price of 51. Which reference measures its premium to net assets?", "Match the date and per-share units.", "NAV per share is 50. The premium is 4/50 = 8%."],
    }, {
      answer: -4,
      vi: ["Quỹ có tài sản ròng 500 triệu đồng và 20 nghìn chứng chỉ. Mỗi chứng chỉ giá 24 nghìn. Tính chênh lệch có dấu so với NAV mỗi chứng chỉ theo %.", "Đổi tổng tài sản ròng thành giá trị của một chứng chỉ.", "NAV là 500/20 = 25 nghìn. Độ lệch là (24 − 25)/25 = −4%."],
      en: ["A fund has net assets of 500 million VND and 20 thousand units at 24 thousand VND each. Find the signed percentage gap to NAV per unit.", "Use net assets per unit as the reference.", "NAV is 500/20 = 25 thousand. The gap is (24 − 25)/25 = −4%."],
    }],
    "Alpha của Jensen (α)": [{
      answer: 3,
      vi: ["Trong cùng một năm, quỹ lãi 12%, lãi suất phi rủi ro là 3%, thị trường lãi 8%, β = 1,2. Tính alpha Jensen theo điểm phần trăm.", "Tính mốc CAPM rồi lấy lợi suất quỹ trừ mốc.", "Mốc bằng 3 + 1,2 × (8 − 3) = 9%. Alpha bằng 12 − 9 = 3 điểm."],
      en: ["A fund earns 12% over a year. The risk-free rate is 3%, the market gains 8% and β = 1.2. Find Jensen’s alpha in percentage points.", "First calculate the CAPM benchmark.", "The benchmark is 3 + 1.2 × (8 − 3) = 9%. Alpha is 12 − 9 = 3 points."],
    }, {
      answer: 10,
      vi: ["Lãi suất phi rủi ro 2%, lợi suất thị trường 10%, β = 0,75. Để có alpha Jensen 2 điểm phần trăm, quỹ phải lãi bao nhiêu % cùng kỳ?", "Cộng alpha vào mốc CAPM.", "Mốc là 2 + 0,75 × 8 = 8%. Lợi suất cần là 8 + 2 = 10%."],
      en: ["With a 2% risk-free rate, 10% market return and β = 0.75, what fund return in percent yields Jensen’s alpha of 2 percentage points?", "Add alpha to the CAPM benchmark.", "The benchmark is 2 + 0.75 × 8 = 8%. The return is 8 + 2 = 10%."],
    }],
    "Lãi mà alpha vẫn âm": [{
      answer: -2,
      vi: ["Danh mục lãi 6% trong khi mốc đã điều chỉnh rủi ro cùng kỳ là 8%. Alpha có dấu bằng bao nhiêu điểm phần trăm?", "Giữ đúng thứ tự khi trừ hai tỷ suất.", "6 − 8 = −2 điểm. Danh mục vẫn có lãi nhưng thấp hơn mốc."],
      en: ["A portfolio gains 6% against an 8% risk-adjusted benchmark for the same period. What is its signed alpha in percentage points?", "Subtract the benchmark from the portfolio return.", "6 − 8 = −2 points. The portfolio gained less than the benchmark."],
    }, {
      answer: 2,
      choices: { vi: ["Cả hai", "Chỉ A", "Chỉ B"], en: ["Both", "A only", "B only"] },
      vi: ["Hai quỹ A và B cùng lãi 9%. Mốc điều chỉnh rủi ro lần lượt là 7% và 11%. Quỹ nào có alpha âm?", "So mỗi quỹ với mốc riêng.", "Alpha của A là 9 − 7 = 2 điểm, của B là 9 − 11 = −2 điểm. Chỉ B có alpha âm."],
      en: ["Funds A and B both gain 9%. Their risk-adjusted benchmarks are 7% and 11% respectively. Which has negative alpha?", "Use each fund’s own benchmark.", "A has 9 − 7 = 2 points and B has 9 − 11 = −2. Only B has negative alpha."],
    }],
    "Vật lý trong biến động giá": [{
      answer: 6,
      vi: ["Trong mô hình Brown, độ lệch chuẩn của lợi suất log một ngày là 2%. Sau 9 ngày, độ lệch chuẩn bằng bao nhiêu phần trăm?", "Nhân với căn bậc hai của số ngày.", "2% × √9 = 6% theo giả thiết của mô hình."],
      en: ["A Brownian model gives daily log returns a standard deviation of 2%. Find the nine-day standard deviation in percent.", "Scale by the square root of elapsed days.", "The model gives 2% × √9 = 6%."],
    }, {
      answer: 4,
      vi: ["Một mô hình giả định độ mạnh tín hiệu ban đầu là 32, cứ 3 ngày giảm còn một nửa. Sau 9 ngày còn bao nhiêu?", "Đếm số chu kỳ bán rã.", "9/3 = 3 chu kỳ. Tín hiệu còn 32/2³ = 4."],
      en: ["A model starts with a signal strength of 32 that halves every 3 days. What remains after 9 days?", "Count the half-lives.", "9/3 = 3 half-lives leave 32/2³ = 4."],
    }],
  },
  "ke-toan": {
    "Tài sản = Nợ phải trả + Vốn chủ sở hữu": [{
      answer: 85,
      vi: ["Một tiệm có tài sản 140 triệu và nợ phải trả 55 triệu đồng. Vốn chủ bằng bao nhiêu triệu đồng?", "Tách vốn chủ trong phương trình kế toán.", "Vốn chủ bằng 140 − 55 = 85 triệu đồng."],
      en: ["A shop has assets of 140 million VND and liabilities of 55 million. Find equity in millions of VND.", "Isolate equity in the accounting equation.", "Equity is 140 − 55 = 85 million VND."],
    }, {
      answer: 180,
      vi: ["Xưởng có vốn chủ 110 triệu và nợ 40 triệu. Xưởng mua chịu thêm máy giá 30 triệu. Tổng tài sản mới là bao nhiêu triệu đồng?", "Mua chịu làm tăng cả tài sản lẫn nợ.", "Tài sản trước mua là 110 + 40 = 150 triệu. Sau mua là 180 triệu."],
      en: ["A firm has equity of 110 million and liabilities of 40 million VND. It buys equipment for 30 million on credit. Find new assets in millions.", "The purchase increases both assets and liabilities.", "Initial assets are 110 + 40 = 150 million. New assets are 180 million."],
    }],
    "Nợ (Debit, Dr) và Có (Credit, Cr)": [{
      answer: 2,
      choices: { vi: ["Nợ tiền mặt, Có hàng tồn kho", "Nợ hàng tồn kho, Có phải trả", "Nợ hàng tồn kho, Có tiền mặt"], en: ["Debit cash, credit inventory", "Debit inventory, credit payables", "Debit inventory, credit cash"] },
      vi: ["Một tiệm mua hàng nhập kho và trả tiền mặt ngay. Ghi sổ thế nào nếu bỏ qua thuế?", "Hàng tồn kho tăng còn tiền mặt giảm. Cả hai là tài sản.", "Tài sản tăng ghi Nợ, giảm ghi Có. Ghi Nợ hàng tồn kho và Có tiền mặt."],
      en: ["A shop pays cash for inventory. Which entry records the purchase, ignoring tax?", "Inventory rises and cash falls. Both are assets.", "Debit the asset that rises and credit the one that falls. Debit inventory and credit cash."],
    }, {
      answer: 0,
      choices: { vi: ["Nợ tiền gửi, Có phải thu", "Nợ phải thu, Có tiền gửi", "Nợ tiền gửi, Có doanh thu"], en: ["Debit bank, credit receivables", "Debit receivables, credit bank", "Debit bank, credit revenue"] },
      vi: ["Khách thanh toán bằng chuyển khoản cho hóa đơn đã ghi nhận doanh thu. Chọn bút toán của bên bán.", "Xem tài sản nào tăng và tài sản nào giảm.", "Tiền gửi tăng ghi Nợ. Phải thu giảm ghi Có. Doanh thu đã ghi nhận lúc bán."],
      en: ["A customer pays an invoice by bank transfer after revenue was recorded. Which entry does the seller make?", "Identify which asset rises and which falls.", "Debit the increase in bank deposits and credit the decrease in receivables. Revenue was recorded at sale."],
    }],
    "Mua chịu rồi trả một phần": [{
      answer: 42,
      vi: ["Cửa hàng chưa nợ nhà cung cấp, mua chịu 60 triệu rồi trả 18 triệu. Khoản phải trả còn bao nhiêu triệu đồng?", "Khoản thanh toán làm giảm nợ.", "Phải trả còn 60 − 18 = 42 triệu đồng."],
      en: ["Starting with no payables, a shop buys 60 million VND on credit and repays 18 million. How many millions remain payable?", "Payment reduces the balance.", "The outstanding balance is 60 − 18 = 42 million VND."],
    }, {
      answer: 28,
      vi: ["Đầu kỳ còn nợ 10 triệu đồng. Trong kỳ chỉ mua chịu thêm rồi trả 18 triệu, cuối kỳ còn nợ 20 triệu. Đã mua chịu thêm bao nhiêu triệu?", "Viết phương trình số dư cuối kỳ.", "10 + x − 18 = 20 nên x = 28 triệu đồng."],
      en: ["Payables start at 10 million and end at 20 million VND after credit purchases and payments of 18 million. How much was bought on credit in millions?", "Write the closing balance equation.", "10 + x − 18 = 20 gives x = 28 million VND."],
    }],
    "Kiểm tra bút toán": [{
      answer: 15,
      vi: ["Bút toán mua máy ghi Nợ thiết bị 40 triệu, Có tiền 25 triệu. Cần ghi Có phải trả bao nhiêu triệu để cân bằng?", "Tổng phát sinh Nợ phải bằng tổng phát sinh Có.", "25 + x = 40 nên x = 15 triệu đồng."],
      en: ["An equipment purchase debits equipment by 40 million and credits cash by 25 million. How many millions must be credited to payables?", "Total debits and credits must agree.", "25 + x = 40 gives x = 15 million."],
    }, {
      answer: 1,
      choices: { vi: ["Lệch số tiền", "Cân nhưng sai tài khoản Có", "Đúng hoàn toàn"], en: ["Amounts differ", "Balanced but wrong credit account", "Fully correct"] },
      vi: ["Thu nợ 8 triệu bằng tiền mặt nhưng sổ ghi Nợ tiền mặt 8 triệu, Có doanh thu 8 triệu. Bút toán có vấn đề gì?", "Đối chiếu cả số tiền và bản chất giao dịch.", "Hai bên bằng nhau nhưng phải ghi Có phải thu vì đây là thu nợ cũ."],
      en: ["Collecting 8 million in cash on an old invoice was recorded as debit cash 8 million, credit revenue 8 million. What went wrong?", "Check the amounts and the transaction type.", "The entry balances, but collection should credit receivables."],
    }],
  },
  "thong-ke": {
    "Điểm chuẩn hóa z-score": [{
      answer: 1.5,
      vi: ["Bài thi có trung bình 68 và độ lệch chuẩn 8. Điểm 80 có z bằng bao nhiêu?", "Lấy điểm trừ trung bình rồi chia độ lệch chuẩn.", "z = (80 − 68)/8 = 1,5."],
      en: ["An exam has mean 68 and standard deviation 8. What is the z-score for 80?", "Center the score and divide by the standard deviation.", "z = (80 − 68)/8 = 1.5."],
    }, {
      answer: 42,
      vi: ["Một lô hàng có khối lượng trung bình 50 g, độ lệch chuẩn 4 g. Gói có z = −2 nặng bao nhiêu gam?", "Từ z suy ra khoảng cách có dấu đến trung bình.", "Khối lượng bằng 50 + (−2) × 4 = 42 g."],
      en: ["A batch has mean mass 50 g and standard deviation 4 g. What mass in grams has z = −2?", "Convert z to a signed distance from the mean.", "Mass is 50 + (−2) × 4 = 42 g."],
    }],
    "Từ lợi suất đến z": [{
      answer: -2,
      vi: ["Lợi suất ngày là −3%, trung bình 1% và độ lệch chuẩn 2%. Tính z của ngày đó.", "Dùng cùng đơn vị phần trăm cho cả ba số.", "z = (−3 − 1)/2 = −2, thấp hơn trung bình hai độ lệch chuẩn."],
      en: ["A daily return is −3%, with a mean of 1% and standard deviation of 2%. Find its z-score.", "Keep all three values in percent.", "z = (−3 − 1)/2 = −2, two standard deviations below the mean."],
    }, {
      answer: 0,
      choices: { vi: ["A", "B", "Bằng nhau"], en: ["A", "B", "Equal"] },
      vi: ["Cổ phiếu A tăng 4%, trung bình 1%, độ lệch chuẩn 1%. B tăng 6%, trung bình 2%, độ lệch chuẩn 4%. Mã nào có z cao hơn?", "Đo mức tăng vượt trung bình bằng số độ lệch chuẩn.", "A có z = (4 − 1)/1 = 3. B có z = (6 − 2)/4 = 1. A cao hơn."],
      en: ["Stock A gains 4% with mean 1% and standard deviation 1%. B gains 6% with mean 2% and standard deviation 4%. Which z-score is higher?", "Scale each excess return by its standard deviation.", "A has z = (4 − 1)/1 = 3. B has z = (6 − 2)/4 = 1. A is higher."],
    }],
    "Mức ý nghĩa alpha (α)": [{
      answer: 5,
      vi: ["Lặp 500 phép kiểm định có xác suất bác bỏ sai 1% mỗi lần khi giả thuyết gốc đúng. Nếu tất cả giả thuyết gốc đều đúng, số lần bác bỏ sai kỳ vọng là bao nhiêu?", "Cộng xác suất sai của các lần kiểm định.", "500 × 0,01 = 5 lần theo kỳ vọng. Số thực tế có thể khác."],
      en: ["For 500 true null hypotheses, each test has a 1% false rejection probability. How many false rejections are expected?", "Sum the false rejection probabilities.", "500 × 0.01 = 5 in expectation. The observed count can vary."],
    }, {
      answer: 1,
      vi: ["Lập kế hoạch cho 200 phép kiểm định cùng mức ý nghĩa. Khi mọi giả thuyết gốc đều đúng, muốn số lần bác bỏ sai kỳ vọng không quá 2. Mức ý nghĩa tối đa theo % để 200α ≤ 2 là bao nhiêu?", "Chia giới hạn kỳ vọng cho số phép kiểm định.", "α ≤ 2/200 = 0,01 nên chọn tối đa 1%."],
      en: ["Plan 200 tests at a common level. With all nulls true, the target is at most two expected false rejections. What maximum level in percent satisfies 200α ≤ 2?", "Divide the bound by the test count.", "α ≤ 2/200 = 0.01, so the maximum is 1%."],
    }],
    "So sánh p với α": [{
      answer: 0,
      choices: { vi: ["Bác bỏ giả thuyết gốc", "Chưa bác bỏ giả thuyết gốc", "Giả thuyết gốc đúng với xác suất 3,2%"], en: ["Reject the null", "Fail to reject the null", "The null is true with probability 3.2%"] },
      vi: ["Một kiểm định có p = 0,032 và mức ý nghĩa đặt trước là 5%. Chọn kết luận phù hợp.", "Đưa p và mức ý nghĩa về cùng dạng thập phân.", "0,032 < 0,05 nên bác bỏ giả thuyết gốc ở mức 5%."],
      en: ["A test gives p = 0.032 with significance level set at 5%. Which decision follows?", "Write the threshold as a decimal.", "Since 0.032 < 0.05, reject the null at the 5% level."],
    }, {
      answer: 2,
      vi: ["Ba kiểm định riêng có p lần lượt là 0,007, 0,020 và 0,004. Áp dụng mức 1% cho từng phép, có bao nhiêu giả thuyết gốc bị bác bỏ?", "So từng p với 0,01.", "Có 0,007 và 0,004 nhỏ hơn 0,01 nên bác bỏ 2 giả thuyết."],
      en: ["Three tests give p-values of 0.007, 0.020 and 0.004. At 1% per test, how many nulls are rejected?", "Compare each p-value to 0.01.", "Only 0.007 and 0.004 fall below 0.01, giving 2 rejections."],
    }],
  },
  "vat-ly": {
    "Đại lượng và phép đo": [{
      answer: 1.25,
      vi: ["Thước chỉ 125 cm khi đo chiều dài bàn. Đổi kết quả sang mét.", "Một mét có 100 cm.", "125/100 = 1,25 m."],
      en: ["A desk measures 125 cm. What is its length in meters?", "One meter has 100 centimeters.", "125/100 = 1.25 m."],
    }, {
      answer: 0.8,
      vi: ["Cân cả hộp và hàng được 4 200 g. Vỏ hộp nặng 3 400 g. Hàng nặng bao nhiêu kg?", "Trừ khối lượng vỏ rồi đổi đơn vị.", "4 200 − 3 400 = 800 g = 0,8 kg."],
      en: ["A loaded case weighs 4,200 g and the empty case weighs 3,400 g. Find the contents’ mass in kg.", "Subtract the case mass before converting.", "4,200 − 3,400 = 800 g = 0.8 kg."],
    }],
    "Chuyển động và hệ quy chiếu": [{
      answer: 12,
      vi: ["Tàu chạy 10 m/s so với sân ga. Một người đi về đầu tàu với vận tốc 2 m/s so với tàu. Vận tốc người đó so với sân ga bằng bao nhiêu m/s?", "Hai vận tốc cùng chiều.", "Vận tốc so với sân ga là 10 + 2 = 12 m/s."],
      en: ["A train moves at 10 m/s relative to the platform. Someone walks forward at 2 m/s relative to the train. Find their speed in m/s relative to the platform.", "Both velocities point the same way.", "The speed is 10 + 2 = 12 m/s."],
    }, {
      answer: 3,
      vi: ["Hai xe đạp chạy thẳng cùng chiều lần lượt 8 m/s và 5 m/s. Người trên xe chậm thấy xe nhanh tiến ra xa với tốc độ bao nhiêu m/s?", "Chọn xe chậm làm hệ quy chiếu.", "Hai xe cùng chiều nên tốc độ tương đối là 8 − 5 = 3 m/s."],
      en: ["Two bikes travel in the same direction at 8 and 5 m/s. How fast in m/s does the faster one move away from the slower rider?", "Use the slower bike as the reference frame.", "Relative speed is 8 − 5 = 3 m/s."],
    }],
    "Lực và sự thay đổi chuyển động": [{
      answer: 3,
      vi: ["Xe đồ chơi khối lượng 2 kg chịu hợp lực 6 N. Gia tốc có độ lớn bao nhiêu m/s²?", "Dùng định luật II Newton.", "a = F/m = 6/2 = 3 m/s²."],
      en: ["A 2 kg toy cart experiences a net force of 6 N. Find the acceleration magnitude in m/s².", "Use Newton’s second law.", "a = F/m = 6/2 = 3 m/s²."],
    }, {
      answer: 12,
      vi: ["Xe 4 kg tăng tốc 2 m/s² trên đường ngang, chịu lực cản 4 N. Lực kéo ngang cùng chiều chuyển động bằng bao nhiêu N?", "Hợp lực bằng lực kéo trừ lực cản.", "F − 4 = 4 × 2 nên F = 12 N."],
      en: ["A 4 kg cart accelerates at 2 m/s² on level ground against 4 N of drag. What forward force in newtons pulls it?", "Net force is pull minus drag.", "F − 4 = 4 × 2 gives F = 12 N."],
    }],
    "Công, năng lượng và công suất": [{
      answer: 20,
      vi: ["Tời kéo thùng đi 4 m trong 6 giây với lực không đổi 30 N cùng hướng chuyển động. Công suất trung bình của lực kéo là bao nhiêu W?", "Tính công rồi chia thời gian.", "Công là 30 × 4 = 120 J. Công suất là 120/6 = 20 W."],
      en: ["A winch pulls a crate 4 m in 6 seconds with a constant 30 N force along the motion. Find average power in watts.", "Divide the work done by elapsed time.", "Work is 30 × 4 = 120 J. Power is 120/6 = 20 W."],
    }, {
      answer: 15,
      vi: ["Động cơ có công suất hữu ích 60 W cần bao nhiêu giây để thực hiện công 900 J?", "Một watt bằng một joule mỗi giây.", "t = A/P = 900/60 = 15 s."],
      en: ["A motor delivers 60 W of useful power. How many seconds does it need to do 900 J of work?", "A watt is a joule per second.", "t = 900/60 = 15 s."],
    }],
    "Nhiệt độ và truyền nhiệt": [{
      answer: 40,
      vi: ["Trộn hai lượng nước bằng nhau ở 60°C và 20°C trong bình cách nhiệt. Bỏ qua nhiệt dung bình, coi nhiệt dung riêng không đổi. Nhiệt độ cân bằng bằng bao nhiêu °C?", "Nhiệt lượng tỏa ra bằng nhiệt lượng thu vào.", "Hai phần nước có cùng nhiệt dung nên nhiệt độ cuối là (60 + 20)/2 = 40°C."],
      en: ["Equal masses of water at 60°C and 20°C mix in an insulated cup. Assume constant specific heat and negligible cup heat capacity. Find the final temperature in °C.", "Heat lost equals heat gained.", "Equal heat capacities give (60 + 20)/2 = 40°C."],
    }, {
      answer: 4200,
      vi: ["Nửa kg nước tăng nhiệt độ thêm 2°C. Với nhiệt dung riêng 4 200 J/(kg·K), nước thu bao nhiêu J?", "Dùng độ tăng nhiệt độ trong công thức tính nhiệt lượng.", "Q = mcΔT = 0,5 × 4 200 × 2 = 4 200 J."],
      en: ["Half a kilogram of water warms by 2°C. Its specific heat is 4,200 J/(kg·K). How much energy is absorbed in joules?", "Use the change in temperature.", "Q = mcΔT = 0.5 × 4,200 × 2 = 4,200 J."],
    }],
    "Entropy và định luật thứ hai": [{
      answer: 2,
      vi: ["Trong một hệ cô lập, vật nóng giảm entropy 3 J/K còn vật lạnh tăng 5 J/K. Entropy toàn hệ thay đổi bao nhiêu J/K?", "Cộng các biến thiên có dấu.", "ΔS = −3 + 5 = 2 J/K, phù hợp với định luật thứ hai."],
      en: ["In an isolated system the hot body loses 3 J/K of entropy and the cold body gains 5 J/K. Find the total entropy change in J/K.", "Add the signed changes.", "ΔS = −3 + 5 = 2 J/K, consistent with the second law."],
    }, {
      answer: 2,
      choices: { vi: ["Quá trình thuận nghịch", "Entropy không đổi", "Mô hình mâu thuẫn định luật thứ hai"], en: ["Reversible process", "Entropy stays constant", "Model violates the second law"] },
      vi: ["Mô hình dự đoán entropy của hệ cô lập tự giảm từ 14 xuống 12 J/K trong một quá trình vĩ mô. Nhận xét nào hợp lý?", "Xét biến thiên entropy của toàn hệ.", "ΔS = 12 − 14 = −2 J/K. Sự giảm này trái với định luật thứ hai cho hệ cô lập."],
      en: ["A model predicts a spontaneous macroscopic drop in an isolated system’s entropy from 14 to 12 J/K. Which assessment fits?", "Check the entropy change for the entire system.", "ΔS = 12 − 14 = −2 J/K. This decrease violates the second law for an isolated system."],
    }],
    "Phân rã alpha và chu kỳ bán rã": [{
      answer: 100,
      vi: ["Mô hình có 800 hạt nhân ban đầu, chu kỳ bán rã 2 giờ. Sau 6 giờ còn trung bình bao nhiêu hạt nhân chưa phân rã?", "Đếm số chu kỳ đã qua.", "Qua 6/2 = 3 chu kỳ, trung bình còn 800/2³ = 100 hạt nhân."],
      en: ["A model starts with 800 nuclei with a two-hour half-life. After six hours how many are expected to remain undecayed?", "Count the elapsed half-lives.", "After 6/2 = 3 half-lives the expected count is 800/2³ = 100."],
    }, {
      answer: 4,
      vi: ["Một mô hình cho thấy sau 12 giờ số hạt chưa phân rã trung bình còn 1/8 ban đầu. Chu kỳ bán rã dài bao nhiêu giờ?", "Viết 1/8 dưới dạng lũy thừa của 1/2.", "1/8 = (1/2)³ nên có 3 chu kỳ, mỗi chu kỳ dài 12/3 = 4 giờ."],
      en: ["After 12 hours the expected number of undecayed nuclei is one eighth of its initial value. Find the half-life in hours.", "Express one eighth as a power of one half.", "1/8 = (1/2)³ gives three half-lives of 12/3 = 4 hours each."],
    }],
    "Chuyển động Brown": [{
      answer: 2,
      choices: { vi: ["Dòng chảy đều", "Lực kéo cố định sang phải", "Va chạm ngẫu nhiên của phân tử"], en: ["Steady flow", "A constant pull to the right", "Random molecular impacts"] },
      vi: ["Dưới kính hiển vi, hạt nhỏ lơ lửng trong nước đứng yên đổi hướng liên tục, không có hướng chung. Cơ chế nào phù hợp nhất?", "Xét tác động của các phân tử nước lên hạt.", "Va chạm phân tử không cân bằng tức thời làm hạt đổi hướng ngẫu nhiên theo chuyển động Brown."],
      en: ["Tiny suspended particles in still water keep changing direction with no common drift. Which mechanism fits best?", "Consider the effect of water molecules on the particles.", "Momentary imbalances in molecular impacts produce random Brownian motion."],
    }, {
      answer: 1,
      choices: { vi: ["Mọi hạt đều đứng yên", "Độ dời trái và phải bù nhau", "Không có va chạm"], en: ["All particles remain still", "Left and right displacements cancel", "There are no collisions"] },
      vi: ["Theo dõi nhiều hạt Brown trong nước tĩnh. Độ dời trung bình theo phương ngang gần 0 nhưng quãng đường đi được của từng hạt khá lớn. Vì sao?", "Độ dời có hướng, quãng đường luôn không âm.", "Chuyển động ngẫu nhiên sang trái và phải có thể bù nhau khi lấy trung bình độ dời."],
      en: ["Brownian particles in still water travel long paths, but their mean horizontal displacement is near zero. Why?", "Displacement has a sign. Distance does not.", "Random left and right displacements can cancel in the average."],
    }],
    "Sóng, ánh sáng và âm thanh": [{
      answer: 2,
      vi: ["Âm có tần số 170 Hz truyền trong không khí với tốc độ 340 m/s. Tính bước sóng theo mét.", "Trong một chu kỳ sóng đi được một bước sóng.", "λ = v/f = 340/170 = 2 m."],
      en: ["A 170 Hz sound travels through air at 340 m/s. Find its wavelength in meters.", "A wave travels one wavelength per period.", "λ = v/f = 340/170 = 2 m."],
    }, {
      answer: 85,
      vi: ["Tiếng vang trở lại sau 0,5 s. Tốc độ âm là 340 m/s. Vách phản xạ cách người phát âm bao nhiêu mét?", "Âm đi đến vách rồi quay lại.", "Quãng đường hai chiều là 170 m nên vách cách 170/2 = 85 m."],
      en: ["An echo returns after 0.5 s at a sound speed of 340 m/s. How far away is the wall in meters?", "Sound travels to the wall and back.", "The round trip covers 170 m, so the wall is 170/2 = 85 m away."],
    }],
    "Giao thoa sóng": [{
      answer: 0,
      choices: { vi: ["Triệt tiêu", "Tăng cường cực đại", "Hai sóng mất kết hợp"], en: ["Cancellation", "Maximum reinforcement", "Loss of coherence"] },
      vi: ["Hai sóng kết hợp cùng biên độ và cùng pha ban đầu, bước sóng 4 cm. Tại điểm có hiệu đường đi 6 cm, hiện tượng gì xảy ra?", "Đổi hiệu đường đi thành số bước sóng.", "6/4 = 1,5 bước sóng. Hai sóng ngược pha nên triệt tiêu nhau."],
      en: ["Two coherent waves of equal amplitude start in phase with wavelength 4 cm. What happens at a path difference of 6 cm?", "Express the difference in wavelengths.", "6/4 = 1.5 wavelengths puts the waves in opposite phase, giving cancellation."],
    }, {
      answer: 3,
      vi: ["Hai nguồn cùng pha truyền sóng bước sóng 3 cm. Một điểm cách hai nguồn 21 cm và 12 cm. Cực đại tại đó có bậc bao nhiêu, tính bậc trung tâm là 0?", "Chia độ lớn hiệu đường đi cho bước sóng.", "Hiệu là 9 cm nên bậc cực đại bằng 9/3 = 3."],
      en: ["Two in-phase sources emit waves of wavelength 3 cm. A point is 21 and 12 cm from them. Find the order of the maximum there, counting the central one as zero.", "Divide the path difference by the wavelength.", "The difference is 9 cm, so the order is 9/3 = 3."],
    }],
    "Quang phổ": [{
      answer: 1,
      choices: { vi: ["Liên tục", "Vạch phát xạ", "Vạch hấp thụ"], en: ["Continuous", "Line emission", "Absorption"] },
      vi: ["Đèn phát ra hai vạch sáng hẹp ở 450 nm và 620 nm trên nền tối. Đây là quang phổ nào?", "Chú ý màu nền và tính rời rạc của các vạch.", "Các vạch sáng riêng biệt trên nền tối là quang phổ vạch phát xạ."],
      en: ["A lamp shows two sharp bright lines at 450 and 620 nm on a dark background. Which spectrum is this?", "Look at the background and spacing of the lines.", "Separate bright lines on a dark background indicate a line emission spectrum."],
    }, {
      answer: 0,
      choices: { vi: ["Hấp thụ chọn lọc", "Phát đều mọi bước sóng", "Chặn toàn bộ ánh sáng"], en: ["Selective absorption", "Uniform emission at all wavelengths", "Blocking all light"] },
      vi: ["Ánh sáng trắng đi qua lớp khí lạnh hơn tạo nền màu liên tục xen các vạch tối. Các vạch này xuất hiện do đâu?", "Xét những bước sóng thiếu đi sau khi ánh sáng qua khí.", "Khí hấp thụ chọn lọc một số bước sóng nên xuất hiện vạch tối."],
      en: ["White light passes through cooler gas. Dark lines appear across a continuous spectrum. What causes them?", "Consider which wavelengths go missing.", "The gas absorbs selected wavelengths, producing dark lines."],
    }],
    "Bức xạ nhiệt": [{
      answer: 16,
      vi: ["Vật đen có diện tích không đổi tăng nhiệt độ từ 300 K lên 600 K. Công suất bức xạ tăng lên bao nhiêu lần?", "Công suất phát tỉ lệ với lũy thừa bậc bốn của nhiệt độ tuyệt đối.", "Tỉ số công suất là (600/300)⁴ = 16."],
      en: ["A blackbody of fixed area warms from 300 K to 600 K. By what factor does emitted power increase?", "Use the fourth power of absolute temperature.", "The power ratio is (600/300)⁴ = 16."],
    }, {
      answer: 2,
      vi: ["Cùng một vật đen, công suất bức xạ tăng từ 50,625 W lên 810 W. Nhiệt độ tuyệt đối tăng lên mấy lần?", "Tỉ số công suất bằng lũy thừa bậc bốn của tỉ số nhiệt độ.", "810/50,625 = 16 = 2⁴ nên nhiệt độ tuyệt đối tăng gấp 2."],
      en: ["The same blackbody increases its emitted power from 50.625 W to 810 W. By what factor does its absolute temperature increase?", "The power ratio is the fourth power of the temperature ratio.", "810/50.625 = 16 = 2⁴, so temperature doubles."],
    }],
    "Bức xạ điện từ và thang sóng": [{
      answer: 3,
      vi: ["Sóng vô tuyến có tần số 100 MHz truyền trong chân không với tốc độ 300 triệu m/s. Bước sóng bằng bao nhiêu mét?", "Đổi MHz sang Hz trước khi chia.", "λ = 300 000 000 / 100 000 000 = 3 m."],
      en: ["A 100 MHz radio wave travels through vacuum at 300 million m/s. Find its wavelength in meters.", "Convert MHz to Hz before dividing.", "λ = 300 000 000 / 100 000 000 = 3 m."],
    }, {
      answer: 2,
      vi: ["Trong chân không, tần số tia tử ngoại bước sóng 300 nm gấp mấy lần tần số ánh sáng bước sóng 600 nm?", "Tốc độ truyền giống nhau nên tần số tỉ lệ nghịch với bước sóng.", "Tỉ số tần số bằng 600/300 = 2."],
      en: ["In vacuum, how many times as high is the frequency of 300 nm ultraviolet as that of 600 nm light?", "At fixed speed, frequency varies inversely with wavelength.", "The frequency ratio is 600/300 = 2."],
    }],
    "Điện và từ": [{
      answer: 0.5,
      vi: ["Trong mô hình mạch điện, điện trở 12 Ω có hiệu điện thế 6 V giữa hai đầu. Cường độ dòng điện bằng bao nhiêu A?", "Dùng định luật Ohm.", "I = U/R = 6/12 = 0,5 A."],
      en: ["In a circuit model, a 12 Ω resistor has 6 V across it. Find the current in amperes.", "Use Ohm’s law.", "I = V/R = 6/12 = 0.5 A."],
    }, {
      answer: 24,
      vi: ["Mô phỏng một điện trở 6 Ω có dòng điện 2 A chạy qua. Công suất tỏa nhiệt bằng bao nhiêu W?", "Thay U = IR vào P = UI.", "P = I²R = 2² × 6 = 24 W."],
      en: ["A simulated 6 Ω resistor carries 2 A. Find its heating power in watts.", "Substitute V = IR into P = VI.", "P = I²R = 2² × 6 = 24 W."],
    }],
    "Dòng điện một chiều và xoay chiều": [{
      answer: 20,
      vi: ["Dòng điện xoay chiều tần số 50 Hz hoàn thành một chu kỳ trong bao nhiêu mili giây?", "Chu kỳ là nghịch đảo của tần số.", "T = 1/50 s = 0,02 s = 20 ms."],
      en: ["How many milliseconds does one cycle of 50 Hz alternating current take?", "Period is the reciprocal of frequency.", "T = 1/50 s = 0.02 s = 20 ms."],
    }, {
      answer: 2,
      choices: { vi: ["Đổi chiều mỗi chu kỳ", "Luôn bằng 0", "Giữ nguyên chiều"], en: ["Reverses each cycle", "Always zero", "Direction stays fixed"] },
      vi: ["Đồ thị cường độ dòng điện dao động từ 1 A đến 3 A và luôn dương. Nhận xét nào đúng về chiều dòng điện?", "Xét dấu của cường độ tại các thời điểm.", "Dòng biến thiên về độ lớn nhưng không đổi dấu, nên giữ nguyên chiều."],
      en: ["A current varies between 1 A and 3 A and remains positive. What happens to its direction?", "Check whether the current changes sign.", "Its magnitude varies, but the sign stays positive, so the direction stays fixed."],
    }],
    "Từ trường": [{
      answer: 0,
      vi: ["Một điện tích chuyển động song song với từ trường đều. Độ lớn lực từ tác dụng lên nó bằng bao nhiêu N?", "Xét góc giữa vận tốc và từ trường trong công thức lực từ.", "Góc bằng 0° nên sin 0° = 0 và lực từ bằng 0 N."],
      en: ["A charge moves parallel to a uniform magnetic field. What is the magnetic force magnitude in newtons?", "Check the angle between velocity and field.", "The angle is 0°. Since sin 0° = 0, the magnetic force is 0 N."],
    }, {
      answer: 4,
      vi: ["Từ trường của dây thẳng dài có độ lớn 12 μT cách dây 2 cm. Giữ nguyên dòng điện. Ở cách dây 6 cm, độ lớn là bao nhiêu μT?", "Độ lớn từ trường tỉ lệ nghịch với khoảng cách đến dây.", "Khoảng cách gấp 3 nên độ lớn còn 12/3 = 4 μT."],
      en: ["A long straight wire produces 12 μT at 2 cm. With unchanged current, what field in μT does it produce at 6 cm?", "Field magnitude varies inversely with distance.", "Tripling the distance gives 12/3 = 4 μT."],
    }],
    "Cảm ứng điện từ và máy biến áp": [{
      answer: 3,
      vi: ["Máy biến áp lý tưởng có 400 vòng sơ cấp và 100 vòng thứ cấp. Điện áp xoay chiều hiệu dụng vào là 12 V. Tính điện áp hiệu dụng ra theo V.", "Tỉ số điện áp bằng tỉ số số vòng dây.", "Điện áp ra bằng 12 × 100/400 = 3 V."],
      en: ["An ideal transformer has 400 primary and 100 secondary turns. With a 12 V RMS input, what is its RMS output in volts?", "Voltage scales with the number of turns.", "Output is 12 × 100/400 = 3 V."],
    }, {
      answer: 600,
      vi: ["Máy biến áp lý tưởng tăng điện áp xoay chiều từ 6 V lên 24 V. Cuộn sơ cấp 150 vòng. Cuộn thứ cấp cần bao nhiêu vòng?", "Nhân số vòng sơ cấp với tỉ số điện áp ra và vào.", "150 × 24/6 = 600 vòng."],
      en: ["An ideal transformer raises AC voltage from 6 V to 24 V. Its primary has 150 turns. How many secondary turns are needed?", "Multiply primary turns by the voltage ratio.", "150 × 24/6 = 600 turns."],
    }],
  },
  "kinh-te": {
    "Độ co giãn của cầu theo giá": [{
      answer: -1.5,
      vi: ["Giá tăng 10%, lượng cầu giảm 15%. Tính độ co giãn có dấu theo tỷ lệ đã cho.","Chia phần trăm thay đổi lượng cho phần trăm thay đổi giá.","−15/10 = −1,5."],
      en: ["Price rises 10% and quantity demanded falls 15%. Find signed elasticity using these changes.","Divide the quantity change in percent by the price change in percent.","−15/10 = −1.5."],
    }, {
      answer: 4,
      vi: ["Giá giảm 8%, độ co giãn theo mức gốc là −0,5. Lượng cầu tăng bao nhiêu phần trăm?","Nhân độ co giãn với mức thay đổi giá có dấu.","(−0,5) × (−8%) = 4%."],
      en: ["Price falls 8%. With base-period elasticity of −0.5, by what percentage does quantity demanded rise?","Multiply elasticity by the signed price change.","(−0.5) × (−8%) = 4%."],
    }],
    "Lợi ích cận biên giảm dần và chi phí chìm": [{
      answer: 6,
      vi: ["Tổng điểm hài lòng sau hai ly là 25, sau ba ly là 31. Ly thứ ba thêm mấy điểm?","So sánh hai mức tổng liên tiếp.","31 − 25 = 6 điểm."],
      en: ["Total satisfaction is 25 points after two drinks and 31 after three. How many points does the third add?","Compare the two successive totals.","31 − 25 = 6 points."],
    }, {
      answer: 70,
      vi: ["Đã trả 200 nghìn không hoàn lại. Làm tiếp tốn 90 nghìn và thu 160 nghìn. Lợi ích ròng của việc làm tiếp là mấy nghìn đồng?","Bỏ qua khoản đã mất ở cả hai lựa chọn.","160 − 90 = 70 nghìn đồng. Khoản 200 là chi phí chìm."],
      en: ["A nonrefundable 200 thousand VND has been paid. Finishing costs 90 thousand and earns 160 thousand. Find the net gain from finishing in thousands of VND.","Ignore the cost shared by both choices.","160 − 90 = 70 thousand VND. The 200 is sunk."],
    }],
    "Ngoại tác và hàng hóa công": [{
      answer: 85,
      vi: ["Làm một sản phẩm tốn 70 nghìn và gây thiệt hại ô nhiễm 15 nghìn cho hàng xóm. Chi phí xã hội là mấy nghìn đồng?","Cộng chi phí của cả hai bên.","70 + 15 = 85 nghìn đồng."],
      en: ["One unit costs 70 thousand VND to make and causes pollution damage of 15 thousand to neighbours. Find social cost in thousands of VND.","Include costs to both parties.","70 + 15 = 85 thousand VND."],
    }, {
      answer: 120,
      vi: ["Ba hộ cùng hưởng một đèn đường, mỗi hộ định giá lợi ích lần lượt 30, 40, 50 nghìn. Tổng lợi ích là mấy nghìn đồng?","Cả ba cùng hưởng ánh sáng.","30 + 40 + 50 = 120 nghìn đồng."],
      en: ["Three households value the same streetlight at 30, 40 and 50 thousand VND. Find total benefit in thousands of VND.","All three enjoy the same light.","30 + 40 + 50 = 120 thousand VND."],
    }],
    "Bất cân xứng thông tin": [{
      answer: 76,
      vi: ["Xe tốt trị giá 100 triệu, xe lỗi 40 triệu. Không phân biệt được chất lượng, xác suất gặp xe tốt là 60%. Giá trị kỳ vọng là mấy triệu đồng?","Dùng xác suất làm trọng số.","0,6 × 100 + 0,4 × 40 = 76 triệu."],
      en: ["A good car is worth 100 million VND and a defective one 40 million. Quality is hidden and 60% are good. Find expected value in millions of VND.","Weight each value by its probability.","0.6 × 100 + 0.4 × 40 = 76 million."],
    }, {
      answer: 2,
      vi: ["Sau khi mua bảo hiểm, người lái tự chịu 20% hóa đơn 10 triệu. Họ tự trả mấy triệu đồng?","Chỉ xét phần người lái chịu.","10 × 0,2 = 2 triệu. Chưa thể kết luận người lái đã thay đổi hành vi."],
      en: ["After buying insurance, a driver bears 20% of a 10 million VND bill. How many millions do they pay?","Consider only the driver's share.","10 × 0.2 = 2 million. This alone tells us nothing about a change in behaviour."],
    }],
    "Độc quyền, quy mô và hiệu ứng mạng lưới": [{
      answer: 30,
      vi: ["Xưởng có chi phí cố định 10 triệu, biến phí 20 nghìn mỗi áo. May 1.000 áo thì bình quân mỗi áo tốn mấy nghìn đồng?","Chia đều chi phí cố định trước.","10.000/1.000 + 20 = 30 nghìn đồng."],
      en: ["A factory has fixed costs of 10 million VND and variable costs of 20 thousand per shirt. At 1,000 shirts, find average cost in thousands of VND.","Spread fixed costs over output first.","10,000/1,000 + 20 = 30 thousand VND."],
    }, {
      answer: 5,
      vi: ["Mạng có 5 người. Một người mới có thể kết nối với từng người cũ. Có thêm bao nhiêu cặp liên lạc?","Chỉ đếm cặp có người mới.","Mỗi người cũ tạo một cặp mới, tổng cộng 5."],
      en: ["A network has five users. A newcomer can connect to every existing user. How many new pairs become possible?","Count pairs involving the newcomer only.","Each existing user forms one new pair, giving 5."],
    }],
    "Vốn con người, năng suất và bất bình đẳng": [{
      answer: 25,
      vi: ["Sau đào tạo, sản lượng mỗi giờ từ 8 lên 10 chiếc. Năng suất tăng bao nhiêu phần trăm?","Lấy năng suất ban đầu làm gốc.","(10 − 8)/8 × 100% = 25%."],
      en: ["After training, hourly output rises from 8 to 10 units. Find the percentage increase in productivity.","Use initial productivity as the base.","(10 − 8)/8 × 100% = 25%."],
    }, {
      answer: 12,
      vi: ["Gini giảm từ 0,42 xuống 0,30. Trên thang 100, chỉ số giảm bao nhiêu điểm?","Đổi cả hai số sang thang 100.","42 − 30 = 12 điểm."],
      en: ["Gini falls from 0.42 to 0.30. How many points does it fall on a 100-point scale?","Convert both values to the 100-point scale.","42 − 30 = 12 points."],
    }],
    "Lợi thế so sánh và thuế quan": [{
      answer: 3,
      vi: ["Xưởng làm được 18 khăn hoặc 6 túi mỗi ca với tỷ lệ chuyển đổi cố định. Một túi có chi phí cơ hội bao nhiêu khăn?","Chia số khăn cho số túi.","18/6 = 3 khăn."],
      en: ["A workshop can make 18 scarves or 6 bags per shift at a constant trade-off. How many scarves does one bag cost in forgone output?","Divide scarves by bags.","18/6 = 3 scarves."],
    }, {
      answer: 24,
      vi: ["Một kiện hàng có trị giá tính thuế 200 triệu đồng, thuế suất nhập khẩu giả định 12%. Thuế là mấy triệu đồng?","Nhân trị giá tính thuế với thuế suất.","200 × 0,12 = 24 triệu."],
      en: ["A shipment has a customs value of 200 million VND and a hypothetical tariff of 12%. Find the duty in millions of VND.","Multiply customs value by the tariff rate.","200 × 0.12 = 24 million."],
    }],
    "Chính sách vĩ mô, số nhân và nợ công": [{
      answer: 80,
      vi: ["Chi công tăng 40 tỷ, số nhân giả định bằng 2. Sản lượng cân bằng tăng mấy tỷ đồng?","Dùng số nhân đã cho.","40 × 2 = 80 tỷ đồng."],
      en: ["Public spending rises by 40 billion VND with an assumed multiplier of 2. Find the increase in equilibrium output in billions of VND.","Apply the stated multiplier.","40 × 2 = 80 billion VND."],
    }, {
      answer: 35,
      vi: ["Chi công tăng 50 tỷ làm đầu tư tư nhân giảm 15 tỷ. Các khoản khác không đổi. Tổng chi dự kiến tăng trực tiếp mấy tỷ đồng?","Trừ phần đầu tư bị lấn át.","50 − 15 = 35 tỷ trước tác động các vòng sau."],
      en: ["Public spending rises 50 billion VND and crowds out 15 billion of private investment. Other spending is unchanged. Find the direct increase in planned expenditure in billions of VND.","Subtract displaced investment.","50 − 15 = 35 billion before subsequent rounds."],
    }],
    "Chu kỳ kinh tế và nghịch lý tiết kiệm": [{
      answer: 5,
      vi: ["GDP thực giảm từ 800 xuống 760 tỷ. Mức giảm tính theo phần trăm là bao nhiêu?","Chia mức giảm cho GDP ban đầu.","40/800 × 100% = 5%."],
      en: ["Real GDP falls from 800 to 760 billion. What is the percentage decline?","Divide the drop by initial GDP.","40/800 × 100% = 5%."],
    }, {
      answer: 10,
      vi: ["Thu nhập giảm từ 100 xuống 80 triệu khi tiêu dùng giảm từ 90 xuống 70 triệu. Tiết kiệm mới là mấy triệu đồng?","Lấy thu nhập mới trừ tiêu dùng mới.","80 − 70 = 10 triệu, bằng mức cũ dù tiêu dùng giảm."],
      en: ["Income falls from 100 to 80 million VND as consumption falls from 90 to 70 million. Find new savings in millions of VND.","Subtract new consumption from new income.","80 − 70 = 10 million, unchanged despite lower spending."],
    }],
    "Kinh tế học hành vi": [{
      answer: 60,
      vi: ["Giá niêm yết 500 nghìn, giá bán 200 nghìn. Mức giảm so với giá neo là bao nhiêu phần trăm?","Lấy giá niêm yết làm gốc.","300/500 × 100% = 60%. Cần so thêm giá thị trường."],
      en: ["The sticker price is 500 thousand VND and the sale price is 200 thousand. What is the percentage discount from the anchor?","Use the sticker price as the base.","300/500 × 100% = 60%. Compare market prices too."],
    }, {
      answer: 20,
      vi: ["Trong mô hình giả định, được 10 đồng tạo 10 điểm vui, mất 10 đồng gây 20 điểm buồn. Cần được bao nhiêu đồng để bù 20 điểm nếu mỗi đồng được thêm cho một điểm vui?","Cân bằng số điểm cảm nhận.","20/1 = 20 đồng theo mô hình này."],
      en: ["In a model, gaining 10 coins gives 10 points of joy and losing 10 costs 20 points. How many coins offset that loss at one point per coin gained?","Balance the subjective points.","20/1 = 20 coins under this model."],
    }],
    "Bẫy thu nhập trung bình": [{
      answer: 10,
      vi: ["Tiền công giờ tăng từ 50 lên 55 nghìn, sản lượng giờ giữ nguyên. Chi phí lao động mỗi sản phẩm tăng bao nhiêu phần trăm?","Sản lượng không đổi nên tỷ lệ tăng bằng tỷ lệ tăng lương.","5/50 × 100% = 10%."],
      en: ["Hourly pay rises from 50 to 55 thousand VND with unchanged hourly output. By what percentage does unit labour cost rise?","With fixed output, use the wage growth rate.","5/50 × 100% = 10%."],
    }, {
      answer: 12,
      vi: ["Lương giờ tăng từ 100 lên 120 nghìn. Ban đầu làm 10 sản phẩm mỗi giờ. Muốn giữ chi phí lao động mỗi sản phẩm, cần làm bao nhiêu sản phẩm mỗi giờ?","Tìm chi phí lao động ban đầu mỗi sản phẩm.","100/10 = 10 nghìn mỗi sản phẩm. Cần 120/10 = 12 sản phẩm."],
      en: ["Hourly pay rises from 100 to 120 thousand VND. Initial output is 10 units per hour. What hourly output keeps unit labour cost unchanged?","Find the initial labour cost per unit.","100/10 = 10 thousand per unit. Required output is 120/10 = 12 units."],
    }],
    "Đường cong Phillips": [{
      answer: 3,
      vi: ["Mô hình giả định cho lạm phát (%) bằng 6 trừ 0,5 lần tỷ lệ thất nghiệp tính bằng %. Thất nghiệp 6% thì lạm phát dự báo bao nhiêu phần trăm?","Thay tỷ lệ thất nghiệp bằng số 6.","6 − 0,5 × 6 = 3%. Đây là dự báo theo giả định."],
      en: ["A model predicts inflation in percent as 6 minus 0.5 times unemployment in percent. What inflation rate does it predict at 6% unemployment?","Enter unemployment as 6.","6 − 0.5 × 6 = 3%. This is a model prediction."],
    }, {
      answer: 2,
      vi: ["Sau cú sốc nguồn cung, lạm phát từ 4% lên 6%, thất nghiệp từ 5% lên 6%. Lạm phát tăng mấy điểm phần trăm?","Chỉ lấy hiệu hai tỷ lệ lạm phát.","6 − 4 = 2 điểm phần trăm. Hai tỷ lệ có thể cùng tăng."],
      en: ["After a supply shock, inflation rises from 4% to 6% and unemployment from 5% to 6%. How many percentage points did inflation rise?","Subtract the two inflation rates only.","6 − 4 = 2 percentage points. Both rates can rise together."],
    }],
    "Kinh tế phi chính thức": [{
      answer: 30,
      vi: ["Khảo sát 400 lao động, 120 người có việc làm phi chính thức theo tiêu chí khảo sát. Tỷ lệ trong mẫu là bao nhiêu phần trăm?","Dùng tổng số người được hỏi.","120/400 × 100% = 30%."],
      en: ["A survey classifies 120 out of 400 workers as informally employed. What percentage of the sample is this?","Use all respondents as the denominator.","120/400 × 100% = 30%."],
    }, {
      answer: 45,
      vi: ["Trong 300 người có việc làm phi chính thức, 15% làm tại cơ sở đã đăng ký. Nhóm này có bao nhiêu người?","Tình trạng đăng ký của cơ sở khác với tình trạng việc làm.","300 × 0,15 = 45 người."],
      en: ["Of 300 informally employed workers, 15% work in registered firms. How many workers is that?","Firm registration and employment status are distinct.","300 × 0.15 = 45 workers."],
    }],
    "Phá hủy sáng tạo": [{
      answer: 25,
      vi: ["Công nghệ mới tạo 90 việc làm và làm mất 65 việc làm cũ. Số việc làm tăng ròng bao nhiêu?","Trừ số việc làm mất đi.","90 − 65 = 25 việc. Người mất việc chưa chắc nhận việc mới."],
      en: ["A technology creates 90 jobs and displaces 65. What is the net gain in jobs?","Subtract displaced jobs.","90 − 65 = 25 jobs. Displaced workers may not get the new jobs."],
    }, {
      answer: 60,
      vi: ["Trong 80 thợ cần chuyển nghề khi công nghệ đổi mới, 48 người đã học nghề mới. Tỷ lệ đã học là bao nhiêu phần trăm?","Chia cho toàn bộ nhóm cần chuyển nghề.","48/80 × 100% = 60%."],
      en: ["Of 80 technicians needing retraining after a technology shift, 48 finished training. What percentage finished?","Divide by everyone needing retraining.","48/80 × 100% = 60%."],
    }],
    "Nợ công và bội chi": [{
      answer: 12,
      vi: ["Ngân sách thu 88 tỷ, chi 100 tỷ gồm cả lãi vay trong năm. Bội chi là mấy tỷ đồng?","So sánh chi với thu cùng kỳ.","100 − 88 = 12 tỷ đồng."],
      en: ["Annual revenue is 88 billion VND and expenditure including interest is 100 billion. Find the deficit in billions of VND.","Compare expenditure and revenue for the same period.","100 − 88 = 12 billion VND."],
    }, {
      answer: 40,
      vi: ["Cuối năm nợ công là 240 tỷ, GDP danh nghĩa cả năm là 600 tỷ. Nợ bằng bao nhiêu phần trăm GDP?","Chia dư nợ cho GDP cùng đơn vị.","240/600 × 100% = 40%."],
      en: ["Year-end public debt is 240 billion and annual nominal GDP is 600 billion in the same currency. What percentage of GDP is debt?","Divide debt by GDP in matching units.","240/600 × 100% = 40%."],
    }],
    "Nền kinh tế và kinh tế học": [{
      answer: 1,
      choices: { vi: ["Mưa đo bằng đơn vị gì?", "Dành bao nhiêu đất cho lúa và rau?", "Lá cây có cấu tạo gì?"], en: ["Which unit measures rainfall?", "How much land goes to rice and vegetables?", "What is the structure of a leaf?"] },
      vi: ["Một xã có đất, lao động và nước tưới giới hạn. Câu hỏi nào trực tiếp nghiên cứu cách phân bổ nguồn lực?", "Tìm quyết định sử dụng nguồn lực cho các mục đích khác nhau.", "Chọn diện tích cho từng cây trồng là phân bổ đất và nước có hạn giữa các mục đích cạnh tranh."],
      en: ["A village has limited land, labor and water. Which question directly concerns resource allocation?", "Look for a decision between competing uses.", "Splitting farmland between crops allocates scarce land and water to competing uses."],
    }, {
      answer: 6,
      vi: ["Xưởng có 40 giờ máy. Mỗi bàn cần 4 giờ, mỗi ghế cần 2 giờ. Sau khi làm 7 bàn, tối đa làm thêm được mấy ghế?", "Tính nguồn lực còn lại sau khi làm bàn.", "Còn 40 − 7 × 4 = 12 giờ, đủ làm 12/2 = 6 ghế."],
      en: ["A shop has 40 machine hours. A table needs 4 hours and a chair needs 2. How many chairs at most can it make after 7 tables?", "Find the remaining machine hours.", "40 − 7 × 4 leaves 12 hours, enough for 12/2 = 6 chairs."],
    }],
    "Khan hiếm và chi phí cơ hội": [{
      answer: 90,
      vi: ["Trong một giờ rảnh, An có thể dạy kèm được 90 nghìn hoặc nhập liệu được 60 nghìn. Nếu An dùng giờ này để đọc sách, chi phí cơ hội về thu nhập là bao nhiêu nghìn đồng?", "Hai việc không thể làm cùng lúc. Tìm lựa chọn tốt nhất bị bỏ qua.", "Thu nhập cao nhất bị bỏ qua là 90 nghìn đồng từ dạy kèm."],
      en: ["In one free hour An could earn 90 thousand VND tutoring or 60 thousand doing data entry. If An reads instead, what is the income opportunity cost in thousands of VND?", "Only one job fits the hour. Pick the best forgone option.", "Tutoring pays more, so the forgone income is 90 thousand VND."],
    }, {
      answer: 12,
      vi: ["Một giờ máy sản xuất được 4 áo hoặc 6 túi. Chuyển 3 giờ từ may áo sang may túi thì chi phí cơ hội là bao nhiêu chiếc áo?", "Đếm sản phẩm bị từ bỏ.", "Trong 3 giờ có thể may 3 × 4 = 12 áo."],
      en: ["A machine makes 4 shirts or 6 bags per hour. What is the opportunity cost in shirts of shifting 3 hours to bags?", "Count the output given up.", "Those 3 hours could produce 3 × 4 = 12 shirts."],
    }],
    "Kinh tế vi mô và vĩ mô": [{
      answer: 2,
      choices: { vi: ["Kế toán doanh nghiệp", "Kinh tế vi mô", "Kinh tế vĩ mô"], en: ["Corporate accounting", "Microeconomics", "Macroeconomics"] },
      vi: ["Một nhóm phân tích sự thay đổi tỉ lệ thất nghiệp của cả nước qua từng quý. Đây là nghiên cứu thuộc lĩnh vực nào?", "Xem quy mô của chỉ tiêu được khảo sát.", "Thất nghiệp toàn quốc là chỉ tiêu tổng hợp của nền kinh tế nên thuộc kinh tế vĩ mô."],
      en: ["A team studies quarterly changes in the national unemployment rate. What field covers this question?", "Consider the scale of the measure.", "Nationwide unemployment is an aggregate measure, so it is a macroeconomic question."],
    }, {
      answer: 1,
      choices: { vi: ["GDP cả nước tăng bao nhiêu?", "Một hộ nên thuê hay mua nhà?", "Lạm phát cả nước thay đổi ra sao?"], en: ["How fast did national GDP grow?", "Would one household rent or buy?", "How did national inflation change?"] },
      vi: ["Câu hỏi nào thuộc kinh tế vi mô khi nghiên cứu thị trường nhà ở?", "Tìm quyết định của một hộ gia đình.", "Chọn thuê hay mua nhà là quyết định của một hộ, thuộc kinh tế vi mô."],
      en: ["Which housing question belongs to microeconomics?", "Look for a decision by one household.", "A household’s rent-or-buy choice is a microeconomic decision."],
    }],
    "Cầu và cung": [{
      answer: 30,
      vi: ["Ở một mức giá, khách muốn mua 120 vé trong khi rạp chỉ bán được tối đa 90 vé. Cầu vượt cung bao nhiêu vé?", "So sánh hai lượng ở cùng mức giá.", "Lượng thiếu hụt là 120 − 90 = 30 vé."],
      en: ["At a given price customers want 120 tickets and the theater supplies 90. How many tickets are in excess demand?", "Compare the quantities at the same price.", "The shortage is 120 − 90 = 30 tickets."],
    }, {
      answer: 15,
      vi: ["Ở mức giá mới, người bán đưa ra 95 giỏ trái cây, khách muốn mua 80 giỏ. Dư cung bao nhiêu giỏ?", "So sánh lượng cung với lượng cầu.", "Dư cung là 95 − 80 = 15 giỏ."],
      en: ["At a new price sellers offer 95 baskets and buyers want 80. How many baskets are in excess supply?", "Compare supply to demand.", "The surplus is 95 − 80 = 15 baskets."],
    }],
    "Giá cân bằng": [{
      answer: 20,
      vi: ["Lượng cầu là 100 − 2p, lượng cung là 10 + 2,5p. Tính giá cân bằng p.", "Cho hai lượng bằng nhau.", "100 − 2p = 10 + 2,5p nên 4,5p = 90 và p = 20."],
      en: ["Demand is 100 − 2p and supply is 10 + 2.5p. Find the equilibrium price p.", "Equate quantities supplied and demanded.", "100 − 2p = 10 + 2.5p gives 4.5p = 90, so p = 20."],
    }, {
      answer: 60,
      vi: ["Thị trường có cầu 90 − 3p và cung 30 + 3p. Ở giá cân bằng, giao dịch bao nhiêu sản phẩm?", "Tìm giá rồi thay vào hàm cầu.", "90 − 3p = 30 + 3p cho p = 10. Lượng cân bằng là 90 − 30 = 60."],
      en: ["Demand is 90 − 3p and supply is 30 + 3p. How many units trade in equilibrium?", "Find price first, then substitute into demand.", "90 − 3p = 30 + 3p gives p = 10. Equilibrium quantity is 90 − 30 = 60."],
    }],
    "Doanh thu, chi phí và lợi nhuận": [{
      answer: 120,
      vi: ["Quầy bán được 40 phần ăn giá 25 nghìn đồng mỗi phần. Tổng chi phí là 880 nghìn đồng. Lợi nhuận là bao nhiêu nghìn đồng?", "Tính doanh thu từ số phần đã bán.", "40 × 25 − 880 = 120 nghìn đồng."],
      en: ["A stall sells 40 meals at 25 thousand VND each. Total costs are 880 thousand VND. Find profit in thousands of VND.", "Compute sales from the number of meals.", "40 × 25 − 880 = 120 thousand VND."],
    }, {
      answer: 18,
      vi: ["Quầy bán hết 50 phần ăn, tổng chi phí 720 nghìn đồng. Để lãi 180 nghìn, giá mỗi phần phải là bao nhiêu nghìn đồng?", "Tìm doanh thu cần đạt.", "Doanh thu cần 720 + 180 = 900 nghìn, mỗi phần 900/50 = 18 nghìn."],
      en: ["A stall sells all 50 meals at a total cost of 720 thousand VND. What unit price in thousands yields a profit of 180 thousand?", "Find required revenue.", "Revenue must be 720 + 180 = 900 thousand, or 900/50 = 18 thousand per meal."],
    }],
    "Tổng sản phẩm trong nước (GDP)": [{
      answer: 150,
      vi: ["Trong nền kinh tế chỉ có hai cơ sở, nông trại bán lúa mì giá 60 cho lò bánh. Lò dùng hết lúa mì để làm bánh bán cho hộ gia đình với giá 150 cùng năm. GDP là bao nhiêu nếu không có giao dịch khác?", "Cộng giá trị tăng thêm để tránh tính lúa mì hai lần.", "Nông trại tạo 60, lò bánh tạo 150 − 60 = 90. GDP bằng 150."],
      en: ["A farm sells wheat for 60 to a bakery that uses all of it to make bread sold to households for 150 in the same year. These are the only transactions in a two-firm economy. What is GDP?", "Sum value added to avoid counting wheat twice.", "The farm adds 60 and the bakery adds 150 − 60 = 90. GDP is 150."],
    }, {
      answer: 520,
      vi: ["Một nền kinh tế có tiêu dùng 300, đầu tư 100, chi tiêu mua hàng hóa và dịch vụ của chính phủ 140, xuất khẩu 60 và nhập khẩu 80, cùng đơn vị. GDP theo chi tiêu bằng bao nhiêu?", "Dùng xuất khẩu ròng trong tổng chi tiêu.", "GDP = 300 + 100 + 140 + 60 − 80 = 520."],
      en: ["An economy has consumption 300, investment 100, government purchases 140, exports 60 and imports 80 in the same units. What is expenditure GDP?", "Use net exports.", "GDP = 300 + 100 + 140 + 60 − 80 = 520."],
    }],
    "Lạm phát và sức mua": [{
      answer: 8,
      vi: ["Ngân sách cố định 240 nghìn đồng. Sau khi giá một giỏ hàng tăng từ 24 lên 30 nghìn đồng, mua được tối đa mấy giỏ?", "Dùng giá mới để tính sức mua hiện tại.", "240/30 = 8 giỏ, giảm từ 10 giỏ ở giá cũ."],
      en: ["A fixed budget is 240 thousand VND. Baskets rise in price from 24 to 30 thousand each. How many whole baskets can the budget buy now?", "Use the new price to measure current purchasing power.", "240/30 = 8 baskets, down from 10."],
    }, {
      answer: 330,
      vi: ["Một giỏ hàng giá 300 nghìn đồng tăng giá 10%. Ngân sách mới cần bao nhiêu nghìn đồng để giữ nguyên sức mua một giỏ?", "Tăng ngân sách theo cùng tỉ lệ với giá.", "300 × 1,10 = 330 nghìn đồng."],
      en: ["A basket costing 300 thousand VND rises in price by 10%. What budget in thousands now buys the same basket?", "Increase the budget in proportion to the price.", "300 × 1.10 = 330 thousand VND."],
    }],
  },
  "sinh-hoc": {
    "Tế bào và các cấp tổ chức": [{
      answer: 0,
      choices: { vi: ["Cơ quan", "Tế bào", "Một mô"], en: ["Organ", "Cell", "A single tissue"] },
      vi: ["Quan sát một lá cây có biểu bì, mô mềm và mô dẫn phối hợp với nhau. Lá thuộc cấp tổ chức nào?", "Nhiều mô phối hợp tạo nên một bộ phận có chức năng riêng.", "Lá gồm nhiều mô cùng thực hiện quang hợp và trao đổi khí nên là một cơ quan."],
      en: ["A leaf contains epidermal, ground and vascular tissues working together. Which level of organization is the leaf?", "Consider what several tissues form when they work together.", "The tissues cooperate in photosynthesis and gas exchange, making the leaf an organ."],
    }, {
      answer: 1,
      choices: { vi: ["Cơ thể", "Mô", "Hệ cơ quan"], en: ["Organism", "Tissue", "Organ system"] },
      vi: ["Nhiều tế bào có cấu tạo tương tự cùng che chở bề mặt lá. Nhóm này thuộc cấp tổ chức nào?", "Xét nhóm tế bào cùng đảm nhiệm một chức năng.", "Các tế bào cùng che chở bề mặt hợp thành mô biểu bì."],
      en: ["Many similar cells protect a leaf surface together. What level of organization is this group?", "Consider a group of cells with a shared function.", "The cells form protective epidermal tissue."],
    }],
    "Màng tế bào và sự thẩm thấu": [{
      answer: 1,
      choices: { vi: ["Từ 8% sang 2%", "Từ 2% sang 8%", "Không có dòng thuần"], en: ["From 8% to 2%", "From 2% to 8%", "No net flow"] },
      vi: ["Hai ngăn có nồng độ đường lần lượt là 2% và 8%, áp suất bằng nhau, màng ngăn chỉ cho nước đi qua. Ban đầu dòng nước thuần đi theo hướng nào?", "Xét nơi có nồng độ chất tan thấp hơn.", "Nước đi thuần từ phía loãng 2% sang phía đặc 8% do thẩm thấu."],
      en: ["Two chambers have 2% and 8% sugar solutions at equal pressure. Only water can cross the membrane. Which way is the initial net flow?", "Locate the side with less dissolved sugar.", "Osmosis gives a net flow from the dilute 2% side to the concentrated 8% side."],
    }, {
      answer: 0,
      choices: { vi: ["Hai chiều cân bằng", "Chỉ từ trái sang phải", "Phân tử ngừng chuyển động"], en: ["Balanced exchange", "Left to right only", "Molecules stop moving"] },
      vi: ["Hai bên màng chỉ cho nước qua có cùng áp suất và cùng nồng độ đường. Nước chuyển động thế nào ở trạng thái cân bằng?", "Phân biệt trao đổi hai chiều với dòng thuần.", "Nước vẫn qua màng theo hai chiều với tốc độ trung bình bằng nhau nên dòng thuần bằng 0."],
      en: ["A membrane passes only water. Pressure and sugar concentration are equal on both sides. How does water move at equilibrium?", "Distinguish two-way exchange from net flow.", "Water crosses both ways at equal average rates, so net flow is zero."],
    }],
    "Quang hợp và hô hấp tế bào": [{
      answer: 3,
      vi: ["Khi có ánh sáng, lá hấp thụ 5 đơn vị CO₂ mỗi giờ nhờ quang hợp và thải 2 đơn vị mỗi giờ do hô hấp. Lượng CO₂ hấp thụ ròng trong một giờ là bao nhiêu đơn vị?", "Trừ lượng thải ra khỏi lượng lấy vào.", "Lá hấp thụ ròng 5 − 2 = 3 đơn vị CO₂."],
      en: ["In light a leaf takes up 5 units of CO₂ per hour through photosynthesis and releases 2 through respiration. What is its net uptake in one hour?", "Subtract release from uptake.", "Net uptake is 5 − 2 = 3 units of CO₂."],
    }, {
      answer: 8,
      vi: ["Trong một giờ có ánh sáng, lá hấp thụ ròng 5 đơn vị CO₂ và hô hấp thải ra 3 đơn vị CO₂. Quang hợp đã hấp thụ tổng cộng bao nhiêu đơn vị?", "Bù lại lượng CO₂ đã thải ra.", "Hấp thụ gộp = hấp thụ ròng + hô hấp = 5 + 3 = 8 đơn vị."],
      en: ["In an hour of light a leaf takes up 5 net units of CO₂ while respiration releases 3 units. Find gross photosynthetic uptake in units.", "Add back the released CO₂.", "Gross uptake = net uptake + respiration = 5 + 3 = 8 units."],
    }],
    "ADN, gen và tính trạng": [{
      answer: 2,
      choices: { vi: ["Chiều cao chỉ do gen", "Chắc chắn đã đổi gen", "Ánh sáng có thể ảnh hưởng chiều cao"], en: ["Only genes determine height", "The genes must have changed", "Light can affect height"] },
      vi: ["Hai cây có cùng kiểu gen nhưng được chiếu sáng khác nhau và có chiều cao khác nhau. Kết luận nào phù hợp?", "Chiều cao là tính trạng có thể chịu tác động từ môi trường.", "Cùng kiểu gen vẫn có thể biểu hiện khác nhau khi điều kiện ánh sáng thay đổi."],
      en: ["Two plants with the same genotype grow to different heights under different lighting. Which interpretation fits?", "Height can be influenced by the environment.", "The same genotype can produce different heights under different light conditions."],
    }, {
      answer: 1 / 4,
      vi: ["Trong mô hình một gen, hai cây Aa đều truyền A hoặc a với xác suất bằng nhau và độc lập. Xác suất cây con có kiểu gen aa là bao nhiêu?", "Cây con cần nhận a từ cả hai cây.", "Hai lần nhận a độc lập nên xác suất là 1/2 × 1/2 = 1/4."],
      en: ["In a single-gene model each of two Aa plants independently passes on A or a with equal probability. What is the chance of aa offspring?", "The offspring needs a from both parents.", "The independent probabilities multiply to 1/2 × 1/2 = 1/4."],
    }],
    "Phân bào và sinh sản": [{
      answer: 16,
      vi: ["Một tế bào ở rễ cây nguyên phân 4 đợt. Mỗi đợt mọi tế bào hiện có đều phân chia một lần, không tế bào nào mất đi. Sau cùng có mấy tế bào?", "Sau mỗi đợt, số tế bào tăng gấp đôi.", "Số tế bào lần lượt là 2, 4, 8, 16."],
      en: ["A root cell undergoes four rounds of mitosis. Every cell divides once per round and none are lost. How many cells result?", "The count doubles each round.", "The counts are 2, 4, 8 and 16."],
    }, {
      answer: 5,
      vi: ["Từ một tế bào ban đầu, sau bao nhiêu đợt nguyên phân đồng loạt sẽ có 32 tế bào nếu không có tế bào nào mất đi?", "Mỗi đợt nhân đôi số tế bào.", "1 → 2 → 4 → 8 → 16 → 32, cần 5 đợt."],
      en: ["Starting with one cell, how many synchronized rounds of mitosis yield 32 cells with no losses?", "The count doubles each round.", "1 → 2 → 4 → 8 → 16 → 32 takes 5 rounds."],
    }],
    "Điều hòa ở cơ thể": [{
      answer: 0,
      choices: { vi: ["Giảm mất nước, giảm CO₂ đi vào", "Giảm mất nước, tăng CO₂ đi vào", "Tăng mất nước, tăng CO₂ đi vào"], en: ["Less water loss and less CO₂ entry", "Less water loss and more CO₂ entry", "More water loss and more CO₂ entry"] },
      vi: ["Trưa khô nóng, cây khép bớt khí khổng. Cặp thay đổi trực tiếp nào hợp lý nhất?", "Nước thoát ra và CO₂ đi vào cùng qua khí khổng.", "Khép bớt khí khổng làm giảm thoát hơi nước, đồng thời hạn chế CO₂ đi vào lá."],
      en: ["A plant partly closes its stomata on a dry afternoon. Which pair of direct effects is most likely?", "Water vapor leaves and CO₂ enters through the same pores.", "Narrower openings reduce water loss and restrict CO₂ entry."],
    }, {
      answer: 2,
      choices: { vi: ["Hơi nước ngừng thoát", "CO₂ khó đi vào hơn", "Thoát hơi và trao đổi khí dễ hơn"], en: ["Water loss stops", "CO₂ entry gets harder", "Water loss and gas exchange become easier"] },
      vi: ["Trong cùng điều kiện, cây mở khí khổng rộng hơn sau khi được tưới. Nếu không khí ngoài lá khô hơn bên trong, điều gì dễ xảy ra?", "Xét đường thoát hơi nước và đường vào của CO₂.", "Khí khổng rộng tạo thuận lợi cho nước thoát ra và CO₂ đi vào khi lá quang hợp."],
      en: ["After watering, stomata open wider while the outside air stays drier than the leaf. What is more likely during photosynthesis?", "Consider the paths for water vapor and CO₂.", "Wider pores allow more water loss and easier CO₂ entry."],
    }],
    "Tiến hóa và chọn lọc tự nhiên": [{
      answer: 1,
      choices: { vi: ["Giảm", "Tăng", "Luôn bằng một nửa"], en: ["Decrease", "Increase", "Always stay at one half"] },
      vi: ["Trên thân cây sẫm màu, bướm sẫm ít bị chim phát hiện hơn và để lại nhiều con hơn. Màu cánh có tính di truyền. Qua nhiều thế hệ, tỉ lệ bướm sẫm có xu hướng nào nếu điều kiện giữ nguyên?", "Xét nhóm truyền đặc điểm cho nhiều con hơn.", "Bướm sẫm có lợi thế sinh sản nên tỉ lệ của chúng có xu hướng tăng do chọn lọc tự nhiên."],
      en: ["On dark bark, dark moths escape birds more often and leave more offspring. Wing color is heritable. What trend is expected for the dark fraction if conditions persist?", "Which type passes its trait to more offspring?", "Dark moths have higher reproductive success, so their frequency tends to rise by natural selection."],
    }, {
      answer: 60,
      vi: ["Trong mô hình chọn lọc, 30 cây chịu hạn mỗi cây để lại 3 cây con cùng loại. 60 cây còn lại mỗi cây để lại 1 cây con cùng loại. Cây chịu hạn chiếm bao nhiêu % thế hệ con?", "Đếm số con mỗi nhóm, rồi chia cho tổng số con.", "Có 90 cây con chịu hạn trên 90 + 60 = 150 cây, tức 60%."],
      en: ["In a selection model, 30 drought-tolerant plants leave 3 offspring each and 60 others leave 1 each. All breed true. What percent of offspring tolerate drought?", "Count offspring by group before finding the fraction.", "90 of 90 + 60 = 150 offspring tolerate drought, giving 60%."],
    }],
    "Hệ sinh thái và đa dạng sinh học": [{
      answer: 2,
      choices: { vi: ["Biến mất ngay", "Chuyển thành sinh vật sản xuất", "Tăng số lượng"], en: ["Disappear immediately", "Become producers", "Increase in number"] },
      vi: ["Trong chuỗi cây → sâu ăn lá → chim ăn sâu, số chim giảm mạnh. Nếu các yếu tố khác giữ nguyên, điều gì có thể xảy ra trực tiếp với sâu?", "Xem mắt xích nào ăn sâu.", "Áp lực săn mồi giảm nên số sâu có thể tăng."],
      en: ["In a plant → caterpillar → bird food chain, bird numbers fall sharply. With other factors unchanged, what could happen directly to the caterpillars?", "Identify their predator.", "With less predation, caterpillar numbers may rise."],
    }, {
      answer: 1,
      choices: { vi: ["Chim săn mồi", "Sinh vật phân giải", "Cây quang hợp"], en: ["Predatory birds", "Decomposers", "Photosynthetic plants"] },
      vi: ["Lá rụng trong vườn dần phân hủy và chất khoáng trở lại đất. Nhóm nào đóng vai trò trực tiếp nhất?", "Tìm mắt xích xử lý chất hữu cơ đã chết.", "Sinh vật phân giải biến đổi xác hữu cơ, góp phần trả chất khoáng về đất."],
      en: ["Fallen leaves decay and minerals return to the soil. Which group contributes most directly?", "Look for organisms that break down dead matter.", "Decomposers break down dead material and return minerals to soil."],
    }],
  },
  "hoa": {
    "Nguyên tử, nguyên tố và hợp chất": [{
      answer: 9,
      vi: ["Ba phân tử CO₂ chứa tất cả bao nhiêu nguyên tử?", "Đếm số nguyên tử trong một phân tử trước.", "Mỗi phân tử có 1 C và 2 O nên tổng là 3 × 3 = 9 nguyên tử."],
      en: ["How many atoms are there in three CO₂ molecules altogether?", "Count atoms in one molecule first.", "Each molecule has 1 C and 2 O, giving 3 × 3 = 9 atoms."],
    }, {
      answer: 6,
      vi: ["Hai đơn vị công thức Al₂O₃ có tất cả bao nhiêu nguyên tử oxy?", "Chỉ số sau O cho số nguyên tử oxy trong một đơn vị.", "Mỗi đơn vị có 3 nguyên tử O. Hai đơn vị có 2 × 3 = 6."],
      en: ["How many oxygen atoms are in two formula units of Al₂O₃?", "Read the subscript after O.", "Each unit has 3 oxygen atoms, giving 2 × 3 = 6."],
    }],
    "Bảng tuần hoàn": [{
      answer: 13,
      vi: ["Một nguyên tử có 13 proton và 14 neutron. Cần tìm nguyên tố ở số hiệu nào trên bảng tuần hoàn?", "Số hiệu nguyên tử phụ thuộc vào số proton.", "Có 13 proton nên số hiệu nguyên tử Z = 13."],
      en: ["An atom has 13 protons and 14 neutrons. Which atomic number identifies it on the periodic table?", "The proton count determines atomic number.", "The 13 protons give Z = 13."],
    }, {
      answer: 3,
      vi: ["Hai nguyên tố có số hiệu nguyên tử 14 và 17. Hạt nhân của nguyên tố thứ hai nhiều hơn nguyên tố thứ nhất bao nhiêu proton?", "Số hiệu nguyên tử bằng số proton.", "Chênh lệch là 17 − 14 = 3 proton."],
      en: ["Two elements have atomic numbers 14 and 17. How many more protons does a nucleus of the second element have?", "Atomic number counts protons.", "The difference is 17 − 14 = 3 protons."],
    }],
    "Liên kết hóa học": [{
      answer: 0,
      choices: { vi: ["Cộng hóa trị", "Ion", "Kim loại"], en: ["Covalent", "Ionic", "Metallic"] },
      vi: ["Trong phân tử nước, mỗi cặp O và H dùng chung một cặp electron. Đây là loại liên kết nào?", "Xét cách các nguyên tử sử dụng electron.", "Dùng chung cặp electron tạo liên kết cộng hóa trị."],
      en: ["In a water molecule, each O–H pair shares a pair of electrons. What kind of bond is this?", "Look at how the electrons are used.", "Sharing an electron pair forms a covalent bond."],
    }, {
      answer: 2,
      choices: { vi: ["Kim loại", "Cộng hóa trị không phân cực", "Ion"], en: ["Metallic", "Nonpolar covalent", "Ionic"] },
      vi: ["Trong tinh thể NaCl, Na⁺ và Cl⁻ hút nhau vì điện tích trái dấu. Kiểu liên kết nào chiếm ưu thế?", "Nhận diện các hạt tích điện trong mạng tinh thể.", "Lực hút tĩnh điện giữa các ion trái dấu tạo liên kết ion."],
      en: ["In a NaCl crystal, Na⁺ and Cl⁻ attract because of opposite charges. Which bond type dominates?", "Identify the charged particles in the lattice.", "Electrostatic attraction between opposite ions gives ionic bonding."],
    }],
    "Phản ứng và bảo toàn nguyên tử": [{
      answer: 6,
      vi: ["Trong phương trình 2H₂ + O₂ → 2H₂O, tổng số nguyên tử ở vế sản phẩm là bao nhiêu?", "Nhân số nguyên tử mỗi phân tử với hệ số đứng trước.", "2 × (2 + 1) = 6 nguyên tử, bằng tổng số nguyên tử ở vế trái."],
      en: ["In 2H₂ + O₂ → 2H₂O, how many atoms are on the product side altogether?", "Multiply atoms per molecule by its coefficient.", "2 × (2 + 1) = 6 atoms, matching the reactants."],
    }, {
      answer: 3,
      vi: ["Cân bằng 4Al + xO₂ → 2Al₂O₃. Hệ số x bằng bao nhiêu?", "Đếm số nguyên tử O ở vế phải.", "Vế phải có 6 nguyên tử O nên 2x = 6 và x = 3."],
      en: ["Balance 4Al + xO₂ → 2Al₂O₃. What is x?", "Count oxygen atoms on the right.", "The products contain 6 oxygen atoms, so 2x = 6 gives x = 3."],
    }],
    "Mol và lượng chất": [{
      answer: 2,
      vi: ["Mẫu nước có khối lượng 36 g. Lấy khối lượng mol của nước là 18 g/mol. Mẫu chứa bao nhiêu mol?", "Chia khối lượng cho khối lượng mol.", "n = 36/18 = 2 mol."],
      en: ["A water sample weighs 36 g. Using 18 g/mol as its molar mass, how many moles does it contain?", "Divide mass by molar mass.", "n = 36/18 = 2 mol."],
    }, {
      answer: 22,
      vi: ["Khối lượng mol CO₂ bằng 44 g/mol. Tính khối lượng của 0,5 mol CO₂ theo gam.", "Nhân lượng chất với khối lượng mol.", "m = nM = 0,5 × 44 = 22 g."],
      en: ["CO₂ has molar mass 44 g/mol. Find the mass in grams of 0.5 mol.", "Multiply the amount by the molar mass.", "m = nM = 0.5 × 44 = 22 g."],
    }],
    "Dung dịch và nồng độ": [{
      answer: 0.4,
      vi: ["Dung dịch chứa 0,2 mol đường trong tổng thể tích 500 mL. Nồng độ mol bằng bao nhiêu mol/L?", "Đổi thể tích dung dịch sang lít.", "500 mL = 0,5 L nên nồng độ bằng 0,2/0,5 = 0,4 mol/L."],
      en: ["A solution contains 0.2 mol of sugar in a final volume of 500 mL. Find the concentration in mol/L.", "Convert solution volume to liters.", "500 mL is 0.5 L, so the concentration is 0.2/0.5 = 0.4 mol/L."],
    }, {
      answer: 0.15,
      vi: ["Trong 250 mL dung dịch đường 0,6 mol/L có bao nhiêu mol đường?", "Dùng thể tích tính theo lít.", "n = 0,6 × 0,25 = 0,15 mol."],
      en: ["How many moles of sugar are in 250 mL of a 0.6 mol/L solution?", "Use volume in liters.", "n = 0.6 × 0.25 = 0.15 mol."],
    }],
    "Axit, bazơ và pH": [{
      answer: 1,
      choices: { vi: ["A", "B", "C"], en: ["A", "B", "C"] },
      vi: ["Ở 25°C, ba mẫu nước A, B, C có pH lần lượt là 7, 4 và 9. Mẫu nào có tính axit?", "So sánh pH với mốc trung tính ở nhiệt độ này.", "Mẫu B có pH 4 nhỏ hơn 7 nên có tính axit."],
      en: ["At 25°C water samples A, B and C have pH 7, 4 and 9 respectively. Which is acidic?", "Compare each pH to neutrality at this temperature.", "Sample B has pH 4 below 7, so it is acidic."],
    }, {
      answer: 100,
      vi: ["Với hai dung dịch loãng pH 3 và pH 5, coi pH = −log₁₀[H⁺]. Nồng độ H⁺ ở mẫu pH 3 gấp mấy lần mẫu pH 5?", "Tính tỉ số hai lũy thừa của 10.", "10⁻³/10⁻⁵ = 10² = 100 lần."],
      en: ["For dilute solutions with pH 3 and 5, assume pH = −log₁₀[H⁺]. How many times as high is [H⁺] at pH 3?", "Take the ratio of the powers of ten.", "10⁻³/10⁻⁵ = 10² = 100."],
    }],
    "An toàn khi học hóa": [{
      answer: 2,
      choices: { vi: ["Đoán tên theo vị trí", "Tự ghi nhãn theo màu", "Để nguyên và báo giáo viên"], en: ["Guess from its location", "Label it by color", "Leave it in place and tell the teacher"] },
      vi: ["Trong giờ học, em thấy một lọ mất nhãn trên bàn thí nghiệm. Theo nội quy đã học, em chọn cách xử lý nào?", "Ai chịu trách nhiệm xác nhận nhãn và hướng dẫn lớp?", "Giữ nguyên lọ và báo giáo viên để người phụ trách xác minh trước khi sử dụng."],
      en: ["During class you notice an unlabeled bottle on the lab bench. Which action follows the class rules?", "Who is responsible for verifying the label and guiding the class?", "Leave the bottle in place and alert the teacher so its identity can be checked before use."],
    }, {
      answer: 0,
      choices: { vi: ["Báo giáo viên và chờ đủ kính", "Dùng chung một chiếc khi đang làm", "Bỏ qua yêu cầu"], en: ["Tell the teacher and wait for goggles", "Share a pair during the activity", "Ignore the rule"] },
      vi: ["Phiếu thực hành yêu cầu kính bảo hộ. Nhóm thiếu một chiếc trước giờ làm bài. Cách nào phù hợp với nội quy?", "Xét điều kiện phải đủ trước khi bắt đầu.", "Cả nhóm cần đủ bảo hộ theo phiếu. Báo giáo viên và chờ cấp đủ kính."],
      en: ["A class worksheet requires safety goggles. One pair is missing before the activity. Which action follows the rule?", "Check the conditions for starting.", "Everyone needs the specified protection. Tell the teacher and wait for enough goggles."],
    }],
  },
};

export default bank;
