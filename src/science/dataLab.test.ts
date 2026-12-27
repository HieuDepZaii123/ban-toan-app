import fr from "../content/i18n/fr/science.json";
import ja from "../content/i18n/ja/science.json";
import { scienceFoundations } from "./scienceFoundations.ts";
import katex from "katex";
import { expect, test } from "vitest";
import { dataAnalysisLayers } from "./dataPractice.ts";
import {
  analyzeCleaning,
  analyzeRegression,
  analyzeSeries,
  dataPresets,
  parsePairsInput,
  parseSeriesInput,
} from "./dataLab.ts";

test("all data analysis lesson formulas render cleanly with KaTeX in vi and en", () => {
  for (const level of Object.values(dataAnalysisLayers)) {
    const drills = [level.drill, ...(level.extraDrills ?? [])];
    const texts = [
      ...level.bits,
      ...(level.bitsEn ?? []),
      ...drills.flatMap((d) => [
        d.q,
        d.qEn ?? "",
        d.answer,
        d.answerEn ?? "",
        ...d.steps,
        ...(d.stepsEn ?? []),
      ]),
    ];
    for (const text of texts) {
      expect((text.match(/\$/g) ?? []).length % 2).toBe(0);
      const mathParts = text.match(/\$[^$]+\$/g) ?? [];
      for (const part of mathParts) {
        expect(() => katex.renderToString(part.slice(1, -1), { throwOnError: true })).not.toThrow();
      }
    }
  }
});

test("series parsing and summary statistics match exact calculations", () => {
  const { values, invalid } = parseSeriesInput("12, 13, 14, 15, 16, 18, 42");
  expect(invalid).toEqual([]);
  const s = analyzeSeries(values)!;
  expect(s.count).toBe(7);
  expect(s.mean).toBeCloseTo(130 / 7, 10);
  expect(s.median).toBe(15);
  expect(s.q1).toBe(13);
  expect(s.q3).toBe(18);
  expect(s.iqr).toBe(5);
  expect(s.lowerFence).toBe(5.5);
  expect(s.upperFence).toBe(25.5);
  expect(s.outliers).toEqual([42]);
  expect(s.whiskerLow).toBe(12);
  expect(s.whiskerHigh).toBe(18);

  const semicolon = parseSeriesInput("1,5; 2,5; 3,5; 10,5; bad");
  expect(semicolon.values).toEqual([1.5, 2.5, 3.5, 10.5]);
  expect(semicolon.invalid).toEqual(["bad"]);

  const small = analyzeSeries([2, 4, 6])!;
  expect(small.popStd).toBeCloseTo(Math.sqrt(8 / 3), 10);
  expect(small.sampleStd).toBeCloseTo(2, 10);
  expect(small.q1).toBeNull();
});

test("regression parsing and OLS fit match exact formulas and edge cases", () => {
  const curved = dataPresets.find((p) => p.id === "curved")!;
  const { pairs, badLines } = parsePairsInput(curved.raw);
  expect(badLines).toEqual([]);
  expect(pairs).toHaveLength(4);

  const res = analyzeRegression(pairs);
  expect(res.ok).toBe(true);
  if (res.ok) {
    expect(res.summary.slope).toBeCloseTo(3.2, 10);
    expect(res.summary.intercept).toBeCloseTo(-1, 10);
    expect(res.summary.r2).toBeCloseTo(32 / 35, 10);
    expect(res.summary.sse).toBeCloseTo(4.8, 10);
    const residualSum = res.summary.points.reduce((acc, p) => acc + p.residual, 0);
    expect(residualSum).toBeCloseTo(0, 10);
    expect(res.summary.points[3]!.residual).toBeCloseTo(1.2, 10);
  }

  expect(analyzeRegression([{ x: 2, y: 5 }, { x: 2, y: 9 }])).toEqual({ ok: false, reason: "constant-x" });
  expect(analyzeRegression([{ x: 1, y: 3 }])).toEqual({ ok: false, reason: "too-few" });
});

