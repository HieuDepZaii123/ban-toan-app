import { frame, type Ink } from "../pen.ts";

export const still = 0.95;

export function draw(ctx: CanvasRenderingContext2D, w: number, h: number, u: number, ink: Ink): void {
  frame(ctx, w, h, ink, () => {
    const left = w >= 200 ? 24 : 10;
    const right = w - (w >= 200 ? 18 : 8);
    const top = w >= 200 ? 16 : 8;
    const bottom = h - (w >= 200 ? 18 : 8);

    ctx.beginPath();
    ctx.strokeStyle = ink.axis;
    ctx.lineWidth = 1;
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();

    const sweep = 0.35 + 0.65 * u;
    for (let i = 0; i < 7; i += 1) {
      const x = left + (i + 0.5) * (right - left) / 7;
      const y = bottom - ((i + 1) / 8 + 0.08 * Math.sin(i * 1.7 + sweep * 3)) * (bottom - top);
      ctx.beginPath();
      ctx.fillStyle = i % 2 === 0 ? ink.curve : ink.alt;
      ctx.arc(x, y, w >= 200 ? 4 : 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.beginPath();
    ctx.strokeStyle = ink.curve;
    ctx.lineWidth = 2;
    ctx.moveTo(left + 8, bottom - 0.8 * (bottom - top) / 8);
    ctx.lineTo(right - 8, bottom - 7.1 * (bottom - top) / 8);
    ctx.stroke();
  });
}
