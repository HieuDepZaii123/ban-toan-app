import { beforeEach, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { PlaneShop } from "./PlaneShop.tsx";
import { clearPlaneDraft } from "./planeDraft.ts";

beforeEach(() => clearPlaneDraft());
import { boardDeductions, discoverProperties, examine } from "./analyzeFigure.ts";
import { canonicalKey } from "./deductive.ts";
import { moveLinked, type FigureLink, type Named } from "./linkedFigures.ts";
import { arity, certify } from "./symbolic.ts";
import { examples, prepareExample, type Example } from "./theoremExamples.ts";
import { newGoals, type NewGoal } from "./theoremGoals.ts";

const triangle = [
  { name: "A", x: 2, y: 5 },
  { name: "B", x: 16, y: 7 },
  { name: "C", x: 9, y: 21 },
];
const link = (shape: FigureLink["shape"], anchors: string, outputs: Record<string, string>): FigureLink => ({
  shape,
  sides: 0,
  anchors: [...anchors],
  outputs,
});
const get = (points: Named[], names: string) => [...names].map((n) => points.find((p) => p.name === n)!);
function board(links: FigureLink[], roots = triangle) {
  const pts = moveLinked(roots, links, "A", roots[0]!)!;
  expect(pts).toBeTruthy();
  return pts;
}
function inspect(kind: NewGoal, names: string, links: FigureLink[], points: Named[]) {
  return examine(kind, get(points, names), links, boardDeductions(points, links));
}
const median = [link("mid", "BC", { M: "M" })];
const shape = [link("parallel", "ABC", { D: "D", O: "O" })];
const right = [link("right", "AB", { C: "C", M: "M" })];
const foot = [link("perp", "ABC", { H: "H" })];
const chord = [link("lineCircle", "ABCD", { P: "E", Q: "F" }), link("lineCircle", "AGCD", { P: "H", Q: "J" })];
const circleRoots = [
  { name: "A", x: 2, y: 1 },
  { name: "B", x: 4, y: 3 },
  { name: "C", x: 0, y: 0 },
  { name: "D", x: 10, y: 0 },
  { name: "G", x: 3, y: 6 },
];
const diameterRoots = [
  { name: "A", x: 0, y: 0 },
  { name: "B", x: 8, y: 0 },
  { name: "X", x: -2, y: 3 },
  { name: "Y", x: 10, y: 3 },
];
const diameter: FigureLink[] = [
  link("mid", "AB", { M: "M" }),
  link("lineCircle", "XYMA", { P: "C", Q: "G" }),
];
const contacts = [link("tangents", "ABC", { T: "T", U: "U", H: "H" })];
const centers = [link("centers", "ABC", { O: "O", G: "G", H: "H", N: "N" })];
const cases: [NewGoal, string, FigureLink[], Named[]?][] = [
  [
    "ceva",
    "ABCDEF",
    [link("mid", "BC", { M: "D" }), link("mid", "CA", { M: "E" }), link("mid", "AB", { M: "F" })],
  ],
  [
    "menelaus",
    "ABCDEF",
    [
      link("mid", "BC", { M: "D" }),
      link("mid", "CA", { M: "M" }),
      link("mid", "CM", { M: "E" }),
      link("intersect", "DEAB", { P: "F" }),
    ],
  ],
  ["stewart", "ABCD", [link("bisect", "BAC", { D: "D" })]],
  ["ptolemy", "ABCD", [link("square", "AB", { C: "C", D: "D" })], triangle.slice(0, 2)],
  ["angle", "ABCADC", [link("square", "AB", { C: "C", D: "D" })], triangle.slice(0, 2)],
  ["pythagoras", "ABC", right, triangle.slice(0, 2)],
  ["median", "ABCM", median],
  ["parallelogram", "ABCD", shape],
  ["similar", "AMNABC", [link("mid", "AB", { M: "M" }), link("mid", "AC", { M: "N" })]],
  ["congruent", "ABCCDA", shape],
  ["equalArea", "ABMAMC", median],
  ["ratio", "ABCD", [link("bisect", "ABC", { D: "D" })]],
  ["product", "AEFHJ", chord, circleRoots],
  ["tangent", "CHHA", foot],
  [
    "concurrent",
    "ADBECF",
    [link("mid", "BC", { M: "D" }), link("mid", "CA", { M: "E" }), link("mid", "AB", { M: "F" })],
  ],
  ["twoTangents", "ABCTU", contacts],
  ["polar", "ABCTUH", contacts],
  ["inverse", "ABCQ", [link("invert", "ABC", { Q: "Q" })]],
  ["leibniz", "ABCGP", centers, [...triangle, { name: "P", x: -8, y: 7 }]],
  ["euler", "ABCOGH", centers],
  ["ninePoint", "ABCOHN", centers],
  ["thales", "ABCM", diameter, diameterRoots],
  ["isosceles", "CAB", [link("isosceles", "AB", { C: "C" })]],
  ["midsegment", "ABCMN", [link("mid", "AB", { M: "M" }), link("mid", "AC", { M: "N" })]],
  ["perpBisector", "PABM", [link("mediatrix", "AB", { M: "M", P: "P" })]],
  [
    "equalChords",
    "OABCD",
    [link("hexagon", "AB", { C: "C", D: "D", E: "E", F: "F", O: "O" })],
    triangle.slice(0, 2),
  ],
];
test("the new relation fixtures cover the entire menu", () => {
  expect(new Set(cases.map((c) => c[0]))).toEqual(new Set(Object.keys(newGoals)));
});
for (const [kind, path, links, roots = triangle] of cases) {
  test(kind + " follows its construction, but matching coordinates alone do not prove it", () => {
    expect(path.length).toBe(arity(kind));
    for (const p of [roots[0]!, { x: 1.25, y: 2.5 }]) {
      const pts = moveLinked(roots, links, "A", p)!;
      const result = inspect(kind, path, links, pts);
      expect(result?.status).toBe("proved");
      expect(result?.synthetic?.length).toBeGreaterThan(0);
      expect(result?.proof.zero).toBe(true);
      expect(examine(kind, get(pts, path), [])?.status).toBe("observed");
    }
  });
}
for (const [op, key] of [
  ["perp", "H"],
  ["bisect", "D"],
  ["mediatrix", "P"],
] as const) {
  test(op + " concurrency requires all three constructions and permits reordered lines", () => {
    const links = ["ABC", "BCA", "CAB"].map((s, i) => {
      const anchors = op === "bisect" ? s[1]! + s[0] + s[2] : op === "perp" ? s.slice(1) + s[0] : s.slice(1);
      const outputs: Record<string, string> = { [key]: "DEF"[i]! };
      if (op === "mediatrix") outputs.M = "XYZ"[i]!;
      return link(op, anchors, outputs);
    });
    const names = op === "mediatrix" ? "DXFZYE" : "DAFCBE";
    const pts = board(links);
    const proof = inspect("concurrent", names, links, pts);
    expect(proof?.status).toBe("proved");
    expect(proof?.synthetic).toBeTruthy();
    expect(inspect("concurrent", names, links.slice(0, 2), pts)?.status).toBe("observed");
    expect(discoverProperties(pts, links).proved[0]?.kind).toBe("concurrent");
  });
}
test("right altitude gives two similar triangles and a geometric mean", () => {
  const links = [...right, link("perp", "BCA", { H: "H" })],
    pts = board(links, triangle.slice(0, 2));
  expect(inspect("product", "HBCAA", links, pts)?.synthetic?.at(-1)?.vi).toContain("đồng dạng");
  expect(inspect("similar", "BHAAHC", links, pts)?.status).toBe("proved");
  expect(inspect("product", "HBCAA", links.slice(1), pts)?.status).toBe("observed");
});
test("tangent-secant identity needs the radius of the actual circle", () => {
  const links = [...foot, link("lineCircle", "ACCH", { P: "E", Q: "F" })];
  const pts = board(links);
  expect(inspect("product", "AEFHH", links, pts)?.synthetic?.at(-1)?.vi).toContain("tiếp tuyến");
  const other = [...foot, link("lineCircle", "ACCB", { P: "E", Q: "F" })];
  expect(inspect("product", "AEFHH", other, board(other))?.status).toBe("different");
});
test("two concentric circles cannot supply a shared power", () => {
  const roots = [...circleRoots, { name: "K", x: -10, y: 0 }];
  const links = [chord[0]!, link("lineCircle", "AGCK", { P: "H", Q: "J" })];
  expect(inspect("product", "AEFHJ", links, board(links, roots))?.status).toBe("observed");
});
test("reject parallel and coincident lines even when the projective determinant vanishes", () => {
  const pts = [..."ABCDEF"].map((name, i) => ({ name, x: i % 2, y: Math.floor(i / 2) }));
  for (const names of ["ABCDEF", "ABABCD", "AACDEF"])
    expect(examine("concurrent", get(pts, names), [])).toBeNull();
  expect(examine("concurrent", get(pts, "ABADBC"), [])?.status).toBe("different");
});
test("a duplicated triangle vertex or a zero radius cannot prove a theorem", () => {
  for (const k of Object.keys(newGoals) as NewGoal[]) {
    expect(examine(k, Array(arity(k)).fill(triangle[0]!), []), k).toBeNull();
  }
});
test("an equality in the median formula alone does not establish a midpoint", () => {
  const pts = [
    { name: "A", x: 0, y: 0 },
    { name: "B", x: 2, y: 2 },
    { name: "C", x: 2, y: -2 },
    { name: "M", x: -2, y: 0 },
  ];
  expect(examine("median", pts, [])?.status).toBe("different");
});
test("SSS preserves vertex correspondence and accepts reversed orientation", () => {
  const pts = board(shape);
  expect(inspect("congruent", "ABCCAD", shape, pts)?.status).toBe("different");
  expect(inspect("similar", "ABCCAD", shape, pts)?.status).toBe("different");
  expect(canonicalKey("congruent", [..."ABCCDA"])).toEqual(canonicalKey("congruent", [..."CBAADC"]));
  expect(certify("equalArea", [..."ABCADC"], shape).zero).toBe(true);
});
test("the demo constructs real linked angle bisectors, then loses the proof on unlink", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  render(<PlaneShop />);
  fireEvent.click(screen.getByText("Analyze a free figure"));
  fireEvent.change(await screen.findByLabelText("Try a theorem", {}, { timeout: 3000 }), { target: { value: "bisect" } });
  fireEvent.click(screen.getByText("Construct and prove theorem"));
  expect(screen.getByText(/internal bisectors of/)).toBeVisible();
  expect(screen.getByLabelText("Point 6")).toHaveValue("F");
  fireEvent.click(screen.getByText("Unlink all figures"));
  expect(screen.getByText(/Numerical match only/)).toBeVisible();
});
test("Ceva and Menelaus distinguish a negative external ratio and require the right incidences", () => {
  const links = cases.find((c) => c[0] === "menelaus")![2];
  const pts = board(links);
  expect(inspect("menelaus", "BCAEFD", links, pts)?.status).toBe("proved");
  expect(inspect("menelaus", "ABCDEF", links.slice(0, -1), pts)?.status).toBe("observed");
  expect(inspect("ceva", "ABCDEF", links, pts)?.status).toBe("different");
  expect(inspect("stewart", "CABF", links, pts)?.status).toBe("proved");
  expect(inspect("stewart", "CABD", links, pts)?.status).toBe("different");
  expect(inspect("menelaus", "ABCDBF", links, pts)).toBeNull();
  expect(discoverProperties(pts, links).proved.some((p) => p.kind === "menelaus")).toBe(true);
  const mids = cases.find((c) => c[0] === "ceva")![2];
  expect(inspect("menelaus", "ABCDEF", mids, board(mids))?.status).toBe("different");
  expect(inspect("ceva", "ABCEFD", mids, board(mids))?.status).not.toBe("proved");
});
test("signed products respect the requested order, including the external division point", () => {
  const links = cases.find((c) => c[0] === "menelaus")![2];
  const pts = board(links);
  const reversed = inspect("menelaus", "ACBDFE", links, pts)!;
  expect(reversed.status).toBe("proved");
  expect(reversed.synthetic?.at(-1)?.vi).toContain(reversed.goal);
  const ratios = reversed.signedRatios!;
  expect(ratios[0]).toBeCloseTo(1);
  expect(ratios[1]).toBeCloseTo(-1 / 3);
  expect(ratios[2]).toBeCloseTo(3);
  expect(ratios.reduce((a, b) => a * b)).toBeCloseTo(-1);
});
test("a projected midpoint off the side cannot supply a signed ratio", () => {
  const links = cases.find((c) => c[0] === "ceva")![2];
  const pts = board(links);
  const d = pts.find((p) => p.name === "D")!;
  d.x += 2;
  d.y += 1;
  const result = examine("ceva", get(pts, "ABCDEF"), []);
  expect(result?.status).toBe("different");
  expect(result?.signedRatios).toBeUndefined();
});
test("endpoint and degenerate cases cannot certify the new identities", () => {
  const links = cases.find((c) => c[0] === "ceva")![2];
  const pts = board(links);
  expect(inspect("stewart", "ABCB", links, pts)).toBeNull();
  expect(inspect("ceva", "ABCDEB", links, pts)).toBeNull();
  expect(inspect("menelaus", "ABCDEC", links, pts)).toBeNull();
  expect(inspect("ptolemy", "ABCA", links, pts)).toBeNull();
  expect(inspect("angle", "ABCBDC", links, pts)).toBeNull();
});
test("parallel cevians do not establish finite concurrency even with product one", () => {
  const pts = [
    [0, 0],
    [4, 0],
    [0, 4],
    [2, 2],
    [0, -4],
    [-4, 0],
  ].map(([x, y], i) => ({ x: x!, y: y!, name: "ABCDEF"[i]! }));
  expect(examine("ceva", pts, [])).toBeNull();
});
test("Ptolemy rejects crossed orders and the wrong fourth point", () => {
  const pts = board(chord, circleRoots);
  expect(inspect("ptolemy", "EHFJ", chord, pts)?.status).toBe("proved");
  expect(inspect("ptolemy", "EFHJ", chord, pts)).toBeNull();
  expect(inspect("angle", "EHFEJF", chord, pts)?.status).toBe("proved");
  expect(inspect("angle", "EHFFJE", chord, pts)?.status).toBe("different");
  const q = [
    [0, 0],
    [3, 0],
    [4, 3],
    [0, 2],
  ].map(([x, y], i) => ({ x: x!, y: y!, name: "ABCD"[i]! }));
  expect(examine("ptolemy", q, [])?.status).toBe("different");
});
test("angle proofs use actual bisectors and the correct base of an isosceles triangle", () => {
  const bis = [link("bisect", "ABC", { D: "D" })];
  expect(inspect("angle", "ABDDBC", bis, board(bis))?.synthetic).toBeTruthy();
  const iso = [link("mediatrix", "AB", { M: "M", P: "P" })];
  expect(inspect("angle", "PABABP", iso, board(iso))?.synthetic).toBeTruthy();
});
test("Varignon follows the four edges of a nonrectangular quadrilateral", () => {
  const roots = [...triangle, { name: "D", x: -5, y: 14 }];
  const links = ["AB", "BC", "CD", "DA"].map((edge, i) => link("mid", edge, { M: "EFGH"[i]! }));
  const pts = board(links, roots);
  expect(inspect("parallelogram", "EFGH", links, pts)?.synthetic?.at(-1)?.vi).toContain("Varignon");
  expect(inspect("parallelogram", "EFGH", links.slice(1), pts)?.status).toBe("observed");
  expect(inspect("parallelogram", "EGFH", links, pts)?.status).toBe("different");
});
test("the new classical goals reject a coordinate coincidence that breaks the hypotheses", () => {
  const scalene = [
    { name: "A", x: 0, y: 0 },
    { name: "B", x: 7, y: 0 },
    { name: "C", x: 3, y: 5 },
  ];
  expect(examine("isosceles", scalene, [])?.status).toBe("different");
  const flat = { name: "M", x: 3, y: 0 };
  expect(examine("thales", [...scalene, flat], [])?.status).toBe("different");
  const off = { name: "M", x: 3.5, y: 0 };
  const notRight = [
    { name: "A", x: 0, y: 0 },
    { name: "B", x: 8, y: 0 },
    { name: "C", x: 2, y: 3 },
    off,
  ];
  expect(examine("thales", notRight, [])?.status).toBe("different");
  const mid = [
    { name: "A", x: 0, y: 0 },
    { name: "B", x: 8, y: 0 },
    { name: "C", x: 2, y: 6 },
    { name: "M", x: 4, y: 0 },
    { name: "N", x: 1, y: 3 },
  ];
  expect(examine("midsegment", mid, [])?.status).toBe("observed");
  // Translate both midpoints. MN still has the correct direction and length.
  for (const p of mid.slice(3)) p.y += 1;
  expect(examine("midsegment", mid, [])?.status).toBe("different");
  const skip = [
    { name: "P", x: 0, y: 3 },
    { name: "A", x: 0, y: 0 },
    { name: "B", x: 8, y: 0 },
    { name: "M", x: 4, y: 0 },
  ];
  expect(examine("perpBisector", skip, [])?.status).toBe("different");
});

