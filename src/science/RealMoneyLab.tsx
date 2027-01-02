import { useState } from "react";
import { t } from "../lib/text.ts";
import { cards, LABS, near, readNumber, tests, VERDICTS, type Card, type Verdict } from "./realMoney.ts";
import "./realMoney.css";

type Lang = "vi" | "en";
type Played = { guess: Verdict; typed: string };
type Saved = { pre: number | null; post: number | null; played: Record<string, Played> };

const KEY = "ban-toan:real-money:v1";
const empty: Saved = { pre: null, post: null, played: {} };

function load(): Saved {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "null") as Partial<Saved> | null;
    if (!raw || typeof raw !== "object") return empty;
    const score = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 4 ? v : null;
    const played: Saved["played"] = {};
    for (const card of cards) {
      const p = raw.played?.[card.id];
      if (p && VERDICTS.some(v => v.id === p.guess) && typeof p.typed === "string") played[card.id] = p;
    }
    return { pre: score(raw.pre), post: score(raw.post), played };
  } catch {
    return empty;
  }
}

const show = (n: number, lang: Lang) =>
  (Math.abs(n) < 0.005 ? 0 : n).toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { maximumFractionDigits: 2 });

export function RealMoneyLab({ lang }: { lang: Lang }) {
  const [saved, setSaved] = useState(load);
  const [round, setRound] = useState(0);
  const save = (next: Saved) => {
    setSaved(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* Keep in memory. */ }
  };
  const done = Object.keys(saved.played).length;
  const matched = cards.filter(c => saved.played[c.id]?.guess === c.verdict).length;
  const prefix = lang === "en" ? "/en" : "";

  return (
    <section className="policy real-money" id="tien-that" aria-labelledby="real-money-title">
      <h2 id="real-money-title">{t(lang, "Tiền thật: đừng tin, hãy tính", "Real money: don't trust, calculate")}</h2>
      <p>{t(lang,
        "Chín lời tuyên bố về tiền. Đoán trước, tự tính, rồi đổi giả định xem phán quyết còn đứng vững không. Ý tưởng ba nhóm lấy từ cuốn \"Fake\" (2019) của Robert Kiyosaki, và chính tác giả cũng bị đem ra kiểm. Số liệu là giả định để luyện tính, không phải lời khuyên đầu tư.",
        "Nine claims about money. Guess first, do the sum, then change an assumption and see whether the verdict holds. The three groups come from Robert Kiyosaki's \"Fake\" (2019), and the author gets checked too. The figures are made up for practice and are not investment advice.")}</p>

      <Quiz key={"pre" + round} lang={lang} which="pre" score={saved.pre} locked={false} onScore={n => save({ ...saved, pre: n })} />

      {LABS.map(lab => (
        <div key={lab.id}>
          <h3>{t(lang, ...lab.title)}</h3>
          {cards.filter(c => c.lab === lab.id).map(card => (
            <ClaimCard key={card.id + round} card={card} lang={lang} played={saved.played[card.id]}
              onPlay={played => save({ ...saved, played: { ...saved.played, [card.id]: played } })} />
          ))}
          <p><a href={`${prefix}/khoa-hoc/kinh-te#${lab.topic}`}>{t(lang, "Đọc sâu: ", "Read more: ")}{t(lang, ...lab.topicTitle)}</a></p>
        </div>
      ))}

      <p role="status">{t(lang, `Đã mở ${done}/9 thẻ, đoán trúng ${matched}.`, `${done}/9 cards opened, ${matched} guessed right.`)}</p>

      <Quiz key={"post" + round} lang={lang} which="post" score={saved.post} locked={done < cards.length} onScore={n => save({ ...saved, post: n })} />

      {saved.pre !== null && saved.post !== null && (
        <p><strong>{t(lang,
          `Trước: ${saved.pre}/4. Sau: ${saved.post}/4. Thay đổi: ${saved.post > saved.pre ? "+" : ""}${saved.post - saved.pre} câu.`,
          `Before: ${saved.pre}/4. After: ${saved.post}/4. Change: ${saved.post > saved.pre ? "+" : ""}${saved.post - saved.pre}.`)}</strong></p>
      )}
      <p>
        <small>{t(lang, "Kết quả chỉ lưu trên máy này. ", "Results are stored on this device only. ")}</small>
        <button type="button" onClick={() => { save(empty); setRound(round + 1); }}>{t(lang, "Xóa và chơi lại", "Clear and start over")}</button>
      </p>
    </section>
  );
}

