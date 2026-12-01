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
