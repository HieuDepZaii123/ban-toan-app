import { countRight, useSlice } from "../lib/store.ts";
import { DAILY_GOAL, useDaily } from "../lib/daily.ts";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";

type Badge = { id: string; label: string; earned: boolean };

/** Today's goal as one thin line above the lesson; the milestones fold away under it so the lesson starts higher. */
export function DailyGoal() {
  const lang = useLang();
  const daily = useDaily();
  const right = useSlice((data) => countRight(data.right));
  const streak = useSlice((data) => data.streaks);
  const done = Math.min(daily.count, DAILY_GOAL);
  const pct = Math.round((done / DAILY_GOAL) * 100);
  const badges: Badge[] = [
    { id: "first", label: t(lang, "Câu đầu tiên", "First answer"), earned: right >= 1 },
    { id: "ten", label: t(lang, "10 câu đúng", "10 correct"), earned: right >= 10 },
    { id: "fifty", label: t(lang, "50 câu đúng", "50 correct"), earned: right >= 50 },
    { id: "streak3", label: t(lang, "3 ngày liền", "3-day streak"), earned: streak >= 3 },
    { id: "streak7", label: t(lang, "7 ngày liền", "7-day streak"), earned: streak >= 7 },
  ];
  const earned = badges.filter((badge) => badge.earned).length;
  return (
    <section className="daily-goal" aria-label={t(lang, "Mục tiêu hôm nay", "Today's goal")}>
      <div className="daily-head">
        <b>{t(lang, "Mục tiêu hôm nay", "Today's goal")}</b>
        <span>
          {daily.count}/{DAILY_GOAL} {t(lang, "câu đúng", "correct")}
          {done >= DAILY_GOAL ? ` · ${t(lang, "đã đạt", "reached")}` : ""}
        </span>
      </div>
      <div
        className="daily-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={DAILY_GOAL}
        aria-valuenow={done}
        aria-valuetext={`${daily.count}/${DAILY_GOAL}`}
      >
        <span style={{ width: `${pct}%` }} />
      </div>
      <details className="daily-badges">
        <summary>{t(lang, "Huy hiệu", "Milestones")} · {earned}/{badges.length}</summary>
        <ul className="badges">
          {badges.map((badge) => (
            <li key={badge.id} className={badge.earned ? "is-earned" : ""} title={badge.earned ? t(lang, "Đã đạt", "Earned") : t(lang, "Chưa đạt", "Locked")}>
              <span aria-hidden="true">{badge.earned ? "★" : "☆"}</span> {badge.label}
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}
