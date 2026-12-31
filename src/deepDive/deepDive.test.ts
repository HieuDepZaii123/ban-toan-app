import { describe, expect, it } from "vitest";
import katex from "katex";
import { cards } from "../content/cards.ts";
import { mulberry32 } from "../lib/prng.ts";
import { DIVES, diveOf, unlockedBy } from "./dives.ts";
import { EXPERIMENTS } from "./experiments/index.ts";
import { WORKED } from "./worked.ts";
import * as m from "./math.ts";

function checkCopy(value: unknown) {
  if (typeof value === "string") {
    expect(value.trim()).not.toBe("");
    const pieces = value.split("$");
    expect(pieces.length % 2).toBe(1);
    for (let i = 1; i < pieces.length; i += 2) {
      katex.renderToString(pieces[i]!, { throwOnError: true, strict: "error" });
    }
  } else if (value && typeof value === "object") {
    Object.values(value).forEach(checkCopy);
  }
}

describe("THPT notebook", () => {
  it("uses exactly the secondary-school cards, one experiment and example each", () => {
    const ids = cards.filter(card => card.grade !== "university").map(card => card.id);
    expect(ids).toHaveLength(15);
    expect(DIVES.map(d => d.id)).toEqual(ids);
    expect(Object.keys(EXPERIMENTS).sort()).toEqual([...ids].sort());
    expect(Object.keys(WORKED).sort()).toEqual([...ids].sort());
    expect(diveOf("toString")).toBeUndefined();
    expect(diveOf(null)).toBeUndefined();
  });
  it.each(DIVES)("$id has well formed bilingual maths, a puzzle and a navigation path", d => {
    checkCopy(d);
    checkCopy(WORKED[d.id]);
    expect(WORKED[d.id].steps).toHaveLength(3);
    expect(d.puzzle.choices).toHaveLength(4);
    expect(d.puzzle.choices[d.puzzle.answer]).toBeDefined();
    for (const i of [0,1]) expect(new Set(d.puzzle.choices.map(b => b[i])).size).toBe(4);
    expect(d.facts).toHaveLength(3);
    expect(d.moves).toHaveLength(3);
    expect(d.traps).toHaveLength(3);
    function visit(id: string, seen: string[]) {
      expect(seen).not.toContain(id);
      const target = diveOf(id)!;
      for (const [pre] of target.needs) {
        expect(unlockedBy(pre)).toContain(id);
        visit(pre, [...seen, id]);
      }
    }
    visit(d.id, []);
  });

  it("matches the independently worked puzzle keys", () => {
    expect(Object.fromEntries(DIVES.map(d => [d.id,d.puzzle.choices[d.puzzle.answer]![0]]))).toEqual({
      quadratic:"6 m",ineq:"48 km/h",exp:"Ngày 29",sequence:"5050",trig:"Ở vị trí đối diện",limit:"Đúng bằng 1",
      derivative:"6 m/s",survey:"$y=2$",integral:"100 m",vector:"5 m/s",analytic:"3",triangle:"8",
      combo:"435",probability:"1/11","thong-ke":"Trung vị, bằng 10",
    });
  });
});

