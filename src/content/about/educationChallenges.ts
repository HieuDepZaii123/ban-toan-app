import { englishHref } from "../../lib/langPath.ts";

type Example = { title: string; problem: string; solution: string; action: string };

// Each example opens the same activity in both editions, including the static pages.
const examples: { href: string; vi: Example; en: Example }[] = [
  {
    href: "/vi-sao?f=pythagore",
    vi: {
      title: "Thuộc công thức rồi quên sau kỳ thi",
      problem: "Em nhớ a² + b² = c² khi làm bài kiểm tra. Nếu quên, em có thể tự tìm lại công thức ấy bằng một hình vẽ không?",
      solution: "Bàn Toán gợi ý xếp bốn tam giác vuông giống nhau vào một khay vuông. Em chọn từng bước để tính diện tích khay theo hai cách và tự suy ra công thức.",
      action: "Khám phá định lý Pythagore",
    },
    en: {
      title: "A formula remembered only until the exam",
      problem: "You remember a² + b² = c² during the test. If you forget it later, could you work it out again from a drawing?",
      solution: "Bàn Toán starts with four identical right triangles inside a square. Choose each step to find the square’s area in two ways and derive the formula yourself.",
      action: "Prove Pythagoras’ theorem",
    },
  },
  {
    href: "/t/limit?tab=nc&n=lim-r-cool",
    vi: {
      title: "Làm được bài mẫu, khó áp dụng vào đời sống",
      problem: "Một cốc trà nóng 85 °C đặt trong phòng 25 °C. Để thật lâu, nhiệt độ trà sẽ tiến gần đến mức nào? Câu hỏi này liên quan gì đến giới hạn?",
      solution: "Em dự đoán, kéo thanh thời gian trong mô phỏng rồi ghi lại nhiệt độ trà. Độ chênh lệch với nhiệt độ phòng thay đổi ra sao? Hãy dùng điều em thấy để giải thích giới hạn.",
      action: "Mô phỏng cốc trà nguội",
    },
    en: {
      title: "A familiar exercise looks different in real life",
      problem: "A cup of tea at 85 °C sits in a room at 25 °C. What temperature will the tea approach over time? How does this relate to limits?",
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
    items: examples.map(example => ({
      ...example[lang],
      href: englishHref(lang === "en" ? "/en" : "/", example.href),
    })),
  };
}
