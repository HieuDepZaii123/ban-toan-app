import { useId, useState } from "react";
import { devopsLessons, type DevOpsLesson } from "./lessons.ts";
import "./devops.css";

type Lang = "vi" | "en";
const pick = (pair: readonly [string, string], lang: Lang) => pair[lang === "vi" ? 0 : 1];

function Lesson({ lesson, lang }: { lesson: DevOpsLesson; lang: Lang }) {
  const [selected, setSelected] = useState<number | null>(null);
  const questionId = useId();
  const t = (vi: string, en: string) => lang === "vi" ? vi : en;
  return (
    <article className="devops-lesson">
      <h4>{pick(lesson.title, lang)}</h4>
      <p>{pick(lesson.concept, lang)}</p>
      <h5>{t("Ví dụ thực tế", "Worked example")}</h5>
      <pre tabIndex={0} aria-label={t("Mã ví dụ", "Example code")}><code>{lesson.example}</code></pre>
      <h5>{t("Bài tập vận dụng", "Hands-on practice")}</h5>
      <p>{pick(lesson.task, lang)}</p>
      <fieldset aria-labelledby={questionId}>
        <legend id={questionId}>{pick(lesson.question, lang)}</legend>
        <div className="devops-choices">
          {lesson.choices.map((choice, index) => (
            <button key={index} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              {pick(choice, lang)}
            </button>
          ))}
        </div>
        <p role="status">{selected !== null && (
          selected === lesson.correct
            ? t("Chính xác! ", "Correct! ") + pick(lesson.explanation, lang)
            : t("Chưa đúng. Hãy đọc lại ví dụ và thử lại.", "Not quite. Revisit the example and try again.")
        )}</p>
      </fieldset>
      <p><a href={lesson.source[1]} target="_blank" rel="noopener noreferrer">{lesson.source[0]}</a></p>
    </article>
  );
}

export function DevOps({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const t = (vi: string, en: string) => lang === "vi" ? vi : en;
  const lesson = devopsLessons[active]!;
  return (
    <section id="devops" className="policy devops" aria-labelledby="devops-title">
      <h3 id="devops-title">{t("DevOps: từ mã nguồn đến phát hành an toàn", "DevOps: from source code to safe releases")}</h3>
      <p>{t("Thực hành vòng đời phần mềm bằng một ví dụ tính điểm. DevOps kết nối phát triển và vận hành để phát hành thay đổi đáng tin cậy. Lệnh chỉ để học, không được chạy trong Bàn Toán.", "Practise the software lifecycle with a score-calculation example. DevOps connects development and operations for reliable releases. Commands are educational examples and are not executed by Bàn Toán.")}</p>
      <p>{t("Chuẩn bị: dùng một repository học tập riêng, có commit ban đầu, Git và Node.js 22. Không thử trên repository production.", "Prerequisites: a separate practice repository with an initial commit, Git and Node.js 22. Do not practise on a production repository.")}</p>
      <div className="devops-topics" role="group" aria-label={t("Chủ đề DevOps", "DevOps topics")}>
        {devopsLessons.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={index === active} onClick={() => setActive(index)}>
            {pick(item.title, lang)}
          </button>
        ))}
      </div>
      <Lesson key={lesson.id} lesson={lesson} lang={lang} />
      <details>
        <summary>{t("Dự án tổng hợp: sửa lỗi tính điểm và mở PR", "Capstone: fix score calculation and open a PR")}</summary>
        <ol>
          <li>{t("Tạo repository học tập và nhánh feat/score-check; dùng terminal kiểm tra thư mục.", "Create a practice repository and feat/score-check branch; inspect the directory in a terminal.")}</li>
          <li>{t("Tạo score.test.mjs theo bài Test, chạy test, tái hiện lỗi mẫu số 0, sửa và chạy lại.", "Create score.test.mjs from the testing lesson, run tests, reproduce the zero denominator fault, fix it and rerun.")}</li>
          <li>{t("Tạo workflow CI như bài CI/CD; stage đúng hai tệp, xem diff và commit.", "Create the CI workflow from the CI/CD lesson; stage the two files, inspect the diff and commit.")}</li>
          <li>{t("Push nhánh lên GitHub, mở PR nháp; mô tả thay đổi, kết quả test và kiểm tra log Actions.", "Push the branch to GitHub, open a draft PR; describe changes, test results and inspect Actions logs.")}</li>
          <li>{t("Mô tả cách phát hành qua staging, phê duyệt và rollback. Dừng ở PR, không merge main hoặc deploy production.", "Describe release via staging, approval and rollback. Stop at the PR; do not merge main or deploy to production.")}</li>
        </ol>
        <p>{t("Sản phẩm: diff, commit, PR nháp và kết quả CI; ghi rõ ca test chưa chạy.", "Deliverables: diff, commit, draft PR and CI results; identify any tests not run.")}</p>
      </details>
    </section>
  );
}
