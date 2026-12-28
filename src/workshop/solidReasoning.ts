/**
 * Bộ suy luận không gian: từ giả thiết của đề (SA ⊥ (ABCD), AB ⊥ BC, AA' ∥ BB'…) suy ra các quan hệ
 * vuông góc bằng các định lí trong sách giáo khoa, rồi dựng lời giải hình học (không dùng tọa độ) cho
 * khoảng cách và góc. Mỗi quan hệ suy ra được kiểm lại bằng số trên hình, nên một luật sai không thể
 * lọt vào lời giải.
 */
export type P3 = { x: number; y: number; z: number };
type Pts = Record<string, P3>;

const EPS = 1e-7;
const sub = (p: P3, q: P3): P3 => ({ x: p.x - q.x, y: p.y - q.y, z: p.z - q.z });
const add = (p: P3, q: P3): P3 => ({ x: p.x + q.x, y: p.y + q.y, z: p.z + q.z });
const mul = (p: P3, k: number): P3 => ({ x: p.x * k, y: p.y * k, z: p.z * k });
const dot = (u: P3, v: P3) => u.x * v.x + u.y * v.y + u.z * v.z;
const cross = (u: P3, v: P3): P3 => ({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });
const len = (u: P3) => Math.hypot(u.x, u.y, u.z);
const dist = (p: P3, q: P3) => len(sub(p, q));

export type Fmt = { len: (x: number) => string; area: (x: number) => string; num: (x: number) => string };
/** lines: các đoạn phụ nên vẽ thêm trên hình (giao tuyến, đường vuông góc vừa dựng, hình chiếu). */
export type Synthetic = { steps: string[]; extra: Pts; lines: [string, string][] };

type Fact = { key: string; tex: string; deps: string[]; given?: boolean };

/** Một thế giới gồm các điểm của hình, các đường thẳng và mặt phẳng nhận ra từ chúng. */
class World {
  P: Pts;
  names: string[];
  facts = new Map<string, Fact>();
  lineName = new Map<string, string[]>();
  planeName = new Map<string, string[]>();
  planes = new Set<string>();
  lines = new Set<string>();

  constructor(P: Pts, faces: string[][]) {
    this.P = P;
    // Đỉnh S đứng đầu để tên đọc như sách: SA, SB, (SAB).
    this.names = Object.keys(P).sort((a, b) => Number(b === "S") - Number(a === "S"));
    for (let i = 0; i < this.names.length; i++)
      for (let j = i + 1; j < this.names.length; j++) {
        const k = this.lineKey(this.names[i]!, this.names[j]!);
        if (k) this.lines.add(k);
      }
    for (const f of faces) {
      const k = this.planeKey(f);
      if (k) this.planeName.set(k, f);
    }
    for (let i = 0; i < this.names.length; i++)
      for (let j = i + 1; j < this.names.length; j++)
        for (let l = j + 1; l < this.names.length; l++) {
          const k = this.planeKey([this.names[i]!, this.names[j]!, this.names[l]!]);
          if (k) this.planes.add(k);
        }
  }

