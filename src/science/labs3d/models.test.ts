import { test, expect } from "vitest";
import { Vector3, Mesh, Line } from "three";
import { scienceLessons } from "../lessons.ts";
import { describe, parameters } from "./display.ts";
import {
  bondVectors, displacement, lattices, modelFor, molecules, protonPosition, specs, subjects, timeline,
  type Control, type Experiment, type Level, type ModelOf, type Settings, type Subject,
} from "./models.ts";
import { buildScene, disposeScene } from "./scenes.ts";
import { levels, notebook } from "./study.ts";

const experiments = Object.keys(specs) as Experiment[];
function sample<T extends Experiment>(id: T, values: Settings): ModelOf<T> {
  const model = modelFor(id, values);
  if (model.id !== id) throw new Error("Wrong experiment");
  return model as ModelOf<T>;
}

test("every allowed control combination produces finite metrics in both languages", () => {
  const domain = (control: Control | undefined) => !control ? [0] : "options" in control
    ? control.options.map((_, i) => i)
    : Array.from({ length: (control.max - control.min) / control.step + 1 }, (_, i) => control.min + i * control.step);
  let count = 0;
  for (const id of experiments) {
    const [a, b, c] = specs[id].controls;
    for (const x of domain(a)) for (const y of domain(b)) for (const z of domain(c)) {
      const input: Settings = [x, y, z];
      const model = modelFor(id, input);
      for (const lang of ["vi", "en"] as const) {
        const reading = describe(model, lang);
        expect(reading.metrics).toHaveLength(3);
        expect(JSON.stringify([reading, parameters(model, input, lang)])).not.toMatch(/undefined|NaN|Infinity|∞/);
      }
      count++;
    }
    expect(() => modelFor(id, [NaN, 1, 1])).toThrow(RangeError);
  }
  expect(count).toBe(1149);
});

test("invalid zero field, non-integer count, out-of-range angle and unsupported molecule are rejected", () => {
  expect(() => sample("helix", [0, 2, 0])).toThrow(RangeError);
  expect(() => sample("cells", [24, 2.5, 0])).toThrow(RangeError);
  expect(() => sample("leaf", [95, 800, 0])).toThrow(RangeError);
  expect(() => sample("molecule", [4, 0, 0])).toThrow(RangeError);
});

test("a 3 by 4 membrane has five interior nodes, twelve lobes and a 50 Hz mode at 20 m/s", () => {
  expect(sample("membrane", [3, 4, 20])).toMatchObject({ nodes: 5, lobes: 12, frequency: 50 });
  for (const t of [0, .13, .25, .5, 1]) {
    for (const x of [0, 1 / 3, 2 / 3, 1]) expect(displacement(3, 4, x, .22, t)).toBeCloseTo(0, 12);
    for (const z of [0, .25, .5, .75, 1]) expect(displacement(3, 4, .17, z, t)).toBeCloseTo(0, 12);
  }
  expect(displacement(3, 4, 1 / 6, 1 / 8, 0)).toBeCloseTo(1);
  expect(displacement(3, 4, 1 / 6, 1 / 8, .5)).toBeCloseTo(-1);
  expect(displacement(3, 4, .5, 1 / 8, 0)).toBeCloseTo(-1);
  expect(sample("membrane", [4, 3, 20]).frequency).toBe(50);
});

test("the clock covers one membrane period, one circle or two helical turns with physical units", () => {
  const membrane = sample("membrane", [3, 4, 20]);
  expect(timeline(membrane)).toEqual({ end: 20, unit: "ms" });
  expect(timeline(sample("leaf", [45, 800, 0]))).toBeNull();
  const circle = sample("helix", [20, 0, 0]);
  const helix = sample("helix", [20, 20, 1]);
  expect(timeline(circle)).toEqual({ end: circle.periodUs, unit: "µs" });
  expect(timeline(helix)!.end).toBeCloseTo(6.559, 3);
  expect(protonPosition(helix, helix.turns)[1] - protonPosition(helix, 0)[1]).toBeCloseTo(2 * helix.pitchCm);
});

test("proton unit conversions, field reversal and pitch agree with the parametrised trajectory", () => {
  const base = sample("helix", [10, 10, 0]);
  const reverse = sample("helix", [10, 10, 1]);
  const stronger = sample("helix", [20, 20, 0]);
  expect(base.radiusCm).toBeCloseTo(12.528, 2);
  expect(base.periodUs).toBeCloseTo(6.559, 3);
  expect(stronger.radiusCm).toBeCloseTo(base.radiusCm / 2);
  expect(stronger.pitchCm).toBeCloseTo(base.pitchCm);
  expect(sample("helix", [30, 0, 1]).pitchCm).toBe(0);
  for (const phase of [0, .17, .5, .75, 1]) {
    const [x, y, z] = protonPosition(base, phase);
    expect(Math.hypot(x, z)).toBeCloseTo(base.radiusCm);
    expect(protonPosition(reverse, phase)).toEqual([-x, y, z]);
    expect(protonPosition(base, phase + 1)[1] - y).toBeCloseTo(base.pitchCm);
  }
});

