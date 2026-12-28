import katex from "katex";
import { useEffect, useMemo, useState } from "react";
import { choiceOrder, LEVEL_LABEL, whyById, WHY_FORMULAS, type WhyFormula } from "../content/whyFormula.ts";
import { parseNumericAnswer } from "../lib/parseNumericAnswer.ts";
import { A } from "../lib/route.tsx";
import { useRoute } from "../lib/useRoute.ts";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

type Text = { vi: string; en: string };

/** Vì sao công thức đúng: danh sách, hoặc một công thức để tự dựng lại khi có ?f=. */
export function WhyPage() {
  const lang = useLang();
  const { search } = useRoute();
  const id = new URLSearchParams(search).get("f") ?? "";
  const item = whyById[id];
  useEffect(() => {
    document.title = item
      ? `${lang === "en" ? item.name.en : item.name.vi} · ${t(lang, "Vì sao đúng", "Why it is true")} · Bàn Toán`.replace(/\$/g, "")
      : t(lang, "Vì sao công thức đúng · Bàn Toán", "Why formulas are true · Bàn Toán");
  }, [item, lang]);
  if (item) return <Derive key={item.id} item={item} />;
  return (
    <PageFrame
      kicker={t(lang, "Tư duy", "Thinking")}
      title={t(lang, "Vì sao công thức đúng", "Why formulas are true")}
      lead={t(
        lang,
        "Học thuộc công thức thì dễ quên, còn hiểu vì sao nó đúng thì quên lúc nào cũng dựng lại được. Mỗi bài dưới đây bắt đầu bằng một hình ảnh dễ hiểu, rồi bạn tự chọn từng bước để đi tới công thức.",
        "A memorised formula is easy to forget; one you understand you can rebuild any time. Each one below starts from a simple picture, and you choose each step on the way to the formula.",
      )}
    >
      {(["thcs", "thpt"] as const).map((level) => (
        <section key={level} className="stream">
          <h2>{t(lang, LEVEL_LABEL[level].vi, LEVEL_LABEL[level].en)}</h2>
          <div className="study-list">
            {WHY_FORMULAS.filter((f) => f.level === level).map((f) => (
              <A key={f.id} className="study-card" href={`/vi-sao?f=${f.id}`}>
                <span>
                  <strong><MathText text={lang === "en" ? f.name.en : f.name.vi} /></strong>
                  <small className="lecture-note"><Tex tex={f.tex} inline /></small>
                </span>
                <span aria-hidden="true">→</span>
              </A>
            ))}
          </div>
        </section>
      ))}
      <p className="note">
        {t(lang, "Muốn luyện tính không cần máy tính? ", "Want to practise without a calculator? ")}
        <A href="/khong-may-tinh">{t(lang, "Vào vòng không máy tính", "Try a no-calculator round")}</A>.
      </p>
    </PageFrame>
  );
}

/** Một công thức: chuyện mở đầu, các bước tự chọn, thử bằng số, nói lại bằng lời của mình. */
function Derive({ item }: { item: WhyFormula }) {
  const lang = useLang();
  const en = lang === "en";
  const say = (text: Text) => (en ? text.en : text.vi);
  const [done, setDone] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [slips, setSlips] = useState(0);
  const finished = done >= item.steps.length;
  const current = item.steps[done];
  const order = useMemo(() => (current ? choiceOrder(item.id, done) : [0, 1, 2]), [current, item.id, done]);

  const choose = (slot: number) => {
    if (!current) return;
    if (slot === 0) {
      setDone(done + 1);
      setPicked([]);
    } else if (!picked.includes(slot)) {
      setPicked([...picked, slot]);
      setSlips(slips + 1);
    }
  };

  return (
    <PageFrame
      kicker={<A href="/vi-sao">{t(lang, "Vì sao công thức đúng", "Why formulas are true")}</A>}
      title={<MathText text={say(item.name)} />}
    >
      <section className="tool-card derive-goal">
        <p className="note">{t(lang, "Đích đến", "Where we are going")}</p>
        <Tex tex={item.tex} />
        <p><MathText text={say(item.story)} /></p>
      </section>

      <ol className="derive-steps">
        {item.steps.slice(0, done).map((s, i) => (
          <li key={i} className="tool-card derive-done">
            <p className="note"><MathText text={say(s.ask)} /></p>
            <p><b><MathText text={say(s.right)} /></b></p>
            <p className="lecture-note"><MathText text={say(s.because)} /></p>
          </li>
        ))}
      </ol>

      {current ? (
        <section className="tool-card" aria-live="polite">
          <h2>{t(lang, `Bước ${done + 1} trên ${item.steps.length}`, `Step ${done + 1} of ${item.steps.length}`)}</h2>
          <p><MathText text={say(current.ask)} /></p>
          <p className="note">{t(lang, "Tự nghĩ trước, rồi chọn bước bạn cho là đúng. Chọn sai cũng được: bạn sẽ thấy vì sao nó sai.", "Think first, then pick the step you believe is right. A wrong pick is fine: you will see why it fails.")}</p>
          <div className="choices" role="group" aria-label={t(lang, "Bước tiếp theo", "Next step")}>
            {order.map((slot, k) => {
              const text = slot === 0 ? current.right : current.wrong[slot - 1]!.text;
              const wrongPicked = slot !== 0 && picked.includes(slot);
              return (
                <button key={slot} type="button" className={`choice${wrongPicked ? " is-wrong" : ""}`} disabled={wrongPicked} onClick={() => choose(slot)}>
                  <span className="key">{String.fromCharCode(65 + k)}</span>
                  <span className="choice-body"><MathText text={say(text)} /></span>
                </button>
              );
            })}
          </div>
          {picked.map((slot) => (
            <p key={slot} className="note derive-why-wrong"><MathText text={say(current.wrong[slot - 1]!.why)} /></p>
          ))}
        </section>
      ) : null}

      {finished ? <Finish item={item} slips={slips} /> : null}
    </PageFrame>
  );
}

