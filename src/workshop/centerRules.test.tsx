import { beforeEach, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { PlaneShop } from "./PlaneShop.tsx";
import { clearPlaneDraft } from "./planeDraft.ts";

beforeEach(() => clearPlaneDraft());
import { boardDeductions, discoverProperties, examine } from "./analyzeFigure.ts";
import { canonicalKey } from "./deductive.ts";
import { derive, moveLinked, removeLinks, type FigureLink, type Named } from "./linkedFigures.ts";
import { lineCircle, ninePoints, type Pt } from "./plane.ts";
import { certify, type Relation } from "./symbolic.ts";
import { examples, prepareExample, type Example } from "./theoremExamples.ts";
import { measureGoal } from "./theoremGoals.ts";

const make = (demo: Example) => prepareExample(demo, {points: [], links: [], circles: [], segs: []})!;
const path = (list: Named[], names: string) => [...names].map(n => list.find(p => p.name === n)!);
const get = (k: Relation, points: Named[], links: FigureLink[], order: string) =>
  examine(k, path(points, order), links, boardDeductions(points, links));
const named = (names: string, pts: number[][]): Named[] =>
  pts.map(([x,y],i) => ({ name: names[i]!, x: x!, y: y! }));
const origin = {x: 0, y: 0};
const dist = (p: Pt, q: Pt) => Math.hypot(p.x-q.x,p.y-q.y);
const mid = (a: Pt,b: Pt) => ({x:(a.x+b.x)/2,y:(a.y+b.y)/2});

for (const demo of ["thales","perpBisector","midsegment"] as const) {
  test(demo + " does not transfer the proof to an unlinked point at identical coordinates", () => {
    const { board, order } = make(demo);
    const alternate = order.slice();
    const alias = {...path(board.points, order.at(-1)!)[0]!, name: "V"};
    alternate[alternate.length - 1] = alias.name;
    expect(canonicalKey(demo, alternate)).not.toBe(canonicalKey(demo,order));
    expect(get(demo,[...board.points,alias],board.links,alternate.join(""))).toMatchObject({
      status: "observed", synthetic: null, proof: {zero:false},
    });
  });
}
test("midsegment symmetry preserves both endpoint-to-midpoint assignments", () => {
  const key = (s: string) => canonicalKey("midsegment",[...s]);
  expect(key("ABCMN")).toEqual(key("ACBNM"));
  expect(key("ABCMN")).not.toEqual(key("ABCNM"));
  const {board} = make("midsegment");
  expect(get("midsegment",board.points,board.links,"ACBNM")?.status).toBe("proved");
  expect(get("midsegment",board.points,board.links,"ABCNM")?.status).toBe("different");
});

test("chords can be diameters or share an endpoint, but must be different chords", () => {
  const pts = named("OABCD", [[0,0],[4,0],[-4,0],[0,4],[0,-4]]);
  expect(get("equalChords",pts,[],"OABCD")?.status).toBe("observed");
  expect(get("equalChords",pts,[],"OACAD")?.status).toBe("observed");
  expect(get("equalChords",pts,[],"OABBA")).toBeNull();
  expect(get("equalChords",pts,[],"OABAC")?.status).toBe("different");
});

test("two unrelated radius lengths cannot prove a shared circle or equal chord distances", () => {
  // Equal sides of a rectangle, with extra circle incidences that lack a
  // common radius. Their accidental agreement is lost when O moves.
  const root = named("ABOXYUV", [[0,0],[10,0],[5,-3],[0,0],[10,0],[0,-6],[10,-6]]);
  const links: FigureLink[] = [
    { shape: "rectangle", anchors: ["A","B"], outputs: { C:"C", D:"D" }, sides: 0 },
    { shape: "lineCircle", anchors: [..."XYOA"], outputs: { P:"L", Q:"M" }, sides: 0 },
    { shape: "lineCircle", anchors: [..."UVOC"], outputs: { P:"N", Q:"S" }, sides: 0 },
  ];
  const pts = moveLinked(root,links,"A",root[0]!)!;
  expect(get("equalChords",pts,links,"OABCD")?.status).toBe("observed");
  expect(get("equalChords",pts,links,"OLMNS")?.status).toBe("observed");
  expect(get("equalChords",moveLinked(pts,links,"O",{x:6,y:-1})!,links,"OABCD")?.status).toBe("different");
});

test("equal tangent lengths alone do not prove either tangency or the polar", () => {
  const pts = named("ORPTUH", [[0,0],[0,5],[10,0],[3,4],[3,-4],[3,0]]);
  expect(get("twoTangents",pts,[],"ORPTU")?.status).toBe("different");
  expect(get("polar",pts,[],"ORPTUH")?.status).toBe("different");
  const {board:{points,links}} = make("polar");
  const polar = get("polar",points,links,"ORPUTH");
  expect(polar?.status).toBe("proved");
  const steps = polar!.synthetic!.map(s => s.en);
  const bisector = steps.findIndex(s => s.includes("perpendicularly bisects"));
  const intersection = steps.findIndex(s => s.includes("meets its perpendicular bisector"));
  expect(bisector).toBeGreaterThanOrEqual(0);
  expect(intersection).toBeGreaterThan(bisector);
  expect(get("polar",points,links,"ORPTTH")).toBeNull();
  expect(get("twoTangents",points,links,"ORPUT")?.status).toBe("proved");
  expect(get("inverse",points,links,"ORHP")?.status).toBe("proved");
  expect(get("polar",points,removeLinks(links,"H"),"ORPTUH")?.status).toBe("observed");
  expect(get("twoTangents",points,removeLinks(links,"H"),"ORPTU")?.status).toBe("proved");
  expect(get("tangent",points,links,"ORTP")?.status).toBe("proved");
  expect(get("tangent",points,links,"ORUP")?.status).toBe("proved");
  expect(get("equal",points,links,"PTPU")?.status).toBe("proved");
  expect(get("perpendicular",points,links,"OPTU")?.status).toBe("proved");
  expect(get("midpoint",points,links,"TUH")?.status).toBe("proved");
  for (const p of [[147,192],[117,78],[156,191]]) {
    expect(moveLinked(points,links,"P",{x:p[0]!,y:p[1]!})).toBeNull();
  }
});

test("inversion preserves the ray, handles a fixed point and rejects a zero radius", () => {
  const pts = named("ORPQ", [[0,0],[0,4],[8,0],[-2,0]]);
  expect(get("inverse",pts,[],"ORPQ")?.status).toBe("different");
  expect(get("inverse",pts,[],"ORRR")?.status).toBe("proved");
  expect(get("inverse",pts,[],"OROO")).toBeNull();
  expect(derive("invert",[origin,origin,{x:1,y:0}])).toBeNull();
  expect(derive("invert",[origin,{x:2,y:0},origin])).toBeNull();
  expect(derive("tangents",[origin,{x:1,y:0},{x:0,y:1}])).toBeNull();
  expect(derive("tangents",[origin,{x:1,y:0},{x:0,y:.5}])).toBeNull();
  const r = {x:0,y:4};
  expect(derive("invert",[origin,r,r])).toEqual({Q:r});
  expect(derive("invert",[origin,r,{x:2,y:0}])).toEqual({Q:{x:8,y:0}});
});

test("Euler excludes an equilateral triangle, nine-point circle still covers coincident feet", () => {
  for (const [vertices, regular] of [
    [[[0,0],[8,0],[4,4*Math.sqrt(3)]],true],
    [[[0,0],[3,0],[0,4]],false],
    [[[0,0],[3,0],[-5,4]],false],
  ] as const) {
    const pts: Named[] = vertices.map(([x,y],i)=>({x,y,name:"ABC"[i]!}));
    const links: FigureLink[] = [{shape:"centers",anchors:[..."ABC"],outputs:{O:"O",G:"G",H:"H",N:"N"},sides:0}];
    const board = moveLinked(pts,links,"A",origin)!;
    if (regular) expect(get("euler",board,links,"ABCOGH")).toBeNull();
    else expect(get("euler",board,links,"ABCOGH")?.status).toBe("proved");
    expect(get("ninePoint",board,links,"ABCOHN")?.status).toBe("proved");
    expect(get("leibniz",board,links,"ABCGG")?.status).toBe("proved");
    expect(get("leibniz",board,links,"ABCGC")?.status).toBe("proved");
  }
  expect(derive("centers",[{x:0,y:0},{x:3,y:0},{x:1,y:0}])).toBeNull();
  expect(derive("centers",[{x:0,y:0},{x:3,y:0},{x:1,y:1e-14}])).toBeNull();
});

test("center constraints reject aligned lookalikes and spurious Leibniz minima", () => {
  const {board:{points,links}} = make("euler");
  const [o,g,h] = path(points,"OGH");
  const fake = [...points, {...o!,name:"L",x:o!.x+2}, {...g!,name:"M",x:g!.x+2}, {...h!,name:"K",x:h!.x+2}];
  expect(get("euler",fake,links,"ABCLMK")?.status).toBe("different");
  expect(get("ninePoint",fake,links,"ABCOHG")?.status).toBe("different");
  expect(get("leibniz",fake,links,"ABCMG")?.status).toBe("different");
  expect(get("euler",points,links,"CBAOGH")?.status).toBe("proved");
  expect(get("euler",points,links,"ABCOHG")?.status).toBe("different");
});

test("Simson needs a common source, genuine projections and a certified cyclic quadruple", () => {
  const {board:{points,links},order} = make("simson");
  const target = order.join("");
  const result = get("collinear",points,links,target);
  expect(result?.status).toBe("proved");
  expect(result?.synthetic?.at(-1)?.vi).toContain("Simson");
  expect(get("collinear",points,links.slice(1),target)?.status).toBe("observed");
  expect(get("collinear",points,links.slice(0,-1),target)?.status).toBe("observed");
  const after = moveLinked(points,links,"X",{x:174,y:175})!;
  expect(get("collinear",after,links,target)?.status).toBe("proved");
  const fake = [...points,{...path(points,"D")[0]!,name:"S"}];
  const different = links.map((l,i) => i===2 ? {...l,anchors:[...l.anchors.slice(0,2),"S"]} : l);
  expect(get("collinear",fake,different,target)?.status).toBe("observed");
});

test("a secant far from the coordinate origin keeps both intersections in order", () => {
  const o = {x:0,y:0}, r = {x:4,y:0};
  expect(lineCircle({x:-1e10,y:0},{x:1e10,y:0},o,r)).toEqual([{x:-4,y:0},{x:4,y:0}]);
  expect(lineCircle({x:1e10,y:4},{x:-1e10,y:4},o,r)).toEqual([{x:0,y:4}]);
  expect(lineCircle({x:1e10,y:4.00001},{x:-1e10,y:4.00001},o,r)).toEqual([]);
  expect(lineCircle(o,r,o,o)).toEqual([]);
});

test("an equilateral input keeps its drawing when the Euler line is undefined", () => {
  const points = named("ABC", [[0,0], [12,0], [6,6*Math.sqrt(3)]]);
  const board = {points, links: [], segs: [], circles: []};
  const before = structuredClone(board);
  expect(prepareExample("euler", board, [..."ABC"])).toBeNull();
  const nine = prepareExample("ninePoint", board, [..."ABC"])!;
  expect(get("ninePoint", nine.board.points, nine.board.links, "ABCOHN")?.status).toBe("proved");
  expect(board).toEqual(before);
});

test("nine-point construction stays linked as the orthocenter passes through a vertex", () => {
  const points = named("ABC", [[0,0], [12,0], [-1,8]]);
  const {board} = prepareExample("ninePoint", {points, links: [], segs: [], circles: []}, [..."ABC"])!;
  const {links} = board;
  const right = moveLinked(board.points, links, "C", {x:0, y:8})!;
  const midpointLink = links.find(l => l.shape === "mid" && l.anchors.join("") === "AH")!;
  const name = midpointLink.outputs.M!;
  expect(right.find(p => p.name === name)).toMatchObject(origin);
  expect(get("ninePoint", right, links, "ABCOHN")?.status).toBe("proved");
  expect(get("perpendicular", right, links, "AHBC")).toBeNull();
  const acute = moveLinked(right, links, "C", {x:2, y:8})!;
  expect(get("midpoint", acute, links, "AH"+name)?.status).toBe("proved");
  expect(get("ninePoint", acute, links, "ABCOHN")?.status).toBe("proved");
});

test("the inverse tool accepts the radius point itself without creating a hidden duplicate", () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const {container} = render(<PlaneShop/>);
  const canvas = container.querySelector("canvas")!;
  const tap = (x:number, y:number) => fireEvent.pointerDown(canvas,{clientX:x,clientY:y});
  fireEvent.click(screen.getByRole("button", {name:"Invert point"}));
  tap(48,72); tap(96,72); tap(96,72);
  expect(screen.getByText(/is its own inverse/)).toBeVisible();
  expect(screen.queryByRole("button", {name:"Unlink all figures"})).toBeNull();
  tap(48,72); tap(96,72); tap(48,72);
  expect(screen.getByText(/nonzero radius/)).toBeVisible();
});

