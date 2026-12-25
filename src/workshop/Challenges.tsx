import { useEffect, useMemo, useState } from "react";
import { useRoute } from "../lib/useRoute.ts";
import { useLang } from "../ui/useLang.ts";
import { CHALLENGES, challengeById, type Challenge } from "./challenges.ts";
import { build, decode, encode, validStep, type Board, type Step } from "./rulerCompass.ts";
import "./challenges.css";

const W = 360, H = 260;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const BEST_KEY = "bt-construct-best";

export function pointName(i: number): string {
  return i < LETTERS.length ? LETTERS[i]! : `P${i + 1}`;
}

function readBest(): Record<string, number> {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(BEST_KEY) ?? "{}");
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
    return Object.fromEntries(Object.entries(raw).filter(([, v]) => Number.isInteger(v) && (v as number) > 0)) as Record<string, number>;
  } catch {
    return {};
  }
}

function saveBest(id: string, steps: number): Record<string, number> {
  const best = readBest();
  if (!best[id] || steps < best[id]!) best[id] = steps;
  try { localStorage.setItem(BEST_KEY, JSON.stringify(best)); } catch { /* storage blocked */ }
  return best;
}

export function stars(challenge: Challenge, steps: number | undefined): number {
  if (!steps) return 0;
  return steps <= challenge.par ? 2 : 1;
}

