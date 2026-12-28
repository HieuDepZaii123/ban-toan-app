/**
 * Mặt cầu ngoại tiếp hình chóp, lăng trụ: tìm tâm, bán kính, và viết lời giải theo cách dựng quen
 * thuộc của từng dạng (trục đường tròn đáy, hai điểm nhìn một đoạn dưới góc vuông, giao các đường chéo).
 * Số liệu luôn được kiểm lại bằng tọa độ, nên lời giải không bao giờ nói sai tâm.
 */
import type { Built, P3 } from "./solidSolver.ts";

type Fmt = (x: number, power: number) => string;

export type Sphere = { name: string; center: P3; R: number; steps: string[] };

const sub = (p: P3, q: P3): P3 => ({ x: p.x - q.x, y: p.y - q.y, z: p.z - q.z });
const dot = (u: P3, v: P3) => u.x * v.x + u.y * v.y + u.z * v.z;
const cross = (u: P3, v: P3): P3 => ({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });
const len = (u: P3) => Math.hypot(u.x, u.y, u.z);
const midpoint = (p: P3, q: P3): P3 => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2, z: (p.z + q.z) / 2 });

/** Tâm mặt cầu qua bốn điểm không đồng phẳng, giải hệ 2(Xi − X0)·I = |Xi|² − |X0|². */
function through(ps: P3[]): P3 | null {
  const [a, b, c, d] = ps as [P3, P3, P3, P3];
  const u = sub(b, a), v = sub(c, a), w = sub(d, a);
  const det = dot(u, cross(v, w));
  if (Math.abs(det) < 1e-12) return null;
  const k = (p: P3) => (dot(p, p) - dot(a, a)) / 2;
  const [ku, kv, kw] = [k(b), k(c), k(d)];
  const x = cross(v, w), y = cross(w, u), z = cross(u, v);
  return {
    x: (ku * x.x + kv * y.x + kw * z.x) / det,
    y: (ku * x.y + kv * y.y + kw * z.y) / det,
    z: (ku * x.z + kv * y.z + kw * z.z) / det,
  };
}

/** Tìm tâm cách đều mọi đỉnh của khối; trả null nếu khối không nội tiếp được mặt cầu. */
export function sphereCenter(pts: P3[]): P3 | null {
  for (let i = 1; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++)
      for (let k = j + 1; k < pts.length; k++) {
        const c = through([pts[0]!, pts[i]!, pts[j]!, pts[k]!]);
        if (!c) continue;
        const R = len(sub(pts[0]!, c));
        const scale = Math.max(...pts.map((p) => len(sub(p, pts[0]!))));
        return pts.every((p) => Math.abs(len(sub(p, c)) - R) < 1e-7 * scale) ? c : null;
      }
  return null;
}

const free = (taken: Record<string, P3>, wanted: string[]) => wanted.find((n) => !taken[n]) ?? "Ω";

