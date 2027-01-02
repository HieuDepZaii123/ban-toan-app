import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import type { Project } from "./dataProjects.ts";

export function DataProject({ project }: { project: Project }) {
  const lang = useLang();
  const [answers, setAnswers] = useState<string[]>([]);
  const [choice, setChoice] = useState<number>();
  const [checked, setChecked] = useState(false);
  const correct = project.questions.map(({answer}, i) => {
    const s = answers[i]?.trim().replace(",", ".");
    return !!s && /^\d+(\.\d+)?$/.test(s) && Number(s) === answer;
  });
  const done = correct.every(Boolean) && choice === project.correct;
  return <form className="review-project" onSubmit={event => { event.preventDefault(); setChecked(true); }}>
    <h3>{lang === "vi" ? "Báo cáo của bạn" : "Your report"}</h3>
    {project.questions.map((question, i) => <label key={i}>{question.prompt[lang]}
      <input inputMode="decimal" required value={answers[i] ?? ""} onChange={event => {
        setChecked(false);
        setAnswers(project.questions.map((_, j) => i === j ? event.target.value : answers[j] ?? ""));
      }} />
      {checked && <small>{correct[i] ? "✓" : question.hint[lang]}</small>}
    </label>)}
    <fieldset>
      <legend>{lang === "vi" ? "Bạn kết luận thế nào?" : "What do you conclude?"}</legend>
      {project.options.map((option, i) => <label key={i}>
        <input type="radio" name="recommendation" required checked={choice === i} onChange={() => { setChecked(false); setChoice(i); }} />
        {option[lang]}
      </label>)}
    </fieldset>
    <button type="submit">{lang === "vi" ? "Kiểm tra báo cáo" : "Check report"}</button>
    {checked && <div role="status"><strong>{done ? (lang === "vi" ? "Hoàn thành dự án!" : "Project complete!") :
      (lang === "vi" ? "Hãy kiểm tra lại báo cáo." : "Review your report.")}</strong> {project.reasoning[lang]}</div>}
  </form>;
}
