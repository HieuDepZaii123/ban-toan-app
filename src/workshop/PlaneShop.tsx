import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { angleAt, angleBisectorDirection, foot, intersectLines, lineCircle, midpoint, nearIndex, perpendicularDirection, solveQuadratic, transformPoint, translate, vertex, type Pt } from "./plane.ts";
import { withoutPoint, withoutSeg, type SegRef } from "./select.ts";

type Tool = "chon" | "move" | "point" | "seg" | "mid" | "perp" | "circle" | "parallel" | "intersect" | "lineCircle" | "bisect" | "mediatrix" | "goc" | "transform" | "extreme" | "root";
type Named = Pt & { name: string };
type Sel = { kind: "point" | "seg" | "circle"; index: number };

const TOOLS: { id: Tool; vi: string; en: string; hintVi: string; hintEn: string }[] = [
  { id: "point", vi: "Điểm", en: "Point", hintVi: "Chạm vào lưới để đặt điểm mới. Mỗi điểm được đặt được tên P1, P2...", hintEn: "Tap on the grid to place a new point. Each point is named P1, P2, ..." },
  { id: "seg", vi: "Đoạn", en: "Segment", hintVi: "Chọn hai điểm đã đặt để nối thành đoạn thẳng.", hintEn: "Pick two already-placed points to draw a segment." },
  { id: "circle", vi: "Compa", en: "Compass", hintVi: "Chọn tâm điểm rồi chọn một điểm khác trên đường tròn.", hintEn: "Pick the center point, then pick another point on the circumference." },
  { id: "goc", vi: "Đo góc", en: "Measure angle", hintVi: "Chọn ba điểm A, B, C theo thứ tự để đo góc ABC (°).", hintEn: "Pick three points A, B, C in order to measure angle ABC in degrees." },
  { id: "perp", vi: "Vuông góc", en: "Perpendicular", hintVi: "Chọn hai điểm xác định đường, rồi chọn điểm để hạ đường vuông góc.", hintEn: "Pick two points defining a line, then pick the point to drop a perpendicular from." },
  { id: "parallel", vi: "Song song", en: "Parallel", hintVi: "Chọn hai điểm xác định đường, rồi chọn điểm cần dựng đường song song qua đó.", hintEn: "Pick two points defining a line, then pick the point through which to draw the parallel." },
  { id: "mid", vi: "Trung điểm", en: "Midpoint", hintVi: "Chọn hai điểm. Trung điểm sẽ hiện ra và đoạn nối sẽ được cắt đôi.", hintEn: "Pick two points. The midpoint appears and the segment is bisected." },
  { id: "bisect", vi: "Phân giác", en: "Angle bisector", hintVi: "Chọn ba điểm A, B, C. Phân giác sẽ dựng qua B và chia đôi góc ABC.", hintEn: "Pick three points A, B, C. The bisector is drawn through B, dividing angle ABC in two." },
  { id: "mediatrix", vi: "Trung trực", en: "Perpendicular bisector", hintVi: "Chọn hai điểm. Trung trực đi qua trung điểm và vuông góc với đoạn nối.", hintEn: "Pick two points. The perpendicular bisector crosses the midpoint at right angles." },
  { id: "intersect", vi: "Giao điểm", en: "Intersection", hintVi: "Chọn bốn điểm: hai điểm cho đường thẳng thứ nhất, hai điểm cho đường thẳng thứ hai.", hintEn: "Pick four points: two for the first line, two for the second line." },
  { id: "lineCircle", vi: "Giao đường–tròn", en: "Line–circle", hintVi: "Chọn hai điểm đường thẳng, tâm đường tròn, rồi một điểm trên đường tròn.", hintEn: "Pick two points on the line, the circle center, then a point on the circumference." },
  { id: "chon", vi: "Chọn", en: "Select", hintVi: "Chạm vào điểm hoặc đoạn để tô sáng và chọn nó.", hintEn: "Tap on a point or segment to select and highlight it." },
  { id: "move", vi: "Kéo", en: "Drag", hintVi: "Kéo một điểm đã dựng để di chuyển nó.", hintEn: "Drag an already-placed point to move it." },
  { id: "transform", vi: "Biến đổi", en: "Transform", hintVi: "Chọn điểm rồi dùng thanh trượt để tịnh tiến, xoay hoặc phóng tỉ lệ.", hintEn: "Pick a point, then use the controls to translate, rotate or scale it." },
  { id: "extreme", vi: "Cực trị", en: "Extremum", hintVi: "Nhập hệ số a, b, c để thấy đỉnh parabol y = ax² + bx + c.", hintEn: "Enter coefficients a, b, c to see the vertex of y = ax² + bx + c." },
  { id: "root", vi: "Nghiệm", en: "Roots", hintVi: "Nhập hệ số a, b, c để giải phương trình ax² + bx + c = 0.", hintEn: "Enter coefficients a, b, c to solve ax² + bx + c = 0." },
];
const NAMES = "ABCDEFGHJKLMNPQRSTUVWXYZ";

