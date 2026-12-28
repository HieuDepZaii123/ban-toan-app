import { useState } from "react";
import type { Lang } from "../lib/math.ts";
import { t } from "../lib/text.ts";
import { theoremsFor, type Bi, type BoPractice, type Reasoned, type TheoremReasoning as Item } from "../content/reasoning/theorems.ts";
import { MathText } from "../ui/MathText.tsx";
import { useLang } from "../ui/useLang.ts";
import "./theoremReasoning.css";

const pick = (lang: Lang, text: Bi) => (lang === "en" ? text.en : text.vi);

/** "**từ khóa**: giải thích" → từ khóa in đậm, phần còn lại dựng công thức như thường. */
function Worded({ text }: { text: string }) {
  const m = /^\*\*(.+?)\*\*:?\s*([\s\S]*)$/.exec(text);
  if (!m) return <MathText text={text} />;
  return <><strong><MathText text={m[1]!} /></strong>: <MathText text={m[2]!} /></>;
}

function Steps({ steps, lang }: { steps: Reasoned[]; lang: Lang }) {
  return (
    <ol className="tr-steps">
      {steps.map((step, i) => (
        <li key={i}>
          <MathText text={pick(lang, step.say)} />
          <span className="tr-why"><MathText text={pick(lang, step.why)} /></span>
        </li>
      ))}
    </ol>
  );
}

/** Hình vuông cạnh a + b ghép từ bốn hình chữ nhật a × b và lỗ hổng (a − b)². */
function AmGmFigure({ lang }: { lang: Lang }) {
  const [a, setA] = useState(7);
  const [b, setB] = useState(3);
  const s = a + b, S = 220, P = 10, k = s > 0 ? S / s : 0, A = a * k, B = b * k;
  const gap = (a - b) ** 2;
  const fmt = (x: number) => x.toLocaleString(lang === "en" ? "en-GB" : "vi-VN", { maximumFractionDigits: 2 });
  const rects: [number, number, number, number][] = [[P, P, A, B], [P + A, P, B, A], [P + B, P + A, A, B], [P, P + B, B, A]];
  return (
    <div className="tr-figure">
      <svg viewBox="0 0 240 240" role="img" aria-label={t(lang, `Hình vuông cạnh ${fmt(s)} gồm bốn hình chữ nhật và lỗ hổng diện tích ${fmt(gap)}`, `A square of side ${fmt(s)} made of four rectangles and a hole of area ${fmt(gap)}`)}>
        <rect x={P} y={P} width={S} height={S} className="tr-square" />
        {s > 0 && rects.map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} className="tr-rect" />)}
        {s > 0 && gap > 0 && <rect x={P + Math.min(A, B)} y={P + Math.min(A, B)} width={Math.abs(A - B)} height={Math.abs(A - B)} className="tr-hole" />}
      </svg>
      <div className="tr-controls">
        <label>{t(lang, "Cạnh a", "Side a")} <span className="tr-val">{fmt(a)}</span>
          <input type="range" aria-label={t(lang, "Cạnh a", "Side a")} min={0} max={12} step={0.5} value={a} onChange={(e) => setA(Number(e.target.value))} />
        </label>
        <label>{t(lang, "Cạnh b", "Side b")} <span className="tr-val">{fmt(b)}</span>
          <input type="range" aria-label={t(lang, "Cạnh b", "Side b")} min={0} max={12} step={0.5} value={b} onChange={(e) => setB(Number(e.target.value))} />
        </label>
        <p className="tr-big" aria-live="polite">{fmt(s * s)} = {fmt(4 * a * b)} + {fmt(gap)}</p>
        <p className="tr-note"><MathText text="$(a+b)^2=4ab+(a-b)^2$" /></p>
        <p className="tr-note">{s === 0
          ? t(lang, "Cả hai cạnh bằng 0, hai vế cùng bằng 0.", "Both sides are 0, so both totals are 0.")
          : gap === 0
            ? t(lang, "a = b: lỗ hổng biến mất. Đây là dấu bằng.", "a = b: the hole is gone. This is equality.")
            : t(lang, `Lỗ hổng còn ${fmt(gap)}, nên trung bình cộng ${fmt(s / 2)} lớn hơn trung bình nhân ${fmt(Math.sqrt(a * b))}.`, `The hole is ${fmt(gap)}, so the mean ${fmt(s / 2)} beats the geometric mean ${fmt(Math.sqrt(a * b))}.`)}</p>
      </div>
    </div>
  );
}

const LETTERS = ["A", "B", "C", "D"] as const;

