import type { Pair } from "./compute.ts";

export type Task = "number" | "class" | "cluster" | "anomaly" | "recommend" | "sequence" | "decide" | "generate" | "reduce";
export type Level = 1 | 2 | 3;
type Drill = { q: string; answer: string; steps: string[]; qEn: string; answerEn: string; stepsEn: string[] };
/** Một dòng đối chiếu bằng sympy: lhs và rhs là biểu thức sympy, op mặc định là bằng nhau. */
export type Verify = { lhs: string; rhs: string; op?: ">" };

export type Algorithm = {
  id: string;
  title: Pair;
  tasks: Task[];
  /** Mức dễ giải thích, lượng dữ liệu cần, tốc độ: 1 thấp, 3 cao. */
  fit: { explain: Level; data: Level; speed: Level };
  story: Pair;
  idea: Pair;
  /** Công thức KaTeX; cặp [vi, en] khi có chữ trong công thức. */
  math: string | Pair;
  mathNote: Pair;
  example: Pair;
  strengths: Pair[];
  weaknesses: Pair[];
  cost: Pair;
  data: Pair;
  fails: Pair;
  use: Pair[];
  avoid: Pair;
  drill: Drill;
  verify: Verify[];
};

export const taskNames: Record<Task, Pair> = {
  number: ["Dự đoán một con số", "Predict a number"],
  class: ["Phân loại có nhãn", "Classify with labels"],
  cluster: ["Chia nhóm khi chưa có nhãn", "Group without labels"],
  anomaly: ["Tìm điểm bất thường", "Spot anomalies"],
  recommend: ["Gợi ý và giỏ hàng", "Recommend and basket analysis"],
  sequence: ["Chuỗi thời gian và văn bản", "Time series and sequences"],
  decide: ["Ra quyết định qua thử và sai", "Decide by trial and error"],
  generate: ["Sinh dữ liệu mới", "Generate new data"],
  reduce: ["Giảm chiều và xếp hạng", "Reduce dimensions and rank"],
};

