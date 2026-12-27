import { polygon, distance } from "./planarMeasures.ts";
import { circleCircle, contactPoints, foot, lineCircle, midpoint, triangleCenters, type Pt } from "./plane.ts";

// Stable indices in shared links. The last two columns count inputs and point outputs.
export const operations = [
  ["Trung điểm", "Midpoint", 2, 1],
  ["Đoạn thẳng", "Segment", 2, 0],
  ["Đường tròn (tâm, điểm)", "Circle (center, point)", 2, 0],
  ["Hình chiếu lên đường thẳng", "Projection onto line", 3, 1],
  ["Đối xứng qua điểm", "Point reflection", 2, 1],
  ["Giao hai đường thẳng", "Line intersection", 4, 1],
  ["Điểm tự do", "Free point", 2, 1],
  ["Tam giác", "Triangle", 3, 0],
  ["Tứ giác", "Quadrilateral", 4, 0],
  ["Hình vuông trên cạnh", "Square on a side", 2, 2],
  ["Hình bình hành", "Parallelogram", 3, 1],
  ["Đường tròn qua ba điểm", "Circle through three points", 3, 1],
  ["Giao đường thẳng và đường tròn", "Line–circle intersection", 4, 2],
  ["Giao hai đường tròn", "Circle–circle intersection", 4, 2],
  ["Đối xứng qua đường thẳng", "Line reflection", 3, 1],
  ["Tam giác đều trên cạnh", "Equilateral triangle on a side", 2, 1],
  ["Hình chữ nhật", "Rectangle", 3, 2],
  ["Hai tiếp tuyến từ một điểm", "Tangents from a point", 3, 2],
  ["Đo góc", "Measure angle", 3, 0],
] as const;

export const baseNames = ["A","B","C","G","H","O","I","N","T"];
export const limit = 40;
export const free = 6;
export const unit = 40;
export const stepColor = (i: number) => ["#08786d","#b55217","#6553b5","#2065a8","#ad3075"][i % 5]!;
// A hidden component still supplies its points. Reserve a separate range for Q.
const hiddenOffset = 100;
export const hidden = (code: number) => code >= hiddenOffset;
export const kindOf = (code: number) => hidden(code) ? code - hiddenOffset : code;
export const toggleCode = (code: number) => hidden(code) ? kindOf(code) : code + hiddenOffset;
export const firstId = (i: number) => baseNames.length + i;
export const secondId = (i: number) => 100 + i;
export const pointName = (id: number) => baseNames[id] ??
  (id >= secondId(0) ? "Q" + (id - secondId(0) + 1) : "P" + (id - firstId(0) + 1));
export const references = (row: number[]) => kindOf(row[0]!) === free ? [] : row.slice(1);

export function validSteps(raw: unknown): raw is number[][] {
  if (!Array.isArray(raw) || raw.length > limit) return false;
  const points = new Set(baseNames.map((_, i) => i));
  for (const [i, row] of raw.entries()) {
    if (!Array.isArray(row) || !Number.isInteger(row[0])) return false;
    const op = kindOf(row[0]);
    const def = operations[op];
    if (!def || def[2] !== row.length - 1) return false;
    if (op === free) {
      if (!Number.isInteger(row[1]) || !Number.isInteger(row[2]) ||
          row[1] < 24 || row[1] > 616 || row[2] < 24 || row[2] > 456) return false;
    } else {
      for (const id of row.slice(1)) if (!points.has(id)) return false;
    }
    if (def[3]) points.add(firstId(i));
    if (def[3] === 2) points.add(secondId(i));
  }
  return true;
}

export function unpack(values: number[]) {
  const rows: number[][] = [];
  for (let i = 0; i < values.length;) {
    const size = operations[kindOf(values[i]!)]?.[2];
    if (!size || rows.length >= limit) return null;
    rows.push(values.slice(i, i + size + 1));
    i += size + 1;
  }
  return validSteps(rows) ? rows : null;
}

export function stepInUse(rows: number[][], index: number) {
  const p = firstId(index), q = secondId(index);
  return rows.some(row => references(row).some(id => id === p || id === q));
}

// Do not silently delete dependent steps. Reindex both output slots after removal.
export function removeStep(rows: number[][], index: number) {
  const p = firstId(index), q = secondId(index);
  if (!rows[index] || stepInUse(rows,index)) return null;
  return rows.filter((_, i) => i !== index).map(row => {
    if (kindOf(row[0]!) === free) return row;
    return [row[0]!, ...references(row).map(id => id > (id >= secondId(0) ? q : p) ? id - 1 : id)];
  });
}

export type Shape = {
  point?: Pt; second?: Pt; lines?: [Pt,Pt][]; radius?: number; center?: Pt;
  length?: number;
  angle?: { degrees: number; path: string; vertex: Pt; direction: number };
  vertices?: Pt[]; area?: number; perimeter?: number;
};

function region(vertices: Pt[], point?: Pt, second?: Pt): Shape | null {
  const result = polygon(vertices, unit);
  if (result.issue) return null;
  return { vertices, point, second, area: result.area, perimeter: result.perimeter };
}

