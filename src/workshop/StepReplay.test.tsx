import { act,fireEvent,render,screen } from "@testing-library/react";
import { afterEach,beforeEach,expect,test,vi } from "vitest";
import { Composite } from "./Composite.tsx";
import { setLang } from "../lib/store.ts";
import { draftKey } from "./figureDraft.ts";
import { evaluateSteps, firstId, limit, toggleCode } from "./buildSteps.ts";
import { midpointParent } from "./useStepReplay.ts";

const click = (name:string)=>fireEvent.click(screen.getByRole("button",{name}));
const seek = (value:number)=>fireEvent.change(screen.getByLabelText("Construction progress"),{target:{value}});
const rendered = ()=>document.querySelectorAll("[data-step]").length;
const address = ()=>document.querySelector<HTMLInputElement>(".figureAddress input")!.value;
const tick = (ms:number)=>act(()=>{ vi.advanceTimersByTime(ms); });
beforeEach(()=>{setLang("en");sessionStorage.clear()});
afterEach(()=>{vi.useRealTimers();sessionStorage.clear();localStorage.removeItem("bt.composite.v1")});

test("review walks through a complete construction without truncating draft, save or undo",()=>{
  render(<Composite/>);
  expect(screen.queryByText("Review steps")).toBeNull();
  click("Midpoint quadrilateral");
  const url = address(), original = sessionStorage.getItem(draftKey("phuc-hop"));
  click("Review steps");
  expect(rendered()).toBe(1);
  expect(document.querySelector(".stepPanel")).toBeNull();
  click("Previous step");
  expect(rendered()).toBe(0);
  expect(document.querySelector(".stepTools ~ svg")?.textContent).not.toContain("P1");
  expect(screen.getByRole("button",{name:"Previous step"}).hasAttribute("disabled")).toBe(true);
  click("Next step");
  fireEvent.keyDown(screen.getByRole("slider",{name:"Vertex A"}),{key:"ArrowRight"});
  click("Save figure");
  expect(JSON.parse(localStorage.getItem("bt.composite.v1")!).steps).toHaveLength(7);
  expect(sessionStorage.getItem(draftKey("phuc-hop"))).toBe(original);
  expect(address()).toBe(url);
  fireEvent.keyDown(screen.getByLabelText("Construction progress"),{key:"Escape"});
  expect(rendered()).toBe(7);
  click("Undo");
  expect(rendered()).toBe(6);
  click("Redo");
  expect(address()).toBe(url);
});

test("playback respects speed, pause, manual navigation, replay and changing examples",()=>{
  vi.useFakeTimers();
  render(<Composite/>);
  click("Three squares");
  click("Review steps");
  fireEvent.change(screen.getByLabelText("Playback speed"),{target:{value:"2"}});
  click("Play");
  tick(1499);
  expect(rendered()).toBe(1);
  tick(1);
  expect(rendered()).toBe(2);
  click("Pause");
  tick(5000);
  expect(rendered()).toBe(2);
  click("Play");
  tick(1500);
  expect(rendered()).toBe(3);
  click("Replay");
  expect(rendered()).toBe(0);
  tick(1500);
  seek(2);
  tick(3000);
  expect(rendered()).toBe(2);
  click("Play");
  click("Median example");
  tick(3000);
  expect(screen.queryByLabelText("Construction progress")).toBeNull();
  expect(rendered()).toBe(3);
});

test("the midpoint example links its sources and only overlays guides while reviewing",()=>{
  render(<Composite/>);
  click("Midpoint quadrilateral");
  const url = address();
  click("Review steps");
  seek(7);
  expect(screen.getByText("Varignon parallelogram")).toBeTruthy();
  expect(document.querySelectorAll("[data-diagonals] line")).toHaveLength(2);
  fireEvent.click(screen.getByLabelText("Show both diagonals"));
  expect(document.querySelector("[data-diagonals]")).toBeNull();
  click("P4 · Step 4");
  expect(rendered()).toBe(4);
  expect(document.querySelector(".replayNote")?.textContent).toContain("midpoint of segment BC");
  click("Back to drawing");
  expect(address()).toBe(url);
  expect(document.querySelector("[data-diagonals]")).toBeNull();
});

test("a hidden source is not drawn and both tangent contacts link to the same source",()=>{
  render(<Composite/>);
  click("Two tangents");
  click("Hide step 1");
  click("Review steps");
  expect(rendered()).toBe(0);
  expect(screen.getByText("This step is hidden.")).toBeTruthy();
  seek(5);
  expect(rendered()).toBe(4);
  expect(document.querySelector(".replayNote")?.textContent).toContain("90.00°");
  click("Q1 · Step 1");
  expect(rendered()).toBe(0);
  click("Back to drawing");
  expect(screen.getByRole("button",{name:"Show step 1"})).toBeTruthy();
});

test("Varignon recognition follows the source sides, including reversed order, not appearance",()=>{
  const anchors = [{x:0,y:0},{x:80,y:0},{x:80,y:80},{x:0,y:80}];
  const rows = [[8,0,1,2,3],[0,0,1],[0,2,1],[0,2,3],[0,0,3],[8,11,10,13,12]];
  const shapes = evaluateSteps(anchors,rows);
  expect(midpointParent(rows,shapes,5)).toBe(0);
  expect(shapes[5]?.area).toBe(shapes[0]!.area!/2);
  rows[1] = [6,40,0]; // Same position, but no midpoint construction.
  expect(midpointParent(rows,evaluateSteps(anchors,rows),5)).toBe(-1);
  rows[1] = [0,0,1];
  rows[0]![0] = toggleCode(8);
  expect(midpointParent(rows,shapes,5)).toBe(-1);
});

test("undefined rows at the step limit stay inspectable and can link back to an input",()=>{
  const rows = [[6,94,75],...Array(limit-1).fill([1,firstId(0),firstId(0)])];
  const values = [130,400,540,400,315,80,1,...Array(11).fill(0),...rows.flat()];
  sessionStorage.setItem(draftKey("phuc-hop"),values.join(","));
  render(<Composite/>);
  click("Review steps");
  seek(limit);
  expect(rendered()).toBe(1);
  expect(screen.getByText(/Undefined. Check/)).toBeTruthy();
  click("P1 · Step 1");
  expect(document.querySelector(".replayNote")?.textContent).toContain("(94, 75)");
});

test("an SVG export contains only the selected stage, without playback rings",()=>{
  let data = "";
  const anchor = vi.spyOn(HTMLAnchorElement.prototype,"click").mockImplementation(function(this:HTMLAnchorElement){
    data = this.href;
  });
  try {
    render(<Composite/>);
    click("Two tangents");
    click("Review steps");
    const original = address();
    click("Download step · SVG");
    expect(anchor).toHaveBeenCalledOnce();
    const svg = decodeURIComponent(data.slice(data.indexOf(",")+1));
    expect(svg).toContain('data-step="1"');
    expect(svg).not.toContain('data-step="2"');
    expect(svg).not.toContain('data-editor');
    expect(address()).toBe(original);
  } finally { anchor.mockRestore(); }
});