function Drawing({ board, challenge, picked, onPick, label }: {
  board: Board; challenge: Challenge; picked: number | null; onPick: (i: number) => void; label: string;
}) {
  return (
    <svg className="rc-board" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {board.objects.map((o, k) => {
        const given = k < board.givenObjects;
        if (o.kind === "circle") {
          const c = board.points[o.c]!, p = board.points[o.p]!;
          return <circle key={k} cx={c.x} cy={c.y} r={Math.hypot(p.x - c.x, p.y - c.y)} className="rc-circle" />;
        }
        const a = board.points[o.a]!, b = board.points[o.b]!;
        const len = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / len, uy = (b.y - a.y) / len;
        return <line key={k} x1={a.x - ux * 900} y1={a.y - uy * 900} x2={a.x + ux * 900} y2={a.y + uy * 900}
          className={given ? "rc-line is-given" : "rc-line"} />;
      })}
      {board.points.map((p, i) => {
        const given = i < challenge.points.length;
        const inside = p.x > -20 && p.x < W + 20 && p.y > -20 && p.y < H + 20;
        if (!inside) return null;
        return (
          <g key={i} className={`rc-point${given ? " is-given" : ""}${picked === i ? " is-picked" : ""}`} onClick={() => onPick(i)}>
            <circle cx={p.x} cy={p.y} r={11} className="rc-hit" />
            <circle cx={p.x} cy={p.y} r={given ? 4.5 : 3.2} />
            <text x={p.x + 7} y={p.y - 7}>{pointName(i)}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** Thử thách thước và compa: dựng đúng hình bằng ít bước nhất, phát lại và chia sẻ lời giải. */
export function Challenges() {
  const en = useLang() === "en";
  const say = (vi: string, english: string) => (en ? english : vi);
  const lang = en ? 1 : 0;
  const { path, search, go } = useRoute();
  const params = new URLSearchParams(search);
  const fromLink = challengeById(params.get("thu-thach"));
  const [challenge, setChallenge] = useState<Challenge>(fromLink ?? CHALLENGES[0]!);
  const [steps, setSteps] = useState<Step[]>(() => {
    if (!fromLink) return [];
    const wanted = decode(params.get("buoc") ?? "");
    return wanted.slice(0, build(fromLink.points, fromLink.lines, wanted).used);
  });
  const [tool, setTool] = useState<Step["kind"]>("circle");
  const [picked, setPicked] = useState<number | null>(null);
  const [from, setFrom] = useState("0");
  const [to, setTo] = useState("1");
  const [replay, setReplay] = useState<number | null>(null);
  const [best, setBest] = useState(readBest);
  const [note, setNote] = useState("");
  const [showHint, setShowHint] = useState(false);

  const full = useMemo(() => build(challenge.points, challenge.lines, steps).board, [challenge, steps]);
  const shown = useMemo(
    () => (replay === null ? full : build(challenge.points, challenge.lines, steps.slice(0, replay)).board),
    [challenge, steps, replay, full],
  );
  const done = challenge.done(full);

  useEffect(() => {
    if (done) setBest(saveBest(challenge.id, steps.length));
  }, [done, challenge.id, steps.length]);

  useEffect(() => {
    if (replay === null) return;
    if (replay >= steps.length) {
      const stop = window.setTimeout(() => setReplay(null), 900);
      return () => window.clearTimeout(stop);
    }
    const next = window.setTimeout(() => setReplay(replay + 1), 700);
    return () => window.clearTimeout(next);
  }, [replay, steps.length]);

  function choose(next: Challenge) {
    setChallenge(next);
    setSteps([]);
    setPicked(null);
    setReplay(null);
    setNote("");
    setShowHint(false);
    setFrom("0");
    setTo("1");
  }

  function draw(u: number, v: number) {
    const step: Step = tool === "line" ? { kind: "line", a: u, b: v } : { kind: "circle", c: u, p: v };
    if (!validStep(full, step)) {
      setNote(say("Bước này không vẽ được: hai điểm trùng nhau hoặc hình đã có.", "That step can't be drawn: the points coincide or it is already there."));
      return;
    }
    setSteps([...steps, step]);
    setNote("");
  }

  function pick(i: number) {
    if (replay !== null) return;
    if (picked === null) { setPicked(i); return; }
    if (picked !== i) draw(picked, i);
    setPicked(null);
  }

  async function share() {
    const query = new URLSearchParams({ "cong-cu": "thu-thach", "thu-thach": challenge.id, buoc: encode(steps) });
    const link = `${location.origin}${path}?${query.toString()}`;
    go(`${path}?${query.toString()}`, "replace");
    try {
      await navigator.clipboard.writeText(link);
      setNote(say("Đã chép đường dẫn. Ai mở sẽ thấy lại đúng các bước của bạn.", "Link copied. Anyone who opens it sees your exact steps."));
    } catch {
      setNote(say("Trình duyệt không cho chép. Đường dẫn trên thanh địa chỉ đã chứa lời giải của bạn.", "The browser blocked copying. The address bar now holds your solution."));
    }
  }

  const earned = stars(challenge, best[challenge.id]);
  const names = full.points.map((_, i) => pointName(i));
  const describe = (s: Step) => s.kind === "line"
    ? say(`Đường thẳng ${names[s.a]}${names[s.b]}`, `Line ${names[s.a]}${names[s.b]}`)
    : say(`Đường tròn tâm ${names[s.c]} qua ${names[s.p]}`, `Circle at ${names[s.c]} through ${names[s.p]}`);

  return (
    <section className="rc" aria-labelledby="rc-title">
      <h2 id="rc-title">{say("Thử thách thước và compa", "Ruler and compass challenges")}</h2>
      <p className="rc-lead">{say(
        "Chỉ có thước kẻ (đường thẳng qua hai điểm) và compa (đường tròn có tâm, đi qua một điểm). Giao điểm hiện ra tự động. Dựng đúng thì được một sao, bằng số bước chuẩn thì được hai sao.",
        "You only have a ruler (a line through two points) and a compass (a circle with a centre, through a point). Intersections appear on their own. A correct figure earns one star; matching the target number of steps earns two.",
      )}</p>
      <div className="read-switch rc-list" role="group" aria-label={say("Chọn thử thách", "Choose a challenge")}>
        {CHALLENGES.map((c) => {
          const s = stars(c, best[c.id]);
          return (
            <button type="button" key={c.id} aria-pressed={c.id === challenge.id} onClick={() => choose(c)}>
              {c.title[lang]}
              <span className="rc-stars" aria-hidden="true">{"★".repeat(s)}{"☆".repeat(2 - s)}</span>
              <span className="sr-only">{say(`, ${s} sao`, `, ${s} stars`)}</span>
            </button>
          );
        })}
      </div>
      <p className="rc-task"><strong>{challenge.task[lang]}</strong>{" "}
        {say(`Số bước chuẩn: ${challenge.par}.`, `Target: ${challenge.par} steps.`)}
        {earned > 0 && <> {say(`Kỷ lục của bạn: ${best[challenge.id]} bước.`, `Your best: ${best[challenge.id]} steps.`)}</>}
      </p>
      <div className="rc-body">
        <div>
          <div className="read-switch" role="group" aria-label={say("Dụng cụ", "Tool")}>
            <button type="button" aria-pressed={tool === "circle"} onClick={() => { setTool("circle"); setPicked(null); }}>{say("Compa", "Compass")}</button>
            <button type="button" aria-pressed={tool === "line"} onClick={() => { setTool("line"); setPicked(null); }}>{say("Thước", "Ruler")}</button>
          </div>
          <p className="rc-help">{tool === "circle"
            ? say("Chạm vào tâm, rồi chạm vào một điểm trên đường tròn.", "Tap the centre, then a point on the circle.")
            : say("Chạm vào hai điểm mà đường thẳng đi qua.", "Tap the two points the line goes through.")}
            {picked !== null && <> {say(`Đã chọn ${names[picked]}.`, `Picked ${names[picked]}.`)}</>}
          </p>
          <Drawing board={shown} challenge={challenge} picked={picked} onPick={pick}
            label={say(`Bảng dựng hình: ${challenge.title[0]}, ${shown.objects.length - shown.givenObjects} bước`, `Construction board: ${challenge.title[1]}, ${shown.objects.length - shown.givenObjects} steps`)} />
          <form className="rc-form" onSubmit={(event) => { event.preventDefault(); draw(Number(from), Number(to)); }}>
            <label>{tool === "circle" ? say("Tâm", "Centre") : say("Qua điểm", "Through")}
              <select value={from} onChange={(e) => setFrom(e.target.value)}>
                {names.map((n, i) => <option key={i} value={i}>{n}</option>)}
              </select>
            </label>
            <label>{tool === "circle" ? say("Đi qua", "Through point") : say("và điểm", "and")}
              <select value={to} onChange={(e) => setTo(e.target.value)}>
                {names.map((n, i) => <option key={i} value={i}>{n}</option>)}
              </select>
            </label>
            <button type="submit" className="text-btn" disabled={replay !== null}>{say("Vẽ", "Draw")}</button>
          </form>
        </div>
        <div className="rc-side">
          <h3>{say(`Các bước (${steps.length})`, `Steps (${steps.length})`)}</h3>
          {steps.length === 0 ? <p>{say("Chưa có bước nào.", "No steps yet.")}</p> : (
            <ol>{steps.map((s, i) => <li key={i} className={replay !== null && i >= replay ? "is-later" : undefined}>{describe(s)}</li>)}</ol>
          )}
          <div className="rc-tools">
            <button type="button" className="text-btn" disabled={!steps.length || replay !== null} onClick={() => setSteps(steps.slice(0, -1))}>{say("Hoàn tác", "Undo")}</button>
            <button type="button" className="text-btn" disabled={!steps.length || replay !== null} onClick={() => { setSteps([]); setNote(""); }}>{say("Làm lại", "Start over")}</button>
            <button type="button" className="text-btn" disabled={!steps.length || replay !== null} onClick={() => setReplay(0)}>{say("Phát lại", "Replay")}</button>
            <button type="button" className="text-btn" disabled={!steps.length} onClick={() => void share()}>{say("Chép đường dẫn chia sẻ", "Copy share link")}</button>
            <button type="button" className="text-btn" aria-expanded={showHint} onClick={() => setShowHint(!showHint)}>{say("Gợi ý", "Hint")}</button>
          </div>
          {showHint && <p className="rc-hint">{challenge.hint[lang]}</p>}
          <p role="status" className={done ? "rc-done" : undefined}>
            {done
              ? (steps.length <= challenge.par
                ? say(`Xong trong ${steps.length} bước, bằng số bước chuẩn. Hai sao!`, `Done in ${steps.length} steps, on target. Two stars!`)
                : say(`Xong trong ${steps.length} bước. Thử lại với ${challenge.par} bước để lấy sao thứ hai.`, `Done in ${steps.length} steps. Try again in ${challenge.par} for the second star.`))
              : note}
          </p>
          {done && <p className="rc-check">{say(
            "Bàn Toán kiểm hình bằng tọa độ của từng giao điểm, không đoán theo mắt nhìn.",
            "Bàn Toán checks the figure from the coordinates of every intersection, not by eye.",
          )}</p>}
        </div>
      </div>
    </section>
  );
}
