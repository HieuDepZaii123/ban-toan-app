export type Pt3 = { x: number; y: number; z: number };

const sub = (a: Pt3, b: Pt3): Pt3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const cross = (a: Pt3, b: Pt3): Pt3 => ({
  x: a.y * b.z - a.z * b.y,
  y: a.z * b.x - a.x * b.z,
  z: a.x * b.y - a.y * b.x,
});
const dot = (a: Pt3, b: Pt3) => a.x * b.x + a.y * b.y + a.z * b.z;
const scale = (a: Pt3, k: number): Pt3 => ({ x: a.x * k, y: a.y * k, z: a.z * k });
const add = (a: Pt3, b: Pt3): Pt3 => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
const norm = (a: Pt3) => Math.sqrt(dot(a, a));

export type Plane = { point: Pt3; normal: Pt3 };

/** Mặt phẳng qua ba điểm không thẳng hàng. Pháp tuyến là tích vector của hai cạnh. */
export function planeFrom3(a: Pt3, b: Pt3, c: Pt3): Plane | null {
  const normal = cross(sub(b, a), sub(c, a));
  if (norm(normal) < 1e-9) return null;
  return { point: a, normal };
}

/** Giao tuyến của hai mặt phẳng; null khi hai mặt phẳng song song. */
export function planeIntersection(p: Plane, q: Plane): { point: Pt3; dir: Pt3 } | null {
  const dir = cross(p.normal, q.normal);
  if (norm(dir) < 1e-9) return null;
  const det = dot(dir, dir);
  const alpha = dot(p.normal, p.point);
  const beta = dot(q.normal, q.point);
  const point = add(scale(cross(q.normal, dir), alpha / det), scale(cross(dir, p.normal), beta / det));
  return { point, dir };
}

/** Giao điểm của đường thẳng qua a theo phương d với mặt phẳng p. */
export function linePlane(a: Pt3, d: Pt3, p: Plane): Pt3 | null {
  const den = dot(p.normal, d);
  if (Math.abs(den) < 1e-9) return null;
  const t = dot(p.normal, sub(p.point, a)) / den;
  return add(a, scale(d, t));
}
