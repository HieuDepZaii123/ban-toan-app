/**
 * Every revealed formula matches an independent measurement on sample points.
 * Run with: tsx scripts/research.test.ts
 */
import { cards } from "../src/content/cards.ts";
import { geomPartial, medianOf } from "../src/lib/math.ts";
import { studyBriefs } from "../src/research/briefs.ts";
import { allStudies } from "../src/research/index.ts";
import { lessonBounds } from "../src/research/bounds.ts";
import { STUDY_ROWS } from "../src/research/done.ts";
import { BARE, MARK, mathProblems } from "./testkit.ts";

const fails: string[] = [];

function assert(cond: boolean, message: string): void {
  if (!cond) fails.push(message);
}

assert(allStudies.length === cards.length * 2, `expected two investigations per topic, found ${allStudies.length}`);
assert(studyBriefs.length === allStudies.length, "the notebook lists every investigation");

for (const card of cards) {
  const found = allStudies.filter((study) => study.topic === card.id);
  assert(found.length === 2, `${card.id} has ${found.length} investigations`);
}

const ids = new Set<string>();
for (const study of allStudies) {
  assert(!ids.has(study.id), `${study.id} is duplicated`);
  ids.add(study.id);
  const brief = studyBriefs.find((item) => item.id === study.id);
  assert(brief?.topic === study.topic && brief.title === study.title, `${study.id} brief does not match`);
  assert(study.guesses.length === 3, `${study.id} needs three hypotheses`);
  assert(study.guesses.some((guess) => guess.id === study.answerId), `${study.id} answer is not one of the hypotheses`);
  assert(new Set(study.guesses.map((guess) => guess.id)).size === 3, `${study.id} hypothesis ids repeat`);
  assert(study.samples.length >= STUDY_ROWS, `${study.id} needs at least ${STUDY_ROWS} sample points`);
  if (study.controls) {
    const range = lessonBounds[study.topic]?.range;
    for (const key of study.controls) {
      const bounds = range?.[key];
      assert(bounds !== undefined, `${study.id} control ${key} has no range in lessonBounds`);
      if (!bounds) continue;
      if (!bounds.every(Number.isFinite) || bounds[2] <= 0 || bounds[0] >= bounds[1]) {
        fails.push(`${study.id} invalid slider bounds for ${key}`);
        continue;
      }
      assert(study.measure({}) === null, `${study.id} should reject a missing control`);
      for (const value of [NaN, Infinity, -Infinity]) {
        assert(study.measure({ ...study.preset, [key]: value }) === null, `${study.id} accepted ${key}=${value}`);
      }
      // Mỗi điểm mẫu phải kéo tới được bằng thanh trượt, và thanh trượt cho ít nhất STUDY_ROWS giá trị khác nhau.
      for (const sample of [study.preset, ...study.samples]) {
        const value = sample[key];
        if (typeof value !== "number") {
          fails.push(`${study.id} sample missing ${key}`);
          continue;
        }
        const steps = (value - bounds[0]) / bounds[2];
        assert(value >= bounds[0] - 1e-9 && value <= bounds[1] + 1e-9 && Math.abs(steps - Math.round(steps)) < 1e-6, `${study.id} sample ${key}=${value} is off the slider`);
      }
      const count = Math.round((bounds[1] - bounds[0]) / bounds[2]) + 1;
      const positions = new Set<number>();
      for (let i = 0; i < count; i++) {
        const value = Number((bounds[0] + i * bounds[2]).toFixed(6));
        const row = study.measure({ ...study.preset, [key]: value });
        const x = row?.[study.plotX];
        const y = row?.[study.plotY];
        if (x !== undefined && y !== undefined) {
          positions.add(x);
          assert(Math.abs(y - study.formula(x, study.preset)) <= study.tol, `${study.id} incorrect at ${key}=${value}`);
        } else fails.push(`${study.id} cannot record ${key}=${value}`);
      }
      assert(positions.size >= STUDY_ROWS, `${study.id} control ${key} has too few usable positions`);
    }
  }
  assert(study.columns.some((column) => column.key === study.plotX), `${study.id} plot x is not a column`);
  assert(study.columns.some((column) => column.key === study.plotY), `${study.id} plot y is not a column`);
  const vi = [
    study.title,
    study.question,
    study.hint,
    study.block,
    study.result,
    study.follow,
    ...study.guesses.map((guess) => guess.vi),
  ].join(" ");
  assert(MARK.test(vi), `${study.id} Vietnamese copy has no diacritics`);
  assert(!BARE.test(vi), `${study.id} has an undiacritised Vietnamese word`);
  const blobs = [
    study.title, study.titleEn, study.question, study.questionEn, study.hint, study.hintEn,
    study.block, study.blockEn, study.result, study.resultEn, study.follow, study.followEn,
    ...study.guesses.flatMap((guess) => [guess.vi, guess.en]),
    ...study.columns.flatMap((column) => [column.vi, column.en]),
  ];
  for (const blob of blobs) fails.push(...mathProblems(study.id, blob));
  for (const sample of study.samples) {
    const params = { ...study.preset, ...sample };
    const row = study.measure(params);
    assert(row !== null, `${study.id} sample ${JSON.stringify(sample)} did not measure`);
    if (!row) continue;
    for (const column of study.columns) {
      const value = row[column.key];
      assert(typeof value === "number" && Number.isFinite(value), `${study.id} column ${column.key} is missing`);
    }
    const x = row[study.plotX];
    const y = row[study.plotY];
    if (typeof x !== "number" || typeof y !== "number") continue;
    const predicted = study.formula(x, params);
    const gap = Math.abs(y - predicted);
    assert(Number.isFinite(predicted) && gap <= study.tol, `${study.id} at x=${x}: measured ${y}, formula ${predicted}, gap ${gap}`);
    if (study.id === "vec-r-cross" && typeof row.gap === "number") {
      assert(Math.abs(row.gap) < 1e-8, `${study.id} identity gap ${row.gap}`);
    }
    if (study.id === "cmb-r-mean" && typeof row.m === "number" && typeof row.med === "number") {
      assert(row.med === medianOf([2, 3, 4, 5, row.m]), `${study.id} median ${row.med} at m=${row.m}`);
    }
  }
}

