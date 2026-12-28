import { useEffect, useState } from "react";
import { makeRound, sameNumber, type MentalItem, type NoCalcItem, type NoCalcLevel, type SanityItem } from "../content/noCalc.ts";
import { parseNumericAnswer } from "../lib/parseNumericAnswer.ts";
import { freshSeed } from "../lib/prng.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";

type Text = { vi: string; en: string };
/** Kết quả một câu: đoán cỡ đúng không (null khi không có bước đoán), và câu trả lời đúng không. */
type Result = { guess: boolean | null; right: boolean; kind: NoCalcItem["kind"] };

/** Vòng 10 câu không máy tính: đoán cỡ trước, tính nhẩm bằng một ý hay, và soát số máy tính hiện ra. */
export function NoCalcPage() {
  const lang = useLang();
  const [level, setLevel] = useState<NoCalcLevel>("thcs");
  const [seed, setSeed] = useState(() => freshSeed());
  const [round, setRound] = useState<NoCalcItem[]>(() => makeRound(seed, "thcs"));
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  useEffect(() => {
    document.title = t(lang, "Không máy tính · Bàn Toán", "No calculator · Bàn Toán");
  }, [lang]);

  const restart = (nextLevel: NoCalcLevel) => {
    const next = freshSeed();
    setLevel(nextLevel);
    setSeed(next);
    setRound(makeRound(next, nextLevel));
    setIndex(0);
    setResults([]);
  };
  const item = round[index];
  const finished = index >= round.length;

  return (
    <PageFrame
      kicker={t(lang, "Tư duy", "Thinking")}
      title={t(lang, "Vòng không máy tính", "No-calculator round")}
      lead={t(
        lang,
        "Máy tính bấm nhanh nhưng không biết nghĩ. Mười câu dưới đây cần một ý hay chứ không cần bấm máy: đoán cỡ đáp số trước, tính nhẩm, và tập nhận ra khi máy tính hiện một con số vô lý.",
        "A calculator is fast but cannot think. These ten questions need a good idea rather than button pressing: guess the size first, work it out in your head, and learn to spot when a calculator shows something absurd.",
      )}
    >
      <div className="chips" role="group" aria-label={t(lang, "Cấp học", "Level")}>
        {(["thcs", "thpt"] as const).map((l) => (
          <button key={l} type="button" aria-pressed={level === l} onClick={() => restart(l)}>
            {l === "thcs" ? t(lang, "Lớp 6–9", "Grades 6–9") : t(lang, "Lớp 10–12", "Grades 10–12")}
          </button>
        ))}
      </div>
      {!finished ? (
        <p className="note" role="status">{t(lang, `Câu ${index + 1} trên ${round.length}. Cất máy tính đi nhé, giấy nháp thì được.`, `Question ${index + 1} of ${round.length}. Put the calculator away; scrap paper is fine.`)}</p>
      ) : null}
      {item ? (
        item.kind === "mental" ? (
          <Mental key={`${seed}-${index}`} item={item} onDone={(r) => setResults([...results, r])} onNext={() => setIndex(index + 1)} />
        ) : (
          <Sanity key={`${seed}-${index}`} item={item} onDone={(r) => setResults([...results, r])} onNext={() => setIndex(index + 1)} />
        )
      ) : (
        <Summary results={results} onAgain={() => restart(level)} />
      )}
    </PageFrame>
  );
}

function Mental({ item, onDone, onNext }: { item: MentalItem; onDone: (r: Result) => void; onNext: () => void }) {
  const lang = useLang();
  const say = (text: Text) => (lang === "en" ? text.en : text.vi);
  const [guess, setGuess] = useState<number | null>(null);
  const [raw, setRaw] = useState("");
  const [checked, setChecked] = useState<boolean | null>(null);
  const needsGuess = item.guess !== null && guess === null;
  const value = parseNumericAnswer(raw);
  const submit = () => {
    if (value === null) return;
    const right = sameNumber(value, item.answer);
    setChecked(right);
    onDone({ guess: item.guess ? guess === item.guess.right : null, right, kind: "mental" });
  };
  return (
    <section className="tool-card nocalc-card">
      <p className="nocalc-prompt"><MathText text={say(item.prompt)} /></p>
      {item.guess ? (
        <div>
          <p><b>{t(lang, "Bước 1.", "Step 1.")}</b> {say(item.guess.ask)}</p>
          <div className="chips" role="group" aria-label={say(item.guess.ask)}>
            {item.guess.options.map((option, i) => {
              const state = guess === null ? "" : i === item.guess!.right ? " is-right" : i === guess ? " is-wrong" : "";
              return (
                <button key={option.vi} type="button" className={`choice${state}`} aria-pressed={guess === i} disabled={guess !== null} onClick={() => setGuess(i)}>
                  {say(option)}
                </button>
              );
            })}
          </div>
          {guess !== null ? (
            <p className="note" role="status">
              {guess === item.guess.right
                ? t(lang, "Đoán đúng cỡ. Giờ tính cho chính xác.", "Right size. Now work it out exactly.")
                : t(lang, `Cỡ đúng là «${say(item.guess.options[item.guess.right]!)}». Nhớ cỡ này để soát lại đáp số của bạn.`, `The right size is "${say(item.guess.options[item.guess.right]!)}". Keep it in mind to check your answer.`)}
            </p>
          ) : null}
        </div>
      ) : null}
      {!needsGuess ? (
        <form className="derive-try" onSubmit={(event) => { event.preventDefault(); if (checked === null) submit(); }}>
          <label>
            <span>{item.guess ? t(lang, "Bước 2. Đáp số chính xác", "Step 2. The exact answer") : t(lang, "Đáp số", "Answer")}</span>
            <input value={raw} inputMode="decimal" disabled={checked !== null} onChange={(event) => setRaw(event.target.value)} aria-label={t(lang, "Đáp số của bạn", "Your answer")} />
          </label>
          {checked === null ? <button type="submit" disabled={value === null}>{t(lang, "Kiểm", "Check")}</button> : null}
        </form>
      ) : null}
      {raw.trim() && value === null ? <p className="note">{t(lang, "Nhập một số, ví dụ 12, 0,5 hoặc 3/4.", "Enter a number such as 12, 0.5 or 3/4.")}</p> : null}
      {checked !== null ? (
        <>
          <p className={checked ? "derive-ok" : "derive-bad"} role="status">
            {checked ? t(lang, "Đúng rồi.", "Right.") : t(lang, "Chưa đúng.", "Not quite.")}
          </p>
          <p><b>{t(lang, "Ý hay để nhẩm: ", "The idea: ")}</b><MathText text={say(item.trick)} /></p>
          <button type="button" onClick={onNext}>{t(lang, "Câu tiếp", "Next question")}</button>
        </>
      ) : null}
    </section>
  );
}