function Finish({ item, slips }: { item: WhyFormula; slips: number }) {
  const lang = useLang();
  const en = lang === "en";
  const say = (text: Text) => (en ? text.en : text.vi);
  const [raw, setRaw] = useState("");
  const [tried, setTried] = useState(false);
  const [words, setWords] = useState("");
  const [ticks, setTicks] = useState<boolean[]>(() => item.ideas.map(() => false));
  const value = parseNumericAnswer(raw);
  const right = value !== null && Math.abs(value - item.tryIt.answer) < 1e-6;
  const wrote = words.trim().length >= 20;
  return (
    <>
      <section className="tool-card">
        <h2>{t(lang, "Bạn vừa tự dựng lại công thức", "You just rebuilt the formula yourself")}</h2>
        <Tex tex={item.tex} />
        <p className="note">
          {slips === 0
            ? t(lang, "Không chọn sai bước nào.", "No wrong step picked.")
            : t(lang, `Bạn đã thử ${slips} bước sai và thấy vì sao chúng sai. Đó cũng là học.`, `You tried ${slips} wrong step${slips === 1 ? "" : "s"} and saw why they fail. That counts as learning too.`)}
        </p>
      </section>

      <section className="tool-card">
        <h2>{t(lang, "Thử bằng số", "Test it with numbers")}</h2>
        <p><MathText text={say(item.tryIt.ask)} /></p>
        <form className="derive-try" onSubmit={(event) => { event.preventDefault(); setTried(true); }}>
          <input value={raw} inputMode="decimal" onChange={(event) => { setRaw(event.target.value); setTried(false); }} aria-label={t(lang, "Đáp số của bạn", "Your answer")} />
          <button type="submit">{t(lang, "Kiểm", "Check")}</button>
        </form>
        {tried ? (
          <p className={right ? "derive-ok" : "derive-bad"} role="status">
            {right ? t(lang, "Đúng rồi. ", "Right. ") : t(lang, "Chưa đúng. ", "Not yet. ")}
            <MathText text={say(item.tryIt.explain)} />
          </p>
        ) : null}
      </section>

      <section className="tool-card">
        <h2>{t(lang, "Nói lại bằng lời của bạn", "Say it in your own words")}</h2>
        <p className="note">{t(lang, "Giải thích cho một bạn cùng lớp vì sao công thức đúng, như đang nói chuyện. Viết xong mới mở danh sách ý chính để tự soát.", "Explain to a classmate why the formula is true, as if talking. Write first, then open the key ideas to check yourself.")}</p>
        <label className="think-draft">
          <span>{t(lang, "Lời giải thích của bạn", "Your explanation")}</span>
          <textarea value={words} rows={4} maxLength={1200} onChange={(event) => setWords(event.target.value)} />
        </label>
        {wrote ? (
          <fieldset className="derive-ideas">
            <legend>{t(lang, "Bạn đã nói được những ý này chưa?", "Did you cover these ideas?")}</legend>
            {item.ideas.map((idea, i) => (
              <label key={i}>
                <input type="checkbox" checked={ticks[i] ?? false} onChange={(event) => setTicks(ticks.map((v, k) => (k === i ? event.target.checked : v)))} />
                <MathText text={say(idea)} />
              </label>
            ))}
            {ticks.every(Boolean) ? <p className="derive-ok">{t(lang, "Bạn đã giải thích đủ ý. Giờ bạn có thể dạy lại cho người khác.", "You covered every idea. You could now teach it to someone else.")}</p> : null}
          </fieldset>
        ) : (
          <p className="note">{t(lang, "Viết ít nhất một câu thì danh sách ý chính sẽ hiện ra.", "Write at least a sentence and the key ideas will appear.")}</p>
        )}
      </section>

      <section className="tool-card">
        <h2>{t(lang, "Lỡ quên thì sao?", "What if you forget?")}</h2>
        <p><MathText text={say(item.rebuild)} /></p>
        <p className="note"><A href="/vi-sao">{t(lang, "Chọn công thức khác", "Pick another formula")}</A> · <A href="/so-cong-thuc">{t(lang, "Về sổ công thức", "Back to the formula book")}</A></p>
      </section>
    </>
  );
}

function Tex({ tex, inline }: { tex: string; inline?: boolean }) {
  const html = useMemo(() => katex.renderToString(tex, { throwOnError: false, displayMode: !inline }), [tex, inline]);
  return inline ? <span dangerouslySetInnerHTML={{ __html: html }} /> : <div className="tex-block" dangerouslySetInnerHTML={{ __html: html }} />;
}
