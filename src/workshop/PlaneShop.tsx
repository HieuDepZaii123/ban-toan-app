import { lazy, Suspense, useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { Construction } from "./Construction.tsx";
import type { ExampleBoard } from "./theoremExamples.ts";
import { takeBoard } from "./boardHandoff.ts";
import { anchorCount, type Drawing, type Shape } from "./construction.ts";
import { derive, freshName, type Operation, isDerived, moveLinked, removeLinks, type FigureLink } from "./linkedFigures.ts";
import { angleAt, nearIndex, solveQuadratic, transformPoint, vertex, type Pt } from "./plane.ts";
import { withoutPoint, withoutSeg, type SegRef } from "./select.ts";
import "./planeShop.css";
import { BoardStudy } from "./BoardStudy.tsx";
import { downloadCanvasPng, useBoardHistory, useUndoKeys } from "./boardHistory.ts";
import { TriangleLesson, useBoardTriangle } from "./TriangleBridge.tsx";

const FreeFigure = lazy(() => import("./FreeFigure.tsx").then(m => ({default:m.FreeFigure})));

type Tool = "chon" | "move" | "point" | "seg" | "mid" | "mirror" | "halfTurn" | "perp" | "circle" | "parallel" | "intersect" | "lineCircle" | "circleCircle" | "tangents" | "invert" | "centers" | "bisect" | "mediatrix" | "goc" | "triangle" | "transform" | "extreme" | "root" | "regular" | "rotate" | "translate";
type Named = Pt & { name: string };
type Sel = { kind: "point" | "seg" | "circle"; index: number };

const TOOLS: { id: Tool; vi: string; en: string; hintVi: string; hintEn: string }[] = [
  { id: "point", vi: "Điểm", en: "Point", hintVi: "Chạm vào lưới để đặt các điểm A, B, C…", hintEn: "Tap the grid to place points A, B, C…" },
  { id: "triangle", vi: "Đo tam giác", en: "Measure triangle", hintVi: "Chọn hoặc đặt ba đỉnh. Dùng Kéo để xem số đo thay đổi.", hintEn: "Pick or place three vertices. Drag a vertex to update the measurements." },
  { id: "seg", vi: "Đoạn", en: "Segment", hintVi: "Chọn hai điểm đã đặt để nối thành đoạn thẳng.", hintEn: "Pick two already-placed points to draw a segment." },
  { id: "circle", vi: "Compa", en: "Compass", hintVi: "Chọn tâm điểm rồi chọn một điểm khác trên đường tròn.", hintEn: "Pick the center point, then pick another point on the circumference." },
  { id: "goc", vi: "Đo góc", en: "Measure angle", hintVi: "Chọn ba điểm A, B, C theo thứ tự để đo góc ABC (°).", hintEn: "Pick three points A, B, C in order to measure angle ABC in degrees." },
  { id: "perp", vi: "Vuông góc", en: "Perpendicular", hintVi: "Chọn hai điểm xác định đường, rồi chọn điểm để hạ đường vuông góc.", hintEn: "Pick two points defining a line, then pick the point to drop a perpendicular from." },
  { id: "parallel", vi: "Song song", en: "Parallel", hintVi: "Chọn hai điểm xác định đường, rồi chọn điểm cần dựng đường song song qua đó.", hintEn: "Pick two points defining a line, then pick the point through which to draw the parallel." },
  { id: "mid", vi: "Trung điểm", en: "Midpoint", hintVi: "Chọn hai điểm. Trung điểm sẽ hiện ra và đoạn nối sẽ được cắt đôi.", hintEn: "Pick two points. The midpoint appears and the segment is bisected." },
  { id: "bisect", vi: "Phân giác", en: "Angle bisector", hintVi: "Chọn ba điểm A, B, C. Phân giác sẽ dựng qua B và chia đôi góc ABC.", hintEn: "Pick three points A, B, C. The bisector is drawn through B, dividing angle ABC in two." },
  { id: "regular", vi: "Đa giác đều", en: "Regular polygon", hintVi: "Chọn số cạnh, rồi chọn tâm và một đỉnh. Kéo tâm hoặc đỉnh, đa giác vẫn đều.", hintEn: "Choose the number of sides, then pick the centre and one vertex. Drag either and the polygon stays regular." },
  { id: "rotate", vi: "Phép quay", en: "Rotation", hintVi: "Chọn góc quay, rồi chọn tâm quay và điểm cần quay. Góc dương là ngược chiều kim đồng hồ.", hintEn: "Choose the angle, then pick the centre and the point to rotate. A positive angle turns anticlockwise." },
  { id: "translate", vi: "Tịnh tiến", en: "Translation", hintVi: "Chọn hai điểm A, B làm vectơ AB, rồi chọn điểm cần tịnh tiến.", hintEn: "Pick two points A, B for the vector AB, then the point to translate." },
  { id: "mirror", vi: "Đối xứng trục", en: "Reflect across line", hintVi: "Chọn hai điểm xác định trục rồi chọn điểm ngoài trục.", hintEn: "Pick two points on the axis, then a point off the axis." },
  { id: "halfTurn", vi: "Đối xứng tâm", en: "Reflect about point", hintVi: "Chọn tâm trước rồi chọn điểm cần lấy ảnh.", hintEn: "Pick the center first, then the point to reflect." },
  { id: "mediatrix", vi: "Trung trực", en: "Perpendicular bisector", hintVi: "Chọn hai điểm. Trung trực đi qua trung điểm và vuông góc với đoạn nối.", hintEn: "Pick two points. The perpendicular bisector crosses the midpoint at right angles." },
  { id: "intersect", vi: "Giao điểm", en: "Intersection", hintVi: "Chọn bốn điểm: hai điểm cho đường thẳng thứ nhất, hai điểm cho đường thẳng thứ hai.", hintEn: "Pick four points: two for the first line, two for the second line." },
  { id: "lineCircle", vi: "Giao đường–tròn", en: "Line–circle", hintVi: "Chọn hai điểm đường thẳng, tâm đường tròn, rồi một điểm trên đường tròn.", hintEn: "Pick two points on the line, the circle center, then a point on the circumference." },
  { id: "circleCircle", vi: "Giao hai tròn", en: "Circle–circle", hintVi: "Chọn tâm và điểm trên đường tròn thứ nhất, rồi tâm và điểm trên đường tròn thứ hai.", hintEn: "Pick center and rim point of the first circle, then center and rim point of the second." },
  { id: "tangents", vi: "Hai tiếp tuyến", en: "Two tangents", hintVi: "Chọn tâm, một điểm trên đường tròn rồi một điểm ở ngoài. Dựng hai tiếp điểm và trung điểm dây nối chúng.", hintEn: "Pick a center, a radius point and an exterior point. This constructs both contact points and their midpoint." },
  { id: "invert", vi: "Nghịch đảo", en: "Invert point", hintVi: "Chọn tâm, một điểm trên đường tròn rồi điểm cần nghịch đảo khác tâm.", hintEn: "Pick the center, a radius point and a point to invert other than the center." },
  { id: "centers", vi: "Bốn tâm tam giác", en: "Triangle centers", hintVi: "Chọn ba đỉnh để dựng tâm ngoại tiếp, trọng tâm, trực tâm và tâm đường tròn chín điểm.", hintEn: "Pick three vertices for the circumcenter, centroid, orthocenter and nine-point center." },
  { id: "chon", vi: "Chọn", en: "Select", hintVi: "Chạm vào điểm hoặc đoạn để tô sáng và chọn nó.", hintEn: "Tap on a point or segment to select and highlight it." },
  { id: "move", vi: "Kéo", en: "Drag", hintVi: "Kéo một điểm đã dựng để di chuyển nó.", hintEn: "Drag an already-placed point to move it." },
  { id: "transform", vi: "Biến đổi", en: "Transform", hintVi: "Chọn điểm rồi dùng thanh trượt để tịnh tiến, xoay hoặc phóng tỉ lệ.", hintEn: "Pick a point, then use the controls to translate, rotate or scale it." },
  { id: "extreme", vi: "Cực trị", en: "Extremum", hintVi: "Nhập hệ số a, b, c để thấy đỉnh parabol y = ax² + bx + c.", hintEn: "Enter coefficients a, b, c to see the vertex of y = ax² + bx + c." },
  { id: "root", vi: "Nghiệm", en: "Roots", hintVi: "Nhập hệ số a, b, c để giải phương trình ax² + bx + c = 0.", hintEn: "Enter coefficients a, b, c to solve ax² + bx + c = 0." },
];

const TOOL_GROUPS: { vi: string; en: string; tools: Tool[] }[] = [
  { vi: "Điểm và thao tác", en: "Points and editing", tools: ["point", "chon", "move"] },
  { vi: "Đo đạc", en: "Measurements", tools: ["triangle", "seg", "circle", "goc"] },
  {
    vi: "Dựng quan hệ hình học",
    en: "Geometric constructions",
    tools: ["perp", "parallel", "mid", "bisect", "mediatrix", "intersect", "lineCircle", "circleCircle", "regular"],
  },
  {
    vi: "Biến đổi và khám phá",
    en: "Transform and explore",
    tools: ["mirror", "halfTurn", "rotate", "translate", "tangents", "invert", "centers", "transform", "extreme", "root"],
  },
];


function Measurement({ kind, a, b, c, scale }: { kind: "triangle" | "goc"; a: Named; b: Named; c: Named; scale: number }) {
  const lang = useLang();
  const name = a.name + b.name + c.name;
  const angle = angleAt(a, b, c);
  if (kind === "goc") {
    return <p role="status">{Number.isFinite(angle)
      ? `${t(lang, "Góc", "Angle")} ${name} = ${angle.toFixed(1)}°`
      : t(lang, "Kéo hai điểm trùng nhau ra để đo góc.", "Separate the coincident points to measure the angle.")}</p>;
  }
  const cross = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  if (Math.abs(cross) < 1e-8) {
    return <p role="status">{t(lang, "Ba điểm thẳng hàng hoặc trùng nhau. Kéo một đỉnh ra để tạo tam giác.", "Points are collinear or coincident. Drag a vertex to form a triangle.")}</p>;
  }
  const length = (p: Pt, q: Pt) => Math.hypot(p.x - q.x, p.y - q.y) / scale;
  const perimeter = length(a, b) + length(b, c) + length(c, a);
  const area = Math.abs(cross) / (2 * scale * scale);
  return (
    <p role="status" className="note">
      <strong>△{name}</strong> · {t(lang, "Chu vi", "Perimeter")} ≈ {perimeter.toFixed(2)} {t(lang, "ô", "units")}
      {" · "}{t(lang, "Diện tích", "Area")} ≈ {area.toFixed(2)} {t(lang, "ô vuông", "square units")}
      <br />
      ∠{a.name} ≈ {angleAt(b, a, c).toFixed(1)}° · ∠{b.name} ≈ {angle.toFixed(1)}° · ∠{c.name} ≈ {angleAt(a, c, b).toFixed(1)}°
    </p>
  );
}

export function PlaneShop() {
  const [compact,setCompact] = useState(()=>window.matchMedia?.("(max-width: 899px)").matches ?? false);
  useEffect(()=>{
    const media = window.matchMedia?.("(max-width: 899px)");
    if (!media) return;
    const update = ()=>setCompact(media.matches);
    update();
    media.addEventListener?.("change",update);
    return ()=>media.removeEventListener?.("change",update);
  },[]);
  const lang = useLang();
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointsRef = useRef<Named[]>([]);
  const [tool, setTool] = useState<Tool>("point");
  const [points, setPoints] = useState<Named[]>([]);
  const [segs, setSegs] = useState<SegRef[]>([]);
  const [outlines, setOutlines] = useState<string[][]>([]);
  // Ordered anchors: a is the centre, b fixes the radius.
  const [circles, setCircles] = useState<SegRef[]>([]);
  const [pending, setPending] = useState<number[]>([]);
  const [measurement, setMeasurement] = useState<{ kind: "triangle" | "goc"; ids: [number, number, number] } | null>(null);
  const [selected, setSelected] = useState<Sel | null>(null);
  const [note, setNote] = useState("");
  const [axes, setAxes] = useState(true);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(24);
  useBoardTriangle(points, measurement?.kind === "triangle" ? measurement.ids : null, scale);
  const [transformKind, setTransformKind] = useState<"dich" | "xoay" | "tile">("dich");
  const [polySides, setPolySides] = useState(6);
  const [turnAngle, setTurnAngle] = useState(60);
  const [transformValue, setTransformValue] = useState(1);
  const [coeff, setCoeff] = useState({ a: 1, b: 0, c: 0 });
  const [keyboardX, setKeyboardX] = useState("48");
  const [keyboardY, setKeyboardY] = useState("72");
  const [movingPoint, setMovingPoint] = useState<number | null>(null);
  const drag = useRef<number | null>(null);
  const [analyze, showAnalysis] = useState(false);
  const [links, setLinks] = useState<FigureLink[]>([]);
  const [sampleBoard, setSampleBoard] = useState<ExampleBoard | null>(null);
  const pristine = sampleBoard?.points === points && sampleBoard.links === links &&
    sampleBoard.circles === circles && sampleBoard.segs === segs;
  const [view, setView] = useState({ x: 0, y: 0, zoom: 1 });
  const restoreBoard = useCallback((board: { points: Named[]; segs: SegRef[]; outlines: string[][]; circles: SegRef[]; links: FigureLink[] }) => {
    pointsRef.current = board.points;
    setPoints(board.points);
    setSegs(board.segs);
    setOutlines(board.outlines);
    setCircles(board.circles);
    setLinks(board.links);
    // Indices kept by these may point past the restored points.
    setPending([]);
    setSelected(null);
    setMeasurement(null);
    setMovingPoint(null);
    drag.current = null;
  }, []);
  const history = useBoardHistory({ points, segs, outlines, circles, links }, restoreBoard, { mergeKey: "points" });
  useUndoKeys(history.undo, history.redo);
  const gridInterval = Math.max(1, Math.ceil(4 / (scale * view.zoom)));
  const toBoard = (x: number, y: number) => ({
    x: (x - view.x) / view.zoom,
    y: (y - view.y) / view.zoom,
  });
  function fitBoard(list: Named[], refs: SegRef[]) {
    if (!list.length) return;
    const width = canvas.current?.getBoundingClientRect().width || 320;
    let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
    function include(p: Pt, r = 0) {
      left = Math.min(left, p.x - r);
      right = Math.max(right, p.x + r);
      top = Math.min(top, p.y - r);
      bottom = Math.max(bottom, p.y + r);
    }
    for (const p of list) include(p);
    for (const {a, b} of refs) {
      const center = list[a]!, rim = list[b]!;
      include(center, Math.hypot(center.x - rim.x, center.y - rim.y));
    }
    const height = canvas.current?.getBoundingClientRect().height || 420;
    const zoom = Math.min(1, Math.max(1, width - 60) / Math.max(1, right - left), Math.max(1,height-70) / Math.max(1, bottom - top));
    if (zoom > 0 && Number.isFinite(left + right + top + bottom)) {
      setView({ x: width / 2 - zoom * (left + right) / 2, y: height/2 - zoom * (top + bottom) / 2, zoom });
    }
  }

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    const paint = () => {
    const rect = node.getBoundingClientRect();
    const width = rect.width || 320;
    const height = rect.height || 420;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    node.width = Math.round(width * dpr);
    node.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#1c1914";
    const teal = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#0e6b5e";
    const project = ({ x, y }: Pt) => ({ x: view.x + x * view.zoom, y: view.y + y * view.zoom });
    const pixels = points.map(p => ({ ...project(p), name: p.name }));
    const originPx = project(origin);
    // Thin the visible grid at small zoom levels without changing measured lengths.
    const step = scale * view.zoom * gridInterval;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(28,25,20,0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = ((originPx.x % step) + step) % step; x <= width; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
    }
    for (let y = ((originPx.y % step) + step) % step; y <= height; y += step) {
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
      ctx.moveTo(originPx.x, 0);
      ctx.lineTo(originPx.x, height);
      ctx.moveTo(0, originPx.y);
      ctx.lineTo(width, originPx.y);
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.fillText("x", width - 14, originPx.y - 6);
      ctx.fillText("y", originPx.x + 6, 14);
      ctx.fillText("O", originPx.x + 6, originPx.y + 14);
    }
    ctx.fillStyle = teal;
    if (measurement?.kind === "triangle") {
      const [a, b, c] = measurement.ids.map(id => pixels[id]!);
      ctx.beginPath();
      ctx.moveTo(a!.x, a!.y);
      ctx.lineTo(b!.x, b!.y);
      ctx.lineTo(c!.x, c!.y);
      ctx.closePath();
      ctx.globalAlpha = 0.13;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = teal;
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    circles.forEach(({ a, b }, index) => {
      const centre = pixels[a]!;
      const rim = pixels[b]!;
      const radius = Math.hypot(rim.x - centre.x, rim.y - centre.y);
      const on = selected?.kind === "circle" && selected.index === index;
      ctx.beginPath();
      ctx.arc(centre.x, centre.y, radius, 0, 2 * Math.PI);
      ctx.strokeStyle = on ? teal : ink;
      ctx.lineWidth = on ? 3 : 1.6;
      ctx.stroke();
    });
    segs.forEach((seg, index) => {
      const a = pixels[seg.a];
      const b = pixels[seg.b];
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
      const len = (span / (scale * view.zoom)).toFixed(1);
      ctx.fillStyle = ink;
      if (span > 45 || on) ctx.fillText(len, (a.x + b.x) / 2 + (-dy / span) * 14, (a.y + b.y) / 2 + (dx / span) * 14);
    });
    pixels.forEach((point, index) => {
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
      const dx = point.x < width / 2 ? -12 : 12, dy = point.y < height / 2 ? -10 : 17;
      ctx.textAlign = "center";
      ctx.fillText(point.name, Math.min(width - 12, Math.max(12, point.x + dx)), Math.min(height - 5, Math.max(14, point.y + dy)));
    });
    };
    paint();
    const observer = new ResizeObserver(() => paint());
    observer.observe(node);
    return () => observer.disconnect();
  }, [points, segs, circles, pending, selected, axes, origin, scale, measurement, view, gridInterval]);

  function addPoint(x: number, y: number, force = false): number {
    const list = pointsRef.current;
    const hit = nearIndex(list, x, y, 14 / view.zoom);
    if (hit >= 0 && !force) return hit;
    const used = new Set(list.map((point) => point.name));
    const name = freshName(used);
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

  function example() {
    const ids = [[60,230],[135,45],[350,95],[285,315]].map(([x,y]) => addPoint(x!,y!,true));
    fitBoard(pointsRef.current,circles);
    return ids.map(i=>pointsRef.current[i]!.name);
  }

  function operation(shape: Operation, indices: number[], sides = 0) {
    const inputs = indices.map(id => pointsRef.current[id]!);
    const drawing = derive(shape, inputs, sides);
    if (!drawing || Object.values(drawing).some(p => !Number.isFinite(p.x) || !Number.isFinite(p.y))) {
      setNote(shape === "tangents" ? t(lang, "Cần một điểm ở ngoài đường tròn để có hai tiếp tuyến phân biệt.", "Two distinct tangents require an exterior point.")
        : shape === "invert" ? t(lang, "Bán kính phải dương và điểm nghịch đảo phải khác tâm.", "Use a nonzero radius and a point other than the center.")
        : shape === "lineCircle" ? t(lang, "Không có giao điểm xác định giữa đường thẳng và đường tròn.", "No defined line-circle intersection.")
        : shape === "circleCircle" ? t(lang, "Không có giao điểm xác định giữa hai đường tròn.", "No isolated intersection of the two circles.")
        : shape === "intersect" ? t(lang,"Hai đường không có giao điểm duy nhất.", "The lines have no unique intersection.")
        : t(lang, "Không dựng được. Kiểm tra các điểm trùng hoặc thẳng hàng.", "Cannot construct. Check for coincident or collinear points."));
      return null;
    }
    const ids: Record<string,number> = {};
    const outputs: Record<string,string> = {};
    for (const [key,p] of Object.entries(drawing)) {
      const id = addPoint(p.x,p.y,true);
      ids[key] = id;
      outputs[key] = pointsRef.current[id]!.name;
    }
    if (shape === "circleCircle" || shape === "lineCircle") {
      const refs = [{ a: indices[2]!, b: indices[3]! }];
      if (shape === "circleCircle") refs.unshift({ a: indices[0]!, b: indices[1]! });
      setCircles(current => [...current, ...refs.filter(ref =>
        !current.some(s => s.a === ref.a && s.b === ref.b)
      )]);
    }
    if (shape === "tangents" || shape === "invert" || shape === "centers") {
      const a = shape === "centers" ? ids.O! : indices[0]!;
      const b = shape === "centers" ? indices[0]! : indices[1]!;
      const next = circles.some(s => s.a === a && s.b === b) ? circles : [...circles, {a,b}];
      setCircles(next);
      fitBoard(pointsRef.current, next);
    }
    setLinks(old=>[...old,{shape,sides,anchors:inputs.map(p=>p.name),outputs}]);
    return ids;
  }

  function loadExample(next: ExampleBoard | null) {
    if (!next && !pristine) return;
    const board = next ?? { points: [], segs: [], circles: [], links: [] };
    setSampleBoard(points.length === 0 ? next : null);
    pointsRef.current = board.points;
    setOutlines([]);
    setPoints(board.points);
    setLinks(board.links);
    setSegs(board.segs);
    setCircles(board.circles);
    if (next) fitBoard(next.points, next.circles);
    else setView({ x: 0, y: 0, zoom: 1 });
    setNote("");
    setTool(next ? "move" : "point");
    setPending([]);
    setMeasurement(null);
    drag.current = null;
    setMovingPoint(null);
    setSelected(null);
  }  // Hình gửi sang từ công cụ "Từ đề bài": mở một lần khi bảng vừa hiện.
  useEffect(() => {
    const board = takeBoard();
    if (board) loadExample(board);
  }, []);


  function join(names:string[], withMids:boolean) {
    const ids = names.map(name => pointsRef.current.findIndex(p=>p.name===name));
    const mids:number[] = [];
    ids.forEach((i,index)=>{
      const j = ids[(index+1)%ids.length]!;
      link(i,j);
      if (!withMids) return;
      const a = pointsRef.current[i]!, b = pointsRef.current[j]!;
      const existing = links.find(item => item.shape==="mid" && item.anchors.includes(a.name) && item.anchors.includes(b.name));
      const found = pointsRef.current.findIndex(p=>p.name===existing?.outputs.M);
      if (found>=0) mids.push(found);
      else {
        const made = operation("mid",[i,j]);
        if (made) mids.push(made.M!);
      }
    });
    mids.forEach((i,k)=>link(i,mids[(k+1)%mids.length]!));
    fitBoard(pointsRef.current,circles);
    setTool("move");
    setMovingPoint(null);
    setPending([]);
    setMeasurement(null);
    setSelected(null);
    setNote("");
    return mids.map(i=>pointsRef.current[i]!.name);
  }

  function stamp(drawing: Drawing, sample: boolean, shape: Shape, sides: number, linked: boolean) {
    const keys = [..."ABC"].slice(0, anchorCount(shape));
    const outputs: Record<string, string> = {};
    const width = canvas.current?.getBoundingClientRect().width || 320;
    const coords = Object.values(drawing.points);
    const minX = Math.min(...coords.map(p => p.x)), maxX = Math.max(...coords.map(p => p.x));
    const minY = Math.min(...coords.map(p => p.y)), maxY = Math.max(...coords.map(p => p.y));
    const pad = drawing.circles.length ? maxX - minX : 0;
    const factor = Math.min(Math.max(1, width - 48) / (maxX - minX + 2 * pad), 330 / (maxY - minY + 2 * pad));
    const ids = new Map<string, number>();
    for (const [key, p] of Object.entries(drawing.points)) {
      const x = sample ? width / 2 + factor * (p.x - (minX + maxX) / 2) : p.x;
      const y = sample ? 210 + factor * (p.y - (pad ? drawing.points.A!.y : (minY + maxY) / 2)) : p.y;
      // Only the anchors explicitly selected by the user are shared. A point
      // that happens to coincide now may follow a different rule later.
      const anchor = keys.includes(key);
      const existing = !sample && anchor ? pointsRef.current.indexOf(p as Named) : -1;
      const id = existing >= 0 ? existing : addPoint(x, y, true);
      ids.set(key, id);
      if (!anchor) outputs[key] = pointsRef.current[id]!.name;
    }
    const path = drawing.outline + drawing.outline[0];
    for (let i = 1; i < path.length; i++) link(ids.get(path[i - 1]!)!, ids.get(path[i]!)!);
    for (const edge of drawing.guides) link(ids.get(edge[0]!)!, ids.get(edge[1]!)!);
    if (linked) setLinks(old => [...old, {
      shape, sides, outputs, anchors: keys.map(key => pointsRef.current[ids.get(key)!]!.name),
    }]);
    const nextCircles = [...circles];
    for (const key of drawing.circles) {
      const a = ids.get(key)!, b = ids.get(key === "A" ? "B" : "A")!;
      if (!nextCircles.some(ref => ref.a === a && ref.b === b)) nextCircles.push({ a, b });
    }
    setCircles(nextCircles);
    const boundary = Array.from(drawing.outline,key=>pointsRef.current[ids.get(key)!]!.name);
    setOutlines(old=>[boundary,...old]);
    fitBoard(pointsRef.current, nextCircles);
    setMovingPoint(null);
    drag.current = null;
    setPending([]);
    setSelected(null);
    setMeasurement(null);
    setNote("");
    setTool("chon");
    return Array.from(ids, ([key, id]) => key + " → " + pointsRef.current[id]!.name).join(", ");
  }

  function pickAt(x: number, y: number): Sel | null {
    let bestSeg = -1;
    let bestDist = 12 / view.zoom;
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
    const point = nearIndex(points, x, y, 16 / view.zoom);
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
    setMeasurement(null);
    if (!selected) return;
    if (selected.kind === "point") {
      const name = points[selected.index]!.name;
      setLinks(old => removeLinks(old, name));
      const nextPoints = points.filter((_, index) => index !== selected.index);
      pointsRef.current = nextPoints;
      setPoints(nextPoints);
      setOutlines(old=>old.filter(names=>!names.includes(points[selected.index]!.name)));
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
    const {x, y} = toBoard(event.clientX - box.left, event.clientY - box.top);
    setMovingPoint(null);
    actAt(x, y);
  }

  function actAt(x: number, y: number) {
    if (tool === "root" || tool === "extreme") return;
    if (tool === "chon") {
      setSelected(pickAt(x, y));
      return;
    }
    if (tool === "move") {
      const index = nearIndex(points, x, y, 18 / view.zoom);
      drag.current = index < 0 ? null : index;
      if (index >= 0 && isDerived(links, points[index]!.name)) {
        drag.current = null;
        setNote(t(lang, "Đây là điểm phụ thuộc. Hãy kéo đỉnh gốc hoặc tách liên kết.", "This point follows an anchor. Move the anchor or unlink the figures."));
      }
      return;
    }
    if (tool === "point") {
      addPoint(x, y);
      return;
    }
    const index = addPoint(x, y);
    // The second circle can pass through the first center and vice versa.
    // Only reject repeated endpoints within one defining pair.
    const pairTool = tool === "circleCircle" || tool === "lineCircle";
    if (pairTool && pending.length >= 2) {
      if (index === pending[2] || (tool === "circleCircle" && pending.length === 2 && index === pending[0])) return;
    } else if ((tool === "invert" || tool === "tangents") && pending.length === 2) {
      if (tool === "invert" && index === pending[1]) {
        // Inversion fixes each point of the reference circle. The radius
        // point already supplies its own image and should not be duplicated.
        const a = pending[0]!, b = index;
        setCircles(current => current.some(s => s.a === a && s.b === b) ? current : [...current, { a, b }]);
        link(a, b);
        const name = pointsRef.current[b]!.name;
        setNote(t(lang, `${name} nằm trên đường tròn nên ảnh nghịch đảo chính là ${name}.`,
          `${name} lies on the circle and is its own inverse.`));
        setPending([]);
        return;
      }
    } else if (tool === "halfTurn" && pending[0] === index) {
      setNote(t(lang, "Tâm đối xứng có ảnh là chính nó.", "The center is its own image."));
      setPending([]);
      return;
    } else if (tool === "mirror" && pending.length === 2) {
      const a = pointsRef.current[pending[0]!]!, b = pointsRef.current[pending[1]!]!;
      const p = pointsRef.current[index]!;
      if (Math.hypot(b.x-a.x,b.y-a.y) >= 1e-8 &&
          (b.x-a.x)*(p.y-a.y) === (b.y-a.y)*(p.x-a.x)) {
        link(pending[0]!,pending[1]!);
        setNote(t(lang, `${p.name} nằm trên trục nên ảnh là chính nó.`, `${p.name} lies on the axis and is its own image.`));
        setPending([]);
        return;
      }
    } else if (pending.includes(index)) return;
    const next = [...pending, index];
    const need = tool === "transform" ? 1 : tool === "intersect" || pairTool ? 4
      : ["mirror","perp","parallel","bisect","goc","triangle","tangents","invert","centers","translate"].includes(tool) ? 3 : 2;
    if (next.length < need) {
      setPending(next);
      return;
    }
    const [i, j, k] = next;
    setNote("");
    if (tool === "circle" && i !== undefined && j !== undefined) {
      setCircles((current) => current.some(({ a, b }) => a === i && b === j) ? current : [...current, { a: i, b: j }]);
    }
    if (tool === "seg" && j !== undefined) link(i!, j);
    if (tool === "mirror" || tool === "halfTurn" || tool === "mid" || tool === "perp" || tool === "parallel" || tool === "mediatrix" ||
        tool === "bisect" || tool === "intersect" || tool === "lineCircle" || tool === "circleCircle" ||
        tool === "centers" || tool === "tangents" || tool === "invert") {
      const ids = operation(tool === "parallel" ? "parallelLine" : tool, next);
      if (ids) {
        if (tool === "mid") { link(i!,ids.M!); link(ids.M!,j!); }
        if (tool === "mirror" || tool === "halfTurn") {
          const axis = tool === "mirror";
          const source = axis ? k! : j!;
          const center = axis ? ids.H! : i!;
          const name = (index: number) => pointsRef.current[index]!.name;
          const pair = name(source) + name(ids.Q!);
          if (axis) {
            link(i!,j!);
            link(i!,center);
          }
          link(source,center);
          link(center,ids.Q!);
          fitBoard(pointsRef.current, circles);
          setNote(axis
            ? t(lang, `${name(i!)}${name(j!)} là trung trực của ${pair} tại ${name(center)}.`, `${name(i!)}${name(j!)} perpendicularly bisects ${pair} at ${name(center)}.`)
            : t(lang, `${name(center)} là trung điểm của ${pair}.`, `${name(center)} is the midpoint of ${pair}.`));
        }
        if (tool === "perp") link(k!,ids.H!);
        if (tool === "parallel") link(k!,ids.D!);
        if (tool === "bisect") link(j!,ids.D!);
        if (tool === "mediatrix") link(ids.M!,ids.P!);
        if (tool === "tangents") {
          for (const x of [ids.T!,ids.U!]) { link(i!,x); link(k!,x); }
          link(i!,k!); link(ids.T!,ids.U!);
        }
        if (tool === "invert") link(i!,k!);
        if (tool === "centers") {
          link(i!,j!); link(j!,k!); link(k!,i!); link(ids.O!,ids.H!);
          const labels = [ids.O!,ids.G!,ids.H!,ids.N!].map(id => pointsRef.current[id]!.name);
          setNote(t(lang,"Tâm ngoại tiếp, trọng tâm, trực tâm và tâm đường tròn chín điểm lần lượt là ",
            "Circumcenter, centroid, orthocenter and nine-point center, respectively, are ") + labels.join(", ") + ".");
        }
      }
    }
    if (tool === "regular" && j !== undefined) {
      const ids = operation("polyAround", next, polySides);
      if (ids) {
        const ring = [j, ...Array.from({ length: polySides - 1 }, (_, n) => ids[`V${n + 2}`]!)];
        ring.forEach((id, n) => link(id, ring[(n + 1) % ring.length]!));
        fitBoard(pointsRef.current, circles);
        const names = ring.map(id => pointsRef.current[id]!.name).join("");
        const inner = Math.round(((polySides - 2) * 180) / polySides * 10) / 10;
        setNote(t(lang, `${names} là đa giác đều ${polySides} cạnh tâm ${pointsRef.current[i!]!.name}. Mỗi góc trong bằng ${inner}°, mỗi góc ở tâm bằng ${Math.round(3600 / polySides) / 10}°.`,
          `${names} is a regular ${polySides}-gon centred at ${pointsRef.current[i!]!.name}. Each interior angle is ${inner}° and each central angle ${Math.round(3600 / polySides) / 10}°.`));
      }
    }
    if (tool === "rotate" && j !== undefined) {
      const ids = operation("turn", next, turnAngle);
      if (ids) {
        link(i!, j);
        link(i!, ids.Q!);
        fitBoard(pointsRef.current, circles);
        const [o, p, q] = [i!, j, ids.Q!].map(id => pointsRef.current[id]!.name);
        setNote(t(lang, `${q} là ảnh của ${p} qua phép quay tâm ${o} góc ${turnAngle}°: ${o}${p} = ${o}${q}.`,
          `${q} is the image of ${p} under the rotation about ${o} by ${turnAngle}°: ${o}${p} = ${o}${q}.`));
      }
    }
    if (tool === "translate" && k !== undefined) {
      const ids = operation("shift", next);
      if (ids) {
        link(i!, j!);
        link(k, ids.Q!);
        fitBoard(pointsRef.current, circles);
        const [a, b, p, q] = [i!, j!, k, ids.Q!].map(id => pointsRef.current[id]!.name);
        setNote(t(lang, `${q} là ảnh của ${p} qua phép tịnh tiến theo vectơ ${a}${b}: ${p}${q} song song và bằng ${a}${b}.`,
          `${q} is the image of ${p} under the translation by vector ${a}${b}: ${p}${q} is parallel and equal to ${a}${b}.`));
      }
    }
    if ((tool === "goc" || tool === "triangle") && j !== undefined && k !== undefined) {
      setMeasurement({ kind: tool, ids: [i!, j, k] });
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
    const {x, y} = toBoard(event.clientX - box.left, event.clientY - box.top);
    const index = drag.current;
    movePoint(index, x, y);
  }

  function movePoint(index: number, x: number, y: number) {
    const name = pointsRef.current[index]?.name;
    if (!name) return;
    if (isDerived(links, name)) {
      setNote(t(lang, "Đây là điểm phụ thuộc. Hãy kéo đỉnh gốc hoặc tách liên kết.", "This point follows an anchor. Move the anchor or unlink the figures."));
      return;
    }
    const next = moveLinked(pointsRef.current, links, name, { x, y });
    if (!next) {
      setNote(t(lang, "Vị trí này làm hình liên kết suy biến. Đã giữ hình trước đó.", "That move would collapse a linked figure. The previous position was kept."));
      return;
    }
    pointsRef.current = next;
    setPoints(next);
    setNote("");
  }

  const currentTool = TOOLS.find((item) => item.id === tool);
  const hint = tool === "circle" && pending.length ? t(lang, "Chọn một điểm khác mà đường tròn đi qua.", "Pick a different point on the circumference.")
    : tool === "mirror" && pending.length === 2 ? t(lang, "Chọn điểm ngoài trục. Điểm trên trục có ảnh là chính nó.", "Pick a point off the axis. Points on the axis are fixed.")
    : tool === "halfTurn" && pending.length === 1 ? t(lang, "Chọn điểm khác tâm.", "Pick a point other than the center.")
    : tool === "regular" && pending.length === 1 ? t(lang, "Chọn một đỉnh của đa giác, khác tâm.", "Pick a vertex of the polygon, other than the centre.")
    : tool === "rotate" && pending.length === 1 ? t(lang, "Chọn điểm cần quay, khác tâm.", "Pick the point to rotate, other than the centre.")
    : tool === "translate" && pending.length === 2 ? t(lang, "Chọn điểm cần tịnh tiến theo vectơ vừa chọn.", "Pick the point to translate by this vector.")
    : tool === "parallel" && pending.length === 2 ? t(lang, "Chọn điểm cần dựng đường song song qua đó.", "Pick the point to draw the parallel through.")
    : tool === "invert" && pending.length === 2 ? t(lang, "Chọn điểm khác tâm. Điểm trên đường tròn sẽ giữ nguyên.", "Pick any point except the center. Points on the circle stay fixed.")
    : tool === "tangents" && pending.length === 2 ? t(lang, "Chọn điểm nằm ngoài đường tròn.", "Pick a point outside the circle.")
    : tool === "intersect" && pending.length === 2 ? t(lang, "Chọn hai điểm của đường thẳng thứ hai.", "Pick two points of the second line.")
    : tool === "lineCircle" && pending.length === 2 ? t(lang, "Chọn tâm đường tròn, rồi một điểm trên đường tròn.", "Pick the centre, then a point on the circle.")
    : tool === "circleCircle" && pending.length === 2 ? t(lang, "Chọn tâm và điểm trên đường tròn thứ hai.", "Pick centre and rim point of the second circle.")
    : currentTool ? t(lang, currentTool.hintVi, currentTool.hintEn) : "";
  const circle = selected?.kind === "circle" ? circles[selected.index] : undefined;
  function chooseTool(next: Tool) {
    setTool(next);
    setMovingPoint(null);
    drag.current = null;
    setPending([]);
    setNote("");
    if (next !== "move") setMeasurement(null);
    if (next === "triangle" || next === "goc") setSelected(null);
  }
  return (
    <div className="workshop planeWorkshop">
      {compact && <div className="boardPicker">
        <select aria-label={t(lang, "Dụng cụ vẽ", "Drawing tool")} value={tool}
          onChange={e => chooseTool(e.target.value as Tool)}>
          {TOOL_GROUPS.map(group => <optgroup key={group.en} label={t(lang,group.vi,group.en)}>
            {group.tools.map(id => {
              const item = TOOLS.find(candidate => candidate.id === id)!;
              return <option key={id} value={id}>{t(lang,item.vi,item.en)}</option>;
            })}
          </optgroup>)}
        </select>
        <button type="button" disabled={!selected} onClick={removeSelected}>{t(lang,"Xóa","Delete")}</button>
        <small aria-live="polite">{hint}</small>
      </div>}
      <section className="planeWorkspace" aria-labelledby="plane-workspace-title">
        <h2 id="plane-workspace-title">{t(lang, "Dựng hình tự do", "Free construction")}</h2>
        <div className="planeToolGroups">
          {TOOL_GROUPS.map(group => (
            <div key={group.en} className="planeToolGroup" role="group" aria-label={t(lang, group.vi, group.en)}>
              <h3>{t(lang, group.vi, group.en)}</h3>
              <div className="read-switch" role="group" aria-label={t(lang, group.vi, group.en)}>
                {group.tools.map(id => {
                  const item = TOOLS.find(candidate => candidate.id === id)!;
                  return (
                    <button key={item.id} type="button" aria-pressed={tool === item.id} onClick={() => chooseTool(item.id)}>
                      {t(lang, item.vi, item.en)}
                    </button>
                  );
                })}
                {group.tools.includes("chon") && (
                  <button type="button" disabled={selected === null} onClick={removeSelected}>
                    {t(lang, "Xóa đang chọn", "Delete selection")}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
        {!compact && <p className="planeToolHint" aria-live="polite">
          <strong>{currentTool ? t(lang, currentTool.vi, currentTool.en) : ""}.</strong> {hint}{" "}
          {selected
            ? t(lang, "Đang chọn một thành phần. Xóa chỉ xóa phần đó.", "One part is selected. Delete removes only that part.")
            : t(lang, "Chưa chọn thành phần.", "Nothing is selected.")}
        </p>}
        {tool === "regular" && <div className="read-switch" role="group" aria-label={t(lang, "Số cạnh", "Number of sides")}>
          {[3, 4, 5, 6, 8, 12].map((n) => (
            <button key={n} type="button" aria-pressed={polySides === n} onClick={() => setPolySides(n)}>
              {n} {t(lang, "cạnh", "sides")}
            </button>
          ))}
        </div>}
        {tool === "rotate" && <div className="read-switch" role="group" aria-label={t(lang, "Góc quay", "Rotation angle")}>
          {[30, 45, 60, 90, 120, 180, -90].map((deg) => (
            <button key={deg} type="button" aria-pressed={turnAngle === deg} onClick={() => setTurnAngle(deg)}>{deg}°</button>
          ))}
          <label>{t(lang, "Góc khác", "Other angle")}
            <input type="number" min={-360} max={360} aria-label={t(lang, "Góc quay tính bằng độ", "Rotation angle in degrees")} value={turnAngle}
              onChange={(event) => { const value = Number(event.target.value); if (Number.isFinite(value)) setTurnAngle(Math.max(-360, Math.min(360, value))); }} />
          </label>
        </div>}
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
      </section>
      <section className="planeBoard" aria-labelledby="plane-board-title">
      <h2 id="plane-board-title">{t(lang, "Bảng dựng hình", "Drawing board")}</h2>
      <canvas
        ref={canvas}
        className="plane-canvas"
        aria-label={t(lang, "Bảng dựng hình. Có thể nhập tọa độ bằng bàn phím ở bên dưới.", "Drawing board. Keyboard coordinates are available below.")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onPointerLeave={() => { drag.current = null; }}
      />
      <div className="read-switch boardHistory" role="toolbar" aria-label={t(lang, "Lịch sử bảng", "Board history")}>
        <button type="button" disabled={!history.canUndo} onClick={history.undo} title="Ctrl+Z">{t(lang, "Hoàn tác", "Undo")}</button>
        <button type="button" disabled={!history.canRedo} onClick={history.redo} title="Ctrl+Shift+Z">{t(lang, "Làm lại", "Redo")}</button>
        <button type="button" disabled={!points.length} onClick={() => {
          if (canvas.current && downloadCanvasPng(canvas.current, "xuong-hinh.png")) setNote(t(lang, "Đã tải hình thành tệp xuong-hinh.png.", "Saved the board as xuong-hinh.png."));
        }}>{t(lang, "Tải ảnh PNG", "Save as PNG")}</button>
      </div>
      {!!points.length && <div className="read-switch figureTools">
        <button type="button" onClick={() => fitBoard(points, circles)}>{t(lang, "Vừa bảng", "Fit board")}</button>
        <button type="button" onClick={() => setView({x: 0, y: 0, zoom: 1})}>100%</button>
        {!!links.length && <>
          <span>{t(lang, "Đỉnh gốc có thể kéo", "Draggable anchors")} · {[...new Set(links.flatMap(link => link.anchors))].filter(name => !isDerived(links, name)).join(", ")}</span>
          <button type="button" onClick={() => { setLinks([]); setNote(""); }}>{t(lang, "Tách mọi liên kết", "Unlink all figures")}</button>
        </>}
      </div>}
      {view.zoom < 1 && <small>{t(lang, "Tỉ lệ hiển thị", "View scale")} {+(100 * view.zoom).toFixed(2)}% · {t(lang, "Khoảng cách hai vạch lưới", "Grid line spacing")} {gridInterval} {t(lang, "ô", "units")}</small>}
      {measurement && <Measurement kind={measurement.kind} a={points[measurement.ids[0]]!} b={points[measurement.ids[1]]!} c={points[measurement.ids[2]]!} scale={scale} />}
      <TriangleLesson />
      <BoardStudy links={links} points={points} segments={segs} circles={circles} scale={scale} origin={origin}
        outlines={measurement?.kind==="triangle" ? [measurement.ids.map(i=>points[i]!.name),...outlines] : outlines}
        angle={measurement?.kind==="goc" ? angleAt(points[measurement.ids[0]]!,points[measurement.ids[1]]!,points[measurement.ids[2]]!) : undefined}/>
      {circle && <p role="status">{t(lang, "Tâm", "Centre")} {points[circle.a]!.name} · {t(lang, "qua", "through")} {points[circle.b]!.name} · r ≈ {(Math.hypot(points[circle.b]!.x - points[circle.a]!.x, points[circle.b]!.y - points[circle.a]!.y) / scale).toFixed(2)} {t(lang, "ô lưới", "grid units")}</p>}
      {note && <p role="status" className="note">{note}</p>}
      </section>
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
          }
        }}>
          <label>x (px) <input type="number" required step="any" value={keyboardX} onChange={e => setKeyboardX(e.target.value)} /></label>
          <label>y (px) <input type="number" required step="any" value={keyboardY} onChange={e => setKeyboardY(e.target.value)} /></label>
          <button type="submit">{movingPoint === null ? t(lang, "Dùng tọa độ", "Use coordinates") : t(lang, "Di chuyển đến đây", "Move here")}</button>
        </form>
        <p aria-live="polite">{points.map(point => `${point.name} (${Number(point.x.toFixed(2))}, ${Number(point.y.toFixed(2))})`).join(" · ")}</p>
      </details>
      <details className="planeSettings">
      <summary>{t(lang, "Thiết lập lưới và trục", "Grid and axes")}</summary>
      <div className="read-switch" role="group" aria-label={t(lang, "Trục tọa độ", "Coordinate axes")}>
        <button type="button" aria-pressed={axes} onClick={() => setAxes((value) => !value)}>{axes ? t(lang, "Ẩn trục", "Hide axes") : t(lang, "Gắn trục", "Show axes")}</button>
        <button type="button" onClick={() => setOrigin({ x: Math.max(40, origin.x - 20), y: origin.y })}>{t(lang, "Trục ngang sang trái", "Axis left")}</button>
        <button type="button" onClick={() => setOrigin({ x: Math.min(400, origin.x + 20), y: origin.y })}>{t(lang, "Trục ngang sang phải", "Axis right")}</button>
        <button type="button" onClick={() => setOrigin({ x: origin.x, y: Math.max(40, origin.y - 20) })}>{t(lang, "Trục dọc lên", "Axis up")}</button>
        <button type="button" onClick={() => setOrigin({ x: origin.x, y: Math.min(380, origin.y + 20) })}>{t(lang, "Trục dọc xuống", "Axis down")}</button>
        <button type="button" onClick={() => { setOrigin({ x: 0, y: 0 }); setScale(24); }}>{t(lang, "Đặt lại trục", "Reset axes")}</button>
        <button type="button" onClick={() => setScale((value) => Math.max(4, value - 4))}>{t(lang, "Ô nhỏ hơn", "Smaller grid")}</button>
        <button type="button" onClick={() => setScale((value) => Math.min(100, value + 4))}>{t(lang, "Ô lớn hơn", "Larger grid")}</button>
      </div>
      <p className="lecture-note">{t(lang, "Gốc O theo pixel", "Origin in pixels")} ({origin.x}, {origin.y}) · {t(lang, "mỗi ô", "grid step")} {scale}px</p>
      </details>
      <Construction points={points} stamp={stamp} />
      <details className="construction analysisPanel" onToggle={e=>{if (e.currentTarget.open) showAnalysis(true);}}>
        <summary>{t(lang,"Phân tích hình tự dựng","Analyze a free figure")}</summary>
        {analyze && <Suspense fallback={<p role="status">{t(lang,"Đang mở…","Opening…")}</p>}>
          <FreeFigure board={{points,links,circles,segs}} scale={scale} example={example}
            loadExample={loadExample} pristine={pristine} join={join}/>
        </Suspense>}
      </details>
    </div>
  );
}
