import { useState } from "react";
import { A } from "../lib/route.tsx";
import { MathText } from "../ui/MathText.tsx";
import { journeyHref, readBook, saveBook } from "./record.ts";
import type { Project } from "../science/fieldwork/types.ts";

export type Mark = { answer: string; right: boolean };
export function ProjectRecord({ id, checks, marks, lang }: {
  id: string; checks: Project["checks"]; marks: (Mark | undefined)[]; lang: "vi" | "en";
}) {
  const en = lang === "en";
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState("");
  const submitted = marks.filter(Boolean).length;
  const score = marks.filter(m => m?.right).length;
  const missed = checks.findIndex((_, i) => marks[i]?.right === false);
  const complete = submitted === checks.length;
  const version = JSON.stringify([note, marks]);
  return <section className="tool-card">
    <h4>{en ? "Project report" : "Báo cáo dự án"}</h4>
    <p>{en ? "Checked" : "Đã kiểm tra"} {submitted}/{checks.length} · {en ? "Correct" : "Đúng"} {score}/{checks.length}</p>
    {missed >= 0 && <p>{en ? "Review check " : "Xem lại câu "}{missed + 1}. <MathText text={checks[missed]!.hint[en ? 1 : 0]} /></p>}
    {complete && missed < 0 && <p>{en ? "All checks passed. Explain what the numbers support." : "Đã đúng mọi câu. Hãy giải thích kết luận từ các con số."}</p>}
    <label>{en ? "Your conclusion, evidence and one limitation" : "Kết luận của bạn, số liệu minh chứng và một hạn chế"}
      <textarea style={{width:"100%",boxSizing:"border-box",font:"inherit"}} rows={3} maxLength={1200} value={note} onChange={e => setNote(e.target.value)} />
    </label>
    <small>{en ? "Only the numeric checks are graded. Check each answer and write a conclusion to save on this device. Saving replaces your previous report for this project." :
      "Chỉ chấm các câu số. Kiểm tra từng câu và viết kết luận để lưu trên máy này. Bản mới thay thế báo cáo cũ của cùng dự án."}</small>
    <div className="read-switch"><button disabled={!complete || !note.trim() || saved === version} onClick={() => {
      const book = readBook();
      const item = { id, at: Date.now(), note: note.trim(), answers: marks.map(m => m!.answer), marks: marks.map(m => m!.right) };
      setSaved(saveBook({ ...book, portfolio: [item, ...book.portfolio.filter(p => p.id !== id)] }) ? version : "error");
    }}>{en ? "Save to portfolio" : "Lưu vào hồ sơ"}</button></div>
    <div aria-live="polite">{saved === version ? (en ? "Saved on this device." : "Đã lưu trên thiết bị này.") : saved === "error" ? (en ? "Storage unavailable." : "Không thể lưu trên máy này.") : ""}</div>
    <A href={journeyHref}>{en ? "Open learning portfolio" : "Mở hồ sơ học tập"} →</A>
  </section>;
}
