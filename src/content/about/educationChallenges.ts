import { englishHref } from "../../lib/langPath.ts";

type Example = { title: string; problem: string; solution: string; action: string; question: string; hint: string; answer: string };

// Each example opens the same activity in both editions, including the static pages.
const examples: { href: string; vi: Example; en: Example }[] = [
  {
    href: "/vi-sao?f=pythagore",
    vi: {
      title: "Thuộc công thức rồi quên sau kỳ thi",
      problem: "Em nhớ a² + b² = c² cho tam giác vuông khi làm bài kiểm tra. Nếu quên, em có thể tự tìm lại công thức ấy bằng một hình vẽ không?",
      solution: "Bàn Toán gợi ý xếp bốn tam giác vuông giống nhau vào một khay vuông. Em chọn từng bước để tính diện tích khay theo hai cách và tự suy ra công thức.",
      question: "Một sân hình chữ nhật dài 12 m, rộng 5 m. Đi theo đường chéo thay vì men theo hai cạnh từ một góc tới góc đối diện, em đi ít hơn bao nhiêu mét?",
      hint: "Vẽ hai lối đi. Đường chéo là cạnh nào của tam giác vuông?",
      answer: "Đường chéo dài √(12² + 5²) = 13 m. Đi theo hai cạnh dài 17 m, nên em đi ít hơn 4 m.",
      action: "Khám phá định lý Pythagore",
    },
    en: {
      title: "A formula remembered only until the exam",
      problem: "You remember a² + b² = c² for a right triangle during the test. If you forget it later, could you work it out again from a drawing?",
      solution: "Bàn Toán starts with four identical right triangles inside a square. Choose each step to find the square’s area in two ways and derive the formula yourself.",
      question: "A rectangular court measures 12 m by 5 m. How much shorter is the diagonal walk between opposite corners than walking along two edges?",
      hint: "Sketch both paths. Which side of the right triangle is the diagonal?",
      answer: "The diagonal measures √(12² + 5²) = 13 m. The two edges total 17 m, so the shortcut saves 4 m.",
      action: "Prove Pythagoras’ theorem",
    },
  },
  {
    href: "/t/limit?tab=nc&n=lim-r-cool",
    vi: {
      title: "Làm được bài mẫu, khó áp dụng vào đời sống",
      problem: "Trong một mô hình, cốc trà nóng 85 °C đặt trong phòng giữ ở 25 °C. Để thật lâu, nhiệt độ trà sẽ tiến gần đến mức nào? Câu hỏi này liên quan gì đến giới hạn?",
      solution: "Em dự đoán, kéo thanh thời gian trong mô phỏng rồi ghi lại nhiệt độ trà. Độ chênh lệch với nhiệt độ phòng thay đổi ra sao? Hãy dùng điều em thấy để giải thích giới hạn.",
      question: "Một chai nước lạnh 4 °C đặt trong phòng 28 °C. Cứ 10 phút, độ chênh nhiệt độ giảm một nửa. Sau 20 phút nước ở nhiệt độ nào và về lâu dài sẽ tiến tới mức nào?",
      hint: "Tính độ chênh ban đầu. Nước lạnh hơn phòng nên cần trừ độ chênh còn lại khỏi 28 °C.",
      answer: "Độ chênh giảm từ 24 xuống 12 rồi 6 °C. Sau 20 phút nước ở 22 °C. Khi độ chênh tiến về 0, nhiệt độ nước tiến tới 28 °C.",
      action: "Mô phỏng cốc trà nguội",
    },
    en: {
      title: "A familiar exercise looks different in real life",
      problem: "In a model, tea starts at 85 °C in a room kept at 25 °C. What temperature will the tea approach over time? How does this relate to limits?",
      solution: "Make a prediction, then move the time slider in the simulation and record the temperature. Watch the gap between the two temperatures change and explain the limit in your own words.",
      question: "A bottle of water at 4 °C sits in a room at 28 °C. The temperature gap halves every 10 minutes. What is the water temperature after 20 minutes, and what is its limit?",
      hint: "Start with the gap. The water is colder than the room, so subtract the remaining gap from 28 °C.",
      answer: "The gap falls from 24 to 12 to 6 °C. The water reaches 22 °C after 20 minutes and approaches 28 °C as the gap tends to zero.",
      action: "Try the cooling tea simulation",
    },
  },
  {
    href: "/ban-do-kien-thuc?k=6.phan-so",
    vi: {
      title: "Cùng sai một phép tính, mỗi em vướng một chỗ",
      problem: "Cùng tính sai −1/2 + 1/3, một em quên quy đồng, em khác lại nhầm dấu. Thầy cô nên cho từng em ôn gì?",
      solution: "Bản đồ kiến thức cho thấy phân số lớp 6 dựa vào những bài nào. Thầy cô có thể hướng dẫn từng em ôn lại phần quy đồng hoặc số nguyên rồi thử lại phép tính ban đầu.",
      question: "Mực nước trong bể giảm 3/4 m rồi tăng 2/3 m. So với ban đầu, mực nước cao hơn hay thấp hơn bao nhiêu?",
      hint: "Dùng dấu âm cho mức giảm rồi quy đồng với mẫu số 12.",
      answer: "−3/4 + 2/3 = −9/12 + 8/12 = −1/12. Mực nước thấp hơn ban đầu 1/12 m.",
      action: "Tìm bài ôn về phân số",
    },
    en: {
      title: "Two students can stumble at different steps",
      problem: "Two students get −1/2 + 1/3 wrong. One forgets to find a common denominator. The other mixes up the signs. What should their teacher ask each to review?",
      solution: "Teachers and students can use the knowledge map to trace the prerequisites for grade 6 fractions. Each student can review common denominators or integers before trying the original sum again.",
      question: "The water level in a tank falls by 3/4 m and rises by 2/3 m. How far above or below its starting level is it now?",
      hint: "Use a negative sign for the fall and a common denominator of 12.",
      answer: "−3/4 + 2/3 = −9/12 + 8/12 = −1/12. The water is 1/12 m below its initial level.",
      action: "Explore the fractions map",
    },
  },
  {
    href: "/nang-luc/phan-vi-du?khoi=1-5",
    vi: {
      title: "Ngại đặt câu hỏi và kiểm tra điều được dạy",
      problem: "Một bạn khẳng định mọi hình có bốn cạnh bằng nhau đều là hình vuông. Làm sao em tự kiểm tra khẳng định này?",
      solution: "Ở phần luyện tư duy phản ví dụ, em thử một hình thoi có góc 60°. Em đối chiếu điều kiện bốn cạnh bằng nhau với yêu cầu góc vuông, rồi giải thích vì sao một phản ví dụ đủ để bác bỏ khẳng định.",
      question: "Một bạn nói hai hình chữ nhật có cùng chu vi thì có cùng diện tích. Em hãy dùng 12 que tính dài bằng nhau để tìm phản ví dụ.",
      hint: "Lấy chiều dài một que làm đơn vị. Thử hai cách chọn hai cạnh kề có tổng bằng 6.",
      answer: "Hình 1 × 5 và hình 2 × 4 đều có chu vi 12. Diện tích lần lượt là 5 và 8 đơn vị vuông. Hai diện tích khác nhau nên khẳng định sai.",
      action: "Luyện tìm phản ví dụ",
    },
    en: {
      title: "Hesitating to question and test a claim",
      problem: "A classmate claims every shape with four equal sides is a square. How could you test the claim yourself?",
      solution: "In counterexample practice, try a rhombus with a 60° angle. Compare the four equal sides with the right-angle requirement, then explain why one counterexample disproves the claim.",
      question: "A classmate says rectangles with equal perimeters have equal areas. Use 12 identical sticks to find a counterexample.",
      hint: "Use one stick as the unit. Find two pairs of adjacent side lengths that add up to 6.",
      answer: "A 1 × 5 rectangle and a 2 × 4 rectangle both have perimeter 12. Their areas are 5 and 8 square units. That difference disproves the claim.",
      action: "Practise finding counterexamples",
    },
  },
  {
    href: "/lam-lai",
    vi: {
      title: "Học dồn trước kiểm tra, ít luyện nhớ lại",
      problem: "Em giải được một phép tính hôm nay khi vừa đọc ví dụ. Một tuần nữa, em còn tự làm được khi không mở lời giải không?",
      solution: "Mục Làm lại bài đã làm sắp các câu luyện đã ghi nhận theo lịch ôn 1, 3, 7, 14 và 30 ngày sau các lần làm đúng. Em có thể thử lại câu sai ngay và tự kiểm tra sau một khoảng nghỉ.",
      question: "Em làm đúng vào thứ Hai. Lần ôn đầu cách 1 ngày, lần sau cách lần ôn đầu 3 ngày. Nếu em tiếp tục làm đúng thì hai lần ôn rơi vào thứ mấy?",
      hint: "Mỗi khoảng chờ bắt đầu từ lần làm đúng gần nhất.",
      answer: "Lần đầu là thứ Ba. Đếm thêm 3 ngày từ thứ Ba được thứ Sáu. Nếu tính từ thứ Hai, em sẽ ôn sớm một ngày ở lần thứ hai.",
      action: "Mở lịch ôn và làm lại",
    },
    en: {
      title: "Cramming before a test, little retrieval practice",
      problem: "You can solve a problem today right after reading the example. A week later, could you solve it without opening the solution?",
      solution: "Retry past exercises schedules recorded practice items for review after intervals of 1, 3, 7, 14 and 30 days as you answer correctly. Retry a missed item immediately and test yourself after a break.",
      question: "You answer correctly on Monday. The first review is 1 day later and the next is 3 days after that review. If you keep answering correctly, on which days do you review?",
      hint: "Count each interval from the most recent correct attempt.",
      answer: "The first review is on Tuesday. Three days after Tuesday is Friday. Counting the second interval from Monday would put it one day too early.",
      action: "Open review and retries",
    },
  },
  {
    href: "/so-loi",
    vi: {
      title: "Chép lời giải từ AI và bỏ qua nguyên nhân sai",
      problem: "Em chia cả hai vế bất phương trình cho một số âm nhưng quên đổi chiều. Đọc đáp án đúng có đủ để lần sau tránh lỗi này không?",
      solution: "Sổ lỗi lưu những câu đã làm sai trong đề luyện. Khi nhận diện được mẫu lỗi, hệ thống gợi ý nguyên nhân có thể xảy ra. Em có thể hỏi gia sư vì sao sai, tự thử lại và kiểm tra lập luận, kể cả khi AI đưa ra lời giải.",
      question: "Một lời giải ghi −3x > 12 nên x > −4. Thử x = 0 để kiểm tra, rồi sửa kết luận.",
      hint: "Thay 0 vào cả bất phương trình ban đầu và kết luận. Hai kết quả có khớp nhau không?",
      answer: "0 > −4 đúng nhưng 0 > 12 sai. Khi chia hai vế cho −3, phải đổi chiều thành x < −4. Thử x = −5 thì 15 > 12, đúng.",
      action: "Mở sổ lỗi và tìm nguyên nhân",
    },
    en: {
      title: "Copying AI answers and overlooking the cause of mistakes",
      problem: "You divide both sides of an inequality by a negative number but forget to reverse the sign. Is reading the right answer enough to avoid the mistake next time?",
      solution: "The miss book records missed mixed-drill questions. When a pattern is recognised, it suggests a possible cause. Ask the tutor why, try again yourself and check the reasoning, including explanations from AI.",
      question: "A solution claims that −3x > 12 implies x > −4. Test x = 0, then correct the conclusion.",
      hint: "Substitute zero into both the original inequality and the proposed answer. Do they agree?",
      answer: "0 > −4 is true but 0 > 12 is false. Dividing by −3 reverses the inequality, giving x < −4. For example, x = −5 gives 15 > 12.",
      action: "Open the miss book",
    },
  },
  {
    href: "/phu-huynh",
    vi: {
      title: "Điểm số chưa cho thấy con đã tự sửa được gì",
      problem: "Hai tuần liền con được cùng một điểm. Làm sao để bố mẹ biết con đã tiến bộ ở bước nào và còn cần giúp ở đâu?",
      solution: "Báo cáo tuần trên thiết bị của con cho biết số bài con đã tự sửa đúng. Bố mẹ có thể cùng con chọn một bài và hỏi “Lần này con đã đổi cách làm ở bước nào?”",
      question: "Tuần trước con tự sửa đúng 3 trong 4 câu sai, tuần này là 4 trong 8 câu sai. Số câu tự sửa và tỉ lệ tự sửa thay đổi thế nào?",
      hint: "Mỗi tuần, chia số câu tự sửa đúng cho tổng số câu sai của chính tuần ấy.",
      answer: "Số câu tự sửa tăng từ 3 lên 4, còn tỉ lệ giảm từ 75% xuống 50%. Hãy xem thêm độ khó của bài và cách con sửa trước khi kết luận về tiến bộ.",
      action: "Xem báo cáo tuần",
    },
    en: {
      title: "A score can miss the work behind a correction",
      problem: "Your child gets the same score two weeks in a row. How can you find out what they can now do on their own and where they still need help?",
      solution: "The weekly report on your child’s device counts the problems they corrected themselves. Pick one together and ask “Which step did you change this time?”",
      question: "Last week your child independently corrected 3 of 4 mistakes. This week they corrected 4 of 8. How did the count and the correction rate change?",
      hint: "For each week, divide the number corrected independently by the total number of mistakes that week.",
      answer: "The count rose from 3 to 4 while the rate fell from 75% to 50%. Look at the difficulty of the tasks and how your child corrected them before judging progress.",
      action: "View the weekly report",
    },
  },
];

