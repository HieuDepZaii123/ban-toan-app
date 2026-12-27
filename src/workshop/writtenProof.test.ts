import {expect, test} from "vitest";
import {gradeWritten} from "./writtenProof.ts";
import {boardDeductions,examine} from "./analyzeFigure.ts";
import {explainSynthetic} from "./deductive.ts";
import type {FigureLink, Named} from "./linkedFigures.ts";

const points: Named[] = [
  {name: "A", x: 0, y: 0},
  {name: "B", x: 4, y: 0},
  {name: "M", x: 2, y: 0},
];
const links: FigureLink[] = [{shape: "mid", anchors: ["A", "B"], outputs: {M: "M"}, sides: 2}];

test("grades a complete Vietnamese midpoint proof line by line", () => {
  const result = gradeWritten(
    "M là trung điểm của AB vì cách dựng\nAM = MB vì trung điểm",
    {kind: "equal", names: ["A", "M", "M", "B"]},
    points,
    links,
    true,
  );
  expect(result.complete).toBe(true);
  expect(result.lines.map((line) => line.valid)).toEqual([true, true]);
  expect(result.lines[0]!.message).toBe("Bước hợp lệ.");
});

test("grades an English proof and reports an unsupported or false line", () => {
  const goal = {kind: "midpoint" as const, names: ["A", "B", "M"]};
  expect(
    gradeWritten("M is the midpoint of AB by construction", goal, points, links, false).complete,
  ).toBe(true);
  const bad = gradeWritten(
    "M is the midpoint of AB by construction\nAB = AM by construction",
    {kind: "equal", names: ["A", "B", "A", "M"]},
    points,
    links,
    false,
  );
  expect(bad.complete).toBe(false);
  expect(bad.lines[0]!.valid).toBe(true);
  expect(bad.lines[1]!.valid).toBe(false);
  expect(bad.lines[1]!.message).toBe("Contradicts the current coordinates.");
});

test("rejects empty, unknown-point, missing-reason and goal-mismatch input", () => {
  const goal = {kind: "midpoint" as const, names: ["A", "B", "M"]};
  expect(gradeWritten("", goal, points, links, false).lines).toEqual([]);
  expect(gradeWritten("M is the midpoint of AB by construction", goal, points, links, false).lines).toHaveLength(1);
  const unknown = gradeWritten("N is the midpoint of AB by construction", goal, points, links, false);
  expect(unknown.lines[0]!.message).toBe("Unknown point on this board.");
  const noReason = gradeWritten("M is the midpoint of AB", goal, points, links, false);
  expect(noReason.lines[0]!.message).toBe("Missing reason after “by”.");
  const wrongGoal = gradeWritten(
    "M is the midpoint of AB by construction",
    {kind: "equal", names: ["A", "M", "M", "B"]},
    points,
    links,
    false,
  );
  expect(wrongGoal.lines[0]!.valid).toBe(true);
  for(const reason of ["không phải trung điểm","not midpoint","midpoint nonsense"]){
    const invalid=gradeWritten("M is the midpoint of AB by construction; AM = MB by "+reason,
      {kind:"equal",names:[..."AMMB"]},points,links,false);
    expect(invalid.complete,reason).toBe(false);
  }
  expect(wrongGoal.complete).toBe(false);
});