test("all pairs of bonds have the correct angle in space including the fourth tetrahedral vertex", () => {
  for (const molecule of molecules) {
    const vectors = bondVectors(molecule).map(p => new Vector3(...p));
    expect(vectors).toHaveLength(molecule.bonds);
    for (const [i, vector] of vectors.entries()) {
      expect(vector.length()).toBeCloseTo(1, 12);
      for (const other of vectors.slice(i + 1)) {
        expect(vector.angleTo(other) * 180 / Math.PI).toBeCloseTo(molecule.angle, 6);
      }
    }
  }
});

test("unit-cell counts, nearest-neighbour contact and packing fractions do not depend on display size", () => {
  lattices.forEach((_, i) => {
    const a = sample("crystal", [i, 100, 0]);
    const b = sample("crystal", [i, 30, 0]);
    expect(a.atoms).toBe([1, 2, 4][i]);
    expect(a.fraction).toBeCloseTo([.523599, .680175, .74048][i]!, 5);
    expect(a.fraction).toEqual(b.fraction);
    const centres = a.points.map(p => new Vector3(...p.position));
    const distances = centres.flatMap((p, k) => centres.slice(k + 1).map(q => p.distanceTo(q)));
    expect(Math.min(...distances)).toBeCloseTo(2 * a.lattice.radius, 12);
  });
});

test("separated cubes preserve total volume, expose more area and implement the threshold example", () => {
  for (const side of [12, 18, 24, 30, 36]) for (const n of [1, 2, 3, 4]) {
    const m = sample("cells", [side, n, 0]);
    expect(m.totalVolume).toBeCloseTo(m.count * m.edge ** 3);
    expect(m.totalArea).toBeCloseTo(m.count * 6 * m.edge ** 2);
    expect(m.ratio).toBeCloseTo(m.totalArea / m.totalVolume);
  }
  expect(sample("cells", [12, 3, 0]).totalArea).toBe(2592);
  expect(sample("cells", [24, 2, 0]).ratio).toBeLessThan(.7);
  expect(sample("cells", [24, 3, 0]).ratio).toBeGreaterThanOrEqual(.7);
});

test("leaf power uses area in square metres with exact zero at grazing incidence", () => {
  expect(sample("leaf", [0, 800, 0])).toMatchObject({ area: 100, power: 8 });
  expect(sample("leaf", [60, 600, 0]).power).toBeCloseTo(3);
  expect(sample("leaf", [90, 1000, 0])).toMatchObject({ area: 0, fraction: 0, power: 0 });
  for (let i = 5; i <= 90; i += 5) {
    expect(sample("leaf", [i, 600, 0]).power).toBeLessThan(sample("leaf", [i - 5, 600, 0]).power);
  }
});

test("all eighteen drills belong to the correct subject and level without replacing the original practice", () => {
  expect(experiments).toHaveLength(6);
  const keys = new Set<string>();
  for (const subject of Object.keys(subjects) as Subject[]) for (const level of Object.keys(levels) as Level[]) {
    const layer = scienceLessons[subject][level];
    expect(layer.drill.lab3d).toBeUndefined();
    const labs = layer.extraDrills!.filter(d => d.lab3d);
    expect(labs.map(d => d.lab3d)).toEqual(subjects[subject]);
    for (const drill of labs) {
      const unit = notebook[drill.lab3d!][level];
      expect(drill.steps).toHaveLength(3);
      expect(drill.stepsEn).toHaveLength(3);
      expect([drill.answer, drill.answerEn]).toEqual(unit.options[unit.correct]);
      expect(new Set(unit.options.map(o => o[0])).size).toBe(3);
      expect(new Set(unit.options.map(o => o[1])).size).toBe(3);
      keys.add(drill.q);
    }
  }
  expect(keys.size).toBe(18);
});

test.each(experiments)("Three.js scene %s produces finite vertices and can release every geometry", id => {
  const spec = specs[id];
  for (const lite of [true, false]) {
    const stage = buildScene(modelFor(id, spec.defaults), lite);
    expect(stage.scene.children.length).toBeGreaterThan(3);
    expect(stage.duration).toBeGreaterThan(0);
    for (const phase of [0, .25, .5, .75, 1]) {
      stage.animate?.(phase);
      stage.scene.updateMatrixWorld(true);
      stage.scene.traverse(node => {
        if (!(node instanceof Mesh || node instanceof Line)) return;
        expect(node.matrixWorld.elements.every(Number.isFinite)).toBe(true);
        for (const attr of ["position", "normal", "color"]) {
          const data = node.geometry.getAttribute(attr);
          if (data) expect(data.array.every(Number.isFinite)).toBe(true);
        }
      });
    }
    const remaining = new Set();
    stage.scene.traverse(node => {
      if (!(node instanceof Mesh || node instanceof Line)) return;
      const { geometry } = node;
      remaining.add(geometry);
      geometry.addEventListener("dispose", () => remaining.delete(geometry));
    });
    expect(remaining.size).toBeGreaterThan(0);
    disposeScene(stage);
    expect(remaining.size).toBe(0);
    expect(stage.scene.children).toHaveLength(0);
  }
});
