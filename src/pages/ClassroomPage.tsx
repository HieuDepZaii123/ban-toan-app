import { useEffect, useMemo, useState } from "react";
import { track } from "../lib/usage.ts";
import { usePremium } from "../premium/license.ts";
import { assignmentLink, bankById, questionsFor } from "../classroom/bank.ts";
import { decodeResult, findResultCodes, newAssignmentId, MAX_ITEMS, MAX_TITLE, type Assignment, type Result } from "../classroom/codec.ts";
import {
  addAssignment,
  addResults,
  loadClassBook,
  perQuestion,
  removeAssignment,
  removeResult,
  resultsCsv,
  rightCount,
  saveClassBook,
  gradebookCsv,
  type ClassBook,
} from "../classroom/store.ts";
import { downloadBytes } from "../docs/download.ts";
import { gradeDangs } from "../grades/dangTable.ts";
import { freshSeed, shuffleIds } from "../lib/prng.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { NewsletterSignup } from "../ui/NewsletterSignup.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./classroom.css";

const GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const SIZES = [5, 10, 15, 20, 30];

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
const score10 = (right: number, total: number) => (Math.round((right / total) * 100) / 10).toLocaleString("vi-VN");

/**
 * Khu Lớp học, không cần tài khoản. Giáo viên soạn bài và gửi đường dẫn; học sinh làm bài rồi gửi
 * lại mã kết quả; giáo viên dán mã vào đây để xem bảng điểm. Mọi thứ nằm trên máy của giáo viên.
 */
export function ClassroomPage() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Giao bài · Bàn Toán", "Assignments · Bàn Toán");
  }, [lang]);
  const [book, setBook] = useState<ClassBook>(loadClassBook);
  const [open, setOpen] = useState<string | null>(() => loadClassBook().assignments[0]?.id ?? null);
  const update = (next: ClassBook) => {
    setBook(next);
    saveClassBook(next);
  };

  return (
    <PageFrame
      kicker={t(lang, "Lớp học", "Classroom")}
      title={t(lang, "Giao bài cho lớp", "Assign work to your class")}
      lead={t(
        lang,
        "Soạn một bài, gửi đường dẫn cho học sinh qua Zalo hay email. Học sinh làm xong gửi lại một mã ngắn, bạn dán mã vào đây để xem bảng điểm. Không ai cần tài khoản.",
        "Build a set, send the link to students by chat or email. When they finish they send back a short code, and you paste it here to see the marks. Nobody needs an account.",
      )}
    >
      <aside className="class-privacy" aria-label={t(lang, "Dữ liệu của lớp", "Class data")}>
        <p>
          {t(
            lang,
            "Bàn Toán không lưu bài giao, tên học sinh hay điểm trên máy chủ. Sổ giao bài chỉ nằm trên máy này, nên xóa dữ liệu trình duyệt là mất. Nên dùng tên gọi hoặc số thứ tự thay cho họ tên đầy đủ, và tải bảng điểm về nếu cần giữ lâu.",
            "Bàn Toán keeps no assignments, student names or marks on its servers. Your class book lives only on this device, so clearing browser data removes it. Use first names or class numbers rather than full names, and download the marks if you need to keep them.",
          )}
        </p>
      </aside>

      <NewAssignment onCreate={(item) => { track({ event: "feature", feature: "classroom" }); update(addAssignment(book, item)); setOpen(item.id); }} />

      <section className="class-list" aria-labelledby="class-list">
        <h2 id="class-list">{t(lang, "Bài đã giao", "Your assignments")}</h2>
        <Gradebook book={book} />
        {book.assignments.length === 0 ? (
          <p>{t(lang, "Chưa có bài nào. Bài bạn soạn ở trên sẽ hiện ở đây.", "No assignments yet. The ones you build above appear here.")}</p>
        ) : (
          book.assignments.map((item) => (
            <AssignmentCard
              key={item.id}
              item={item}
              results={book.results[item.id] ?? []}
              open={open === item.id}
              onToggle={() => setOpen(open === item.id ? null : item.id)}
              onAdd={(results) => {
                const next = addResults(book, item.id, results);
                update(next.book);
                return next;
              }}
              onRemoveResult={(name) => update(removeResult(book, item.id, name))}
              onRemove={() => {
                if (window.confirm(t(lang, `Xóa bài "${item.title}" và mọi kết quả đã nhận trên máy này?`, `Delete "${item.title}" and every result received on this device?`))) update(removeAssignment(book, item.id));
              }}
            />
          ))
        )}
      </section>

      <p className="lecture-note">
        {t(lang, "Cần phiếu in thay cho bài làm trên máy? ", "Need a printed worksheet instead? ")}
        <A href="/soan-tai-lieu">{t(lang, "Mở Soạn tài liệu", "Open Documents")}</A>
        {t(lang, ". Muốn tự viết câu hỏi, thêm ảnh hay mô phỏng rồi giao cho lớp? ", ". Want to write your own questions, add images or simulations and assign them? ")}
        <A href="/soan-tai-lieu?tab=bai-giang">{t(lang, "Soạn bài giảng và phiếu", "Build a lesson or worksheet")}</A>
      </p>

      <NewsletterSignup source="lop-hoc" />
    </PageFrame>
  );
}

