import { useState, type ReactNode } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import type { TierId } from "../premium/tiers.ts";

type Lang = "vi" | "en";

const BENEFITS: { vi: [string, string]; en: [string, string] }[] = [
  {
    vi: ["Biết đúng chỗ còn hổng", "12 câu kiểm tra đầu vào cho thấy bạn vững, đang lên hay còn yếu ở từng chủ đề trong 20 chủ đề thi THPT."],
    en: ["See exactly where the gaps are", "A 12-question placement check shows, for each of the 20 THPT topics, whether you are solid, getting there or weak."],
  },
  {
    vi: ["Không phí giờ ôn cái đã biết", "Chủ đề nặng điểm trong đề thi mà bạn còn yếu đứng trước, chủ đề đã vững lùi lại sau."],
    en: ["No time spent on what you already know", "Topics that carry many exam points and that you are still weak in come first; solid topics move back."],
  },
  {
    vi: ["Mỗi ngày biết học gì", "Chọn 20, 40 hay 60 phút mỗi ngày, lộ trình xếp sẵn việc vừa đủ thời gian đó. Từ 40 phút, chủ đề còn yếu có bài mẫu để xem trước khi tự làm."],
    en: ["Know what to do each day", "Pick 20, 40 or 60 minutes a day and the path lays out just enough work for that time. From 40 minutes, weak topics get a worked example to read before you try."],
  },
  {
    vi: ["Nhớ lâu hơn học dồn", "Chủ đề vừa học được nghỉ hai đến bốn ngày rồi mới quay lại. Cách ôn giãn cách này giúp nhớ lâu hơn học một lèo."],
    en: ["Remember longer than cramming", "A topic you just studied rests for two to four days before it comes back. Spaced review like this sticks better than cramming."],
  },
  {
    vi: ["Tự điều chỉnh theo kết quả", "Làm xong mỗi bài 5 câu là lịch lập lại: làm tốt thì chủ đề lùi ra sau, còn sai thì quay lại sớm. Bỏ một ngày cũng không bị dồn bài."],
    en: ["Adjusts to your results", "After every 5-question set the plan re-plans: topics you do well move back, topics you miss come back sooner. Skip a day and nothing piles up."],
  },
  {
    vi: ["Quen với phòng thi", "Cứ 7 ngày một đề thi thử 90 phút (học 20 phút/ngày thì 14 ngày một đề). Tuần cuối xen kẽ đề thi thử với chủ đề yếu nhất, hôm trước ngày thi chỉ xem lại thẻ công thức."],
    en: ["Get used to the exam room", "A 90-minute mock paper every 7 days (every 14 days at 20 minutes a day). The last week alternates mock papers with your weakest topics, and the day before the exam is just formula cards."],
  },
];

const STEPS: { vi: string; en: string }[] = [
  { vi: "Chọn lớp, ngày thi và số phút học mỗi ngày.", en: "Pick your grade, exam day and minutes a day." },
  { vi: "Làm 12 câu kiểm tra đầu vào, khoảng 15 phút. Không biết thì bấm «Chưa biết câu này», đừng đoán: đoán mà đúng chỉ được tính nửa câu.", en: "Take the 12-question placement check, about 15 minutes. If you don't know, press «I don't know this one» rather than guess: a lucky guess only counts as half." },
  { vi: "Làm việc hôm nay: bài 5 câu ngay trên trang, có lời giải từng bước. Câu sai tự vào Ôn lỗi sai.", en: "Do today's tasks: a 5-question set right on the page, with step-by-step solutions. Missed questions go into Mistake review." },
  { vi: "Lộ trình lập lại từ mọi kết quả trên máy: bài trong lộ trình, Luyện THPT, câu ghi «chắc hay đoán» và điểm mất trong đề thi thử.", en: "The path re-plans from every result on this device: path sets, THPT practice, sure-or-guess answers and points lost in mock papers." },
];

type Plan = { id: "free" | "plus" | "pro"; vi: [string, string]; en: [string, string] };

