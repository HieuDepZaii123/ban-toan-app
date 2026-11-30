import { frame, type Ink } from "../pen.ts";

export const still = 0.95;

/** Năm chấm trên trục số; chấm lớn nhất chạy ra xa, số trung bình (tam giác) đi theo, trung vị (vạch) đứng yên. */
const BASE = [2, 4, 4, 6, 9];

export function draw(ctx: CanvasRenderingContext2D, w: number, h: number, u: number, ink: Ink): void {
  frame(ctx, w, h, ink, () => {
    const big = w >= 200;
    const left = big ? 18 : 8;
    const right = w - (big ? 18 : 8);
    const axisY = h * 0.62;
    const scale = (value: number) => left + (value / 20) * (right - left);
    const data = BASE.map((v, i) => (i === BASE.length - 1 ? 9 + 11 * u : v));

    ctx.beginPath();
    ctx.strokeStyle = ink.axis;
    ctx.lineWidth = 1;
    ctx.moveTo(left, axisY);
    ctx.lineTo(right, axisY);
    ctx.stroke();

    // Median: the third sorted value, fixed at 4.
    const medianX = scale(4);
    ctx.beginPath();
    ctx.strokeStyle = ink.alt;
    ctx.lineWidth = big ? 2 : 1.5;
    ctx.moveTo(medianX, axisY - h * 0.42);
    ctx.lineTo(medianX, axisY);
    ctx.stroke();

    const seen = new Map<number, number>();
    for (const v of data) {
      const level = seen.get(v) ?? 0;
      seen.set(v, level + 1);
      ctx.beginPath();
      ctx.fillStyle = ink.curve;
      ctx.arc(scale(v), axisY - (big ? 8 : 5) - level * (big ? 10 : 6), big ? 4 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Mean as a balance point under the axis.
    const mean = data.reduce((total, v) => total + v, 0) / data.length;
    const mx = scale(mean);
    const size = big ? 7 : 4;
    ctx.beginPath();
    ctx.fillStyle = ink.curve;
    ctx.moveTo(mx, axisY + 3);
    ctx.lineTo(mx - size, axisY + 3 + size * 1.6);
    ctx.lineTo(mx + size, axisY + 3 + size * 1.6);
    ctx.closePath();
    ctx.fill();
  });
}
