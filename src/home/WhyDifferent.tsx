import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";

/**
 * "Cách Bàn Toán hoạt động": what the app does, one card per feature, each a thing it does today.
 * Card titles read "Không …, hãy …": the habit to drop, then what the feature lets you do instead
 * (see the file named in each comment). No promised results: the app has no outcome data yet.
 * Learning, investigating and building are covered by the three blocks at the top of the page.
 */
const REASONS: { id: string; noVi: string; noEn: string; yesVi: string; yesEn: string; bodyVi: string; bodyEn: string }[] = [
  {
    // src/labs/*, src/lib/math.ts
    id: "hinh-keo",
    noVi: "Không học thuộc công thức,", noEn: "Don't memorise the formula.",
    yesVi: "hãy nhìn nó thay đổi.", yesEn: "Watch it change.",
    bodyVi: "Đổi một con số là đồ thị và kết quả đổi theo ngay. Hình vẽ và lời giải được tính cùng một cách nên luôn khớp nhau.",
    bodyEn: "Change one number and the graph and the result change at once. The picture and the solution are worked out the same way, so they always match.",
  },
  {
    // src/content/dang/types.ts: a step is a claim and its reason
    id: "ly-do",
    noVi: "Không chỉ chép các bước,", noEn: "Don't just copy the steps.",
    yesVi: "hãy hiểu vì sao có bước đó.", yesEn: "Know why each step is there.",
    bodyVi: "Mỗi bước trong lời giải có hai phần: làm gì, và vì sao làm vậy là đúng.",
    bodyEn: "Every step of a solution has two parts: what to do, and why it is right.",
  },
  {
    // src/content/vary/*, src/lib/prng.ts, dss/
    id: "so-moi",
    noVi: "Không học vẹt đáp án,", noEn: "Don't memorise answers.",
    yesVi: "hãy hiểu vì sao nó đúng.", yesEn: "Know why they are right.",
    bodyVi: "Mỗi lần làm lại là một bộ số mới và đáp án đúng đổi chỗ, nên không thể nhớ đáp án. Các lựa chọn sai là những lỗi hay gặp. Câu Đúng / Sai / Chưa đủ / Không liên quan tập cho em xem đề đã cho đủ dữ kiện chưa, và mệnh đề có dùng dữ kiện của đề hay không.",
    bodyEn: "Each try has new numbers and the right answer moves, so you cannot just remember it. The wrong choices are common mistakes. True / False / Not enough / Unrelated questions train you to check whether you have enough information, and whether a statement uses the problem's data at all.",
  },
  {
    // scripts/*: SymPy oracles run in CI on every change
    id: "kiem-chung",
    noVi: "Không đoán mò,", noEn: "Don't guess.",
    yesVi: "hãy học trên số đã được máy kiểm.", yesEn: "Learn from numbers a computer has checked.",
    bodyVi: "Con số trong bài được hai chương trình tính riêng kiểm lại (một trong hai là SymPy), tổng cộng hơn 1.800 lần kiểm. Mỗi lần sửa bài, máy kiểm lại từ đầu.",
    bodyEn: "The numbers in lessons are checked by two separate programs (one is SymPy), over 1,800 checks in all. Every time a lesson is edited, the checks run again.",
  },
  {
    // src/thpt/review.ts: INTERVAL_DAYS = [1, 3, 7, 14]
    id: "on-lai",
    noVi: "Không ôn lại cả đề,", noEn: "Don't redo whole papers.",
    yesVi: "hãy ôn đúng câu đã sai.", yesEn: "Review exactly what you missed.",
    bodyVi: "Câu làm sai trong đề thi thử tự quay lại sau 1, 3, 7 và 14 ngày. Sai lần nữa thì đếm lại từ đầu.",
    bodyEn: "Questions you miss in a mock exam come back after 1, 3, 7 and 14 days. Miss one again and the count starts over.",
  },
  {
    // server/chat/policy.ts, facts.ts, check.ts; src/parent/parentMode.ts
    id: "tro-ly",
    noVi: "Không chép lời giải,", noEn: "Don't copy a solution.",
    yesVi: "hãy tự tìm chỗ mình sai.", yesEn: "Find where you went wrong.",
    bodyVi: "Trợ lý chỉ trả lời câu hỏi về toán. Bản miễn phí gợi ý từng bước; lời giải đầy đủ có trong Premium. Máy tự tính trước các con số chính, như nghiệm của phương trình, để AI không tính nhầm. Gửi bài làm, máy chấm chỉ ra bước sai đầu tiên.",
    bodyEn: "The tutor only answers maths questions. The free version gives hints step by step; full solutions come with Premium. The computer works out key numbers first, such as the roots of an equation, so the AI does not get them wrong. Send your working and the marker points to the first wrong step.",
  },
];

