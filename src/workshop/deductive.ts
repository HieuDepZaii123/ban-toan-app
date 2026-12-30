import { rightSideRules } from "./rightSideRules.ts";
import { centerRules } from "./centerRules.ts";
import { classicalProof, extendClassical } from "./classicalRules.ts";
import { theoremRules } from "./theoremRules.ts";
import { extended } from "./theoremGoals.ts";
import { alphabet } from "./construction.ts";
import type { FigureLink, Named } from "./linkedFigures.ts";
import type { Relation } from "./symbolic.ts";

export type ProofStep = {
  vi: string;
  en: string;
};

export type DeducedFact = {
  key: string;
  kind: Relation;
  names: string[];
  vi: string;
  en: string;
  deps: string[];
  steps?: ProofStep[];
};

const segKey = (a: string, b: string) => (a < b ? a + ":" + b : b + ":" + a);
const pairKey = (k: string, a: string, b: string) => (a < b ? `${k}|${a}|${b}` : `${k}|${b}|${a}`);

export function canonicalKey(kind: Relation, names: string[]): string {
  const [a, b, c, d] = names as [string, string, string, string];
  if (extended(kind)) {
    const [e,f] = [names[4]!, names[5]!];
    const triangle = (...p: string[]) => p.sort().join(":");
    switch (kind) {
      case "ceva":
      case "menelaus":
        return kind+"|"+[a+":"+d,b+":"+e,c+":"+f].sort().join("|");
      case "stewart": return kind+"|"+a+"|"+segKey(b,c)+"|"+d;
      case "ptolemy": return pairKey(kind,segKey(a,c),segKey(b,d));
      case "angle": {
        const key=(p:string[],q:string[])=>pairKey(kind,p.join(":"),q.join(":"));
        return [key([a,b,c],[d,e,f]),key([c,b,a],[f,e,d])].sort()[0]!;
      }
      case "concurrent": return "concurrent|" + [segKey(a,b),segKey(c,d),segKey(e,f)].sort().join("|");
      case "equalArea": return pairKey(kind,triangle(a,b,c),triangle(d,e,f));
      case "similar":
      case "congruent": {
        // A simultaneous permutation preserves the vertex correspondence.
        const pairs = (x: string[], y: string[]) => x.map((v,i)=>v+":"+y[i]).sort().join("|");
        return pairKey(kind,pairs([a,b,c],[d,e,f]),pairs([d,e,f],[a,b,c]));
      }
      case "product": return pairKey(kind+"|"+a,segKey(b,c),segKey(d,e));
      case "pythagoras": return kind+"|"+a+"|"+segKey(b,c);
      case "median": return kind+"|"+a+"|"+segKey(b,c)+"|"+d;
      case "parallelogram": return pairKey(kind,segKey(a,c),segKey(b,d));
      case "ratio": return kind+"|"+segKey(a,c)+"|"+b+"|"+d;
      case "tangent": return kind+"|"+names.join("|");
      case "inverse": return kind+"|"+a+"|"+b+"|"+segKey(c,d);
      case "twoTangents":
      case "polar": return [kind, a, b, c, segKey(d,e), ...(kind === "polar" ? [f] : [])].join("|");
      case "leibniz": return [kind, triangle(a,b,c), d, e].join("|");
      case "euler":
      case "ninePoint": return [kind, triangle(a,b,c), d, e, f].join("|");
      case "thales": return kind+"|"+segKey(a,b)+"|"+c+"|"+d;
      case "isosceles": return "isos|"+a+"|"+segKey(b,c);
      case "midsegment": return pairKey(kind+"|"+a, b+":"+d, c+":"+e);
      case "perpBisector": return kind+"|"+segKey(b,c)+"|"+a+"|"+d;
      case "equalChords": {
        const c1=segKey(b,c), c2=segKey(d,e);
        return "chords|"+a+"|"+[c1,c2].sort().join("|");
      }
    }
  }
  switch (kind) {
    case "parallel":
      return pairKey("par", segKey(a, b), segKey(c, d));
    case "perpendicular":
      return pairKey("perp", segKey(a, b), segKey(c, d));
    case "equal":
      return pairKey("eq", segKey(a, b), segKey(c, d));
    case "half":
      return `half|${segKey(a, b)}|${segKey(c, d)}`;
    case "midpoint":
      return `mid|${segKey(a, b)}|${c}`;
    case "collinear":
      return `col|${[a, b, c].sort().join(":")}`;
    case "circle":
      return `cir|${a}|${segKey(b, c)}`;
    case "cyclic":
      return `cyc|${[a, b, c, d].sort().join(":")}`;
  }
}

type LineEq = Set<string>; // set of collinear point names

export type DeductionDB = {
  admissible?: (fact: DeducedFact) => boolean;
  facts: Map<string, DeducedFact>;
  lines: LineEq[];
  midpoints: Array<{ a: string; b: string; m: string; key: string }>;
  equals: Array<{ s1: string; s2: string; p1: [string, string]; p2: [string, string]; key: string }>;
  parallels: Array<{ l1: [string, string]; l2: [string, string]; key: string }>;
  perps: Array<{ l1: [string, string]; l2: [string, string]; key: string }>;
  bisectors: Array<{ a: string; b: string; c: string; d: string; key: string }>;
  halves: Array<{ s1: [string, string]; s2: [string, string]; key: string }>;
};

function addFact(db: DeductionDB, fact: DeducedFact): boolean {
  if (db.facts.has(fact.key) || fact.deps.some(key => !db.facts.has(key))) return false;
  if (db.admissible && !db.admissible(fact)) return false;
  db.facts.set(fact.key, fact);
  return true;
}

function sameLine(db: DeductionDB, a: string, b: string, c: string): boolean {
  return db.lines.some((s) => s.has(a) && s.has(b) && s.has(c));
}

function sharesLine(db: DeductionDB, a: string, b: string, c: string, d: string): boolean {
  return db.lines.some((s) => s.has(a) && s.has(b) && s.has(c) && s.has(d));
}

function registerLinePoints(db: DeductionDB, pts: string[], depKey: string) {
  if (pts.length !== 3 || new Set(pts).size !== 3) return;
  // Shared labels can be coincident. Never merge lines solely by label.
  const key = canonicalKey("collinear", pts);
  if (addFact(db, {
    key, kind: "collinear", names: pts,
    vi: `${pts.join(", ")} thẳng hàng theo phép dựng.`,
    en: `${pts.join(", ")} are collinear by construction.`,
    deps: depKey ? [depKey] : [],
  })) db.lines.push(new Set(pts));
}

function emitMid(db: DeductionDB, a: string, b: string, m: string, vi: string, en: string, deps: string[] = []) {
  if (a === b || a === m || b === m) return;
  const key = canonicalKey("midpoint", [a, b, m]);
  if (addFact(db, { key, kind: "midpoint", names: [a, b, m], vi, en, deps })) {
    db.midpoints.push({ a, b, m, key });
  }
  registerLinePoints(db, [a, m, b], key);
  emitEqual(db, a, m, m, b, `${m} là trung điểm ${a}${b} nên ${a}${m} = ${m}${b}.`, `${m} is the midpoint of ${a}${b}, so ${a}${m} = ${m}${b}.`, [key]);
  emitHalf(db, a, m, a, b, `${m} là trung điểm ${a}${b} nên 2${a}${m} = ${a}${b}.`, `${m} is the midpoint of ${a}${b}, so 2${a}${m} = ${a}${b}.`, [key]);
  emitHalf(db, m, b, a, b, `${m} là trung điểm ${a}${b} nên 2${m}${b} = ${a}${b}.`, `${m} is the midpoint of ${a}${b}, so 2${m}${b} = ${a}${b}.`, [key]);
}

function emitEqual(
  db: DeductionDB,
  a: string,
  b: string,
  c: string,
  d: string,
  vi: string,
  en: string,
  deps: string[] = [],
) {
  if (a === b || c === d || segKey(a, b) === segKey(c, d)) return;
  const key = canonicalKey("equal", [a, b, c, d]);
  if (addFact(db, { key, kind: "equal", names: [a, b, c, d], vi, en, deps })) {
    db.equals.push({ s1: segKey(a, b), s2: segKey(c, d), p1: [a, b], p2: [c, d], key });
  }
}

function emitHalf(
  db: DeductionDB,
  a: string,
  b: string,
  c: string,
  d: string,
  vi: string,
  en: string,
  deps: string[] = [],
) {
  if (a === b || c === d) return;
  const key = canonicalKey("half", [a, b, c, d]);
  if (addFact(db, { key, kind: "half", names: [a, b, c, d], vi, en, deps })) {
    db.halves.push({ s1: [a, b], s2: [c, d], key });
  }
}

function emitParallel(
  db: DeductionDB,
  a: string,
  b: string,
  c: string,
  d: string,
  vi: string,
  en: string,
  deps: string[] = [],
) {
  if (a === b || c === d || sharesLine(db, a, b, c, d)) return;
  const key = canonicalKey("parallel", [a, b, c, d]);
  if (addFact(db, { key, kind: "parallel", names: [a, b, c, d], vi, en, deps })) {
    db.parallels.push({ l1: [a, b], l2: [c, d], key });
  }
}

