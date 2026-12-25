/**
 * Vẽ bản đặc tả thành SVG độc lập: chỉ có đường, chữ và màu do Bàn Toán sinh ra, không có mã chạy,
 * nên chèn thẳng vào bản xem, PDF và Word được.
 */
import { circumcircle, dist, foot, fromSides, incircle, lerp, mid, type P } from "./geometry.ts";
import type { ChartSpec, CircleSpec, FigureSpec, GraphSpec, NumberLineSpec, QuadSpec, TriangleSpec } from "./describe.ts";

export type Figure = { svg: string; width: number; height: number; alt: string };

const W = 360;
const H = 260;
const PAD = 28;
const INK = "#1c1915";
const ACCENT = "#0e6b5e";
const SOFT = "#c4552a";
const FONT = "Arial, Helvetica, sans-serif";
const PALETTE = ["#0e6b5e", "#c4552a", "#2f5fa8", "#8a5a12", "#7a3c8f", "#3d7a2e", "#b03a5b", "#4a4a4a", "#1f7a8c", "#a06b00"];

const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const n1 = (value: number) => (Math.round(value * 10) / 10).toString();
const vn = (value: number) => (Math.round(value * 100) / 100).toString().replace(".", ",");

function svg(body: string, alt: string, width = W, height = H): Figure {
  return {
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${esc(alt)}" font-family="${FONT}" font-size="14"><rect width="${width}" height="${height}" fill="#ffffff"/>${body}</svg>`,
    width, height, alt,
  };
}

const line = (a: P, b: P, extra = "") => `<line x1="${n1(a.x)}" y1="${n1(a.y)}" x2="${n1(b.x)}" y2="${n1(b.y)}" stroke="${INK}" stroke-width="1.8" ${extra}/>`;
const dashed = (a: P, b: P, color = ACCENT) => line(a, b, `stroke-dasharray="5 4" stroke="${color}"`).replace(`stroke="${INK}" `, "");
const text = (p: P, label: string, anchor = "middle", extra = "") => `<text x="${n1(p.x)}" y="${n1(p.y)}" text-anchor="${anchor}" dominant-baseline="middle" fill="${INK}" ${extra}>${esc(label)}</text>`;
const dot = (p: P, color = INK) => `<circle cx="${n1(p.x)}" cy="${n1(p.y)}" r="2.6" fill="${color}"/>`;

/** Đưa tọa độ toán (y hướng lên) vào khung SVG, giữ đúng tỉ lệ. */
function fitter(points: readonly P[], width = W, height = H, pad = PAD) {
  const xs = points.map((p) => p.x), ys = points.map((p) => p.y);
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min((width - 2 * pad) / Math.max(1e-9, maxX - minX), (height - 2 * pad) / Math.max(1e-9, maxY - minY));
  const ox = (width - (maxX - minX) * scale) / 2, oy = (height - (maxY - minY) * scale) / 2;
  return { scale, map: (p: P): P => ({ x: ox + (p.x - minX) * scale, y: height - (oy + (p.y - minY) * scale) }) };
}

/** Nhãn đỉnh đặt ra phía ngoài, theo hướng từ tâm hình tới đỉnh. */
function outward(p: P, centre: P, gap = 14): P {
  const d = Math.max(1e-9, dist(p, centre));
  return { x: p.x + ((p.x - centre.x) / d) * gap, y: p.y + ((p.y - centre.y) / d) * gap };
}

function rightMark(corner: P, a: P, b: P, size = 10): string {
  const u = lerp(corner, a, size / Math.max(1e-9, dist(corner, a)));
  const v = lerp(corner, b, size / Math.max(1e-9, dist(corner, b)));
  const w = { x: u.x + v.x - corner.x, y: u.y + v.y - corner.y };
  return `<polyline points="${n1(u.x)},${n1(u.y)} ${n1(w.x)},${n1(w.y)} ${n1(v.x)},${n1(v.y)}" fill="none" stroke="${INK}" stroke-width="1.2"/>`;
}

function tick(a: P, b: P, count = 1): string {
  const m = mid(a, b);
  const d = Math.max(1e-9, dist(a, b));
  const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
  const nx = -uy, ny = ux;
  let out = "";
  for (let k = 0; k < count; k += 1) {
    const off = (k - (count - 1) / 2) * 4;
    const c = { x: m.x + ux * off, y: m.y + uy * off };
    out += `<line x1="${n1(c.x - nx * 5)}" y1="${n1(c.y - ny * 5)}" x2="${n1(c.x + nx * 5)}" y2="${n1(c.y + ny * 5)}" stroke="${INK}" stroke-width="1.2"/>`;
  }
  return out;
}

