import katex from "katex";
import { useEffect, useMemo, useState } from "react";
import "../effective/effective.css";
import { deckStats, FORMULA_CARDS, gradeCard, GROUPS, loadDeck, saveDeck, todayCards, type CardDeck } from "../effective/formulaCards.ts";
import { dayKey } from "../effective/mix.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { track } from "../lib/usage.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

const clockNow = (): number => Date.now();
const BY_ID = new Map(FORMULA_CARDS.map((card) => [card.id, card]));

function Tex({ tex }: { tex: string }) {
  const html = useMemo(() => katex.renderToString(tex, { throwOnError: false, displayMode: true }), [tex]);
  return <div className="tex-block" dangerouslySetInnerHTML={{ __html: html }} />;
}

/** /the-cong-thuc: nhớ lại công thức từ tên, rồi xem và tự chấm. Miễn phí cho mọi người. */
export function FormulaCardsPage() {
  const lang = useLang();
  const [deck, setDeck] = useState<CardDeck>(loadDeck);
  const [now] = useState(clockNow);
  const day = dayKey(now);
  // Hàng thẻ lập khi mở trang hoặc đổi nhóm; thẻ chưa nhớ quay lại cuối hàng một lần.
  const [queue, setQueue] = useState(() => todayCards(deck, day, now).map((card) => card.id));
  const [retried, setRetried] = useState<string[]>([]);
  const [shown, setShown] = useState(false);
  const [done, setDone] = useState(0);
  useEffect(() => {
    document.title = t(lang, "Thẻ công thức · Bàn Toán", "Formula cards · Bàn Toán");
  }, [lang]);

  const currentId = queue[0];
  const current = currentId ? BY_ID.get(currentId) ?? null : null;
  const stats = deckStats(deck);

  function grade(remembered: boolean) {
    if (!currentId) return;
    const next = gradeCard(deck, currentId, remembered, day, clockNow());
    setDeck(next);
    saveDeck(next);
    const rest = queue.slice(1);
    if (!remembered && !retried.includes(currentId)) {
      setRetried([...retried, currentId]);
      setQueue([...rest, currentId]);
    } else {
      setQueue(rest);
    }
    if (done === 0) track({ event: "feature", feature: "cards" });
    setDone((value) => value + 1);
    setShown(false);
  }

  function toggle(group: string) {
    const groups = deck.groups.includes(group) ? deck.groups.filter((item) => item !== group) : [...deck.groups, group];
    const next = { ...deck, groups };
    setDeck(next);
    saveDeck(next);
    setQueue(todayCards(next, day, now).map((card) => card.id));
    setShown(false);
  }

  return (
    <PageFrame
      kicker={t(lang, "Học hiệu quả · Miễn phí", "Learn well · Free")}
      title={t(lang, "Thẻ công thức", "Formula cards")}
      lead={t(
        lang,
        "Thấy tên công thức, tự viết lại ra giấy, rồi mới xem. Tự nhớ lại giúp nhớ lâu hơn đọc lại nhiều lần. Thẻ nhớ được hẹn lại sau 1, 3, 7 rồi 21 ngày; thẻ chưa nhớ quay lại ngay cuối buổi và ngày mai. Mỗi ngày thêm tối đa 5 thẻ mới.",
        "See the formula's name, write it down from memory, then look. Recalling keeps it longer than rereading. Cards you remember come back after 1, 3, 7 and then 21 days; ones you miss come back at the end of the session and tomorrow. Up to 5 new cards a day.",
      )}
    >
      <p className="lecture-note">
        {t(lang, `Đang học ${stats.learning}, đã thuộc ${stats.learned}, trong ${stats.total} công thức đã chọn.`, `Learning ${stats.learning}, learned ${stats.learned}, of ${stats.total} chosen formulas.`)}
      </p>
      {current ? (
        <section className="review-card" aria-labelledby="fc-name">
          <p className="lecture-note">{current.group}{" · "}{t(lang, `còn ${queue.length} thẻ hôm nay`, `${queue.length} cards left today`)}</p>
          <h2 id="fc-name" className="review-prompt"><MathText text={lang === "en" && current.nameEn ? current.nameEn : current.name} /></h2>
          {shown ? (
            <>
              <Tex tex={current.tex} />
              {current.note ? <p className="lecture-note"><MathText text={lang === "en" && current.noteEn ? current.noteEn : current.note} /></p> : null}
              <p className="fc-grade">
                <button type="button" className="pay-btn" onClick={() => grade(true)}>{t(lang, "Mình đã nhớ đúng", "I had it right")}</button>{" "}
                <button type="button" className="text-btn" onClick={() => grade(false)}>{t(lang, "Chưa nhớ", "Not yet")}</button>
              </p>
            </>
          ) : (
            <>
              <p>{t(lang, "Viết công thức ra giấy, kèm điều kiện dùng nếu có.", "Write the formula on paper, with its conditions if any.")}</p>
              <p><button type="button" className="pay-btn" onClick={() => setShown(true)}>{t(lang, "Xem công thức", "Show the formula")}</button></p>
            </>
          )}
        </section>
      ) : (
        <p className="pay-card is-on" role="status">
          <b>{done > 0 ? t(lang, "Xong thẻ hôm nay.", "Today's cards are done.") : t(lang, "Hôm nay không còn thẻ nào.", "No cards left today.")}</b>
          <span>{t(lang, " Mai có thẻ đến hạn và thẻ mới.", " Tomorrow brings due cards and new ones.")}</span>{" "}
          <A href="/so-cong-thuc">{t(lang, "Mở Sổ công thức", "Open the formula book")}</A>
        </p>
      )}
      <details className="fc-groups">
        <summary>{t(lang, "Chọn nhóm công thức", "Choose formula groups")}</summary>
        <div className="cause-pick" role="group" aria-label={t(lang, "Nhóm công thức", "Formula groups")}>
          {GROUPS.map((group) => (
            <button key={group} type="button" className="text-btn" aria-pressed={deck.groups.includes(group)} onClick={() => toggle(group)}>{group}</button>
          ))}
        </div>
      </details>
    </PageFrame>
  );
}
