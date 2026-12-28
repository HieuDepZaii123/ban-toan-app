type Copy = {
  title: string;
  question: string;
  steps: [string, string, string];
  output: string;
};

export const projects: { study: string; vi: Copy; en: Copy }[] = [
  {
    study: "ineq-r-amgm",
    vi: {
      title: "Thiết kế vườn rau",
      question: "Với 24 m rào bao quanh bốn cạnh, vườn chữ nhật nào có diện tích lớn nhất?",
      steps: [
        "Vẽ các phương án có chiều rộng 2, 4 và 6 m. Tính chiều dài và diện tích.",
        "Gọi một cạnh là $x$ mét với $0<x<12$. Viết $x(12-x)$ thành hiệu của 36 và một bình phương.",
        "Dùng điều kiện xảy ra dấu bằng để chứng minh phương án tối ưu. Thử lại với 30 m rào.",
      ],
      output: "Bản vẽ đúng tỉ lệ và chứng minh cho cả hai chiều dài rào.",
    },
    en: {
      title: "Design a vegetable garden",
      question: "Which rectangular garden has the largest area with 24 m of fencing on all four sides?",
      steps: [
        "Sketch widths of 2, 4 and 6 m. Calculate each length and area.",
        "Let one side measure $x$ metres with $0<x<12$. Express $x(12-x)$ as 36 minus a square.",
        "Use the equality case to prove optimality. Repeat with 30 m of fencing.",
      ],
      output: "A scale drawing and a proof for both fence lengths.",
    },
  },
  {
    study: "ana-r-dist",
    vi: {
      title: "Tìm đường ngắn nhất ra bờ kênh",
      question: "Từ kho $A(2,5)$ đến bờ kênh thẳng $y=2x-4$, đi theo hướng nào là ngắn nhất?",
      steps: [
        "Vẽ bản đồ, mỗi đơn vị ứng với 100 m. Giả sử địa hình phẳng và không có vật cản.",
        "Tìm chân đường vuông góc từ A xuống bờ kênh. Kiểm tra tọa độ bằng phương trình bờ kênh.",
        "Dùng định lý Pythagore để so với mọi điểm khác trên bờ. Nếu chỉ được ra bờ tại $(2,0)$ hoặc $(4,4)$ thì sao?",
      ],
      output: "Bản đồ đánh dấu các lối đi và bảng so sánh độ dài theo mét.",
    },
    en: {
      title: "Find the shortest route to a canal",
      question: "Which direction gives the shortest path from depot $A(2,5)$ to the straight bank $y=2x-4$?",
      steps: [
        "Draw a map with 100 m per unit. Assume flat ground with no obstacles.",
        "Find the foot of the perpendicular from A to the bank. Check its coordinates against the line equation.",
        "Use the Pythagorean theorem to compare with every other point on the bank. What if access is limited to $(2,0)$ and $(4,4)$?",
      ],
      output: "A route map and a table comparing distances in metres.",
    },
  },
  {
    study: "prob-r-lln",
    vi: {
      title: "Nhật ký gieo xúc xắc",
      question: "Gieo thêm có luôn làm tần suất mặt 6 gần $1/6$ hơn?",
      steps: [
        "Dự đoán trước rồi mô phỏng ba chuỗi độc lập, mỗi chuỗi 120 lần gieo xúc xắc cân đối độc lập.",
        "Sau 12, 30, 60 và 120 lần, chia số lần ra mặt 6 tích lũy cho số lần đã gieo. Ghi độ lệch tuyệt đối so với $1/6$.",
        "Tìm đoạn có độ lệch tăng. Để bác bỏ chữ “luôn”, xét thêm trường hợp có đúng một mặt 6 sau 6 lần rồi lần thứ 7 ra mặt 1.",
      ],
      output: "Đồ thị ba đường và một phản ví dụ giải thích vì sao độ lệch có thể tăng.",
    },
    en: {
      title: "Keep a dice journal",
      question: "Does rolling again always bring the proportion of sixes closer to $1/6$?",
      steps: [
        "Make a prediction. Simulate three independent runs of 120 independent rolls of a fair die.",
        "At rolls 12, 30, 60 and 120, divide the cumulative count of sixes by the number of rolls. Record the absolute difference from $1/6$.",
        "Look for an increase. To test ‘always’, consider exactly one six in the first six rolls followed by a one on roll seven.",
      ],
      output: "A three-line graph and a counterexample explaining why the error can grow.",
    },
  },
  {
    study: "prob-r-bayes",
    vi: {
      title: "Kiểm tra bộ lọc thư rác",
      question: "Trong số thư bị gắn cờ, bao nhiêu phần trăm thật sự là thư rác?",
      steps: [
        "Lập hai hộp thư giả định, mỗi hộp 10 000 thư, với tỉ lệ thư rác lần lượt là 1% và 20%.",
        "Bộ lọc phát hiện 90% thư rác và gắn cờ nhầm 2% thư thường. Lập bảng hai chiều cho từng hộp.",
        "Chia số thư rác bị phát hiện cho tổng số thư bị gắn cờ. Kiểm tra hộp đầu có 90 cờ đúng và 198 cờ nhầm.",
      ],
      output: "Hai bảng và lời giải thích vì sao cùng bộ lọc lại cho hai kết quả khác nhau.",
    },
    en: {
      title: "Audit a spam filter",
      question: "What percentage of flagged messages are actually spam?",
      steps: [
        "Model two inboxes of 10,000 messages each, with spam rates of 1% and 20% respectively.",
        "The filter flags 90% of spam and 2% of legitimate mail. Build a two-way table for each inbox.",
        "Divide correctly flagged spam by all flagged messages. Check for 90 correct flags and 198 false alarms in the first inbox.",
      ],
      output: "Two tables and an explanation of why the same filter gives different results.",
    },
  },
  {
    study: "int-r-mid",
    vi: {
      title: "Đo diện tích bằng hình chữ nhật",
      question: "Khi tăng gấp đôi số dải, sai số quy tắc trung điểm thay đổi thế nào?",
      steps: [
        "Chia đoạn $[0,1]$ thành $n$ phần bằng nhau. Lấy chiều cao mỗi hình chữ nhật bằng giá trị $x^2$ tại trung điểm.",
        "Với $n=2,4,8$, cộng diện tích và so với $1/3$. Kiểm tra tổng đầu bằng $5/16$.",
        "Đoán tỉ số hai sai số liên tiếp. Với $n$ nguyên dương, chứng minh bằng cách khai triển tổng các bình phương $(2k-1)^2$ từ $k=1$ đến $n$.",
      ],
      output: "Hình chia dải, bảng sai số và công thức sai số theo số dải.",
    },
    en: {
      title: "Measure area with rectangles",
      question: "How does doubling the number of strips affect the midpoint error?",
      steps: [
        "Split $[0,1]$ into $n$ equal parts. Set each rectangle’s height to the value of $x^2$ at its midpoint.",
        "For $n=2,4,8$, sum the areas and compare with $1/3$. Check that the first sum is $5/16$.",
        "Predict the ratio of successive errors. For positive integers $n$, prove it by expanding the sum of $(2k-1)^2$ from $k=1$ to $n$.",
      ],
      output: "A strip diagram, an error table and an error formula in terms of the strip count.",
    },
  },
  {
    study: "seq-r-geom",
    vi: {
      title: "Dự đoán độ cao bóng nảy",
      question: "Một tỉ lệ cố định có dự đoán được độ cao lần nảy thứ tư?",
      steps: [
        "Dùng số liệu minh họa theo cm gồm độ cao thả 160 và bốn đỉnh nảy 120, 90, 66, 48. Che số đo cuối.",
        "Tính ba tỉ số liên tiếp. Dùng trung bình cộng của chúng nhân với 66 để dự đoán đỉnh thứ tư.",
        "Mở số đo cuối, tính sai số tuyệt đối và so với dự đoán chỉ dùng tỉ số gần nhất. Nêu một nguồn sai số khi đo thật.",
      ],
      output: "Đồ thị độ cao, hai dự đoán và nhận xét về giới hạn của mô hình từ một chuỗi ngắn.",
    },
    en: {
      title: "Predict a ball’s bounce height",
      question: "Can a constant ratio predict the fourth rebound height?",
      steps: [
        "Use sample heights in cm, starting at 160 and rebounding to 120, 90, 66 and 48. Hide the last reading.",
        "Compute the first three successive ratios. Multiply their arithmetic mean by 66 to predict the fourth peak.",
        "Reveal the final reading. Compare the absolute error with that of a prediction using only the latest ratio. Identify one possible measurement error.",
      ],
      output: "A height graph, two predictions and a discussion of what one short series can establish.",
    },
  },
  {
    study: "quad-r-locus",
    vi: {
      title: "Theo dấu đỉnh parabol",
      question: "Đỉnh của $y=x^2+bx+1$ chạy trên đường nào?",
      steps: [
        "Lập bảng với b từ −3 đến 3.",
        "Hoàn thành bình phương để tìm tọa độ đỉnh.",
        "Khử b và chứng minh mọi điểm trên đường đều đạt được."
      ],
      output: "Đồ thị quỹ tích và chứng minh hai chiều."
    },
    en: {
      title: "Trace a parabola’s vertex",
      question: "Which curve contains the vertices of $y=x^2+bx+1$?",
      steps: [
        "Tabulate b from −3 to 3.",
        "Complete the square to locate each vertex.",
        "Eliminate b and prove every point on the curve is attained."
      ],
      output: "A locus plot and a two-way proof."
    }
  },
  {
    study: "exp-r-double",
    vi: {
      title: "Kiểm tra quy tắc 72",
      question: "Ước lượng thời gian gấp đôi sai bao nhiêu?",
      steps: [
        "Giả sử tăng trưởng đều 3%, 6%, 12% mỗi kỳ.",
        "Với r là số phần trăm, so 72/r với $\\ln 2/\\ln(1+r/100)$.",
        "Tính sai số tuyệt đối và làm tròn thời gian thật lên kỳ nguyên."
      ],
      output: "Bảng sai số cho ba tốc độ."
    },
    en: {
      title: "Test the rule of 72",
      question: "How accurate is the doubling estimate?",
      steps: [
        "Assume constant growth of 3%, 6% and 12% per period.",
        "For percentage number r compare 72/r with $\\ln 2/\\ln(1+r/100)$.",
        "Compute absolute errors and round exact durations up to whole periods."
      ],
      output: "An error table for three rates."
    }
  },
  {
    study: "trig-r-double",
    vi: {
      title: "Góc phun tối ưu",
      question: "Góc nào tối đa hóa $2\\sin x\\cos x$?",
      steps: [
        "Dùng mô hình tầm xa chuẩn hóa trên đoạn 0° đến 90°.",
        "Tính mỗi 15° và ghép các góc phụ nhau.",
        "Dùng công thức góc đôi chứng minh cực đại."
      ],
      output: "Đồ thị và lập luận về góc tối ưu."
    },
    en: {
      title: "Optimal spray angle",
      question: "What maximises $2\\sin x\\cos x$?",
      steps: [
        "Model normalised range from 0° to 90°.",
        "Sample every 15° and pair complementary angles.",
        "Prove the maximum with the double-angle identity."
      ],
      output: "A plot and proof of the best angle."
    }
  },
  {
    study: "lim-r-cool",
    vi: {
      title: "Cốc trà nguội",
      question: "Khi nào trà cách nhiệt độ phòng dưới 1°C?",
      steps: [
        "Giả sử phòng 25°C, trà 85°C và chênh lệch giảm nửa mỗi 5 phút.",
        "Lập dãy nhiệt độ sau mỗi 5 phút.",
        "Tìm mốc đo đầu tiên đạt yêu cầu và chứng minh giới hạn."
      ],
      output: "Đường nhiệt độ và thời điểm đo."
    },
    en: {
      title: "Cooling tea",
      question: "When is tea within 1°C of room temperature?",
      steps: [
        "Start at 85°C in a 25°C room and halve the gap every five minutes.",
        "List temperatures at five-minute intervals.",
        "Find the first qualifying reading and prove the limit."
      ],
      output: "A cooling curve and observation time."
    }
  },
  {
    study: "deriv-r-apex",
    vi: {
      title: "Đỉnh quỹ đạo",
      question: "Bóng ở trên 10 m trong bao lâu?",
      steps: [
        "Xét độ cao $20t-5t^2$ mét từ lúc ném đến khi chạm đất, t tính bằng giây.",
        "Dùng đạo hàm tìm đỉnh.",
        "Giải bất phương trình độ cao rồi đối chiếu tính đối xứng."
      ],
      output: "Đồ thị có đánh dấu khoảng thời gian."
    },
    en: {
      title: "Flight apex",
      question: "How long is a ball above 10 m?",
      steps: [
        "Use height $20t-5t^2$ metres from launch to landing, with t in seconds.",
        "Find the peak by differentiation.",
        "Solve the height inequality and check symmetry."
      ],
      output: "A plot marking the time interval."
    }
  },
  {
    study: "surv-r-cubic",
    vi: {
      title: "Đếm giao điểm",
      question: "Khi nào $x^3-3x=m$ có ba nghiệm thực phân biệt?",
      steps: [
        "Vẽ đồ thị và thử m bằng −3, −2, 0, 2, 3.",
        "Tìm hai điểm cực trị bằng đạo hàm.",
        "Dùng tính đơn điệu và giới hạn, xét riêng tiếp xúc."
      ],
      output: "Bảng số nghiệm theo m."
    },
    en: {
      title: "Count intersections",
      question: "When does $x^3-3x=m$ have three distinct real roots?",
      steps: [
        "Plot the curve for levels −3, −2, 0, 2, 3.",
        "Find both turning points by differentiation.",
        "Use monotonicity and limits, handling tangencies separately."
      ],
      output: "A root count by level."
    }
  },
  {
    study: "vec-r-dot",
    vi: {
      title: "Thiết kế góc vuông",
      question: "Những vectơ nào vuông góc với (3,4)?",
      steps: [
        "Thử các vectơ (4,−3), (1,1), (−8,6).",
        "Giải 3x + 4y = 0, loại vectơ không.",
        "Tìm vectơ tọa độ nguyên ngắn nhất bằng tính chia hết."
      ],
      output: "Bản vẽ và chứng minh độ dài nhỏ nhất."
    },
    en: {
      title: "Build a right angle",
      question: "Which vectors are perpendicular to (3,4)?",
      steps: [
        "Try (4,−3), (1,1), (−8,6).",
        "Solve 3x + 4y = 0 excluding zero.",
        "Use divisibility to find a shortest integer vector."
      ],
      output: "A drawing and minimum length proof."
    }
  },
  {
    study: "shp-r-tet",
    vi: {
      title: "Gấp tứ diện",
      question: "Chiều cao tứ diện đều phụ thuộc cạnh ra sao?",
      steps: [
        "Vẽ hình khai triển cạnh 6 cm và gấp thử.",
        "Dùng trọng tâm tam giác đáy và Pythagore để tính chiều cao.",
        "Đổi cạnh thành 12 cm và so tỉ số thể tích."
      ],
      output: "Hình khai triển và phép tính hai thể tích."
    },
    en: {
      title: "Fold a tetrahedron",
      question: "How does edge length affect regular tetrahedron height?",
      steps: [
        "Draw and fold a net with 6 cm edges.",
        "Use the base centroid and Pythagoras to find the height.",
        "Double the edge and compare volumes."
      ],
      output: "A net and two volume calculations."
    }
  },
  {
    study: "cmb-r-sym",
    vi: {
      title: "Chọn đội trực",
      question: "Chọn 3 trong 8 có khác loại 5 trong 8 về số cách?",
      steps: [
        "Đánh số 8 người và viết ba đội mẫu.",
        "Ghép mỗi đội với nhóm còn lại.",
        "Chứng minh phép ghép đảo được rồi tính số đội."
      ],
      output: "Sơ đồ ghép và phép đếm."
    },
    en: {
      title: "Pick a duty team",
      question: "Does choosing 3 of 8 give as many options as excluding 5?",
      steps: [
        "Label eight people and list three sample teams.",
        "Pair each team with its complement.",
        "Prove reversibility and count the teams."
      ],
      output: "A pairing diagram and count."
    }
  },
  {
    study: "thong-ke-r-scale",
    vi: {
      title: "Đổi đơn vị đo",
      question: "Đổi mét sang cm làm phương sai thay đổi thế nào?",
      steps: [
        "Dùng ba độ dài 1, 2, 4 m.",
        "Tính phương sai chia cho 3 trong hai đơn vị.",
        "Chứng minh quy luật cho hệ số đổi đơn vị dương bất kỳ."
      ],
      output: "Bảng kèm đơn vị bình phương."
    },
    en: {
      title: "Change units",
      question: "How does converting metres to cm affect variance?",
      steps: [
        "Use lengths 1, 2 and 4 m.",
        "Compute both variances dividing by 3.",
        "Prove the rule for any positive scale factor."
      ],
      output: "A table with squared units."
    }
  },
  {
    study: "la-r-det",
    vi: {
      title: "Biến dạng ô lưới",
      question: "Khi nào phép biến đổi làm mất diện tích?",
      steps: [
        "Ánh xạ (x,y) thành (2x+y,x+ay).",
        "Vẽ ảnh hình vuông đơn vị với a bằng 0, 1/2 và 2.",
        "So diện tích với trị tuyệt đối của định thức và giải thích trường hợp suy biến."
      ],
      output: "Ba hình và điều kiện suy biến."
    },
    en: {
      title: "Transform a grid",
      question: "When does a map collapse area?",
      steps: [
        "Map (x,y) to (2x+y,x+ay).",
        "Plot the unit square image for a equal to 0, 1/2 and 2.",
        "Compare area with the absolute determinant and explain collapse."
      ],
      output: "Three diagrams and a singularity condition."
    }
  },
  {
    study: "ca-r-geom",
    vi: {
      title: "Ngưỡng sai số chuỗi",
      question: "Cần bao nhiêu số hạng để sai số dưới 0,001?",
      steps: [
        "Xét chuỗi hình học bắt đầu bằng 1 với công bội 1/2 và −1/2.",
        "Tính tổng riêng cho 5 và 10 số hạng.",
        "Dùng phần dư chính xác để tìm số hạng tối thiểu cho mỗi chuỗi."
      ],
      output: "Bảng sai số và chứng minh tính tối thiểu."
    },
    en: {
      title: "Series accuracy",
      question: "How many terms give error below 0.001?",
      steps: [
        "Start at 1 with ratios 1/2 and −1/2.",
        "Compute partial sums with 5 and 10 terms.",
        "Use exact remainders to find both minimum counts."
      ],
      output: "An error table and minimality proof."
    }
  },
  {
    study: "pa-r-bernoulli",
    vi: {
      title: "Trung bình của biến chỉ báo",
      question: "Vì sao trung bình của kết quả 0 và 1 chính là tần suất thành công?",
      steps: ["Thử p bằng 0, 0,5 và 1.", "Ghi số lần thành công trong 20 lần thử.", "So sánh trung bình mẫu với kỳ vọng p."],
      output: "Bảng kết quả và giải thích chênh lệch."
    },
    en: {
      title: "Mean of an indicator",
      question: "Why does the mean of zeroes and ones equal the success rate?",
      steps: ["Try p equal to 0, 0.5 and 1.", "Record successes in 20 trials.", "Compare the sample mean with the expectation p."],
      output: "A table and an explanation of the differences."
    }
  },
  {
    study: "pa-r-variance",
    vi: {
      title: "Hai đồng xu có cùng phương sai",
      question: "Hai đồng xu có xác suất ra mặt ngửa khác nhau thì khi nào hai biến chỉ báo mặt ngửa có cùng phương sai?",
      steps: [
        "Gọi hai xác suất là p và q trong đoạn [0,1], với p khác q.",
        "Tính phương sai của mỗi biến nhận giá trị 1 khi ngửa và 0 khi sấp.",
        "Phân tích hiệu hai phương sai thành nhân tử và kiểm tra hai đầu mút."
      ],
      output: "Điều kiện cần và đủ kèm một cặp xác suất minh họa."
    },
    en: {
      title: "Two coins with equal variance",
      question: "When do two coins with different probabilities of heads have equal variances for their heads indicators?",
      steps: [
        "Let p and q be distinct probabilities in [0,1].",
        "Find the variance of each indicator, scoring heads as 1 and tails as 0.",
        "Factor the difference of the variances and check the endpoints."
      ],
      output: "A necessary and sufficient condition and one example pair."
    }
  },
  {
    study: "pa-r-binomial",
    vi: {
      title: "Độ biến động số lần thành công",
      question: "Với 20 phép thử Bernoulli độc lập cùng xác suất p, khi nào phương sai tổng lớn nhất?",
      steps: [
        "Thử p bằng 0, 0,2, 0,5, 0,8 và 1.",
        "Cộng phương sai các biến chỉ báo và giải thích vai trò độc lập.",
        "Hoàn thành bình phương trên đoạn [0,1]."
      ],
      output: "Đồ thị và chứng minh cực đại."
    },
    en: {
      title: "Variability in success counts",
      question: "When is variance largest for 20 independent Bernoulli trials with common probability p?",
      steps: [
        "Try p values 0, 0.2, 0.5, 0.8 and 1.",
        "Sum indicator variances and explain independence.",
        "Complete the square on [0,1]."
      ],
      output: "A graph and maximum proof."
    }
  },
];