function sideLabel(a: P, b: P, centre: P, label: string): string {
  const m = mid(a, b);
  return text(outward(m, centre, 13), label, "middle", `font-size="12" fill="${ACCENT}"`).replace(`fill="${INK}" `, "");
}

function triangleFigure(spec: TriangleSpec): Figure | string {
  const [na, nb, nc] = spec.names;
  const side = (x: string, y: string) => spec.sides[[x, y].sort().join("")];
  let pts: [P, P, P] | null = null;
  const at = spec.at ?? na;
  const others = spec.names.filter((name) => name !== at) as [string, string];
  if (spec.type === "deu") {
    const s = Object.values(spec.sides)[0] ?? 4;
    pts = fromSides(s, s, s);
  } else if (spec.type === "vuong") {
    let l1 = side(at, others[0]), l2 = side(at, others[1]);
    const hyp = side(others[0], others[1]);
    if (hyp && l1 && !l2) l2 = hyp > l1 ? Math.sqrt(hyp * hyp - l1 * l1) : undefined;
    if (hyp && l2 && !l1) l1 = hyp > l2 ? Math.sqrt(hyp * hyp - l2 * l2) : undefined;
    if (hyp && !l1 && !l2) { l1 = hyp * 0.6; l2 = hyp * 0.8; }
    if ((hyp && (!l1 || !l2))) return "Cạnh huyền phải dài hơn cạnh góc vuông.";
    l1 ||= 3; l2 ||= 4;
    pts = fromSides(l1, l2, Math.hypot(l1, l2));
  } else if (spec.type === "can") {
    const leg = side(at, others[0]) ?? side(at, others[1]) ?? 5;
    const base = side(others[0], others[1]) ?? Math.min(6, leg * 1.2);
    pts = fromSides(leg, leg, base);
  } else {
    const ab = side(na, nb), ac = side(na, nc), bc = side(nb, nc);
    pts = ab && ac && bc ? fromSides(ab, ac, bc) : fromSides(ab ?? 4.2, ac ?? 5, bc ?? 6);
  }
  if (!pts) return "Ba độ dài này không lập được một tam giác: mỗi cạnh phải ngắn hơn tổng hai cạnh kia.";
  // fromSides cho [đỉnh trên, đỉnh trái, đỉnh phải]; đỉnh trên là đỉnh đặc biệt `at`.
  const math = new Map<string, P>([[at, pts[0]], [others[0], pts[1]], [others[1], pts[2]]]);
  const extra: P[] = [];
  const circ = spec.circumcircle ? circumcircle(pts[0], pts[1], pts[2]) : null;
  const inc = spec.incircle ? incircle(pts[0], pts[1], pts[2]) : null;
  if (circ) extra.push({ x: circ.o.x - circ.r, y: circ.o.y - circ.r }, { x: circ.o.x + circ.r, y: circ.o.y + circ.r });
  const fit = fitter([...pts, ...extra]);
  const P_ = (name: string) => fit.map(math.get(name)!);
  const A = P_(na), B = P_(nb), C = P_(nc);
  const centre = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  let body = `<polygon points="${[A, B, C].map((p) => `${n1(p.x)},${n1(p.y)}`).join(" ")}" fill="#e4f2ee" fill-opacity="0.45" stroke="${INK}" stroke-width="1.8"/>`;
  const vertex = new Map([[na, A], [nb, B], [nc, C]]);
  const T = vertex.get(at)!, U = vertex.get(others[0])!, V = vertex.get(others[1])!;
  if (spec.type === "vuong") body += rightMark(T, U, V);
  if (spec.type === "can") body += tick(T, U) + tick(T, V);
  if (spec.type === "deu") body += tick(A, B) + tick(B, C) + tick(A, C);
  for (const [x, y] of [[na, nb], [na, nc], [nb, nc]] as const) {
    const value = spec.sides[[x, y].sort().join("")];
    if (value) body += sideLabel(vertex.get(x)!, vertex.get(y)!, centre, vn(value));
  }
  const cevian = (pair: string | null, make: (from: P, a: P, b: P) => P, mark?: (from: P, at2: P, a: P) => string) => {
    if (!pair) return;
    const from = vertex.get(pair[0]!);
    const rest = spec.names.filter((name) => name !== pair[0]);
    if (!from || rest.length !== 2) return;
    const a = vertex.get(rest[0]!)!, b = vertex.get(rest[1]!)!;
    const p = make(from, a, b);
    body += dashed(from, p) + dot(p, ACCENT) + text(outward(p, centre, 14), pair[1]!);
    if (mark) body += mark(from, p, a);
  };
  cevian(spec.altitude, (from, a, b) => foot(from, a, b), (from, p, a) => (dist(p, a) > 12 ? rightMark(p, from, a, 8) : ""));
  cevian(spec.median, (_from, a, b) => mid(a, b), (_f, p, a) => tick(a, p));
  cevian(spec.bisector, (from, a, b) => lerp(a, b, dist(from, a) / (dist(from, a) + dist(from, b))));
  if (circ) {
    const o = fit.map(circ.o);
    body += `<circle cx="${n1(o.x)}" cy="${n1(o.y)}" r="${n1(circ.r * fit.scale)}" fill="none" stroke="${SOFT}" stroke-width="1.4"/>` + dot(o, SOFT) + text({ x: o.x + 10, y: o.y - 10 }, "O");
  }
  if (inc) {
    const o = fit.map(inc.o);
    body += `<circle cx="${n1(o.x)}" cy="${n1(o.y)}" r="${n1(inc.r * fit.scale)}" fill="none" stroke="${SOFT}" stroke-width="1.4"/>` + dot(o, SOFT) + text({ x: o.x + 9, y: o.y - 9 }, "I");
  }
  for (const [name, p] of vertex) body += dot(p) + text(outward(p, centre), name, "middle", 'font-weight="bold"');
  const kind = spec.type === "vuong" ? ` vuông tại ${at}` : spec.type === "can" ? ` cân tại ${at}` : spec.type === "deu" ? " đều" : "";
  return svg(body, `Tam giác ${na}${nb}${nc}${kind}`);
}