test("derives triangle similarity, medians and equal areas from midpoints", () => {
  const pts: Named[] = [
    {name: "A", x: 0, y: 0},
    {name: "B", x: 8, y: 0},
    {name: "C", x: 2, y: 4},
    {name: "M", x: 4, y: 0},
    {name: "N", x: 1, y: 2},
  ];
  const links: FigureLink[] = [
    {shape: "mid", anchors: ["A", "B"], outputs: {M: "M"}, sides: 2},
    {shape: "mid", anchors: ["A", "C"], outputs: {M: "N"}, sides: 2},
  ];
  const base = "M là trung điểm của AB vì cách dựng\nN là trung điểm của AC vì cách dựng";
  const sim = gradeWritten(
    base + "\n△AMN ∼ △ABC theo đường trung bình",
    {kind: "similar", names: [..."AMNABC"]},
    pts, links, true,
  );
  expect(sim.complete).toBe(true);
  expect(sim.lines[2]!.from).toEqual([1, 2]);
  const med = gradeWritten(
    base + "\nCM là trung tuyến của tam giác ABC vì trung điểm",
    {kind: "median", names: ["C", "A", "B", "M"]},
    pts, links, true,
  );
  expect(med.complete).toBe(true);
  expect(med.lines[2]!.from).toEqual([1]);
  const area = gradeWritten(
    base + "\nS(CAM) = S(CMB) vì trung tuyến",
    {kind: "equalArea", names: ["C", "A", "M", "C", "M", "B"]},
    pts, links, true,
  );
  expect(area.complete).toBe(true);
  expect(area.lines[2]!.from).toEqual([1]);
  const missing = gradeWritten(
    "N là trung điểm của AC vì cách dựng\n△AMN ∼ △ABC theo đường trung bình",
    {kind: "similar", names: [..."AMNABC"]},
    pts, links, true,
  );
  expect(missing.lines[1]!.valid).toBe(false);
  expect(missing.lines[1]!.message).toBe("Chưa đủ bước trước hoặc lý do chưa được hỗ trợ.");
  const wrongReason = gradeWritten(
    base + "\nS(CAM) = S(CMB) vì Pythagore",
    {kind: "equalArea", names: ["C", "A", "M", "C", "M", "B"]},
    pts, links, true,
  );
  expect(wrongReason.lines[2]!.valid).toBe(false);
});

test("derives congruent, similar and equal-area claims from SSS", () => {
  const pts: Named[] = [
    {name: "A", x: 0, y: 0},
    {name: "B", x: 4, y: 0},
    {name: "C", x: 4, y: -4},
    {name: "D", x: 0, y: -4},
  ];
  const links: FigureLink[] = [{shape: "square", anchors: ["A", "B"], outputs: {C: "C", D: "D"}, sides: 0}];
  const base = "AB = CD by construction\nBC = DA by construction";
  const goal = {kind: "equalArea" as const, names: [..."ABCCDA"]};
  const full = gradeWritten(
    base + "\n△ABC ≅ △CDA by SSS\n△ABC ∼ △CDA by congruent triangles\nS(ABC) = S(CDA) by congruent triangles",
    goal, pts, links, false,
  );
  expect(full.complete).toBe(true);
  expect(full.lines.map(line => line.valid)).toEqual([true, true, true, true, true]);
  expect(full.lines[2]!.from).toEqual([1, 2]);
  expect(full.lines[3]!.from).toEqual([3]);
  expect(full.lines[4]!.from).toEqual([3]);
  const vi = gradeWritten(base+"\nTam giác ABC và CDA bằng nhau vì cạnh-cạnh-cạnh\nTam giác ABC và CDA có cùng diện tích vì hai tam giác bằng nhau",
    goal,pts,links,true);
  expect(vi.complete).toBe(true);
  expect(vi.lines[3]!.from).toEqual([3]);
  const missing = gradeWritten(
    "AB = CD by construction\n△ABC ≅ △CDA by SSS",
    {kind: "congruent", names: [..."ABCCDA"]},
    pts, links, false,
  );
  expect(missing.lines[1]!.valid).toBe(false);
  expect(missing.lines[1]!.message).toBe("Missing prior facts or unsupported reason.");
  expect(missing.lines[1]!.hint).toContain("BC = DA");
  expect(gradeWritten(base+"\n△ABC ≅ △CDA by CPCTC",{kind:"congruent",names:[..."ABCCDA"]},pts,links,false).complete).toBe(false);
  const swapped = gradeWritten(
    base + "\n△ABC ≅ △ADC by SSS",
    {kind: "congruent", names: [..."ABCADC"]},
    pts, links, false,
  );
  expect(swapped.lines[2]!.valid).toBe(false);
  expect(swapped.lines[2]!.message).toBe("Missing prior facts or unsupported reason.");
  const wrongReason = gradeWritten(
    base + "\n△ABC ≅ △CDA by SSS\nS(ABC) = S(CDA) by Pythagoras",
    goal, pts, links, false,
  );
  expect(wrongReason.lines[3]!.valid).toBe(false);
  expect(wrongReason.complete).toBe(false);
});

