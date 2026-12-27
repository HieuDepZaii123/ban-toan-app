import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { PlaneShop } from "./PlaneShop.tsx";
import { clearPlaneDraft, planeBoardSvg, readPlaneDraft, validDraft } from "./planeDraft.ts";
import { inks, regionsOf } from "./freePath.ts";

beforeEach(() => {
  clearPlaneDraft();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
});

const draft = () => readPlaneDraft()!;
const click = (name:string) => fireEvent.click(screen.getByRole("button",{name}));
function board() {
  const {container,unmount} = render(<PlaneShop/>);
  const canvas = container.querySelector("canvas")!;
  const tap = (clientX:number,clientY:number) => fireEvent.pointerDown(canvas,{clientX,clientY});
  const move = (clientX:number,clientY:number) => fireEvent.pointerMove(canvas,{clientX,clientY});
  const up = (clientX:number,clientY:number) => fireEvent.pointerUp(canvas,{clientX,clientY});
  return {canvas,tap,move,up,unmount,container};
}
const svg = () => planeBoardSvg(draft(),{
  view:{x:10,y:20,zoom:0.5},width:320,height:420,scale:24,
  gridInterval:1,origin:{x:0,y:0},axes:false,
});

test("closes a concave outline on the first vertex, recomputes on drag and undoes a deleted side",()=>{
  const {tap,move,up,container} = board();
  click("Custom shape");
  tap(48,48); tap(192,48); tap(192,192); tap(120,120); tap(48,192);
  expect(draft().points).toHaveLength(0);
  tap(49,50);
  expect(draft().segs).toHaveLength(5);
  const panel = () => container.querySelector(".pathMetrics");
  expect(panel()).toHaveTextContent("Concave");
  expect(panel()).toHaveTextContent("Area ≈ 27.00");
  expect(svg()).toContain('<polygon points="34,44 106,44 106,116 70,80 34,116"');
  click("Drag"); tap(120,120); move(120,144); up(120,144);
  expect(panel()).toHaveTextContent("Area ≈ 30.00");
  click("Select"); tap(120,48); click("Delete selection");
  expect(panel()).toBeNull();
  expect(draft().segs).toHaveLength(4);
  click("Undo");
  expect(panel()).toHaveTextContent("Area ≈ 30.00");
  click("Redo");
  expect(panel()).toBeNull();
});

test("rejects crossing edges without losing the preview, supports open paths and cancels cleanly",()=>{
  const {tap,canvas,container} = board();
  click("Custom shape");
  tap(48,48); tap(144,144); tap(144,48); tap(48,144);
  click("Close polygon");
  expect(screen.getByText(/Edges cross/)).toBeTruthy();
  expect(draft().points).toHaveLength(0);
  click("Back one vertex");
  click("Finish open path");
  expect(draft().segs).toHaveLength(2);
  expect(draft().outlines).toHaveLength(0);
  tap(96,168); tap(192,168);
  fireEvent.keyDown(canvas,{key:"Escape"});
  expect(container.querySelector(".freePathLayer")).toBeNull();
  expect(draft().points).toHaveLength(3);
  click("Undo");
  expect(draft().points).toHaveLength(0);
});

test("reuses a shared edge, restores both regions and removes them together with the shared side",()=>{
  const {tap,canvas,unmount} = board();
  click("Custom shape");
  tap(48,48); tap(144,48); tap(144,144);
  fireEvent.keyDown(canvas,{key:"Enter"});
  tap(144,144); tap(48,48); tap(48,144); click("Close polygon");
  expect(draft().points).toHaveLength(4);
  expect(draft().segs).toHaveLength(5);
  expect(draft().outlines).toHaveLength(2);
  expect(regionsOf(draft().points,draft().outlines,24).map(r=>r.metrics.area)).toEqual([8,8]);
  unmount();
  const restored=board();
  expect(restored.container.querySelectorAll(".pathMetrics p")).toHaveLength(2);
  click("Select"); restored.tap(96,96); click("Delete selection");
  expect(draft().outlines).toHaveLength(0);
  expect(draft().segs).toHaveLength(4);
});

test("saves an unsnapped pen stroke as one action, exports, restores and deletes it",()=>{
  const {tap,move,up,canvas,unmount} = board();
  click("Freehand pen"); click("Rose");
  tap(35,41); move(75,93); fireEvent.pointerCancel(canvas);
  expect(draft().strokes).toHaveLength(0);
  tap(34,42); move(76,94); up(116,112);
  expect(draft().points).toHaveLength(0);
  expect(draft().strokes).toEqual([{ink:inks[2],path:[{x:34,y:42},{x:76,y:94},{x:116,y:112}]}]);
  expect(svg()).toContain('<polyline points="27,41 48,67 68,76" stroke="'+inks[2]+'"');
  expect(screen.getByRole("button",{name:"Export PNG"})).toBeEnabled();
  click("Undo"); expect(draft().strokes).toHaveLength(0);
  click("Redo"); expect(draft().strokes).toHaveLength(1);
  unmount();
  const next=board();
  click("Select"); next.tap(55,68); click("Delete selection");
  expect(draft().strokes).toHaveLength(0);
  click("Undo"); click("Clear board");
  expect(draft().strokes).toHaveLength(0);
  expect(validDraft({...draft(),strokes:undefined})).toBe(true);
  expect(validDraft({...draft(),strokes:[{ink:inks[0],path:[{x:0,y:0},{x:NaN,y:0}]}]})).toBe(false);
});
