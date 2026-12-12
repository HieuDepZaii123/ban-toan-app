import { frame, type Ink } from "../pen.ts";

export const still = 0.95;

export function draw(ctx: CanvasRenderingContext2D, w: number, h: number, u: number, ink: Ink): void {
  frame(ctx, w, h, ink, () => {
    const left = w * 0.12;
    const right = w * 0.88;
    const base = h * 0.78;
    const top = h * 0.2;
    ctx.strokeStyle = ink.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, base);
    ctx.lineTo(right, base);
    ctx.stroke();
    ctx.strokeStyle = ink.curve;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 80; i += 1) {
      const t = (i / 80) * 6 - 3;
      const x = left + ((t + 3) / 6) * (right - left);
      const y = base - (base - top) * Math.exp(-0.5 * t * t) * (0.7 + 0.3 * u);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
}
