import {fireEvent,render,screen} from "@testing-library/react";
import {expect,test} from "vitest";
import {evaluateSteps,unpack,validSteps,limit,removeStep,toggleCode} from "./buildSteps.ts";
import {Composite} from "./Composite.tsx";
import {setLang} from "../lib/store.ts";

test("dependent points, distances and intersections follow moving inputs",()=>{
  const base=[{x:0,y:0},{x:4,y:0},{x:2,y:4},{x:2,y:-1},...Array(5).fill(undefined)];
  const rows=[[0,0,1],[1,9,2],[2,9,1],[3,2,0,1],[4,0,9],[5,0,1,2,3]];
  expect(unpack(rows.flat())).toEqual(rows);
  const shapes=evaluateSteps(base,rows);
  expect(shapes[1]?.lines?.[0]?.[0]).toEqual({x:2,y:0});
  expect(shapes[2]?.radius).toBe(2);
  expect(shapes[3]?.point).toEqual({x:2,y:0});
  expect(shapes[4]?.point).toEqual(base[1]);
  expect(shapes[5]?.point).toEqual({x:2,y:0});
  base[1]={x:8,y:0};
  expect(evaluateSteps(base,rows)[2]?.radius).toBe(4);
});

test("invalid steps cannot introduce cycles or nonfinite geometry",()=>{
  expect(validSteps([[0,9,0]])).toBe(false);
  expect(unpack([1,0,1,2,9,1])).toBeNull();
  expect(unpack([3,0,1])).toBeNull();
  expect(unpack(Array(limit+1).fill([0,0,1]).flat())).toBeNull();
  const pts=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1},...Array(5).fill(undefined)];
  expect(evaluateSteps(pts,[[5,0,1,2,3],[0,9,1],[2,0,0],[3,1,0,0]])).toEqual([null,null,null,null]);
});

test("a draft restores all steps after undo and reload",()=>{
  setLang("en");
  sessionStorage.clear();
  const ui=render(<Composite/>);
  fireEvent.click(screen.getByText("Median example"));
  expect(ui.container.querySelectorAll("[data-step]")).toHaveLength(3);
  fireEvent.click(screen.getByText("Undo"));
  ui.unmount();
  const restored=render(<Composite/>);
  expect(restored.container.querySelectorAll("[data-step]")).toHaveLength(2);
  expect(screen.getByText("P1",{selector:"svg text"})).toBeTruthy();
});

const anchors = [{x:100,y:100},{x:180,y:100},{x:180,y:180},{x:100,y:180}];

test("squares, triangles, quadrilaterals, parallelograms and circumcircles reuse vertices",()=>{
  const rows = [[9,0,1],[1,9,100],[7,0,1,2],[8,0,1,2,3],[10,0,1,2],[11,0,1,2]];
  expect(unpack(rows.flat())).toEqual(rows);
  const shapes = evaluateSteps(anchors,rows);
  expect(shapes[0]).toMatchObject({area:4,perimeter:8,point:{x:180,y:20},second:{x:100,y:20}});
  expect(shapes[1]?.lines).toEqual([[shapes[0]!.point,shapes[0]!.second]]);
  expect(shapes[2]?.area).toBe(2);
  expect(shapes[3]?.area).toBe(4);
  expect(shapes[4]?.point).toEqual(anchors[3]);
  expect(shapes[5]?.point).toEqual({x:140,y:140});
  expect(shapes[5]?.radius).toBeCloseTo(40*Math.sqrt(2));
  expect(evaluateSteps(anchors,[[8,0,2,1,3],[9,0,0],[7,1,1,2],[11,0,0,2]])).toEqual([null,null,null,null]);
});

test("a tangent has only P, leaving dependent Q steps undefined until the circles cross again",()=>{
  const rows = [[13,0,1,2,3],[1,9,100],[0,0,9],[6,350,400]];
  const at = (x:number) => evaluateSteps([{x:100,y:100},{x:150,y:100},{x,y:100},{x:x+50,y:100}],rows);
  const crossing = at(180);
  expect(crossing[0]).toEqual({point:{x:140,y:70},second:{x:140,y:130}});
  expect(crossing[1]?.lines).toHaveLength(1);
  const tangent = at(200);
  expect(tangent[0]?.point).toEqual({x:150,y:100});
  expect(tangent[0]?.second).toBeUndefined();
  expect(tangent[1]).toBeNull();
  expect(tangent[2]?.point).toEqual({x:125,y:100});
  expect(at(201)).toEqual([null,null,null,{point:{x:350,y:400}}]);
  expect(at(100)[0]).toBeNull();
  expect(at(180)).toEqual(crossing);
});

