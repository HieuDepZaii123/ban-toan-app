import { useEffect, useState } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { PUZZLES, isRight, puzzleIndexOn, readNumber, type Puzzle } from "./puzzles.ts";
import { readSolved, saveSolved } from "./solved.ts";
import { WONDERS, type Wonder } from "./wonders.ts";
import "./curious.css";

type Lang = "vi" | "en";
const pick = (lang: Lang, text: { vi: string; en: string }) => (lang === "en" ? text.en : text.vi);

/** Một câu đố: tự gõ đáp số, xin gợi ý khi cần, xem lời giải sau khi đã thử. */
function PuzzleCard({ puzzle, lang, solved, onSolve }: { puzzle: Puzzle; lang: Lang; solved: boolean; onSolve: () => void }) {
  const [text, setText] = useState("");
  const [tries, setTries] = useState(0);
  const [state, setState] = useState<"idle" | "right" | "wrong" | "unread">(solved ? "right" : "idle");
  const [hint, setHint] = useState(false);
  const [reveal, setReveal] = useState(solved);

  const submit = () => {
    const value = readNumber(text);
    if (value === null) return setState("unread");
    setTries((n) => n + 1);
    if (isRight(puzzle, value)) {
      setState("right");
      setReveal(true);
      onSolve();
    } else setState("wrong");
  };

  return (
    <article className="curious-card curious-puzzle" aria-labelledby={`p-${puzzle.id}`}>
      <h3 id={`p-${puzzle.id}`}>{pick(lang, puzzle.title)}</h3>
      <p>{pick(lang, puzzle.ask)}</p>
      <form
        className="curious-answer"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <label>
          <span>{t(lang, "Đáp số của bạn", "Your answer")}</span>
          <input inputMode="decimal" value={text} onChange={(event) => setText(event.target.value)} disabled={state === "right"} />
        </label>
        {puzzle.unit ? <em>{pick(lang, puzzle.unit)}</em> : null}
        <button type="submit" className="text-btn" disabled={state === "right"}>{t(lang, "Kiểm tra", "Check")}</button>
      </form>
      <p className="curious-verdict" role="status">
        {state === "right" ? t(lang, "Đúng rồi! Đọc tiếp xem vì sao.", "Right! Read on to see why.") : null}
        {state === "wrong"
          ? tries >= 2
            ? t(lang, "Chưa đúng. Bạn có thể xem gợi ý hoặc mở lời giải.", "Not yet. You can take the hint or open the solution.")
            : t(lang, "Chưa đúng. Thử nghĩ lại một chút nhé.", "Not yet. Think it over once more.")
          : null}
        {state === "unread" ? t(lang, "Hãy gõ một con số, ví dụ 12 hoặc 7,5.", "Type a number, for example 12 or 7.5.") : null}
      </p>
      <div className="curious-tools">
        {!hint && !reveal ? (
          <button type="button" className="text-btn" onClick={() => setHint(true)}>{t(lang, "Gợi ý", "Hint")}</button>
        ) : null}
        {!reveal && tries > 0 ? (
          <button type="button" className="text-btn" onClick={() => setReveal(true)}>{t(lang, "Xem lời giải", "Show the solution")}</button>
        ) : null}
      </div>
      {hint && !reveal ? <p className="curious-hint">{pick(lang, puzzle.hint)}</p> : null}
      {reveal ? (
        <div className="curious-why">
          <h4>{t(lang, "Vì sao", "Why")}</h4>
          <p>{pick(lang, puzzle.why)}</p>
          <A href={puzzle.href}>{t(lang, `Học thêm: ${puzzle.more.vi}`, `Learn more: ${puzzle.more.en}`)} →</A>
        </div>
      ) : null}
    </article>
  );
}

/** Đoán trước, rồi kéo thanh trượt để thấy con số thật. Thanh trượt chỉ mở sau khi đã đoán. */
function WonderCard({ wonder, lang }: { wonder: Wonder; lang: Lang }) {
  const en = lang === "en";
  const [guess, setGuess] = useState<number | null>(null);
  const [at, setAt] = useState(wonder.start);
  const value = wonder.steps[at] ?? wonder.steps[0] ?? 0;
  const label = `w-${wonder.id}`;
  return (
    <article className="curious-card curious-wonder" aria-labelledby={label}>
      <h3 id={label}>{pick(lang, wonder.title)}</h3>
      <p>{pick(lang, wonder.ask)}</p>
      <div className="curious-options" role="group" aria-label={t(lang, "Dự đoán của bạn", "Your guess")}>
        {wonder.options.map((option, i) => (
          <button
            key={option.vi}
            type="button"
            aria-pressed={guess === i}
            disabled={guess !== null}
            className={guess !== null && i === wonder.answer ? "is-answer" : undefined}
            onClick={() => setGuess(i)}
          >
            {pick(lang, option)}
          </button>
        ))}
      </div>
      {guess === null ? (
        <p className="lecture-note">{t(lang, "Chọn một dự đoán trước, rồi bạn sẽ được tự kéo để kiểm tra.", "Make a guess first, then you can slide to check it.")}</p>
      ) : (
        <>
          <p className="curious-verdict" role="status">
            {guess === wonder.answer
              ? t(lang, "Bạn đoán đúng! Kéo thử để thấy rõ hơn.", "You guessed right! Slide to see it clearly.")
              : t(lang, "Hầu hết mọi người cũng đoán như bạn. Kéo thử xem con số thật.", "Most people guess the same. Slide to see the real number.")}
          </p>
          <label className="curious-slider">
            <span>{wonder.input(value, en)}</span>
            <input
              type="range"
              min={0}
              max={wonder.steps.length - 1}
              step={1}
              value={at}
              aria-valuetext={wonder.input(value, en)}
              onChange={(event) => setAt(event.target.valueAsNumber)}
            />
          </label>
          <p className="curious-output" aria-live="polite">{wonder.output(value, en)}</p>
          <div className="curious-why">
            <h4>{t(lang, "Vì sao", "Why")}</h4>
            <p>{pick(lang, wonder.why)}</p>
            <A href={wonder.href}>{t(lang, `Học thêm: ${wonder.more.vi}`, `Learn more: ${wonder.more.en}`)} →</A>
          </div>
        </>
      )}
    </article>
  );
}

