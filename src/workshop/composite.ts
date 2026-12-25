import { foot, midpoint, type Pt } from "./plane.ts";

export type Triangle = { a: Pt; b: Pt; c: Pt };

const sub = (p: Pt, q: Pt): Pt => ({ x: p.x - q.x, y: p.y - q.y });
const dot = (p: Pt, q: Pt) => p.x * q.x + p.y * q.y;
const cross = (p: Pt, q: Pt) => p.x * q.y - p.y * q.x;
export const distance = (p: Pt, q: Pt) => Math.hypot(p.x - q.x, p.y - q.y);

export type Check = {
  label: [string, string];
  left: number;
  right: number;
  error: number;
};

export type CompositeFigure = {
  ok: true;
  sides: [number, number, number];
  perimeter: number;
  area: number;
  semiperimeter: number;
  centroid: Pt;
  orthocenter: Pt;
  circumcenter: Pt;
  incenter: Pt;
  nineCenter: Pt;
  nineRadius: number;
  circumradius: number;
  inradius: number;
  midpoints: [Pt, Pt, Pt];
  feet: [Pt, Pt, Pt];
  touch: [Pt, Pt, Pt];
  angleFeet: Pt[];
  gergonne: Pt;
  ninePoints: Pt[];
  acute: boolean;
  checks: Check[];
};

export type Degenerate = { ok: false; area: number };

/**
 * Dựng toàn bộ hình phức hợp từ ba đỉnh: trung tuyến, đường cao, trung trực,
 * đường tròn ngoại tiếp, đường tròn chín điểm, đường tròn nội tiếp và tam giác trực tâm.
 */