export function educationChallenges(lang: "vi" | "en") {
  return {
    practice: lang === "vi" ? "Bài tập vận dụng" : "Try it yourself",
    hintLabel: lang === "vi" ? "Gợi ý" : "Hint",
    answerLabel: lang === "vi" ? "Xem lời giải" : "Show solution",
    title: lang === "vi"
      ? "Vấn đề của giáo dục hiện nay và giải pháp của Bàn Toán"
      : "Challenges in education today and how Bàn Toán responds",
    lead: lang === "vi"
      ? "Bàn Toán hướng tới một mạch học bắt đầu bằng việc đặt câu hỏi, dự đoán, kiểm tra, giải thích, vận dụng và nhớ lại. Các tình huống dưới đây là ví dụ minh họa. Mỗi ví dụ dẫn tới một hoạt động đang có trong ứng dụng."
      : "Bàn Toán aims to connect questioning, predicting, testing, explaining, applying and recalling. The situations below are illustrative examples. Each one leads to an activity available in the app.",
    note: lang === "vi"
      ? "Mục tiêu là giúp người học tự giải thích và chuyển kiến thức sang tình huống mới. Các hoạt động và báo cáo hỗ trợ quá trình học. Hiệu quả dài hạn cần được đánh giá bằng kết quả học tập thực tế."
      : "The aim is for learners to explain ideas and transfer them to new situations. Activities and reports support learning. Long-term effectiveness needs to be evaluated using actual learning outcomes.",
    items: examples.map(example => ({
      ...example[lang],
      href: englishHref(lang === "en" ? "/en" : "/", example.href),
    })),
  };
}
