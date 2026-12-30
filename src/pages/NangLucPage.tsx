import { useEffect, useMemo, useState } from "react";
import {
  BAND_GRADES,
  BAND_LABEL,
  BANDS,
  COMPETENCIES,
  competencyById,
  HUB_TITLE,
  itemsFor,
  THINK_KIND_COMPETENCY,
  type Band,
  type Bi,
  type Competency,
  type Item,
  type Named,
} from "../content/nangLuc/index.ts";
import { thinkByGrade } from "../content/think/index.ts";
import { parseNumericAnswer } from "../lib/parseNumericAnswer.ts";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { useInterfaceLanguage } from "../ui/interfaceLanguage.ts";
import { MathText } from "../ui/MathText.tsx";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import "./nangLuc.css";

const STORE = "bt-nang-luc-v1";

function readSolved(): Set<string> {
  try {
    const raw = localStorage.getItem(STORE);
    const list: unknown = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(list) ? list.filter((x): x is string => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

function useSolved(): [Set<string>, (id: string) => void] {
  const [solved, setSolved] = useState(readSolved);
  const mark = (id: string) =>
    setSolved((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev).add(id);
      try {
        localStorage.setItem(STORE, JSON.stringify([...next]));
      } catch {
        // Không lưu được (chế độ riêng tư): vẫn tính trong phiên này.
      }
      return next;
    });
  return [solved, mark];
}

function useSay() {
  const lang = useLang();
  return (text: Bi) => (lang === "en" ? text.en : text.vi);
}

function useName() {
  const ui = useInterfaceLanguage();
  return (text: Named) => text[ui];
}

/** Trang /nang-luc và /nang-luc/<năng lực>. */
export function NangLucPage({ path }: { path: string }) {
  const id = path.replace(/^\/nang-luc\/?/, "");
  const competency = competencyById[id];
  if (id && !competency) return <Missing />;
  return competency ? <CompetencyView key={competency.id} competency={competency} /> : <Hub />;
}

function Missing() {
  const lang = useLang();
  return (
    <PageFrame kicker="404" title={t(lang, "Không có năng lực này", "There is no such skill")}>
      <p><A href="/nang-luc">{t(lang, "Xem tám năng lực tư duy", "See the eight thinking skills")}</A></p>
    </PageFrame>
  );
}

function Hub() {
  const lang = useLang();
  const name = useName();
  const say = useSay();
  const [solved] = useSolved();
  useEffect(() => {
    document.title = `${name(HUB_TITLE)} · Bàn Toán`;
  });
  return (
    <PageFrame
      kicker={t(lang, "Tư duy", "Thinking")}
      title={name(HUB_TITLE)}
      lead={t(
        lang,
        "Học cách tư duy, phân tích và giải quyết vấn đề bằng toán học. Mỗi năng lực có lời giải thích dễ hiểu, một ví dụ mẫu và bài luyện cho lớp 1–5, 6–9 và 10–12. Đáp số đã được kiểm bằng SymPy, bài chứng minh được kiểm bằng Lean.",
        "Learn to think, analyse and solve problems with maths. Each skill has a plain explanation, a worked example and practice for grades 1–5, 6–9 and 10–12. Answers are checked with SymPy and proofs with Lean.",
      )}
    >
      <div className="nl-grid">
        {COMPETENCIES.map((c, i) => {
          const items = itemsFor(c.id);
          const done = items.filter((item) => solved.has(item.id)).length;
          return (
            <A key={c.id} className="study-card nl-card" href={`/nang-luc/${c.id}`}>
              <span>
                <small className="nl-num">{i + 1}</small>
                <strong>{name(c.name)}</strong>
                <small className="lecture-note"><MathText text={say(c.short)} /></small>
                <small className="nl-progress">{t(lang, `Đã làm ${done}/${items.length} bài`, `${done} of ${items.length} done`)}</small>
              </span>
              <span aria-hidden="true">→</span>
            </A>
          );
        })}
      </div>
      <section className="tool-card">
        <h2>{t(lang, "Luyện thế nào cho hiệu quả", "How to practise well")}</h2>
        <ul className="method-guide">
          <li><b>{t(lang, "Tự nghĩ trước", "Think first")}</b><span>{t(lang, "Gợi ý và lời giải nằm sau một cú bấm. Thử ít nhất một lần trước khi mở.", "Hints and solutions sit behind a click. Have one try before you open them.")}</span></li>
          <li><b>{t(lang, "Sai cũng được", "Mistakes are fine")}</b><span>{t(lang, "Chọn sai thì bạn thấy ngay vì sao, và vẫn được thử tiếp.", "A wrong pick shows you why at once, and you can keep trying.")}</span></li>
          <li><b>{t(lang, "Đọc câu rút ra", "Read the takeaway")}</b><span>{t(lang, "Mỗi bài kết thúc bằng một câu về năng lực vừa luyện; đó là điều mang sang bài khác.", "Each problem ends with one line about the skill; that is what carries over to new problems.")}</span></li>
        </ul>
        <p className="note">
          {t(lang, "Tiến độ được lưu trên máy này. Muốn thêm bài theo từng lớp? ", "Progress is saved on this device. Want more by grade? ")}
          <A href="/tu-duy">{t(lang, "Vào Tư duy và sáng tạo", "Open Thinking and creating")}</A>.
        </p>
      </section>
    </PageFrame>
  );
}

function CompetencyView({ competency }: { competency: Competency }) {
  const lang = useLang();
  const say = useSay();
  const name = useName();
  const { search } = useRoute();
  const fromQuery = new URLSearchParams(search).get("khoi");
  const [band, setBand] = useState<Band>(BANDS.includes(fromQuery as Band) ? (fromQuery as Band) : "6-9");
  const [solved, mark] = useSolved();
  const index = COMPETENCIES.findIndex((c) => c.id === competency.id);
  const prev = COMPETENCIES[(index + COMPETENCIES.length - 1) % COMPETENCIES.length]!;
  const next = COMPETENCIES[(index + 1) % COMPETENCIES.length]!;
  const items = itemsFor(competency.id, band);
  const more = useMemo(() => {
    const kinds = Object.entries(THINK_KIND_COMPETENCY).filter(([, c]) => c === competency.id).map(([k]) => k);
    return BAND_GRADES[band]
      .map((grade) => ({ grade, count: (thinkByGrade[grade] ?? []).filter((p) => kinds.includes(p.kind)).length }))
      .filter((row) => row.count > 0);
  }, [band, competency.id]);
  useEffect(() => {
    document.title = `${name(competency.name)} · ${name(HUB_TITLE)} · Bàn Toán`;
  });
  return (
    <PageFrame kicker={<A href="/nang-luc">{name(HUB_TITLE)}</A>} title={name(competency.name)} lead={<MathText text={say(competency.short)} />}>
      <section className="tool-card">
        <h2>{t(lang, "Năng lực này là gì", "What this skill is")}</h2>
        <p><MathText text={say(competency.what)} /></p>
        <h3>{t(lang, "Vì sao quan trọng", "Why it matters")}</h3>
        <p><MathText text={say(competency.why)} /></p>
        <h3>{t(lang, "Dấu hiệu bạn đang dùng nó", "Signs you are using it")}</h3>
        <ul>{competency.signs.map((s, i) => <li key={i}><MathText text={say(s)} /></li>)}</ul>
      </section>

      <Example competency={competency} />

      <section className="stream" aria-labelledby="nl-practice">
        <h2 id="nl-practice">{t(lang, "Luyện tập theo lớp", "Practice by grade")}</h2>
        <div className="read-switch" role="tablist" aria-label={t(lang, "Khối lớp", "Grade band")}>
          {BANDS.map((b) => {
            const list = itemsFor(competency.id, b);
            const done = list.filter((item) => solved.has(item.id)).length;
            return (
              <button key={b} type="button" role="tab" aria-selected={band === b} onClick={() => setBand(b)}>
                {name(BAND_LABEL[b])} <small>{done}/{list.length}</small>
              </button>
            );
          })}
        </div>
        {items.map((item, i) => (
          <Practice key={item.id} item={item} number={i + 1} solved={solved.has(item.id)} onSolved={() => mark(item.id)} />
        ))}
        {more.length ? (
          <p className="note">
            {t(lang, "Thêm bài cùng kiểu trong kho Tư duy: ", "More of this kind in the thinking bank: ")}
            {more.map((row, i) => (
              <span key={row.grade}>
                {i ? " · " : ""}
                <A href={`/kien-thuc/${row.grade}/tu-duy`}>{t(lang, `Lớp ${row.grade} (${row.count})`, `Grade ${row.grade} (${row.count})`)}</A>
              </span>
            ))}
          </p>
        ) : null}
      </section>

      <section className="stream">
        <h2>{t(lang, "Luyện tiếp ở chỗ khác trong Bàn Toán", "Keep practising elsewhere in Bàn Toán")}</h2>
        <div className="study-list">
          {competency.related.map((r) => (
            <A key={r.href} className="study-card" href={r.href}>
              <span>
                <strong>{say(r.label)}</strong>
                <small className="lecture-note">{say(r.note)}</small>
              </span>
              <span aria-hidden="true">→</span>
            </A>
          ))}
        </div>
      </section>

      <nav className="nl-pager" aria-label={t(lang, "Năng lực khác", "Other skills")}>
        <A href={`/nang-luc/${prev.id}`}>← {name(prev.name)}</A>
        <A href="/nang-luc">{t(lang, "Cả tám năng lực", "All eight skills")}</A>
        <A href={`/nang-luc/${next.id}`}>{name(next.name)} →</A>
      </nav>
    </PageFrame>
  );
}

function Example({ competency }: { competency: Competency }) {
  const lang = useLang();
  const say = useSay();
  const { example } = competency;
  const [open, setOpen] = useState(0);
  const all = open >= example.steps.length;
  return (
    <section className="tool-card nl-example">
      <p className="note">{t(lang, "Ví dụ mẫu", "Worked example")}</p>
      <h2><MathText text={say(example.title)} /></h2>
      <p><MathText text={say(example.prompt)} /></p>
      <ol className="nl-steps">
        {example.steps.slice(0, open).map((s, i) => <li key={i}><MathText text={say(s)} /></li>)}
      </ol>
      {all ? (
        <p className="nl-ok"><b><MathText text={say(example.answer)} /></b></p>
      ) : (
        <button type="button" className="text-btn" onClick={() => setOpen(open + 1)}>
          {open === 0 ? t(lang, "Tự nghĩ trước, rồi xem bước đầu", "Think first, then see the first step") : t(lang, "Xem bước tiếp theo", "Show the next step")}
        </button>
      )}
      {all && example.lean ? <p className="note">{t(lang, "Đã kiểm bằng Lean: ", "Checked with Lean: ")}<code>{example.lean}</code></p> : null}
    </section>
  );
}

/** Thứ tự xáo cố định theo mã bài, để lần nào mở cũng giống nhau. */
function shuffled(seed: string, count: number): number[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const order = Array.from({ length: count }, (_, i) => i);
  for (let i = count - 1; i > 0; i -= 1) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j]!, order[i]!];
  }
  if (count > 1 && order.every((v, i) => v === i)) order.push(order.shift()!);
  return order;
}

