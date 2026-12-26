import { useEffect, useState } from "react";
import { cards } from "../content/cards.ts";
import { DAILY_GOAL, useDaily } from "../lib/daily.ts";
import { loadMisses } from "../lib/missBook.ts";
import { A } from "../lib/route.tsx";
import { useSlice } from "../lib/store.ts";
import { t } from "../lib/text.ts";
import { daysUntil, pickTopic, readPlan, writePlan, type PlanGrade, type TodayPlan } from "../lib/todayPlan.ts";
import { RecallList } from "../study/RecallList.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./today.css";

const GRADES: PlanGrade[] = ["10", "11", "12"];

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

        <li className="today-card">
          <h2>{t(lang, "1. Bài hôm nay", "1. Today's lesson")}</h2>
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
        </li>

        <li className="today-card">
          <h2>{t(lang, "2. Tự làm vài câu", "2. A few questions on your own")}</h2>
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

        <li className="today-card">
          <h2>{t(lang, "3. Ôn lại chỗ còn sai", "3. Review what you missed")}</h2>
          <p>
            {misses === 0
              ? t(lang, "Chưa có câu sai nào cần ôn.", "No misses to review yet.")
              : t(lang, `Có ${misses} câu sai đang chờ bạn làm lại.`, `${misses} missed questions are waiting for another try.`)}
          </p>
          <RecallList />
          <p className="today-links">
            <A className="practice-link" href="/so-loi">{t(lang, "Mở Sổ lỗi", "Open the miss book")}</A>
            <A className="practice-link" href="/on-loi-sai">{t(lang, "Ôn lỗi sai theo lịch", "Scheduled mistake review")}</A>
          </p>
        </li>

        <li className="today-card">
          <h2>{t(lang, "4. Thi thử trong tuần", "4. A mock exam this week")}</h2>
          <p>{t(lang, "Mỗi tuần một đề để thấy điểm của bạn đang lên hay xuống.", "One paper a week shows whether your score is rising.")}</p>
          <p className="today-links">
            <A className="practice-link" href="/thi-thu">{t(lang, "Làm đề thi thử", "Take a mock exam")}</A>
            <A className="practice-link" href="/danh-gia">{t(lang, "Đánh giá nhanh", "Quick assessment")}</A>
          </p>
        </li>
      </ol>

      <section className="today-more" aria-labelledby="today-more">
        <h2 id="today-more">{t(lang, "Muốn đi xa hơn", "Going further")}</h2>
        <ul>
          <li><A href="/xuong-hinh">{t(lang, "Xưởng hình: dựng hình và kiểm chứng bằng Lean", "Workshop: build figures and check them with Lean")}</A></li>
          <li><A href="/khoa-hoc">{t(lang, "Khoa học: toán trong vật lý, dữ liệu và tài chính", "Science: maths in physics, data and finance")}</A></li>
          <li><A href="/lop-hoc">{t(lang, "Giao bài cho lớp qua đường dẫn, không cần tài khoản", "Assign work to your class by link, no accounts")}</A></li>
          <li><A href="/soan-tai-lieu">{t(lang, "Soạn phiếu học cho lớp của bạn", "Make worksheets for your class")}</A></li>
          <li><A href="/phu-huynh">{t(lang, "Dành cho phụ huynh", "For parents")}</A></li>
        </ul>
      </section>
    </PageFrame>
  );
}
