import { useEffect, useMemo, useRef, useState } from "react";
import "../effective/effective.css";
import "../path/path.css";
import { PathAbout } from "../path/PathAbout.tsx";
import { loadSure, noteSure, saveSure, sureNote, type Sureness } from "../effective/confidence.ts";
import { dangsByTopic, FREE_DANGS } from "../effective/faded.ts";
import { SurePick } from "../effective/SurePick.tsx";
import { promptOf, stepsOf } from "../effective/text.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { readPlan, writePlan } from "../lib/todayPlan.ts";
import { track } from "../lib/usage.ts";
import { loadExamDay, saveExamDay } from "../plan/studyPlan.ts";
import { canUse } from "../premium/features.ts";
import { usePremium } from "../premium/license.ts";
import {
  answeredToday, buildPath, dayKey, dayStart, diagAnswered, DIAG_MINUTES_PER_QUESTION, DIAG_TOPICS, estimateTopics, examWeight, FREE_DAYS, lastStudiedBefore,
  loadPath, markDone, need, PATH_GRADES, PATH_MINUTES, pickDiagnostic, practiceSet, reasonFor, savePath, scopeTopics, SET_SIZE, taskDone, topicLevel,
  topicsStartedOn, weekSummary, type PathDay, type PathGrade, type PathState, type PathTask, type Reason, type TopicEstimate, type TopicLevel,
} from "../path/path.ts";
import { thptById } from "../thpt/bank.ts";
import { thptTopicName } from "../thpt/exam2025.ts";
import { loadReview, requeueCard, saveReview } from "../thpt/review.ts";
import { parseThptBag, THPT_KEY } from "../thpt/store.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

type Lang = "vi" | "en";
const clock = (): number => Date.now();
/** Lịch chi tiết từng ngày hiện tới ngày này; xa hơn thì tóm theo tuần. */
const DETAIL_DAYS = 14;

function readPicks(): Record<string, number> {
  try {
    return parseThptBag(localStorage.getItem(THPT_KEY)).picks;
  } catch {
    return {};
  }
}

/** Lần đầu mở: lấy lớp và ngày thi đã nhập ở Hôm nay hoặc ở lộ trình cũ, để người học không phải nhập lại. */
function startState(): PathState {
  const state = loadPath();
  const today = readPlan();
  const grade = state.grade ?? (today.grade ? (Number(today.grade) as PathGrade) : null);
  const exam = state.exam ?? today.exam ?? (loadExamDay() || null);
  return { ...state, grade, exam };
}

function topicName(id: string, lang: Lang): string {
  return thptTopicName(id)[lang === "en" ? "en" : "vi"];
}

function percent(p: number): string {
  return `${Math.round(p * 100)}%`;
}

function levelText(level: TopicLevel, lang: Lang): string {
  return {
    unmeasured: t(lang, "Chưa đo", "Not measured"),
    weak: t(lang, "Còn yếu", "Weak"),
    rising: t(lang, "Đang lên", "Getting there"),
    solid: t(lang, "Vững", "Solid"),
  }[level];
}

function reasonText(reason: Reason | undefined, estimate: TopicEstimate | undefined, lang: Lang): string {
  switch (reason) {
    case "lost":
      return t(lang, `mất ${String(estimate?.lost ?? 0).replace(".", ",")} điểm ở chủ đề này trong đề thi thử`, `you lost ${estimate?.lost ?? 0} points here in mock papers`);
    case "weak":
      return t(lang, "kết quả gần đây ở chủ đề này còn thấp", "your recent results in this topic are still low");
    case "unmeasured":
      return t(lang, "chưa có kết quả, bài hôm nay sẽ cho biết bạn ở đâu", "no results yet; today's set shows where you are");
    case "again":
      return t(lang, "quay lại sau vài ngày để nhớ lâu", "coming back after a few days so it sticks");
    case "keep":
      return t(lang, "đã khá, giữ cho khỏi quên", "already good; keeping it fresh");
    default:
      return "";
  }
}