/** Thực trạng: the problems Bàn Toán was made to address, in the founder's words. */
const PROBLEMS: { id: string; vi: string; en: string; bodyVi: string; bodyEn: string }[] = [
  {
    id: "hoc-sinh",
    vi: "Học sinh:", en: "Students:",
    bodyVi: "chỉ học để thi, thi xong rồi quên, không áp dụng được vào đời sống.",
    bodyEn: "learn only for the exam, forget it afterwards, and cannot use it in everyday life.",
  },
  {
    id: "giao-vien",
    vi: "Giáo viên:", en: "Teachers:",
    bodyVi: "nhiều nội dung và cách dạy đã lỗi thời, chưa theo kịp công nghệ.",
    bodyEn: "much of what is taught, and how, is out of date and has not kept up with technology.",
  },
  {
    id: "phu-huynh",
    vi: "Phụ huynh:", en: "Parents:",
    bodyVi: "chi nhiều tiền cho việc học của con nhưng không hiệu quả.",
    bodyEn: "spend a lot on their children's learning without much effect.",
  },
];

/**
 * Lợi ích: one card per group. `aimVi` says which problem above it answers; each item is an outcome (bold)
 * and how the app delivers it today (route or file in the comment). No promised results: the app has no outcome data.
 */
type Benefit = { vi: string; en: string; howVi: string; howEn: string };
const BENEFITS: { id: string; vi: string; en: string; aimVi: string; aimEn: string; items: Benefit[] }[] = [
  {
    id: "hoc-sinh",
    vi: "Học sinh", en: "Students",
    aimVi: "Từ “học để thi rồi quên” sang hiểu, nhớ lâu và dùng được.",
    aimEn: "From “learn for the exam, then forget” to understanding, remembering and using it.",
    items: [
      // src/labs/*
      {
        vi: "Hiểu thay vì học thuộc.", en: "Understand instead of memorising.",
        howVi: "Kéo hình, đổi một con số là đồ thị đổi theo, nên em tự thấy vì sao công thức đúng.",
        howEn: "Drag the figure or change a number and the graph follows, so you see for yourself why a formula holds.",
      },
      // src/research/briefs.ts
      {
        vi: "Dùng toán cho chuyện hằng ngày.", en: "Use maths on everyday things.",
        howVi: "Bài nghiên cứu xuất phát từ chuyện thật: ly trà nguội dần, tiền gửi bao lâu thì gấp đôi, xét nghiệm dương tính thì khả năng mắc bệnh là bao nhiêu. Em tự đoán, đo số liệu rồi kết luận.",
        howEn: "Investigations start from real things: a cup of tea cooling, how long savings take to double, what a positive test really means. You guess, measure and conclude.",
      },
      // src/thpt/review.ts
      {
        vi: "Nhớ lâu sau kỳ thi.", en: "Remember after the exam.",
        howVi: "Câu làm sai tự quay lại sau 1, 3, 7 rồi 14 ngày; sai lại thì lịch bắt đầu lại từ đầu.",
        howEn: "Questions you miss come back after 1, 3, 7 and then 14 days; miss one again and its schedule restarts.",
      },
      // /cham-bai
      {
        vi: "Biết mình sai ở đâu.", en: "Know where you went wrong.",
        howVi: "Gửi bài làm, máy chấm chỉ ra bước sai đầu tiên thay vì chỉ báo đúng hay sai.",
        howEn: "Send your working and the marker points to the first wrong step, not just right or wrong.",
      },
    ],
  },
  {
    id: "giao-vien",
    vi: "Giáo viên", en: "Teachers",
    aimVi: "Dạy với công cụ hiện đại mà không mất thêm thời gian chuẩn bị.",
    aimEn: "Teach with modern tools without spending more time preparing.",
    items: [
      // src/labs/*, /xuong-hinh
      {
        vi: "Bài giảng sinh động hơn.", en: "Livelier lessons.",
        howVi: "Chiếu hình kéo được lên lớp: đổi một con số, cả lớp thấy đồ thị và hình khối thay đổi ngay.",
        howEn: "Project draggable figures in class: change one number and everyone sees the graph or solid change at once.",
      },
      // /soan-tai-lieu
      {
        vi: "Soạn tài liệu nhanh.", en: "Write handouts quickly.",
        howVi: "Gõ đề có công thức toán ngay trên trang, xuất ra PDF hoặc Word để in.",
        howEn: "Type problems with formulas on the page and export to PDF or Word to print.",
      },
      // src/content/vary/*, scripts/*
      {
        vi: "Đề không trùng, đáp án tin được.", en: "Fresh exercises you can trust.",
        howVi: "Mỗi lần tạo là một bộ số mới nên học sinh khó chép nhau; đáp án đã được máy kiểm lại.",
        howEn: "Each attempt gets new numbers, so copying is harder; answers are checked by computer.",
      },
    ],
  },
  {
    id: "phu-huynh",
    vi: "Phụ huynh", en: "Parents",
    aimVi: "Biết rõ tiền và thời gian của con đang đi đâu.",
    aimEn: "Know where your child's time and your money go.",
    items: [
      // /nang-cap
      {
        vi: "Tốn ít tiền.", en: "Costs little.",
        howVi: "Toàn bộ bài học và luyện tập miễn phí. Premium chỉ cần cho đề thi không giới hạn, ôn lỗi theo lịch và trợ lý sâu hơn.",
        howEn: "All lessons and practice are free. Premium is only for unlimited papers, scheduled review and a deeper tutor.",
      },
      // /phu-huynh, /bao-cao
      {
        vi: "Thấy con học thật hay không.", en: "See whether your child is really studying.",
        howVi: "Báo cáo tuần gửi qua đường link: số đề thi thử con đã làm, số bài được chấm và số lỗi con đã tự sửa.",
        howEn: "A weekly report by link: mock papers finished, problems marked and mistakes your child fixed.",
      },
      // src/parent/parentMode.ts
      {
        vi: "Con tự làm, không chép lời giải.", en: "Your child works it out, not copies it.",
        howVi: "Bật chế độ phụ huynh bằng mã PIN: trợ lý chỉ gợi ý từng bước, không đưa lời giải sẵn.",
        howEn: "Turn on parent mode with a PIN: the tutor hints step by step and never hands over the answer.",
      },
    ],
  },
];

