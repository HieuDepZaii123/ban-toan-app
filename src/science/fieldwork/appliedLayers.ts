import type { ScienceLayer } from "../lessons.ts";
import type { ScienceId } from "../catalog.ts";
import type { Level } from "./types.ts";

export const appliedLayers = {
  "dinh-luong": {
    basic: {
      bits: ["Đặt rõ đại lượng, đơn vị, kỳ quan sát và mốc so sánh trước khi tính. Một tỉ lệ cần mẫu số khác 0.","Hai tỉ lệ 8% và 10% cách nhau 2 điểm phần trăm. Mức tăng tương đối so với 8% lại là 2/8 = 25%."],
      bitsEn: ["Specify the quantity, units, period and comparison base first. A ratio requires a nonzero denominator.","Rates of 8% and 10% differ by 2 percentage points. Relative to 8%, the increase is 2/8 = 25%."],
      drill: {
        q: "Tỉ lệ trả hàng giảm từ 5% xuống 4% với cùng cách đo. Mức giảm tuyệt đối và tương đối là bao nhiêu?",
        qEn: "With the same definition, the return rate drops from 5% to 4%. What are the absolute and relative decreases?",
        answer: "1 điểm phần trăm và 20%",
        answerEn: "1 percentage point and 20%",
        steps: ["Lấy 5 − 4 = 1 điểm phần trăm.","So với mốc 5%, phần giảm chiếm 1/5, tức 20%."],
        stepsEn: ["Subtract 5 − 4 = 1 percentage point.","Relative to the 5% base the decrease is 1/5, or 20%."],
      },
    },
    exam: {
      bits: ["Phân biệt độ phân tán của cả bộ dữ liệu với ước lượng từ mẫu. Với n quan sát độc lập cùng phân phối, phương sai hữu hạn và n ≥ 2, phương sai mẫu hiệu chỉnh chia tổng bình phương độ lệch cho n − 1.","Độ lệch chuẩn lấy căn không âm và có cùng đơn vị với quan sát. Chuỗi theo thời gian có thể phụ thuộc nhau, nên kiểm tra giả định trước khi suy rộng."],
      bitsEn: ["Distinguish population spread from a sample estimate. For n independent, identically distributed observations of finite variance and n ≥ 2, the corrected sample variance divides the sum of squared deviations by n − 1.","Standard deviation is the nonnegative square root, in the original units. Time observations may be dependent, so check assumptions before generalising."],
      drill: {
        q: "Ba sai số dự báo là −2, 0, 2 đơn vị. Tính độ lệch chuẩn mẫu dùng mẫu số n − 1.",
        qEn: "Forecast errors are −2, 0, 2 units. Find the sample standard deviation using n − 1.",
        answer: "2 đơn vị",
        answerEn: "2 units",
        steps: ["Trung bình 0, tổng bình phương độ lệch bằng 4 + 0 + 4 = 8.","Chia cho 3 − 1 được 4, lấy căn không âm được 2."],
        stepsEn: ["The mean is 0 and squared deviations sum to 4 + 0 + 4 = 8.","Divide by 3 − 1 to get 4 and take the nonnegative square root, 2."],
      },
    },
    adv: {
      bits: ["Phân tích độ nhạy thay một giả định, giữ các giả định còn lại. Nếu hai phương án có lợi ích phụ thuộc vào xác suất p, tìm ngưỡng làm hai kỳ vọng bằng nhau.","Xác suất thuộc [0, 1]. So sánh kỳ vọng giả định cùng thước đo và không phản ánh đầy đủ thiệt hại ở trường hợp xấu."],
      bitsEn: ["Sensitivity analysis varies one assumption while holding others fixed. If payoffs depend on probability p, solve for equal expected values.","Probabilities lie in [0, 1]. Comparing expectations assumes common units and does not fully describe downside risk."],
      drill: {
        q: "A được 12 điểm với xác suất p và mất 3 điểm nếu không. B chắc chắn được 3 điểm. Khi nào A có kỳ vọng cao hơn?",
        qEn: "A gains 12 points with probability p and loses 3 otherwise. B gains 3 for certain. When is A’s expectation higher?",
        answer: "0,4 < p ≤ 1",
        answerEn: "0.4 < p ≤ 1",
        steps: ["Kỳ vọng của A là 12p − 3(1 − p) = 15p − 3.","Giải 15p − 3 > 3 với p thuộc [0, 1]. Tại 0,4 hai kỳ vọng bằng nhau."],
        stepsEn: ["A has expectation 12p − 3(1 − p) = 15p − 3.","Solve 15p − 3 > 3 on [0, 1]. At 0.4 the expectations tie."],
      },
    },
  },
  "thuat-toan": {
    basic: {
      bits: ["Trước khi viết mã, ghi đầu vào, đầu ra và trường hợp nhỏ nhất. So sánh hai cách giải bằng số thao tác khi kích thước n tăng.","Duyệt từng phần tử một lần tốn thời gian tuyến tính nếu mỗi lượt có chi phí cố định. Duyệt mọi cặp khác vị trí với i < j cần n(n − 1)/2 lượt."],
      bitsEn: ["Specify inputs, outputs and the smallest case before coding. Compare methods by operation count as input size n grows.","One pass with constant work per item takes linear time. Visiting every distinct pair of positions with i < j takes n(n − 1)/2 iterations."],
      drill: {
        q: "Có 8 đội, mỗi cặp đấu đúng một trận. Vòng lặp xét i < j tạo bao nhiêu trận?",
        qEn: "Eight teams play each other once. How many games does a loop over i < j generate?",
        answer: "28 trận",
        answerEn: "28 games",
        steps: ["Mỗi đội có 7 đối thủ nên có 8 × 7 lượt nếu tính cả hai thứ tự.","Mỗi trận được kể hai lần, chia 2 được 28."],
        stepsEn: ["Each team has 7 opponents, giving 8 × 7 ordered pairings.","Each game occurs twice, so divide by 2 to get 28."],
      },
    },
    exam: {
      bits: ["Tìm kiếm nhị phân cần dãy đã sắp. Để tìm vị trí đầu tiên có giá trị ≥ x, giữ khoảng nửa mở [l, r) với l = 0, r = n.","Khi l < r, lấy m là phần nguyên của (l + r)/2. Nếu a[m] < x, đặt l = m + 1, nếu không đặt r = m. Mọi chỉ số trước l đã nhỏ hơn x và từ r trở đi đã đủ lớn. Kết thúc tại l = r, trả n nếu không có."],
      bitsEn: ["Binary search needs sorted data. To find the first value ≥ x, keep a half-open interval [l, r) starting at l = 0, r = n.","While l < r, take m as the floor of (l + r)/2. If a[m] < x set l = m + 1, else r = m. Values before l are below x and those from r onward qualify. Stop at l = r and return n if none qualify."],
      drill: {
        q: "Dãy [2, 4, 4, 9, 11] đánh số từ 0. Chỉ số đầu tiên có giá trị ≥ 4 là bao nhiêu?",
        qEn: "For [2, 4, 4, 9, 11] indexed from 0, what is the first index with value ≥ 4?",
        answer: "Chỉ số 1",
        answerEn: "Index 1",
        steps: ["Ở m = 2 rồi m = 1 đều gặp 4 nên r giảm từ 5 xuống 2 rồi 1.","Ở m = 0 gặp 2, tăng l lên 1. Hai cận trùng nhau, trả 1."],
        stepsEn: ["At m = 2 then m = 1 both values are 4, so r falls from 5 to 2 to 1.","At m = 0 the value 2 moves l to 1. The bounds meet, so return 1."],
      },
    },
    adv: {
      bits: ["Mô hình hóa công việc bằng đồ thị có hướng, cạnh u → v nghĩa là u phải xong trước v. Lấy dần đỉnh không còn tiền nhiệm, xóa các cạnh đi ra và cập nhật số tiền nhiệm.","Nếu còn đỉnh mà không lấy được đỉnh nào, lần ngược tiền nhiệm trong tập hữu hạn sẽ gặp lại một đỉnh, tức có chu trình. Nếu không có chu trình, thời điểm xong sớm nhất bằng thời lượng cộng thời điểm xong muộn nhất trong các tiền nhiệm, giả sử đủ người."],
      bitsEn: ["Model tasks as a directed graph where u → v means u precedes v. Repeatedly take a vertex with no remaining predecessors, remove outgoing edges and update predecessor counts.","If vertices remain but none can be taken, following predecessors in the finite set repeats a vertex, forming a cycle. Without cycles and with enough workers, earliest finish equals duration plus the latest predecessor finish."],
      drill: {
        q: "A mất 2 giờ. Sau A, B mất 4 giờ và C mất 3 giờ, làm song song được. D mất 1 giờ sau cả B và C. Khi nào hoàn tất sớm nhất?",
        qEn: "A takes 2 hours. After A, B takes 4 and C takes 3 in parallel. D takes 1 hour after both. What is the earliest completion time?",
        answer: "7 giờ",
        answerEn: "7 hours",
        steps: ["Sau A, B xong ở giờ thứ 6 và C ở giờ thứ 5.","D phải chờ cả hai. Tổng thời gian 2 + max(4, 3) + 1 = 7 giờ."],
        stepsEn: ["After A, B finishes at hour 6 and C at hour 5.","D waits for both. Total time is 2 + max(4, 3) + 1 = 7 hours."],
      },
    },
  },
  "lap-trinh-web": {
    basic: {
      bits: ["Tạo thư mục với index.html, style.css và app.js. HTML đặt cấu trúc, CSS trình bày và JavaScript xử lý thao tác. Dùng thẻ link để nạp CSS và script có defer để chạy sau khi phân tích HTML.","Mở index.html. Trong công cụ dành cho nhà phát triển, xem Elements để tìm phần tử, Console để đọc lỗi, Network để kiểm tra tệp. Khi so dung lượng, dùng cùng đơn vị và cùng cách đo."],
      bitsEn: ["Create index.html, style.css and app.js. HTML structures content, CSS styles it and JavaScript handles interaction. Load CSS with link and use a script with defer to run after HTML parsing.","Open index.html. In developer tools inspect Elements for nodes, Console for errors and Network for files. Compare sizes with the same units and measurement method."],
      drill: {
        q: "Ba tệp truyền lần đầu lần lượt 12, 18, 70 kB. Nếu giảm một nửa tệp cuối, tổng dung lượng giảm bao nhiêu phần trăm?",
        qEn: "Three files initially transfer 12, 18 and 70 kB. If the last is halved, by what percentage does total transfer fall?",
        answer: "35%",
        answerEn: "35%",
        steps: ["Ban đầu 100 kB. Tệp cuối giảm 35 kB.","Chia 35 cho 100, được 35% của toàn trang trong ví dụ này."],
        stepsEn: ["Initially 100 kB. The last file shrinks by 35 kB.","Divide 35 by 100 to get 35% of this example page."],
      },
    },
    exam: {
      bits: ["Vẽ thứ tự các yêu cầu. Các bước nối tiếp cộng thời gian. Các việc độc lập cùng bắt đầu và phải đợi đủ kết quả thì lấy thời gian lớn nhất, giả sử không tranh chấp tài nguyên.","Dùng Promise.all khi cần tất cả kết quả. Nếu một lời hứa bị từ chối, cả nhóm báo lỗi nhưng các việc còn lại không tự hủy. Đo thực tế trong Network để so với mô hình."],
      bitsEn: ["Draw request dependencies. Sequential durations add. Independent tasks starting together and all required take the maximum duration, assuming no resource contention.","Use Promise.all when all results are required. If one promise rejects the group rejects but the other operations are not automatically cancelled. Compare with timings in Network."],
      drill: {
        q: "Tải cấu hình mất 40 ms, sau đó hai yêu cầu song song mất 110 và 70 ms. Vẽ bảng sau cả hai mất 20 ms. Tổng lý tưởng là bao nhiêu?",
        qEn: "Configuration takes 40 ms, then parallel requests take 110 and 70 ms. Drawing the table after both takes 20 ms. What is the ideal total?",
        answer: "170 ms",
        answerEn: "170 ms",
        steps: ["Đoạn song song mất max(110, 70) = 110 ms.","Cộng 40 + 110 + 20 = 170 ms. Chạy nối tiếp sẽ là 240 ms."],
        stepsEn: ["The parallel stage takes max(110, 70) = 110 ms.","Add 40 + 110 + 20 = 170 ms. Sequential execution would take 240 ms."],
      },
    },
    adv: {
      bits: ["Đo độ trễ theo cùng một tuyến API và khoảng thời gian. Để mô tả phần chậm, dùng phân vị 95 theo quy ước hạng gần trên. Với n > 0, sắp tăng rồi lấy hạng nhỏ nhất ≥ 0,95n, đếm từ 1.","Báo cả số yêu cầu và tỉ lệ lỗi. Nếu chỉ xét yêu cầu thành công, nêu rõ vì bỏ lượt hết thời gian chờ có thể che mất vấn đề. Công cụ dùng nội suy có thể trả phân vị khác."],
      bitsEn: ["Measure latency for one API route over a fixed interval. To describe the slow end, use the nearest-rank 95th percentile. With n > 0 sort ascending and take the smallest rank ≥ 0.95n, counting from 1.","Report count and error rate too. If considering only successes, say so because excluding timeouts can hide issues. Interpolating tools can give different quantiles."],
      drill: {
        q: "20 yêu cầu đều thành công. 18 lượt mất 80 ms, một lượt 130 ms, một lượt 900 ms. Theo quy ước trên, p95 là bao nhiêu?",
        qEn: "All 20 requests succeed. 18 take 80 ms, one 130 ms and one 900 ms. Find p95 by the rule above.",
        answer: "130 ms",
        answerEn: "130 ms",
        steps: ["Hạng cần tìm là 0,95 × 20 = 19.","Hạng 19 mất 130 ms. Hạng 20 là cực đại 900 ms, vẫn cần điều tra riêng."],
        stepsEn: ["The requested rank is 0.95 × 20 = 19.","Rank 19 takes 130 ms. The maximum at rank 20 is 900 ms and still warrants investigation."],
      },
    },
  },
} satisfies Partial<Record<ScienceId, Record<Level, ScienceLayer>>>;
