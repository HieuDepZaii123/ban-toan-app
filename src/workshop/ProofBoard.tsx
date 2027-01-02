import "./Inquiry.css";
import {ClassLab} from "./ClassLab.tsx";
import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { t } from "../lib/text.ts";
import { useLang } from "../ui/useLang.ts";
import { Construction } from "./Construction.tsx";
import type { ExampleBoard } from "./theoremExamples.ts";
import { anchorCount, type Drawing, type Shape } from "./construction.ts";
import { derive, freshName, type Operation, isDerived, moveLinked, removeLinks, type FigureLink } from "./linkedFigures.ts";
import { angleAt, nearIndex, solveQuadratic, transformPoint, vertex, type Pt } from "./plane.ts";
import { withoutPoint, withoutSeg, type SegRef } from "./select.ts";
import {
  planeBoardSvg, readPlaneDraft, snapshotKey, validSnapshot, writePlaneDraft,
  type NamedPoint, type PlaneMeasurement, type PlaneSnapshot,
} from "./planeDraft.ts";
import "./planeShop.css";
import { buildPath, hasSide, hitStroke, inks, regionsOf, vertexAt, type Stroke } from "./freePath.ts";
import { FreePathLayer, PathActions, PenActions } from "./FreePathLayer.tsx";
import { align, drawDirection, type Direction } from "./direction.ts";
import { ExploreDrag } from "./ExploreDrag.tsx";
import {solveBars} from "./lockNetwork.ts";
import { LengthLock } from "./LengthLock.tsx";
import { projectRadius, type LockedPair } from "./lockedDistance.ts";
import { CircleProperties, CustomProperties, VertexPicker } from "./CustomProperties.tsx";
import { ShapeBuilder } from "./ShapeBuilder.tsx";
import { SplitLayer, SplitPanel } from "./AreaSplit.tsx";
import { useAreaSplit } from "./useAreaSplit.ts";
import { polygon } from "./planarMeasures.ts";
import { BoardStudy } from "./BoardStudy.tsx";
import { TriangleLesson, useBoardTriangle } from "./TriangleBridge.tsx";

const Inquiry = lazy(() => import("./Inquiry.tsx").then(m => ({default:m.Inquiry})));
const FreeFigure = lazy(() => import("./FreeFigure.tsx").then(m => ({default:m.FreeFigure})));

type Tool = "path" | "pen" | "chon" | "move" | "point" | "seg" | "mid" | "mirror" | "halfTurn" | "perp" | "circle" | "parallel" | "intersect" | "lineCircle" | "circleCircle" | "tangents" | "invert" | "centers" | "bisect" | "mediatrix" | "goc" | "triangle" | "transform" | "extreme" | "root";
type Named = NamedPoint;
type Sel = { kind: "point" | "seg" | "circle" | "ink"; index: number };
const EMPTY_BOARD: PlaneSnapshot = {
  points: [], segs: [], circles: [], outlines: [], links: [], measurement: null,
};