export function composite(tri: Triangle): CompositeFigure | Degenerate {
  const { a: A, b: B, c: C } = tri;
  const sides: [number, number, number] = [
    distance(B, C),
    distance(C, A),
    distance(A, B),
  ];
  const [sa, sb, sc] = sides;
  const area = Math.abs(cross(sub(B, A), sub(C, A))) / 2;

  if (!Number.isFinite(area) || area < 1e-6) return { ok: false, area };

  const perimeter = sa + sb + sc;
  const semiperimeter = perimeter / 2;
  const centroid: Pt = {
    x: (A.x + B.x + C.x) / 3,
    y: (A.y + B.y + C.y) / 3,
  };

  const ax = A.x,
    ay = A.y,
    bx = B.x,
    by = B.y,
    cx = C.x,
    cy = C.y;
  const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
  const qa = ax * ax + ay * ay,
    qb = bx * bx + by * by,
    qc = cx * cx + cy * cy;
  const circumcenter: Pt = {
    x: (qa * (by - cy) + qb * (cy - ay) + qc * (ay - by)) / d,
    y: (qa * (cx - bx) + qb * (ax - cx) + qc * (bx - ax)) / d,
  };
  const orthocenter: Pt = {
    x: A.x + B.x + C.x - 2 * circumcenter.x,
    y: A.y + B.y + C.y - 2 * circumcenter.y,
  };
  const incenter: Pt = {
    x: (sa * A.x + sb * B.x + sc * C.x) / perimeter,
    y: (sa * A.y + sb * B.y + sc * C.y) / perimeter,
  };

  const midpoints: [Pt, Pt, Pt] = [
    midpoint(B, C),
    midpoint(C, A),
    midpoint(A, B),
  ];
  const feet: [Pt, Pt, Pt] = [
    foot(B, C, A),
    foot(C, A, B),
    foot(A, B, C),
  ];
  const touch: [Pt, Pt, Pt] = [
    foot(B, C, incenter),
    foot(C, A, incenter),
    foot(A, B, incenter),
  ];
  // The internal bisector at A divides BC in the ratio AB : AC.
  const vertices = [A, B, C];
  const angleFeet = vertices.map((_, i) => {
    const j = (i + 1) % 3, k = (i + 2) % 3;
    const t = sides[k]! / (sides[j]! + sides[k]!);
    const p = vertices[j]!, q = vertices[k]!;
    return { x: p.x + t * (q.x - p.x), y: p.y + t * (q.y - p.y) };
  });
  // The cevians to the touchpoints have concurrent barycentric weights
  // 1/(s-a) : 1/(s-b) : 1/(s-c). Cancel denominators before normalizing.
  const weights = sides.map((_, i) => (semiperimeter - sides[(i + 1) % 3]!) *
    (semiperimeter - sides[(i + 2) % 3]!));
  const total = weights.reduce((a, b) => a + b, 0);
  const weighted = (key: "x" | "y") =>
    vertices.reduce((sum, v, i) => sum + v[key] * weights[i]!, 0) / total;
  const gergonne = { x: weighted("x"), y: weighted("y") };
  const nineCenter: Pt = midpoint(circumcenter, orthocenter);
  const circumradius = distance(circumcenter, A);
  const nineRadius = circumradius / 2;
  const inradius = area / semiperimeter;
  const ninePoints = [
    ...midpoints,
    ...feet,
    midpoint(orthocenter, A),
    midpoint(orthocenter, B),
    midpoint(orthocenter, C),
  ];

  const oh = distance(circumcenter, orthocenter);
  const og = distance(circumcenter, centroid);
  const gh = distance(centroid, orthocenter);
  const oi = distance(circumcenter, incenter);
  const nineError = Math.max(
    ...ninePoints.map((p) => Math.abs(distance(nineCenter, p) - nineRadius)),
  );
  const acute = vertices.every((v, i) =>
    dot(sub(vertices[(i + 1) % 3]!, v), sub(vertices[(i + 2) % 3]!, v)) > 1e-9);

  const checks: Check[] = [
    {
      label: ["HG = 2·GO", "HG = 2·GO"],
      left: gh,
      right: 2 * og,
      error: Math.abs(gh - 2 * og),
    },
    {
      label: ["Mọi điểm chín điểm cách N bán kính R/2", "Nine points lie R/2 from N"],
      left: nineError,
      right: 0,
      error: nineError,
    },
    {
      label: ["OI² = R² − 2Rr", "OI² = R² − 2Rr"],
      left: oi * oi,
      right: circumradius * circumradius - 2 * circumradius * inradius,
      error: Math.abs(
        oi * oi - (circumradius * circumradius - 2 * circumradius * inradius),
      ),
    },
    {
      label: ["OH² = 9R² − (a²+b²+c²)", "OH² = 9R² − (a²+b²+c²)"],
      left: oh * oh,
      right:
        9 * circumradius * circumradius - (sa * sa + sb * sb + sc * sc),
      error: Math.abs(
        oh * oh -
          (9 * circumradius * circumradius - (sa * sa + sb * sb + sc * sc)),
      ),
    },
    {
      label: ["R = abc / (4Δ)", "R = abc / (4Δ)"],
      left: circumradius,
      right: (sa * sb * sc) / (4 * area),
      error: Math.abs(circumradius - (sa * sb * sc) / (4 * area)),
    },
    {
      label: ["I cách đều ba cạnh", "I is equidistant from all sides"],
      left: Math.max(
        ...["a", "b", "c"].map((_, i) => {
          const from = [A, B, C][i]!,
            to = [B, C, A][i]!,
            line = sub(to, from);
          return Math.abs(cross(line, sub(incenter, from))) / distance(from, to);
        }),
      ),
      right: inradius,
      error: Math.max(
        ...["a", "b", "c"].map((_, i) => {
          const from = [A, B, C][i]!,
            to = [B, C, A][i]!,
            line = sub(to, from);
          return Math.abs(
            Math.abs(cross(line, sub(incenter, from))) / distance(from, to) -
              inradius,
          );
        }),
      ),
    },
  ];

  return {
    ok: true,
    sides,
    perimeter,
    area,
    semiperimeter,
    centroid,
    orthocenter,
    circumcenter,
    incenter,
    nineCenter,
    nineRadius,
    circumradius,
    inradius,
    midpoints,
    feet,
    touch,
    angleFeet,
    gergonne,
    ninePoints,
    acute,
    checks,
  };
}

/** Hướng vuông góc với đoạn AB, dùng cho trung trực. */
export function perpendicular(a: Pt, b: Pt): Pt {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    len = Math.hypot(dx, dy) || 1;
  return { x: -dy / len, y: dx / len };
}

/** Kéo dài đoạn AB thêm `pad` về hai phía, dùng để vẽ đường thẳng. */
export function extend(a: Pt, b: Pt, pad: number): [Pt, Pt] {
  const dx = b.x - a.x,
    dy = b.y - a.y,
    len = Math.hypot(dx, dy) || 1;
  const ux = (dx / len) * pad,
    uy = (dy / len) * pad;
  return [
    { x: a.x - ux, y: a.y - uy },
    { x: b.x + ux, y: b.y + uy },
  ];
}

/** Diện tích tam giác, dùng trong bài kiểm tra. */
export function triangleArea(tri: Triangle): number {
  return (
    Math.abs(cross(sub(tri.b, tri.a), sub(tri.c, tri.a))) / 2
  );
}

/** Tích vô hướng, dùng trong bài kiểm tra. */
export function dotProduct(p: Pt, q: Pt): number {
  return dot(p, q);
}
