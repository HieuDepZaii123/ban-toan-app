/**
 * Câu chuyện thứ hai của trang Giới thiệu: những gì người học mang theo từ Bàn Toán ra ngoài lớp học,
 * và các hướng áp dụng thực tế của từng mảng toán, mỗi hướng dẫn về đúng bài hoặc mô phỏng trên Bàn Toán.
 * Đây là truyện minh họa, không phải lời kể của một người dùng thật.
 */
export type AboutUse = { area: string; use: string; href: string };

export type AboutApplications = {
  title: string;
  note: string;
  chapters: { title: string; paragraphs: string[] }[];
  benefitsTitle: string;
  benefits: string[];
  usesTitle: string;
  usesLead: string;
  uses: AboutUse[];
};

export const ABOUT_APPLICATIONS: Record<"vi" | "en", AboutApplications> = {
  vi: {
    title: "Vài năm sau, ở ngoài lớp học",
    note: "Truyện minh họa về một người học, không phải lời kể của người dùng thật.",
    chapters: [
      {
        title: "Một tờ quảng cáo vay tiêu dùng",
        paragraphs: [
          "Bạn ấy giờ là sinh viên năm hai. Tờ quảng cáo ghi “chỉ 2% mỗi tháng”. Bạn ấy nhớ lại đường cong lãi kép từng kéo trên Bàn Toán: 2% mỗi tháng gộp lại thành khoảng 27% mỗi năm, và khoản nợ để lâu thì cong lên chứ không thẳng.",
          "Bạn ấy không ký ngay. Bạn ấy viết ra số tiền phải trả sau 12 tháng rồi mới quyết định. Thói quen hỏi “con số này tính trên cái gì” bắt đầu từ những tối kéo thanh trượt.",
        ],
      },
      {
        title: "Một kết quả xét nghiệm và một cuộc thăm dò",
        paragraphs: [
          "Mẹ bạn ấy nhận kết quả sàng lọc dương tính và lo lắng. Bạn ấy nhớ lưới 1000 chấm trong bài Bayes: với một bệnh hiếm, nhiều kết quả dương tính là dương tính giả. Hai mẹ con hẹn bác sĩ xét nghiệm lại, bình tĩnh hơn hẳn.",
          "Cũng tuần đó, một bài báo dẫn khảo sát 40 người để kết luận cho cả thành phố. Bạn ấy nghĩ ngay đến đường tần suất tung đồng xu dao động mạnh ở những lần đầu, và hỏi lại cỡ mẫu trước khi tin.",
        ],
      },
      {
        title: "Một bản vẽ và một đoạn mã",
        paragraphs: [
          "Ở câu lạc bộ robot, bạn ấy cần tính góc quay để cánh tay chạm đúng điểm. Lượng giác và vectơ từ Xưởng Hình giờ thành vài dòng mã. Khi robot lệch, bạn ấy không đoán mò mà kiểm từng bước như ngày trước kiểm lời giải.",
          "Bạn ấy không nhớ hết mọi công thức. Bạn ấy nhớ cách đặt câu hỏi: giả thiết là gì, đơn vị là gì, trường hợp biên ở đâu. Đó là thứ Bàn Toán muốn để lại.",
        ],
      },
    ],
    benefitsTitle: "Học trên Bàn Toán để được gì",
    benefits: [
      "Hiểu vì sao công thức đúng, nên quên công thức vẫn tự dựng lại được.",
      "Quen tự kiểm từng bước và hỏi về điều kiện, đơn vị, trường hợp biên.",
      "Đọc được biểu đồ và con số trong tin tức, hợp đồng, kết quả xét nghiệm.",
      "Ôn thi có lộ trình: học, tự làm, ôn lỗi sai, rồi thi thử.",
      "Có nền tảng cho những ngành dùng nhiều toán như kỹ thuật, dữ liệu, kinh tế, y sinh.",
    ],
    usesTitle: "Toán đi vào đời",
    usesLead: "Mỗi dòng dẫn về bài học hoặc mô phỏng trên Bàn Toán để bạn tự thử.",
    uses: [
      { area: "Hàm số bậc hai", use: "Chọn giá bán cho lợi nhuận lớn nhất, tính đường bay của quả bóng.", href: "/t/quadratic" },
      { area: "Hàm số mũ và logarit", use: "Lãi kép, khoản vay, tăng trưởng dân số, độ pH và đơn vị decibel.", href: "/kien-thuc/11/ham-mu" },
      { area: "Đạo hàm", use: "Vận tốc tức thời, tốc độ thay đổi của giá, tối ưu chi phí.", href: "/kien-thuc/11/dinh-nghia-dh" },
      { area: "Tích phân", use: "Quãng đường từ vận tốc, điện năng tiêu thụ, diện tích mảnh đất cong.", href: "/kien-thuc/12/nguyen-ham" },
      { area: "Lượng giác", use: "Sóng âm, dao động, đo chiều cao tòa nhà từ một góc nhìn.", href: "/t/trig" },
      { area: "Vectơ và hình học", use: "Bản đồ, điều khiển robot, đồ họa máy tính, thiết kế nhà.", href: "/xuong-hinh" },
      { area: "Xác suất", use: "Thăm dò ý kiến, bảo hiểm, đọc kết quả xét nghiệm.", href: "/kien-thuc/12/bayes" },
      { area: "Thống kê", use: "So sánh hai nhóm số liệu, đọc độ lệch chuẩn trong báo cáo.", href: "/t/thong-ke" },
      { area: "Ma trận", use: "Xử lý ảnh số, hệ khuyến nghị, mô hình học máy.", href: "/t/linear-algebra" },
    ],
  },
  en: {
    title: "A few years later, outside the classroom",
    note: "An illustrative story about a learner, not an account from a real user.",
    chapters: [
      {
        title: "A consumer loan advert",
        paragraphs: [
          "The student is now in their second year at university. An advert says “only 2% a month”. They remember the compound-interest curve they once dragged on Bàn Toán: 2% a month compounds to about 27% a year, and an unpaid debt curves upwards rather than rising in a straight line.",
          "They do not sign straight away. They write down what they would owe after 12 months before deciding. The habit of asking “what is this number calculated on” started on evenings spent moving sliders.",
        ],
      },
      {
        title: "A test result and a poll",
        paragraphs: [
          "Their mother gets a positive screening result and is worried. The student remembers the grid of 1000 dots in the Bayes lesson: for a rare illness, many positives are false. They book a repeat test with the doctor, much calmer.",
          "That same week, an article uses a survey of 40 people to draw a conclusion about a whole city. They think of the coin-flip curve swinging wildly in the first few flips and ask about the sample size before believing it.",
        ],
      },
      {
        title: "A drawing and a few lines of code",
        paragraphs: [
          "At the robotics club they need the angle that brings an arm to the right point. Trigonometry and vectors from the Geometry Workshop turn into a few lines of code. When the robot misses, they do not guess but check each step, the way they used to check a solution.",
          "They do not remember every formula. They remember how to ask: what is assumed, what are the units, where are the edge cases. That is what Bàn Toán hopes to leave behind.",
        ],
      },
    ],
    benefitsTitle: "What learning on Bàn Toán gives you",
    benefits: [
      "You understand why a formula holds, so you can rebuild it when you forget it.",
      "You get used to checking each step and asking about conditions, units and edge cases.",
      "You can read the charts and numbers in news, contracts and test results.",
      "Exam revision has a path: learn, try on your own, revisit mistakes, then sit a mock exam.",
      "You build a base for maths-heavy fields such as engineering, data, economics and biomedicine.",
    ],
    usesTitle: "Maths out in the world",
    usesLead: "Each line leads to a lesson or simulation on Bàn Toán so you can try it yourself.",
    uses: [
      { area: "Quadratic functions", use: "Pick the price with the most profit, trace the flight of a ball.", href: "/t/quadratic" },
      { area: "Exponentials and logarithms", use: "Compound interest, loans, population growth, pH and decibels.", href: "/kien-thuc/11/ham-mu" },
      { area: "Derivatives", use: "Instant speed, how fast a price changes, minimising cost.", href: "/kien-thuc/11/dinh-nghia-dh" },
      { area: "Integrals", use: "Distance from speed, energy use, the area of a curved plot of land.", href: "/kien-thuc/12/nguyen-ham" },
      { area: "Trigonometry", use: "Sound waves, oscillations, the height of a building from one angle.", href: "/t/trig" },
      { area: "Vectors and geometry", use: "Maps, robot control, computer graphics, house design.", href: "/xuong-hinh" },
      { area: "Probability", use: "Opinion polls, insurance, reading medical test results.", href: "/kien-thuc/12/bayes" },
      { area: "Statistics", use: "Comparing two sets of data, reading a standard deviation in a report.", href: "/t/thong-ke" },
      { area: "Matrices", use: "Digital image processing, recommendation systems, machine-learning models.", href: "/t/linear-algebra" },
    ],
  },
};