function learnHref(topic: string, paid: boolean): string {
  const group = dangsByTopic().find((item) => item.topic === topic);
  const free = group?.dangs.find((dang) => FREE_DANGS.includes(dang.slug));
  const slug = (paid ? group?.dangs[0] : free ?? group?.dangs[0])?.slug;
  return slug ? `/bai-mau/${slug}` : "/bai-mau";
}

function taskTitle(task: PathTask, lang: Lang): string {
  const name = task.topic ? topicName(task.topic, lang) : "";
  switch (task.kind) {
    case "practice":
      return t(lang, `Tự làm ${SET_SIZE} câu: ${name}`, `Do ${SET_SIZE} questions: ${name}`);
    case "learn":
      return t(lang, `Xem bài mẫu rồi tự làm: ${name}`, `Worked example, then on your own: ${name}`);
    case "review":
      return t(lang, "Ôn lỗi sai đến hạn", "Mistake review due today");
    case "mock":
      return t(lang, "Làm một đề thi thử 90 phút", "Sit a 90-minute mock paper");
    case "cards":
      return t(lang, "Xem lại thẻ công thức, ngủ sớm", "Look over your formula cards, then sleep early");
  }
}

function dayLabel(day: PathDay, lang: Lang): string {
  const date = new Date(day.date).toLocaleDateString(lang === "en" ? "en-GB" : "vi-VN", { weekday: "short", day: "numeric", month: "numeric" });
  if (day.index === 0) return t(lang, `Hôm nay · ${date}`, `Today · ${date}`);
  if (day.index === 1) return t(lang, `Ngày mai · ${date}`, `Tomorrow · ${date}`);
  return date;
}

/** Tóm một ngày thành một dòng, cho phần lịch sắp tới. */
function dayLine(day: PathDay, lang: Lang): string {
  const parts = day.tasks.map((task) => {
    if (task.kind === "practice" || task.kind === "learn") return topicName(task.topic!, lang);
    if (task.kind === "mock") return t(lang, "đề thi thử", "mock paper");
    if (task.kind === "review") return t(lang, "ôn lỗi sai", "mistake review");
    return t(lang, "thẻ công thức", "formula cards");
  });
  const unique = parts.filter((part, at) => parts.indexOf(part) === at);
  const minutes = day.tasks.reduce((sum, task) => sum + task.minutes, 0);
  return `${unique.join(" · ")} (${t(lang, `${minutes} phút`, `${minutes} min`)})`;
}

/* ---------- kiểm tra đầu vào ---------- */

function Diagnostic({ state, onAnswer, onPause }: { state: PathState; onAnswer: (id: string, choice: number | null, sure: Sureness | null) => void; onPause: () => void }) {
  const lang = useLang();
  const [sure, setSure] = useState<Sureness | null>(null);
  const answered = diagAnswered(state);
  const ids = state.diag?.ids ?? [];
  const id = ids.find((item) => !answered.has(item));
  const question = id ? thptById.get(id) : undefined;
  const ref = useRef<HTMLElement>(null);
  // Trên điện thoại câu hỏi nằm dưới phần đầu trang: mỗi câu mới thì cuộn tới câu đó.
  useEffect(() => {
    ref.current?.scrollIntoView?.({ block: "start" });
  }, [id]);
  if (!question) return null;
  const at = ids.indexOf(question.id);
  const answer = (choice: number | null) => {
    onAnswer(question.id, choice, choice === null ? null : sure);
    setSure(null);
  };
  return (
    <section ref={ref} className="review-card path-diag" aria-labelledby="path-diag-q">
      <p className="lecture-note">
        {t(lang, `Kiểm tra đầu vào · câu ${at + 1}/${ids.length} · ${topicName(question.topic, lang)}`, `Placement check · question ${at + 1} of ${ids.length} · ${topicName(question.topic, lang)}`)}
      </p>
      <progress value={answered.size} max={ids.length} aria-label={t(lang, "Tiến độ kiểm tra", "Check progress")} />
      <h2 id="path-diag-q" className="review-prompt"><MathText text={promptOf(question, lang)} /></h2>
      <SurePick value={sure} onPick={setSure} disabled={false} />
      <div className="choices" role="group" aria-label={t(lang, "Lựa chọn", "Choices")}>
        {question.choices.map((choice, index) => (
          <button key={index} type="button" className="choice" onClick={() => answer(index)}>
            <span className="key">{String.fromCharCode(65 + index)}</span>
            <span className="choice-body"><MathText text={choice} /></span>
          </button>
        ))}
      </div>
      <p className="path-row-actions">
        <button type="button" className="text-btn" onClick={() => answer(null)}>{t(lang, "Chưa biết câu này", "I don't know this one")}</button>
        <button type="button" className="text-btn" onClick={onPause}>{t(lang, "Để sau, làm tiếp lúc khác", "Pause and finish later")}</button>
      </p>
      <p className="lecture-note">{t(lang, "Đáp án chưa hiện trong lúc kiểm tra. Chọn «Chưa biết» tốt hơn đoán: lộ trình dựa vào đây để biết bắt đầu từ đâu.", "Answers stay hidden during the check. Picking «I don't know» beats guessing: your path starts from these answers.")}</p>
    </section>
  );
}

