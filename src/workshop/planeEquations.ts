/**
 * Phương trình trong mặt phẳng Oxy (lớp 10): điểm, đường thẳng, đường tròn, elip, hypebol, parabol
 * viết như trong sách hoặc dựng từ dữ kiện, rồi trả lời khoảng cách, góc, giao, hình chiếu, đối xứng,
 * vị trí tương đối, tiếp tuyến và các yếu tố của đường conic, kèm lời giải từng bước.
 */
import { constOf, integerize, parseEquation, parsePoly, plainEq, pn, psurd, term, tn, tsurd, type Poly } from "./spaceEquations.ts";

export type V2 = { x: number; y: number };
/** Đường bậc hai A x² + B y² + D x + E y + F = 0 (không có tích xy). */
export type Quad = { A: number; B: number; D: number; E: number; F: number };
export type Shape =
  | { kind: "point"; name: string; p: V2 }
  | { kind: "line"; name: string; n: V2; c: number }
  | { kind: "circle"; name: string; c: V2; R: number; q: Quad }
  | { kind: "ellipse"; name: string; c: V2; a: number; b: number; q: Quad }
  | { kind: "hyperbola"; name: string; c: V2; a: number; b: number; axis: "x" | "y"; q: Quad }
  | { kind: "parabola"; name: string; c: V2; p: number; axis: "x" | "y"; q: Quad };
export type Curve = Extract<Shape, { q: Quad }>;
export type Defined2 = { obj: Shape; steps: string[] };
export type Answer2 = { query: string; label: string; value: string; steps: string[]; extra: Shape[] };

const EPS = 1e-9;
const v = (x: number, y: number): V2 => ({ x, y });
const add = (a: V2, b: V2) => v(a.x + b.x, a.y + b.y);
const sub = (a: V2, b: V2) => v(a.x - b.x, a.y - b.y);
const mul = (a: V2, k: number) => v(a.x * k, a.y * k);
const dot = (a: V2, b: V2) => a.x * b.x + a.y * b.y;
const len = (a: V2) => Math.hypot(a.x, a.y);
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b));
const perp = (a: V2) => v(-a.y, a.x);
const tp = (p: V2) => `(${tn(p.x)};\\ ${tn(p.y)})`;
const pp = (p: V2) => `(${pn(p.x)}; ${pn(p.y)})`;
const bare = (s: string) => s.trim().replace(/^\(\s*/, "").replace(/\s*\)$/, "").trim();
const isCurve = (o: Shape): o is Curve => "q" in o;
const nm = (o: Shape) => (isCurve(o) ? `(${o.name})` : o.name);

/** Phương trình đường thẳng ax + by + c = 0 gọn bằng số nguyên. */
export function lineEq(n: V2, c: number): string {
  const [a, b, d] = integerize([n.x, n.y, c]);
  let s = "";
  for (const [k, name] of [[a!, "x"], [b!, "y"], [d!, ""]] as [number, string][]) s += term(k, name, s === "");
  return `${s || "0"} = 0`;
}
const sq = (n: string, h: number) => (Math.abs(h) < EPS ? `${n}^2` : `(${n} ${h < 0 ? "+" : "-"} ${tn(Math.abs(h))})^2`);
const lin = (n: string, h: number) => (Math.abs(h) < EPS ? n : `(${n} ${h < 0 ? "+" : "-"} ${tn(Math.abs(h))})`);
export function curveEq(o: Curve): string {
  if (o.kind === "circle") return `${sq("x", o.c.x)} + ${sq("y", o.c.y)} = ${tn(o.R * o.R)}`;
  if (o.kind === "ellipse") return `\\frac{${sq("x", o.c.x)}}{${tn(o.a * o.a)}} + \\frac{${sq("y", o.c.y)}}{${tn(o.b * o.b)}} = 1`;
  if (o.kind === "hyperbola")
    return o.axis === "x" ? `\\frac{${sq("x", o.c.x)}}{${tn(o.a * o.a)}} - \\frac{${sq("y", o.c.y)}}{${tn(o.b * o.b)}} = 1` : `\\frac{${sq("y", o.c.y)}}{${tn(o.a * o.a)}} - \\frac{${sq("x", o.c.x)}}{${tn(o.b * o.b)}} = 1`;
  return o.axis === "x" ? `${sq("y", o.c.y)} = ${tn(2 * o.p)}${lin("x", o.c.x)}` : `${sq("x", o.c.x)} = ${tn(2 * o.p)}${lin("y", o.c.y)}`;
}
export function describe2(o: Shape): { tex: string; plain: string } {
  if (o.kind === "point") return { tex: `${o.name}${tp(o.p)}`, plain: `${o.name}${pp(o.p)}` };
  if (o.kind === "line") {
    const t = lineEq(o.n, o.c);
    return { tex: `${o.name}: ${t}`, plain: `${o.name}: ${plainEq(t)}` };
  }
  const t = curveEq(o);
  return { tex: `(${o.name}): ${t}`, plain: `(${o.name}): ${plainEq(t)}` };
}

/** Giá trị của đường bậc hai tại một điểm. */
const qAt = (q: Quad, p: V2) => q.A * p.x * p.x + q.B * p.y * p.y + q.D * p.x + q.E * p.y + q.F;
const qGrad = (q: Quad, p: V2) => v(2 * q.A * p.x + q.D, 2 * q.B * p.y + q.E);
/** Điểm và chỉ phương của đường thẳng ax + by + c = 0. */
function lineParts(o: Extract<Shape, { kind: "line" }>) {
  const u = perp(o.n);
  const P = mul(o.n, -o.c / dot(o.n, o.n));
  return { P, u };
}

