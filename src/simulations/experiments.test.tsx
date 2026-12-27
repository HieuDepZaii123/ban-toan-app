import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { cards } from "../content/cards.ts";
import { lessonsOf } from "../content/grades/lessons.ts";
import { GRADES, loadGradeBook } from "../content/grades/load.ts";
import { loadKnowledge } from "../content/knowledge/index.ts";
import { searchSite } from "../lib/search.ts";
import { gradeSimulation, simulationHref, simulations, topicSimulations, type SimulationId } from "./catalog.ts";
import { experiments } from "./experiments.ts";
import { bounds, context, normalize, settings, type Values } from "./model.ts";

const solutions: Record<SimulationId, Values> = {
  fractions: { n: 2, d: 3, k: 4 }, motion: { speed: 16, time: 2 },
  pythagoras: { a: 3, b: 4 }, discriminant: { h: 2, k: 0 },
  growth: { rate: 7, years: 11 }, secant: { a: 1.5, h: 0.1 }, coins: { chance: 50, flips: 1000 },
  riemann: { kind: 1, n: 9 }, bayes: { prevalence: 1, specificity: 99.5 },
  add: { a: 4, b: 6 }, subtract: { a: 9, b: 4 }, multiply: { rows: 6, size: 1 },
  divide: { total: 23, groups: 5 }, mean: { shift: 3 }, discount: { off: 25, price: 200 },
  gcd: { w: 18, h: 12, k: 6 }, angles: { a: 45, b: 45 }, quadratic: { a: 5, b: 5 },
  ineq: { k: -2 }, exp: { n: 3, x: -3 }, sequence: { q: -.5, n: 7 }, trig: { a: 2, w: 3 },
  limit: { n: 11, percent: 10 }, derivative: { side: 24, x: 4 }, survey: { k: 2 },
  integral: { turn: 2, time: 4 }, vector: { x: -2, y: 2, angle: 45 }, analytic: { radius: 3, d: -3 },
  triangle: { angle: 180, position: 15 }, combo: { n: 8, k: 4 }, probability: { sum: 12, condition: 1, rolls: 100 },
  "thong-ke": { tail: 6 }, "linear-algebra": { a: -1, b: 0, c: 0, d: 2 },
  "calculus-advanced": { x: 1, y: -1, a: 2 }, "probability-advanced": { n: 25, percent: 50 },
  distributions: { dist: 2, repeats: 500 },
  sectors: { n: 26, r: 3 }, cylinder: { n: 38, h: 3 }, sphere: { n: 11, r: 2 },
<<<<<<< HEAD
  compose: { outer: 0, m: 1 }, limits: { kind: 0, h: 0.01 }, differential: { x: 2, dx: 0.03 }, basis: { a: 3, b: 4 },
=======
>>>>>>> origin/main
};

test("the catalog links each topic to an existing knowledge section and covers every grade", async () => {
  expect(new Set(simulations.map(s => s.id)).size).toBe(simulations.length);
  expect(Object.keys(experiments).sort()).toEqual(simulations.map(s => s.id).sort());
  expect(new Set(simulations.map(s => simulationHref(s.id))).size).toBe(simulations.length);
  const destinations = new Set<string>();
  for (const { id } of cards) {
    const pack = await loadKnowledge(id);
    expect(pack?.sections[topicSimulations[id][2]]?.title, id).toBeTruthy();
    destinations.add(`/t/${id}`);
  }
  let gradeLinks = 0;
  for (const g of GRADES) {
    const book = await loadGradeBook(g);
    const links = lessonsOf(book!).filter(({ lesson }) => gradeSimulation(g, lesson.id));
    expect(links.length, String(g)).toBeGreaterThan(0);
    for (const { lesson } of links) {
      destinations.add(`/kien-thuc/${g}/${lesson.id}`);
      expect(experiments[gradeSimulation(g, lesson.id)!]).toBeDefined();
      gradeLinks++;
    }
  }
  expect(gradeLinks).toBeGreaterThanOrEqual(26);
  for (const { lesson } of simulations) expect(destinations.has(lesson), lesson).toBe(true);
  expect(gradeSimulation(99, "missing")).toBeUndefined();
});

test("quick search recognises simulation titles, Vietnamese without accents and English", async () => {
  for (const term of ["mô phỏng xúc xắc", "mo phong xuc xac", "simulation dice"]) {
    expect((await searchSite(term, "vi"))[0]?.href).toBe(simulationHref("probability"));
  }
  expect((await searchSite("gradient simulation", "en"))[0]?.href).toBe(simulationHref("calculus-advanced"));
});

