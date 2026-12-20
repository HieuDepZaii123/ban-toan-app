import { useEffect, useState } from "react";
import { cards } from "../../content/cards.ts";
import { GRADES, loadGradeBook } from "../../content/grades/load.ts";
import type { GradeBook } from "../../content/grades/types.ts";
import { chapterProjects } from "../../research/chapterProjects.ts";
import { useRoute } from "../../lib/useRoute.ts";
import { projects } from "../../research/projects.ts";
import { studyBriefs } from "../../research/briefs.ts";
import { researchIdeas, type ResearchIdea } from "../../research/ideas.ts";
import { A } from "../../lib/route.tsx";
import { t } from "../../lib/text.ts";
import { MathText } from "../../ui/MathText.tsx";
import { PageFrame } from "../../ui/PageFrame.tsx";
import { useLang } from "../../ui/useLang.ts";

const catalog = projects.map(project => {
  const study = studyBriefs.find(item => item.id === project.study)!;
  const card = cards.find(item => item.id === study.topic)!;
  return { project, study, card };
});

export function ResearchIdeasPage() {
  const lang = useLang();
  const { search, go } = useRoute();
  const params = new URLSearchParams(search);
  const requested = params.get("lop") ?? "";
  const grade = requested === "university" || GRADES.includes(Number(requested)) ? requested : "";
  const [book, setBook] = useState<GradeBook | null>(null);
  const [failed, setFailed] = useState("");
  useEffect(() => {
    if (!GRADES.includes(Number(grade))) return;
    let active = true;
    loadGradeBook(Number(grade)).then(result => {
      if (active) setBook(result);
    }).catch(() => { if (active) setFailed(grade); });
    return () => { active = false; };
  }, [grade]);
  const chapters = book && String(book.grade) === grade ? book.chapters : [];
  const topics = catalog.filter(({ card }) => !grade || card.grade === grade);
  const choice = params.get("muc") ?? "";
  const selected = chapters.some(c => "c-" + c.id === choice) || topics.some(({card}) => card.id === choice) ? choice : "";
  const filter = (level: string, item = "") => {
    const query = new URLSearchParams();
    if (level) query.set("lop", level);
    if (item) query.set("muc", item);
    go("/nghien-cuu" + (query.size ? "?" + query : ""));
  };
  const label = (level: string) => level === "university" ? t(lang, "Đại học", "University") : t(lang, "Lớp ", "Grade ") + level;
  useEffect(() => {
    document.title = lang === "en" ? "Research · Bàn Toán" : "Nghiên cứu · Bàn Toán";
  }, [lang]);

  const sparks = researchIdeas.filter((item) => item.kind === "y-tuong");
  const themes = researchIdeas.filter((item) => item.kind === "chu-de");

  return (
    <PageFrame
      kicker={t(lang, "Nghiên cứu", "Research")}
      title={t(lang, "Dự án, ý tưởng và chủ đề", "Projects, ideas and themes")}
      lead={t(lang, "Chọn một dự án để thử dự đoán, kiểm tra và trình bày kết quả. Bên dưới còn có các ý tưởng và chủ đề ngắn.", "Choose a project to make a prediction, test it and present your findings. Shorter ideas and themes follow.")}
    >
      <section className="stream" aria-labelledby="du-an">
        <h2 id="du-an">{t(lang, "Dự án nghiên cứu", "Research projects")}</h2>
        <div className="tool-card">
          <label htmlFor="project-grade">{t(lang, "Lớp", "Grade")}</label>
          <select id="project-grade" style={{maxWidth:"100%"}} value={grade} onChange={e => filter(e.target.value)}>
            <option value="">{t(lang, "Chuyên đề liên lớp", "Topic catalogue")}</option>
            {[...GRADES.map(String), "university"].map(g => <option value={g} key={g}>{label(g)}</option>)}
          </select>
          <label htmlFor="project-topic">{t(lang, "Chương hoặc chuyên đề", "Chapter or topic")}</label>
          <select id="project-topic" style={{maxWidth:"100%"}} value={selected} onChange={e => filter(grade, e.target.value)}>
            <option value="">{t(lang, "Tất cả", "All")}</option>
            {chapters.map((c,i) => <option key={c.id} value={"c-"+c.id}>{i+1}. {lang === "en" ? c.titleEn : c.title}</option>)}
            {topics.filter(({card}, i) => topics.findIndex(item => item.card.id === card.id) === i).map(({card}) => <option key={card.id} value={card.id}>{t(lang, card.title, card.titleEn)}</option>)}
          </select>
          {!grade && <small>{t(lang,"Chọn lớp 1–12 để xem dự án theo từng chương sách.","Select a grade from 1 to 12 for projects from each chapter.")}</small>}
        </div>
        {GRADES.includes(Number(grade)) && !chapters.length && <p role="status">{failed === grade ? t(lang,"Không tải được sách. Hãy tải lại trang.","Could not load the book. Reload the page.") : t(lang,"Đang tải chương…","Loading chapters…")}</p>}
        <div className="panel">
          {chapters.map((chapter,i) => {
            if (selected && selected !== "c-"+chapter.id) return null;
            const prompt = chapterProjects[grade+"/"+chapter.id]![lang];
            const split = prompt.indexOf("?")+1;
            const junior = Number(grade) <= 3;
            return <article className="tool-card" key={grade+"/"+chapter.id}>
              <p className="kicker">{label(grade)} · {t(lang,"Chương ","Chapter ")}{i+1}</p>
              <h3><MathText text={lang === "en" ? chapter.titleEn ?? chapter.title : chapter.title} /></h3>
              <p>{prompt.slice(0,split)}</p>
              <details open={!!selected}>
                <summary>{t(lang,"3 bước thực hiện","3 project steps")}</summary>
                <ol className="steps method-steps">
                  <li>{junior ? t(lang,"Nói thử con đoán gì trước khi làm.","Say what you think will happen.") : t(lang,"Viết dự đoán và nêu lý do.","Write a prediction and give a reason.")}</li>
                  <li>{prompt.slice(split).trim()}</li>
                  <li>{junior ? t(lang,"Vẽ lại kết quả và kể điều con thấy.","Draw the result and explain what you see.") : t(lang,"Đối chiếu với dự đoán. Thay một dữ kiện và kiểm tra kết luận còn đúng không.","Compare with your prediction. Change one input and check whether the conclusion still holds.")}</li>
                </ol>
                <p>{junior ? t(lang,"Sản phẩm. Một hình vẽ kèm lời giải thích.","Deliverable. A drawing with an explanation.") : t(lang,"Sản phẩm. Báo cáo ngắn có phép tính hoặc hình minh họa và kết luận.","Deliverable. A short report with calculations or a diagram and a conclusion.")}</p>
                <A href={`/kien-thuc/${grade}/${chapter.lessons[0]!.id}`}>{t(lang,"Mở bài đầu chương","Open the first lesson")}</A>
              </details>
            </article>;
          })}
          {topics.filter(({card}) => !selected || selected === card.id).map(({project, study, card}) => {
            const copy = project[lang];
            return (
              <article className="tool-card" key={project.study}>
                <p className="kicker">{label(card.grade)} · {t(lang,card.title,card.titleEn)}</p>
                <h3>{copy.title}</h3>
                <p><MathText text={copy.question} /></p>
                <details open={!!selected}>
                  <summary>{t(lang, "3 bước thực hiện", "3 project steps")}</summary>
                  <ol className="steps method-steps">
                    {copy.steps.map((step) => <li key={step}><MathText text={step} /></li>)}
                  </ol>
                  <p><b>{t(lang, "Sản phẩm. ", "Deliverable. ")}</b>{copy.output}</p>
                  {study && <A href={`/t/${study.topic}?tab=nc&n=${study.id}`}>
                    {t(lang, "Mở bài liên quan · ", "Open related study · ")}{t(lang, study.title, study.titleEn)}
                  </A>}
                </details>
              </article>
            );
          })}
        </div>
      </section>
      <IdeaGroup id="y-tuong" title={t(lang, "Ý tưởng", "Ideas")} note={t(lang, "Một câu hỏi cho một buổi làm.", "One question for one sitting.")} items={sparks} />
      <IdeaGroup id="chu-de" title={t(lang, "Chủ đề nghiên cứu", "Research themes")} note={t(lang, "Một báo cáo ngắn: câu hỏi, cách làm, rồi một con số.", "A short report: question, method, then one number.")} items={themes} />
    </PageFrame>
  );
}

function IdeaGroup({ id, title, note, items }: { id: string; title: string; note: string; items: ResearchIdea[] }) {
  const lang = useLang();
  return (
    <section className="stream" aria-labelledby={id}>
      <h2 id={id}>{title}</h2>
      <p className="lecture-note">{note}</p>
      <div className="panel">
        {items.map((item) => (
          <article key={item.id} className="tool-card">
            <p className="kicker">{item.field}</p>
            <h3><MathText text={item.title} /></h3>
            <p><b>{t(lang, "Câu hỏi. ", "Question. ")}</b><MathText text={item.question} /></p>
            <p><b>{t(lang, "Cách làm. ", "Method. ")}</b><MathText text={item.method} /></p>
            <ol className="steps">
              {item.steps.map((step) => (
                <li key={step}><MathText text={step} /></li>
              ))}
            </ol>
            {item.href ? <A href={item.href}>Làm trên tờ</A> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