  collinear(a: string, b: string, c: string) {
    return len(cross(sub(this.P[b]!, this.P[a]!), sub(this.P[c]!, this.P[a]!))) < EPS;
  }
  lineKey(a: string, b: string): string | null {
    if (dist(this.P[a]!, this.P[b]!) < EPS) return null;
    const k = this.names.filter((n) => n === a || n === b || this.collinear(a, b, n)).sort().join(",");
    if (!this.lineName.has(k)) this.lineName.set(k, [a, b]);
    return k;
  }
  plane(ns: string[]): { p: P3; n: P3 } | null {
    const pts = ns.map((n) => this.P[n]!);
    for (let i = 1; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++) {
        const n = cross(sub(pts[i]!, pts[0]!), sub(pts[j]!, pts[0]!));
        if (len(n) > EPS) return { p: pts[0]!, n: mul(n, 1 / len(n)) };
      }
    return null;
  }
  planeKey(ns: string[]): string | null {
    const pl = this.plane(ns);
    if (!pl) return null;
    const k = this.names.filter((n) => Math.abs(dot(pl.n, sub(this.P[n]!, pl.p))) < EPS).sort().join(",");
    if (!this.planeName.has(k)) this.planeName.set(k, this.nicePlane(k));
    this.planes.add(k);
    return k;
  }
  /** Tên dễ đọc: các đỉnh của bao lồi theo thứ tự quanh mặt, như (ACC'A'), (SAC), (A'BD). */
  nicePlane(k: string): string[] {
    const ns = this.names.filter((n) => k.split(",").includes(n));
    const pl = this.plane(ns)!;
    const e1 = mul(sub(this.P[ns[1]!]!, pl.p), 1 / (len(sub(this.P[ns[1]!]!, pl.p)) || 1));
    const e2 = cross(pl.n, e1);
    const flat = ns.map((n) => ({ n, x: dot(sub(this.P[n]!, pl.p), e1), y: dot(sub(this.P[n]!, pl.p), e2) })).sort((a, b) => a.x - b.x || a.y - b.y);
    const turn = (o: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const half = (list: typeof flat) => {
      const h: typeof flat = [];
      for (const q of list) {
        while (h.length >= 2 && turn(h[h.length - 2]!, h[h.length - 1]!, q) <= 1e-9) h.pop();
        h.push(q);
      }
      return h.slice(0, -1);
    };
    let hull = [...half(flat), ...half([...flat].reverse())].map((q) => q.n);
    if (hull.length < 3) return ns.slice(0, 3);
    // Bắt đầu từ đỉnh đứng trước nhất, đi theo chiều để đỉnh thứ hai cũng đứng trước.
    const rank = (n: string) => this.names.indexOf(n);
    const start = hull.reduce((m, n) => (rank(n) < rank(m) ? n : m), hull[0]!);
    const i = hull.indexOf(start);
    hull = [...hull.slice(i), ...hull.slice(0, i)];
    if (rank(hull[hull.length - 1]!) < rank(hull[1]!)) hull = [hull[0]!, ...hull.slice(1).reverse()];
    // Tam giác có đúng một đỉnh có dấu phẩy mà không có đỉnh gốc: đặt đỉnh đó lên đầu, như (A'BD).
    if (hull.length === 3) {
      const primed = hull.filter((n) => n.endsWith("'"));
      if (primed.length === 1 && !hull.includes(primed[0]!.slice(0, -1))) hull = [primed[0]!, ...hull.filter((n) => n !== primed[0])];
    }
    return hull;
  }
  pts(k: string) {
    return k.split(",");
  }
  inPlane(line: string, plane: string) {
    const ps = this.pts(plane);
    return this.pts(line).every((n) => ps.includes(n));
  }
  dir(line: string) {
    const [a, b] = this.lineName.get(line)!;
    return sub(this.P[b!]!, this.P[a!]!);
  }
  normal(plane: string) {
    return this.plane(this.pts(plane))!.n;
  }
  L(line: string) {
    return this.lineName.get(line)!.join("");
  }
  Pl(plane: string) {
    return `(${this.planeName.get(plane)!.join("")})`;
  }
  /** Kiểm bằng số trước khi nhận một quan hệ. */
  holds(key: string): boolean {
    const [kind, x, y] = key.split("|") as [string, string, string];
    const u = (k: string) => mul(this.dir(k), 1 / len(this.dir(k)));
    if (kind === "LL") return Math.abs(dot(u(x), u(y))) < 1e-6;
    if (kind === "LP") return len(cross(u(x), this.normal(y))) < 1e-6;
    if (kind === "PP") return Math.abs(dot(this.normal(x), this.normal(y))) < 1e-6;
    if (kind === "PAR") return len(cross(u(x), u(y))) < 1e-6;
    return false;
  }
  add(key: string, tex: string, deps: string[], given = false): boolean {
    if (this.facts.has(key) || !this.holds(key)) return false;
    this.facts.set(key, { key, tex, deps, given });
    return true;
  }
}

const sym = (k: string, a: string, b: string) => (a < b ? `${k}|${a}|${b}` : `${k}|${b}|${a}`);
const LL = (a: string, b: string) => sym("LL", a, b);
const PP = (a: string, b: string) => sym("PP", a, b);
const PAR = (a: string, b: string) => sym("PAR", a, b);
const LP = (l: string, p: string) => `LP|${l}|${p}`;
const NAME = /[A-Z]'?/g;

function seed(w: World, facts: string[]) {
  for (const raw of facts) {
    if (raw.includes("∥")) {
      const parts = raw.split("∥").map((s) => s.match(NAME) ?? []);
      for (let i = 0; i < parts.length; i++)
        for (let j = i + 1; j < parts.length; j++) {
          const a = w.lineKey(parts[i]![0]!, parts[i]![1]!), b = w.lineKey(parts[j]![0]!, parts[j]![1]!);
          if (a) w.lineName.set(a, [parts[i]![0]!, parts[i]![1]!]);
          if (b) w.lineName.set(b, [parts[j]![0]!, parts[j]![1]!]);
          if (a && b && a !== b) w.add(PAR(a, b), `$${w.L(a)} \\parallel ${w.L(b)}$`, [], true);
        }
      continue;
    }
    const [left, right] = raw.split("⊥") as [string, string];
    const l = left.match(NAME) ?? [];
    const r = right.match(NAME) ?? [];
    const a = w.lineKey(l[0]!, l[1]!);
    if (!a) continue;
    w.lineName.set(a, [l[0]!, l[1]!]);
    if (right.includes("(")) {
      const p = w.planeKey(r);
      if (p) w.add(LP(a, p), `$${w.L(a)} \\perp ${w.Pl(p)}$`, [], true);
    } else {
      const b = w.lineKey(r[0]!, r[1]!);
      if (b) w.lineName.set(b, [r[0]!, r[1]!]);
      if (b) w.add(LL(a, b), `$${w.L(a)} \\perp ${w.L(b)}$`, [], true);
    }
  }
}

/** Suy diễn tiến đến khi không thêm được gì (giới hạn vòng để luôn dừng). */
function saturate(w: World) {
  const linesIn = (p: string) => [...w.lines].filter((l) => w.inPlane(l, p));
  for (let round = 0; round < 6; round++) {
    let changed = false;
    const facts = [...w.facts.values()];
    for (const f of facts) {
      const [kind, x, y] = f.key.split("|") as [string, string, string];
      if (kind === "LP") {
        // Đường vuông góc với mặt phẳng thì vuông góc với mọi đường trong mặt phẳng đó.
        for (const m of linesIn(y))
          changed = w.add(LL(x, m), `$${w.L(x)} \\perp ${w.Pl(y)}$ và $${w.L(m)} \\subset ${w.Pl(y)}$ nên $${w.L(x)} \\perp ${w.L(m)}$.`, [f.key]) || changed;
        // Mặt phẳng chứa một đường vuông góc với mặt phẳng kia thì hai mặt phẳng vuông góc.
        for (const q of w.planes)
          if (q !== y && w.inPlane(x, q))
            changed = w.add(PP(q, y), `$${w.L(x)} \\perp ${w.Pl(y)}$ và $${w.L(x)} \\subset ${w.Pl(q)}$ nên $${w.Pl(q)} \\perp ${w.Pl(y)}$.`, [f.key]) || changed;
      }
      if (kind === "PAR") {
        for (const g of facts) {
          const [k2, a, b] = g.key.split("|") as [string, string, string];
          for (const [from, to] of [
            [x, y],
            [y, x],
          ] as const) {
            if (k2 === "LP" && a === from) changed = w.add(LP(to, b), `$${w.L(to)} \\parallel ${w.L(from)}$ và $${w.L(from)} \\perp ${w.Pl(b)}$ nên $${w.L(to)} \\perp ${w.Pl(b)}$.`, [f.key, g.key]) || changed;
            if (k2 === "LL" && (a === from || b === from)) {
              const other = a === from ? b : a;
              if (other !== to) changed = w.add(LL(to, other), `$${w.L(to)} \\parallel ${w.L(from)}$ và $${w.L(from)} \\perp ${w.L(other)}$ nên $${w.L(to)} \\perp ${w.L(other)}$.`, [f.key, g.key]) || changed;
            }
          }
        }
      }
      if (kind === "PP") {
        // Hai mặt phẳng vuông góc: đường trong mặt này vuông góc với giao tuyến thì vuông góc với mặt kia.
        for (const [q, p] of [
          [x, y],
          [y, x],
        ] as const) {
          const both = w.pts(q).filter((n) => w.pts(p).includes(n));
          if (both.length < 2) continue;
          const d = w.lineKey(both[0]!, both[1]!);
          if (!d) continue;
          for (const a of linesIn(q)) {
            if (a === d || w.inPlane(a, p)) continue;
            const perp = w.facts.get(LL(a, d));
            if (perp) changed = w.add(LP(a, p), `$${w.Pl(q)} \\perp ${w.Pl(p)}$ theo giao tuyến $${w.L(d)}$, $${w.L(a)} \\subset ${w.Pl(q)}$ và $${w.L(a)} \\perp ${w.L(d)}$ nên $${w.L(a)} \\perp ${w.Pl(p)}$.`, [f.key, perp.key]) || changed;
          }
        }
      }
    }
    // Đường vuông góc với hai đường cắt nhau trong một mặt phẳng thì vuông góc với mặt phẳng đó.
    const perpOf = new Map<string, string[]>();
    for (const f of w.facts.values()) {
      const [kind, x, y] = f.key.split("|") as [string, string, string];
      if (kind !== "LL") continue;
      perpOf.set(x, [...(perpOf.get(x) ?? []), y]);
      perpOf.set(y, [...(perpOf.get(y) ?? []), x]);
    }
    for (const [l, ms] of perpOf)
      for (let i = 0; i < ms.length; i++)
        for (let j = i + 1; j < ms.length; j++) {
          const m1 = ms[i]!, m2 = ms[j]!;
          const common = w.pts(m1).filter((n) => w.pts(m2).includes(n));
          if (common.length !== 1) continue;
          const p = w.planeKey([...new Set([...w.pts(m1), ...w.pts(m2)])]);
          if (!p || w.inPlane(l, p) || w.facts.has(LP(l, p))) continue;
          changed =
            w.add(LP(l, p), `$${w.L(l)} \\perp ${w.L(m1)}$ và $${w.L(l)} \\perp ${w.L(m2)}$, hai đường cắt nhau tại $${common[0]}$ trong ${w.Pl(p).replace(/^\((.*)\)$/, "$($1)$")}, nên $${w.L(l)} \\perp ${w.Pl(p)}$.`, [LL(l, m1), LL(l, m2)]) || changed;
        }
    if (!changed) break;
  }
}

/** Các bước suy ra một quan hệ, theo thứ tự phụ thuộc, giả thiết gộp vào một dòng đầu. */
function chain(w: World, keys: string[]): string[] {
  const seen = new Set<string>();
  const given: string[] = [];
  const out: string[] = [];
  const visit = (k: string) => {
    if (seen.has(k)) return;
    seen.add(k);
    const f = w.facts.get(k);
    if (!f) return;
    f.deps.forEach(visit);
    if (f.given) given.push(f.tex);
    else out.push(f.tex);
  };
  keys.forEach(visit);
  return [...(given.length ? [`Giả thiết: ${given.join(", ")}.`] : []), ...out];
}

function freeName(w: World, used: Set<string>, prefer: string[]): string {
  for (const n of [...prefer, "H", "K", "E", "F", "N", "Q", "R", "T", "U", "V"]) if (!w.P[n] && !used.has(n)) return n;
  return "X";
}

function foot(p: P3, a: P3, b: P3): P3 {
  const u = sub(b, a);
  return add(a, mul(u, dot(sub(p, a), u) / dot(u, u)));
}
const pointAt = (w: World, p: P3) => w.names.find((n) => dist(w.P[n]!, p) < EPS);

type Ctx = { w: World; fmt: Fmt; extra: Pts; lines: [string, string][] };
const lenOf = (c: Ctx, p: P3, q: P3) => c.fmt.len(dist(p, q));

function pointPlaneDirect(c: Ctx, X: string, plane: string): string[] | null {
  const { w } = c;
  for (const f of w.facts.values()) {
    const [kind, l, p] = f.key.split("|") as [string, string, string];
    if (kind !== "LP" || p !== plane || !w.pts(l).includes(X)) continue;
    const Y = w.pts(l).find((n) => n !== X && w.pts(plane).includes(n));
    if (!Y) continue;
    return [...chain(w, [f.key]), `$${X}${Y} \\perp ${w.Pl(plane)}$ tại $${Y}$ nên $d(${X}, ${w.Pl(plane)}) = ${X}${Y} = ${lenOf(c, w.P[X]!, w.P[Y]!)}$.`];
  }
  return null;
}

function pointPlaneVia(c: Ctx, X: string, plane: string): string[] | null {
  const { w } = c;
  for (const f of w.facts.values()) {
    const [kind, a, b] = f.key.split("|") as [string, string, string];
    if (kind !== "PP" || (a !== plane && b !== plane)) continue;
    const q = a === plane ? b : a;
    if (!w.pts(q).includes(X)) continue;
    const both = w.pts(q).filter((n) => w.pts(plane).includes(n));
    if (both.length < 2) continue;
    const d = w.lineKey(both[0]!, both[1]!)!;
    if (w.pts(d).includes(X)) continue;
    const [U, V] = w.lineName.get(d)!.map((n) => w.P[n]!) as [P3, P3];
    const Hp = foot(w.P[X]!, U, V);
    const same = pointAt(w, Hp);
    const known = same ? w.facts.get(LL(w.lineKey(X, same) ?? "", d)) : undefined;
    const H = known ? same! : freeName(w, new Set(Object.keys(c.extra)), ["H"]);
    if (!known) c.extra[H] = Hp;
    c.lines.push(w.lineName.get(d)! as [string, string], [X, H]);
    const qTex = w.Pl(q).replace(/^\((.*)\)$/, "$($1)$");
    const steps = [
      ...chain(w, known ? [f.key, known.key] : [f.key]),
      known
        ? `Trong ${qTex} có $${X}${H} \\perp ${w.L(d)}$. Vì $${w.Pl(q)} \\perp ${w.Pl(plane)}$ theo giao tuyến $${w.L(d)}$ nên $${X}${H} \\perp ${w.Pl(plane)}$, do đó $d(${X}, ${w.Pl(plane)}) = ${X}${H}$.`
        : `Trong ${qTex}, kẻ $${X}${H} \\perp ${w.L(d)}$ tại $${H}$${same ? ` ($${H}$ trùng với $${same}$)` : ""}. Vì $${w.Pl(q)} \\perp ${w.Pl(plane)}$ theo giao tuyến $${w.L(d)}$ nên $${X}${H} \\perp ${w.Pl(plane)}$, do đó $d(${X}, ${w.Pl(plane)}) = ${X}${H}$.`,
    ];
    // Hai điểm trên giao tuyến tạo với X một tam giác vuông tại X: dùng hệ thức đường cao.
    const on = w.pts(d).filter((n) => n !== H && !c.extra[n]);
    let done = false;
    for (let i = 0; i < on.length && !done; i++)
      for (let j = i + 1; j < on.length && !done; j++) {
        const A = w.P[on[i]!]!, B = w.P[on[j]!]!;
        if (Math.abs(dot(sub(A, w.P[X]!), sub(B, w.P[X]!))) < EPS) {
          steps.push(
            `Tam giác $${X}${on[i]}${on[j]}$ vuông tại $${X}$ có đường cao $${X}${H}$: $\\frac{1}{${X}${H}^2} = \\frac{1}{${X}${on[i]}^2} + \\frac{1}{${X}${on[j]}^2}$ với $${X}${on[i]} = ${lenOf(c, w.P[X]!, A)}$, $${X}${on[j]} = ${lenOf(c, w.P[X]!, B)}$, nên $${X}${H} = ${lenOf(c, w.P[X]!, Hp)}$.`,
          );
          done = true;
        }
      }
    if (!done) {
      const [u, v] = w.lineName.get(d)!;
      const area = len(cross(sub(w.P[u!]!, w.P[X]!), sub(w.P[v!]!, w.P[X]!))) / 2;
      steps.push(`$${X}${H}$ là đường cao của tam giác $${X}${u}${v}$: $${X}${H} = \\frac{2S_{${X}${u}${v}}}{${u}${v}}$ với $S_{${X}${u}${v}} = ${c.fmt.area(area)}$, $${u}${v} = ${lenOf(c, w.P[u!]!, w.P[v!]!)}$, nên $${X}${H} = ${lenOf(c, w.P[X]!, Hp)}$.`);
    }
    return steps;
  }
  return null;
}

function pointPlane(c: Ctx, X: string, plane: string, depth = 0): string[] | null {
  const { w } = c;
  if (w.pts(plane).includes(X)) return [`$${X} \\in ${w.Pl(plane)}$ nên khoảng cách bằng $0$.`];
  const direct = pointPlaneDirect(c, X, plane) ?? pointPlaneVia(c, X, plane);
  if (direct || depth > 0) return direct;
  // Dời điểm: tìm điểm Y tính được khoảng cách, rồi so qua giao điểm của XY với mặt phẳng.
  const pl = w.plane(w.pts(plane))!;
  const candidates = w.names.filter((n) => n !== X && !w.pts(plane).includes(n));
  for (const Y of candidates) {
    const saved = { ...c.extra };
    const savedLines = [...c.lines];
    const inner = pointPlaneDirect(c, Y, plane) ?? pointPlaneVia(c, Y, plane);
    if (!inner) {
      c.extra = saved;
      c.lines = savedLines;
      continue;
    }
    const u = sub(w.P[Y]!, w.P[X]!);
    const denom = dot(pl.n, u);
    if (Math.abs(denom) < EPS) {
      const par = [...w.lines].find((m) => w.inPlane(m, plane) && len(cross(w.dir(m), u)) < EPS);
      if (!par) continue;
      return [`$${X}${Y} \\parallel ${w.L(par)} \\subset ${w.Pl(plane)}$ nên $${X}${Y} \\parallel ${w.Pl(plane)}$ và $d(${X}, ${w.Pl(plane)}) = d(${Y}, ${w.Pl(plane)})$.`, ...inner];
    }
    const t = dot(pl.n, sub(pl.p, w.P[X]!)) / denom;
    const Kp = add(w.P[X]!, mul(u, t));
    const K = pointAt(w, Kp) ?? freeName(w, new Set(Object.keys(c.extra)), ["K"]);
    if (!w.P[K]) c.extra[K] = Kp;
    c.lines.push([X, K]);
    const ratio = dist(w.P[X]!, Kp) / dist(w.P[Y]!, Kp);
    return [
      `Đường thẳng $${X}${Y}$ cắt ${w.Pl(plane).replace(/^\((.*)\)$/, "$($1)$")} tại $${K}$ nên $\\frac{d(${X}, ${w.Pl(plane)})}{d(${Y}, ${w.Pl(plane)})} = \\frac{${X}${K}}{${Y}${K}} = ${c.fmt.num(ratio)}$.`,
      ...inner,
      `Vậy $d(${X}, ${w.Pl(plane)}) = ${c.fmt.num(ratio)}\\cdot d(${Y}, ${w.Pl(plane)}) = ${c.fmt.len(ratio * Math.abs(dot(pl.n, sub(w.P[Y]!, pl.p))))}$.`,
    ];
  }
  return null;
}

function lineLine(c: Ctx, a: string[], b: string[]): string[] | null {
  const { w } = c;
  const la = w.lineKey(a[0]!, a[1]!), lb = w.lineKey(b[0]!, b[1]!);
  if (!la || !lb) return null;
  const ua = w.dir(la);
  for (const [x, y, ux] of [
    [la, lb, ua],
    [lb, la, w.dir(lb)],
  ] as const) {
    for (const q of w.planes) {
      if (!w.inPlane(y, q) || w.inPlane(x, q)) continue;
      if (Math.abs(dot(w.normal(q), ux)) > EPS) continue;
      const par = [...w.lines].find((m) => w.inPlane(m, q) && len(cross(w.dir(m), ux)) < EPS);
      if (!par) continue;
      for (const X of w.pts(x)) {
        const saved = { ...c.extra };
        const savedLines = [...c.lines];
        const sol = pointPlane(c, X, q);
        if (sol) return [`$${w.L(x)} \\parallel ${w.L(par)} \\subset ${w.Pl(q)}$ và ${w.Pl(q).replace(/^\((.*)\)$/, "$($1)$")} chứa $${w.L(y)}$ nên $d(${w.L(la)}, ${w.L(lb)}) = d(${w.L(x)}, ${w.Pl(q)}) = d(${X}, ${w.Pl(q)})$.`, ...sol];
        c.extra = saved;
        c.lines = savedLines;
      }
    }
  }
  return null;
}

const deg = (r: number) => String(Number(((r * 180) / Math.PI).toFixed(2))).replace(".", "{,}");

function lineAngle(c: Ctx, ab: string[], plane: string): string[] | null {
  const { w } = c;
  const l = w.lineKey(ab[0]!, ab[1]!);
  if (!l) return null;
  const lp = w.facts.get(LP(l, plane));
  if (lp) return [...chain(w, [lp.key]), `Vậy góc giữa $${w.L(l)}$ và ${w.Pl(plane).replace(/^\((.*)\)$/, "$($1)$")} bằng $90^\\circ$.`];
  for (const [U, V] of [
    [ab[0]!, ab[1]!],
    [ab[1]!, ab[0]!],
  ] as const) {
    if (!w.pts(plane).includes(U) || w.pts(plane).includes(V)) continue;
    for (const f of w.facts.values()) {
      const [kind, m, p] = f.key.split("|") as [string, string, string];
      if (kind !== "LP" || p !== plane || !w.pts(m).includes(V)) continue;
      const W = w.pts(m).find((n) => n !== V && w.pts(plane).includes(n));
      if (!W) continue;
      if (W === U) return [...chain(w, [f.key]), `Vậy góc bằng $90^\\circ$.`];
      const t = dist(w.P[V]!, w.P[W]!) / dist(w.P[U]!, w.P[W]!);
      c.lines.push([U, W], [V, W]);
      return [
        ...chain(w, [f.key]),
        `$${W}$ là hình chiếu của $${V}$ lên ${w.Pl(plane).replace(/^\((.*)\)$/, "$($1)$")} nên hình chiếu của $${U}${V}$ là $${U}${W}$, góc cần tìm là $\\widehat{${V}${U}${W}}$.`,
        `Tam giác $${V}${W}${U}$ vuông tại $${W}$: $\\tan\\widehat{${V}${U}${W}} = \\frac{${V}${W}}{${U}${W}} = \\frac{${lenOf(c, w.P[V]!, w.P[W]!)}}{${lenOf(c, w.P[U]!, w.P[W]!)}} = ${c.fmt.num(t)}$, nên góc $\\approx ${deg(Math.atan(t))}^\\circ$.`,
      ];
    }
  }
  return null;
}

function planeAngle(c: Ctx, P1: string, P2: string): string[] | null {
  const { w } = c;
  const pp = w.facts.get(PP(P1, P2));
  if (pp) return [...chain(w, [pp.key]), `Vậy góc giữa hai mặt phẳng bằng $90^\\circ$.`];
  const both = w.pts(P1).filter((n) => w.pts(P2).includes(n));
  if (both.length < 2) return null;
  const d = w.lineKey(both[0]!, both[1]!)!;
  const [D1, D2] = w.lineName.get(d)!.map((n) => w.P[n]!) as [P3, P3];
  for (const [p, q] of [
    [P1, P2],
    [P2, P1],
  ] as const) {
    for (const f of w.facts.values()) {
      const [kind, m, pl] = f.key.split("|") as [string, string, string];
      if (kind !== "LP" || pl !== q) continue;
      const X = w.pts(m).find((n) => w.pts(p).includes(n) && !w.pts(d).includes(n));
      const Y = w.pts(m).find((n) => w.pts(q).includes(n));
      if (!X || !Y || w.pts(d).includes(Y)) continue;
      const Ep = foot(w.P[Y]!, D1, D2);
      const same = pointAt(w, Ep);
      const known = same ? w.facts.get(LL(w.lineKey(Y, same) ?? "", d)) : undefined;
      const E = known ? same! : freeName(w, new Set(Object.keys(c.extra)), ["E", "H"]);
      if (!known) c.extra[E] = Ep;
      c.lines.push([X, E], [Y, E], [X, Y]);
      const t = dist(w.P[X]!, w.P[Y]!) / dist(w.P[Y]!, Ep);
      return [
        ...chain(w, known ? [f.key, known.key] : [f.key]),
        `Giao tuyến của ${w.Pl(p).replace(/^\((.*)\)$/, "$($1)$")} và ${w.Pl(q).replace(/^\((.*)\)$/, "$($1)$")} là $${w.L(d)}$. ${known ? `Có $${Y}${E} \\perp ${w.L(d)}$ tại $${E}$.` : `Kẻ $${Y}${E} \\perp ${w.L(d)}$ tại $${E}$${same ? ` ($${E}$ trùng với $${same}$)` : ""}.`}`,
        `$${w.L(d)} \\perp ${X}${Y}$ (vì $${X}${Y} \\perp ${w.Pl(q)}$) và $${w.L(d)} \\perp ${Y}${E}$ nên $${w.L(d)} \\perp (${X}${Y}${E})$, suy ra $${w.L(d)} \\perp ${X}${E}$. Góc giữa hai mặt phẳng là $\\widehat{${X}${E}${Y}}$.`,
        `Tam giác $${X}${Y}${E}$ vuông tại $${Y}$: $\\tan\\widehat{${X}${E}${Y}} = \\frac{${X}${Y}}{${Y}${E}} = \\frac{${lenOf(c, w.P[X]!, w.P[Y]!)}}{${lenOf(c, w.P[Y]!, Ep)}} = ${c.fmt.num(t)}$, nên góc $\\approx ${deg(Math.atan(t))}^\\circ$.`,
      ];
    }
  }
  return null;
}

export type Goal =
  | { kind: "dist-point-plane"; point: string; plane: string[] }
  | { kind: "dist-line-line"; a: string[]; b: string[] }
  | { kind: "angle-line-plane"; line: string[]; plane: string[] }
  | { kind: "angle-plane-plane"; a: string[]; b: string[] };

export type Reasoner = { prove(goal: Goal): Synthetic | null; facts(): string[] };

/** Dựng bộ suy luận cho một hình: điểm, các mặt (để đặt tên đẹp) và giả thiết dạng "SA⊥(ABCD)", "AB⊥BC", "AA'∥BB'". */
export function reasoner(P: Pts, faces: string[][], hypotheses: string[], fmt: Fmt): Reasoner {
  const w = new World(P, faces);
  seed(w, hypotheses);
  saturate(w);
  const named = (ns: string[]) => {
    const k = w.planeKey(ns);
    if (k) w.planeName.set(k, ns);
    return k;
  };
  return {
    prove(goal) {
      const c: Ctx = { w, fmt, extra: {}, lines: [] };
      let steps: string[] | null = null;
      if (goal.kind === "dist-point-plane") {
        const p = named(goal.plane);
        if (p) steps = pointPlane(c, goal.point, p);
      } else if (goal.kind === "dist-line-line") steps = lineLine(c, goal.a, goal.b);
      else if (goal.kind === "angle-line-plane") {
        const p = named(goal.plane);
        if (p) steps = lineAngle(c, goal.line, p);
      } else {
        const a = named(goal.a), b = named(goal.b);
        if (a && b && a !== b) steps = planeAngle(c, a, b);
      }
      return steps ? { steps, extra: c.extra, lines: c.lines } : null;
    },
    facts() {
      return [...w.facts.values()].filter((f) => !f.given && f.key.startsWith("LP")).map((f) => f.tex);
    },
  };
}
