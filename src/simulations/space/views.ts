/**
 * Mô hình 3D cho bốn mô phỏng khái niệm: hàm hợp, giới hạn và khả vi, vi phân, vectơ cơ sở.
 */
import type { Lang } from "../../lib/math.ts";
import { points, task, workshop, type Frame } from "./model.ts";

export const viewIds = ["compose", "limits", "differential", "basis"] as const;
export type ViewId = (typeof viewIds)[number];

export function isView(id: string): id is ViewId {
  return (viewIds as readonly string[]).includes(id);
}

const cubic = (x: number) => x ** 3 - 3 * x;
const outer = [(u: number) => Math.abs(u), (u: number) => u * u, (u: number) => 2 ** u];
const outerName = ["|u|", "u²", "2ᵘ"];

/** Số nghiệm của x³ − 3x = u. */
function cubicCount(u: number): number {
  return Math.abs(u) < 2 ? 3 : Math.abs(u) === 2 ? 2 : 1;
}

function composeCount(kind: number, m: number): number {
  const us = kind === 0 ? (m === 0 ? [0] : [m, -m]) : kind === 1 ? (m === 0 ? [0] : [Math.sqrt(m), -Math.sqrt(m)]) : m > 0 ? [Math.log2(m)] : [];
  return us.reduce((sum, u) => sum + cubicCount(u), 0);
}

const slopeFns = [(x: number) => Math.abs(x), (x: number) => x * x, (x: number) => Math.sqrt(Math.abs(x))];
const slopeNames = ["|x|", "x²", "√|x|"];

