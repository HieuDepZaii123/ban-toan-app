export type AboutDifference = {
  title: string;
  common: string;
  banToan: string;
};

export type AboutDifferences = {
  title: string;
  lead: string;
  items: AboutDifference[];
};

export const ABOUT_DIFFERENCES: Record<"vi" | "en", AboutDifferences> = {
  vi: {
    title: "Bàn Toán khác gì so với cách học rời rạc?",
    lead: "Mỗi cách học đều có điểm mạnh riêng; không có một công cụ phù hợp với tất cả. Điểm Bàn Toán hướng tới là nối những bước người học thường phải làm ở nhiều nơi thành một mạch liền nhau.",
    items: [
      {
        title: "Từ học liệu tách rời đến một mạch học",
        common: "Khi bài đọc, hình minh họa, bài luyện và lời giải nằm ở những nơi khác nhau, người học phải tự kết nối chúng.",
        banToan: "Bài học, ví dụ, hình tương tác, bài tập và phần giải thích được đặt gần nhau trong cùng trải nghiệm.",
      },
      {
        title: "Từ chỉ xem sang tự thử",
        common: "Khi chỉ đọc hoặc xem một ví dụ tĩnh, khó kiểm tra ngay điều gì thay đổi khi ta sửa một hệ số hay kéo một điểm.",
        banToan: "Ở những nội dung có mô phỏng, người học có thể thay đổi hình hoặc giá trị, quan sát kết quả rồi giải thích bằng toán học.",
      },
      {
        title: "Từ đáp án sang lập luận",
        common: "Một đáp án đúng/sai chưa chắc cho biết bước nào cần xem lại, điều kiện nào đang được dùng hoặc trường hợp biên nào cần kiểm tra.",
        banToan: "Bài học và lời giải chú trọng các bước, giả thiết và điều kiện áp dụng; công cụ phản hồi giúp người học tập trung xem lại chỗ còn vướng.",
      },
      {
        title: "Từ một lộ trình chung đến lựa chọn theo mục tiêu",
        common: "Một bài học chung có thể chưa khớp với lớp đang học, chuyên đề cần ôn hoặc phần kiến thức còn yếu.",
        banToan: "Người học có thể chọn theo lớp hoặc chuyên đề, luyện tập rồi quay lại xem những câu mình làm chưa đúng.",
      },
      {
        title: "Từ tin ngay kết quả sang biết giới hạn",
        common: "Dùng lời giải có sẵn hoặc trợ lý tự động mà không kiểm tra có thể khiến ta bỏ qua giả thiết, điều kiện hoặc sai sót.",
        banToan: "Bàn Toán khuyến khích kiểm tra lập luận và trường hợp biên; trợ lý AI được xem là công cụ gợi ý, không phải nguồn luôn đúng.",
      },
    ],
  },
  en: {
    title: "How is Bàn Toán different from a fragmented study routine?",
    lead: "Every way of learning has strengths; no single tool suits everyone. Bàn Toán aims to connect steps learners often do in separate places into one continuous flow.",
    items: [
      {
        title: "From separate materials to one learning flow",
        common: "When lessons, diagrams, practice and solutions live in different places, learners have to connect them on their own.",
        banToan: "Lessons, examples, interactive figures, exercises and explanations sit close together in one experience.",
      },
      {
        title: "From only watching to trying things out",
        common: "With only a written or static example, it can be hard to check what changes when a coefficient is adjusted or a point is moved.",
        banToan: "Where a simulation is available, learners can change a figure or value, observe what happens and explain it with mathematics.",
      },
      {
        title: "From an answer to the reasoning",
        common: "A right-or-wrong result may not show which step to revisit, which condition was used or which edge case needs checking.",
        banToan: "Lessons and solutions emphasise steps, assumptions and conditions; feedback tools help learners focus on what still needs work.",
      },
      {
        title: "From one shared route to a goal that fits",
        common: "A general lesson may not match the learner's grade, the topic they need to review or the knowledge they find difficult.",
        banToan: "Learners can choose a grade or topic, practise and return to questions they did not get right.",
      },
      {
        title: "From trusting an answer to knowing its limits",
        common: "Using a worked solution or automated tutor without checking can hide assumptions, conditions or mistakes.",
        banToan: "Bàn Toán encourages checking the reasoning and edge cases; its AI tutor is a source of hints, not an authority that is always right.",
      },
    ],
  },
};
