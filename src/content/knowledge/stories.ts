/**
 * Một câu chuyện ngắn cho mỗi chuyên đề kiến thức: đoạn đầu là lợi ích khi học,
 * đoạn sau là cách kiến thức đó nối với công cụ trên Bàn Toán.
 * Song ngữ Việt – Anh để trang tờ không phụ thuộc vào từ điển dịch máy.
 */
export type KnowledgeStory = {
  vi: readonly [string, string];
  en: readonly [string, string];
};

export const KNOWLEDGE_STORIES: Readonly<Record<string, KnowledgeStory>> = {
  quadratic: {
    vi: [
      "Một bạn bán trà đá muốn biết đặt giá nào thì lời nhiều nhất. Với mỗi lần tăng giá, bạn thử ước tính số cốc sẽ bán được. Nếu lượng bán giảm đều theo giá và chi phí mỗi cốc cố định, lợi nhuận là một hàm bậc hai có đồ thị quay xuống.",
      "Tra công thức đỉnh parabol trên Bàn Toán, bạn tìm được mức giá lý tưởng trong mô hình. Quầy chỉ nhận giá tròn nghìn đồng, nên bạn so sánh các mức gần đỉnh và hai đầu khoảng giá cho phép trước khi viết lại bảng giá.",
    ],
    en: [
      "A student selling iced tea wants to know which price brings in the most profit. If the number of cups sold falls linearly as the price rises and the cost per cup stays fixed, the profit curve is a downward-opening parabola.",
      "The vertex formula on Bàn Toán gives an ideal price in the model. The stall only charges whole thousands of VND, so the student compares the available prices nearest the vertex and the endpoints of the allowed range before rewriting the sign.",
    ],
  },
  ineq: {
    vi: [
      "Lớp còn 300.000 đồng. Sau khi mua quà, lớp phải giữ lại ít nhất 60.000 đồng tiền xe. Mỗi món giá 20.000 đồng. Mai tính ra phải mua ít nhất mười hai món. Cả lớp nhìn vào chiếc ví rồi nhìn Mai.",
      "Trên Bàn Toán, Mai thử nhân hai vế bất đẳng thức với một số âm. Dấu so sánh đổi chiều. Mai sửa “ít nhất” thành “nhiều nhất” và thử món thứ mười ba. Quả nhiên, tiền xe chỉ còn 40.000 đồng.",
    ],
    en: [
      "The class has 300,000 VND and must keep at least 60,000 for bus fares. Each gift costs 20,000. Mai announces they must buy at least twelve gifts. Everyone looks at the wallet, then at Mai.",
      "On Bàn Toán, Mai tries multiplying both sides of an inequality by a negative number. The sign reverses. She changes “at least” to “at most” and checks a thirteenth gift. Sure enough, only 40,000 VND would remain.",
    ],
  },
  exp: {
    vi: [
      "Mũ và logarit là ngôn ngữ của mọi thứ tăng hay giảm theo tỉ lệ: lãi kép, phân rã, độ lớn của âm thanh. Hiểu được chúng, bạn đọc được tin tức về tăng trưởng mà không bị lừa bởi những con số phần trăm nghe rất to, và biết rút gọn những biểu thức dài bằng vài bước gọn.",
      "Trong mô phỏng Căn có trả lại số ban đầu?, Bàn Toán cho bạn thử giá trị âm để tự thấy vì sao căn bậc chẵn không đi ngược lại được mãi mãi. Khi giải phương trình mũ, phần chấm lời giải nhắc điều kiện cơ số và miền xác định trước khi bạn kéo logarit vào hai vế.",
    ],
    en: [
      "Exponents and logarithms are the language of anything that grows or shrinks by a factor: compound interest, radioactive decay, loudness. With them you can read growth headlines without being fooled by big-sounding percentages and collapse long expressions into a few clean steps.",
      "In the Does a root give the original number? simulation, Bàn Toán lets you try a negative value and see why an even root cannot undo every step. When solving exponential equations, the written-solution checker asks for the base and domain conditions before you take logarithms of both sides.",
    ],
  },
  sequence: {
    vi: [
      "Dãy số biến những thứ lặp lại mỗi tháng thành một quy luật có thể tính trước: tiền gửi, số ghế theo hàng, quãng đường quả bóng nảy. Học dãy số giúp bạn trả lời câu hỏi rất thực tế là sau mười bước thì tổng cộng có bao nhiêu, mà không phải cộng từng số một.",
      "Bàn Toán mở mô phỏng Tổng riêng của cấp số nhân để bạn bật từng số hạng và nhìn tổng lớn dần thế nào, rồi tự đối chiếu với công thức. Nếu nhầm công sai và công bội, gia sư chỉ đúng bước đầu tiên bị lệch để bạn sửa tiếp chứ không chốt đáp số thay bạn.",
    ],
    en: [
      "Sequences turn things that repeat every month into a rule you can calculate ahead: savings, seats per row, the bounce of a ball. They answer a very practical question, how much there will be after ten steps, without adding the terms one by one.",
      "Bàn Toán's Partial sums of a geometric sequence simulation reveals each term as the total builds up, ready to compare with the formula. If you mix up the common difference and ratio, the tutor flags the first slippery step and lets you fix the rest yourself.",
    ],
  },
  trig: {
    vi: [
      "Lượng giác bắt đầu từ những tam giác nhưng đi xa hơn nhiều: đo chiều cao của tòa nhà không thể leo tới, rồi mô tả sóng, thủy triều và dao động của con lắc. Học được sin và cos, bạn có thêm một bộ từ vựng cho mọi chuyện lặp theo chu kì.",
      "Trong mô phỏng Biên độ và chu kì sóng sin của Bàn Toán, bạn kéo thanh biên độ và chu kì để xem đường sóng giãn ra hay co lại ngay lập tức. Xưởng Hình lại nối lượng giác với hình vẽ, để định lí sin và cosin không còn là hai dòng công thức đứng riêng lẻ.",
    ],
    en: [
      "Trigonometry starts with triangles but travels much further: measuring a building you cannot climb, then describing waves, tides and a swinging pendulum. Once sin and cos make sense, you gain a vocabulary for everything that repeats in cycles.",
      "In Bàn Toán's Amplitude and period of the sine wave simulation, drag the sliders and watch the wave stretch or tighten at once. The Geometry Workshop then ties trigonometry back to figures, so the sine and cosine rules stop being two lonely formulas.",
    ],
  },
  limit: {
    vi: [
      "Giới hạn trả lời câu hỏi ta đi về đâu, ngay cả khi chỗ đó không thể đặt ngón tay vào. Nhờ nó mà đạo hàm, tích phân và tiệm cận có nền tảng, và bạn biết phân biệt một giá trị đang tiến sát mãi với một giá trị thực sự bằng nhau.",
      "Mô phỏng Khi nào dãy nằm trong dải ε? của Bàn Toán biến định nghĩa khô khan thành một phép thử: thu hẹp dải xem dãy còn nằm trong đó không. Khi gặp dạng vô định, phần chấm lời giải bắt bạn nói rõ đã khử nhân tử nào trước khi thay số.",
    ],
    en: [
      "A limit says where something is heading even when you cannot put a finger on the destination. It grounds derivatives, integrals and asymptotes, and teaches you to tell approaching a value from actually being equal to it.",
      "Bàn Toán's When does the sequence stay inside the ε strip? turns a dry definition into a hands-on test: shrink the strip and see whether the terms still fit. On indeterminate forms, the written-solution checker asks which factor you cancelled before substituting.",
    ],
  },
  derivative: {
    vi: [
      "Đạo hàm đo tốc độ thay đổi tại đúng một khoảnh khắc, nên nó trả lời những câu hỏi mà công thức trung bình làm không nổi: lúc nào xe đang nhanh nhất, kích thước nào cho hộp rộng nhất, điểm nào lợi nhuận bắt đầu đi xuống.",
      "Với mô phỏng Cắt giấy, gấp hộp, tìm cực đại, Bàn Toán để bạn tự đổi kích thước miếng giấy rồi kiểm lại bằng đạo hàm, thấy hai cách cùng gặp một đáp số. Khi viết lời giải, phần kiểm tra điều kiện nhắc đừng kết luận cực trị chỉ vì đạo hàm bằng không.",
    ],
    en: [
      "A derivative measures how fast something changes at one exact moment, answering questions an average rate cannot: when the car is fastest, which cut makes the biggest box, where profit starts to fall.",
      "With the Cut paper, fold a box, find the maximum simulation, Bàn Toán lets you change the sheet size and then check it by differentiation, watching two methods land on the same answer. When you write the solution, the condition check warns against calling every zero derivative a turning point.",
    ],
  },
  survey: {
    vi: [
      "Khảo sát hàm số là cách đọc một đường cong như đọc bản đồ: đi lên ở đâu, đỉnh ở đâu, tiến về đâu ở hai đầu. Có bản đồ ấy, bạn biết trước một phương trình có mấy nghiệm mà không cần thử từng con số một.",
      "Trong mô phỏng Một đường ngang, mấy nghiệm?, bạn kéo một đường ngang qua đồ thị trên Bàn Toán và đếm giao điểm cùng lúc với việc biện luận theo tham số. Gia sư gợi ý nhìn dấu đạo hàm trước, rồi mới bàn đến cực trị và tiệm cận.",
    ],
    en: [
      "Curve sketching is reading a graph like a map: where it climbs, where it peaks, where it heads at both ends. With that map you can tell how many solutions an equation has without testing numbers one by one.",
      "In the One horizontal line, how many solutions? simulation, drag a line across the graph on Bàn Toán and count intersections alongside your parameter discussion. The tutor suggests reading the derivative sign first, before talking about extrema and asymptotes.",
    ],
  },
  integral: {
    vi: [
      "Hà chạy từ tiệm may đến kho cách đó hai kilômét rồi quay về theo đúng đường cũ. Điện thoại ghi bốn kilômét, còn vị trí cuối cùng trùng khít với điểm xuất phát. An thắc mắc vì sao cả hai kết quả đều đúng.",
      "Trên Bàn Toán, An xem mô phỏng Độ dời và quãng đường. Tích phân vận tốc có dấu cho độ dời bằng không. Tích phân độ lớn vận tốc cho bốn kilômét. Khi tính tiền xăng, Hà biết ngay mình cần con số nào.",
    ],
    en: [
      "Hà rides two kilometres from the shop to the warehouse and comes straight back along the same road. Her phone records four kilometres but puts her exactly where she started. An wonders how both readings can be right.",
      "In the displacement and distance simulation on Bàn Toán, An integrates signed velocity and gets zero displacement. Integrating speed gives four kilometres. Hà knows which figure belongs in her fuel log.",
    ],
  },
  vector: {
    vi: [
      "Vectơ tách độ lớn khỏi hướng, nên lực, vận tốc và độ dời không còn lẫn vào nhau. Khi biết cộng và chiếu vectơ, bạn có thể tính khoảng cách từ một điểm đến một đường thẳng mà không phải đo bằng thước trên bản vẽ.",
      "Bàn Toán mở mô phỏng Hình chiếu của vectơ để bạn kéo đầu mũi tên và xem bóng của nó ngắn lại hay dài ra theo góc. Xưởng Hình dùng chính tọa độ ấy để chứng minh vuông góc, còn Sổ công thức giữ sẵn công thức tích vô hướng cho lúc bạn cần tra nhanh.",
    ],
    en: [
      "Vectors separate size from direction, so force, velocity and displacement stop being muddled together. Once you can add and project them, you can find the distance from a point to a line without reaching for a ruler on the drawing.",
      "Bàn Toán's Projection of a vector simulation lets you drag the arrowhead and watch its shadow lengthen or shrink with the angle. The Geometry Workshop uses the same coordinates to prove right angles, and the Formula Book keeps the dot product ready when you need a quick check.",
    ],
  },
  analytic: {
    vi: [
      "Hình giải tích đặt hình học lên hệ trục Oxy, biến mỗi đường thẳng và mỗi đường tròn thành một phương trình. Lợi ích là bạn được chọn vũ khí: khi vẽ khó, quay sang đại số; khi đại số rối, quay lại nhìn hình.",
      "Trong mô phỏng Dây cung và tiếp tuyến, Bàn Toán cho bạn kéo một dây cung tiến dần về tiếp tuyến để tự thấy đạo hàm là giới hạn của độ dốc. Xưởng Hình còn dựng thêm đường phụ và kiểm chứng các bước dựng bằng Lean khi hình được hỗ trợ.",
    ],
    en: [
      "Analytic geometry puts figures on the Oxy axes, turning every line and circle into an equation. The benefit is choice: when drawing gets hard, switch to algebra; when algebra gets messy, look back at the picture.",
      "In the Chord and tangent simulation, Bàn Toán lets you slide a chord towards a tangent and see the derivative emerge as a limiting slope. The Geometry Workshop can add an auxiliary line and check supported constructions with Lean.",
    ],
  },
  triangle: {
    vi: [
      "Khi căng tấm bạt trước tiệm, An cần dựng một góc vuông. Cậu đánh dấu hai đoạn dài ba mét và bốn mét từ góc bạt, rồi kéo đến khi hai dấu cách nhau năm mét.",
      "Trong Xưởng Hình của Bàn Toán, An vẽ lại tam giác và kiểm tra ba bình phương. Vì 9 cộng 16 bằng 25, định lý Pythagore đảo giải thích vì sao góc giữa hai cạnh ngắn là góc vuông.",
    ],
    en: [
      "To set out a right angle for the shop awning, An marks points three and four metres from the corner along its edges, then adjusts the angle until the marks are five metres apart.",
      "An redraws the triangle in the Geometry Workshop on Bàn Toán. Since nine plus sixteen equals twenty-five, the converse of Pythagoras’ theorem explains why the two shorter sides meet at a right angle.",
    ],
  },
  combo: {
    vi: [
      "Tổ hợp dạy cách đếm không cần liệt kê: chọn ban tổ chức, chia ca trực, hay hiểu vì sao số cách tăng nhanh đến thế. Biết đếm đúng giúp bạn không bị lạc giữa hàng ngàn khả năng và không đếm trùng một trường hợp hai lần.",
      "Mô phỏng Hệ số trong tam giác Pascal của Bàn Toán để bạn bấm vào từng ô và thấy nó bằng tổng hai ô phía trên, nối thẳng với nhị thức Newton. Phần chấm lời giải viết kiểm tra từng bước đếm, kể cả lỗi quên chia khi thứ tự không quan trọng.",
    ],
    en: [
      "Combinatorics teaches counting without listing: forming a committee, rota planning, or understanding why the number of options explodes. Counting right keeps you from losing your way among thousands of possibilities or counting the same case twice.",
      "Bàn Toán's Coefficients in Pascal's triangle simulation lets you tap a cell and see it as the sum of the two above, linking straight to the binomial theorem. The written-solution checker reviews each counting step, including a forgotten division when order does not matter.",
    ],
  },
  probability: {
    vi: [
      "An gieo hai con xúc xắc công bằng, độc lập. Hà nhìn trước và chỉ báo rằng ít nhất một con ra mặt sáu. An đoán cơ hội cả hai cùng ra sáu vẫn là một phần ba mươi sáu.",
      "Trên Bàn Toán, An chọn điều kiện ấy trong mô phỏng gieo hai xúc xắc. Chỉ còn mười một cặp kết quả có thứ tự, đồng khả năng. Đúng một cặp có hai mặt sáu, nên xác suất bây giờ là một phần mười một.",
    ],
    en: [
      "An rolls two independent fair dice. Hà takes a peek and says at least one shows a six. An thinks the chance of two sixes is still one in thirty-six.",
      "An selects that condition in the dice simulation on Bàn Toán. Eleven equally likely ordered pairs remain. Just one has two sixes, so the conditional probability is one in eleven.",
    ],
  },
  "thong-ke": {
    vi: [
      "Hai lớp có cùng điểm trung bình có thể học rất khác nhau, và thống kê mô tả cho bạn thấy sự khác ấy bằng trung vị, độ phân tán và biểu đồ hộp. Đó là lý do bạn đọc được báo cáo mà không nuốt nguyên lấy một con số trung bình đẹp đẽ.",
      "Mô phỏng Cùng trung bình, khác độ phân tán của Bàn Toán đặt hai mẫu cạnh nhau để bạn kéo một giá trị bất thường và xem ai bị kéo lệch, ai đứng vững. Cách thử ấy biến khái niệm phương sai từ công thức thành một quan sát có thể nhớ lâu.",
    ],
    en: [
      "Two classes with the same average can learn very differently, and descriptive statistics shows the gap through the median, spread and box plot. That is why you can read a report without swallowing one tidy average whole.",
      "Bàn Toán's Same mean, different spread simulation puts two samples side by side; drag an outlier and watch which measure moves and which holds steady. The experiment turns variance from a formula into something you remember seeing.",
    ],
  },
  "linear-algebra": {
    vi: [
      "Đại số tuyến tính gom nhiều phương trình và nhiều chiều vào cùng một khung, nên bài toán ba ẩn hay phép quay trong không gian đều được viết gọn bằng ma trận. Đây là ngôn ngữ nền cho đồ họa máy tính, tối ưu và học máy, không chỉ là đề thi đại học.",
      "Với mô phỏng Ma trận biến đổi hình vuông, Bàn Toán cho bạn đổi từng số trong ma trận và xem hình vuông quay, co hay lệch ngay lập tức. Khi một ma trận làm hình bị dẹt về một đường, bạn hiểu ngay vì sao định thức bằng không thì không có ma trận nghịch đảo.",
    ],
    en: [
      "Linear algebra packs many equations and many dimensions into one frame, so a three-variable system or a rotation in space becomes a compact matrix expression. It is the underlying language of computer graphics, optimisation and machine learning, not just an exam topic.",
      "With the Matrix transforming a square simulation, Bàn Toán lets you change one entry at a time and watch the square rotate, stretch or shear at once. When the matrix flattens the square onto a line, you see why a zero determinant means no inverse.",
    ],
  },
  "calculus-advanced": {
    vi: [
      "Giải tích nâng cao nối đạo hàm một biến với nhiều biến cùng đổi: đâu là hướng đi dốc nhất, đâu là điểm dừng trên một bề mặt. Đó là công cụ để huấn luyện mô hình, tối ưu chi phí và hiểu các định luật vật lý viết bằng phương trình vi phân.",
      "Mô phỏng Gradient trên bản đồ đường mức của Bàn Toán vẽ mũi tên vuông góc với các đường mức, để bạn thấy hướng tăng nhanh nhất không phải lúc nào cũng là hướng ngắn nhất. Phần chấm lời giải và kiểm chứng ký hiệu giúp bắt lỗi đạo hàm riêng trước khi nó lan sang cả bài toán tối ưu.",
    ],
    en: [
      "Advanced calculus carries derivatives from one variable into several changing at once: which way is steepest, where a surface levels off. It is the tool behind training models, optimising costs and reading physical laws written as differential equations.",
      "Bàn Toán's Gradient on a contour map simulation draws arrows perpendicular to the level curves, showing that the steepest climb is not always the shortest path. Solution checking and symbolic verification catch a bad partial derivative before it spoils the whole optimisation.",
    ],
  },
  "probability-advanced": {
    vi: [
      "Xác suất nâng cao hỏi vì sao trung bình của nhiều lần đo lại ổn định hơn một lần đo đơn lẻ, và khi nào một tổng lớn có thể xấp xỉ bằng phân phối chuẩn. Hiểu được điều đó, bạn đọc được kết quả khảo sát và không hoang mang trước một mẫu nhỏ lệch bất thường.",
      "Trong mô phỏng Phân phối của trung bình mẫu, Bàn Toán cho bạn tăng cỡ mẫu và nhìn đám đông điểm trung bình thắt lại quanh giá trị thật. Gia sư dẫn từng bước từ kỳ vọng đến phương sai, còn bạn tự kiểm lại điều kiện áp dụng trước khi dùng định lí giới hạn trung tâm.",
    ],
    en: [
      "Advanced probability asks why the average of many measurements steadies down compared with a single reading, and when a large sum can be approximated by a normal distribution. With that in hand, you can read survey results without panicking over one odd small sample.",
      "In the Distribution of the sample mean simulation, Bàn Toán lets you increase the sample size and watch the cloud of averages tighten around the true value. The tutor walks from expectation to variance, while you check the conditions before invoking the central limit theorem.",
    ],
  },
  distributions: {
    vi: [
      "Mỗi phân phối là một khuôn mẫu cho ngẫu nhiên: nhị thức cho số lần thành công, Poisson cho số sự kiện trong một khoảng thời gian, chuẩn cho sai số đo. Chọn đúng khuôn thì một câu hỏi dài bỗng rút về vài tham số quen thuộc.",
      "Bàn Toán mở mô phỏng Phân phối thường gặp để bạn chỉnh tham số và so sánh các dạng phân phối cạnh nhau, thay vì chỉ nhìn bảng công thức. Khi cần phân biệt có thay thế hay không, phần chấm lời giải nhắc ngay điều kiện của mô hình đang dùng.",
    ],
    en: [
      "Each distribution is a template for randomness: binomial for successes in fixed trials, Poisson for events in a time interval, normal for measurement error. Pick the right template and a long question collapses into a few familiar parameters.",
      "Bàn Toán's Common distributions simulation lets you adjust parameters and compare shapes side by side instead of staring at a table of formulas. When sampling with or without replacement gets muddled, the written-solution checker flags the model's condition right away.",
    ],
  },
  linalg: {
    vi: [
      "Một nhóm sinh viên cần chia ngân sách cho ba câu lạc bộ sao cho tổng tiền, số buổi và số người đều khớp với kế hoạch. Ba điều kiện thành một hệ ba phương trình. Khi viết hệ thành ma trận và khử Gauss, nhóm thấy ngay hệ có một nghiệm, vô số nghiệm hay vô nghiệm.",
      "Trên trang Đại học của Bàn Toán, bạn đọc từng bước khử Gauss rồi quay một vectơ đơn vị trong hình động để thấy chỉ vài hướng giữ nguyên khi nhân với ma trận. Đó là các vectơ riêng, công cụ được dùng tiếp trong phép lặp và bình phương tối thiểu.",
    ],
    en: [
      "A group of students must split a budget among three clubs so that the money, the number of sessions and the headcount all match the plan. The three conditions form a system of three equations. Written as a matrix and reduced by Gaussian elimination, the system shows at once whether it has one solution, infinitely many or none.",
      "On the University page of Bàn Toán, you read each elimination step and then spin a unit vector in the animation to see that only a few directions keep their line under the matrix. Those are the eigenvectors, which the course reuses for repeated multiplication and least squares.",
    ],
  },
  calculus: {
    vi: [
      "Một bạn muốn biết máy tính bỏ túi tính sin của một góc nhỏ bằng cách nào. Câu trả lời là chuỗi Taylor: cộng vài số hạng đầu đã cho kết quả rất sát. Giải tích đại học cho biết cần cộng bao nhiêu số hạng để sai số nhỏ hơn mức mong muốn.",
      "Trang Đại học của Bàn Toán có hình động để bạn thêm từng số hạng Taylor và nhìn đường xấp xỉ bám sát đồ thị sin. Bạn cũng có thể cho một điểm đi ngược gradient từng bước nhỏ và xem nó xuống tới đáy thung lũng.",
    ],
    en: [
      "A student wonders how a pocket calculator finds the sine of a small angle. The answer is a Taylor series: adding the first few terms already gives a very close result. University calculus tells you how many terms you need for the error to fall below a chosen bound.",
      "The University page of Bàn Toán has an animation where you add Taylor terms one by one and watch the approximation hug the sine graph. You can also send a point against the gradient in small steps and watch it reach the bottom of the valley.",
    ],
  },
  stats: {
    vi: [
      "Một quán nước muốn biết trung bình mỗi khách mua bao nhiêu cốc nhưng chỉ ghi được một tuần. Định lí giới hạn trung tâm cho biết trung bình của mẫu dao động quanh giá trị thật theo một quy luật gần chuẩn, nên quán có thể nêu kèm một khoảng tin cậy thay vì một con số trơ trọi.",
      "Trên trang Đại học của Bàn Toán, bạn cộng thêm xúc xắc và xem biểu đồ tổng dần thành hình chuông. Một hình động khác lấy nhiều mẫu liên tiếp để bạn thấy khoảng 95% số khoảng tin cậy phủ được trung bình thật.",
    ],
    en: [
      "A drinks stall wants to know how many cups an average customer buys, but it has only one week of records. The central limit theorem says the sample mean fluctuates around the true value in a nearly normal pattern, so the stall can report a confidence interval instead of a bare number.",
      "On the University page of Bàn Toán, you add dice and watch the histogram of their sum turn into a bell. Another animation draws sample after sample so you can see about 95% of the confidence intervals cover the true mean.",
    ],
  },
  discrete: {
    vi: [
      "Một hồ cá được thả 200 con, mỗi tháng đàn cá tăng theo tỉ lệ với số cá đang có nhưng bị giới hạn bởi sức chứa của hồ. Phương trình vi phân logistic mô tả đúng quy luật đó và cho biết đàn cá sẽ dừng ở mức nào. Nửa còn lại của môn học là toán rời rạc, với đồ thị và phép đếm.",
      "Trên trang Đại học của Bàn Toán, bạn tăng số bước Euler và xem đường gấp khúc bám sát nghiệm logistic thật. Một hình động khác thêm từng cạnh vào đồ thị để bạn thấy tổng bậc các đỉnh luôn tăng đúng 2.",
    ],
    en: [
      "A pond is stocked with 200 fish. Each month the population grows in proportion to its size but is limited by the pond's capacity. The logistic differential equation captures that rule and tells you where the population will level off. The other half of the course is discrete mathematics, with graphs and counting.",
      "On the University page of Bàn Toán, you raise the number of Euler steps and watch the polyline follow the exact logistic solution. Another animation adds edges to a graph one at a time so you can see the sum of degrees always rise by exactly 2.",
    ],
  },
  stochastic: {
    vi: [
      "Một bạn mua cổ phiếu giá 100 nghìn đồng và muốn biết sau một năm giá thường nằm ở đâu. Giải tích ngẫu nhiên mô tả giá như một chuyển động Brown hình học, rồi dùng bổ đề Itô để tính cả mức trung bình lẫn mức giữa của giá, và cho thấy hai mức này khác nhau khi giá dao động mạnh.",
      "Trên trang Đại học của Bàn Toán, bạn tăng số bước của một bước đi ngẫu nhiên và xem nó thành chuyển động Brown. Một hình khác chia quỹ đạo thành lưới ngày càng mịn để bạn thấy tổng bình phương các bước nhảy dồn về đúng độ dài thời gian.",
    ],
    en: [
      "Someone buys a share at 100 thousand dong and wants to know where the price usually sits after a year. Stochastic calculus models the price as geometric Brownian motion, then uses Itô's lemma to compute both the average and the middle price, and shows the two differ when prices swing strongly.",
      "On the University page of Bàn Toán, you raise the number of steps of a random walk and watch it turn into Brownian motion. Another figure cuts a path into ever finer grids so you can see the sum of squared jumps settle at exactly the length of time.",
    ],
  },
};