function construct(op: number, [a,b,c,d]: Pt[]): Shape | null {
  if (!a || !b) return null;
  const x = b.x-a.x, y = b.y-a.y, r = Math.hypot(x,y);
  if (op === 0) return {point: midpoint(a,b)};
  if (op === 4) {
    const point = {x:b.x+x,y:b.y+y};
    return {point,lines:[[a,point]]};
  }
  if (op === 3 && c) {
    const u=c.x-b.x,v=c.y-b.y;
    if (Math.hypot(u,v)<1e-7) return null;
    const t=-(x*u+y*v)/(u*u+v*v);
    const point={x:b.x+t*u,y:b.y+t*v};
    return {point,lines:[[a,point],[b,c],[b,point]]};
  }
  if (op === 14 && c) {
    if (distance(b,c) < 1e-7) return null;
    const h = foot(b,c,a);
    const point = {x:2*h.x-a.x, y:2*h.y-a.y};
    return {point, lines:[[b,c],[b,h],[a,point]]};
  }
  if (r<1e-7) return null;
  if (op===1) return {lines:[[a,b]],length:r/unit};
  if (op===2) return {center:a,radius:r};
  if (op===5 && c && d) {
    const u=d.x-c.x,v=d.y-c.y,det=x*v-y*u;
    if (Math.hypot(u,v)<1e-7 || Math.abs(det)<=1e-10*r*Math.hypot(u,v)) return null;
    const t=((c.x-a.x)*v-(c.y-a.y)*u)/det;
    const point={x:a.x+t*x,y:a.y+t*y};
    return {point,lines:[[a,b],[a,point],[c,d],[c,point]]};
  }
  if (op === 7 && c) return region([a,b,c]);
  if (op === 8 && c && d) return region([a,b,c,d]);
  if (op === 9) {
    // Screen coordinates increase downwards. Reverse AB for the opposite square.
    const p = {x:b.x+y, y:b.y-x}, q = {x:a.x+y, y:a.y-x};
    return region([a,b,p,q], p, q);
  }
  if (op === 10 && c) {
    const p = {x:c.x-x, y:c.y-y};
    return region([a,b,c,p], p);
  }
  if (op === 11 && c) {
    const center = triangleCenters(a,b,c)?.O;
    return center ? {center, radius:distance(a,center), point:center} : null;
  }
  if ((op === 12 || op === 13) && c && d) {
    const [point, second] = op === 12 ? lineCircle(a,b,c,d) : circleCircle(a,b,c,d);
    // A tangent supplies just P. Keep Q's slot empty until there are two hits again.
    return point ? {point,second} : null;
  }
  if (op === 15) {
    const m = midpoint(a,b), k = Math.sqrt(3)/2;
    const p = {x:m.x+k*y, y:m.y-k*x};
    return region([a,b,p],p);
  }
  if (op === 16 && c) {
    // AB is one edge. The opposite edge lies on the parallel through C.
    const h = foot(a,b,c);
    const u = c.x-h.x, v = c.y-h.y;
    const p = {x:b.x+u,y:b.y+v}, q = {x:a.x+u,y:a.y+v};
    return region([a,b,p,q],p,q);
  }
  if (op === 17 && c) {
    const hits = contactPoints(a,b,c);
    if (!hits) return null;
    return {point:hits.T,second:hits.U,center:a,radius:r,lines:[[c,hits.T],[c,hits.U]]};
  }
  if (op === 18 && c) {
    const len = distance(b,c);
    if (len < 1e-7) return null;
    const u = -x/r, v = -y/r, w = (c.x-b.x)/len, z = (c.y-b.y)/len;
    const turn = Math.atan2(u*z-v*w,u*w+v*z);
    const degrees = Math.abs(turn)*180/Math.PI;
    const radius = Math.min(30,r/3,len/3);
    const start = [b.x+radius*u,b.y+radius*v];
    const end = [b.x+radius*w,b.y+radius*z];
    if (![...start,...end,degrees].every(Number.isFinite)) return null;
    const path = ["M",...start,"A",radius,radius,0,0,Number(turn>=0),...end].join(" ");
    return {angle:{degrees,path,vertex:b,direction:Math.atan2(v,u)+turn/2},lines:[[a,b],[b,c]]};
  }
  return null;
}

export function evaluateSteps(base:(Pt|undefined)[], rows:number[][]) {
  const points = [...base];
  return rows.map(([code,...args],i) => {
    const op = kindOf(code!);
    const inputs = op === free ? [] : args.map(id => points[id]);
    let shape: Shape | null = op === free ? {point:{x:args[0]!,y:args[1]!}} :
      inputs.every(p => p !== undefined) ? construct(op,inputs) : null;
    if (shape) {
      const coords = [shape.point, shape.second, shape.center, ...shape.vertices ?? [], ...shape.lines?.flat() ?? []];
      if (!coords.every(p => !p || (Number.isFinite(p.x) && Number.isFinite(p.y))) ||
          ![shape.radius,shape.area,shape.perimeter,shape.length].every(v => v === undefined || Number.isFinite(v))) shape = null;
    }
    points[firstId(i)] = shape?.point;
    points[secondId(i)] = shape?.second;
    return shape;
  });
}