test("line and circle intersections distinguish secants, tangents and missing inputs",()=>{
  const rows = [[12,0,1,2,3]];
  const cut = (y:number) => evaluateSteps([{x:0,y},{x:1,y},{x:0,y:0},{x:5,y:0}],rows)[0];
  expect(cut(3)).toEqual({point:{x:-4,y:3},second:{x:4,y:3}});
  expect(cut(5)?.second).toBeUndefined();
  expect(cut(6)).toBeNull();
  expect(evaluateSteps([],rows)).toEqual([null]);
});

test("removal renumbers both P and Q references but never changes free point coordinates",()=>{
  const rows = [[1,1,2],[toggleCode(9),0,1],[6,101,220],[1,10,101],[0,11,0]];
  expect(removeStep(rows,1)).toBeNull();
  expect(removeStep(rows,2)).toBeNull();
  const shorter = removeStep(rows,0)!;
  expect(shorter).toEqual([[109,0,1],[6,101,220],[1,9,100],[0,10,0]]);
  expect(unpack(shorter.flat())).toEqual(shorter);
  expect(evaluateSteps(anchors,shorter)[2]?.lines).toHaveLength(1);
  for(const invalid of [[[6,24,457]],[[6,0,0]],[[106,24.1,25]],[[6,50,50],[1,100,9]],[[9,0,1],[1,101,0]]])
    expect(validSteps(invalid)).toBe(false);
});

test("free handles, dependent shapes, visibility, undo, redo and local copies stay linked",()=>{
  sessionStorage.clear();
  setLang("en");
  const ui = render(<Composite/>);
  const click = (name:string) => fireEvent.click(screen.getByRole("button",{name}));
  const chord = () => ui.container.querySelector('[data-step="8"] line')?.getAttribute("x1");
  click("Two circles and a common chord");
  expect(chord()).toBe("320");
  const handle = screen.getByRole("slider",{name:"Free point P1"});
  fireEvent.keyDown(handle,{key:"ArrowRight",shiftKey:true});
  expect(handle.getAttribute("aria-valuenow")).toBe("90");
  const moved = chord();
  expect(Number(moved)).toBeCloseTo(311.94444);
  click("Undo");
  expect(chord()).toBe("320");
  click("Redo");
  expect(chord()).toBe(moved);
  click("Hide step 5");
  expect(ui.container.querySelector('[data-step="5"]')).toBeNull();
  expect(chord()).toBe(moved);
  expect(screen.getByRole("button",{name:"Remove step 5"}).hasAttribute("disabled")).toBe(true);
  click("Save figure");
  click("Three squares");
  expect(ui.container.querySelectorAll("[data-step] polygon")).toHaveLength(3);
  click("Load figure");
  expect(chord()).toBe(moved);
  expect(screen.getByRole("button",{name:"Show step 5"})).toBeTruthy();
  localStorage.removeItem("bt.composite.v1");
});

test("a long shared construction survives reload with hidden layers and second outputs",()=>{
  sessionStorage.clear();
  setLang("en");
  const steps = [[9,0,1],...Array(limit-1).fill([113,100,100,100,100])];
  const values = [130,400,540,400,315,80,1,...Array(11).fill(0),...steps.flat()];
  expect(values.join(",").length).toBeGreaterThan(640);
  const old = location.href;
  try {
    history.replaceState(null,"","?cong-cu=phuc-hop&hinh="+values.join(","));
    const ui = render(<Composite/>);
    expect(ui.container.querySelectorAll(".stepPanel li")).toHaveLength(limit);
    expect(ui.container.querySelectorAll("[data-step]")).toHaveLength(1);
    expect(ui.container.querySelector(".stepAdd")?.hasAttribute("disabled")).toBe(true);
    expect(new URL(ui.container.querySelector<HTMLInputElement>(".figureAddress input")!.value).searchParams.get("hinh")).toBe(values.join(","));
  } finally { history.replaceState(null,"",old); sessionStorage.clear(); }
});

test("mirror, equilateral triangle and rectangle use the specified line and orientation",()=>{
  const rows = [[14,2,0,1],[15,0,1],[15,1,0],[16,0,1,2],[1,12,103]];
  expect(unpack(rows.flat())).toEqual(rows);
  const shapes = evaluateSteps(anchors, rows);
  expect(shapes[0]?.point).toEqual({x:180,y:20});
  expect(shapes[1]?.point?.y).toBeCloseTo(100-40*Math.sqrt(3));
  expect(shapes[2]?.point?.y).toBeCloseTo(100+40*Math.sqrt(3));
  expect(shapes[1]?.perimeter).toBeCloseTo(6);
  expect(shapes[3]).toMatchObject({point:anchors[2],second:anchors[3],area:4});
  expect(shapes[4]?.length).toBe(2);
  expect(evaluateSteps(anchors,[[14,0,0,1]])[0]?.point).toEqual(anchors[0]);
  expect(evaluateSteps(anchors,[[14,2,0,0],[15,0,0],[16,0,1,1]])).toEqual([null,null,null]);
});