function emitPerp(
  db: DeductionDB,
  a: string,
  b: string,
  c: string,
  d: string,
  vi: string,
  en: string,
  deps: string[] = [],
) {
  if (a === b || c === d || segKey(a, b) === segKey(c, d)) return;
  const key = canonicalKey("perpendicular", [a, b, c, d]);
  if (addFact(db, { key, kind: "perpendicular", names: [a, b, c, d], vi, en, deps })) {
    db.perps.push({ l1: [a, b], l2: [c, d], key });
  }
}

function emitCircle(
  db: DeductionDB,
  o: string,
  r: string,
  p: string,
  vi: string,
  en: string,
  deps: string[] = [],
) {
  if (o === r || o === p || r === p) return;
  const key = canonicalKey("circle", [o, r, p]);
  addFact(db, { key, kind: "circle", names: [o, r, p], vi, en, deps });
  emitEqual(db, o, r, o, p, `${p} thuộc đường tròn (${o}, ${o}${r}) nên ${o}${p} = ${o}${r}.`, `${p} lies on circle (${o}, ${o}${r}), so ${o}${p} = ${o}${r}.`, [key]);
}

function emitCyclic(
  db: DeductionDB,
  pts: [string, string, string, string],
  vi: string,
  en: string,
  deps: string[] = [],
) {
  if (new Set(pts).size < 4) return;
  const key = canonicalKey("cyclic", pts);
  addFact(db, { key, kind: "cyclic", names: pts, vi, en, deps });
}

