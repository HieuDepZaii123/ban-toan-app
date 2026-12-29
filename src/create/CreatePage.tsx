import { useEffect, useMemo, useState } from "react";
import { A } from "../lib/route.tsx";
import { t } from "../lib/text.ts";
import { useRoute } from "../lib/useRoute.ts";
import { PageFrame } from "../ui/PageFrame.tsx";
import { useLang } from "../ui/useLang.ts";
import { artPath, artSvg, gcd, rosePetals, spiroLobes, spiroTurns, type ArtKind, type ArtParams } from "./art.ts";
import { FIND_ALL, type FindAll } from "./findAll.ts";
import { GAMES, judgeExpr, type NumberGame } from "./numbers.ts";
import { LIMITS, decodePuzzle, encodePuzzle, readAnswer, sameAnswer, type MyPuzzle } from "./share.ts";
import "./create.css";

type Lang = "vi" | "en";
const pick = (lang: Lang, text: { vi: string; en: string }) => (lang === "en" ? text.en : text.vi);

function Slider({ label, value, min, max, step = 1, onChange }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void }) {
  return (
    <label className="make-slider">
      <span>
        {label}: <b>{value}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(event) => onChange(event.target.valueAsNumber)} />
    </label>
  );
}

/** Vẽ bằng toán: chọn một họ đường cong, kéo tham số, đọc quy luật, tải hình về. */
function ArtStudio({ lang }: { lang: Lang }) {
  const [kind, setKind] = useState<ArtKind>("rose");
  const [p, setP] = useState<ArtParams>({ rose: { k: 5 }, spiro: { R: 7, r: 3, d: 5 }, lissajous: { a: 3, b: 2, phase: 90 } });
  const path = useMemo(() => artPath(kind, p), [kind, p]);
  const kinds: { id: ArtKind; vi: string; en: string }[] = [
    { id: "rose", vi: "Hoa hồng toán học", en: "Maths rose" },
    { id: "spiro", vi: "Bánh xe vẽ hoa văn", en: "Spirograph" },
    { id: "lissajous", vi: "Đường Lissajous", en: "Lissajous curve" },
  ];
  const fact = (() => {
    if (kind === "rose") {
      const k = p.rose.k;
      return t(
        lang,
        `r = cos(${k}θ): k = ${k} là số ${k % 2 ? "lẻ" : "chẵn"} nên hoa có ${rosePetals(k)} cánh.`,
        `r = cos(${k}θ): k = ${k} is ${k % 2 ? "odd" : "even"}, so the rose has ${rosePetals(k)} petals.`,
      );
    }
    if (kind === "spiro") {
      const { R, r, d } = p.spiro;
      if (d === 0) return t(lang, "Bút đặt đúng tâm bánh xe (d = 0) nên chỉ vẽ ra một đường tròn.", "The pen sits at the wheel's centre (d = 0), so it only draws a circle.");
      return t(
        lang,
        `ƯCLN(${R}, ${r}) = ${gcd(R, r)}, nên tâm bánh xe đi ${spiroTurns(R, r)} vòng quanh vòng lớn thì hình khép lại, với ${spiroLobes(R, r)} múi.`,
        `gcd(${R}, ${r}) = ${gcd(R, r)}, so the wheel's centre goes round the ring ${spiroTurns(R, r)} times before the curve closes, with ${spiroLobes(R, r)} lobes.`,
      );
    }
    const { a, b } = p.lissajous;
    const g = gcd(a, b);
    return g > 1
      ? t(
          lang,
          `ƯCLN(${a}, ${b}) = ${g}, nên hình trùng với hình của a = ${a / g}, b = ${b / g}: chỉ tỉ số a : b quyết định hình dạng.`,
          `gcd(${a}, ${b}) = ${g}, so this is the same picture as a = ${a / g}, b = ${b / g}: only the ratio a : b decides the shape.`,
        )
      : t(
          lang,
          `Tỉ số a : b = ${a} : ${b}. Thử giữ tỉ số này nhưng nhân cả hai với 2: hình có đổi không?`,
          `The ratio a : b is ${a} : ${b}. Try doubling both: does the picture change?`,
        );
  })();
  const download = () => {
    const blob = new Blob([artSvg(kind, p)], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ban-toan-${kind}.svg`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const set = <K extends ArtKind>(k: K, patch: Partial<ArtParams[K]>) => setP((old) => ({ ...old, [k]: { ...old[k], ...patch } }));

  return (
    <section className="make-card" aria-labelledby="make-art">
      <h2 id="make-art">{t(lang, "Vẽ bằng toán", "Draw with maths")}</h2>
      <p>
        {t(
          lang,
          "Mỗi hình dưới đây là một công thức. Đổi các con số để tạo hoa văn của riêng bạn. Trước khi kéo, thử đoán hình sẽ có bao nhiêu cánh hay bao nhiêu múi.",
          "Each picture is a formula. Change the numbers to make your own pattern. Before you slide, guess how many petals or lobes it will have.",
        )}
      </p>
      <div className="chips" role="group" aria-label={t(lang, "Loại hình", "Kind of curve")}>
        {kinds.map((k) => (
          <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
            {pick(lang, k)}
          </button>
        ))}
      </div>
      <div className="make-art">
        <svg viewBox="0 0 200 200" role="img" aria-label={fact}>
          <path d={path} />
        </svg>
        <div className="make-controls">
          {kind === "rose" ? <Slider label="k" value={p.rose.k} min={1} max={12} onChange={(k) => set("rose", { k })} /> : null}
          {kind === "spiro" ? (
            <>
              <Slider label={t(lang, "Vòng lớn R", "Big ring R")} value={p.spiro.R} min={3} max={20} onChange={(R) => set("spiro", { R, r: Math.min(p.spiro.r, R - 1) })} />
              <Slider label={t(lang, "Bánh xe r", "Wheel r")} value={p.spiro.r} min={1} max={p.spiro.R - 1} onChange={(r) => set("spiro", { r })} />
              <Slider label={t(lang, "Vị trí bút d", "Pen offset d")} value={p.spiro.d} min={0} max={15} onChange={(d) => set("spiro", { d })} />
            </>
          ) : null}
          {kind === "lissajous" ? (
            <>
              <Slider label="a" value={p.lissajous.a} min={1} max={9} onChange={(a) => set("lissajous", { a })} />
              <Slider label="b" value={p.lissajous.b} min={1} max={9} onChange={(b) => set("lissajous", { b })} />
              <Slider label={t(lang, "Lệch pha φ (độ)", "Phase φ (degrees)")} value={p.lissajous.phase} min={0} max={180} step={5} onChange={(phase) => set("lissajous", { phase })} />
            </>
          ) : null}
          <p className="make-fact" aria-live="polite">{fact}</p>
          <button type="button" className="text-btn" onClick={download}>{t(lang, "Tải hình về (SVG)", "Download the picture (SVG)")}</button>
        </div>
      </div>
    </section>
  );
}

/** Một số, nhiều cách: mọi cách đúng đều được giữ lại, cách trùng thì bỏ qua. */
function NumberMaker({ game, lang }: { game: NumberGame; lang: Lang }) {
  const [text, setText] = useState("");
  const [found, setFound] = useState<{ target: number; text: string }[]>([]);
  const [msg, setMsg] = useState("");
  const many = game.targets.length > 1;
  const submit = () => {
    const r = judgeExpr(game, text);
    if (!r.ok) {
      const digits = game.digits.join(", ");
      setMsg(
        r.why === "syntax"
          ? t(lang, "Chưa đọc được. Chỉ dùng số, + − × ÷ và dấu ngoặc.", "Couldn't read that. Use only numbers, + − × ÷ and brackets.")
          : r.why === "zero"
            ? t(lang, "Có phép chia cho 0.", "That divides by 0.")
            : r.why === "digits"
              ? t(lang, `Cần dùng mỗi số ${digits} đúng một lần.`, `Use each of ${digits} exactly once.`)
              : t(lang, `Biểu thức này ra ${(r.value ?? "").replace(".", ",")}, chưa phải số cần tìm.`, `That makes ${r.value ?? ""}, not the number you need.`),
      );
      return;
    }
    if (found.some((f) => f.text === r.text)) {
      setMsg(t(lang, "Cách này bạn đã tìm rồi. Thử một cách khác!", "You've found that one already. Try another!"));
      return;
    }
    if (many && found.some((f) => f.target === r.target)) {
      setMsg(t(lang, `Đúng, ra ${r.target}! Bạn đã có số này, thêm cách mới vào danh sách.`, `Right, that's ${r.target}! You had this number, so it's another way.`));
    } else setMsg(t(lang, `Đúng, ra ${r.target}!`, `Right, that's ${r.target}!`));
    setFound((old) => [...old, { target: r.target, text: r.text }]);
    setText("");
  };
  const reached = new Set(found.map((f) => f.target));
  return (
    <article className="make-card make-game" aria-labelledby={`g-${game.id}`}>
      <h3 id={`g-${game.id}`}>{pick(lang, game.title)}</h3>
      <p>{pick(lang, game.note)}</p>
      {many ? (
        <ul className="make-targets" aria-label={t(lang, "Các số cần tạo", "Numbers to make")}>
          {game.targets.map((target) => (
            <li key={target} className={reached.has(target) ? "is-done" : undefined}>
              {target}
            </li>
          ))}
        </ul>
      ) : null}
      <form
        className="make-row"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <label>
          <span className="sr-only">{t(lang, "Biểu thức của bạn", "Your expression")}</span>
          <input value={text} onChange={(event) => setText(event.target.value)} placeholder={t(lang, "Ví dụ (1 + 2) × 3 + 4", "For example (1 + 2) × 3 + 4")} />
        </label>
        <button type="submit" className="text-btn">{t(lang, "Thử", "Try")}</button>
      </form>
      <p className="make-msg" aria-live="polite">{msg}</p>
      {found.length ? (
        <>
          <p>
            {many
              ? t(lang, `Đã tạo được ${reached.size} trên ${game.targets.length} số, bằng ${found.length} cách.`, `${reached.size} of ${game.targets.length} numbers made, in ${found.length} ways.`)
              : t(lang, `Bạn đã tìm ra ${found.length} cách.`, `You've found ${found.length} ${found.length === 1 ? "way" : "ways"}.`)}
          </p>
          <ol className="make-found">
            {found.map((f) => (
              <li key={f.text}>
                {f.text.replace(/\*/g, " × ").replace(/\//g, " ÷ ").replace(/\+/g, " + ").replace(/-/g, " − ")} = {f.target}
              </li>
            ))}
          </ol>
        </>
      ) : null}
    </article>
  );
}

/** Tìm cho hết: nhận mọi đáp án đúng, đếm còn thiếu bao nhiêu. */
function FindAllCard({ task, lang }: { task: FindAll; lang: Lang }) {
  const [values, setValues] = useState<string[]>(task.fields.map(() => ""));
  const [found, setFound] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const submit = () => {
    const nums = values.map((v) => Number(v.trim()));
    if (nums.some((n) => !Number.isInteger(n) || n <= 0)) return setMsg(t(lang, "Hãy gõ các số nguyên dương.", "Type whole numbers above 0."));
    if (!task.check(nums)) return setMsg(t(lang, "Bộ số này chưa thỏa đề. Kiểm lại nhé.", "Those numbers don't fit. Check again."));
    const key = task.key(nums);
    if (found.includes(key)) return setMsg(t(lang, "Đáp án này bạn đã có. Còn đáp án nào khác?", "You have that one. Is there another?"));
    const next = [...found, key];
    setFound(next);
    setValues(task.fields.map(() => ""));
    setMsg(next.length === task.total ? t(lang, "Bạn đã tìm hết! Đọc vì sao chỉ có chừng ấy.", "You found them all! Read why there are no more.") : t(lang, "Đúng! Tìm tiếp nhé.", "Right! Keep looking."));
  };
  const done = found.length >= task.total;
  return (
    <article className="make-card" aria-labelledby={`f-${task.id}`}>
      <h3 id={`f-${task.id}`}>{pick(lang, task.title)}</h3>
      <p>{pick(lang, task.ask)}</p>
      <form
        className="make-row"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        {task.fields.map((field, i) => (
          <label key={field} className="make-num">
            <span>{field}</span>
            <input
              inputMode="numeric"
              value={values[i] ?? ""}
              disabled={done}
              onChange={(event) => setValues((old) => old.map((v, j) => (j === i ? event.target.value : v)))}
            />
          </label>
        ))}
        <button type="submit" className="text-btn" disabled={done}>{t(lang, "Thêm", "Add")}</button>
      </form>
      <p className="make-msg" aria-live="polite">{msg}</p>
      <p>{t(lang, `Đã tìm ${found.length} trên ${task.total} đáp án.`, `${found.length} of ${task.total} found.`)}</p>
      {found.length ? <p className="make-found-line">{found.join("; ")}</p> : null}
      {done ? (
        <div className="make-why">
          <h4>{t(lang, "Vì sao chỉ có chừng ấy", "Why there are no more")}</h4>
          <p>{pick(lang, task.why)}</p>
        </div>
      ) : null}
    </article>
  );
}

/** Giải một câu đố bạn bè gửi qua đường dẫn. Chữ của người gửi chỉ hiện như chữ thường. */
function FriendPuzzle({ puzzle, lang }: { puzzle: MyPuzzle; lang: Lang }) {
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "right" | "wrong">("idle");
  const [hint, setHint] = useState(false);
  return (
    <section className="make-card make-friend" aria-labelledby="make-friend">
      <p className="kicker">{t(lang, "Câu đố bạn bè gửi", "A puzzle from a friend")}</p>
      <h2 id="make-friend">{puzzle.title}</h2>
      <p className="make-pre">{puzzle.ask}</p>
      <form
        className="make-row"
        onSubmit={(event) => {
          event.preventDefault();
          const v = readAnswer(text);
          setState(v !== null && sameAnswer(v, puzzle.answer) ? "right" : "wrong");
        }}
      >
        <label>
          <span>{t(lang, "Đáp số", "Answer")}</span>
          <input inputMode="decimal" value={text} onChange={(event) => setText(event.target.value)} />
        </label>
        <button type="submit" className="text-btn">{t(lang, "Kiểm tra", "Check")}</button>
        {puzzle.hint && !hint ? (
          <button type="button" className="text-btn" onClick={() => setHint(true)}>{t(lang, "Gợi ý", "Hint")}</button>
        ) : null}
      </form>
      <p className="make-msg" aria-live="polite">
        {state === "right" ? t(lang, "Đúng rồi!", "Right!") : state === "wrong" ? t(lang, "Chưa đúng, thử lại nhé.", "Not yet, try again.") : ""}
      </p>
      {hint ? <p className="make-pre make-hint">{puzzle.hint}</p> : null}
      {state === "right" && puzzle.why ? <p className="make-pre">{puzzle.why}</p> : null}
      <p className="lecture-note">
        {t(lang, "Câu đố này do người gửi tự viết, Bàn Toán không kiểm tra nội dung.", "The sender wrote this puzzle. Bàn Toán has not checked it.")}
      </p>
    </section>
  );
}

/** Tự ra câu đố rồi tạo đường dẫn gửi bạn bè. */
function PuzzleMaker({ lang }: { lang: Lang }) {
  const [form, setForm] = useState({ title: "", ask: "", answer: "", hint: "", why: "" });
  const [link, setLink] = useState("");
  const [msg, setMsg] = useState("");
  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (event: { target: { value: string } }) => setForm((old) => ({ ...old, [key]: event.target.value })),
  });
  const make = () => {
    const answer = readAnswer(form.answer);
    if (!form.title.trim() || !form.ask.trim()) return setMsg(t(lang, "Hãy đặt tên và viết đề bài.", "Give it a title and write the question."));
    if (answer === null) return setMsg(t(lang, "Đáp số cần là một con số, ví dụ 12 hoặc 7,5.", "The answer needs to be a number, like 12 or 7.5."));
    const code = encodePuzzle({ title: form.title, ask: form.ask, answer, hint: form.hint, why: form.why });
    const base = lang === "en" ? "/en/sang-tao" : "/sang-tao";
    setLink(`${window.location.origin}${base}?de=${code}`);
    setMsg(t(lang, "Đường dẫn đã sẵn sàng. Gửi cho bạn bè để họ giải thử.", "Your link is ready. Send it to friends to try."));
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setMsg(t(lang, "Đã chép đường dẫn.", "Link copied."));
    } catch {
      setMsg(t(lang, "Không chép được, bạn hãy chọn đường dẫn và chép bằng tay.", "Couldn't copy. Select the link and copy it by hand."));
    }
  };
  return (
    <section className="make-card" aria-labelledby="make-own">
      <h2 id="make-own">{t(lang, "Tự ra câu đố", "Make your own puzzle")}</h2>
      <p>
        {t(
          lang,
          "Ra đề là cách hiểu bài sâu nhất: bạn phải biết đề cần những gì và đáp số đến từ đâu. Viết một câu đố, Bàn Toán gói nó vào một đường dẫn để bạn gửi cho bạn bè. Câu đố nằm ngay trong đường dẫn, không lưu lên máy chủ. Đừng ghi tên thật, số điện thoại hay địa chỉ vào đề.",
          "Posing a problem is the deepest way to understand it: you must know what the question needs and where the answer comes from. Write a puzzle and Bàn Toán packs it into a link to send to friends. The puzzle lives inside the link and is not stored on a server. Don't put real names, phone numbers or addresses in it.",
        )}
      </p>
      <form
        className="make-form"
        onSubmit={(event) => {
          event.preventDefault();
          make();
        }}
      >
        <label>
          <span>{t(lang, "Tên câu đố", "Title")}</span>
          <input maxLength={LIMITS.title} {...field("title")} />
        </label>
        <label>
          <span>{t(lang, "Đề bài", "Question")}</span>
          <textarea rows={4} maxLength={LIMITS.ask} {...field("ask")} />
        </label>
        <label>
          <span>{t(lang, "Đáp số (một con số)", "Answer (a number)")}</span>
          <input inputMode="decimal" {...field("answer")} />
        </label>
        <label>
          <span>{t(lang, "Gợi ý (không bắt buộc)", "Hint (optional)")}</span>
          <input maxLength={LIMITS.hint} {...field("hint")} />
        </label>
        <label>
          <span>{t(lang, "Lời giải hiện ra khi bạn bè giải đúng (không bắt buộc)", "Solution shown once a friend gets it (optional)")}</span>
          <textarea rows={3} maxLength={LIMITS.why} {...field("why")} />
        </label>
        <button type="submit" className="text-btn">{t(lang, "Tạo đường dẫn", "Make the link")}</button>
      </form>
      <p className="make-msg" aria-live="polite">{msg}</p>
      {link ? (
        <p className="make-link">
          <input readOnly value={link} aria-label={t(lang, "Đường dẫn câu đố", "Puzzle link")} onFocus={(event) => event.target.select()} />
          <button type="button" className="text-btn" onClick={() => void copy()}>{t(lang, "Chép", "Copy")}</button>
        </p>
      ) : null}
    </section>
  );
}

