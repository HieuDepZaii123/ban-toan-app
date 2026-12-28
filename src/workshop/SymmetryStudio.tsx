import { useRef, useState, type PointerEvent } from "react";
import { downloadBytes } from "../docs/download.ts";
import { useLang } from "../ui/useLang.ts";
import { addPoint, describe, GOALS, MAX_FOLDS, meetsGoal, strokePath, transforms, type Pattern, type Pt, type Stroke } from "./symmetry.ts";
import "./symmetry.css";

const R = 100;
const COLORS = ["#0e6b5e", "#c4552a", "#2f5fa8", "#8a5a12", "#7a3c8f", "#1c1915"];

/** Nét mẫu cho người chưa biết bắt đầu từ đâu, và cho người dùng bàn phím. */
const SAMPLES: Array<{ vi: string; en: string; points: Pt[] }> = [
  { vi: "Cánh hoa", en: "Petal", points: [{ x: 12, y: 0 }, { x: 30, y: 9 }, { x: 52, y: 10 }, { x: 70, y: 4 }, { x: 78, y: 0 }, { x: 70, y: -4 }, { x: 52, y: -10 }, { x: 30, y: -9 }, { x: 12, y: 0 }] },
  { vi: "Răng cưa", en: "Zigzag", points: [{ x: 20, y: 0 }, { x: 30, y: 10 }, { x: 40, y: 0 }, { x: 50, y: 10 }, { x: 60, y: 0 }, { x: 70, y: 10 }, { x: 80, y: 0 }] },
  { vi: "Móc xoắn", en: "Hook", points: [{ x: 25, y: 0 }, { x: 40, y: 6 }, { x: 55, y: 18 }, { x: 62, y: 32 }, { x: 58, y: 40 }, { x: 50, y: 38 }] },
];

