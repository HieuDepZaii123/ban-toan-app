import type { Pt } from "./plane.ts";

export type LockedPair = { a: string; b: string; radius: number };

export function projectRadius(center: Pt, target: Pt, radius: number): Pt | null {
  const dx = target.x - center.x, dy = target.y - center.y;
  const length = Math.hypot(dx, dy);
  if (!(length > 0 && radius > 0) || !Number.isFinite(length + radius)) return null;
  return { x: center.x + dx / length * radius, y: center.y + dy / length * radius };
}
