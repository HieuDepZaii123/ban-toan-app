import { useContext, useId, useState } from "react";
import { read, type Insight, type Reading } from "../content/insights/types.ts";
import { A } from "../lib/route.tsx";
import { RouteContext } from "../lib/routeContext.ts";
import { MathText } from "./MathText.tsx";
import { type InterfaceLanguage, useInterfaceLanguage } from "./interfaceLanguage.ts";
import "./insights.css";

const labels = {
  chapter: ["Ý chính của chương", "Chapter insight", "Idée clé du chapitre", "この章のポイント"],
  topic: ["Từ quy tắc đến bài toán", "From rule to problem", "De la règle au problème", "考え方と応用"],
  science: ["Mô hình và ứng dụng", "Model and application", "Modèle et application", "モデルと応用"],
  example: ["Ví dụ", "Example", "Exemple", "例"],
  try: ["Thử áp dụng", "Try it out", "À toi de jouer", "やってみよう"],
  hint: ["Xem gợi ý", "Show a hint", "Afficher un indice", "ヒントを見る"],
  closeHint: ["Ẩn gợi ý", "Hide hint", "Masquer l’indice", "ヒントを閉じる"],
  reveal: ["Xem cách giải", "See the reasoning", "Voir le raisonnement", "解き方を見る"],
  close: ["Ẩn cách giải", "Hide the reasoning", "Masquer le raisonnement", "解き方を閉じる"],
  right: ["Chính xác.", "Correct.", "Exact.", "正解です。"],
  wrong: ["Chưa đúng. Thử lại theo gợi ý.", "Try again using the hint.", "Essaie encore avec l’indice.", "ヒントを読んで、もう一度考えよう。"],
  answer: ["Đáp án", "Answer", "Réponse", "答え"],
  reset: ["Làm lại", "Try again", "Recommencer", "もう一度"],
  related: ["Bài liên quan", "Related lesson", "Leçon liée", "関連する学習"],
} satisfies Record<string, Reading>;

export function insightHref(link: string) {
  return link.startsWith("t/") || link.startsWith("khoa-hoc/") ? "/" + link : "/kien-thuc/" + link;
}

type Props = {
  item: Insight;
  kind: "topic" | "chapter" | "science";
  comparing?: boolean;
  relatedTitle?: string;
  current?: string;
  compact?: boolean;
};

export function InsightCard(props: Props) {
  const ui = useInterfaceLanguage();
  const lang = props.comparing ? "en" : ui;
  const title = read(labels[props.kind], ui);
  if (props.compact) return (
    <details className="insight insight-fold">
      <summary>{title}</summary>
      <Content {...props} lang={lang} />
    </details>
  );
  return (
    <section className="insight" aria-label={title}>
      <h3>{title}</h3>
      <Content {...props} lang={lang} />
    </section>
  );
}

function Content({ item, lang, current, relatedTitle }: Props & { lang: InterfaceLanguage }) {
  const ui = useInterfaceLanguage();
  const route = useContext(RouteContext);
  const text = (key: keyof typeof labels) => read(labels[key], ui);
  const [choice, choose] = useState<number>();
  const [hint, showHint] = useState(false);
  const [open, reveal] = useState(false);
  const id = useId();
  const correct = choice === item.answer;
  const href = insightHref(item.link);
  function check(index: number) {
    choose(index);
    showHint(index !== item.answer);
    reveal(index === item.answer);
  }
  const go = <>{text("related")}{relatedTitle && <> · <MathText text={relatedTitle} /></>} <span aria-hidden="true">→</span></>;
  return (
    <>
      <div lang={lang}>
        <p><MathText text={read(item.idea, lang)} /></p>
        <p className="insight-example"><b>{text("example")}</b> <MathText text={"$" + item.example + "$"} /></p>
      </div>
      <fieldset className="insight-question">
        <legend><b>{text("try")}</b> <span lang={lang}><MathText text={read(item.question, lang)} /></span></legend>
        <div className="insight-options">
          {item.choices.map((value, index) => (
            <button type="button" key={value} aria-pressed={choice === index}
              onClick={() => check(index)} disabled={correct}
              className={choice === index ? correct ? "is-right" : "is-wrong" : ""}>
              <span aria-hidden="true">{String.fromCharCode(65 + index)}</span>
              <MathText text={"$" + value + "$"} />
            </button>
          ))}
        </div>
      </fieldset>
      <div role="status" className="insight-result">
        {choice !== undefined && <p>{text(correct ? "right" : "wrong")}</p>}
      </div>
      <div className="insight-actions">
        <button type="button" className="text-btn" aria-expanded={hint} aria-controls={id + "-hint"}
          onClick={() => showHint(!hint)}>{text(hint ? "closeHint" : "hint")}</button>
        <button type="button" className="text-btn" aria-expanded={open} aria-controls={id + "-proof"}
          onClick={() => reveal(!open)}>{text(open ? "close" : "reveal")}</button>
        {(choice !== undefined || hint || open) && <button type="button" className="text-btn"
          onClick={() => { choose(undefined); showHint(false); reveal(false); }}>{text("reset")}</button>}
      </div>
      <div id={id + "-hint"} hidden={!hint}>
        {hint && <p className="lecture-note" lang={lang}><MathText text={read(item.hint, lang)} /></p>}
      </div>
      <div id={id + "-proof"} hidden={!open}>
        {open && <>
          <ol className="insight-steps" lang={lang}>
            {item.steps.map(step => <li key={step}><MathText text={"$" + step + "$"} /></li>)}
            <li><MathText text={read(item.takeaway, lang)} /></li>
          </ol>
          <p><b>{text("answer")} {String.fromCharCode(65 + item.answer)}</b> · <MathText text={"$" + item.choices[item.answer] + "$"} /></p>
        </>}
      </div>
      {item.link !== current && <p className="insight-more">
        {route ? <A href={href}>{go}</A> : <a href={lang === "vi" ? href : "/en" + href}>{go}</a>}
      </p>}
    </>
  );
}
