import { Fragment, useEffect } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { ABOUT_APPLICATIONS } from "../content/about/aboutApplications.ts";
import { ABOUT_DIFFERENCES } from "../content/about/aboutDifferences.ts";
import { ABOUT_FAQ } from "../content/about/aboutFaq.ts";
import { ABOUT_STORY } from "../content/about/aboutStory.ts";
import { LearningPurpose } from "../content/about/LearningPurpose.tsx";
import { ClassParty } from "../content/about/ClassParty.tsx";

/** Trang giới thiệu Bàn Toán. Không bịa đội ngũ, số liệu hay giải thưởng. */
export function AboutPage() {
  const lang = useLang();
  const story = ABOUT_STORY[lang];
  const differences = ABOUT_DIFFERENCES[lang];
  const later = ABOUT_APPLICATIONS[lang];
  useEffect(() => {
    document.title = t(lang, "Giới thiệu Bàn Toán · Bàn Toán", "About Bàn Toán · Bàn Toán");
  }, [lang]);

  return (
    <PageFrame
      kicker={t(lang, "Giới thiệu", "About")}
      title={t(lang, "Về Bàn Toán", "About Bàn Toán")}
      lead={story.lead}
    >
      <div className="about-reveal">
      <LearningPurpose />
      <ClassParty />
      <section className="policy stream why-story" aria-labelledby="about-story">
        <h2 id="about-story">{story.title}</h2>
        {story.chapters.map((chapter) => (
          <Fragment key={chapter.title}>
            <h3>{chapter.title}</h3>
            {chapter.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </Fragment>
        ))}
        <p><strong>{story.closing}</strong></p>
      </section>

      <section className="policy stream why-story" aria-labelledby="about-later">
        <h2 id="about-later">{later.title}</h2>
        <p className="lecture-note">{later.note}</p>
        {later.chapters.map((chapter) => (
          <Fragment key={chapter.title}>
            <h3>{chapter.title}</h3>
            {chapter.paragraphs.map((text) => <p key={text}>{text}</p>)}
          </Fragment>
        ))}
      </section>

      <section className="policy" aria-labelledby="about-gains">
        <h2 id="about-gains">{later.benefitsTitle}</h2>
        <ul>{later.benefits.map((text) => <li key={text}>{text}</li>)}</ul>
      </section>

      <section className="policy" aria-labelledby="about-uses">
        <h2 id="about-uses">{later.usesTitle}</h2>
        <p>{later.usesLead}</p>
        <ul className="about-uses">
          {later.uses.map((item) => (
            <li key={item.area}><A href={item.href}><strong>{item.area}</strong></A>: {item.use}</li>
          ))}
        </ul>
      </section>

      <section className="policy" aria-labelledby="about-what">
        <h2 id="about-what">{t(lang, "Bàn Toán là gì", "What Bàn Toán is")}</h2>
        <p>
          {t(
            lang,
            "Bàn Toán sắp xếp bài học theo lớp và chuyên đề. Bạn có thể tra Sổ công thức, dựng hình trong Xưởng Hình và đối chiếu từng bước giải để tìm ra chỗ mình cần sửa.",
            "Bàn Toán organises lessons by grade and topic. Look up a formula in the Formula Book, draw a figure in the Geometry Workshop and check your working step by step to see where you went wrong.",
          )}
        </p>
      </section>

      <section className="policy" aria-labelledby="about-differences">
        <h2 id="about-differences">{differences.title}</h2>
        <p>{differences.lead}</p>
        {differences.items.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p><strong>{t(lang, "Khi học theo cách tách rời:", "With a fragmented approach:")}</strong> {item.common}</p>
            <p><strong>{t(lang, "Bàn Toán hướng tới:", "Bàn Toán aims to:")}</strong> {item.banToan}</p>
          </div>
        ))}
      </section>

      <section className="policy" aria-labelledby="about-benefits">
        <h2 id="about-benefits">{t(lang, "Lợi ích", "Benefits")}</h2>
        <ul>
          <li>{t(lang, "Thấy trước khi tính: kéo hình để hiểu quan hệ giữa hệ số và đồ thị.", "See before calculating: move figures to understand how coefficients affect a graph.")}</li>
          <li>{t(lang, "Hiểu cách làm: lời giải từng bước, có giả thiết và điều kiện, không chỉ đáp số.", "Understand the method: step-by-step solutions with assumptions and conditions, not just answers.")}</li>
          <li>{t(lang, "Tự sửa lỗi: trợ lý chỉ bước sai đầu tiên rồi để bạn tiếp tục.", "Fix your own mistakes: the tutor flags the first wrong step and lets you carry on.")}</li>
          <li>{t(lang, "Học theo nhịp của mình: chọn lớp hoặc chuyên đề, ôn tập hoặc kiểm tra lỗi sai.", "Learn at your own pace: pick a grade or topic, review, or check mistakes.")}</li>
          <li>{t(lang, "Không cần tài khoản để bắt đầu; tiến độ lưu trên thiết bị. Xem Chính sách để biết dữ liệu nào chỉ ở trên máy và dữ liệu nào được gửi đi.", "No account is needed to start; progress is saved on your device. See the Policy for what stays on the device and what may be sent elsewhere.")}</li>
        </ul>
      </section>

      <section className="policy" aria-labelledby="about-special">
        <h2 id="about-special">{t(lang, "Điểm đặc biệt", "What makes it different")}</h2>
        <ul>
          <li>{t(lang, "Bàn học sống: đọc bài, kéo hình, luyện tập và xem lời giải tại một chỗ.", "A living desk: reading, figures, practice and solutions in one place.")}</li>
          <li>{t(lang, "Trợ lý nêu tư duy giải trước, gợi ý từng bước, không chốt đáp số khi bạn chưa hỏi.", "The tutor sets out the thinking first and hints each step; it does not lock the answer unasked.")}</li>
          <li>{t(lang, "Kiểm tra điều kiện: chia cho 0, căn, logarit, bình phương hai vế, đơn vị và trường hợp biên.", "Conditions are checked: division by zero, roots, logarithms, squaring, units and boundary cases.")}</li>
          <li>{t(lang, "Không bịa số liệu, nguồn hay kết quả; chi tiết dữ liệu nằm trong Chính sách.", "No invented numbers, sources or results; data details are in the Policy.")}</li>
          <li>{t(lang, "Không cần tài khoản để bắt đầu; tiến độ và bài làm lưu trên máy của bạn (xem Chính sách).", "No account to start; progress and work stay on your device (see Policy).")}</li>
          <li>{t(lang, "Dùng thử miễn phí; Plus mở thêm chế độ lời giải đầy đủ và kiểm tra bài làm.", "Free to try; Plus adds full worked solutions and checking your work.")}</li>
          <li>{t(lang, "Trải nghiệm 'một trang': bài đọc, hình, bài luyện, lời giải nằm chung một nơi — học tập liên tục không bị gián đoạn.", "A 'one-page' experience: lessons, figures, practice and solutions together — continuous learning without interruption.")}</li>
        </ul>
      </section>
      <section className="policy" aria-labelledby="about-who">
        <h2 id="about-who">{t(lang, "Dành cho ai", "Who it is for")}</h2>
        <ul>
          <li>{t(lang, "Học sinh lớp 1–12 cần học lại, ôn tập, luyện tập hoặc kiểm tra lỗi sai.", "Grade 1–12 students who need review, practice or mistake checks.")}</li>
          <li>{t(lang, "Phụ huynh và giáo viên có tài liệu, ví dụ để hỗ trợ học tập.", "Parents and teachers get materials and examples for learning support.")}</li>
        </ul>
      </section>

      <section className="policy" aria-labelledby="about-how">
        <h2 id="about-how">{t(lang, "Cách học trên Bàn Toán", "How learning works")}</h2>
        <p>
          {t(
            lang,
            "Ví dụ, khi học về parabol, hãy thử đoán xem đỉnh sẽ dịch chuyển thế nào khi đổi một hệ số. Điều chỉnh hệ số để kiểm tra dự đoán, rồi giải thích điều vừa thấy bằng công thức.",
            "For example, try predicting how the vertex of a parabola will move when you change a coefficient. Adjust the coefficient to check your prediction, then use the formula to explain what you saw.",
          )}
        </p>
        <ol>
          <li>{t(lang, "Chọn lớp hoặc chuyên đề phù hợp với mục tiêu ôn tập hoặc học mới.", "Pick a grade or topic that matches review goals or new material.")}</li>
          <li>{t(lang, "Đọc ví dụ, làm theo các bước và kéo thao tác hình khi bài có mô phỏng.", "Read examples, follow the steps and move figures when a simulation is available.")}</li>
          <li>{t(lang, "Làm bài luyện, xem lỗi sai và đối chiếu lời giải từng bước; chú ý điều kiện và giả thiết khi có.", "Do practice, review mistakes and compare with step-by-step solutions; note assumptions and conditions when stated.")}</li>
          <li>{t(lang, "Dùng trợ lý khi bí: gợi ý từng bước trước, lời giải đầy đủ có thể nằm trong Plus. Xem Chính sách để biết dữ liệu nào được gửi đi.", "Use the tutor when stuck: it hints step by step first; full solutions may require Plus. See Policy for what data is sent.")}</li>
          <li>{t(lang, "Ôn lại câu đã làm sai theo gợi ý ôn tập nếu có, để củng cố đúng chỗ còn hổng.", "Revisit missed questions through review prompts when available to reinforce weak spots.")}</li>
        </ol>
      </section>

      <section className="policy" aria-labelledby="about-faq">
        <h2 id="about-faq">{t(lang, "Câu hỏi thường gặp", "Frequently asked questions")}</h2>
        {ABOUT_FAQ.map((item) => (
          <div key={item.q}>
            <h3>{t(lang, item.q, item.qEn)}</h3>
            <p>{t(lang, item.a, item.aEn)}</p>
          </div>
        ))}
      </section>

      <section className="policy" aria-labelledby="about-features">
        <h2 id="about-features">{t(lang, "Tính năng chính", "Main features")}</h2>
        <ul>
          <li><A href="/kien-thuc">{t(lang, "Kiến thức lớp 1–12 theo GDPT 2018", "Grade 1–12 lessons under GDPT 2018")}</A></li>
          <li><A href="/phuong-phap">{t(lang, "Phương pháp giải toán", "Problem-solving methods")}</A></li>
          <li><A href="/xuong-hinh">{t(lang, "Xưởng hình phẳng và không gian", "Flat and spatial geometry workshop")}</A></li>
          <li><A href="/nang-cap">{t(lang, "Plus", "Plus")}</A></li>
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