/* ---------- bài luyện trong lộ trình ---------- */

function Practice({ topic, day, state, estimate, startP, onAnswer, onClose }: {
  topic: string; day: string; state: PathState; estimate: TopicEstimate | undefined; startP: number;
  onAnswer: (id: string, ok: boolean, sure: Sureness | null) => void; onClose: () => void;
}) {
  const lang = useLang();
  const [questions] = useState(() => practiceSet(topic, day, state, startP));
  const [picked, setPicked] = useState<number | null>(null);
  const [sure, setSure] = useState<Sureness | null>(null);
  const done = new Set(answeredToday(state, topic, day).map((row) => row.id));
  const [shown, setShown] = useState<string | null>(null);
  const current = questions.find((q) => q.id === shown) ?? questions.find((q) => !done.has(q.id));
  const rows = answeredToday(state, topic, day);
  const right = rows.filter((row) => row.ok).length;
  const ref = useRef<HTMLElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    (ref.current ?? doneRef.current)?.scrollIntoView?.({ block: "start" });
  }, [current?.id]);

  if (!current) {
    const after = estimate?.p ?? startP;
    return (
      <div ref={doneRef} className="pay-card is-on path-practice" role="status">
        <b>{t(lang, `Xong: đúng ${right}/${rows.length} câu ${topicName(topic, lang)}.`, `Done: ${right} of ${rows.length} right in ${topicName(topic, lang)}.`)}</b>
        <span>{t(lang, ` Mức nắm chủ đề: ${percent(startP)} → ${percent(after)}. Lộ trình đã lập lại theo kết quả này.`, ` Topic level: ${percent(startP)} → ${percent(after)}. Your path has been re-planned from this.`)}</span>{" "}
        <button type="button" className="text-btn" onClick={onClose}>{t(lang, "Đóng", "Close")}</button>
      </div>
    );
  }
  const at = questions.indexOf(current);
  const ok = picked === current.answer;
  const answer = (choice: number) => {
    if (picked !== null) return;
    setPicked(choice);
    setShown(current.id);
    onAnswer(current.id, choice === current.answer, sure);
  };
  const next = () => {
    setPicked(null);
    setSure(null);
    setShown(null);
  };
  return (
    <section ref={ref} className="review-card path-practice" aria-labelledby="path-q">
      <p className="lecture-note">{t(lang, `${topicName(topic, lang)} · câu ${at + 1}/${questions.length}`, `${topicName(topic, lang)} · question ${at + 1} of ${questions.length}`)}</p>
      <h2 id="path-q" className="review-prompt"><MathText text={promptOf(current, lang)} /></h2>
      <SurePick value={sure} onPick={setSure} disabled={picked !== null} />
      <div className="choices" role="group" aria-label={t(lang, "Lựa chọn", "Choices")}>
        {current.choices.map((choice, index) => {
          const mark = picked === null ? "" : index === current.answer ? " is-right" : index === picked ? " is-wrong" : "";
          return (
            <button key={index} type="button" className={`choice${mark}`} disabled={picked !== null} onClick={() => answer(index)}>
              <span className="key">{String.fromCharCode(65 + index)}</span>
              <span className="choice-body"><MathText text={choice} /></span>
            </button>
          );
        })}
      </div>
      {picked !== null ? (
        <div className={`review-verdict ${ok ? "is-right" : "is-wrong"}`} role="status">
          <p>
            <b>{ok ? t(lang, "Đúng.", "Right.") : t(lang, "Chưa đúng.", "Not yet.")}</b>
            {ok ? "" : t(lang, " Câu này đã vào Ôn lỗi sai, hẹn ngày mai.", " It is now in Mistake review, due tomorrow.")}
          </p>
          {sureNote(lang, sure, ok, false) ? <p className="sure-note">{sureNote(lang, sure, ok, false)}</p> : null}
          <ol className="steps">{stepsOf(current, lang).map((step) => <li key={step}><MathText text={step} /></li>)}</ol>
          <p><button type="button" className="pay-btn" onClick={next}>{at + 1 < questions.length ? t(lang, "Câu tiếp", "Next question") : t(lang, "Xem kết quả", "See the result")}</button></p>
        </div>
      ) : (
        <p><button type="button" className="text-btn" onClick={onClose}>{t(lang, "Để sau", "Later")}</button></p>
      )}
    </section>
  );
}

