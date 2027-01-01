import { useEffect, useState } from "react";
import "../effective/effective.css";
import { loadFaded } from "../effective/faded.ts";
import { answerKeep, buildMix, dayKey, loadKeep, loadMixDay, MIX_PREVIEW, saveKeep, saveMixDay, savedMix, withItems, type MixDay, type MixItem } from "../effective/mix.ts";
import { promptOf, stepsOf } from "../effective/text.ts";
import { loadSure, noteSure, saveSure, sureNote, type Sureness } from "../effective/confidence.ts";
import { SurePick } from "../effective/SurePick.tsx";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { track } from "../lib/usage.ts";
import { canUse } from "../premium/features.ts";
import { usePremium } from "../premium/license.ts";
import { thptTopicName } from "../thpt/exam2025.ts";
import { loadReview, requeueCard, saveReview } from "../thpt/review.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

const clockNow = (): number => Date.now();

/** /on-tron: tám câu trộn chủ đề mỗi ngày, có câu chống quên. Premium làm đủ, các gói khác thử hai câu. */
export function MixPage() {
  const lang = useLang();
  const premium = usePremium();
  const full = canUse(premium, "mix");
  const [now] = useState(clockNow);
  const day = dayKey(now);
  const [keep, setKeep] = useState(loadKeep);
  // Bộ câu lập lần đầu mở trang trong ngày rồi ghi lại, để trả lời câu chống quên không làm đổi bộ câu.
  const [start] = useState<{ items: MixItem[]; mix: MixDay }>(() => {
    const stored = loadMixDay(day);
    const kept = savedMix(stored);
    if (kept) return { items: kept, mix: stored };
    const built = buildMix(day, loadReview(), loadFaded(), loadKeep(), now);
    const mix = withItems(stored, built);
    saveMixDay(mix);
    return { items: built, mix };
  });
  const items = start.items;
  const [mix, setMix] = useState(start.mix);
  const [picked, setPicked] = useState<number | null>(null);
  const [sure, setSure] = useState<Sureness | null>(null);
  useEffect(() => {
    document.title = t(lang, "Ôn trộn hằng ngày · Bàn Toán", "Daily mixed review · Bàn Toán");
  }, [lang]);

  const answered = items.filter((item) => mix.answers[item.question.id] !== undefined);
  const limit = full ? items.length : Math.min(MIX_PREVIEW, items.length);
  const current = items.find((item) => mix.answers[item.question.id] === undefined);
  const index = current ? items.indexOf(current) : items.length;
  const locked = !full && index >= limit;
  const right = answered.filter((item) => mix.answers[item.question.id]).length;
  const keepCount = items.filter((item) => item.keep).length;

  function answer(at: number) {
    if (!current || picked !== null) return;
    const ok = at === current.question.answer;
    const stamp = clockNow();
    setPicked(at);
    if (sure) saveSure(noteSure(loadSure(), { id: current.question.id, sure: sure === "sure", right: ok, at: stamp }));
    if (current.keep) {
      const next = answerKeep(keep, current.question.id, ok, stamp);
      setKeep(next);
      saveKeep(next);
    }
    if (!ok) saveReview(requeueCard(loadReview(), { id: current.question.id, kind: "mcq", topic: current.question.topic }, stamp));
    if (answered.length === 0) track({ event: "feature", feature: "mix", tier: premium.kind === "active" ? premium.tier : "free" });
  }

  function next() {
    if (!current || picked === null) return;
    const saved = { ...mix, answers: { ...mix.answers, [current.question.id]: picked === current.question.answer } };
    setMix(saved);
    saveMixDay(saved);
    setPicked(null);
    setSure(null);
    window.scrollTo(0, 0);
  }

  return (
    <PageFrame
      kicker={t(lang, "Premium · Học hiệu quả", "Premium · Learn well")}
      title={t(lang, "Ôn trộn hằng ngày", "Daily mixed review")}
      lead={t(
        lang,
        "Tám câu mỗi ngày, trộn các chủ đề bạn đã gặp, không ghi tên chủ đề. Bạn phải tự nhận ra dạng bài và chọn cách làm, như trong phòng thi. Câu đã thuộc ở Ôn lỗi sai quay lại sau 30 và 60 ngày để không quên trước ngày thi; câu sai tự về lại Ôn lỗi sai.",
        "Eight questions a day, mixing the topics you have met, with no topic label. You have to recognise the type and pick the method, as in the exam room. Questions you learned in Mistake review come back after 30 and 60 days so they are not forgotten before exam day; missed ones go back to Mistake review.",
      )}
    >
      <p className="lecture-note mix-progress">
        {t(lang, `Hôm nay: ${answered.length}/${items.length} câu, đúng ${right}`, `Today: ${answered.length} of ${items.length}, ${right} right`)}
        {keepCount > 0 ? t(lang, ` · ${keepCount} câu chống quên`, ` · ${keepCount} keep-fresh questions`) : ""}
      </p>
      {current && !locked ? (
        <section className="review-card" aria-labelledby="mix-q">
          <p className="lecture-note">
            {t(lang, `Câu ${index + 1}/${items.length}`, `Question ${index + 1} of ${items.length}`)}
            {current.keep ? t(lang, " · câu đã thuộc, kiểm tra chống quên", " · learned before, keep-fresh check") : ""}
          </p>
          <h2 id="mix-q" className="review-prompt"><MathText text={promptOf(current.question, lang)} /></h2>
          <SurePick value={sure} onPick={setSure} disabled={picked !== null} />
          <div className="choices" role="group" aria-label={t(lang, "Lựa chọn", "Choices")}>
            {current.question.choices.map((choice, at) => {
              const mark = picked === null ? "" : at === current.question.answer ? " is-right" : at === picked ? " is-wrong" : "";
              return (
                <button key={at} type="button" className={`choice${mark}`} disabled={picked !== null} onClick={() => answer(at)}>
                  <span className="key">{String.fromCharCode(65 + at)}</span>
                  <span className="choice-body"><MathText text={choice} /></span>
                </button>
              );
            })}
          </div>
          {picked !== null ? (
            <div className={`review-verdict ${picked === current.question.answer ? "is-right" : "is-wrong"}`} role="status">
              <p>
                <b>{picked === current.question.answer ? t(lang, "Đúng.", "Right.") : t(lang, "Chưa đúng.", "Not yet.")}</b>{" "}
                {t(lang, "Câu này thuộc: ", "This was: ")}{thptTopicName(current.question.topic)[lang === "en" ? "en" : "vi"]}.
                {picked === current.question.answer
                  ? current.keep ? t(lang, " Vẫn nhớ, câu này hẹn lần sau xa hơn.", " Still remembered; it comes back later.") : ""
                  : t(lang, " Câu này đã vào Ôn lỗi sai, hẹn ngày mai.", " It is now in Mistake review, due tomorrow.")}
              </p>
              {sureNote(lang, sure, picked === current.question.answer, false) ? <p className="sure-note">{sureNote(lang, sure, picked === current.question.answer, false)}</p> : null}
              <ol className="steps">{stepsOf(current.question, lang).map((step) => <li key={step}><MathText text={step} /></li>)}</ol>
              <p><button type="button" className="pay-btn" onClick={next}>{index + 1 < items.length ? t(lang, "Câu tiếp", "Next question") : t(lang, "Xong hôm nay", "Done for today")}</button></p>
            </div>
          ) : null}
        </section>
      ) : locked ? (
        <p className="pay-card">
          <b>{t(lang, `Bạn đã làm ${limit} câu thử hôm nay.`, `You have done today's ${limit} trial questions.`)}</b>
          <span>{premium.kind === "checking"
            ? t(lang, " Đang kiểm mã gói…", " Checking your plan key…")
            : t(lang, ` Premium mở đủ ${items.length} câu mỗi ngày và các câu chống quên.`, ` Premium opens all ${items.length} questions a day and the keep-fresh checks.`)}</span>{" "}
          {premium.kind === "checking" ? null : <A href="/nang-cap?goi=premium">{t(lang, "Xem Premium", "See Premium")}</A>}
        </p>
      ) : (
        <p className="pay-card is-on" role="status">
          <b>{t(lang, `Xong ôn trộn hôm nay: đúng ${right}/${items.length}.`, `Today's mixed review is done: ${right} of ${items.length} right.`)}</b>
          <span>{t(lang, " Mai có bộ câu mới.", " A new set comes tomorrow.")}</span>{" "}
          <A href="/on-loi-sai">{t(lang, "Ôn lỗi sai", "Mistake review")}</A>
        </p>
      )}
      <p><A href="/bai-mau">{t(lang, "Bài mẫu rồi tự làm", "Worked examples")}</A>{" · "}<A href="/thi-thu">{t(lang, "Làm đề thi thử", "Take a mock paper")}</A></p>
    </PageFrame>
  );
}
