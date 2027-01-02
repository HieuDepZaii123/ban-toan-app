import { useEffect, useState } from "react";
import { cards } from "../content/cards.ts";
import { PUZZLES, puzzleIndexOn } from "../curious/puzzles.ts";
import { DAILY_GOAL, useDaily } from "../lib/daily.ts";
import { loadMisses } from "../lib/missBook.ts";
import { A } from "../lib/route.tsx";
import { useSlice } from "../lib/store.ts";
import { t } from "../lib/text.ts";
import { daysUntil, examWithinWeek, loopSteps, pickTopic, readPlan, writePlan, type PlanGrade, type StepState, type TodayPlan } from "../lib/todayPlan.ts";
import { EXAM_KEY, readExamRows } from "../parent/report.ts";
import { RecallList } from "../study/RecallList.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./today.css";

const GRADES: PlanGrade[] = ["10", "11", "12"];
const RING = 2 * Math.PI * 24;

function readExamThisWeek(): boolean {
  try {
    return examWithinWeek(readExamRows(localStorage.getItem(EXAM_KEY)), Date.now());
  } catch {
    return false;
  }
}

/** Chấm tròn trước tên mỗi bước: dấu tích khi xong, viền đậm cho bước đang làm. */
function StepDot({ state, n, lang }: { state: StepState; n: number; lang: "vi" | "en" }) {
  const label = state === "done" ? t(lang, "Đã xong", "Done") : state === "now" ? t(lang, "Đang làm", "Up next") : t(lang, "Chưa làm", "Not yet");
  return (
    <span className={`today-dot is-${state}`} role="img" aria-label={label}>
      {state === "done" ? "✓" : n}
    </span>
  );
}

/**
 * Màn Hôm nay: vòng học hằng ngày khoảng 20 phút. Một bài gợi ý, vài câu luyện, ôn lại chỗ sai,
 * rồi thi thử. Mọi phần đều dẫn về các trang đã có, nên không tính năng nào bị bỏ.
 */
