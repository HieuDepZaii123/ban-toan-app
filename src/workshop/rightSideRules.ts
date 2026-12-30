import type { DeductionDB } from "./deductive.ts";

// Only use explicit right angles. A perpendicular pair with four distinct
// endpoints does not identify the vertex of either triangle.
export function rightSideRules(
  db: DeductionDB,
  key: (kind: "equal", names: string[]) => string,
  emit: (
    db: DeductionDB,
    a: string,
    b: string,
    c: string,
    d: string,
    vi: string,
    en: string,
    deps: string[],
  ) => void,
) {
  const triangles = db.perps.flatMap(({ l1, l2, key }) => {
    const vertex = l1.find((v) => l2.includes(v));
    if (!vertex || new Set([...l1, ...l2]).size !== 3) return [];
    const a = l1.find((v) => v !== vertex)!,
      b = l2.find((v) => v !== vertex)!;
    return [{ vertex, a, b, key }];
  });
  const before = db.facts.size;
  let budget = 12000;
  for (const [i, left] of triangles.entries()) {
    for (let j = i + 1; j < triangles.length; j++) {
      if (--budget < 0) return db.facts.size > before;
      const right = triangles[j]!;
      for (const swap of [false, true]) {
        const { vertex: o, a, b } = left;
        const p = right.vertex,
          c = swap ? right.b : right.a,
          d = swap ? right.a : right.b;
        const sides = (
          [
            [o, a, p, c],
            [o, b, p, d],
            [a, b, c, d],
          ] as const
        ).map(([u, v, x, y]) => {
          const shared = (u === x && v === y) || (u === y && v === x);
          const id = key("equal", [u, v, x, y]);
          return {
            u,
            v,
            x,
            y,
            shared,
            id,
            known: shared || db.facts.has(id),
            label: u + v + " = " + x + y,
          };
        });
        const known = sides.filter((s) => s.known);
        if (known.length !== 2) continue;
        const missing = sides.findIndex((s) => !s.known);
        const { u, v, x, y, label } = sides[missing]!;
        const given = known.map((s) => s.label).join(", ");
        const pair = "△" + o + a + b + " ≅ △" + p + c + d;
        const vi =
          missing === 2
            ? "hai cạnh góc vuông"
            : "cạnh huyền và một cạnh góc vuông";
        const en = missing === 2 ? "both legs" : "the hypotenuse and one leg";
        emit(
          db,
          u,
          v,
          x,
          y,
          `Hai tam giác vuông tại ${o} và ${p} có ${vi} tương ứng bằng nhau (${given}). Suy ra ${pair}, nên ${label}.`,
          `The triangles are right at ${o} and ${p} with ${en} equal in corresponding positions (${given}). Thus ${pair}, so ${label}.`,
          [
            left.key,
            right.key,
            ...known.filter((s) => !s.shared).map((s) => s.id),
          ],
        );
      }
    }
  }
  return db.facts.size > before;
}