export function WhyDifferent() {
  const lang = useLang();
  return (
    <section id="vi-sao" className="stream why" aria-labelledby="why-title">
      <div className="why-story">
        <h2 id="why-story-title">{t(lang, "Vì sao có Bàn Toán", "Why Bàn Toán exists")}</h2>
        <p>
          {t(
            lang,
            "Mình tạo ra Bàn Toán vì muốn thay đổi tận gốc cách học, tiếp cận và nhìn nhận toán: theo hướng nghiên cứu, sáng tạo và tạo ra những ý tưởng thiết thực cho đời sống hằng ngày, không gò bó.",
            "I built Bàn Toán to change, from the ground up, how maths is learned, approached and seen: through investigation and creativity, producing ideas that are useful in everyday life, without being boxed in.",
          )}
        </p>
        <p>
          {t(
            lang,
            "“Bàn Toán” là một chiếc bàn để học, làm việc, nghiên cứu và sáng tạo toán. Ý tưởng lấy từ chiếc bàn học: tông màu vàng gỗ, chỗ để mở bài, vẽ hình, thử số và ghi lại cách nghĩ, cùng những công cụ đủ dùng cho từng bước học.",
            "“Bàn Toán” means “maths desk”: a desk for learning, working on, investigating and creating maths. The idea comes from a study desk in warm wood tones—a place to open lessons, draw figures, try numbers and write down your thinking, with tools ready for each step.",
          )}
        </p>
        <p>
          {t(
            lang,
            "Trang web cố gắng gom bài đọc, hình tương tác, bài luyện và lời giải vào cùng một chỗ, giống việc ngồi vào một bàn thật để làm toán thay vì lật qua nhiều tab rời rạc.",
            "The site tries to bring lessons, interactive figures, practice and solutions into one place, like sitting at a real desk instead of jumping between separate tabs.",
          )}
        </p>
        <h3>{t(lang, "Thực trạng học toán hiện nay", "How maths is learned today")}</h3>
        <ul className="why-problems">
          {PROBLEMS.map((item) => (
            <li key={item.id}>
              <strong>{t(lang, item.vi, item.en)}</strong> {t(lang, item.bodyVi, item.bodyEn)}
            </li>
          ))}
        </ul>
        <p>{t(lang, "Bàn Toán được làm ra để sửa những vấn đề này.", "Bàn Toán is built to fix these problems.")}</p>
        <h3>{t(lang, "Lợi ích cho từng người", "What each person gets")}</h3>
        <p>{t(lang, "Mỗi thẻ dưới đây trả lời một vấn đề ở trên.", "Each card below answers one of the problems above.")}</p>
        <div className="why-grid">
          {BENEFITS.map((group) => (
            <article key={group.id} className="why-card" aria-labelledby={`benefit-${group.id}`}>
              <h4 id={`benefit-${group.id}`}>{t(lang, group.vi, group.en)}</h4>
              <p className="why-aim">{t(lang, group.aimVi, group.aimEn)}</p>
              <ul>
                {group.items.map((item) => (
                  <li key={item.vi}>
                    <strong>{t(lang, item.vi, item.en)}</strong> {t(lang, item.howVi, item.howEn)}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
      <h2 id="why-title">{t(lang, "Cách Bàn Toán hoạt động", "How Bàn Toán works")}</h2>
      <div className="why-grid">
        {REASONS.map((reason) => (
          <article key={reason.id} className="why-card" aria-labelledby={`why-${reason.id}`}>
            <h3 id={`why-${reason.id}`}>
              <span className="no">{t(lang, reason.noVi, reason.noEn)}</span>{" "}
              <span className="yes">{t(lang, reason.yesVi, reason.yesEn)}</span>
            </h3>
            <p>{t(lang, reason.bodyVi, reason.bodyEn)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
