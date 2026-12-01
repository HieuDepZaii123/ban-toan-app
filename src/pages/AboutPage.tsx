import { useEffect } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

/** Trang giới thiệu Bàn Toán. Không bịa đội ngũ, số liệu hay giải thưởng. */
export function AboutPage() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Giới thiệu Bàn Toán · Bàn Toán", "About Bàn Toán · Bàn Toán");
  }, [lang]);

  return (
    <PageFrame
      kicker={t(lang, "Giới thiệu", "About")}
      title={t(lang, "Giới thiệu Bàn Toán", "About Bàn Toán")}
      lead={t(
        lang,
        "Bàn Toán là nền tảng học toán lớp 1–12 kiểu bàn học sống: đọc bài, kéo hình, làm bài tập và xem lời giải từng bước trong cùng một trang.",
        "Bàn Toán is a grade 1–12 maths learning space: read, move figures, practise and see step-by-step solutions on one page.",
      )}
    >
      <div className="about-reveal">
      <section className="policy" aria-labelledby="about-what">
        <h2 id="about-what">{t(lang, "Bàn Toán là gì", "What Bàn Toán is")}</h2>
        <p>
          {t(
            lang,
            "Bàn Toán không chỉ đưa đáp án. Nó cho học sinh nhìn lại bài toán, thao tác với hình, thử bước làm, xem sai lầm thường gặp và hiểu vì sao kết quả đúng hoặc sai.",
            "Bàn Toán is not just an answer key. Students revisit the problem, move figures, try steps, see common mistakes and learn why an answer is right or wrong.",
          )}
        </p>
      </section>

      <section className="policy" aria-labelledby="about-story">
        <h2 id="about-story">{t(lang, "Câu chuyện Bàn Toán", "The Bàn Toán story")}</h2>
        <p>
          {t(
            lang,
            "Hình dung một bạn lớp 8 mở bài parabol. Thay vì đọc lời giải có sẵn, bạn kéo đỉnh của đường cong, xem đỉnh dịch thế nào khi đổi hệ số, rồi tự viết bước đầu tiên. Mình không chốt đáp số ngay: mình hỏi bạn đang vướng chỗ nào, nêu hướng đi rồi để bạn tự đi. Khi bạn nhầm dấu, mình sửa đúng bước đó và để phần còn lại cho bạn. Đọc, thử, sửa trong cùng một trang — đó là bàn học mà Bàn Toán muốn dựng.",
            "Picture a grade 8 student opening a parabola lesson. Instead of reading a ready-made answer, they drag the vertex, see how it moves when the coefficient changes, then write the first step themselves. The tutor does not lock the answer: it asks where they are stuck, sets out the approach and leaves the rest to them. When a sign slips, only that step is corrected. Reading, trying and fixing on one page — that is the study desk Bàn Toán wants to build.",
          )}
        </p>
        <p>
          {t(
            lang,
            "Đây là một ví dụ minh họa cách học, không phải lời kể về một học sinh hay một con số thực tế.",
            "This is an illustration of how learning works, not an account of a real student or a real statistic.",
          )}
        </p>
      </section>

      <section className="policy" aria-labelledby="about-benefits">
        <h2 id="about-benefits">{t(lang, "Lợi ích", "Benefits")}</h2>
        <ul>
          <li>{t(lang, "Thấy trước khi tính: kéo hình để hiểu quan hệ giữa hệ số và đồ thị.", "See before calculating: move figures to understand how coefficients affect a graph.")}</li>
          <li>{t(lang, "Hiểu cách làm: lời giải từng bước, có giả thiết và điều kiện, không chỉ đáp số.", "Understand the method: step-by-step solutions with assumptions and conditions, not just answers.")}</li>
          <li>{t(lang, "Tự sửa lỗi: trợ lý chỉ bước sai đầu tiên rồi để bạn tiếp tục.", "Fix your own mistakes: the tutor flags the first wrong step and lets you carry on.")}</li>
          <li>{t(lang, "Học theo nhịp của mình: chọn lớp hoặc chuyên đề, ôn tập hoặc kiểm tra lỗi sai.", "Learn at your own pace: pick a grade or topic, review, or check mistakes.")}</li>
          <li>{t(lang, "Phụ huynh và giáo viên có tài liệu, ví dụ và báo cáo tiến độ để kèm học.", "Parents and teachers get materials, examples and progress reports for support at home.")}</li>
        </ul>
      </section>

      <section className="policy" aria-labelledby="about-special">
        <h2 id="about-special">{t(lang, "Điểm đặc biệt", "What makes it different")}</h2>
        <ul>
          <li>{t(lang, "Bàn học sống: đọc bài, kéo hình, luyện tập và xem lời giải tại một chỗ.", "A living desk: reading, figures, practice and solutions in one place.")}</li>
          <li>{t(lang, "Trợ lý nêu tư duy giải trước, gợi ý từng bước, không chốt đáp số khi bạn chưa hỏi.", "The tutor sets out the thinking first and hints each step; it does not lock the answer unasked.")}</li>
          <li>{t(lang, "Kiểm tra điều kiện: chia cho 0, căn, logarit, bình phương hai vế, đơn vị và trường hợp biên.", "Conditions are checked: division by zero, roots, logarithms, squaring, units and boundary cases.")}</li>
          <li>{t(lang, "Không bịa số liệu, nguồn hay kết quả; chi tiết dữ liệu nằm trong Chính sách.", "No invented numbers, sources or results; data details are in the Policy.")}</li>
          <li>{t(lang, "Dùng thử miễn phí; Premium mở thêm chế độ lời giải đầy đủ và kiểm tra bài làm.", "Free to try; Premium adds full worked solutions and checking your work.")}</li>
        </ul>
      </section>
      <section className="policy" aria-labelledby="about-who">
        <h2 id="about-who">{t(lang, "Dành cho ai", "Who it is for")}</h2>
        <ul>
          <li>{t(lang, "Học sinh lớp 1–12 cần học lại, ôn tập, luyện tập hoặc kiểm tra lỗi sai.", "Grade 1–12 students who need review, practice or mistake checks.")}</li>
          <li>{t(lang, "Phụ huynh muốn xem tiến độ, lỗi thường gặp và tài liệu để kèm con.", "Parents who want progress, common mistakes and materials for helping at home.")}</li>
          <li>{t(lang, "Giáo viên cần ví dụ tương tác, sổ công thức, phương pháp và tài liệu minh họa.", "Teachers who need interactive examples, formulas, methods and illustrative materials.")}</li>
        </ul>
      </section>

      <section className="policy" aria-labelledby="about-how">
        <h2 id="about-how">{t(lang, "Cách học trên Bàn Toán", "How learning works")}</h2>
        <ol>
          <li>{t(lang, "Chọn lớp hoặc chuyên đề.", "Choose a grade or topic.")}</li>
          <li>{t(lang, "Đọc ví dụ và kéo thao tác hình khi cần.", "Read examples and move figures when needed.")}</li>
          <li>{t(lang, "Làm bài tập, xem lỗi sai và lời giải từng bước.", "Practise, see mistakes and step-by-step solutions.")}</li>
          <li>{t(lang, "Dùng trợ lý khi bí; xem chính sách để biết dữ liệu nào được gửi đi.", "Ask the tutor when stuck; see policy for what data is sent.")}</li>
        </ol>
      </section>

      <section className="policy" aria-labelledby="about-features">
        <h2 id="about-features">{t(lang, "Tính năng chính", "Main features")}</h2>
        <ul>
          <li><A href="/kien-thuc">{t(lang, "Kiến thức lớp 1–12 theo GDPT 2018", "Grade 1–12 lessons under GDPT 2018")}</A></li>
          <li><A href="/phuong-phap">{t(lang, "Phương pháp giải toán", "Problem-solving methods")}</A></li>
          <li><A href="/so-cong-thuc">{t(lang, "Sổ công thức", "Formula book")}</A></li>
          <li><A href="/khoa-hoc">{t(lang, "Toán ứng dụng trong khoa học", "Applied maths in science")}</A></li>
          <li><A href="/tai-lieu">{t(lang, "Tài liệu ôn tập", "Study notes")}</A></li>
          <li><A href="/luyen">{t(lang, "Đề luyện và chấm bài", "Practice and marking")}</A></li>
          <li><A href="/xuong-hinh">{t(lang, "Xưởng hình phẳng và không gian", "Flat and spatial geometry workshop")}</A></li>
          <li><A href="/nang-cap">{t(lang, "Premium", "Premium")}</A></li>
        </ul>
      </section>

      <section className="policy" aria-labelledby="about-principles">
        <h2 id="about-principles">{t(lang, "Nguyên tắc", "Principles")}</h2>
        <ul>
          <li>{t(lang, "Ưu tiên hiểu cách làm, không chỉ chép đáp án.", "Prefer understanding the method, not copying answers.")}</li>
          <li>{t(lang, "Nêu giả thiết, điều kiện áp dụng, cách kiểm tra và lỗi thường gặp khi nội dung cần.", "State assumptions, conditions, checks and common mistakes when needed.")}</li>
          <li>{t(lang, "Không bịa số liệu, nguồn hay kết quả. Thông tin dữ liệu nằm trong Chính sách.", "Do not invent numbers, sources or results. Data details are in Policy.")}</li>
        </ul>
      </section>

      <p>
        <A href="/kien-thuc">{t(lang, "Bắt đầu học", "Start learning")}</A>
        {" · "}
        <A href="/chinh-sach">{t(lang, "Chính sách", "Policy")}</A>
        {" · "}
        <A href="/gioi-thieu-ban-be">{t(lang, "Giới thiệu bạn bè", "Refer a friend")}</A>
      </p>
      </div>
    </PageFrame>
  );
}
