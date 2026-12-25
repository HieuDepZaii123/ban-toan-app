import type { Curve } from "./evaluate.ts";

/** Khung nhìn của đồ thị: tâm (cx, cy) và nửa bề rộng theo trục x. */
export type PlotView = { cx: number; cy: number; radius: number };

export const MIN_RADIUS = 0.625;
export const MAX_RADIUS = 40;
const LIMIT = 1000;

function clampRadius(radius: number) {
  return Math.min(MAX_RADIUS, Math.max(MIN_RADIUS, radius));
}
function clampCenter(value: number) {
  return Math.min(LIMIT, Math.max(-LIMIT, value));
}

/** Phóng to (factor < 1) hoặc thu nhỏ (factor > 1) mà giữ nguyên điểm (x, y) dưới ngón tay hay con trỏ. */
export function zoomAt(view: PlotView, factor: number, x: number, y: number): PlotView {
  const radius = clampRadius(view.radius * factor);
  const k = radius / view.radius;
  return {
    radius,
    cx: clampCenter(x + (view.cx - x) * k),
    cy: clampCenter(y + (view.cy - y) * k),
  };
}

/** Dời khung đi (dx, dy) đơn vị toán học. */
export function panBy(view: PlotView, dx: number, dy: number): PlotView {
  return { ...view, cx: clampCenter(view.cx + dx), cy: clampCenter(view.cy + dy) };
}

/** Hệ số góc của tiếp tuyến tại x, tính bằng sai phân trung tâm. NaN nếu hàm không trơn quanh x. */
export function slopeAt(curve: Curve, x: number, a: number, span = 10): number {
  const h = Math.max(1e-6, span * 1e-5);
  const left = curve(x - h, a);
  const right = curve(x + h, a);
  const mid = curve(x, a);
  if (![left, right, mid].every(Number.isFinite)) return NaN;
  const slope = (right - left) / (2 * h);
  // Hai phía lệch nhau quá xa là điểm gãy (như |x| tại 0): không có tiếp tuyến.
  const leftSlope = (mid - left) / h;
  const rightSlope = (right - mid) / h;
  const scale = Math.max(1, Math.abs(leftSlope), Math.abs(rightSlope));
  return Math.abs(leftSlope - rightSlope) / scale > 0.05 ? NaN : slope;
}

export type Extremum = { x: number; y: number; kind: "max" | "min" };

/**
 * Cực đại và cực tiểu địa phương trên đoạn [from, to], tìm nơi đạo hàm đổi dấu rồi thu hẹp
 * bằng phương pháp lát cắt vàng. Có thể bỏ sót cực trị rất sát nhau hoặc tại điểm gãy.
 */
export function findExtrema(curve: Curve, a: number, from: number, to: number, steps = 400): Extremum[] {
  if (!(to > from)) return [];
  const span = (to - from) / steps;
  const out: Extremum[] = [];
  let x0 = from;
  let y0 = curve(x0, a);
  let x1 = from + span;
  let y1 = curve(x1, a);
  for (let i = 2; i <= steps; i += 1) {
    const x2 = from + span * i;
    const y2 = curve(x2, a);
    if ([y0, y1, y2].every(Number.isFinite)) {
      const peak = y1 > y0 && y1 >= y2;
      const dip = y1 < y0 && y1 <= y2;
      if (peak || dip) {
        let lo = x0;
        let hi = x2;
        const better = (p: number, q: number) => (peak ? p > q : p < q);
        for (let k = 0; k < 50; k += 1) {
          const m1 = hi - (hi - lo) * 0.618;
          const m2 = lo + (hi - lo) * 0.618;
          if (better(curve(m1, a), curve(m2, a))) hi = m2;
          else lo = m1;
        }
        const x = (lo + hi) / 2;
        const y = curve(x, a);
        // Bỏ đỉnh giả của tiệm cận đứng: đạo hàm hai phía phải gần 0 ở điểm cực trị thật.
        const slope = slopeAt(curve, x, a, to - from);
        if (Number.isFinite(y) && Number.isFinite(slope) && Math.abs(slope) < 1e-3 * Math.max(1, Math.abs(y))
          && !out.some((p) => Math.abs(p.x - x) < span)) {
          out.push({ x, y, kind: peak ? "max" : "min" });
        }
      }
    }
    x0 = x1; y0 = y1; x1 = x2; y1 = y2;
  }
  return out;
}