export function PlaneShop() {
  const lang = useLang();
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Named[]>([]);
  const [tool, setTool] = useState<Tool>("point");
  const [points, setPoints] = useState<Named[]>([]);
  const [segs, setSegs] = useState<SegRef[]>([]);
  // Ordered anchors: a is the centre, b fixes the radius.
  const [circles, setCircles] = useState<SegRef[]>([]);
  const [pending, setPending] = useState<number[]>([]);
  const [selected, setSelected] = useState<Sel | null>(null);
  const [note, setNote] = useState("");
  const [axes, setAxes] = useState(true);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(24);
  const [transformKind, setTransformKind] = useState<"dich" | "xoay" | "tile">("dich");
  const [transformValue, setTransformValue] = useState(1);
  const [coeff, setCoeff] = useState({ a: 1, b: 0, c: 0 });
  const [keyboardX, setKeyboardX] = useState("48");
  const [keyboardY, setKeyboardY] = useState("72");
  const [movingPoint, setMovingPoint] = useState<number | null>(null);
  const drag = useRef<number | null>(null);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    const paint = () => {
    const rect = node.getBoundingClientRect();
    const width = Math.max(320, rect.width);
    const height = 420;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    node.width = Math.round(width * dpr);
    node.height = Math.round(height * dpr);
    node.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#1c1914";
    const teal = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#0e6b5e";
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(28,25,20,0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 24) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = 0; y <= height; y += 24) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
    }
    ctx.stroke();
    ctx.font = "12px sans-serif";
    ctx.fillStyle = teal;
    if (axes) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(origin.x, 0);
      ctx.lineTo(origin.x, height);
      ctx.moveTo(0, origin.y);
      ctx.lineTo(width, origin.y);
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.fillText("x", width - 14, origin.y - 6);
      ctx.fillText("y", origin.x + 6, 14);
      ctx.fillText("O", origin.x + 6, origin.y + 14);
    }
    ctx.fillStyle = teal;
    circles.forEach(({ a, b }, index) => {
      const centre = points[a]!;
      const rim = points[b]!;
      const radius = Math.hypot(rim.x - centre.x, rim.y - centre.y);
      const on = selected?.kind === "circle" && selected.index === index;
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = on ? teal : ink;
      ctx.lineWidth = on ? 3 : 1.6;
      ctx.stroke();
    });
    segs.forEach((seg, index) => {
      const a = points[seg.a];
      const b = points[seg.b];
      if (!a || !b) return;
      const on = selected?.kind === "seg" && selected.index === index;
      ctx.lineWidth = on ? 4 : 1.6;
      ctx.strokeStyle = on ? teal : ink;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const span = Math.hypot(dx, dy) || 1;
      const len = (span / scale).toFixed(1);
      ctx.fillStyle = ink;
      ctx.fillText(len, (a.x + b.x) / 2 + (-dy / span) * 14, (a.y + b.y) / 2 + (dx / span) * 14);
    });
    points.forEach((point, index) => {
      const on = selected?.kind === "point" && selected.index === index;
      const grouped = selected?.kind === "seg" && (segs[selected.index]?.a === index || segs[selected.index]?.b === index);
      ctx.beginPath();
      ctx.arc(point.x, point.y, on || grouped ? 8 : 5, 0, Math.PI * 2);
      ctx.fillStyle = pending.includes(index) || on ? teal : ink;
      ctx.fill();
      if (on || grouped) {
        ctx.strokeStyle = teal;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.fillStyle = ink;
      ctx.fillText(point.name, point.x + 12, point.y - 12 - (index % 3) * 11);
    });
    };
    paint();
    const observer = new ResizeObserver(() => paint());
    observer.observe(node);
    return () => observer.disconnect();
  }, [points, segs, circles, pending, selected, axes, origin, scale]);

  function addPoint(x: number, y: number, force = false): number {
    const list = pointsRef.current;
    const hit = nearIndex(list, x, y, 14);
    if (hit >= 0 && !force) return hit;
    const used = new Set(list.map((point) => point.name));
    let n = 0;
    while (used.has(NAMES[n] ?? `P${n + 1}`)) n++;
    const name = NAMES[n] ?? `P${n + 1}`;
    const next = [...list, { x, y, name }];
    pointsRef.current = next;
    setPoints(next);
    return next.length - 1;
  }

  function link(i: number, j: number) {
    if (i === j) return;
    const a = Math.min(i, j);
    const b = Math.max(i, j);
    setSegs((current) => current.some((seg) => seg.a === a && seg.b === b) ? current : [...current, { a, b }]);
  }

  function pickAt(x: number, y: number): Sel | null {
    let bestSeg = -1;
    let bestDist = 12;
    segs.forEach((seg, index) => {
      const a = points[seg.a];
      const b = points[seg.b];
      if (!a || !b) return;
      const vx = b.x - a.x;
      const vy = b.y - a.y;
      const den = vx * vx + vy * vy;
      const t = den === 0 ? 0 : Math.max(0, Math.min(1, ((x - a.x) * vx + (y - a.y) * vy) / den));
      const dist = Math.hypot(a.x + t * vx - x, a.y + t * vy - y);
      if (dist < bestDist) {
        bestDist = dist;
        bestSeg = index;
      }
    });
    const point = nearIndex(points, x, y, 16);
    if (point >= 0) return { kind: "point", index: point };
    let nearest: Sel | null = bestSeg >= 0 ? { kind: "seg", index: bestSeg } : null;
    circles.forEach(({ a, b }, index) => {
      const centre = points[a]!;
      const rim = points[b]!;
      const radius = Math.hypot(rim.x - centre.x, rim.y - centre.y);
      const distance = Math.abs(Math.hypot(x - centre.x, y - centre.y) - radius);
      if (distance < bestDist) {
        bestDist = distance;
        nearest = { kind: "circle", index };
      }
    });
    return nearest;
  }

  function removeSelected() {
    if (!selected) return;
    if (selected.kind === "point") {
      const nextPoints = points.filter((_, index) => index !== selected.index);
      pointsRef.current = nextPoints;
      setPoints(nextPoints);
      setSegs(withoutPoint(segs, selected.index));
      setCircles(withoutPoint(circles, selected.index));
    } else if (selected.kind === "circle") {
      setCircles(withoutSeg(circles, selected.index));
    } else {
      setSegs(withoutSeg(segs, selected.index));
    }
    setSelected(null);
    setMovingPoint(null);
    setPending([]);
  }

  function onPointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    const node = canvas.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    setMovingPoint(null);
    actAt(x, y);
  }

  function actAt(x: number, y: number) {
    if (tool === "chon") {
      setSelected(pickAt(x, y));
      return;
    }
    if (tool === "move") {
      drag.current = nearIndex(points, x, y, 18);
      return;
    }
    if (tool === "point") {
      addPoint(x, y);
      return;
    }
    const index = addPoint(x, y);
    if (pending.includes(index)) return;
    const next = [...pending, index];
    const need = tool === "transform" || tool === "extreme" || tool === "root" ? 1 : tool === "intersect" || tool === "lineCircle" ? 4 : tool === "perp" || tool === "parallel" || tool === "bisect" || tool === "goc" ? 3 : 2;
    if (next.length < need) {
      setPending(next);
      return;
    }
    const [i, j, k, l] = next;
    setNote("");
    if (tool === "circle" && i !== undefined && j !== undefined) {
      setCircles((current) => current.some(({ a, b }) => a === i && b === j) ? current : [...current, { a: i, b: j }]);
    }
    if (tool === "seg" && j !== undefined) link(i!, j);
    if (tool === "mid" && j !== undefined) {
      const a = pointsRef.current[i!];
      const b = pointsRef.current[j];
      if (a && b) {
        const mid = midpoint(a, b);
        const made = addPoint(mid.x, mid.y, true);
        link(i!, made);
        link(made, j);
      }
    }
    if (tool === "perp" && j !== undefined && k !== undefined) {
      const a = pointsRef.current[i!];
      const b = pointsRef.current[j];
      const c = pointsRef.current[k];
      if (a && b && c) {
        const hit = foot(a, b, c);
        const made = addPoint(hit.x, hit.y, true);
        link(k, made);
      }
    }
    if (tool === "parallel" && j !== undefined && k !== undefined) {
      const a = pointsRef.current[i!];
      const b = pointsRef.current[j];
      const c = pointsRef.current[k];
      if (a && b && c) {
        const made = addPoint(translate(a, b, c).x, translate(a, b, c).y, true);
        link(k, made);
      }
    }
    if (tool === "intersect" && j !== undefined && k !== undefined && l !== undefined) {
      const a = pointsRef.current[i!];
      const b = pointsRef.current[j];
      const c = pointsRef.current[k];
      const d = pointsRef.current[l];
      if (a && b && c && d) {
        const hit = intersectLines(a, b, c, d);
        if (hit) addPoint(hit.x, hit.y, true);
        else setNote(t(lang, "Hai đường song song nên không có giao điểm.", "The lines are parallel, so they have no intersection."));
      }
    }
    if (tool === "lineCircle" && j !== undefined && k !== undefined && l !== undefined) {
      const a = pointsRef.current[i!];
      const b = pointsRef.current[j];
      const o = pointsRef.current[k];
      const r = pointsRef.current[l];
      if (a && b && o && r) {
        const hits = lineCircle(a, b, o, r);
        hits.forEach((hit) => addPoint(hit.x, hit.y, true));
        if (!hits.length) setNote(t(lang, "Đường thẳng không cắt đường tròn.", "The line does not meet the circle."));
      }
    }
    if (tool === "bisect" && j !== undefined && k !== undefined) {
      const a = pointsRef.current[i!];
      const b = pointsRef.current[j];
      const c = pointsRef.current[k];
      if (a && b && c) {
        const dir = angleBisectorDirection(a, b, c);
        if (dir) {
          const made = addPoint(dir.x, dir.y, true);
          link(k!, made);
        } else setNote(t(lang, "Hai cạnh góc trùng hướng nên không xác định phân giác.", "The two sides coincide, so the bisector is undefined."));
      }
    }
    if (tool === "mediatrix" && j !== undefined) {
      const a = pointsRef.current[i!];
      const b = pointsRef.current[j];
      if (a && b) {
        const mid = midpoint(a, b);
        const centreIndex = addPoint(mid.x, mid.y, true);
        const centre = pointsRef.current[centreIndex]!;
        const dir = perpendicularDirection(a, b, centre);
        const made = addPoint(dir.x, dir.y, true);
        link(centreIndex, made);
      }
    }
    if (tool === "goc" && j !== undefined && k !== undefined) {
      const a = pointsRef.current[i!];
      const b = pointsRef.current[j];
      const c = pointsRef.current[k];
      if (a && b && c) setNote(`${t(lang, "Góc ABC", "Angle ABC")} = ${angleAt(a, b, c).toFixed(1)}°`);
    }
    if (tool === "transform" && j === undefined) {
      const p = pointsRef.current[i!];
      if (p) {
        const image = transformPoint(p, transformKind, transformValue);
        const made = addPoint(image.x, image.y, true);
        link(i!, made);
      }
    }
    setPending([]);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (drag.current === null || tool !== "move") return;
    const node = canvas.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const index = drag.current;
    movePoint(index, x, y);
  }

  function movePoint(index: number, x: number, y: number) {
    const next = pointsRef.current.map((point, i) => i === index ? { ...point, x, y } : point);
    pointsRef.current = next;
    setPoints(next);
  }

  const currentTool = TOOLS.find((item) => item.id === tool);
  const hint = tool === "circle" && pending.length ? t(lang, "Chọn một điểm khác mà đường tròn đi qua.", "Pick a different point on the circumference.")
    : tool === "parallel" && pending.length === 2 ? t(lang, "Chọn điểm cần dựng đường song song qua đó.", "Pick the point to draw the parallel through.")
    : tool === "intersect" && pending.length === 2 ? t(lang, "Chọn hai điểm của đường thẳng thứ hai.", "Pick two points of the second line.")
    : tool === "lineCircle" && pending.length === 2 ? t(lang, "Chọn tâm đường tròn, rồi một điểm trên đường tròn.", "Pick the centre, then a point on the circle.")
    : currentTool ? t(lang, currentTool.hintVi, currentTool.hintEn) : "";
  const circle = selected?.kind === "circle" ? circles[selected.index] : undefined;
  return (
    <div className="workshop">
      <div className="read-switch" role="toolbar" aria-label={t(lang, "Công cụ dựng hình", "Drawing tools")}>
        {TOOLS.map((item) => (
          <button key={item.id} type="button" aria-pressed={tool === item.id} onClick={() => { setTool(item.id); setPending([]); setMovingPoint(null); drag.current = null; }}>
            {t(lang, item.vi, item.en)}
          </button>
        ))}
        <button type="button" disabled={selected === null} onClick={removeSelected}>{t(lang, "Xóa đang chọn", "Delete selection")}</button>
      </div>
      <canvas
        ref={canvas}
        className="plane-canvas"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => { drag.current = null; }}
        onPointerLeave={() => { drag.current = null; }}
      />
      <details>
        <summary>{t(lang, "Dựng hình bằng bàn phím", "Construct with the keyboard")}</summary>
        <p>{t(lang, "Nhập tọa độ theo pixel từ góc trên bên trái. Dùng công cụ Kéo để chọn điểm rồi nhập vị trí mới.", "Enter pixel coordinates from the top left. With Drag, select a point first, then enter its destination.")}</p>
        <form onSubmit={event => {
          event.preventDefault();
          const x = Number(keyboardX), y = Number(keyboardY);
          if (!keyboardX || !keyboardY || !Number.isFinite(x) || !Number.isFinite(y)) return;
          if (tool !== "move") {
            actAt(x, y);
          } else if (movingPoint === null) {
            const index = nearIndex(points, x, y, 18);
            setMovingPoint(index < 0 ? null : index);
            setNote(index < 0 ? t(lang, "Không có điểm tại đây.", "No point here.") : points[index]!.name);
          } else {
            movePoint(movingPoint, x, y);
            setMovingPoint(null);
            setNote(t(lang, "Đã di chuyển điểm.", "Point moved."));
          }
        }}>
          <label>x (px) <input type="number" required min="0" step="any" value={keyboardX} onChange={e => setKeyboardX(e.target.value)} /></label>
          <label>y (px) <input type="number" required min="0" max="420" step="any" value={keyboardY} onChange={e => setKeyboardY(e.target.value)} /></label>
          <button type="submit">{movingPoint === null ? t(lang, "Dùng tọa độ", "Use coordinates") : t(lang, "Di chuyển đến đây", "Move here")}</button>
        </form>
        <p aria-live="polite">{points.map(point => `${point.name} (${Number(point.x.toFixed(2))}, ${Number(point.y.toFixed(2))})`).join(" · ")}</p>
      </details>
      {circle && <p role="status">{t(lang, "Tâm", "Centre")} {points[circle.a]!.name} · {t(lang, "qua", "through")} {points[circle.b]!.name} · r ≈ {(Math.hypot(points[circle.b]!.x - points[circle.a]!.x, points[circle.b]!.y - points[circle.a]!.y) / scale).toFixed(2)} {t(lang, "ô lưới", "grid units")}</p>}
      <p className="lecture-note">{hint} {selected ? t(lang, "Đang chọn một thành phần. Xóa chỉ xóa phần đó.", "One part is selected. Delete removes only that part.") : t(lang, "Chưa chọn thành phần.", "Nothing is selected.")} {t(lang, "Độ dài ghi theo ô lưới.", "Lengths are in grid squares.")}</p>
      <p className="lecture-note">{t(lang, "Song song: cộng vector AB vào điểm C để được D. Khi ấy CD cùng hướng và bằng AB, nên CD song song AB.", "Parallel: add vector AB to point C to get D. Then CD has the same direction and length as AB, so CD is parallel to AB.")}</p>
      <p className="lecture-note">{t(lang, "Phân giác tại B là tổng hai vector đơn vị hướng từ B về A và C. Trung trực đoạn AB vuông góc AB tại trung điểm.", "The bisector at B is the sum of the two unit vectors from B toward A and C. The perpendicular bisector of AB crosses it at the midpoint.")}</p>
      <div className="read-switch" role="toolbar" aria-label={t(lang, "Trục tọa độ", "Coordinate axes")}>
        <button type="button" aria-pressed={axes} onClick={() => setAxes((value) => !value)}>{axes ? t(lang, "Ẩn trục", "Hide axes") : t(lang, "Gắn trục", "Show axes")}</button>
        <button type="button" onClick={() => setOrigin({ x: Math.max(40, origin.x - 20), y: origin.y })}>{t(lang, "Trục ngang sang trái", "Axis left")}</button>
        <button type="button" onClick={() => setOrigin({ x: Math.min(400, origin.x + 20), y: origin.y })}>{t(lang, "Trục ngang sang phải", "Axis right")}</button>
        <button type="button" onClick={() => setOrigin({ x: origin.x, y: Math.max(40, origin.y - 20) })}>{t(lang, "Trục dọc lên", "Axis up")}</button>
        <button type="button" onClick={() => setOrigin({ x: origin.x, y: Math.min(380, origin.y + 20) })}>{t(lang, "Trục dọc xuống", "Axis down")}</button>
        <button type="button" onClick={() => { setOrigin({ x: 0, y: 0 }); setScale(24); }}>{t(lang, "Đặt lại trục", "Reset axes")}</button>
        <button type="button" onClick={() => setScale((value) => Math.max(12, value - 4))}>{t(lang, "Ô nhỏ hơn", "Smaller grid")}</button>
        <button type="button" onClick={() => setScale((value) => Math.min(48, value + 4))}>{t(lang, "Ô lớn hơn", "Larger grid")}</button>
      </div>
      <p className="lecture-note">{t(lang, "Gốc O theo pixel", "Origin in pixels")} ({origin.x}, {origin.y}) · {t(lang, "mỗi ô", "grid step")} {scale}px</p>
      {tool === "transform" && <div className="read-switch" role="toolbar" aria-label={t(lang, "Phép biến đổi", "Transformation")}>
        {(["dich", "xoay", "tile"] as const).map((kind) => (
          <button key={kind} type="button" aria-pressed={transformKind === kind} onClick={() => setTransformKind(kind)}>
            {kind === "dich" ? t(lang, "Tịnh tiến", "Translate") : kind === "xoay" ? t(lang, "Xoay", "Rotate") : t(lang, "Phóng tỉ lệ", "Scale")}
          </button>
        ))}
        <label>{t(lang, "Giá trị", "Value")}
          <input type="number" aria-label={t(lang, "Giá trị biến đổi", "Transform value")} value={transformValue} onChange={(event) => setTransformValue(Number(event.target.value))} />
        </label>
      </div>}
      {(tool === "extreme" || tool === "root") && <div className="read-switch" role="group" aria-label={t(lang, "Hệ số", "Coefficients")}>
        {(["a", "b", "c"] as const).map((key) => (
          <label key={key}>{key}
            <input type="number" aria-label={`Hệ số ${key}`} value={coeff[key]} onChange={(event) => setCoeff({ ...coeff, [key]: Number(event.target.value) })} />
          </label>
        ))}
        <button type="button" onClick={() => {
          if (tool === "extreme") {
            const hit = vertex(coeff.a, coeff.b, coeff.c);
            setNote(hit ? `(${hit.x.toFixed(2)}; ${hit.y.toFixed(2)})` : t(lang, "Hệ số a phải khác 0.", "Coefficient a must be nonzero."));
          } else {
            const roots = solveQuadratic(coeff.a, coeff.b, coeff.c);
            setNote(roots.length ? roots.map((root) => root.toFixed(3)).join("; ") : t(lang, "Không có nghiệm thực.", "No real roots."));
          }
        }}>{tool === "extreme" ? t(lang, "Tìm đỉnh", "Find vertex") : t(lang, "Giải phương trình", "Solve")}</button>
      </div>}
      {note && <p role="status" className="note">{note}</p>}
    </div>
  );
}
