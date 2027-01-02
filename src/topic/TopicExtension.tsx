import { extensions } from "../content/extensions/index.ts";
import { ConceptPractice } from "../ui/ConceptPractice.tsx";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";

export function TopicExtension({ topicId }: { topicId: string }) {
  const lang = useLang();
  if (!Object.hasOwn(extensions, topicId)) return null;
  const lesson = extensions[topicId as keyof typeof extensions];
  const vi = lang === "vi";
  const i = vi ? 0 : 1;
  return <details className="kn-extension" lang={lang}>
    <summary><span>{vi ? "Đào sâu" : "Go deeper"}</span> {lesson.title[i]}</summary>
    <p><MathText text={lesson.reasoning[i]} /></p>
    <p><strong>{vi ? "Ví dụ. " : "Example. "}</strong><MathText text={lesson.example[i]} /></p>
    <p className="lecture-note"><strong>{vi ? "Điểm dễ nhầm. " : "Watch out. "}</strong><MathText text={lesson.caution[i]} /></p>
    <ConceptPractice name={lesson.title[i]} exercises={lesson.exercises} />
  </details>;
}
