import { beforeEach, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { clearPlaneDraft } from "./planeDraft.ts";

beforeEach(() => clearPlaneDraft());
import { boardDeductions, discoverProperties, examine, polygon, probeCounterexample } from "./analyzeFigure.ts";
import { deduce, explainSynthetic } from "./deductive.ts";
import { derive, moveLinked, type FigureLink } from "./linkedFigures.ts";
import { fourPoints } from "./space.ts";
import { SolidConstruct } from "./SolidConstruct.tsx";
import { PlaneShop } from "./PlaneShop.tsx";
import { certify } from "./symbolic.ts";

const corners = [
  { x: 0, y: 0 },
  { x: 8, y: 0 },
  { x: 8, y: 8 },
  { x: 0, y: 8 },
];
const square = corners.map((p, i) => ({ ...p, name: "ABCD"[i]! }));
const loop: FigureLink[] = ["AB", "BC", "CD", "DA"].map((s, i) => ({
  shape: "mid",
  anchors: [...s],
  outputs: { M: "EFGH"[i]! },
  sides: 0,
}));
const inputs = [...square, ...[..."EFGH"].map((name) => ({ name, x: 0, y: 0 }))];

test("concave polygons, winding, grid scaling, and unbounded vertex count", () => {
  const arrow = [...corners.slice(0, 3), { x: 4, y: 4 }, corners[3]!];
  expect(polygon(arrow, 2)).toMatchObject({ convex: false, area: 12, pairs: 5, sum: 540 });
  expect(polygon([...arrow].reverse(), 2)).toEqual(polygon(arrow, 2));
  expect(polygon(corners, 2)).toMatchObject({ convex: true, area: 16, perimeter: 16, sum: 360 });
  const many = Array.from({ length: 63 }, (_, i) => ({
    x: Math.cos((i * 2 * Math.PI) / 63),
    y: Math.sin((i * 2 * Math.PI) / 63),
  }));
  expect(polygon(many, 1)).toMatchObject({ convex: true, sum: 61 * 180, pairs: 1890 });
});
test("invalid boundaries have no area or angle-sum claim", () => {
  expect(polygon([square[0]!, square[2]!, square[1]!, square[3]!], 1).issue).toBe("crossing");
  expect(polygon([...square, square[0]!], 1).issue).toBe("duplicate");
  expect(polygon([square[0]!, { x: 4, y: 0 }, ...square.slice(1)], 1).issue).toBe("flat");
  expect(polygon([square[0]!, { x: NaN, y: 5 }, square[1]!], 1).issue).toBe("input");
  expect(polygon([square[0]!, square[1]!, square[2]!, { x: 4, y: 0 }, square[3]!], 1).issue).toBe("crossing");
});
test("measuring a free square cannot prove a theorem", () => {
  expect(examine("cyclic", square, [])?.status).toBe("observed");
  expect(examine("parallel", square, [])?.status).toBe("observed");
  expect(examine("parallel", [...square.slice(0, 2), ...square.slice(0, 2)], [])).toBeNull();
  expect(examine("perpendicular", square, [])?.status).toBe("different");
  const near = [...square.slice(0, 3), { name: "D", x: 0, y: 8 + 1e-10 }];
  expect(examine("equal", near, [])?.status).toBe("observed");
  expect(examine("perpendicular", [square[0]!, square[0]!, ...square.slice(2)], [])).toBeNull();
});
test("Varignon follows arbitrary drags, with exact midpoint and parallel identities", () => {
  const shifted = moveLinked(inputs, loop, "B", { x: 6, y: -3 })!;
  for (const vertices of [shifted, moveLinked(shifted, loop, "A", { x: -8, y: 6 })!]) {
    const path = (s: string) => [...s].map((name) => vertices.find((p) => p.name === name)!);
    for (const [kind, order] of [
      ["parallel", "EFGH"],
      ["equal", "FGHE"],
      ["half", "EFAC"],
      ["midpoint", "ABE"],
      ["collinear", "CDG"],
    ] as const) {
      expect(examine(kind, path(order), loop)?.status, order).toBe("proved");
      expect(examine(kind, path(order), [])?.status, order).toBe("observed");
    }
  }
});
test("exact projective intersection, foot and affine transformations", () => {
  const links: FigureLink[] = [
    { shape: "intersect", anchors: [..."ABCD"], outputs: { P: "X" }, sides: 0 },
    { shape: "perp", anchors: [..."ABC"], outputs: { H: "H" }, sides: 0 },
    { shape: "mediatrix", anchors: [..."AC"], outputs: { M: "M", P: "P" }, sides: 0 },
    { shape: "parallelLine", anchors: [..."ABC"], outputs: { D: "F" }, sides: 0 },
  ];
  for (const [kind, order] of [
    ["collinear", "ABX"],
    ["collinear", "CDX"],
    ["collinear", "ABH"],
    ["perpendicular", "ABCH"],
    ["perpendicular", "ACMP"],
    ["equal", "APCP"],
    ["parallel", "ABCF"],
  ] as const)
    expect(certify(kind, [...order], links).zero, order).toBe(true);
  expect(certify("equal", [..."AXXB"], links).zero).toBe(false);
});
test("template dependency chains, radical coefficients and unsupported constraints", () => {
  const links: FigureLink[] = [
    { shape: "square", anchors: ["A", "B"], outputs: { C: "C", D: "D", O: "O" }, sides: 4 },
    { shape: "equilateral", anchors: ["C", "O"], outputs: { C: "T", M: "M" }, sides: 3 },
    { shape: "regular", anchors: ["B", "T"], outputs: { C: "Z" }, sides: 13 },
  ];
  expect(certify("cyclic", [..."ABCD"], links).zero).toBe(true);
  expect(certify("equal", [..."CTCO"], links).zero).toBe(true);
  expect(certify("perpendicular", [..."TMCO"], links).zero).toBe(true);
  expect(certify("equal", [..."TZBT"], links)).toMatchObject({ zero: false, incomplete: true });
  expect(certify("cyclic", [..."ABCO"], links).zero).toBe(false);
});
test("line-circle tangency has one point, angle bisector reaches opposite side", () => {
  expect(
    derive("lineCircle", [
      { x: 0, y: 0 },
      { x: 4, y: 0 },
      { x: 1, y: 2 },
      { x: 3, y: 2 },
    ]),
  ).toEqual({ P: { x: 1, y: 0 } });
  expect(derive("bisect", corners.slice(0, 3))).toEqual({ D: { x: 4, y: 4 } });
  expect(derive("intersect", corners)).toBeNull();
  for (const op of ["parallelLine","perp","bisect"] as const)
    expect(derive(op,[{x:0,y:0},{x:1,y:0},{x:2,y:0}])).toBeNull();
});
test("a circle incidence follows an intersection, not a lucky coordinate match", () => {
  const links: FigureLink[] = [
    { shape: "lineCircle", anchors: [..."ABCD"], outputs: { P: "E", Q: "F" }, sides: 0 },
  ];
  const pts = moveLinked(inputs, links, "C", { x: 5, y: 2 })!;
  const path = [..."CDE"].map((name) => pts.find((p) => p.name === name)!);
  expect(examine("circle", path, links)?.status).toBe("proved");
  expect(examine("circle", path, [])?.status).toBe("observed");
  expect(certify("collinear", [..."ABF"], links).zero).toBe(true);
  expect(certify("circle", [..."ABD"], links).zero).toBe(false);
  expect(moveLinked(pts, links, "D", { x: 5, y: 3 })).toBeNull();
});
test("budgeted expansion never converts missing evidence into proof", () => {
  const long: FigureLink[] = Array.from({ length: 55 }, (_, i) => ({
    shape: "mid",
    anchors: ["A", "P" + i],
    outputs: { M: "P" + (i + 1) },
    sides: 0,
  }));
  expect(certify("collinear", ["P55", "P0", "A"], long)).toMatchObject({ zero: false, limited: true });
});
test("spatial line classification and signed six-volume", () => {
  const a = { x: 0, y: 0, z: 0 },
    b = { ...a, x: 2 },
    c = { ...a, y: 2 },
    d = { ...a, z: 2 };
  expect(fourPoints(a, b, c, d)).toMatchObject({ mixed: 8, relation: "skew", dot: 0 });
  expect(fourPoints(a, b, c, { ...c, x: -1 })).toMatchObject({ mixed: 0, relation: "parallel" });
  expect(fourPoints(a, b, c, a)?.relation).toBe("intersecting");
  expect(fourPoints(a, b, b, a)?.relation).toBe("same");
  expect(fourPoints(a, a, b, c)).toBeNull();
  expect(fourPoints(a, b, c, { ...d, z: 1.5 })).toBeNull();
});
test("3D editor supports arbitrary integer coordinates", () => {
  setLang("en");
  render(<SolidConstruct />);
  const press = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
  fireEvent.click(screen.getByText("Add a point by coordinates"));
  press("Add point G");
  press("Analyze four points");
  for (const name of [/^A \(/, /^B \(/, /^C \(/, /^G \(/]) press(name);
  expect(screen.getByText(/are skew/)).toBeVisible();
  expect(screen.getByText(/2\/3 cubic units/)).toBeVisible();
});
test("any four vertices can generate a proof. Unlinking removes its guarantee", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  render(<PlaneShop />);
  fireEvent.click(screen.getByText("Analyze a free figure"));
  fireEvent.click(await screen.findByText("Try four points", {}, { timeout: 3000 }));
  expect(screen.getByText(/Convex polygon/)).toBeVisible();
  fireEvent.click(screen.getByText("Build and prove a midsegment"));
  expect(screen.getByText("Proved from the construction")).toBeVisible();
  expect(screen.getByText("E = (A + B)/2")).toBeVisible();
  fireEvent.click(screen.getByText("Unlink all figures"));
  expect(screen.getByText(/Numerical match only/)).toBeVisible();
});

test("proves Euler line (O, G, H) and nine-point circle over deep chained constructions", () => {
  const links: FigureLink[] = [
    { shape: "centroid", anchors: [..."ABC"], outputs: { M: "M", N: "N", P: "P", G: "G" }, sides: 3 },
    { shape: "mediatrix", anchors: [..."AB"], outputs: { M: "U", P: "U1" }, sides: 0 },
    { shape: "mediatrix", anchors: [..."BC"], outputs: { M: "V", P: "V1" }, sides: 0 },
    { shape: "intersect", anchors: ["U", "U1", "V", "V1"], outputs: { P: "O" }, sides: 0 },
    { shape: "perp", anchors: [..."BCA"], outputs: { H: "Ha" }, sides: 0 },
    { shape: "perp", anchors: [..."CAB"], outputs: { H: "Hb" }, sides: 0 },
    { shape: "intersect", anchors: ["A", "Ha", "B", "Hb"], outputs: { P: "H" }, sides: 0 },
  ];
  expect(certify("collinear", ["O", "G", "H"], links).zero).toBe(true);
  expect(certify("half", ["O", "G", "G", "H"], links).zero).toBe(true);
  expect(certify("cyclic", ["M", "N", "P", "Ha"], links).zero).toBe(true);
  expect(certify("cyclic", ["M", "N", "Ha", "Hb"], links).zero).toBe(true);
  expect(certify("cyclic", ["A", "M", "N", "P"], links).zero).toBe(false);
});

test("proves Thales theorem, chord midpoint, tangent, circle-circle radical axis, and isosceles bisector via triangular reduction", () => {
  const thalesLinks: FigureLink[] = [
    { shape: "mid", anchors: ["A", "B"], outputs: { M: "O" }, sides: 0 },
    { shape: "lineCircle", anchors: ["A", "K", "O", "A"], outputs: { P: "P", Q: "Q" }, sides: 0 },
    { shape: "mid", anchors: ["P", "Q"], outputs: { M: "M" }, sides: 0 },
  ];
  expect(certify("perpendicular", ["P", "A", "P", "B"], thalesLinks).zero).toBe(true);
  expect(certify("perpendicular", ["Q", "A", "Q", "B"], thalesLinks).zero).toBe(true);
  expect(certify("perpendicular", ["O", "M", "P", "Q"], thalesLinks).zero).toBe(true);
  expect(certify("equal", ["O", "P", "O", "Q"], thalesLinks).zero).toBe(true);

  const tangentLinks: FigureLink[] = [
    { shape: "perp", anchors: ["A", "B", "C"], outputs: { H: "H" }, sides: 0 },
    { shape: "lineCircle", anchors: ["A", "B", "C", "H"], outputs: { P: "T" }, sides: 0 },
  ];
  expect(certify("perpendicular", ["C", "T", "A", "B"], tangentLinks).zero).toBe(true);

  const ccLinks: FigureLink[] = [
    { shape: "circleCircle", anchors: ["A", "B", "C", "D"], outputs: { P: "P", Q: "Q" }, sides: 0 },
  ];
  expect(certify("perpendicular", ["P", "Q", "A", "C"], ccLinks).zero).toBe(true);
  expect(certify("circle", ["A", "B", "P"], ccLinks).zero).toBe(true);
  expect(certify("circle", ["C", "D", "Q"], ccLinks).zero).toBe(true);

  const isoBisect: FigureLink[] = [
    { shape: "isosceles", anchors: ["A", "B"], outputs: { C: "C", M: "M" }, sides: 0 },
    { shape: "bisect", anchors: ["A", "C", "B"], outputs: { D: "D" }, sides: 0 },
  ];
  expect(certify("perpendicular", ["C", "D", "A", "B"], isoBisect).zero).toBe(true);
  expect(certify("midpoint", ["A", "B", "D"], isoBisect).zero).toBe(true);
});

test("proves pentagon, hexagon, octagon and 12-gon exact properties", () => {
  for (const [shape, sides] of [
    ["pentagon", 5],
    ["hexagon", 6],
    ["octagon", 8],
    ["regular", 12],
  ] as const) {
    const links: FigureLink[] = [
      { shape, sides, anchors: ["A", "B"], outputs: { C: "C", D: "D", E: "E", O: "O" } },
    ];
    expect(certify("circle", ["O", "A", "C"], links).zero, shape).toBe(true);
    expect(certify("equal", ["A", "B", "C", "D"], links).zero, shape).toBe(true);
    expect(certify("cyclic", ["A", "B", "C", "D"], links).zero, shape).toBe(true);
    if (sides === 6) expect(certify("equal", ["O", "A", "A", "B"], links).zero).toBe(true);
  }
});

test("deductive synthetic engine produces step-by-step proofs and perturbation detects coincidences", () => {
  const db = deduce(loop);
  const steps = explainSynthetic("parallel", ["E", "F", "G", "H"], db);
  expect(steps).not.toBeNull();
  expect(steps!.length).toBeGreaterThanOrEqual(4);

  const probe = probeCounterexample("parallel", ["A", "B", "C", "D"], square, []);
  expect(probe).toMatchObject({ tested: true, unstable: true });

  const shifted = moveLinked(inputs, loop, "B", { x: 6, y: -3 })!;
  const discovered = discoverProperties(shifted, loop);
  expect(discovered.proved.some((d) => d.kind === "parallel")).toBe(true);
  expect(discovered.proved.some((d) => d.kind === "half")).toBe(true);
});

test("FreeFigure UI displays automatic inferences and counterexample diagnostics", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  render(<PlaneShop />);
  fireEvent.click(screen.getByText("Analyze a free figure"));
  fireEvent.click(await screen.findByText("Try four points", {}, { timeout: 3000 }));
  fireEvent.click(screen.getByText("Build and prove a midsegment"));
  expect(screen.getByText("Step-by-step geometric reasoning")).toBeVisible();
  expect(screen.getByText("Automatic inferences on this figure")).toBeVisible();
  fireEvent.click(screen.getByText("Unlink all figures"));
  expect(screen.getByText(/coincidence at the current position/)).toBeVisible();
});

test("two independent equilateral triangles do not certify a shared circumcircle", () => {
  const links: FigureLink[] = [
    { shape: "equilateral", anchors: ["O", "A"], outputs: { C: "B" }, sides: 3 },
    { shape: "equilateral", anchors: ["O", "C"], outputs: { C: "D" }, sides: 3 },
  ];
  const roots = [{ name: "O", x: 0, y: 0 }, { name: "A", x: 8, y: 0 }, { name: "C", x: -8, y: 0 }];
  const board = moveLinked(roots, links, "A", roots[1]!)!;
  const path = (pts: typeof board) => [..."ABCD"].map(name => pts.find(p => p.name === name)!);
  expect(examine("cyclic", path(board), links)).toMatchObject({ status: "observed", synthetic: null });
  expect(discoverProperties(board, links, 100).proved.some(item => item.kind === "cyclic")).toBe(false);
  // Moving on the same line still produces an isosceles trapezoid.
  const moved = moveLinked(board, links, "C", { x: -12, y: 3 })!;
  expect(examine("cyclic", path(moved), links)?.status).toBe("different");
});

test("a coincident intersection cannot supply a zero-length side of a right angle", () => {
  const links: FigureLink[] = [
    { shape: "mid", anchors: ["A", "B"], outputs: { M: "O" }, sides: 0 },
    { shape: "lineCircle", anchors: [..."ABOA"], outputs: { P: "P", Q: "Q" }, sides: 0 },
  ];
  const board = moveLinked(square.slice(0, 2), links, "B", square[1]!)!;
  const db = boardDeductions(board, links);
  expect(explainSynthetic("perpendicular", [..."PAPB"], db)).toBeNull();
  expect(explainSynthetic("cyclic", [..."APBQ"], db)).toBeNull();
  expect(explainSynthetic("circle", [..."OAP"], db)).not.toBeNull();
});

test("a common radius yields a proof with all three supporting equalities", () => {
  const links: FigureLink[] = [
    { shape: "lineCircle", anchors: [..."XYOA"], outputs: { P: "B", Q: "C" }, sides: 0 },
    { shape: "lineCircle", anchors: [..."UVOA"], outputs: { P: "D" }, sides: 0 },
  ];
  const steps = explainSynthetic("cyclic", [..."ABCD"], deduce(links))!;
  expect(steps.at(-1)?.vi).toContain("OA = OB = OC = OD");
  for (const name of "BCD") expect(steps.some(s => s.vi.includes("O" + name + " = OA"))).toBe(true);
});

test("the bisector marker and square center are on opposite sides of AB", () => {
  const links: FigureLink[] = [
    { shape: "mediatrix", anchors: ["A", "B"], outputs: { P: "P" }, sides: 0 },
    { shape: "square", anchors: ["A", "B"], outputs: { O: "O" }, sides: 4 },
  ];
  const board = moveLinked(square.slice(0, 2), links, "B", square[1]!)!;
  expect(board.find(p => p.name === "P")).toMatchObject({ x: 4, y: 8 });
  expect(board.find(p => p.name === "O")).toMatchObject({ x: 4, y: -4 });
  expect(certify("half", [..."OPAB"], links).zero).toBe(false);
  expect(certify("equal", [..."APBP"], links).zero).toBe(true);
});

test("circle intersections distinguish two crossings, tangencies, containment and coincidence", () => {
  const cc = (d: number, r: number) => derive("circleCircle", [
    { x: 0, y: 0 }, { x: 5, y: 0 }, { x: d, y: 0 }, { x: d, y: r },
  ]);
  expect(cc(6,5)).toEqual({ P: { x: 3, y: -4 }, Q: { x: 3, y: 4 } });
  expect(cc(8,3)).toEqual({ P: { x: 5, y: 0 } });
  expect(cc(2,3)).toEqual({ P: { x: 5, y: 0 } });
  for (const d of [0, 1, 8 + 1e-10]) expect(cc(d,3)).toBeNull();
  expect(cc(0,5)).toBeNull();
  expect(cc(5,0)).toBeNull();
});

test("counterexample search ignores unrelated points at the front of the board", () => {
  const board = [...square.map(p => ({ ...p, name: "other" + p.name })), ...square];
  expect(probeCounterexample("parallel", [..."ABCD"], board, [])).toMatchObject({
    tested: true, unstable: true, moved: "A", offset: [19, -13],
  });
});

test("a reversed perpendicular can be explained by extending only one of its lines", () => {
  const links: FigureLink[] = [
    { shape: "perp", anchors: [..."ABC"], outputs: { H: "H" }, sides: 0 },
  ];
  const steps = explainSynthetic("perpendicular", [..."CHAH"], deduce(links))!;
  expect(steps.some(s => s.en.includes("collinear"))).toBe(true);
  expect(steps.at(-1)?.vi).toContain("CH ⟂ AH");
});

test("constructs two circles through each other's centers and discovers their common chord", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const { container } = render(<PlaneShop />);
  const canvas = container.querySelector("canvas")!;
  fireEvent.click(screen.getByRole("button", { name: "Circle–circle" }));
  for (const x of [96, 192, 192, 96]) fireEvent.pointerDown(canvas, { clientX: x, clientY: 144 });
  fireEvent.click(screen.getByText("Analyze a free figure"));
  const chord = await screen.findByRole("button", { name: "CD ⟂ AB" });
  fireEvent.click(chord);
  expect(screen.getByText("Proved from the construction")).toBeVisible();
  expect(screen.getByText(/bisects the common chord/)).toBeVisible();
  expect(screen.getByText("C ∈ (A, AB) ∩ (B, BA)")).toBeVisible();
  expect(screen.getByText("D ∈ (A, AB) ∩ (B, BA)")).toBeVisible();
});
