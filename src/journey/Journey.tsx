import { useEffect, useState } from "react";
import { rules, task, topics } from "../chat/adaptiveTasks.ts";
import { plain, readNumber, same } from "../chat/exactNumber.ts";
import { A } from "../lib/route.tsx";
import { usePremium } from "../premium/license.ts";
import { projectIndex } from "../science/fieldwork/projectIndex.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { addAttempt, emptyBook, goals, plan, readBook, saveBook, storageKey, type Goal, type RecordBook } from "./record.ts";
import "./journey.css";

function questions(goal: Goal, draw: number, en: boolean) {
  return goal.skills.flatMap((skill, i) => [
    task(skill, 1, (draw + i) % 5, en), task(skill, 2, (draw + i + 1) % 5, en),
  ]);
}

function CheckIn({ goal, draw, finish, cancel }: {
  goal: Goal; draw: number; finish: (answers: boolean[]) => void; cancel: () => void;
}) {
  const en = useLang() === "en";
  const items = questions(goal, draw, en);
  const [answers, setAnswers] = useState<string[]>(items.map(() => ""));
  const [index, setIndex] = useState(0);
  const item = items[index]!;
  const last = index === items.length - 1;
  const bad = answers[index]!.trim() && !readNumber(answers[index]!);
  return <form className="tool-card" onSubmit={e => {
    e.preventDefault();
    if (bad) return;
    if (!last) { setIndex(index + 1); return; }
    finish(items.map((q, i) => {
      const a = readNumber(answers[i]!);
      return !!a && same(a, q.answer);
    }));
  }}>
    <div className="journey-row"><strong>{topics[goal.skills[Math.floor(index / 2)]!][en ? 1 : 0]}</strong>
      <span>{index + 1} / {items.length}</span></div>
    <progress value={index + 1} max={items.length} />
    <h2 aria-live="polite"><MathText text={item.question} /></h2>
    <label>{en ? "Your answer" : "Đáp án của bạn"}
      <input autoComplete="off" maxLength={64} value={answers[index]} onChange={e =>
        setAnswers(answers.map((s, i) => i === index ? e.target.value : s))} /></label>
    <small>{en ? "Use an exact number or fraction such as 2/3. An empty answer counts as missed." :
      "Nhập số hoặc phân số chính xác như 2/3. Câu bỏ trống tính là chưa đúng."}</small>
    {bad && <p role="alert">{en ? "Check the number or denominator." : "Kiểm tra định dạng số hoặc mẫu số."}</p>}
    <div className="journey-actions">
      <button type="button" disabled={!index} onClick={() => setIndex(index - 1)}>{en ? "Back" : "Câu trước"}</button>
      <button className="primary" disabled={!!bad}>{last ? (en ? "See results" : "Xem kết quả") : (en ? "Next" : "Câu tiếp")}</button>
      <button type="button" onClick={cancel}>{en ? "Cancel" : "Hủy lượt làm"}</button>
    </div>
  </form>;
}

