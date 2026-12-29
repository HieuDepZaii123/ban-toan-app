/**
 * Nội dung hai loại thư app tự gửi. Chữ lấy từ bộ thư "Chiến dịch email Bàn Toán" (A1, B1, C1).
 * - Thư xác nhận: không phải quảng cáo, chỉ hỏi người nhận có đúng là họ đăng ký không.
 * - Thư chào: thư quảng cáo đầu tiên, chỉ gửi sau khi người nhận bấm Xác nhận. Theo Nghị định 91/2020:
 *   tiêu đề mở đầu bằng [QC], cuối thư có thông tin người gửi (NEWS_SENDER_INFO) đặt ngay trước phần từ chối.
 */
import type { NewsRole } from "../../src/lib/newsletterText.ts";
import type { Mail } from "./mailer.ts";

export function pageUrl(site: string, path: string, token?: string): string {
  const url = new URL(path, site);
  if (token) url.searchParams.set("t", token);
  return url.toString();
}

export function confirmMail(to: string, site: string, confirmToken: string): Mail {
  const link = pageUrl(site, "/xac-nhan-tin", confirmToken);
  return {
    to,
    subject: "Xác nhận nhận tin từ Bàn Toán",
    text: [
      "Chào bạn,",
      "",
      "Có người vừa đăng ký nhận tin từ Bàn Toán bằng địa chỉ email này. Nếu đó là bạn, hãy mở link dưới đây và bấm Xác nhận:",
      link,
      "",
      "Nếu không phải bạn, cứ bỏ qua thư này. Bàn Toán sẽ không gửi thêm thư nào tới địa chỉ này.",
      "",
      "Bàn Toán",
      "Không chỉ giải được bài toán, mà còn hiểu được Toán học.",
    ].join("\n"),
  };
}

type Welcome = { subject: string; greeting: string; body: string[] };

function welcomeFor(role: NewsRole, site: string): Welcome {
  const link = (path: string) => pageUrl(site, path);
  if (role === "parent") {
    return {
      subject: "[QC] Bàn Toán giữ lời giải cho tới khi con tự làm",
      greeting: "Chào anh chị,",
      body: [
        "Cảm ơn anh chị đã đăng ký nhận thư từ Bàn Toán. Nhiều phụ huynh lo con chỉ chép đáp án. Chế độ phụ huynh trên Bàn Toán giúp con tự làm trước:",
        "",
        "- Trợ lý không đưa lời giải đầy đủ hay đáp số, con phải gửi bài làm của mình trước.",
        "- Khi chấm bài, Bàn Toán chỉ ra bước sai đầu tiên kèm gợi ý, không làm thay.",
        "- Trong đề thi thử, lời giải chỉ hiện ở câu con đã làm.",
        "",
        "Anh chị bật chế độ này trên máy của con bằng mã PIN 4–8 chữ số. Tính năng này miễn phí.",
        "",
        `Dành cho phụ huynh: ${link("/phu-huynh")}`,
      ],
    };
  }
  if (role === "teacher") {
    return {
      subject: "[QC] Giao bài cho cả lớp bằng một đường link",
      greeting: "Chào thầy cô,",
      body: [
        "Cảm ơn thầy cô đã đăng ký nhận thư từ Bàn Toán. Khu Lớp học giúp giao bài nhanh:",
        "",
        "1. Soạn một bài từ lớp 1 đến lớp 12, chọn số câu.",
        "2. Gửi đường link cho học sinh qua Zalo hay email.",
        "3. Học sinh làm xong gửi lại một mã ngắn, thầy cô dán mã vào để xem bảng điểm từng câu và tải về dạng CSV.",
        "",
        "Không ai cần tài khoản, và dữ liệu của lớp nằm trên máy của thầy cô.",
        "",
        `Giao bài: ${link("/lop-hoc")}`,
      ],
    };
  }
  return {
    subject: "[QC] 20 phút mỗi ngày với Bàn Toán",
    greeting: "Chào bạn,",
    body: [
      "Cảm ơn bạn đã đăng ký nhận thư từ Bàn Toán. Cách bắt đầu dễ nhất là trang Hôm nay: khoảng 20 phút gồm một bài ngắn, vài câu tự làm và phần ôn lại chỗ bạn còn sai.",
      "",
      "Trong lúc học, bạn có thể kéo một điểm trên hình hay đổi hệ số để xem đồ thị thay đổi ra sao. Hiểu vì sao đúng thì nhớ lâu hơn chép đáp án.",
      "",
      `Mở Bàn học hôm nay: ${link("/hom-nay")}`,
    ],
  };
}

export function welcomeMail(to: string, role: NewsRole, site: string, unsubscribeToken: string, senderInfo: string): Mail {
  const welcome = welcomeFor(role, site);
  const unsubscribe = pageUrl(site, "/huy-nhan-tin", unsubscribeToken);
  return {
    to,
    subject: welcome.subject,
    text: [
      welcome.greeting,
      "",
      ...welcome.body,
      "",
      "Bàn Toán",
      "Không chỉ giải được bài toán, mà còn hiểu được Toán học.",
      "",
      "--",
      senderInfo,
      "",
      `Bạn nhận thư này vì đã đăng ký và xác nhận nhận tin từ Bàn Toán. Nếu không muốn nhận thêm, mở link sau và bấm Hủy nhận tin: ${unsubscribe}`,
      "Bạn cũng có thể trả lời thư này với chữ \"Từ chối\". Bàn Toán sẽ dừng gửi ngay.",
    ].join("\n"),
    headers: { "List-Unsubscribe": `<${unsubscribe}>` },
  };
}
