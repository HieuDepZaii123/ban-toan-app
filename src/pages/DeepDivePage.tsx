import { useEffect, useRef, useState } from "react";
import { cards, streamName, streams } from "../content/cards.ts";
import { WORKED } from "../deepDive/worked.ts";
import { ExamStrategy } from "../deepDive/ExamStrategy.tsx";
import { DIVES, diveOf, unlockedBy } from "../deepDive/dives.ts";
import { EXPERIMENTS } from "../deepDive/experiments/index.ts";
import type { Bi, Dive, ThptId } from "../deepDive/types.ts";
import { useCalm } from "../labs/clock.ts";
import type { Lang } from "../lib/math.ts";
import { displayOrder, freshSeed } from "../lib/prng.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "../deepDive/deepDive.css";

const STAMP_KEY = "bt-dive-stamps";

/** One picture per topic, so the passport reads at a glance. Decorative only. */
const EMOJI: Record<ThptId, string> = {
  quadratic: "🏀", ineq: "⚖️", exp: "🚀", sequence: "⚽",
  trig: "🎡", limit: "💰", derivative: "⛰️", survey: "📦", integral: "🎯",
  vector: "🏠", analytic: "🧭", triangle: "🍕",
  combo: "🎭", probability: "🚪", "thong-ke": "📊",
};

const CARD = new Map<string, (typeof cards)[number]>(cards.map((card) => [card.id, card]));
const cardOf = (id: ThptId) => CARD.get(id)!;
const nameOf = (id: ThptId, lang: Lang) => (lang === "en" ? cardOf(id).titleEn : cardOf(id).title);
const pickText = (bi: Bi, lang: Lang) => (lang === "en" ? bi[1] : bi[0]);

function readStamps(): ThptId[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STAMP_KEY) ?? "[]");
    return Array.isArray(saved) ? DIVES.map((dive) => dive.id).filter((id) => saved.includes(id)) : [];
  } catch {
    return [];
  }
}

function saveStamps(stamps: readonly ThptId[]) {
  try {
    localStorage.setItem(STAMP_KEY, JSON.stringify(stamps));
  } catch {
    // The passport then lasts for this visit only.
  }
}

