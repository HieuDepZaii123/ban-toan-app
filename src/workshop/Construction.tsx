import { useState } from "react";
import { useLang } from "../ui/useLang.ts";
import { anchorCount, construct, maxSides, proofs, regularProof, type Drawing, type Shape } from "./construction.ts";
import type { Pt } from "./plane.ts";
import "./construction.css";

function Diagram({ drawing, label }: { drawing: Drawing; label: string }) {
  const { points, outline, guides, circles } = drawing;
  const values = Object.values(points);
  const r = Math.hypot(points.A!.x - points.B!.x, points.A!.y - points.B!.y);
  for (const key of circles) {
    const p = points[key]!;
    values.push({ x: p.x - r, y: p.y - r }, { x: p.x + r, y: p.y + r });
  }
  const xs = values.map(p => p.x), ys = values.map(p => p.y);
  const x = Math.min(...xs), y = Math.min(...ys);
  const w = Math.max(...xs) - x, h = Math.max(...ys) - y;
  const factor = Math.min(280 / w, 182 / h);
  const at = (key: string) => ({
    x: 180 + (points[key]!.x - x - w / 2) * factor,
    y: 124 + (points[key]!.y - y - h / 2) * factor,
  });
  const path = (keys: string) => [...keys].map(key => at(key).x + "," + at(key).y).join(" ");
  const radius = Math.hypot(at("A").x - at("B").x, at("A").y - at("B").y);
  return <svg viewBox="0 0 360 248" role="img" aria-label={label}>
    {circles.map(key => <circle key={key} cx={at(key).x} cy={at(key).y} r={radius} fill="none" stroke="currentColor" strokeDasharray="4 5" opacity=".55" />)}
    <polygon points={path(outline)} fill="var(--accent)" fillOpacity=".09" stroke="var(--accent)" strokeWidth="2.4" />
    {guides.map(edge => <polyline key={edge} points={path(edge)} stroke="currentColor" strokeDasharray={edge === "MN" ? undefined : "5 4"} strokeWidth="2" />)}
    {Object.keys(points).map(key => {
      const p = at(key);
      const angle = key === "O" || (key === "G" && !outline.includes(key)) ? -Math.PI / 3 : Math.atan2(p.y - 124, p.x - 180);
      return <g key={key} fill="currentColor">
        <circle cx={p.x} cy={p.y} r="3.5" />
        <text x={p.x + 17 * Math.cos(angle)} y={p.y + 17 * Math.sin(angle) + 5} textAnchor="middle" fontWeight="bold" fontSize="15" stroke="var(--plot-bg)" strokeWidth="4" paintOrder="stroke">{key}</text>
      </g>;
    })}
  </svg>;
}

const groups: { label: [string, string]; shapes: Shape[] }[] = [
  { label: ["Tam giác", "Triangles"], shapes: ["equilateral", "isosceles", "right", "rightIso"] },
  { label: ["Tứ giác", "Quadrilaterals"], shapes: ["square", "rectangle", "parallel", "rhombus", "kite", "trapezoid", "rightTrap"] },
  { label: ["Đa giác đều", "Regular polygons"], shapes: ["pentagon", "hexagon", "octagon", "regular"] },
  { label: ["Đường và điểm", "Lines and points"], shapes: ["midline", "centroid"] },
];