const PLANS: Plan[] = [
  {
    id: "free",
    vi: ["Miễn phí", "Kiểm tra đầu vào, bản đồ mạnh yếu 20 chủ đề, việc hôm nay kèm bài luyện, và lịch 7 ngày tới."],
    en: ["Free", "Placement check, the 20-topic strengths map, today's tasks with the practice set, and the next 7 days."],
  },
  {
    id: "plus",
    vi: ["Plus và Teacher", "Như bản miễn phí, thêm 10 phút Ôn lỗi sai sau mỗi đề thi thử và vào những ngày học từ 40 phút."],
    en: ["Plus and Teacher", "Everything free, plus 10 minutes of Mistake review after each mock paper and on days of 40 minutes or more."],
  },
  {
    id: "pro",
    vi: ["Pro và Premium", "Như Plus, thêm trọn lịch từng ngày tới ngày thi và tóm tắt theo tuần."],
    en: ["Pro and Premium", "Everything in Plus, plus the whole day-by-day path up to exam day and a weekly summary."],
  },
];

function planOf(tier: TierId | "free"): Plan["id"] {
  if (tier === "pro" || tier === "premium") return "pro";
  if (tier === "plus" || tier === "teacher") return "plus";
  return "free";
}

function Body({ lang, tier }: { lang: Lang; tier: TierId | "free" }) {
  const mine = planOf(tier);
  const pick = (pair: { vi: [string, string]; en: [string, string] }) => (lang === "en" ? pair.en : pair.vi);
  return (
    <>
      <h3>{t(lang, "Lộ trình giúp bạn thế nào", "How the path helps you")}</h3>
      <ul className="path-benefits">
        {BENEFITS.map((item) => {
          const [title, text] = pick(item);
          return (
            <li key={title}>
              <b>{title}</b>
              <span>{text}</span>
            </li>
          );
        })}
      </ul>
      <h3>{t(lang, "Cách lộ trình chạy", "How it works")}</h3>
      <ol className="path-how">
        {STEPS.map((step) => <li key={step.en}>{lang === "en" ? step.en : step.vi}</li>)}
      </ol>
      <h3>{t(lang, "Miễn phí và theo gói", "Free and by plan")}</h3>
      <ul className="path-plans">
        {PLANS.map((plan) => {
          const [name, text] = pick(plan);
          return (
            <li key={plan.id} className={plan.id === mine ? "is-mine" : ""}>
              <b>{name}{plan.id === mine ? t(lang, " · gói của bạn", " · your plan") : ""}</b>
              <span>{text}</span>
            </li>
          );
        })}
      </ul>
      {mine !== "pro" ? (
        <p className="lecture-note">
          {t(lang, "Gói Pro có 7 ngày dùng thử, không cần thẻ. ", "Pro has a 7-day trial with no card needed. ")}
          <A href="/nang-cap?goi=pro">{t(lang, "Xem gói Pro", "See Pro")}</A>
        </p>
      ) : null}
    </>
  );
}

/**
 * Phần giới thiệu lộ trình: lợi ích, cách chạy, và phần nào miễn phí, phần nào theo gói. Người mới
 * thấy mở sẵn; người đã có kết quả thấy gọn lại một dòng để không chiếm chỗ của việc hôm nay.
 */
export function PathAbout({ lang, tier, open }: { lang: Lang; tier: TierId | "free"; open: boolean }): ReactNode {
  if (open) {
    return (
      <section className="path-card path-about" aria-label={t(lang, "Về lộ trình riêng", "About your path")}>
        <Body lang={lang} tier={tier} />
      </section>
    );
  }
  return <Folded lang={lang} tier={tier} />;
}

function Folded({ lang, tier }: { lang: Lang; tier: TierId | "free" }) {
  // Chỉ dựng phần thân khi mở, để liên kết và tiêu đề không trùng với phần chính của trang.
  const [shown, setShown] = useState(false);
  return (
    <details className="path-card path-about" onToggle={(event) => setShown(event.currentTarget.open)}>
      <summary>{t(lang, "Lộ trình giúp bạn thế nào, và cách nó chạy", "How the path helps you, and how it works")}</summary>
      {shown ? <Body lang={lang} tier={tier} /> : null}
    </details>
  );
}
