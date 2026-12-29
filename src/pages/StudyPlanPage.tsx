import { useEffect, useMemo, useState } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { track } from "../lib/usage.ts";
import { usePremium } from "../premium/license.ts";
import { TIERS } from "../premium/tiers.ts";
import { buildStudyPlan, loadExamDay, saveExamDay } from "../plan/studyPlan.ts";
import { thptTopicName } from "../thpt/exam2025.ts";
import { thptTopics } from "../thpt/bank.ts";
import { loadReview, weakTopics } from "../thpt/review.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

function midnight(date: Date): number {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

/**
 * Lộ trình ôn tới ngày thi (/lo-trinh). Gói Pro và Premium xem trọn; các gói khác và bản miễn phí
 * thấy tuần đầu. Lộ trình chỉ nằm trên máy này.
 */
export function StudyPlanPage() {
  const lang = useLang();
  const premium = usePremium();
  const [examDay, setExamDay] = useState(() => loadExamDay());
  useEffect(() => {
    document.title = t(lang, "Lộ trình ôn thi · Bàn Toán", "Study plan · Bàn Toán");
  }, [lang]);
  const full = premium.kind === "active" && TIERS[premium.tier].rank >= TIERS.pro.rank && premium.tier !== "teacher";
  const plan = useMemo(() => {
    if (!examDay) return [];
    const [y, m, d] = examDay.split("-").map(Number);
    const weak = weakTopics(loadReview(), 6);
    return buildStudyPlan(midnight(new Date()), new Date(y!, m! - 1, d!).getTime(), weak, thptTopics.map((topic) => topic.id));
  }, [examDay]);
  const shown = full ? plan : plan.slice(0, 1);
  const name = (id: string) => thptTopicName(id)[lang === "en" ? "en" : "vi"];
  return (
    <PageFrame kicker={t(lang, "Pro · Lộ trình ôn thi", "Pro · Study plan")} title={t(lang, "Lộ trình ôn tới ngày thi", "A study plan up to exam day")}>
      <p>{t(lang,
        "Chọn ngày thi. Bàn Toán chia số tuần còn lại: mỗi tuần hai chủ đề, chủ đề bạn mất điểm nhiều trong đề thi thử đứng trước và quay lại nhiều lần, mỗi tuần một đề thi thử, tuần cuối chỉ làm đề và ôn lỗi sai. Lộ trình chỉ lưu trên máy này.",
        "Pick your exam day. Bàn Toán splits the weeks left: two topics a week, the topics that cost you most points in mock exams first and more often, one mock paper a week, and the last week for papers and mistake review only. The plan stays on this device.")}</p>
      <label className="plan-day">
        <span>{t(lang, "Ngày thi", "Exam day")}</span>
        <input type="date" value={examDay} onChange={(event) => { setExamDay(event.target.value); saveExamDay(event.target.value); track({ event: "feature", feature: "exam", tier: premium.kind === "active" ? premium.tier : "free" }); }} />
      </label>
      {examDay && plan.length === 0 ? <p role="status">{t(lang, "Ngày thi đã qua hoặc là hôm nay.", "The exam day has passed or is today.")}</p> : null}
      {shown.length > 0 ? (
        <ol className="plan-weeks">
          {shown.map((week) => (
            <li key={week.index}>
              <b>{t(lang, `Tuần ${week.index}`, `Week ${week.index}`)}</b>
              {" · "}{new Date(week.start).toLocaleDateString(lang === "en" ? "en-GB" : "vi-VN")}
              <div>
                {week.finalWeek
                  ? t(lang, "Làm 2 đề thi thử, ôn lại câu sai. Không học chủ đề mới.", "Sit 2 mock papers and review missed questions. No new topics.")
                  : t(lang, `Ôn ${week.topics.map(name).join(" và ")}. Cuối tuần làm 1 đề thi thử.`, `Revise ${week.topics.map(name).join(" and ")}. Sit 1 mock paper at the weekend.`)}
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      {plan.length > 1 && !full ? (
        <p className="pay-note">
          {premium.kind === "checking"
            ? t(lang, "Đang kiểm mã gói…", "Checking your plan key…")
            : t(lang, `Còn ${plan.length - 1} tuần nữa trong lộ trình đầy đủ, có trong gói Pro và Premium. `, `${plan.length - 1} more weeks are in the full plan, part of Pro and Premium. `)}
          {premium.kind === "checking" ? null : <A href="/nang-cap">{t(lang, "Xem các gói", "See the plans")}</A>}
        </p>
      ) : null}
      <p><A href="/thi-thu">{t(lang, "Làm đề thi thử", "Take a mock paper")}</A>{" · "}<A href="/on-loi-sai">{t(lang, "Ôn lỗi sai", "Mistake review")}</A></p>
    </PageFrame>
  );
}
