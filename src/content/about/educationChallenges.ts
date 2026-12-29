import { englishHref } from "../../lib/langPath.ts";

type Example = { title: string; problem: string; solution: string; action: string };

// Each example opens the same activity in both editions, including the static pages.
const examples: { href: string; vi: Example; en: Example }[] = [
  {
    href: "/vi-sao?f=pythagore",
    vi: {
      title: "Thuộc công thức rồi quên sau kỳ thi",
      problem: "Em nhớ a² + b² = c² cho tam giác vuông khi làm bài kiểm tra. Nếu quên, em có thể tự tìm lại công thức ấy bằng một hình vẽ không?",
      solution: "Bàn Toán gợi ý xếp bốn tam giác vuông giống nhau vào một khay vuông. Em chọn từng bước để tính diện tích khay theo hai cách và tự suy ra công thức.",
      action: "Khám phá định lý Pythagore",
    },
    en: {
      title: "A formula remembered only until the exam",
      problem: "You remember a² + b² = c² for a right triangle during the test. If you forget it later, could you work it out again from a drawing?",
      solution: "Bàn Toán starts with four identical right triangles inside a square. Choose each step to find the square’s area in two ways and derive the formula yourself.",
      action: "Prove Pythagoras’ theorem",
    },
  },
  {
    href: "/t/limit?tab=nc&n=lim-r-cool",
    vi: {
      title: "Làm được bài mẫu, khó áp dụng vào đời sống",
      problem: "Trong một mô hình, cốc trà nóng 85 °C đặt trong phòng giữ ở 25 °C. Để thật lâu, nhiệt độ trà sẽ tiến gần đến mức nào? Câu hỏi này liên quan gì đến giới hạn?",
      solution: "Em dự đoán, kéo thanh thời gian trong mô phỏng rồi ghi lại nhiệt độ trà. Độ chênh lệch với nhiệt độ phòng thay đổi ra sao? Hãy dùng điều em thấy để giải thích giới hạn.",
      action: "Mô phỏng cốc trà nguội",
    },
    en: {
      title: "A familiar exercise looks different in real life",
      problem: "In a model, tea starts at 85 °C in a room kept at 25 °C. What temperature will the tea approach over time? How does this relate to limits?",
      solution: "Make a prediction, then move the time slider in the simulation and record the temperature. Watch the gap between the two temperatures change and explain the limit in your own words.",
      action: "Try the cooling tea simulation",
    },
  },
  {
    href: "/ban-do-kien-thuc?k=6.phan-so",
    vi: {
      title: "Cùng sai một phép tính, mỗi em vướng một chỗ",
      problem: "Cùng tính sai −1/2 + 1/3, một em quên quy đồng, em khác lại nhầm dấu. Thầy cô nên cho từng em ôn gì?",
      solution: "Bản đồ kiến thức cho thấy phân số lớp 6 dựa vào những bài nào. Thầy cô có thể hướng dẫn từng em ôn lại phần quy đồng hoặc số nguyên rồi thử lại phép tính ban đầu.",
      action: "Tìm bài ôn về phân số",
    },
    en: {
      title: "Two students can stumble at different steps",
      problem: "Two students get −1/2 + 1/3 wrong. One forgets to find a common denominator. The other mixes up the signs. What should their teacher ask each to review?",
      solution: "Teachers and students can use the knowledge map to trace the prerequisites for grade 6 fractions. Each student can review common denominators or integers before trying the original sum again.",
      action: "Explore the fractions map",
    },
  },
  {
    href: "/nang-luc/phan-vi-du?khoi=1-5",
    vi: {
      title: "Ngại đặt câu hỏi và kiểm tra điều được dạy",
      problem: "Một bạn khẳng định mọi hình có bốn cạnh bằng nhau đều là hình vuông. Làm sao em tự kiểm tra khẳng định này?",
      solution: "Ở phần luyện tư duy phản ví dụ, em thử một hình thoi có góc 60°. Em đối chiếu điều kiện bốn cạnh bằng nhau với yêu cầu góc vuông, rồi giải thích vì sao một phản ví dụ đủ để bác bỏ khẳng định.",
      action: "Luyện tìm phản ví dụ",
    },
    en: {
      title: "Hesitating to question and test a claim",
      problem: "A classmate claims every shape with four equal sides is a square. How could you test the claim yourself?",
      solution: "In counterexample practice, try a rhombus with a 60° angle. Compare the four equal sides with the right-angle requirement, then explain why one counterexample disproves the claim.",
      action: "Practise finding counterexamples",
    },
  },
  {
    href: "/lam-lai",
    vi: {
      title: "Học dồn trước kiểm tra, ít luyện nhớ lại",
      problem: "Em giải được một phép tính hôm nay khi vừa đọc ví dụ. Một tuần nữa, em còn tự làm được khi không mở lời giải không?",
      solution: "Mục Làm lại bài đã làm sắp các câu luyện đã ghi nhận theo lịch ôn 1, 3, 7, 14 và 30 ngày sau các lần làm đúng. Em có thể thử lại câu sai ngay và tự kiểm tra sau một khoảng nghỉ.",
      action: "Mở lịch ôn và làm lại",
    },
    en: {
      title: "Cramming before a test, little retrieval practice",
      problem: "You can solve a problem today right after reading the example. A week later, could you solve it without opening the solution?",
      solution: "Retry past exercises schedules recorded practice items for review after intervals of 1, 3, 7, 14 and 30 days as you answer correctly. Retry a missed item immediately and test yourself after a break.",
      action: "Open review and retries",
    },
  },
  {
    href: "/so-loi",
    vi: {
      title: "Chép lời giải từ AI và bỏ qua nguyên nhân sai",
      problem: "Em chia cả hai vế bất phương trình cho một số âm nhưng quên đổi chiều. Đọc đáp án đúng có đủ để lần sau tránh lỗi này không?",
      solution: "Sổ lỗi lưu những câu đã làm sai trong đề luyện. Khi nhận diện được mẫu lỗi, hệ thống gợi ý nguyên nhân có thể xảy ra. Em có thể hỏi gia sư vì sao sai, tự thử lại và kiểm tra lập luận, kể cả khi AI đưa ra lời giải.",
      action: "Mở sổ lỗi và tìm nguyên nhân",
    },
    en: {
      title: "Copying AI answers and overlooking the cause of mistakes",
      problem: "You divide both sides of an inequality by a negative number but forget to reverse the sign. Is reading the right answer enough to avoid the mistake next time?",
      solution: "The miss book records missed mixed-drill questions. When a pattern is recognised, it suggests a possible cause. Ask the tutor why, try again yourself and check the reasoning, including explanations from AI.",
      action: "Open the miss book",
    },
  },
  {
    href: "/phu-huynh",
    vi: {
      title: "Điểm số chưa cho thấy con đã tự sửa được gì",
      problem: "Hai tuần liền con được cùng một điểm. Làm sao để bố mẹ biết con đã tiến bộ ở bước nào và còn cần giúp ở đâu?",
      solution: "Báo cáo tuần trên thiết bị của con cho biết số bài con đã tự sửa đúng. Bố mẹ có thể cùng con chọn một bài và hỏi “Lần này con đã đổi cách làm ở bước nào?”",
      action: "Xem báo cáo tuần",
    },
    en: {
      title: "A score can miss the work behind a correction",
      problem: "Your child gets the same score two weeks in a row. How can you find out what they can now do on their own and where they still need help?",
      solution: "The weekly report on your child’s device counts the problems they corrected themselves. Pick one together and ask “Which step did you change this time?”",
      action: "View the weekly report",
    },
  },
];

export function educationChallenges(lang: "vi" | "en") {
  return {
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
