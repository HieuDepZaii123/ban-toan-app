import { useState } from "react";
import { newAssignmentId } from "../classroom/codec.ts";
import { downloadBytes } from "../docs/download.ts";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { assignHash, decodeResult, findResultCodes } from "./codec.ts";
import { scoreMaterial } from "./grade.ts";
import { bankAnswer, resultsCsv } from "./util.ts";
import { stripAnswers, type Material } from "./model.ts";
import { mergeResults, type Library, type StoredResult, type TeachAssignment } from "./store.ts";

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/** Giao tài liệu cho lớp và nhận mã kết quả. Bản đủ đáp án ở lại máy giáo viên. */
export function AssignPanel({ material, library, onLibrary, lang }: { material: Material; library: Library; onLibrary: (next: Library) => void; lang: Lang }) {
  const [due, setDue] = useState("");
  const [reveal, setReveal] = useState(false);
  const [busy, setBusy] = useState(false);
  const mine = library.assignments.filter((item) => item.materialId === material.id);
  const graded = scoreMaterial(material, [], bankAnswer).max;

  const create = async () => {
    setBusy(true);
    try {
      const id = newAssignmentId();
      const sent = reveal ? material : stripAnswers(material);
      const link = `${window.location.origin}/phieu${await assignHash(sent, { id, due, reveal })}`;
      const item: TeachAssignment = { id, materialId: material.id, title: material.title || t(lang, "Phiếu bài tập", "Worksheet"), due, reveal, created: Date.now(), snapshot: material, link };
      onLibrary({ ...library, assignments: [item, ...library.assignments] });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="tool-card teach-assign" aria-labelledby="teach-assign">
      <h2 id="teach-assign">{t(lang, "Giao cho lớp", "Assign to a class")}</h2>
      <p className="lecture-note">{t(
        lang,
        "Học sinh mở đường dẫn, gõ tên như thầy cô dặn, làm bài và nhận một mã BP-… để tự gửi lại. Dán các mã vào đây để có bảng điểm. Bàn Toán không lưu tên hay bài làm trên máy chủ.",
        "Students open the link, type their name as you asked, do the work and get a BP-… code to send you. Paste the codes here for a score table. Bàn Toán keeps no names or answers on its servers.",
      )}</p>
      {graded === 0 ? <p className="lecture-note">{t(lang, "Tài liệu chưa có câu hỏi nào để chấm, học sinh chỉ đọc và dùng mô phỏng.", "This material has no marked questions yet, so students only read and use the simulations.")}</p> : null}
      <div className="class-form">
        <label>
          <span>{t(lang, "Hạn nộp (không bắt buộc)", "Due date (optional)")}</span>
          <input type="date" value={due} onChange={(event) => setDue(event.target.value)} />
        </label>
      </div>
      <label className="class-check">
        <input type="checkbox" checked={reveal} onChange={(event) => setReveal(event.target.checked)} />
        <span>{t(lang, "Cho học sinh xem điểm và lời giải ngay sau khi nộp. Khi bật, đáp án nằm trong đường dẫn nên học sinh rành máy có thể đọc trước.", "Show scores and solutions right after submitting. When on, the answers travel inside the link, so a tech-savvy student could read them early.")}</span>
      </label>
      <p className="class-actions">
        <button type="button" className="primary" disabled={busy || material.blocks.length === 0} onClick={() => void create()}>{t(lang, "Tạo đường dẫn giao bài", "Make the assignment link")}</button>
      </p>
      {mine.map((item) => (
        <AssignmentCard
          key={item.id}
          item={item}
          results={library.results[item.id] ?? []}
          lang={lang}
          onResults={(results) => onLibrary({ ...library, results: { ...library.results, [item.id]: results } })}
          onRemove={() => {
            if (!window.confirm(t(lang, `Xóa lần giao "${item.title}" và mọi kết quả đã nhận trên máy này?`, `Delete "${item.title}" and every result received on this device?`))) return;
            const results = { ...library.results };
            delete results[item.id];
            onLibrary({ ...library, assignments: library.assignments.filter((other) => other.id !== item.id), results });
          }}
        />
      ))}
    </section>
  );
}

function AssignmentCard({ item, results, onResults, onRemove, lang }: { item: TeachAssignment; results: StoredResult[]; onResults: (next: StoredResult[]) => void; onRemove: () => void; lang: Lang }) {
  const [paste, setPaste] = useState("");
  const [note, setNote] = useState("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.link);
      setNote(t(lang, "Đã chép đường dẫn. Dán vào nhóm lớp.", "Link copied. Paste it into the class group."));
    } catch {
      setNote(t(lang, "Trình duyệt không cho chép. Chọn đường dẫn rồi chép tay.", "The browser blocked copying. Select the link and copy it yourself."));
    }
  };
  const add = () => {
    const codes = findResultCodes(paste);
    const good: StoredResult[] = [];
    let bad = 0;
    let other = 0;
    for (const code of codes) {
      const read = decodeResult(code, item.id, item.snapshot);
      if (read === "other-assignment") other += 1;
      else if (typeof read === "string") bad += 1;
      else good.push({ ...read, code });
    }
    const merged = mergeResults(results, good);
    onResults(merged.list);
    setPaste("");
    const parts = [t(lang, `Thêm ${merged.added} bài`, `Added ${merged.added}`)];
    if (merged.replaced) parts.push(t(lang, `thay ${merged.replaced} bài nộp lại`, `replaced ${merged.replaced} resubmissions`));
    if (other) parts.push(t(lang, `${other} mã của bài khác`, `${other} codes from another assignment`));
    if (bad) parts.push(t(lang, `${bad} mã bị chép thiếu hoặc sai`, `${bad} codes were cut short or mistyped`));
    if (!codes.length) parts.splice(0, parts.length, t(lang, "Không thấy mã BP-… nào trong đoạn đã dán.", "No BP-… code found in what you pasted."));
    setNote(parts.join(", ") + ".");
  };
  const totals = results.map((result) => ({ result, total: scoreMaterial(item.snapshot, result.responses, bankAnswer) }));
  const count = scoreMaterial(item.snapshot, [], bankAnswer).max;
  return (
    <article className="class-card tool-card">
      <div className="class-card-head">
        <h3>{item.title}</h3>
        <p className="lecture-note">{t(lang, `Mã bài ${item.id}`, `Code ${item.id}`)}{item.due ? t(lang, ` · hạn ${item.due.split("-").reverse().join("/")}`, ` · due ${item.due}`) : ""}{item.reveal ? t(lang, " · có lời giải sau khi nộp", " · solutions after submitting") : ""}</p>
      </div>
      <textarea className="class-link" readOnly rows={2} value={item.link} aria-label={t(lang, "Đường dẫn giao bài", "Assignment link")} onFocus={(event) => event.currentTarget.select()} />
      {item.link.length > 8000 ? <p className="lecture-note">{t(lang, "Đường dẫn khá dài vì có ảnh. Một số ứng dụng nhắn tin cắt bớt đường dẫn dài; nếu học sinh không mở được, bỏ bớt ảnh rồi giao lại.", "The link is long because of images. Some chat apps cut long links; if students cannot open it, remove some images and assign again.")}</p> : null}
      <p className="class-actions">
        <button type="button" className="primary" onClick={() => void copy()}>{t(lang, "Chép đường dẫn", "Copy the link")}</button>
        <a className="text-btn" href={item.link} target="_blank" rel="noopener">{t(lang, "Làm thử như học sinh", "Try it as a student")}</a>
      </p>
      <label className="class-paste">
        <span>{t(lang, "Dán mã kết quả học sinh gửi (dán nhiều mã một lần cũng được)", "Paste the result codes students sent (many at once is fine)")}</span>
        <textarea rows={3} value={paste} onChange={(event) => setPaste(event.target.value)} />
      </label>
      <p className="class-actions">
        <button type="button" disabled={!paste.trim()} onClick={add}>{t(lang, "Thêm kết quả", "Add results")}</button>
        {results.length ? <button type="button" onClick={() => downloadBytes(new TextEncoder().encode(resultsCsv(item, results)), `bang-diem-${item.id}.csv`, "text/csv;charset=utf-8")}>{t(lang, "Tải bảng điểm CSV", "Download CSV")}</button> : null}
        <button type="button" className="danger" onClick={onRemove}>{t(lang, "Xóa lần giao này", "Delete this assignment")}</button>
      </p>
      {note ? <p className="class-note" role="status">{note}</p> : null}
      {totals.length ? (
        <div className="class-table-wrap">
          <table className="class-table">
            <caption>{t(lang, `${totals.length} bài nộp`, `${totals.length} submissions`)}</caption>
            <thead>
              <tr>
                <th scope="col">{t(lang, "Tên", "Name")}</th>
                <th scope="col">{t(lang, `Điểm /${count}`, `Score /${count}`)}</th>
                <th scope="col">{t(lang, "Thang 10", "Out of 10")}</th>
                <th scope="col">{t(lang, "Thời gian", "Time")}</th>
              </tr>
            </thead>
            <tbody>
              {totals.map(({ result, total }) => (
                <tr key={result.name}>
                  <th scope="row">{result.name}</th>
                  <td>{String(Math.round(total.score * 100) / 100).replace(".", lang === "vi" ? "," : ".")}</td>
                  <td>{String(total.ten).replace(".", lang === "vi" ? "," : ".")}</td>
                  <td>{clock(result.seconds)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {totals.length && count ? <Hardest totals={totals.map((row) => row.total.perItem)} lang={lang} /> : null}
    </article>
  );
}

function Hardest({ totals, lang }: { totals: number[][]; lang: Lang }) {
  const count = totals[0]?.length ?? 0;
  const rows = Array.from({ length: count }, (_, at) => ({ at, right: totals.reduce((sum, row) => sum + (row[at] ?? 0), 0) }))
    .sort((a, b) => a.right - b.right)
    .slice(0, 3);
  return (
    <p className="lecture-note">
      {t(lang, "Câu nhiều bạn sai nhất: ", "Most missed: ")}
      {rows.map((row) => t(lang, `câu ${row.at + 1} (${Math.round((row.right / totals.length) * 100)}% đúng)`, `Q${row.at + 1} (${Math.round((row.right / totals.length) * 100)}% right)`)).join(", ")}
    </p>
  );
}
