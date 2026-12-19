import type { ScienceLayer } from "./lessons.ts";

export type ModelLesson = {
  lab: "linear" | "logistic" | "means" | "knn" | "tree" | "forest" | "boost" | "neural" | "bayes" | "attention" | "tune" | "rag" | "pca" | "matrix" | "ridge" | "svm" | "cnn";
  title: string;
  titleEn: string;
  bits: string[];
  bitsEn: string[];
  drill: ScienceLayer["drill"];
};

export const models: Record<"basic" | "exam" | "adv", ModelLesson[]> = {
  basic: [
    {
      lab: "linear",
      title: "Hồi quy tuyến tính · Linear regression",
      titleEn: "Linear regression",
      bits: [
        "Dự đoán một đại lượng liên tục. Với $x$ là quãng đường (km), $\\hat y=b+wx$ là thời gian (phút). Bình phương nhỏ nhất chọn $b,w$ để tổng bình phương sai số nhỏ nhất. Một km tăng thêm ứng với $w$ phút trong mô hình.",
        "Đường thẳng qua (1, 7) và (3, 13) có hệ số góc 3 và hệ số tự do 4. Chuyến 2 km mất khoảng 10 phút. Dự đoán ngoài khoảng đã đo cần kiểm tra thêm.",
      ],
      bitsEn: [
        "Predict a continuous quantity. For distance $x$ in km, $\\hat y=b+wx$ estimates minutes. Least squares picks $b,w$ to minimise the sum of squared errors. The slope gives minutes per extra km.",
        "The line through (1, 7) and (3, 13) has slope 3 and intercept 4. A 2 km trip takes an estimated 10 minutes. Check extrapolations separately.",
      ],
      drill: {
        q: "Đường thẳng qua (2, 9) và (6, 17) dự đoán bao nhiêu phút cho 5 km?",
        qEn: "How many minutes does the line through (2, 9) and (6, 17) predict for 5 km?",
        steps: ["Chia độ tăng thời gian cho độ tăng quãng đường.", "$w=(17-9)/(6-2)=2$, $b=9-2\\cdot2=5$."],
        stepsEn: ["Divide the change in time by the change in distance.", "$w=(17-9)/(6-2)=2$, $b=9-2\\cdot2=5$."],
        answer: "$5+2\\cdot5=15$ phút.",
        answerEn: "$5+2\\cdot5=15$ minutes.",
      },
    },
    {
      lab: "logistic",
      title: "Hồi quy logistic · Logistic regression",
      titleEn: "Logistic regression",
      bits: [
        "Để dự đoán chuyến trễ (nhãn 1), biến điểm số $z=b+wx$ thành xác suất $p=1/(1+e^{-z})$. Khi huấn luyện, entropy chéo phạt nặng dự đoán sai mà quá tự tin.",
        "Với $z=0$, $p=0{,}5$. Nếu báo trễ khi $p\\ge t$, tăng ngưỡng $t$ làm giảm hoặc giữ nguyên số cảnh báo nhưng có thể bỏ sót thêm chuyến trễ.",
      ],
      bitsEn: [
        "To predict delays (label 1), turn the score $z=b+wx$ into a probability $p=1/(1+e^{-z})$. During training, cross-entropy penalises confident mistakes heavily.",
        "At $z=0$, $p=0.5$. If alerts fire at $p\\ge t$, raising the threshold cannot increase alert counts and may miss more delays.",
      ],
      drill: {
        q: "Với $z=\\ln 3$, hệ thống có báo trễ ở ngưỡng 0,8 không?",
        qEn: "For $z=\\ln 3$, does a threshold of 0.8 trigger an alert?",
        steps: ["Dùng tính chất nghịch đảo của hàm mũ và logarit.", "$e^{-\\ln 3}=1/3$, $p=1/(1+1/3)=3/4$."],
        stepsEn: ["Use the inverse relationship between exponentials and logarithms.", "$e^{-\\ln 3}=1/3$, $p=1/(1+1/3)=3/4$."],
        answer: "Không, 75% thấp hơn 80%.",
        answerEn: "No, 75% is below 80%.",
      },
    },
    {
      lab: "means",
      title: "Phân cụm K-means",
      titleEn: "K-means clustering",
      bits: [
        "Khi chưa có nhãn, chọn K tâm, gán mỗi điểm cho tâm gần nhất rồi lấy trung bình từng cụm không rỗng làm tâm mới. Lặp để giảm tổng bình phương khoảng cách Euclid tới tâm. Khởi tạo khác nhau có thể cho kết quả khác nhau.",
        "Hai chuyến 6 và 10 phút có tâm 8 phút. Nếu dùng cả thời gian và quãng đường, đổi km sang mét có thể đổi cụm. Chọn thang đo trước khi phân nhóm.",
      ],
      bitsEn: [
        "With no labels, choose K centres, assign each point to its nearest centre and average each nonempty cluster to update its centre. Repeat to reduce the sum of squared Euclidean distances to centres. Initialisation can affect the result.",
        "Trips of 6 and 10 minutes have centre 8. When combining duration and distance, converting km to metres may change assignments. Choose scales before clustering.",
      ],
      drill: {
        q: "Với dữ liệu 1, 3, 8, 12 và hai tâm 1, 9, tìm tâm sau một vòng và tổng bình phương khoảng cách mới.",
        qEn: "For 1, 3, 8, 12 and centres 1 and 9, find the centres after one iteration and the new sum of squared distances.",
        steps: ["Tìm điểm giữa hai tâm ban đầu.", "Ranh giới là 5. Hai nhóm (1, 3) và (8, 12) có trung bình 2 và 10."],
        stepsEn: ["Find the midpoint of the initial centres.", "The boundary is 5. Groups (1, 3) and (8, 12) average 2 and 10."],
        answer: "Tâm 2 và 10, tổng $1+1+4+4=10$.",
        answerEn: "Centres 2 and 10, sum $1+1+4+4=10$.",
      },
    },
    {
      lab: "knn",
      title: "K láng giềng gần nhất · KNN",
      titleEn: "K-nearest neighbours (KNN)",
      bits: [
        "Với điểm mới, tính khoảng cách Euclid đến từng mẫu đã gắn nhãn. Chọn k mẫu gần nhất rồi lấy lớp có nhiều phiếu nhất. Quy định trước cách xử lý khoảng cách bằng nhau ở ranh giới.",
        "Nếu ba hàng xóm gần nhất thuộc A, B, B thì k = 1 chọn A còn k = 3 chọn B. Chuẩn hóa các biến bằng thống kê tập huấn luyện để biến có đơn vị lớn không lấn át. Chọn k bằng tập xác thực.",
      ],
      bitsEn: [
        "Measure Euclidean distance from the query to each labelled sample. Take the k nearest and vote for the most frequent class. Specify a tie rule for equal distances at the cutoff.",
        "For neighbours A, B, B in distance order, k = 1 selects A while k = 3 selects B. Scale features using training statistics so large units do not dominate. Choose k on validation data.",
      ],
      drill: {
        q: "Các nhãn theo khoảng cách tăng nghiêm ngặt là B, A, A, B, B. Với k = 3, A nhận bao nhiêu phiếu?",
        qEn: "Labels in strictly increasing distance order are B, A, A, B, B. With k = 3, how many votes go to A?",
        steps: ["Chỉ giữ ba mẫu đầu.", "Đếm A trong B, A, A."],
        stepsEn: ["Keep the first three only.", "Count A in B, A, A."],
        answer: "2 phiếu, chọn A.", answerEn: "2 votes, select A.",
      },
    },
    {
      "lab": "matrix",
      "title": "Đánh giá phân loại · Ma trận nhầm lẫn",
      "titleEn": "Classification metrics · Confusion matrix",
      "bits": [
        "Khi lọc thư rác, TP là thư rác bị chặn, FP là thư thường bị chặn nhầm, FN là thư rác lọt qua, TN là thư thường được giữ. Ngưỡng quyết định biến điểm dự đoán thành nhãn.",
        "Precision = TP/(TP + FP) đo độ tin cậy của cảnh báo. Recall = TP/(TP + FN) đo khả năng tìm đủ. Tỉ lệ không xác định khi mẫu số bằng 0. Với 8 thư rác trong 10 thư bị chặn, precision là 80%."
      ],
      "bitsEn": [
        "In a spam filter TP counts blocked spam, FP blocked ordinary mail, FN missed spam and TN retained ordinary mail. A threshold turns scores into decisions.",
        "Precision = TP/(TP + FP) measures alert reliability. Recall = TP/(TP + FN) measures coverage. A zero denominator makes a rate undefined. If 8 of 10 blocked messages are spam, precision is 80%."
      ],
      "drill": {
        "q": "Có 12 thư rác, bộ lọc chặn 9 thư rác và 6 thư thường. Tính precision và recall.",
        "qEn": "Of 12 spam messages, 9 are blocked along with 6 ordinary messages. Find precision and recall.",
        "steps": [
          "Đếm 15 thư bị chặn, 12 thư rác thật.",
          "Lần lượt chia 9 cho 15 và 12."
        ],
        "stepsEn": [
          "Count 15 blocked messages and 12 actual spam messages.",
          "Divide 9 by 15 and by 12 respectively."
        ],
        "answer": "Precision 60%, recall 75%.",
        "answerEn": "Precision 60%, recall 75%."
      }
    },
  ],
  exam: [
    {
      lab: "tree",
      title: "Cây quyết định · Decision tree",
      titleEn: "Decision tree",
      bits: [
        "Cây hỏi lần lượt các câu như “quãng đường có vượt 5 km không?”. Mỗi nhánh dẫn tới câu tiếp theo hoặc một lá dự đoán. Với phân loại, độ hỗn tạp Gini là $G=1-\\sum_c p_c^2$, trong đó $p_c$ là tỉ lệ lớp c tại nút.",
        "Một nút có 3 chuyến đúng giờ và 1 chuyến trễ cho Gini 0,375. Ưu tiên phép chia giảm Gini nhiều nhất sau khi tính theo số mẫu mỗi nhánh. Giới hạn độ sâu giúp tránh học thuộc.",
      ],
      bitsEn: [
        "A tree asks questions such as “Is the trip longer than 5 km?” Each branch leads to another question or a prediction leaf. For classification, Gini impurity is $G=1-\\sum_c p_c^2$, with class proportions $p_c$ at the node.",
        "Three on-time trips and one delay give Gini 0.375. Prefer splits with the largest decrease after weighting children by sample count. Limiting depth helps prevent overfitting.",
      ],
      drill: {
        q: "Nút gồm 4 đúng giờ và 2 trễ tách thành (3 đúng, 0 trễ) và (1 đúng, 2 trễ). Gini giảm bao nhiêu?",
        qEn: "A node with 4 on-time trips and 2 delays splits into (3 on time, 0 late) and (1 on time, 2 late). Find the Gini decrease.",
        steps: ["Tính Gini riêng cho nút cha và hai nút con.", "Nút cha có $G=4/9$. Hai con có Gini 0 và $4/9$, mỗi con chiếm một nửa số mẫu."],
        stepsEn: ["Compute impurity for the parent and each child.", "Parent Gini is $4/9$. Children have 0 and $4/9$, each with half the samples."],
        answer: "Giảm $4/9-2/9=2/9$.",
        answerEn: "Decrease $4/9-2/9=2/9$.",
      },
    },
    {
      lab: "forest",
      title: "Rừng ngẫu nhiên · Random forest",
      titleEn: "Random forest",
      bits: [
        "Huấn luyện nhiều cây riêng rẽ, thường lấy mẫu có hoàn lại cho từng cây và chọn ngẫu nhiên một nhóm đặc trưng để xét tại mỗi nút. Trong hồi quy, lấy trung bình dự đoán để giảm dao động nếu các cây không cùng mắc một kiểu lỗi.",
        "Ba cây dự báo 9, 10, 14 phút cho trung bình 11 phút. Nếu tất cả đều thiếu dữ liệu giờ cao điểm, thêm cây khó sửa được sai lệch chung.",
      ],
      bitsEn: [
        "Train trees separately, typically sampling rows with replacement per tree and considering a random subset of features at each split. Regression averages predictions to reduce variability when errors differ across trees.",
        "Trees predicting 9, 10 and 14 minutes average 11. Adding trees may not fix shared bias if all lack rush-hour data.",
      ],
      drill: {
        q: "Ba cây cho xác suất trễ 0,1, 0,6 và 0,65. So sánh lấy trung bình xác suất với bỏ phiếu đa số sau khi áp ngưỡng 0,5.",
        qEn: "Trees estimate delay probabilities of 0.1, 0.6 and 0.65. Compare probability averaging with majority voting at threshold 0.5.",
        steps: ["Thử áp ngưỡng trước và sau khi lấy trung bình.", "Trung bình là $1{,}35/3=0{,}45$. Hai cây riêng lẻ vượt ngưỡng."],
        stepsEn: ["Apply the threshold before and after averaging.", "The mean is $1.35/3=0.45$. Two individual trees exceed the threshold."],
        answer: "Trung bình cho nhãn đúng giờ, đa số cho nhãn trễ.",
        answerEn: "Averaging predicts on time, voting predicts late.",
      },
    },
    {
      lab: "boost",
      title: "Tăng cường gradient · Gradient boosting",
      titleEn: "Gradient boosting",
      bits: [
        "Xây cây tuần tự. Mỗi cây mới $h$ học theo hướng âm của đạo hàm mất mát theo dự đoán $F$. Với mất mát $(y-F)^2/2$, mục tiêu là phần dư $y-F$. Cập nhật $F\\leftarrow F+\\eta h$ với tốc độ học dương $\\eta$.",
        "Nếu dự đoán 12 phút và cây mới đề nghị giảm 4 phút, tốc độ học 0,25 đưa dự đoán về 11 phút. Chọn số vòng theo sai số trên tập xác thực để hạn chế học quá khớp.",
      ],
      bitsEn: [
        "Build trees sequentially. Each new tree $h$ fits the negative loss gradient with respect to prediction $F$. For loss $(y-F)^2/2$, the target is the residual $y-F$. Update $F\\leftarrow F+\\eta h$ with positive learning rate $\\eta$.",
        "Starting at 12 minutes, a correction of −4 with learning rate 0.25 gives 11 minutes. Select the number of rounds using validation error to limit overfitting.",
      ],
      drill: {
        q: "Thực tế 20 phút, ban đầu đoán 10. Nếu mỗi cây khớp đúng phần dư hiện tại và tốc độ học là 0,5, sau hai vòng dự đoán bao nhiêu?",
        qEn: "Actual time is 20 minutes, initial prediction 10. Each tree fits the current residual exactly with learning rate 0.5. Predict after two rounds.",
        steps: ["Tính lại phần dư sau mỗi lần cập nhật.", "Vòng đầu tăng 5 lên 15, còn thiếu 5 phút."],
        stepsEn: ["Recompute the residual after each update.", "Round one adds 5 to reach 15, leaving a residual of 5 minutes."],
        answer: "$15+0{,}5\\cdot5=17{,}5$ phút.",
        answerEn: "$15+0.5\\cdot5=17.5$ minutes.",
      },
    },
    {
      lab: "neural",
      title: "Mạng nơ-ron · Neural network",
      titleEn: "Neural network",
      bits: [
        "Một nơ-ron tính $z=wx+b$ rồi áp dụng hàm kích hoạt như $\\mathrm{ReLU}(z)=\\max(0,z)$. Nếu chỉ xếp các lớp tuyến tính có hệ số tự do, cả mạng vẫn rút gọn thành một phép biến đổi dạng $Wx+b$.",
        "Với $z=2x-3$, đầu ra ReLU tại 1 và 2 là 0 và 1. Khi lan truyền ngược, nhân các đạo hàm theo quy tắc chuỗi. ReLU có đạo hàm 0 bên trái, 1 bên phải và không khả vi tại 0.",
      ],
      bitsEn: [
        "A neuron computes $z=wx+b$ then applies an activation such as $\\mathrm{ReLU}(z)=\\max(0,z)$. Stacking only affine layers still reduces to a single map $Wx+b$.",
        "For $z=2x-3$, ReLU outputs 0 and 1 at inputs 1 and 2. Backpropagation multiplies derivatives along each path. ReLU has derivative 0 on the left and 1 on the right and is not differentiable at zero.",
      ],
      drill: {
        q: "Cho $a=\\max(0,2w-1)$ và $L=(a-5)^2/2$. Tính đạo hàm theo w tại $w=2$ và cập nhật một bước với tốc độ 0,1.",
        qEn: "Given $a=\\max(0,2w-1)$ and $L=(a-5)^2/2$, differentiate with respect to w at $w=2$ and take one gradient descent step of size 0.1.",
        steps: ["Xác định nhánh ReLU trước khi lấy đạo hàm.", "$a=3>0$, $dL/dw=(3-5)\\cdot2=-4$."],
        stepsEn: ["Identify the active ReLU branch before differentiating.", "$a=3>0$, $dL/dw=(3-5)\\cdot2=-4$."],
        answer: "Đạo hàm −4, trọng số mới 2,4.",
        answerEn: "Derivative −4, new weight 2.4.",
      },
    },
    {
      lab: "bayes",
      title: "Phân loại Bayes ngây thơ · Naive Bayes",
      titleEn: "Naive Bayes classification",
      bits: [
        "Với lớp C, nhân xác suất ban đầu P(C) với các xác suất quan sát từng đặc trưng khi biết C. Chia điểm của mỗi lớp cho tổng điểm dương để được xác suất hậu nghiệm. Mô hình giả sử các đặc trưng độc lập khi đã biết lớp.",
        "Ví dụ thư rác chiếm 20%. Từ khóa xuất hiện trong 80% thư rác và 10% thư thường. Khi thấy từ đó, xác suất thư rác là 0,16/(0,16 + 0,08) ≈ 66,7%. Các từ gần đồng nghĩa có thể khiến mô hình đếm lặp bằng chứng.",
      ],
      bitsEn: [
        "Multiply the prior P(C) by the likelihood of each observed feature given class C. Divide each score by the positive sum of scores to obtain posterior probabilities. Features are assumed independent given the class.",
        "Suppose 20% of mail is spam. A keyword occurs in 80% of spam and 10% of ordinary mail. Seeing it raises the spam probability to 0.16/(0.16 + 0.08) ≈ 66.7%. Near synonyms may double-count evidence.",
      ],
      drill: {
        q: "Hai lớp có xác suất ban đầu bằng nhau. Xác suất thấy tín hiệu lần lượt là 0,6 và 0,2. Khi thấy tín hiệu, xác suất lớp đầu là bao nhiêu?",
        qEn: "Two classes have equal priors. Signal likelihoods are 0.6 and 0.2. Given the signal, what is the first class probability?",
        steps: ["Nhân mỗi khả năng với 0,5.", "Chia 0,3 cho tổng 0,3 + 0,1."],
        stepsEn: ["Multiply each likelihood by 0.5.", "Divide 0.3 by 0.3 + 0.1."],
        answer: "75%.", answerEn: "75%.",
      },
    },
    {
      "lab": "ridge",
      "title": "Hồi quy Ridge · Điều chuẩn L2",
      "titleEn": "Ridge regression · L2 regularisation",
      "bits": [
        "Với dữ liệu đã trừ trung bình, Ridge một biến chọn w để cực tiểu tổng bình phương phần dư cộng λw², λ ≥ 0. Đặt đạo hàm bằng 0 cho w = Σxy/(Σx² + λ) khi mẫu dương.",
        "Nếu Σxy = 12 và Σx² = 4, tăng λ từ 0 lên 2 làm w giảm từ 3 xuống 2. Hệ số nhỏ hơn có thể giảm nhạy cảm với nhiễu. Chọn λ bằng dữ liệu xác thực và chuẩn hóa các biến trên tập học."
      ],
      "bitsEn": [
        "For centred data, single-feature ridge minimises the sum of squared residuals plus λw² with λ ≥ 0. Setting the derivative to zero gives w = Σxy/(Σx² + λ) for a positive denominator.",
        "With Σxy = 12 and Σx² = 4, increasing λ from 0 to 2 shrinks w from 3 to 2. Shrinkage can reduce noise sensitivity. Choose λ on validation data and scale features on training data."
      ],
      "drill": {
        "q": "Σxy = −18, Σx² = 6 và λ = 3. Tính w.",
        "qEn": "Σxy = −18, Σx² = 6 and λ = 3. Find w.",
        "steps": [
          "Cộng λ vào mẫu số.",
          "Chia −18 cho 9. Phép co giữ dấu hệ số."
        ],
        "stepsEn": [
          "Add λ to the denominator.",
          "Divide −18 by 9. Shrinkage preserves the sign."
        ],
        "answer": "w = −2.",
        "answerEn": "w = −2."
      }
    },
    {
      "lab": "svm",
      "title": "Máy vectơ hỗ trợ · SVM",
      "titleEn": "Support vector machines · SVM",
      "bits": [
        "Với hai lớp tách được tuyến tính, SVM biên cứng xét các siêu phẳng phân loại đúng. Với mỗi siêu phẳng, đo khoảng cách đến mẫu gần nhất rồi chọn siêu phẳng làm khoảng cách đó lớn nhất. Những mẫu chạm hai mép biên là vectơ hỗ trợ.",
        "Trong một chiều, nếu lớp trái kết thúc ở 2 và lớp phải bắt đầu ở 8, ngưỡng tối ưu là 5. Mỗi bên cách ngưỡng 3. Khi hai lớp xen nhau, cần cho phép vi phạm biên hoặc đổi cách biểu diễn."
      ],
      "bitsEn": [
        "For linearly separable classes, a hard-margin SVM maximises the minimum sample distance among correct separating hyperplanes. Points on the margin boundaries are support vectors.",
        "In one dimension, if the left class ends at 2 and the right starts at 8, the optimal threshold is 5 with distance 3 on each side. Overlap may require slack or a different representation."
      ],
      "drill": {
        "q": "Hai mẫu gần khe phân cách nhất trên trục số là −2 và 6. Tìm ngưỡng tối ưu và khoảng cách một phía.",
        "qEn": "The nearest samples across the gap on a number line are −2 and 6. Find the best threshold and one-sided margin.",
        "steps": [
          "Đặt ngưỡng ở trung điểm.",
          "Chia độ rộng khe 8 cho 2."
        ],
        "stepsEn": [
          "Use their midpoint.",
          "Halve the gap of 8."
        ],
        "answer": "Ngưỡng 2, khoảng cách 4.",
        "answerEn": "Threshold 2, margin 4."
      }
    },
  ],
  adv: [
    {
      lab: "attention",
      title: "Transformer và cơ chế chú ý",
      titleEn: "Transformers and attention",
      bits: [
        "Mỗi đơn vị văn bản (token) có biểu diễn vectơ. Trong một đầu tự chú ý, truy vấn q so với từng khóa $k_i$ qua điểm $s_i=q^\\top k_i/\\sqrt d$, với d là số chiều khóa. Trọng số $a_i=e^{s_i}/\\sum_j e^{s_j}$ trên các vị trí được phép cho đầu ra $\\sum_i a_i v_i$, với $v_i$ là vectơ giá trị.",
        "Hai điểm bằng nhau cho mỗi giá trị trọng số 1/2 nếu chỉ có hai vị trí. Transformer kết hợp nhiều đầu chú ý với mạng truyền thẳng và thông tin vị trí. Khi sinh tự hồi quy, mặt nạ chặn token tương lai.",
      ],
      bitsEn: [
        "Each token has a vector representation. In one self-attention head, query q scores keys $k_i$ by $s_i=q^\\top k_i/\\sqrt d$, where d is key dimension. Weights $a_i=e^{s_i}/\\sum_j e^{s_j}$ over allowed positions give output $\\sum_i a_i v_i$ for value vectors $v_i$.",
        "Two equal scores give equal halves when only two positions are available. Transformers combine attention heads with feed-forward networks and position information. Autoregressive generation masks future tokens.",
      ],
      drill: {
        q: "Hai điểm sau chia tỉ lệ là 0 và $\\ln 3$, hai giá trị vô hướng là 2 và 10. Đầu ra của đầu chú ý là bao nhiêu?",
        qEn: "Scaled scores are 0 and $\\ln 3$, with scalar values 2 and 10. Find the attention head output.",
        steps: ["Lấy hàm mũ rồi chia cho tổng.", "Hai số mũ cho 1 và 3, nên trọng số là 1/4 và 3/4."],
        stepsEn: ["Exponentiate and divide by the sum.", "Exponentials give 1 and 3, hence weights 1/4 and 3/4."],
        answer: "$(2+3\\cdot10)/4=8$.",
        answerEn: "$(2+3\\cdot10)/4=8$.",
      },
    },
    {
      lab: "tune",
      title: "Tinh chỉnh mô hình · Fine-tuning",
      titleEn: "Fine-tuning",
      bits: [
        "Bắt đầu từ mô hình đã huấn luyện. Với tinh chỉnh có giám sát, dùng các cặp đầu vào và đầu ra mẫu để cập nhật toàn bộ hoặc một phần tham số. Có thể giữ cố định mô hình gốc và chỉ học các tham số bổ sung.",
        "Ví dụ, dạy mô hình tách tin nhắn thành tuyến xe và giờ khởi hành. Tách theo chuyến trước khi tạo các cách diễn đạt khác nhau để tránh rò rỉ dữ liệu. So sánh với mô hình gốc trên cùng tập chưa dùng và kiểm tra cả kỹ năng cũ.",
      ],
      bitsEn: [
        "Start from a pretrained model. Supervised fine-tuning uses input and target pairs to update all or some parameters. One can also freeze the base model and train added parameters only.",
        "For example, train a model to extract route and departure time from messages. Split by trip before generating paraphrases to prevent leakage. Compare with the base model on the same unseen set and check older skills too.",
      ],
      drill: {
        q: "Trên 80 tin mới, mô hình gốc tách đúng cả hai trường cho 56 tin, bản tinh chỉnh cho 68 tin. Tỉ lệ đúng tăng bao nhiêu điểm phần trăm?",
        qEn: "On 80 new messages, exact matches rise from 56 to 68 after fine-tuning. What is the gain in percentage points?",
        steps: ["Giữ nguyên mẫu số khi so sánh.", "$56/80=70\\%$, $68/80=85\\%$."],
        stepsEn: ["Keep the denominator fixed.", "$56/80=70\\%$, $68/80=85\\%$."],
        answer: "Tăng 15 điểm phần trăm trên tập này.",
        answerEn: "A gain of 15 percentage points on this set.",
      },
    },
    {
      lab: "rag",
      title: "Sinh câu trả lời có truy xuất tài liệu · RAG",
      titleEn: "Retrieval-augmented generation (RAG)",
      bits: [
        "Chia tài liệu thành đoạn có nguồn và ngày hiệu lực. Lập chỉ mục để tìm theo từ khóa hoặc vectơ. Khi có câu hỏi, lấy các đoạn liên quan, đưa vào ngữ cảnh rồi yêu cầu mô hình trả lời kèm dẫn chứng. Cập nhật chỉ mục có thể đổi thông tin mà không đổi trọng số.",
        "Với lịch xe thay đổi hằng tuần, tìm lịch còn hiệu lực bằng RAG và dùng mô hình đã tinh chỉnh để trình bày đúng mẫu. Nếu chỉ tìm thấy lịch cũ, báo thiếu căn cứ. Đo riêng khả năng tìm đúng tài liệu và mức độ câu trả lời bám sát nguồn.",
      ],
      bitsEn: [
        "Split documents into passages with sources and effective dates. Index by keywords or vectors. Retrieve relevant passages at query time and give them to the model to answer with evidence. Updating the index can refresh facts without changing weights.",
        "For weekly timetable changes, retrieve the current schedule with RAG and use a fine-tuned model for formatting. If only expired schedules appear, report insufficient evidence. Measure retrieval quality separately from answer faithfulness.",
      ],
      drill: {
        q: "Có 4 đoạn liên quan trong kho. Trong 5 đoạn đầu tìm được, 3 đoạn liên quan. Tính precision@5 và recall@5. Có thể kết luận câu trả lời đúng chưa?",
        qEn: "Four passages in the collection are relevant. Three of the top five are relevant. Find precision@5 and recall@5. Is the answer necessarily correct?",
        steps: ["Precision chia cho số đoạn lấy về, recall chia cho tổng số đoạn liên quan.", "$3/5=60\\%$, $3/4=75\\%$."],
        stepsEn: ["Precision divides by the retrieved count, recall by the relevant count.", "$3/5=60\\%$, $3/4=75\\%$."],
        answer: "Precision 60%, recall 75%. Vẫn phải đối chiếu từng kết luận với nguồn.",
        answerEn: "Precision 60%, recall 75%. Check each claim against its source.",
      },
    },
    {
      lab: "pca",
      title: "Phân tích thành phần chính · PCA",
      titleEn: "Principal component analysis (PCA)",
      bits: [
        "Trừ trung bình từng biến rồi chiếu mỗi điểm lên một vectơ đơn vị u. Thành phần chính thứ nhất chọn hướng có phương sai hình chiếu lớn nhất. Đổi dấu u chỉ đảo chiều trục.",
        "Nếu hai trị riêng của ma trận hiệp phương sai là 9 và 1, trục chính đầu giữ 9/(9+1) = 90% phương sai. Giảm chiều có thể làm mất thông tin phân lớp vì PCA không dùng nhãn.",
      ],
      bitsEn: [
        "Centre each feature and project each point onto a unit vector u. The first principal component maximises projected variance. Negating u only reverses the axis.",
        "For covariance eigenvalues 9 and 1, the first component retains 9/(9+1) = 90% of variance. Reducing dimensions can discard class information because PCA ignores labels.",
      ],
      drill: {
        q: "Với ba trị riêng 6, 3, 1, hai trục chính đầu giữ bao nhiêu phần trăm phương sai?",
        qEn: "With eigenvalues 6, 3, 1, what percentage of variance do the first two components retain?",
        steps: ["Cộng hai trị riêng lớn nhất.", "Chia 9 cho tổng cả ba trị riêng."],
        stepsEn: ["Add the two largest eigenvalues.", "Divide 9 by the sum of all three."],
        answer: "90%.", answerEn: "90%.",
      },
    },
    {
      "lab": "cnn",
      "title": "Mạng tích chập · CNN",
      "titleEn": "Convolutional neural networks · CNN",
      "bits": [
        "Một bộ lọc trượt trên ảnh, nhân từng phần tử với ô tương ứng rồi cộng. Ta dùng quy ước tương quan chéo thường gặp trong CNN, không lật bộ lọc. Dùng chung trọng số giúp nhận ra cùng mẫu ở nhiều vị trí.",
        "Với ảnh 5 × 5, bộ lọc 3 × 3, bước 1 và không đệm, đầu ra là 3 × 3. Bộ lọc lấy tổng cột phải trừ tổng cột trái phản ứng mạnh với cạnh dọc chuyển từ tối sang sáng."
      ],
      "bitsEn": [
        "A sliding filter multiplies corresponding image entries and sums the products. We use the usual CNN cross-correlation convention without flipping the filter. Shared weights detect the same pattern at different locations.",
        "A 5 × 5 image with a 3 × 3 filter, stride 1 and no padding yields a 3 × 3 output. Right column sum minus left column sum responds strongly to dark-to-light vertical edges."
      ],
      "drill": {
        "q": "Ảnh 7 × 7, bộ lọc 3 × 3, bước 2, không đệm. Có bao nhiêu giá trị đầu ra cho một bộ lọc?",
        "qEn": "A 7 × 7 image uses a 3 × 3 filter, stride 2 and no padding. How many outputs per filter?",
        "steps": [
          "Đếm vị trí bắt đầu từ 0 trên mỗi trục.",
          "Các vị trí 0, 2, 4 cho 3 hàng và 3 cột."
        ],
        "stepsEn": [
          "Count starts from zero along each axis.",
          "Starts 0, 2, 4 give three rows and three columns."
        ],
        "answer": "9 giá trị.",
        "answerEn": "9 values."
      }
    },
  ],
};
