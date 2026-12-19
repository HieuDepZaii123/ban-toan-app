export type Point = [number, number, number];
const corners: Point[] = Array.from({length: 8}, (_, i) => [i & 1, (i >> 1) & 1, i >> 2]);
export const edges = corners.flatMap((p, i) => [1, 2, 4]
  .filter(bit => !(i & bit)).map(bit => [p, corners[i + bit]!] as const));

// Extremes of the linear form on the unit cube, including negative slopes.
export function cubeOffset(k: number, percent: number) {
  return Math.min(0, k) + (2 + Math.abs(k)) * percent / 100;
}

// Orthogonal coordinates on x + y + k z = d for any real k.
export function flattened([x, y, z]: Point, k: number) {
  return [(x-y)/Math.sqrt(2), (k*(x+y)-2*z)/Math.sqrt(2*k*k+4)] as const;
}

export function section(k: number, d: number) {
  const value = ([x,y,z]: Point) => x+y+k*z;
  const points: Point[] = [];
  for (const [a,b] of edges) {
    const delta = value(b) - value(a);
    // An entire edge in the plane is already counted by the adjacent edges.
    if (delta === 0) continue;
    const t = (d-value(a))/delta;
    if (t < -1e-9 || t > 1+1e-9) continue;
    const p: Point = [a[0]+t*(b[0]-a[0]), a[1]+t*(b[1]-a[1]), a[2]+t*(b[2]-a[2])];
    if (!points.some(q => Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]) < 1e-8)) points.push(p);
  }
  if (!points.length) return [];
  const xy = points.map(p => flattened(p,k));
  const cx = xy.reduce((sum,p) => sum+p[0],0)/xy.length;
  const cy = xy.reduce((sum,p) => sum+p[1],0)/xy.length;
  return points.map((p,i) => {
    const [x,y] = xy[i]!;
    return {p, u:x-cx, v:y-cy};
  }).sort((a,b) => Math.atan2(a.v,a.u)-Math.atan2(b.v,b.u));
}

// Four flaps hinge on the base. The lid rotates about the moving back edge.
export function net(open: number): Point[][] {
  const a = (1-open)*Math.PI/2;
  const c = Math.cos(a), s = Math.sin(a);
  const y = 1+c+Math.cos(2*a), z = s+Math.sin(2*a);
  return [
    [[0,0,0],[1,0,0],[1,1,0],[0,1,0]],
    [[0,0,0],[1,0,0],[1,-c,s],[0,-c,s]],
    [[1,0,0],[1,1,0],[1+c,1,s],[1+c,0,s]],
    [[1,1,0],[0,1,0],[0,1+c,s],[1,1+c,s]],
    [[0,1,0],[0,0,0],[-c,0,s],[-c,1,s]],
    [[0,1+c,s],[1,1+c,s],[1,y,z],[0,y,z]],
  ];
}
