/**
 * Hình học của bàn "Nhìn hình không gian": từ tọa độ một khối THPT và một câu hỏi góc hoặc khoảng cách,
 * dựng đúng những gì học sinh vẽ trên giấy (chân đường vuông góc, hình chiếu, giao tuyến, đoạn vuông góc
 * chung) và tìm hướng nhìn làm góc hoặc độ dài hiện đúng kích thước. Tệp này không phụ thuộc React,
 * nên kiểm thử được bằng số.
 */
import type { Built, P3 } from "./solidSolver.ts";

export const sub = (p: P3, q: P3): P3 => ({ x: p.x - q.x, y: p.y - q.y, z: p.z - q.z });
export const add = (p: P3, q: P3): P3 => ({ x: p.x + q.x, y: p.y + q.y, z: p.z + q.z });
export const mul = (p: P3, k: number): P3 => ({ x: p.x * k, y: p.y * k, z: p.z * k });
export const dot = (u: P3, v: P3) => u.x * v.x + u.y * v.y + u.z * v.z;
export const cross = (u: P3, v: P3): P3 => ({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });
export const len = (u: P3) => Math.hypot(u.x, u.y, u.z);
export const unit = (u: P3): P3 => mul(u, 1 / (len(u) || 1));
export const mean = (ps: P3[]): P3 => mul(ps.reduce(add, { x: 0, y: 0, z: 0 }), 1 / (ps.length || 1));
const EPS = 1e-7;

/* ---------- Hướng nhìn ---------- */

/** yaw quay quanh trục đứng Oz, pitch là góc nâng của mắt so với mặt phẳng ngang (radian). */
export type Look = { yaw: number; pitch: number };
export const PITCH_LIMIT = (89.5 * Math.PI) / 180;

/** Véctơ đơn vị từ tâm hình tới mắt. */
export function eyeOf({ yaw, pitch }: Look): P3 {
  return { x: Math.cos(pitch) * Math.sin(yaw), y: -Math.cos(pitch) * Math.cos(yaw), z: Math.sin(pitch) };
}

/** Hướng nhìn ứng với véctơ `dir` (từ tâm tới mắt). */
export function lookFrom(dir: P3): Look {
  const d = unit(dir);
  const pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, Math.asin(Math.max(-1, Math.min(1, d.z)))));
  const flat = Math.hypot(d.x, d.y);
  return { yaw: flat < 1e-9 ? 0 : Math.atan2(d.x, -d.y), pitch };
}

/** Ba trục của màn hình: e hướng về mắt, r sang phải, u lên trên. */
export function screenAxes(look: Look) {
  const e = eyeOf(look);
  const r: P3 = { x: Math.cos(look.yaw), y: Math.sin(look.yaw), z: 0 };
  return { e, r, u: cross(e, r) };
}

/** Đi từ `from` tới `to` theo đường ngắn nhất của yaw, với s chạy từ 0 tới 1. */
export function blend(from: Look, to: Look, s: number): Look {
  let dy = (to.yaw - from.yaw) % (2 * Math.PI);
  if (dy > Math.PI) dy -= 2 * Math.PI;
  if (dy < -Math.PI) dy += 2 * Math.PI;
  const k = s < 0.5 ? 2 * s * s : 1 - (-2 * s + 2) ** 2 / 2;
  return { yaw: from.yaw + dy * k, pitch: from.pitch + (to.pitch - from.pitch) * k };
}

/** Chọn chiều của hướng nhìn sao cho mắt ở phía trên (hoặc phía trước nếu hướng nằm ngang). */
function upward(d: P3): P3 {
  if (Math.abs(d.z) > 1e-6) return d.z < 0 ? mul(d, -1) : d;
  return d.y > 0 ? mul(d, -1) : d;
}

/* ---------- Mặt khuất ---------- */

/** Pháp tuyến hướng ra ngoài của từng mặt (khối lồi). */
export function outward(P: Record<string, P3>, faces: string[][]): P3[] {
  const centre = mean([...new Set(faces.flat())].map((n) => P[n]!));
  return faces.map((f) => {
    const pts = f.map((n) => P[n]!);
    let n = { x: 0, y: 0, z: 0 };
    for (let i = 1; i + 1 < pts.length; i++) n = add(n, cross(sub(pts[i]!, pts[0]!), sub(pts[i + 1]!, pts[0]!)));
    if (dot(n, sub(mean(pts), centre)) < 0) n = mul(n, -1);
    return unit(n);
  });
}

