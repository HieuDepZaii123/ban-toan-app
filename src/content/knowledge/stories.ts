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
      "Một bạn bán trà đá muốn biết đặt giá nào thì lời nhiều nhất. Hàm số bậc hai trả lời bằng một đường parabol có đỉnh rõ ràng, nên thay vì đoán mãi, bạn học được cách tìm điểm cao nhất từ chính công thức. Cái lợi ích không nằm ở việc vẽ được cong, mà ở chỗ biết khi nào một đại lượng tăng rồi bắt đầu giảm.",
      "Trên Bàn Toán, bạn kéo thanh hệ số trong mô phỏng Ghép hình bình phương của tổng để xem đỉnh dịch ra sao, rồi đối chiếu với lời giải từng bước trong Sổ công thức. Khi quên mất dấu của hệ số a, phần chấm lời giải chỉ đúng chỗ lệch dấu thay vì chỉ bảo là sai.",
    ],
    en: [
      "A student selling iced tea wants to know which price brings the most profit. A quadratic function answers with a parabola whose vertex gives the turning point, so instead of guessing all afternoon, you learn to find the peak straight from the formula. The gain is not drawing a curve; it is knowing when a quantity stops rising and starts to fall.",
      "On Bàn Toán, you drag the coefficient in the Completing the square simulation to watch the vertex move, then compare it with the step-by-step solution in the Formula Book. If the sign of a slips, the written-solution checker points at that exact step instead of just marking the whole answer wrong.",
    ],
  },
  ineq: {
    vi: [
      "Bất đẳng thức dạy bạn đặt giới hạn thay vì tìm một con số duy nhất: ngân sách không được vượt quá bao nhiêu, diện tích phải đủ rộng, sai số phải nằm trong ngưỡng nào. Nhờ vậy bạn biết cả cái được phép lẫn cái bị cấm, mà đời sống thường hay cần cái thứ hai hơn.",
      "Bàn Toán có mô phỏng Nhân hai vế với số âm để bạn tự thấy mũi nhỏ chiều đảo lại ngay khi bước qua số âm, rồi chấm từng dòng lập luận khi bạn viết lời giải. Gia sư cũng nhắc kiểm tra điều kiện trước khi chia, nên lỗi đổi chiều không còn là cạm bẫy vô hình.",
    ],
    en: [
      "Inequalities teach you to set limits rather than hunt for one exact number: a budget that must not be exceeded, an area big enough, an error small enough. You learn what is allowed and what is not, and real life often asks for the second part more loudly.",
      "Bàn Toán's Multiplying both sides by a negative number simulation lets you watch the sign flip the moment you cross zero, and the written-solution checker reviews each line you type. The tutor also prompts a condition check before dividing, so a reversed sign stops being an invisible trap.",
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
      "Nếu đạo hàm đi từ quãng đường ra vận tốc, thì tích phân đi ngược lại: từ tốc độ cộng dồn ra quãng đường, từ tốc độ dòng nước ra lượng nước trong bể. Nó dạy bạn cộng những phần rất nhỏ để có một tổng đáng tin, kể cả khi hình dạng không đều.",
      "Mô phỏng Độ dời và quãng đường của Bàn Toán cho bạn thấy hai số có thể khác nhau khi đổi hướng, và diện tích dưới đồ thị vẫn cứ cộng dồn đúng cách. Phần kiểm chứng đối chiếu nguyên hàm bằng đạo hàm ngược lại, nên lỗi quên hằng số C cũng lộ ra ngay.",
    ],
    en: [
      "If a derivative goes from distance to speed, an integral goes back: from speed to distance travelled, from flow rate to water in the tank. It teaches you to add up tiny pieces into a trustworthy total, even when the shape is irregular.",
      "Bàn Toán's Displacement and distance travelled simulation shows two numbers parting ways when direction changes, while the area under the graph still accumulates correctly. Verification differentiates your antiderivative back, so a forgotten constant C shows up right away.",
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
      "Hình học không gian tập tưởng tượng nhưng có ích rất đời thường: tính lượng sơn, dung tích bể, chiều cao không đo được. Từ tam giác đến khối tròn xoay, bạn học cách biến một vật ba chiều thành vài hình phẳng quen thuộc.",
      "Bàn Toán mô phỏng Góc nội tiếp cùng chắn một cung để bạn kéo đỉnh trên cùng một đường tròn và thấy góc vẫn đứng yên. Khi cần chứng minh góc vuông, Xưởng Hình tự dựng trung điểm và đặt đường tròn đường kính, rồi giải thích lý do chọn đường phụ ấy.",
    ],
    en: [
      "Geometry sounds imaginary yet pays everyday bills: paint needed, tank capacity, a height you cannot measure. From triangles to solids of revolution, you learn to turn a three-dimensional object into a few familiar flat shapes.",
      "Bàn Toán's Inscribed angles subtending the same arc simulation lets you drag a vertex around a circle while the angle stays put. When a right angle needs proving, the Geometry Workshop constructs the midpoint and a diameter circle, then explains why it chose that auxiliary line.",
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
      "Xác suất không đoán vận may, nó đo mức độ bất ngờ một cách có trật tự: xét nghiệm dương tính có thật sự đáng lo không, tỉ lệ lỗi của một lô hàng cao đến đâu. Học xác suất giúp bạn hỏi lại mẫu số trước khi tin vào một con số phần trăm.",
      "Trong mô phỏng Gieo hai xúc xắc có điều kiện, Bàn Toán thu hẹp mẫu ngay trước mắt bạn khi thêm một điều kiện, nên sự đổi mẫu số không còn là câu nói suông. Gia sư nhắc phân biệt độc lập với loại trừ, hai lỗi dễ nhầm nhất khi đọc đề.",
    ],
    en: [
      "Probability does not gamble on luck; it measures surprise in an orderly way: whether a positive test is really worrying, how often a batch fails. It teaches you to ask about the denominator before trusting a percentage.",
      "In the Rolling two dice with a condition simulation, Bàn Toán shrinks the sample space right before your eyes once a condition is added, so the changing denominator stops being an abstract phrase. The tutor reminds you to tell independence apart from mutual exclusion, the two classic mix-ups.",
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
};
