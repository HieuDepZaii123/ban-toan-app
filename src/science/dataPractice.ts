import type { ScienceLayer } from "./lessons.ts";

export const dataAnalysisLayers: { basic: ScienceLayer; exam: ScienceLayer; adv: ScienceLayer } = {
  basic: {
    bits: [
      "Trung bình cộng là $\\bar x = \\dfrac{1}{n}\\sum_{i=1}^n x_i$ (với $n\\ge 1$), chịu ảnh hưởng của mọi giá trị. Trung vị là số đứng giữa sau khi xếp tăng (với dãy chẵn, lấy trung bình hai số giữa) nên ít bị kéo bởi điểm lệch xa.",
      "Khoảng biến thiên bằng $\\max - \\min$ (cùng đơn vị dữ liệu), yếu vị là giá trị xuất hiện nhiều nhất. Khi đọc biểu đồ cột, kiểm tra đơn vị trục và mốc 0 trước khi so sánh.",
      "Trước khi tổng hợp bảng, xác định một dòng đại diện cho gì (ví dụ một mã đơn), chuẩn hóa đơn vị, tách bản sao trùng hoàn toàn khỏi xung đột cùng mã khác giá trị.",
      "Phân biệt số $0$ đã xác nhận với ô trống (dữ liệu thiếu): không tự điền $0$ vào ô trống. Với tập mã hợp lệ $U\\ne\\emptyset$ và tập mã có số đo $V\\subseteq U$, độ phủ là $|V|/|U|$.",
      "Khi gộp tỉ lệ trên các nhóm rời nhau có kích thước $n_i>0$, dùng tỉ lệ gộp $p=\\dfrac{\\sum k_i}{\\sum n_i}$; không lấy trung bình cộng các tỉ lệ nhóm khi $n_i$ khác nhau.",
    ],
    bitsEn: [
      "The arithmetic mean $\\bar x = \\dfrac{1}{n}\\sum_{i=1}^n x_i$ ($n\\ge 1$) responds to every value. The median is the middle ordered value (averaging the two middle values when $n$ is even), so extreme values move it less.",
      "The range is $\\max - \\min$ in the original units, and the mode is the most frequent value. Check axis units and whether the axis starts at zero before comparing bars.",
      "Before summarising a table, define what one row represents (such as one order ID), standardise units and separate exact duplicate rows from conflicting values for the same ID.",
      "Distinguish a verified $0$ from a blank (missing) value: never impute $0$ silently. For nonempty valid IDs $U$ and measured IDs $V\\subseteq U$, coverage is $|V|/|U|$.",
      "To combine rates across disjoint groups of size $n_i>0$, compute the pooled rate $p=\\dfrac{\\sum k_i}{\\sum n_i}$ rather than averaging group percentages when $n_i$ differ.",
    ],
    drill: {
      qEn: "Find the mean and median of 2, 4, 4, 6, 9.",
      answerEn: "Mean 5, median 4",
      stepsEn: ["The five numbers sum to 25, so the mean is 5.", "The middle value is 4."],
      q: "Dãy 2, 4, 4, 6, 9. Trung bình và trung vị?",
      answer: "Trung bình 5, trung vị 4",
      steps: ["Tổng 25, có 5 số, trung bình 5.", "Số giữa là 4."],
    },
    extraDrills: [
      {
        q: "Bảng giao hàng ghi 5 dòng: A: 10 phút, A: 10 phút, B: 0 phút (đã xác nhận), C: trống, D: 14 phút. Tính độ phủ và trung bình thời gian giao sau khi bỏ bản sao trùng và giữ số 0 hợp lệ.",
        qEn: "A delivery log has 5 rows: A: 10 min, A: 10 min, B: 0 min (verified), C: blank, D: 14 min. Find coverage and mean delivery time after removing the exact duplicate and keeping the verified zero.",
        steps: [
          "Có 4 mã đơn duy nhất là A, B, C, D ($|U|=4$). Bỏ 1 bản sao trùng của A, không tự điền 0 cho C.",
          "Có 3 mã có số đo hợp lệ ($10, 0, 14$), nên $|V|=3$ và độ phủ là $3/4 = 75\\%$.",
          "Trung bình trên $V$ là $(10+0+14)/3 = 8$ phút. Nếu điền nhầm 0 cho C thì trung bình bị kéo xuống 6 phút.",
        ],
        stepsEn: [
          "There are 4 distinct IDs A, B, C, D ($|U|=4$). Drop the exact duplicate of A and do not impute zero for C.",
          "Three IDs have verified measurements ($10, 0, 14$), so $|V|=3$ and coverage is $3/4 = 75\\%$.",
          "The mean over $V$ is $(10+0+14)/3 = 8$ min. Imputing zero for C would falsely pull it down to 6 min.",
        ],
        answer: "Độ phủ 75%, trung bình 8 phút",
        answerEn: "Coverage 75%, mean 8 min",
      },
      {
        q: "Ca sáng giao đúng hẹn 18/20 đơn (90%), ca tối giao đúng hẹn 42/80 đơn (52,5%). Tính tỉ lệ đúng hẹn gộp của cả ngày và so sánh với trung bình cộng hai tỉ lệ ca.",
        qEn: "The morning shift delivers 18/20 orders on time (90%) and the evening shift delivers 42/80 (52.5%). Find the pooled daily on-time rate and compare it with the unweighted average of the two shift rates.",
        steps: [
          "Cộng riêng số đơn đúng hẹn $18+42=60$ và tổng số đơn $20+80=100$.",
          "Tỉ lệ gộp cả ngày là $60/100 = 60\\%$.",
          "Trung bình cộng $(90\\%+52{,}5\\%)/2 = 71{,}25\\%$ bị sai vì ca sáng chỉ chiếm 20% tổng số đơn nhưng bị gán trọng số 50%.",
        ],
        stepsEn: [
          "Add on-time counts $18+42=60$ and total orders $20+80=100$ separately.",
          "The pooled daily rate is $60/100 = 60\\%$.",
          "The unweighted average $(90\\%+52.5\\%)/2 = 71.25\\%$ misweights the smaller morning shift at 50% instead of 20%.",
        ],
        answer: "60% (thấp hơn 11,25 điểm phần trăm so với trung bình cộng 71,25%)",
        answerEn: "60% (11.25 percentage points below the unweighted average 71.25%)",
      },
      {
        q: "Một quán ghi 6 hóa đơn (nghìn đồng): 35, 40, 40, 45, 50, 290. Tính trung bình và trung vị; đại lượng nào mô tả tốt hơn mức chi tiêu của một khách thông thường?",
        qEn: "Six cafe bills (thousand VND) are 35, 40, 40, 45, 50, 290. Find the mean and median; which better describes a typical customer bill?",
        steps: [
          "Tổng là $35+40+40+45+50+290 = 500$, chia 6 được trung bình $\\approx 83{,}33$ nghìn đồng.",
          "Dãy đã sắp có hai số giữa là 40 và 45, nên trung vị là $(40+45)/2 = 42{,}5$ nghìn đồng.",
          "Hóa đơn 290 nghìn kéo trung bình lên gần gấp đôi phần lớn đơn; trung vị 42,5 nghìn mô tả đơn thông thường tốt hơn (và vẫn báo riêng hóa đơn lớn).",
        ],
        stepsEn: [
          "The sum is $35+40+40+45+50+290 = 500$, giving a mean of about $83.33$ thousand VND.",
          "In the sorted list, the two middle values are 40 and 45, so the median is $(40+45)/2 = 42.5$ thousand VND.",
          "The 290 bill pulls the mean above five of the six bills; the median 42.5 thousand VND better describes a typical order (while reporting the large order separately).",
        ],
        answer: "Trung bình ≈ 83,33 nghìn; trung vị 42,5 nghìn (nên dùng trung vị)",
        answerEn: "Mean ≈ 83.33 thousand; median 42.5 thousand (use median)",
      },
    ],
  },
  exam: {
    bits: [
      "Phương sai quần thể: $\\sigma^2 = \\dfrac{1}{n}\\sum (x_i-\\bar x)^2$. Khi ước lượng từ mẫu gồm $n\\ge 2$ quan sát độc lập, dùng phương sai mẫu hiệu chỉnh $s^2 = \\dfrac{1}{n-1}\\sum (x_i-\\bar x)^2$.",
      "Độ lệch chuẩn là căn bậc hai không âm của phương sai nên giữ nguyên đơn vị gốc của dữ liệu (khác đơn vị bình phương của phương sai).",
      "Tứ phân vị (quy ước tách hai nửa với $n\\ge 4$, bỏ số giữa khi $n$ lẻ): lấy trung vị nửa dưới làm $Q_1$, nửa trên làm $Q_3$, khoảng tứ phân vị $\\mathrm{IQR}=Q_3-Q_1$.",
      "Hàng rào thăm dò Tukey là $[Q_1-1{,}5\\,\\mathrm{IQR},\\; Q_3+1{,}5\\,\\mathrm{IQR}]$. Giá trị ngoài khoảng cần rà lại xem do lỗi đo hay hiện tượng thật, không tự động xóa. Ghi rõ quy ước khi đối chiếu phần mềm.",
      "Nối bảng SQL 1–nhiều: nối trực tiếp theo khóa sẽ nhân bản tổng tiền đơn theo số dòng chi tiết. Hãy gom bảng con theo khóa (`GROUP BY`) rồi `LEFT JOIN` và đối chiếu tổng số mã và tổng tiền.",
    ],
    bitsEn: [
      "For a nonempty population, variance is $\\sigma^2 = \\dfrac{1}{n}\\sum (x_i-\\bar x)^2$. For a sample of $n\\ge 2$ independent observations, use the corrected sample variance $s^2 = \\dfrac{1}{n-1}\\sum (x_i-\\bar x)^2$.",
      "The standard deviation is the nonnegative square root of the variance, keeping the original measurement units rather than squared units.",
      "Quartiles (half-split convention for $n\\ge 4$, excluding the middle item when $n$ is odd): $Q_1$ and $Q_3$ are the medians of the lower and upper halves, and $\\mathrm{IQR}=Q_3-Q_1$.",
      "Tukey exploratory fences are $[Q_1-1.5\\,\\mathrm{IQR},\\; Q_3+1.5\\,\\mathrm{IQR}]$. Investigate flagged values as potential errors or genuine events instead of deleting them blindly; state your quartile convention.",
      "One-to-many SQL joins repeat order totals on every item row. Aggregate the child table by key first (`GROUP BY`), then `LEFT JOIN` and reconcile ID counts and totals.",
    ],
    drill: {
      qEn: "Find the population variance of 2, 4, 6.",
      answerEn: "$8/3$",
      stepsEn: ["The mean is 4.", "Squared deviations are 4, 0, 4.", "Divide the sum 8 by 3 to obtain $8/3$."],
      q: "Phương sai quần thể của 2, 4, 6.",
      answer: "$8/3$",
      steps: ["Trung bình 4.", "Bình phương độ lệch: 4, 0, 4.", "Tổng 8, chia 3 được $8/3$."],
    },
    extraDrills: [
      {
        q: "Bốn sai số cân (gam) từ một mẫu độc lập là $-3, -1, 1, 3$. Tính phương sai mẫu hiệu chỉnh $s^2$ và độ lệch chuẩn mẫu $s$.",
        qEn: "Four weighing errors (grams) from an independent sample are $-3, -1, 1, 3$. Find the corrected sample variance $s^2$ and sample standard deviation $s$.",
        steps: [
          "Trung bình mẫu $\\bar x = (-3-1+1+3)/4 = 0$ g.",
          "Tổng bình phương độ lệch là $(-3)^2+(-1)^2+1^2+3^2 = 20\\ \\mathrm{g}^2$.",
          "Chia cho $n-1 = 3$ được $s^2 = 20/3 \\approx 6{,}67\\ \\mathrm{g}^2$, suy ra $s = \\sqrt{20/3} \\approx 2{,}58$ g.",
        ],
        stepsEn: [
          "The sample mean is $\\bar x = (-3-1+1+3)/4 = 0$ g.",
          "The sum of squared deviations is $(-3)^2+(-1)^2+1^2+3^2 = 20\\ \\mathrm{g}^2$.",
          "Dividing by $n-1=3$ gives $s^2 = 20/3 \\approx 6.67\\ \\mathrm{g}^2$ and $s = \\sqrt{20/3} \\approx 2.58$ g.",
        ],
        answer: "$s^2 = 20/3\\ \\mathrm{g}^2$, $s \\approx 2{,}58\\ \\mathrm{g}$",
        answerEn: "$s^2 = 20/3\\ \\mathrm{g}^2$, $s \\approx 2.58\\ \\mathrm{g}$",
      },
      {
        q: "Thời gian xử lý 9 yêu cầu (giây): 4, 5, 6, 7, 8, 9, 10, 11, 28. Tìm $Q_1, Q_3$, $\\mathrm{IQR}$ và hàng rào trên theo quy ước tách hai nửa; 28 có bị gắn cờ không?",
        qEn: "Nine request times (seconds) are 4, 5, 6, 7, 8, 9, 10, 11, 28. Using the half-split rule, find $Q_1$, $Q_3$, $\\mathrm{IQR}$ and the upper fence; is 28 flagged?",
        steps: [
          "Với $n=9$ lẻ, bỏ số giữa là 8. Nửa dưới `4, 5, 6, 7` cho $Q_1 = (5+6)/2 = 5{,}5$; nửa trên `9, 10, 11, 28` cho $Q_3 = (10+11)/2 = 10{,}5$.",
          "Khoảng tứ phân vị $\\mathrm{IQR} = 10{,}5 - 5{,}5 = 5$ giây.",
          "Hàng rào trên là $10{,}5 + 1{,}5 \\times 5 = 18$ giây. Vì $28 > 18$, giá trị 28 bị gắn cờ để kiểm tra lại.",
        ],
        stepsEn: [
          "With odd $n=9$, omit the middle value 8. Lower half `4, 5, 6, 7` gives $Q_1 = (5+6)/2 = 5.5$; upper half `9, 10, 11, 28` gives $Q_3 = (10+11)/2 = 10.5$.",
          "The interquartile range is $\\mathrm{IQR} = 10.5 - 5.5 = 5$ seconds.",
          "The upper fence is $10.5 + 1.5 \\times 5 = 18$ seconds. Since $28 > 18$, 28 is flagged for investigation.",
        ],
        answer: "$Q_1 = 5{,}5$; $Q_3 = 10{,}5$; $\\mathrm{IQR} = 5$; hàng rào trên $18$ s (28 bị gắn cờ)",
        answerEn: "$Q_1 = 5.5$; $Q_3 = 10.5$; $\\mathrm{IQR} = 5$; upper fence $18$ s (28 is flagged)",
      },
      {
        q: "Bảng `orders` có 3 đơn: O1 (120 nghìn), O2 (120 nghìn), O3 (80 nghìn). Bảng `items` có 3 dòng cho O1, 2 dòng cho O2, 0 dòng cho O3. Tính tổng tiền thu được nếu dùng `INNER JOIN` trực tiếp, nếu dùng nhầm `SUM(DISTINCT amount)`, và tổng đúng.",
        qEn: "Table `orders` has 3 orders: O1 (120k), O2 (120k), O3 (80k). Table `items` has 3 lines for O1, 2 for O2 and 0 for O3. Find the total returned by a raw `INNER JOIN`, by `SUM(DISTINCT amount)`, and the true total.",
        steps: [
          "`INNER JOIN` trực tiếp tạo 3 dòng cho O1 và 2 dòng cho O2, đồng thời bỏ mất O3: tổng sai là $3\\times 120 + 2\\times 120 = 600$ nghìn.",
          "`SUM(DISTINCT amount)` gộp nhầm hai đơn khác mã O1 và O2 vì cùng 120 nghìn: cho $120 + 80 = 200$ nghìn (hoặc 120 nếu thiếu O3).",
          "Gom `items` theo mã đơn rồi `LEFT JOIN` từ `orders` giữ nguyên mỗi đơn một lần: tổng đúng là $120 + 120 + 80 = 320$ nghìn.",
        ],
        stepsEn: [
          "A raw `INNER JOIN` produces 3 rows for O1, 2 for O2 and drops O3: $3\\times 120 + 2\\times 120 = 600$k.",
          "`SUM(DISTINCT amount)` wrongly collapses distinct orders O1 and O2 that share the 120k price: $120 + 80 = 200$k (or 120k if O3 was dropped).",
          "Pre-aggregating `items` by order ID and using `LEFT JOIN` from `orders` keeps each order once: true total is $120 + 120 + 80 = 320$k.",
        ],
        answer: "INNER JOIN trực tiếp: 600 nghìn; SUM(DISTINCT): 200 nghìn (120 nếu kèm INNER JOIN); Tổng đúng: 320 nghìn",
        answerEn: "Raw INNER JOIN: 600k; SUM(DISTINCT): 200k (120k with INNER JOIN); True total: 320k",
      },
    ],
  },
  adv: {
    bits: [
      "Một điểm lệch xa kéo trung bình, trung vị có thể đứng yên hơn. Khi đọc biểu đồ, nhìn đơn vị trục trước khi so sánh; khi chuẩn hóa so sánh vị trí tương đối, dùng $z=(x-\\bar x)/s$ (với $s>0$).",
      "Nghịch lý Simpson: hai nhóm có cơ cấu tầng khác nhau có thể đảo chiều xếp hạng khi gộp chung. Chuẩn hóa bằng cùng trọng số không âm $\\sum w_i=1$: $p^*=\\sum w_i p_i$ (mỗi nhóm phải có dữ liệu ở mọi tầng có $w_i>0$).",
      "Trên Oxy, với $x$ không đồng nhất ($\\sum(x_i-\\bar x)^2>0$), đường hồi quy bình phương tối thiểu $\\hat y = a + bx$ có hệ số góc $b=\\dfrac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}$ và hệ số tự do $a=\\bar y-b\\bar x$.",
      "Phần dư là $e_i=y_i-\\hat y_i$ (cùng đơn vị $y$), thỏa $\\sum e_i=0$ khi mô hình có hệ số tự do $a$. Khi $\\sum(y_i-\\bar y)^2>0$, hệ số xác định $R^2 = 1 - \\dfrac{\\sum e_i^2}{\\sum(y_i-\\bar y)^2}$ nằm trong $[0,1]$.",
      "Vẽ phần dư $e_i$ theo $x_i$: dạng cong gợi ý thiếu thành phần phi tuyến, độ mở hình phễu gợi ý phương sai sai số thay đổi. Không ngoại suy xa ngoài miền $x$ đã quan sát và không đồng nhất $R^2$ cao với nhân quả.",
    ],
    bitsEn: [
      "An extreme observation can move the mean more than the median. Check axis units before comparing bars, and use $z=(x-\\bar x)/s$ ($s>0$) for relative position in standard deviation units.",
      "Simpson’s paradox: differing stratum mixes can reverse a pooled comparison even when one group leads in every stratum. Standardise using common nonnegative weights $\\sum w_i=1$ via $p^*=\\sum w_i p_i$ (requiring observations in every positively weighted stratum).",
      "On the xy plane, when $x$ varies ($\\sum(x_i-\\bar x)^2>0$), the least-squares line $\\hat y = a + bx$ has slope $b=\\dfrac{\\sum(x_i-\\bar x)(y_i-\\bar y)}{\\sum(x_i-\\bar x)^2}$ and intercept $a=\\bar y-b\\bar x$.",
      "Residuals are $e_i=y_i-\\hat y_i$ (in $y$’s units) and sum to zero when an intercept $a$ is included. When $\\sum(y_i-\\bar y)^2>0$, $R^2 = 1 - \\dfrac{\\sum e_i^2}{\\sum(y_i-\\bar y)^2} \\in [0,1]$.",
      "Plot residuals $e_i$ against $x_i$: curvature signals a missing nonlinear term and a funnel signals changing variance. Avoid extrapolating far beyond the observed $x$ range and do not equate high $R^2$ with causation.",
    ],
    drill: {
      qEn: "Find the median of 1, 2, 3, 100.",
      answerEn: "$2.5$",
      stepsEn: ["The middle values are 2 and 3.", "The median is $(2+3)/2=2.5$.", "The value 100 pulls the mean up to 26.5."],
      q: "Trung vị của 1, 2, 3, 100.",
      answer: "$2{,}5$",
      steps: ["Hai số giữa là 2 và 3.", "Trung vị $(2+3)/2=2{,}5$.", "Trung bình 26,5 bị 100 kéo đi."],
    },
    extraDrills: [
      {
        q: "Nhóm X xử lý đúng hạn 18/20 ca dễ và 20/80 ca khó. Nhóm Y xử lý đúng hạn 64/80 ca dễ và 4/20 ca khó. Tính tỉ lệ gộp của mỗi nhóm và tỉ lệ chuẩn hóa theo cơ cấu chuẩn 50% dễ – 50% khó.",
        qEn: "Team X resolves 18/20 easy and 20/80 hard tickets on time. Team Y resolves 64/80 easy and 4/20 hard tickets on time. Find each team’s pooled rate and its standardised rate under a 50% easy / 50% hard mix.",
        steps: [
          "Tỉ lệ gộp: X đạt $(18+20)/100 = 38\\%$, còn Y đạt $(64+4)/100 = 68\\%$ nên gộp lại Y cao hơn.",
          "Trong từng tầng, X đều thắng Y: ca dễ $90\\% > 80\\%$ ($18/20$ vs $64/80$); ca khó $25\\% > 20\\%$ ($20/80$ vs $4/20$).",
          "Với cơ cấu chuẩn 50/50: $p^*_X = 0{,}5\\times 90\\% + 0{,}5\\times 25\\% = 57{,}5\\%$; $p^*_Y = 0{,}5\\times 80\\% + 0{,}5\\times 20\\% = 50\\%$.",
        ],
        stepsEn: [
          "Pooled rates: X has $(18+20)/100 = 38\\%$ and Y has $(64+4)/100 = 68\\%$, so Y looks higher overall.",
          "Within each stratum, X leads Y: easy tickets $90\\% > 80\\%$; hard tickets $25\\% > 20\\%$.",
          "Under a common 50/50 mix: $p^*_X = 0.5\\times 90\\% + 0.5\\times 25\\% = 57.5\\%$, while $p^*_Y = 0.5\\times 80\\% + 0.5\\times 20\\% = 50\\%$.",
        ],
        answer: "Gộp: X 38%, Y 68%; Chuẩn hóa 50/50: X 57,5%, Y 50%",
        answerEn: "Pooled: X 38%, Y 68%; 50/50 standardised: X 57.5%, Y 50%",
      },
      {
        q: "Với 4 điểm $(1, 3), (2, 5), (3, 7), (4, 13)$, khớp đường bình phương tối thiểu $\\hat y = a + bx$. Tính $b, a$, phần dư tại $x=4$ và $R^2$.",
        qEn: "Fit a least-squares line $\\hat y = a + bx$ to $(1, 3), (2, 5), (3, 7), (4, 13)$. Find $b$, $a$, the residual at $x=4$ and $R^2$.",
        steps: [
          "Trung bình $\\bar x = 2{,}5$, $\\bar y = 7$. Độ lệch $x$: $-1{,}5; -0{,}5; 0{,}5; 1{,}5$ cho $\\sum(x_i-\\bar x)^2 = 5$. Độ lệch $y$: $-4; -2; 0; 6$.",
          "Tử số $\\sum(x_i-\\bar x)(y_i-\\bar y) = (-1{,}5)(-4)+(-0{,}5)(-2)+0{,}5(0)+1{,}5(6) = 16$, nên $b = 16/5 = 3{,}2$ và $a = 7 - 3{,}2\\times 2{,}5 = -1$.",
          "Tại $x=4$, $\\hat y = -1 + 3{,}2(4) = 11{,}8$ nên phần dư $e_4 = 13 - 11{,}8 = 1{,}2$. Tổng bình phương phần dư $\\mathrm{SSE} = 0{,}8^2+(-0{,}4)^2+(-1{,}6)^2+1{,}2^2 = 4{,}8$ trên $\\mathrm{SST} = 56$, suy ra $R^2 = 1 - 4{,}8/56 = 32/35 \\approx 91{,}43\\%$.",
        ],
        stepsEn: [
          "Means are $\\bar x = 2.5$, $\\bar y = 7$. Deviations in $x$ are $-1.5, -0.5, 0.5, 1.5$, giving $\\sum(x_i-\\bar x)^2 = 5$; deviations in $y$ are $-4, -2, 0, 6$.",
          "The cross-product sum is $(-1.5)(-4)+(-0.5)(-2)+0.5(0)+1.5(6) = 16$, so $b = 16/5 = 3.2$ and $a = 7 - 3.2\\times 2.5 = -1$.",
          "At $x=4$, $\\hat y = -1 + 3.2(4) = 11.8$, so $e_4 = 13 - 11.8 = 1.2$. With $\\mathrm{SSE} = 4.8$ and $\\mathrm{SST} = 56$, $R^2 = 1 - 4.8/56 = 32/35 \\approx 91.43\\%$.",
        ],
        answer: "$\\hat y = -1 + 3{,}2x$; $e_4 = 1{,}2$; $R^2 = 32/35 \\approx 91{,}43\\%$",
        answerEn: "$\\hat y = -1 + 3.2x$; $e_4 = 1.2$; $R^2 = 32/35 \\approx 91.43\\%$",
      },
      {
        q: "Khớp tiền điện ($y$, nghìn đồng) theo nhiệt độ ($x$, °C) trong miền $20\\text{--}34^\\circ\\text{C}$ được $R^2 = 0{,}92$, nhưng phần dư theo thứ tự $x$ tăng là $+35, -18, -34, -15, +32$. Nêu hai lý do không nên dùng thẳng đường này để dự báo ở $45^\\circ\\text{C}$.",
        qEn: "A line relating electricity bills ($y$, thousand VND) to temperature ($x$, °C) across $20\\text{--}34^\\circ\\text{C}$ has $R^2 = 0.92$, yet residuals in increasing order of $x$ are $+35, -18, -34, -15, +32$. Give two reasons not to use it to predict at $45^\\circ\\text{C}$.",
        steps: [
          "Dấu phần dư tạo hình chữ U ($+ \\to - \\to +$) cho thấy mối liên hệ thực tế có độ cong phi tuyến dù $R^2$ cao; mô hình tuyến tính đánh giá thấp ở hai đầu.",
          "Nhiệt độ $45^\\circ\\text{C}$ nằm xa ngoài miền dữ liệu quan sát $20\\text{--}34^\\circ\\text{C}$; ngoại suy tuyến tính có thể sai lệch rất lớn khi hành vi dùng điện hoặc công suất điều hòa bão hòa.",
        ],
        stepsEn: [
          "The U-shaped residual signs ($+ \\to - \\to +$) show systematic nonlinear curvature despite the high $R^2$; a line underpredicts at both ends.",
          "A temperature of $45^\\circ\\text{C}$ lies far outside the observed $20\\text{--}34^\\circ\\text{C}$ range; extrapolating linearly can fail sharply if usage patterns or cooling capacity change.",
        ],
        answer: "Phần dư dạng chữ U cho thấy thiếu số hạng phi tuyến, và 45 °C là ngoại suy ngoài miền quan sát 20–34 °C",
        answerEn: "U-shaped residuals indicate nonlinearity, and 45 °C extrapolates outside the observed 20–34 °C range",
      },
    ],
  },
};
