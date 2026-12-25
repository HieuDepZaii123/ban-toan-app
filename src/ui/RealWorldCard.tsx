import { useState, type FormEvent } from "react";
import { formatValue, type RealWorld } from "../content/realWorldCalc.ts";
import { matchesGradeAnswer } from "../grades/gradeAnswer.ts";
import { MathText } from "./MathText.tsx";
import "./realWorld.css";

/** Sai số cho phép: đúng tới chữ số cuối mà kết quả hiện ra, số nguyên thì phải đúng hẳn. */
export function realWorldTolerance(value: number): number {
  const shown = formatValue(value);
  const decimals = shown.includes(",") ? shown.split(",")[1]!.length : 0;
  return decimals === 0 ? 0.001 : 0.5 * 10 ** -decimals * 1.01;
}

/** Thẻ ví dụ thực tế: lĩnh vực, tình huống, ô tự giải, rồi lời giải và kết quả sau một lần bấm. */
export function RealWorldCard({ example, id, level = 2, reveal = "Xem cách dùng kiến thức của bài", more }: {
  example: RealWorld; id: string; level?: 2 | 3; reveal?: string; more?: { href: string; label: string };
}) {
  const Heading = level === 2 ? "h2" : "h3";
  const [text, setText] = useState("");
  const [note, setNote] = useState<"" | "dung" | "sai">("");
  function check(event: FormEvent) {
    event.preventDefault();
    const clean = text.replace(/[\s%]/g, "");
    if (!clean) return;
    const ok = matchesGradeAnswer(clean, { kind: "number", value: example.value, tolerance: realWorldTolerance(example.value) });
    setNote(ok ? "dung" : "sai");
  }
  return (
    <article className="tool-card real-world" id={id} aria-labelledby={`${id}-title`}>
      <Heading id={`${id}-title`}>Ví dụ thực tế</Heading>
      <p className="real-world-field">{example.field}</p>
      <p><MathText text={example.situation} /></p>
      <form className="real-world-try" onSubmit={check} aria-label="Tự giải ví dụ thực tế">
        <label>
          <span>Đáp số của bạn</span>
          <input inputMode="decimal" value={text} onChange={(event) => { setText(event.target.value); setNote(""); }} />
        </label>
        <button type="submit" className="text-btn">Kiểm tra</button>
        <span role="status" className={note === "dung" ? "real-world-ok" : undefined}>
          {note === "dung" ? "Chính xác! Mở lời giải để so cách làm." : note === "sai" ? "Chưa đúng. Thử lại hoặc mở lời giải bên dưới." : ""}
        </span>
      </form>
      <details>
        <summary>{reveal}</summary>
        <p><MathText text={example.solution} /></p>
        <p className="real-world-value">Kết quả: <strong>{formatValue(example.value)}</strong></p>
      </details>
      {more ? <p className="lecture-note"><a href={more.href}>{more.label}</a></p> : null}
    </article>
  );
}