export const algorithms: Algorithm[] = [
  {
    id: "lasso",
    title: ["Lasso và Elastic Net", "Lasso and Elastic Net"],
    tasks: ["number"],
    fit: { explain: 3, data: 2, speed: 3 },
    story: [
      "Chị Mai bán trà sữa online và có 40 cột số liệu: tiền quảng cáo, giá, màu ly, thời tiết, số video ngắn… Chị muốn biết cột nào thật sự kéo doanh số. Lasso giống người dọn tủ quần áo: cái gì không dùng tới thì bỏ hẳn.",
      "Mai sells bubble tea online and has 40 data columns: ad spend, price, cup colour, weather, short videos… She wants to know which ones really drive sales. Lasso is like clearing a wardrobe: what you never use goes out entirely.",
    ],
    idea: [
      "Vẫn là hồi quy tuyến tính, nhưng cộng thêm “tiền phạt” bằng tổng trị tuyệt đối các hệ số. Muốn giữ một đặc trưng, nó phải giảm sai số nhiều hơn tiền phạt. Đặc trưng yếu bị đưa về đúng 0. Elastic Net trộn phạt của Lasso với phạt bình phương của Ridge để không vứt bừa một trong hai cột gần giống nhau.",
      "It is still linear regression, plus a penalty equal to the sum of absolute coefficients. A feature stays only if it cuts error by more than its penalty; weak ones become exactly 0. Elastic Net mixes Lasso’s penalty with Ridge’s squared penalty so it does not randomly drop one of two near-identical columns.",
    ],
    math: "\\min_w\\ \\tfrac12\\|y-Xw\\|^2+\\lambda\\|w\\|_1,\\qquad w_j=\\operatorname{sign}(z_j)\\max(|z_j|-\\lambda,0)",
    mathNote: [
      "Công thức bên phải đúng khi các cột của $X$ trực chuẩn; $z_j$ là hệ số bình phương nhỏ nhất. Đây là “ngưỡng mềm”: trừ bớt $\\lambda$, nếu qua 0 thì dừng ở 0. Ridge chỉ chia: $w_j=z_j/(1+\\lambda)$, nên không bao giờ về đúng 0.",
      "The right-hand formula holds when the columns of $X$ are orthonormal; $z_j$ is the least-squares coefficient. This is soft thresholding: subtract $\\lambda$ and stop at 0. Ridge only divides, $w_j=z_j/(1+\\lambda)$, so it never reaches exactly 0.",
    ],
    example: [
      "Hệ số chưa phạt $z=(3;\\,-1{,}5;\\,0{,}5)$, chọn $\\lambda=1$. Lasso cho $(2;\\,-0{,}5;\\,0)$: cột thứ ba bị loại. Ridge với cùng $\\lambda$ cho $(1{,}5;\\,-0{,}75;\\,0{,}25)$: mọi cột đều còn.",
      "Unpenalised coefficients $z=(3,\\,-1.5,\\,0.5)$ with $\\lambda=1$. Lasso gives $(2,\\,-0.5,\\,0)$: the third column is removed. Ridge with the same $\\lambda$ gives $(1.5,\\,-0.75,\\,0.25)$: every column stays.",
    ],
    strengths: [
      ["Tự chọn đặc trưng, mô hình gọn và dễ đọc.", "Selects features itself, giving a small readable model."],
      ["Chống quá khớp khi số cột nhiều gần bằng số dòng.", "Fights overfitting when columns approach the number of rows."],
      ["Huấn luyện nhanh, có thư viện ở mọi ngôn ngữ.", "Fast to train, available in every language."],
    ],
    weaknesses: [
      ["Hai cột gần giống nhau thì Lasso giữ một cột khá tùy tiện.", "With two near-identical columns, Lasso keeps one rather arbitrarily."],
      ["Vẫn là mô hình tuyến tính, bỏ lỡ quan hệ cong nếu không tự tạo đặc trưng.", "Still linear; misses curved relationships unless you build features."],
      ["Phải chuẩn hóa dữ liệu, nếu không cột có đơn vị lớn bị phạt nhẹ hơn.", "Needs standardised data, otherwise large-unit columns are penalised less."],
    ],
    cost: ["Mỗi lượt hạ tọa độ tốn $O(np)$ với $n$ dòng, $p$ cột; dự đoán $O(p)$.", "Each coordinate-descent pass costs $O(np)$ for $n$ rows and $p$ columns; prediction is $O(p)$."],
    data: ["Từ vài chục dòng đã dùng được; hợp cả khi $p>n$.", "Works from a few dozen rows, even when $p>n$."],
    fails: ["Khi quan hệ thật là phi tuyến mạnh, hoặc khi các cột tương quan cao mà ta cần giữ cả nhóm (khi đó dùng Elastic Net).", "When the true relationship is strongly nonlinear, or correlated columns must be kept together (use Elastic Net then)."],
    use: [
      ["Tìm vài chỉ số thật sự ảnh hưởng doanh số trong hàng chục cột.", "Find the few metrics that really move sales among dozens."],
      ["Chọn gen liên quan bệnh khi có hàng nghìn gen và vài trăm bệnh nhân.", "Pick disease-related genes from thousands with a few hundred patients."],
      ["Mô hình chấm điểm tín dụng cần giải thích cho khách.", "Credit scoring that must be explained to customers."],
    ],
    avoid: ["Ảnh, âm thanh hay văn bản thô: quan hệ quá phức tạp cho mô hình tuyến tính.", "Raw images, audio or text: too complex for a linear model."],
    drill: {
      q: "Đặc trưng đã trực chuẩn có hệ số chưa phạt $z=(3;\\,-1{,}5;\\,0{,}5)$. Với $\\lambda=1$, Lasso cho hệ số nào? Đặc trưng nào bị loại?",
      steps: ["Ngưỡng mềm: giảm trị tuyệt đối đi $\\lambda=1$, giữ dấu, không xuống dưới 0.", "$|3|-1=2$, $|-1{,}5|-1=0{,}5$ nên giữ dấu âm, $|0{,}5|-1<0$ nên về 0."],
      answer: "$w=(2;\\,-0{,}5;\\,0)$, loại đặc trưng thứ ba.",
      qEn: "Orthonormal features have unpenalised coefficients $z=(3,\\,-1.5,\\,0.5)$. With $\\lambda=1$, what does Lasso give, and which feature is dropped?",
      stepsEn: ["Soft threshold: reduce each absolute value by $\\lambda=1$, keep the sign, never go below 0.", "$|3|-1=2$, $|-1.5|-1=0.5$ keeps its minus sign, $|0.5|-1<0$ becomes 0."],
      answerEn: "$w=(2,\\,-0.5,\\,0)$; the third feature is dropped.",
    },
    verify: [
      { lhs: "Max(3-1,0)", rhs: "2" },
      { lhs: "-Max(Rational(3,2)-1,0)", rhs: "-Rational(1,2)" },
      { lhs: "Max(Rational(1,2)-1,0)", rhs: "0" },
      { lhs: "3/(1+1)", rhs: "Rational(3,2)" },
    ],
  },
  {
    id: "perceptron",
    title: ["Perceptron", "Perceptron"],
    tasks: ["class"],
    fit: { explain: 3, data: 2, speed: 3 },
    story: [
      "Năm 1958, Frank Rosenblatt dựng một cỗ máy to bằng tủ lạnh học phân biệt hình bên trái với bên phải. Nó là “ông tổ” của mạng nơ-ron hôm nay: một nơ-ron duy nhất, sai đâu sửa đó.",
      "In 1958 Frank Rosenblatt built a fridge-sized machine that learned to tell left shapes from right ones. It is the ancestor of today’s neural networks: a single neuron that fixes itself whenever it is wrong.",
    ],
    idea: [
      "Vẽ một đường thẳng chia hai nhóm. Gặp điểm bị xếp sai thì xoay và dời đường thẳng về phía điểm đó một chút. Lặp lại cho đến khi không còn điểm sai.",
      "Draw a line splitting two groups. When a point is on the wrong side, rotate and shift the line slightly towards it. Repeat until nothing is wrong.",
    ],
    math: ["\\text{nếu } y_i(w\\cdot x_i+b)\\le0:\\quad w\\leftarrow w+\\eta\\,y_i x_i,\\quad b\\leftarrow b+\\eta\\,y_i", "\\text{if } y_i(w\\cdot x_i+b)\\le0:\\quad w\\leftarrow w+\\eta\\,y_i x_i,\\quad b\\leftarrow b+\\eta\\,y_i"],
    mathNote: [
      "Nhãn $y_i\\in\\{-1;1\\}$. Định lý Novikoff: nếu dữ liệu tách được với lề $\\gamma$ và mọi điểm nằm trong hình cầu bán kính $R$, số lần sửa không quá $(R/\\gamma)^2$.",
      "Labels are $y_i\\in\\{-1,1\\}$. Novikoff’s theorem: if the data are separable with margin $\\gamma$ and lie in a ball of radius $R$, there are at most $(R/\\gamma)^2$ updates.",
    ],
    example: [
      "Bắt đầu $w=(0;0)$, $b=0$, $\\eta=1$. Điểm $x=(2;1)$ nhãn $+1$ cho $y(w\\cdot x+b)=0\\le0$ nên sửa: $w=(2;1)$, $b=1$. Điểm $(-1;-2)$ nhãn $-1$: $w\\cdot x+b=-3$, nhân nhãn được $3>0$, đã đúng nên giữ nguyên.",
      "Start at $w=(0,0)$, $b=0$, $\\eta=1$. Point $x=(2,1)$ with label $+1$ gives $y(w\\cdot x+b)=0\\le0$, so update: $w=(2,1)$, $b=1$. Point $(-1,-2)$ with label $-1$: $w\\cdot x+b=-3$, times the label is $3>0$, already right, no change.",
    ],
    strengths: [
      ["Cực đơn giản, vài dòng mã, chạy được cả trên vi điều khiển.", "Extremely simple, a few lines of code, runs on a microcontroller."],
      ["Học trực tuyến: thêm từng mẫu mới mà không cần học lại từ đầu.", "Learns online: add one sample at a time without retraining."],
      ["Là viên gạch để hiểu mạng nơ-ron nhiều lớp.", "The building block for understanding deep networks."],
    ],
    weaknesses: [
      ["Không bao giờ dừng nếu dữ liệu không tách được bằng đường thẳng.", "Never stops if the data are not linearly separable."],
      ["Không cho xác suất, chỉ cho đúng hoặc sai.", "Gives no probability, only a yes or no."],
      ["Đường thẳng cuối phụ thuộc thứ tự mẫu, không phải đường “an toàn” nhất như SVM.", "The final line depends on sample order and is not the safest line as in SVM."],
    ],
    cost: ["$O(np)$ mỗi lượt duyệt; dự đoán $O(p)$.", "$O(np)$ per pass; prediction $O(p)$."],
    data: ["Ít dữ liệu cũng được, miễn là hai nhóm tách được.", "Little data is fine as long as the classes are separable."],
    fails: ["Bài XOR: bốn điểm ở bốn góc, hai nhóm chéo nhau. Không đường thẳng nào tách được.", "The XOR problem: four corner points in crossed groups. No line can separate them."],
    use: [
      ["Bài nhập môn để dạy cách mô hình tự sửa sai.", "A first lesson in how models correct themselves."],
      ["Lọc thư đơn giản trên thiết bị yếu, cập nhật từng thư.", "Simple message filtering on weak devices, updated per message."],
    ],
    avoid: ["Bài có ranh giới cong hoặc cần xác suất để ra quyết định (dùng hồi quy logistic, SVM hay mạng nơ-ron).", "Curved boundaries or decisions that need probabilities (use logistic regression, SVM or a neural network)."],
    drill: {
      q: "Perceptron bắt đầu với $w=(0;0)$, $b=0$, $\\eta=1$. Duyệt lần lượt $x_1=(2;1)$ nhãn $+1$ rồi $x_2=(-1;-2)$ nhãn $-1$. Tìm $w$, $b$ sau hai điểm.",
      steps: ["Tại $x_1$: $y(w\\cdot x+b)=0\\le0$ nên sửa $w=(2;1)$, $b=1$.", "Tại $x_2$: $-1\\cdot(2\\cdot(-1)+1\\cdot(-2)+1)=3>0$ nên giữ nguyên."],
      answer: "$w=(2;1)$, $b=1$.",
      qEn: "A perceptron starts at $w=(0,0)$, $b=0$, $\\eta=1$. It visits $x_1=(2,1)$ with label $+1$, then $x_2=(-1,-2)$ with label $-1$. Find $w$ and $b$ after both points.",
      stepsEn: ["At $x_1$: $y(w\\cdot x+b)=0\\le0$, so update to $w=(2,1)$, $b=1$.", "At $x_2$: $-1\\cdot(2\\cdot(-1)+1\\cdot(-2)+1)=3>0$, so no change."],
      answerEn: "$w=(2,1)$, $b=1$.",
    },
    verify: [{ lhs: "-(2*(-1)+1*(-2)+1)", rhs: "3" }],
  },
  {
    id: "adaboost",
    title: ["AdaBoost", "AdaBoost"],
    tasks: ["class"],
    fit: { explain: 2, data: 2, speed: 2 },
    story: [
      "Một lớp học nhóm có ba bạn học lực trung bình. Bạn đầu làm bài, bạn sau tập trung chữa những câu bạn trước sai, bạn thứ ba lại chữa câu hai bạn trước cùng sai. Khi nộp, ý kiến bạn giỏi hơn được tính nặng hơn. Năm 2001, ý tưởng này giúp máy ảnh tìm khuôn mặt theo thời gian thực (Viola–Jones).",
      "Three average students form a study group. The first answers, the second focuses on the first one’s mistakes, the third on mistakes both still make. When they submit, the stronger voice counts more. In 2001 this idea let cameras find faces in real time (Viola–Jones).",
    ],
    idea: [
      "Ghép nhiều luật yếu, mỗi luật chỉ hơn đoán mò một chút. Sau mỗi vòng, mẫu bị đoán sai được tăng trọng số để luật tiếp theo chú ý. Luật nào ít sai thì có tiếng nói $\\alpha$ lớn trong phiếu bầu cuối.",
      "Combine many weak rules, each only slightly better than guessing. After every round the misclassified samples gain weight so the next rule pays attention. Rules with fewer errors get a larger vote $\\alpha$ in the final ballot.",
    ],
    math: "\\alpha_t=\\tfrac12\\ln\\frac{1-\\varepsilon_t}{\\varepsilon_t},\\qquad D_{t+1}(i)\\propto D_t(i)\\,e^{-\\alpha_t y_i h_t(x_i)},\\qquad H(x)=\\operatorname{sign}\\sum_t\\alpha_t h_t(x)",
    mathNote: [
      "$\\varepsilon_t$ là tổng trọng số các mẫu luật $h_t$ đoán sai. Sau khi chuẩn hóa, nhóm mẫu sai luôn chiếm đúng một nửa tổng trọng số mới.",
      "$\\varepsilon_t$ is the total weight of samples that rule $h_t$ gets wrong. After normalising, the wrong samples always hold exactly half of the new total weight.",
    ],
    example: [
      "10 tin nhắn, mỗi tin trọng số $0{,}1$. Luật “có chữ trúng thưởng” sai 3 tin: $\\varepsilon=0{,}3$, $\\alpha=\\tfrac12\\ln\\tfrac73\\approx0{,}42$. Mỗi tin sai lên $\\tfrac16$, mỗi tin đúng xuống $\\tfrac1{14}$.",
      "Ten messages, each weighted $0.1$. The rule “contains the word prize” gets three wrong: $\\varepsilon=0.3$, $\\alpha=\\tfrac12\\ln\\tfrac73\\approx0.42$. Each wrong message rises to $\\tfrac16$, each right one falls to $\\tfrac1{14}$.",
    ],
    strengths: [
      ["Biến các luật rất đơn giản thành bộ phân loại mạnh.", "Turns very simple rules into a strong classifier."],
      ["Ít tham số cần chỉnh: chủ yếu là số vòng.", "Few settings: mainly the number of rounds."],
      ["Thường ít quá khớp hơn người ta tưởng khi tăng số vòng.", "Often overfits less than expected as rounds grow."],
    ],
    weaknesses: [
      ["Rất nhạy với nhãn sai và điểm ngoại lai vì cứ tăng trọng số cho chúng.", "Very sensitive to wrong labels and outliers because it keeps upweighting them."],
      ["Các vòng chạy nối tiếp nên khó song song hóa.", "Rounds run in sequence, so it is hard to parallelise."],
      ["Trên bảng dữ liệu lớn, gradient boosting hiện đại thường chính xác hơn.", "On large tables, modern gradient boosting is usually more accurate."],
    ],
    cost: ["$T$ vòng, mỗi vòng huấn luyện một luật yếu; với gốc cây (stump) khoảng $O(np\\log n)$ mỗi vòng.", "$T$ rounds, each training one weak learner; about $O(np\\log n)$ per round for stumps."],
    data: ["Vài trăm đến vài chục nghìn mẫu có nhãn sạch.", "A few hundred to tens of thousands of cleanly labelled samples."],
    fails: ["Khi nhiều nhãn bị gán sai: AdaBoost dồn hết sức vào đúng những mẫu sai đó.", "When many labels are wrong: AdaBoost throws all its effort at exactly those samples."],
    use: [
      ["Phát hiện khuôn mặt trong camera giá rẻ.", "Face detection on cheap cameras."],
      ["Lọc tin nhắn lừa đảo bằng nhiều dấu hiệu nhỏ.", "Flagging scam messages from many small clues."],
      ["Bài học để hiểu ý tưởng “học từ lỗi của mô hình trước”.", "A lesson in learning from the previous model’s mistakes."],
    ],
    avoid: ["Dữ liệu nhiều nhiễu nhãn, như khảo sát tự khai.", "Data with noisy labels, such as self-reported surveys."],
    drill: {
      q: "10 mẫu có trọng số bằng nhau. Một luật yếu đoán sai 3 mẫu. Tính $\\alpha$ và trọng số mới của mỗi mẫu sai, mỗi mẫu đúng.",
      steps: ["$\\varepsilon=3\\cdot0{,}1=0{,}3$, $\\alpha=\\tfrac12\\ln\\tfrac{0{,}7}{0{,}3}=\\tfrac12\\ln\\tfrac73$.", "Mẫu sai nhân $e^{\\alpha}=\\sqrt{7/3}$, mẫu đúng nhân $e^{-\\alpha}$, rồi chia cho tổng.", "Tổng trọng số nhóm sai thành $\\tfrac12$, chia cho 3 mẫu; nhóm đúng $\\tfrac12$ chia cho 7 mẫu."],
      answer: "$\\alpha=\\tfrac12\\ln\\tfrac73\\approx0{,}42$; mẫu sai $\\tfrac16$, mẫu đúng $\\tfrac1{14}$.",
      qEn: "Ten samples have equal weight. A weak rule gets three wrong. Find $\\alpha$ and the new weight of each wrong and each right sample.",
      stepsEn: ["$\\varepsilon=3\\cdot0.1=0.3$, $\\alpha=\\tfrac12\\ln\\tfrac{0.7}{0.3}=\\tfrac12\\ln\\tfrac73$.", "Wrong samples multiply by $e^{\\alpha}=\\sqrt{7/3}$, right ones by $e^{-\\alpha}$, then divide by the total.", "The wrong group now holds $\\tfrac12$, shared by 3 samples; the right group $\\tfrac12$ shared by 7."],
      answerEn: "$\\alpha=\\tfrac12\\ln\\tfrac73\\approx0.42$; wrong samples $\\tfrac16$, right samples $\\tfrac1{14}$.",
    },
    verify: [
      { lhs: "log((1-Rational(3,10))/Rational(3,10))/2", rhs: "log(Rational(7,3))/2" },
      { lhs: "Rational(1,10)*sqrt(Rational(7,3))/(3*Rational(1,10)*sqrt(Rational(7,3))+7*Rational(1,10)*sqrt(Rational(3,7)))", rhs: "Rational(1,6)" },
      { lhs: "Rational(1,10)*sqrt(Rational(3,7))/(3*Rational(1,10)*sqrt(Rational(7,3))+7*Rational(1,10)*sqrt(Rational(3,7)))", rhs: "Rational(1,14)" },
    ],
  },
  {
    id: "dbscan",
    title: ["DBSCAN · phân cụm theo mật độ", "DBSCAN · density clustering"],
    tasks: ["cluster", "anomaly"],
    fit: { explain: 3, data: 2, speed: 2 },
    story: [
      "Một ứng dụng giao đồ ăn có bản đồ hàng nghìn đơn. Quản lý muốn biết đâu là “điểm nóng” để đặt bếp mới, nhưng không biết trước có bao nhiêu điểm nóng, và vài đơn lẻ ở ngoại ô không nên kéo lệch kết quả.",
      "A food-delivery app has a map of thousands of orders. The manager wants hot spots for a new kitchen but does not know how many there are, and a few lone suburban orders should not distort the answer.",
    ],
    idea: [
      "Điểm nào có đủ hàng xóm trong bán kính $\\varepsilon$ là điểm lõi. Cụm lan từ điểm lõi sang các điểm lõi gần nó, giống vết dầu loang. Điểm không thuộc vết loang nào là nhiễu. Không cần nói trước số cụm.",
      "A point with enough neighbours within radius $\\varepsilon$ is a core point. Clusters spread from core to nearby core points like an oil stain. Points no stain reaches are noise. You never choose the number of clusters.",
    ],
    math: ["N_\\varepsilon(p)=\\{q:\\ \\|p-q\\|\\le\\varepsilon\\},\\qquad p\\ \\text{là điểm lõi}\\iff|N_\\varepsilon(p)|\\ge\\text{minPts}", "N_\\varepsilon(p)=\\{q:\\ \\|p-q\\|\\le\\varepsilon\\},\\qquad p\\ \\text{is a core point}\\iff|N_\\varepsilon(p)|\\ge\\text{minPts}"],
    mathNote: [
      "Điểm biên nằm trong vùng của một điểm lõi nhưng tự nó không đủ hàng xóm. Hai tham số $\\varepsilon$ và minPts quyết định thế nào là “đông”.",
      "A border point lies in a core point’s neighbourhood without enough neighbours of its own. The two settings $\\varepsilon$ and minPts define what “crowded” means.",
    ],
    example: [
      "Các điểm trên trục số $1,2,3,7,8,9,15$ với $\\varepsilon=1{,}5$, minPts $=3$ (tính cả chính nó). Điểm 2 có hàng xóm $\\{1;2;3\\}$ nên là lõi, kéo 1 và 3 vào cụm. Tương tự 8 tạo cụm $\\{7;8;9\\}$. Điểm 15 đứng một mình nên là nhiễu.",
      "Points $1,2,3,7,8,9,15$ on a number line with $\\varepsilon=1.5$ and minPts $=3$ (itself included). Point 2 has neighbours $\\{1,2,3\\}$, so it is a core point that pulls in 1 and 3. Likewise 8 forms $\\{7,8,9\\}$. Point 15 stands alone, so it is noise.",
    ],
    strengths: [
      ["Không cần biết trước số cụm.", "No need to know the number of clusters."],
      ["Tìm được cụm hình dạng bất kỳ, kể cả hình cong, hình vành khuyên.", "Finds clusters of any shape, including curves and rings."],
      ["Tự đánh dấu điểm nhiễu thay vì ép chúng vào một cụm.", "Marks noise points instead of forcing them into a cluster."],
    ],
    weaknesses: [
      ["Khó chọn $\\varepsilon$; chọn lệch một chút là gộp hết hoặc nhiễu hết.", "Choosing $\\varepsilon$ is hard; a small change merges everything or makes everything noise."],
      ["Kém khi các cụm có mật độ rất khác nhau.", "Struggles when clusters have very different densities."],
      ["Khoảng cách mất ý nghĩa khi có quá nhiều chiều.", "Distances lose meaning with too many dimensions."],
    ],
    cost: ["$O(n^2)$ nếu so mọi cặp; khoảng $O(n\\log n)$ khi có chỉ mục không gian ở ít chiều.", "$O(n^2)$ comparing all pairs; about $O(n\\log n)$ with a spatial index in low dimensions."],
    data: ["Không cần nhãn. Hợp với dữ liệu vị trí 2 đến 3 chiều, từ trăm đến triệu điểm.", "No labels needed. Ideal for 2–3 dimensional location data, from hundreds to millions of points."],
    fails: ["Thành phố có trung tâm rất đông và ngoại ô thưa: một $\\varepsilon$ không thể vừa cho cả hai.", "A city with a dense centre and sparse suburbs: one $\\varepsilon$ cannot fit both."],
    use: [
      ["Tìm điểm nóng đơn hàng, tai nạn giao thông hay ổ dịch trên bản đồ.", "Hot spots of orders, traffic accidents or outbreaks on a map."],
      ["Gom ảnh vệ tinh thành vùng nhà, vùng ruộng.", "Grouping satellite pixels into built-up and farm areas."],
      ["Lọc điểm GPS nhiễu trước khi vẽ lộ trình.", "Removing noisy GPS points before drawing a route."],
    ],
    avoid: ["Dữ liệu hàng trăm chiều như văn bản dạng túi từ; hãy giảm chiều trước.", "Hundreds of dimensions such as bag-of-words text; reduce dimensions first."],
    drill: {
      q: "Các điểm $1,2,3,7,8,9,15$ trên trục số, $\\varepsilon=1{,}5$, minPts $=3$ (tính cả chính điểm đó). DBSCAN tìm được bao nhiêu cụm và điểm nào là nhiễu?",
      steps: ["Đếm hàng xóm trong khoảng $\\pm1{,}5$: điểm 2 có 3, điểm 8 có 3, các điểm 1, 3, 7, 9 có 2, điểm 15 có 1.", "Điểm lõi 2 kéo 1 và 3 vào cụm, điểm lõi 8 kéo 7 và 9. Điểm 15 không nằm gần lõi nào."],
      answer: "2 cụm $\\{1;2;3\\}$ và $\\{7;8;9\\}$, điểm 15 là nhiễu.",
      qEn: "Points $1,2,3,7,8,9,15$ on a line, $\\varepsilon=1.5$, minPts $=3$ (the point itself included). How many clusters does DBSCAN find, and which point is noise?",
      stepsEn: ["Count neighbours within $\\pm1.5$: point 2 has 3, point 8 has 3, points 1, 3, 7, 9 have 2, point 15 has 1.", "Core point 2 pulls in 1 and 3; core point 8 pulls in 7 and 9. Point 15 is near no core point."],
      answerEn: "Two clusters $\\{1,2,3\\}$ and $\\{7,8,9\\}$; 15 is noise.",
    },
    verify: [{ lhs: "Abs(15-9)", rhs: "Rational(3,2)", op: ">" }],
  },
  {
    id: "hierarchical",
    title: ["Phân cụm phân cấp", "Hierarchical clustering"],
    tasks: ["cluster"],
    fit: { explain: 3, data: 1, speed: 1 },
    story: [
      "Nhà sinh học xếp loài vật thành cây gia phả: mèo gần hổ, rồi cả họ mèo gần chó hơn gần cá. Phân cụm phân cấp làm đúng việc ấy với bất kỳ dữ liệu nào, và vẽ ra một cây gọi là biểu đồ nhánh (dendrogram).",
      "Biologists arrange animals into a family tree: cats near tigers, cats as a family nearer dogs than fish. Hierarchical clustering does the same for any data and draws a tree called a dendrogram.",
    ],
    idea: [
      "Ban đầu mỗi điểm là một nhóm. Mỗi bước gộp hai nhóm gần nhau nhất. Ghi lại độ cao (khoảng cách) mỗi lần gộp. Muốn bao nhiêu nhóm thì cắt cây ở độ cao tương ứng.",
      "Start with every point as its own group. At each step merge the two closest groups and record the merge height (distance). Cut the tree at a height to get as many groups as you need.",
    ],
    math: ["d_{\\text{đơn}}(A,B)=\\min_{a\\in A,\\,b\\in B}\\|a-b\\|,\\qquad d_{\\text{Ward}}(A,B)=\\frac{|A||B|}{|A|+|B|}\\|\\bar a-\\bar b\\|^2", "d_{\\text{single}}(A,B)=\\min_{a\\in A,\\,b\\in B}\\|a-b\\|,\\qquad d_{\\text{Ward}}(A,B)=\\frac{|A||B|}{|A|+|B|}\\|\\bar a-\\bar b\\|^2"],
    mathNote: [
      "Cách đo khoảng cách giữa hai nhóm quyết định hình cây. Liên kết đơn dễ tạo “chuỗi” dài; Ward giữ các nhóm tròn và đều cỡ.",
      "The rule for group-to-group distance shapes the tree. Single linkage tends to form long chains; Ward keeps groups compact and evenly sized.",
    ],
    example: [
      "Điểm $1,2,4,8,9$, liên kết đơn. Gộp $\\{1;2\\}$ ở độ cao 1, $\\{8;9\\}$ ở 1, rồi thêm 4 vào $\\{1;2\\}$ ở độ cao $4-2=2$, cuối cùng hai nhóm ở $8-4=4$. Cắt ở độ cao 3 được $\\{1;2;4\\}$ và $\\{8;9\\}$.",
      "Points $1,2,4,8,9$ with single linkage. Merge $\\{1,2\\}$ at height 1, $\\{8,9\\}$ at 1, add 4 to $\\{1,2\\}$ at height $4-2=2$, and finally join the two groups at $8-4=4$. Cutting at 3 gives $\\{1,2,4\\}$ and $\\{8,9\\}$.",
    ],
    strengths: [
      ["Cho cả cây nên xem được mọi mức chia nhóm cùng lúc.", "Gives the whole tree, so every grouping level is visible at once."],
      ["Không cần chọn số nhóm trước.", "No need to choose the number of groups first."],
      ["Kết quả không phụ thuộc khởi tạo ngẫu nhiên như K-means.", "No dependence on random initialisation, unlike K-means."],
    ],
    weaknesses: [
      ["Tốn bộ nhớ $O(n^2)$ nên khó chạy với trăm nghìn điểm.", "Needs $O(n^2)$ memory, so hundreds of thousands of points are hard."],
      ["Gộp rồi không tách lại được; một lần gộp sai lan tới cả cây.", "Merges are never undone; one bad merge affects the whole tree."],
      ["Kết quả đổi nhiều theo cách đo khoảng cách giữa nhóm.", "Results change a lot with the linkage rule."],
    ],
    cost: ["Bộ nhớ $O(n^2)$, thời gian $O(n^2)$ với liên kết đơn và tới $O(n^2\\log n)$ với cách chung.", "Memory $O(n^2)$; time $O(n^2)$ for single linkage, up to $O(n^2\\log n)$ in general."],
    data: ["Hợp với vài chục đến vài nghìn điểm, không cần nhãn.", "Best for dozens to a few thousand points, no labels."],
    fails: ["Với liên kết đơn, vài điểm nằm giữa hai đám có thể nối chúng thành một chuỗi dài.", "With single linkage, a few points between two clouds can chain them into one."],
    use: [
      ["Xếp gen hoặc loài thành cây tiến hóa.", "Arranging genes or species into evolutionary trees."],
      ["Chia khách hàng thành nhóm lớn rồi nhóm con để làm khuyến mãi.", "Splitting customers into segments and sub-segments for promotions."],
      ["Gom bài báo cùng chủ đề rồi chủ đề con.", "Grouping news articles into topics and subtopics."],
    ],
    avoid: ["Dữ liệu rất lớn (hàng triệu điểm); dùng K-means hay DBSCAN.", "Very large data (millions of points); use K-means or DBSCAN."],
    drill: {
      q: "Dùng liên kết đơn cho các điểm $1,2,4,8,9$. Liệt kê độ cao các lần gộp. Cắt cây ở độ cao 3 thì được những nhóm nào?",
      steps: ["Khoảng cách nhỏ nhất: $1$ (giữa 1 và 2) và $1$ (giữa 8 và 9).", "Tiếp theo 4 gần 2 nhất: độ cao 2. Hai nhóm còn lại cách nhau $8-4=4$.", "Cắt ở 3: giữ các lần gộp có độ cao $\\le3$."],
      answer: "Độ cao 1; 1; 2; 4. Hai nhóm $\\{1;2;4\\}$ và $\\{8;9\\}$.",
      qEn: "Apply single linkage to points $1,2,4,8,9$. List the merge heights. Which groups do you get by cutting the tree at height 3?",
      stepsEn: ["The smallest gaps are $1$ (between 1 and 2) and $1$ (between 8 and 9).", "Next, 4 is closest to 2: height 2. The remaining groups are $8-4=4$ apart.", "Cut at 3: keep merges with height $\\le3$."],
      answerEn: "Heights 1, 1, 2, 4. Two groups $\\{1,2,4\\}$ and $\\{8,9\\}$.",
    },
    verify: [{ lhs: "4-2", rhs: "2" }, { lhs: "8-4", rhs: "4" }],
  },
  {
    id: "gmm",
    title: ["Hỗn hợp Gauss và thuật toán EM", "Gaussian mixtures and EM"],
    tasks: ["cluster", "anomaly"],
    fit: { explain: 2, data: 2, speed: 2 },
    story: [
      "Quán phở ghi lại thời gian khách chờ món. Có hai kiểu khách lẫn vào nhau: khách ăn tại quán chờ khoảng 2 phút, khách mua mang về chờ khoảng 7 phút. Sổ không ghi ai là ai. Làm sao tách ra?",
      "A noodle shop logs how long customers wait. Two kinds are mixed together: dine-in guests wait about 2 minutes, takeaway guests about 7. The log never says who is who. How do we separate them?",
    ],
    idea: [
      "Giả sử dữ liệu là trộn của vài “quả chuông” Gauss. EM lặp hai bước: bước E đoán mỗi điểm thuộc mỗi chuông bao nhiêu phần trăm; bước M dời và co giãn mỗi chuông theo các điểm nó “nhận”. Khác K-means, mỗi điểm thuộc nhiều nhóm với xác suất.",
      "Assume the data mix a few Gaussian bells. EM repeats two steps: the E step guesses what share of each point belongs to each bell; the M step moves and reshapes each bell from the points it claims. Unlike K-means, every point belongs to several groups with probabilities.",
    ],
    math: "r_{ik}=\\frac{\\pi_k\\,\\mathcal N(x_i\\mid\\mu_k,\\sigma_k^2)}{\\sum_j\\pi_j\\,\\mathcal N(x_i\\mid\\mu_j,\\sigma_j^2)},\\qquad \\mu_k=\\frac{\\sum_i r_{ik}x_i}{\\sum_i r_{ik}},\\qquad \\pi_k=\\frac1n\\sum_i r_{ik}",
    mathNote: [
      "Mỗi vòng EM không làm giảm log-hợp lý, nên thuật toán luôn đi lên, nhưng có thể dừng ở cực đại địa phương. Mô phỏng giữ $\\sigma=1$ để dễ nhìn.",
      "No EM round lowers the log-likelihood, so it always climbs, though it may stop at a local maximum. The simulation fixes $\\sigma=1$ for clarity.",
    ],
    example: [
      "Hai chuông $\\mu_1=0$, $\\mu_2=3$, cùng $\\sigma=1$, cùng tỉ lệ. Điểm $x=2$ cách $\\mu_1$ là 2 và cách $\\mu_2$ là 1, nên $r_1=\\dfrac{e^{-2}}{e^{-2}+e^{-1/2}}=\\dfrac1{1+e^{3/2}}\\approx18{,}2\\%$.",
      "Bells at $\\mu_1=0$ and $\\mu_2=3$, both $\\sigma=1$, equal shares. The point $x=2$ is 2 from $\\mu_1$ and 1 from $\\mu_2$, so $r_1=\\dfrac{e^{-2}}{e^{-2}+e^{-1/2}}=\\dfrac1{1+e^{3/2}}\\approx18.2\\%$.",
    ],
    strengths: [
      ["Cho xác suất thuộc nhóm, hợp khi ranh giới mờ.", "Gives membership probabilities, good for blurry boundaries."],
      ["Mô tả được nhóm hình elip, khác cỡ, khác độ trải.", "Models elliptical groups of different sizes and spreads."],
      ["Là mô hình sinh: tính được mật độ, nên dùng để phát hiện điểm lạ.", "A generative model: it gives a density, useful for spotting unusual points."],
    ],
    weaknesses: [
      ["Phải chọn số chuông; có thể dùng BIC để so.", "You must pick the number of bells; BIC can help compare."],
      ["Nhạy với khởi tạo, dễ kẹt ở nghiệm địa phương.", "Sensitive to initialisation and local optima."],
      ["Giả định dạng chuông có thể sai với dữ liệu lệch.", "The bell-shape assumption can fail on skewed data."],
    ],
    cost: ["Mỗi vòng $O(nkd^2)$ với hiệp phương sai đầy đủ ($d$ chiều, $k$ nhóm).", "Each round costs $O(nkd^2)$ with full covariances ($d$ dimensions, $k$ groups)."],
    data: ["Không cần nhãn; cần đủ điểm cho mỗi nhóm để ước lượng trung bình và phương sai.", "No labels; each group needs enough points to estimate its mean and variance."],
    fails: ["Chọn quá nhiều chuông: một chuông co lại quanh một điểm duy nhất, phương sai tiến về 0.", "Too many bells: one collapses onto a single point and its variance goes to 0."],
    use: [
      ["Tách nhóm khách hàng khi hành vi chồng lấn nhau.", "Separating customer types whose behaviour overlaps."],
      ["Nhận dạng người nói trong âm thanh (mô hình cổ điển trước học sâu).", "Speaker recognition in audio (the classic pre-deep-learning model)."],
      ["Tách nền và vật chuyển động trong video giám sát.", "Separating background from moving objects in CCTV."],
    ],
    avoid: ["Nhóm có hình dạng cong lạ, hãy dùng DBSCAN.", "Oddly curved groups; use DBSCAN."],
    drill: {
      q: "Hỗn hợp hai Gauss $\\mu_1=0$, $\\mu_2=3$, $\\sigma_1=\\sigma_2=1$, $\\pi_1=\\pi_2=\\tfrac12$. Điểm $x=2$ thuộc nhóm 1 với xác suất bao nhiêu?",
      steps: ["Cùng $\\sigma$ và $\\pi$ nên hệ số trước hàm mũ triệt tiêu.", "$r_1=\\dfrac{e^{-(2-0)^2/2}}{e^{-(2-0)^2/2}+e^{-(2-3)^2/2}}=\\dfrac{e^{-2}}{e^{-2}+e^{-1/2}}$.", "Chia cả tử và mẫu cho $e^{-2}$: $r_1=\\dfrac1{1+e^{3/2}}$."],
      answer: "$r_1=\\dfrac1{1+e^{3/2}}\\approx0{,}182$, tức khoảng $18{,}2\\%$.",
      qEn: "A two-Gaussian mixture has $\\mu_1=0$, $\\mu_2=3$, $\\sigma_1=\\sigma_2=1$, $\\pi_1=\\pi_2=\\tfrac12$. What is the probability that $x=2$ belongs to group 1?",
      stepsEn: ["Equal $\\sigma$ and $\\pi$ cancel the factors in front of the exponentials.", "$r_1=\\dfrac{e^{-(2-0)^2/2}}{e^{-(2-0)^2/2}+e^{-(2-3)^2/2}}=\\dfrac{e^{-2}}{e^{-2}+e^{-1/2}}$.", "Divide top and bottom by $e^{-2}$: $r_1=\\dfrac1{1+e^{3/2}}$."],
      answerEn: "$r_1=\\dfrac1{1+e^{3/2}}\\approx0.182$, about $18.2\\%$.",
    },
    verify: [{ lhs: "exp(-2)/(exp(-2)+exp(-Rational(1,2)))", rhs: "1/(1+exp(Rational(3,2)))" }],
  },
  {
    id: "isolation",
    title: ["Rừng cô lập · Isolation Forest", "Isolation Forest"],
    tasks: ["anomaly"],
    fit: { explain: 2, data: 2, speed: 3 },
    story: [
      "Ngân hàng xử lý hàng triệu giao dịch thẻ mỗi ngày. Kẻ gian thì hiếm và mỗi lần một kiểu, nên không có đủ nhãn để dạy máy. Ý tưởng: trò “hai mươi câu hỏi”. Người lạ trong đám đông thường bị đoán ra chỉ sau vài câu.",
      "A bank processes millions of card payments a day. Fraud is rare and changes shape, so there are too few labels to train on. The idea is a game of twenty questions: an odd one out is usually found after just a few questions.",
    ],
    idea: [
      "Cắt dữ liệu ngẫu nhiên: chọn một cột, chọn một ngưỡng bất kỳ, chia đôi, lặp lại. Điểm bất thường nằm lẻ loi nên bị tách riêng sau rất ít lần cắt. Lấy trung bình độ sâu trên nhiều cây ngẫu nhiên.",
      "Cut the data at random: pick a column and any threshold, split, repeat. An anomaly sits alone, so it is isolated after very few cuts. Average the depth over many random trees.",
    ],
    math: ["s(x,n)=2^{-E[h(x)]/c(n)},\\qquad c(n)=2H(n-1)-\\frac{2(n-1)}n,\\quad H(i)\\approx\\ln i+0{,}5772", "s(x,n)=2^{-E[h(x)]/c(n)},\\qquad c(n)=2H(n-1)-\\frac{2(n-1)}n,\\quad H(i)\\approx\\ln i+0.5772"],
    mathNote: [
      "$E[h(x)]$ là độ sâu trung bình để cô lập $x$; $c(n)$ là độ sâu điển hình với $n$ điểm. $s$ gần 1 là rất lạ, quanh $0{,}5$ hoặc thấp hơn là bình thường.",
      "$E[h(x)]$ is the average depth needed to isolate $x$; $c(n)$ is the typical depth for $n$ points. An $s$ near 1 is very unusual; around $0.5$ or below is normal.",
    ],
    example: [
      "Mỗi cây lấy mẫu $n=256$ giao dịch nên $c(256)\\approx10{,}24$. Một giao dịch chỉ cần trung bình 5 lần cắt có $s=2^{-5/10{,}24}\\approx0{,}71$: đáng kiểm tra. Nếu $E[h]=c(n)$ thì $s=0{,}5$ đúng bằng mức bình thường.",
      "Each tree samples $n=256$ payments, so $c(256)\\approx10.24$. A payment isolated after 5 cuts on average scores $s=2^{-5/10.24}\\approx0.71$: worth checking. If $E[h]=c(n)$ then $s=0.5$, exactly typical.",
    ],
    strengths: [
      ["Không cần nhãn gian lận.", "Needs no fraud labels."],
      ["Rất nhanh, chỉ cần mẫu nhỏ cho mỗi cây.", "Very fast, each tree needs only a small sample."],
      ["Chịu được nhiều cột, không cần tính khoảng cách giữa mọi cặp điểm.", "Handles many columns without pairwise distances."],
    ],
    weaknesses: [
      ["Chỉ cho điểm số; vẫn cần người chọn ngưỡng báo động.", "Gives only a score; someone still sets the alarm threshold."],
      ["Bỏ sót kiểu gian lận trông giống hệt giao dịch thường.", "Misses fraud that looks exactly like normal activity."],
      ["Cắt song song trục nên kém với bất thường nằm “chéo” giữa các cột.", "Axis-parallel cuts handle diagonal anomalies poorly."],
    ],
    cost: ["Huấn luyện $O(t\\,\\psi\\log\\psi)$ với $t$ cây, mỗi cây $\\psi$ mẫu; chấm một điểm $O(t\\log\\psi)$.", "Training costs $O(t\\,\\psi\\log\\psi)$ for $t$ trees of $\\psi$ samples; scoring a point costs $O(t\\log\\psi)$."],
    data: ["Từ vài nghìn tới hàng triệu dòng, không nhãn. Bất thường nên hiếm (dưới khoảng 5%).", "Thousands to millions of rows, unlabelled. Anomalies should be rare (under about 5%)."],
    fails: ["Khi bất thường chiếm nhiều, chúng tạo thành đám riêng và không còn “lẻ loi”.", "When anomalies are common they form their own crowd and stop looking alone."],
    use: [
      ["Đánh dấu giao dịch thẻ đáng ngờ để người kiểm tra.", "Flagging suspicious card payments for review."],
      ["Báo máy móc trong nhà máy chạy lạ trước khi hỏng.", "Warning that a factory machine behaves oddly before it fails."],
      ["Tìm lượt đăng nhập bất thường vào hệ thống.", "Spotting unusual logins to a system."],
    ],
    avoid: ["Khi đã có nhiều nhãn gian lận tốt: mô hình có giám sát như gradient boosting thường chính xác hơn.", "When plenty of good fraud labels exist: supervised models such as gradient boosting are usually more accurate."],
    drill: {
      q: "Với $n=256$ mẫu mỗi cây, $c(256)\\approx10{,}24$. Một giao dịch có độ sâu trung bình bằng nửa $c(n)$. Tính điểm bất thường $s$ và cho biết có nên kiểm tra không.",
      steps: ["$E[h]/c(n)=\\tfrac12$.", "$s=2^{-1/2}=\\dfrac{\\sqrt2}2$."],
      answer: "$s=\\dfrac{\\sqrt2}2\\approx0{,}71>0{,}5$, nên cho người kiểm tra.",
      qEn: "With $n=256$ samples per tree, $c(256)\\approx10.24$. A payment’s average depth is half of $c(n)$. Find its anomaly score $s$ and decide whether to review it.",
      stepsEn: ["$E[h]/c(n)=\\tfrac12$.", "$s=2^{-1/2}=\\dfrac{\\sqrt2}2$."],
      answerEn: "$s=\\dfrac{\\sqrt2}2\\approx0.71>0.5$, so send it for review.",
    },
    verify: [{ lhs: "2**(-Rational(1,2))", rhs: "sqrt(2)/2" }, { lhs: "2**(-Rational(1,2))", rhs: "Rational(1,2)", op: ">" }],
  },
  {
    id: "apriori",
    title: ["Apriori và luật kết hợp", "Apriori and association rules"],
    tasks: ["recommend"],
    fit: { explain: 3, data: 2, speed: 1 },
    story: [
      "Cô Lan bán văn phòng phẩm trước cổng trường. Đầu năm học, cô muốn biết nên đặt món nào cạnh nhau. Lật lại hóa đơn, cô thấy hễ ai mua bút thì hay mua vở. Apriori làm việc lật hóa đơn ấy cho hàng triệu giỏ hàng.",
      "Lan runs a stationery stall by a school gate. At the start of term she wants to know which items to shelve together. Her receipts show that pen buyers often buy notebooks too. Apriori does this receipt reading for millions of baskets.",
    ],
    idea: [
      "Đếm xem món hay nhóm món nào xuất hiện thường xuyên. Mẹo của Apriori: nếu một nhóm hiếm thì mọi nhóm lớn hơn chứa nó cũng hiếm, nên bỏ qua khỏi đếm. Từ các nhóm phổ biến, viết luật “mua A thì mua B” và chấm điểm luật.",
      "Count which items or item groups appear often. Apriori’s trick: if a group is rare, every bigger group containing it is rare too, so skip counting them. From frequent groups write rules “buy A, then B” and score them.",
    ],
    math: ["\\text{supp}(A)=\\frac{\\#\\{\\text{giỏ chứa }A\\}}{N},\\quad \\text{conf}(A\\Rightarrow B)=\\frac{\\text{supp}(A\\cup B)}{\\text{supp}(A)},\\quad \\text{lift}=\\frac{\\text{conf}(A\\Rightarrow B)}{\\text{supp}(B)}", "\\text{supp}(A)=\\frac{\\#\\{\\text{baskets with }A\\}}{N},\\quad \\text{conf}(A\\Rightarrow B)=\\frac{\\text{supp}(A\\cup B)}{\\text{supp}(A)},\\quad \\text{lift}=\\frac{\\text{conf}(A\\Rightarrow B)}{\\text{supp}(B)}"],
    mathNote: [
      "Lift $>1$: hai món đi cùng nhau nhiều hơn khi mua ngẫu nhiên độc lập. Lift $=1$: độc lập. Luật có độ tin cậy cao nhưng lift xấp xỉ 1 chỉ phản ánh món đó vốn bán chạy.",
      "Lift $>1$: the items appear together more than independent buying would give. Lift $=1$: independent. A high-confidence rule with lift near 1 only reflects a best-seller.",
    ],
    example: [
      "Trong 10 giỏ: 6 giỏ có bút, 5 giỏ có vở, 4 giỏ có cả hai. Độ hỗ trợ $0{,}4$, độ tin cậy của “bút ⇒ vở” là $\\tfrac46=\\tfrac23$, lift $=\\tfrac{2/3}{0{,}5}=\\tfrac43\\approx1{,}33$.",
      "In 10 baskets: 6 contain a pen, 5 a notebook, 4 both. Support is $0.4$, confidence of “pen ⇒ notebook” is $\\tfrac46=\\tfrac23$, lift $=\\tfrac{2/3}{0.5}=\\tfrac43\\approx1.33$.",
    ],
    strengths: [
      ["Luật đọc như câu nói thường, chủ cửa hàng hiểu ngay.", "Rules read like plain sentences; shop owners get them immediately."],
      ["Không cần nhãn, chỉ cần danh sách giỏ hàng.", "No labels, just a list of baskets."],
      ["Mẹo cắt tỉa giúp bỏ qua phần lớn tổ hợp.", "Pruning skips most combinations."],
    ],
    weaknesses: [
      ["Với nhiều mặt hàng và ngưỡng thấp, số tập phải xét bùng nổ.", "With many items and a low threshold, the number of sets explodes."],
      ["Đọc dữ liệu nhiều lượt; FP-Growth thường nhanh hơn.", "Scans the data many times; FP-Growth is usually faster."],
      ["Chỉ nói “đi cùng nhau”, không nói nguyên nhân.", "Says “appear together”, never why."],
    ],
    cost: ["Tệ nhất là mũ theo số mặt hàng; thực tế phụ thuộc mạnh vào ngưỡng hỗ trợ.", "Exponential in the number of items in the worst case; in practice it depends heavily on the support threshold."],
    data: ["Hàng trăm đến hàng triệu giỏ; món quá hiếm cần nhiều giỏ mới hiện ra.", "Hundreds to millions of baskets; rare items need many baskets to show up."],
    fails: ["Ngưỡng hỗ trợ quá thấp: hàng nghìn luật vô nghĩa. Quá cao: chỉ còn luật hiển nhiên.", "Support too low: thousands of meaningless rules. Too high: only obvious ones remain."],
    use: [
      ["Xếp hàng trên kệ và gợi ý combo.", "Shelf layout and combo offers."],
      ["Gợi ý “người mua món này cũng mua…” trên trang bán hàng.", "“Customers who bought this also bought…” suggestions."],
      ["Tìm triệu chứng hay đi cùng nhau trong hồ sơ khám.", "Finding symptoms that co-occur in clinic records."],
    ],
    avoid: ["Khi cần dự đoán cho từng người theo gu riêng: dùng phân rã ma trận.", "When you need personal predictions by taste: use matrix factorisation."],
    drill: {
      q: "Trong 10 giỏ hàng, 6 giỏ có bút, 5 giỏ có vở và 4 giỏ có cả hai. Tính độ hỗ trợ, độ tin cậy và lift của luật “bút ⇒ vở”.",
      steps: ["Độ hỗ trợ $=4/10=0{,}4$.", "Độ tin cậy $=0{,}4/0{,}6=\\tfrac23$.", "Lift $=\\tfrac23:0{,}5=\\tfrac43$."],
      answer: "Hỗ trợ $0{,}4$, tin cậy $\\tfrac23\\approx0{,}67$, lift $\\tfrac43\\approx1{,}33$.",
      qEn: "Of 10 baskets, 6 contain a pen, 5 a notebook and 4 both. Find the support, confidence and lift of “pen ⇒ notebook”.",
      stepsEn: ["Support $=4/10=0.4$.", "Confidence $=0.4/0.6=\\tfrac23$.", "Lift $=\\tfrac23\\div0.5=\\tfrac43$."],
      answerEn: "Support $0.4$, confidence $\\tfrac23\\approx0.67$, lift $\\tfrac43\\approx1.33$.",
    },
    verify: [
      { lhs: "Rational(4,10)/Rational(6,10)", rhs: "Rational(2,3)" },
      { lhs: "(Rational(4,10)/Rational(6,10))/Rational(5,10)", rhs: "Rational(4,3)" },
    ],
  },
  {
    id: "mf",
    title: ["Phân rã ma trận cho gợi ý", "Matrix factorisation for recommendations"],
    tasks: ["recommend"],
    fit: { explain: 2, data: 1, speed: 2 },
    story: [
      "Thư viện trường có 4 bạn đọc và 4 cuốn sách, mỗi bạn mới chấm vài cuốn. Năm 2006, Netflix treo giải 1 triệu đô cho ai đoán chính xác hơn các ô trống trong bảng chấm điểm phim. Đội thắng dùng chính ý tưởng này.",
      "A school library has 4 readers and 4 books, and each reader has rated only some. In 2006 Netflix offered a million dollars to whoever best filled the blanks in its rating table. The winners relied on this idea.",
    ],
    idea: [
      "Mỗi bạn đọc và mỗi cuốn sách có một vectơ “gu ẩn” ngắn, chẳng hạn mức thích phiêu lưu và mức thích khoa học. Điểm dự đoán là tích vô hướng của hai vectơ. Học các vectơ sao cho khớp những ô đã biết, rồi dùng chúng điền ô trống.",
      "Each reader and each book get a short hidden-taste vector, say love of adventure and love of science. A predicted rating is their dot product. Learn the vectors to fit known cells, then use them to fill the blanks.",
    ],
    math: "\\hat r_{ui}=p_u\\cdot q_i,\\qquad e=r_{ui}-\\hat r_{ui},\\qquad p_u\\leftarrow p_u+\\eta(e\\,q_i-\\lambda p_u),\\quad q_i\\leftarrow q_i+\\eta(e\\,p_u-\\lambda q_i)",
    mathNote: [
      "Ma trận điểm $R\\approx PQ^T$ với $P$ có $k$ cột, $k$ nhỏ. Hệ số $\\lambda$ phạt vectơ quá dài để tránh học thuộc lòng vài ô.",
      "The rating matrix is $R\\approx PQ^T$ where $P$ has a small number $k$ of columns. The penalty $\\lambda$ keeps vectors short so the model does not memorise a few cells.",
    ],
    example: [
      "Bạn đọc $p=(1;0{,}5)$, sách $q=(2;1)$: dự đoán $2+0{,}5=2{,}5$ sao, thực tế 4 sao, sai số $e=1{,}5$. Với $\\eta=0{,}1$, $\\lambda=0$: $p=(1{,}3;0{,}65)$, $q=(2{,}15;1{,}075)$, dự đoán mới $\\approx3{,}49$ sao.",
      "Reader $p=(1,0.5)$, book $q=(2,1)$: prediction $2+0.5=2.5$ stars, actual 4, error $e=1.5$. With $\\eta=0.1$ and $\\lambda=0$: $p=(1.3,0.65)$, $q=(2.15,1.075)$, new prediction $\\approx3.49$ stars.",
    ],
    strengths: [
      ["Điền được bảng rất thưa, nơi mỗi người chỉ chấm vài phần trăm sản phẩm.", "Fills very sparse tables where each person rates a tiny share of items."],
      ["Phát hiện gu ẩn mà không ai đặt tên trước.", "Discovers hidden tastes that nobody named in advance."],
      ["Mỗi vòng chỉ tốn công tỉ lệ với số ô đã biết.", "Each round costs only as much as the number of known cells."],
    ],
    weaknesses: [
      ["Người hoặc sản phẩm mới chưa có điểm nào thì không gợi ý được (khởi động lạnh).", "New people or items with no ratings get no suggestions (cold start)."],
      ["Vectơ ẩn khó gọi tên, nên khó giải thích vì sao gợi ý.", "Hidden vectors are hard to name, so explanations are hard."],
      ["Dễ tạo “bong bóng”: chỉ gợi ý thứ giống thứ đã thích.", "Can trap users in a bubble of more of the same."],
    ],
    cost: ["$O(|\\Omega|k)$ mỗi vòng với $|\\Omega|$ ô đã biết và $k$ chiều ẩn.", "$O(|\\Omega|k)$ per epoch for $|\\Omega|$ known cells and $k$ hidden dimensions."],
    data: ["Cần nhiều lượt chấm điểm hoặc lượt xem; càng thưa càng cần nhiều người dùng.", "Needs many ratings or views; sparser tables need more users."],
    fails: ["Trang mới mở, ít người dùng: dữ liệu quá ít để học gu.", "A brand-new site with few users: too little data to learn tastes."],
    use: [
      ["Gợi ý phim, nhạc, sách, khóa học.", "Recommending films, music, books and courses."],
      ["Gợi ý bài luyện tập hợp với từng học sinh.", "Suggesting practice problems that suit each student."],
      ["Dự đoán ô thiếu trong bảng khảo sát.", "Predicting missing cells in survey tables."],
    ],
    avoid: ["Ít người dùng hoặc toàn sản phẩm mới: dùng gợi ý theo nội dung hoặc luật kết hợp.", "Few users or mostly new items: use content-based suggestions or association rules."],
    drill: {
      q: "Bạn đọc $p=(1;0{,}5)$, sách $q=(2;1)$, điểm thật 4 sao. Làm một bước SGD với $\\eta=0{,}1$, $\\lambda=0$ (dùng $p,q$ cũ cho cả hai cập nhật). Dự đoán trước và sau là bao nhiêu?",
      steps: ["Trước: $\\hat r=1\\cdot2+0{,}5\\cdot1=2{,}5$, sai số $e=1{,}5$.", "$p=(1;0{,}5)+0{,}15\\,(2;1)=(1{,}3;0{,}65)$, $q=(2;1)+0{,}15\\,(1;0{,}5)=(2{,}15;1{,}075)$.", "Sau: $1{,}3\\cdot2{,}15+0{,}65\\cdot1{,}075=3{,}49375$."],
      answer: "Từ $2{,}5$ sao lên khoảng $3{,}49$ sao.",
      qEn: "Reader $p=(1,0.5)$, book $q=(2,1)$, true rating 4 stars. Take one SGD step with $\\eta=0.1$, $\\lambda=0$ (use the old $p,q$ in both updates). What are the predictions before and after?",
      stepsEn: ["Before: $\\hat r=1\\cdot2+0.5\\cdot1=2.5$, error $e=1.5$.", "$p=(1,0.5)+0.15\\,(2,1)=(1.3,0.65)$, $q=(2,1)+0.15\\,(1,0.5)=(2.15,1.075)$.", "After: $1.3\\cdot2.15+0.65\\cdot1.075=3.49375$."],
      answerEn: "From $2.5$ stars to about $3.49$ stars.",
    },
    verify: [
      { lhs: "1*2+Rational(1,2)*1", rhs: "Rational(5,2)" },
      { lhs: "Rational(13,10)*Rational(43,20)+Rational(13,20)*Rational(43,40)", rhs: "Rational(559,160)" },
    ],
  },
  {
    id: "smoothing",
    title: ["Làm trơn hàm mũ (dự báo chuỗi thời gian)", "Exponential smoothing (time-series forecasts)"],
    tasks: ["sequence", "number"],
    fit: { explain: 3, data: 3, speed: 3 },
    story: [
      "Tiệm bánh mì nhà Tuấn cần biết mai nướng bao nhiêu ổ. Hôm qua bán 120, tuần trước trung bình 100. Bố Tuấn bảo: “Tin hôm qua một ít, tin thói quen cũ một ít”. Đó chính là làm trơn hàm mũ.",
      "Tuan’s family bakery must decide how many loaves to bake tomorrow. Yesterday they sold 120; last week averaged 100. His dad says: trust yesterday a bit, trust the old habit a bit. That is exponential smoothing.",
    ],
    idea: [
      "Dự báo mới là trung bình có trọng số của số liệu mới nhất và dự báo cũ. Số liệu càng xa càng có trọng số nhỏ, giảm theo cấp số nhân. Bản Holt thêm xu hướng tăng giảm; Holt–Winters thêm mùa vụ.",
      "The new forecast is a weighted average of the latest value and the old forecast. Older data get weights that shrink geometrically. Holt’s version adds a trend; Holt–Winters adds seasonality.",
    ],
    math: "\\ell_t=\\alpha y_t+(1-\\alpha)\\ell_{t-1},\\qquad \\hat y_{t+1}=\\ell_t=\\alpha\\sum_{j\\ge0}(1-\\alpha)^j y_{t-j}",
    mathNote: [
      "$\\alpha\\in(0;1)$. Khai triển cho thấy dữ liệu cách đây $j$ kỳ có trọng số $\\alpha(1-\\alpha)^j$, tổng các trọng số tiến tới 1.",
      "$\\alpha\\in(0,1)$. Expanding shows data $j$ periods ago get weight $\\alpha(1-\\alpha)^j$, and the weights add up towards 1.",
    ],
    example: [
      "Doanh số 10, 12, 11 (trăm ổ), $\\ell_1=10$, $\\alpha=0{,}4$: $\\ell_2=0{,}4\\cdot12+0{,}6\\cdot10=10{,}8$, $\\ell_3=0{,}4\\cdot11+0{,}6\\cdot10{,}8=10{,}88$. Dự báo kỳ 4 là $10{,}88$ trăm ổ.",
      "Sales 10, 12, 11 (hundred loaves), $\\ell_1=10$, $\\alpha=0.4$: $\\ell_2=0.4\\cdot12+0.6\\cdot10=10.8$, $\\ell_3=0.4\\cdot11+0.6\\cdot10.8=10.88$. The forecast for period 4 is $10.88$ hundred loaves.",
    ],
    strengths: [
      ["Tính bằng tay hoặc bảng tính được, giải thích dễ.", "Can be done by hand or in a spreadsheet and is easy to explain."],
      ["Chỉ cần chuỗi số liệu của chính đại lượng đó.", "Needs only the series itself."],
      ["Thường khó bị đánh bại với dự báo ngắn hạn.", "Often hard to beat for short-term forecasts."],
    ],
    weaknesses: [
      ["Bản đơn giản luôn đi sau xu hướng; cần Holt nếu có tăng trưởng.", "The simple version always lags a trend; use Holt when there is growth."],
      ["Không dùng thông tin ngoài như khuyến mãi, ngày lễ.", "Ignores outside information such as promotions or holidays."],
      ["Dự báo xa là một đường phẳng, không tả được biến động.", "Long-range forecasts are a flat line."],
    ],
    cost: ["$O(n)$ cho cả chuỗi; chọn $\\alpha$ bằng cách thử để sai số dự báo một bước nhỏ nhất.", "$O(n)$ for the whole series; choose $\\alpha$ by minimising one-step forecast error."],
    data: ["Từ khoảng 10 kỳ; có mùa vụ thì nên có ít nhất hai mùa đầy đủ.", "From about 10 periods; with seasonality, at least two full seasons."],
    fails: ["Có cú sốc lớn (dịch bệnh, đóng cửa) hoặc quan hệ phụ thuộc biến ngoài mạnh.", "Big shocks (pandemics, closures) or strong dependence on outside variables."],
    use: [
      ["Dự báo số bánh, số suất cơm, lượng hàng tồn kho tuần tới.", "Forecasting loaves, meals or stock for next week."],
      ["Dự báo lượng điện, nước tiêu thụ ngắn hạn.", "Short-term electricity or water demand."],
      ["Làm đường cơ sở để so mọi mô hình dự báo phức tạp hơn.", "A baseline to judge any fancier forecasting model."],
    ],
    avoid: ["Dự báo nhiều năm tới, hoặc khi biến ngoài quyết định chính (giá, thời tiết).", "Multi-year forecasts, or when outside variables (price, weather) dominate."],
    drill: {
      q: "Doanh số ba ngày là 10, 12, 11 (trăm ổ). Lấy $\\ell_1=10$ và $\\alpha=0{,}4$. Dự báo cho ngày thứ tư là bao nhiêu?",
      steps: ["$\\ell_2=0{,}4\\cdot12+0{,}6\\cdot10=10{,}8$.", "$\\ell_3=0{,}4\\cdot11+0{,}6\\cdot10{,}8=10{,}88$.", "Dự báo ngày 4 là $\\ell_3$."],
      answer: "$10{,}88$ trăm ổ, tức khoảng 1088 ổ.",
      qEn: "Sales over three days were 10, 12, 11 (hundred loaves). With $\\ell_1=10$ and $\\alpha=0.4$, what is the forecast for day four?",
      stepsEn: ["$\\ell_2=0.4\\cdot12+0.6\\cdot10=10.8$.", "$\\ell_3=0.4\\cdot11+0.6\\cdot10.8=10.88$.", "The day-4 forecast is $\\ell_3$."],
      answerEn: "$10.88$ hundred loaves, about 1088 loaves.",
    },
    verify: [{ lhs: "Rational(2,5)*11+Rational(3,5)*(Rational(2,5)*12+Rational(3,5)*10)", rhs: "Rational(272,25)" }],
  },
  {
    id: "hmm",
    title: ["Mô hình Markov ẩn và Viterbi", "Hidden Markov models and Viterbi"],
    tasks: ["sequence"],
    fit: { explain: 2, data: 2, speed: 3 },
    story: [
      "Bạn ngồi phòng học không cửa sổ. Không thấy trời, bạn chỉ thấy bạn cùng bàn có mang ô hay không. Từ chuỗi “ô, ô, không, ô…”, đoán những ngày nào mưa? Thời tiết là trạng thái ẩn, chiếc ô là quan sát.",
      "You study in a windowless room. You cannot see the sky, only whether your deskmate brings an umbrella. From the sequence “umbrella, umbrella, none, umbrella…”, which days were rainy? Weather is the hidden state, the umbrella is the observation.",
    ],
    idea: [
      "Trạng thái ẩn đổi theo xác suất chuyển (mưa hôm nay thì mai hay mưa). Mỗi trạng thái sinh quan sát theo xác suất phát xạ. Viterbi dùng quy hoạch động để tìm chuỗi trạng thái có xác suất cao nhất mà không phải thử hết $2^T$ khả năng.",
      "The hidden state changes with transition probabilities (rain today makes rain tomorrow likely). Each state produces observations with emission probabilities. Viterbi uses dynamic programming to find the most probable state sequence without trying all $2^T$ options.",
    ],
    math: "\\delta_t(s)=\\max_{s'}\\big[\\delta_{t-1}(s')\\,a_{s's}\\big]\\,b_s(o_t),\\qquad \\delta_1(s)=\\pi_s\\,b_s(o_1)",
    mathNote: [
      "$a_{s's}$ là xác suất chuyển, $b_s(o)$ là xác suất thấy $o$ khi ở trạng thái $s$. Lưu lại $s'$ đạt cực đại để lần ngược ra chuỗi tốt nhất.",
      "$a_{s's}$ is the transition probability and $b_s(o)$ the chance of seeing $o$ in state $s$. Store the maximising $s'$ to trace back the best path.",
    ],
    example: [
      "Xác suất đầu $\\tfrac12$ mỗi loại. Mưa thì mang ô với xác suất $0{,}9$, nắng thì $0{,}2$. Thời tiết giữ nguyên với xác suất $0{,}7$. Quan sát: ngày 1 có ô, ngày 2 không ô. Chuỗi tốt nhất là mưa rồi nắng, xác suất $0{,}108$.",
      "Each weather starts at $\\tfrac12$. Rain means an umbrella with probability $0.9$, sun $0.2$. Weather stays the same with probability $0.7$. Observations: umbrella on day 1, none on day 2. The best path is rain then sun, probability $0.108$.",
    ],
    strengths: [
      ["Mô tả rõ ràng cái ẩn và cái thấy, mỗi xác suất đều có nghĩa.", "Clearly separates hidden from observed; every probability means something."],
      ["Viterbi nhanh: tuyến tính theo độ dài chuỗi.", "Viterbi is fast: linear in sequence length."],
      ["Học được từ dữ liệu không nhãn bằng thuật toán Baum–Welch (một dạng EM).", "Learns from unlabelled data with Baum–Welch (a form of EM)."],
    ],
    weaknesses: [
      ["Giả định Markov: hôm nay chỉ phụ thuộc hôm qua, hay quá đơn giản.", "The Markov assumption, today depends only on yesterday, is often too simple."],
      ["Số trạng thái phải chọn trước.", "The number of states must be fixed in advance."],
      ["Với văn bản và giọng nói hiện đại, mạng nơ-ron đã vượt xa.", "Neural networks now far outperform it on text and speech."],
    ],
    cost: ["$O(TS^2)$ với $T$ bước và $S$ trạng thái.", "$O(TS^2)$ for $T$ steps and $S$ states."],
    data: ["Ít dữ liệu nếu biết trước xác suất; học từ đầu cần nhiều chuỗi.", "Little data if the probabilities are known; learning from scratch needs many sequences."],
    fails: ["Khi quan sát phụ thuộc những điều xảy ra rất lâu trước đó.", "When observations depend on events long before."],
    use: [
      ["Gán từ loại cho câu tiếng Việt (danh từ, động từ…).", "Tagging Vietnamese words with parts of speech."],
      ["Tìm vùng gen trong chuỗi ADN.", "Finding gene regions in DNA."],
      ["Đoán chế độ thị trường (tăng hay giảm) từ biến động giá.", "Inferring market regimes (bull or bear) from price moves."],
    ],
    avoid: ["Dịch máy hay hiểu đoạn văn dài: dùng Transformer.", "Machine translation or long-text understanding: use a Transformer."],
    drill: {
      q: "Hai trạng thái Mưa, Nắng với xác suất đầu $\\tfrac12$. Giữ nguyên thời tiết với xác suất $0{,}7$. Ngày mưa, bạn cùng bàn mang ô với xác suất $0{,}9$; ngày nắng là $0{,}2$. Quan sát: ngày 1 có ô, ngày 2 không ô. Tìm chuỗi thời tiết khả dĩ nhất.",
      steps: ["$\\delta_1(M)=0{,}5\\cdot0{,}9=0{,}45$, $\\delta_1(N)=0{,}5\\cdot0{,}2=0{,}1$.", "$\\delta_2(M)=\\max(0{,}45\\cdot0{,}7;\\,0{,}1\\cdot0{,}3)\\cdot0{,}1=0{,}0315$.", "$\\delta_2(N)=\\max(0{,}45\\cdot0{,}3;\\,0{,}1\\cdot0{,}7)\\cdot0{,}8=0{,}108$, đạt được khi ngày 1 là Mưa."],
      answer: "Mưa rồi Nắng, xác suất $0{,}108$.",
      qEn: "States Rain and Sun start at $\\tfrac12$ each. Weather stays the same with probability $0.7$. $P(\\text{umbrella}\\mid\\text{Rain})=0.9$, $P(\\text{umbrella}\\mid\\text{Sun})=0.2$. Day 1 shows an umbrella, day 2 none. Find the most likely weather sequence.",
      stepsEn: ["$\\delta_1(R)=0.5\\cdot0.9=0.45$, $\\delta_1(S)=0.5\\cdot0.2=0.1$.", "$\\delta_2(R)=\\max(0.45\\cdot0.7,\\,0.1\\cdot0.3)\\cdot0.1=0.0315$.", "$\\delta_2(S)=\\max(0.45\\cdot0.3,\\,0.1\\cdot0.7)\\cdot0.8=0.108$, reached from Rain on day 1."],
      answerEn: "Rain then Sun, probability $0.108$.",
    },
    verify: [
      { lhs: "Rational(1,2)*Rational(9,10)*Rational(3,10)*Rational(4,5)", rhs: "Rational(27,250)" },
      { lhs: "Rational(1,2)*Rational(9,10)*Rational(7,10)*Rational(1,10)", rhs: "Rational(63,2000)" },
      { lhs: "Rational(27,250)", rhs: "Rational(63,2000)", op: ">" },
    ],
  },
  {
    id: "rnn",
    title: ["Mạng hồi quy RNN và LSTM", "Recurrent networks: RNN and LSTM"],
    tasks: ["sequence", "class"],
    fit: { explain: 1, data: 1, speed: 1 },
    story: [
      "Đọc câu “Con mèo mà bà ngoại nuôi từ hồi em còn học lớp một, hôm qua đã…”, bạn vẫn nhớ chủ ngữ là con mèo. Mạng RNN đọc từng chữ và mang theo một “trí nhớ”. Nhưng trí nhớ ấy phai rất nhanh, nên người ta chế ra LSTM có “cổng” để giữ điều quan trọng.",
      "Reading “The cat that grandma has kept since I was in first grade yesterday…”, you still remember the subject is the cat. An RNN reads word by word carrying a memory. That memory fades fast, so LSTM adds gates that keep what matters.",
    ],
    idea: [
      "Ở mỗi bước, trạng thái ẩn mới $h_t$ trộn trạng thái cũ với chữ vừa đọc. Khi học, tín hiệu sửa lỗi phải đi ngược qua từng bước và bị nhân nhiều lần với trọng số, nên teo dần (tiêu biến gradient) hoặc phình to (bùng nổ). LSTM có ô nhớ $c_t$ được cổng quên $f_t$ giữ gần như nguyên vẹn.",
      "At each step the new hidden state $h_t$ mixes the old state with the word just read. During training the correction signal travels back through every step and is multiplied by weights many times, so it shrinks (vanishing gradient) or blows up (exploding). LSTM keeps a memory cell $c_t$ that its forget gate $f_t$ preserves almost unchanged.",
    ],
    math: "h_t=\\tanh(w\\,h_{t-1}+u\\,x_t),\\quad \\Big|\\frac{\\partial h_T}{\\partial h_0}\\Big|\\le|w|^T;\\qquad c_t=f_t\\odot c_{t-1}+i_t\\odot\\tilde c_t",
    mathNote: [
      "Bất đẳng thức đến từ quy tắc chuỗi và $|\\tanh'|\\le1$. Ở LSTM, đạo hàm theo đường ô nhớ là tích các $f_t$; nếu $f_t$ gần 1 thì tín hiệu đi xa được.",
      "The bound follows from the chain rule and $|\\tanh'|\\le1$. In an LSTM the derivative along the memory cell is a product of $f_t$ values; with $f_t$ near 1 the signal travels far.",
    ],
    example: [
      "Với $w=0{,}5$, sau 10 bước tín hiệu còn nhiều nhất $0{,}5^{10}=\\tfrac1{1024}\\approx0{,}001$. LSTM với cổng quên $0{,}95$ còn $0{,}95^{10}\\approx0{,}60$.",
      "With $w=0.5$, after 10 steps the signal is at most $0.5^{10}=\\tfrac1{1024}\\approx0.001$. An LSTM with forget gate $0.95$ keeps $0.95^{10}\\approx0.60$.",
    ],
    strengths: [
      ["Đọc được chuỗi dài tùy ý với cùng một bộ trọng số.", "Reads sequences of any length with one set of weights."],
      ["LSTM nhớ được phụ thuộc xa hơn hẳn RNN thường.", "LSTM remembers far longer dependencies than a plain RNN."],
      ["Nhẹ hơn Transformer khi chạy từng bước trên thiết bị nhỏ.", "Lighter than a Transformer when run step by step on small devices."],
    ],
    weaknesses: [
      ["Phải xử lý tuần tự nên huấn luyện chậm, khó tận dụng GPU.", "Sequential processing makes training slow and GPU-unfriendly."],
      ["Gần như hộp đen, khó giải thích.", "Nearly a black box."],
      ["Với văn bản dài, Transformer đã thay thế gần hết.", "Transformers have largely replaced it for long text."],
    ],
    cost: ["$O(Th^2)$ cho chuỗi dài $T$, trạng thái cỡ $h$; không song song theo thời gian được.", "$O(Th^2)$ for length $T$ and hidden size $h$; no parallelism over time."],
    data: ["Thường cần hàng chục nghìn chuỗi trở lên.", "Usually needs tens of thousands of sequences or more."],
    fails: ["RNN thường với câu dài: quên đầu câu. Học với trọng số lớn mà không cắt gradient: số bị tràn.", "Plain RNN on long sentences forgets the start. Large weights without gradient clipping overflow."],
    use: [
      ["Đoán chữ tiếp theo trên bàn phím điện thoại.", "Next-word prediction on phone keyboards."],
      ["Nhận dạng chữ viết tay và giọng nói trên thiết bị.", "On-device handwriting and speech recognition."],
      ["Dự báo chuỗi cảm biến như nhịp tim, độ rung máy.", "Forecasting sensor streams such as heart rate or vibration."],
    ],
    avoid: ["Chuỗi ngắn và ít dữ liệu: làm trơn hàm mũ hay mô hình Markov ẩn đơn giản và tốt hơn.", "Short series and little data: exponential smoothing or an HMM is simpler and better."],
    drill: {
      q: "Một RNN có $w=0{,}5$ và $|\\tanh'|\\le1$. Sau 10 bước, cỡ gradient truyền ngược còn nhiều nhất bao nhiêu? So với LSTM có cổng quên luôn bằng $0{,}95$.",
      steps: ["Quy tắc chuỗi: nhân 10 thừa số, mỗi thừa số có trị tuyệt đối không quá $0{,}5$.", "$0{,}5^{10}=\\tfrac1{1024}$.", "Theo ô nhớ LSTM: $0{,}95^{10}\\approx0{,}599$."],
      answer: "RNN: nhiều nhất $\\tfrac1{1024}\\approx0{,}001$; LSTM: khoảng $0{,}6$, lớn hơn khoảng 600 lần.",
      qEn: "An RNN has $w=0.5$ and $|\\tanh'|\\le1$. After 10 steps, how large can the backpropagated gradient be? Compare an LSTM whose forget gate is always $0.95$.",
      stepsEn: ["Chain rule: 10 factors, each at most $0.5$ in absolute value.", "$0.5^{10}=\\tfrac1{1024}$.", "Along the LSTM memory cell: $0.95^{10}\\approx0.599$."],
      answerEn: "RNN: at most $\\tfrac1{1024}\\approx0.001$; LSTM: about $0.6$, roughly 600 times larger.",
    },
    verify: [
      { lhs: "Rational(1,2)**10", rhs: "Rational(1,1024)" },
      { lhs: "Rational(19,20)**10", rhs: "Rational(598,1000)", op: ">" },
      { lhs: "Rational(599,1000)", rhs: "Rational(19,20)**10", op: ">" },
      { lhs: "Rational(6,10)", rhs: "Rational(19,20)**10", op: ">" },
    ],
  },
  {
    id: "qlearning",
    title: ["Học tăng cường Q-learning", "Reinforcement learning: Q-learning"],
    tasks: ["decide"],
    fit: { explain: 2, data: 1, speed: 2 },
    story: [
      "Chú cún Mực học ngồi để được thưởng bánh. Không ai nói đáp án, Mực tự thử, được bánh thì nhớ, không được thì đổi cách. Năm 2016, AlphaGo thắng kỳ thủ cờ vây hàng đầu thế giới nhờ học tăng cường kết hợp mạng nơ-ron.",
      "A puppy learns to sit for a treat. Nobody gives the answer; it tries, remembers what earned a treat and changes what did not. In 2016 AlphaGo beat a world-class Go player using reinforcement learning with neural networks.",
    ],
    idea: [
      "Bảng $Q(s,a)$ ghi “làm hành động $a$ ở tình huống $s$ thì về lâu dài được bao nhiêu điểm”. Sau mỗi lần thử, kéo $Q$ về phía phần thưởng vừa nhận cộng giá trị tốt nhất của tình huống mới. Hệ số $\\gamma$ cho biết tương lai đáng giá bao nhiêu so với hiện tại.",
      "A table $Q(s,a)$ records how many points action $a$ in situation $s$ earns in the long run. After each try, pull $Q$ towards the reward just received plus the best value of the new situation. The discount $\\gamma$ says how much the future is worth compared with now.",
    ],
    math: "Q(s,a)\\leftarrow Q(s,a)+\\alpha\\Big[r+\\gamma\\max_{a'}Q(s',a')-Q(s,a)\\Big]",
    mathNote: [
      "$\\alpha$ là tốc độ học, $r$ là phần thưởng vừa nhận. Nếu mọi cặp $(s,a)$ được thử đủ nhiều và $\\alpha$ giảm hợp lý, $Q$ hội tụ tới giá trị tối ưu.",
      "$\\alpha$ is the learning rate and $r$ the reward just received. If every pair $(s,a)$ is tried often enough and $\\alpha$ decays suitably, $Q$ converges to the optimal values.",
    ],
    example: [
      "$Q=2$, $\\alpha=0{,}5$, nhận $r=1$, $\\gamma=0{,}9$, ô mới có $\\max Q=4$. Mục tiêu $1+0{,}9\\cdot4=4{,}6$, nên $Q$ mới $=2+0{,}5\\cdot(4{,}6-2)=3{,}3$.",
      "$Q=2$, $\\alpha=0.5$, reward $r=1$, $\\gamma=0.9$, and the new cell has $\\max Q=4$. The target is $1+0.9\\cdot4=4.6$, so the new $Q=2+0.5\\cdot(4.6-2)=3.3$.",
    ],
    strengths: [
      ["Không cần dữ liệu có nhãn, chỉ cần môi trường cho điểm thưởng.", "Needs no labels, only an environment that gives rewards."],
      ["Học được chiến lược nhiều bước, kể cả hy sinh trước để lợi sau.", "Learns multi-step strategies, including short-term sacrifices."],
      ["Không cần biết luật của môi trường (không cần mô hình).", "Needs no model of the environment’s rules."],
    ],
    weaknesses: [
      ["Cần rất nhiều lần thử; ngoài đời thử sai có thể đắt hoặc nguy hiểm.", "Needs a huge number of tries; real-world trial and error can be costly or dangerous."],
      ["Bảng $Q$ bùng nổ khi tình huống nhiều; phải dùng mạng nơ-ron (DQN).", "The table explodes with many situations; neural networks (DQN) are needed."],
      ["Đặt phần thưởng sai thì máy học “lách luật” thay vì làm điều ta muốn.", "A badly designed reward teaches loopholes instead of the goal."],
    ],
    cost: ["Mỗi cập nhật $O(|A|)$; bộ nhớ $O(|S||A|)$; số lượt thử thường rất lớn.", "$O(|A|)$ per update; memory $O(|S||A|)$; the number of tries is usually huge."],
    data: ["Dữ liệu tự sinh từ việc thử; cần trình mô phỏng để thử an toàn và nhanh.", "Data comes from trying; a simulator makes trying safe and fast."],
    fails: ["Phần thưởng hiếm (chỉ có ở đích xa) khiến máy đi lang thang mãi không học được gì.", "Rare rewards (only at a distant goal) leave the agent wandering without learning."],
    use: [
      ["Chơi game, điều khiển robot trong mô phỏng.", "Playing games and controlling robots in simulation."],
      ["Điều chỉnh đèn giao thông theo lưu lượng.", "Adjusting traffic lights to traffic flow."],
      ["Điều hòa nhiệt độ trung tâm dữ liệu để tiết kiệm điện.", "Cooling data centres to save energy."],
    ],
    avoid: ["Khi có sẵn dữ liệu nhãn tốt cho từng quyết định: học có giám sát đơn giản hơn nhiều.", "When good labels exist for each decision: supervised learning is far simpler."],
    drill: {
      q: "Robot có $Q(s,a)=2$. Nó nhận thưởng $r=1$ và sang ô có $\\max_{a'}Q=4$. Với $\\alpha=0{,}5$, $\\gamma=0{,}9$, $Q(s,a)$ mới là bao nhiêu?",
      steps: ["Mục tiêu: $r+\\gamma\\max Q=1+0{,}9\\cdot4=4{,}6$.", "Sai lệch: $4{,}6-2=2{,}6$.", "$Q$ mới $=2+0{,}5\\cdot2{,}6$."],
      answer: "$3{,}3$.",
      qEn: "A robot has $Q(s,a)=2$. It receives reward $r=1$ and moves to a cell with $\\max_{a'}Q=4$. With $\\alpha=0.5$ and $\\gamma=0.9$, what is the new $Q(s,a)$?",
      stepsEn: ["Target: $r+\\gamma\\max Q=1+0.9\\cdot4=4.6$.", "Difference: $4.6-2=2.6$.", "New $Q=2+0.5\\cdot2.6$."],
      answerEn: "$3.3$.",
    },
    verify: [
      { lhs: "2+Rational(1,2)*(1+Rational(9,10)*4-2)", rhs: "Rational(33,10)" },
      { lhs: "10*(Rational(1,5)**Rational(1,3))**3", rhs: "2" },
    ],
  },
  {
    id: "bandit",
    title: ["Bài toán nhiều tay máy · UCB", "Multi-armed bandits · UCB"],
    tasks: ["decide", "recommend"],
    fit: { explain: 3, data: 2, speed: 3 },
    story: [
      "Câu lạc bộ trường có ba mẫu áp phích tuyển thành viên. Đem cả ba thử đều nhau suốt tháng thì phí lượt xem cho mẫu kém. Chọn ngay mẫu đang dẫn thì có thể bỏ lỡ mẫu tốt hơn. Đây là thế giằng co giữa khám phá và khai thác.",
      "A school club has three recruitment posters. Showing all three equally for a month wastes views on weak ones. Picking today’s leader may miss a better one. This is the tug-of-war between exploring and exploiting.",
    ],
    idea: [
      "UCB cộng cho mỗi lựa chọn một khoản “thưởng vì chưa chắc”: lựa chọn ít được thử có khoản cộng lớn. Mỗi lượt chọn lựa chọn có tổng lớn nhất. Càng thử nhiều, khoản cộng càng nhỏ, máy dần tập trung vào lựa chọn tốt.",
      "UCB gives each option an uncertainty bonus: rarely tried options get a big one. Each round picks the option with the largest total. As tries accumulate the bonus shrinks and play concentrates on the best option.",
    ],
    math: ["\\text{UCB}_a(t)=\\bar x_a+\\sqrt{\\frac{2\\ln t}{n_a}},\\qquad \\text{tổn thất sau }T\\text{ lượt}=O(\\log T)", "\\text{UCB}_a(t)=\\bar x_a+\\sqrt{\\frac{2\\ln t}{n_a}},\\qquad \\text{regret after }T\\text{ rounds}=O(\\log T)"],
    mathNote: [
      "$\\bar x_a$ là tỉ lệ thành công đã thấy, $n_a$ số lần đã chọn, $t$ tổng số lượt. Tổn thất (regret) tăng theo $\\log T$ chứ không theo $T$, nghĩa là về lâu dài gần như không phí.",
      "$\\bar x_a$ is the observed success rate, $n_a$ the times chosen and $t$ the total rounds. Regret grows like $\\log T$ rather than $T$, so almost nothing is wasted in the long run.",
    ],
    example: [
      "Sau 100 lượt: mẫu A tỉ lệ $0{,}6$ qua 50 lần, mẫu B tỉ lệ $0{,}5$ qua 5 lần. $\\text{UCB}_A=0{,}6+\\sqrt{2\\ln100/50}\\approx1{,}03$, $\\text{UCB}_B=0{,}5+\\sqrt{2\\ln100/5}\\approx1{,}86$. Chọn B: nó còn quá ít dữ liệu để kết luận là kém.",
      "After 100 rounds: poster A succeeds $0.6$ of 50 times, poster B $0.5$ of 5 times. $\\text{UCB}_A=0.6+\\sqrt{2\\ln100/50}\\approx1.03$, $\\text{UCB}_B=0.5+\\sqrt{2\\ln100/5}\\approx1.86$. Choose B: it has too little data to be judged weak.",
    ],
    strengths: [
      ["Học trong lúc dùng, không phí cả tháng thử nghiệm.", "Learns while serving, without a month-long test."],
      ["Có đảm bảo toán học về tổn thất.", "Comes with mathematical regret guarantees."],
      ["Rất nhẹ: mỗi lượt chỉ tính vài số.", "Very light: a few numbers per round."],
    ],
    weaknesses: [
      ["Giả định tỉ lệ của mỗi lựa chọn không đổi theo thời gian.", "Assumes each option’s rate stays fixed over time."],
      ["Kết luận thống kê kém rõ ràng hơn thử nghiệm A/B cổ điển.", "Statistical conclusions are less clear-cut than a classic A/B test."],
      ["Bản cơ bản không xét đặc điểm từng người xem (cần bandit có ngữ cảnh).", "The basic version ignores viewer features (needs contextual bandits)."],
    ],
    cost: ["$O(K)$ mỗi lượt với $K$ lựa chọn.", "$O(K)$ per round for $K$ options."],
    data: ["Dữ liệu đến dần từng lượt; vài trăm lượt đã thấy hiệu quả.", "Data arrives round by round; a few hundred rounds already help."],
    fails: ["Thị hiếu đổi nhanh (ví dụ theo mùa) mà vẫn dùng trung bình từ đầu.", "Tastes change quickly (say by season) while averages still start from day one."],
    use: [
      ["Chọn tiêu đề, ảnh bìa hay nút bấm hiệu quả nhất trên trang web.", "Picking the best headline, thumbnail or button on a website."],
      ["Chọn bài luyện tập vừa sức trong ứng dụng học.", "Choosing practice items of the right difficulty in a learning app."],
      ["Phân bổ ngân sách quảng cáo giữa các kênh.", "Allocating ad budget across channels."],
    ],
    avoid: ["Khi cần kết luận khoa học chặt chẽ (thử thuốc): dùng thử nghiệm ngẫu nhiên có kế hoạch trước.", "When you need rigorous scientific conclusions (drug trials): use a pre-planned randomised trial."],
    drill: {
      q: "Sau $t=100$ lượt, mẫu A có tỉ lệ $0{,}6$ qua 50 lần, mẫu B có tỉ lệ $0{,}5$ qua 5 lần. UCB1 chọn mẫu nào ở lượt tiếp theo?",
      steps: ["$2\\ln100\\approx9{,}21$.", "$\\text{UCB}_A=0{,}6+\\sqrt{9{,}21/50}\\approx0{,}6+0{,}429=1{,}029$.", "$\\text{UCB}_B=0{,}5+\\sqrt{9{,}21/5}\\approx0{,}5+1{,}357=1{,}857$."],
      answer: "Chọn B vì $1{,}857>1{,}029$.",
      qEn: "After $t=100$ rounds, poster A succeeded at rate $0.6$ over 50 showings and poster B at $0.5$ over 5. Which does UCB1 show next?",
      stepsEn: ["$2\\ln100\\approx9.21$.", "$\\text{UCB}_A=0.6+\\sqrt{9.21/50}\\approx0.6+0.429=1.029$.", "$\\text{UCB}_B=0.5+\\sqrt{9.21/5}\\approx0.5+1.357=1.857$."],
      answerEn: "B, because $1.857>1.029$.",
    },
    verify: [{ lhs: "Rational(1,2)+sqrt(2*log(100)/5)", rhs: "Rational(3,5)+sqrt(2*log(100)/50)", op: ">" }],
  },
  {
    id: "diffusion",
    title: ["Mô hình khuếch tán sinh ảnh", "Diffusion models for images"],
    tasks: ["generate"],
    fit: { explain: 1, data: 1, speed: 1 },
    story: [
      "Thả giọt mực vào cốc nước, mực loang dần đến khi nước đục đều. Mô hình khuếch tán học cách “quay phim ngược”: từ cốc nước đục, từng bước gom mực lại thành hình rõ nét. Các ứng dụng vẽ tranh bằng AI hiện nay chủ yếu dùng cách này.",
      "Drop ink into water and it spreads until the water is evenly cloudy. A diffusion model learns to play the film backwards: from cloudy water, step by step it gathers the ink into a sharp picture. Most AI image generators today work this way.",
    ],
    idea: [
      "Khi huấn luyện, lấy ảnh thật, trộn thêm nhiễu theo một lịch cố định, rồi dạy mạng nơ-ron đoán xem đã trộn nhiễu gì. Khi sinh ảnh, bắt đầu từ nhiễu thuần và lặp lại việc trừ bớt phần nhiễu mạng đoán ra.",
      "During training, take a real image, add noise on a fixed schedule and teach a network to predict the noise that was added. To generate, start from pure noise and repeatedly remove the noise the network predicts.",
    ],
    math: "x_t=\\sqrt{\\bar\\alpha_t}\\,x_0+\\sqrt{1-\\bar\\alpha_t}\\,\\varepsilon,\\quad \\bar\\alpha_t=\\prod_{s=1}^t(1-\\beta_s),\\qquad \\mathcal L=\\mathbb E\\,\\|\\varepsilon-\\varepsilon_\\theta(x_t,t)\\|^2",
    mathNote: [
      "$\\varepsilon$ là nhiễu chuẩn, $\\beta_s$ là lượng nhiễu ở bước $s$. Vì $\\bar\\alpha_t+(1-\\bar\\alpha_t)=1$, độ lớn tổng thể giữ ổn định trong khi phần ảnh gốc mờ dần.",
      "$\\varepsilon$ is standard noise and $\\beta_s$ the noise added at step $s$. Because $\\bar\\alpha_t+(1-\\bar\\alpha_t)=1$, the overall scale stays steady while the image part fades.",
    ],
    example: [
      "Lịch đơn giản $\\beta=0{,}1$ mỗi bước. Sau 2 bước $\\bar\\alpha_2=0{,}81$: phần ảnh gốc nhân $0{,}9$, phần nhiễu nhân $\\sqrt{0{,}19}\\approx0{,}436$. Điểm ảnh $x_0=2$ gặp nhiễu $\\varepsilon=1$ thành $x_2\\approx2{,}236$.",
      "A simple schedule with $\\beta=0.1$ per step. After 2 steps $\\bar\\alpha_2=0.81$: the image part is scaled by $0.9$, the noise by $\\sqrt{0.19}\\approx0.436$. A pixel $x_0=2$ with noise $\\varepsilon=1$ becomes $x_2\\approx2.236$.",
    ],
    strengths: [
      ["Ảnh sinh ra sắc nét, đa dạng, ít bị “sập mẫu” như GAN.", "Sharp, varied images with less mode collapse than GANs."],
      ["Hàm mất mát đơn giản (bình phương sai số) nên huấn luyện ổn định.", "A simple squared-error loss makes training stable."],
      ["Điều khiển được bằng chữ mô tả, ảnh phác, khung pose.", "Can be steered by text prompts, sketches or poses."],
    ],
    weaknesses: [
      ["Sinh chậm vì cần hàng chục đến hàng trăm bước khử nhiễu.", "Slow sampling: tens to hundreds of denoising steps."],
      ["Huấn luyện cần rất nhiều ảnh và GPU mạnh.", "Training needs huge image sets and strong GPUs."],
      ["Có rủi ro về bản quyền dữ liệu, ảnh giả và thiên kiến.", "Raises risks around data copyright, deepfakes and bias."],
    ],
    cost: ["Sinh một ảnh cần $T'$ lần chạy mạng ($T'$ từ khoảng 20 đến 1000); huấn luyện tốn hàng nghìn giờ GPU.", "One image needs $T'$ network runs ($T'$ from about 20 to 1000); training costs thousands of GPU hours."],
    data: ["Hàng triệu ảnh; tinh chỉnh cho một phong cách riêng có thể chỉ cần vài chục ảnh.", "Millions of images; fine-tuning a personal style can need only a few dozen."],
    fails: ["Chi tiết có cấu trúc chặt như bàn tay, chữ viết, số trên đồng hồ dễ bị sai.", "Tightly structured details such as hands, lettering or clock digits often go wrong."],
    use: [
      ["Vẽ minh họa, ảnh bìa, ý tưởng thiết kế từ mô tả bằng chữ.", "Illustrations, covers and design ideas from text."],
      ["Khôi phục ảnh cũ, phóng to ảnh, xóa vật thể.", "Restoring old photos, upscaling and removing objects."],
      ["Sinh cấu trúc phân tử hay protein mới trong nghiên cứu.", "Generating new molecules or proteins in research."],
    ],
    avoid: ["Khi cần kết quả đúng tuyệt đối (sơ đồ kỹ thuật, số liệu) hoặc phải chạy tức thời trên máy yếu.", "When results must be exact (technical drawings, figures) or run instantly on weak devices."],
    drill: {
      q: "Lịch nhiễu có $\\beta_1=\\beta_2=0{,}1$. Một điểm ảnh $x_0=2$ gặp nhiễu $\\varepsilon=1$. Tính $\\bar\\alpha_2$ và $x_2$.",
      steps: ["$\\bar\\alpha_2=(1-0{,}1)^2=0{,}81$.", "$\\sqrt{\\bar\\alpha_2}=0{,}9$, $\\sqrt{1-\\bar\\alpha_2}=\\sqrt{0{,}19}\\approx0{,}436$.", "$x_2=0{,}9\\cdot2+0{,}436\\cdot1$."],
      answer: "$\\bar\\alpha_2=0{,}81$, $x_2=1{,}8+\\sqrt{0{,}19}\\approx2{,}236$.",
      qEn: "A noise schedule has $\\beta_1=\\beta_2=0.1$. A pixel $x_0=2$ receives noise $\\varepsilon=1$. Find $\\bar\\alpha_2$ and $x_2$.",
      stepsEn: ["$\\bar\\alpha_2=(1-0.1)^2=0.81$.", "$\\sqrt{\\bar\\alpha_2}=0.9$, $\\sqrt{1-\\bar\\alpha_2}=\\sqrt{0.19}\\approx0.436$.", "$x_2=0.9\\cdot2+0.436\\cdot1$."],
      answerEn: "$\\bar\\alpha_2=0.81$, $x_2=1.8+\\sqrt{0.19}\\approx2.236$.",
    },
    verify: [{ lhs: "sqrt(Rational(9,10)*Rational(9,10))*2+sqrt(1-Rational(81,100))*1", rhs: "Rational(9,5)+sqrt(19)/10" }],
  },
  {
    id: "pagerank",
    title: ["PageRank · xếp hạng trên đồ thị", "PageRank · ranking on graphs"],
    tasks: ["reduce", "recommend"],
    fit: { explain: 3, data: 2, speed: 3 },
    story: [
      "Năm 1998, hai sinh viên Larry Page và Sergey Brin hỏi: trang web nào quan trọng? Câu trả lời của họ: trang được nhiều trang quan trọng trỏ tới. Nghe như vòng luẩn quẩn, nhưng đại số tuyến tính giải được, và từ đó Google ra đời.",
      "In 1998 two students, Larry Page and Sergey Brin, asked which web pages matter. Their answer: pages linked to by many important pages. It sounds circular, but linear algebra solves it, and Google grew from it.",
    ],
    idea: [
      "Tưởng tượng một người lướt web: mỗi bước, với xác suất $d$ bấm ngẫu nhiên một liên kết trên trang, còn lại nhảy tới một trang bất kỳ. Lâu dài, tỉ lệ thời gian người đó ở mỗi trang chính là điểm PageRank. Tính bằng cách lặp công thức cho đến khi các điểm đứng yên.",
      "Imagine a web surfer: each step, with probability $d$ they click a random link on the page, otherwise jump to any page. In the long run the share of time spent on each page is its PageRank. Compute it by repeating the formula until the scores stop changing.",
    ],
    math: "r_i=\\frac{1-d}{N}+d\\sum_{j\\to i}\\frac{r_j}{\\text{out}_j},\\qquad r=\\frac{1-d}N\\mathbf 1+dMr",
    mathNote: [
      "$\\text{out}_j$ là số liên kết đi ra từ trang $j$. Với $0<d<1$, phép lặp là ánh xạ co nên luôn hội tụ về một nghiệm duy nhất, đó là vectơ riêng của chuỗi Markov.",
      "$\\text{out}_j$ is the number of links leaving page $j$. For $0<d<1$ the iteration is a contraction, so it always converges to a unique solution, the stationary vector of a Markov chain.",
    ],
    example: [
      "Ba trang A→B, A→C, B→C, C→A, $d=0{,}85$, bắt đầu mỗi trang $\\tfrac13$. Sau một vòng: $r_A=\\tfrac13$, $r_B=\\tfrac{23}{120}\\approx0{,}19$, $r_C=\\tfrac{19}{40}=0{,}475$. C dẫn đầu vì được cả A và B trỏ tới.",
      "Three pages A→B, A→C, B→C, C→A, $d=0.85$, each starting at $\\tfrac13$. After one round: $r_A=\\tfrac13$, $r_B=\\tfrac{23}{120}\\approx0.19$, $r_C=\\tfrac{19}{40}=0.475$. C leads because both A and B link to it.",
    ],
    strengths: [
      ["Chỉ cần cấu trúc liên kết, không cần nhãn.", "Needs only the link structure, no labels."],
      ["Hội tụ chắc chắn, tính được cho đồ thị tỉ cạnh.", "Guaranteed to converge and scales to billions of edges."],
      ["Dùng được cho mọi mạng: trích dẫn, mạng xã hội, đường phố.", "Works on any network: citations, social graphs, road maps."],
    ],
    weaknesses: [
      ["Dễ bị thao túng bằng trang rác trỏ chéo nhau.", "Can be gamed by link farms."],
      ["Không biết nội dung trang có liên quan câu hỏi hay không.", "Knows nothing about whether content matches a query."],
      ["Trang mới chưa ai trỏ tới thì điểm thấp dù hay.", "New pages with no links score low even if good."],
    ],
    cost: ["Mỗi vòng $O(E)$ với $E$ liên kết; thường vài chục vòng là đủ.", "$O(E)$ per round for $E$ links; a few dozen rounds usually suffice."],
    data: ["Một đồ thị có hướng; càng nhiều liên kết càng tin cậy.", "A directed graph; more links give more reliable scores."],
    fails: ["Đồ thị bị chia thành nhóm kín không liên kết qua lại: điểm phụ thuộc mạnh vào $d$.", "Graphs split into closed groups: scores depend heavily on $d$."],
    use: [
      ["Xếp hạng trang web, bài báo khoa học theo trích dẫn.", "Ranking web pages and papers by citations."],
      ["Tìm người có ảnh hưởng trong mạng xã hội.", "Finding influential people in social networks."],
      ["Gợi ý bài học “nền tảng” mà nhiều bài khác dựa vào.", "Suggesting foundational lessons that many others build on."],
    ],
    avoid: ["Khi cần hiểu nội dung câu hỏi: kết hợp với tìm kiếm văn bản hoặc RAG.", "When you need to understand the query’s content: combine with text search or RAG."],
    drill: {
      q: "Ba trang có liên kết A→B, A→C, B→C, C→A. Với $d=0{,}85$ và điểm ban đầu $\\tfrac13$ mỗi trang, tính điểm sau một vòng lặp.",
      steps: ["$\\tfrac{1-d}{3}=0{,}05$. A trỏ 2 trang nên chia $\\tfrac16$ cho B và C; B trỏ C với $\\tfrac13$; C trỏ A với $\\tfrac13$.", "$r_A=0{,}05+0{,}85\\cdot\\tfrac13=\\tfrac13$, $r_B=0{,}05+0{,}85\\cdot\\tfrac16=\\tfrac{23}{120}$.", "$r_C=0{,}05+0{,}85\\cdot(\\tfrac16+\\tfrac13)=\\tfrac{19}{40}$."],
      answer: "$r_A=\\tfrac13$, $r_B=\\tfrac{23}{120}\\approx0{,}19$, $r_C=\\tfrac{19}{40}=0{,}475$.",
      qEn: "Three pages link A→B, A→C, B→C, C→A. With $d=0.85$ and starting scores $\\tfrac13$ each, find the scores after one iteration.",
      stepsEn: ["$\\tfrac{1-d}{3}=0.05$. A has 2 links, so it gives $\\tfrac16$ to B and to C; B gives $\\tfrac13$ to C; C gives $\\tfrac13$ to A.", "$r_A=0.05+0.85\\cdot\\tfrac13=\\tfrac13$, $r_B=0.05+0.85\\cdot\\tfrac16=\\tfrac{23}{120}$.", "$r_C=0.05+0.85\\cdot(\\tfrac16+\\tfrac13)=\\tfrac{19}{40}$."],
      answerEn: "$r_A=\\tfrac13$, $r_B=\\tfrac{23}{120}\\approx0.19$, $r_C=\\tfrac{19}{40}=0.475$.",
    },
    verify: [
      { lhs: "Rational(1,20)+Rational(17,20)*Rational(1,3)", rhs: "Rational(1,3)" },
      { lhs: "Rational(1,20)+Rational(17,20)*Rational(1,6)", rhs: "Rational(23,120)" },
      { lhs: "Rational(1,20)+Rational(17,20)*(Rational(1,6)+Rational(1,3))", rhs: "Rational(19,40)" },
    ],
  },
];