function toSvg(strokes: readonly Stroke[], pattern: Pattern): string {
  const paths = strokes.flatMap((stroke) =>
    transforms(pattern).map((t) => `<path d="${strokePath(stroke.points, t.angle, t.flip)}" fill="none" stroke="${stroke.color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-R} ${-R} ${2 * R} ${2 * R}" width="800" height="800"><rect x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" fill="#fbf8f2"/>${paths.join("")}</svg>`;
}

/**
 * Xưởng hoa văn: vẽ một nét, Bàn Toán nhân nó bằng phép quay và đối xứng trục.
 * Người học thấy tận mắt vì sao bông tuyết có 6 trục còn chong chóng không có trục nào.
 */
export function SymmetryStudio() {
  const lang = useLang();
  const say = (vi: string, en: string) => (lang === "en" ? en : vi);
  const [pattern, setPattern] = useState<Pattern>({ folds: 6, mirror: true });
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [color, setColor] = useState(COLORS[0]!);
  const [goalId, setGoalId] = useState(GOALS[0]!.id);
  const [guides, setGuides] = useState(true);
  const drawing = useRef<Stroke | null>(null);
  const [live, setLive] = useState<Stroke | null>(null);
  const board = useRef<SVGSVGElement | null>(null);

  const info = describe(pattern);
  const goal = GOALS.find((item) => item.id === goalId) ?? GOALS[0]!;
  const done = meetsGoal(goal, pattern, strokes);
  const all = live ? [...strokes, live] : strokes;

  const at = (event: PointerEvent<SVGSVGElement>): Pt => {
    const box = event.currentTarget.getBoundingClientRect();
    const size = Math.max(1, Math.min(box.width, box.height));
    return { x: ((event.clientX - box.left) / size) * 2 * R - R, y: ((event.clientY - box.top) / size) * 2 * R - R };
  };
  const down = (event: PointerEvent<SVGSVGElement>) => {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drawing.current = { color, points: [at(event)] };
    setLive(drawing.current);
  };
  const move = (event: PointerEvent<SVGSVGElement>) => {
    if (!drawing.current) return;
    drawing.current = { ...drawing.current, points: addPoint(drawing.current.points, at(event)) };
    setLive(drawing.current);
  };
  const up = () => {
    const stroke = drawing.current;
    drawing.current = null;
    setLive(null);
    if (stroke && stroke.points.length > 1) setStrokes((old) => [...old, stroke]);
  };

  const download = () => downloadBytes(new TextEncoder().encode(toSvg(strokes, pattern)), `hoa-van-${info.group}.svg`, "image/svg+xml");

  return (
    <section className="sym" aria-labelledby="sym-title">
      <h2 id="sym-title">{say("Xưởng hoa văn đối xứng", "Symmetry pattern studio")}</h2>
      <p className="sym-lead">{say(
        "Vẽ một nét bất kỳ. Bàn Toán quay nó quanh tâm và, nếu bật gương, lấy đối xứng qua các trục. Đổi số lần quay để thấy cùng một nét thành bông tuyết, chong chóng hay mặt trời trống đồng.",
        "Draw any stroke. Bàn Toán turns it about the centre and, with the mirror on, reflects it across the axes. Change the number of turns and the same stroke becomes a snowflake, a pinwheel or a bronze-drum sun.",
      )}</p>

      <div className="sym-controls">
        <label>
          <span>{say(`Số lần quay: ${pattern.folds}`, `Turns: ${pattern.folds}`)}</span>
          <input type="range" min={1} max={MAX_FOLDS} value={pattern.folds} aria-label={say("Số lần quay", "Number of turns")}
            onChange={(event) => setPattern({ ...pattern, folds: Number(event.target.value) })} />
        </label>
        <label className="sym-check">
          <input type="checkbox" checked={pattern.mirror} onChange={(event) => setPattern({ ...pattern, mirror: event.target.checked })} />
          <span>{say("Bật gương (đối xứng trục)", "Mirror on (reflections)")}</span>
        </label>
        <label className="sym-check">
          <input type="checkbox" checked={guides} onChange={(event) => setGuides(event.target.checked)} />
          <span>{say("Hiện trục và đường quay", "Show axes and turn lines")}</span>
        </label>
        <div className="sym-colors" role="group" aria-label={say("Màu nét", "Stroke colour")}>
          {COLORS.map((item, index) => (
            <button key={item} type="button" aria-pressed={color === item} style={{ background: item }} aria-label={say(`Màu ${index + 1}`, `Colour ${index + 1}`)} onClick={() => setColor(item)} />
          ))}
        </div>
      </div>

      <div className="sym-stage">
        <svg ref={board} className="sym-board" viewBox={`${-R} ${-R} ${2 * R} ${2 * R}`} role="img"
          aria-label={say(`Hoa văn nhóm ${info.group}, ${strokes.length} nét`, `Pattern in group ${info.group}, ${strokes.length} strokes`)}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up}>
          <circle r={R - 2} className="sym-edge" />
          {guides ? transforms({ folds: pattern.folds, mirror: false }).map((item, index) => {
            const half = pattern.mirror ? 0 : Math.PI / pattern.folds;
            const a = item.angle + half;
            return <line key={index} x1={0} y1={0} x2={(R - 4) * Math.cos(a)} y2={(R - 4) * Math.sin(a)} className={pattern.mirror ? "sym-axis" : "sym-turn"} />;
          }) : null}
          {all.map((stroke, s) => transforms(pattern).map((item, k) => (
            <path key={`${s}-${k}`} d={strokePath(stroke.points, item.angle, item.flip)} stroke={stroke.color}
              className={k === 0 ? "sym-stroke is-first" : "sym-stroke"} />
          )))}
          <circle r={2} className="sym-centre" />
        </svg>

        <aside className="sym-side">
          <h3>{say("Hoa văn của bạn", "Your pattern")}</h3>
          <dl className="sym-facts">
            <dt>{say("Nhóm đối xứng", "Symmetry group")}</dt><dd>{info.group}</dd>
            <dt>{say("Số bản sao của mỗi nét", "Copies of each stroke")}</dt><dd>{info.copies}</dd>
            <dt>{say("Số trục đối xứng", "Mirror lines")}</dt><dd>{info.axes}</dd>
            <dt>{say("Góc quay nhỏ nhất", "Smallest turn")}</dt><dd>{(Math.round(info.angle * 10) / 10).toLocaleString(lang === "en" ? "en" : "vi")}°</dd>
          </dl>
          <p className="sym-why">{pattern.mirror
            ? say(`Gập giấy theo một trục bất kỳ trong ${info.axes} trục, hai nửa trùng nhau.`, `Fold along any of the ${info.axes} lines and the halves match.`)
            : say(`Quay ${Math.round(info.angle * 10) / 10}° thì trùng, nhưng soi gương thì không, vì nét không được lật.`, `A ${Math.round(info.angle * 10) / 10}° turn matches it, but a mirror does not, because no stroke is flipped.`)}</p>
          <div className="sym-actions">
            {SAMPLES.map((sample) => (
              <button key={sample.vi} type="button" onClick={() => setStrokes((old) => [...old, { color, points: sample.points }])}>
                {say(`Thêm nét mẫu: ${sample.vi}`, `Add sample: ${sample.en}`)}
              </button>
            ))}
            <button type="button" disabled={strokes.length === 0} onClick={() => setStrokes((old) => old.slice(0, -1))}>{say("Bỏ nét cuối", "Undo stroke")}</button>
            <button type="button" disabled={strokes.length === 0} onClick={() => setStrokes([])}>{say("Xóa hết", "Clear")}</button>
            <button type="button" disabled={strokes.length === 0} onClick={download}>{say("Tải hình (SVG)", "Download (SVG)")}</button>
          </div>
        </aside>
      </div>

      <section className="sym-goals" aria-labelledby="sym-goals">
        <h3 id="sym-goals">{say("Thử thách sáng tác", "Design challenges")}</h3>
        <div className="chips" role="group" aria-label={say("Chọn thử thách", "Choose a challenge")}>
          {GOALS.map((item) => (
            <button key={item.id} type="button" aria-pressed={goalId === item.id} onClick={() => setGoalId(item.id)}>{say(item.vi, item.en)}</button>
          ))}
        </div>
        <p>{say(
          `Vẽ ${goal.vi.toLowerCase()}: chọn đúng số lần quay và quyết định có bật gương hay không.`,
          `Draw a ${goal.en.toLowerCase()}: pick the right number of turns and decide whether the mirror is on.`,
        )}</p>
        <p role="status" className={done ? "sym-done" : "sym-wait"}>
          {done
            ? say(`Đúng rồi, ${goal.vi.toLowerCase()} thuộc nhóm ${describe(goal).group}. ${goal.noteVi}`, `That's it: a ${goal.en.toLowerCase()} is in group ${describe(goal).group}. ${goal.noteEn}`)
            : say("Chưa khớp. Gợi ý: hình có trục đối xứng không? Quay bao nhiêu độ thì trùng?", "Not yet. Hint: does it have mirror lines? How far must it turn to match?")}
        </p>
      </section>
    </section>
  );
}