export function TodayPage() {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Hôm nay · Bàn Toán", "Today · Bàn Toán");
  }, [lang]);
  const [plan, setPlan] = useState<TodayPlan>(readPlan);
  const update = (next: TodayPlan) => {
    setPlan(next);
    writePlan(next);
  };

  const lastId = useSlice((data) => data.lastId);
  const wrong = useSlice((data) => data.wrong);
  const right = useSlice((data) => data.right);
  const streaks = useSlice((data) => data.streaks);
  const daily = useDaily();
  const [drillMisses] = useState(() => loadMisses().length);
  const topic = pickTopic(cards, { grade: plan.grade, lastId, wrong, right });
  const sheetMisses = Object.keys(wrong).length;
  const misses = drillMisses + sheetMisses;
  const days = daysUntil(plan.exam);
  const goalDone = Math.min(daily.count, DAILY_GOAL);
  const [examThisWeek] = useState(readExamThisWeek);
  const [puzzle] = useState(() => PUZZLES[puzzleIndexOn(Date.now())] ?? PUZZLES[0]!);
  const lessonDone = topic ? Object.keys(right).some((key) => key.startsWith(`${topic.id}:`)) : false;
  const steps = loopSteps({ lessonDone, goalDone, goal: DAILY_GOAL, misses, examThisWeek });
  const left = steps.filter((state) => state !== "done").length;
  const nowIndex = steps.indexOf("now");
  const next = [
    { href: topic ? `/t/${topic.id}` : "/kien-thuc", vi: "Mở bài hôm nay", en: "Open today's lesson" },
    { href: "/luyen", vi: "Làm vài câu luyện", en: "Do a few questions" },
    { href: "/so-loi", vi: "Ôn câu còn sai", en: "Review your misses" },
    { href: "/thi-thu", vi: "Làm đề thi thử", en: "Take a mock exam" },
  ][nowIndex];

  return (
    <PageFrame
      kicker={t(lang, "Hôm nay", "Today")}
      title={t(lang, "Bàn học hôm nay", "Today's desk")}
      lead={t(
        lang,
        "Khoảng 20 phút: một bài ngắn, vài câu tự làm, ôn lại chỗ còn sai. Mỗi lời giải đều cần có lý do.",
        "About 20 minutes: one short lesson, a few questions on your own, then the spots you still miss. Every solution needs a reason.",
      )}
    >
      <A href="/hom-nay?phan=hanh-trinh">{t(lang, "Đánh giá đầu vào và hồ sơ học tập", "Assessment and learning portfolio")} →</A>
      <p><A href="/lo-trinh">{t(lang, "Lộ trình riêng tới ngày thi: kiểm tra ngắn, rồi mỗi ngày biết nên học gì", "Your own path to exam day: a short check, then what to study each day")} →</A></p>
      <section className="today-card today-ring" aria-labelledby="today-ring">
        <svg width="64" height="64" viewBox="0 0 58 58" aria-hidden="true">
          <circle cx="29" cy="29" r="24" className="ring-track" />
          <circle
            cx="29"
            cy="29"
            r="24"
            className="ring-fill"
            strokeDasharray={RING}
            strokeDashoffset={RING * (1 - goalDone / DAILY_GOAL)}
            transform="rotate(-90 29 29)"
          />
          <text x="29" y="34" textAnchor="middle">{goalDone}</text>
        </svg>
        <div>
          <h2 id="today-ring">{t(lang, `${goalDone} trên ${DAILY_GOAL} câu đúng hôm nay`, `${goalDone} of ${DAILY_GOAL} correct today`)}</h2>
          <p className="lecture-note">
            {streaks > 0 ? t(lang, `Chuỗi ${streaks} ngày liên tiếp. `, `${streaks}-day streak. `) : ""}
            {left === 0
              ? t(lang, "Bạn đã xong cả 4 bước hôm nay.", "You've finished all 4 steps today.")
              : t(lang, `Còn ${left} trên 4 bước.`, `${left} of 4 steps left.`)}
          </p>
          {next ? (
            <A className="today-next" href={next.href}>
              {t(lang, next.vi, next.en)} →
            </A>
          ) : null}
        </div>
      </section>

      <ol className="today-steps">
        <li className="today-card today-plan">
          <h2>{t(lang, "Kỳ thi của bạn", "Your exam")}</h2>
          <div className="chips" role="group" aria-label={t(lang, "Lớp đang học", "Your grade")}>
            {GRADES.map((grade) => (
              <button
                key={grade}
                type="button"
                aria-pressed={plan.grade === grade}
                onClick={() => update({ ...plan, grade: plan.grade === grade ? null : grade })}
              >
                {t(lang, `Lớp ${grade}`, `Grade ${grade}`)}
              </button>
            ))}
          </div>
          <label className="today-date">
            <span>{t(lang, "Ngày thi", "Exam date")}</span>
            <input
              type="date"
              value={plan.exam ?? ""}
              onChange={(event) => update({ ...plan, exam: event.target.value || null })}
            />
          </label>
          <p className="today-count" role="status">
            {days === null
              ? t(lang, "Chọn ngày thi để Bàn Toán đếm ngược cùng bạn.", "Pick your exam date and Bàn Toán will count down with you.")
              : days > 0
                ? t(lang, `Còn ${days} ngày đến kỳ thi.`, `${days} days to your exam.`)
                : days === 0
                  ? t(lang, "Hôm nay là ngày thi. Chúc bạn bình tĩnh và làm tốt.", "Exam day today. Stay calm and do well.")
                  : t(lang, "Ngày thi đã qua. Bạn có thể đặt ngày thi tiếp theo.", "That exam date has passed. You can set the next one.")}
          </p>
          <p className="lecture-note">
            {t(lang, "Ngày thi do bạn tự nhập. Bàn Toán không tự lấy lịch thi chính thức.", "You enter the date yourself. Bàn Toán does not fetch official exam calendars.")}
          </p>
        </li>

        <li className={`today-card is-${steps[0]}`} aria-current={steps[0] === "now" ? "step" : undefined}>
          <h2>
            <StepDot state={steps[0] ?? "todo"} n={1} lang={lang} />
            {t(lang, "Bài hôm nay", "Today's lesson")}
          </h2>
          {topic ? (
            <A className="continue" href={`/t/${topic.id}`}>
              <span>{lastId === topic.id ? t(lang, "Học tiếp", "Continue") : t(lang, "Gợi ý cho bạn", "Suggested for you")}</span>
              <strong>{lang === "en" ? topic.titleEn : topic.title}</strong>
              <em>{lang === "en" ? topic.blurbEn : topic.blurb}</em>
              <b className="continue-go" aria-hidden="true">{t(lang, "Mở bài", "Open")} →</b>
            </A>
          ) : (
            <A className="practice-link" href="/kien-thuc">{t(lang, "Chọn một bài theo lớp", "Pick a lesson by grade")}</A>
          )}
          <p className="today-links">
            <A className="practice-link" href="/bai-mau">{t(lang, "Học một dạng qua bài mẫu", "Learn a problem type from a worked example")}</A>
          </p>
        </li>

        <li className={`today-card is-${steps[1]}`} aria-current={steps[1] === "now" ? "step" : undefined}>
          <h2>
            <StepDot state={steps[1] ?? "todo"} n={2} lang={lang} />
            {t(lang, "Tự làm vài câu", "A few questions on your own")}
          </h2>
          <p>
            {t(lang, `Hôm nay: ${goalDone}/${DAILY_GOAL} câu đúng.`, `Today: ${goalDone}/${DAILY_GOAL} correct.`)}
            {streaks > 0 ? t(lang, ` Chuỗi ${streaks} ngày liên tiếp.`, ` ${streaks}-day streak.`) : ""}
          </p>
          <progress max={DAILY_GOAL} value={goalDone} aria-label={t(lang, "Mục tiêu hôm nay", "Today's goal")} />
          <p className="today-links">
            <A className="practice-link" href="/luyen">{t(lang, "Làm đề luyện trộn", "Start a mixed drill")}</A>
            <A className="practice-link" href="/cham-bai">{t(lang, "Chấm lời giải của bạn", "Mark your working")}</A>
          </p>
        </li>

        <li className={`today-card is-${steps[2]}`} aria-current={steps[2] === "now" ? "step" : undefined}>
          <h2>
            <StepDot state={steps[2] ?? "todo"} n={3} lang={lang} />
            {t(lang, "Ôn lại chỗ còn sai", "Review what you missed")}
          </h2>
          <p>
            {misses === 0
              ? t(lang, "Chưa có câu sai nào cần ôn.", "No misses to review yet.")
              : t(lang, `Có ${misses} câu sai đang chờ bạn làm lại.`, `${misses} missed questions are waiting for another try.`)}
          </p>
          <RecallList />
          <p className="today-links">
            <A className="practice-link" href="/so-loi">{t(lang, "Mở Sổ lỗi", "Open the miss book")}</A>
            <A className="practice-link" href="/on-loi-sai">{t(lang, "Ôn lỗi sai theo lịch", "Scheduled mistake review")}</A>
            <A className="practice-link" href="/on-tron">{t(lang, "Ôn trộn hằng ngày", "Daily mixed review")}</A>
            <A className="practice-link" href="/the-cong-thuc">{t(lang, "Thẻ công thức", "Formula cards")}</A>
          </p>
        </li>

        <li className={`today-card is-${steps[3]}`} aria-current={steps[3] === "now" ? "step" : undefined}>
          <h2>
            <StepDot state={steps[3] ?? "todo"} n={4} lang={lang} />
            {t(lang, "Thi thử trong tuần", "A mock exam this week")}
          </h2>
          <p>{t(lang, "Mỗi tuần một đề để thấy điểm của bạn đang lên hay xuống.", "One paper a week shows whether your score is rising.")}</p>
          <p className="today-links">
            <A className="practice-link" href="/thi-thu">{t(lang, "Làm đề thi thử", "Take a mock exam")}</A>
            <A className="practice-link" href="/danh-gia">{t(lang, "Đánh giá nhanh", "Quick assessment")}</A>
          </p>
        </li>
      </ol>

      <section className="today-card today-plan today-curious" aria-labelledby="today-curious">
        <h2 id="today-curious">{t(lang, "Câu đố hôm nay", "Today's puzzle")}</h2>
        <p>{lang === "en" ? puzzle.title.en : puzzle.title.vi}: {lang === "en" ? puzzle.ask.en : puzzle.ask.vi}</p>
        <A className="practice-link" href="/to-mo">{t(lang, "Thử giải ở Góc tò mò", "Try it in the curiosity corner")} →</A>
      </section>

      <section className="today-more" aria-labelledby="today-more">
        <h2 id="today-more">{t(lang, "Muốn đi xa hơn", "Going further")}</h2>
        <ul>
          <li><A href="/xuong-hinh">{t(lang, "Xưởng hình: dựng hình và kiểm chứng bằng Lean", "Workshop: build figures and check them with Lean")}</A></li>
          <li><A href="/sang-tao">{t(lang, "Xưởng sáng tạo: vẽ bằng toán và tự ra câu đố gửi bạn bè", "Creative studio: draw with maths and make puzzles for friends")}</A></li>
          <li><A href="/khoa-hoc">{t(lang, "Khoa học: toán trong vật lý, dữ liệu và tài chính", "Science: maths in physics, data and finance")}</A></li>
          <li><A href="/lop-hoc">{t(lang, "Giao bài cho lớp qua đường dẫn, không cần tài khoản", "Assign work to your class by link, no accounts")}</A></li>
          <li><A href="/soan-tai-lieu">{t(lang, "Soạn phiếu học cho lớp của bạn", "Make worksheets for your class")}</A></li>
          <li><A href="/phu-huynh">{t(lang, "Dành cho phụ huynh", "For parents")}</A></li>
        </ul>
      </section>
    </PageFrame>
  );
}
