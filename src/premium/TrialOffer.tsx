import { useEffect, useState } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { usePremium } from "./license.ts";
import { daysLeft, markTrialEndSeen, startTrial, trialAvailability, trialRecord, type StartResult } from "./trial.ts";
import { tierName, type TierId } from "./tiers.ts";

const WHAT: Record<"pro" | "teacher", [string, string]> = {
  pro: [
    "lộ trình ôn tới ngày thi, đề thi thử không giới hạn, ôn câu sai và 60 câu hỏi trợ lý mỗi ngày",
    "a study plan up to exam day, unlimited mock exams, missed-question review and 60 tutor questions a day",
  ],
  teacher: [
    "in 4 mã đề cho cả lớp, sổ điểm Lớp học xuất Excel, đề thi thử không giới hạn và trợ lý",
    "4 paper versions for a class, the Classroom gradebook as a spreadsheet, unlimited mock exams and the tutor",
  ],
};

/** Có phiên đăng nhập Supabase trên máy này không, mà không tải SDK khi chưa cần. */
function maybeSignedIn(): boolean {
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const name = localStorage.key(i) ?? "";
      if (name.startsWith("sb-") && name.endsWith("-auth-token")) return true;
    }
  } catch {
    /* storage blocked */
  }
  return false;
}

async function accessToken(): Promise<string | undefined> {
  if (!maybeSignedIn()) return undefined;
  const { authClient } = await import("../account/auth.ts");
  const client = await authClient();
  return client ? (await client.auth.getSession()).data.session?.access_token : undefined;
}

function dateOf(at: number, lang: string): string {
  return new Date(at).toLocaleDateString(lang === "en" ? "en-GB" : "vi-VN");
}

/**
 * Dùng thử 7 ngày trên trang Nâng cấp: nút bắt đầu, số ngày còn lại khi đang thử, và lời báo khi đã hết.
 * Gói thử theo gói đang chọn: Teacher khi chọn Teacher, còn lại là Pro.
 */
export function TrialOffer({ picked, onPick }: { picked: TierId; onPick: (id: TierId) => void }) {
  const lang = useLang();
  const premium = usePremium();
  const [ready, setReady] = useState(false);
  const [record, setRecord] = useState(trialRecord);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<StartResult | null>(null);
  const [now] = useState(Date.now);

  useEffect(() => {
    let live = true;
    void trialAvailability().then((found) => {
      if (live) setReady(found.ready);
    });
    return () => {
      live = false;
    };
  }, []);

  const ended = record !== null && record.endsAt <= now;
  useEffect(() => {
    if (ended) markTrialEndSeen();
  }, [ended]);

  if (premium.kind === "active" && premium.trial) {
    const left = daysLeft(premium.until, now);
    return (
      <section className="pay-card pay-trial" role="status" aria-label={t(lang, "Dùng thử", "Trial")}>
        <b>{t(lang, `Bạn đang dùng thử ${tierName(premium.tier)}: còn ${left} ngày`, `You are trying ${tierName(premium.tier)}: ${left} ${left === 1 ? "day" : "days"} left`)}</b>
        <span>{t(lang, `Hết hạn ngày ${dateOf(premium.until, lang)}. Khi hết, gói tự dừng, không trừ tiền.`, `It ends on ${dateOf(premium.until, lang)} and simply stops. Nothing is charged.`)}</span>
        {premium.tier === "teacher"
          ? <A href="/lop-hoc">{t(lang, "Mở Lớp học", "Open the Classroom")}</A>
          : <A href="/lo-trinh">{t(lang, "Mở lộ trình ôn tới ngày thi", "Open your study plan")}</A>}
      </section>
    );
  }
  if (premium.kind === "active" || premium.kind === "checking") return null;

  if (record && ended) {
    const tier = record.tier === "teacher" ? "teacher" : "pro";
    return (
      <section className="pay-card pay-trial is-ended" aria-label={t(lang, "Đã hết dùng thử", "Trial ended")}>
        <b>{t(lang, `Đã hết ${7} ngày dùng thử ${tierName(record.tier)}`, `Your 7-day ${tierName(record.tier)} trial has ended`)}</b>
        <span>{t(
          lang,
          "Bài đã làm, bản đồ kiến thức và sổ lỗi vẫn ở trên máy này. Muốn dùng tiếp " + WHAT[tier][0] + ", bạn chọn một gói bên dưới. Không mua thì mọi bài học và luyện tập vẫn miễn phí.",
          "Your work, knowledge map and mistake log stay on this device. To keep " + WHAT[tier][1] + ", pick a plan below. Without one, every lesson and practice stays free.",
        )}</span>
        {picked !== record.tier
          ? <button type="button" className="text-btn" onClick={() => onPick(record.tier)}>{t(lang, `Xem giá ${tierName(record.tier)}`, `See ${tierName(record.tier)} prices`)}</button>
          : null}
      </section>
    );
  }
  if (!ready || record) return null;

  const tier: "pro" | "teacher" = picked === "teacher" ? "teacher" : "pro";
  const note = failed && !failed.ok
    ? failed.error === "used"
      ? t(lang, "Máy này đã dùng thử rồi. Mỗi máy được thử một lần.", "This device has already had a trial. Each device gets one.")
      : failed.error === "network"
        ? t(lang, "Mạng này đã mở nhiều lượt thử hôm nay. Bạn thử lại ngày mai nhé.", "Many trials started on this network today. Please try again tomorrow.")
        : failed.error === "busy"
          ? t(lang, "Máy này đang có gói còn hạn nên không cần dùng thử.", "This device already has an active plan.")
          : failed.error === "offline"
            ? t(lang, "Chưa nối được máy chủ. Thử lại khi có mạng.", "Could not reach the server. Try again when online.")
            : t(lang, "Chưa bật được dùng thử. Thử lại sau ít phút.", "The trial did not start. Try again in a few minutes.")
    : "";
  return (
    <section className="pay-card pay-trial" aria-labelledby="trial-title">
      <b id="trial-title">{t(lang, `Dùng thử ${tierName(tier)} 7 ngày, miễn phí`, `Try ${tierName(tier)} free for 7 days`)}</b>
      <span>{t(lang, `Mở ngay ${WHAT[tier][0]}. Không cần thẻ hay email. Hết 7 ngày thì tự dừng, không trừ tiền. Mỗi máy thử được một lần.`, `Unlocks ${WHAT[tier][1]} right away. No card or email. After 7 days it simply stops and nothing is charged. One trial per device.`)}</span>
      <button
        type="button"
        className="pay-btn"
        disabled={busy}
        onClick={() => {
          setBusy(true);
          setFailed(null);
          void accessToken().catch(() => undefined).then((token) => startTrial(tier, token)).then((result) => {
            setBusy(false);
            setRecord(trialRecord());
            if (!result.ok) setFailed(result);
          });
        }}
      >
        {busy ? t(lang, "Đang bật…", "Starting…") : t(lang, `Bắt đầu dùng thử ${tierName(tier)}`, `Start the ${tierName(tier)} trial`)}
      </button>
      {note ? <p className="chat-note" role="status">{note}</p> : null}
    </section>
  );
}