const projectUrl = (id: string) => "/khoa-hoc/" + id + "?du-an=1";
function Portfolio({ book, update }: { book: RecordBook; update: (b: RecordBook) => void }) {
  const en = useLang() === "en";
  const [confirm, setConfirm] = useState(false);
  const date = (n: number) => new Date(n).toLocaleDateString(en ? "en-GB" : "vi-VN");
  const title = (id: string) => projectIndex.find(p => p.topic === id)!.title[en ? 1 : 0];
  const report = [
    en ? "Bàn Toán — Learning portfolio" : "Bàn Toán — Hồ sơ học tập",
    ...book.histories.flatMap((history, i) => history.map(a => [
      goals[i]!.title[en ? 1 : 0], date(a.at),
      ...plan(goals[i]!, [a]).map(row => topics[row.skill][en ? 1 : 0] + " " + row.last + "/2"),
    ].join(" · "))),
    ...book.portfolio.map(p => [title(p.id), date(p.at), ...p.answers.map((a, i) =>
      (i + 1) + ". " + a + (p.marks[i] ? " ✓" : " ✗")), p.note].join("\n")),
  ].join("\n\n");
  return <section className="tool-card">
    <h2>{en ? "My portfolio" : "Hồ sơ của tôi"} · {book.portfolio.length}</h2>
    {!book.portfolio.length && <p>{en ? "Save a conclusion from an applied project to see it here." :
      "Sau khi làm dự án, lưu kết luận để xem lại tại đây."}</p>}
    {book.portfolio.map(p => <details key={p.id}>
      <summary>{date(p.at)} · {p.marks.filter(Boolean).length}/{p.marks.length} · <MathText text={title(p.id)} /></summary>
      <p>{p.answers.map((a, i) => (i + 1) + ". " + a + (p.marks[i] ? " ✓" : " ✗")).join(" · ")}</p>
      <p style={{ whiteSpace: "pre-wrap" }}>{p.note}</p>
      <A href={projectUrl(p.id)}>{en ? "Revisit project" : "Làm lại dự án"}</A>
    </details>)}
    <div className="journey-actions">
      <a download="ban-toan.txt" href={"data:text/plain;charset=utf-8," + encodeURIComponent(report.replace(/[\uD800-\uDFFF]/gu, "�"))}>{en ? "Download portfolio" : "Tải hồ sơ"}</a>
      <A href="/danh-gia">{en ? "More assessments" : "Các bộ tự chấm"}</A>
      <A href="/bao-cao-ca-nhan">{en ? "Full practice report" : "Báo cáo luyện tập"}</A>
    </div>
    <small>{en ? "This browser keeps the baseline, 19 recent reassessments per goal and one report per project. Anyone using it can see these records." :
      "Trình duyệt này giữ điểm đầu vào, 19 lượt đánh giá lại gần nhất cho mỗi mục tiêu và một báo cáo mỗi dự án. Người dùng chung máy có thể xem."}</small>
    <div className="journey-actions">
      {confirm ? <>
        <button onClick={() => { update(emptyBook()); setConfirm(false); }}>{en ? "Delete scores and projects" : "Xóa điểm và báo cáo dự án"}</button>
        <button onClick={() => setConfirm(false)}>{en ? "Cancel" : "Hủy"}</button>
      </> : <button onClick={() => setConfirm(true)}>{en ? "Clear journey data" : "Xóa dữ liệu hành trình"}</button>}
    </div>
  </section>;
}

function Plans({ exam }: { exam: boolean }) {
  const en = useLang() === "en";
  const premium = usePremium();
  if (premium.kind === "checking") return null;
  if (premium.kind === "active") return <A href={exam && ["pro", "premium"].includes(premium.tier) ? "/lo-trinh" : "/on-loi-sai"}>
    {en ? "Use my plan benefits" : "Dùng quyền lợi gói hiện tại"} →</A>;
  return <aside className="tool-card">
    <h2>{en ? "Choose how to continue" : "Chọn cách học tiếp"}</h2>
    <p>{en ? "Assessment, projects and your portfolio stay free." : "Đánh giá, dự án và hồ sơ ở đây đều miễn phí."}</p>
    <p>{exam ? (en ? "Pro adds a study schedule leading up to your exam." : "Pro bổ sung lịch ôn theo ngày thi của bạn.") :
      (en ? "Plus adds scheduled mistake review and unlimited mock exams." : "Plus bổ sung lịch ôn lỗi sai và đề thi thử không giới hạn.")}</p>
    <div className="journey-actions"><A href="/luyen-thich-ung">{en ? "Keep practising free" : "Tiếp tục luyện miễn phí"}</A>
      <A href={"/nang-cap?goi=" + (exam ? "pro" : "plus")}>{en ? "Compare plans and prices" : "So sánh quyền lợi và giá"}</A></div>
  </aside>;
}