function seedShapeAxioms(db: DeductionDB, link: FigureLink) {
  const { shape, anchors, outputs, sides } = link;
  const [A, B, C, D] = anchors as [string, string, string, string];
  const out = (k: string) => outputs[k];
  const tag = (vi: string, en: string) => ({ vi, en });

  switch (shape) {
    case "centers": {
      const { O, G, H, N } = outputs;
      if (O) for (const x of [B, C]) {
        emitCircle(db, O, A, x,
          `${O} là giao hai đường trung trực của tam giác ${A}${B}${C}, nên ${O}${A} = ${O}${x}.`,
          `${O} is the intersection of two perpendicular bisectors of triangle ${A}${B}${C}, hence ${O}${A} = ${O}${x}.`);
      }
      if (O && H && N) emitMid(db, O, H, N,
        `Theo phép dựng, ${N} là trung điểm ${O}${H}.`, `By construction, ${N} bisects ${O}${H}.`);
      if (H) for (const [x, y, z] of [[A, B, C], [B, C, A], [C, A, B]] as const) {
        emitPerp(db, x, H, y, z,
          `${H} là trực tâm nên ${x}${H} ⟂ ${y}${z} khi ${x} ≠ ${H}.`,
          `${H} is the orthocenter, so ${x}${H} ⟂ ${y}${z} when ${x} ≠ ${H}.`);
      }
      if (O && G && H) {
        const deps = [B, C].map(x => canonicalKey("circle", [O, A, x]));
        const vi = `Lấy ${O} làm gốc. Vectơ trực tâm bằng tổng ba vectơ đỉnh và vectơ trọng tâm bằng một phần ba tổng ấy. Do đó →${O}${H} = 3→${O}${G}.`;
        const en = `With ${O} as origin, the orthocenter vector is the sum of the vertex vectors and the centroid vector is a third of that sum. Thus →${O}${H} = 3→${O}${G}.`;
        const names = [O, G, H];
        addFact(db, { kind: "collinear", key: canonicalKey("collinear", names), names, vi, en, deps });
        emitHalf(db, O, G, G, H, vi, en, deps);
      }
      break;
    }
    case "tangents": {
      const { T, U, H } = outputs;
      for (const x of [T, U]) if (x) {
        emitCircle(db, A, B, x,
          `Tiếp điểm ${x} thuộc đường tròn tâm ${A} bán kính ${A}${B}.`,
          `Contact point ${x} lies on the circle centered at ${A} of radius ${A}${B}.`);
        emitPerp(db, A, x, C, x,
          `Bán kính ${A}${x} vuông góc với tiếp tuyến ${C}${x} tại ${x}.`,
          `Radius ${A}${x} is perpendicular to tangent ${C}${x} at ${x}.`);
      }
      if (T && U) {
        const deps = [T, U].flatMap(x => [canonicalKey("circle", [A, B, x]), canonicalKey("perpendicular", [A, x, C, x])]);
        emitEqual(db, C, T, C, U,
          `Theo Pythagore, ${C}${T}² = ${A}${C}² − ${A}${B}² = ${C}${U}². Suy ra ${C}${T} = ${C}${U}.`,
          `Pythagoras gives ${C}${T}² = ${A}${C}² − ${A}${B}² = ${C}${U}². Hence ${C}${T} = ${C}${U}.`, deps);
        const reasons = [...deps, canonicalKey("equal", [C, T, C, U])];
        emitPerp(db, A, C, T, U,
          `${A} và ${C} cùng cách đều ${T}, ${U}, nên ${A}${C} là trung trực của ${T}${U}.`,
          `Both ${A} and ${C} are equidistant from ${T}, ${U}, so ${A}${C} perpendicularly bisects ${T}${U}.`, reasons);
        if (H) {
          emitMid(db, T, U, H,
            `${H} là giao điểm của dây ${T}${U} và đường trung trực ${A}${C}.`,
            `${H} is where chord ${T}${U} meets its perpendicular bisector ${A}${C}.`,
            [canonicalKey("perpendicular", [A, C, T, U])]);
          registerLinePoints(db, [A, C, H], canonicalKey("midpoint", [T, U, H]));
        }
      }
      break;
    }
    case "mid": {
      const M = out("M");
      if (M) emitMid(db, A, B, M, `${M} là trung điểm của ${A}${B} (theo phép dựng).`, `${M} is the midpoint of ${A}${B} by construction.`);
      break;
    }
    case "midline": {
      const M = out("M"), N = out("N");
      if (M) emitMid(db, A, B, M, `${M} là trung điểm của ${A}${B} (theo phép dựng).`, `${M} is the midpoint of ${A}${B} by construction.`);
      if (N) emitMid(db, A, C, N, `${N} là trung điểm của ${A}${C} (theo phép dựng).`, `${N} is the midpoint of ${A}${C} by construction.`);
      break;
    }
    case "centroid": {
      const M = out("M"), N = out("N"), P = out("P"), G = out("G");
      if (M) emitMid(db, B, C, M, `${M} là trung điểm ${B}${C} (theo phép dựng).`, `${M} is the midpoint of ${B}${C} by construction.`);
      if (N) emitMid(db, C, A, N, `${N} là trung điểm ${C}${A} (theo phép dựng).`, `${N} is the midpoint of ${C}${A} by construction.`);
      if (P) emitMid(db, A, B, P, `${P} là trung điểm ${A}${B} (theo phép dựng).`, `${P} is the midpoint of ${A}${B} by construction.`);
      if (G && M) {
        registerLinePoints(db, [A, G, M], "");
        emitHalf(db, G, M, A, G, `Trọng tâm ${G} chia trung tuyến ${A}${M} theo tỉ lệ ${A}${G} = 2${G}${M}.`, `Centroid ${G} divides median ${A}${M} with ${A}${G} = 2${G}${M}.`);
      }
      if (G && N) {
        registerLinePoints(db, [B, G, N], "");
        emitHalf(db, G, N, B, G, `Trọng tâm ${G} chia trung tuyến ${B}${N} theo tỉ lệ ${B}${G} = 2${G}${N}.`, `Centroid ${G} divides median ${B}${N} with ${B}${G} = 2${G}${N}.`);
      }
      if (G && P) {
        registerLinePoints(db, [C, G, P], "");
        emitHalf(db, G, P, C, G, `Trọng tâm ${G} chia trung tuyến ${C}${P} theo tỉ lệ ${C}${G} = 2${G}${P}.`, `Centroid ${G} divides median ${C}${P} with ${C}${G} = 2${G}${P}.`);
      }
      break;
    }
    case "parallelLine": {
      const pD = out("D");
      if (pD) {
        emitParallel(db, A, B, C, pD, `Dựng ${C}${pD} = ${A}${B} bằng phép tịnh tiến vectơ ${A}${B}, nên ${A}${B} ∥ ${C}${pD}.`, `${C}${pD} is translated from ${A}${B}, so ${A}${B} ∥ ${C}${pD}.`);
        emitEqual(db, A, B, C, pD, `Theo phép tịnh tiến, ${C}${pD} = ${A}${B}.`, `By translation, ${C}${pD} = ${A}${B}.`);
        emitParallel(db, A, C, B, pD, `Tứ giác ${A}${B}${pD}${C} là hình bình hành nên ${A}${C} ∥ ${B}${pD}.`, `${A}${B}${pD}${C} is a parallelogram, so ${A}${C} ∥ ${B}${pD}.`);
        emitEqual(db, A, C, B, pD, `Tứ giác ${A}${B}${pD}${C} là hình bình hành nên ${A}${C} = ${B}${pD}.`, `${A}${B}${pD}${C} is a parallelogram, so ${A}${C} = ${B}${pD}.`);
      }
      break;
    }
    case "parallel": {
      const pD = out("D"), O = out("O");
      if (pD) {
        emitParallel(db, A, B, C, pD, `Theo cách dựng hình bình hành ${A}${B}${C}${pD}, ${A}${B} ∥ ${C}${pD}.`, `By construction of parallelogram ${A}${B}${C}${pD}, ${A}${B} ∥ ${C}${pD}.`);
        emitParallel(db, B, C, A, pD, `Theo cách dựng hình bình hành ${A}${B}${C}${pD}, ${B}${C} ∥ ${A}${pD}.`, `By construction of parallelogram ${A}${B}${C}${pD}, ${B}${C} ∥ ${A}${pD}.`);
        emitEqual(db, A, B, C, pD, `Cạnh đối hình bình hành ${A}${B}${C}${pD} bằng nhau: ${A}${B} = ${C}${pD}.`, `Opposite sides of parallelogram ${A}${B}${C}${pD} are equal: ${A}${B} = ${C}${pD}.`);
        emitEqual(db, B, C, A, pD, `Cạnh đối hình bình hành ${A}${B}${C}${pD} bằng nhau: ${B}${C} = ${A}${pD}.`, `Opposite sides of parallelogram ${A}${B}${C}${pD} are equal: ${B}${C} = ${A}${pD}.`);
        if (O) {
          emitMid(db, A, C, O, `${O} là giao hai đường chéo hình bình hành ${A}${B}${C}${pD} nên là trung điểm ${A}${C}.`, `${O} is the diagonal midpoint of parallelogram ${A}${B}${C}${pD} on ${A}${C}.`);
          emitMid(db, B, pD, O, `${O} là giao hai đường chéo hình bình hành ${A}${B}${C}${pD} nên là trung điểm ${B}${pD}.`, `${O} is the diagonal midpoint of parallelogram ${A}${B}${C}${pD} on ${B}${pD}.`);
        }
      }
      break;
    }
    case "halfTurn": {
      const Q = out("Q");
      if (Q) emitMid(db, B, Q, A,
        `Đối xứng tâm ${A} biến ${B} thành ${Q}, nên ${A} là trung điểm của ${B}${Q}.`,
        `The half-turn about ${A} maps ${B} to ${Q}, so ${A} is the midpoint of ${B}${Q}.`);
      break;
    }
    case "mirror": {
      const H = out("H"), Q = out("Q");
      if (H) {
        registerLinePoints(db, [A,B,H], "");
        emitPerp(db,C,H,A,B,`${H} là hình chiếu của ${C} trên ${A}${B}.`,`${H} is the foot from ${C} to ${A}${B}.`);
      }
      if (!Q) break;
      if (H) emitMid(db,C,Q,H,
        `Theo cách dựng ảnh đối xứng, ${H} là trung điểm của ${C}${Q}.`,
        `By reflection, ${H} is the midpoint of ${C}${Q}.`);
      emitPerp(db,C,Q,A,B,
        `Trục đối xứng ${A}${B} vuông góc với đoạn nối hai điểm đối xứng ${C}, ${Q}.`,
        `The reflection axis ${A}${B} is perpendicular to ${C}${Q}.`);
      break;
    }
    case "perp": {
      const H = out("H");
      if (H) {
        registerLinePoints(db, [A, B, H], "");
        emitPerp(db, C, H, A, B, `${H} là hình chiếu vuông góc của ${C} lên ${A}${B} nên ${C}${H} ⟂ ${A}${B}.`, `${H} is the perpendicular foot from ${C} to ${A}${B}, so ${C}${H} ⟂ ${A}${B}.`);
      }
      break;
    }
    case "mediatrix": {
      const M = out("M"), P = out("P");
      if (M) emitMid(db, A, B, M, `${M} là trung điểm ${A}${B} trên đường trung trực.`, `${M} is the midpoint of ${A}${B} on its perpendicular bisector.`);
      if (M && P) {
        emitPerp(db, M, P, A, B, `Đường trung trực ${M}${P} vuông góc với ${A}${B}.`, `Perpendicular bisector ${M}${P} is perpendicular to ${A}${B}.`);
        emitEqual(db, P, A, P, B, `${P} nằm trên đường trung trực của ${A}${B} nên ${P}${A} = ${P}${B}.`, `${P} lies on the perpendicular bisector of ${A}${B}, so ${P}${A} = ${P}${B}.`);
      }
      break;
    }
    case "intersect": {
      const P = out("P");
      if (P) {
        registerLinePoints(db, [A, B, P], "");
        registerLinePoints(db, [C, D, P], "");
      }
      break;
    }
    case "lineCircle": {
      const P = out("P"), Q = out("Q");
      if (P) {
        registerLinePoints(db, [A, B, P], "");
        emitCircle(db, C, D, P, `${P} là giao điểm của (${A}${B}) với đường tròn (${C}, ${C}${D}).`, `${P} lies on line ${A}${B} and circle (${C}, ${C}${D}).`);
      }
      if (Q) {
        registerLinePoints(db, [A, B, Q], "");
        emitCircle(db, C, D, Q, `${Q} là giao điểm của (${A}${B}) với đường tròn (${C}, ${C}${D}).`, `${Q} lies on line ${A}${B} and circle (${C}, ${C}${D}).`);
      }
      if (P && Q) {
        emitEqual(db, C, P, C, Q, `${P} và ${Q} cùng thuộc đường tròn tâm ${C} nên ${C}${P} = ${C}${Q}.`, `${P} and ${Q} lie on the same circle centered at ${C}, so ${C}${P} = ${C}${Q}.`);
      }
      break;
    }
    case "circleCircle": {
      const P = out("P"), Q = out("Q");
      if (P) {
        emitCircle(db, A, B, P, `${P} thuộc đường tròn (${A}, ${A}${B}).`, `${P} lies on circle (${A}, ${A}${B}).`);
        emitCircle(db, C, D, P, `${P} thuộc đường tròn (${C}, ${C}${D}).`, `${P} lies on circle (${C}, ${C}${D}).`);
      }
      if (Q) {
        emitCircle(db, A, B, Q, `${Q} thuộc đường tròn (${A}, ${A}${B}).`, `${Q} lies on circle (${A}, ${A}${B}).`);
        emitCircle(db, C, D, Q, `${Q} thuộc đường tròn (${C}, ${C}${D}).`, `${Q} lies on circle (${C}, ${C}${D}).`);
      }
      if (P && Q) {
        const radii = [A, C].map(o => canonicalKey("equal", [o, P, o, Q]));
        for (const [o, rim] of [[A, B], [C, D]] as const) {
          emitEqual(db, o, P, o, Q,
            `${o}${P} = ${o}${Q} vì cùng là bán kính đường tròn tâm ${o}.`,
            `${o}${P} = ${o}${Q} as radii of the circle centered at ${o}.`,
            [canonicalKey("circle", [o, rim, P]), canonicalKey("circle", [o, rim, Q])]);
        }
        emitPerp(db, P, Q, A, C,
          `Hai tâm phân biệt ${A} và ${C} đều cách đều ${P}, ${Q}. Vì vậy ${A}${C} là đường trung trực của dây chung ${P}${Q}, suy ra ${P}${Q} ⟂ ${A}${C}.`,
          `Both distinct centers ${A} and ${C} are equidistant from ${P} and ${Q}. Thus ${A}${C} bisects the common chord ${P}${Q} at right angles, so ${P}${Q} ⟂ ${A}${C}.`,
          radii);
      }
      break;
    }
    case "bisect": {
      const pD = out("D");
      if (pD) {
        registerLinePoints(db, [A, C, pD], "");
        db.bisectors.push({ a: A, b: B, c: C, d: pD, key: canonicalKey("collinear", [A, C, pD]) });
      }
      break;
    }
    case "equilateral": {
      const pC = out("C"), M = out("M");
      if (pC) {
        const msg = tag(`Tam giác đều ${A}${B}${pC} có ba cạnh bằng nhau.`, `Equilateral triangle ${A}${B}${pC} has three equal sides.`);
        emitEqual(db, A, B, B, pC, msg.vi, msg.en);
        emitEqual(db, B, pC, pC, A, msg.vi, msg.en);
        emitEqual(db, A, B, pC, A, msg.vi, msg.en);
        if (M) {
          emitMid(db, A, B, M, `${M} là trung điểm cạnh đáy ${A}${B}.`, `${M} is the midpoint of base ${A}${B}.`);
          emitPerp(db, pC, M, A, B, `Trong tam giác đều ${A}${B}${pC}, trung tuyến ${pC}${M} đồng thời là đường cao nên ${pC}${M} ⟂ ${A}${B}.`, `In equilateral triangle ${A}${B}${pC}, median ${pC}${M} is an altitude, so ${pC}${M} ⟂ ${A}${B}.`);
        }
      }
      break;
    }
    case "isosceles": {
      const pC = out("C"), M = out("M");
      if (pC) {
        emitEqual(db, pC, A, pC, B, `Tam giác ${pC}${A}${B} cân tại ${pC} nên ${pC}${A} = ${pC}${B}.`, `Triangle ${pC}${A}${B} is isosceles at ${pC}, so ${pC}${A} = ${pC}${B}.`);
        if (M) {
          emitMid(db, A, B, M, `${M} là trung điểm đáy ${A}${B}.`, `${M} is the midpoint of base ${A}${B}.`);
          emitPerp(db, pC, M, A, B, `Trong tam giác cân ${pC}${A}${B}, trung tuyến ${pC}${M} vuông góc đáy ${A}${B}.`, `In isosceles triangle ${pC}${A}${B}, median ${pC}${M} is perpendicular to ${A}${B}.`);
        }
      }
      break;
    }
    case "right":
    case "rightIso": {
      const pC = out("C"), M = out("M");
      if (pC) {
        emitPerp(db, A, B, A, pC, `Tam giác ${A}${B}${pC} vuông tại ${A} nên ${A}${B} ⟂ ${A}${pC}.`, `Right triangle ${A}${B}${pC} has right angle at ${A}, so ${A}${B} ⟂ ${A}${pC}.`);
        if (shape === "rightIso") {
          emitEqual(db, A, B, A, pC, `Tam giác ${A}${B}${pC} vuông cân tại ${A} nên ${A}${B} = ${A}${pC}.`, `Isosceles right triangle ${A}${B}${pC} has ${A}${B} = ${A}${pC}.`);
        }
        if (M) {
          emitMid(db, B, pC, M, `${M} là trung điểm cạnh huyền ${B}${pC}.`, `${M} is the midpoint of hypotenuse ${B}${pC}.`);
          emitEqual(db, M, A, M, B, `Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: ${M}${A} = ${M}${B}.`, `The median to the hypotenuse equals half of it: ${M}${A} = ${M}${B}.`);
          emitEqual(db, M, A, M, pC, `Trung tuyến ứng với cạnh huyền bằng nửa cạnh huyền: ${M}${A} = ${M}${pC}.`, `The median to the hypotenuse equals half of it: ${M}${A} = ${M}${pC}.`);
          emitCircle(db, M, B, A, `${M} cách đều ba đỉnh ${A}, ${B}, ${pC}.`, `${M} is equidistant from ${A}, ${B}, ${pC}.`);
          if (shape === "rightIso") {
            emitPerp(db, A, M, B, pC, `Tam giác vuông cân ${A}${B}${pC} có trung tuyến ${A}${M} vuông góc ${B}${pC}.`, `In isosceles right triangle ${A}${B}${pC}, median ${A}${M} is perpendicular to ${B}${pC}.`);
          }
        }
      }
      break;
    }
    case "square":
    case "rectangle": {
      const pC = out("C"), pD = out("D"), O = out("O");
      // A partial construction can retain C without retaining the fourth corner.
      if (pC && !pD) {
        emitPerp(db, A, B, B, pC, `Góc tại ${B} vuông nên ${A}${B} ⟂ ${B}${pC}.`, `Angle at ${B} is right, so ${A}${B} ⟂ ${B}${pC}.`);
      }
      if (pC && pD) {
        emitParallel(db, A, B, pC, pD, `Hai cạnh đối ${A}${B} ∥ ${pC}${pD}.`, `Opposite sides ${A}${B} ∥ ${pC}${pD}.`);
        emitParallel(db, B, pC, A, pD, `Hai cạnh đối ${B}${pC} ∥ ${A}${pD}.`, `Opposite sides ${B}${pC} ∥ ${A}${pD}.`);
        emitPerp(db, A, B, B, pC, `Góc tại ${B} vuông nên ${A}${B} ⟂ ${B}${pC}.`, `Angle at ${B} is right: ${A}${B} ⟂ ${B}${pC}.`);
        emitPerp(db, B, pC, pC, pD, `Góc tại ${pC} vuông nên ${B}${pC} ⟂ ${pC}${pD}.`, `Angle at ${pC} is right: ${B}${pC} ⟂ ${pC}${pD}.`);
        emitPerp(db, pC, pD, pD, A, `Góc tại ${pD} vuông nên ${pC}${pD} ⟂ ${pD}${A}.`, `Angle at ${pD} is right: ${pC}${pD} ⟂ ${pD}${A}.`);
        emitPerp(db, pD, A, A, B, `Góc tại ${A} vuông nên ${pD}${A} ⟂ ${A}${B}.`, `Angle at ${A} is right: ${pD}${A} ⟂ ${A}${B}.`);
        emitEqual(db, A, B, pC, pD, `Hai cạnh đối bằng nhau: ${A}${B} = ${pC}${pD}.`, `Opposite sides are equal: ${A}${B} = ${pC}${pD}.`);
        emitEqual(db, B, pC, A, pD, `Hai cạnh đối bằng nhau: ${B}${pC} = ${A}${pD}.`, `Opposite sides are equal: ${B}${pC} = ${A}${pD}.`);
        emitEqual(db, A, pC, B, pD, `Hai đường chéo bằng nhau: ${A}${pC} = ${B}${pD}.`, `Diagonals are equal: ${A}${pC} = ${B}${pD}.`);
        emitCyclic(db, [A, B, pC, pD], `Bốn đỉnh ${A}, ${B}, ${pC}, ${pD} cùng thuộc đường tròn ngoại tiếp.`, `Vertices ${A}, ${B}, ${pC}, ${pD} lie on a common circle.`);
        if (shape === "square") {
          emitEqual(db, A, B, B, pC, `Hình vuông ${A}${B}${pC}${pD} có bốn cạnh bằng nhau.`, `Square ${A}${B}${pC}${pD} has four equal sides.`);
          emitPerp(db, A, pC, B, pD, `Hai đường chéo hình vuông vuông góc: ${A}${pC} ⟂ ${B}${pD}.`, `Square diagonals are perpendicular: ${A}${pC} ⟂ ${B}${pD}.`);
        }
        if (O) {
          emitMid(db, A, pC, O, `${O} là trung điểm đường chéo ${A}${pC}.`, `${O} is the midpoint of diagonal ${A}${pC}.`);
          emitMid(db, B, pD, O, `${O} là trung điểm đường chéo ${B}${pD}.`, `${O} is the midpoint of diagonal ${B}${pD}.`);
          emitCircle(db, O, A, B, `${O} là tâm đường tròn ngoại tiếp qua ${A}, ${B}.`, `${O} is the circumcenter through ${A}, ${B}.`);
          emitCircle(db, O, A, pC, `${O} là tâm đường tròn ngoại tiếp qua ${A}, ${pC}.`, `${O} is the circumcenter through ${A}, ${pC}.`);
          emitCircle(db, O, A, pD, `${O} là tâm đường tròn ngoại tiếp qua ${A}, ${pD}.`, `${O} is the circumcenter through ${A}, ${pD}.`);
        }
      }
      break;
    }
    case "rhombus": {
      const pC = out("C"), pD = out("D"), O = out("O"), H = out("H");
      if (pC && pD) {
        emitEqual(db, A, B, B, pC, `Hình thoi ${A}${B}${pC}${pD} có bốn cạnh bằng nhau.`, `Rhombus ${A}${B}${pC}${pD} has four equal sides.`);
        emitEqual(db, B, pC, pC, pD, `Hình thoi ${A}${B}${pC}${pD} có bốn cạnh bằng nhau.`, `Rhombus ${A}${B}${pC}${pD} has four equal sides.`);
        emitEqual(db, pC, pD, pD, A, `Hình thoi ${A}${B}${pC}${pD} có bốn cạnh bằng nhau.`, `Rhombus ${A}${B}${pC}${pD} has four equal sides.`);
        emitParallel(db, A, B, pC, pD, `Cạnh đối hình thoi song song: ${A}${B} ∥ ${pC}${pD}.`, `Opposite sides of rhombus are parallel: ${A}${B} ∥ ${pC}${pD}.`);
        emitParallel(db, B, pC, A, pD, `Cạnh đối hình thoi song song: ${B}${pC} ∥ ${A}${pD}.`, `Opposite sides of rhombus are parallel: ${B}${pC} ∥ ${A}${pD}.`);
        emitPerp(db, A, pC, B, pD, `Hai đường chéo hình thoi vuông góc: ${A}${pC} ⟂ ${B}${pD}.`, `Rhombus diagonals are perpendicular: ${A}${pC} ⟂ ${B}${pD}.`);
        if (O) {
          emitMid(db, A, pC, O, `${O} là trung điểm đường chéo ${A}${pC}.`, `${O} is the midpoint of diagonal ${A}${pC}.`);
          emitMid(db, B, pD, O, `${O} là trung điểm đường chéo ${B}${pD}.`, `${O} is the midpoint of diagonal ${B}${pD}.`);
        }
        if (H) {
          registerLinePoints(db, [A, B, H], "");
          emitPerp(db, pD, H, A, B, `${pD}${H} là đường cao ứng với đáy ${A}${B}.`, `${pD}${H} is perpendicular to base ${A}${B}.`);
        }
      }
      break;
    }
    case "kite": {
      const pC = out("C"), pD = out("D"), O = out("O");
      if (pC && pD) {
        emitEqual(db, A, B, A, pD, `Hình diều ${A}${B}${pC}${pD} có ${A}${B} = ${A}${pD}.`, `Kite ${A}${B}${pC}${pD} has ${A}${B} = ${A}${pD}.`);
        emitEqual(db, pC, B, pC, pD, `Hình diều ${A}${B}${pC}${pD} có ${pC}${B} = ${pC}${pD}.`, `Kite ${A}${B}${pC}${pD} has ${pC}${B} = ${pC}${pD}.`);
        emitPerp(db, A, pC, B, pD, `Trục đối xứng ${A}${pC} vuông góc với ${B}${pD}.`, `Symmetry axis ${A}${pC} is perpendicular to ${B}${pD}.`);
        if (O) {
          emitMid(db, B, pD, O, `${O} là trung điểm ${B}${pD}.`, `${O} is the midpoint of ${B}${pD}.`);
          registerLinePoints(db, [A, O, pC], "");
        }
      }
      break;
    }
    case "trapezoid": {
      const pC = out("C"), pD = out("D");
      if (pC && pD) {
        emitParallel(db, A, B, pC, pD, `Hình thang cân ${A}${B}${pC}${pD} có hai đáy ${A}${B} ∥ ${pC}${pD}.`, `Isosceles trapezoid ${A}${B}${pC}${pD} has bases ${A}${B} ∥ ${pC}${pD}.`);
        emitEqual(db, A, pD, B, pC, `Hai cạnh bên hình thang cân bằng nhau: ${A}${pD} = ${B}${pC}.`, `Legs of isosceles trapezoid are equal: ${A}${pD} = ${B}${pC}.`);
        emitEqual(db, A, pC, B, pD, `Hai đường chéo hình thang cân bằng nhau: ${A}${pC} = ${B}${pD}.`, `Diagonals of isosceles trapezoid are equal: ${A}${pC} = ${B}${pD}.`);
        emitCyclic(db, [A, B, pC, pD], `Hình thang cân ${A}${B}${pC}${pD} nội tiếp được một đường tròn.`, `Isosceles trapezoid ${A}${B}${pC}${pD} is cyclic.`);
      }
      break;
    }
    case "rightTrap": {
      const pC = out("C"), pD = out("D"), H = out("H");
      if (pC && pD) {
        emitParallel(db, A, B, pC, pD, `Hình thang vuông ${A}${B}${pC}${pD} có hai đáy ${A}${B} ∥ ${pC}${pD}.`, `Right trapezoid ${A}${B}${pC}${pD} has bases ${A}${B} ∥ ${pC}${pD}.`);
        emitPerp(db, A, B, A, pD, `Góc tại ${A} vuông: ${A}${B} ⟂ ${A}${pD}.`, `Right angle at ${A}: ${A}${B} ⟂ ${A}${pD}.`);
        emitPerp(db, A, pD, pC, pD, `Góc tại ${pD} vuông: ${A}${pD} ⟂ ${pC}${pD}.`, `Right angle at ${pD}: ${A}${pD} ⟂ ${pC}${pD}.`);
        if (H) {
          registerLinePoints(db, [A, B, H], "");
          emitPerp(db, pC, H, A, B, `${pC}${H} vuông góc với đáy ${A}${B}.`, `${pC}${H} is perpendicular to base ${A}${B}.`);
        }
      }
      break;
    }
    case "pentagon":
    case "hexagon":
    case "octagon":
    case "regular": {
      const n = shape === "pentagon" ? 5 : shape === "hexagon" ? 6 : shape === "octagon" ? 8 : sides;
      const O = out("O");
      const verts: string[] = [A, B];
      for (let i = 2; i < n; i++) {
        const key = alphabet[i]!;
        if (outputs[key]) verts.push(outputs[key]!);
      }
      if (verts.length === n) {
        for (let i = 1; i < n; i++) {
          const u = verts[i]!, v = verts[(i + 1) % n]!;
          emitEqual(db, A, B, u, v, `Đa giác đều ${n} cạnh có mọi cạnh bằng nhau: ${A}${B} = ${u}${v}.`, `Regular ${n}-gon has equal sides: ${A}${B} = ${u}${v}.`);
        }
        if (O) {
          for (let i = 1; i < n; i++) {
            emitCircle(db, O, A, verts[i]!, `Đa giác đều nội tiếp đường tròn tâm ${O}.`, `Regular polygon vertices lie on circle centered at ${O}.`);
          }
          if (n === 6) {
            emitEqual(db, O, A, A, B, `Lục giác đều có bán kính đường tròn ngoại tiếp bằng cạnh: ${O}${A} = ${A}${B}.`, `In a regular hexagon, circumradius equals side length: ${O}${A} = ${A}${B}.`);
          }
          if (n % 2 === 0) {
            const half = n / 2;
            for (let i = 0; i < half; i++) {
              emitMid(db, verts[i]!, verts[i + half]!, O, `${O} là tâm đối xứng nên là trung điểm đường chéo ${verts[i]}${verts[i + half]}.`, `${O} is the symmetry center, bisecting diagonal ${verts[i]}${verts[i + half]}.`);
            }
          }
        }
      }
      break;
    }
  }

}