/**
 * Góc tò mò: câu đố của ngày và những kết quả bất ngờ để đoán rồi tự kiểm. Câu đố đổi theo
 * ngày giờ Việt Nam; người học xem được câu khác nếu muốn, và các câu đã giải lưu trên máy.
 */
export function CuriousPage({ now }: { now?: number }) {
  const lang = useLang();
  useEffect(() => {
    document.title = t(lang, "Góc tò mò · Bàn Toán", "Curiosity corner · Bàn Toán");
  }, [lang]);
  const [today] = useState(() => puzzleIndexOn(now ?? Date.now()));
  const [index, setIndex] = useState(today);
  const [solved, setSolved] = useState<string[]>(readSolved);
  const puzzle = PUZZLES[index] ?? PUZZLES[0]!;
  const solve = (id: string) => {
    const next = solved.includes(id) ? solved : [...solved, id];
    setSolved(next);
    saveSolved(next);
  };

  return (
    <PageFrame
      kicker={t(lang, "Khám phá", "Explore")}
      title={t(lang, "Góc tò mò", "Curiosity corner")}
      lead={t(
        lang,
        "Mỗi ngày một câu đố nhỏ, cùng những điều toán học làm hầu hết mọi người bất ngờ. Đoán trước, rồi tự kiểm tra.",
        "A small puzzle every day, plus mathematical surprises that catch most people out. Guess first, then check for yourself.",
      )}
    >
      <section className="curious-today" aria-labelledby="curious-today">
        <h2 id="curious-today">
          {index === today ? t(lang, "Câu đố hôm nay", "Today's puzzle") : t(lang, `Câu đố số ${index + 1}`, `Puzzle ${index + 1}`)}
        </h2>
        <p className="lecture-note">
          {t(lang, `Bạn đã giải ${solved.length} trên ${PUZZLES.length} câu.`, `You have solved ${solved.length} of ${PUZZLES.length} puzzles.`)}
        </p>
        <PuzzleCard key={puzzle.id} puzzle={puzzle} lang={lang} solved={solved.includes(puzzle.id)} onSolve={() => solve(puzzle.id)} />
        <p className="curious-nav">
          <button type="button" className="text-btn" onClick={() => setIndex((index + PUZZLES.length - 1) % PUZZLES.length)}>
            ← {t(lang, "Câu trước", "Previous")}
          </button>
          {index !== today ? (
            <button type="button" className="text-btn" onClick={() => setIndex(today)}>{t(lang, "Về câu hôm nay", "Back to today")}</button>
          ) : null}
          <button type="button" className="text-btn" onClick={() => setIndex((index + 1) % PUZZLES.length)}>
            {t(lang, "Câu khác", "Another one")} →
          </button>
        </p>
      </section>

      <section className="curious-wonders" aria-labelledby="curious-wonders">
        <h2 id="curious-wonders">{t(lang, "Đoán rồi kéo", "Guess, then slide")}</h2>
        <p>
          {t(
            lang,
            "Những câu hỏi mà trực giác hay trả lời sai. Chọn một dự đoán, rồi kéo thanh trượt để tự thấy kết quả và đọc vì sao.",
            "Questions that intuition often gets wrong. Pick a guess, then move the slider to see the result for yourself and read why.",
          )}
        </p>
        <div className="curious-grid">
          {WONDERS.map((wonder) => (
            <WonderCard key={wonder.id} wonder={wonder} lang={lang} />
          ))}
        </div>
      </section>

      <p className="curious-more">
        {t(lang, "Muốn thử thách lâu hơn? ", "Want a longer challenge? ")}
        <A href="/thi-nghiem">{t(lang, "Thí nghiệm có 94 thử thách đoán trước", "The labs have 94 guess-first challenges")}</A>
        {" · "}
        <A href="/tu-duy">{t(lang, "Tư duy và sáng tạo", "Thinking and creating")}</A>
      </p>
    </PageFrame>
  );
}