/** Các cạnh của khối, cạnh nào khuất khi nhìn theo `eye` (khuất khi mọi mặt chứa nó quay lưng lại mắt). */
export function edgesSeen(P: Record<string, P3>, faces: string[][], eye: P3): { a: string; b: string; seen: boolean }[] {
  const normals = outward(P, faces);
  const map = new Map<string, { a: string; b: string; seen: boolean }>();
  faces.forEach((f, i) =>
    f.forEach((a, k) => {
      const b = f[(k + 1) % f.length]!;
      const key = [a, b].sort().join("|");
      const edge = map.get(key) ?? { a, b, seen: false };
      edge.seen ||= dot(normals[i]!, eye) > 1e-9;
      map.set(key, edge);
    }),
  );
  return [...map.values()];
}

/* ---------- Lời giải bằng hình ---------- */

export type Role = "given" | "perp" | "proj" | "help";
export type Seg = { a: P3; b: P3; role: Role; step: number };
export type Corner = { v: P3; a: P3; b: P3; step: number };
export type Arg = { kind: "point" | "line" | "plane"; ns: string[] };
export type Visual = {
  kind: "angle" | "distance";
  /** Điểm mới dựng thêm (H, I, K…), có tên để gắn nhãn. */
  points: Record<string, P3>;
  /** Tên các điểm có sẵn được nhắc tới, để hiện nhãn của chúng. */
  named: string[];
  segs: Seg[];
  planes: { pts: P3[]; step: number }[];
  rights: Corner[];
  angle?: Corner;
  /** Lời dẫn từng bước, tiếng Việt và tiếng Anh. Bước cuối nói kết quả. */
  steps: [string, string][];
  /** Hướng nhìn làm góc hoặc độ dài hiện đúng kích thước. */
  view: P3;
  viewHint: [string, string];
};

const FRESH = ["H", "K", "E", "F", "N", "P", "Q", "T", "U", "V", "X", "Y", "Z", "R"];

function planeOf(P: Record<string, P3>, ns: string[]): { p: P3; n: P3 } | null {
  const pts = ns.map((n) => P[n]!);
  for (let i = 1; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++) {
      const n = cross(sub(pts[i]!, pts[0]!), sub(pts[j]!, pts[0]!));
      if (len(n) > EPS) return { p: pts[0]!, n: unit(n) };
    }
  return null;
}

const footOnPlane = (X: P3, pl: { p: P3; n: P3 }) => sub(X, mul(pl.n, dot(sub(X, pl.p), pl.n)));
const footOnLine = (X: P3, A: P3, u: P3) => add(A, mul(u, dot(sub(X, A), u) / dot(u, u)));
const name = (a: Arg) => (a.kind === "plane" ? `(${a.ns.join("")})` : a.ns.join(""));

/** Một hướng vuông góc với n, ưu tiên hướng nằm ngang để vẫn thấy được chiều cao. */
function across(n: P3, prefer?: P3): P3 {
  if (prefer) {
    const w = sub(prefer, mul(n, dot(prefer, n)));
    if (len(w) > EPS) return unit(w);
  }
  const h = cross(n, { x: 0, y: 0, z: 1 });
  return len(h) > EPS ? unit(h) : unit(cross(n, { x: 1, y: 0, z: 0 }));
}

/**
 * Dựng lời giải bằng hình cho một câu hỏi. `P` chứa mọi điểm của khối và điểm phụ, `size` là cỡ hình
 * để chọn độ dài đoạn vẽ thêm, `value` là kết quả đã tính (như "a√6/3" hoặc "45°").
 */