/** 17 thuật toán đã có trong phần học máy, kèm đánh giá ngắn để so sánh cùng bảng. */
export type Known = { lab: string; level: "basic" | "exam" | "adv"; title: Pair; tasks: Task[]; fit: Algorithm["fit"]; plus: Pair; minus: Pair; use: Pair };
export const known: Known[] = [
  { lab: "linear", level: "basic", title: ["Hồi quy tuyến tính", "Linear regression"], tasks: ["number"], fit: { explain: 3, data: 3, speed: 3 }, plus: ["Nhanh, mỗi hệ số có nghĩa rõ.", "Fast; every coefficient has a clear meaning."], minus: ["Chỉ thấy quan hệ thẳng.", "Sees only straight-line relationships."], use: ["Ước lượng giá nhà, thời gian giao hàng.", "Estimating house prices or delivery times."] },
  { lab: "logistic", level: "basic", title: ["Hồi quy logistic", "Logistic regression"], tasks: ["class"], fit: { explain: 3, data: 3, speed: 3 }, plus: ["Cho xác suất, dễ giải thích.", "Gives probabilities and is easy to explain."], minus: ["Ranh giới thẳng.", "Straight decision boundary."], use: ["Dự đoán khả năng bỏ học, khả năng trả nợ.", "Predicting dropout or loan repayment."] },
  { lab: "means", level: "basic", title: ["K-means", "K-means"], tasks: ["cluster"], fit: { explain: 3, data: 2, speed: 3 }, plus: ["Đơn giản, chạy được với dữ liệu lớn.", "Simple and scales to big data."], minus: ["Phải chọn K, chỉ hợp cụm tròn.", "Needs K and suits round clusters only."], use: ["Chia nhóm khách hàng.", "Customer segmentation."] },
  { lab: "knn", level: "basic", title: ["K láng giềng gần nhất", "K-nearest neighbours"], tasks: ["class", "number"], fit: { explain: 3, data: 2, speed: 1 }, plus: ["Không cần huấn luyện.", "No training step."], minus: ["Dự đoán chậm khi dữ liệu lớn, nhạy với thang đo.", "Slow predictions on big data; sensitive to scale."], use: ["Gợi ý sản phẩm tương tự.", "Finding similar products."] },
  { lab: "matrix", level: "basic", title: ["Ma trận nhầm lẫn", "Confusion matrix"], tasks: ["class"], fit: { explain: 3, data: 3, speed: 3 }, plus: ["Thấy rõ loại lỗi nào nhiều.", "Shows which kind of error dominates."], minus: ["Là cách đánh giá, không phải mô hình.", "An evaluation tool, not a model."], use: ["Chọn ngưỡng báo động trong xét nghiệm.", "Choosing alarm thresholds for tests."] },
  { lab: "ridge", level: "exam", title: ["Hồi quy Ridge", "Ridge regression"], tasks: ["number"], fit: { explain: 3, data: 3, speed: 3 }, plus: ["Ổn định khi các cột tương quan.", "Stable with correlated columns."], minus: ["Không loại hẳn cột nào.", "Never removes a column."], use: ["Dự báo với nhiều chỉ số liên quan nhau.", "Forecasting with many related indicators."] },
  { lab: "svm", level: "exam", title: ["Máy vectơ hỗ trợ SVM", "Support vector machine"], tasks: ["class"], fit: { explain: 2, data: 2, speed: 2 }, plus: ["Lề rộng nhất, mạnh với dữ liệu vừa.", "Widest margin; strong on medium data."], minus: ["Chậm với dữ liệu rất lớn, khó chọn kernel.", "Slow on huge data; kernel choice is hard."], use: ["Phân loại văn bản, chữ viết tay.", "Text and handwriting classification."] },
  { lab: "bayes", level: "exam", title: ["Bayes ngây thơ", "Naive Bayes"], tasks: ["class"], fit: { explain: 3, data: 3, speed: 3 }, plus: ["Cực nhanh, ít dữ liệu vẫn chạy.", "Very fast; works with little data."], minus: ["Giả định các đặc trưng độc lập.", "Assumes independent features."], use: ["Lọc thư rác.", "Spam filtering."] },
  { lab: "tree", level: "exam", title: ["Cây quyết định", "Decision tree"], tasks: ["class", "number"], fit: { explain: 3, data: 2, speed: 3 }, plus: ["Đọc như sơ đồ hỏi đáp.", "Reads like a question chart."], minus: ["Dễ quá khớp.", "Overfits easily."], use: ["Quy trình duyệt hồ sơ cần giải thích.", "Explainable application screening."] },
  { lab: "forest", level: "exam", title: ["Rừng ngẫu nhiên", "Random forest"], tasks: ["class", "number"], fit: { explain: 2, data: 2, speed: 2 }, plus: ["Chính xác, ít phải chỉnh.", "Accurate with little tuning."], minus: ["Khó giải thích từng dự đoán.", "Individual predictions are hard to explain."], use: ["Dự báo trên bảng số liệu.", "Predictions on tabular data."] },
  { lab: "boost", level: "exam", title: ["Tăng cường gradient", "Gradient boosting"], tasks: ["class", "number"], fit: { explain: 2, data: 2, speed: 2 }, plus: ["Thường chính xác nhất với bảng số liệu.", "Usually the most accurate on tables."], minus: ["Nhiều tham số, dễ quá khớp nếu chỉnh ẩu.", "Many settings; overfits if tuned carelessly."], use: ["Chấm điểm tín dụng, dự báo nhu cầu.", "Credit scoring and demand forecasting."] },
  { lab: "neural", level: "exam", title: ["Mạng nơ-ron", "Neural network"], tasks: ["class", "number"], fit: { explain: 1, data: 1, speed: 2 }, plus: ["Học được quan hệ rất phức tạp.", "Learns very complex relationships."], minus: ["Cần nhiều dữ liệu, khó giải thích.", "Needs lots of data; hard to explain."], use: ["Ảnh, âm thanh, văn bản.", "Images, audio, text."] },
  { lab: "cnn", level: "adv", title: ["Mạng tích chập CNN", "Convolutional network"], tasks: ["class"], fit: { explain: 1, data: 1, speed: 2 }, plus: ["Hiểu ảnh nhờ bộ lọc dùng chung.", "Understands images through shared filters."], minus: ["Cần nhiều ảnh có nhãn.", "Needs many labelled images."], use: ["Nhận diện vật thể, đọc ảnh y khoa.", "Object recognition and medical imaging."] },
  { lab: "pca", level: "adv", title: ["PCA", "PCA"], tasks: ["reduce"], fit: { explain: 2, data: 2, speed: 3 }, plus: ["Nén nhiều cột thành vài trục chính.", "Compresses many columns into a few main axes."], minus: ["Chỉ bắt được cấu trúc tuyến tính.", "Captures linear structure only."], use: ["Vẽ dữ liệu nhiều chiều lên mặt phẳng.", "Plotting high-dimensional data in 2D."] },
  { lab: "attention", level: "adv", title: ["Transformer", "Transformer"], tasks: ["sequence", "generate"], fit: { explain: 1, data: 1, speed: 1 }, plus: ["Hiểu ngữ cảnh dài, chạy song song.", "Handles long context in parallel."], minus: ["Rất tốn tính toán và dữ liệu.", "Very costly in compute and data."], use: ["Dịch máy, chatbot, tóm tắt.", "Translation, chatbots, summaries."] },
  { lab: "tune", level: "adv", title: ["Tinh chỉnh mô hình", "Fine-tuning"], tasks: ["class", "generate"], fit: { explain: 1, data: 2, speed: 2 }, plus: ["Tận dụng mô hình lớn có sẵn với ít dữ liệu.", "Reuses a big pretrained model with little data."], minus: ["Dễ quên kiến thức cũ, cần tập xác thực.", "Can forget old knowledge; needs validation."], use: ["Mô hình ngôn ngữ cho một lĩnh vực riêng.", "A language model for a specific field."] },
  { lab: "rag", level: "adv", title: ["RAG", "RAG"], tasks: ["generate"], fit: { explain: 2, data: 3, speed: 2 }, plus: ["Trả lời bám tài liệu, cập nhật không cần huấn luyện lại.", "Grounded answers, updated without retraining."], minus: ["Truy xuất sai thì trả lời sai.", "Bad retrieval gives bad answers."], use: ["Trợ lý hỏi đáp theo tài liệu của trường, công ty.", "Assistants answering from a school’s or company’s documents."] },
];
