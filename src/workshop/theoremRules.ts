import type { DeductionDB, ProofStep } from "./deductive.ts";
import type { FigureLink } from "./linkedFigures.ts";
import type { NewGoal } from "./theoremGoals.ts";

type Emit = (
  kind: NewGoal,
  names: string[],
  vi: string,
  en: string,
  deps?: string[],
  steps?: ProofStep[],
) => void;
type Cevian = { vertex: string; line: [string, string]; key?: string };

// These rules use construction data and earlier facts only. The caller checks
// that the selected lines and triangles are nondegenerate on the current board.
export function theoremRules(db: DeductionDB, links: FigureLink[], emit: Emit, boardNames: string[]) {
  // An apex need not have been used in an earlier construction. Limit the
  // automatic search only. Explicit queries still have the exact checker.
  const vertices = new Set([...links.flatMap((l) => l.anchors), ...boardNames].slice(0, 96));
  const groups = new Map<string, Map<string, Cevian>>();
  function record(type: string, a: string, b: string, c: string, line: [string, string], key?: string) {
    if (new Set([a, b, c]).size !== 3) return;
    const id = type + "|" + [a, b, c].sort().join(":");
    if (!groups.has(id)) groups.set(id, new Map());
    groups.get(id)!.set(a, { vertex: a, line, key });
  }
  for (const { a, b, m, key } of db.midpoints) {
    for (const x of vertices) {
      if (x === a || x === b || x === m) continue;
      record("median", x, a, b, [x, m], key);
      emit(
        "median",
        [x, a, b, m],
        `Theo Apollonius, cộng bình phương độ dài hai vectơ ${x}${m} ± ${m}${a} được ${x}${a}² + ${x}${b}² = 2${x}${m}² + ${a}${b}²/2.`,
        `By Apollonius, summing the squared norms of ${x}${m} ± ${m}${a} gives ${x}${a}² + ${x}${b}² = 2${x}${m}² + ${a}${b}²/2.`,
        [key],
      );
      emit(
        "equalArea",
        [x, a, m, x, m, b],
        `Hai đáy ${a}${m} và ${m}${b} bằng nhau trên cùng đường thẳng. Hai tam giác chung chiều cao từ ${x} nên có diện tích bằng nhau.`,
        `The equal bases ${a}${m} and ${m}${b} lie on the same line. Both triangles have the same height from ${x}, hence equal areas.`,
        [key],
      );
    }
  }
  for (const m of db.midpoints)
    for (const n of db.midpoints) {
      if (m === n || m.m === n.m) continue;
      const x = [m.a, m.b].find((p) => p === n.a || p === n.b);
      if (!x) continue;
      const b = m.a === x ? m.b : m.a,
        c = n.a === x ? n.b : n.a;
      if (b >= c) continue;
      emit(
        "similar",
        [x, m.m, n.m, x, b, c],
        `Phép vị tự tâm ${x}, tỉ số 1/2 đưa ${b}, ${c} đến ${m.m}, ${n.m}. Vì vậy hai tam giác đồng dạng.`,
        `Dilation about ${x} by 1/2 sends ${b}, ${c} to ${m.m}, ${n.m}, proving similarity.`,
        [m.key, n.key],
      );
    }

  for (const { l1, l2, key } of db.perps) {
    const a = l1.find((v) => l2.includes(v));
    if (!a) continue;
    const b = l1.find((v) => v !== a)!,
      c = l2.find((v) => v !== a)!;
    emit(
      "pythagoras",
      [a, b, c],
      `Tam giác ${a}${b}${c} vuông tại ${a}. Theo Pythagore, ${b}${c}² = ${a}${b}² + ${a}${c}².`,
      `Triangle ${a}${b}${c} is right at ${a}. By Pythagoras, ${b}${c}² = ${a}${b}² + ${a}${c}².`,
      [key],
    );
  }

  const secants: { center: string; rim: string; start: string; p: string; q: string }[] = [];
  for (const { shape, anchors, outputs: o } of links) {
    const [a, b, c, d] = anchors as [string, string, string, string];
    if ((shape === "perp" || shape === "mirror") && o.H) {
      record("altitude", c, a, b, [c, o.H]);
      for (const x of [a, b])
        emit(
          "tangent",
          [c, o.H, o.H, x],
          `Theo phép chiếu, ${c}${o.H} vuông góc với ${a}${b} tại ${o.H}. Đường thẳng ${a}${b} tiếp xúc đường tròn tâm ${c}, bán kính ${c}${o.H}.`,
          `By projection, ${c}${o.H} is perpendicular to ${a}${b} at ${o.H}. Thus ${a}${b} is tangent to the circle with center ${c} and radius ${c}${o.H}.`,
        );
    }
    if (shape === "mediatrix" && o.M && o.P) {
      for (const x of vertices) record("normal", x, a, b, [o.M, o.P]);
    }
    if (shape === "bisect" && o.D) {
      record("bisector", b, a, c, [b, o.D]);
      emit(
        "ratio",
        [a, b, c, o.D],
        `${b}${o.D} là phân giác trong của ∠${a}${b}${c}. Hai tam giác hai bên có cùng chiều cao từ ${b} xuống ${a}${c}. Tính diện tích theo hai góc bằng nhau ở ${b} cho ${a}${o.D}/${o.D}${c} = ${a}${b}/${b}${c}.`,
        `${b}${o.D} bisects ∠${a}${b}${c}. Compare areas using the common height from ${b} to ${a}${c}, then the equal angles at ${b}, to get ${a}${o.D}/${o.D}${c} = ${a}${b}/${b}${c}.`,
      );
    }
    if (shape === "lineCircle" && o.P && o.Q) {
      for (const start of [a, b]) secants.push({ center: c, rim: d, start, p: o.P, q: o.Q });
    }
  }
  for (const [id, group] of groups) {
    if (group.size !== 3) continue;
    const entries = [...group.values()];
    const triangle = entries.map((x) => x.vertex).join("");
    const names = entries.flatMap((x) => x.line);
    const lines = entries.map((x) => x.line.join("")).join(", ");
    const [a, b, c] = entries.map((entry) => entry.vertex) as [string, string, string];
    const family = id.split("|")[0] as "median" | "altitude" | "normal" | "bisector";
    const first = {
      median: ["trung tuyến", "median"],
      altitude: ["đường cao", "altitude"],
      normal: ["đường trung trực", "perpendicular bisector"],
      bisector: ["phân giác trong", "internal angle bisector"],
    }[family];
    const why = {
      median: [
        `Ba đường trung tuyến của △${triangle} đi qua trọng tâm. Tọa độ trung bình của ba đỉnh chia từng trung tuyến theo tỉ số 2∶1.`,
        `The three medians of △${triangle} meet at the centroid. The average of the three vertices divides each median in ratio 2∶1.`,
      ],
      altitude: [
        `Gọi X là giao hai đường cao đầu của △${triangle}. Khai triển theo vectơ cho X${a}·${b}${c} + X${b}·${c}${a} + X${c}·${a}${b} = 0. Hai tích đầu bằng 0 nên X cũng thuộc đường cao thứ ba.`,
        `Let X be the intersection of the first two altitudes of △${triangle}. Expanding vectors gives X${a}·${b}${c} + X${b}·${c}${a} + X${c}·${a}${b} = 0. The first two terms vanish, placing X on the third altitude.`,
      ],
      normal: [
        `Đó là ba đường trung trực của △${triangle}. Giao hai đường đầu cách đều ba đỉnh nên thuộc đường trung trực còn lại.`,
        `These are the perpendicular bisectors of △${triangle}. The first two meet at a point equidistant from all vertices, hence on the third.`,
      ],
      bisector: [
        `Đó là ba phân giác trong của △${triangle}. Giao điểm hai phân giác trong nằm trong tam giác và cách đều ba cạnh nên nằm trên phân giác trong còn lại.`,
        `These are the internal bisectors of △${triangle}. The first two meet inside the triangle at equal distances from all sides, hence on the third bisector.`,
      ],
    } as const;
    const reason = why[family];
    const steps = entries.map(({ vertex, line }) => {
      const others = entries.filter((x) => x.vertex !== vertex).map((x) => x.vertex);
      const base = others.join(""),
        side = family === "normal" ? base : vertex;
      const segment = line.join("");
      return {
        vi:
          family === "normal"
            ? `${segment} là ${first[0]} của ${base}.`
            : family === "bisector"
              ? `${segment} là ${first[0]} của ∠${others[0]}${vertex}${others[1]}.`
              : `${segment} là ${first[0]} từ ${vertex} đến ${base}.`,
        en: `${segment} is the ${first[1]} ${family === "normal" ? "of" : "from"} ${side}.`,
      };
    });
    emit(
      "concurrent",
      names,
      `${reason[0]} Vậy ${lines} đồng quy.`,
      `${reason[1]} Thus ${lines} are concurrent.`,
      entries.flatMap((x) => (x.key ? [x.key] : [])),
      steps,
    );
  }

  for (const [i, s] of secants.entries())
    for (const t of secants.slice(i + 1)) {
      if (s.start !== t.start || s.center !== t.center || s.rim !== t.rim || s.p === t.p) continue;
      const x = s.start;
      emit(
        "product",
        [x, s.p, s.q, t.p, t.q],
        `Hai cát tuyến qua ${x} cắt cùng đường tròn tâm ${s.center}. Theo định lý phương tích, mỗi tích độ dài bằng |${x}${s.center}² − ${s.center}${s.rim}²|.`,
        `Both secants through ${x} meet the same circle centered at ${s.center}. By power of a point each product equals |${x}${s.center}² − ${s.center}${s.rim}²|.`,
        [],
        [
          {
            vi: `Trên mỗi cát tuyến, chọn vectơ đơn vị u. Điểm ${x} + λu thuộc đường tròn khi λ² + 2(→${s.center}${x}·u)λ + ${x}${s.center}² − ${s.center}${s.rim}² = 0.`,
            en: `Choose a unit vector u along either secant. The point ${x} + λu lies on the circle when λ² + 2(→${s.center}${x}·u)λ + ${x}${s.center}² − ${s.center}${s.rim}² = 0.`,
          },
          {
            vi: "Theo Viète, tích hai nghiệm bằng số hạng tự do, không phụ thuộc hướng u. Lấy trị tuyệt đối để chuyển từ khoảng cách có hướng sang độ dài.",
            en: "By Vieta’s formula the product of the two roots is the constant term, independent of u. Take absolute values to convert signed distances into lengths.",
          },
        ],
      );
    }
  for (const { shape, anchors, outputs } of links) {
    if ((shape !== "perp" && shape !== "mirror") || !outputs.H) continue;
    const [a, b, c] = anchors as [string, string, string];
    const h = outputs.H;
    // A tangent and a secant must refer to exactly the same circle.
    for (const { center, rim, start, p, q } of secants) {
      if (center !== c || rim !== h || (start !== a && start !== b)) continue;
      emit(
        "product",
        [start, p, q, h, h],
        `${c}${h} ⟂ ${start}${h} nên ${start}${h} là tiếp tuyến. Theo Pythagore và phương tích, ${start}${h}² = ${start}${c}² − ${c}${h}² = ${start}${p}·${start}${q}.`,
        `${c}${h} ⟂ ${start}${h} makes ${start}${h} tangent. By Pythagoras and power of a point, ${start}${h}² = ${start}${c}² − ${c}${h}² = ${start}${p}·${start}${q}.`,
      );
    }
    // The altitude theorem requires an established right angle at c.
    const side = (pair: string[], other: string) => pair.includes(c) && pair.includes(other);
    const right = db.perps.find(({ l1, l2 }) => (side(l1, a) && side(l2, b)) || (side(l1, b) && side(l2, a)));
    if (right) {
      emit(
        "similar",
        [a, h, c, c, h, b],
        `Hai tam giác ${a}${h}${c} và ${c}${h}${b} đều vuông tại ${h}. Góc tại ${a} của tam giác đầu và góc tại ${c} của tam giác sau cùng phụ với góc tại ${b}, nên hai tam giác đồng dạng.`,
        `Triangles ${a}${h}${c} and ${c}${h}${b} are right at ${h}. Their first angles are complementary to the angle at ${b}, giving AA similarity.`,
        [right.key],
      );
      emit(
        "product",
        [h, a, b, c, c],
        `Đường cao ${c}${h} chia tam giác vuông thành hai tam giác đồng dạng theo góc – góc. Do đó ${h}${a}/${h}${c} = ${h}${c}/${h}${b}, suy ra ${h}${c}² = ${h}${a}·${h}${b}.`,
        `Altitude ${c}${h} splits the right triangle into two AA-similar triangles. Thus ${h}${a}/${h}${c} = ${h}${c}/${h}${b}, giving ${h}${c}² = ${h}${a}·${h}${b}.`,
        [right.key],
      );
    }
  }

  // Diagonals with a common midpoint certify a parallelogram, even when
  // its vertices are outputs of another construction.
  for (const [i, m] of db.midpoints.entries())
    for (const n of db.midpoints.slice(i + 1)) {
      if (m.m !== n.m) continue;
      const [a, b, c, d] = [m.a, n.a, m.b, n.b] as const;
      const deps = [m.key, n.key];
      emit(
        "parallelogram",
        [a, b, c, d],
        `Hai đường chéo cắt nhau tại trung điểm chung nên ${a}${b}${c}${d} là hình bình hành. Áp dụng đẳng thức hình bình hành cho hai vectơ cạnh tại ${a}.`,
        `The diagonals bisect each other, making ${a}${b}${c}${d} a parallelogram. Apply the parallelogram identity at ${a}.`,
        deps,
      );
      emit(
        "congruent",
        [a, b, c, c, d, a],
        `Phép quay 180° quanh ${m.m} đổi chỗ ${a} và ${c}, ${b} và ${d}. Phép quay bảo toàn độ dài nên hai tam giác bằng nhau.`,
        `A half-turn about ${m.m} swaps ${a} with ${c} and ${b} with ${d}. Rotations preserve lengths, so the triangles are congruent.`,
        deps,
      );
    }

  // Group *proved* equal radii by center and by reference endpoint.
  // A common center alone does not identify a circle.
  const radii = new Map<string, Map<string, Map<string, string>>>();
  for (const { p1, p2, key } of db.equals) {
    const o = p1.find(p => p2.includes(p));
    if (!o) continue;
    const x = p1.find(p => p !== o)!, y = p2.find(p => p !== o)!;
    if (x === y) continue;
    if (!radii.has(o)) radii.set(o, new Map());
    const pairs = radii.get(o)!;
    for (const [base, other] of [[x, y], [y, x]] as const) {
      if (!pairs.has(base)) pairs.set(base, new Map());
      pairs.get(base)!.set(other, key);
      for (const m of db.midpoints) {
        if (m.m !== o || (m.a !== base && m.b !== base) || m.a === other || m.b === other) continue;
        emit(
          "thales", [m.a, m.b, other, o],
          `Vì →${o}${m.a} = −→${o}${m.b}, ta có →${other}${m.a}·→${other}${m.b} = ${o}${other}² − ${o}${base}² = 0. Do đó ∠${m.a}${other}${m.b} = 90°.`,
          `Since →${o}${m.a} = −→${o}${m.b}, the dot product →${other}${m.a}·→${other}${m.b} = ${o}${other}² − ${o}${base}² = 0. Thus ∠${m.a}${other}${m.b} = 90°.`,
          [m.key, key],
        );
      }
    }
    emit(
      "isosceles", [o, x, y],
      `So sánh △${o}${x}${y} và △${o}${y}${x}. Hai cạnh bên bằng nhau và cạnh ${x}${y} chung. Theo cạnh – cạnh – cạnh, ∠${o}${x}${y} = ∠${o}${y}${x}.`,
      `Triangles ${o}${x}${y} and ${o}${y}${x} are congruent by SSS, sharing base ${x}${y}. Therefore ∠${o}${x}${y} = ∠${o}${y}${x}.`,
      [key],
    );
  }

  // The segment joining two midpoints of one triangle.
  for (let i = 0; i < db.midpoints.length; i++)
    for (let j = i + 1; j < db.midpoints.length; j++) {
      const m = db.midpoints[i]!,
        n = db.midpoints[j]!;
      const shared = [m.a, m.b].find((s) => n.a === s || n.b === s);
      if (!shared) continue;
      const b = m.a === shared ? m.b : m.a;
      const c = n.a === shared ? n.b : n.a;
      if (b === c) continue;
      emit(
        "midsegment",
        [shared, b, c, m.m, n.m],
        `Trong △${shared}${b}${c}, ${m.m} và ${n.m} là trung điểm hai cạnh ${shared}${b}, ${shared}${c}. Đường nối hai trung điểm song song cạnh thứ ba và bằng nửa cạnh đó.`,
        `In △${shared}${b}${c}, ${m.m} and ${n.m} are the midpoints of ${shared}${b} and ${shared}${c}. The segment joining them is parallel to the third side and half as long.`,
        [m.key, n.key],
      );
    }

  // A point on the perpendicular through the midpoint of a segment.
  for (const { l1, l2, key } of db.perps) {
    for (const mid of db.midpoints) {
      const pair = [l1, l2];
      const line = pair.find((l) => l.includes(mid.m) && !l.includes(mid.a) && !l.includes(mid.b));
      const base = pair.find((l) => l.includes(mid.a) && l.includes(mid.b));
      if (!line || !base) continue;
      const p = line.find((v) => v !== mid.m);
      if (!p || p === mid.a || p === mid.b) continue;
      emit(
        "perpBisector",
        [p, mid.a, mid.b, mid.m],
        `${mid.m} là trung điểm ${mid.a}${mid.b} và ${p}${mid.m} ⟂ ${mid.a}${mid.b}. Hai tam giác vuông tại ${mid.m} bằng nhau theo cạnh–góc–cạnh, nên ${p}${mid.a} = ${p}${mid.b}.`,
        `${mid.m} is the midpoint of ${mid.a}${mid.b} and ${p}${mid.m} ⟂ ${mid.a}${mid.b}. The right triangles at ${mid.m} are congruent by SAS, so ${p}${mid.a} = ${p}${mid.b}.`,
        [mid.key, key],
      );
    }
  }

  // Require one equality for this pair of chords, and a separate
  // equality linking every other radius to the same reference radius.
  for (const { p1: [x, y], p2: [u, v], key } of db.equals) {
    for (const [o, group] of radii) {
      const circle = group.get(x);
      if (!circle) continue;
      const ends = [...new Set([x, y, u, v])].filter(p => p !== x);
      if (!ends.every(p => circle.has(p))) continue;
      emit(
        "equalChords", [o, x, y, u, v],
        `Các bán kính bằng nhau. Bình phương khoảng cách từ ${o} đến một dây dài l bằng ${o}${x}² − l²/4. Thay l = ${x}${y} và l = ${u}${v} được hai giá trị bằng nhau.`,
        `The radii are equal. Squared distance from ${o} to a chord of length l is ${o}${x}² − l²/4. Substituting ${x}${y} and ${u}${v} gives the same value.`,
        [key, ...ends.map(p => circle.get(p)!)],
      );
    }
  }
}