function quadFigure(spec: QuadSpec): Figure {
  const [a, b, c, d] = spec.names;
  const math = [{ x: 0, y: 0 }, { x: spec.width, y: 0 }, { x: spec.width, y: spec.height }, { x: 0, y: spec.height }];
  const fit = fitter(math);
  // A dưới trái, B dưới phải, C trên phải, D trên trái.
  const [A, B, C, D] = math.map(fit.map) as [P, P, P, P];
  const centre = mid(A, C);
  let body = `<polygon points="${[A, B, C, D].map((p) => `${n1(p.x)},${n1(p.y)}`).join(" ")}" fill="#e4f2ee" fill-opacity="0.45" stroke="${INK}" stroke-width="1.8"/>`;
  body += rightMark(A, B, D) + rightMark(B, A, C) + rightMark(C, B, D) + rightMark(D, A, C);
  if (spec.square) body += tick(A, B) + tick(B, C) + tick(C, D) + tick(D, A);
  if (spec.diagonals) body += dashed(A, C) + dashed(B, D) + dot(centre, ACCENT);
  if (spec.given) {
    body += sideLabel(A, B, centre, vn(spec.width));
    if (!spec.square) body += sideLabel(B, C, centre, vn(spec.height));
  }
  ([[a, A], [b, B], [c, C], [d, D]] as const).forEach(([name, p]) => { body += dot(p) + text(outward(p, centre), name, "middle", 'font-weight="bold"'); });
  return svg(body, `${spec.square ? "Hình vuông" : "Hình chữ nhật"} ${a}${b}${c}${d}`);
}