export default function Journey() {
  const lang = useLang();
  const en = lang === "en";
  const l = en ? 1 : 0;
  const t = (vi: string, eng: string) => en ? eng : vi;
  const [book, setBook] = useState(readBook);
  // Keep the question set independent of goal and history updates from other tabs.
  const [session, setSession] = useState<{ goal: number; draw: number }>();
  const [failed, setFailed] = useState(false);
  const title = t("Hành trình học tập", "My learning journey");
  useEffect(() => { document.title = title + " · Bàn Toán"; }, [title]);
  useEffect(() => {
    function refresh(e: StorageEvent) {
      if (e.key !== storageKey && e.key !== null) return;
      setBook(readBook());
      setFailed(false);
    }
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);
  function update(next: RecordBook) {
    setBook(next);
    setFailed(!saveBook(next));
  }
  const goal = goals[book.goal]!;
  const history = book.histories[book.goal]!;
  const latest = history.at(-1);
  const draw = latest ? (latest.draw + 1) % 5 : 0;
  const rows = plan(goal, history);
  const focus = rows[0]!;
  const project = projectIndex.find(p => p.topic === goal.project)!;
  const missedIndex = latest?.correct.findIndex((ok, index) => !ok && Math.floor(index / 2) === focus.index);
  const example = latest && missedIndex !== undefined && missedIndex >= 0 ?
    questions(goal, latest.draw, en)[missedIndex]?.question : undefined;
  const tutorDraft = t(
    `Mục tiêu của mình là ${goal.title[0]}. Mình mất điểm ở phần ${topics[focus.skill][0]} trong ${focus.misses}/${history.length} lượt đã lưu. Lần đầu ${focus.first}/2, lần gần nhất ${focus.last}/2. Hãy cho mình một bài tương tự, gợi ý từng bước và đợi mình trả lời.`,
    `My goal is ${goal.title[1]}. I missed points in ${topics[focus.skill][1]} on ${focus.misses} of ${history.length} attempts. First score ${focus.first}/2, latest ${focus.last}/2. Give me a similar problem, hint one step at a time and wait for my answer.`) +
    (example ? t(" Câu mình chưa làm đúng là ", " A question I missed was ") + example : "");
  return <PageFrame kicker={t("Bàn Toán · Hôm nay", "Bàn Toán · Today")} title={title}
    lead={t("Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học.", "Learn to think, analyse and solve problems with maths.")}>
    <div className="journey">
      {failed && <p role="alert">{t("Không ghi được vào trình duyệt. Thay đổi có thể mất khi rời trang.", "Browser storage failed. Changes may be lost when you leave.")}</p>}
      {session ? <CheckIn goal={goals[session.goal]!} draw={session.draw} cancel={() => setSession(undefined)} finish={correct => {
        // Append to the latest records, but show this tab's result without changing another tab's goal.
        const current = failed ? book : readBook();
        const next = addAttempt(current, { at: Date.now(), draw: session.draw, correct }, session.goal);
        setFailed(!saveBook(next));
        setBook({ ...next, goal: session.goal });
        setSession(undefined);
      }} /> : <>
        <section className="tool-card">
          <h2>{t("Bạn muốn tập trung vào đâu?", "What is your focus?")}</h2>
          <div className="journey-actions">{goals.map((g, i) =>
            <button key={i} aria-pressed={i === book.goal} onClick={() => update({ ...book, goal: i })}>{g.title[l]}</button>)}</div>
          {latest ? <p>{focus.last === 2 ? t("Bạn đã trả lời đúng cả 6 câu. Hãy thử dự án bên dưới.", "You got all six right. Try the project below.") :
            t(`Hôm nay hãy bắt đầu với ${topics[focus.skill][0]}. Bạn đã trả lời đúng ${focus.last}/2 câu.`,
              `Start with ${topics[focus.skill][1]} today. You answered ${focus.last}/2 correctly.`)}</p> :
          <p>{t("6 câu · 3 kỹ năng · khoảng 5 phút. Điểm giúp chọn phần nên ôn. Các câu hỏi lặp lại sau 5 bộ đề.",
            "6 questions · 3 skills · about 5 minutes. Scores guide review for the selected goal. Questions repeat after five sets.")}</p>}
          <div className="journey-actions">
            {latest && <button className="primary" onClick={() => document.getElementById(focus.last === 2 ? "apply-now" : "practice-now")?.scrollIntoView({block:"start"})}>
              {focus.last === 2 ? t("Đến dự án", "Go to project") : t("Luyện ngay", "Practise now")}</button>}
            <button className={latest ? "" : "primary"} onClick={() => setSession({ goal: book.goal, draw })}>
            {latest ? t("Đánh giá lại", "Reassess") : t("Đánh giá đầu vào", "Start assessment")} →</button>
            <A href="/hom-nay">{t("Bàn học hôm nay", "Today’s desk")}</A></div>
        </section>
        {latest && <>
          <section className="tool-card">
            <div className="journey-row"><h2>{t("Tiến bộ theo kỹ năng", "Skill progress")}</h2><strong>{latest.correct.filter(Boolean).length}/6</strong></div>
            <small>{t("Số câu đúng · đầu vào → gần nhất", "Correct answers · baseline → latest")}</small>
            {rows.map(row => <div className="journey-score" key={row.skill}>
              <span>{topics[row.skill][l]}</span><progress aria-label={topics[row.skill][l]} max={2} value={row.last} />
              <b>{row.first}/2 → {row.last}/2</b>
            </div>)}
            <details><summary>{t("Lịch sử đánh giá", "Assessment history")} · {history.length}</summary>
              {history.map((a,i) => <p key={i}>{new Date(a.at).toLocaleString(en ? "en-GB" : "vi-VN")} · {a.correct.filter(Boolean).length}/6</p>)}
            </details>
            <details><summary>{t("Xem đáp án và cách làm", "Review answers and methods")}</summary>
              {questions(goal, latest.draw, en).map((q, i) => <p key={i}>{latest.correct[i] ? "✓" : "✗"} {i+1}. <MathText text={q.question} /><br />
                <MathText text={q.reason} /> → {plain(q.answer)}</p>)}
            </details>
          </section>
          <section className="tool-card" id="practice-now">
            <h2>{focus.last === 2 ? t("Thử sức với dự án", "Try a project") : t("Lộ trình gợi ý", "Suggested path")}</h2>
            <p>{t("Ưu tiên điểm thấp nhất. Nếu bằng điểm, ôn phần thường mất điểm trước.", "Lowest scores come first. Ties favour skills missed more often.")}</p>
            {rows.map((row, i) => <details key={row.skill} open={!i && row.last < 2}>
              <summary>{i+1}. {topics[row.skill][l]} · {row.last < 2 ? t("Cần luyện", "Practise") : t("Củng cố", "Consolidate")}</summary>
              <p><MathText text={rules[row.skill][l]} /></p>
              <Practice key={latest.at} skill={row.skill} score={row.last} draw={latest.draw} />
            </details>)}
            <p>{t("Sau khi luyện, đánh giá lại để cập nhật thứ tự ôn.", "Reassess after practice to update your priorities.")}</p>
            <details><summary>{t("Nhờ gia sư AI dựa trên lịch sử", "Ask the AI tutor using history")}</summary>
              <p><MathText text={tutorDraft} /></p>
              <small>{t("Bạn có thể sửa bản nháp. Chỉ gửi khi bạn bấm gửi trong cửa sổ gia sư.", "Edit the draft before sending. Nothing is sent until you send it in the tutor.")}</small>
              <div className="journey-actions"><button onClick={() => window.dispatchEvent(new CustomEvent("journey:draft", { detail: tutorDraft }))}>
                {t("Mở bản nháp với gia sư", "Open tutor draft")}</button></div>
            </details>
          </section>
        </>}
        <section className="tool-card" id="apply-now">
          <h2>{t("Áp dụng vào thực tế", "Put it into practice")}</h2>
          <A href={projectUrl(project.topic)}><MathText text={project.title[l]} /> →</A>
          <p>{t("Phân tích bảng dữ liệu, kiểm tra hai câu số rồi lưu kết luận của bạn.", "Study the data table, check two answers and save your conclusion.")}</p>
        </section>
        <Portfolio book={book} update={update} />
        {(latest || book.portfolio.length > 0) && <Plans exam={goal.project === "vat-ly"} />}
      </>}
    </div>
  </PageFrame>;
}

function Practice({ skill, score, draw }: { skill: keyof typeof topics; score: number; draw: number }) {
  const en = useLang() === "en";
  const [round, setRound] = useState(0);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const q = task(skill, score === 2 ? 3 : score === 1 ? 2 : 1, 6 + (draw + round) % 6, en);
  const number = readNumber(answer);
  const correct = number && same(number, q.answer);
  return <form onSubmit={e => { e.preventDefault(); setChecked(true); }}>
    <MathText text={q.question} />
    <label>{en ? "Practice answer" : "Đáp án luyện tập"}<input required maxLength={64} value={answer} onChange={e => { setChecked(false); setAnswer(e.target.value); }} /></label>
    <div className="journey-actions">
      <button>{en ? "Check" : "Kiểm tra"}</button>
      <button type="button" onClick={() => { setRound(round + 1); setAnswer(""); setChecked(false); }}>{en ? "Another problem" : "Đổi bài"}</button>
    </div>
    {checked && <p role="status">{correct ? (en ? "Correct!" : "Đúng rồi!") : (en ? "Try again." : "Thử lại nhé.")} <MathText text={correct ? q.reason : q.hint} /></p>}
  </form>;
}
