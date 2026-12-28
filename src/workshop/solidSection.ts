/**
 * Thiết diện của hình chóp, lăng trụ khi cắt bởi mặt phẳng qua ba điểm: tìm giao điểm với từng cạnh,
 * sắp thành đa giác, gọi tên như trong sách và tính diện tích.
 */
import { tex, type Built, type P3 } from "./solidSolver.ts";

export type Section = { names: string[]; points: Record<string, P3>; kind: string; area: number; steps: string[] };

const sub = (p: P3, q: P3): P3 => ({ x: p.x - q.x, y: p.y - q.y, z: p.z - q.z });
const add = (p: P3, q: P3): P3 => ({ x: p.x + q.x, y: p.y + q.y, z: p.z + q.z });
const mul = (p: P3, k: number): P3 => ({ x: p.x * k, y: p.y * k, z: p.z * k });
const dot = (u: P3, v: P3) => u.x * v.x + u.y * v.y + u.z * v.z;
const cross = (u: P3, v: P3): P3 => ({ x: u.y * v.z - u.z * v.y, y: u.z * v.x - u.x * v.z, z: u.x * v.y - u.y * v.x });
const len = (u: P3) => Math.hypot(u.x, u.y, u.z);
const KINDS = ["", "", "", "tam giác", "tứ giác", "ngũ giác", "lục giác"];
const FRESH = ["N", "E", "F", "G", "K", "L", "Q", "R", "T", "U", "V", "X", "Y", "Z"];

/** Đọc "A, B, M" hoặc "ABM" thành tên điểm có trong hình. */
export function readCut(text: string): string[] {
  const parts = text.replace(/[()]/g, " ").split(/[,;\s]+/).filter(Boolean);
  if (parts.length === 1) return [...parts[0]!.matchAll(/[A-Z]'?/g)].map((m) => m[0]);
  return parts;
}

export function section(built: Built, all: Record<string, P3>, names: string[], area: (x: number) => string): Section | string {
  if (names.length !== 3) return "Nhập đúng ba điểm xác định mặt phẳng cắt, ví dụ A, B, M.";
  const miss = names.find((n) => !all[n]);
  if (miss) {
    const [u, v] = built.faces[0] ?? ["A", "B"];
    return `Hình chưa có điểm ${miss}. Thêm nó ở ô Điểm phụ, ví dụ "${miss}: trung điểm ${u}${v}".`;
  }
  const [A, B, C] = names.map((n) => all[n]!) as [P3, P3, P3];
  const n = cross(sub(B, A), sub(C, A));
  const scale = Math.max(...Object.values(built.P).map((p) => len(sub(p, A))), 1);
  if (len(n) < 1e-9 * scale * scale) return `Ba điểm ${names.join(", ")} thẳng hàng, không xác định mặt phẳng.`;
  const side = (p: P3) => dot(n, sub(p, A)) / len(n);
  const eps = 1e-9 * scale;
  const edges = new Map<string, [string, string]>();
  for (const f of built.faces) f.forEach((a, i) => {
    const b = f[(i + 1) % f.length]!;
    edges.set([a, b].sort().join("|"), [a, b]);
  });
  const found: { name: string; p: P3 }[] = [];
  const steps: string[] = [];
  const taken = new Set([...Object.keys(all)]);
  const fresh = () => {
    const f = FRESH.find((x) => !taken.has(x)) ?? `X${taken.size}`;
    taken.add(f);
    return f;
  };
  const known = (p: P3) => Object.entries(all).find(([, q]) => len(sub(p, q)) < 1e-7 * scale)?.[0];
  const push = (name: string, p: P3) => {
    if (!found.some((f) => len(sub(f.p, p)) < 1e-7 * scale)) found.push({ name, p });
  };
  const verts = [...new Set(built.faces.flat())];
  const onPlane = verts.filter((v) => Math.abs(side(built.P[v]!)) < eps);
  if (onPlane.length) steps.push(`Mặt phẳng $(${names.join("")})$ đi qua ${onPlane.map((v) => `$${v}$`).join(", ")}.`);
  for (const v of onPlane) push(v, built.P[v]!);
  for (const [U, V] of edges.values()) {
    const su = side(built.P[U]!), sv = side(built.P[V]!);
    if (Math.abs(su) < eps || Math.abs(sv) < eps || su * sv > 0) continue;
    const t = su / (su - sv);
    const X = add(built.P[U]!, mul(sub(built.P[V]!, built.P[U]!), t));
    const name = known(X) ?? fresh();
    push(name, X);
    if (!names.includes(name)) steps.push(`Mặt phẳng cắt cạnh $${U}${V}$ tại $${name}$ với $\\frac{${U}${name}}{${U}${V}} = ${tex(t)}$.`);
    else steps.push(`Cạnh $${U}${V}$ chứa điểm $${name}$ của mặt phẳng.`);
  }
  if (found.length < 3) return "Mặt phẳng chỉ chạm khối tại một điểm hoặc một cạnh, không tạo thiết diện.";
  // Sắp các điểm quanh trọng tâm theo góc trong mặt phẳng cắt.
  const g = mul(found.reduce((s, f) => add(s, f.p), { x: 0, y: 0, z: 0 }), 1 / found.length);
  const e1 = sub(found[0]!.p, g), e2 = cross(n, e1);
  found.sort((a, b) => Math.atan2(dot(sub(a.p, g), e2), dot(sub(a.p, g), e1)) - Math.atan2(dot(sub(b.p, g), e2), dot(sub(b.p, g), e1)));
  // Gọi tên bắt đầu từ điểm đầu tiên người dùng nhập, theo chiều đi qua điểm thứ hai nếu được.
  const start = found.findIndex((f) => f.name === names[0]);
  if (start > 0) found.push(...found.splice(0, start));
  if (found[1]?.name !== names[1] && found[found.length - 1]?.name === names[1]) found.push(...found.splice(1).reverse());
  let s: P3 = { x: 0, y: 0, z: 0 };
  for (let i = 1; i + 1 < found.length; i++) s = add(s, cross(sub(found[i]!.p, found[0]!.p), sub(found[i + 1]!.p, found[0]!.p)));
  const S = len(s) / 2;
  const kind = KINDS[found.length] ?? `đa giác ${found.length} cạnh`;
  const polyName = found.map((f) => f.name).join("");
  // Nhận dạng thêm: hình thang, hình bình hành, hình chữ nhật.
  let shape = kind;
  if (found.length === 4) {
    const [p0, p1, p2, p3] = found.map((f) => f.p) as [P3, P3, P3, P3];
    const par = (a: P3, b: P3) => len(cross(a, b)) < 1e-7 * len(a) * len(b);
    const s01 = sub(p1, p0), s12 = sub(p2, p1), s23 = sub(p3, p2), s30 = sub(p0, p3);
    const pa = par(s01, s23), pb = par(s12, s30);
    if (pa && pb) shape = Math.abs(dot(s01, s12)) < 1e-7 * len(s01) * len(s12) ? "hình chữ nhật" : "hình bình hành";
    else if (pa || pb) shape = "hình thang";
  }
  steps.push(`Thiết diện là ${shape} $${polyName}$, diện tích $S = ${area(S)}$.`);
  return { names: found.map((f) => f.name), points: Object.fromEntries(found.map((f) => [f.name, f.p])), kind: shape, area: S, steps };
}