export function views(id: ViewId, a: number, b: number, lang: Lang): Frame {
  const { frame, t, box, ball, path, rod } = workshop(lang);
  switch (id) {
    case "compose": {
      const kind = b - 1, m = a, g = outer[kind]!;
      const scale = kind === 0 ? 1 : 0.5;
      path(points(61, (i) => { const x = -2.2 + (4.4 * i) / 60; return [x, scale * Math.min(8, g(cubic(x))), 0]; }), "jade", 0.05);
      path(points(61, (i) => { const x = -2.2 + (4.4 * i) / 60; return [x, 0.5 * Math.max(-4.5, Math.min(4.5, cubic(x))), -0.8]; }), "slate", 0.03);
      box(0, scale * m, 0, 4.6, 0.04, 0.9, "gold");
      box(0, -0.06, -0.4, 4.6, 0.08, 1.8, "mist");
      return frame(
        t(
          `Đường xanh là g(f(x)) với f(x) = x³ − 3x và g(u) = ${outerName[kind]}, đường xám phía sau là f. Tấm vàng nằm ở mức m = ${m}.`,
          `The green curve is g(f(x)) with f(x) = x³ − 3x and g(u) = ${outerName[kind]}; the grey one behind is f. The gold sheet sits at level m = ${m}.`,
        ),
        task(
          t("Phương trình g(f(x)) = m có bao nhiêu nghiệm thực?", "How many real solutions does g(f(x)) = m have?"),
          composeCount(kind, m),
          t("Giải g(u) = m trước, rồi đếm nghiệm của x³ − 3x = u cho từng u.", "Solve g(u) = m first, then count solutions of x³ − 3x = u for each u."),
          `g(u) = ${m} → x³ − 3x = u`,
        ),
        task(
          t("Tại x = 1, g(f(x)) bằng bao nhiêu?", "What is g(f(x)) at x = 1?"),
          g(cubic(1)),
          t("Tính f(1) = −2 trước, rồi đưa vào g.", "Work out f(1) = −2 first, then feed it into g."),
          `g(f(1)) = g(−2)`,
        ),
      );
    }
    case "limits": {
      const kind = a - 1, h = b / 10, fn = slopeFns[kind]!;
      path(points(81, (i) => { const x = -2 + i / 20; return [x, Math.min(2.5, fn(x)), 0]; }), "jade", 0.05);
      ball([0, fn(0), 0], 0.1, "slate");
      ball([h, fn(h), 0], 0.11, "coral");
      ball([-h, fn(-h), 0], 0.11, "coral");
      rod([0, fn(0), 0], [h, fn(h), 0], "gold", 0.035);
      rod([-h, fn(-h), 0], [0, fn(0), 0], "blue", 0.035);
      box(0, -0.06, 0, 4.4, 0.08, 1, "mist");
      const right = (fn(h) - fn(0)) / h, left = (fn(0) - fn(-h)) / h;
      return frame(
        t(
          `Đồ thị y = ${slopeNames[kind]}. Thanh vàng nối (0; f(0)) với điểm bên phải cách h = ${h}, thanh xanh với điểm bên trái.`,
          `The graph of y = ${slopeNames[kind]}. The gold bar joins (0, f(0)) to the point h = ${h} to the right, the blue bar to the point on the left.`,
        ),
        task(
          t("Độ dốc của thanh vàng bên phải là bao nhiêu?", "What is the slope of the gold bar on the right?"),
          right,
          t("Lấy (f(h) − f(0)) chia cho h.", "Take (f(h) − f(0)) divided by h."),
          `(f(${h}) − f(0)) : ${h}`,
        ),
        task(
          t("Độ dốc của thanh xanh bên trái là bao nhiêu?", "What is the slope of the blue bar on the left?"),
          left,
          t("Lấy (f(0) − f(−h)) chia cho h.", "Take (f(0) − f(−h)) divided by h."),
          `(f(0) − f(−${h})) : ${h}`,
        ),
      );
    }
    case "differential": {
      const x = a, dx = b / 10, sq = (u: number) => u * u;
      const s = 0.25;
      path(points(61, (i) => { const u = (5.5 * i) / 60; return [u, s * sq(u), 0]; }), "jade", 0.05);
      rod([x - 0.8, s * (sq(x) - 0.8 * 2 * x), 0], [x + dx + 0.5, s * (sq(x) + (dx + 0.5) * 2 * x), 0], "slate", 0.03);
      rod([x + dx, s * sq(x), 0.05], [x + dx, s * (sq(x) + 2 * x * dx), 0.05], "gold", 0.05);
      rod([x + dx, s * (sq(x) + 2 * x * dx), 0.05], [x + dx, s * sq(x + dx), 0.05], "coral", 0.05);
      ball([x, s * sq(x), 0], 0.1, "blue");
      box(2.7, -0.06, 0, 5.6, 0.08, 1, "mist");
      return frame(
        t(
          `Đồ thị y = x² (thu nhỏ theo chiều cao). Tại x = ${x}, tăng dx = ${dx}. Thanh vàng là dy theo tiếp tuyến, thanh cam là phần còn lại của Δy.`,
          `The graph of y = x² (squashed vertically). At x = ${x}, step dx = ${dx}. The gold bar is dy along the tangent, the orange bar is the rest of Δy.`,
        ),
        task(
          t("Độ thay đổi thật Δy bằng bao nhiêu?", "What is the real change Δy?"),
          sq(x + dx) - sq(x),
          t("Lấy f(x + dx) − f(x).", "Take f(x + dx) − f(x)."),
          `(${x} + ${dx})² − ${x}²`,
        ),
        task(
          t("Vi phân dy = f′(x)·dx bằng bao nhiêu?", "What is the differential dy = f′(x)·dx?"),
          2 * x * dx,
          t("Đạo hàm của x² là 2x.", "The derivative of x² is 2x."),
          `2 × ${x} × ${dx}`,
        ),
      );
    }
    case "basis": {
      const c = 2;
      rod([0, 0, 0], [1, 0, 0], "coral", 0.05);
      rod([0, 0, 0], [0, 0, 1], "gold", 0.05);
      rod([0, 0, 0], [0, 1, 0], "blue", 0.05);
      rod([0, 0, 0], [a, 0, 0], "coral", 0.025);
      rod([a, 0, 0], [a, 0, b], "gold", 0.025);
      rod([a, 0, b], [a, c, b], "blue", 0.025);
      rod([0, 0, 0], [a, c, b], "jade", 0.06);
      ball([a, c, b], 0.12, "jade");
      box(0, -0.04, 0, 7, 0.04, 7, "mist");
      return frame(
        t(
          `Ba vectơ cơ sở i, j, k dài 1. Vectơ xanh là v = ${a}·i + ${b}·j + 2·k: đi theo i, rồi theo j, rồi lên theo k.`,
          `The three basis vectors i, j, k have length 1. The green vector is v = ${a}·i + ${b}·j + 2·k: go along i, then along j, then up along k.`,
        ),
        task(
          t("Độ dài của v là bao nhiêu?", "How long is v?"),
          Math.sqrt(a * a + b * b + c * c),
          t("Lấy căn của tổng bình phương ba tọa độ.", "Take the square root of the sum of the three squared coordinates."),
          `√(${a}² + ${b}² + 2²)`,
        ),
        task(
          t("Tích vô hướng của v với i + j + k là bao nhiêu?", "What is the dot product of v with i + j + k?"),
          a + b + c,
          t("Nhân từng tọa độ với 1 rồi cộng lại.", "Multiply each coordinate by 1 and add."),
          `${a} + ${b} + 2`,
        ),
      );
    }
  }
}
