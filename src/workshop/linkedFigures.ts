import { alphabet, construct, type Shape } from "./construction.ts";
import {
  angleBisectorDirection,
  circleCircle,
  contactPoints,
  inversePoint,
  triangleCenters,
  foot,
  intersectLines,
  lineCircle,
  midpoint,
  perpendicularDirection,
  translate,
  type Pt,
} from "./plane.ts";

export type Named = Pt & { name: string };
export function freshName(used: Set<string>, preferred?: string) {
  if (preferred && !used.has(preferred)) return preferred;
  let i = 0;
  while (used.has(alphabet[i] ?? `P${i + 1}`)) i++;
  return alphabet[i] ?? `P${i + 1}`;
}

export type Operation =
  | "mid"
  | "mirror"
  | "halfTurn"
  | "perp"
  | "parallelLine"
  | "intersect"
  | "bisect"
  | "mediatrix"
  | "lineCircle"
  | "circleCircle"
  | "tangents"
  | "invert"
  | "centers"
  | "polyAround"
  | "turn"
  | "shift";
export type FigureLink = {
  shape: Shape | Operation;
  /** Số cạnh của hình mẫu và đa giác đều; với phép quay là góc quay tính bằng độ. */
  sides: number;
  anchors: string[];
  // Map diagram labels to fresh board points. Only anchors may be shared.
  outputs: Record<string, string>;
};

// A hand construction and a template participate in the same dependency graph.
// Never merge two outputs just because they have the same initial coordinates.
export function derive(shape: FigureLink["shape"], points: Pt[], sides = 0): Record<string, Pt> | null {
  if (!points.every(p => p && Number.isFinite(p.x) && Number.isFinite(p.y))) return null;
  const [a, b, c, d] = points;
  if (!a || !b) return null;
  // An affine midpoint remains defined when its endpoints meet, e.g. A = H
  // for a right triangle. This does not establish a line through A and H.
  if (shape === "mid") return { M: midpoint(a, b) };
  // Tịnh tiến P theo vectơ AB. Khác dựng song song: P được phép nằm trên đường AB.
  if (shape === "shift") return c ? { Q: { x: c.x + (b.x - a.x), y: c.y + (b.y - a.y) } } : null;
  if (Math.hypot(b.x - a.x, b.y - a.y) < 1e-8) return null;
  if (shape === "mirror" || shape === "bisect" || shape === "perp" || shape === "parallelLine") {
    if (!c) return null;
    const cross = (b.x-a.x)*(c.y-a.y) - (b.y-a.y)*(c.x-a.x);
    if (Math.abs(cross) <= 1e-9 * Math.hypot(b.x-a.x,b.y-a.y) * Math.hypot(c.x-a.x,c.y-a.y)) return null;
  }
  switch (shape) {
    case "turn":
      return Number.isFinite(sides) ? { Q: rotateAround(a, b, sides) } : null;
    case "polyAround": {
      // Khác hình mẫu "regular" (dựng trên một cạnh): đa giác này dựng từ tâm và một đỉnh.
      if (!Number.isInteger(sides) || sides < 3 || sides > 12) return null;
      const out: Record<string, Pt> = {};
      for (let k = 1; k < sides; k += 1) out[`V${k + 1}`] = rotateAround(a, b, (360 * k) / sides);
      return out;
    }
    case "halfTurn":
      return { Q: { x: a.x + (a.x - b.x), y: a.y + (a.y - b.y) } };
    case "mirror": {
      if (!c) return null;
      const H = foot(a,b,c);
      return { H, Q: { x: H.x + (H.x - c.x), y: H.y + (H.y - c.y) } };
    }
    case "centers":
      return c ? triangleCenters(a, b, c) : null;
    case "tangents":
      return c ? contactPoints(a, b, c) : null;
    case "invert": {
      const Q = c && inversePoint(a, b, c);
      return Q ? { Q } : null;
    }
    case "parallelLine":
      return c ? { D: translate(a, b, c) } : null;
    case "perp":
      return c ? { H: foot(a, b, c) } : null;
    case "mediatrix": {
      const M = midpoint(a, b);
      return { M, P: perpendicularDirection(a, b, M) };
    }
    case "bisect": {
      if (!c) return null;
      const dir = angleBisectorDirection(a, b, c);
      if (!dir) return null;
      // Use the actual intersection with AC, not a one-pixel direction marker.
      const ab = Math.hypot(a.x - b.x, a.y - b.y),
        bc = Math.hypot(c.x - b.x, c.y - b.y);
      const t = ab / (ab + bc);
      return { D: { x: a.x + t * (c.x - a.x), y: a.y + t * (c.y - a.y) } };
    }
    case "intersect": {
      const P = c && d && intersectLines(a, b, c, d);
      return P ? { P } : null;
    }
    case "lineCircle": {
      if (!c || !d || Math.hypot(c.x - d.x, c.y - d.y) < 1e-8) return null;
      const [P, Q] = lineCircle(a, b, c, d);
      if (!P) return null;
      return Q && Math.hypot(Q.x - P.x, Q.y - P.y) > 1e-8 ? { P, Q } : { P };
    }
    case "circleCircle": {
      if (!c || !d) return null;
      const [P, Q] = circleCircle(a, b, c, d);
      if (!P) return null;
      return Q && Math.hypot(Q.x - P.x, Q.y - P.y) > 1e-8 ? { P, Q } : { P };
    }
    default:
      return construct(shape, a, b, c, sides)?.points ?? null;
  }
}

/**
 * Quay điểm p quanh tâm o một góc tính bằng độ, chiều dương là ngược chiều kim đồng hồ trên màn hình.
 * Bảng vẽ có trục y hướng xuống, nên công thức đổi dấu so với hệ trục toán học.
 */
export function rotateAround(o: Pt, p: Pt, degrees: number): Pt {
  const r = (degrees * Math.PI) / 180;
  const dx = p.x - o.x;
  const dy = p.y - o.y;
  return { x: o.x + dx * Math.cos(r) + dy * Math.sin(r), y: o.y - dx * Math.sin(r) + dy * Math.cos(r) };
}

export function isDerived(links: FigureLink[], name: string) {
  return links.some((link) => Object.values(link.outputs).includes(name));
}

// A figure can only depend on earlier figures. Evaluate in creation order,
// rejecting the entire move if any dependent figure would become degenerate.
export function moveLinked(points: Named[], links: FigureLink[], name: string, to: Pt) {
  if (isDerived(links, name) || !Number.isFinite(to.x) || !Number.isFinite(to.y)) return null;
  const next = new Map(points.map((p) => [p.name, p]));
  if (!next.has(name)) return null;
  next.set(name, { ...to, name });
  for (const { shape, sides, anchors, outputs } of links) {
    const inputs = anchors.map((key) => next.get(key));
    if (!inputs.every((p): p is Named => !!p)) return null;
    const drawing = derive(shape, inputs, sides);
    if (!drawing) return null;
    for (const [key, target] of Object.entries(outputs)) {
      const p = drawing[key];
      if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) return null;
      next.set(target, { x: p.x, y: p.y, name: target });
    }
  }
  return Array.from(next.values());
}

// Preserve surviving points when a figure loses an anchor. Reused names
// must never take over a deleted point's former dependencies.
export function removeLinks(links: FigureLink[], name: string) {
  return links
    .filter((link) => !link.anchors.includes(name))
    .map((link) => ({
      ...link,
      outputs: Object.fromEntries(Object.entries(link.outputs).filter(([, target]) => target !== name)),
    }))
    .filter((link) => Object.keys(link.outputs).length > 0);
}