test("uses the perpendicular bisector in both directions", () => {
  const pts: Named[] = [
    {name: "A", x: -3, y: 0},
    {name: "B", x: 3, y: 0},
    {name: "M", x: 0, y: 0},
    {name: "P", x: 0, y: 6},
  ];
  const links: FigureLink[] = [{shape: "mediatrix", anchors: ["A", "B"], outputs: {M: "M", P: "P"}, sides: 0}];
  const equidistant = gradeWritten(
    "M là trung điểm của AB vì cách dựng\nMP ⟂ AB vì cách dựng\nPA = PB vì đường trung trực",
    {kind: "equal", names: ["P", "A", "P", "B"]},
    pts, links, true,
  );
  expect(equidistant.complete).toBe(true);
  expect(equidistant.lines[2]!.from).toEqual([1, 2]);
  const work="M là trung điểm của AB vì cách dựng; MP ⟂ AB vì cách dựng; ";
  const bisector={kind:"perpBisector" as const,names:[..."PABM"]};
  for(const line of ["PM là đường trung trực của AB tại M vì đường trung trực",
    "MP is the perpendicular bisector of BA at M by the perpendicular bisector theorem"]){
    const steps=gradeWritten(work+line,bisector,pts,links,true);
    expect(steps.complete,line).toBe(true);
    expect(steps.lines[2]!.from).toEqual([1,2]);
    expect(gradeWritten(line,bisector,pts,links,true).complete).toBe(false);
  }
  expect(gradeWritten(work+"PM là đường trung trực của AB tại P vì đường trung trực",bisector,pts,links,true).complete).toBe(false);
  const perpendicular = gradeWritten(
    "PA = PB vì cách dựng\nM là trung điểm của AB vì cách dựng\nMP ⟂ AB vì đường trung trực",
    {kind: "perpendicular", names: ["M", "P", "A", "B"]},
    pts, links, true,
  );
  expect(perpendicular.complete).toBe(true);
  expect(perpendicular.lines[2]!.from).toEqual([1, 2]);
  const wrongReason = gradeWritten(
    "PA = PB vì cách dựng\nM là trung điểm của AB vì cách dựng\nMP ⟂ AB vì định lý Pythagore",
    {kind: "perpendicular", names: ["M", "P", "A", "B"]},
    pts, links, true,
  );
  expect(wrongReason.lines[2]!.valid).toBe(false);
});

