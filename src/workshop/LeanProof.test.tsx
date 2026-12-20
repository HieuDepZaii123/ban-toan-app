import {afterEach, expect, test, vi} from "vitest";
import {fireEvent, render, screen} from "@testing-library/react";
import {setLang} from "../lib/store.ts";
import {BoardProof} from "./FreeFigure.tsx";
import {FigureProof} from "./FigureProof.tsx";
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
      "Lean 4 is unavailable. Verification runs only on the local development server.",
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
