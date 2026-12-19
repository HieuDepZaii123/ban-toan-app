import type { DeductionDB, DeducedFact, ProofStep } from "./deductive.ts";
import type { Relation } from "./symbolic.ts";

type Key = (kind: Relation, names: string[]) => string;
type Goal = "ceva" | "menelaus" | "stewart" | "ptolemy" | "angle" | "parallelogram";
const step = (vi: string, en: string): ProofStep => ({ vi, en });

// Backward chaining for explicit queries. Only earlier certified facts may
// serve as premises. Numeric domain checks are performed by the caller.
export function classicalProof(db: DeductionDB, key: Key, kind: Relation, names: string[]): DeducedFact | null {
  const [a, b, c, d, e, f] = names as [string, string, string, string, string, string];
  const col = (...p: string[]) => key("collinear", p);
  const conclude = (deps: string[], steps: ProofStep[], vi: string, en: string) =>
    deps.every((k) => db.facts.has(k)) ? { key: key(kind, names), kind, names, deps, steps, vi, en } : null;
  if (kind === "ceva" || kind === "menelaus") {
    const sides = [col(b, c, d), col(c, a, e), col(a, b, f)];
    if (!sides.every((k) => db.facts.has(k))) return null;
    const ratios = `${b}${d}/${d}${c} · ${c}${e}/${e}${a} · ${a}${f}/${f}${b}`;
    if (kind === "ceva") {
      const concurrent = key("concurrent", [a, d, b, e, c, f]);
      const x = ["X", "Y", "Z", "T", "U", "V", "W"].find((n) => !names.includes(n))!;
      return conclude(
        [...sides, concurrent],
        [
          step(
            `Gọi ${x} là giao điểm chung. Kí hiệu [UVW] là diện tích có hướng của tam giác UVW. So sánh hai tam giác chung chiều cao từ ${a} xuống ${b}${c} rồi thay ${d} bằng ${x} trên ${a}${d}, cả hai diện tích cùng nhân với hệ số có hướng ${a}${x}/${a}${d}. Suy ra ${b}${d}/${d}${c} = [${a}${b}${d}]/[${a}${d}${c}] = [${x}${a}${b}]/[${x}${c}${a}].`,
            `Let ${x} be the common point and [UVW] the signed area. Compare areas with common altitude from ${a} to ${b}${c}. Replacing ${d} by ${x} on ${a}${d} scales both areas by the same signed ratio ${a}${x}/${a}${d}. Thus ${b}${d}/${d}${c} = [${a}${b}${d}]/[${a}${d}${c}] = [${x}${a}${b}]/[${x}${c}${a}].`,
          ),
          step(
            `Đổi vòng các đỉnh, hai tỉ số tiếp theo là [${x}${b}${c}]/[${x}${a}${b}] và [${x}${c}${a}]/[${x}${b}${c}].`,
            `Cycling the vertices gives [${x}${b}${c}]/[${x}${a}${b}] and [${x}${c}${a}]/[${x}${b}${c}].`,
          ),
        ],
        `Nhân và khử các diện tích khác 0, ta được hệ thức Ceva ${ratios} = 1.`,
        `Cancel the nonzero areas in the product to get Ceva’s identity ${ratios} = 1.`,
      );
    }
    return conclude(
      [...sides, col(d, e, f)],
      [
        step(
          `Gọi h(P) là khoảng cách có dấu từ P tới đường ${d}${e}. Giá trị này biến thiên tuyến tính trên mỗi cạnh và bằng 0 tại ${d}, ${e}, ${f}.`,
          `Let h(P) be signed distance to line ${d}${e}. It varies linearly along each side and vanishes at ${d}, ${e}, ${f}.`,
        ),
        step(
          `${b}${d}/${d}${c} = −h(${b})/h(${c}), ${c}${e}/${e}${a} = −h(${c})/h(${a}), ${a}${f}/${f}${b} = −h(${a})/h(${b}).`,
          `The signed ratios are −h(${b})/h(${c}), −h(${c})/h(${a}) and −h(${a})/h(${b}).`,
        ),
      ],
      `Nhân ba tỉ số và khử các khoảng cách khác 0. Ba dấu âm cho hệ thức Menelaus ${ratios} = −1.`,
      `Cancel the nonzero distances. Three minus signs give Menelaus’ identity ${ratios} = −1.`,
    );
  }
  if (kind === "stewart") {
    return conclude(
      [col(b, c, d)],
      [
        step(
          `Đặt t = ${b}${d}/${b}${c} theo chiều ${b} đến ${c}. Khi đó →${a}${d} = (1−t)→${a}${b} + t→${a}${c}.`,
          `Take signed t = ${b}${d}/${b}${c} in the direction from ${b} to ${c}. Then →${a}${d} = (1−t)→${a}${b} + t→${a}${c}.`,
        ),
        step(
          `Bình phương rồi dùng 2→${a}${b}·→${a}${c} = ${a}${b}² + ${a}${c}² − ${b}${c}² để khử tích vô hướng.`,
          `Square the norm and substitute 2→${a}${b}·→${a}${c} = ${a}${b}² + ${a}${c}² − ${b}${c}².`,
        ),
      ],
      `Thay t và 1−t = ${d}${c}/${b}${c}, nhân với ${b}${c} rồi chuyển vế được đẳng thức Stewart.`,
      `Substitute t and 1−t = ${d}${c}/${b}${c}, multiply by ${b}${c} and rearrange to obtain Stewart’s identity.`,
    );
  }
  if (kind === "ptolemy") {
    // The diagonal order matters. The convexity guard belongs to measureGoal.
    const k = ["K", "L", "J", "Y", "Z"].find((x) => !names.includes(x))!;
    return conclude(
      [key("cyclic", names)],
      [
        step(
          `Vì tứ giác lồi, lấy ${k} giữa ${a} và ${c} sao cho ∠${a}${b}${k} = ∠${d}${b}${c}.`,
          `In this convex quadrilateral choose ${k} between ${a} and ${c} with ∠${a}${b}${k} = ∠${d}${b}${c}.`,
        ),
        step(
          `Góc nội tiếp cùng chắn dây ${b}${c} bằng nhau. Do đó △${a}${b}${k} ∼ △${d}${b}${c}, suy ra ${a}${k}·${b}${d} = ${a}${b}·${c}${d}.`,
          `The inscribed angles over chord ${b}${c} are equal. Thus △${a}${b}${k} ∼ △${d}${b}${c}, so ${a}${k}·${b}${d} = ${a}${b}·${c}${d}.`,
        ),
        step(
          `Trừ hai góc bằng nhau ở ${b} và dùng dây ${a}${b}, ta có △${b}${c}${k} ∼ △${b}${d}${a}. Do đó ${k}${c}·${b}${d} = ${b}${c}·${a}${d}.`,
          `Subtract the equal angles at ${b} and use chord ${a}${b}. Then △${b}${c}${k} ∼ △${b}${d}${a}, giving ${k}${c}·${b}${d} = ${b}${c}·${a}${d}.`,
        ),
      ],
      `Cộng hai đẳng thức và dùng ${a}${k} + ${k}${c} = ${a}${c} được hệ thức Ptolemy.`,
      `Add the identities and use ${a}${k} + ${k}${c} = ${a}${c} to obtain Ptolemy’s identity.`,
    );
  }
  if (kind === "parallelogram") {
    const mids = names.map((n) => db.midpoints.find((m) => m.m === n));
    if (!mids.every((m) => !!m)) return null;
    const edges = mids.map((m) => [m.a, m.b]);
    const shared = edges.map((edge, i) => edge.find((n) => edges[(i + 1) % 4]!.includes(n)));
    if (shared.includes(undefined) || new Set(shared).size !== 4) return null;
    const [x, y, z, w] = shared as [string, string, string, string];
    return conclude(
      mids.map((m) => m.key),
      [
        step(
          `Theo định lý đường trung bình, →${a}${b} = →${d}${c} = ½→${w}${y}.`,
          `By the midpoint theorem →${a}${b} = →${d}${c} = ½→${w}${y}.`,
        ),
        step(`Tương tự, →${b}${c} = →${a}${d} = ½→${x}${z}.`, `Likewise →${b}${c} = →${a}${d} = ½→${x}${z}.`),
      ],
      `Vậy bốn trung điểm tạo thành hình bình hành ${a}${b}${c}${d} theo Varignon. Cộng bình phương độ dài tổng và hiệu hai vectơ cạnh kề cho đẳng thức hình bình hành.`,
      `By Varignon the four midpoints form parallelogram ${a}${b}${c}${d}. Add the squared norms of the sum and difference of adjacent sides to get the parallelogram law.`,
    );
  }
  if (kind === "angle") {
    if (a === d && c === f && b !== e)
      return conclude(
        [key("cyclic", [a, b, c, e])],
        [],
        `Hai góc nội tiếp cùng chắn dây có hướng ${a}${c}, nên bằng nhau theo modulo 180° ngay cả khi hai đỉnh nằm khác phía của dây.`,
        `Both inscribed angles subtend the same directed chord ${a}${c}, so they agree modulo 180° even on opposite sides of the chord.`,
      );
    if (
      b === e &&
      c === d &&
      db.bisectors.some((x) => x.b === b && x.d === c && ((x.a === a && x.c === f) || (x.a === f && x.c === a)))
    )
      return conclude(
        [col(a, f, c)],
        [],
        `Theo phép dựng, ${b}${c} là phân giác trong của ∠${a}${b}${f}, nên hai góc bằng nhau.`,
        `By construction ${b}${c} bisects ∠${a}${b}${f}, so the two angles are equal.`,
      );
    if (a === f && b === d && c === e)
      return conclude(
        [key("equal", [a, b, a, c])],
        [],
        `Tam giác cân tại ${a} có hai góc đáy bằng nhau.`,
        `The triangle is isosceles at ${a}, hence its base angles are equal.`,
      );
  }
  return null;
}

