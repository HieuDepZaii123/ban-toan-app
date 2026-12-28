import stories from "./stories.json";
import type { useReading } from "./useReading.ts";

export function Everyday({ id, reading }: { id: string; reading: ReturnType<typeof useReading> }) {
  const { language, comparing, toggle } = reading;
  if (language !== "fr" && language !== "ja") return null;
  const story = stories.find(s => s.ids.includes(id));
  if (!story) return null;
  const fr = language === "fr";
  const [idea, question, answer] = story[language];
  return (
    <aside className="tool-card" lang={language} key={language + id}>
      <h2>{fr ? "L’idée en mots simples" : "やさしく いうと？"}</h2>
      <p>{idea}</p>
      {question && answer && <>
        <p><strong>{fr ? "À toi de jouer !" : "やってみよう！"}</strong> {question}</p>
        <details>
          <summary>{fr ? "Voir la réponse" : "こたえを みる"}</summary>
          <p>{answer}</p>
        </details>
      </>}
      <p className="lecture-note">{fr ? "Le cours contient des traductions automatiques. Certains passages restent en anglais." : "教材には自動翻訳が含まれます。一部は英語で表示されます。"}</p>
      <button type="button" className="text-btn" onClick={toggle}>
        {fr ? comparing ? "Revenir au français" : "Lire le cours en anglais" : comparing ? "日本語にもどす" : "英語の原文を読む"}
      </button>
    </aside>
  );
}