function classify(name: string, eq: Poly, src: string): { obj: Shape; steps: string[] } {
  if (Math.abs(eq.get("xy") ?? 0) > EPS) throw new Error(`"${src}" có tích xy, Xưởng hình chỉ đọc đường conic có trục song song với trục tọa độ.`);
  const q: Quad = { A: eq.get("xx") ?? 0, B: eq.get("yy") ?? 0, D: eq.get("x") ?? 0, E: eq.get("y") ?? 0, F: eq.get("") ?? 0 };
  const steps: string[] = [];
  if (Math.abs(q.A) < EPS && Math.abs(q.B) < EPS) {
    if (Math.abs(q.D) < EPS && Math.abs(q.E) < EPS) throw new Error(`"${src}" không có x, y nên không phải đường thẳng.`);
    return { obj: { kind: "line", name, n: v(q.D, q.E), c: q.F }, steps };
  }
  if (Math.abs(q.A) > EPS && Math.abs(q.B) > EPS) {
    const c = v(-q.D / (2 * q.A), -q.E / (2 * q.B));
    const K = q.A * c.x * c.x + q.B * c.y * c.y - q.F; // A(x-h)² + B(y-k)² = K
    if (near(q.A, q.B)) {
      const R2 = K / q.A;
      if (!(R2 > EPS)) throw new Error(`"${src}" có $a^2 + b^2 - c \\le 0$ nên không phải phương trình đường tròn.`);
      steps.push(`Đưa về dạng $x^2 + y^2 - 2ax - 2by + c = 0$: tâm $I${tp(c)}$, $R = \\sqrt{a^2 + b^2 - c} = ${tn(Math.sqrt(R2))}$.`);
      return { obj: { kind: "circle", name, c, R: Math.sqrt(R2), q }, steps };
    }
    const X = K / q.A, Y = K / q.B;
    const canon = Math.abs(c.x) < EPS && Math.abs(c.y) < EPS && Math.abs(K - 1) < 1e-9;
    const how = (what: string) => (canon ? `Phương trình đã ở dạng chính tắc của ${what}.` : `Nhóm bình phương${Math.abs(K - 1) < 1e-9 ? "" : ` rồi chia hai vế cho $${tn(K)}$`} được dạng chính tắc của ${what}.`);
    if (X > EPS && Y > EPS) {
      steps.push(how("elip"));
      return { obj: { kind: "ellipse", name, c, a: Math.sqrt(X), b: Math.sqrt(Y), q }, steps };
    }
    if (X > EPS && Y < -EPS) {
      steps.push(how("hypebol"));
      return { obj: { kind: "hyperbola", name, c, a: Math.sqrt(X), b: Math.sqrt(-Y), axis: "x", q }, steps };
    }
    if (X < -EPS && Y > EPS) {
      steps.push(how("hypebol"));
      return { obj: { kind: "hyperbola", name, c, a: Math.sqrt(Y), b: Math.sqrt(-X), axis: "y", q }, steps };
    }
    throw new Error(`"${src}" không biểu diễn một đường cong thật (vế phải sau khi nhóm bình phương không phù hợp).`);
  }
  if (Math.abs(q.B) > EPS) {
    // B(y - k)² + D x + F' = 0 → (y - k)² = 2p(x - h)
    if (Math.abs(q.D) < EPS) throw new Error(`"${src}" là hai đường thẳng song song hoặc vô nghiệm, không phải parabol.`);
    const k = -q.E / (2 * q.B), rest = q.F - q.B * k * k;
    const p = -q.D / (2 * q.B), h = -rest / q.D;
    steps.push(`Nhóm bình phương theo $y$ được dạng $(y - k)^2 = 2p(x - h)$ của parabol.`);
    return { obj: { kind: "parabola", name, c: v(h, k), p, axis: "x", q }, steps };
  }
  if (Math.abs(q.E) < EPS) throw new Error(`"${src}" là hai đường thẳng song song hoặc vô nghiệm, không phải parabol.`);
  const h = -q.D / (2 * q.A), rest = q.F - q.A * h * h;
  const p = -q.E / (2 * q.A), k = -rest / q.E;
  steps.push(`Nhóm bình phương theo $x$ được dạng $(x - h)^2 = 2p(y - k)$ của parabol.`);
  return { obj: { kind: "parabola", name, c: v(h, k), p, axis: "y", q }, steps };
}
const circleQuad = (c: V2, R: number): Quad => ({ A: 1, B: 1, D: -2 * c.x, E: -2 * c.y, F: c.x * c.x + c.y * c.y - R * R });

