import {afterEach, expect, test, vi} from "vitest";
import {fireEvent, render, screen} from "@testing-library/react";
import {setLang} from "../lib/store.ts";
import {BoardProof} from "./FreeFigure.tsx";
import {SolidConstruct} from "./SolidConstruct.tsx";
import {FigureProof} from "./FigureProof.tsx";
import {LeanFigureCheck} from "./LeanFigureCheck.tsx";
import {makeBoardRequest, prepareBoard} from "./boardRequest.ts";
import {checkBoardLean, isLeanKind, prepareLean} from "./leanCheck.ts";
import {relations} from "./symbolic.ts";
import type {Named, FigureLink} from "./linkedFigures.ts";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const points: Named[] = [
  {name: "A", x: 0, y: 0},
  {name: "B", x: 4, y: 0},
  {name: "M", x: 2, y: 0},
];
const links: FigureLink[] = [{shape: "mid", anchors: ["A", "B"], outputs: {M: "M"}, sides: 2}];
const board = {points, links, selected: ["A", "B", "M"]};

function mockLean(result: unknown, ok = true) {
  const fetch = vi.fn(async () => ({ok, json: async () => result}) as Response);
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

test("3D Ptolemy keeps heights, handles repeated points and resets stale results", async () => {
  setLang("en");
  const fetch = mockLean({scope:"snapshot",verified:false});
  render(<SolidConstruct/>);
  fireEvent.click(screen.getByRole("button",{name:"Analyze four points"}));
  const pick = (name:string) => fireEvent.click(screen.getByRole("button",{name:new RegExp("^"+name+" ")}));
  for (const label of "ABCD") pick(label);
  expect(screen.getByText("AC·BD < AB·CD + AD·BC")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Verify with Lean 4"}));
  expect(await screen.findByText(/inequality still holds/)).toBeTruthy();
  const [,init] = fetch.mock.calls[0] as unknown as [string,RequestInit];
  expect(JSON.parse(String(init.body)).path[3]).toEqual({name:"D",x:0,y:0,z:2});
  for (const label of "AABC") pick(label);
  expect(screen.queryByText(/inequality still holds/)).toBeNull();
  expect(screen.getByText("AB·AC = AA·BC + AC·AB")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Square example"}));
  expect(screen.getByText(/At the stored coordinates/).textContent).toContain(" = ");
});

test("preparing Lean sends no points, is throttled and does not replace verification", async () => {
  vi.stubEnv("PROD",true);
  const fetch = mockLean({scope:"snapshot",verified:true});
  await prepareLean();
  await prepareLean();
  expect(fetch).toHaveBeenCalledTimes(1);
  const [, init] = fetch.mock.calls[0] as unknown as [string,RequestInit];
  expect(init.body).toBeUndefined();
  expect(init.headers).toMatchObject({"X-Lean-Prepare":"1"});
  expect(await checkBoardLean(makeBoardRequest("midpoint",points,[]))).toEqual({scope:"snapshot",status:"verified"});
  expect(fetch).toHaveBeenCalledTimes(2);
});

test("offers Lean for all 34 board relations", () => {
  const kinds = Object.keys(relations);
  expect(kinds).toHaveLength(34);
  expect(kinds.filter(kind => !isLeanKind(kind))).toEqual([]);
});

test("Ptolemy keeps the construction and states the order condition", async () => {
  setLang("en");
  const fetch = mockLean({scope:"construction", verified:true});
  const corners = [...points.slice(0,2), {name:"C",x:4,y:-4}, {name:"D",x:0,y:-4}];
  const square: FigureLink = {shape:"square", anchors:["A","B"], outputs:{C:"C",D:"D"}, sides:4};
  render(<LeanFigureCheck kind="ptolemy" path={corners} links={[square]}/>);
  expect(screen.getByText(/inequality for any four points/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", {name:"Verify with Lean 4"}));
  expect(await screen.findByText(/while this convex order is preserved/)).toBeTruthy();
  const [, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
  expect(JSON.parse(String(init.body))).toEqual(makeBoardRequest("ptolemy",corners,[square]));
  const toggle = screen.getByRole("checkbox", {name:"Check current coordinates only"});
  fireEvent.click(toggle);
  expect(screen.queryByText(/while this convex order is preserved/)).toBeNull();
  const snapshot = mockLean({scope:"snapshot", verified:true});
  fireEvent.click(screen.getByRole("button", {name:"Verify with Lean 4"}));
  expect(await screen.findByText(/verified equality at the current coordinates/)).toBeTruthy();
  const [, next] = snapshot.mock.calls[0] as unknown as [string, RequestInit];
  expect(JSON.parse(String(next.body))).toEqual({kind:"ptolemy",path:corners,links:[]});
  fireEvent.click(toggle);
  expect(screen.queryByText(/verified equality at the current coordinates/)).toBeNull();
});

test("crossed Ptolemy order checks only exact equality and preserves the inequality", async () => {
  setLang("en");
  const fetch = mockLean({scope:"snapshot",verified:false});
  const crossed = [points[0]!,{name:"C",x:4,y:-4},points[1]!,{name:"D",x:0,y:-4}];
  render(<LeanFigureCheck kind="ptolemy" path={crossed}
    links={[{shape:"square",anchors:["A","B"],outputs:{C:"C",D:"D"},sides:4}]}/>);
  expect(screen.getByText("AB·CD ≤ AC·BD + AD·CB")).toBeTruthy();
  expect(screen.getByText("AB·CD < AC·BD + AD·CB")).toBeTruthy();
  fireEvent.click(screen.getByRole("button",{name:"Verify with Lean 4"}));
  expect(await screen.findByText(/inequality still holds/)).toBeTruthy();
  const [, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
  expect(JSON.parse(String(init.body))).toEqual({kind:"ptolemy",path:crossed,links:[]});
});

test("Ptolemy on a collinear board bypasses the convex-only classical proof", async () => {
  setLang("en");
  const path = [points[0]!,points[2]!,points[1]!,{name:"D",x:6,y:0}];
  render(<BoardProof board={{points:path,links:[],selected:path.map(p=>p.name)}}/>);
  fireEvent.click(screen.getByText("Reason from board constructions"));
  fireEvent.change(await screen.findByLabelText("Relation to check"), {target:{value:"ptolemy"}});
  expect(await screen.findByText("AB·MD = AM·BD + AD·MB")).toBeTruthy();
  expect(screen.getByRole("button",{name:"Verify with Lean 4"})).toBeTruthy();
});

test("verifies a midpoint from construction with the local Lean endpoint", async () => {
  setLang("en");
  const fetch = mockLean({scope: "construction", verified: true});
  render(<BoardProof board={board}/>);
  fireEvent.click(screen.getByText("Reason from board constructions"));
  fireEvent.change(await screen.findByLabelText("Relation to check"), {target: {value: "midpoint"}});
  fireEvent.click(screen.getByRole("button", {name: "Verify with Lean 4"}));
  expect(await screen.findByText("Lean 4 proved this from the construction hypotheses.")).toBeTruthy();
  expect(fetch).toHaveBeenCalledTimes(1);
  const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
  expect(url).toBe("/api/board-lean");
  expect(init.method).toBe("POST");
  const body = JSON.parse(String(init.body));
  expect(body.kind).toBe("midpoint");
  expect(body.path).toEqual(points);
  expect(body.links).toEqual([{shape: "mid", anchors: ["A", "B"], outputs: {M: "M"}}]);
});

test("the rectangle diagonal sends its missing anchor and distinguishes an earlier Lean proof", async () => {
  setLang("vi");
  const fetch = mockLean({scope: "construction", verified: true, via: "catalog"});
  const corners = [
    {name: "A", x: 78, y: 270}, {name: "B", x: 335, y: 270},
    {name: "C", x: 335, y: 115.8}, {name: "D", x: 78, y: 115.8},
    {name: "O", x: 206.5, y: 192.9},
  ];
  const rectangle = {shape: "rectangle" as const, anchors: ["A","B"], outputs: {C:"C",D:"D",O:"O"}};
  render(<BoardProof board={{
    points: [...corners, {name:"Z", x:21, y:44}, {name:"N", x:49.5, y:157}],
    links: [{...rectangle, sides:4}, {shape:"mid", anchors:["A","Z"], outputs:{M:"N"}, sides:2}],
    selected: ["A","C","O"],
  }}/>);
  fireEvent.click(screen.getByText("Suy luận từ phép dựng trên bảng"));
  fireEvent.change(await screen.findByLabelText("Quan hệ cần xét"), {target: {value: "midpoint"}});
  fireEvent.click(screen.getByRole("button", {name: "Kiểm chứng bằng Lean 4"}));
  const [, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
  const request = JSON.parse(String(init.body));
  expect(request.inputs).toEqual([corners[1]]);
  expect(request.links).toEqual([rectangle]);
  expect(prepareBoard(request).kind).toBe("midpoint");
  expect(await screen.findByText(/Lean 4 đã kiểm chứng trước đó/)).toBeTruthy();
});

test("never reuse a result for a changed drawing or label a snapshot as a catalog proof", async () => {
  setLang("en");
  mockLean({scope: "snapshot", verified: true});
  const {rerender} = render(<LeanFigureCheck kind="midpoint" path={points} links={[]}/>);
  fireEvent.click(screen.getByRole("button", {name:"Verify with Lean 4"}));
  expect(await screen.findByText(/exact numerical check/)).toBeTruthy();
  rerender(<LeanFigureCheck kind="midpoint" path={points.map(p=>({...p, y:2}))} links={[]}/>);
  expect(screen.queryByText(/exact numerical check/)).toBeNull();

  const snapshot = makeBoardRequest("midpoint", points, []);
  for (const scope of ["snapshot","construction"]) {
    mockLean({scope, verified:true, via:"catalog"});
    expect(await checkBoardLean(snapshot)).toEqual({status:"unavailable"});
  }
  mockLean({scope:"construction", verified:false, via:"catalog"});
  expect(await checkBoardLean(makeBoardRequest("midpoint", points, links))).toEqual({status:"unavailable"});
});

test("distinguishes invalid data, server load and missing verification", async () => {
  const request = makeBoardRequest("midpoint", points, links);
  for (const [code, status] of [[400,"invalid"], [429,"busy"], [503,"unavailable"]] as const) {
    vi.stubGlobal("fetch", vi.fn(async () => ({ok:false, status:code})));
    expect(await checkBoardLean(request)).toEqual({status});
  }
});

test("verifies polygon segments only at the current coordinates", async () => {
  setLang("en");
  mockLean({scope: "snapshot", verified: true});
  const pts = [
    {x: 0, y: 0},
    {x: 4, y: 0},
    {x: 4, y: 4},
    {x: 0, y: 4},
  ];
  render(<FigureProof base={{area: 16, round: false, vertices: pts}} vi={false}/>);
  fireEvent.click(screen.getByText("Proof and relation checks"));
  fireEvent.click(screen.getByRole("button", {name: "Verify with Lean 4"}));
  expect(
    await screen.findByText(
      "Lean 4 verified this at the current coordinates. This is an exact numerical check, not a general proof.",
    ),
  ).toBeTruthy();
});

test("reports rejection and an unavailable endpoint without claiming a proof", async () => {
  setLang("en");
  mockLean({scope: "snapshot", verified: false});
  const {unmount} = render(<BoardProof board={{...board, links: []}}/>);
  fireEvent.click(screen.getByText("Reason from board constructions"));
  fireEvent.change(await screen.findByLabelText("Relation to check"), {target: {value: "midpoint"}});
  fireEvent.click(screen.getByRole("button", {name: "Verify with Lean 4"}));
  expect(
    await screen.findByText("Lean 4 did not verify this conclusion at the current coordinates."),
  ).toBeTruthy();
  unmount();

  vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("offline"); }));
  render(<BoardProof board={board}/>);
  fireEvent.click(screen.getByText("Reason from board constructions"));
  fireEvent.change(await screen.findByLabelText("Relation to check"), {target: {value: "midpoint"}});
  fireEvent.click(screen.getByRole("button", {name: "Verify with Lean 4"}));
  expect(
    await screen.findByText(
      "No Lean 4 result is available for this figure. Try again later.",
    ),
  ).toBeTruthy();
});

test("grades a written proof inside the board panel", async () => {
  setLang("en");
  render(<BoardProof board={board}/>);
  fireEvent.click(screen.getByText("Reason from board constructions"));
  fireEvent.change(await screen.findByLabelText("Relation to check"), {target: {value: "midpoint"}});
  const input = screen.getByLabelText("Written proof") as HTMLTextAreaElement;
  fireEvent.change(input, {
    target: {value: "M is the midpoint of AB by construction\nAM = MB by midpoint"},
  });
  fireEvent.click(screen.getByRole("button", {name: "Grade proof"}));
  expect(screen.getByText("Complete: the valid steps reach the required conclusion.")).toBeTruthy();
  expect(screen.getAllByText("Valid step.")).toHaveLength(2);

  fireEvent.change(input, {
    target: {value: "M is the midpoint of AB by construction\nAB = AM by construction"},
  });
  fireEvent.click(screen.getByRole("button", {name: "Grade proof"}));
  expect(screen.getByText("Not complete: see the feedback for each line.")).toBeTruthy();
  expect(screen.getByText("Contradicts the current coordinates.")).toBeTruthy();
});
