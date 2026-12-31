import { useEffect, useMemo, useRef, useState } from "react";
import { prefersCalmMotion } from "../lib/displayPrefs.ts";
import { isRecord } from "../lib/isRecord.ts";
import { decimalComma } from "../lib/format.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { usePremium } from "../premium/license.ts";
import { useParentMode } from "../parent/parentMode.ts";
import { EXAM_KEY } from "../parent/report.ts";
import { thptById } from "../thpt/bank.ts";
import {
  buildPaper,
  cleanFocus,
  emptyAnswers,
  FOCUS_TOPICS,
  EXAM_MINUTES_2025,
  scorePaper,
  shortRight,
  shortValue,
  thptTopicName,
  type Answers,
  type Paper,
  type PaperScore,
} from "../thpt/exam2025.ts";
import { addPaper, loadReview, saveReview, schedule, weakTopics } from "../thpt/review.ts";
import { ExamPrint } from "./ExamPrint.tsx";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { track } from "../lib/usage.ts";
import "../effective/effective.css";
import { markAnswers, pacing, readMarks, PART_BUDGET, type Marks } from "../effective/pacing.ts";
import { canUse } from "../premium/features.ts";

const KEY = EXAM_KEY;
const HISTORY = 30;
const LIMIT_MS = EXAM_MINUTES_2025 * 60_000;

/** `focus` lists the weak topics a focus paper aims at; an ordinary paper has none. */
type Sitting = { seed: number; startedAt: number; answers: Answers; focus?: string[]; marks?: Marks };
type Finished = Sitting & { finishedAt: number };
type HistoryRow = { at: number; total: number; mcq: number; tf: number; short: number };
type Saved = { active: Sitting | null; last: Finished | null; history: HistoryRow[] };
/** One question of the paper in reading order, so the arrow keys can walk the whole paper. */
type Slot = { kind: "mcq"; id: string } | { kind: "tf"; qi: number } | { kind: "short"; id: string };


function readAnswers(value: unknown): Answers {
  const out = emptyAnswers();
  if (!isRecord(value)) return out;
  if (isRecord(value.mcq)) for (const [k, v] of Object.entries(value.mcq)) if (typeof v === "number" && v >= 0 && v <= 3) out.mcq[k] = v;
  if (isRecord(value.tf)) for (const [k, v] of Object.entries(value.tf)) if (typeof v === "boolean") out.tf[k] = v;
  if (isRecord(value.short)) for (const [k, v] of Object.entries(value.short)) if (typeof v === "string") out.short[k] = v.slice(0, 8);
  return out;
}

function readSitting(value: unknown): Sitting | null {
  if (!isRecord(value) || typeof value.seed !== "number" || typeof value.startedAt !== "number") return null;
  const focus = cleanFocus(value.focus);
  const marks = readMarks(value.marks);
  return { seed: value.seed >>> 0, startedAt: value.startedAt, answers: readAnswers(value.answers), ...(focus.length ? { focus } : {}), ...(Object.keys(marks).length ? { marks } : {}) };
}

function load(): Saved {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(KEY) || "null");
    if (!isRecord(raw)) return { active: null, last: null, history: [] };
    const last = readSitting(raw.last);
    const finishedAt = isRecord(raw.last) && typeof raw.last.finishedAt === "number" ? raw.last.finishedAt : null;
    const history = Array.isArray(raw.history)
      ? raw.history.filter((row): row is HistoryRow => isRecord(row) && typeof row.at === "number" && typeof row.total === "number" && typeof row.mcq === "number" && typeof row.tf === "number" && typeof row.short === "number")
      : [];
    return { active: readSitting(raw.active), last: last && finishedAt ? { ...last, finishedAt } : null, history: history.slice(0, HISTORY) };
  } catch {
    return { active: null, last: null, history: [] };
  }
}

function save(next: Saved): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: the paper still works for this visit */
  }
}

function clock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return `${h > 0 ? `${h}:` : ""}${String(m).padStart(h > 0 ? 2 : 1, "0")}:${String(s).padStart(2, "0")}`;
}


