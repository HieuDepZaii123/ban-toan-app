import { inks, regionsOf, type Stroke } from "./freePath.ts";
import type { FigureLink } from "./linkedFigures.ts";
import type { LockedPair } from "./lockedDistance.ts";
import type { Direction } from "./direction.ts";
import type { Pt } from "./plane.ts";
import type { SegRef } from "./select.ts";

export const PLANE_DRAFT_KEY = "bt.workshop.plane.v1";

export type NamedPoint = Pt & { name: string };
export type PlaneMeasurement = { kind: "triangle" | "goc"; ids: [number, number, number] };
export type PlaneSnapshot = {
  extra?: LockedPair[];
  lock?: LockedPair | null;
  rule?: Direction | null;
  points: NamedPoint[];
  segs: SegRef[];
  circles: SegRef[];
  outlines: string[][];
  strokes?: Stroke[];
  links: FigureLink[];
  measurement: PlaneMeasurement | null;
};
export type PlaneDraft = PlaneSnapshot & {
  scale: number;
  origin: Pt;
  axes: boolean;
  snap: boolean;
};

const record = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const finite = (value: unknown): value is number => typeof value === "number" && Number.isFinite(value);

const point = (value: unknown): value is Pt =>
  record(value) && finite(value.x) && finite(value.y);

const namedPoint = (value: unknown): value is NamedPoint =>
  record(value) && finite(value.x) && finite(value.y) &&
  typeof value.name === "string" && value.name.length > 0;

const ref = (value: unknown, count: number): value is SegRef =>
  record(value) && Number.isInteger(value.a) && Number.isInteger(value.b) &&
  (value.a as number) >= 0 && (value.a as number) < count &&
  (value.b as number) >= 0 && (value.b as number) < count;

export function validSnapshot(value: unknown): value is PlaneSnapshot {
  if (!record(value) || !Array.isArray(value.points) || !Array.isArray(value.segs) ||
      !Array.isArray(value.circles) || !Array.isArray(value.outlines) ||
      !Array.isArray(value.links)) return false;
  if (value.strokes !== undefined && (!Array.isArray(value.strokes) ||
      !value.strokes.every(s=>record(s) && inks.some(ink=>ink===s.ink) &&
        Array.isArray(s.path) && s.path.length>=2 && s.path.every(point)))) return false;
  const count = value.points.length;
  if (!value.points.every(namedPoint)) return false;
  if (!value.segs.every(item => ref(item, count)) || !value.circles.every(item => ref(item, count))) return false;
  if (!value.outlines.every(item => Array.isArray(item) && item.every(name => typeof name === "string"))) return false;
  if (!value.links.every(item => record(item) && typeof item.shape === "string" &&
      Array.isArray(item.anchors) && item.anchors.every(name => typeof name === "string") &&
      record(item.outputs) && Object.values(item.outputs).every(name => typeof name === "string"))) return false;
  const lock=value.lock, rule=value.rule;
  const points=value.points as NamedPoint[], links=value.links as FigureLink[];
  const free=(name:unknown)=>points.find(p=>p.name===name && !links.some(l=>Object.values(l.outputs).includes(p.name)));
  const extra=value.extra??[];
  if(!Array.isArray(extra)||extra.length>32||(extra.length&&!lock))return false;
  const seen=new Set<string>();
  for(const lock of [...extra,...(value.lock==null?[]:[value.lock])]){
    if(!record(lock)||!finite(lock.radius)||lock.radius<=0||lock.a===lock.b)return false;
    const a=free(lock.a),b=free(lock.b);
    const id=JSON.stringify([a?.name,b?.name].sort());
    if(seen.has(id)||record(rule)&&[lock.a,lock.b].includes(rule.d))return false;
    seen.add(id);
    if(!a||!b||Math.abs(Math.hypot(b.x-a.x,b.y-a.y)-lock.radius)>1e-7*Math.max(1,lock.radius))return false;
  }
  if(rule!=null){
    if(!record(rule)||!finite(rule.degrees)||Math.abs(rule.degrees)>180||
      !(rule.length===null||(finite(rule.length)&&rule.length>0)))return false;
    const a=free(rule.a),b=free(rule.b),c=free(rule.c),d=free(rule.d);
    if(!a||!b||!c||!d||c===b||[a,b,c].includes(d)||Math.hypot(b.x-a.x,b.y-a.y)<1e-8||
      (record(lock)&&[lock.a,lock.b].includes(d.name)))return false;
    const angle=Math.atan2(b.y-a.y,b.x-a.x)-rule.degrees*Math.PI/180;
    const len=rule.length??Math.hypot(d.x-c.x,d.y-c.y);
    if(len<1e-8||Math.hypot(d.x-c.x-len*Math.cos(angle),d.y-c.y-len*Math.sin(angle))>1e-7*Math.max(1,len))return false;
  }
  const m = value.measurement;
  if (m !== null && m !== undefined) {
    if (!record(m) || (m.kind !== "triangle" && m.kind !== "goc") || !Array.isArray(m.ids) ||
        m.ids.length !== 3 || !m.ids.every(id => Number.isInteger(id) && (id as number) >= 0 && (id as number) < count)) return false;
  }
  return true;
}

export function validDraft(value: unknown): value is PlaneDraft {
  if (!record(value) || !validSnapshot(value)) return false;
  const extra = value as Record<string, unknown>;
  return finite(extra.scale) && extra.scale > 0 && point(extra.origin) &&
    typeof extra.axes === "boolean" && typeof extra.snap === "boolean";
}

export function snapshotKey(snapshot: PlaneSnapshot): string {
  return JSON.stringify({
    extra:snapshot.extra??[], lock:snapshot.lock??null, rule:snapshot.rule??null,
    points: snapshot.points,
    segs: snapshot.segs,
    circles: snapshot.circles,
    outlines: snapshot.outlines,
    strokes: snapshot.strokes ?? [],
    links: snapshot.links,
    measurement: snapshot.measurement,
  });
}