function Sanity({ item, onDone, onNext }: { item: SanityItem; onDone: (r: Result) => void; onNext: () => void }) {
  const lang = useLang();
  const say = (text: Text) => (lang === "en" ? text.en : text.vi);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const pickIt = (plausible: boolean) => {
    setAnswer(plausible);
    onDone({ guess: null, right: plausible === item.plausible, kind: "sanity" });
  };
  return (
    <section className="tool-card nocalc-card">
      <p className="note">{t(lang, "Soát máy tính", "Check the calculator")}</p>
      <p className="nocalc-prompt"><MathText text={say(item.prompt)} /></p>
      <p className="nocalc-screen" aria-label={t(lang, "Màn hình máy tính", "Calculator screen")}>{say(item.shown)}</p>
      <p>{t(lang, "Không tính lại từ đầu. Chỉ nhìn qua: con số này có hợp lý không?", "Do not redo the sum. Just look: is this number sensible?")}</p>
      <div className="chips" role="group" aria-label={t(lang, "Hợp lý không?", "Sensible?")}>
        {[true, false].map((v) => {
          const state = answer === null ? "" : v === item.plausible ? " is-right" : v === answer ? " is-wrong" : "";
          return (
            <button key={String(v)} type="button" className={`choice${state}`} aria-pressed={answer === v} disabled={answer !== null} onClick={() => pickIt(v)}>
              {v ? t(lang, "Hợp lý", "Sensible") : t(lang, "Vô lý", "Not sensible")}
            </button>
          );
        })}
      </div>
      {answer !== null ? (
        <>
          <p className={answer === item.plausible ? "derive-ok" : "derive-bad"} role="status">
            {answer === item.plausible ? t(lang, "Bạn soát đúng.", "Good check.") : t(lang, "Chưa đúng.", "Not quite.")}
          </p>
          <p><MathText text={say(item.why)} /></p>
          <button type="button" onClick={onNext}>{t(lang, "Câu tiếp", "Next question")}</button>
        </>
      ) : null}
    </section>
  );
}

function Summary({ results, onAgain }: { results: Result[]; onAgain: () => void }) {
  const lang = useLang();
  const mental = results.filter((r) => r.kind === "mental");
  const sanity = results.filter((r) => r.kind === "sanity");
  const guesses = mental.filter((r) => r.guess !== null);
  const count = (list: Result[], pick: (r: Result) => boolean) => list.filter(pick).length;
  return (
    <section className="tool-card">
      <h2>{t(lang, "Xong một vòng", "Round finished")}</h2>
      <ul className="method-guide">
        <li><b>{t(lang, "Tính nhẩm", "Mental maths")}</b><span>{t(lang, `Đúng ${count(mental, (r) => r.right)} trên ${mental.length} câu.`, `${count(mental, (r) => r.right)} of ${mental.length} right.`)}</span></li>
        <li><b>{t(lang, "Đoán cỡ", "Size guesses")}</b><span>{t(lang, `Đúng ${count(guesses, (r) => r.guess === true)} trên ${guesses.length} lần.`, `${count(guesses, (r) => r.guess === true)} of ${guesses.length} right.`)}</span></li>
        <li><b>{t(lang, "Soát máy tính", "Calculator checks")}</b><span>{t(lang, `Đúng ${count(sanity, (r) => r.right)} trên ${sanity.length} lần.`, `${count(sanity, (r) => r.right)} of ${sanity.length} right.`)}</span></li>
      </ul>
      <p className="note">{t(lang, "Đoán cỡ trước khi tính giúp bạn bắt được lỗi bấm máy: nếu đáp số lệch hẳn cỡ đã đoán, hãy xem lại.", "Guessing the size first catches typing slips: if the answer is far from your guess, look again.")}</p>
      <div className="read-switch">
        <button type="button" onClick={onAgain}>{t(lang, "Vòng mới", "New round")}</button>
        <A href="/vi-sao">{t(lang, "Xem vì sao công thức đúng", "See why formulas are true")}</A>
      </div>
    </section>
  );
}