export function ExamPage() {
  const lang = useLang();
  const premium = usePremium();
  const [saved, setSaved] = useState<Saved>(load);
  const update = (next: Saved) => {
    setSaved(next);
    save(next);
  };
  useEffect(() => {
    document.title = t(lang, "Đề thi thử THPT 2025 · Bàn Toán", "2025 THPT mock exam · Bàn Toán");
  }, [lang]);

  // Seed of the paper laid out for printing, Plus only; null when the page shows the online paper.
  const [printSeed, setPrintSeed] = useState<number | null>(null);
  const [printSet, setPrintSet] = useState<number[]>([]);
  const freeLeft = saved.history.length === 0 && saved.last === null;
  const canStart = premium.kind === "active" || freeLeft;

  // Weak topics come from every scored paper (the review plan keeps the running totals).
  const [weak] = useState(() => weakTopics(loadReview(), FOCUS_TOPICS));

  function start(focus: string[] = []) {
    track({ event: "feature", feature: "exam", tier: premium.kind === "active" ? premium.tier : "free" });
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    update({ ...saved, active: { seed: buf[0] ?? Date.now(), startedAt: Date.now(), answers: emptyAnswers(), ...(focus.length ? { focus } : {}) } });
    window.scrollTo(0, 0);
  }

  function finish(sitting: Sitting) {
    const paper = buildPaper(sitting.seed, sitting.focus);
    const score = scorePaper(paper, sitting.answers, thptTopicName);
    const finishedAt = Math.min(Date.now(), sitting.startedAt + LIMIT_MS);
    // Missed questions go into the review plan (kept for everyone; reviewing them is Plus).
    saveReview(addPaper(loadReview(), paper, sitting.answers, score.losses, Date.now()));
    update({
      active: null,
      last: { ...sitting, finishedAt },
      history: [{ at: finishedAt, total: score.total, mcq: score.mcq, tf: score.tf, short: score.short }, ...saved.history].slice(0, HISTORY),
    });
    window.scrollTo(0, 0);
  }

  function printNew() {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    setPrintSet([]);
    setPrintSeed(buf[0] ?? Date.now());
    track({ event: "feature", feature: "exam-print", tier: premium.kind === "active" ? premium.tier : "free" });
    window.scrollTo(0, 0);
  }

  /** Teacher: bốn mã đề khác nhau trong một lần in, cho cả lớp. */
  function printClassSet() {
    const buf = new Uint32Array(4);
    crypto.getRandomValues(buf);
    const seeds = [...new Set(Array.from(buf))];
    setPrintSet(seeds);
    setPrintSeed(seeds[0] ?? Date.now());
    track({ event: "feature", feature: "exam-print", tier: "teacher" });
    window.scrollTo(0, 0);
  }

  if (printSeed !== null && premium.kind === "active" && !saved.active) {
    return <ExamPrint seed={printSeed} seeds={premium.tier === "teacher" ? printSet : []} onAnother={printSet.length > 1 ? printClassSet : printNew} onClose={() => { setPrintSeed(null); setPrintSet([]); }} />;
  }

  if (saved.active) {
    return <SittingView sitting={saved.active} onChange={(answers) => saved.active && update({ ...saved, active: { ...saved.active, answers, marks: markAnswers(saved.active.marks ?? {}, answers, Date.now() - saved.active.startedAt) } })} onFinish={finish} onStart={() => start()} />;
  }

  return (
    <PageFrame
      kicker={t(lang, "Plus · Luyện THPT", "Plus · THPT practice")}
      title={t(lang, "Đề thi thử THPT 2025", "2025 THPT mock exam")}
      lead={t(
        lang,
        "Cấu trúc như đề thật: 12 câu trắc nghiệm, 4 câu Đúng/Sai, 6 câu trả lời ngắn, 90 phút, chấm theo thang 10 điểm của Bộ. Mỗi lần bắt đầu là một đề mới.",
        "Built like the real paper: 12 multiple choice, 4 true/false, 6 short answer, 90 minutes, scored out of 10 on the Ministry's scale. Every start draws a new paper.",
      )}
    >
      <p className="lecture-note exam-source">
        {t(
          lang,
          "Căn cứ: cấu trúc định dạng đề thi tốt nghiệp THPT áp dụng từ kỳ thi năm 2025 (Quyết định 764/QĐ-BGDĐT ngày 8/3/2024 của Bộ Giáo dục và Đào tạo). Đây là đề luyện do Bàn Toán soạn và rút ngẫu nhiên từ ngân hàng câu của Bàn Toán, không phải đề của Bộ; điểm ở đây chỉ để tự ước lượng.",
          "Basis: the THPT graduation exam format in force since the 2025 exam (Decision 764/QĐ-BGDĐT of 8 March 2024, Ministry of Education and Training). These are practice papers written by Bàn Toán and drawn at random from its own question bank, not Ministry papers; the score is only an estimate for yourself.",
        )}
      </p>
      {saved.last ? <Result finished={saved.last} /> : null}
      <section className="exam-intro" aria-labelledby="exam-how">
        <h2 id="exam-how">{t(lang, "Cách chấm", "Scoring")}</h2>
        <ul>
          <li>{t(lang, "Phần I: 12 câu × 0,25 điểm = 3 điểm.", "Part I: 12 questions × 0.25 = 3 points.")}</li>
          <li>{t(lang, "Phần II: 4 câu, mỗi câu 4 ý. Đúng 1 ý được 0,1; 2 ý 0,25; 3 ý 0,5; cả 4 ý 1 điểm. Tối đa 4 điểm.", "Part II: 4 questions of 4 statements. 1 right earns 0.1, 2 earn 0.25, 3 earn 0.5, all 4 earn 1 point. 4 points in all.")}</li>
          <li>{t(lang, "Phần III: 6 câu × 0,5 điểm = 3 điểm. Ghi một số, dấu phẩy thập phân, tối đa 4 chữ số. Trên phiếu thi thật, mỗi đáp án tô tối đa 4 ký tự, tính cả dấu trừ và dấu phẩy.", "Part III: 6 questions × 0.5 = 3 points. Write one number, at most 4 digits. On the real answer sheet each answer takes at most 4 characters, counting the minus sign and the decimal comma.")}</li>
        </ul>
        {canStart ? (
          <p>
            <button type="button" className="pay-btn" onClick={() => start()}>
              {saved.last ? t(lang, "Làm đề mới", "Start a new paper") : t(lang, "Bắt đầu làm bài (90 phút)", "Start the paper (90 minutes)")}
            </button>
            {premium.kind !== "active" ? <small className="exam-free"> {t(lang, "Đề đầu tiên miễn phí.", "Your first paper is free.")}</small> : null}
          </p>
        ) : null}
        {canStart ? null : (
          <p className="pay-card">
            <b>{t(lang, "Bạn đã dùng đề miễn phí.", "You have used your free paper.")}</b>
            <span>{premium.kind === "checking" ? t(lang, " Đang kiểm mã gói…", " Checking your plan key…") : t(lang, " Plus mở thêm đề, không giới hạn. Bảng điểm đề đã làm vẫn xem được.", " Plus opens further papers, without a cap. The score table of a paper you sat stays visible.")}</span>
            {" "}
            <A href="/nang-cap">{t(lang, "Xem Plus", "See Plus")}</A>
          </p>
        )}
        {weak.length > 0 ? <FocusStart weak={weak.map((item) => item.topic)} premium={premium.kind === "active"} checking={premium.kind === "checking"} onStart={start} /> : null}
      </section>
      {saved.history.length > 0 ? (
        <section className="exam-history" aria-labelledby="exam-hist">
          <h2 id="exam-hist">{t(lang, "Các lần làm", "Past papers")}</h2>
          <table>
            <thead>
              <tr>
                <th>{t(lang, "Ngày", "Date")}</th>
                <th>{t(lang, "Điểm", "Score")}</th>
                <th>I</th>
                <th>II</th>
                <th>III</th>
              </tr>
            </thead>
            <tbody>
              {saved.history.map((row) => (
                <tr key={row.at}>
                  <td>{new Date(row.at).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB")}</td>
                  <td><b>{decimalComma(row.total, lang)}</b></td>
                  <td>{decimalComma(row.mcq, lang)}</td>
                  <td>{decimalComma(row.tf, lang)}</td>
                  <td>{decimalComma(row.short, lang)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ) : null}
      {premium.kind === "active" && saved.history.length >= 2 ? <ScoreTrend history={saved.history} /> : null}
      <section className="exam-print-offer" aria-labelledby="exam-print-title">
        <h2 id="exam-print-title">{t(lang, "In đề ra giấy", "Print a paper")}</h2>
        <p>{t(lang, "Một đề mới cùng cấu trúc, trình bày để làm bằng bút như ngày thi, kèm đáp án và lời giải in ở trang riêng. In thẳng hoặc lưu PDF.", "A new paper in the same format, laid out for pen and paper like exam day, with the answer key and solutions on separate pages. Print it or save a PDF.")}</p>
        {premium.kind === "active" ? (
          <p>
            <button type="button" className="text-btn" onClick={printNew}>{t(lang, "Tạo đề để in", "Make a paper to print")}</button>
            {premium.tier === "teacher" ? <>{" "}<button type="button" className="text-btn" onClick={printClassSet}>{t(lang, "In 4 mã đề cho cả lớp", "Print 4 paper versions for a class")}</button></> : null}
          </p>
        ) : (
          <p className="exam-free">
            {premium.kind === "checking" ? t(lang, "Đang kiểm mã gói…", "Checking your plan key…") : t(lang, "In đề là Plus.", "Printing papers is Plus.")}{" "}
            <A href="/nang-cap">{t(lang, "Xem Plus", "See Plus")}</A>
          </p>
        )}
      </section>
    </PageFrame>
  );
}

function ScoreTrend({ history }: { history: HistoryRow[] }) {
  const lang = useLang();
  const rows = [...history].sort((a, b) => a.at - b.at).slice(-10);
  const first = rows[0]!;
  const last = rows[rows.length - 1]!;
  const left = 44;
  const right = 536;
  const top = 18;
  const bottom = 164;
  const points = rows.map((row, index) => ({
    row,
    x: left + (index / (rows.length - 1)) * (right - left),
    y: top + ((10 - row.total) / 10) * (bottom - top),
  }));
  const line = points.map((point) => `${point.x},${point.y}`).join(" ");
  const delta = last.total - first.total;
  const deltaText = delta > 0
    ? t(lang, `Tăng ${decimalComma(delta, lang)} điểm`, `Up ${decimalComma(delta, lang)} points`)
    : delta < 0
      ? t(lang, `Giảm ${decimalComma(Math.abs(delta), lang)} điểm`, `Down ${decimalComma(Math.abs(delta), lang)} points`)
      : t(lang, "Không đổi", "No change");

  return (
    <section className="exam-trend" aria-labelledby="exam-trend-title">
      <div className="exam-trend-heading">
        <h2 id="exam-trend-title">{t(lang, "Tiến bộ qua các lần thi", "Score progress")}</h2>
        <p>{t(lang, `Điểm tổng · ${rows.length} đề gần nhất`, `Total score · last ${rows.length} papers`)} — <b>{deltaText}</b></p>
      </div>
      <svg
        viewBox="0 0 560 194"
        role="img"
        aria-label={t(
          lang,
          `Biểu đồ điểm tổng qua ${rows.length} đề, từ ${decimalComma(first.total, lang)} đến ${decimalComma(last.total, lang)} trên 10.`,
          `Total scores across ${rows.length} papers, from ${decimalComma(first.total, lang)} to ${decimalComma(last.total, lang)} out of 10.`,
        )}
      >
        {[0, 2, 4, 6, 8, 10].map((score) => {
          const y = top + ((10 - score) / 10) * (bottom - top);
          return (
            <g key={score}>
              <line x1={left} y1={y} x2={right} y2={y} className="exam-trend-grid" />
              <text x={left - 10} y={y + 4} textAnchor="end" className="exam-trend-label">{score}</text>
            </g>
          );
        })}
        <polyline points={line} className="exam-trend-line" />
        {points.map(({ row, x, y }, index) => (
          <g key={row.at} data-score-point={row.total}>
            <circle cx={x} cy={y} r="5" className="exam-trend-point" />
            {index === 0 || index === points.length - 1 || index % 2 === 0 ? (
              <text x={x} y={bottom + 20} textAnchor="middle" className="exam-trend-label exam-trend-date">
                {new Date(row.at).toLocaleDateString(lang === "vi" ? "vi-VN" : "en-GB", { day: "numeric", month: "short" })}
              </text>
            ) : null}
          </g>
        ))}
      </svg>
    </section>
  );
}

function topicList(ids: readonly string[], lang: "vi" | "en"): string {
  return ids.map((id) => thptTopicName(id)[lang]).join(", ");
}

/** Plus: a paper in the real format whose questions lean on the topics that cost the learner most points. */
function FocusStart({ weak, premium, checking, onStart }: { weak: string[]; premium: boolean; checking: boolean; onStart: (focus: string[]) => void }) {
  const lang = useLang();
  return (
    <div className="exam-focus">
      <h3>{t(lang, "Đề tập trung chủ đề yếu", "Weak-topic focus paper")}</h3>
      <p>
        {t(lang,
          `Vẫn đủ ba phần, 90 phút và cách chấm như đề thật, nhưng nhiều câu hơn ở các chủ đề bạn mất điểm nhiều nhất: ${topicList(weak, "vi")}.`,
          `The same three parts, 90 minutes and scoring as the real paper, with more questions from the topics that cost you the most points: ${topicList(weak, "en")}.`)}
      </p>
      {premium ? (
        <p>
          <button type="button" className="pay-btn" onClick={() => onStart(weak)}>{t(lang, "Làm đề tập trung", "Start a focus paper")}</button>
        </p>
      ) : (
        <p className="exam-free">
          {checking ? t(lang, "Đang kiểm mã gói…", "Checking your plan key…") : t(lang, "Đề tập trung là Plus.", "Focus papers are Plus.")}{" "}
          <A href="/nang-cap">{t(lang, "Xem Plus", "See Plus")}</A>
        </p>
      )}
    </div>
  );
}

function SittingView({ sitting, onChange, onFinish, onStart }: { sitting: Sitting; onChange: (answers: Answers) => void; onFinish: (sitting: Sitting) => void; onStart: () => void }) {
  const lang = useLang();
  const paper = useMemo(() => buildPaper(sitting.seed, sitting.focus), [sitting.seed, sitting.focus]);
  const [now, setNow] = useState(() => Date.now());
  const left = sitting.startedAt + LIMIT_MS - now;
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (left <= 0) onFinish(sitting);
  }, [left, onFinish, sitting]);

  const { answers } = sitting;
  const done = Object.keys(answers.mcq).length + paper.tf.reduce((n, _, qi) => n + [0, 1, 2, 3].filter((si) => `${qi}:${si}` in answers.tf).length, 0) + paper.short.filter((id) => (answers.short[id] ?? "").trim() !== "").length;
  const total = paper.mcq.length + paper.tf.length * 4 + paper.short.length;

  const slots = useMemo<Slot[]>(
    () => [
      ...paper.mcq.map((id) => ({ kind: "mcq" as const, id })),
      ...paper.tf.map((_, qi) => ({ kind: "tf" as const, qi })),
      ...paper.short.map((id) => ({ kind: "short" as const, id })),
    ],
    [paper],
  );
  const [cursor, setCursor] = useState(0);
  const cards = useRef(new Map<number, HTMLElement>());
  const walked = useRef(false);

  useEffect(() => {
    if (!walked.current) return;
    cards.current.get(cursor)?.scrollIntoView?.({ block: "center", behavior: prefersCalmMotion() ? "instant" : "smooth" });
  }, [cursor]);

  useEffect(() => {
    const walk = (step: number) => {
      walked.current = true;
      setCursor((at) => Math.min(slots.length - 1, Math.max(0, at + step)));
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target instanceof HTMLElement ? event.target : null;
      const tag = target?.tagName ?? "";
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target?.isContentEditable === true;
      if (event.key === "Enter") {
        // Enter walks to the next question; on a button or a link it keeps its usual meaning.
        if (typing) {
          event.preventDefault();
          (target as HTMLInputElement).blur();
        } else if (tag === "BUTTON" || tag === "A") {
          return;
        } else {
          event.preventDefault();
        }
        walk(1);
        return;
      }
      if (typing) return;
      if (event.key === "ArrowDown" || event.key === "ArrowRight" || event.key === "PageDown") {
        event.preventDefault();
        walk(1);
        return;
      }
      if (event.key === "ArrowUp" || event.key === "ArrowLeft" || event.key === "PageUp") {
        event.preventDefault();
        walk(-1);
        return;
      }
      if (event.key === "r" || event.key === "R") {
        event.preventDefault();
        onStart();
        return;
      }
      if (event.key === "s" || event.key === "S") {
        event.preventDefault();
        onFinish(sitting);
        return;
      }
      const slot = slots[cursor];
      if (!slot) return;
      const key = event.key.toLowerCase();
      if (slot.kind === "mcq") {
        const at = "1234".includes(key) ? Number(key) - 1 : "abcd".indexOf(key);
        const question = thptById.get(slot.id);
        if (at < 0 || !question || at >= question.choices.length) return;
        event.preventDefault();
        onChange({ ...answers, mcq: { ...answers.mcq, [slot.id]: at } });
        return;
      }
      if (slot.kind === "tf" && (key === "t" || key === "f")) {
        // T/F fill the statements of the current question in order, one press each.
        const si = [0, 1, 2, 3].find((at) => !(`${slot.qi}:${at}` in answers.tf));
        if (si === undefined) return;
        event.preventDefault();
        onChange({ ...answers, tf: { ...answers.tf, [`${slot.qi}:${si}`]: key === "t" } });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [answers, cursor, onChange, onFinish, onStart, slots, sitting]);

  function cardRef(index: number) {
    return (node: HTMLElement | null) => {
      if (node) cards.current.set(index, node);
      else cards.current.delete(index);
    };
  }

  function submit() {
    if (done < total && !window.confirm(t(lang, `Còn ${total - done} ý chưa làm. Nộp bài?`, `${total - done} items are unanswered. Submit anyway?`))) return;
    onFinish(sitting);
  }

  return (
    <PageFrame kicker={t(lang, "Đề thi thử THPT 2025", "2025 THPT mock exam")} title={t(lang, "Đang làm bài", "Paper in progress")}>
      <div className="exam-bar" role="timer" aria-live="off">
        <span>{t(lang, "Còn", "Left")} <b>{clock(left)}</b></span>
        <span>{t(lang, `Đã làm ${done}/${total}`, `Answered ${done}/${total}`)}</span>
        <button type="button" className="pay-btn" onClick={submit}>{t(lang, "Nộp bài", "Submit")}</button>
      </div>
      <p className="exam-keys">
        {t(
          lang,
          "Phím tắt: A–D hoặc 1–4 chọn đáp án · T/F cho Đúng/Sai · ↑ ↓ chuyển câu · Enter sang câu tiếp · R đề mới · S nộp bài.",
          "Keys: A–D or 1–4 to answer · T/F for true/false · ↑ ↓ move between questions · Enter for the next question · R new paper · S submit.",
        )}
      </p>

      <section className="exam-part" aria-labelledby="part1">
        <h2 id="part1">{t(lang, "Phần I. Trắc nghiệm nhiều lựa chọn", "Part I. Multiple choice")}</h2>
        {paper.mcq.map((id, index) => {
          const question = thptById.get(id);
          if (!question) return null;
          return (
            <article key={id} ref={cardRef(index)} className={`exam-q${cursor === index ? " is-current" : ""}`} aria-current={cursor === index ? "true" : undefined} onFocusCapture={() => setCursor(index)}>
              <h3><span className="exam-no">{t(lang, `Câu ${index + 1}.`, `Q${index + 1}.`)}</span> <MathText text={question.prompt} /></h3>
              <div className="choices" role="group" aria-label={t(lang, `Câu ${index + 1}`, `Question ${index + 1}`)}>
                {question.choices.map((choice, at) => (
                  <button key={at} type="button" className="choice" aria-pressed={answers.mcq[id] === at} onClick={() => onChange({ ...answers, mcq: { ...answers.mcq, [id]: at } })}>
                    <span className="key">{String.fromCharCode(65 + at)}</span>
                    <span className="choice-body"><MathText text={choice} /></span>
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </section>

      <section className="exam-part" aria-labelledby="part2">
        <h2 id="part2">{t(lang, "Phần II. Đúng/Sai", "Part II. True/false")}</h2>
        {paper.tf.map((question, qi) => {
          const at = paper.mcq.length + qi;
          return (
            <article key={question.id} ref={cardRef(at)} className={`exam-q${cursor === at ? " is-current" : ""}`} aria-current={cursor === at ? "true" : undefined} onFocusCapture={() => setCursor(at)}>
              <h3><span className="exam-no">{t(lang, `Câu ${qi + 1}.`, `Q${qi + 1}.`)}</span> <MathText text={lang === "en" ? question.contextEn : question.contextVi} /></h3>
              <ol className="exam-tf" type="a">
                {question.statements.map((statement, si) => {
                  const key = `${qi}:${si}`;
                  return (
                    <li key={si}>
                      <span className="exam-tf-text"><MathText text={lang === "en" ? statement.en : statement.vi} /></span>
                      <span className="exam-tf-pick" role="group" aria-label={t(lang, `Ý ${"abcd"[si]}`, `Statement ${"abcd"[si]}`)}>
                        <button type="button" className="text-btn" aria-pressed={answers.tf[key] === true} onClick={() => onChange({ ...answers, tf: { ...answers.tf, [key]: true } })}>{t(lang, "Đúng", "True")}</button>
                        <button type="button" className="text-btn" aria-pressed={answers.tf[key] === false} onClick={() => onChange({ ...answers, tf: { ...answers.tf, [key]: false } })}>{t(lang, "Sai", "False")}</button>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </article>
          );
        })}
      </section>

      <section className="exam-part" aria-labelledby="part3">
        <h2 id="part3">{t(lang, "Phần III. Trả lời ngắn", "Part III. Short answer")}</h2>
        {paper.short.map((id, index) => {
          const question = thptById.get(id);
          if (!question) return null;
          const at = paper.mcq.length + paper.tf.length + index;
          return (
            <article key={id} ref={cardRef(at)} className={`exam-q${cursor === at ? " is-current" : ""}`} aria-current={cursor === at ? "true" : undefined} onFocusCapture={() => setCursor(at)}>
              <h3><span className="exam-no">{t(lang, `Câu ${index + 1}.`, `Q${index + 1}.`)}</span> <MathText text={question.prompt} /></h3>
              <label className="exam-short">
                <span>{t(lang, "Đáp số", "Answer")}</span>
                <input
                  inputMode="decimal"
                  maxLength={7}
                  value={answers.short[id] ?? ""}
                  onChange={(event) => onChange({ ...answers, short: { ...answers.short, [id]: event.target.value } })}
                  aria-label={t(lang, `Đáp số câu ${index + 1}`, `Answer to question ${index + 1}`)}
                />
              </label>
            </article>
          );
        })}
      </section>
      <p><button type="button" className="pay-btn" onClick={submit}>{t(lang, "Nộp bài", "Submit")}</button></p>
    </PageFrame>
  );
}

/** Pointer from the result to the mistake review plan, with how many questions wait there today. */
function ReviewLink() {
  const lang = useLang();
  const [today] = useState(() => Date.now());
  const plan = useMemo(() => schedule(loadReview(), today), [today]);
  if (plan.total === 0) return null;
  return (
    <p className="exam-2025">
      <A href="/on-loi-sai">{t(lang, "Kế hoạch ôn lỗi sai", "Mistake review plan")}</A>
      <span>{t(lang, `${plan.total} câu sai đang chờ, ${plan.today} câu ôn được hôm nay.`, `${plan.total} missed questions waiting, ${plan.today} ready today.`)}</span>
    </p>
  );
}

function Result({ finished }: { finished: Finished }) {
  const lang = useLang();
  const premium = usePremium();
  const paper: Paper = useMemo(() => buildPaper(finished.seed, finished.focus), [finished.seed, finished.focus]);
  const score: PaperScore = useMemo(() => scorePaper(paper, finished.answers, thptTopicName), [paper, finished.answers]);
  const { answers } = finished;
  const parent = useParentMode();
  const locked = <p className="exam-locked">{t(lang, "Chế độ phụ huynh: lời giải chỉ mở ở câu con đã làm.", "Parent mode: solutions open only for questions you attempted.")}</p>;
  const minutes = Math.round((finished.finishedAt - finished.startedAt) / 60000);
  return (
    <section className="exam-result" aria-labelledby="exam-score">
      <h2 id="exam-score">{t(lang, `Điểm lần gần nhất: ${decimalComma(score.total, lang)}/10`, `Last score: ${decimalComma(score.total, lang)}/10`)}</h2>
      {finished.focus?.length ? <p className="exam-focus-tag">{t(lang, "Đề tập trung: ", "Focus paper: ")}{topicList(finished.focus, lang)}</p> : null}
      <p>
        {t(lang,
          `Phần I ${decimalComma(score.mcq, lang)}/3 (${score.mcqRight}/12 câu) · Phần II ${decimalComma(score.tf, lang)}/4 (${score.tfStatementsRight}/16 ý) · Phần III ${decimalComma(score.short, lang)}/3 (${score.shortRight}/6 câu) · ${minutes} phút`,
          `Part I ${score.mcq}/3 (${score.mcqRight}/12) · Part II ${score.tf}/4 (${score.tfStatementsRight}/16 statements) · Part III ${score.short}/3 (${score.shortRight}/6) · ${minutes} min`)}
      </p>
      {score.losses.length > 0 ? (
        <>
          <h3>{t(lang, "Mất điểm nhiều nhất ở", "Most points lost in")}</h3>
          <ul className="exam-losses">
            {score.losses.slice(0, 5).map((loss) => (
              <li key={loss.topic}>{lang === "en" ? loss.en : loss.vi}: −{decimalComma(loss.lost, lang)}</li>
            ))}
          </ul>
        </>
      ) : null}
      <PacingReport paper={paper} finished={finished} />
      <ReviewLink />
      {premium.kind !== "active" ? (
        <aside className="pay-card exam-premium-card">
          <b>{t(lang, "Làm thêm đề và ôn câu vừa sai", "Further papers and the questions you just missed")}</b>
          <span>{t(lang, " Bảng điểm đề này xem được ngay. Plus mở đề tiếp theo và lịch ôn câu sai.", " This paper's score table is already visible. Plus opens the next paper and the review schedule.")}</span>{" "}
          <A href="/nang-cap">{t(lang, "Xem Plus", "See Plus")}</A>
        </aside>
      ) : null}
      <details className="exam-review">
        <summary>{t(lang, "Xem lại từng câu kèm lời giải", "Review every question with solutions")}</summary>
        <h3>{t(lang, "Phần I", "Part I")}</h3>
        {paper.mcq.map((id, index) => {
          const question = thptById.get(id);
          if (!question) return null;
          const picked = answers.mcq[id];
          const right = picked === question.answer;
          return (
            <article key={id} className={`exam-q ${right ? "is-right" : "is-wrong"}`}>
              <h4>{right ? "✓" : "✗"} {t(lang, `Câu ${index + 1}.`, `Q${index + 1}.`)} <MathText text={question.prompt} /></h4>
              <p>
                {t(lang, "Đáp án: ", "Answer: ")}<b>{String.fromCharCode(65 + question.answer)}</b> <MathText text={question.choices[question.answer]} />
                {picked !== undefined && !right ? <> · {t(lang, "Bạn chọn ", "You chose ")}{String.fromCharCode(65 + picked)}</> : null}
                {picked === undefined ? <> · {t(lang, "Bỏ trống", "Left blank")}</> : null}
              </p>
              {parent && picked === undefined ? locked : <ol>{question.steps.map((step) => <li key={step}><MathText text={step} /></li>)}</ol>}
            </article>
          );
        })}
        <h3>{t(lang, "Phần II", "Part II")}</h3>
        {paper.tf.map((question, qi) => (
          <article key={question.id} className="exam-q">
            <h4>{t(lang, `Câu ${qi + 1}.`, `Q${qi + 1}.`)} <MathText text={lang === "en" ? question.contextEn : question.contextVi} /></h4>
            <ol type="a">
              {question.statements.map((statement, si) => {
                const mine = answers.tf[`${qi}:${si}`];
                const ok = mine === statement.truth;
                return (
                  <li key={si}>
                    {ok ? "✓" : "✗"} <MathText text={lang === "en" ? statement.en : statement.vi} /> — <b>{statement.truth ? t(lang, "Đúng", "True") : t(lang, "Sai", "False")}</b>
                    {mine === undefined ? <> ({t(lang, "bỏ trống", "blank")})</> : null}
                    {parent && mine === undefined ? null : <><br /><small><MathText text={lang === "en" ? statement.whyEn : statement.whyVi} /></small></>}
                  </li>
                );
              })}
            </ol>
          </article>
        ))}
        <h3>{t(lang, "Phần III", "Part III")}</h3>
        {paper.short.map((id, index) => {
          const question = thptById.get(id);
          if (!question) return null;
          const typed = answers.short[id] ?? "";
          const right = shortRight(question, typed);
          return (
            <article key={id} className={`exam-q ${right ? "is-right" : "is-wrong"}`}>
              <h4>{right ? "✓" : "✗"} {t(lang, `Câu ${index + 1}.`, `Q${index + 1}.`)} <MathText text={question.prompt} /></h4>
              <p>
                {t(lang, "Đáp số: ", "Answer: ")}<b>{decimalComma(shortValue(question) ?? 0, lang)}</b>
                {" · "}{typed.trim() ? t(lang, `Bạn ghi ${typed.trim()}`, `You wrote ${typed.trim()}`) : t(lang, "Bỏ trống", "Left blank")}
              </p>
              {parent && !typed.trim() ? locked : <ol>{question.steps.map((step) => <li key={step}><MathText text={step} /></li>)}</ol>}
            </article>
          );
        })}
      </details>
    </section>
  );
}

/** Pro và Premium: thời gian từng phần so với phân giờ gợi ý, câu ngốn giờ mà vẫn sai, câu sai vì vội. */
function PacingReport({ paper, finished }: { paper: Paper; finished: Finished }) {
  const lang = useLang();
  const premium = usePremium();
  const result = useMemo(
    () => pacing(paper, finished.answers, finished.marks ?? {}, finished.finishedAt - finished.startedAt, (id) => thptById.get(id)),
    [paper, finished],
  );
  if (!result) return null;
  if (!canUse(premium, "pacing")) {
    if (premium.kind === "checking") return null;
    return (
      <p className="pay-note">
        {t(lang, "Pro và Premium chỉ ra mỗi phần bạn tốn bao nhiêu phút so với phân giờ gợi ý, và câu nào ngốn thời gian mà vẫn mất điểm. ", "Pro and Premium show how many minutes each part took against a suggested split, and which questions ate time and still lost points. ")}
        <A href="/nang-cap?goi=pro">{t(lang, "Xem Pro", "See Pro")}</A>
      </p>
    );
  }
  const min = (value: number) => decimalComma(Math.round(value * 10) / 10, lang);
  const label = (slot: { part: string; number: number }) => t(lang, `Câu ${slot.number} phần ${slot.part}`, `Part ${slot.part} Q${slot.number}`);
  const slowWrong = result.slow.filter((slot) => !slot.right).slice(0, 4);
  const slowRight = result.slow.filter((slot) => slot.right).slice(0, 3);
  return (
    <section className="pacing" aria-labelledby="pacing-title">
      <h3 id="pacing-title">{t(lang, "Nhịp làm bài", "Your pacing")}</h3>
      <table>
        <thead>
          <tr><th>{t(lang, "Phần", "Part")}</th><th>{t(lang, "Bạn dùng", "You used")}</th><th>{t(lang, "Gợi ý", "Suggested")}</th><th>{t(lang, "Đã làm", "Done")}</th></tr>
        </thead>
        <tbody>
          {result.parts.map((part) => (
            <tr key={part.part}>
              <td>{part.part}</td>
              <td className={part.minutes > part.budget * 1.15 ? "is-over" : undefined}>{t(lang, `${min(part.minutes)} phút`, `${min(part.minutes)} min`)}</td>
              <td>{t(lang, `${PART_BUDGET[part.part]} phút`, `${PART_BUDGET[part.part]} min`)}</td>
              <td>{part.answered}/{part.total}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {slowWrong.length > 0 ? (
        <>
          <p><b>{t(lang, "Ngốn thời gian mà vẫn mất điểm:", "Took long and still lost points:")}</b></p>
          <ul>{slowWrong.map((slot) => <li key={slot.key}>{label(slot)}: {t(lang, `${min(slot.minutes)} phút`, `${min(slot.minutes)} min`)}</li>)}</ul>
          <p>{t(lang, "Lần sau, câu nào quá gấp đôi thời gian gợi ý thì đánh dấu, làm câu khác trước rồi quay lại. Điểm dễ ở câu sau đáng giá bằng điểm ở câu khó.", "Next time, when a question passes twice its suggested time, mark it, do others first and come back. Easy points later are worth as much as hard ones.")}</p>
        </>
      ) : null}
      {slowRight.length > 0 ? (
        <p>{t(lang, "Đúng nhưng chậm: ", "Right but slow: ")}{slowRight.map(label).join(", ")}. {t(lang, "Luyện thêm dạng này để làm nhanh hơn.", "Practise these types to get quicker.")}</p>
      ) : null}
      {result.hasty.length > 0 ? (
        <p>{t(lang, "Sai mà làm rất nhanh: ", "Wrong and very quick: ")}{result.hasty.slice(0, 4).map(label).join(", ")}. {t(lang, "Có thể bạn đọc vội; gạch chân điều đề hỏi trước khi chọn.", "You may have read too fast; underline what is asked before choosing.")}</p>
      ) : null}
      <p className="lecture-note">{t(lang, `Ước tính từ lúc bạn trả lời xong từng câu. Còn ${min(result.tail)} phút từ câu cuối tới lúc nộp. Phân giờ gợi ý: phần I 25, phần II 30, phần III 30, 5 phút soát.`, `Estimated from when you finished each answer. ${min(result.tail)} min from the last answer to submitting. Suggested split: Part I 25, Part II 30, Part III 30, 5 to check.`)}</p>
    </section>
  );
}
