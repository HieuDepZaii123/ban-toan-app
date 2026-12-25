import { useEffect, useMemo, useState } from "react";
import { bankById, knownQuestion, shownOrder } from "../classroom/bank.ts";
import { decodeAssignment, encodeResult, MAX_NAME, type Assignment } from "../classroom/codec.ts";
import type { GradeQuestion } from "../grades/practiceBank.ts";
import { clearAttempt, loadAttempt, saveAttempt, type Attempt } from "../classroom/store.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./classroom.css";

const readHash = () => (typeof location === "undefined" ? "" : location.hash);
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

/**
 * Trang học sinh mở từ đường dẫn giáo viên gửi. Bài làm được giữ trên máy học sinh cho đến khi
 * nộp; khi nộp, trang tạo một mã kết quả để học sinh tự gửi lại cho giáo viên.
 */
export function AssignmentPage() {
  const lang = useLang();
  const [hash, setHash] = useState(readHash);
  useEffect(() => {
    const onHash = () => setHash(readHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const item = useMemo(() => decodeAssignment(hash, knownQuestion), [hash]);
  useEffect(() => {
    document.title = item ? `${item.title} · Bàn Toán` : t(lang, "Làm bài · Bàn Toán", "Assignment · Bàn Toán");
  }, [item, lang]);

  if (!item) {
    return (
      <PageFrame kicker={t(lang, "Lớp học", "Classroom")} title={t(lang, "Không mở được bài", "This assignment won't open")}>
        <p>{t(lang, "Đường dẫn có thể bị cắt mất một đoạn khi chép. Bạn hãy nhờ thầy cô gửi lại đường dẫn đầy đủ.", "The link may have been cut short when it was copied. Ask your teacher to send the full link again.")}</p>
        <p><A className="practice-link" href="/luyen">{t(lang, "Trong lúc chờ, làm đề luyện trộn", "Meanwhile, try a mixed drill")}</A></p>
      </PageFrame>
    );
  }
  return <Run key={item.id} item={item} />;
}

function Run({ item }: { item: Assignment }) {
  const lang = useLang();
  const questions = item.ids.map((id) => bankById.get(id)).filter((question): question is GradeQuestion => !!question);
  const [attempt, setAttempt] = useState<Attempt | null>(() => loadAttempt(item.id));
  const [name, setName] = useState(attempt?.name ?? "");
  const [now, setNow] = useState(() => Date.now());
  const [note, setNote] = useState("");
  const done = !!attempt?.code;
  useEffect(() => {
    if (!attempt || done) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [attempt, done]);

  const store = (next: Attempt) => {
    setAttempt(next);
    saveAttempt(item.id, next);
  };

  const head = (
    <>
      <p className="lecture-note">
        {t(lang, `Lớp ${item.grade} · ${questions.length} câu`, `Grade ${item.grade} · ${questions.length} questions`)}
        {item.due ? t(lang, ` · hạn nộp ${item.due.split("-").reverse().join("/")}`, ` · due ${item.due}`) : ""}
      </p>
    </>
  );

  if (!attempt) {
    const start = () => {
      const clean = name.trim();
      if (!clean) return;
      store({ name: clean.slice(0, MAX_NAME), picks: {}, startedAt: Date.now() });
    };
    return (
      <PageFrame kicker={t(lang, "Bài thầy cô giao", "Set by your teacher")} title={item.title}>
        {head}
        <form className="class-start tool-card" onSubmit={(event) => { event.preventDefault(); start(); }}>
          <label>
            <span>{t(lang, "Tên của bạn, như thầy cô dặn (tên gọi hoặc số thứ tự)", "Your name as your teacher asked (first name or class number)")}</span>
            <input value={name} maxLength={MAX_NAME} autoComplete="off" onChange={(event) => setName(event.target.value)} />
          </label>
          <button type="submit" className="primary" disabled={!name.trim()}>{t(lang, "Bắt đầu làm bài", "Start")}</button>
          <p className="lecture-note">
            {t(lang, "Bài làm chỉ lưu trên máy này. Bàn Toán không gửi tên hay bài làm của bạn đi đâu. Khi nộp, bạn nhận một mã để tự gửi cho thầy cô.", "Your work stays on this device. Bàn Toán sends your name and answers nowhere. When you submit you get a code to send to your teacher yourself.")}
          </p>
        </form>
      </PageFrame>
    );
  }

  const answered = Object.keys(attempt.picks).length;
  const seconds = attempt.seconds ?? Math.max(0, Math.round((now - attempt.startedAt) / 1000));

  const submit = () => {
    const missing = questions.length - answered;
    if (missing > 0 && !window.confirm(t(lang, `Còn ${missing} câu chưa làm. Vẫn nộp bài?`, `${missing} questions are blank. Submit anyway?`))) return;
    const finished = Date.now();
    const used = Math.max(0, Math.round((finished - attempt.startedAt) / 1000));
    const code = encodeResult({ assignment: item.id, name: attempt.name, picks: item.ids.map((_, at) => attempt.picks[at] ?? -1), seconds: used, at: finished });
    store({ ...attempt, code, seconds: used });
  };

  const copy = async () => {
    if (!attempt.code) return;
    try {
      await navigator.clipboard.writeText(attempt.code);
      setNote(t(lang, "Đã chép mã. Dán vào tin nhắn gửi thầy cô.", "Code copied. Paste it into a message to your teacher."));
    } catch {
      setNote(t(lang, "Trình duyệt không cho chép. Bạn hãy chọn mã bên dưới rồi chép tay.", "The browser blocked copying. Select the code below and copy it yourself."));
    }
  };

  const restart = () => {
    if (!window.confirm(t(lang, "Làm lại từ đầu? Mã cũ vẫn dùng được nếu bạn đã gửi.", "Start over? An old code you already sent still works."))) return;
    clearAttempt(item.id);
    setAttempt(null);
  };

  const right = questions.reduce((sum, question, at) => sum + (attempt.picks[at] === question.answer ? 1 : 0), 0);

  return (
    <PageFrame kicker={t(lang, "Bài thầy cô giao", "Set by your teacher")} title={item.title}>
      {head}
      <div className="thpt-exambar" role="status">
        <b>{attempt.name}</b>
        <span>{t(lang, `Đã làm ${answered}/${questions.length}`, `Answered ${answered}/${questions.length}`)}</span>
        <span>{t(lang, `Thời gian ${clock(seconds)}`, `Time ${clock(seconds)}`)}</span>
      </div>

      {done ? (
        <section className="class-done tool-card" aria-labelledby="class-done">
          <h2 id="class-done">{t(lang, "Đã nộp. Gửi mã này cho thầy cô", "Submitted. Send this code to your teacher")}</h2>
          {item.reveal ? <p>{t(lang, `Bạn đúng ${right}/${questions.length} câu.`, `You got ${right}/${questions.length} right.`)}</p> : null}
          <textarea className="class-code" readOnly rows={3} value={attempt.code} aria-label={t(lang, "Mã kết quả", "Result code")} onFocus={(event) => event.currentTarget.select()} />
          <p className="class-actions">
            <button type="button" className="primary" onClick={copy}>{t(lang, "Chép mã kết quả", "Copy the result code")}</button>
            <button type="button" onClick={restart}>{t(lang, "Làm lại từ đầu", "Start over")}</button>
          </p>
          {note ? <p role="status" className="class-note">{note}</p> : null}
        </section>
      ) : null}

      <ol className="class-questions">
        {questions.map((question, at) => {
          const picked = attempt.picks[at];
          const reveal = done && item.reveal;
          const text = lang === "en" && question.en ? question.en : question;
          return (
            <li key={question.id} className="tool-card">
              <h3><span className="class-num">{t(lang, `Câu ${at + 1}.`, `Q${at + 1}.`)}</span> <MathText text={text.prompt} /></h3>
              <div className="choices" role="group" aria-label={t(lang, `Các lựa chọn câu ${at + 1}`, `Choices for question ${at + 1}`)}>
                {shownOrder(question.id).map((index, shownAt) => {
                  const choice = question.choices[index] ?? "";
                  const state = !reveal ? "" : index === question.answer ? " is-right" : picked === index ? " is-wrong" : "";
                  return (
                    <button
                      key={choice}
                      type="button"
                      className={`choice${state}`}
                      aria-pressed={picked === index}
                      disabled={done}
                      onClick={() => store({ ...attempt, picks: { ...attempt.picks, [at]: index } })}
                    >
                      <span className="key">{String.fromCharCode(65 + shownAt)}</span>
                      <span className="choice-body"><MathText text={choice} /></span>
                    </button>
                  );
                })}
              </div>
              {reveal ? (
                <div className="solution">
                  <ol className="method-steps">{text.steps.map((step) => <li key={step}><MathText text={step} /></li>)}</ol>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      {!done ? (
        <p className="class-actions">
          <button type="button" className="primary" onClick={submit}>{t(lang, "Nộp bài và lấy mã", "Submit and get the code")}</button>
        </p>
      ) : null}
    </PageFrame>
  );
}
