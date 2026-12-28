import type { DeducedFact, DeductionDB, ProofStep } from "./deductive.ts";
import type { FigureLink } from "./linkedFigures.ts";
import type { Relation } from "./symbolic.ts";

type Key = (kind: Relation, points: string[]) => string;
const step = (vi: string, en: string): ProofStep => ({ vi, en });

// Derived statements require explicit links or earlier proof nodes. Never
// identify two points or two circles by sampling their current coordinates.
export function centerRules(
  db: DeductionDB, links: FigureLink[], key: Key, add: (fact: DeducedFact) => boolean, board: string[],
) {
  function emit(kind: Relation, names: string[], deps: string[], ...lines: ProofStep[]) {
    const last = lines.pop()!;
    add({ kind, key: key(kind, names), names, deps, ...last, steps: lines });
  }
  const vertices = [...new Set([...board, ...links.flatMap(l => l.anchors)])].slice(0, 96);
  for (const { shape, anchors, outputs: o } of links) {
    const [a, b, c] = anchors as [string, string, string];
    if ((shape === "centroid" || shape === "centers") && o.G) {
      // Feature a separate test point before special cases such as P = G.
      const ordinary = vertices.filter(x => !anchors.includes(x) && !Object.values(o).includes(x));
      for (const x of new Set([...ordinary, ...vertices])) {
        const g = o.G;
        emit("leibniz", [a, b, c, g, x], [],
          step(`${g} là trọng tâm △${a}${b}${c}, do đó →${g}${a} + →${g}${b} + →${g}${c} = 0.`,
            `${g} is the centroid of △${a}${b}${c}, so →${g}${a} + →${g}${b} + →${g}${c} = 0.`),
          step(`Khai triển ba bình phương qua ${g}. Vì tổng trên bằng 0 nên các tích chéo triệt tiêu. Tổng cần tìm bằng 3${x}${g}² + ${g}${a}² + ${g}${b}² + ${g}${c}².`,
            `Expand all three squares through ${g}. The zero vector sum cancels the cross terms. The result is 3${x}${g}² + ${g}${a}² + ${g}${b}² + ${g}${c}².`),
          step(`Khai triển các bình phương cạnh dưới dạng hiệu hai vectơ gốc ${g}. Tổng ba bình phương cạnh bằng ba lần tổng ba bình phương khoảng cách từ ${g} đến các đỉnh. Thế vào ta được hệ thức Leibniz.`,
            `Expand the squared sides using differences of vectors based at ${g}. Their sum is three times the sum of squared distances to ${g}. Substitution gives Leibniz’s identity.`));
      }
    }
    if (shape === "centers" && o.O && o.H) {
      const O = o.O, H = o.H;
      const deps = [b, c].map(x => key("circle", [O, a, x]));
      const origin = step(
        `Đặt u = →${O}${a}, v = →${O}${b}, w = →${O}${c}. Điểm có vectơ u + v + w nằm trên đường cao từ ${a} vì (v + w)·(v − w) = |v|² − |w|² = 0. Tương tự tại ${b}, nên →${O}${H} = u + v + w.`,
        `Write u = →${O}${a}, v = →${O}${b}, w = →${O}${c}. The point u + v + w lies on the altitude from ${a} since (v + w)·(v − w) = |v|² − |w|² = 0. Likewise at ${b}, hence →${O}${H} = u + v + w.`);
      if (o.G) emit("euler", [a, b, c, O, o.G, H], deps, origin,
        step(`Vì →${O}${o.G} = (u + v + w)/3, ba điểm ${O}, ${o.G}, ${H} nằm trên đường Euler theo thứ tự ấy và ${o.G}${H} = 2${O}${o.G}.`,
          `Since →${O}${o.G} = (u + v + w)/3, the Euler line contains ${O}, ${o.G}, ${H} in this order with ${o.G}${H} = 2${O}${o.G}.`));
      if (o.N) emit("ninePoint", [a, b, c, O, H, o.N], deps, origin,
        step(`${o.N} là trung điểm của ${O} và ${H}. Lấy ${o.N} làm gốc, hai trung điểm của ${b}${c} và ${a}${H} có vectơ −u/2 và u/2. Chúng là hai đầu một đường kính dài ${O}${a}.`,
          `${o.N} is halfway between ${O} and ${H}. Relative to ${o.N}, the midpoints of ${b}${c} and ${a}${H} have vectors −u/2 and u/2. They span a diameter of length ${O}${a}.`),
        step(`Chân đường cao từ ${a} nhìn đường kính đó dưới góc vuông, hoặc trùng một đầu đường kính. Đổi vòng các đỉnh cho ba trung điểm cạnh, ba trung điểm nối đỉnh với trực tâm và ba chân đường cao.`,
          `The altitude foot from ${a} subtends a right angle at this diameter or coincides with an endpoint. Cycling gives three side midpoints, three vertex–orthocenter midpoints and three altitude feet.`));
    }
    if (shape !== "tangents" && shape !== "invert") continue;
    if (shape === "invert" && o.Q) {
      const q = o.Q;
      emit("inverse", [a, b, c, q], [],
        step(`Dựng →${a}${q} = (${a}${b}²/${a}${c}²)·→${a}${c}. Hệ số dương nên ${q} thuộc tia ${a}${c}.`,
          `By construction →${a}${q} = (${a}${b}²/${a}${c}²)·→${a}${c}. The positive scale factor puts ${q} on ray ${a}${c}.`),
        step(`Lấy độ dài rồi nhân với ${a}${c} > 0 cho ${a}${c}·${a}${q} = ${a}${b}².`,
          `Take lengths and multiply by ${a}${c} > 0 to obtain ${a}${c}·${a}${q} = ${a}${b}².`));
    }
    if (shape !== "tangents") continue;
    const { T, U, H } = o;
    for (const x of [T, U]) if (x) {
      emit("tangent", [a, b, x, c], [key("circle", [a, b, x]), key("perpendicular", [a, x, c, x])],
        step(`Vậy ${c}${x} là tiếp tuyến tại ${x}.`, `Thus ${c}${x} is tangent at ${x}.`));
    }
    if (!T || !U) continue;
    const pair = [a, b, c, T, U];
    emit("twoTangents", pair, [key("equal", [c, T, c, U])],
      step(`Hai đoạn tiếp tuyến từ ${c} có cùng độ dài.`, `The two tangent segments from ${c} have the same length.`));
    if (!H) continue;
    const deps = [key("midpoint", [T, U, H]), key("perpendicular", [a, c, T, U]), key("collinear", [a, c, H])];
    const projection = step(
      `Trong tam giác ${a}${T}${c} vuông tại ${T}, hai tam giác ${a}${H}${T} và ${a}${T}${c} có chung góc tại ${a} nên đồng dạng. Do đó ${a}${H}/${a}${T} = ${a}${T}/${a}${c}.`,
      `In right triangle ${a}${T}${c}, right triangles ${a}${H}${T} and ${a}${T}${c} share the angle at ${a}. Similarity gives ${a}${H}/${a}${T} = ${a}${T}/${a}${c}.`);
    emit("inverse", [a, b, c, H], deps, projection,
      step(`${H} nằm giữa ${a}, ${c} và ${a}${H}·${a}${c} = ${a}${b}² nên ${H} là ảnh nghịch đảo của ${c}.`,
        `${H} is between ${a} and ${c} with ${a}${H}·${a}${c} = ${a}${b}². Thus ${H} is the inverse of ${c}.`));
    emit("polar", [...pair, H], [key("inverse", [a, b, c, H])],
      step(`Đường thẳng ${T}${U} qua ${H} và vuông góc với ${a}${c}. Theo định nghĩa, đó là đường cực của ${c}.`,
        `Line ${T}${U} passes through ${H} perpendicular to ${a}${c}. By definition it is the polar of ${c}.`));
  }

  // Simson works on any cyclic quadruple with the three actual projection
  // links. No assumption about the order of the four points on the circle.
  const feet = new Map<string, string>();
  const projected = new Set<string>();
  const id = (p: string, x: string, y: string) => p + "|" + [x, y].sort().join(":");
  for (const {shape, anchors, outputs} of links) {
    if ((shape !== "perp" && shape !== "mirror") || !outputs.H) continue;
    const [x, y, p] = anchors as [string, string, string];
    feet.set(id(p, x, y), outputs.H);
    projected.add(p);
  }
  if (feet.size < 3) return;
  for (const fact of db.facts.values()) {
    if (fact.kind !== "cyclic") continue;
    for (const p of fact.names) {
      if (!projected.has(p)) continue;
      const [a,b,c] = fact.names.filter(n => n !== p) as [string,string,string];
      const d = feet.get(id(p,b,c)), e = feet.get(id(p,c,a)), f = feet.get(id(p,a,b));
      if (!d || !e || !f || new Set([d,e,f]).size < 3) continue;
      const deps = [fact.key, key("perpendicular", [p,d,b,c]), key("perpendicular", [p,e,c,a]), key("perpendicular", [p,f,a,b])];
      emit("collinear", [d,e,f], deps,
        step(`${d}, ${e}, ${f} là hình chiếu của ${p} lên ${b}${c}, ${c}${a}, ${a}${b}. Các góc vuông cho hai tứ giác nội tiếp ${p}${d}${c}${e} và ${p}${e}${a}${f} khi các đỉnh phân biệt.`,
          `${d}, ${e}, ${f} are the projections of ${p} on ${b}${c}, ${c}${a}, ${a}${b}. The right angles give cyclic quadrilaterals ${p}${d}${c}${e} and ${p}${e}${a}${f} for distinct vertices.`),
        step(`Theo góc nội tiếp định hướng modulo 180°, ∠${d}${e}${p} ≡ ∠${b}${c}${p} ≡ ∠${b}${a}${p} ≡ ∠${f}${e}${p}.`,
          `Using directed inscribed angles modulo 180°, ∠${d}${e}${p} ≡ ∠${b}${c}${p} ≡ ∠${b}${a}${p} ≡ ∠${f}${e}${p}.`),
        step(`Vậy ${d}, ${e}, ${f} thẳng hàng trên đường Simson. Nếu một chân chiếu trùng đỉnh, cho ${p} tiến tới vị trí này trên đường tròn. Các hình chiếu và định thức thẳng hàng liên tục nên kết luận vẫn đúng.`,
          `Hence ${d}, ${e}, ${f} lie on the Simson line. If a foot coincides with a vertex, approach this position along the circle. Projections and the collinearity determinant are continuous, so the conclusion persists.`));
    }
  }
}