test("angle measurement includes both endpoints and rejects zero-length rays",()=>{
  const pts = [{x:0,y:0},{x:2,y:0},{x:4,y:0},{x:2,y:2}];
  const angles = evaluateSteps(pts, [[18,0,1,2],[18,1,0,2],[18,3,1,0],[18,3,1,2],[18,0,0,1],[18,0,1,1]]);
  expect(angles.map(s=>s?.angle?.degrees)).toEqual([180,0,90,90,undefined,undefined]);
  expect(angles[2]?.angle?.path).not.toEqual(angles[3]?.angle?.path);
});

test("the tangents have equal length and meet both radii at right angles",()=>{
  const pts = [{x:0,y:0},{x:3,y:0},{x:5,y:0}];
  const rows = [[17,0,1,2],[18,0,9,2],[18,0,100,2],[1,2,9],[1,2,100]];
  expect(unpack(rows.flat())).toEqual(rows);
  const result = evaluateSteps(pts,rows);
  for (const i of [1,2]) expect(result[i]?.angle?.degrees).toBeCloseTo(90);
  for (const i of [3,4]) expect(result[i]?.length).toBeCloseTo(4/40);
  for (const x of [0,2,3]) expect(evaluateSteps([pts[0],pts[1],{x,y:0}],rows)).toEqual(Array(5).fill(null));
});

test("pick a mix of constructed and base points without changing the shared link until committed",()=>{
  setLang("en");
  sessionStorage.clear();
  const ui = render(<Composite/>);
  const click = (name:string) => fireEvent.click(screen.getByRole("button",{name}));
  click("Two tangents");
  const address = ui.container.querySelector<HTMLInputElement>(".figureAddress input")!;
  const original = address.value;
  fireEvent.change(screen.getByLabelText("Construction"),{target:{value:"18"}});
  click("Pick on canvas");
  click("Pick P1");
  fireEvent.keyDown(screen.getByRole("button",{name:"Pick C"}),{key:"Enter"});
  click("Pick Q1");
  expect(ui.container.querySelector("[data-preview] path")).toBeTruthy();
  expect(ui.container.querySelector(".stepPreview")?.textContent).toContain("54.97°");
  expect(address.value).toBe(original);
  fireEvent.click(ui.container.querySelector(".stepAdd")!);
  expect(ui.container.querySelector('[data-step="6"] path')).toBeTruthy();
  expect(address.value).not.toBe(original);
  click("Undo");
  expect(address.value).toBe(original);
});

test("editing keeps hidden slots, prevents forward references and protects existing dependents",()=>{
  setLang("en");
  sessionStorage.clear();
  const ui = render(<Composite/>);
  const click = (name:string) => fireEvent.click(screen.getByRole("button",{name}));
  click("Median example");
  click("Hide step 1");
  const radius = ()=>ui.container.querySelector('[data-step="3"] circle')?.getAttribute("r");
  const initialRadius = radius();
  click("Edit step 1");
  expect(ui.container.querySelector('.stepChoices option[value="9"]')).toBeNull();
  fireEvent.change(screen.getByLabelText("Construction"),{target:{value:"1"}});
  expect(screen.getByText(/A later step needs/)).toBeTruthy();
  expect(screen.getByRole("button",{name:"Apply"}).hasAttribute("disabled")).toBe(true);
  click("Cancel edit");
  click("Edit step 1");
  fireEvent.change(screen.getByLabelText("Point 2"),{target:{value:"1"}});
  expect(screen.getByText(/would invalidate step 3/)).toBeTruthy();
  expect(radius()).toBe(initialRadius);
  fireEvent.change(screen.getByLabelText("Point 2"),{target:{value:"0"}});
  click("Apply");
  expect(radius()).toBe("205");
  expect(ui.container.querySelector('[data-step="1"]')).toBeNull();
  click("Undo");
  expect(radius()).toBe(initialRadius);
  click("Redo");
  expect(radius()).toBe("205");
  sessionStorage.clear();
});

test("moving the point being edited changes only its preview until applied",()=>{
  setLang("en");
  sessionStorage.clear();
  const ui = render(<Composite/>);
  const click = (name:string) => fireEvent.click(screen.getByRole("button",{name}));
  click("Two circles and a common chord");
  const address = ui.container.querySelector<HTMLInputElement>(".figureAddress input")!;
  const original = address.value;
  click("Edit step 1");
  const handle = screen.getByRole("slider",{name:"Free point P1"});
  for (let i=0;i<2;i++) fireEvent.keyDown(handle,{key:"ArrowRight",shiftKey:true});
  expect(ui.container.querySelector("[data-preview] circle")?.getAttribute("cx")).toBe("100");
  expect(address.value).toBe(original);
  click("Cancel edit");
  expect(address.value).toBe(original);
  click("Edit step 1");
  fireEvent.keyDown(handle,{key:"ArrowRight"});
  click("Apply");
  expect(handle.getAttribute("aria-valuenow")).toBe("81");
  click("Undo");
  expect(address.value).toBe(original);
  sessionStorage.clear();
});