function forwardChain(db: DeductionDB, links: FigureLink[]) {
  const feet = links.filter(l => (l.shape === "perp" || l.shape === "mirror") && l.outputs.H);
  for (let pass = 0; pass < 4; pass++) {
    let changed = false;

    if (rightSideRules(db, canonicalKey, emitEqual)) changed = true;

    // 1. Midsegment theorem: two midpoints sharing a vertex A -> MN || BC and 2MN = BC
    const mids = [...db.midpoints];
    for (let i = 0; i < mids.length; i++) {
      for (let j = i + 1; j < mids.length; j++) {
        const m1 = mids[i]!, m2 = mids[j]!;
        const s1 = [m1.a, m1.b], s2 = [m2.a, m2.b];
        const shared = s1.find((v) => s2.includes(v));
        if (!shared) continue;
        const b = s1[0] === shared ? s1[1]! : s1[0]!;
        const c = s2[0] === shared ? s2[1]! : s2[0]!;
        if (b === c || sameLine(db, shared, b, c)) continue;
        const deps = [m1.key, m2.key];
        const prevFacts = db.facts.size;
        emitParallel(
          db,
          m1.m,
          m2.m,
          b,
          c,
          `Trong △${shared}${b}${c}, ${m1.m} là trung điểm ${shared}${b} và ${m2.m} là trung điểm ${shared}${c} nên đường trung bình ${m1.m}${m2.m} ∥ ${b}${c}.`,
          `In △${shared}${b}${c}, midpoints ${m1.m} of ${shared}${b} and ${m2.m} of ${shared}${c} form a midsegment, so ${m1.m}${m2.m} ∥ ${b}${c}.`,
          deps,
        );
        emitHalf(
          db,
          m1.m,
          m2.m,
          b,
          c,
          `Theo tính chất đường trung bình của △${shared}${b}${c}: 2·${m1.m}${m2.m} = ${b}${c}.`,
          `By the triangle midsegment theorem in △${shared}${b}${c}, 2·${m1.m}${m2.m} = ${b}${c}.`,
          deps,
        );
        if (db.facts.size > prevFacts) changed = true;
      }
    }

    // 2. Shared diagonal midpoints -> parallelogram
    for (let i = 0; i < mids.length; i++) {
      for (let j = i + 1; j < mids.length; j++) {
        const m1 = mids[i]!, m2 = mids[j]!;
        if (m1.m !== m2.m) continue;
        if (sharesLine(db, m1.a, m1.b, m2.a, m2.b)) continue;
        const deps = [m1.key, m2.key];
        const prev = db.facts.size;
        emitParallel(db, m1.a, m2.a, m1.b, m2.b, `${m1.m} là trung điểm chung của ${m1.a}${m1.b} và ${m2.a}${m2.b}, nên ${m1.a}${m2.a}${m1.b}${m2.b} là hình bình hành (${m1.a}${m2.a} ∥ ${m1.b}${m2.b}).`, `${m1.m} bisects both ${m1.a}${m1.b} and ${m2.a}${m2.b}, forming parallelogram ${m1.a}${m2.a}${m1.b}${m2.b} (${m1.a}${m2.a} ∥ ${m1.b}${m2.b}).`, deps);
        emitParallel(db, m2.a, m1.b, m1.a, m2.b, `Từ hình bình hành ${m1.a}${m2.a}${m1.b}${m2.b} suy ra ${m2.a}${m1.b} ∥ ${m1.a}${m2.b}.`, `Parallelogram ${m1.a}${m2.a}${m1.b}${m2.b} gives ${m2.a}${m1.b} ∥ ${m1.a}${m2.b}.`, deps);
        emitEqual(db, m1.a, m2.a, m1.b, m2.b, `Hai cạnh đối hình bình hành ${m1.a}${m2.a}${m1.b}${m2.b} bằng nhau.`, `Opposite sides of parallelogram ${m1.a}${m2.a}${m1.b}${m2.b} are equal.`, deps);
        emitEqual(db, m2.a, m1.b, m1.a, m2.b, `Hai cạnh đối hình bình hành ${m1.a}${m2.a}${m1.b}${m2.b} bằng nhau.`, `Opposite sides of parallelogram ${m1.a}${m2.a}${m1.b}${m2.b} are equal.`, deps);
        if (db.facts.size > prev) changed = true;
      }
    }

    // Projecting an equidistant point onto the base bisects it.
    const beforeMedian = db.facts.size;
    for (const link of feet) {
      const [a,b,p] = link.anchors as [string,string,string];
      const h = link.outputs.H!;
      const deps = [canonicalKey("equal",[p,a,p,b]), canonicalKey("perpendicular",[p,h,a,b]), canonicalKey("collinear",[a,b,h])];
      if (!deps.every(key => db.facts.has(key))) continue;
      emitMid(db,a,b,h,
        `Vì ${p}${a} = ${p}${b}, đường cao ${p}${h} của tam giác cân cũng là trung tuyến. Vậy ${h} là trung điểm ${a}${b}.`,
        `Since ${p}${a} = ${p}${b}, altitude ${p}${h} of the isosceles triangle is a median. Thus ${h} bisects ${a}${b}.`,
        deps);
    }
    for (const {a,b,m,key} of mids) {
      for (const {l1,l2,key:right} of db.perps) {
        const p = l1.find(x => l2.includes(x));
        if (!p || p === m || p === a || p === b) continue;
        if (!(l1.includes(a) && l2.includes(b)) && !(l1.includes(b) && l2.includes(a))) continue;
        const deps = [key,right];
        emitCircle(db,m,a,p,
          `Tam giác ${a}${p}${b} vuông tại ${p} nên ${p} thuộc đường tròn đường kính ${a}${b}, tâm ${m}.`,
          `The angle at ${p} is right, so ${p} lies on the circle with diameter ${a}${b} and center ${m}.`,deps);
        emitHalf(db,p,m,a,b,
          `Trung tuyến ${p}${m} ứng với cạnh huyền ${a}${b} bằng nửa cạnh huyền, do đó 2${p}${m} = ${a}${b}.`,
          `The median to the hypotenuse equals half its length, so 2${p}${m} = ${a}${b}.`,deps);
      }
    }
    if (db.facts.size > beforeMedian) changed = true;

    for (const e of db.equals) {
      const [a, b] = e.p1, [c, d] = e.p2;
      if (a === c || a === d || b === c || b === d) {
        const prev = db.facts.size;
        // Check if shared endpoint is a midpoint of another segment!
        const center = a === c || a === d ? a : b;
        const r1 = center === a ? b : a;
        const r2 = center === c ? d : c;
        for (const m of mids) {
          const firstOnBase = m.a === r1 || m.b === r1;
          const secondOnBase = m.a === r2 || m.b === r2;
          if (m.m === center && firstOnBase !== secondOnBase) {
            const vertex = firstOnBase ? r2 : r1;
            emitPerp(
              db,
              vertex,
              m.a,
              vertex,
              m.b,
              `${center} là trung điểm ${m.a}${m.b} và ${center}${r2} = ${center}${r1}. Góc tại ${vertex} chắn đường kính ${m.a}${m.b} nên là góc vuông.`,
              `${center} bisects ${m.a}${m.b} and ${center}${r2} = ${center}${r1}. The angle at ${vertex} subtends diameter ${m.a}${m.b} and is right.`,
              [m.key, e.key],
            );
          }
          if (m.m !== center && segKey(m.a, m.b) === segKey(r1, r2)) {
            emitPerp(
              db,
              center,
              m.m,
              r1,
              r2,
              `${center}${r1} = ${center}${r2} và ${m.m} là trung điểm ${r1}${r2}, nên ${center}${m.m} là trung trực (${center}${m.m} ⟂ ${r1}${r2}).`,
              `${center}${r1} = ${center}${r2} and ${m.m} is the midpoint of ${r1}${r2}, so ${center}${m.m} ⟂ ${r1}${r2}.`,
              [m.key, e.key],
            );
          }
        }
        if (db.facts.size > prev) changed = true;
      }
    }

    // 4. Transitivity of equal segments (bounded to 1 hop per pass)
    const eqList = [...db.equals];
    for (let i = 0; i < eqList.length && db.facts.size < 450; i++) {
      for (let j = i + 1; j < eqList.length && db.facts.size < 450; j++) {
        const e1 = eqList[i]!, e2 = eqList[j]!;
        let pA: [string, string] | null = null;
        let pB: [string, string] | null = null;
        if (e1.s1 === e2.s1) { pA = e1.p2; pB = e2.p2; }
        else if (e1.s1 === e2.s2) { pA = e1.p2; pB = e2.p1; }
        else if (e1.s2 === e2.s1) { pA = e1.p1; pB = e2.p2; }
        else if (e1.s2 === e2.s2) { pA = e1.p1; pB = e2.p1; }
        if (pA && pB && segKey(pA[0], pA[1]) !== segKey(pB[0], pB[1])) {
          const prev = db.facts.size;
          emitEqual(
            db,
            pA[0],
            pA[1],
            pB[0],
            pB[1],
            `Bắc cầu độ dài bằng nhau cho ${pA[0]}${pA[1]} = ${pB[0]}${pB[1]}.`,
            `By transitivity of segment equality, ${pA[0]}${pA[1]} = ${pB[0]}${pB[1]}.`,
            [e1.key, e2.key],
          );
          if (db.facts.size > prev) changed = true;
        }
      }
    }

    // 5. Parallel transitivity & Parallel + Perp
    const pars = [...db.parallels];
    const perps = [...db.perps];
    // Chain only explicit directions. Collinear substitutions are
    // handled separately with their own proof steps.
    const lineOf = ([a, b]: [string, string]) => segKey(a, b);
    for (let i = 0; i < pars.length && db.facts.size < 450; i++) {
      for (let j = i + 1; j < pars.length && db.facts.size < 450; j++) {
        const a = pars[i]!, b = pars[j]!;
        const la1 = lineOf(a.l1), la2 = lineOf(a.l2), lb1 = lineOf(b.l1), lb2 = lineOf(b.l2);
        let p1: [string, string] | null = null, p2: [string, string] | null = null;
        if (la1 === lb1) { p1 = a.l2; p2 = b.l2; }
        else if (la1 === lb2) { p1 = a.l2; p2 = b.l1; }
        else if (la2 === lb1) { p1 = a.l1; p2 = b.l2; }
        else if (la2 === lb2) { p1 = a.l1; p2 = b.l1; }
        if (p1 && p2 && lineOf(p1) !== lineOf(p2)) {
          const prev = db.facts.size;
          emitParallel(
            db,
            p1[0], p1[1], p2[0], p2[1],
            `Hai đường cùng song song với đường thứ ba thì song song với nhau: ${p1[0]}${p1[1]} ∥ ${p2[0]}${p2[1]}.`,
            `Lines parallel to the same line are parallel: ${p1[0]}${p1[1]} ∥ ${p2[0]}${p2[1]}.`,
            [a.key, b.key],
          );
          if (db.facts.size > prev) changed = true;
        }
      }
      for (let j = 0; j < perps.length && db.facts.size < 450; j++) {
        const a = pars[i]!, b = perps[j]!;
        const la1 = lineOf(a.l1), la2 = lineOf(a.l2), lb1 = lineOf(b.l1), lb2 = lineOf(b.l2);
        let p1: [string, string] | null = null, p2: [string, string] | null = null;
        if (la1 === lb1) { p1 = a.l2; p2 = b.l2; }
        else if (la1 === lb2) { p1 = a.l2; p2 = b.l1; }
        else if (la2 === lb1) { p1 = a.l1; p2 = b.l2; }
        else if (la2 === lb2) { p1 = a.l1; p2 = b.l1; }
        if (p1 && p2 && lineOf(p1) !== lineOf(p2)) {
          const prev = db.facts.size;
          emitPerp(
            db,
            p1[0], p1[1], p2[0], p2[1],
            `Một đường vuông góc với một trong hai đường song song thì vuông góc với đường kia: ${p1[0]}${p1[1]} ⟂ ${p2[0]}${p2[1]}.`,
            `A line perpendicular to one of two parallel lines is perpendicular to the other: ${p1[0]}${p1[1]} ⟂ ${p2[0]}${p2[1]}.`,
            [a.key, b.key],
          );
          if (db.facts.size > prev) changed = true;
        }
      }
    }

    // 6. Two lines perpendicular to the same line -> parallel
    for (let i = 0; i < perps.length && db.facts.size < 450; i++) {
      for (let j = i + 1; j < perps.length && db.facts.size < 450; j++) {
        const a = perps[i]!, b = perps[j]!;
        const la1 = lineOf(a.l1), la2 = lineOf(a.l2), lb1 = lineOf(b.l1), lb2 = lineOf(b.l2);
        let p1: [string, string] | null = null, p2: [string, string] | null = null;
        if (la1 === lb1) { p1 = a.l2; p2 = b.l2; }
        else if (la1 === lb2) { p1 = a.l2; p2 = b.l1; }
        else if (la2 === lb1) { p1 = a.l1; p2 = b.l2; }
        else if (la2 === lb2) { p1 = a.l1; p2 = b.l1; }
        if (p1 && p2 && lineOf(p1) !== lineOf(p2)) {
          const prev = db.facts.size;
          emitParallel(
            db,
            p1[0], p1[1], p2[0], p2[1],
            `Hai đường phân biệt cùng vuông góc với một đường thẳng thì song song: ${p1[0]}${p1[1]} ∥ ${p2[0]}${p2[1]}.`,
            `Distinct lines perpendicular to a common line are parallel: ${p1[0]}${p1[1]} ∥ ${p2[0]}${p2[1]}.`,
            [a.key, b.key],
          );
          if (db.facts.size > prev) changed = true;
        }
      }
    }

    // 7. Isosceles + bisector -> perpendicular & midpoint
    for (const bs of db.bisectors) {
      const equalLegs = db.facts.get(canonicalKey("equal", [bs.b, bs.a, bs.b, bs.c]));
      if (equalLegs) {
        const prev = db.facts.size;
        emitMid(db, bs.a, bs.c, bs.d, `Tam giác ${bs.b}${bs.a}${bs.c} cân tại ${bs.b} nên phân giác ${bs.b}${bs.d} đồng thời là trung tuyến (${bs.d} là trung điểm ${bs.a}${bs.c}).`, `Triangle ${bs.b}${bs.a}${bs.c} is isosceles at ${bs.b}, so bisector ${bs.b}${bs.d} meets ${bs.a}${bs.c} at midpoint ${bs.d}.`, [equalLegs.key, bs.key]);
        emitPerp(db, bs.b, bs.d, bs.a, bs.c, `Tam giác ${bs.b}${bs.a}${bs.c} cân tại ${bs.b} nên phân giác ${bs.b}${bs.d} vuông góc đáy ${bs.a}${bs.c}.`, `Triangle ${bs.b}${bs.a}${bs.c} is isosceles at ${bs.b}, so bisector ${bs.b}${bs.d} is perpendicular to ${bs.a}${bs.c}.`, [equalLegs.key, bs.key]);
        if (db.facts.size > prev) changed = true;
      }
    }

    // 8. Two right angles over same hypotenuse AB -> A, P, B, Q concyclic
    for (let i = 0; i < perps.length && db.facts.size < 450; i++) {
      for (let j = i + 1; j < perps.length && db.facts.size < 450; j++) {
        const p1 = perps[i]!, p2 = perps[j]!;
        const s1a = new Set(p1.l1), s1b = new Set(p1.l2);
        const v1 = [...s1a].find((x) => s1b.has(x));
        const s2a = new Set(p2.l1), s2b = new Set(p2.l2);
        const v2 = [...s2a].find((x) => s2b.has(x));
        if (!v1 || !v2 || v1 === v2) continue;
        const end1 = [p1.l1.find((x) => x !== v1)!, p1.l2.find((x) => x !== v1)!];
        const end2 = [p2.l1.find((x) => x !== v2)!, p2.l2.find((x) => x !== v2)!];
        if (segKey(end1[0]!, end1[1]!) === segKey(end2[0]!, end2[1]!)) {
          const prev = db.facts.size;
          emitCyclic(
            db,
            [end1[0]!, v1, end1[1]!, v2],
            `Hai đỉnh ${v1} và ${v2} cùng nhìn đoạn ${end1[0]}${end1[1]} dưới góc 90°, nên bốn điểm ${end1[0]}, ${v1}, ${end1[1]}, ${v2} đồng viên.`,
            `${v1} and ${v2} both subtend ${end1[0]}${end1[1]} at a right angle, so ${end1[0]}, ${v1}, ${end1[1]}, ${v2} are concyclic.`,
            [p1.key, p2.key],
          );
          if (db.facts.size > prev) changed = true;
        }
      }
    }

    // 9. All three equalities must refer to the SAME radius.
    // OA = OB and OC = OD alone do not imply OA = OC.
    const radii = new Map<string, Map<string, Map<string, string>>>();
    for (const { p1: [a, b], p2: [c, d], key } of db.equals) {
      const o = a === c || a === d ? a : b === c || b === d ? b : null;
      if (!o) continue;
      const x = o === a ? b : a, y = o === c ? d : c;
      if (!radii.has(o)) radii.set(o, new Map());
      const groups = radii.get(o)!;
      if (!groups.has(x)) groups.set(x, new Map());
      if (!groups.has(y)) groups.set(y, new Map());
      groups.get(x)!.set(y, key);
      groups.get(y)!.set(x, key);
    }
    for (const [center, groups] of radii) {
      for (const [base, equal] of groups) {
        const others = [...equal.keys()];
        for (let i = 0; i < others.length && db.facts.size < 450; i++) {
          for (let j = i + 1; j < others.length && db.facts.size < 450; j++) {
            for (let k = j + 1; k < others.length && db.facts.size < 450; k++) {
              const triple = [others[i]!, others[j]!, others[k]!] as const;
              const quad: [string, string, string, string] = [base, ...triple];
              const chain = quad.map(p => center + p).join(" = ");
              const prev = db.facts.size;
              emitCyclic(db, quad,
                `Vì ${chain}, bốn điểm ${quad.join(", ")} thuộc cùng đường tròn tâm ${center}.`,
                `Since ${chain}, ${quad.join(", ")} lie on one circle centered at ${center}.`,
                triple.map(p => equal.get(p)!));
              if (db.facts.size > prev) changed = true;
            }
          }
        }
      }
    }

    if (!changed) break;
  }
}