function Practice({ practice, lang, id }: { practice: BoPractice; lang: Lang; id: string }) {
  const [mcq, setMcq] = useState<number | null>(null);
  const [tf, setTf] = useState<(boolean | null)[]>([null, null, null, null]);
  const [tfShown, setTfShown] = useState(false);
  const [short, setShort] = useState("");
  const [shortShown, setShortShown] = useState(false);
  const right = practice.tf.items.filter((item, i) => tf[i] === item.truth).length;
  const value = Number(short.trim().replace(/\s/g, "").replace(",", "."));
  const shortOk = short.trim() !== "" && Math.abs(value - practice.short.answer) < 1e-9;
  return (
    <div className="tr-practice">
      <div className="tr-q">
        <p className="tr-part">{t(lang, "Phần I · Trắc nghiệm nhiều phương án", "Part I · Multiple choice")}</p>
        <p><MathText text={pick(lang, practice.mcq.q)} /></p>
        <div className="tr-opts" role="group" aria-label={t(lang, "Bốn phương án", "Four options")}>
          {practice.mcq.options.map((option, i) => (
            <button type="button" key={i} aria-pressed={mcq === i} onClick={() => setMcq(i)}>{LETTERS[i]}. <MathText text={option} /></button>
          ))}
        </div>
        {mcq !== null && (
          <p className={mcq === practice.mcq.answer ? "tr-fb is-good" : "tr-fb is-bad"} role="status">
            {mcq === practice.mcq.answer ? t(lang, "Đúng. ", "Correct. ") : t(lang, `Chưa đúng, đáp án là ${LETTERS[practice.mcq.answer]}. `, `Not quite; the answer is ${LETTERS[practice.mcq.answer]}. `)}
            <MathText text={pick(lang, practice.mcq.why)} />
          </p>
        )}
      </div>
      <div className="tr-q">
        <p className="tr-part">{t(lang, "Phần II · Đúng sai", "Part II · True or false")}</p>
        <p><MathText text={pick(lang, practice.tf.stem)} /></p>
        {practice.tf.items.map((item, i) => (
          <div className="tr-tf" key={i}>
            <p>{"abcd"[i]}) <MathText text={pick(lang, item.text)} /></p>
            <span role="group" aria-label={t(lang, `Ý ${"abcd"[i]}`, `Statement ${"abcd"[i]}`)}>
              {[true, false].map((v) => (
                <button type="button" key={String(v)} aria-pressed={tf[i] === v} onClick={() => { const next = [...tf]; next[i] = v; setTf(next); setTfShown(false); }}>
                  {v ? t(lang, "Đúng", "True") : t(lang, "Sai", "False")}
                </button>
              ))}
            </span>
            {tfShown && <p className={tf[i] === item.truth ? "tr-fb is-good" : "tr-fb is-bad"}><MathText text={pick(lang, item.why)} /></p>}
          </div>
        ))}
        <button type="button" className="text-btn" onClick={() => setTfShown(true)} disabled={tf.some((v) => v === null)}>{t(lang, "Kiểm tra", "Check")}</button>
        {tfShown && <p className="tr-fb" role="status">{t(lang, `Bạn đúng ${right}/4 ý.`, `You got ${right} of 4.`)}</p>}
      </div>
      <div className="tr-q">
        <p className="tr-part">{t(lang, "Phần III · Trả lời ngắn", "Part III · Short answer")}</p>
        <p><MathText text={pick(lang, practice.short.q)} /></p>
        <div className="tr-short">
          <input id={`tr-short-${id}`} inputMode="decimal" value={short} aria-label={t(lang, "Đáp số", "Answer")} onChange={(e) => { setShort(e.target.value); setShortShown(false); }} />
          <button type="button" className="text-btn" onClick={() => setShortShown(true)} disabled={!short.trim()}>{t(lang, "Kiểm tra", "Check")}</button>
        </div>
        {shortShown && (
          <p className={shortOk ? "tr-fb is-good" : "tr-fb is-bad"} role="status">
            {shortOk ? t(lang, "Đúng. ", "Correct. ") : t(lang, "Chưa đúng. ", "Not quite. ")}<MathText text={pick(lang, practice.short.why)} />
          </p>
        )}
      </div>
    </div>
  );
}

function OneTheorem({ item, lang }: { item: Item; lang: Lang }) {
  return (
    <details className="theorem-reasoning">
      <summary>
        <span className="tr-kicker">{t(lang, "Định lý có lý do", "A theorem, with reasons")}</span>
        <MathText text={pick(lang, item.title)} />
      </summary>
      <h3>{t(lang, "1. Thấy", "1. See it")}</h3>
      <p><MathText text={pick(lang, item.see)} /></p>
      {item.figure === "am-gm" && <AmGmFigure lang={lang} />}
      <h3>{t(lang, "2. Nói chính xác", "2. Say it exactly")}</h3>
      <div className="tr-statement"><MathText text={pick(lang, item.statement)} /></div>
      <ul>{item.words.map((w, i) => <li key={i}><Worded text={pick(lang, w)} /></li>)}</ul>
      <h3>{t(lang, "3. Chứng minh", "3. Prove it")}</h3>
      <Steps steps={item.proof} lang={lang} />
      <p className="tr-bridge"><MathText text={pick(lang, item.bridge)} /></p>
      <h3>{t(lang, "4. Dùng", "4. Use it")}</h3>
      <p><strong><MathText text={pick(lang, item.example.title)} /></strong></p>
      <Steps steps={item.example.steps} lang={lang} />
      <p className="tr-label">{t(lang, "Lỗi hay gặp", "Common mistakes")}</p>
      <ul className="tr-traps">{item.traps.map((trap, i) => <li key={i}><MathText text={pick(lang, trap)} /></li>)}</ul>
      <p className="tr-label">{t(lang, "Luyện theo cấu trúc đề thi tốt nghiệp THPT", "Practice in the graduation exam format")}</p>
      <Practice practice={item.practice} lang={lang} id={item.topic} />
    </details>
  );
}

/** Định lý của chuyên đề, trình bày theo bốn bước: thấy, nói chính xác, chứng minh, dùng. */
export function TheoremReasoningList({ topicId }: { topicId: string }) {
  const lang = useLang();
  const items = theoremsFor(topicId);
  if (!items.length) return null;
  return <section className="tr-list" aria-label={t(lang, "Định lý có lý do", "Theorems with reasons")}>
    {items.map((item) => <OneTheorem key={item.title.vi} item={item} lang={lang} />)}
  </section>;
}