// Only propose goals whose structural premises are already known. No scan
// over all six-tuples, especially during pointer moves.
export function extendClassical(db: DeductionDB, key: Key, add: (f: DeducedFact) => void, vertices: string[]) {
  const propose = (kind: Goal, names: string[]) => {
    const fact = classicalProof(db, key, kind, names);
    if (fact) add(fact);
  };
  const lines = new Map<string, [string, string][]>();
  for (const fact of [...db.facts.values()]) {
    const [a, b, c, d, e, f] = fact.names as [string, string, string, string, string, string];
    if (fact.kind === "concurrent") propose("ceva", [a, c, e, b, d, f]);
    if (fact.kind === "cyclic") {
      for (const [u, v, w, x] of [
        [a, b, c, d],
        [a, c, b, d],
        [a, b, d, c],
      ] as const) {
        propose("ptolemy", [u, v, w, x]);
        propose("angle", [u, v, w, u, x, w]);
        propose("angle", [v, u, x, v, w, x]);
      }
    }
    if (fact.kind === "collinear") {
      for (const [u, v, w] of [
        [a, b, c],
        [b, c, a],
        [c, a, b],
      ] as const) {
        if (!lines.has(u)) lines.set(u, []);
        lines.get(u)!.push([v, w]);
      }
      for (const apex of vertices.slice(0, 12)) {
        if (!fact.names.includes(apex)) propose("stewart", [apex, a, b, c]);
      }
    }
  }
  for (const { a, b, c, d } of db.bisectors) propose("angle", [a, b, d, d, b, c]);
  for (const { p1, p2 } of db.equals) {
    const a = p1.find((n) => p2.includes(n));
    if (!a) continue;
    const b = p1.find((n) => n !== a)!,
      c = p2.find((n) => n !== a)!;
    propose("angle", [a, b, c, b, c, a]);
  }
  // Trace four consecutive sides by their shared vertices.
  const edges = new Map<string, Map<string, string>>();
  for (const { a, b, m } of db.midpoints) {
    for (const [u, v] of [
      [a, b],
      [b, a],
    ] as const) {
      if (!edges.has(u)) edges.set(u, new Map());
      edges.get(u)!.set(v, m);
    }
  }
  let paths = 1200;
  cycles: for (const [w, adj] of edges)
    for (const [x, a] of adj)
      for (const [y, b] of edges.get(x)!)
        for (const [z, c] of edges.get(y)!) {
          if (--paths < 0) break cycles;
          const d = adj.get(z);
          if (d && new Set([w, x, y, z]).size === 4) propose("parallelogram", [a, b, c, d]);
        }
  // A known transversal D,E,F plus three known side incidences.
  let budget = 2000;
  for (const line of db.lines) {
    const [d, e, f] = [...line] as [string, string, string];
    for (const bc of lines.get(d) ?? [])
      for (const ca of lines.get(e) ?? []) {
        if (--budget < 0) return;
        const c = bc.find((n) => ca.includes(n));
        if (!c) continue;
        const b = bc.find((n) => n !== c)!,
          a = ca.find((n) => n !== c)!;
        const path = [a, b, c, d, e, f];
        if (new Set(path).size === 6) propose("menelaus", path);
      }
  }
}
