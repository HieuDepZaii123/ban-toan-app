import { expect, test } from "vitest";
import {
  planeBoardSvg, validDraft, validSnapshot, type PlaneDraft,
} from "./planeDraft.ts";

const sample: PlaneDraft = {
  points: [
    { x: 48, y: 72, name: "A" },
    { x: 144, y: 72, name: "B" },
    { x: 96, y: 168, name: "C" },
  ],
  segs: [{ a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 0 }],
  circles: [],
  outlines: [["A", "B", "C"]],
  links: [],
  measurement: { kind: "triangle", ids: [0, 1, 2] },
  scale: 24,
  origin: { x: 0, y: 0 },
  axes: true,
  snap: true,
};

test("accepts valid drafts and rejects corrupt saved data", () => {
  expect(validDraft(sample)).toBe(true);
  expect(validDraft({ ...sample, scale: 0 })).toBe(false);
  expect(validDraft({ ...sample, points: [{ x: 1, y: Number.NaN, name: "A" }] })).toBe(false);
  expect(validDraft({ ...sample, segs: [{ a: 0, b: 9 }] })).toBe(false);
  expect(validDraft({ ...sample, measurement: { kind: "triangle", ids: [0, 1, 9] } })).toBe(false);
  expect(validSnapshot({ ...sample, links: [{ shape: "mid", anchors: ["A"] }] })).toBe(false);
});

test("exports board geometry, labels and lengths as a self-contained SVG", () => {
  const svg = planeBoardSvg(sample, {
    view: { x: 0, y: 0, zoom: 1 }, gridInterval: 1, scale: 24,
    origin: { x: 0, y: 0 }, axes: true, width: 320, height: 420,
  });
  expect(svg.startsWith("<svg xmlns=")).toBe(true);
  expect(svg).toContain('points="48,72 144,72 96,168"');
  expect(svg).toContain('>A</text>');
  expect(svg).toContain('>B</text>');
  expect(svg).toContain('>4.0</text>');
  expect(svg).toContain("</svg>");
  expect(svg).not.toContain("undefined");
  expect(svg).not.toContain("NaN");
});
