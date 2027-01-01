import { useId, useState } from "react";
import { educationChallenges } from "../content/about/educationChallenges.ts";
import { A } from "../lib/route.tsx";
import { useLang } from "./useLang.ts";

export function EducationChallenges() {
  const lang = useLang();
  return <PracticeSession key={lang} lang={lang} />;
}

type Attempt = { selected: number; checked: boolean };

function PracticeSession({ lang }: { lang: "vi" | "en" }) {
  const { title, lead, note, items, practice, hintLabel, answerLabel, right, wrong } = educationChallenges(lang);
  const [attempts, setAttempts] = useState<Record<string, Attempt>>({});
  const prefix = useId();
  const solved = items.filter(({ href, correct }) => {
    const attempt = attempts[href];
    return attempt?.checked && attempt.selected === correct;
  }).length;
  const vi = lang === "vi";
  return (
    <section className="education" aria-labelledby="van-de-giao-duc">
      <h2 id="van-de-giao-duc">{title}</h2>
      <p className="education-lead">{lead}</p>
      <div className="education-score" role="status">
        {vi ? "Số bài đúng trong lượt này" : "Correct this session"} · {solved}/{items.length}
      </div>
      {items.map((item, index) => {
        const attempt = attempts[item.href];
        const selected = attempt?.selected;
        const feedback = attempt?.checked ? item.choices[attempt.selected] : null;
        function update(next: Attempt) {
          setAttempts(previous => ({ ...previous, [item.href]: next }));
        }
        return (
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
                <form className="education-check" onSubmit={event => {
                  event.preventDefault();
                  if (selected !== undefined) update({ selected, checked: true });
                }}>
                  <fieldset>
                    <legend>{item.question}</legend>
                    {item.choices.map(([label], choice) => (
                      <label key={choice}>
                        <input type="radio" name={prefix + index} checked={selected === choice}
                          onChange={() => update({ selected: choice, checked: false })} />
                        {label}
                      </label>
                    ))}
                  </fieldset>
                  <button type="submit" disabled={selected === undefined || attempt?.checked}>
                    {vi ? "Kiểm tra" : "Check answer"}
                  </button>
                  <div role="status">
                    {feedback && <p><strong>{selected === item.correct ? right : wrong}</strong> {feedback[1]}</p>}
                  </div>
                </form>
                <details><summary>{hintLabel}</summary><p>{item.hint}</p></details>
                <details><summary>{answerLabel}</summary><p>{item.answer}</p></details>
              </details>
            </div>
          </article>
        );
      })}
      <p className="education-note">{note}</p>
    </section>
  );
}