test("recognises tangents and equal tangent segments from the same point", () => {
  const pts: Named[] = [
    {name: "O", x: 0, y: 0},
    {name: "R", x: 3, y: 0},
    {name: "P", x: 4, y: 3},
    {name: "T", x: 2.88, y: -0.84},
    {name: "U", x: 0, y: 3},
  ];
  const links: FigureLink[] = [{shape: "tangents", anchors: ["O", "R", "P"], outputs: {T: "T", U: "U"}, sides: 0}];
  const base = "T thuộc đường tròn (O; R) vì cách dựng\nOT ⟂ PT vì cách dựng";
  const tangent = gradeWritten(
    base + "\nPT là tiếp tuyến của đường tròn (O; R) tại T vì tiếp tuyến",
    {kind: "tangent", names: ["O", "R", "T", "P"]},
    pts, links, true,
  );
  expect(tangent.complete).toBe(true);
  expect(tangent.lines[2]!.from).toEqual([1, 2]);
  const equal = gradeWritten(
    base + [
      "\nPT là tiếp tuyến của đường tròn (O; R) tại T vì tiếp tuyến",
      "U thuộc đường tròn (O; R) vì cách dựng",
      "OU ⟂ PU vì cách dựng",
      "PU là tiếp tuyến của đường tròn (O; R) tại U vì tiếp tuyến",
      "PT = PU vì hai tiếp tuyến",
    ].join("\n"),
    {kind: "equal", names: ["P", "T", "P", "U"]},
    pts, links, true,
  );
  expect(equal.complete).toBe(true);
  expect(equal.lines[6]!.from).toEqual([3, 6]);
  const premises="T∈(O; R) vì cách dựng; OT ⟂ PT vì cách dựng; U∈(O; R) vì cách dựng; OU ⟂ PU vì cách dựng; ";
  const pair={kind:"twoTangents" as const,names:[..."ORPTU"]};
  for(const line of ["PT và PU là hai tiếp tuyến của (O; R) vì hai tiếp tuyến",
    "UP and PT are tangents to (O, R) by two tangents"]){
    const steps=gradeWritten(premises+line,pair,pts,links,true);
    expect(steps.complete,line).toBe(true);
    expect(steps.lines[4]!.from).toEqual([1,2,3,4]);
    expect(gradeWritten(base+"; "+line,pair,pts,links,true).complete).toBe(false);
    const result=gradeWritten(premises+line+"; PT = PU vì hai tiếp tuyến",
      {kind:"equal",names:[..."PTPU"]},pts,links,true);
    expect(result.lines[5]!.from).toEqual([5]);
  }
  const missing = gradeWritten(
    base + "\nPT là tiếp tuyến của đường tròn (O; R) tại T vì tiếp tuyến\nPT = PU vì hai tiếp tuyến",
    {kind: "equal", names: ["P", "T", "P", "U"]},
    pts, links, true,
  );
  expect(missing.lines[3]!.valid).toBe(false);
  const wrongReason = gradeWritten(
    base + [
      "\nPT là tiếp tuyến của đường tròn (O; R) tại T vì tiếp tuyến",
      "U thuộc đường tròn (O; R) vì cách dựng",
      "OU ⟂ PU vì cách dựng",
      "PU là tiếp tuyến của đường tròn (O; R) tại U vì tiếp tuyến",
      "PT = PU vì Pythagore",
    ].join("\n"),
    {kind: "equal", names: ["P", "T", "P", "U"]},
    pts, links, true,
  );
  expect(wrongReason.lines[6]!.valid).toBe(false);
});

test("automatic SSS uses established facts, never an unlinked drawing",()=>{
  const pts:Named[]=[{name:"A",x:-3,y:0},{name:"B",x:3,y:0},{name:"M",x:0,y:0},{name:"P",x:0,y:6}];
  const links:FigureLink[]=[{shape:"mediatrix",anchors:["A","B"],outputs:{M:"M",P:"P"},sides:0}];
  const db=boardDeductions(pts,links);
  const path=(names:string)=>[...names].map(n=>pts.find(p=>p.name===n)!);
  for(const kind of ["congruent","similar"] as const){
    const names="PAMPBM";
    const proof=examine(kind,path(names),links,db)?.synthetic;
    expect(proof?.some(s=>s.en.includes("SSS")),kind).toBe(true);
    expect(examine(kind,path(names),[])?.status).toBe("observed");
  }
  expect(explainSynthetic("congruent",[..."PAMBMP"],db)).toBeNull();
  expect(explainSynthetic("congruent",[..."PAAPBB"],db)).toBeNull();
  // The median proof already establishes equal areas here and takes priority.
  expect(examine("equalArea",path("PAMBMP"),links,db)?.synthetic?.at(-1)?.en).toContain("height");
  // No midpoint on this square. The area proof must find the correct pairing.
  const square:FigureLink[]=[{shape:"square",anchors:["A","B"],outputs:{C:"C",D:"D"},sides:0}];
  const board=[{name:"A",x:0,y:0},{name:"B",x:4,y:0},{name:"C",x:4,y:-4},{name:"D",x:0,y:-4}];
  const area=explainSynthetic("equalArea",[..."ABCACD"],boardDeductions(board,square));
  expect(area?.some(s=>s.en.includes("SSS"))).toBe(true);
  expect(area?.at(-1)?.en).toContain("equal areas");
});
