import type { Lang } from "../../lib/math.ts";
import type { SimulationId } from "../catalog.ts";

export type Axis = [vi: string, en: string, min: number, max: number, start: number];
export const axes: Record<SimulationId, [Axis, Axis]> = {
  add: [
    ["Táo xanh", "Green apples", 1, 5, 3],
    ["Táo vàng", "Golden apples", 1, 5, 4],
  ],
  subtract: [
    ["Số cốc", "Cups", 6, 10, 8],
    ["Đã bán", "Sold", 1, 5, 3],
  ],
  multiply: [
    ["Số hàng", "Rows", 2, 6, 3],
    ["Ghế mỗi hàng", "Seats per row", 2, 8, 5],
  ],
  divide: [
    ["Số bánh", "Buns", 8, 24, 17],
    ["Số khay", "Trays", 2, 6, 4],
  ],
  mean: [
    ["Thùng trái (lít)", "Left tank (L)", 2, 9, 4],
    ["Thùng phải (lít)", "Right tank (L)", 2, 9, 8],
  ],
  discount: [
    ["Giá gốc (nghìn đồng)", "Price (thousand VND)", 10, 50, 30],
    ["Giảm giá (%)", "Discount (%)", 5, 50, 20],
  ],
  gcd: [
    ["Chiều dài (m)", "Length (m)", 4, 12, 9],
    ["Chiều rộng (m)", "Width (m)", 2, 8, 6],
  ],
  angles: [
    ["Góc trái (°)", "Left angle (°)", 25, 70, 50],
    ["Góc phải (°)", "Right angle (°)", 25, 70, 40],
  ],
  fractions: [
    ["Phần tô màu", "Shaded sixths", 1, 5, 2],
    ["Số hàng", "Rows", 2, 6, 4],
  ],
  motion: [
    ["Vận tốc xe sau (km/h)", "Chaser speed (km/h)", 10, 18, 12],
    ["Khoảng cách đầu (km)", "Initial lead (km)", 2, 12, 6],
  ],
  pythagoras: [
    ["Độ cao (m)", "Rise (m)", 2, 9, 3],
    ["Khoảng ngang (m)", "Run (m)", 2, 9, 4],
  ],
  discriminant: [
    ["Vị trí trục đối xứng a", "Axis position a", 1, 3, 2],
    ["Hệ số tự do b", "Constant b", 0, 10, 3],
  ],
  quadratic: [
    ["Nửa tầm xa a (m)", "Half range a (m)", 2, 6, 4],
    ["Hệ số k", "Factor k", 1, 3, 2],
  ],
  ineq: [
    ["Giá mỗi kiện (nghìn đồng)", "Cost per parcel (thousand VND)", 5, 15, 8],
    ["Phí cố định (nghìn đồng)", "Flat fee (thousand VND)", 1, 15, 7],
  ],
  exp: [
    ["Số tế bào ban đầu", "Starting cells", 1, 4, 3],
    ["Số lần phân đôi", "Doublings", 1, 5, 3],
  ],
  sequence: [
    ["Hàng đầu (ghế)", "First row (seats)", 2, 6, 3],
    ["Số hàng", "Rows", 2, 7, 5],
  ],
  trig: [
    ["Bán kính (m)", "Radius (m)", 2, 8, 5],
    ["Số bước 30°", "30° steps", 0, 11, 2],
  ],
  limit: [
    ["Quãng đường (m)", "Distance (m)", 4, 20, 16],
    ["Số chặng", "Steps", 1, 6, 3],
  ],
  derivative: [
    ["Cạnh tấm bìa (cm)", "Sheet side (cm)", 12, 24, 18],
    ["Cạnh cắt (cm)", "Cut size (cm)", 1, 5, 2],
  ],
  survey: [
    ["Hệ số a", "Scale a", 1, 3, 1],
    ["Cao độ nước (m)", "Water level (m)", -7, 7, 1],
  ],
  integral: [
    ["Lưu lượng đầu (L/phút)", "Start rate (L/min)", 1, 8, 2],
    ["Lưu lượng cuối (L/phút)", "End rate (L/min)", 1, 8, 6],
  ],
  vector: [
    ["Đi về đông (km)", "East (km)", 1, 8, 6],
    ["Đi về bắc (km)", "North (km)", 1, 8, 4],
  ],
  analytic: [
    ["Bán kính (m)", "Radius (m)", 5, 10, 5],
    ["Cách tâm (m)", "Offset (m)", 0, 5, 3],
  ],
  triangle: [
    ["Cạnh đáy (m)", "Base side (m)", 2, 10, 6],
    ["Chiều cao (m)", "Height (m)", 2, 9, 4],
  ],
  combo: [
    ["Số đội", "Teams", 3, 9, 6],
    ["Số lượt đấu", "Rounds", 1, 3, 2],
  ],
  probability: [
    ["Xúc xắc đầu tối thiểu", "Minimum first die", 1, 6, 3],
    ["Tổng cần đạt", "Target sum", 2, 12, 8],
  ],
  "thong-ke": [
    ["Giá trị giữa", "Central value", 5, 10, 7],
    ["Bước cách", "Spacing", 1, 2, 2],
  ],
  "linear-algebra": [
    ["Hệ số kéo ngang a", "Horizontal stretch a", 1, 5, 3],
    ["Hệ số trượt b", "Shear b", 0, 4, 2],
  ],
  "calculus-advanced": [
    ["Tọa độ x", "Coordinate x", -3, 3, 2],
    ["Tọa độ y", "Coordinate y", -3, 3, 1],
  ],
  "probability-advanced": [
    ["Số lần tung", "Flips", 2, 8, 4],
    ["Điểm mỗi mặt ngửa", "Points per head", 1, 5, 2],
  ],
  growth: [
    ["Lãi suất (%/năm)", "Interest rate (% a year)", 3, 9, 6],
    ["Số năm", "Years", 2, 12, 8],
  ],
  secant: [
    ["Thời điểm a (giây)", "Time a (seconds)", 1, 4, 2],
    ["Khoảng h (phần mười giây)", "Gap h (tenths of a second)", 1, 10, 5],
  ],
  riemann: [
    ["Số khối n", "Blocks n", 2, 10, 4],
    ["Thời gian b (giây)", "Time b (seconds)", 1, 3, 2],
  ],
  coins: [
    ["Xác suất ngửa (phần mười)", "Chance of heads (tenths)", 1, 9, 5],
    ["Số lần tung (chục)", "Flips (tens)", 1, 10, 5],
  ],
  bayes: [
    ["Tỉ lệ mắc bệnh (%)", "How common (%)", 1, 20, 10],
    ["Độ đặc hiệu trên 90 (%)", "Specificity above 90 (%)", 0, 9, 5],
  ],
  sectors: [
    ["Số cặp tam giác", "Pairs of triangles", 2, 12, 4],
    ["Bán kính r", "Radius r", 1, 4, 2],
  ],
  cylinder: [
    ["Số cặp lát", "Pairs of wedges", 2, 12, 4],
    ["Chiều cao h", "Height h", 1, 5, 3],
  ],
  sphere: [
    ["Số lát n", "Discs n", 2, 12, 4],
    ["Bán kính r", "Radius r", 1, 4, 2],
  ],
<<<<<<< HEAD
  compose: [
    ["Mức m", "Level m", 0, 3, 1],
    ["Hàm ngoài: 1 là |u|, 2 là u², 3 là 2ᵘ", "Outer: 1 is |u|, 2 is u², 3 is 2ᵘ", 1, 3, 1],
  ],
  limits: [
    ["Hàm: 1 là |x|, 2 là x², 3 là √|x|", "Function: 1 is |x|, 2 is x², 3 is √|x|", 1, 3, 1],
    ["Khoảng h (phần mười)", "Gap h (tenths)", 1, 10, 5],
  ],
  differential: [
    ["Điểm x", "Point x", 1, 4, 2],
    ["Độ tăng dx (phần mười)", "Step dx (tenths)", 1, 10, 5],
  ],
  basis: [
    ["Hệ số a của i", "Coefficient a of i", -3, 3, 2],
    ["Hệ số b của j", "Coefficient b of j", -3, 3, 1],
  ],
=======
>>>>>>> origin/main
  distributions: [
    ["Số phép thử n", "Trials n", 2, 10, 6],
    ["Xác suất thành công (phần mười)", "Chance of success (tenths)", 1, 9, 5],
  ],
};