test.each(simulations)("renders $id in both editions, with finite geometry, working presets and a reachable goal", ({ id, title }) => {
  const spec = experiments[id], { initial } = settings(spec);
  expect(Object.hasOwn(spec.controls, spec.sweep)).toBe(true);
  expect(normalize(spec, initial)).toEqual(initial);
  const low = Object.fromEntries(Object.keys(spec.controls).map(k => [k, -1e6]));
  const high = Object.fromEntries(Object.keys(spec.controls).map(k => [k, 1e6]));
  for (const lang of ["vi", "en"] as const) {
    const l = lang === "vi" ? 0 : 1;
    expect([title, spec.goal, spec.hint, spec.question].every(label => label[l].trim().length > 0)).toBe(true);
    for (const raw of [initial, low, high, solutions[id], ...spec.examples.map(e => e.values)]) {
      const values = normalize(spec, raw);
      expect(normalize(spec, values)).toEqual(values);
      for (const [k, control] of Object.entries(spec.controls)) {
        const range = bounds(control, values);
        expect(values[k]).toBeGreaterThanOrEqual(range.min);
        expect(values[k]).toBeLessThanOrEqual(range.max);
      }
      const frame = spec.frame(context(lang, values));
      if (raw === solutions[id]) expect(frame.reached).toBe(true);
      if (raw === initial) expect(frame.reached).toBe(false);
      const markup = renderToStaticMarkup(<figure>
        <svg>{frame.art}</svg><figcaption>{frame.equation}</figcaption>
      </figure>);
      // “Undefined” is valid prose when no rolls qualify or division by zero is discussed.
      expect(markup.split("</svg>")[0]).not.toContain("undefined");
      expect([markup, frame.description, frame.insight, ...frame.metrics.flat()].join(" ")).not.toMatch(/NaN|Infinity|\[object Object\]/);
      expect(frame.metrics.length).toBeGreaterThanOrEqual(2);
      expect(frame.description).toBeTruthy();
      expect(frame.insight).toBeTruthy();
      for (const handle of frame.handles ?? []) {
        const [x, y] = handle.at;
        expect(x > 0 && x < 400 && y > 0 && y < 248).toBe(true);
        expect(normalize(spec, { ...values, ...handle.move(x, y) })).toEqual(values);
      }
    }
  }
});

test("edge states use meaningful math even when controls depend on another input", () => {
  expect(normalize(experiments.add, { a: 10, b: 7 })).toEqual({ a: 10, b: 0 });
  expect(normalize(experiments.subtract, { a: 2, b: 7 })).toEqual({ a: 2, b: 2 });
  expect(normalize(experiments.combo, { n: 2, k: 8 })).toEqual({ n: 2, k: 2 });
  expect(normalize(experiments.derivative, { side: 12, x: 9 })).toEqual({ side: 12, x: 6 });
  const frame = (id: SimulationId, v: Values) => experiments[id].frame(context("vi", normalize(experiments[id], v)));
  expect(frame("ineq", { k: 0 }).equation).toContain("0 = 0");
  expect(frame("exp", { x: -2, n: 2 }).metrics[1]?.[1]).toBe("2");
  expect(frame("exp", { x: -2, n: 3 }).metrics[1]?.[1]).toBe("−2");
  expect(frame("vector", { x: 0, y: 0 }).reached).toBe(false);
  expect(frame("combo", { n: 8, k: 4 }).metrics[1]?.[1]).toBe("70");
  expect(frame("probability", { condition: 1, rolls: 0 }).equation).toContain("1/11");
  expect(frame("probability", { condition: 1, rolls: 0 }).metrics[2]?.[1]).toBe("—");
  expect(frame("sequence", { q: -1, n: 12 }).metrics[1]?.[1]).toBe("Không có");
  expect(frame("sequence", { q: 1, n: 12 }).metrics[0]?.[1]).toBe("12");
  expect(frame("trig", { w: 3 }).metrics[1]?.[1]).toBe("2π/3");
});

test("concept experiments match their closed forms", () => {
  const read = (id: SimulationId, values: Values) =>
    experiments[id].frame(context("en", normalize(experiments[id], values))).metrics.map(pair => pair[1]);
  expect(read("growth", { rate: 7, years: 10 })[2]).toBe("11");
  expect(read("secant", { a: 1, h: 0.5 })).toEqual(["2.5", "2", "0.5"]);
  expect(read("riemann", { kind: 1, n: 8 })[2]).toBe("-0.0104".replace("-", "−"));
  expect(read("riemann", { kind: 1, n: 9 })[2]).toBe("−0.0082");
  expect(read("bayes", { prevalence: 1, specificity: 99 }).slice(0, 2)).toEqual(["9", "10"]);
  expect(read("bayes", { prevalence: 1, specificity: 99.5 }).slice(0, 2)).toEqual(["9", "5"]);
  expect(read("coins", { chance: 50, flips: 1000 })).toEqual(read("coins", { chance: 50, flips: 1000 }));
});

test("grade experiments preserve fractions and distinguish boundaries", () => {
  const read = (id: SimulationId, values: Values) =>
    experiments[id].frame(context("en", values)).metrics.map(pair => pair[1]);
  expect(read("fractions", { d: 8, n: 0, k: 5 })).toEqual(["0", "40"]);
  expect(read("motion", { speed: 10, time: 6 })).toEqual(["12 km", "Never"]);
  expect(read("motion", { speed: 11, time: 6 })).toEqual(["6 km", "12 h"]);
  expect(read("motion", { speed: 16, time: 2 })).toEqual(["0 km", "2 h"]);
  expect(read("pythagoras", { a: 8, b: 6 })).toEqual(["10", "100"]);
  expect(read("discriminant", { h: -3, k: -9 })).toEqual(["2", "−6 ; 0"]);
  expect(read("discriminant", { h: 2, k: 0 })).toEqual(["1", "2"]);
  expect(read("discriminant", { h: 1, k: 1 })).toEqual(["0", "∅"]);
});
