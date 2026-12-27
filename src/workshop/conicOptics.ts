import { locus, type Curve, type XY } from "./locus.ts";

const rad = Math.PI / 180;
const dot = (a: XY, b: XY) => a[0]*b[0] + a[1]*b[1];
const diff = (a: XY, b: XY): XY => [a[0]-b[0], a[1]-b[1]];
function unit([x,y]: XY): XY {
  const r = Math.hypot(x,y);
  if (!(r > 0)) throw new RangeError("Undefined direction");
  return [x/r,y/r];
}
function rotate([x,y]: XY, angle: number): XY {
  const cos = Math.cos(angle*rad), sin = Math.sin(angle*rad);
  return [cos*x-sin*y, sin*x+cos*y];
}
export function along([x,y]: XY, [dx,dy]: XY, distance: number): XY {
  return [x+distance*dx, y+distance*dy];
}
function angleToNormal(d: XY, n: XY) {
  return Math.atan2(Math.abs(d[0]*n[1]-d[1]*n[0]),Math.abs(dot(d,n)))/rad;
}

// A small, two-sided plane mirror pivoting about a point on the conic.
// Use the implicit gradient, so a vertical tangent needs no special case.
export function optics(curve: Curve, c: number, progress: number, left: boolean, tilt: number) {
  if (!Number.isFinite(tilt) || Math.abs(tilt)>15) throw new RangeError("Invalid mirror tilt");
  const { m, f, g, b2 } = locus(curve,c,progress,left);
  const [x,y] = m;
  const virtual = curve === "hyperbola", parallel = curve === "parabola";
  const base = unit(parallel ? [-2*c,y] : virtual ? [x/9,-y/b2] : [x/25,y/b2]);
  const source: XY = parallel ? [9,y] : virtual && !left ? g : f;
  const target = parallel || (virtual && !left) ? f : g;
  const incoming = unit(diff(m,source));
  const normal = rotate(base,tilt);
  const outgoing = along(incoming,normal,-2*dot(incoming,normal));
  const distance = dot(diff(target,m),outgoing);
  // For a hyperbola only the backward extension reaches the other focus.
  const foot = along(m,outgoing,distance);
  const miss = Math.hypot(...diff(target,foot));
  const incidence = angleToNormal(incoming,normal);
  const reflection = angleToNormal(outgoing,normal);
  return { m, source, target, incoming, outgoing, base, normal, virtual, foot,
    miss, distance, incidence, reflection, tilt };
}
export type Optics = ReturnType<typeof optics>;

export const requiredTurn = { ellipse: 14, hyperbola: -18, parabola: 22 } as const;
// A physical receiver, always on the forward side even for a hyperbola.
export function aimAtReceiver(curve: Curve, light: Optics) {
  const turn = requiredTurn[curve];
  const { m, target, virtual, outgoing } = light;
  const zero = unit(virtual ? diff(m,target) : diff(target,m));
  const receiver = along(m,rotate(zero,turn),4);
  const distance = Math.max(0,dot(diff(receiver,m),outgoing));
  const foot = along(m,outgoing,distance);
  const miss = Math.hypot(...diff(receiver,foot));
  return { receiver, turn, foot, miss, hit:miss < 1e-9 };
}
export type Aim = ReturnType<typeof aimAtReceiver>;
