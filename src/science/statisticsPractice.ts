import type { ScienceLayer } from "./lessons.ts";

export const statisticsPractice = {
  basic: [
    {
      q: "Khảo sát trường học. Trong 200 thành viên câu lạc bộ thể thao tự nguyện trả lời, 160 em muốn mở sân sớm. Có thể suy rộng cho cả trường không?",
      qEn: "School survey. Of 200 sports club volunteers, 160 want the court open earlier. Can the result represent the school?",
      steps: [
        "So sánh nhóm trả lời với tổng thể cần nghiên cứu.",
        "160/200 = 80%. Học sinh ngoài câu lạc bộ không có cơ hội tham gia. Người tự nguyện cũng có thể quan tâm hơn."
      ],
      stepsEn: [
        "Compare respondents with the target population.",
        "160/200 = 80%. Nonmembers were excluded and volunteers may care more."
      ],
      answer: "80% chỉ mô tả nhóm trả lời. Hãy chọn ngẫu nhiên theo khối với số lượng tỷ lệ thuận quy mô từng khối và theo dõi việc không phản hồi.",
      answerEn: "80% describes respondents only. Sample randomly within grades in proportion to enrolment and monitor nonresponse."
    },
    {
      q: "Thời gian giao hàng của 5 đơn là 12, 13, 14, 16 và 95 phút. Chọn số đo mô tả một đơn điển hình.",
      qEn: "Five deliveries took 12, 13, 14, 16 and 95 minutes. Which summary describes a typical order?",
      steps: [
        "So sánh trung bình với giá trị giữa dãy đã sắp xếp.",
        "Tổng 150 phút cho trung bình 30 phút. Đơn 95 phút kéo trung bình lên."
      ],
      stepsEn: [
        "Compare the mean with the middle ordered value.",
        "The total is 150 minutes, giving a mean of 30. The 95-minute order pulls it up."
      ],
      answer: "Trung vị 14 phút phù hợp hơn. Vẫn cần báo cáo riêng đơn chậm.",
      answerEn: "Use the median of 14 minutes and report the delay separately."
    },
    {
      q: "Kho có 1.000 kiện. Máy báo lỗi 90 kiện, trong đó 36 kiện thực sự lỗi. Chọn ngẫu nhiên một kiện đã bị báo. Xác suất kiện đó lỗi là bao nhiêu?",
      qEn: "A scanner flagged 90 of 1,000 parcels. Of these, 36 were defective. What is the chance that a randomly selected flagged parcel is defective?",
      steps: [
        "Điều kiện đã bị báo thu hẹp mẫu số.",
        "Trong 90 kiện bị báo có 36 kiện lỗi và 54 kiện tốt."
      ],
      stepsEn: [
        "Condition on the flag to narrow the denominator.",
        "The flagged group contains 36 defective and 54 good parcels."
      ],
      answer: "36/90 = 40%. Còn 36/1.000 là tỷ lệ vừa lỗi vừa bị báo trong cả kho.",
      answerEn: "36/90 = 40%. The fraction 36/1,000 measures both events jointly across the warehouse."
    },
    {
      q: "Mỗi bóng đèn có xác suất lỗi 2%, độc lập với các bóng khác. Hộp 10 bóng có ít nhất một bóng lỗi với xác suất nào?",
      qEn: "Each bulb independently has a 2% defect probability. How likely is at least one defect in a box of ten?",
      steps: [
        "Tìm biến cố đối.",
        "Không có bóng lỗi khi cả 10 bóng đều tốt. Xác suất là 0,98¹⁰."
      ],
      stepsEn: [
        "Use the complement.",
        "All ten must work for zero defects. This has probability 0.98¹⁰."
      ],
      answer: "1 − 0,98¹⁰ ≈ 18,29%. Không cộng trực tiếp vì có thể có nhiều bóng lỗi.",
      answerEn: "1 − 0.98¹⁰ ≈ 18.29%. Adding probabilities would count multiple defects more than once."
    }
  ],
  exam: [
    {
      q: "Máy đóng gói ghi 500 g. Trước khi cân, hãy đặt giả thuyết để phát hiện thiếu cân trung bình. Nếu muốn phát hiện cả hai hướng thì sao?",
      qEn: "A filler targets 500 g. Before weighing, formulate a test for underfilling on average. What changes if both directions matter?",
      steps: [
        "Gọi μ là khối lượng trung bình của toàn bộ sản phẩm trong ca.",
        "Thiếu cân ứng với μ < 500. Dùng giá trị biên 500 khi tính kiểm định phía trái."
      ],
      stepsEn: [
        "Let μ denote the population mean fill for the shift.",
        "Underfilling means μ < 500. Use the boundary 500 for the lower-tail test."
      ],
      answer: "Một phía: H₀: μ ≥ 500, H₁: μ < 500. Hai phía: H₀: μ = 500, H₁: μ ≠ 500. Chọn hướng trước khi xem mẫu.",
      answerEn: "One-sided: H₀: μ ≥ 500, H₁: μ < 500. Two-sided: H₀: μ = 500, H₁: μ ≠ 500. Choose before seeing data."
    },
    {
      q: "Lấy ngẫu nhiên 25 lần đo độc lập từ quá trình chuẩn, trung bình mẫu 102 mm, độ lệch chuẩn mẫu 5 mm. Ước lượng trung bình với độ tin cậy 95%. Cho t tới hạn 2,064.",
      qEn: "A random sample of 25 independent normal measurements has mean 102 mm and sample SD 5 mm. Estimate the mean with 95% confidence. Use critical t = 2.064.",
      steps: [
        "Chưa biết độ lệch chuẩn tổng thể nên dùng phân phối t với 24 bậc tự do.",
        "Sai số chuẩn bằng 5/√25 = 1 mm. Biên sai số bằng 2,064 × 1 mm."
      ],
      stepsEn: [
        "Population SD is unknown. Use Student’s t with 24 degrees of freedom.",
        "The standard error is 5/√25 = 1 mm. The margin is 2.064 × 1 mm."
      ],
      answer: "Khoảng xấp xỉ [99,936; 104,064] mm. Khi lặp lại quy trình, khoảng 95% các khoảng sẽ chứa trung bình thật.",
      answerEn: "Approximately [99.936, 104.064] mm. In repeated sampling about 95% of such intervals cover the true mean."
    },
    {
      q: "Trong 400 lượt mua ngẫu nhiên độc lập, 240 lượt dùng túi tái sử dụng. Lập khoảng tin cậy chuẩn xấp xỉ 95% cho tỷ lệ, dùng z = 1,96.",
      qEn: "Of 400 independent random purchases, 240 used reusable bags. Construct an approximate 95% normal interval for the proportion using z = 1.96.",
      steps: [
        "Tính tỷ lệ mẫu và kiểm tra số lượt ở cả hai nhóm.",
        "Có 240 và 160 lượt, đủ lớn cho xấp xỉ chuẩn. Tỷ lệ mẫu 0,6, sai số chuẩn √(0,6 × 0,4/400) ≈ 0,02449."
      ],
      stepsEn: [
        "Estimate the proportion and check both counts.",
        "Counts of 240 and 160 support the normal approximation. The estimate is 0.6 and SE = √(0.6 × 0.4/400) ≈ 0.02449."
      ],
      answer: "0,6 ± 1,96 × 0,02449, khoảng 55,2% đến 64,8%.",
      answerEn: "0.6 ± 1.96 × 0.02449, about 55.2% to 64.8%."
    },
    {
      q: "Muốn ước lượng tỷ lệ khách quay lại với biên sai số 3 điểm phần trăm, độ tin cậy 95%. Chưa biết tỷ lệ. Cần bao nhiêu phản hồi độc lập từ mẫu ngẫu nhiên của tổng thể lớn?",
      qEn: "Estimate the repeat customer rate within 3 percentage points at 95% confidence. With no prior estimate, how many independent random responses from a large population are needed?",
      steps: [
        "Dùng xấp xỉ chuẩn với z = 1,96. Tích p(1 − p) lớn nhất khi p = 0,5.",
        "Giải 1,96√(0,25/n) ≤ 0,03, được n ≥ 1.067,11…"
      ],
      stepsEn: [
        "Use z = 1.96 for normal planning. The product p(1 − p) peaks at p = 0.5.",
        "Solve 1.96√(0.25/n) ≤ 0.03 to get n ≥ 1,067.11…"
      ],
      answer: "Cần ít nhất 1.068 phản hồi theo công thức xấp xỉ. Số lời mời cần cao hơn nếu có người không trả lời.",
      answerEn: "Plan for at least 1,068 responses under this approximation. Invite more if some will not respond."
    }
  ],
  adv: [
    {
      q: "Cân ngẫu nhiên 36 gói độc lập, trung bình 495 g. Khối lượng có phân phối chuẩn với độ lệch chuẩn đã biết 12 g. Kiểm định thiếu cân so với 500 g ở mức 5%.",
      qEn: "A random sample of 36 independent packs averages 495 g. Weights are normal with known SD 12 g. Test for underfilling against 500 g at 5%.",
      steps: [
        "H₀: μ ≥ 500, H₁: μ < 500. Dùng kiểm định z một phía.",
        "Sai số chuẩn 12/√36 = 2 g. Tại biên, z = (495 − 500)/2 = −2,5. Tra bảng chuẩn được p ≈ 0,0062."
      ],
      stepsEn: [
        "H₀: μ ≥ 500, H₁: μ < 500. Use a lower-tail z test.",
        "SE = 12/√36 = 2 g. At the boundary z = (495 − 500)/2 = −2.5. The lower normal tail gives p ≈ 0.0062."
      ],
      answer: "Bác bỏ H₀ vì p < 0,05. Có bằng chứng khối lượng trung bình dưới 500 g, chưa thể nói mọi gói đều thiếu.",
      answerEn: "Reject H₀ since p < 0.05. Evidence supports a mean below 500 g, not a deficit in every pack."
    },
    {
      q: "Trong 400 đơn độc lập chọn ngẫu nhiên có 52 đơn trễ. Kiểm định hai phía xem tỷ lệ trễ có khác 10% ở mức 5% không.",
      qEn: "Among 400 independent random orders, 52 were late. Test whether the late rate differs from 10% at the 5% level.",
      steps: [
        "H₀: p = 0,10, H₁: p ≠ 0,10. Tính sai số chuẩn theo H₀.",
        "Số kỳ vọng 40 và 360 đủ lớn. z = (0,13 − 0,10)/√(0,10 × 0,90/400) = 2. Cộng hai đuôi chuẩn."
      ],
      stepsEn: [
        "H₀: p = 0.10, H₁: p ≠ 0.10. Compute the standard error under H₀.",
        "Expected counts 40 and 360 are large. z = (0.13 − 0.10)/√(0.10 × 0.90/400) = 2. Include both normal tails."
      ],
      answer: "Giá trị p xấp xỉ 0,0455. Bác bỏ H₀ ở mức 5%, nhưng chưa đủ ở mức 1%. Mức tăng quan sát là 3 điểm phần trăm.",
      answerEn: "The approximate p-value is 0.0455. Reject at 5% but not at 1%. The observed increase is 3 percentage points."
    },
    {
      q: "Đo cùng 16 máy chọn ngẫu nhiên trước và sau bảo trì. Chênh lệch thời gian trước trừ sau có trung bình 3 giây, độ lệch chuẩn mẫu 4 giây. Các chênh lệch độc lập, phân phối chuẩn. Kiểm định thay đổi ở mức 5%, t tới hạn hai phía 2,131.",
      qEn: "Time the same 16 randomly selected machines before and after servicing. Independent normal paired differences (before minus after) average 3 s with sample SD 4 s. Test for change at 5% using two-sided critical t = 2.131.",
      steps: [
        "Ghép theo máy. H₀: μd = 0, H₁: μd ≠ 0.",
        "Sai số chuẩn 4/√16 = 1 giây. t = 3 với 15 bậc tự do. Khoảng 95% là 3 ± 2,131 giây."
      ],
      stepsEn: [
        "Pair by machine. H₀: μd = 0, H₁: μd ≠ 0.",
        "SE = 4/√16 = 1 s. The t statistic is 3 with 15 degrees of freedom. The 95% interval is 3 ± 2.131 s."
      ],
      answer: "Bác bỏ H₀ do 3 > 2,131. Thời gian giảm trung bình ước tính 3 giây, khoảng [0,869; 5,131] giây. Thiếu nhóm đối chứng nên cần thận trọng về nguyên nhân.",
      answerEn: "Reject H₀ because 3 > 2.131. Estimated mean reduction 3 s, interval [0.869, 5.131] s. Without a control group, causality remains uncertain."
    },
    {
      q: "Thử nghiệm ngẫu nhiên A/B trên người dùng độc lập. A có 80/400 người đăng ký, B có 104/400. Kiểm định hai phía ở mức 5% bằng z gộp. B có khác A không?",
      qEn: "A randomized A/B test with independent users records 80/400 signups for A and 104/400 for B. Use a two-sided pooled z test at 5%. Do rates differ?",
      steps: [
        "H₀: pA = pB, H₁: pA ≠ pB. Gộp 184 lượt đăng ký trên 800 người.",
        "Theo H₀ mỗi nhóm kỳ vọng 92 đăng ký và 308 không đăng ký. Sai số chuẩn √(0,23 × 0,77 × 2/400) ≈ 0,02976."
      ],
      stepsEn: [
        "H₀: pA = pB, H₁: pA ≠ pB. Pool 184 signups across 800 users.",
        "Under H₀ each group expects 92 signups and 308 nonsignups. SE = √(0.23 × 0.77 × 2/400) ≈ 0.02976."
      ],
      answer: "z ≈ 0,06/0,02976 ≈ 2,02 > 1,96. Bác bỏ H₀. B cao hơn 6 điểm phần trăm trong mẫu. Cần cân nhắc chi phí triển khai.",
      answerEn: "z ≈ 0.06/0.02976 ≈ 2.02 > 1.96. Reject H₀. B leads by 6 percentage points in the sample. Consider implementation costs."
    },
    {
      q: "Xưởng chỉ dừng dây chuyền khi bác bỏ H₀: tỷ lệ lỗi ≤ 2% để ủng hộ H₁: tỷ lệ lỗi > 2%. Mô tả hai loại sai lầm và tính lực kiểm định nếu xác suất sai lầm loại II tại tỷ lệ lỗi 4% là 0,15.",
      qEn: "A factory stops only when it rejects H₀: defect rate ≤ 2% in favour of H₁: rate > 2%. Describe both errors and find power if the type II error probability at a true rate of 4% is 0.15.",
      steps: [
        "Xét riêng tình huống dây chuyền đạt chuẩn và vượt ngưỡng.",
        "Loại I là dừng khi tỷ lệ lỗi không quá 2%. Loại II là tiếp tục khi tỷ lệ lỗi vượt 2%."
      ],
      stepsEn: [
        "Consider compliant and excessive defect rates separately.",
        "Type I means stopping at a rate of at most 2%. Type II means continuing above 2%."
      ],
      answer: "Tại tỷ lệ lỗi 4%, lực kiểm định là 1 − 0,15 = 85%. Đây là xác suất phát hiện vi phạm ở mức cụ thể đó.",
      answerEn: "At a 4% defect rate, power is 1 − 0.15 = 85%, the probability of detecting that particular violation."
    }
  ]
} satisfies Record<"basic" | "exam" | "adv", ScienceLayer["drill"][]>;