function seedBoard(links: FigureLink[], admissible?: DeductionDB["admissible"]): DeductionDB {
  const db: DeductionDB = {
    admissible,
    facts: new Map(),
    lines: [],
    midpoints: [],
    equals: [],
    parallels: [],
    perps: [],
    bisectors: [],
    halves: [],
  };
  for (const link of links) seedShapeAxioms(db, link);
  return db;
}

// The written-proof grader must not let the solver supply omitted steps.
// Even the initial construction pass emits consequences with dependencies.
export function constructionPremises(links: FigureLink[]) {
  return [...seedBoard(links).facts.values()].filter(f => !f.deps.length && !f.steps?.length);
}

export function deduce(links: FigureLink[], admissible?: DeductionDB["admissible"], boardNames: string[] = []): DeductionDB {
  const db = seedBoard(links, admissible);
  const images = new Map<string, [string,string][]>();
  for (const {shape, anchors, outputs} of links) {
    if ((shape !== "mirror" && shape !== "halfTurn") || !outputs.Q) continue;
    const axis = shape === "mirror";
    const [a,b] = anchors as [string,string];
    const source = axis ? anchors[2]! : b;
    const image = outputs.Q;
    const group = axis ? "axis|" + segKey(a,b) : "center|" + a;
    const pairs = images.get(group) ?? [];
    for (const [p,q] of pairs) {
      if (p === source) continue;
      const vi = axis ? `Đối xứng qua ${a}${b}` : `Đối xứng tâm ${a}`;
      const en = axis ? `Reflection across ${a}${b}` : `A half-turn about ${a}`;
      emitEqual(db,p,source,q,image,
        `${vi} biến ${p} thành ${q}, ${source} thành ${image} và bảo toàn độ dài, nên ${p}${source} = ${q}${image}.`,
        `${en} maps ${p} to ${q} and ${source} to ${image}, preserving length. Thus ${p}${source} = ${q}${image}.`);
    }
    pairs.push([source,image]);
    images.set(group,pairs);
  }
  // A midpoint of a subsegment stays on the parent line. Using a proven
  // midpoint ensures the two shared points are distinct by construction.
  const initialLines=[...db.lines];
  for(const {a,b,m,key} of db.midpoints) for(const line of initialLines) {
    if(!line.has(a)||!line.has(b)||line.has(m))continue;
    const c=[...line].find(x=>x!==a && x!==b)!;
    for(const end of [a,b]){
      const names=[end,c,m];
      if(addFact(db,{
        key:canonicalKey("collinear",names),kind:"collinear",names,
        deps:[key,canonicalKey("collinear",[a,b,c])],
        vi:`Vì ${m} là trung điểm của ${a}${b} và ${c} thuộc đường thẳng ${a}${b}, nên ${end}, ${c}, ${m} thẳng hàng.`,
        en:`Since ${m} is the midpoint of ${a}${b} and ${c} lies on line ${a}${b}, points ${end}, ${c}, ${m} are collinear.`,
      }))db.lines.push(new Set(names));
    }
  }
  // Use incidence proved from the construction, never a visual alignment.
  for (const {shape, anchors, outputs} of links) {
    if (shape !== "mirror" && shape !== "mediatrix") continue;
    const [a,b,c] = anchors;
    const [u,v,p,q] = shape === "mirror" ? [a,b,c,outputs.Q] : [outputs.M,outputs.P,a,b];
    if (!u || !v || !p || !q) continue;
    const onAxis = new Set([u,v]);
    for (const line of db.lines) if (line.has(u) && line.has(v)) {
      for (const x of line) onAxis.add(x);
    }
    for (const x of onAxis) {
      const deps = x === u || x === v ? [] : [canonicalKey("collinear",[u,v,x])];
      emitEqual(db,x,p,x,q,
        `${x} thuộc đường trung trực ${u}${v} của ${p}${q} nên ${x}${p} = ${x}${q}.`,
        `${x} lies on the perpendicular bisector ${u}${v} of ${p}${q}, so ${x}${p} = ${x}${q}.`,deps);
    }
  }
  forwardChain(db, links);
  theoremRules(db,links,(kind,names,vi,en,deps=[],steps) => {
    addFact(db,{ kind,names,key:canonicalKey(kind,names),vi,en,deps,steps });
  },boardNames);
  centerRules(db, links, canonicalKey, fact => addFact(db, fact), boardNames);
  extendClassical(db,canonicalKey,fact=>addFact(db,fact),boardNames);
  return db;
}