function NewAssignment({ onCreate }: { onCreate: (item: Assignment) => void }) {
  const lang = useLang();
  const [grade, setGrade] = useState(10);
  const [dangs, setDangs] = useState<string[]>([]);
  const [size, setSize] = useState(10);
  const [title, setTitle] = useState("");
  const [due, setDue] = useState("");
  const [reveal, setReveal] = useState(true);
  const [seed, setSeed] = useState(freshSeed);
  const pool = useMemo(() => questionsFor(grade, dangs), [grade, dangs]);
  const picked = useMemo(() => shuffleIds(pool.map((item) => item.id), seed).slice(0, Math.min(size, MAX_ITEMS)), [pool, seed, size]);
  const options = gradeDangs(grade);

  const toggleDang = (id: string) => setDangs(dangs.includes(id) ? dangs.filter((item) => item !== id) : [...dangs, id]);
  const create = () => {
    if (picked.length === 0) return;
    const name = title.trim() || t(lang, `Bài lớp ${grade}`, `Grade ${grade} set`);
    onCreate({ id: newAssignmentId(), title: name.slice(0, MAX_TITLE), grade, ids: picked, due, reveal });
    setTitle("");
    setSeed(freshSeed());
  };

  return (
    <section className="class-new tool-card" aria-labelledby="class-new">
      <h2 id="class-new">{t(lang, "Soạn bài mới", "Build a new set")}</h2>
      <div className="class-form">
        <label>
          <span>{t(lang, "Tên bài", "Title")}</span>
          <input value={title} maxLength={MAX_TITLE} placeholder={t(lang, "Ví dụ: Ôn hàm số bậc hai", "For example: Quadratics review")} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <label>
          <span>{t(lang, "Lớp", "Grade")}</span>
          <select value={grade} onChange={(event) => { setGrade(Number(event.target.value)); setDangs([]); }}>
            {GRADES.map((item) => <option key={item} value={item}>{t(lang, `Lớp ${item}`, `Grade ${item}`)}</option>)}
          </select>
        </label>
        <label>
          <span>{t(lang, "Số câu", "Questions")}</span>
          <select value={size} onChange={(event) => setSize(Number(event.target.value))}>
            {SIZES.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label>
          <span>{t(lang, "Hạn nộp (không bắt buộc)", "Due date (optional)")}</span>
          <input type="date" value={due} onChange={(event) => setDue(event.target.value)} />
        </label>
      </div>
      <fieldset className="class-dangs">
        <legend>{t(lang, "Dạng bài (bỏ trống là trộn mọi dạng)", "Question types (leave empty to mix all)")}</legend>
        <div className="chips">
          {options.map((item) => (
            <button key={item.id} type="button" aria-pressed={dangs.includes(item.id)} onClick={() => toggleDang(item.id)}>
              {lang === "en" ? item.en : item.vi}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="class-check">
        <input type="checkbox" checked={reveal} onChange={(event) => setReveal(event.target.checked)} />
        <span>{t(lang, "Cho học sinh xem lời giải sau khi nộp", "Show worked solutions after students submit")}</span>
      </label>

      <h3>{t(lang, `Xem trước ${picked.length} câu`, `Preview of ${picked.length} questions`)}</h3>
      {picked.length < size ? (
        <p className="lecture-note">{t(lang, `Các dạng đã chọn chỉ có ${pool.length} câu.`, `The chosen types only have ${pool.length} questions.`)}</p>
      ) : null}
      <ol className="class-preview">
        {picked.map((id) => {
          const question = bankById.get(id);
          return question ? <li key={id}><MathText text={question.prompt} /></li> : null;
        })}
      </ol>
      <p className="class-actions">
        <button type="button" onClick={() => setSeed(freshSeed())}>{t(lang, "Đổi bộ câu khác", "Draw other questions")}</button>
        <button type="button" className="primary" disabled={picked.length === 0} onClick={create}>{t(lang, "Tạo bài và lấy đường dẫn", "Create and get the link")}</button>
      </p>
    </section>
  );
}

const ERRORS = {
  format: ["không đúng dạng mã kết quả", "is not a result code"],
  checksum: ["bị chép thiếu hoặc gõ nhầm", "was cut off or mistyped"],
  "other-assignment": ["là kết quả của bài khác", "belongs to another assignment"],
  length: ["không khớp số câu của bài này", "does not match this assignment's length"],
} as const;

function AssignmentCard({ item, results, open, onToggle, onAdd, onRemoveResult, onRemove }: {
  item: Assignment;
  results: Result[];
  open: boolean;
  onToggle: () => void;
  onAdd: (results: Result[]) => { added: number; replaced: number };
  onRemoveResult: (name: string) => void;
  onRemove: () => void;
}) {
  const lang = useLang();
  const [paste, setPaste] = useState("");
  const [note, setNote] = useState("");
  const link = assignmentLink(item, typeof location === "undefined" ? "" : location.origin);
  const answers = item.ids.map((id) => bankById.get(id)?.answer ?? -1);
  const stats = perQuestion(results, answers);
  const hardest = [...stats].filter((row) => row.total > 0).sort((a, b) => a.right / a.total - b.right / b.total).slice(0, 3);
  const average = results.length ? results.reduce((sum, result) => sum + rightCount(result, answers), 0) / results.length : 0;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setNote(t(lang, "Đã chép đường dẫn. Dán vào nhóm lớp để gửi cho học sinh.", "Link copied. Paste it into your class group."));
    } catch {
      setNote(t(lang, "Trình duyệt không cho chép. Bạn hãy chọn đường dẫn bên dưới rồi chép tay.", "The browser blocked copying. Select the link below and copy it yourself."));
    }
  };

  const receive = () => {
    const codes = findResultCodes(paste);
    if (codes.length === 0) {
      setNote(t(lang, "Không tìm thấy mã kết quả nào. Mã bắt đầu bằng BT-.", "No result codes found. Codes start with BT-."));
      return;
    }
    const good: Result[] = [];
    const bad: string[] = [];
    codes.forEach((code, at) => {
      const result = decodeResult(code, item);
      if (typeof result === "string") bad.push(t(lang, `Mã thứ ${at + 1} ${ERRORS[result][0]}.`, `Code ${at + 1} ${ERRORS[result][1]}.`));
      else good.push(result);
    });
    const { added, replaced } = onAdd(good);
    const parts = [
      added ? t(lang, `Đã thêm ${added} bài nộp.`, `Added ${added} submissions.`) : "",
      replaced ? t(lang, `Cập nhật ${replaced} bài nộp lại.`, `Updated ${replaced} resubmissions.`) : "",
      good.length && !added && !replaced ? t(lang, "Các mã này đã có trong bảng.", "These codes are already in the table.") : "",
      ...bad,
    ].filter(Boolean);
    setNote(parts.join(" "));
    if (bad.length === 0) setPaste("");
  };

  const download = () => {
    const bytes = new TextEncoder().encode(resultsCsv(item, results, answers));
    downloadBytes(bytes, `bang-diem-${item.id}.csv`, "text/csv;charset=utf-8");
  };

  return (
    <article className="class-card tool-card">
      <header className="class-card-head">
        <h3>{item.title}</h3>
        <p className="lecture-note">
          {t(lang, `Lớp ${item.grade} · ${item.ids.length} câu · mã bài ${item.id}`, `Grade ${item.grade} · ${item.ids.length} questions · code ${item.id}`)}
          {item.due ? t(lang, ` · hạn ${item.due.split("-").reverse().join("/")}`, ` · due ${item.due}`) : ""}
          {t(lang, ` · ${results.length} bài nộp`, ` · ${results.length} submitted`)}
        </p>
        <button type="button" aria-expanded={open} onClick={onToggle}>{open ? t(lang, "Thu gọn", "Collapse") : t(lang, "Mở", "Open")}</button>
      </header>
      {open ? (
        <>
          <p className="class-actions">
            <button type="button" className="primary" onClick={copy}>{t(lang, "Chép đường dẫn gửi học sinh", "Copy the student link")}</button>
            <a href={link} target="_blank" rel="noopener">{t(lang, "Làm thử như học sinh", "Try it as a student")}</a>
          </p>
          <input className="class-link" readOnly value={link} aria-label={t(lang, "Đường dẫn bài", "Assignment link")} onFocus={(event) => event.currentTarget.select()} />

          <label className="class-paste">
            <span>{t(lang, "Dán mã kết quả học sinh gửi (dán nhiều mã một lần cũng được)", "Paste the result codes students send (several at once is fine)")}</span>
            <textarea rows={3} value={paste} onChange={(event) => setPaste(event.target.value)} />
          </label>
          <p className="class-actions">
            <button type="button" onClick={receive} disabled={!paste.trim()}>{t(lang, "Thêm vào bảng điểm", "Add to the marks")}</button>
          </p>
          {note ? <p role="status" className="class-note">{note}</p> : null}

          {results.length ? (
            <>
              <p>{t(lang, `Trung bình lớp: ${score10(average, item.ids.length)}/10.`, `Class average: ${score10(average, item.ids.length)}/10.`)}</p>
              <div className="class-table-wrap">
                <table className="class-table">
                  <caption>{t(lang, "Bảng điểm", "Marks")}</caption>
                  <thead>
                    <tr>
                      <th scope="col">{t(lang, "Tên", "Name")}</th>
                      <th scope="col">{t(lang, "Đúng", "Right")}</th>
                      <th scope="col">{t(lang, "Điểm", "Mark")}</th>
                      <th scope="col">{t(lang, "Thời gian", "Time")}</th>
                      <th scope="col"><span className="sr-only">{t(lang, "Xóa", "Remove")}</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((result) => {
                      const right = rightCount(result, answers);
                      return (
                        <tr key={result.name}>
                          <th scope="row">{result.name}</th>
                          <td>{right}/{item.ids.length}</td>
                          <td>{score10(right, item.ids.length)}</td>
                          <td>{minutes(result.seconds)}</td>
                          <td><button type="button" className="thpt-link" onClick={() => onRemoveResult(result.name)} aria-label={t(lang, `Xóa bài nộp của ${result.name}`, `Remove ${result.name}'s submission`)}>×</button></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <h4>{t(lang, "Câu nhiều bạn sai nhất", "Most-missed questions")}</h4>
              <ol className="class-hard">
                {hardest.map((row) => {
                  const question = bankById.get(item.ids[row.index] ?? "");
                  return question ? (
                    <li key={row.index}>
                      <b>{t(lang, `Câu ${row.index + 1}: ${row.right}/${row.total} bạn đúng.`, `Question ${row.index + 1}: ${row.right}/${row.total} right.`)}</b>{" "}
                      <MathText text={question.prompt} />
                    </li>
                  ) : null;
                })}
              </ol>
              <p className="class-actions">
                <button type="button" onClick={download}>{t(lang, "Tải bảng điểm (CSV)", "Download marks (CSV)")}</button>
              </p>
            </>
          ) : null}

          <p className="lecture-note">
            {t(
              lang,
              "Mã kết quả có phần kiểm để bắt lỗi chép nhầm, nhưng không chống được gian lận vì không có máy chủ giữ đáp án. Hãy dùng cho bài luyện, chưa nên dùng thay bài kiểm tra tính điểm.",
              "Result codes carry a check that catches copying mistakes, but they cannot stop cheating because no server holds the answers. Use them for practice, not yet for graded tests.",
            )}
          </p>
          <p className="class-actions">
            <button type="button" className="danger" onClick={onRemove}>{t(lang, "Xóa bài này khỏi máy", "Delete this set from this device")}</button>
          </p>
        </>
      ) : null}
    </article>
  );
}

/** Teacher: tải sổ điểm cả lớp qua mọi bài, mở bằng Excel. Các gói khác thấy lời mời. */
function Gradebook({ book }: { book: ClassBook }) {
  const lang = useLang();
  const premium = usePremium();
  const hasResults = book.assignments.some((item) => (book.results[item.id] ?? []).length > 0);
  if (!hasResults) return null;
  if (premium.kind === "active" && premium.tier === "teacher") {
    return (
      <p>
        <button
          type="button"
          className="text-btn"
          onClick={() => {
            const csv = gradebookCsv(book, (item) => item.ids.map((id) => bankById.get(id)?.answer ?? -1));
            downloadBytes(new TextEncoder().encode(csv), "so-diem-ca-lop.csv", "text/csv;charset=utf-8");
          }}
        >
          {t(lang, "Tải sổ điểm cả lớp (Excel)", "Download the class gradebook (Excel)")}
        </button>
      </p>
    );
  }
  return (
    <p className="lecture-note">
      {t(lang, "Sổ điểm gộp mọi bài của cả lớp trong một tệp Excel có trong gói Teacher. ", "A gradebook of every assignment in one Excel file is part of the Teacher plan. ")}
      <A href="/nang-cap">{t(lang, "Xem các gói", "See the plans")}</A>
    </p>
  );
}