function Quiz({ lang, which, score, locked, onScore }: { lang: Lang; which: "pre" | "post"; score: number | null; locked: boolean; onScore: (n: number) => void }) {
  const questions = tests[which];
  const [typed, setTyped] = useState(() => questions.map(() => ""));
  const title = which === "pre" ? t(lang, "Đo trước khi chơi (4 câu)", "Check before you play (4 questions)") : t(lang, "Đo sau khi chơi (4 câu)", "Check after you play (4 questions)");
  const ready = typed.every(v => readNumber(v) !== null);
  return (
    <details className="real-quiz">
      <summary><strong>{title}</strong></summary>
      {score !== null ? (
        <p role="status">{which === "pre"
          ? t(lang, "Đã ghi điểm ban đầu. Điểm sẽ hiện cạnh điểm sau khi chơi.", "Your starting score is saved. It appears next to your score after playing.")
          : t(lang, `Đã ghi: ${score}/4.`, `Saved: ${score}/4.`)}</p>
      ) : locked ? (
        <p>{t(lang, "Mở đủ 9 thẻ để làm phần này.", "Open all 9 cards to unlock this.")}</p>
      ) : (
        <form onSubmit={e => {
          e.preventDefault();
          if (ready) onScore(questions.filter((q, i) => near(typed[i]!, q.answer, q.tolerance)).length);
        }}>
          {questions.map((q, i) => (
            <label key={q.ask[0]}>{i + 1}. {t(lang, ...q.ask)}
              <input inputMode="text" value={typed[i]} onChange={e => { const v = e.currentTarget.value; setTyped(old => old.map((x, j) => j === i ? v : x)); }} />
            </label>
          ))}
          <p><small>{t(lang, "Làm tròn 2 chữ số thập phân. Không hiện đáp án, chỉ tính lần đầu.", "Round to 2 decimals. No answers are shown; only the first attempt counts.")}</small></p>
          <button type="submit" disabled={!ready}>{t(lang, "Nộp", "Submit")}</button>
        </form>
      )}
    </details>
  );
}

function ClaimCard({ card, lang, played, onPlay }: { card: Card; lang: Lang; played: Played | undefined; onPlay: (p: Played) => void }) {
  const [guess, setGuess] = useState<Verdict | null>(null);
  const [typed, setTyped] = useState("");
  const [x, setX] = useState(card.vary.start);
  const verdictName = (id: Verdict) => t(lang, ...VERDICTS.find(v => v.id === id)!.label);
  return (
    <details className="real-card">
      <summary>{t(lang, ...card.claim)}{played ? " ✓" : ""}</summary>
      <p>{t(lang, ...card.setup)}</p>
      {!played ? (
        <>
          <div className="real-verdicts" role="group" aria-label={t(lang, "Bạn đoán", "Your guess")}>
            {VERDICTS.map(v => (
              <button key={v.id} type="button" aria-pressed={guess === v.id} onClick={() => setGuess(v.id)}>{t(lang, ...v.label)}</button>
            ))}
          </div>
          <label>{t(lang, ...card.ask)}
            <input inputMode="text" value={typed} onChange={e => setTyped(e.currentTarget.value)} />
          </label>
          <button type="button" disabled={!guess} onClick={() => guess && onPlay({ guess, typed })}>{t(lang, "Mở đáp án", "Reveal")}</button>
        </>
      ) : (
        <>
          <p role="status">
            <strong>{t(lang, "Phán quyết: ", "Verdict: ")}{verdictName(card.verdict)}.</strong>{" "}
            {t(lang, "Bạn đoán: ", "You guessed: ")}{verdictName(played.guess)}.{" "}
            {played.typed.trim() === ""
              ? t(lang, "Bạn chưa nhập số.", "You entered no number.")
              : near(played.typed, card.answer, card.tolerance)
                ? t(lang, "Phép tính của bạn đúng.", "Your sum is right.")
                : t(lang, `Phép tính chưa khớp: đáp số ${show(card.answer, lang)}.`, `Your sum differs: the answer is ${show(card.answer, lang)}.`)}
          </p>
          <p>{t(lang, ...card.why)}</p>
          <label>{t(lang, "Đổi giả định: ", "Change an assumption: ")}{t(lang, ...card.vary.label)} · {show(x, lang)} {t(lang, ...card.vary.unit)}
            <input type="range" min={card.vary.min} max={card.vary.max} step={card.vary.step} value={x} onChange={e => setX(e.currentTarget.valueAsNumber)} />
          </label>
          <output>{t(lang, ...card.vary.out)}: {show(card.vary.value(x), lang)} {t(lang, ...card.vary.outUnit)}</output>
        </>
      )}
    </details>
  );
}