function collectProofSteps(db: DeductionDB, ...rootKeys: string[]): ProofStep[] {
  const ordered: DeducedFact[] = [];
  const seen = new Set<string>();
  function visit(key: string) {
    if (seen.has(key)) return;
    seen.add(key);
    const fact = db.facts.get(key);
    if (!fact) return;
    for (const dep of fact.deps) visit(dep);
    ordered.push(fact);
  }
  rootKeys.forEach(visit);
  return ordered.flatMap(f=>[...(f.steps ?? []),{ vi: f.vi, en: f.en }]);
}

// Match the vertices in the stated order. A shared edge needs no prior fact.
// Both the automatic prover and the written grader use this same criterion.
export function triangleSides(names: string[]) {
  if (names.length !== 6 || new Set(names.slice(0,3)).size !== 3 || new Set(names.slice(3)).size !== 3) return [];
  return ([[0,1],[0,2],[1,2]] as const).map(([i,j]) => {
    const a=names[i]!, b=names[j]!, c=names[i+3]!, d=names[j+3]!;
    return {left:a+b, right:c+d, shared:segKey(a,b)===segKey(c,d), key:canonicalKey("equal",[a,b,c,d])};
  });
}

// Work backwards only for a selected goal. Enumerating pairs of arbitrary
// triangles during every pointer move would be prohibitively expensive.
function byThreeSides(kind: "congruent"|"similar"|"equalArea", names: string[], db: DeductionDB) {
  if (names.length !== 6) return null;
  const left = names.slice(0,3), right = names.slice(3);
  // Area ignores vertex order. Similarity and congruence must respect it.
  const orders = kind==="equalArea" ? ["012","021","102","120","201","210"] : ["012"];
  for (const order of orders) {
    const other = [...order].map(i=>right[Number(i)]!);
    const sides = triangleSides([...left,...other]);
    const required = sides.filter(s=>!s.shared);
    if (!required.length || !required.every(s=>db.facts.has(s.key))) continue;
    const proof = collectProofSteps(db,...required.map(s=>s.key));
    const pair = "△"+left.join("")+" ≅ △"+other.join("");
    const equalities = sides.map(s=>s.left+" = "+s.right).join(", ");
    proof.push({
      vi: `${equalities}. Theo trường hợp cạnh–cạnh–cạnh, ${pair}.`,
      en: `${equalities}. By SSS, ${pair}.`,
    });
    if (kind==="similar") proof.push({vi:"Hai tam giác bằng nhau nên đồng dạng với tỉ số 1.",en:"Congruent triangles are similar with scale factor 1."});
    if (kind==="equalArea") proof.push({vi:"Hai tam giác bằng nhau có cùng diện tích.",en:"Congruent triangles have equal areas."});
    return proof;
  }
  return null;
}

