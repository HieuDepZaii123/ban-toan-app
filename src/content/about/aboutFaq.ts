/**
 * Câu hỏi thường gặp cho trang Giới thiệu. Nội dung lấy đúng những gì trang
 * Giới thiệu và Chính sách đang nêu, không thêm số liệu hay hứa hẹn mới.
 * Dùng chung cho giao diện (AboutPage) và dữ liệu có cấu trúc (scripts/build/build-seo.ts).
 */
export type AboutFaqItem = { q: string; a: string; qEn: string; aEn: string };

export const ABOUT_FAQ: AboutFaqItem[] = [
  {
    q: "Bàn Toán là gì?",
    a: "Bàn Toán là nền tảng học toán lớp 1–12 kiểu bàn học sống: đọc bài, kéo hình, làm bài tập và xem lời giải từng bước trong cùng một trang.",
    qEn: "What is Bàn Toán?",
    aEn: "Bàn Toán is a grade 1–12 maths space shaped like a living study desk: lessons, movable figures, practice and step-by-step solutions on one page.",
  },
  {
    q: "Bàn Toán dành cho ai?",
    a: "Học sinh lớp 1–12 cần học lại, ôn tập, luyện tập hoặc kiểm tra lỗi sai; phụ huynh muốn xem tiến độ, lỗi thường gặp và tài liệu để kèm con; giáo viên cần ví dụ tương tác, sổ công thức, phương pháp và tài liệu minh họa.",
    qEn: "Who is Bàn Toán for?",
    aEn: "Grade 1–12 students who need review, practice or mistake checks; parents who want progress, common mistakes and materials to help at home; teachers who need interactive examples, a formula book, methods and illustrative materials.",
  },
  {
    q: "Dùng Bàn Toán có cần tài khoản không?",
    a: "Không cần tài khoản để bắt đầu. Tiến độ và bài làm được lưu trên máy của bạn; chi tiết dữ liệu nằm trong trang Chính sách.",
    qEn: "Do I need an account to use Bàn Toán?",
    aEn: "No account is needed to start. Progress and work stay on your device; data details are in the Policy page.",
  },
  {
    q: "Bàn Toán có miễn phí không?",
    a: "Có bản dùng thử miễn phí. Gói Premium mở thêm chế độ lời giải đầy đủ và kiểm tra bài làm; xem trang Nâng cấp để biết quyền lợi.",
    qEn: "Is Bàn Toán free?",
    aEn: "There is a free version to try. Premium adds full worked solutions and checking your work; see the Upgrade page for what each plan includes.",
  },
  {
    q: "Nên bắt đầu học từ đâu?",
    a: "Chọn lớp ở mục Kiến thức lớp 1–12 hoặc chọn một chuyên đề ở trang chủ, đọc ví dụ, làm bài luyện rồi xem lại lỗi sai. Khi bí, dùng trợ lý để được gợi ý từng bước.",
    qEn: "Where should I start?",
    aEn: "Pick a grade under Grades 1–12 or a topic on the home page, read the example, do the practice questions, then review the mistakes. When stuck, ask the tutor for a step-by-step hint.",
  },
  {
    q: "Bàn Toán có những công cụ nào?",
    a: "Phương pháp giải, sổ công thức, toán ứng dụng trong khoa học, tài liệu ôn tập, đề luyện và chấm bài, xưởng hình phẳng và không gian.",
    qEn: "Which tools does Bàn Toán include?",
    aEn: "Problem-solving methods, a formula book, applied maths in science, study notes, practice sets with marking, and a plane and solid geometry workshop.",
  },
  {
    q: "Bàn Toán có bản tiếng Anh không?",
    a: "Có. Giao diện, trang giới thiệu và phần mô tả chuyên đề có bản tiếng Anh; nội dung bài học chi tiết theo lớp và các bước giải hiện vẫn bằng tiếng Việt.",
    qEn: "Is there an English version?",
    aEn: "Yes. The interface, About page and topic descriptions have an English version; detailed lesson content and worked steps are still in Vietnamese.",
  },
];