function circleFigure(spec: CircleSpec): Figure {
  const r = 1;
  const fit = fitter([{ x: -r, y: -r }, { x: r, y: r }], W, H, 44);
  const O = fit.map({ x: 0, y: 0 });
  const R = r * fit.scale;
  let body = `<circle cx="${n1(O.x)}" cy="${n1(O.y)}" r="${n1(R)}" fill="#e4f2ee" fill-opacity="0.35" stroke="${INK}" stroke-width="1.8"/>`;
  const used = new Map<string, P>();
  let next = 0;
  const angles = [200, -20, 110, 290, 60, 160, 250, 330];
  const onCircle = (name: string, angle?: number) => {
    const old = used.get(name);
    if (old) return old;
    const deg = angle ?? angles[next++ % angles.length]!;
    const p = { x: O.x + R * Math.cos((deg * Math.PI) / 180), y: O.y - R * Math.sin((deg * Math.PI) / 180) };
    used.set(name, p);
    return p;
  };
  for (const pair of spec.diameters) {
    const a = onCircle(pair[0]!, 180), b = onCircle(pair[1]!, 0);
    body += line(a, b);
  }
  for (const pair of spec.chords) body += line(onCircle(pair[0]!), onCircle(pair[1]!), `stroke="${ACCENT}"`).replace(`stroke="${INK}" `, "");
  for (const name of spec.tangents) {
    const p = onCircle(name);
    const ux = (p.x - O.x) / R, uy = (p.y - O.y) / R;
    const t1 = { x: p.x - uy * 90, y: p.y + ux * 90 }, t2 = { x: p.x + uy * 90, y: p.y - ux * 90 };
    body += line(t1, t2, `stroke="${SOFT}"`).replace(`stroke="${INK}" `, "") + dashed(O, p, INK) + rightMark(p, O, t1, 8);
  }
  if (spec.radius !== null && spec.diameters.length === 0) {
    const p = { x: O.x + R * Math.cos(Math.PI / 4), y: O.y - R * Math.sin(Math.PI / 4) };
    body += line(O, p, `stroke="${ACCENT}"`).replace(`stroke="${INK}" `, "") + text({ x: (O.x + p.x) / 2 - 8, y: (O.y + p.y) / 2 - 8 }, `R = ${vn(spec.radius)}`, "end", `font-size="12" fill="${ACCENT}"`).replace(`fill="${INK}" `, "");
  }
  body += dot(O) + text({ x: O.x - 12, y: O.y + 12 }, spec.center, "middle", 'font-weight="bold"');
  for (const [name, p] of used) body += dot(p) + text(outward(p, O, 15), name, "middle", 'font-weight="bold"');
  return svg(body, `Đường tròn tâm ${spec.center}${spec.radius !== null ? ` bán kính ${vn(spec.radius)}` : ""}`);
}