const TOOLS: { id: Tool; vi: string; en: string; hintVi: string; hintEn: string }[] = [
  { id: "path", vi: "Hình bất kỳ", en: "Custom shape", hintVi: "Chọn các đỉnh theo thứ tự. Dùng Enter để khép hình, Escape để hủy.", hintEn: "Pick vertices in order. Press Enter to close or Escape to cancel." },
  { id: "pen", vi: "Bút tự do", en: "Freehand pen", hintVi: "Vẽ nét cong trực tiếp. Dùng Chọn để xóa từng nét.", hintEn: "Draw freely. Use Select to delete individual strokes." },
  { id: "point", vi: "Điểm", en: "Point", hintVi: "Chạm vào lưới để đặt các điểm A, B, C…", hintEn: "Tap the grid to place points A, B, C…" },
  { id: "triangle", vi: "Đo tam giác", en: "Measure triangle", hintVi: "Chọn hoặc đặt ba đỉnh. Dùng Kéo để xem số đo thay đổi.", hintEn: "Pick or place three vertices. Drag a vertex to update the measurements." },
  { id: "seg", vi: "Đoạn", en: "Segment", hintVi: "Chọn hai điểm đã đặt để nối thành đoạn thẳng.", hintEn: "Pick two already-placed points to draw a segment." },
  { id: "circle", vi: "Compa", en: "Compass", hintVi: "Chọn tâm điểm rồi chọn một điểm khác trên đường tròn.", hintEn: "Pick the center point, then pick another point on the circumference." },
  { id: "goc", vi: "Đo góc", en: "Measure angle", hintVi: "Chọn ba điểm A, B, C theo thứ tự để đo góc ABC (°).", hintEn: "Pick three points A, B, C in order to measure angle ABC in degrees." },
  { id: "perp", vi: "Vuông góc", en: "Perpendicular", hintVi: "Chọn hai điểm xác định đường, rồi chọn điểm để hạ đường vuông góc.", hintEn: "Pick two points defining a line, then pick the point to drop a perpendicular from." },
  { id: "parallel", vi: "Song song", en: "Parallel", hintVi: "Chọn hai điểm xác định đường, rồi chọn điểm cần dựng đường song song qua đó.", hintEn: "Pick two points defining a line, then pick the point through which to draw the parallel." },
  { id: "mid", vi: "Trung điểm", en: "Midpoint", hintVi: "Chọn hai điểm. Trung điểm sẽ hiện ra và đoạn nối sẽ được cắt đôi.", hintEn: "Pick two points. The midpoint appears and the segment is bisected." },
  { id: "bisect", vi: "Phân giác", en: "Angle bisector", hintVi: "Chọn ba điểm A, B, C. Phân giác sẽ dựng qua B và chia đôi góc ABC.", hintEn: "Pick three points A, B, C. The bisector is drawn through B, dividing angle ABC in two." },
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
    tools: ["perp", "parallel", "mid", "bisect", "mediatrix", "intersect", "lineCircle", "circleCircle"],
  },
  {
    vi: "Biến đổi và khám phá",
    en: "Transform and explore",
    tools: ["mirror", "halfTurn", "tangents", "invert", "centers", "transform", "extreme", "root"],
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

export function ProofBoard() {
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
  const [saved] = useState(readPlaneDraft);
  const initial = saved ?? { ...EMPTY_BOARD, scale: 24, origin: { x: 0, y: 0 }, axes: true, snap: true };
  const pointsRef = useRef<Named[]>(initial.points);
  const [tool, setTool] = useState<Tool>(initial.lock||initial.rule?"move":"point");
  const [strokes,setStrokes] = useState<Stroke[]>(initial.strokes ?? []);
  const [ink,setInk] = useState<Stroke["ink"]>(inks[0]);
  const [path,setPath] = useState<Named[]>([]);
  const [hover,setHover] = useState<Pt|null>(null);
  const pen = useRef<{id:number; stroke:Stroke}|null>(null);
  const [stroke,setStroke] = useState<Stroke|null>(null);
  function cancelPath() {
    setPath([]);
    setHover(null);
    pen.current = null;
    setStroke(null);
    setNote("");
  }
  const [points, setPoints] = useState<Named[]>(initial.points);
  const [segs, setSegs] = useState<SegRef[]>(initial.segs);
  const [outlines, setOutlines] = useState<string[][]>(initial.outlines);
  // Ordered anchors: a is the centre, b fixes the radius.
  const [circles, setCircles] = useState<SegRef[]>(initial.circles);
  const [pending, setPending] = useState<number[]>([]);
  const [measurement, setMeasurement] = useState<PlaneMeasurement | null>(initial.measurement);
  const [selected, setSelected] = useState<Sel | null>(null);
  const [note, setNote] = useState("");
  const [axes, setAxes] = useState(initial.axes);
  const [origin, setOrigin] = useState(initial.origin);
  const [scale, setScale] = useState(initial.scale);
  const [snap, setSnap] = useState(initial.snap);
  const [inputUnit, setInputUnit] = useState<"px" | "grid">("px");
  useBoardTriangle(points, measurement?.kind === "triangle" ? measurement.ids : null, scale);
  const [transformKind, setTransformKind] = useState<"dich" | "xoay" | "tile">("dich");
  const [transformValue, setTransformValue] = useState(1);
  const [coeff, setCoeff] = useState({ a: 1, b: 0, c: 0 });
  const [keyboardX, setKeyboardX] = useState("48");
  const [keyboardY, setKeyboardY] = useState("72");
  const [movingPoint, setMovingPoint] = useState<number | null>(null);
  const [extra,setExtra]=useState<LockedPair[]>(initial.extra??[]);
  const [lock, setLock] = useState<LockedPair | null>(initial.lock??null);
  const [rule,setRule] = useState<Direction|null>(initial.rule??null);
  const [trace,setTrace] = useState("");
  const [trail,setTrail] = useState<Pt[]>([]);
  function track(name:string) {
    const p=pointsRef.current.find(p=>p.name===name);
    setTrace(name);
    setTrail(p?[p]:[]);
  }
  function resetGuides() {
    setExtra([]);
    setLock(null);
    setRule(null);
    setTrace("");
    setTrail([]);
  }
  function applyDirection(value:Direction|null) {
    if(value){
      if(extra.some(e=>[e.a,e.b].includes(value.d))){
        setNote(t(lang,"Bỏ khóa độ dài ở điểm đích trước khi đặt hướng.","Release distance locks on the follower first."));return;
      }
      const next=align(pointsRef.current,links,value);
      if(!next){
        setNote(t(lang,"Không thể đặt hướng này. Kiểm tra các điểm trùng hoặc liên kết.","Cannot set direction. Check coincident points or linked figures."));
        return;
      }
      checkpoint();
      pointsRef.current=next;
      setPoints(next);
      fitBoard(next,circles);
      track(trace);
    }
    if(!value && rule) checkpoint();
    setRule(value);
    setNote("");
  }
  const drag = useRef<number | null>(null);
  const [session,openSession]=useState(false);
  const [analyze, showAnalysis] = useState(false);
  const [links, setLinks] = useState<FigureLink[]>(initial.links);
  const anchors = tool==="move" ? points.filter(p => !isDerived(links, p.name)) : [];
  const [sampleBoard, setSampleBoard] = useState<ExampleBoard | null>(null);
  const pristine = !strokes.length && sampleBoard?.points === points && sampleBoard.links === links &&
    sampleBoard.circles === circles && sampleBoard.segs === segs;
  const [view, setView] = useState({ x: 0, y: 0, zoom: 1 });
  const gridInterval = Math.max(1, Math.ceil(4 / (scale * view.zoom)));
  const structural: PlaneSnapshot = { extra,lock,rule,points, segs, circles, outlines, links, measurement, strokes };
  const hasDrawing = points.length>0 || strokes.length>0;
  const regions = useMemo(()=>regionsOf(points,outlines,scale),[points,outlines,scale]);
  const areaSplit = useAreaSplit(regions, scale);
  const structuralRef = useRef(structural);
  useLayoutEffect(() => { structuralRef.current = structural; });
  const history = useRef<{ past: string[]; future: string[] }>({ past: [], future: [] });
  const [{canUndo,canRedo},setHistoryState] = useState({canUndo:false,canRedo:false});
  function refreshHistory(){
    const {past,future}=history.current;
    setHistoryState({canUndo:past.length>0,canRedo:future.length>0});
  }

  function checkpoint() {
    if (path.length || pen.current) cancelPath();
    const key = snapshotKey(structuralRef.current);
    if (history.current.past.at(-1) === key) return;
    history.current.past.push(key);
    if (history.current.past.length > 100) history.current.past.shift();
    history.current.future = [];
    refreshHistory();
  }

  function restore(snapshot: PlaneSnapshot) {
    cancelPath();
    setStrokes(snapshot.strokes ?? []);
    drag.current = null;
    setMovingPoint(null);
    pointsRef.current = snapshot.points;
    setExtra(snapshot.extra??[]);
    setLock(snapshot.lock??null);
    setRule(snapshot.rule??null);
    track("");
    setPoints(snapshot.points);
    setSegs(snapshot.segs);
    setCircles(snapshot.circles);
    setOutlines(snapshot.outlines);
    setLinks(snapshot.links);
    setMeasurement(snapshot.measurement);
    setSelected(null);
    setPending([]);
    refreshHistory();
  }

  function undo() {
    const previous = history.current.past.pop();
    if (!previous) return;
    history.current.future.push(snapshotKey(structuralRef.current));
    const parsed: unknown = JSON.parse(previous);
    if (validSnapshot(parsed)) restore(parsed);
  }

  function redo() {
    const next = history.current.future.pop();
    if (!next) return;
    history.current.past.push(snapshotKey(structuralRef.current));
    const parsed: unknown = JSON.parse(next);
    if (validSnapshot(parsed)) restore(parsed);
  }

  useEffect(() => {
    writePlaneDraft({ extra,lock,rule,points, segs, circles, outlines, links, measurement, strokes, scale, origin, axes, snap });
  }, [points, segs, circles, outlines, links, measurement, strokes, scale, origin, axes, snap,extra,lock,rule]);

  function snapPoint(p: Pt): Pt {
    return snap ? {
      x: origin.x + Math.round((p.x - origin.x) / scale) * scale,
      y: origin.y + Math.round((p.y - origin.y) / scale) * scale,
    } : p;
  }

  async function exportBoard(format: "SVG" | "PNG") {
    try {
      const box = canvas.current?.getBoundingClientRect();
      const width = box?.width || 320;
      const height = box?.height || 420;
      const svg = planeBoardSvg(structuralRef.current, {
        view, gridInterval, scale, origin, axes, width, height,
      });
      let blob: Blob;
      if (format === "SVG") {
        blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      } else {
        const image = new Image();
        const source = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
        await new Promise<void>((resolve, reject) => {
          image.onload = () => resolve();
          image.onerror = () => reject(new Error("image"));
          image.src = source;
        });
        const out = document.createElement("canvas");
        out.width = Math.round(width * 2);
        out.height = Math.round(height * 2);
        const ctx = out.getContext("2d");
        if (!ctx) throw new Error("context");
        ctx.drawImage(image, 0, 0, out.width, out.height);
        blob = await new Promise<Blob>((resolve, reject) => {
          out.toBlob(result => result ? resolve(result) : reject(new Error("blob")), "image/png");
        });
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `ban-toan-hinh.${format.toLowerCase()}`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNote(t(lang, `Đã xuất ${format}.`, `Exported ${format}.`));
    } catch {
      setNote(t(lang, "Xuất hình thất bại.", "Export failed."));
    }
  }

  const toBoard = (x: number, y: number) => ({
    x: (x - view.x) / view.zoom,
    y: (y - view.y) / view.zoom,
  });
  function fitBoard(list: Named[], refs: SegRef[], marks=strokes) {
    if (!list.length && !marks.length) return;
    const width = canvas.current?.getBoundingClientRect().width || 320;
    let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
    function include(p: Pt, r = 0) {
      left = Math.min(left, p.x - r);
      right = Math.max(right, p.x + r);
      top = Math.min(top, p.y - r);
      bottom = Math.max(bottom, p.y + r);
    }
    for (const p of list) include(p);
    for (const s of marks) for (const p of s.path) include(p);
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
    for (const {vertices,metrics} of regions) {
      if (metrics.issue) continue;
      ctx.beginPath();
      vertices.forEach((p,i)=>{
        const q=project(p);
        if (!i) ctx.moveTo(q.x,q.y);
        else ctx.lineTo(q.x,q.y);
      });
      ctx.closePath();
      ctx.globalAlpha=.13;
      ctx.fill();
      ctx.globalAlpha=1;
    }
    ctx.save();
    ctx.lineCap="round";
    ctx.lineJoin="round";
    strokes.forEach((s,i)=>{
      ctx.beginPath();
      s.path.forEach((p,k)=>{
        const q=project(p);
        if (!k) ctx.moveTo(q.x,q.y);
        else ctx.lineTo(q.x,q.y);
      });
      ctx.lineWidth=selected?.kind==="ink" && selected.index===i ? 6 : 3;
      ctx.strokeStyle=s.ink;
      ctx.stroke();
    });
    ctx.restore();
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
      if ((!areaSplit.split && span > 45) || on) ctx.fillText(len, (a.x + b.x) / 2 + (-dy / span) * 14, (a.y + b.y) / 2 + (dx / span) * 14);
    });
    if (tool === "move" && rule) drawDirection(ctx,pixels,rule);
    if (tool === "move" && trail.length) {
      ctx.save();
      ctx.fillStyle="#c45a24";
      trail.forEach((p,i)=>{
        const q=project(p);
        ctx.globalAlpha=.28+.72*(i+1)/trail.length;
        ctx.beginPath();
        ctx.arc(q.x,q.y,2.4,0,Math.PI*2);
        ctx.fill();
      });
      ctx.restore();
    }
    if(tool==="move"&&extra.length){
      ctx.save();
      ctx.lineWidth=3;ctx.strokeStyle="#15877b";ctx.setLineDash([6,4]);
      for(const e of extra){
        const a=pixels.find(p=>p.name===e.a),b=pixels.find(p=>p.name===e.b);
        if(a&&b){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}
      }
      ctx.restore();
    }
    if (lock && tool === "move") {
      const a = pixels.find(p => p.name === lock.a);
      const b = pixels.find(p => p.name === lock.b);
      if (a && b) {
        ctx.save();
        ctx.strokeStyle = teal;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.lineWidth = 1.5;
        ctx.globalAlpha = 0.65;
        ctx.setLineDash([5, 5]);
        for (const center of [a, b]) {
          ctx.beginPath();
          ctx.arc(center.x, center.y, lock.radius * view.zoom, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }
    }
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
  }, [points, segs, circles, pending, selected, axes, origin, scale, measurement, view, gridInterval, strokes, regions, areaSplit.split, extra, lock, tool, rule, trail]);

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

  function operation(shape: Operation, indices: number[]) {
    const inputs = indices.map(id => pointsRef.current[id]!);
    const drawing = derive(shape, inputs);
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
    setLinks(old=>[...old,{shape,sides:0,anchors:inputs.map(p=>p.name),outputs}]);
    return ids;
  }

  function loadExample(next: ExampleBoard | null) {
    if (!next && !pristine) return;
    checkpoint();
    const board = next ?? { points: [], segs: [], circles: [], links: [] };
    cancelPath();
    setSampleBoard(!hasDrawing ? next : null);
    pointsRef.current = board.points;
    setOutlines([]);
    setStrokes([]);
    resetGuides();
    setPoints(board.points);
    setLinks(board.links);
    setSegs(board.segs);
    setCircles(board.circles);
    if (next) fitBoard(next.points, next.circles, []);
    else setView({ x: 0, y: 0, zoom: 1 });
    setNote("");
    setTool(next ? "move" : "point");
    setPending([]);
    setMeasurement(null);
    drag.current = null;
    setMovingPoint(null);
    setSelected(null);
  }

  function orbitExample() {
    const demo:ExampleBoard={
      points:[{name:"A",x:144,y:144},{name:"B",x:144,y:48},{name:"C",x:336,y:144},{name:"M",x:240,y:96}],
      segs:[{a:0,b:1},{a:1,b:2},{a:0,b:2}],circles:[{a:0,b:1}],
      links:[{shape:"mid",sides:0,anchors:["B","C"],outputs:{M:"M"}}],
    };
    loadExample(demo);
    setLock({a:"A",b:"B",radius:96});
    setTrace("M");
    setTrail([demo.points[3]!]);
  }

  function turnLocked(degrees:number){
    if(!lock)return;
    const a=points.find(p=>p.name===lock.a);
    const i=points.findIndex(p=>p.name===lock.b);
    const b=points[i];
    if(!a||!b)return;
    const angle=Math.atan2(b.y-a.y,b.x-a.x)-degrees*Math.PI/180;
    movePoint(i,a.x+lock.radius*Math.cos(angle),a.y+lock.radius*Math.sin(angle));
  }

  function join(names:string[], withMids:boolean) {
    checkpoint();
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
    checkpoint();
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
    const index=hitStroke(strokes,{x,y},10/view.zoom);
    return nearest ?? (index<0 ? null : {kind:"ink",index});
  }

  function removeSelected() {
    checkpoint();
    setMeasurement(null);
    if (!selected) return;
    if (selected.kind === "point") {
      const name = points[selected.index]!.name;
      if(lock){
        const left=[lock,...extra].filter(e=>e.a!==name&&e.b!==name);
        setLock(left[0]??null);setExtra(left.slice(1));
      }
      if(rule && [rule.a,rule.b,rule.c,rule.d].includes(name))setRule(null);
      if(trace===name)track("");
      setLinks(old => removeLinks(old, name));
      const nextPoints = points.filter((_, index) => index !== selected.index);
      pointsRef.current = nextPoints;
      setPoints(nextPoints);
      setOutlines(old=>old.filter(names=>!names.includes(points[selected.index]!.name)));
      setSegs(withoutPoint(segs, selected.index));
      setCircles(withoutPoint(circles, selected.index));
    } else if (selected.kind === "ink") {
      setStrokes(strokes.filter((_,i)=>i!==selected.index));
    } else if (selected.kind === "circle") {
      setCircles(withoutSeg(circles, selected.index));
    } else {
      const edge=segs[selected.index]!;
      setOutlines(old=>old.filter(names=>!hasSide(names,points[edge.a]!.name,points[edge.b]!.name)));
      setSegs(withoutSeg(segs, selected.index));
    }
    setSelected(null);
    setMovingPoint(null);
    setPending([]);
  }

  function finishPath(closed:boolean) {
    const next = buildPath(points,segs,outlines,path,closed);
    if (!next) {
      const issue = polygon(path,scale).issue;
      setNote(issue==="crossing"
        ? t(lang,"Các cạnh cắt nhau. Lùi đỉnh để sửa hoặc giữ nét hở.","Edges cross. Go back a vertex or keep the path open.")
        : issue==="flat" ? t(lang,"Ba đỉnh liên tiếp thẳng hàng. Hãy đổi đỉnh hoặc giữ nét hở.","Three consecutive vertices are collinear. Change a vertex or keep the path open.")
        : t(lang,"Cần các đỉnh khác nhau và ít nhất ba đỉnh để khép hình.","Use distinct vertices and at least three to close."));
      return;
    }
    checkpoint();
    pointsRef.current=next.points;
    setPoints(next.points);
    setSegs(next.segs);
    setOutlines(next.outlines);
    if (closed && next.outlines !== outlines) areaSplit.choose();
    setSelected(null);
    setNote(closed ? "" : t(lang,"Đã nối đường gấp khúc.","Open path added."));
  }

  function insertStandardShape(unitPoints:Pt[],absolute=false) {
    if (!unitPoints.length) return;
    const box = canvas.current?.getBoundingClientRect();
    const width = box?.width || 720, height = box?.height || 420;
    const visibleCentre = toBoard(width / 2, height / 2);
    const centre = snap ? snapPoint(visibleCentre) : visibleCentre;
    const current = structuralRef.current;
    const used = new Set(current.points.map(p => p.name));
    const start = current.points.length;
    const created = unitPoints.map(p => {
      const name = freshName(used);
      used.add(name);
      return absolute ? {name,x:p.x,y:p.y} : { name, x: centre.x + p.x * scale, y: centre.y + p.y * scale };
    });
    const edges = created.map((_, i) => {
      const a = start + i, b = start + (i + 1) % created.length;
      return { a: Math.min(a, b), b: Math.max(a, b) };
    });
    const next: PlaneSnapshot = {
      ...current,
      points: [...current.points, ...created],
      segs: [...current.segs, ...edges],
      outlines: [created.map(p => p.name), ...current.outlines],
    };
    checkpoint();
    restore(next);
    areaSplit.choose();
    chooseTool("move");
    fitBoard(next.points, next.circles);
  }

  function addVertex(p:Pt) {
    const vertex=vertexAt(points,path,p,14/view.zoom);
    if (path.length>=3 && path[0]!.name===vertex.name) {
      finishPath(true);
      return;
    }
    if (path.some(q=>q.name===vertex.name)) {
      setNote(t(lang,"Đỉnh này đã có trong nét vẽ. Chọn một vị trí khác.","Vertex already used. Pick another location."));
      return;
    }
    setHover(null);
    setNote("");
    setPath([...path,vertex]);
  }

  function backVertex() {
    setPath(path.slice(0,-1));
    setHover(null);
    setNote("");
  }

  function pointerPoint(event:ReactPointerEvent<HTMLCanvasElement>) {
    const box=event.currentTarget.getBoundingClientRect();
    return toBoard(event.clientX-box.left,event.clientY-box.top);
  }
  function extendPen(event:ReactPointerEvent<HTMLCanvasElement>,finish=false) {
    const active=pen.current;
    if (!active || active.id!==event.pointerId) return;
    const p=pointerPoint(event);
    const last=active.stroke.path.at(-1)!;
    const delta=Math.hypot(p.x-last.x,p.y-last.y)*view.zoom;
    if (delta>(finish?0:1.5)) {
      active.stroke={...active.stroke,path:[...active.stroke.path,p]};
      setStroke(active.stroke);
    }
    if (finish) {
      pen.current=null;
      setStroke(null);
      if (active.stroke.path.length>1) {
        checkpoint();
        setStrokes(old=>[...old,active.stroke]);
      }
    }
  }
  function onPointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (event.button>0 || pen.current) return;
    const p=pointerPoint(event);
    if (tool==="pen") {
      event.currentTarget.setPointerCapture?.(event.pointerId);
      const mark={ink,path:[p]};
      pen.current={id:event.pointerId,stroke:mark};
      setStroke(mark);
      return;
    }
    const existing=tool==="path" ? vertexAt(points,path,p,14/view.zoom) : null;
    const {x,y}=tool==="chon" || (tool==="move" && (lock || rule)) || (existing && (points.includes(existing) || path.includes(existing)))
      ? p : snapPoint(p);
    setMovingPoint(null);
    actAt(x, y);
  }

  function actAt(x: number, y: number) {
    if (tool === "path") { addVertex({x,y}); return; }
    if (tool === "pen") { setNote(t(lang,"Dùng Hình bất kỳ để nhập từng đỉnh.","Choose Custom shape to enter vertices.")); return; }
    if (tool === "root" || tool === "extreme") return;
    if (tool !== "chon") checkpoint();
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
      : ["mirror","perp","parallel","bisect","goc","triangle","tangents","invert","centers"].includes(tool) ? 3 : 2;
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
    if (tool==="pen") { extendPen(event); return; }
    if (tool==="path" && path.length && event.pointerType!=="touch") {
      setHover(snapPoint(pointerPoint(event)));
      return;
    }
    if (drag.current === null || tool !== "move") return;
    const node = canvas.current;
    if (!node) return;
    const box = node.getBoundingClientRect();
    const raw = toBoard(event.clientX - box.left, event.clientY - box.top);
    const name = pointsRef.current[drag.current]?.name;
    const {x, y} = (lock && (name === lock.a || name === lock.b)) || rule?.d === name ? raw : snapPoint(raw);
    movePoint(drag.current, x, y, false);
  }

  function movePoint(index: number, x: number, y: number, record = true) {
    const name = pointsRef.current[index]?.name;
    if (!name) return;
    if (isDerived(links, name)) {
      setNote(t(lang, "Đây là điểm phụ thuộc. Hãy kéo đỉnh gốc hoặc tách liên kết.", "This point follows an anchor. Move the anchor or unlink the figures."));
      return;
    }
    let target = { x, y };
    if (lock && (name === lock.a || name === lock.b)) {
      const center = pointsRef.current.find(p => p.name === (name === lock.a ? lock.b : lock.a));
      if (!center) return;
      const projected = projectRadius(center, target, lock.radius);
      if (!projected) {
        setNote(t(lang, "Hai đầu mút không thể trùng nhau khi khóa độ dài.", "Locked endpoints cannot coincide."));
        return;
      }
      target = projected;
    }
    if (rule && rule.d===name && rule.length!==null) {
      setNote(t(lang,"Điểm này đã khóa cả hướng và độ dài. Hãy kéo điểm mốc.","Direction and length are locked. Drag the reference point."));
      return;
    }
    if (rule && name===rule.d) {
      const pivot=pointsRef.current.find(p=>p.name===rule.c);
      const end=pointsRef.current[index];
      if (pivot && end && (target.x-pivot.x)*(end.x-pivot.x)+(target.y-pivot.y)*(end.y-pivot.y)<=0) {
        setNote(t(lang,"Kéo về phía trước trên tia hoặc thả hướng để đổi phía.","Drag forward along the ray or release the direction to switch sides."));
        return;
      }
    }
    const solved=lock&&extra.length?solveBars(pointsRef.current,[lock,...extra],name,target):pointsRef.current;
    if(!solved){
      setNote(t(lang,"Chưa tìm được vị trí giữ mọi độ dài. Thử kéo một bước nhỏ hơn.","No stable position found. Try a smaller move."));return;
    }
    const adjusted=solved!==pointsRef.current?solved.find(p=>p.name===name)!:target;
    const next = rule ? align(solved,links,rule,{name,target:adjusted}) : moveLinked(solved, links, name, adjusted);
    if (!next) {
      setNote(t(lang, "Vị trí này làm hình liên kết suy biến. Đã giữ hình trước đó.", "That move would collapse a linked figure. The previous position was kept."));
      return;
    }
    if (record) checkpoint();
    const sample=next.find(p=>p.name===trace);
    if(sample) setTrail(old=>{
      const last=old.at(-1);
      return last && Math.hypot(last.x-sample.x,last.y-sample.y)*view.zoom<1 ? old : [...old.slice(-599),sample];
    });
    pointsRef.current = next;
    setPoints(next);
    setNote("");
  }

  const currentTool = TOOLS.find((item) => item.id === tool);
  const hint = tool === "circle" && pending.length ? t(lang, "Chọn một điểm khác mà đường tròn đi qua.", "Pick a different point on the circumference.")
    : tool === "mirror" && pending.length === 2 ? t(lang, "Chọn điểm ngoài trục. Điểm trên trục có ảnh là chính nó.", "Pick a point off the axis. Points on the axis are fixed.")
    : tool === "halfTurn" && pending.length === 1 ? t(lang, "Chọn điểm khác tâm.", "Pick a point other than the center.")
    : tool === "parallel" && pending.length === 2 ? t(lang, "Chọn điểm cần dựng đường song song qua đó.", "Pick the point to draw the parallel through.")
    : tool === "invert" && pending.length === 2 ? t(lang, "Chọn điểm khác tâm. Điểm trên đường tròn sẽ giữ nguyên.", "Pick any point except the center. Points on the circle stay fixed.")
    : tool === "tangents" && pending.length === 2 ? t(lang, "Chọn điểm nằm ngoài đường tròn.", "Pick a point outside the circle.")
    : tool === "intersect" && pending.length === 2 ? t(lang, "Chọn hai điểm của đường thẳng thứ hai.", "Pick two points of the second line.")
    : tool === "lineCircle" && pending.length === 2 ? t(lang, "Chọn tâm đường tròn, rồi một điểm trên đường tròn.", "Pick the centre, then a point on the circle.")
    : tool === "circleCircle" && pending.length === 2 ? t(lang, "Chọn tâm và điểm trên đường tròn thứ hai.", "Pick centre and rim point of the second circle.")
    : currentTool ? t(lang, currentTool.hintVi, currentTool.hintEn) : "";
  const circle = selected?.kind === "circle" ? circles[selected.index] : undefined;
  function chooseTool(next: Tool) {
    if (path.length || pen.current) cancelPath();
    if (next==="path" || next==="pen") setSelected(null);
    setTool(next);
    setMovingPoint(null);
    drag.current = null;
    setPending([]);
    setNote("");
    if (next !== "move") setMeasurement(null);
    if (next === "triangle" || next === "goc") setSelected(null);
  }

  function loadAreaSample() {
    if (hasDrawing || path.length || pen.current) return;
    const vertices = [[2,2],[10,2],[10,5],[5,5],[5,9],[2,9]].map(([x,y],i)=>({
      x:origin.x+x!*scale, y:origin.y+y!*scale, name:"ABCDEF"[i]!,
    }));
    const sample = buildPath([],[],[],vertices,true)!;
    checkpoint();
    restore({...EMPTY_BOARD,...sample});
    areaSplit.choose();
    chooseTool("move");
    fitBoard(sample.points,[]);
  }
  return (
    <div className={session?"workshop planeWorkshop inSession":"workshop planeWorkshop"}>
      {compact && <div className="boardPicker">
        <select aria-label={t(lang, "Dụng cụ vẽ", "Drawing tool")} value={tool}
          onChange={e => chooseTool(e.target.value as Tool)}>
          <option value="path">{t(lang,"Hình bất kỳ","Custom shape")}</option>
          <option value="pen">{t(lang,"Bút tự do","Freehand pen")}</option>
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
      <div className="iqBar">
        <button aria-pressed={session} onClick={()=>openSession(!session)}>{session?t(lang,"Trở về bảng thường","Return to board"):t(lang,"Không gian dựng hình và chứng minh","Construction and proof space")}</button>
        {session&&<>
          <select aria-label={t(lang,"Dụng cụ thực hành","Practice tool")} value={tool} onChange={e=>chooseTool(e.target.value as Tool)}>
            <option value="path">{t(lang,"Hình bất kỳ","Custom shape")}</option>
            <option value="pen">{t(lang,"Bút tự do","Freehand pen")}</option>
            {TOOLS.map(item=><option key={item.id} value={item.id}>{t(lang,item.vi,item.en)}</option>)}
          </select>
          <small>{hint}</small>
        </>}
      </div>
      <ClassLab en={lang==="en"} board={{...structural,scale,origin,axes,snap}} apply={next=>{
        checkpoint(); restore(next); setScale(next.scale); setOrigin(next.origin); setSnap(next.snap); setAxes(next.axes);
        chooseTool("move"); fitBoard(next.points,next.circles,next.strokes??[]);
      }}/>
      <div className="pathBar">
      <h2 id="plane-board-title">{t(lang, "Bảng dựng hình", "Drawing board")}</h2>

        <button type="button" aria-pressed={tool==="path"} onClick={()=>chooseTool(tool==="path"?"point":"path")}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M4 18 7 5 20 8 13 14 19 20Z"/><circle cx="7" cy="5" r="2"/><circle cx="13" cy="14" r="2"/>
          </svg>{t(lang,"Hình bất kỳ","Custom shape")}
        </button>
        <button type="button" aria-pressed={tool==="pen"} onClick={()=>chooseTool(tool==="pen"?"point":"pen")}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="m10 14 1-4 8-8 3 3-8 8zM8 8C-4 13 7 23 10 17S19 17 21 21"/>
          </svg>{t(lang,"Bút tự do","Freehand pen")}
        </button>
        <button type="button" className="splitToggle" aria-pressed={areaSplit.open} onClick={areaSplit.toggle}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 19 6 4 21 8 18 20Z"/><path d="M3 19 21 8" strokeDasharray="3 2"/>
          </svg>{t(lang,"Chia tam giác","Split into triangles")}
        </button>
      </div>
      {tool==="path" && <PathActions path={path} scale={scale} finish={finishPath} back={backVertex} cancel={cancelPath}/>}
      {tool==="path"&&<p className="geHelp">{t(lang,
        "Chạm ít nhất ba điểm theo thứ tự rồi chạm lại điểm đầu. Bên dưới bảng, chọn một cạnh để so sánh hoặc mở phần chứng minh. Bạn cũng có thể nhập kích thước ở mục Dựng nhanh.",
        "Place at least three points in order and tap the first again. Below the board, compare edges or open the proof. You can also enter dimensions in the shape builder.")}</p>}
      {tool==="path" && <VertexPicker points={points} path={path} pick={p=>{
        setHover(null);
        setNote("");
        setPath([...path,p]);
      }}/>}
      {tool==="pen" && <PenActions ink={ink} select={setInk}/>}
      {tool === "move" && anchors.length >= 2 &&
        (!rule || !!lock) && <LengthLock points={anchors} lock={lock} change={value => { checkpoint(); setLock(value??extra[0]??null);setExtra(extra.slice(1));setNote(""); }} vi={lang === "vi"} scale={scale}/>}
      {tool==="move"&&lock&&anchors.length>2&&<details className="geoExplore">
        <summary>{t(lang,"Khóa thêm cạnh","Lock more segments")} · {1+extra.length}</summary>
        <p>{t(lang,"Khi kéo một đỉnh, đầu kia của thanh khóa đầu tiên nối với đỉnh đó đứng yên. Các điểm còn lại tự điều chỉnh.","Drag a joint to pivot around its first locked neighbour. Other joints adjust.")}</p>
        {extra.map((e,i)=><button key={i} type="button" onClick={()=>{checkpoint();setExtra(extra.filter(v=>v!==e))}}>
          {t(lang,"Mở khóa ","Release ")}{e.a}–{e.b}</button>)}
        {extra.length<32&&<LengthLock additional points={anchors.filter(p=>p.name!==rule?.d).sort((a,b)=>Number(a.name===lock.a)-Number(b.name===lock.a))} lock={null} vi={lang==="vi"} scale={scale} change={e=>{
          if(!e)return;
          if([lock,...extra].some(q=>[q.a,q.b].includes(e.a)&&[q.a,q.b].includes(e.b))){
            setNote(t(lang,"Cạnh này đã khóa.","Already locked."));return;
          }
          checkpoint();setExtra([...extra,e]);setNote("");
        }}/>}
      </details>}
      {!hasDrawing&&!path.length&&!stroke&&<div className="geoExplore">
        <strong>{t(lang,"Bí ẩn của trung điểm","The midpoint mystery")}</strong>
        <span>{t(lang,"Nếu B quay quanh A còn C đứng yên, trung điểm M của BC vẽ nên hình gì?","B orbits A while C stays put. What shape does the midpoint M of BC trace?")}</span>
        <button type="button" className="geAction" onClick={orbitExample}>{t(lang,"Thử quỹ đạo trung điểm","Try midpoint orbit")}</button>
      </div>}
      {tool!=="move"&&(lock||rule)&&<button type="button" className="geAction" onClick={()=>chooseTool("move")}>
        {t(lang,"Xem khóa đang giữ","View active constraints")} {lock&&lock.a+lock.b} {rule&&rule.degrees+"°"}
      </button>}
      {tool==="move"&&lock&&<div className="geRow">
        {[-15,15].map(angle=><button type="button" key={angle} onClick={()=>turnLocked(angle)}>
          {t(lang,"Quay ","Rotate ")}{lock.b} {angle>0?"+":""}{angle}°</button>)}
        {!rule&&trace==="M"&&lock.a==="A"&&lock.b==="B"&&links.some(l=>l.shape==="mid"&&l.outputs.M==="M"&&l.anchors.join("")==="BC")&&
          <details><summary>{t(lang,"Vì sao lại là đường tròn?","Why a circle?")}</summary>
            {t(lang,"Giữ A và C cố định. Gọi I là trung điểm AC. Vì M là trung điểm BC nên vectơ IM bằng một nửa vectơ AB. Khi B quay trọn vòng quanh A, M quay trọn vòng quanh I với bán kính AB/2.",
              "Keep A and C fixed. Let I bisect AC. Since M bisects BC, vector IM is half of vector AB. A full turn of B about A traces a circle of radius AB/2 about I.")}</details>}
      </div>}
      {tool==="move" && points.length>0 &&
        <ExploreDrag points={points} free={anchors} vi={lang==="vi"} scale={scale}
          lock={lock} rule={rule} apply={applyDirection} trace={trace} track={track} count={trail.length}/>}
      <div className="iqGrid"><div className="pathSurface">
      <canvas
        ref={canvas}
        tabIndex={tool==="path" || tool==="pen" ? 0 : undefined}
        onKeyDown={e=>{
          if (e.key==="Escape") cancelPath();
          if (tool==="path" && path.length) {
            if (e.key==="Backspace") {e.preventDefault();backVertex();}
            if (e.key==="Enter") {e.preventDefault();finishPath(true);}
          }
        }}
        className="plane-canvas"
        aria-label={t(lang, "Bảng dựng hình. Có thể nhập tọa độ bằng bàn phím ở bên dưới.", "Drawing board. Keyboard coordinates are available below.")}
        onPointerDown={e=>{
          if (tool==="path" || tool==="pen") e.currentTarget.focus({preventScroll:true});
          onPointerDown(e);
        }}
        onPointerMove={onPointerMove}
        onPointerUp={e => { extendPen(e,true); drag.current = null; }}
        onPointerCancel={e => { if (pen.current?.id===e.pointerId) cancelPath(); drag.current = null; }}
        onLostPointerCapture={e=>{ if (pen.current?.id===e.pointerId) cancelPath(); }}
        onPointerLeave={() => { setHover(null); drag.current = null; }}
      />
      {areaSplit.split && <SplitLayer split={areaSplit.split} index={areaSplit.index} view={view}/>}
      {(path.length>0 || stroke) && <FreePathLayer path={path} hover={hover} view={view} stroke={stroke}/>}
      </div>
      {session&&<Suspense fallback={<p>…</p>}><Inquiry board={{points,links,circles,segs}} empty={!hasDrawing&&!path.length&&!stroke} load={loadExample} scale={scale} drag={()=>chooseTool("move")}/></Suspense>}
      </div>
      {tool==="path" && <ShapeBuilder onInsert={insertStandardShape}/>}
      <CustomProperties insert={path.length||stroke?undefined:image=>insertStandardShape(image,true)} key={JSON.stringify(outlines[0])} regions={regions} path={path} scale={scale}/>
      {!!circles.length && <CircleProperties key={circles.length} points={points} circles={circles} scale={scale}/>}
      {areaSplit.open && <SplitPanel state={areaSplit} regions={regions} points={points} segs={segs}
        sample={!hasDrawing && !path.length && !stroke ? loadAreaSample : undefined}
        busy={!!path.length || !!stroke}
        save={edges=>{
          checkpoint();
          setSegs([...segs,...edges]);
          setSelected(null);
          setPending([]);
          setNote("");
        }}/>}
      {tool==="path" && note && <p role="status" className="note">{note}</p>}
      {regions.length>0 && <div className="pathMetrics" aria-live="polite">
        {regions.map(({vertices,metrics,names},i)=><p key={i}>
          <strong>{names.join(" · ")}</strong>{" · "}
          {metrics.issue ? t(lang,"Kiểm tra đỉnh trùng, thẳng hàng hoặc cạnh tự cắt.","Check for coincident vertices, collinearity or crossing edges.") : <>
            {vertices.length>3 && (metrics.convex ? t(lang,"Lồi · ","Convex · ") : t(lang,"Lõm · ","Concave · "))}
            {t(lang,"Chu vi","Perimeter")} ≈ {metrics.perimeter.toFixed(2)} {t(lang,"ô","units")}
            {" · "}{t(lang,"Diện tích","Area")} ≈ {metrics.area.toFixed(2)} {t(lang,"ô vuông","square units")}
          </>}
        </p>)}
      </div>}
      <div className="read-switch figureTools" role="toolbar" aria-label={t(lang, "Thao tác bảng dựng hình", "Drawing board actions")}>
        <button type="button" disabled={!canUndo || !!path.length} onClick={undo}>{t(lang, "Hoàn tác", "Undo")}</button>
        <button type="button" disabled={!canRedo || !!path.length} onClick={redo}>{t(lang, "Làm lại", "Redo")}</button>
        <button type="button" disabled={!hasDrawing} onClick={() => {
          checkpoint();
          pointsRef.current = [];
          resetGuides();
          setPoints([]);
          setSegs([]);
          setCircles([]);
          setOutlines([]);
          setStrokes([]);
          setLinks([]);
          setMeasurement(null);
          setSelected(null);
          setPending([]);
          setSampleBoard(null);
          setView({ x: 0, y: 0, zoom: 1 });
          setTool("point");
          setMovingPoint(null);
          drag.current = null;
          setNote("");
        }}>{t(lang, "Xóa bảng", "Clear board")}</button>
        <button type="button" disabled={!hasDrawing} onClick={() => exportBoard("SVG")}>{t(lang, "Xuất SVG", "Export SVG")}</button>
        <button type="button" disabled={!hasDrawing} onClick={() => exportBoard("PNG")}>{t(lang, "Xuất PNG", "Export PNG")}</button>
      </div>
      {hasDrawing && <div className="read-switch figureTools">
        <button type="button" onClick={() => fitBoard(points, circles)}>{t(lang, "Vừa bảng", "Fit board")}</button>
        <button type="button" onClick={() => setView({x: 0, y: 0, zoom: 1})}>100%</button>
        {!!links.length && <>
          <span>{t(lang, "Đỉnh gốc có thể kéo", "Draggable anchors")} · {[...new Set(links.flatMap(link => link.anchors))].filter(name => !isDerived(links, name)).join(", ")}</span>
          <button type="button" onClick={() => { checkpoint(); setLinks([]); setNote(""); }}>{t(lang, "Tách mọi liên kết", "Unlink all figures")}</button>
        </>}
      </div>}
      {view.zoom < 1 && <small>{t(lang, "Tỉ lệ hiển thị", "View scale")} {+(100 * view.zoom).toFixed(2)}% · {t(lang, "Khoảng cách hai vạch lưới", "Grid line spacing")} {gridInterval} {t(lang, "ô", "units")}</small>}
      {measurement && <Measurement kind={measurement.kind} a={points[measurement.ids[0]]!} b={points[measurement.ids[1]]!} c={points[measurement.ids[2]]!} scale={scale} />}
      <TriangleLesson />
      <BoardStudy links={links} points={points} segments={segs} circles={circles} scale={scale} origin={origin}
        outlines={measurement?.kind==="triangle" ? [measurement.ids.map(i=>points[i]!.name),...outlines] : outlines}
        angle={measurement?.kind==="goc" ? angleAt(points[measurement.ids[0]]!,points[measurement.ids[1]]!,points[measurement.ids[2]]!) : undefined}/>
      {circle && <p role="status">{t(lang, "Tâm", "Centre")} {points[circle.a]!.name} · {t(lang, "qua", "through")} {points[circle.b]!.name} · r ≈ {(Math.hypot(points[circle.b]!.x - points[circle.a]!.x, points[circle.b]!.y - points[circle.a]!.y) / scale).toFixed(2)} {t(lang, "ô lưới", "grid units")}</p>}
      {tool!=="path" && note && <p role="status" className="note">{note}</p>}
      </section>
      <details>
        <summary>{t(lang, "Dựng hình bằng bàn phím", "Construct with the keyboard")}</summary>
        <p>{t(lang, "Nhập tọa độ từ góc trên bên trái, theo pixel hoặc theo ô lưới. Dùng công cụ Kéo để chọn điểm rồi nhập vị trí mới.", "Enter coordinates from the top left, in pixels or grid units. With Drag, select a point first, then enter its destination.")}</p>
        <div className="read-switch" role="group" aria-label={t(lang, "Đơn vị nhập tọa độ", "Coordinate input unit")}>
          <button type="button" aria-pressed={inputUnit === "px"} onClick={() => setInputUnit("px")}>{t(lang, "Pixel", "Pixels")}</button>
          <button type="button" aria-pressed={inputUnit === "grid"} onClick={() => setInputUnit("grid")}>{t(lang, "Ô lưới", "Grid units")}</button>
        </div>
        <form onSubmit={event => {
          event.preventDefault();
          const x = Number(keyboardX), y = Number(keyboardY);
          if (!keyboardX || !keyboardY || !Number.isFinite(x) || !Number.isFinite(y)) return;
          const bx = inputUnit === "grid" ? origin.x + x * scale : x;
          const by = inputUnit === "grid" ? origin.y + y * scale : y;
          if (tool !== "move") {
            actAt(bx, by);
          } else if (movingPoint === null) {
            const index = nearIndex(points, bx, by, 18);
            setMovingPoint(index < 0 ? null : index);
            setNote(index < 0 ? t(lang, "Không có điểm tại đây.", "No point here.") : points[index]!.name);
          } else {
            movePoint(movingPoint, bx, by);
            setMovingPoint(null);
          }
        }}>
          <label>{inputUnit === "px" ? "x (px)" : t(lang, "x (ô)", "x (units)")} <input type="number" required step="any" value={keyboardX} onChange={e => setKeyboardX(e.target.value)} /></label>
          <label>{inputUnit === "px" ? "y (px)" : t(lang, "y (ô)", "y (units)")} <input type="number" required step="any" value={keyboardY} onChange={e => setKeyboardY(e.target.value)} /></label>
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
        <button type="button" aria-pressed={snap} onClick={() => setSnap(value => !value)}>
          {snap ? t(lang, "Tắt hút lưới", "Disable grid snap") : t(lang, "Bật hút lưới", "Enable grid snap")}
        </button>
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
