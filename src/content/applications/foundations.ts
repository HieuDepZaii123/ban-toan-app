import type { Applications } from "./types.ts";

const bank: Applications = {
  "tai-chinh": {
    "Premium và discount": {
      answer: -10,
      vi: ["Một chứng chỉ có giá 72, giá trị tham chiếu 80. Độ lệch có dấu theo phần trăm là bao nhiêu?", "Chia chênh lệch cho giá tham chiếu.", "(72 − 80)/80 = −0,10. Giá thấp hơn mốc 10%."],
      en: ["A unit trades at 72 against a reference of 80. What is its signed percentage gap?", "Divide the price difference by the reference.", "(72 − 80)/80 = −0.10, a 10% discount."],
    },
    "Chọn đúng mốc": {
      answer: 1,
      choices: { vi: ["51", "50", "54"], en: ["51", "50", "54"] },
      vi: ["Một chứng chỉ ETF có giá 54, NAV mỗi chứng chỉ 50, giá hôm qua 51. Dùng mốc nào để tính premium so với tài sản ròng?", "Chọn số liệu cùng ngày và cùng đơn vị với giá niêm yết.", "NAV mỗi chứng chỉ là 50. Premium bằng 4/50 = 8%."],
      en: ["An ETF trades at 54 with NAV per share of 50 and yesterday’s price of 51. Which reference measures its premium to net assets?", "Match the date and per-share units.", "NAV per share is 50. The premium is 4/50 = 8%."],
    },
    "Alpha của Jensen (α)": {
      answer: 3,
      vi: ["Trong cùng một năm, quỹ lãi 12%, lãi suất phi rủi ro là 3%, thị trường lãi 8%, β = 1,2. Tính alpha Jensen theo điểm phần trăm.", "Tính mốc CAPM rồi lấy lợi suất quỹ trừ mốc.", "Mốc bằng 3 + 1,2 × (8 − 3) = 9%. Alpha bằng 12 − 9 = 3 điểm."],
      en: ["A fund earns 12% over a year. The risk-free rate is 3%, the market gains 8% and β = 1.2. Find Jensen’s alpha in percentage points.", "First calculate the CAPM benchmark.", "The benchmark is 3 + 1.2 × (8 − 3) = 9%. Alpha is 12 − 9 = 3 points."],
    },
    "Lãi mà alpha vẫn âm": {
      answer: -2,
      vi: ["Danh mục lãi 6% trong khi mốc đã điều chỉnh rủi ro cùng kỳ là 8%. Alpha có dấu bằng bao nhiêu điểm phần trăm?", "Giữ đúng thứ tự khi trừ hai tỷ suất.", "6 − 8 = −2 điểm. Danh mục vẫn có lãi nhưng thấp hơn mốc."],
      en: ["A portfolio gains 6% against an 8% risk-adjusted benchmark for the same period. What is its signed alpha in percentage points?", "Subtract the benchmark from the portfolio return.", "6 − 8 = −2 points. The portfolio gained less than the benchmark."],
    },
    "Vật lý trong biến động giá": {
      answer: 6,
      vi: ["Trong mô hình Brown, độ lệch chuẩn của lợi suất log một ngày là 2%. Sau 9 ngày, độ lệch chuẩn bằng bao nhiêu phần trăm?", "Nhân với căn bậc hai của số ngày.", "2% × √9 = 6% theo giả thiết của mô hình."],
      en: ["A Brownian model gives daily log returns a standard deviation of 2%. Find the nine-day standard deviation in percent.", "Scale by the square root of elapsed days.", "The model gives 2% × √9 = 6%."],
    },
  },
  "ke-toan": {
    "Tài sản = Nợ phải trả + Vốn chủ sở hữu": {
      answer: 85,
      vi: ["Một tiệm có tài sản 140 triệu và nợ phải trả 55 triệu đồng. Vốn chủ bằng bao nhiêu triệu đồng?", "Tách vốn chủ trong phương trình kế toán.", "Vốn chủ bằng 140 − 55 = 85 triệu đồng."],
      en: ["A shop has assets of 140 million VND and liabilities of 55 million. Find equity in millions of VND.", "Isolate equity in the accounting equation.", "Equity is 140 − 55 = 85 million VND."],
    },
    "Nợ (Debit, Dr) và Có (Credit, Cr)": {
      answer: 2,
      choices: { vi: ["Nợ tiền mặt, Có hàng tồn kho", "Nợ hàng tồn kho, Có phải trả", "Nợ hàng tồn kho, Có tiền mặt"], en: ["Debit cash, credit inventory", "Debit inventory, credit payables", "Debit inventory, credit cash"] },
      vi: ["Một tiệm mua hàng nhập kho và trả tiền mặt ngay. Ghi sổ thế nào nếu bỏ qua thuế?", "Hàng tồn kho tăng còn tiền mặt giảm. Cả hai là tài sản.", "Tài sản tăng ghi Nợ, giảm ghi Có. Ghi Nợ hàng tồn kho và Có tiền mặt."],
      en: ["A shop pays cash for inventory. Which entry records the purchase, ignoring tax?", "Inventory rises and cash falls. Both are assets.", "Debit the asset that rises and credit the one that falls. Debit inventory and credit cash."],
    },
    "Mua chịu rồi trả một phần": {
      answer: 42,
      vi: ["Cửa hàng chưa nợ nhà cung cấp, mua chịu 60 triệu rồi trả 18 triệu. Khoản phải trả còn bao nhiêu triệu đồng?", "Khoản thanh toán làm giảm nợ.", "Phải trả còn 60 − 18 = 42 triệu đồng."],
      en: ["Starting with no payables, a shop buys 60 million VND on credit and repays 18 million. How many millions remain payable?", "Payment reduces the balance.", "The outstanding balance is 60 − 18 = 42 million VND."],
    },
    "Kiểm tra bút toán": {
      answer: 15,
      vi: ["Bút toán mua máy ghi Nợ thiết bị 40 triệu, Có tiền 25 triệu. Cần ghi Có phải trả bao nhiêu triệu để cân bằng?", "Tổng phát sinh Nợ phải bằng tổng phát sinh Có.", "25 + x = 40 nên x = 15 triệu đồng."],
      en: ["An equipment purchase debits equipment by 40 million and credits cash by 25 million. How many millions must be credited to payables?", "Total debits and credits must agree.", "25 + x = 40 gives x = 15 million."],
    },
  },
  "thong-ke": {
    "Điểm chuẩn hóa z-score": {
      answer: 1.5,
      vi: ["Bài thi có trung bình 68 và độ lệch chuẩn 8. Điểm 80 có z bằng bao nhiêu?", "Lấy điểm trừ trung bình rồi chia độ lệch chuẩn.", "z = (80 − 68)/8 = 1,5."],
      en: ["An exam has mean 68 and standard deviation 8. What is the z-score for 80?", "Center the score and divide by the standard deviation.", "z = (80 − 68)/8 = 1.5."],
    },
    "Từ lợi suất đến z": {
      answer: -2,
      vi: ["Lợi suất ngày là −3%, trung bình 1% và độ lệch chuẩn 2%. Tính z của ngày đó.", "Dùng cùng đơn vị phần trăm cho cả ba số.", "z = (−3 − 1)/2 = −2, thấp hơn trung bình hai độ lệch chuẩn."],
      en: ["A daily return is −3%, with a mean of 1% and standard deviation of 2%. Find its z-score.", "Keep all three values in percent.", "z = (−3 − 1)/2 = −2, two standard deviations below the mean."],
    },
    "Mức ý nghĩa alpha (α)": {
      answer: 5,
      vi: ["Lặp 500 phép kiểm định có xác suất bác bỏ sai 1% mỗi lần khi giả thuyết gốc đúng. Nếu tất cả giả thuyết gốc đều đúng, số lần bác bỏ sai kỳ vọng là bao nhiêu?", "Cộng xác suất sai của các lần kiểm định.", "500 × 0,01 = 5 lần theo kỳ vọng. Số thực tế có thể khác."],
      en: ["For 500 true null hypotheses, each test has a 1% false rejection probability. How many false rejections are expected?", "Sum the false rejection probabilities.", "500 × 0.01 = 5 in expectation. The observed count can vary."],
    },
    "So sánh p với α": {
      answer: 0,
      choices: { vi: ["Bác bỏ giả thuyết gốc", "Chưa bác bỏ giả thuyết gốc", "Giả thuyết gốc đúng với xác suất 3,2%"], en: ["Reject the null", "Fail to reject the null", "The null is true with probability 3.2%"] },
      vi: ["Một kiểm định có p = 0,032 và mức ý nghĩa đặt trước là 5%. Chọn kết luận phù hợp.", "Đưa p và mức ý nghĩa về cùng dạng thập phân.", "0,032 < 0,05 nên bác bỏ giả thuyết gốc ở mức 5%."],
      en: ["A test gives p = 0.032 with significance level set at 5%. Which decision follows?", "Write the threshold as a decimal.", "Since 0.032 < 0.05, reject the null at the 5% level."],
    },
  },
  "vat-ly": {
    "Đại lượng và phép đo": {
      answer: 1.25,
      vi: ["Thước chỉ 125 cm khi đo chiều dài bàn. Đổi kết quả sang mét.", "Một mét có 100 cm.", "125/100 = 1,25 m."],
      en: ["A desk measures 125 cm. What is its length in meters?", "One meter has 100 centimeters.", "125/100 = 1.25 m."],
    },
    "Chuyển động và hệ quy chiếu": {
      answer: 12,
      vi: ["Tàu chạy 10 m/s so với sân ga. Một người đi về đầu tàu với vận tốc 2 m/s so với tàu. Vận tốc người đó so với sân ga bằng bao nhiêu m/s?", "Hai vận tốc cùng chiều.", "Vận tốc so với sân ga là 10 + 2 = 12 m/s."],
      en: ["A train moves at 10 m/s relative to the platform. Someone walks forward at 2 m/s relative to the train. Find their speed in m/s relative to the platform.", "Both velocities point the same way.", "The speed is 10 + 2 = 12 m/s."],
    },
    "Lực và sự thay đổi chuyển động": {
      answer: 3,
      vi: ["Xe đồ chơi khối lượng 2 kg chịu hợp lực 6 N. Gia tốc có độ lớn bao nhiêu m/s²?", "Dùng định luật II Newton.", "a = F/m = 6/2 = 3 m/s²."],
      en: ["A 2 kg toy cart experiences a net force of 6 N. Find the acceleration magnitude in m/s².", "Use Newton’s second law.", "a = F/m = 6/2 = 3 m/s²."],
    },
    "Công, năng lượng và công suất": {
      answer: 20,
      vi: ["Tời kéo thùng đi 4 m trong 6 giây với lực không đổi 30 N cùng hướng chuyển động. Công suất trung bình của lực kéo là bao nhiêu W?", "Tính công rồi chia thời gian.", "Công là 30 × 4 = 120 J. Công suất là 120/6 = 20 W."],
      en: ["A winch pulls a crate 4 m in 6 seconds with a constant 30 N force along the motion. Find average power in watts.", "Divide the work done by elapsed time.", "Work is 30 × 4 = 120 J. Power is 120/6 = 20 W."],
    },
    "Nhiệt độ và truyền nhiệt": {
      answer: 40,
      vi: ["Trộn hai lượng nước bằng nhau ở 60°C và 20°C trong bình cách nhiệt. Bỏ qua nhiệt dung bình, coi nhiệt dung riêng không đổi. Nhiệt độ cân bằng bằng bao nhiêu °C?", "Nhiệt lượng tỏa ra bằng nhiệt lượng thu vào.", "Hai phần nước có cùng nhiệt dung nên nhiệt độ cuối là (60 + 20)/2 = 40°C."],
      en: ["Equal masses of water at 60°C and 20°C mix in an insulated cup. Assume constant specific heat and negligible cup heat capacity. Find the final temperature in °C.", "Heat lost equals heat gained.", "Equal heat capacities give (60 + 20)/2 = 40°C."],
    },
    "Entropy và định luật thứ hai": {
      answer: 2,
      vi: ["Trong một hệ cô lập, vật nóng giảm entropy 3 J/K còn vật lạnh tăng 5 J/K. Entropy toàn hệ thay đổi bao nhiêu J/K?", "Cộng các biến thiên có dấu.", "ΔS = −3 + 5 = 2 J/K, phù hợp với định luật thứ hai."],
      en: ["In an isolated system the hot body loses 3 J/K of entropy and the cold body gains 5 J/K. Find the total entropy change in J/K.", "Add the signed changes.", "ΔS = −3 + 5 = 2 J/K, consistent with the second law."],
    },
    "Phân rã alpha và chu kỳ bán rã": {
      answer: 100,
      vi: ["Mô hình có 800 hạt nhân ban đầu, chu kỳ bán rã 2 giờ. Sau 6 giờ còn trung bình bao nhiêu hạt nhân chưa phân rã?", "Đếm số chu kỳ đã qua.", "Qua 6/2 = 3 chu kỳ, trung bình còn 800/2³ = 100 hạt nhân."],
      en: ["A model starts with 800 nuclei with a two-hour half-life. After six hours how many are expected to remain undecayed?", "Count the elapsed half-lives.", "After 6/2 = 3 half-lives the expected count is 800/2³ = 100."],
    },
    "Chuyển động Brown": {
      answer: 2,
      choices: { vi: ["Dòng chảy đều", "Lực kéo cố định sang phải", "Va chạm ngẫu nhiên của phân tử"], en: ["Steady flow", "A constant pull to the right", "Random molecular impacts"] },
      vi: ["Dưới kính hiển vi, hạt nhỏ lơ lửng trong nước đứng yên đổi hướng liên tục, không có hướng chung. Cơ chế nào phù hợp nhất?", "Xét tác động của các phân tử nước lên hạt.", "Va chạm phân tử không cân bằng tức thời làm hạt đổi hướng ngẫu nhiên theo chuyển động Brown."],
      en: ["Tiny suspended particles in still water keep changing direction with no common drift. Which mechanism fits best?", "Consider the effect of water molecules on the particles.", "Momentary imbalances in molecular impacts produce random Brownian motion."],
    },
    "Sóng, ánh sáng và âm thanh": {
      answer: 2,
      vi: ["Âm có tần số 170 Hz truyền trong không khí với tốc độ 340 m/s. Tính bước sóng theo mét.", "Trong một chu kỳ sóng đi được một bước sóng.", "λ = v/f = 340/170 = 2 m."],
      en: ["A 170 Hz sound travels through air at 340 m/s. Find its wavelength in meters.", "A wave travels one wavelength per period.", "λ = v/f = 340/170 = 2 m."],
    },
    "Giao thoa sóng": {
      answer: 0,
      choices: { vi: ["Triệt tiêu", "Tăng cường cực đại", "Hai sóng mất kết hợp"], en: ["Cancellation", "Maximum reinforcement", "Loss of coherence"] },
      vi: ["Hai sóng kết hợp cùng biên độ và cùng pha ban đầu, bước sóng 4 cm. Tại điểm có hiệu đường đi 6 cm, hiện tượng gì xảy ra?", "Đổi hiệu đường đi thành số bước sóng.", "6/4 = 1,5 bước sóng. Hai sóng ngược pha nên triệt tiêu nhau."],
      en: ["Two coherent waves of equal amplitude start in phase with wavelength 4 cm. What happens at a path difference of 6 cm?", "Express the difference in wavelengths.", "6/4 = 1.5 wavelengths puts the waves in opposite phase, giving cancellation."],
    },
    "Quang phổ": {
      answer: 1,
      choices: { vi: ["Liên tục", "Vạch phát xạ", "Vạch hấp thụ"], en: ["Continuous", "Line emission", "Absorption"] },
      vi: ["Đèn phát ra hai vạch sáng hẹp ở 450 nm và 620 nm trên nền tối. Đây là quang phổ nào?", "Chú ý màu nền và tính rời rạc của các vạch.", "Các vạch sáng riêng biệt trên nền tối là quang phổ vạch phát xạ."],
      en: ["A lamp shows two sharp bright lines at 450 and 620 nm on a dark background. Which spectrum is this?", "Look at the background and spacing of the lines.", "Separate bright lines on a dark background indicate a line emission spectrum."],
    },
    "Bức xạ nhiệt": {
      answer: 16,
      vi: ["Vật đen có diện tích không đổi tăng nhiệt độ từ 300 K lên 600 K. Công suất bức xạ tăng lên bao nhiêu lần?", "Công suất phát tỉ lệ với lũy thừa bậc bốn của nhiệt độ tuyệt đối.", "Tỉ số công suất là (600/300)⁴ = 16."],
      en: ["A blackbody of fixed area warms from 300 K to 600 K. By what factor does emitted power increase?", "Use the fourth power of absolute temperature.", "The power ratio is (600/300)⁴ = 16."],
    },
    "Bức xạ điện từ và thang sóng": {
      answer: 3,
      vi: ["Sóng vô tuyến có tần số 100 MHz truyền trong chân không với tốc độ 300 triệu m/s. Bước sóng bằng bao nhiêu mét?", "Đổi MHz sang Hz trước khi chia.", "λ = 300 000 000 / 100 000 000 = 3 m."],
      en: ["A 100 MHz radio wave travels through vacuum at 300 million m/s. Find its wavelength in meters.", "Convert MHz to Hz before dividing.", "λ = 300 000 000 / 100 000 000 = 3 m."],
    },
    "Điện và từ": {
      answer: 0.5,
      vi: ["Trong mô hình mạch điện, điện trở 12 Ω có hiệu điện thế 6 V giữa hai đầu. Cường độ dòng điện bằng bao nhiêu A?", "Dùng định luật Ohm.", "I = U/R = 6/12 = 0,5 A."],
      en: ["In a circuit model, a 12 Ω resistor has 6 V across it. Find the current in amperes.", "Use Ohm’s law.", "I = V/R = 6/12 = 0.5 A."],
    },
    "Dòng điện một chiều và xoay chiều": {
      answer: 20,
      vi: ["Dòng điện xoay chiều tần số 50 Hz hoàn thành một chu kỳ trong bao nhiêu mili giây?", "Chu kỳ là nghịch đảo của tần số.", "T = 1/50 s = 0,02 s = 20 ms."],
      en: ["How many milliseconds does one cycle of 50 Hz alternating current take?", "Period is the reciprocal of frequency.", "T = 1/50 s = 0.02 s = 20 ms."],
    },
    "Từ trường": {
      answer: 0,
      vi: ["Một điện tích chuyển động song song với từ trường đều. Độ lớn lực từ tác dụng lên nó bằng bao nhiêu N?", "Xét góc giữa vận tốc và từ trường trong công thức lực từ.", "Góc bằng 0° nên sin 0° = 0 và lực từ bằng 0 N."],
      en: ["A charge moves parallel to a uniform magnetic field. What is the magnetic force magnitude in newtons?", "Check the angle between velocity and field.", "The angle is 0°. Since sin 0° = 0, the magnetic force is 0 N."],
    },
    "Cảm ứng điện từ và máy biến áp": {
      answer: 3,
      vi: ["Máy biến áp lý tưởng có 400 vòng sơ cấp và 100 vòng thứ cấp. Điện áp xoay chiều hiệu dụng vào là 12 V. Tính điện áp hiệu dụng ra theo V.", "Tỉ số điện áp bằng tỉ số số vòng dây.", "Điện áp ra bằng 12 × 100/400 = 3 V."],
      en: ["An ideal transformer has 400 primary and 100 secondary turns. With a 12 V RMS input, what is its RMS output in volts?", "Voltage scales with the number of turns.", "Output is 12 × 100/400 = 3 V."],
    },
  },
  "kinh-te": {
    "Nền kinh tế và kinh tế học": {
      answer: 1,
      choices: { vi: ["Mưa đo bằng đơn vị gì?", "Dành bao nhiêu đất cho lúa và rau?", "Lá cây có cấu tạo gì?"], en: ["Which unit measures rainfall?", "How much land goes to rice and vegetables?", "What is the structure of a leaf?"] },
      vi: ["Một xã có đất, lao động và nước tưới giới hạn. Câu hỏi nào trực tiếp nghiên cứu cách phân bổ nguồn lực?", "Tìm quyết định sử dụng nguồn lực cho các mục đích khác nhau.", "Chọn diện tích cho từng cây trồng là phân bổ đất và nước có hạn giữa các mục đích cạnh tranh."],
      en: ["A village has limited land, labor and water. Which question directly concerns resource allocation?", "Look for a decision between competing uses.", "Splitting farmland between crops allocates scarce land and water to competing uses."],
    },
    "Khan hiếm và chi phí cơ hội": {
      answer: 90,
      vi: ["Trong một giờ rảnh, An có thể dạy kèm được 90 nghìn hoặc nhập liệu được 60 nghìn. Nếu An dùng giờ này để đọc sách, chi phí cơ hội về thu nhập là bao nhiêu nghìn đồng?", "Hai việc không thể làm cùng lúc. Tìm lựa chọn tốt nhất bị bỏ qua.", "Thu nhập cao nhất bị bỏ qua là 90 nghìn đồng từ dạy kèm."],
      en: ["In one free hour An could earn 90 thousand VND tutoring or 60 thousand doing data entry. If An reads instead, what is the income opportunity cost in thousands of VND?", "Only one job fits the hour. Pick the best forgone option.", "Tutoring pays more, so the forgone income is 90 thousand VND."],
    },
    "Kinh tế vi mô và vĩ mô": {
      answer: 2,
      choices: { vi: ["Kế toán doanh nghiệp", "Kinh tế vi mô", "Kinh tế vĩ mô"], en: ["Corporate accounting", "Microeconomics", "Macroeconomics"] },
      vi: ["Một nhóm phân tích sự thay đổi tỉ lệ thất nghiệp của cả nước qua từng quý. Đây là nghiên cứu thuộc lĩnh vực nào?", "Xem quy mô của chỉ tiêu được khảo sát.", "Thất nghiệp toàn quốc là chỉ tiêu tổng hợp của nền kinh tế nên thuộc kinh tế vĩ mô."],
      en: ["A team studies quarterly changes in the national unemployment rate. What field covers this question?", "Consider the scale of the measure.", "Nationwide unemployment is an aggregate measure, so it is a macroeconomic question."],
    },
    "Cầu và cung": {
      answer: 30,
      vi: ["Ở một mức giá, khách muốn mua 120 vé trong khi rạp chỉ bán được tối đa 90 vé. Cầu vượt cung bao nhiêu vé?", "So sánh hai lượng ở cùng mức giá.", "Lượng thiếu hụt là 120 − 90 = 30 vé."],
      en: ["At a given price customers want 120 tickets and the theater supplies 90. How many tickets are in excess demand?", "Compare the quantities at the same price.", "The shortage is 120 − 90 = 30 tickets."],
    },
    "Giá cân bằng": {
      answer: 20,
      vi: ["Lượng cầu là 100 − 2p, lượng cung là 10 + 2,5p. Tính giá cân bằng p.", "Cho hai lượng bằng nhau.", "100 − 2p = 10 + 2,5p nên 4,5p = 90 và p = 20."],
      en: ["Demand is 100 − 2p and supply is 10 + 2.5p. Find the equilibrium price p.", "Equate quantities supplied and demanded.", "100 − 2p = 10 + 2.5p gives 4.5p = 90, so p = 20."],
    },
    "Doanh thu, chi phí và lợi nhuận": {
      answer: 120,
      vi: ["Quầy bán được 40 phần ăn giá 25 nghìn đồng mỗi phần. Tổng chi phí là 880 nghìn đồng. Lợi nhuận là bao nhiêu nghìn đồng?", "Tính doanh thu từ số phần đã bán.", "40 × 25 − 880 = 120 nghìn đồng."],
      en: ["A stall sells 40 meals at 25 thousand VND each. Total costs are 880 thousand VND. Find profit in thousands of VND.", "Compute sales from the number of meals.", "40 × 25 − 880 = 120 thousand VND."],
    },
    "Tổng sản phẩm trong nước (GDP)": {
      answer: 150,
      vi: ["Trong nền kinh tế chỉ có hai cơ sở, nông trại bán lúa mì giá 60 cho lò bánh. Lò dùng hết lúa mì để làm bánh bán cho hộ gia đình với giá 150 cùng năm. GDP là bao nhiêu nếu không có giao dịch khác?", "Cộng giá trị tăng thêm để tránh tính lúa mì hai lần.", "Nông trại tạo 60, lò bánh tạo 150 − 60 = 90. GDP bằng 150."],
      en: ["A farm sells wheat for 60 to a bakery that uses all of it to make bread sold to households for 150 in the same year. These are the only transactions in a two-firm economy. What is GDP?", "Sum value added to avoid counting wheat twice.", "The farm adds 60 and the bakery adds 150 − 60 = 90. GDP is 150."],
    },
    "Lạm phát và sức mua": {
      answer: 8,
      vi: ["Ngân sách cố định 240 nghìn đồng. Sau khi giá một giỏ hàng tăng từ 24 lên 30 nghìn đồng, mua được tối đa mấy giỏ?", "Dùng giá mới để tính sức mua hiện tại.", "240/30 = 8 giỏ, giảm từ 10 giỏ ở giá cũ."],
      en: ["A fixed budget is 240 thousand VND. Baskets rise in price from 24 to 30 thousand each. How many whole baskets can the budget buy now?", "Use the new price to measure current purchasing power.", "240/30 = 8 baskets, down from 10."],
    },
  },
  "sinh-hoc": {
    "Tế bào và các cấp tổ chức": {
      answer: 0,
      choices: { vi: ["Cơ quan", "Tế bào", "Một mô"], en: ["Organ", "Cell", "A single tissue"] },
      vi: ["Quan sát một lá cây có biểu bì, mô mềm và mô dẫn phối hợp với nhau. Lá thuộc cấp tổ chức nào?", "Nhiều mô phối hợp tạo nên một bộ phận có chức năng riêng.", "Lá gồm nhiều mô cùng thực hiện quang hợp và trao đổi khí nên là một cơ quan."],
      en: ["A leaf contains epidermal, ground and vascular tissues working together. Which level of organization is the leaf?", "Consider what several tissues form when they work together.", "The tissues cooperate in photosynthesis and gas exchange, making the leaf an organ."],
    },
    "Màng tế bào và sự thẩm thấu": {
      answer: 1,
      choices: { vi: ["Từ 8% sang 2%", "Từ 2% sang 8%", "Không có dòng thuần"], en: ["From 8% to 2%", "From 2% to 8%", "No net flow"] },
      vi: ["Hai ngăn có nồng độ đường lần lượt là 2% và 8%, áp suất bằng nhau, màng ngăn chỉ cho nước đi qua. Ban đầu dòng nước thuần đi theo hướng nào?", "Xét nơi có nồng độ chất tan thấp hơn.", "Nước đi thuần từ phía loãng 2% sang phía đặc 8% do thẩm thấu."],
      en: ["Two chambers have 2% and 8% sugar solutions at equal pressure. Only water can cross the membrane. Which way is the initial net flow?", "Locate the side with less dissolved sugar.", "Osmosis gives a net flow from the dilute 2% side to the concentrated 8% side."],
    },
    "Quang hợp và hô hấp tế bào": {
      answer: 3,
      vi: ["Khi có ánh sáng, lá hấp thụ 5 đơn vị CO₂ mỗi giờ nhờ quang hợp và thải 2 đơn vị mỗi giờ do hô hấp. Lượng CO₂ hấp thụ ròng trong một giờ là bao nhiêu đơn vị?", "Trừ lượng thải ra khỏi lượng lấy vào.", "Lá hấp thụ ròng 5 − 2 = 3 đơn vị CO₂."],
      en: ["In light a leaf takes up 5 units of CO₂ per hour through photosynthesis and releases 2 through respiration. What is its net uptake in one hour?", "Subtract release from uptake.", "Net uptake is 5 − 2 = 3 units of CO₂."],
    },
    "ADN, gen và tính trạng": {
      answer: 2,
      choices: { vi: ["Chiều cao chỉ do gen", "Chắc chắn đã đổi gen", "Ánh sáng có thể ảnh hưởng chiều cao"], en: ["Only genes determine height", "The genes must have changed", "Light can affect height"] },
      vi: ["Hai cây có cùng kiểu gen nhưng được chiếu sáng khác nhau và có chiều cao khác nhau. Kết luận nào phù hợp?", "Chiều cao là tính trạng có thể chịu tác động từ môi trường.", "Cùng kiểu gen vẫn có thể biểu hiện khác nhau khi điều kiện ánh sáng thay đổi."],
      en: ["Two plants with the same genotype grow to different heights under different lighting. Which interpretation fits?", "Height can be influenced by the environment.", "The same genotype can produce different heights under different light conditions."],
    },
    "Phân bào và sinh sản": {
      answer: 16,
      vi: ["Một tế bào ở rễ cây nguyên phân 4 đợt. Mỗi đợt mọi tế bào hiện có đều phân chia một lần, không tế bào nào mất đi. Sau cùng có mấy tế bào?", "Sau mỗi đợt, số tế bào tăng gấp đôi.", "Số tế bào lần lượt là 2, 4, 8, 16."],
      en: ["A root cell undergoes four rounds of mitosis. Every cell divides once per round and none are lost. How many cells result?", "The count doubles each round.", "The counts are 2, 4, 8 and 16."],
    },
    "Điều hòa ở cơ thể": {
      answer: 0,
      choices: { vi: ["Giảm mất nước, giảm CO₂ đi vào", "Giảm mất nước, tăng CO₂ đi vào", "Tăng mất nước, tăng CO₂ đi vào"], en: ["Less water loss and less CO₂ entry", "Less water loss and more CO₂ entry", "More water loss and more CO₂ entry"] },
      vi: ["Trưa khô nóng, cây khép bớt khí khổng. Cặp thay đổi trực tiếp nào hợp lý nhất?", "Nước thoát ra và CO₂ đi vào cùng qua khí khổng.", "Khép bớt khí khổng làm giảm thoát hơi nước, đồng thời hạn chế CO₂ đi vào lá."],
      en: ["A plant partly closes its stomata on a dry afternoon. Which pair of direct effects is most likely?", "Water vapor leaves and CO₂ enters through the same pores.", "Narrower openings reduce water loss and restrict CO₂ entry."],
    },
    "Tiến hóa và chọn lọc tự nhiên": {
      answer: 1,
      choices: { vi: ["Giảm", "Tăng", "Luôn bằng một nửa"], en: ["Decrease", "Increase", "Always stay at one half"] },
      vi: ["Trên thân cây sẫm màu, bướm sẫm ít bị chim phát hiện hơn và để lại nhiều con hơn. Màu cánh có tính di truyền. Qua nhiều thế hệ, tỉ lệ bướm sẫm có xu hướng nào nếu điều kiện giữ nguyên?", "Xét nhóm truyền đặc điểm cho nhiều con hơn.", "Bướm sẫm có lợi thế sinh sản nên tỉ lệ của chúng có xu hướng tăng do chọn lọc tự nhiên."],
      en: ["On dark bark, dark moths escape birds more often and leave more offspring. Wing color is heritable. What trend is expected for the dark fraction if conditions persist?", "Which type passes its trait to more offspring?", "Dark moths have higher reproductive success, so their frequency tends to rise by natural selection."],
    },
    "Hệ sinh thái và đa dạng sinh học": {
      answer: 2,
      choices: { vi: ["Biến mất ngay", "Chuyển thành sinh vật sản xuất", "Tăng số lượng"], en: ["Disappear immediately", "Become producers", "Increase in number"] },
      vi: ["Trong chuỗi cây → sâu ăn lá → chim ăn sâu, số chim giảm mạnh. Nếu các yếu tố khác giữ nguyên, điều gì có thể xảy ra trực tiếp với sâu?", "Xem mắt xích nào ăn sâu.", "Áp lực săn mồi giảm nên số sâu có thể tăng."],
      en: ["In a plant → caterpillar → bird food chain, bird numbers fall sharply. With other factors unchanged, what could happen directly to the caterpillars?", "Identify their predator.", "With less predation, caterpillar numbers may rise."],
    },
  },
  "hoa": {
    "Nguyên tử, nguyên tố và hợp chất": {
      answer: 9,
      vi: ["Ba phân tử CO₂ chứa tất cả bao nhiêu nguyên tử?", "Đếm số nguyên tử trong một phân tử trước.", "Mỗi phân tử có 1 C và 2 O nên tổng là 3 × 3 = 9 nguyên tử."],
      en: ["How many atoms are there in three CO₂ molecules altogether?", "Count atoms in one molecule first.", "Each molecule has 1 C and 2 O, giving 3 × 3 = 9 atoms."],
    },
    "Bảng tuần hoàn": {
      answer: 13,
      vi: ["Một nguyên tử có 13 proton và 14 neutron. Cần tìm nguyên tố ở số hiệu nào trên bảng tuần hoàn?", "Số hiệu nguyên tử phụ thuộc vào số proton.", "Có 13 proton nên số hiệu nguyên tử Z = 13."],
      en: ["An atom has 13 protons and 14 neutrons. Which atomic number identifies it on the periodic table?", "The proton count determines atomic number.", "The 13 protons give Z = 13."],
    },
    "Liên kết hóa học": {
      answer: 0,
      choices: { vi: ["Cộng hóa trị", "Ion", "Kim loại"], en: ["Covalent", "Ionic", "Metallic"] },
      vi: ["Trong phân tử nước, mỗi cặp O và H dùng chung một cặp electron. Đây là loại liên kết nào?", "Xét cách các nguyên tử sử dụng electron.", "Dùng chung cặp electron tạo liên kết cộng hóa trị."],
      en: ["In a water molecule, each O–H pair shares a pair of electrons. What kind of bond is this?", "Look at how the electrons are used.", "Sharing an electron pair forms a covalent bond."],
    },
    "Phản ứng và bảo toàn nguyên tử": {
      answer: 6,
      vi: ["Trong phương trình 2H₂ + O₂ → 2H₂O, tổng số nguyên tử ở vế sản phẩm là bao nhiêu?", "Nhân số nguyên tử mỗi phân tử với hệ số đứng trước.", "2 × (2 + 1) = 6 nguyên tử, bằng tổng số nguyên tử ở vế trái."],
      en: ["In 2H₂ + O₂ → 2H₂O, how many atoms are on the product side altogether?", "Multiply atoms per molecule by its coefficient.", "2 × (2 + 1) = 6 atoms, matching the reactants."],
    },
    "Mol và lượng chất": {
      answer: 2,
      vi: ["Mẫu nước có khối lượng 36 g. Lấy khối lượng mol của nước là 18 g/mol. Mẫu chứa bao nhiêu mol?", "Chia khối lượng cho khối lượng mol.", "n = 36/18 = 2 mol."],
      en: ["A water sample weighs 36 g. Using 18 g/mol as its molar mass, how many moles does it contain?", "Divide mass by molar mass.", "n = 36/18 = 2 mol."],
    },
    "Dung dịch và nồng độ": {
      answer: 0.4,
      vi: ["Dung dịch chứa 0,2 mol đường trong tổng thể tích 500 mL. Nồng độ mol bằng bao nhiêu mol/L?", "Đổi thể tích dung dịch sang lít.", "500 mL = 0,5 L nên nồng độ bằng 0,2/0,5 = 0,4 mol/L."],
      en: ["A solution contains 0.2 mol of sugar in a final volume of 500 mL. Find the concentration in mol/L.", "Convert solution volume to liters.", "500 mL is 0.5 L, so the concentration is 0.2/0.5 = 0.4 mol/L."],
    },
    "Axit, bazơ và pH": {
      answer: 1,
      choices: { vi: ["A", "B", "C"], en: ["A", "B", "C"] },
      vi: ["Ở 25°C, ba mẫu nước A, B, C có pH lần lượt là 7, 4 và 9. Mẫu nào có tính axit?", "So sánh pH với mốc trung tính ở nhiệt độ này.", "Mẫu B có pH 4 nhỏ hơn 7 nên có tính axit."],
      en: ["At 25°C water samples A, B and C have pH 7, 4 and 9 respectively. Which is acidic?", "Compare each pH to neutrality at this temperature.", "Sample B has pH 4 below 7, so it is acidic."],
    },
    "An toàn khi học hóa": {
      answer: 2,
      choices: { vi: ["Đoán tên theo vị trí", "Tự ghi nhãn theo màu", "Để nguyên và báo giáo viên"], en: ["Guess from its location", "Label it by color", "Leave it in place and tell the teacher"] },
      vi: ["Trong giờ học, em thấy một lọ mất nhãn trên bàn thí nghiệm. Theo nội quy đã học, em chọn cách xử lý nào?", "Ai chịu trách nhiệm xác nhận nhãn và hướng dẫn lớp?", "Giữ nguyên lọ và báo giáo viên để người phụ trách xác minh trước khi sử dụng."],
      en: ["During class you notice an unlabeled bottle on the lab bench. Which action follows the class rules?", "Who is responsible for verifying the label and guiding the class?", "Leave the bottle in place and alert the teacher so its identity can be checked before use."],
    },
  },
};

export default bank;