export function Construction({ points, stamp }: {
  points: (Pt & { name: string })[];
  stamp: (drawing: Drawing, sample: boolean, shape: Shape, sides: number, linked: boolean) => string;
}) {
  const en = useLang() === "en";
  const say = (vi: string, english: string) => en ? english : vi;
  const [shape, setShape] = useState<Shape>("equilateral");
  const [custom, setCustom] = useState(false);
  const [names, setNames] = useState<string[]>([]);
  const [saved, setSaved] = useState("");
  const [sides, setSides] = useState(7);
  const [linked, setLinked] = useState(true);
  const count = anchorCount(shape);
  const sample = [{ x: 0, y: 120 }, { x: 150, y: 120 }, { x: 190, y: 10 }];
  const chosen = custom ? names.slice(0, count).map(name => points.find(p => p.name === name)) : sample;
  const [a, b, c] = chosen;
  const drawing = a && b && (count === 2 || c) ? construct(shape, a, b, c, sides) : null;
  const proof = shape === "regular" ? regularProof(sides) : proofs[shape];
  const lang = en ? 1 : 0;
  const relation = 360 % sides === 0 ? " = " : " ≈ ";
  return <details className="construction">
    <summary>{say("Ghép hình và chứng minh", "Construct and prove")}</summary>
    <div className="shape-groups">
      {groups.map(group => <div key={group.label[0]} className="read-switch" role="group" aria-label={group.label[lang]}>
        <strong>{group.label[lang]}</strong>
        {group.shapes.map(key => <button type="button" key={key} aria-pressed={shape === key} onClick={() => { setShape(key); setSaved(""); }}>{proofs[key].name[lang]}</button>)}
      </div>)}
    </div>
    <select className="shape-picker" aria-label={say("Chọn hình", "Choose a figure")} value={shape} onChange={e => { setShape(e.target.value as Shape); setSaved(""); }}>
      {groups.map(group => <optgroup key={group.label[0]} label={group.label[lang]}>
        {group.shapes.map(key => <option key={key} value={key}>{proofs[key].name[lang]}</option>)}
      </optgroup>)}
    </select>
    {shape === "regular" && <label className="polygonSlider">
      <span>{say("Số cạnh", "Sides")} <strong>{sides}</strong></span>
      <input type="range" min={3} max={maxSides} value={sides}
        aria-label={say("Số cạnh", "Sides")} onChange={event => {
          setSides(+event.target.value);
          setSaved("");
        }} />
      <span>3 – {maxSides}</span>
    </label>}
    <div className="construction-body">
      <div>
        <div className="read-switch">
          <button type="button" aria-pressed={!custom} onClick={() => { setCustom(false); setSaved(""); }}>{say("Hình mẫu", "Example")}</button>
          <button type="button" aria-pressed={custom} onClick={() => {
            setNames(points.slice(0, 3).map(p => p.name));
            setCustom(true);
            setSaved("");
          }}>{say("Dùng điểm trên bảng", "Use board points")}</button>
        </div>
        {custom && <>
          <p>{say("Đặt hoặc kéo điểm trên bảng bên dưới. Chọn điểm tương ứng với mỗi đỉnh của hình minh họa.", "Place or drag points on the board below. Match each diagram vertex to a board point.")}</p>
          <div className="construction-picks">{[..."ABC"].slice(0, count).map((key, i) =>
            <label key={key}>{key} ← <select aria-label={say("Điểm cho ", "Point for ") + key} value={chosen[i] ? names[i] : ""} onChange={event => {
              const next = [...names];
              next[i] = event.target.value;
              setNames(next);
              setSaved("");
            }}>
              <option value="">…</option>
              {points.map(p => <option key={p.name} value={p.name}>{p.name}</option>)}
            </select></label>)}</div>
        </>}
        {drawing ? <Diagram drawing={drawing} label={proof.name[lang] + " " + drawing.outline} /> :
          <p role="alert">{count === 2 ? say("Chọn hai điểm phân biệt.", "Choose two distinct points.") : say("Chọn ba điểm phân biệt không thẳng hàng.", "Choose three distinct non-collinear points.")}</p>}
        {drawing && <p><strong>{say("Cách dựng", "Construction")}</strong> · {proof.build[lang]}</p>}
        {drawing && <>
          <label className="keepLinks">
            <input type="checkbox" checked={linked} onChange={e => { setLinked(e.target.checked); setSaved(""); }} />
            {say("Giữ liên kết khi kéo đỉnh gốc", "Keep vertices linked to anchors")}
          </label>
          <div className="read-switch">
            <button type="button" onClick={() => setSaved(stamp(drawing, !custom, shape, sides, linked))}>
              {say("Thêm vào bảng", "Add to board")}
            </button>
          </div>
        </>}
        {saved && <p role="status">{say("Đã thêm vào bảng", "Added to board")} · {saved}</p>}
      </div>
      {drawing && <section aria-live="polite">
        <h3>{say("Tính chất", "Properties")}</h3>
        <p>{proof.claim[lang]}</p>
        {shape === "regular" && <p className="polygonMetrics">
          {say("Góc ở tâm", "Central angle")}{relation}{+(360 / sides).toFixed(3)}°
          {" · "}{say("Góc trong", "Interior angle")}{relation}{+(180 - 360 / sides).toFixed(3)}°
          <br />{say("Tổng góc trong", "Angle sum")} = {180 * (sides - 2)}°
          <br />{say("Số đường chéo", "Diagonals")} = {sides * (sides - 3) / 2}
        </p>}
        <h3>{say("Chứng minh", "Proof")}</h3>
        <ol>{proof.steps.map((step, i) => <li key={i}>{step[lang]}</li>)}
          {shape === "regular" && <li>{say(
            "Với n = " + sides + ", cộng n góc trong được n(180° − 360°/n) = (n − 2)180°. Mỗi đỉnh nối được với n − 3 đỉnh không kề. Mỗi đường chéo được đếm hai lần, nên có n(n − 3)/2 đường chéo.",
            "For n = " + sides + ", adding the n angles gives n(180° − 360°/n) = (n − 2)180°. Each vertex has n − 3 nonadjacent vertices. Each diagonal is counted twice, giving n(n − 3)/2 diagonals."
          )}</li>}
        </ol>
      </section>}
    </div>
  </details>;
}
