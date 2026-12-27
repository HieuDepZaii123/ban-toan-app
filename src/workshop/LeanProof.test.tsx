import {afterEach, expect, test, vi} from "vitest";
import {fireEvent, render, screen} from "@testing-library/react";
import {setLang} from "../lib/store.ts";
import {BoardProof} from "./FreeFigure.tsx";
import {FigureProof} from "./FigureProof.tsx";
import {LeanFigureCheck} from "./LeanFigureCheck.tsx";
import {makeBoardRequest, prepareBoard} from "./boardRequest.ts";
import {checkBoardLean} from "./leanCheck.ts";
import {prepareExample} from "./theoremExamples.ts";
import type {Named, FigureLink} from "./linkedFigures.ts";

afterEach(() => {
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

test("falls back to the Lean-verified catalogue when a static deploy has no worker", async () => {
  setLang("en");
  const fetch = vi.fn(async () => ({ok: false, status: 404}) as Response);
  vi.stubGlobal("fetch", fetch);
  expect(await checkBoardLean(makeBoardRequest("midpoint", points, links))).toEqual({status: "catalog"});
  expect(await checkBoardLean(makeBoardRequest("cyclic", [
    {name: "A", x: 0, y: 0}, {name: "B", x: 4, y: 0},
    {name: "C", x: 4, y: 3}, {name: "D", x: 0, y: 3},
  ], [], []))).toEqual({status: "unavailable"});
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

test("a linked goal includes its free inputs but omits unrelated board data", async () => {
  setLang("en");
  const fetch = mockLean({scope: "construction", verified: true});
  const {board: figure, order} = prepareExample("varignon", {points: [], links: [], segs: [], circles: []})!;
  const extra = {name: "Z", x: 6, y: 7};
  render(<BoardProof board={{points: [...figure.points, extra], links: figure.links, selected: order}}/>);
  fireEvent.click(screen.getByText("Reason from board constructions"));
  fireEvent.change(await screen.findByLabelText("Relation to check"), {target: {value: "parallelogram"}});
  fireEvent.click(screen.getByRole("button", {name: "Verify with Lean 4"}));
  expect(await screen.findByText("Lean 4 proved this from the construction hypotheses.")).toBeTruthy();
  const [, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
  const request = JSON.parse(String(init.body));
  expect(request.inputs).toEqual(figure.points.slice(0,4));
  expect(prepareBoard(request).kind).toBe("parallelogram");
});

test("moving a point clears the old verification and a busy server is not a rejection", async () => {
  setLang("en");
  mockLean({scope: "snapshot", verified: true});
  const {rerender} = render(<LeanFigureCheck kind="midpoint" path={points} links={[]}/>);
  fireEvent.click(screen.getByRole("button", {name: "Verify with Lean 4"}));
  expect(await screen.findByText(/exact numerical check/)).toBeTruthy();
  rerender(<LeanFigureCheck kind="midpoint" path={points.map(p => ({...p, y: 2}))} links={[]}/>);
  expect(screen.queryByText(/exact numerical check/)).toBeNull();
  vi.stubGlobal("fetch", vi.fn(async () => ({ok: false, status: 429})));
  fireEvent.click(screen.getByRole("button", {name: "Verify with Lean 4"}));
  expect(await screen.findByText(/Lean 4 is busy/)).toBeTruthy();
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

test("rejects catalog responses with the wrong scope or result", async () => {
  const snapshot = makeBoardRequest("midpoint", points, []);
  for (const scope of ["snapshot","construction"]) {
    mockLean({scope, verified:true, via:"catalog"});
    expect(await checkBoardLean(snapshot)).toEqual({status:"unavailable"});
  }
  mockLean({scope:"construction", verified:false, via:"catalog"});
  expect(await checkBoardLean(makeBoardRequest("midpoint", points, links))).toEqual({status:"unavailable"});
});

test("only accepts a known certificate, and preserves the numeric fallback on linked boards", async () => {
  const request = makeBoardRequest("midpoint", points, links);
  mockLean({scope:"construction", verified:true, via:"other"});
  expect(await checkBoardLean(request)).toEqual({status:"unavailable"});
  mockLean({scope:"construction", verified:true, via:"catalog"});
  expect(await checkBoardLean(request)).toEqual({status:"catalog"});
  const wrong = makeBoardRequest("equal", [points[0]!,points[1]!,points[0]!,points[2]!], links);
  expect(await checkBoardLean(wrong)).toEqual({status:"unavailable"});
  mockLean({scope:"snapshot", verified:true});
  expect(await checkBoardLean(request)).toEqual({status:"verified",scope:"snapshot"});
  mockLean({scope:"construction", verified:true});
  expect(await checkBoardLean({...request, links:[]})).toEqual({status:"unavailable"});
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
      "Lean 4 is unavailable. Try again later.",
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