describe("Experiments and exam model", () => {
  it("counts the suggested throw only on descent", () => {
    expect(m.shotHeight(0, 50, 7.3)).toBe(2);
    expect(m.shotSlope(4.2, 50, 7.3)).toBeLessThan(0);
    expect(m.isBasket(50,7.3)).toBe(true);
    expect(m.isBasket(50,7.5)).toBe(false);
    expect(m.isBasket(70,5)).toBe(false);
  });
  it("compares averages on equal distances and times", () => {
    const row = m.means(40,60);
    expect(row.hm).toBe(48);
    expect(row.am).toBe(50);
    expect(row.hm).toBeLessThan(row.gm);
    expect(row.gm).toBeLessThan(row.am);
    expect(row.am).toBeLessThan(row.qm);
    expect(new Set(Object.values(m.means(65,65))).size).toBe(1);
  });
  it("counts full folds, strictly above the target", () => {
    expect(m.firstFoldAbove(384400e3)).toBe(42);
    expect(m.firstFoldAbove(m.foldHeight(12))).toBe(13);
    expect(() => m.firstFoldAbove(Infinity)).toThrow();
  });
  it("sums both directions of each rebound", () => {
    expect(m.bounceDistanceAfter(10,.5,0)).toBe(10);
    expect(m.bounceDistanceAfter(10,.5,4)).toBe(28.75);
    expect(m.bounceDistance(10,.5)).toBe(30);
    expect(m.bounceTime(4.9,.25)).toBeCloseTo(3);
  });
  it("handles both extreme heights, period and the one-third arc", () => {
    expect([0,5,10].map(m.wheelHeight)).toEqual([2,42,2]);
    expect(m.shareAbove(32)).toBeCloseTo(1/3);
    expect(m.shareAbove(2)).toBe(1);
    expect(m.shareAbove(42)).toBe(0);
  });
  it("approaches e from below without losing precision", () => {
    expect(m.growth(.06,2)).toBeCloseTo(1.03 ** 2, 11);
    expect(m.growth(1,31536000)).toBeLessThan(Math.E);
    expect(m.growth(1,31536000)).toBeCloseTo(Math.E, 6);
  });
  it("distinguishes the two valleys and stops on escape", () => {
    expect(m.descend(.1,.05,60).at(-1)).toBeCloseTo(-1.473, 2);
    expect(m.descend(.2,.05,60).at(-1)).toBeCloseTo(1.347, 2);
    expect(m.descend(2,.25,300)).toEqual([2,-2.25,4.390625]);
  });
  it("puts the box optimum inside its physical domain", () => {
    expect(m.BOX_BEST).toBeCloseTo((25 - 5 * Math.sqrt(7)) / 3, 10);
    expect(m.boxVolume(m.BOX_BEST)).toBeCloseTo(1056.306,3);
    expect([0,10].map(m.boxVolume)).toEqual([0,0]);
  });
  it("bounds the area of x² and narrows the gap to 1/n", () => {
    for (let n=1;n<=60;n++) {
      const {left,right} = m.riemann(n);
      expect(left).toBeLessThan(1/3);
      expect(right).toBeGreaterThan(1/3);
      expect(right-left).toBeCloseTo(1/n,12);
    }
  });
  it("distinguishes rotations, reflections and collapse", () => {
    expect(m.det2(0,-1,1,0)).toBe(1);
    expect(m.det2(-1,0,0,1)).toBe(-1);
    expect(m.det2(1,2,.5,1)).toBe(0);
  });
  it("computes the river crossing and pizza comparison", () => {
    expect(m.RIVER_BEST).toBe(13/4);
    expect(m.riverPath(13/4)).toBeCloseTo(10);
    expect(m.riverPath(4)).toBeGreaterThan(10);
    expect(m.circleArea(30)/(2*m.circleArea(20))).toBeCloseTo(1.125);
  });
  it("assigns distinct roles without overcounting groups", () => {
    expect(m.casts(5,3)).toEqual({roles:60,orders:6,groups:10});
    expect(m.casts(8,3).groups - m.casts(5,3).groups).toBe(46);
    expect(m.casts(3,3).groups).toBe(1);
    expect(m.casts(8,0).roles).toBe(1);
    expect(() => m.casts(2,3)).toThrow();
  });
  it("exhausts every initial choice, car and host tie-break", () => {
    for (const pick of [0,1,2]) {
      let switches=0;
      for(const car of [0,1,2]) for(const tie of [.1,.9]) {
        const draws = [(car+.5)/3,tie];
        const r = m.montyRound(() => draws.shift()!, pick);
        expect(r.car).toBe(car);
        expect(r.opened).not.toBe(car);
        expect(new Set([pick,r.opened,r.other]).size).toBe(3);
        if (r.other === car) switches++;
      }
      expect(switches).toBe(4);
    }
    const many = m.montyMany(mulberry32(7),10000);
    expect(many.swap + many.stay).toBe(10000);
  });
  it("uses the central pair, multiple modes and the descriptive variance", () => {
    expect(m.summarize([3,1,1,3])).toEqual({mean:2,median:2,modes:[1,3],sd:1});
    expect(m.summarize([8,9,10,11,62]).median).toBe(10);
    expect(() => m.pearson([1,1],[2,3])).toThrow();
    for(const set of m.ANSCOMBE) expect(m.pearson(set.x,set.y)).toBeCloseTo(.816,2);
  });
  it("agrees with direct enumeration of all possible guesses", () => {
    for(let k=0;k<=4;k++) for(const p of [0,.5,.65,.95,1]) {
      let sum=0;
      for(let i=0;i<2**(4-k);i++) {
        const ones=i.toString(2).split("1").length-1;
        sum += [0,.1,.25,.5,1][k+ones]! * p**ones * (1-p)**(4-k-ones);
      }
      expect(m.expectedTruthPoints(k,p)).toBeCloseTo(sum,12);
    }
    expect(m.expectedTruthPoints(2,.5)).toBe(.5625);
    expect(() => m.expectedTruthPoints(5,.5)).toThrow();
  });
});
