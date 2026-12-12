import { frame, type Ink } from "../pen.ts";

export const still = 0.95;

export function draw(ctx: CanvasRenderingContext2D, w: number, h: number, u: number, ink: Ink): void {
  frame(ctx, w, h, ink, () => {
    const left = w * 0.15;
    const right = w * 0.85;
    const mid = h * 0.65;
    const amp = h * 0.25;
    ctx.strokeStyle = ink.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, mid);
    ctx.lineTo(right, mid);
    ctx.stroke();
    ctx.strokeStyle = ink.curve;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 60; i += 1) {
      const t = i / 60;
      const x = left + t * (right - left);
      const y = mid - amp * Math.exp(-2 * t) * Math.cos((2 + 2 * u) * Math.PI * t);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
}