export function readPlaneDraft(): PlaneDraft | null {
  try {
    const raw = localStorage.getItem(PLANE_DRAFT_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    return validDraft(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writePlaneDraft(draft: PlaneDraft): void {
  try {
    localStorage.setItem(PLANE_DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Storage can be full or disabled; drawing still works in memory.
  }
}

export function clearPlaneDraft(): void {
  try {
    localStorage.removeItem(PLANE_DRAFT_KEY);
  } catch {
    // Ignore storage errors.
  }
}

const esc = (value: string) => value.replace(/[&<>"']/g, ch => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;",
}[ch]!));

export type BoardSvgView = Pt & { zoom: number };
export type BoardSvgSettings = {
  view: BoardSvgView;
  gridInterval: number;
  scale: number;
  origin: Pt;
  axes: boolean;
  width: number;
  height: number;
};

/** Build a self-contained vector copy of the current 2D board for export. */
export function planeBoardSvg(snapshot: PlaneSnapshot, settings: BoardSvgSettings): string {
  const { view, gridInterval, scale, origin, axes, width, height } = settings;
  const project = ({ x, y }: Pt) => ({ x: view.x + x * view.zoom, y: view.y + y * view.zoom });
  const pixels = snapshot.points.map(p => ({ ...project(p), name: p.name }));
  const originPx = project(origin);
  const step = scale * view.zoom * gridInterval;
  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.round(width * 2)}" height="${Math.round(height * 2)}" viewBox="0 0 ${width} ${height}">`,
    `<rect width="100%" height="100%" fill="#ffffff"/>`,
  ];
  const grid: string[] = [];
  for (let x = ((originPx.x % step) + step) % step; x <= width; x += step) {
    grid.push(`M${x + 0.5} 0V${height}`);
  }
  for (let y = ((originPx.y % step) + step) % step; y <= height; y += step) {
    grid.push(`M0 ${y + 0.5}H${width}`);
  }
  if (grid.length) parts.push(`<path d="${grid.join("")}" fill="none" stroke="rgba(28,25,20,0.12)" stroke-width="1"/>`);
  if (axes) {
    parts.push(`<path d="M${originPx.x} 0V${height}M0 ${originPx.y}H${width}" fill="none" stroke="#1c1914" stroke-width="1.5"/>`);
    parts.push(`<g fill="#1c1914" font-family="sans-serif" font-size="12">` +
      `<text x="${width - 14}" y="${originPx.y - 6}">x</text>` +
      `<text x="${originPx.x + 6}" y="14">y</text>` +
      `<text x="${originPx.x + 6}" y="${originPx.y + 14}">O</text></g>`);
  }
  for (const {vertices,metrics} of regionsOf(snapshot.points,snapshot.outlines,scale)) {
    if (metrics.issue) continue;
    const coords = vertices.map(p=>project(p)).map(p=>p.x+","+p.y).join(" ");
    parts.push(`<polygon points="${coords}" fill="#08786d" fill-opacity="0.13"/>`);
  }
  for (const stroke of snapshot.strokes ?? []) {
    const coords = stroke.path.map(project).map(p=>p.x+","+p.y).join(" ");
    parts.push(`<polyline points="${coords}" stroke="${esc(stroke.ink)}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="none"/>`);
  }
  if (snapshot.measurement?.kind === "triangle") {
    const [a, b, c] = snapshot.measurement.ids.map(id => pixels[id]);
    if (a && b && c) {
      parts.push(`<polygon points="${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}" fill="#0e6b5e" fill-opacity="0.13" stroke="#0e6b5e" stroke-width="2"/>`);
    }
  }
  for (const { a, b } of snapshot.circles) {
    const centre = pixels[a], rim = pixels[b];
    if (!centre || !rim) continue;
    const radius = Math.hypot(rim.x - centre.x, rim.y - centre.y);
    parts.push(`<circle cx="${centre.x}" cy="${centre.y}" r="${radius}" fill="none" stroke="#1c1914" stroke-width="1.6"/>`);
  }
  for (const { a, b } of snapshot.segs) {
    const p = pixels[a], q = pixels[b];
    if (!p || !q) continue;
    const dx = q.x - p.x, dy = q.y - p.y;
    const span = Math.hypot(dx, dy) || 1;
    parts.push(`<line x1="${p.x}" y1="${p.y}" x2="${q.x}" y2="${q.y}" stroke="#1c1914" stroke-width="1.6"/>`);
    if (span > 45) {
      parts.push(`<text x="${(p.x + q.x) / 2 + (-dy / span) * 14}" y="${(p.y + q.y) / 2 + (dx / span) * 14}" fill="#1c1914" font-family="sans-serif" font-size="12" text-anchor="middle">${(span / (scale * view.zoom)).toFixed(1)}</text>`);
    }
  }
  parts.push(`<g font-family="sans-serif" font-size="12" text-anchor="middle" fill="#1c1914">`);
  for (const p of pixels) {
    parts.push(`<circle cx="${p.x}" cy="${p.y}" r="5" fill="#1c1914"/>`);
    const dx = p.x < width / 2 ? -12 : 12, dy = p.y < height / 2 ? -10 : 17;
    const tx = Math.min(width - 12, Math.max(12, p.x + dx));
    const ty = Math.min(height - 5, Math.max(14, p.y + dy));
    parts.push(`<text x="${tx}" y="${ty}" font-weight="bold" stroke="#ffffff" stroke-width="3" paint-order="stroke">${esc(p.name)}</text>`);
  }
  parts.push(`</g></svg>`);
  return parts.join("");
}