export function visualize(P: Record<string, P3>, args: [Arg, Arg], isAngle: boolean, value: string, size: number): Visual | null {
  const used = new Set(Object.keys(P));
  const points: Record<string, P3> = {};
  const named = new Set<string>([...args[0].ns, ...args[1].ns]);
  /** Tên của điểm p: dùng tên có sẵn nếu trùng, không thì đặt tên mới. */
  const label = (p: P3, prefer: string[] = []): string => {
    for (const [n, q] of Object.entries({ ...P, ...points })) {
      if (len(sub(p, q)) < 1e-6 * Math.max(1, size)) {
        if (P[n]) named.add(n);
        return n;
      }
    }
    const n = [...prefer, ...FRESH].find((x) => !used.has(x))!;
    used.add(n);
    points[n] = p;
    return n;
  };
  const segs: Seg[] = [];
  const planes: Visual["planes"] = [];
  const rights: Corner[] = [];
  const given = (a: Arg) => {
    if (a.kind === "line") segs.push({ a: P[a.ns[0]!]!, b: P[a.ns[1]!]!, role: "given", step: 0 });
    if (a.kind === "plane") planes.push({ pts: a.ns.map((n) => P[n]!), step: 0 });
  };
  args.forEach(given);
  const [x, y] = args;
  const start: [string, string] = isAngle
    ? [`Cần tìm góc giữa ${name(x)} và ${name(y)}.`, `Find the angle between ${name(x)} and ${name(y)}.`]
    : [`Cần tìm khoảng cách giữa ${name(x)} và ${name(y)}.`, `Find the distance between ${name(x)} and ${name(y)}.`];
  const done = (steps: [string, string][], view: P3, viewHint: [string, string], angle?: Corner): Visual => ({
    kind: isAngle ? "angle" : "distance",
    points,
    named: [...named],
    segs,
    planes,
    rights,
    angle,
    steps: [start, ...steps],
    view: upward(unit(view)),
    viewHint,
  });
  const lineOf = (a: Arg) => ({ A: P[a.ns[0]!]!, B: P[a.ns[1]!]!, u: sub(P[a.ns[1]!]!, P[a.ns[0]!]!) });
  /** Kéo dài đoạn AB tới điểm X nếu X nằm ngoài đoạn, vẽ phần kéo dài bằng nét phụ. */
  const extend = (A: P3, B: P3, X: P3, step: number) => {
    const u = sub(B, A);
    const t = dot(sub(X, A), u) / dot(u, u);
    if (t < -1e-6) segs.push({ a: A, b: X, role: "help", step });
    if (t > 1 + 1e-6) segs.push({ a: B, b: X, role: "help", step });
  };
  const right = (v: P3, a: P3, b: P3, step: number) => {
    if (len(sub(a, v)) > EPS && len(sub(b, v)) > EPS) rights.push({ v, a, b, step });
  };

  if (!isAngle) {
    // Quy về khoảng cách từ một điểm: đường // mặt, mặt // mặt.
    const [u, w] = x.kind === "plane" && y.kind !== "plane" ? [y, x] : x.kind === "line" && y.kind === "point" ? [y, x] : [x, y];
    if (u.kind === "point" && w.kind === "point") {
      const A = P[u.ns[0]!]!, B = P[w.ns[0]!]!;
      segs.push({ a: A, b: B, role: "perp", step: 1 });
      return done([[`Khoảng cách là độ dài đoạn ${u.ns[0]}${w.ns[0]} = ${value}.`, `The distance is the length ${u.ns[0]}${w.ns[0]} = ${value}.`]], across(unit(sub(B, A))), ["Nhìn vuông góc với đoạn thẳng.", "Look square-on to the segment."]);
    }
    if (u.kind === "point" && w.kind === "line") {
      const M = P[u.ns[0]!]!, { A, B, u: dir } = lineOf(w);
      const H = footOnLine(M, A, dir);
      const h = label(H);
      extend(A, B, H, 1);
      segs.push({ a: M, b: H, role: "perp", step: 1 });
      right(H, M, len(sub(A, H)) > len(sub(B, H)) ? A : B, 1);
      const n = cross(dir, sub(M, A));
      return done(
        [
          [`Hạ ${u.ns[0]}${h} vuông góc với ${w.ns.join("")} tại ${h}.`, `Drop ${u.ns[0]}${h} perpendicular to ${w.ns.join("")} at ${h}.`],
          [`Khoảng cách là ${u.ns[0]}${h} = ${value}.`, `The distance is ${u.ns[0]}${h} = ${value}.`],
        ],
        len(n) > EPS ? n : across(unit(dir)),
        ["Nhìn thẳng vào mặt phẳng chứa điểm và đường thẳng: góc vuông và độ dài hiện đúng.", "Look square-on to the plane through the point and the line: the right angle and length show true size."],
      );
    }
    const pointToPlane = (Mname: string, w: Arg, lead: [string, string][]) => {
      const pl = planeOf(P, w.ns);
      if (!pl) return null;
      const M = P[Mname]!;
      const H = footOnPlane(M, pl);
      if (len(sub(M, H)) < 1e-6 * Math.max(1, size)) {
        return done([...lead, [`${Mname} nằm trên ${name(w)}, khoảng cách bằng 0.`, `${Mname} lies on ${name(w)}, so the distance is 0.`]], pl.n, ["Nhìn thẳng vào mặt phẳng.", "Look square-on to the plane."]);
      }
      const h = label(H);
      const s = lead.length + 1;
      segs.push({ a: M, b: H, role: "perp", step: s });
      // Góc vuông đặt về phía một đỉnh của mặt phẳng xa H nhất cho dễ nhìn.
      const far = w.ns.map((n) => P[n]!).reduce((a, b) => (len(sub(b, H)) > len(sub(a, H)) ? b : a));
      right(H, M, far, s);
      const toward = sub(mean(w.ns.map((n) => P[n]!)), H);
      return done(
        [
          ...lead,
          [`Hạ ${Mname}${h} vuông góc với ${name(w)}, ${h} là chân đường vuông góc.`, `Drop ${Mname}${h} perpendicular to ${name(w)}; ${h} is the foot.`],
          [`Khoảng cách là ${Mname}${h} = ${value}.`, `The distance is ${Mname}${h} = ${value}.`],
        ],
        across(pl.n, len(toward) > EPS ? toward : undefined),
        ["Nhìn dọc mặt phẳng: mặt phẳng thu lại thành một đường thẳng, đoạn vuông góc hiện đúng độ dài.", "Look along the plane: it shrinks to a line and the perpendicular shows its true length."],
      );
    };
    if (u.kind === "point" && w.kind === "plane") return pointToPlane(u.ns[0]!, w, []);
    if (u.kind === "line" && w.kind === "plane") {
      const pl = planeOf(P, w.ns);
      if (!pl) return null;
      const { u: dir } = lineOf(u);
      if (Math.abs(dot(unit(dir), pl.n)) > 1e-6)
        return done([[`${name(u)} cắt ${name(w)}, khoảng cách bằng 0.`, `${name(u)} meets ${name(w)}, so the distance is 0.`]], across(pl.n), ["Nhìn dọc mặt phẳng.", "Look along the plane."]);
      return pointToPlane(u.ns[0]!, w, [[`${name(u)} song song với ${name(w)}, nên lấy khoảng cách từ ${u.ns[0]}.`, `${name(u)} is parallel to ${name(w)}, so measure from ${u.ns[0]}.`]]);
    }
    if (u.kind === "plane" && w.kind === "plane") {
      const p1 = planeOf(P, u.ns), p2 = planeOf(P, w.ns);
      if (!p1 || !p2) return null;
      if (len(cross(p1.n, p2.n)) > 1e-6)
        return done([[`Hai mặt phẳng cắt nhau, khoảng cách bằng 0.`, `The planes meet, so the distance is 0.`]], cross(p1.n, p2.n), ["Nhìn dọc giao tuyến.", "Look along the line of intersection."]);
      return pointToPlane(w.ns[0]!, u, [[`Hai mặt phẳng song song, nên lấy khoảng cách từ ${w.ns[0]}.`, `The planes are parallel, so measure from ${w.ns[0]}.`]]);
    }
    if (u.kind === "line" && w.kind === "line") {
      const l1 = lineOf(u), l2 = lineOf(w);
      const c = cross(l1.u, l2.u);
      if (len(c) < 1e-9 * len(l1.u) * len(l2.u)) {
        const H = footOnLine(l1.A, l2.A, l2.u);
        const h = label(H);
        extend(l2.A, l2.B, H, 1);
        segs.push({ a: l1.A, b: H, role: "perp", step: 1 });
        right(H, l1.A, l2.B, 1);
        return done(
          [
            [`${name(u)} song song với ${name(w)}. Hạ ${u.ns[0]}${h} vuông góc với ${name(w)}.`, `${name(u)} is parallel to ${name(w)}. Drop ${u.ns[0]}${h} perpendicular to ${name(w)}.`],
            [`Khoảng cách là ${u.ns[0]}${h} = ${value}.`, `The distance is ${u.ns[0]}${h} = ${value}.`],
          ],
          cross(l2.u, sub(l1.A, l2.A)),
          ["Nhìn thẳng vào mặt phẳng chứa hai đường song song.", "Look square-on to the plane of the two parallel lines."],
        );
      }
      const w0 = sub(l1.A, l2.A);
      const a = dot(l1.u, l1.u), b = dot(l1.u, l2.u), cc = dot(l2.u, l2.u), d = dot(l1.u, w0), e = dot(l2.u, w0);
      const den = a * cc - b * b;
      const s = (b * e - cc * d) / den, t = (a * e - b * d) / den;
      const Pp = add(l1.A, mul(l1.u, s)), Qq = add(l2.A, mul(l2.u, t));
      if (len(sub(Pp, Qq)) < 1e-6 * Math.max(1, size)) {
        const I = label(Pp);
        return done([[`${name(u)} và ${name(w)} cắt nhau tại ${I}, khoảng cách bằng 0.`, `${name(u)} and ${name(w)} meet at ${I}, so the distance is 0.`]], c, ["Nhìn thẳng vào mặt phẳng chứa hai đường.", "Look square-on to the plane of the two lines."]);
      }
      const pn = label(Pp, ["P"]), qn = label(Qq, ["Q"]);
      extend(l1.A, l1.B, Pp, 1);
      extend(l2.A, l2.B, Qq, 1);
      segs.push({ a: Pp, b: Qq, role: "perp", step: 1 });
      right(Pp, Qq, len(sub(l1.A, Pp)) > len(sub(l1.B, Pp)) ? l1.A : l1.B, 1);
      right(Qq, Pp, len(sub(l2.A, Qq)) > len(sub(l2.B, Qq)) ? l2.A : l2.B, 1);
      return done(
        [
          [`${name(u)} và ${name(w)} chéo nhau. Đoạn vuông góc chung là ${pn}${qn}: ${pn}${qn} ⊥ ${name(u)} và ${pn}${qn} ⊥ ${name(w)}.`, `${name(u)} and ${name(w)} are skew. Their common perpendicular is ${pn}${qn}: ${pn}${qn} ⊥ ${name(u)} and ${pn}${qn} ⊥ ${name(w)}.`],
          [`Khoảng cách là ${pn}${qn} = ${value}.`, `The distance is ${pn}${qn} = ${value}.`],
        ],
        l1.u,
        [`Nhìn dọc ${name(u)}: ${name(u)} thu thành một điểm, ${pn}${qn} hiện đúng độ dài và vuông góc với ${name(w)}.`, `Look along ${name(u)}: it shrinks to a point, and ${pn}${qn} shows its true length, square to ${name(w)}.`],
      );
    }
    return null;
  }

  // Góc.
  const [u, w] = x.kind === "plane" && y.kind === "line" ? [y, x] : [x, y];
  if (u.kind === "point" || w.kind === "point") return null;
  if (u.kind === "line" && w.kind === "plane") {
    const pl = planeOf(P, w.ns);
    if (!pl) return null;
    const { A, B, u: dir } = lineOf(u);
    const s = Math.abs(dot(unit(dir), pl.n));
    if (s < 1e-6)
      return done([[`${name(u)} song song hoặc nằm trong ${name(w)}, góc bằng 0°.`, `${name(u)} is parallel to or lies in ${name(w)}, so the angle is 0°.`]], across(pl.n), ["Nhìn dọc mặt phẳng.", "Look along the plane."]);
    const I = add(A, mul(dir, dot(sub(pl.p, A), pl.n) / dot(dir, pl.n)));
    const iName = label(I);
    // Điểm trên đường thẳng xa mặt phẳng hơn, để đoạn vuông góc đủ dài.
    const [Xn, X] = Math.abs(dot(sub(A, pl.p), pl.n)) >= Math.abs(dot(sub(B, pl.p), pl.n)) ? [u.ns[0]!, A] : [u.ns[1]!, B];
    if (1 - s < 1e-6) {
      right(I, X, w.ns.map((n) => P[n]!).find((p) => len(sub(p, I)) > EPS) ?? A, 1);
      return done([[`${name(u)} vuông góc với ${name(w)}, góc bằng 90°.`, `${name(u)} is perpendicular to ${name(w)}, so the angle is 90°.`]], across(pl.n), ["Nhìn dọc mặt phẳng.", "Look along the plane."]);
    }
    extend(A, B, I, 1);
    const H = footOnPlane(X, pl);
    const h = label(H);
    segs.push({ a: X, b: H, role: "perp", step: 1 });
    right(H, X, I, 1);
    segs.push({ a: I, b: H, role: "proj", step: 2 });
    const meet: [string, string] = [`${name(u)} cắt ${name(w)} tại ${iName}.`, `${name(u)} meets ${name(w)} at ${iName}.`];
    return done(
      [
        [`${meet[0]} Từ ${Xn} hạ ${Xn}${h} vuông góc với ${name(w)}.`, `${meet[1]} From ${Xn}, drop ${Xn}${h} perpendicular to ${name(w)}.`],
        [`${iName}${h} là hình chiếu của ${name(u)} lên ${name(w)}.`, `${iName}${h} is the projection of ${name(u)} onto ${name(w)}.`],
        [`Góc cần tìm là góc ${Xn}${iName}${h} giữa đường thẳng và hình chiếu của nó: φ = ${value}.`, `The angle is ${Xn}${iName}${h}, between the line and its projection: φ = ${value}.`],
      ],
      cross(sub(X, I), sub(H, I)),
      [`Nhìn thẳng vào mặt phẳng (${Xn}${iName}${h}): góc hiện đúng số đo.`, `Look square-on to plane (${Xn}${iName}${h}): the angle shows its true size.`],
      { v: I, a: X, b: H, step: 3 },
    );
  }
  if (u.kind === "plane" && w.kind === "plane") {
    const p1 = planeOf(P, u.ns), p2 = planeOf(P, w.ns);
    if (!p1 || !p2) return null;
    const D = cross(p1.n, p2.n);
    if (len(D) < 1e-6)
      return done([[`Hai mặt phẳng song song, góc bằng 0°.`, `The planes are parallel, so the angle is 0°.`]], across(p1.n), ["Nhìn dọc mặt phẳng.", "Look along the planes."]);
    const dir = unit(D);
    const d1 = dot(p1.n, p1.p), d2 = dot(p2.n, p2.p), c12 = dot(p1.n, p2.n), dd = dot(D, D);
    const O0 = mul(add(mul(p1.n, d1 - d2 * c12), mul(p2.n, d2 - d1 * c12)), 1 / dd);
    const pts1 = u.ns.map((n) => P[n]!), pts2 = w.ns.map((n) => P[n]!);
    const all = [...pts1, ...pts2];
    // Giao tuyến: dùng cạnh chung nếu hai mặt có hai điểm chung nằm trên đó.
    const onLine = (p: P3) => len(cross(sub(p, O0), dir)) < 1e-6 * Math.max(1, size);
    const shared = [...new Set([...u.ns, ...w.ns])].filter((n) => onLine(P[n]!));
    const ts = all.filter(onLine).map((p) => dot(sub(p, O0), dir));
    let O: P3;
    if (ts.length >= 2) O = add(O0, mul(dir, (Math.min(...ts) + Math.max(...ts)) / 2));
    else O = add(O0, mul(dir, dot(sub(mean(all), O0), dir)));
    const ray = (pts: P3[], n: P3) => {
      let d = cross(n, dir);
      if (dot(sub(mean(pts), O), d) < 0) d = mul(d, -1);
      d = unit(d);
      // Đi theo tia trong mặt phẳng tới mép đa giác (đa giác lồi chứa O trên biên).
      let reach = 0;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]!, q = pts[(i + 1) % pts.length]!;
        const x1 = dot(sub(p, O), dir), y1 = dot(sub(p, O), d), x2 = dot(sub(q, O), dir), y2 = dot(sub(q, O), d);
        if (Math.abs(x1) < 1e-9 && y1 > reach) reach = y1;
        if ((x1 < 0 && x2 > 0) || (x1 > 0 && x2 < 0)) {
          const yy = y1 + ((y2 - y1) * (0 - x1)) / (x2 - x1);
          if (yy > reach) reach = yy;
        }
      }
      // Nếu trên tia có sẵn một điểm của hình (như tâm O của đáy, hay đỉnh S), dừng ở điểm đó như sách vẫn vẽ.
      const n0 = unit(n);
      const hits = Object.values(P).filter((p) => {
        const q = sub(p, O);
        return Math.abs(dot(q, n0)) < 1e-6 * Math.max(1, size) && Math.abs(dot(q, dir)) < 1e-6 * Math.max(1, size) && dot(q, d) > 1e-6 && dot(q, d) <= reach + 1e-6;
      });
      if (hits.length) return hits.reduce((a, b) => (dot(sub(b, O), d) > dot(sub(a, O), d) ? b : a));
      return add(O, mul(d, reach > EPS ? reach : 0.5 * size));
    };
    // Cách của sách: một điểm X có sẵn trong mặt này mà chân đường vuông góc xuống mặt kia cũng là điểm có sẵn.
    // Khi đó chân I của X trên giao tuyến cho góc XIH (định lí ba đường vuông góc).
    const near = (p: P3, q: P3) => len(sub(p, q)) < 1e-6 * Math.max(1, size);
    const inPlane = (p: P3, pl: { p: P3; n: P3 }) => Math.abs(dot(sub(p, pl.p), pl.n)) < 1e-6 * Math.max(1, size);
    let classic: { X: P3; H: P3; first: boolean } | null = null;
    for (const [pa, pb, first] of [[p1, p2, true], [p2, p1, false]] as const) {
      for (const X of Object.values(P)) {
        if (classic || !inPlane(X, pa) || onLine(X)) continue;
        const H = footOnPlane(X, pb);
        if (!onLine(H) && Object.values(P).some((q) => near(q, H))) classic = { X, H, first };
      }
    }
    if (classic) {
      O = add(O0, mul(dir, dot(sub(classic.X, O0), dir)));
      right(classic.H, classic.X, O, 2);
    }
    const E = classic ? (classic.first ? classic.X : classic.H) : ray(pts1, p1.n);
    let F = classic ? (classic.first ? classic.H : classic.X) : ray(pts2, p2.n);
    // Góc giữa hai mặt phẳng không quá 90°: nếu góc nhị diện tù, kéo dài một cạnh sang phía bên kia.
    let flip = false;
    if (dot(sub(E, O), sub(F, O)) < -1e-9) {
      flip = true;
      const back = add(O, mul(sub(O, F), Math.min(1, (0.6 * size) / (len(sub(O, F)) || 1))));
      segs.push({ a: F, b: back, role: "help", step: 2 });
      F = back;
    }
    const oName = label(O, ["I"]), eName = label(E), fName = label(F);
    const line = shared.length >= 2 ? shared.slice(0, 2).join("") : null;
    const half = 0.6 * size;
    segs.push(line ? { a: P[shared[0]!]!, b: P[shared[1]!]!, role: "help", step: 1 } : { a: add(O, mul(dir, -half)), b: add(O, mul(dir, half)), role: "help", step: 1 });
    segs.push({ a: O, b: E, role: "perp", step: 2 }, { a: O, b: F, role: "proj", step: 2 });
    const along = line ? P[shared[0]!]! : add(O, mul(dir, half));
    right(O, E, len(sub(along, O)) > EPS ? along : add(O, mul(dir, half)), 2);
    right(O, F, len(sub(along, O)) > EPS ? along : add(O, mul(dir, half)), 2);
    const cut = line ?? "Δ";
    return done(
      [
        [`Giao tuyến của ${name(u)} và ${name(w)} là ${cut}.`, `${name(u)} and ${name(w)} meet along ${cut}.`],
        [
          `Tại ${oName}, dựng ${oName}${eName} ⊥ ${cut} trong ${name(u)} và ${oName}${fName} ⊥ ${cut} trong ${name(w)}${flip ? " (kéo dài để lấy góc nhọn)" : ""}.`,
          `At ${oName}, draw ${oName}${eName} ⊥ ${cut} in ${name(u)} and ${oName}${fName} ⊥ ${cut} in ${name(w)}${flip ? " (extended to take the acute angle)" : ""}.`,
        ],
        [`Góc giữa hai mặt phẳng là góc ${eName}${oName}${fName}: φ = ${value}.`, `The angle between the planes is ${eName}${oName}${fName}: φ = ${value}.`],
      ],
      dir,
      [`Nhìn dọc giao tuyến ${cut}: hai mặt phẳng thu thành hai đường thẳng, góc giữa chúng hiện đúng số đo.`, `Look along ${cut}: both planes shrink to lines and the angle between them shows its true size.`],
      { v: O, a: E, b: F, step: 3 },
    );
  }
  if (u.kind === "line" && w.kind === "line") {
    const l1 = lineOf(u), l2 = lineOf(w);
    let v = unit(l2.u);
    const a = unit(l1.u);
    if (len(cross(a, v)) < 1e-9)
      return done([[`Hai đường thẳng song song, góc bằng 0°.`, `The lines are parallel, so the angle is 0°.`]], across(a), ["Nhìn vuông góc với hai đường.", "Look square-on to both lines."]);
    if (dot(a, v) < 0) v = mul(v, -1);
    const c = cross(l1.u, l2.u);
    const mix = dot(c, sub(l2.A, l1.A));
    const L = 0.55 * size;
    if (Math.abs(mix) < 1e-9 * Math.max(1, size ** 3)) {
      // Cắt nhau: góc ngay tại giao điểm.
      const w0 = sub(l1.A, l2.A);
      const aa = dot(l1.u, l1.u), b = dot(l1.u, l2.u), cc = dot(l2.u, l2.u), d = dot(l1.u, w0), e = dot(l2.u, w0);
      const s = (b * e - cc * d) / (aa * cc - b * b);
      const I = add(l1.A, mul(l1.u, s));
      const iName = label(I);
      extend(l1.A, l1.B, I, 1);
      extend(l2.A, l2.B, I, 1);
      const far1 = len(sub(l1.A, I)) > len(sub(l1.B, I)) ? l1.A : l1.B;
      let far2 = len(sub(l2.A, I)) > len(sub(l2.B, I)) ? l2.A : l2.B;
      if (dot(sub(far1, I), sub(far2, I)) < 0) far2 = add(I, mul(v, L));
      return done([[`Hai đường thẳng cắt nhau tại ${iName}: góc giữa chúng là góc nhọn tại ${iName}, φ = ${value}.`, `The lines meet at ${iName}: the angle is the acute angle there, φ = ${value}.`]], c, ["Nhìn thẳng vào mặt phẳng chứa hai đường: góc hiện đúng số đo.", "Look square-on to the plane of the lines: the angle shows its true size."], { v: I, a: far1, b: far2, step: 1 });
    }
    const A = l1.A;
    const tip = add(A, mul(v, len(l2.u)));
    const tName = label(tip);
    segs.push({ a: A, b: tip, role: "proj", step: 1 });
    segs.push({ a: l2.A, b: tip, role: "help", step: 1 }, { a: l2.B, b: A, role: "help", step: 1 });
    return done(
      [
        [`${name(u)} và ${name(w)} chéo nhau. Qua ${u.ns[0]} kẻ ${u.ns[0]}${tName} song song và bằng ${name(w)} (tịnh tiến ${name(w)}).`, `${name(u)} and ${name(w)} are skew. Through ${u.ns[0]}, draw ${u.ns[0]}${tName} parallel and equal to ${name(w)} (translate ${name(w)}).`],
        [`Góc giữa hai đường là góc ${u.ns[1]}${u.ns[0]}${tName}: φ = ${value}.`, `The angle between the lines is ${u.ns[1]}${u.ns[0]}${tName}: φ = ${value}.`],
      ],
      c,
      ["Nhìn thẳng vào mặt phẳng chứa hai hướng: góc hiện đúng số đo.", "Look square-on to the plane of both directions: the angle shows its true size."],
      { v: A, a: add(A, mul(a, L)), b: add(A, mul(v, L)), step: 2 },
    );
  }
  return null;
}

/* ---------- Lát cắt song song với đáy ---------- */

export type Slice = { pts: P3[]; ratio: number; pyramid: boolean };

/** Lát cắt song song với đáy ở độ cao t·h (t từ 0 ở đáy tới 1 ở đỉnh hoặc đáy trên). */
export function parallelSlice(built: Built, t: number): Slice {
  const k = Math.max(0, Math.min(1, t));
  const base = built.base.map((n) => built.P[n]!);
  if (built.pyramid) {
    const apex = built.faces.flat().find((n) => !built.base.includes(n))!;
    const S = built.P[apex]!;
    return { pts: base.map((V) => add(V, mul(sub(S, V), k))), ratio: (1 - k) ** 2, pyramid: true };
  }
  return { pts: built.base.map((n) => add(built.P[n]!, mul(sub(built.P[`${n}'`]!, built.P[n]!), k))), ratio: 1, pyramid: false };
}