test("a failed triangle construction is atomic even with an existing board", () => {
  const free = { points: triangle, segs: [], links: [], circles: [] };
  expect(prepareExample("midsegment", free, ["A","B","B"])).toBeNull();
  expect(prepareExample("thales", free, ["A","B","C"])).toBeNull();
  expect(prepareExample("euler", free, ["C","B","A"])?.order).toEqual(["C","B","A","O","G","H"]);
  expect(free).toEqual({points: triangle, segs: [], links: [], circles: []});
  expect(free.points).toHaveLength(3);
});

for (const demo of Object.keys(examples) as Example[]) {
  test(demo + " example produces a proof with dependencies and updates after unlink", async () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    setLang("en");
    render(<PlaneShop />);
    fireEvent.click(screen.getByText("Analyze a free figure"));
    fireEvent.change(await screen.findByLabelText("Try a theorem", {}, { timeout: 3000 }), { target: { value: demo } });
    fireEvent.click(screen.getByText("Construct and prove theorem"));
    expect(screen.getByText("Proved from the construction")).toBeVisible();
    expect(screen.getByText("Step-by-step geometric reasoning")).toBeVisible();
    const labels = [...document.querySelectorAll(".analysisPanel .provedChip")].map(n => n.textContent);
    expect(new Set(labels).size).toBe(labels.length);
    expect(screen.getByLabelText("Property to check")).toHaveValue(examples[demo][2]);
    expect(screen.getByText("Back to examples")).toBeVisible();
    expect(document.querySelector(".analysisPanel .theoremTitle")).toHaveTextContent(examples[demo][1]);
    const corners: Partial<Record<Example, number>> = {
      thales: 1, perpBisector: 1, equalChords: 2, twoTangents: 2, polar: 3, simson: 3,
    };
    expect(document.querySelectorAll(".analysisPanel .rightAngleMark")).toHaveLength(corners[demo] ?? 0);
    if (demo === "simson") {
      expect(document.querySelector(".analysisPanel .supportCircle")).toBeInTheDocument();
      expect(document.querySelector(".analysisPanel .sideExtension")).toBeInTheDocument();
    }
    fireEvent.click(screen.getByText("Unlink all figures"));
    expect(screen.getByText(/Numerical match only/)).toBeVisible();
    expect(screen.queryByText("Back to examples")).not.toBeInTheDocument();
    expect(document.querySelector(".analysisPanel .theoremTitle")).not.toBeInTheDocument();
    expect(document.querySelector(".analysisPanel .rightAngleMark")).not.toBeInTheDocument();
    if (demo === "simson") expect(document.querySelector(".analysisPanel .supportCircle")).not.toBeInTheDocument();
  });
}