export function explainSynthetic(kind: Relation, names: string[], db: DeductionDB): ProofStep[] | null {
  const direct = db.facts.get(canonicalKey(kind, names));
  // A symmetric goal may have been discovered in a different vertex order.
  // Prefer the user's labels, in particular for the three signed ratios.
  if (direct && direct.names.every((n, i) => n === names[i])) return collectProofSteps(db, direct.key);
  const requested=classicalProof(db,canonicalKey,kind,names);
  if(requested) return [
    ...collectProofSteps(db,...requested.deps),
    ...(requested.steps??[]),{vi:requested.vi,en:requested.en},
  ];
  if (direct) return collectProofSteps(db, direct.key);
  if (kind==="congruent" || kind==="similar" || kind==="equalArea") {
    const proof = byThreeSides(kind,names,db);
    if (proof) return proof;
  }

  // Either side may be unchanged or reversed.
  if (kind === "parallel" || kind === "perpendicular") {
    const [a, b, c, d] = names as [string, string, string, string];
    const covers = (x: string, y: string, [p, q]: [string, string]) =>
      segKey(x, y) === segKey(p, q) || sharesLine(db, x, y, p, q);
    const list = kind === "parallel" ? db.parallels : db.perps;
    for (const item of list) {
      for (const [first, second] of [[item.l1, item.l2], [item.l2, item.l1]] as const) {
        if (!covers(a, b, first) || !covers(c, d, second)) continue;
        const steps = collectProofSteps(db, item.key);
        for (const [x, y, pair] of [[a, b, first], [c, d, second]] as const) {
          for (const p of [x, y]) {
            if (!pair.includes(p)) steps.push(...collectProofSteps(db, canonicalKey("collinear", [...pair, p])));
          }
        }
        const symbol = kind === "parallel" ? "∥" : "⟂";
        steps.push({
          vi: `Thay các đường ${first.join("")}, ${second.join("")} bằng các đường trùng với chúng, ta có ${a}${b} ${symbol} ${c}${d}.`,
          en: `Using the same lines as ${first.join("")} and ${second.join("")} gives ${a}${b} ${symbol} ${c}${d}.`,
        });
        return steps;
      }
    }
  }

  // Check circle(O, R, P) via equal(O, R, O, P)
  if (kind === "circle") {
    const [o, r, p] = names as [string, string, string];
    const eq = db.facts.get(canonicalKey("equal", [o, r, o, p]));
    if (eq) return collectProofSteps(db, eq.key);
  }

  return null;
}