const geometric = allStudies.find((study) => study.id === "ca-r-geom")!;
for (const r of [-0.9, 0.9, -0.999999, 0.999999, 1 - Number.EPSILON, -1 + Number.EPSILON]) {
  const row = geometric.measure({ r });
  assert(row !== null && Math.abs(row.sum! * (1 - r) - 1) < 1e-12, `incorrect series limit at r=${r}`);
}
for (const r of [-1.05, -1, 1, 1.05]) {
  assert(geometric.measure({ r }) === null, "geometric sum requires |r| < 1");
  assert(!Number.isFinite(geometric.formula(r, {})), "do not plot divergent sums in the chart margin");
}
for (const study of allStudies.filter(({ id }) => id.startsWith("pa-r-"))) {
  for (const p of [-0.1, 1.1]) {
    assert(study.measure({ p }) === null, `${study.id} accepted p=${p}`);
    assert(!Number.isFinite(study.formula(p, {})), `${study.id} plotted p=${p}`);
  }
}
const success = allStudies.find(({ id }) => id === "pa-r-at-least-one")!;
assert(Math.abs(success.formula(1e-30, {}) / 1e-30 - 3) < 1e-12, "retain precision for rare events");
const eigen = allStudies.find(({ id }) => id === "la-r-eigen")!;
for (const t of [-3, 0, 3]) {
  const row = eigen.measure({ t });
  assert(row?.l1 === 1 && row.l2 === 3 && row.sum === 4, `triangular eigenvalues at t=${t}`);
}
const shift = allStudies.find(({ id }) => id === "thong-ke-r-shift")!;
const scale = allStudies.find(({ id }) => id === "thong-ke-r-scale")!;
assert(shift.controls?.includes("k") === true && scale.controls?.includes("s") === true, "both statistics studies need sliders");
assert(shift.measure({ k: -5 })?.variance === 2, "translation must preserve population variance");
const reflected = scale.measure({ s: -2 });
assert(reflected?.mean === -6 && reflected.variance === 8 && reflected.sd === Math.sqrt(8), "negative scale reflects the mean but preserves a positive spread");
assert(scale.measure({ s: 0 })?.sd === 0, "zero scale collapses all five points");

const cone = allStudies.find((study) => study.id === "shp-r-cone");
if (cone) {
  const volume = (h: number) => cone.formula(h, cone.preset);
  assert(volume(8) > volume(6) && volume(8) > volume(10), "the inscribed cone is tallest at h=8");
}
const cubic = allStudies.find((study) => study.id === "surv-r-cubic");
if (cubic) assert(Math.abs(cubic.formula(-1, cubic.preset) - 2) < 1e-12, "the cubic maximum is 2");
const bayes = allStudies.find((study) => study.id === "prob-r-bayes");
if (bayes) assert(Math.abs(bayes.formula(1, bayes.preset) - 1 / 6) < 1e-9, "the 1% test posterior is 1/6");
const power = allStudies.find((study) => study.id === "ana-r-power");
if (power) {
  assert(Math.abs(power.formula(5, { cx: 3, cy: 4 })) < 1e-12, "the point (3,4) sits on the circle of radius 5");
  assert(power.formula(3, { cx: 3, cy: 4 }) > 0 && power.formula(8, { cx: 3, cy: 4 }) < 0, "inside and outside switch at radius 5");
}
const tail = geomPartial(8, 0.5, 8);
assert(Math.abs(16 - tail) < 0.07, "eight geometric terms are within 0.07 of 16");

if (fails.length > 0) {
  console.error(fails.join("\n"));
  process.exit(1);
}
console.log(`research ok (${allStudies.length} investigations)`);