test("cleaning analysis deduplicates, flags conflicts, and keeps verified zeros", () => {
  const orders = dataPresets.find((p) => p.id === "orders")!;
  const s1 = analyzeCleaning(orders.raw);
  expect(s1.totalRows).toBe(6);
  expect(s1.exactDuplicates).toBe(1);
  expect(s1.conflicts).toEqual([]);
  expect(s1.distinctIds).toBe(5);
  expect(s1.measuredIds).toBe(4);
  expect(s1.zeroCount).toBe(1);
  expect(s1.coverage).toBeCloseTo(0.8, 10);
  expect(s1.observedMean).toBeCloseTo((12 + 0 + 18 + 25) / 4, 10);
  expect(s1.zeroImputedMean).toBeCloseTo((12 + 0 + 18 + 25) / 5, 10);

  const conflict = dataPresets.find((p) => p.id === "conflict")!;
  const s2 = analyzeCleaning(conflict.raw);
  expect(s2.conflicts).toEqual([{ id: "A1", values: [15, 20] }]);
  expect(s2.distinctIds).toBe(3);
  expect(s2.measuredIds).toBe(2);
  expect(s2.observedMean).toBe(20);
});

test("constant responses leave r and R² undefined, even for small distinct x values", () => {
  const result = analyzeRegression([1, 2, 3].map(x => ({ x: x / 1e8, y: 0.1 })));
  expect(result).toMatchObject({ ok: true, summary: { slope: 0, r: null, r2: null, sse: 0 } });
});

test("line numbers reflect blank rows and only x,y acts as a regression header", () => {
  expect(parsePairsInput("bad,header\n\n1,2\nmalformed").badLines).toEqual([1, 4]);
  expect(analyzeCleaning("\nid,value\n\nA,bad").invalidValueRows).toEqual([4]);
});

test("decimal commas do not create phantom observations", () => {
  for (const input of ["1,5, 2,5", "1,5; 2,5", "1,5\n2,5", "1.5,2.5"]) {
    expect(parseSeriesInput(input)).toEqual({values: [1.5, 2.5], invalid: []});
  }
  expect(parseSeriesInput("1, 5, 2, 5").values).toEqual([1, 5, 2, 5]);
  expect(parseSeriesInput("1,2,3").values).toEqual([1, 2, 3]);
});

test("quarantine every row for a disputed ID, even copies before a conflict", () => {
  for (const values of [[15, 20, 15], [15, 15, 20], [20, 15, 15]]) {
    const result = analyzeCleaning(values.map(v => "A1," + v).join("\n") + "\nB,0\nB,0\n,2");
    expect(result).toMatchObject({conflicts: [{id: "A1", values}], exactDuplicates: 1,
      measuredIds: 1, missingIdLines: [6], observedMean: 0});
  }
});

test("project cleaning checks the area, flag and genuine line numbers", () => {
  const header = "order_id,area,on_time\n";
  const result = analyzeCleaning(header+"X,A,1\nX,B,1\nY,A,3\nZ,B,\n\n,A,1\nQ,B,0");
  expect(result).toMatchObject({delivery: true, invalidValueRows: [4], missingIdLines: [7],
    conflicts: [{id:"X", values:[1,1], areas:["A","B"]}], measuredIds: 1, missingMeasureIds: 1, zeroCount: 1});
  expect(analyzeCleaning("id\tvalue\n\t3\nD\t").missingIdLines).toEqual([2]);
  expect(analyzeCleaning("id;value\nZ;2,5").observedMean).toBe(2.5);
});

test("French and Japanese cover the foundations and every drill with identical maths", () => {
  const foundation = scienceFoundations["du-lieu"].en;
  const texts = [foundation.title, foundation.introduction, ...foundation.concepts.flatMap(c => [c.title, c.description])];
  for (const layer of Object.values(dataAnalysisLayers)) {
    expect(layer.bitsEn).toHaveLength(layer.bits.length);
    texts.push(...layer.bitsEn!);
    for (const drill of [layer.drill, ...(layer.extraDrills ?? [])]) {
      expect(drill.stepsEn).toHaveLength(drill.steps.length);
      texts.push(drill.qEn!, ...drill.stepsEn!, drill.answerEn!);
    }
  }
  for (const original of texts) {
    for (const dict of [fr, ja] as Record<string,string>[]) {
      const translated = dict[original];
      expect(translated, original).toBeTruthy();
      expect(translated!.match(/\$[^$]+\$/g)).toEqual(original.match(/\$[^$]+\$/g));
    }
  }
});