export function discoverCandidates(points: Named[], db: DeductionDB): Array<{ kind: Relation; names: string[] }> {
  const out: Array<{ kind: Relation; names: string[] }> = [];
  const seen = new Set<string>();
  const names = new Set(points.map((p) => p.name));
  const push = (kind: Relation, pts: string[]) => {
    if (!pts.every((p) => names.has(p))) return;
    const k = canonicalKey(kind, pts);
    if (seen.has(k)) return;
    seen.add(k);
    out.push({ kind, names: pts });
  };

  // 1. All deduced facts (prioritize non-trivial derived theorems first, then axioms)
  // Prefer structural conclusions over long lists of equal radii.
  const priority: Record<Relation, number> = {
    ceva: 6, menelaus: 6, stewart: 3, ptolemy: 5, angle: 4,
    concurrent: 7, product: 6, ratio: 6, parallelogram: 6, congruent: 5, pythagoras: 5,
    tangent: 5, median: 3, equalArea: 3, similar: 4,
    twoTangents: 6, polar: 7, inverse: 5, leibniz: 4, euler: 7, ninePoint: 7,
    thales: 5, isosceles: 4, midsegment: 4, perpBisector: 4, equalChords: 4,
    cyclic: 4, parallel: 4, perpendicular: 4, half: 3, midpoint: 3, collinear: 2, circle: 2, equal: 1,
  };
  const deduced = [...db.facts.values()].sort((a, b) =>
    priority[b.kind] - priority[a.kind] || b.deps.length - a.deps.length
  );
  // Show a variety of theorems before filling the remaining slots.
  const featured = new Set<Relation>();
  for (const f of deduced) {
    if (!featured.has(f.kind)) push(f.kind,f.names);
    featured.add(f.kind);
  }
  for (const f of deduced) push(f.kind, f.names);

  // 2. Scan board points (bounded) for numeric matches to catch algebraic-only theorems (Euler line, etc.)
  const list = points.slice(0, 12);
  const n = list.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      for (let k = j + 1; k < n; k++) {
        const triple = [list[i]!.name, list[j]!.name, list[k]!.name];
        push("collinear", triple);
        if (n <= 8) {
          for (let h = k + 1; h < n; h++) push("cyclic", [...triple, list[h]!.name]);
          for (let t = 0; t < 3; t++) {
            const [x, y, z] = [triple[t]!, triple[(t+1)%3]!, triple[(t+2)%3]!];
            push("midpoint", [x, y, z]);
            push("circle", [x, y, z]);
          }
        }
      }
    }
  }
  if (n <= 8) {
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        for (let k = 0; k < n; k++) {
          for (let l = k + 1; l < n; l++) {
            if (i === k && j === l) continue;
            push("parallel", [list[i]!.name, list[j]!.name, list[k]!.name, list[l]!.name]);
            push("perpendicular", [list[i]!.name, list[j]!.name, list[k]!.name, list[l]!.name]);
            push("equal", [list[i]!.name, list[j]!.name, list[k]!.name, list[l]!.name]);
            push("half", [list[i]!.name, list[j]!.name, list[k]!.name, list[l]!.name]);
          }
        }
      }
    }
  }
  return out;
}
