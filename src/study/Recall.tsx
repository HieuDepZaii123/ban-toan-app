import { useRef, useState } from "react";
import { A } from "../lib/route.tsx";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import "./recall.css";
import { MixedPractice } from "./LearningMethods.tsx";

type Page = { path: string; title: string; titleEn?: string };
type Entry = Page & { due: number; note: string };
const key = "ban-toan.recall.v1";

function read(): Entry[] {
  try {
    const rows = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(rows) ? rows.filter(r => r && typeof r.path === "string" &&
      /^\/(t|kien-thuc\/\d+)\/[\w-]+$/.test(r.path) && typeof r.title === "string" &&
      (!r.titleEn || typeof r.titleEn === "string") && typeof r.note === "string" &&
      Number.isFinite(r.due) && Number.isFinite(new Date(r.due).getTime())) : [];
  } catch { return []; }
}

function dateLabel(due: number, en: boolean) {
  return new Date(due).toLocaleDateString(en ? "en-GB" : "vi-VN", { day: "numeric", month: "short", year: "numeric" });
}

export function RecallList() {
  const en = useLang() === "en";
  const [rows] = useState(() => read().sort((a,b) => a.due - b.due));
  const [today] = useState(Date.now);
  if (!rows.length) return null;
  const count = rows.filter(row => row.due <= today).length;
  return <details className="recall-list" open={count > 0}>
    <summary>{en ? "Review plan" : "Lịch tự ôn"} · {count} {en ? "due" : "bài đến hạn"}</summary>
    <ul>{rows.map(row => <li key={row.path}>
      <A href={row.path}><MathText text={en && row.titleEn || row.title} /></A>
      {" · "}{row.due <= today ? (en ? "Review now" : "Ôn ngay") : dateLabel(row.due,en)}
    </li>)}</ul>
  </details>;
}

type Props = Page & { answer: string; trap?: string; example?: string; solution?: string };

export function Recall({ path, title, titleEn, answer, trap, example, solution }: Props) {
  const en = useLang() === "en";
  const modal = useRef<HTMLDialogElement>(null);
  const [entry, setEntry] = useState(() => read().find(r => r.path === path));
  const [note, setNote] = useState(entry?.note ?? "");
  const [draft, setDraft] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);

  function schedule(days: number) {
    const date = new Date();
    date.setHours(0,0,0,0);
    date.setDate(date.getDate() + days);
    const next = { path, title, titleEn, due: date.getTime(), note: note.trim() };
    try {
      const others = read().filter(r => r.path !== path);
      localStorage.setItem(key, JSON.stringify(days ? [...others, next] : others));
    } catch {
      setError(true);
      return;
    }
    setEntry(days ? next : undefined);
    setNote(days ? next.note : "");
    setDraft("");
    modal.current?.close();
  }

  return <div className="recall">
    <button type="button" onClick={() => {
      setShow(false);
      setError(false);
      modal.current?.showModal();
    }}>{en ? "Study methods · Test yourself" : "Phương pháp học · Tự kiểm tra"}</button>
    <small role="status">{entry ? (en ? "Next review · " : "Lịch ôn · ") + dateLabel(entry.due,en)
      : en ? "Recall, explain and plan a review" : "Nhớ lại, giải thích và hẹn ngày ôn"}</small>
    <dialog ref={modal} className="recall-box" aria-labelledby="recall-heading">
      <header><strong id="recall-heading"><MathText text={en && titleEn || title}/></strong>
        <button type="button" onClick={() => modal.current?.close()}>{en ? "Close" : "Đóng"}</button>
      </header>
      <h3>{en ? "1. Active recall" : "1. Tự nhớ lại · Active Recall"}</h3>
      <p>{en ? "What is the main rule? When can you use it? Explain it to a friend in your own words." : "Quy tắc chính là gì? Khi nào dùng được? Hãy nói lại như đang giảng cho một người bạn."}</p>
      {example && solution ? <p><MathText text={example}/></p> :
        <p>{en ? "Make up a small example and justify your first step." : "Tự đặt một ví dụ đơn giản và giải thích vì sao em chọn bước đầu tiên."}</p>}
      <label>{en ? "Scratchpad (optional, not saved)" : "Nháp (có thể nói miệng, không lưu)"}
        <textarea rows={3} value={draft} onChange={e => setDraft(e.target.value)} />
      </label>
      <button type="button" aria-expanded={show} onClick={() => setShow(!show)}>
        {show ? (en ? "Hide and retry" : "Che lại và thử tiếp") : en ? "Check against the lesson" : "Đối chiếu với bài học"}
      </button>
      {show && <>
        <h3>{en ? "2. Feynman technique" : "2. Giảng lại · Feynman Technique"}</h3>
        <p>{en ? "Compare your explanation with the lesson. Find the first step you cannot explain, check it, then hide the answer and teach it again using a simple example." : "So sánh lời giảng của em với bài học. Tìm bước đầu tiên em chưa giải thích được, xem lại rồi che đáp án và giảng lại bằng một ví dụ đơn giản."}</p>
        <p><MathText text={answer}/></p>
        {example && solution && <p><b>{en ? "Example result · " : "Kết quả ví dụ · "}</b><MathText text={solution}/></p>}
        {trap && <p><b>{en ? "Watch out · " : "Dễ nhầm · "}</b><MathText text={trap}/></p>}
        {entry?.note && <p>{en ? "Last time · " : "Lần trước · "}{entry.note}</p>}
        <label>{en ? "What will you check next time?" : "Lần sau em sẽ kiểm tra điều gì?"}
          <textarea rows={2} maxLength={400} value={note} onChange={e => setNote(e.target.value)}
            placeholder={en ? "I missed … Next time I will …" : "Mình đã quên … Lần sau mình sẽ …"}/>
        </label>
        <h3>{en ? "3. Interleaving" : "3. Luyện xen kẽ · Interleaving"}</h3>
        <p>{en ? "Try a problem from another lesson, then return to this one. Which clue tells you which method to use?" : "Làm xen một bài khác rồi quay lại bài này. Dấu hiệu nào giúp em chọn đúng cách giải cho mỗi bài?"}</p>
        <details>
          <summary>{en ? "Try three geometry problems" : "Thử ba câu hình học"}</summary>
          <MixedPractice />
        </details>
        <h3>{en ? "4. Spaced repetition" : "4. Ôn cách quãng · Spaced Repetition"}</h3>
        <p>{en ? "Choose a review date. Your note and schedule stay in this browser. Find the plan on the home page." : "Chọn ngày ôn theo mức tự tin. Ghi chú và lịch chỉ lưu trên trình duyệt này. Xem lịch ở trang chủ."}</p>
        <div className="recall-actions">
          <button type="button" onClick={() => schedule(1)}>{en ? "Forgot · Tomorrow" : "Chưa nhớ · Mai ôn"}</button>
          <button type="button" onClick={() => schedule(3)}>{en ? "Needed help · 3 days" : "Cần gợi ý · 3 ngày"}</button>
          <button type="button" onClick={() => schedule(7)}>{en ? "Solved alone · 7 days" : "Tự làm được · 7 ngày"}</button>
          {entry && <button type="button" onClick={() => schedule(0)}>{en ? "Remove date and note" : "Bỏ lịch và ghi chú"}</button>}
        </div>
        {error && <p role="alert">{en ? "Could not save. Check browser storage." : "Không lưu được. Hãy kiểm tra bộ nhớ trình duyệt."}</p>}
      </>}
    </dialog>
  </div>;
}
