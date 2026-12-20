import { frame, type Ink } from "../pen.ts";

export const still = 0.95;

export function draw(ctx: CanvasRenderingContext2D, w: number, h: number, u: number, ink: Ink): void {
  frame(ctx, w, h, ink, () => {
    const cx = w / 2;
    const cy = h / 2;
    const s = Math.min(w, h) * 0.22;
    ctx.strokeStyle = ink.axis;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - s * 2, cy);
    ctx.lineTo(cx + s * 2, cy);
    ctx.moveTo(cx, cy - s * 1.5);
    ctx.lineTo(cx, cy + s * 1.5);
    ctx.stroke();
    const a = 0.4 + 0.3 * Math.sin(u * Math.PI * 2);
    ctx.strokeStyle = ink.curve;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + s * 1.5, cy - s * a);
    ctx.lineTo(cx + s * 1.5 + s * 0.8, cy - s * a - s * 1.0);
    ctx.lineTo(cx + s * 0.8, cy - s * 1.0);
    ctx.closePath();
    ctx.stroke();
  });
}
