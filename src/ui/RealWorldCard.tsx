import { formatValue, type RealWorld } from "../content/realWorldCalc.ts";
import { MathText } from "./MathText.tsx";
import "./realWorld.css";

/** Thẻ ví dụ thực tế: lĩnh vực, tình huống, rồi lời giải và kết quả sau một lần bấm. */
export function RealWorldCard({ example, id, level = 2, reveal = "Xem cách dùng kiến thức của bài", more }: {
  example: RealWorld; id: string; level?: 2 | 3; reveal?: string; more?: { href: string; label: string };
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <article className="tool-card real-world" id={id} aria-labelledby={`${id}-title`}>
      <Heading id={`${id}-title`}>Ví dụ thực tế</Heading>
      <p className="real-world-field">{example.field}</p>
      <p><MathText text={example.situation} /></p>
      <details>
        <summary>{reveal}</summary>
        <p><MathText text={example.solution} /></p>
        <p className="real-world-value">Kết quả: <strong>{formatValue(example.value)}</strong></p>
      </details>
      {more ? <p className="lecture-note"><a href={more.href}>{more.label}</a></p> : null}
    </article>
  );
}