export type Point = [number, number, number];
export type Color = "jade" | "gold" | "coral" | "blue" | "slate" | "mist";
export type Shape =
  | { kind: "box"; center: Point; size: Point; color: Color }
  | { kind: "ball"; center: Point; radius: number; color: Color }
  | { kind: "rod"; from: Point; to: Point; radius: number; color: Color }
  | { kind: "face"; points: Point[]; color: Color };

export type Task = { prompt: string; answer: number; hint: string; work: string };
export type Frame = { caption: string; shapes: Shape[]; tasks: [Task, Task] | [Task, Task, Task] };
export const task = (prompt: string, answer: number, hint: string, work: string): Task => ({
  prompt,
  answer,
  hint,
  work,
});

export function workshop(lang: Lang) {
  const shapes: Shape[] = [];
  function box(x: number, y: number, z: number, w: number, h: number, d: number, color: Color = "jade") {
    shapes.push({ kind: "box", center: [x, y, z], size: [w, h, d], color });
  }
  function ball(center: Point, radius = 0.14, color: Color = "gold") {
    shapes.push({ kind: "ball", center, radius, color });
  }
  function rod(from: Point, to: Point, color: Color = "slate", radius = 0.045) {
    if (from.some((v, i) => Math.abs(v - to[i]!) > 1e-8)) shapes.push({ kind: "rod", from, to, color, radius });
  }
  function path(points: Point[], color: Color, radius?: number) {
    points.slice(1).forEach((p, i) => rod(points[i]!, p, color, radius));
  }
  function face(points: Point[], color: Color) {
    shapes.push({ kind: "face", points, color });
  }
  function frame(caption: string, first: Task, second: Task): Frame {
    return { caption, shapes, tasks: [first, second] };
  }
  return { box, ball, rod, path, face, frame, t: (vi: string, en: string) => (lang === "vi" ? vi : en) };
}
export function points(n: number, fn: (i: number) => Point): Point[] {
  return Array.from({ length: n }, (_, i) => fn(i));
}
export function format(value: number, lang: Lang): string {
  return Number(value.toFixed(2)).toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { useGrouping: false });
}
export function checkAnswer(input: string, expected: number): boolean {
  const text = input.trim().replace(",", ".");
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(text)) return false;
  // Accept the exact value or its two-decimal display, never a near miss on a whole count.
  const value = Number(text);
  if (Math.abs(expected - Math.round(expected)) < 1e-10) return value === Math.round(expected);
  return Math.abs(value - expected) <= 0.005000001;
}