type Verdict = { right: boolean; text: string } | null;

export function Practice({ item, number, solved, onSolved }: { item: Item; number: number; solved: boolean; onSolved: () => void }) {
  const lang = useLang();
  const say = useSay();
  const [verdict, setVerdict] = useState<Verdict>(null);
  const [wrong, setWrong] = useState<number[]>([]);
  const [raw, setRaw] = useState("");
  const [placed, setPlaced] = useState(0);
  const [hint, setHint] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [follow, setFollow] = useState<number | null>(null);
  const done = verdict?.right === true;
  const open = done || reveal;
  const ask = item.ask;

  const win = (text: string) => {
    setVerdict({ right: true, text });
    onSolved();
  };
  const miss = (text: string) => setVerdict({ right: false, text });

  const pick = (k: number, correct: number) => {
    if (done || wrong.includes(k)) return;
    if (k === correct) win(t(lang, "Đúng rồi.", "Right."));
    else {
      setWrong([...wrong, k]);
      miss(t(lang, "Chưa đúng. Thử lại, hoặc mở gợi ý.", "Not yet. Try again, or open the hint."));
    }
  };

  const submit = () => {
    if (ask.type === "number") {
      const value = parseNumericAnswer(raw);
      const target = parseNumericAnswer(ask.value)!;
      if (value === null) return miss(t(lang, "Hãy nhập một số, ví dụ 12 hoặc 3/4.", "Enter a number, such as 12 or 3/4."));
      if (Math.abs(value - target) <= 1e-9 * Math.max(1, Math.abs(target))) win(t(lang, "Đúng rồi.", "Right."));
      else miss(t(lang, "Chưa đúng. Soát lại từng bước, hoặc mở gợi ý.", "Not yet. Check each step, or open the hint."));
    } else if (ask.type === "counter") {
      const text = raw.trim().replace("−", "-");
      const n = /^-?\d+$/.test(text) ? Number(text) : NaN;
      if (!Number.isInteger(n)) return miss(t(lang, "Hãy nhập một số nguyên.", "Enter a whole number."));
      if (n < ask.min || n > ask.max) return miss(t(lang, `Hãy nhập số từ ${ask.min} đến ${ask.max}.`, `Enter a number from ${ask.min} to ${ask.max}.`));
      if (ask.breaks(n)) win(t(lang, `Đúng: ${n} là một phản ví dụ, câu nói sai.`, `Yes: ${n} is a counterexample, so the claim is false.`));
      else miss(t(lang, `Với ${n} câu nói vẫn đúng. Thử một số khác.`, `With ${n} the claim still holds. Try another number.`));
    }
  };

  const order = useMemo(() => (ask.type === "order" ? shuffled(item.id, ask.steps.length) : []), [ask, item.id]);
  const place = (step: number) => {
    if (ask.type !== "order" || done) return;
    if (step === placed) {
      setWrong([]);
      const nextPlaced = placed + 1;
      setPlaced(nextPlaced);
      if (nextPlaced === ask.steps.length) win(t(lang, "Bạn đã xếp xong chứng minh.", "You have put the proof in order."));
      else setVerdict(null);
    } else if (!wrong.includes(step)) {
      setWrong([...wrong, step]);
      miss(t(lang, "Bước này chưa dùng được ở đây: nó cần một điều chưa có ở các bước trên.", "This step cannot come yet: it needs something the steps above do not give."));
    }
  };

  return (
    <article className={`tool-card nl-item${solved ? " is-solved" : ""}`} aria-labelledby={`nl-${item.id}`}>
      <p className="note">
        {t(lang, `Bài ${number} · Lớp ${item.grade}`, `Problem ${number} · Grade ${item.grade}`)}
        {solved ? <span className="nl-badge">{t(lang, "Đã làm", "Done")}</span> : null}
      </p>
      <h3 id={`nl-${item.id}`}><MathText text={say(item.title)} /></h3>
      <p><MathText text={say(item.prompt)} /></p>

      {ask.type === "flaw" && item.shown ? (
        <div className="choices" role="group" aria-label={t(lang, "Chọn dòng sai", "Pick the wrong line")}>
          {item.shown.map((line, k) => (
            <button key={k} type="button" className={`choice${wrong.includes(k) ? " is-wrong" : ""}${done && k === ask.correct ? " is-right" : ""}`} disabled={done || wrong.includes(k)} onClick={() => pick(k, ask.correct)}>
              <span className="key">{k + 1}</span>
              <span className="choice-body"><MathText text={say(line)} /></span>
            </button>
          ))}
        </div>
      ) : item.shown ? (
        <ul className="nl-shown">{item.shown.map((line, k) => <li key={k}><MathText text={say(line)} /></li>)}</ul>
      ) : null}

      {ask.type === "choice" ? (
        <div className="choices" role="group" aria-label={t(lang, "Các phương án", "Options")}>
          {ask.options.map((option, k) => (
            <button key={k} type="button" className={`choice${wrong.includes(k) ? " is-wrong" : ""}${done && k === ask.correct ? " is-right" : ""}`} disabled={done || wrong.includes(k)} onClick={() => pick(k, ask.correct)}>
              <span className="key">{String.fromCharCode(65 + k)}</span>
              <span className="choice-body"><MathText text={say(option)} /></span>
            </button>
          ))}
        </div>
      ) : null}

      {ask.type === "number" || ask.type === "counter" ? (
        <form className="nl-answer" onSubmit={(event) => { event.preventDefault(); submit(); }}>
          <label>
            <span>{ask.type === "counter" ? t(lang, "Phản ví dụ của bạn", "Your counterexample") : t(lang, "Đáp số của bạn", "Your answer")}</span>
            <input value={raw} inputMode={ask.type === "counter" ? "numeric" : "decimal"} disabled={done} onChange={(event) => { setRaw(event.target.value); setVerdict(null); }} />
          </label>
          {ask.type === "number" && ask.unit ? <span className="nl-unit">{say(ask.unit)}</span> : null}
          <button type="submit" disabled={done}>{t(lang, "Kiểm", "Check")}</button>
        </form>
      ) : null}

      {ask.type === "order" ? (
        <>
          <ol className="nl-steps">
            {ask.steps.slice(0, placed).map((s, i) => <li key={i}><MathText text={say(s)} /></li>)}
          </ol>
          {placed < ask.steps.length ? (
            <div className="choices" role="group" aria-label={t(lang, `Chọn bước ${placed + 1}`, `Pick step ${placed + 1}`)}>
              <p className="note">{t(lang, `Bước ${placed + 1} là bước nào?`, `Which is step ${placed + 1}?`)}</p>
              {order.filter((step) => step >= placed).map((step) => (
                <button key={step} type="button" className={`choice${wrong.includes(step) ? " is-wrong" : ""}`} disabled={wrong.includes(step)} onClick={() => place(step)}>
                  <span className="choice-body"><MathText text={say(ask.steps[step]!)} /></span>
                </button>
              ))}
            </div>
          ) : null}
        </>
      ) : null}

      {verdict ? <p className={verdict.right ? "nl-ok" : "nl-bad"} role="status">{verdict.text}</p> : null}

      {!open ? (
        <p className="nl-actions">
          <button type="button" className="text-btn" aria-expanded={hint} onClick={() => setHint(!hint)}>{t(lang, "Gợi ý", "Hint")}</button>
          <button type="button" className="text-btn" onClick={() => setReveal(true)}>{t(lang, "Xem lời giải", "Show the solution")}</button>
        </p>
      ) : null}
      {hint && !open ? <p className="note"><MathText text={say(item.hint)} /></p> : null}

      {open ? (
        <div className="nl-solution">
          {ask.type === "counter" ? <p className="note">{t(lang, `Một phản ví dụ: ${ask.model}. Câu nói vẫn đúng với ${ask.holds.join(", ")}, nên nghe rất có lý.`, `One counterexample: ${ask.model}. The claim still holds for ${ask.holds.join(", ")}, which is why it sounds right.`)}</p> : null}
          {ask.type === "number" && !done ? <p className="note">{t(lang, "Đáp số: ", "Answer: ")}<b>{ask.value.replace(".", lang === "en" ? "." : ",")}</b>{ask.unit ? ` ${say(ask.unit)}` : ""}</p> : null}
          {ask.type === "order" && !done ? <ol className="nl-steps">{ask.steps.map((s, i) => <li key={i}><MathText text={say(s)} /></li>)}</ol> : null}
          {item.solution.map((s, i) => <p key={i}><MathText text={say(s)} /></p>)}
          {item.methods ? (
            <div className="nl-methods">
              {item.methods.map((m, i) => (
                <section key={i}>
                  <h4><MathText text={say(m.name)} /></h4>
                  {m.steps.map((s, k) => <p key={k}><MathText text={say(s)} /></p>)}
                </section>
              ))}
            </div>
          ) : null}
          {item.followUp ? (
            <div className="nl-follow">
              <p><b><MathText text={say(item.followUp.prompt)} /></b></p>
              <div className="choices" role="group" aria-label={t(lang, "Chọn cách", "Pick a method")}>
                {item.followUp.options.map((option, k) => (
                  <button key={k} type="button" aria-pressed={follow === k} className={`choice${follow === k ? (k === item.followUp!.correct ? " is-right" : " is-wrong") : ""}`} onClick={() => setFollow(k)}>
                    <span className="key">{String.fromCharCode(65 + k)}</span>
                    <span className="choice-body"><MathText text={say(option)} /></span>
                  </button>
                ))}
              </div>
              {follow !== null ? (
                <p className={follow === item.followUp.correct ? "nl-ok" : "nl-bad"} role="status">
                  {follow === item.followUp.correct ? t(lang, "Đúng. ", "Yes. ") : t(lang, "Chưa phải. ", "Not quite. ")}
                  <MathText text={say(item.followUp.why)} />
                </p>
              ) : null}
            </div>
          ) : null}
          {item.limits ? (
            <p className="nl-limits"><b>{t(lang, "Mô hình đúng tới đâu: ", "How far the model holds: ")}</b><MathText text={say(item.limits)} /></p>
          ) : null}
          <p className="nl-takeaway"><b>{t(lang, "Rút ra: ", "Takeaway: ")}</b><MathText text={say(item.takeaway)} /></p>
          {item.lean ? <p className="note">{t(lang, "Điều này đã được chứng minh bằng Lean: ", "This has been proved in Lean: ")}<code>{item.lean}</code></p> : null}
        </div>
      ) : null}
    </article>
  );
}