/**
 * Xưởng sáng tạo: nơi người học tự làm ra thứ của mình bằng toán. Vẽ hoa văn từ công thức,
 * tìm nhiều cách tạo một số, tìm cho hết các đáp án của bài nhiều nghiệm, và tự ra câu đố gửi bạn bè.
 */
export function CreatePage() {
  const lang = useLang();
  const { search } = useRoute();
  useEffect(() => {
    document.title = t(lang, "Xưởng sáng tạo · Bàn Toán", "Creative studio · Bàn Toán");
  }, [lang]);
  const friend = useMemo(() => decodePuzzle(new URLSearchParams(search).get("de")), [search]);
  return (
    <PageFrame
      kicker={t(lang, "Khám phá", "Explore")}
      title={t(lang, "Xưởng sáng tạo", "Creative studio")}
      lead={t(
        lang,
        "Ở đây không có một đáp án duy nhất. Bạn tự vẽ, tự tìm nhiều cách, tự ra đề. Toán là để làm ra thứ của riêng mình.",
        "There is no single answer here. You draw, find many ways and pose your own problems. Maths is for making things of your own.",
      )}
    >
      {friend ? <FriendPuzzle puzzle={friend} lang={lang} /> : null}
      <ArtStudio lang={lang} />
      <section className="make-section" aria-labelledby="make-ways">
        <h2 id="make-ways">{t(lang, "Một số, nhiều cách", "One number, many ways")}</h2>
        <p>
          {t(
            lang,
            "Dùng các số cho sẵn, mỗi số đúng một lần, cùng + − × ÷ và dấu ngoặc. Mọi cách đúng đều được tính.",
            "Use the given numbers, each exactly once, with + − × ÷ and brackets. Every correct way counts.",
          )}
        </p>
        <div className="make-grid">
          {GAMES.map((game) => (
            <NumberMaker key={game.id} game={game} lang={lang} />
          ))}
        </div>
      </section>
      <section className="make-section" aria-labelledby="make-all">
        <h2 id="make-all">{t(lang, "Tìm cho hết", "Find them all")}</h2>
        <p>{t(lang, "Bài có nhiều đáp án. Tìm từng cái, rồi tự hỏi: làm sao biết mình đã tìm đủ?", "Problems with several answers. Find each one, then ask yourself: how do you know you have them all?")}</p>
        <div className="make-grid">
          {FIND_ALL.map((task) => (
            <FindAllCard key={task.id} task={task} lang={lang} />
          ))}
        </div>
      </section>
      <PuzzleMaker lang={lang} />
      <p className="make-more">
        {t(lang, "Muốn nghĩ thêm? ", "Want more to think about? ")}
        <A href="/tu-duy">{t(lang, "Tư duy và sáng tạo: tìm lỗi sai, phản ví dụ, tự ra đề theo lớp", "Thinking and creating: spot errors, counterexamples, pose problems by grade")}</A>
        {" · "}
        <A href="/xuong-hinh">{t(lang, "Xưởng hình", "Workshop")}</A>
      </p>
    </PageFrame>
  );
}
