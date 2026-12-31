import { educationChallenges } from "../content/about/educationChallenges.ts";
import { A } from "../lib/route.tsx";
import { useLang } from "./useLang.ts";

export function EducationChallenges() {
  const lang = useLang();
  const { title, lead, note, items, practice, hintLabel, answerLabel } = educationChallenges(lang);
  return (
    <section className="education" aria-labelledby="van-de-giao-duc">
      <h2 id="van-de-giao-duc">{title}</h2>
      <p className="education-lead">{lead}</p>
      {items.map(item => (
        <article key={item.href}>
          <div>
            <h3>{item.title}</h3>
            <p>{item.problem}</p>
          </div>
          <div>
            <p>{item.solution}</p>
            <A href={item.href}>{item.action} <span aria-hidden="true">→</span></A>
            <details className="education-practice">
              <summary>{practice}</summary>
              <p>{item.question}</p>
              <details><summary>{hintLabel}</summary><p>{item.hint}</p></details>
              <details><summary>{answerLabel}</summary><p>{item.answer}</p></details>
            </details>
          </div>
        </article>
      ))}
      <p className="education-note">{note}</p>
    </section>
  );
}