/* ---------- trang ---------- */

/**
 * /lo-trinh: lộ trình riêng của từng người học. Kiểm tra đầu vào, bản đồ mạnh yếu và việc hôm nay
 * là miễn phí, kèm lịch bảy ngày tới. Gói Pro và Premium xem trọn lịch từng ngày tới ngày thi.
 */
export function PathPage() {
  const lang = useLang();
  const premium = usePremium();
  const full = canUse(premium, "path");
  const paid = premium.kind === "active";
  const tier = premium.kind === "active" ? premium.tier : "free";
  const [state, setState] = useState<PathState>(startState);
  const [now] = useState(clock);
  const [open, setOpen] = useState<{ topic: string; startP: number } | null>(null);
  const [skipCheck, setSkipCheck] = useState(false);
  const [paused, setPaused] = useState(false);
  const [editSetup, setEditSetup] = useState(() => !state.grade || !state.exam);
  useEffect(() => {
    document.title = t(lang, "Lộ trình riêng của bạn · Bàn Toán", "Your study path · Bàn Toán");
  }, [lang]);

  const update = (next: PathState) => {
    setState(next);
    savePath(next);
  };
  const setup = (patch: Partial<Pick<PathState, "grade" | "exam" | "minutes">>) => {
    const next = { ...state, ...patch };
    update(next);
    // Giữ lớp và ngày thi khớp với trang Hôm nay.
    writePlan({ grade: next.grade ? (String(next.grade) as "10" | "11" | "12") : null, exam: next.exam });
    if (next.exam) saveExamDay(next.exam);
  };

  const key = dayKey(now);
  const grade = state.grade;
  const estimates = useMemo(() => {
    if (!grade) return new Map<string, TopicEstimate>();
    return estimateTopics({ rows: state.rows, picks: readPicks(), sure: loadSure(), lost: loadReview().lost }, scopeTopics(grade));
  }, [grade, state.rows]);
  // Lý do của bài đã bắt đầu hôm nay lấy theo mức nắm đầu ngày, để không đổi giữa lúc đang làm.
  const morning = useMemo(() => {
    if (!grade) return new Map<string, TopicEstimate>();
    const rows = state.rows.filter((row) => !(row.m === "p" && dayKey(row.t) === key));
    return estimateTopics({ rows, picks: readPicks(), sure: loadSure().filter((row) => dayKey(row.at) !== key), lost: loadReview().lost }, scopeTopics(grade));
  }, [grade, state.rows, key]);
  const startedToday = topicsStartedOn(state, key);
  const examAt = dayStart(state.exam);
  const days = useMemo(() => {
    if (!grade) return [];
    return buildPath({
      today: now,
      exam: examAt,
      grade,
      minutes: state.minutes,
      estimates,
      lastStudied: lastStudiedBefore(state, key),
      todayTopics: topicsStartedOn(state, key),
      paid,
    });
  }, [grade, now, examAt, state, estimates, key, paid]);

  const diagRunning = !!state.diag && state.diag.done === null && !paused;
  const diagEverDone = !!state.diag?.done;
  const startDiag = () => {
    if (!grade) return;
    const ids = pickDiagnostic(grade, String(clock()));
    update({ ...state, diag: { ids, started: clock(), done: null } });
    setPaused(false);
    track({ event: "feature", feature: "path", tier });
  };
  const diagAnswer = (id: string, choice: number | null, sure: Sureness | null) => {
    const question = thptById.get(id)!;
    const at = clock();
    const ok = choice === question.answer;
    const row = { id, topic: question.topic, ok, t: at, m: "d" as const, ...(sure ? { sure: sure === "sure" } : {}), ...(choice === null ? { skip: true } : {}) };
    let next: PathState = { ...state, rows: [...state.rows, row] };
    if (diagAnswered(next).size >= (next.diag?.ids.length ?? 0) && next.diag) next = { ...next, diag: { ...next.diag, done: at } };
    update(next);
  };
  const practiceAnswer = (id: string, ok: boolean, sure: Sureness | null) => {
    const question = thptById.get(id)!;
    const at = clock();
    if (sure) saveSure(noteSure(loadSure(), { id, sure: sure === "sure", right: ok, at }));
    if (!ok) saveReview(requeueCard(loadReview(), { id, kind: "mcq", topic: question.topic }, at));
    if (state.rows.every((row) => row.m !== "p")) track({ event: "feature", feature: "path", tier });
    update({ ...state, rows: [...state.rows, { id, topic: question.topic, ok, t: at, m: "p", ...(sure ? { sure: sure === "sure" } : {}) }] });
  };

  const today = days[0];
  const visible = full ? days : days.slice(0, FREE_DAYS);
  const soon = visible.slice(1, DETAIL_DAYS);
  const later = full ? weekSummary(days.slice(DETAIL_DAYS)) : [];
  const ranked = grade
    ? scopeTopics(grade).sort((a, b) => need(estimates.get(b), examWeight(b, grade)) - need(estimates.get(a), examWeight(a, grade)))
    : [];
  const measured = ranked.filter((topic) => estimates.get(topic)?.measured).length;
  const diagSize = grade ? DIAG_TOPICS[grade].length : 0;
  // Người chưa có kết quả nào thấy phần lợi ích mở sẵn ngay sau bước bắt đầu.
  const newcomer = state.rows.length === 0 && !state.diag && !skipCheck && !!grade;

  return (
    <PageFrame
      kicker={t(lang, "Lộ trình riêng", "Your own path")}
      title={t(lang, "Lộ trình học của riêng bạn", "A study path made for you")}
      lead={t(
        lang,
        "Mỗi người học một lộ trình khác nhau. Bàn Toán xem bạn đang vững và còn hổng ở đâu, rồi mỗi ngày chỉ ra việc đáng làm nhất cho tới ngày thi.",
        "Every learner gets a different path. Bàn Toán sees where you are solid and where the gaps are, then shows the most useful work for each day up to exam day.",
      )}
    >
      {grade && !editSetup ? (
        <p className="path-card path-summary">
          <span>
            {t(lang, `Lớp ${grade}`, `Grade ${grade}`)}
            {" · "}{state.exam ? t(lang, `thi ngày ${new Date(examAt ?? 0).toLocaleDateString("vi-VN")}`, `exam ${new Date(examAt ?? 0).toLocaleDateString("en-GB")}`) : t(lang, "chưa có ngày thi", "no exam day yet")}
            {" · "}{t(lang, `${state.minutes} phút/ngày`, `${state.minutes} min a day`)}
          </span>
          <button type="button" className="text-btn" onClick={() => setEditSetup(true)}>{t(lang, "Đổi", "Change")}</button>
        </p>
      ) : (
      <section className="path-card path-setup" aria-labelledby="path-setup">
        <h2 id="path-setup">{t(lang, "Bạn và kỳ thi", "You and your exam")}</h2>
        <div className="chips" role="group" aria-label={t(lang, "Lớp đang học", "Your grade")}>
          {PATH_GRADES.map((item) => (
            <button key={item} type="button" aria-pressed={grade === item} onClick={() => setup({ grade: item })}>
              {t(lang, `Lớp ${item}`, `Grade ${item}`)}
            </button>
          ))}
        </div>
        <label className="plan-day">
          <span>{t(lang, "Ngày thi", "Exam day")}</span>
          <input type="date" value={state.exam ?? ""} onChange={(event) => setup({ exam: event.target.value || null })} />
        </label>
        <div className="chips" role="group" aria-label={t(lang, "Thời gian mỗi ngày", "Time each day")}>
          {PATH_MINUTES.map((item) => (
            <button key={item} type="button" aria-pressed={state.minutes === item} onClick={() => setup({ minutes: item })}>
              {t(lang, `${item} phút/ngày`, `${item} min a day`)}
            </button>
          ))}
        </div>
        {!state.exam ? <p className="lecture-note">{t(lang, "Chưa có ngày thi: Bàn Toán lập trước bốn tuần. Nhập ngày thi để lịch chạy tới đúng ngày.", "No exam day yet: Bàn Toán plans four weeks ahead. Enter the date so the plan runs right up to it.")}</p> : null}
        {state.exam && days.length === 0 && grade ? <p role="status">{t(lang, "Ngày thi đã qua hoặc là hôm nay.", "The exam day has passed or is today.")}</p> : null}
        {grade ? <p><button type="button" className="text-btn" onClick={() => setEditSetup(false)}>{t(lang, "Xong", "Done")}</button></p> : null}
      </section>
      )}

      {!grade ? (
        <p className="lecture-note">{t(lang, "Chọn lớp để bắt đầu.", "Pick your grade to begin.")}</p>
      ) : diagRunning ? (
        <Diagnostic state={state} onAnswer={diagAnswer} onPause={() => setPaused(true)} />
      ) : (
        <>
          {!diagEverDone && !skipCheck ? (
            <section className="path-card path-start" aria-labelledby="path-start">
              <h2 id="path-start">{state.diag ? t(lang, "Làm tiếp bài kiểm tra đầu vào", "Finish your placement check") : t(lang, `Bắt đầu bằng ${diagSize} câu kiểm tra`, `Start with a ${diagSize}-question check`)}</h2>
              <p>{t(lang, `Mỗi chủ đề chính một câu, khoảng ${Math.round(diagSize * DIAG_MINUTES_PER_QUESTION)} phút. Không tính điểm, chỉ để biết bắt đầu từ đâu.`, `One question per main topic, about ${Math.round(diagSize * DIAG_MINUTES_PER_QUESTION)} minutes. It isn't marked; it only shows where to start.`)}</p>
              <p className="path-row-actions">
                <button type="button" className="pay-btn" onClick={state.diag ? () => setPaused(false) : startDiag}>{state.diag ? t(lang, "Làm tiếp", "Continue") : t(lang, "Bắt đầu kiểm tra", "Start the check")}</button>
                <button type="button" className="text-btn" onClick={() => setSkipCheck(true)}>{t(lang, "Bỏ qua, xem lộ trình ngay", "Skip, show the path now")}</button>
              </p>
            </section>
          ) : null}

          {newcomer ? <PathAbout lang={lang} tier={tier} open /> : null}

          {today ? (
            <section className="path-card path-today" aria-labelledby="path-today">
              <h2 id="path-today">{t(lang, "Hôm nay học gì", "What to do today")}</h2>
              <ul className="path-tasks">
                {today.tasks.map((task) => {
                  const done = taskDone(state, task, key);
                  const estimate = task.topic ? estimates.get(task.topic) : undefined;
                  return (
                    <li key={task.id} className={done ? "is-done" : ""}>
                      <div className="path-task-head">
                        <b>{done ? "✓ " : ""}{taskTitle(task, lang)}</b>
                        <span className="lecture-note">{t(lang, `${task.minutes} phút`, `${task.minutes} min`)}</span>
                      </div>
                      {task.reason ? (() => {
                        const started = !!task.topic && startedToday.includes(task.topic);
                        const reason = started ? reasonFor(morning.get(task.topic!)) : task.reason;
                        return <p className="lecture-note">{t(lang, "Vì ", "Because ")}{reasonText(reason, started ? morning.get(task.topic!) : estimate, lang)}.</p>;
                      })() : null}
                      {task.kind === "practice" && task.topic ? (
                        open?.topic === task.topic ? (
                          <Practice topic={task.topic} day={key} state={state} estimate={estimate} startP={open.startP} onAnswer={practiceAnswer} onClose={() => setOpen(null)} />
                        ) : done ? null : (
                          <button type="button" className="pay-btn" onClick={() => setOpen({ topic: task.topic!, startP: morning.get(task.topic!)?.p ?? estimate?.p ?? 0.5 })}>
                            {answeredToday(state, task.topic, key).length > 0 ? t(lang, "Làm tiếp", "Continue") : t(lang, "Làm ngay", "Start")}
                          </button>
                        )
                      ) : (
                        <p className="path-row-actions">
                          <A href={task.kind === "learn" ? learnHref(task.topic!, paid) : task.kind === "review" ? "/on-loi-sai" : task.kind === "mock" ? "/thi-thu" : "/the-cong-thuc"}>
                            {task.kind === "learn" ? t(lang, "Mở bài mẫu", "Open the worked example") : task.kind === "review" ? t(lang, "Mở Ôn lỗi sai", "Open Mistake review") : task.kind === "mock" ? t(lang, "Mở đề thi thử", "Open a mock paper") : t(lang, "Mở thẻ công thức", "Open formula cards")}
                          </A>
                          <label className="path-check">
                            <input type="checkbox" checked={done} onChange={(event) => update(markDone(state, key, task.id, event.target.checked))} />
                            {t(lang, "Đã làm", "Done")}
                          </label>
                        </p>
                      )}
                      {task.kind === "mock" && task.focus?.length ? (
                        <p className="lecture-note">{t(lang, "Gợi ý: chọn «Đề tập trung chủ đề yếu» nếu có, nhắm vào ", "Tip: pick the weak-topic focus paper if you have it, aimed at ")}{task.focus.map((id) => topicName(id, lang)).join(", ")}.</p>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}

          {soon.length > 0 ? (
            <section className="path-card path-soon" aria-labelledby="path-soon">
              <h2 id="path-soon">{t(lang, "Những ngày tới", "The days ahead")}</h2>
              <ol className="path-days">
                {soon.map((day) => (
                  <li key={day.key} className={`is-${day.kind}`}>
                    <b>{dayLabel(day, lang)}</b>
                    <span>{dayLine(day, lang)}</span>
                  </li>
                ))}
              </ol>
              {later.length > 0 ? (
                <details className="path-weeks">
                  <summary>{t(lang, `Các tuần sau, tới ngày thi (${later.length} tuần)`, `The weeks after, up to exam day (${later.length} weeks)`)}</summary>
                  <ol>
                    {later.map((week) => (
                      <li key={week.week}>
                        <b>{new Date(week.start).toLocaleDateString(lang === "en" ? "en-GB" : "vi-VN")}</b>{" · "}
                        {week.topics.map((id) => topicName(id, lang)).join(", ") || t(lang, "đề thi thử và ôn lỗi sai", "mock papers and mistake review")}
                        {week.mocks ? t(lang, ` · ${week.mocks} đề thi thử`, ` · ${week.mocks} mock paper${week.mocks > 1 ? "s" : ""}`) : ""}
                      </li>
                    ))}
                  </ol>
                </details>
              ) : null}
              <p className="lecture-note">{t(lang, "Lịch tự đổi theo kết quả: chủ đề làm tốt lùi lại, chủ đề còn sai quay lại sớm hơn. Bỏ một ngày thì lịch tự dồn lại, không có bài tồn.", "The plan changes with your results: topics you do well move back, topics you still miss come back sooner. Skip a day and the plan simply shifts; nothing piles up.")}</p>
            </section>
          ) : null}

          {days.length > visible.length ? (
            <p className="pay-card">
              <b>{t(lang, `Còn ${days.length - visible.length} ngày nữa trong lộ trình tới ngày thi.`, `${days.length - visible.length} more days are in your path to exam day.`)}</b>
              <span>{premium.kind === "checking"
                ? t(lang, " Đang kiểm mã gói…", " Checking your plan key…")
                : t(lang, " Gói Pro và Premium mở trọn lịch từng ngày, tự lập lại sau mỗi bài. Kiểm tra đầu vào và việc hôm nay luôn miễn phí.", " Pro and Premium open the whole day-by-day path, re-planned after every set. The placement check and today's tasks stay free.")}</span>{" "}
              {premium.kind === "checking" ? null : <A href="/nang-cap?goi=pro">{t(lang, "Xem gói Pro", "See Pro")}</A>}
            </p>
          ) : null}

          <section className="path-card path-map" aria-labelledby="path-map">
            <h2 id="path-map">{t(lang, "Bạn đang ở đâu", "Where you are")}</h2>
            <p className="lecture-note">
              {measured === 0
                ? t(lang, "Chưa có kết quả nào. Làm bài kiểm tra đầu vào hoặc bài đầu tiên hôm nay để thấy chỗ mạnh, chỗ yếu.", "No results yet. Take the placement check or today's first set to see your strong and weak spots.")
                : t(lang, `Đã đo ${measured}/${ranked.length} chủ đề, từ kiểm tra đầu vào, bài trong lộ trình, Luyện THPT và đề thi thử trên máy này. Chủ đề cần ôn nhất đứng đầu.`, `${measured} of ${ranked.length} topics measured, from the placement check, path sets, THPT practice and mock papers on this device. The topics that need work most come first.`)}
            </p>
            <ul className="path-levels">
              {ranked.map((topic) => {
                const estimate = estimates.get(topic);
                const level = topicLevel(estimate);
                return (
                  <li key={topic} className={`is-${level}`}>
                    <span className="path-level-name">{topicName(topic, lang)}</span>
                    <span className="path-bar" aria-hidden="true"><span style={{ width: level === "unmeasured" ? "0%" : percent(estimate!.p) }} /></span>
                    <span className="path-level-tag">{levelText(level, lang)}{level === "unmeasured" ? "" : ` · ${percent(estimate!.p)}`}</span>
                  </li>
                );
              })}
            </ul>
            <p className="lecture-note path-legend">
              {t(lang, "Vững: từ 75% · Đang lên: 50 đến 75% · Còn yếu: dưới 50%. Con số là khả năng bạn làm đúng một câu thường của chủ đề, tính từ các câu gần đây; câu mới nặng hơn câu cũ.", "Solid: 75% and up · Getting there: 50 to 75% · Weak: under 50%. The figure is your chance of getting an ordinary question in the topic right, from your recent answers; newer answers count more.")}
            </p>
            {diagEverDone ? (
              <p><button type="button" className="text-btn" onClick={startDiag}>{t(lang, "Làm lại bài kiểm tra đầu vào", "Retake the placement check")}</button></p>
            ) : null}
          </section>
        </>
      )}

      {!newcomer ? <PathAbout lang={lang} tier={tier} open={!grade} /> : null}

      <p className="lecture-note">
        {t(lang, "Lộ trình và kết quả chỉ lưu trên máy này, không cần tài khoản. Muốn mang sang máy khác, dùng Sao lưu ở ", "Your path and results stay on this device, no account needed. To move them to another device, use Backup on the ")}
        <A href="/chinh-sach">{t(lang, "trang Chính sách", "Policy page")}</A>.
      </p>
      <p><A href="/ban-do-kien-thuc">{t(lang, "Bản đồ kiến thức", "Knowledge map")}</A>{" · "}<A href="/thi-thu">{t(lang, "Đề thi thử", "Mock papers")}</A>{" · "}<A href="/on-loi-sai">{t(lang, "Ôn lỗi sai", "Mistake review")}</A></p>
    </PageFrame>
  );
}