const SUP: Record<string, string> = { "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };

/** Công thức dễ đọc: x^2 thành x², dấu nhân thành chấm giữa. */
export function pretty(formula: string): string {
  return formula.replace(/\^(\d)/g, (_m, d: string) => SUP[d] ?? d).replace(/\*/g, "·");
}

function niceStep(span: number): number {
  const raw = span / 8;
  const pow = 10 ** Math.floor(Math.log10(raw));
  const f = raw / pow;
  return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * pow;
}

function graphFigure(spec: GraphSpec): Figure | string {
  const samples: P[] = [];
  for (let i = 0; i <= 240; i += 1) {
    const x = spec.from + ((spec.to - spec.from) * i) / 240;
    const y = spec.curve(x, 0);
    samples.push({ x, y });
  }
  const finite = samples.filter((p) => Number.isFinite(p.y)).map((p) => p.y).sort((a, b) => a - b);
  if (finite.length < 10) return "Hàm số không có giá trị trên đoạn này. Thử một đoạn khác, ví dụ \"trên [-3; 3]\".";
  const lo = finite[Math.floor(finite.length * 0.02)]!, hi = finite[Math.ceil(finite.length * 0.98) - 1]!;
  let yMin = Math.min(0, lo), yMax = Math.max(0, hi);
  if (yMax - yMin < 1e-6) { yMin -= 1; yMax += 1; }
  const padY = (yMax - yMin) * 0.08;
  yMin -= padY; yMax += padY;
  const xMin = Math.min(spec.from, 0) , xMax = Math.max(spec.to, 0);
  const left = 34, right = W - 14, top = 14, bottom = H - 26;
  const X = (x: number) => left + ((x - xMin) / (xMax - xMin)) * (right - left);
  const Y = (y: number) => bottom - ((y - yMin) / (yMax - yMin)) * (bottom - top);
  let body = "";
  const sx = niceStep(xMax - xMin), sy = niceStep(yMax - yMin);
  for (let x = Math.ceil(xMin / sx) * sx; x <= xMax + 1e-9; x += sx) {
    body += `<line x1="${n1(X(x))}" y1="${top}" x2="${n1(X(x))}" y2="${bottom}" stroke="#e6e0d4" stroke-width="1"/>`;
    if (Math.abs(x) > 1e-9) body += text({ x: X(x), y: Math.min(bottom + 12, Math.max(top + 8, Y(0) + 12)) }, vn(x), "middle", 'font-size="11"');
  }
  for (let y = Math.ceil(yMin / sy) * sy; y <= yMax + 1e-9; y += sy) {
    body += `<line x1="${left}" y1="${n1(Y(y))}" x2="${right}" y2="${n1(Y(y))}" stroke="#e6e0d4" stroke-width="1"/>`;
    if (Math.abs(Y(y) - Y(0)) > 12) body += text({ x: Math.max(left - 4, X(0) - 6), y: Y(y) }, vn(y), "end", 'font-size="11"');
  }
  body += `<line x1="${left}" y1="${n1(Y(0))}" x2="${right}" y2="${n1(Y(0))}" stroke="${INK}" stroke-width="1.4"/>`;
  body += `<line x1="${n1(X(0))}" y1="${bottom}" x2="${n1(X(0))}" y2="${top}" stroke="${INK}" stroke-width="1.4"/>`;
  body += text({ x: right - 4, y: Y(0) - 10 }, "x", "end", 'font-style="italic"') + text({ x: X(0) + 10, y: top + 4 }, "y", "start", 'font-style="italic"') + text({ x: X(0) - 8, y: Y(0) + 12 }, "O", "end", 'font-size="12"');
  let path = "";
  let pen = false;
  for (const p of samples) {
    if (!Number.isFinite(p.y) || p.y < yMin - (yMax - yMin) || p.y > yMax + (yMax - yMin)) { pen = false; continue; }
    const cy = Math.min(bottom + 40, Math.max(top - 40, Y(p.y)));
    path += `${pen ? "L" : "M"}${n1(X(p.x))} ${n1(cy)}`;
    pen = true;
  }
  body += `<clipPath id="plot"><rect x="${left}" y="${top}" width="${right - left}" height="${bottom - top}"/></clipPath>`;
  body += `<path d="${path}" fill="none" stroke="${ACCENT}" stroke-width="2.4" clip-path="url(#plot)"/>`;
  for (let i = 1; i < samples.length; i += 1) {
    const a = samples[i - 1]!, b = samples[i]!;
    if (Number.isFinite(a.y) && Number.isFinite(b.y) && (a.y === 0 || a.y * b.y < 0) && Math.abs(a.y - b.y) < (yMax - yMin) / 2) {
      const x = a.y === 0 ? a.x : a.x - (a.y * (b.x - a.x)) / (b.y - a.y);
      body += dot({ x: X(x), y: Y(0) }, SOFT);
    }
  }
  const label = `y = ${pretty(spec.formula)}`;
  const lw = label.length * 7.4 + 10;
  const lx = X(0) > (left + right) / 2 ? left + 4 : right - lw - 4;
  body += `<rect x="${n1(lx)}" y="${top + 1}" width="${n1(lw)}" height="20" rx="4" fill="#ffffff" fill-opacity="0.92" stroke="#e6e0d4"/>`;
  body += text({ x: lx + 5, y: top + 11 }, label, "start", `font-size="13" fill="${ACCENT}"`).replace(`fill="${INK}" `, "");
  return svg(body, `Đồ thị hàm số y = ${pretty(spec.formula)} trên đoạn từ ${vn(spec.from)} đến ${vn(spec.to)}`);
}

function numberLineFigure(spec: NumberLineSpec): Figure {
  const height = 110;
  const left = 22, right = W - 22, y = 56;
  const X = (v: number) => left + ((v - spec.from) / (spec.to - spec.from)) * (right - left);
  let body = `<line x1="${left - 8}" y1="${y}" x2="${right + 6}" y2="${y}" stroke="${INK}" stroke-width="1.6"/><polygon points="${right + 12},${y} ${right + 3},${y - 4} ${right + 3},${y + 4}" fill="${INK}"/>`;
  const step = niceStep(spec.to - spec.from) <= 1 ? 1 : niceStep(spec.to - spec.from);
  for (let v = Math.ceil(spec.from / step) * step; v <= spec.to + 1e-9; v += step) {
    body += `<line x1="${n1(X(v))}" y1="${y - 5}" x2="${n1(X(v))}" y2="${y + 5}" stroke="${INK}" stroke-width="1.2"/>` + text({ x: X(v), y: y + 20 }, vn(v), "middle", 'font-size="12"');
  }
  if (spec.interval) {
    const { a, b, openA, openB } = spec.interval;
    body += `<line x1="${n1(X(a))}" y1="${y}" x2="${n1(X(b))}" y2="${y}" stroke="${ACCENT}" stroke-width="5" stroke-opacity="0.7"/>`;
    body += `<circle cx="${n1(X(a))}" cy="${y}" r="5" fill="${openA ? "#ffffff" : ACCENT}" stroke="${ACCENT}" stroke-width="2"/>`;
    body += `<circle cx="${n1(X(b))}" cy="${y}" r="5" fill="${openB ? "#ffffff" : ACCENT}" stroke="${ACCENT}" stroke-width="2"/>`;
    body += text({ x: (X(a) + X(b)) / 2, y: y - 20 }, `${openA ? "(" : "["}${vn(a)}; ${vn(b)}${openB ? ")" : "]"}`, "middle", `font-size="13" fill="${ACCENT}"`).replace(`fill="${INK}" `, "");
  }
  for (const v of spec.marks) body += `<circle cx="${n1(X(v))}" cy="${y}" r="4" fill="${SOFT}"/>` + text({ x: X(v), y: y - 16 }, vn(v), "middle", `font-size="12" fill="${SOFT}"`).replace(`fill="${INK}" `, "");
  return svg(body, `Trục số từ ${vn(spec.from)} đến ${vn(spec.to)}`, W, height);
}

function barFigure(spec: ChartSpec): Figure {
  const left = 40, right = W - 12, top = 16, bottom = H - 40;
  const max = Math.max(...spec.items.map((item) => item.value), 1e-9);
  const step = niceStep(max * 1.1);
  const top10 = Math.ceil((max * 1.05) / step) * step;
  const Y = (v: number) => bottom - (v / top10) * (bottom - top);
  let body = "";
  for (let v = 0; v <= top10 + 1e-9; v += step) body += `<line x1="${left}" y1="${n1(Y(v))}" x2="${right}" y2="${n1(Y(v))}" stroke="#e6e0d4"/>` + text({ x: left - 6, y: Y(v) }, vn(v), "end", 'font-size="11"');
  const slot = (right - left) / spec.items.length;
  spec.items.forEach((item, i) => {
    const x = left + slot * i + slot * 0.18;
    const w = slot * 0.64;
    body += `<rect x="${n1(x)}" y="${n1(Y(item.value))}" width="${n1(w)}" height="${n1(bottom - Y(item.value))}" fill="${PALETTE[i % PALETTE.length]}"/>`;
    body += text({ x: x + w / 2, y: Y(item.value) - 9 }, vn(item.value), "middle", 'font-size="12" font-weight="bold"');
    body += text({ x: x + w / 2, y: bottom + 16 }, item.label, "middle", `font-size="${item.label.length > 8 ? 10 : 12}"`);
  });
  body += `<line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="${INK}" stroke-width="1.4"/>`;
  return svg(body, `Biểu đồ cột: ${spec.items.map((item) => `${item.label} ${vn(item.value)}`).join(", ")}`);
}

function pieFigure(spec: ChartSpec): Figure {
  const total = spec.items.reduce((sum, item) => sum + item.value, 0);
  const c = { x: 112, y: H / 2 }, r = 92;
  let body = "";
  let angle = -Math.PI / 2;
  spec.items.forEach((item, i) => {
    const share = item.value / total;
    const next = angle + share * 2 * Math.PI;
    const a = { x: c.x + r * Math.cos(angle), y: c.y + r * Math.sin(angle) };
    const b = { x: c.x + r * Math.cos(next), y: c.y + r * Math.sin(next) };
    const color = PALETTE[i % PALETTE.length];
    body += share >= 0.9999
      ? `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="${color}"/>`
      : `<path d="M${c.x} ${c.y}L${n1(a.x)} ${n1(a.y)}A${r} ${r} 0 ${share > 0.5 ? 1 : 0} 1 ${n1(b.x)} ${n1(b.y)}Z" fill="${color}" stroke="#ffffff" stroke-width="1.5"/>`;
    const ly = 30 + i * 22;
    body += `<rect x="226" y="${ly - 7}" width="14" height="14" fill="${color}"/>` + text({ x: 246, y: ly }, `${item.label}: ${vn(Math.round(share * 1000) / 10)}%`, "start", 'font-size="12"');
    angle = next;
  });
  return svg(body, `Biểu đồ tròn: ${spec.items.map((item) => `${item.label} ${vn(Math.round((item.value / total) * 1000) / 10)}%`).join(", ")}`);
}

/** Vẽ một bản đặc tả. Trả chuỗi lỗi khi số đo không vẽ được. */
export function drawFigure(spec: FigureSpec): Figure | string {
  if (spec.kind === "triangle") return triangleFigure(spec);
  if (spec.kind === "quad") return quadFigure(spec);
  if (spec.kind === "circle") return circleFigure(spec);
  if (spec.kind === "graph") return graphFigure(spec);
  if (spec.kind === "numberline") return numberLineFigure(spec);
  if (spec.kind === "bar") return barFigure(spec);
  return pieFigure(spec);
}