export function circumsphere(shapeId: string, built: Built, all: Record<string, P3>, f: Fmt): Sphere | string {
  const names = [...new Set(built.faces.flat())];
  const P = built.P;
  const center = sphereCenter(names.map((n) => P[n]!));
  if (!center) return "Các đỉnh của khối này không cùng nằm trên một mặt cầu, nên khối không có mặt cầu ngoại tiếp.";
  const R = len(sub(P[names[0]!]!, center));
  const name = free(all, ["I", "J", "T"]);
  const K = free({ ...all, [name]: center }, ["K", "N", "E"]);
  const steps: string[] = [];
  const same = (p: P3) => len(sub(p, center)) < 1e-7 * (R || 1);

  if ((shapeId === "chop-deu-4" || shapeId === "chop-deu-3") && P.O && P.S) {
    const sa = len(sub(P.S, P.A!)), so = len(sub(P.S, P.O)), ao = len(sub(P.A!, P.O));
    steps.push(
      `Hình chóp đều nên $O$ là tâm đường tròn ngoại tiếp đáy, và $SO$ vuông góc với đáy tại $O$. Mọi điểm trên đường thẳng $SO$ đều cách đều các đỉnh đáy, nên tâm $${name}$ của mặt cầu nằm trên $SO$.`,
      `Trong mặt phẳng $(SAO)$, kẻ đường trung trực của $SA$ qua trung điểm $${K}$ của $SA$, cắt $SO$ tại $${name}$. Khi đó $${name}S = ${name}A$ nên $${name}$ cách đều mọi đỉnh.`,
      `Hai tam giác vuông $S${K}${name}$ và $SOA$ có chung góc $S$ nên đồng dạng: $\\frac{S${name}}{SA} = \\frac{S${K}}{SO}$, suy ra $R = S${name} = \\frac{SA^2}{2SO}$.`,
      `$AO = ${f(ao, 1)}$, $SO = ${f(so, 1)}$, $SA = \\sqrt{AO^2 + SO^2} = ${f(sa, 1)}$, nên $R = ${f(R, 1)}$.`,
    );
    if (R > so + 1e-9) steps.push(`Vì $R > SO$, tâm $${name}$ nằm trên tia đối của tia $OS$, tức là ở dưới mặt đáy.`);
  } else if ((shapeId === "chop-vuong-hcn" || shapeId === "chop-vuong-tg") && P.S && P.C && same(midpoint(P.S, P.C))) {
    const rect = shapeId === "chop-vuong-hcn";
    steps.push(
      `$SA \\perp ${rect ? "(ABCD)" : "(ABC)"}$ nên $SA \\perp AC$: điểm $A$ nhìn $SC$ dưới góc vuông.`,
      `$BC \\perp AB$ và $BC \\perp SA$ nên $BC \\perp (SAB)$, suy ra $BC \\perp SB$: điểm $B$ nhìn $SC$ dưới góc vuông.`,
    );
    if (rect) steps.push(`Tương tự $CD \\perp AD$ và $CD \\perp SA$ nên $CD \\perp (SAD)$, suy ra $CD \\perp SD$: điểm $D$ nhìn $SC$ dưới góc vuông.`);
    steps.push(
      `Các điểm ${rect ? "$A$, $B$, $D$" : "$A$, $B$"} cùng nhìn $SC$ dưới góc vuông, nên mặt cầu ngoại tiếp có đường kính $SC$, tâm $${name}$ là trung điểm $SC$.`,
      `$SC = \\sqrt{SA^2 + AC^2} = ${f(2 * R, 1)}$, nên $R = \\frac{SC}{2} = ${f(R, 1)}$.`,
    );
  } else if (shapeId === "hop" && P["A'"] && P.C && same(midpoint(P["A'"], P.C))) {
    steps.push(
      `Các đường chéo $A'C$, $AC'$, $BD'$, $B'D$ của hình hộp chữ nhật bằng nhau và cắt nhau tại trung điểm $${name}$ của mỗi đường, nên $${name}$ cách đều tám đỉnh.`,
      `$A'C = \\sqrt{AB^2 + AD^2 + AA'^2} = ${f(2 * R, 1)}$, nên $R = \\frac{A'C}{2} = ${f(R, 1)}$.`,
    );
  } else if (shapeId === "lang-tru-deu-3" && P.A && P["A'"]) {
    const g = { x: (P.A.x + P.B!.x + P.C!.x) / 3, y: (P.A.y + P.B!.y + P.C!.y) / 3, z: P.A.z };
    const ga = len(sub(P.A, g)), h = len(sub(P["A'"], P.A));
    steps.push(
      `Gọi $G$, $G'$ là tâm hai đáy. $GG'$ vuông góc với hai đáy, nên mọi điểm trên $GG'$ cách đều $A$, $B$, $C$ và cách đều $A'$, $B'$, $C'$.`,
      `Tâm $${name}$ là điểm trên $GG'$ cách đều $A$ và $A'$, tức là trung điểm $GG'$.`,
      `$GA = \\frac{a\\sqrt3}{3} = ${f(ga, 1)}$, $${name}G = \\frac{AA'}{2} = ${f(h / 2, 1)}$, nên $R = \\sqrt{GA^2 + ${name}G^2} = ${f(R, 1)}$.`,
    );
  } else {
    steps.push(`Tâm $${name}(x;\\ y;\\ z)$ cách đều các đỉnh: giải hệ $${name}A^2 = ${name}B^2 = \\dots$ theo tọa độ, được $R = ${f(R, 1)}$.`);
  }
  steps.push(`Diện tích mặt cầu $S = 4\\pi R^2 = ${f(4 * R * R, 2)}\\pi$, thể tích khối cầu $V = \\frac{4}{3}\\pi R^3 = ${f((4 * R ** 3) / 3, 3)}\\pi$.`);
  return { name, center, R, steps };
}