export function DeepDivePage() {
  const lang = useLang();
  const { search, go } = useRoute();
  const calm = useCalm();
  const requested = diveOf(new URLSearchParams(search).get("cd"));
  const dive = requested ?? DIVES[0]!;
  const [stamps, setStamps] = useState(readStamps);
  const [round, setRound] = useState(0);
  const [confirming, setConfirming] = useState(false);
  const [grade, setGrade] = useState<0 | 10 | 11 | 12>(0);
  const visible = DIVES.filter(item => !grade || item.grade === grade);
  const article = useRef<HTMLElement>(null);
  // A link to one topic opens at that topic; picking one later glides there.
  const wanted = useRef<"jump" | "glide" | null>(requested && !window.location.hash ? "jump" : null);

  useEffect(() => {
    document.title = requested
      ? `${nameOf(requested.id, lang)} · ${t(lang, "Giải mã THPT", "Topics decoded")} · Bàn Toán`
      : t(lang, "Giải mã 15 chuyên đề THPT · Bàn Toán", "15 high-school topics decoded · Bàn Toán");
  }, [lang, requested]);

  useEffect(() => {
    const how = wanted.current;
    if (!how) return;
    wanted.current = null;
    article.current?.focus({ preventScroll: true });
    article.current?.scrollIntoView?.({ behavior: how === "glide" && !calm ? "smooth" : "auto", block: "start" });
  }, [dive.id, requested, calm]);

  // The page loads lazily, so a link with #section must be followed after it renders.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView?.();
  }, []);

  const open = (id: ThptId) => {
    if (grade && diveOf(id)?.grade !== grade) setGrade(0);
    if (id === dive.id && requested) {
      article.current?.focus({ preventScroll: true });
      article.current?.scrollIntoView?.({ behavior: calm ? "auto" : "smooth", block: "start" });
      return;
    }
    wanted.current = "glide";
    go(`/phan-tich-thpt?cd=${id}`, "replace");
  };

  const surprise = () => {
    const others = visible.filter((item) => item.id !== dive.id);
    const unstamped = others.filter((item) => !stamps.includes(item.id));
    const pool = unstamped.length ? unstamped : others.length ? others : visible;
    open(pool[freshSeed() % pool.length]!.id);
  };

  const stamp = (id: ThptId) => {
    if (stamps.includes(id)) return;
    const next = [...stamps, id];
    setStamps(next);
    saveStamps(next);
  };

  const reset = () => {
    setStamps([]);
    saveStamps([]);
    setConfirming(false);
    setRound((n) => n + 1);
  };

  const needs = dive.needs.map(([id]) => id);
  const unlocks = unlockedBy(dive.id);
  const names = (ids: readonly ThptId[]) => ids.map((id) => nameOf(id, lang)).join(", ");
  const done = stamps.length;

  return (
    <PageFrame
      kicker={t(lang, "Học · THPT lớp 10–12", "Study · Grades 10–12")}
      title={t(lang, "Giải mã 15 chuyên đề THPT", "Decoding the 15 high-school topics")}
      lead={t(lang,
        "Một cú ném rổ, ba cánh cửa hay một chiếc hộp gấp từ bìa? Chọn chuyên đề, thử dự đoán rồi tự kiểm tra bằng thí nghiệm. Mỗi câu đố giải đúng mang về một con tem.",
        "A basketball shot, three doors or a box made from a sheet of card? Choose a topic, make a prediction and test it. Each puzzle you solve earns a stamp.")}
    >
      <div className="dd-page">
        <section id="dd-map" className="dd-passport" aria-labelledby="dd-passport-title">
          <div className="dd-passport-top">
            <h2 id="dd-passport-title">{t(lang, "Hộ chiếu chuyên đề", "Topic passport")}</h2>
            <p role="status">
              {done === DIVES.length
                ? t(lang, "Đủ 15/15 tem! Hộ chiếu đã kín. 🎉", "All 15/15 stamps! The passport is full. 🎉")
                : t(lang, `${done}/${DIVES.length} tem`, `${done}/${DIVES.length} stamps`)}
            </p>
          </div>
          <div className="dd-progress" aria-hidden="true"><span style={{ width: `${(100 * done) / DIVES.length}%` }} /></div>

          <div className="dd-filter">
            <div className="chips" role="group" aria-label={t(lang, "Lọc bản đồ theo lớp", "Filter map by grade")}>
              {([0, 10, 11, 12] as const).map(n => (
                <button key={n} aria-pressed={grade === n} type="button" onClick={() => setGrade(n)}>
                  {n ? t(lang, `Lớp ${n}`, `Grade ${n}`) : t(lang, "Tất cả", "All")}
                </button>
              ))}
            </div>
            <a href="#dd-topic">{t(lang, "Vào bài đang chọn", "Go to current topic")} ↓</a>
          </div>
          <div className="dd-map">
            {streams.filter(s => visible.some(item => cardOf(item.id).stream === s.id)).map((stream) => (
              <div key={stream.id} className="dd-strand" data-stream={stream.id}>
                <h3>{stream.id === "chance" ? t(lang, "Xác suất & thống kê", "Chance & statistics") : stream.id === "geometry" ? t(lang, "Hình học", "Geometry") : streamName(stream.id, lang)}</h3>
                <ul>
                  {visible.filter((item) => cardOf(item.id).stream === stream.id).map((item) => {
                    const stamped = stamps.includes(item.id);
                    const link = needs.includes(item.id) ? "need" : unlocks.includes(item.id) ? "unlock" : null;
                    return (
                      <li key={item.id}>
                        <button type="button" aria-current={item.id === dive.id ? "true" : undefined} data-link={link ?? undefined} data-stamped={stamped || undefined} onClick={() => open(item.id)}>
                          <span className="dd-emoji" aria-hidden="true">{EMOJI[item.id]}</span>
                          <span className="dd-map-name">{nameOf(item.id, lang)}</span>
                          <span className="dd-map-lab">{pickText(EXPERIMENTS[item.id].title, lang)}</span>
                          <small>
                            {t(lang, `Lớp ${item.grade}`, `Grade ${item.grade}`)}
                            {link === "need" ? <em>{t(lang, "cần trước", "first")}</em> : null}
                            {link === "unlock" ? <em>{t(lang, "mở ra", "next")}</em> : null}
                          </small>
                          {stamped ? <span className="dd-mark"><span aria-hidden="true">✓</span><span className="sr-only">{t(lang, "đã đóng tem", "stamped")}</span></span> : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <p className="dd-route" role="status">
            {t(lang, "Đang xem", "Now reading")} <strong>{nameOf(dive.id, lang)}</strong>
            {". "}
            {needs.length
              ? t(lang, `Nên biết trước: ${names(needs)}.`, `Know first: ${names(needs)}.`)
              : t(lang, "Không cần chuyên đề nào trước.", "No earlier topic needed.")}
            {unlocks.length ? ` ${t(lang, `Mở đường cho: ${names(unlocks)}.`, `Leads on to: ${names(unlocks)}.`)}` : ""}
          </p>

          <div className="chips">
            <button type="button" onClick={surprise}><span aria-hidden="true">🎲 </span>{t(lang, "Bốc thăm một chuyên đề", "Pick a topic for me")}</button>
            <a className="dd-link-chip" href="#phong-thi">{t(lang, "Chiến thuật phòng thi", "Exam strategy")}</a>
            {done === 0 ? null : confirming ? (
              <>
                <button type="button" onClick={reset}>{t(lang, `Xóa hết ${done} tem`, `Delete all ${done} stamps`)}</button>
                <button type="button" onClick={() => setConfirming(false)}>{t(lang, "Giữ lại", "Keep them")}</button>
              </>
            ) : (
              <button type="button" onClick={() => setConfirming(true)}>{t(lang, "Làm lại hộ chiếu", "Reset passport")}</button>
            )}
          </div>
        </section>

        <Topic
          key={`${dive.id}-${round}`}
          dive={dive}
          lang={lang}
          stamped={stamps.includes(dive.id)}
          onSolve={() => stamp(dive.id)}
          onOpen={open}
          innerRef={article}
        />

        <ExamStrategy lang={lang} />

        <p className="dd-note">{t(lang,
          "Lớp là gợi ý để chọn bài theo kiến thức chính. Ma trận và học máy là phần mở rộng. Hộ chiếu lưu trên trình duyệt này nếu bộ nhớ được phép hoạt động.",
          "Grades are suggested starting points for the main ideas. Matrices and machine learning are extensions. Stamps stay in this browser if storage is available.")}</p>
      </div>
    </PageFrame>
  );
}

function Topic({
  dive,
  lang,
  stamped,
  onSolve,
  onOpen,
  innerRef,
}: {
  dive: Dive;
  lang: Lang;
  stamped: boolean;
  onSolve: () => void;
  onOpen: (id: ThptId) => void;
  innerRef: React.RefObject<HTMLElement | null>;
}) {
  const card = cardOf(dive.id);
  const experiment = EXPERIMENTS[dive.id];
  const index = DIVES.findIndex((item) => item.id === dive.id);
  const previous = DIVES[index - 1];
  const next = DIVES[index + 1];
  const unlocks = unlockedBy(dive.id);
  const say = (bi: Bi) => pickText(bi, lang);
  const sections = [
    ["dd-cau-do", t(lang, "Câu đố", "Puzzle")],
    ["dd-y-lon", t(lang, "Ý lớn", "Big idea")],
    ["dd-thi-nghiem", t(lang, "Thí nghiệm", "Experiment")],
    ["dd-go-bai", t(lang, "Giải từng bước", "Worked example")],
    ["dd-cong-thuc", t(lang, "Công thức", "Formulas")],
    ["dd-bay", t(lang, "Bẫy", "Traps")],
    ["dd-thay-lam", t(lang, "Gặp đề thì làm gì", "What to do")],
    ["dd-ung-dung", t(lang, "Ứng dụng", "Uses")],
  ] as const;

  return (
    <article id="dd-topic" tabIndex={-1} className="dd-topic" data-stream={card.stream} ref={innerRef} aria-labelledby="dd-topic-title">
      <header className="dd-hero">
        <div className="dd-folio"><a href="#dd-map">↑ {t(lang, "Bản đồ chuyên đề", "Topic map")}</a><span>{String(index + 1).padStart(2, "0")} / 15</span></div>
        <p className="kicker">{streamName(card.stream, lang)} · {t(lang, `Lớp ${dive.grade}`, `Grade ${dive.grade}`)} · {say(dive.nickname)}</p>
        <h2 id="dd-topic-title"><span aria-hidden="true">{EMOJI[dive.id]} </span>{nameOf(dive.id, lang)}</h2>
        <p className="dd-hook"><MathText text={say(dive.hook)} /></p>
        <nav className="dd-toc" aria-label={t(lang, "Trong chuyên đề này", "In this topic")}>
          {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
      </header>

      <Puzzle dive={dive} lang={lang} stamped={stamped} onSolve={onSolve} />

      <section id="dd-y-lon" className="dd-card">
        <h3>{t(lang, "Ý lớn cần nắm", "The big idea")}</h3>
        {dive.idea.map((bi) => <p key={bi[0]}><MathText text={say(bi)} /></p>)}
      </section>

      <section id="dd-thi-nghiem" className="dd-card dd-lab">
        <p className="kicker">{t(lang, "Thí nghiệm", "Experiment")}</p>
        <h3>{say(experiment.title)}</h3>
        <experiment.View lang={lang} />
      </section>

      <Investigation id={dive.id} lang={lang} />

      <section id="dd-cong-thuc" className="dd-card">
        <h3>{t(lang, "Nhớ công thức, nhớ cả điều kiện", "Keep each formula with its condition")}</h3>
        <ul className="dd-facts">
          {dive.facts.map(([statement, condition]) => (
            <li key={statement[0]}>
              <p><MathText text={say(statement)} /></p>
              <p className="dd-cond"><b>{t(lang, "Điều kiện: ", "Condition: ")}</b><MathText text={say(condition)} /></p>
            </li>
          ))}
        </ul>
      </section>

      <section id="dd-bay" className="dd-card">
        <h3>{t(lang, "Bẫy kinh điển", "Classic traps")}</h3>
        <ul className="dd-traps">
          {dive.traps.map(([wrong, right]) => (
            <li key={wrong[0]}>
              <p className="dd-wrong"><span aria-hidden="true">✗ </span><span className="sr-only">{t(lang, "Sai: ", "Wrong: ")}</span><MathText text={say(wrong)} /></p>
              <p className="dd-right"><span aria-hidden="true">✓ </span><span className="sr-only">{t(lang, "Đúng: ", "Right: ")}</span><MathText text={say(right)} /></p>
            </li>
          ))}
        </ul>
      </section>

      <section id="dd-thay-lam" className="dd-card">
        <h3>{t(lang, "Thấy gì trong đề thì làm gì", "When the question shows this, start here")}</h3>
        <ul className="dd-moves">
          {dive.moves.map(([see, start]) => (
            <li key={see[0]}>
              <p><b className="sr-only">{t(lang, "Thấy: ", "You see: ")}</b><MathText text={say(see)} /></p>
              <p className="dd-start"><span aria-hidden="true">→ </span><b className="sr-only">{t(lang, "Làm: ", "Start with: ")}</b><MathText text={say(start)} /></p>
            </li>
          ))}
        </ul>
      </section>

      <div id="dd-ung-dung" className="dd-uses">
        <section className="dd-card">
          <h3><span aria-hidden="true">🏠 </span>{t(lang, "Đời thường", "Everyday life")}</h3>
          <p><MathText text={say(dive.life)} /></p>
        </section>
        <section className="dd-card">
          <h3><span aria-hidden="true">🤖 </span>{t(lang, "Học máy", "Machine learning")}</h3>
          <p><MathText text={say(dive.ml)} /></p>
        </section>
      </div>

      <section className="dd-card">
        <h3>{t(lang, "Nối với chuyên đề khác", "Links to other topics")}</h3>
        {dive.needs.length === 0 && unlocks.length === 0 ? <p>{t(lang, "Chuyên đề này đứng khá độc lập trong danh sách.", "This topic stands fairly alone in this list.")}</p> : null}
        <ul className="dd-links">
          {dive.needs.map(([id, why]) => (
            <li key={id}>
              <button type="button" onClick={() => onOpen(id)}>← {nameOf(id, lang)}</button>
              <span><MathText text={say(why)} /></span>
            </li>
          ))}
          {unlocks.map((id) => (
            <li key={id}>
              <button type="button" onClick={() => onOpen(id)}>{nameOf(id, lang)} →</button>
              <span>{t(lang, "dùng lại chuyên đề này.", "builds on this one.")}</span>
            </li>
          ))}
        </ul>
      </section>

      <nav className="dd-actions" aria-label={t(lang, "Học tiếp", "Keep going")}>
        <A href={`/t/${dive.id}`} className="dd-action">{t(lang, "Đọc bài học", "Read the lesson")}</A>
        <A href={`/t/${dive.id}?tab=lam`} className="dd-action">{t(lang, "Luyện tập", "Practise")}</A>
        <A href={`/t/${dive.id}?tab=mo-phong`} className="dd-action">{t(lang, "Mô phỏng thêm", "More simulations")}</A>
      </nav>

      <a className="dd-return" href="#dd-map">↑ {t(lang, "Về bản đồ 15 chuyên đề", "Back to the 15 topics")}</a>
      <nav className="dd-pager" aria-label={t(lang, "Chuyên đề kế bên", "Neighbouring topics")}>
        {previous ? <button type="button" onClick={() => onOpen(previous.id)}>← {nameOf(previous.id, lang)}</button> : <span />}
        {next ? <button type="button" onClick={() => onOpen(next.id)}>{nameOf(next.id, lang)} →</button> : <span />}
      </nav>
    </article>
  );
}

function Dice({ lang }: { lang: Lang }) {
  return (
    <figure className="dd-dice">
      <div aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => {
          const a = 1 + Math.floor(i / 6);
          const b = 1 + i % 6;
          return <span key={i} data-match={a === 6 || b === 6 || undefined}>{a},{b}</span>;
        })}
      </div>
      <figcaption>{t(lang, "Hàng là viên thứ nhất, cột là viên thứ hai. Ô đậm duy nhất cho tổng 12.", "Rows show die one and columns die two. Only the dark square totals 12.")}</figcaption>
    </figure>
  );
}

function Investigation({ id, lang }: { id: ThptId; lang: Lang }) {
  const { ask, steps } = WORKED[id];
  const [count, setCount] = useState(0);
  return (
    <section className="dd-card dd-work" id="dd-go-bai">
      <p className="kicker">{t(lang, "Giải từng bước", "Worked example")} · {count}/3</p>
      <h3>{t(lang, "Đến lượt bạn", "Your turn")}</h3>
      <p><MathText text={pickText(ask, lang)} /></p>
      <ol aria-live="polite" aria-relevant="additions">
        {steps.slice(0, count).map(step => <li key={step[0]}><MathText text={pickText(step, lang)} /></li>)}
      </ol>
      <div className="chips">
        {count < 3 && <button type="button" onClick={() => setCount(count + 1)}>
          {t(lang, `Mở bước ${count + 1}`, `Show step ${count + 1}`)} →
        </button>}
        {count > 0 && <button type="button" onClick={() => setCount(0)}>{t(lang, "Che lời giải", "Hide steps")}</button>}
      </div>
    </section>
  );
}

function Puzzle({ dive, lang, stamped, onSolve }: { dive: Dive; lang: Lang; stamped: boolean; onSolve: () => void }) {
  const { ask, choices, answer, hint, why } = dive.puzzle;
  const order = displayOrder(`dive-${dive.id}`, choices.length);
  const [wrong, setWrong] = useState<readonly number[]>([]);
  const [solved, setSolved] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [hinted, setHinted] = useState(false);
  const done = solved || revealed;
  const say = (bi: Bi) => pickText(bi, lang);

  const choose = (choice: number) => {
    if (done || wrong.includes(choice)) return;
    if (choice === answer) {
      setSolved(true);
      onSolve();
    } else setWrong([...wrong, choice]);
  };

  return (
    <section id="dd-cau-do" className="dd-card dd-puzzle">
      <h3>
        {t(lang, "Câu đố mở màn", "Opening puzzle")}
        {stamped ? <span className="dd-stamped">{t(lang, "đã đóng tem", "stamped")}</span> : null}
      </h3>
      <p><MathText text={say(ask)} /></p>
      <div className="dd-choices">
        {order.map((choice, position) => {
          const state = done && choice === answer ? "right" : wrong.includes(choice) ? "wrong" : undefined;
          return (
            <button key={choice} type="button" data-state={state} aria-disabled={done || wrong.includes(choice) || undefined} onClick={() => choose(choice)}>
              <b aria-hidden="true">{"ABCD"[position]}</b>
              <span><MathText text={say(choices[choice]!)} /></span>
              {state === "right" ? <span className="sr-only">{t(lang, "đáp án đúng", "correct answer")}</span> : null}
              {state === "wrong" ? <span className="sr-only">{t(lang, "chưa đúng", "not right")}</span> : null}
            </button>
          );
        })}
      </div>
      <p className={solved ? "dd-verdict is-ok" : "dd-verdict"} role="status">
        {solved
          ? t(lang, "Chính xác! Một con tem vào hộ chiếu.", "Correct! A stamp goes into your passport.")
          : revealed
            ? t(lang, "Xem lời giải chưa được tính tem. Thử lại để tự tìm đáp án nhé.", "Revealing the answer earns no stamp. Try again to solve it yourself.")
            : wrong.length
              ? t(lang, "Chưa đúng, thử lựa chọn khác nhé.", "Not yet, try another choice.")
              : ""}
      </p>
      {done ? null : (
        <div className="chips">
          <button type="button" aria-expanded={hinted} onClick={() => setHinted(!hinted)}>{t(lang, "Gợi ý", "Hint")}</button>
          <button type="button" onClick={() => setRevealed(true)}>{t(lang, "Xem lời giải", "Show the solution")}</button>
        </div>
      )}
      {hinted && !done ? <p className="dd-hint"><MathText text={say(hint)} /></p> : null}
      {done ? <>
        <p className="dd-why"><MathText text={say(why)} /></p>
        {dive.id === "probability" && <Dice lang={lang} />}
        <div className="chips">
          <button type="button" onClick={() => { setWrong([]); setSolved(false); setRevealed(false); setHinted(false); }}>
            {t(lang, "Thử lại câu đố", "Try the puzzle again")}
          </button>
        </div>
      </> : null}
    </section>
  );
}