const PT = /^([A-Z][A-Za-z0-9']*)\s*\(\s*([^;,)]+)[;,]\s*([^;,)]+)\)$/;
const num = (s: string) => {
  const x = constOf(parsePoly(s, ""));
  if (x === null || !Number.isFinite(x)) throw new Error(`"${s}" không phải là số.`);
  return x;
};

export function parseDefs2(text: string): { defs: Defined2[]; errors: string[] } {
  const defs: Defined2[] = [];
  const errors: string[] = [];
  const find = (raw: string) => defs.find((d) => d.obj.name === bare(raw))?.obj;
  const point = (raw: string): V2 => {
    const o = find(raw);
    if (!o || o.kind !== "point") throw new Error(`Chưa có điểm ${bare(raw)}.`);
    return o.p;
  };
  for (const rawLine of text.split(/\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    try {
      const pm = PT.exec(line.replace(/\s+/g, " "));
      if (pm) {
        if (find(pm[1]!)) throw new Error(`Tên ${pm[1]} đã dùng ở dòng trước.`);
        defs.push({ obj: { kind: "point", name: pm[1]!, p: v(num(pm[2]!), num(pm[3]!)) }, steps: [] });
        continue;
      }
      const m = /^(\(\s*[A-Za-zΔ][\w']*\s*\)|[A-Za-zΔ][\w']*)\s*:\s*(.+)$/u.exec(line);
      if (!m) throw new Error(`Không hiểu dòng "${line}". Viết như A(1; 2), d: 2x - y + 3 = 0, (C): (x - 1)^2 + y^2 = 4, (E): x^2/25 + y^2/9 = 1.`);
      const paren = m[1]!.startsWith("(");
      const name = bare(m[1]!);
      if (find(name)) throw new Error(`Tên ${name} đã dùng ở dòng trước.`);
      const body = m[2]!.trim().replace(/−/g, "-");
      const low = body.toLowerCase().normalize("NFC");
      const steps: string[] = [];
      let obj: Shape;
      if (/^(qua|tâm|tam|đường kính|duong kinh|trung trực|trung truc)\b/.test(low)) {
        const pts = [...body.matchAll(/[A-Z][A-Za-z0-9']*/g)].flatMap((x) => (find(x[0])?.kind === "point" ? [x[0]] : [...x[0].matchAll(/[A-Z]'?/g)].map((y) => y[0]))).filter((n) => find(n)?.kind === "point");
        const refs = [...body.matchAll(/\(?\s*([A-Za-zΔ][\w']*)\s*\)?/gu)].map((x) => find(x[1]!)).filter((o): o is Shape => !!o && o.kind !== "point");
        const target = refs[0];
        const isPerp = /vuông góc|vuong goc|⊥/.test(low), isPar = /song song|\/\/|∥/.test(low);
        if (/^(trung trực|trung truc)/.test(low)) {
          if (pts.length < 2) throw new Error("Đường trung trực cần hai điểm, ví dụ: trung trực AB.");
          const A = point(pts[0]!), B = point(pts[1]!), I = mul(add(A, B), 0.5), n = sub(B, A);
          obj = { kind: "line", name, n, c: -dot(n, I) };
          steps.push(`Trung trực của $${pts[0]}${pts[1]}$ qua trung điểm $I${tp(I)}$, nhận $\\overrightarrow{${pts[0]}${pts[1]}} = ${tp(n)}$ làm pháp tuyến.`);
        } else if (/^(tâm|tam)/.test(low)) {
          const I = point(pts[0] ?? "");
          let R: number;
          const r = /(bán kính|ban kinh|r\s*=)\s*([^,]+)$/i.exec(body);
          if (r) R = num(r[2]!.replace(/^=/, ""));
          else if (pts[1]) {
            R = len(sub(point(pts[1]), I));
            steps.push(`Đường tròn qua $${pts[1]}$ nên $R = ${pts[0]}${pts[1]} = ${tn(R)}$.`);
          } else if (target?.kind === "line") {
            R = Math.abs(dot(target.n, I) + target.c) / len(target.n);
            steps.push(`Đường tròn tiếp xúc $${target.name}$ nên $R = d(${pts[0]}, ${target.name}) = ${tn(R)}$.`);
          } else throw new Error(`Đường tròn tâm ${pts[0] ?? "?"} cần thêm bán kính, một điểm nó đi qua, hoặc đường thẳng nó tiếp xúc.`);
          if (!(R > EPS)) throw new Error("Bán kính phải dương.");
          obj = { kind: "circle", name, c: I, R, q: circleQuad(I, R) };
        } else if (/^(đường kính|duong kinh)/.test(low)) {
          if (pts.length < 2) throw new Error("Đường tròn đường kính cần hai điểm, ví dụ: đường kính AB.");
          const A = point(pts[0]!), B = point(pts[1]!), I = mul(add(A, B), 0.5), R = len(sub(B, A)) / 2;
          obj = { kind: "circle", name, c: I, R, q: circleQuad(I, R) };
          steps.push(`Tâm là trung điểm $I${tp(I)}$ của $${pts[0]}${pts[1]}$, $R = \\frac{${pts[0]}${pts[1]}}{2} = ${tn(R)}$.`);
        } else if (paren) {
          if (pts.length < 3) throw new Error("Đường tròn qua ba điểm cần ba điểm, ví dụ: qua A, B, C.");
          const [A, B, C] = pts.slice(0, 3).map(point) as [V2, V2, V2];
          const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
          if (Math.abs(d) < EPS) throw new Error(`Ba điểm ${pts.slice(0, 3).join(", ")} thẳng hàng, không có đường tròn đi qua.`);
          const s2 = (P: V2) => P.x * P.x + P.y * P.y;
          const I = v((s2(A) * (B.y - C.y) + s2(B) * (C.y - A.y) + s2(C) * (A.y - B.y)) / d, (s2(A) * (C.x - B.x) + s2(B) * (A.x - C.x) + s2(C) * (B.x - A.x)) / d);
          const R = len(sub(A, I));
          obj = { kind: "circle", name, c: I, R, q: circleQuad(I, R) };
          steps.push(`Gọi $(C): x^2 + y^2 - 2ax - 2by + c = 0$. Thay tọa độ ba điểm được hệ ba phương trình bậc nhất, giải ra tâm $I${tp(I)}$, $R = ${tn(R)}$.`);
        } else {
          const A = point(pts[0] ?? "");
          let n: V2;
          const k = /hệ số góc|he so goc|k\s*=/.exec(low) ? /(?:hệ số góc|he so goc|k\s*=)\s*(.+)$/i.exec(body) : null;
          if (k) {
            const kk = num(k[1]!.replace(/^=/, ""));
            n = v(kk, -1);
            steps.push(`Đường thẳng qua $${pts[0]}$ có hệ số góc $k = ${tn(kk)}$: $y = ${tn(kk)}(x ${A.x < 0 ? "+" : "-"} ${tn(Math.abs(A.x))}) ${A.y < 0 ? "-" : "+"} ${tn(Math.abs(A.y))}$.`);
          } else if (pts.length >= 2 && !isPerp && !isPar) {
            const u = sub(point(pts[1]!), A);
            if (len(u) < EPS) throw new Error("Hai điểm trùng nhau.");
            n = perp(u);
            steps.push(`$\\overrightarrow{${pts[0]}${pts[1]}} = ${tp(u)}$ là chỉ phương, nên pháp tuyến là $${tp(n)}$.`);
          } else if (isPerp && target?.kind === "line") {
            n = perp(target.n);
            steps.push(`Vuông góc với $${target.name}$ nên nhận pháp tuyến $${tp(target.n)}$ của $${target.name}$ làm chỉ phương, pháp tuyến là $${tp(n)}$.`);
          } else if (isPar && target?.kind === "line") {
            n = target.n;
            steps.push(`Song song với $${target.name}$ nên có cùng pháp tuyến $${tp(n)}$.`);
          } else throw new Error(`Chưa dựng được đường thẳng "${body}". Thử: qua A, B; qua A vuông góc d; qua A song song d; qua A hệ số góc 2; trung trực AB.`);
          obj = { kind: "line", name, n, c: -dot(n, A) };
        }
      } else if (/t/.test(body) && /[,;]/.test(body) && /x\s*=/.test(body)) {
        const parts = body.split(/[,;]/).map((s) => s.trim()).filter(Boolean);
        const got: Record<string, Poly> = {};
        for (const part of parts) {
          const mm = /^([xy])\s*=\s*(.+)$/.exec(part);
          if (!mm) throw new Error(`Không hiểu "${part}". Viết như x = 1 + 2t.`);
          got[mm[1]!] = parsePoly(mm[2]!, "t");
        }
        if (!got.x || !got.y) throw new Error("Phương trình tham số cần đủ x và y.");
        const P0 = v(got.x.get("") ?? 0, got.y.get("") ?? 0), u = v(got.x.get("t") ?? 0, got.y.get("t") ?? 0);
        if (len(u) < EPS) throw new Error("Véctơ chỉ phương không được bằng 0.");
        const n = perp(u);
        obj = { kind: "line", name, n, c: -dot(n, P0) };
        steps.push(`Chỉ phương $${tp(u)}$ nên pháp tuyến $${tp(n)}$, đi qua $${tp(P0)}$.`);
      } else if (/^y\s*=/.test(body) && !/[²^]/.test(body) && !/y.*y/.test(body.slice(1))) {
        const r = parsePoly(body.replace(/^y\s*=/, ""), "x");
        obj = { kind: "line", name, n: v(r.get("x") ?? 0, -1), c: r.get("") ?? 0 };
      } else {
        const eq = parseEquation(body, "xy");
        if ([...eq.keys()].some((k) => k.length > 2)) throw new Error(`"${body}" có bậc lớn hơn 2.`);
        const r = classify(name, eq, body);
        obj = r.obj;
        steps.push(...r.steps);
        if (obj.kind !== "line" && obj.kind !== "point" && !paren) throw new Error(`Đường cong ${name} nên đặt tên trong ngoặc, như (${name}).`);
      }
      defs.push({ obj, steps });
    } catch (e) {
      errors.push((e as Error).message);
    }
  }
  return { defs, errors };
}

/* ---------- Trả lời câu hỏi ---------- */

const degTex = (deg: number) => (near(deg, Math.round(deg)) ? `= ${Math.round(deg)}^\\circ` : `\\approx ${String(Number(deg.toFixed(2))).replace(".", "{,}")}^\\circ`);
const degPlain = (deg: number) => (near(deg, Math.round(deg)) ? `${Math.round(deg)}°` : `≈ ${String(Number(deg.toFixed(2))).replace(".", ",")}°`);
const subst = (n: V2, p: V2, c: number) => {
  const wrap = (x: number) => (x < -EPS ? `(${tn(x)})` : tn(x));
  let out = "";
  for (const [a, x] of [[n.x, p.x], [n.y, p.y]] as [number, number][]) {
    if (Math.abs(a) < EPS) continue;
    out += `${a < 0 ? (out ? " - " : "-") : out ? " + " : ""}${near(Math.abs(a), 1) ? "" : `${tn(Math.abs(a))}\\cdot `}${wrap(x)}`;
  }
  if (Math.abs(c) > EPS) out += `${c < 0 ? " - " : " + "}${tn(Math.abs(c))}`;
  return out || "0";
};

/** Các yếu tố của đường tròn hoặc đường conic. */
function elements(o: Curve): { steps: string[]; value: string; extra: Shape[] } {
  const steps: string[] = [];
  const extra: Shape[] = [];
  if (o.kind === "circle") {
    steps.push(`Tâm $I${tp(o.c)}$, bán kính $R = ${tn(o.R)}$, chu vi $2\\pi R = ${tn(2 * o.R)}\\pi$, diện tích $\\pi R^2 = ${tn(o.R * o.R)}\\pi$.`);
    extra.push({ kind: "point", name: "I", p: o.c });
    return { steps, value: `tâm I${pp(o.c)}, R = ${pn(o.R)}`, extra };
  }
  if (o.kind === "ellipse") {
    const major = o.a >= o.b ? "x" : "y";
    const A = Math.max(o.a, o.b), B = Math.min(o.a, o.b), c = Math.sqrt(A * A - B * B);
    const f = major === "x" ? [v(o.c.x - c, o.c.y), v(o.c.x + c, o.c.y)] : [v(o.c.x, o.c.y - c), v(o.c.x, o.c.y + c)];
    steps.push(`Bán trục lớn $a = ${tn(A)}$, bán trục nhỏ $b = ${tn(B)}$ (trục lớn theo phương $O${major}$).`, `$c = \\sqrt{a^2 - b^2} = ${tn(c)}$: tiêu điểm $F_1${tp(f[0]!)}$, $F_2${tp(f[1]!)}$, tiêu cự $2c = ${tn(2 * c)}$.`, `Độ dài trục lớn $2a = ${tn(2 * A)}$, trục nhỏ $2b = ${tn(2 * B)}$, tâm sai $e = \\frac{c}{a} = ${tn(c / A)}$.`);
    f.forEach((p, i) => extra.push({ kind: "point", name: `F${i + 1}`, p }));
    return { steps, value: `a = ${pn(A)}, b = ${pn(B)}, c = ${pn(c)}, F1${pp(f[0]!)}, F2${pp(f[1]!)}, e = ${pn(c / A)}`, extra };
  }
  if (o.kind === "hyperbola") {
    const c = Math.hypot(o.a, o.b);
    const f = o.axis === "x" ? [v(o.c.x - c, o.c.y), v(o.c.x + c, o.c.y)] : [v(o.c.x, o.c.y - c), v(o.c.x, o.c.y + c)];
    const slope = o.axis === "x" ? o.b / o.a : o.a / o.b;
    steps.push(`$a = ${tn(o.a)}$, $b = ${tn(o.b)}$, $c = \\sqrt{a^2 + b^2} = ${tn(c)}$: tiêu điểm $F_1${tp(f[0]!)}$, $F_2${tp(f[1]!)}$.`, `Tâm sai $e = \\frac{c}{a} = ${tn(c / o.a)}$, tiệm cận $y ${Math.abs(o.c.y) < EPS ? "" : `${o.c.y < 0 ? "+" : "-"} ${tn(Math.abs(o.c.y))} `}= \\pm ${tn(slope)}${lin("x", o.c.x)}$.`);
    f.forEach((p, i) => extra.push({ kind: "point", name: `F${i + 1}`, p }));
    return { steps, value: `a = ${pn(o.a)}, b = ${pn(o.b)}, c = ${pn(c)}, F1${pp(f[0]!)}, F2${pp(f[1]!)}, e = ${pn(c / o.a)}`, extra };
  }
  const F = o.axis === "x" ? v(o.c.x + o.p / 2, o.c.y) : v(o.c.x, o.c.y + o.p / 2);
  const dir = o.axis === "x" ? `x = ${tn(o.c.x - o.p / 2)}` : `y = ${tn(o.c.y - o.p / 2)}`;
  steps.push(`Tham số tiêu $p = ${tn(o.p)}$: đỉnh $${tp(o.c)}$, tiêu điểm $F${tp(F)}$, đường chuẩn $${dir}$.`);
  extra.push({ kind: "point", name: "F", p: F });
  return { steps, value: `p = ${pn(o.p)}, F${pp(F)}, đường chuẩn ${plainEq(dir)}`, extra };
}

export function ask2(defs: Defined2[], query: string): Answer2 | string {
  const q = query.replace(/[’′`´]/g, "'").trim();
  const m = /^([^(]+?)\s*\((.*)\)\s*$/u.exec(q);
  if (!m) return `Không đọc được câu "${q}". Viết như d(A, d), góc(d1, d2), giao(d, (C)), tiếp tuyến((C), M), yếu tố((E)).`;
  const fn = m[1]!.toLowerCase().normalize("NFC").replace(/\s+/g, " ").trim();
  const args: string[] = [];
  let depth = 0, cur = "";
  for (const ch of m[2]!) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === "," && depth === 0) {
      args.push(cur);
      cur = "";
    } else cur += ch;
  }
  args.push(cur);
  const objs = args.map((a) => defs.find((d) => d.obj.name === bare(a))?.obj);
  const miss = args.find((_, i) => !objs[i]);
  if (miss !== undefined) return `Chưa có ${bare(miss)}. Thêm nó ở ô dữ kiện trước đã.`;
  const steps: string[] = [];
  const extra: Shape[] = [];
  const done = (label: string, value: string): Answer2 => ({ query: q, label, value, steps, extra });

  if (/^(yếu tố|yeu to|tiêu điểm|tieu diem)$/.test(fn)) {
    const o = objs[0]!;
    if (objs.length !== 1 || !isCurve(o)) return "Câu này cần đúng một đường tròn hoặc đường conic, ví dụ yếu tố((E)).";
    const r = elements(o);
    steps.push(...r.steps);
    extra.push(...r.extra);
    return done(`yếu tố(${nm(o)})`, r.value);
  }
  if (objs.length !== 2) return `Câu "${q}" cần đúng hai đối tượng, cách nhau bằng dấu phẩy.`;
  const order = (o: Shape) => ({ point: 0, line: 1 })[o.kind as "point" | "line"] ?? 2;
  const [X, Y] = (order(objs[0]!) <= order(objs[1]!) ? objs : [objs[1], objs[0]]) as [Shape, Shape];

  if (/^(d|kc|khoảng cách|khoang cach)$/.test(fn)) {
    const label = `d(${nm(X)}, ${nm(Y)})`;
    if (X.kind === "point" && Y.kind === "point") {
      const r = len(sub(X.p, Y.p));
      steps.push(`$${X.name}${Y.name} = \\sqrt{(${tn(Y.p.x)} - ${tn(X.p.x)})^2 + (${tn(Y.p.y)} - ${tn(X.p.y)})^2} = ${tn(r)}$.`.replace(/- -/g, "+ "));
      return done(label, pn(r));
    }
    if (X.kind === "point" && Y.kind === "line") {
      const t = dot(Y.n, X.p) + Y.c, r = Math.abs(t) / len(Y.n);
      steps.push(`$d = \\frac{|${subst(Y.n, X.p, Y.c)}|}{\\sqrt{${tn(Y.n.x ** 2)} + ${tn(Y.n.y ** 2)}}} = \\frac{${tn(Math.abs(t))}}{${tn(len(Y.n))}} = ${tn(r)}$.`);
      extra.push({ kind: "point", name: "H", p: sub(X.p, mul(Y.n, t / dot(Y.n, Y.n))) });
      return done(label, pn(r));
    }
    if (X.kind === "line" && Y.kind === "line") {
      if (Math.abs(X.n.x * Y.n.y - X.n.y * Y.n.x) > EPS) {
        steps.push("Hai pháp tuyến không cùng phương: hai đường thẳng cắt nhau, khoảng cách bằng 0.");
        return done(label, "0");
      }
      const { P } = lineParts(X), r = Math.abs(dot(Y.n, P) + Y.c) / len(Y.n);
      steps.push(`Hai đường thẳng song song. Lấy $M${tp(P)} \\in ${X.name}$: $d = d(M, ${Y.name}) = ${tn(r)}$.`);
      return done(label, pn(r));
    }
    if (Y.kind === "circle" && (X.kind === "point" || X.kind === "line")) {
      const dc = X.kind === "point" ? len(sub(X.p, Y.c)) : Math.abs(dot(X.n, Y.c) + X.c) / len(X.n);
      const r = X.kind === "point" ? Math.abs(dc - Y.R) : Math.max(0, dc - Y.R);
      steps.push(`Khoảng cách từ tâm $I${tp(Y.c)}$ đến $${X.name}$ là $${tn(dc)}$, bán kính $R = ${tn(Y.R)}$, nên khoảng cách cần tìm là $${tn(r)}$.`);
      return done(label, pn(r));
    }
    return `Chưa hỗ trợ khoảng cách giữa ${nm(X)} và ${nm(Y)}.`;
  }

  if (/^(góc|goc|angle)$/.test(fn)) {
    if (X.kind !== "line" || Y.kind !== "line") return "Góc chỉ tính giữa hai đường thẳng.";
    const c = Math.abs(dot(X.n, Y.n)) / (len(X.n) * len(Y.n));
    const deg = (Math.acos(Math.min(1, c)) * 180) / Math.PI;
    steps.push(`$\\cos\\varphi = \\frac{|\\vec n_1\\cdot\\vec n_2|}{|\\vec n_1|\\cdot|\\vec n_2|} = \\frac{${tn(Math.abs(dot(X.n, Y.n)))}}{${tn(len(X.n) * len(Y.n))}} = ${tn(c)}$, nên $\\varphi ${degTex(deg)}$.`);
    return done(`góc(${X.name}, ${Y.name})`, degPlain(deg));
  }

  if (/^(giao|giao điểm|giao diem)$/.test(fn)) {
    const label = `giao(${nm(X)}, ${nm(Y)})`;
    if (X.kind === "line" && Y.kind === "line") {
      const D = X.n.x * Y.n.y - X.n.y * Y.n.x;
      if (Math.abs(D) < EPS) {
        const { P } = lineParts(X);
        return done(label, Math.abs(dot(Y.n, P) + Y.c) < EPS ? "hai đường thẳng trùng nhau" : "hai đường thẳng song song, không có giao điểm");
      }
      const M = v((X.n.y * Y.c - Y.n.y * X.c) / D, (Y.n.x * X.c - X.n.x * Y.c) / D);
      steps.push(`Giải hệ $\\begin{cases} ${lineEq(X.n, X.c)} \\\\ ${lineEq(Y.n, Y.c)} \\end{cases}$ (quy tắc Cramer, $D = ${tn(D)}$) được $M${tp(M)}$.`);
      extra.push({ kind: "point", name: "M", p: M });
      return done(label, `M${pp(M)}`);
    }
    if (X.kind === "line" && isCurve(Y)) {
      const { P, u } = lineParts(X);
      // Viết đường thẳng dạng tham số rồi thay vào phương trình đường cong.
      const a2 = Y.q.A * u.x * u.x + Y.q.B * u.y * u.y;
      const b1 = 2 * Y.q.A * P.x * u.x + 2 * Y.q.B * P.y * u.y + Y.q.D * u.x + Y.q.E * u.y;
      const c0 = qAt(Y.q, P);
      steps.push(`Viết $${X.name}$ dạng tham số $x = ${tn(P.x)}${term(u.x, "t", false)},\\ y = ${tn(P.y)}${term(u.y, "t", false)}$ rồi thay vào phương trình $(${Y.name})$.`);
      let ts: number[];
      if (Math.abs(a2) < EPS) {
        steps.push(`Được phương trình bậc nhất $${term(b1, "t", true) || "0t"} ${c0 < 0 ? "-" : "+"} ${tn(Math.abs(c0))} = 0$.`);
        ts = Math.abs(b1) < EPS ? [] : [-c0 / b1];
      } else {
        const D = b1 * b1 - 4 * a2 * c0;
        steps.push(`Được $${term(a2, "t^2", true)} ${b1 < 0 ? "-" : "+"} ${tn(Math.abs(b1))}t ${c0 < 0 ? "-" : "+"} ${tn(Math.abs(c0))} = 0$, $\\Delta = ${tn(D)}$.`);
        ts = D < -EPS ? [] : Math.abs(D) < EPS ? [-b1 / (2 * a2)] : [(-b1 - Math.sqrt(D)) / (2 * a2), (-b1 + Math.sqrt(D)) / (2 * a2)];
      }
      if (!ts.length) {
        steps.push("Vô nghiệm: không có giao điểm.");
        return done(label, "không có giao điểm");
      }
      const pts = ts.map((t) => add(P, mul(u, t)));
      // Tọa độ dạng hữu tỉ ± căn như trong sách: tách phần t = -b/2a và phần ±√Δ/2a.
      const mid = Math.abs(a2) < EPS ? 0 : -b1 / (2 * a2), half = pts.length === 2 ? (ts[1]! - ts[0]!) / 2 : 0;
      const T = (i: number) => {
        const s = pts.length === 2 ? (i === 0 ? -1 : 1) : 0;
        const r0 = add(P, mul(u, Math.abs(a2) < EPS ? ts[0]! : mid));
        return { tex: `(${tsurd(r0.x, s * u.x * half)};\\ ${tsurd(r0.y, s * u.y * half)})`, plain: `(${psurd(r0.x, s * u.x * half)}; ${psurd(r0.y, s * u.y * half)})` };
      };
      pts.forEach((p, i) => extra.push({ kind: "point", name: pts.length === 1 ? "M" : `M${i + 1}`, p }));
      steps.push(pts.length === 1 ? `Một giao điểm $M${T(0).tex}$${Y.kind === "circle" || Y.kind === "ellipse" ? " (tiếp xúc)" : ""}.` : `Hai giao điểm $M_1${T(0).tex}$, $M_2${T(1).tex}$.`);
      if (pts.length === 2) steps.push(`Độ dài dây cung $M_1M_2 = ${tn(len(sub(pts[1]!, pts[0]!)))}$.`);
      return done(label, pts.map((_, i) => `${pts.length === 1 ? "M" : `M${i + 1}`}${T(i).plain}`).join(", ") + (pts.length === 2 ? `, dây cung ${pn(len(sub(pts[1]!, pts[0]!)))}` : ""));
    }
    if (X.kind === "circle" && Y.kind === "circle") {
      const d = len(sub(Y.c, X.c));
      steps.push(`$I_1I_2 = ${tn(d)}$, $R_1 + R_2 = ${tn(X.R + Y.R)}$, $|R_1 - R_2| = ${tn(Math.abs(X.R - Y.R))}$.`);
      if (d < EPS) return done(label, near(X.R, Y.R) ? "hai đường tròn trùng nhau" : "đồng tâm, không cắt nhau");
      if (d > X.R + Y.R + EPS || d < Math.abs(X.R - Y.R) - EPS) return done(label, "không có giao điểm");
      const a = (d * d + X.R * X.R - Y.R * Y.R) / (2 * d), h = Math.sqrt(Math.max(0, X.R * X.R - a * a));
      const e = mul(sub(Y.c, X.c), 1 / d), H = add(X.c, mul(e, a));
      const pts = h < 1e-9 ? [H] : [add(H, mul(perp(e), h)), sub(H, mul(perp(e), h))];
      steps.push(`Trừ hai phương trình được trục đẳng phương, rồi giải với một đường tròn: ${pts.map((p, i) => `$M_${i + 1}${tp(p)}$`).join(", ")}.`);
      pts.forEach((p, i) => extra.push({ kind: "point", name: `M${i + 1}`, p }));
      return done(label, pts.map((p, i) => `M${i + 1}${pp(p)}`).join(", "));
    }
    return `Chưa hỗ trợ giao của ${nm(X)} và ${nm(Y)}.`;
  }

  if (/^(chiếu|chieu|hc|hình chiếu|hinh chieu|đối xứng|doi xung|đx|dx)$/.test(fn)) {
    const sym = /^(đối xứng|doi xung|đx|dx)$/.test(fn);
    if (X.kind !== "point" || Y.kind !== "line") return "Câu này cần một điểm và một đường thẳng.";
    const t = -(dot(Y.n, X.p) + Y.c) / dot(Y.n, Y.n), H = add(X.p, mul(Y.n, t));
    steps.push(`Đường thẳng qua $${X.name}$ vuông góc $${Y.name}$: $x = ${tn(X.p.x)}${term(Y.n.x, "t", false)},\\ y = ${tn(X.p.y)}${term(Y.n.y, "t", false)}$. Thay vào $${Y.name}$ được $t = ${tn(t)}$, hình chiếu $H${tp(H)}$.`);
    extra.push({ kind: "point", name: "H", p: H });
    if (!sym) return done(`chiếu(${X.name}, ${Y.name})`, `H${pp(H)}`);
    const A2 = sub(mul(H, 2), X.p);
    steps.push(`$H$ là trung điểm của $${X.name}${X.name}'$ nên $${X.name}' = 2H - ${X.name} = ${tp(A2)}$.`);
    extra.push({ kind: "point", name: `${X.name}'`, p: A2 });
    return done(`đối xứng(${X.name}, ${Y.name})`, `${X.name}'${pp(A2)}`);
  }

  if (/^(vị trí|vi tri|vt)$/.test(fn)) {
    const label = `vị trí(${nm(X)}, ${nm(Y)})`;
    if (X.kind === "line" && Y.kind === "line") {
      const D = X.n.x * Y.n.y - X.n.y * Y.n.x;
      if (Math.abs(D) > EPS) return done(label, Math.abs(dot(X.n, Y.n)) < EPS ? "vuông góc" : "cắt nhau");
      return done(label, Math.abs(dot(Y.n, lineParts(X).P) + Y.c) < EPS ? "trùng nhau" : "song song");
    }
    if (X.kind === "line" && Y.kind === "circle") {
      const d = Math.abs(dot(X.n, Y.c) + X.c) / len(X.n);
      steps.push(`$d(I, ${X.name}) = ${tn(d)}$, $R = ${tn(Y.R)}$.`);
      return done(label, near(d, Y.R) ? "tiếp xúc" : d < Y.R ? "cắt nhau tại hai điểm" : "không cắt nhau");
    }
    if (X.kind === "circle" && Y.kind === "circle") {
      const d = len(sub(Y.c, X.c));
      steps.push(`$I_1I_2 = ${tn(d)}$, $R_1 + R_2 = ${tn(X.R + Y.R)}$, $|R_1 - R_2| = ${tn(Math.abs(X.R - Y.R))}$.`);
      return done(label, d < EPS && near(X.R, Y.R) ? "trùng nhau" : near(d, X.R + Y.R) ? "tiếp xúc ngoài" : near(d, Math.abs(X.R - Y.R)) ? "tiếp xúc trong" : d > X.R + Y.R ? "ngoài nhau" : d < Math.abs(X.R - Y.R) ? "đựng nhau" : "cắt nhau tại hai điểm");
    }
    if (X.kind === "point" && isCurve(Y)) {
      const val = qAt(Y.q, X.p) * Math.sign(Y.q.A || Y.q.B);
      steps.push(`Thay tọa độ $${X.name}$ vào vế trái phương trình $(${Y.name})$ (dạng $\\dots = 0$) được $${tn(qAt(Y.q, X.p))}$.`);
      if (Math.abs(val) < EPS) return done(label, "điểm nằm trên đường");
      if (Y.kind === "circle" || Y.kind === "ellipse") return done(label, val < 0 ? "điểm nằm trong" : "điểm nằm ngoài");
      return done(label, "điểm không nằm trên đường");
    }
    if (X.kind === "point" && Y.kind === "line") return done(label, Math.abs(dot(Y.n, X.p) + Y.c) < EPS ? "điểm thuộc đường thẳng" : "điểm không thuộc đường thẳng");
    return `Chưa hỗ trợ vị trí của ${nm(X)} và ${nm(Y)}.`;
  }

  if (/^(tiếp tuyến|tiep tuyen)$/.test(fn)) {
    const C = [X, Y].find(isCurve);
    const M = [X, Y].find((o) => o.kind === "point") as Extract<Shape, { kind: "point" }> | undefined;
    const L = [X, Y].find((o) => o.kind === "line") as Extract<Shape, { kind: "line" }> | undefined;
    if (!C || (!M && !L)) return "Tiếp tuyến cần một đường tròn hoặc conic, cùng một điểm (tiếp điểm hoặc điểm ngoài) hoặc một đường thẳng để song song.";
    const label = `tiếp tuyến(${nm(C)}, ${(M ?? L)!.name})`;
    if (M && Math.abs(qAt(C.q, M.p)) < 1e-7 * Math.max(1, Math.abs(C.q.F))) {
      const n = qGrad(C.q, M.p);
      const eq = lineEq(n, -dot(n, M.p));
      steps.push(C.kind === "circle" ? `$${M.name}$ nằm trên đường tròn: tiếp tuyến vuông góc bán kính, nhận $\\overrightarrow{I${M.name}} = ${tp(sub(M.p, C.c))}$ làm pháp tuyến: $${eq}$.` : `$${M.name}$ nằm trên đường cong. Tiếp tuyến tại $${M.name}${tp(M.p)}$ (phân đôi tọa độ): $${eq}$.`);
      extra.push({ kind: "line", name: "Δ", n, c: -dot(n, M.p) });
      return done(label, plainEq(eq));
    }
    if (C.kind !== "circle") return M ? `Điểm ${M.name} không nằm trên (${C.name}); tiếp tuyến qua điểm ngoài chỉ hỗ trợ với đường tròn.` : "Tiếp tuyến song song chỉ hỗ trợ với đường tròn.";
    // Đường tròn: tiếp tuyến song song với L, hoặc đi qua điểm ngoài M.
    const lines: { n: V2; c: number }[] = [];
    if (L) {
      const base = -dot(L.n, C.c);
      for (const s of [1, -1]) lines.push({ n: L.n, c: base + s * C.R * len(L.n) });
      steps.push(`Tiếp tuyến song song $${L.name}$ có dạng $${lineEq(L.n, 0).replace("= 0", "")}+ m = 0$ ($m \\ne ${tn(L.c)}$). Điều kiện $d(I, \\Delta) = R$ cho hai giá trị $m$.`);
    } else {
      const d = len(sub(M!.p, C.c));
      if (d < C.R - EPS) return done(label, `điểm ${M!.name} nằm trong đường tròn, không có tiếp tuyến qua nó`);
      const w = sub(M!.p, C.c), beta = Math.acos(C.R / d), ang = Math.atan2(w.y, w.x);
      for (const s of [1, -1]) {
        const T = add(C.c, mul(v(Math.cos(ang + s * beta), Math.sin(ang + s * beta)), C.R));
        const n = sub(T, C.c);
        lines.push({ n, c: -dot(n, T) });
        extra.push({ kind: "point", name: `T${s === 1 ? 1 : 2}`, p: T });
      }
      steps.push(`Gọi $\\Delta: a(x - ${tn(M!.p.x)}) + b(y - ${tn(M!.p.y)}) = 0$ qua $${M!.name}$. Điều kiện $d(I, \\Delta) = R$ cho hai tiếp tuyến; tiếp điểm $T_1$, $T_2$. Độ dài tiếp tuyến $${M!.name}T = \\sqrt{${M!.name}I^2 - R^2} = ${tn(Math.sqrt(d * d - C.R * C.R))}$.`);
    }
    const eqs = L
      ? lines.map((_l, i) => {
          // m = m0 ± R·|n| viết bằng căn thức.
          const [a, b] = integerize([L.n.x, L.n.y]);
          const f = Math.abs(L.n.x) > 1e-9 ? a! / L.n.x : b! / L.n.y;
          const m0 = -dot(L.n, C.c) * f, m1 = (i === 0 ? 1 : -1) * C.R * Math.hypot(L.n.x, L.n.y) * f;
          const head = lineEq(v(a!, b!), 0).replace(" = 0", "");
          const k = tsurd(m0, m1);
          return Math.abs(m0 + m1) < 1e-12 ? `${head} = 0` : `${head} ${k.startsWith("-") ? `- ${k.slice(1)}` : `+ ${k}`} = 0`.replace(/\+ (\S+) - /, "+ $1 - ");
        })
      : lines.map((l) => lineEq(l.n, l.c));
    steps.push(`Hai tiếp tuyến: $${eqs[0]}$ và $${eqs[1]}$.`);
    lines.forEach((l, i) => extra.push({ kind: "line", name: `Δ${i + 1}`, n: l.n, c: l.c }));
    return done(label, eqs.map(plainEq).join("; "));
  }

  return `Chưa hiểu câu hỏi "${fn}". Dùng: d, góc, giao, chiếu, đối xứng, vị trí, tiếp tuyến, yếu tố.`;
}

export const OXY_PRESETS: { label: string; defs: string; questions: string }[] = [
  {
    label: "Đường thẳng",
    defs: "A(2; 4)\nB(4; -2)\nd: 3x - 4y + 5 = 0\nAB: qua A, B\nΔ: qua A vuông góc d",
    questions: "d(A, d)\ngóc(d, AB)\ngiao(d, AB)\nchiếu(B, d)\nđối xứng(B, d)\nvị trí(d, Δ)",
  },
  {
    label: "Đường tròn",
    defs: "(C): x^2 + y^2 - 4x + 2y - 4 = 0\nd: x - y + 1 = 0\nM(5; -1)\nA(5; 3)",
    questions: "yếu tố((C))\ngiao(d, (C))\nvị trí(d, (C))\ntiếp tuyến((C), M)\ntiếp tuyến((C), A)\ntiếp tuyến((C), d)",
  },
  {
    label: "Đường tròn qua ba điểm",
    defs: "A(1; 2)\nB(5; 2)\nC(1; -3)\n(T): qua A, B, C\n(K): tâm A tiếp xúc BC",
    questions: "yếu tố((T))\nvị trí((T), (K))",
  },
  {
    label: "Elip, hypebol, parabol",
    defs: "(E): x^2/25 + y^2/9 = 1\n(H): x^2/16 - y^2/9 = 1\n(P): y^2 = 8x\nd: y = x - 2\nM(4; 9/5)",
    questions: "yếu tố((E))\nyếu tố((H))\nyếu tố((P))\ngiao(d, (P))\ntiếp tuyến((E), M)",
  },
];