test("large coordinates do not overflow products in the new circle constructions", () => {
  const k = 1e165;
  const r = {x:3*k, y:0}, p = {x:5*k, y:0};
  const tangents = derive("tangents", [origin, r, p])!;
  expect(tangents.H!.x / k).toBeCloseTo(1.8, 12);
  expect(tangents.U!.y / k).toBeCloseTo(2.4, 12);
  const centers = derive("centers", [origin, r, {x:0, y:4*k}])!;
  expect(centers.O!.x / k).toBeCloseTo(1.5, 12);
  expect(centers.O!.y / k).toBeCloseTo(2, 12);
  expect(lineCircle(origin, p, origin, r).map(v=>v.x / k)).toEqual([-3,3]);
  expect(derive("invert", [origin, {x:1e300,y:0}, {x:1,y:0}])).toBeNull();
});

test("304 deterministic configurations independently check the vector and circle identities", () => {
  // These checks probe numerical stability. Proofs depend on the symbolic
  // residuals and the derivations, not the number of passing samples.
  for (let j=0; j<304; j++) {
    const theta = j * .327;
    const start = {x:j-57,y:j%23};
    const to = (r:number,t:number) => ({x:start.x + r*Math.cos(t), y:start.y + r*Math.sin(t)});
    const R = to(2+j%11,theta);
    const P = to(14+j%17,theta+.67);
    const q = derive("invert",[start,R,P])!.Q!;
    const {T,U,H} = derive("tangents",[start,R,P]) as Record<"T"|"U"|"H",Pt>;
    expect(dist(P,T)).toBeCloseTo(dist(P,U),8);
    expect(dist(q,H)).toBeCloseTo(0,8);
    expect(dist(H,mid(T,U))).toBeCloseTo(0,8);
    expect(dist(start,T)).toBeCloseTo(dist(start,R),8);
    expect(dist(start,U)).toBeCloseTo(dist(start,R),8);
    expect(dist(derive("invert",[start,R,q])!.Q!,P)).toBeCloseTo(0,8);
    const C = to(12+j%4,theta+.25+(j%15)/5);
    const {O,G,H:orth,N} = derive("centers",[start,R,C]) as Record<"O"|"G"|"H"|"N",Pt>;
    const radius = dist(O,start);
    expect(dist(O,R)).toBeCloseTo(radius,8);
    expect(dist(O,C)).toBeCloseTo(radius,8);
    expect((orth.x-start.x)*(R.x-C.x)+(orth.y-start.y)*(R.y-C.y)).toBeCloseTo(0,7);
    expect((orth.x-R.x)*(start.x-C.x)+(orth.y-R.y)*(start.y-C.y)).toBeCloseTo(0,7);
    expect(dist(orth,G)).toBeCloseTo(2*dist(O,G),8);
    for (const x of ninePoints(start,R,C,orth)) expect(dist(N,x)).toBeCloseTo(radius/2,8);
  }
});
test("inversion of generated points works with independent homogeneous denominators", () => {
  const src: FigureLink[] = [
    { shape:"mid",anchors:[..."AB"],outputs:{M:"M"},sides:0 },
    { shape:"mid",anchors:[..."MC"],outputs:{M:"N"},sides:0 },
    { shape:"tangents",anchors:[..."MNC"],outputs:{T:"T",U:"U",H:"H"},sides:0 },
    { shape:"invert",anchors:[..."MNH"],outputs:{Q:"Q"},sides:0 },
  ];
  expect(certify("polar",[..."MNCTUH"],src).zero).toBe(true);
  expect(certify("equal",[..."CQMQ"],src).zero).toBe(false);
  expect(certify("inverse",[..."MNHC"],src).zero).toBe(true);
  expect(certify("inverse",[..."MNQC"],src).zero).toBe(false);
});
test("automatic results never promote a mismatched free point and survive a real drag", () => {
  for (const k of ["polar","euler","midsegment","inverse","ninePoint","leibniz"] as const) {
    const {board:{points,links},order} = make(k);
    const diag = discoverProperties(points,links);
    expect(diag.proved.some(x=>x.kind===examples[k][2])).toBe(true);
    const p = points[0]!;
    const moved = moveLinked(points,links,p.name,{x:p.x+4.5,y:p.y-7.25})!;
    expect(measureGoal(k,path(moved,order.join("")))!.error).toBeLessThan(1e-9);
    expect(get(k,moved,links,order.join(""))?.status).toBe("proved");
    expect(get(k,moved,[],order.join(""))?.status).toBe("observed");
  }
});
test("cached algebraic evidence cannot survive an in-place dependency edit", () => {
  const {board:{links},order} = make("midsegment");
  const proof = certify("midsegment",order,links);
  expect(proof.zero).toBe(true);
  proof.zero = false;
  expect(certify("midsegment",order,links).zero).toBe(true);
  links[0]!.anchors = ["B","C"];
  expect(certify("midsegment",order,links).zero).toBe(false);
});
test("switches sample boards cleanly and renders all nine marks", async () => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  render(<PlaneShop/>);
  fireEvent.click(screen.getByText("Analyze a free figure"));
  fireEvent.change(await screen.findByLabelText("Try a theorem", {}, { timeout: 3000 }),{target:{value:"ninePoint"}});
  fireEvent.click(screen.getByText("Construct and prove theorem"));
  expect(document.querySelectorAll(".ninePointMark")).toHaveLength(9);
  fireEvent.click(screen.getByText("Back to examples"));
  fireEvent.change(screen.getByLabelText("Try a theorem"),{target:{value:"polar"}});
  fireEvent.click(screen.getByText("Construct and prove theorem"));
  expect(document.querySelectorAll(".ninePointMark")).toHaveLength(0);
  expect(screen.getByText("Proved from the construction")).toBeVisible();
  expect(screen.getByLabelText("Point 6")).toHaveValue("H");
});
