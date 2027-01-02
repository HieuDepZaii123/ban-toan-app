import {fireEvent,render,screen,within} from "@testing-library/react";
import {expect,test,vi} from "vitest";
import {setLang} from "../lib/store.ts";
import {ProofBoard as PlaneShop} from "./ProofBoard.tsx";
import {buildSolid,initial,type Kind} from "./customSolidMath.ts";
import {section,bisectSection} from "./planeSection.ts";
import {clearPlaneDraft,readPlaneDraft,validSnapshot,writePlaneDraft} from "./planeDraft.ts";
import {VolumeProof,PolygonProof} from "./VisualProof.tsx";
import {CircleProof,MidpointProof} from "./MoreProofs.tsx";
import CustomSolid from "./CustomSolid.tsx";

const cube=buildSolid({...initial,kind:"box",a:2,b:2,h:2})!;
const center={tilt:90,azimuth:0,position:.5};
test("a vertical diagonal cut is a rectangle with the correct metric",()=>{
  const s=section(cube,{...center,azimuth:45})!;
  expect(s.ring).toHaveLength(4);
  expect(s.area).toBeCloseTo(4*Math.SQRT2);
  expect(s.perimeter).toBeCloseTo(4*(1+Math.SQRT2));
  expect(s.below).toBeCloseTo(4);
});
test("a plane through three cube corners removes exactly a sixth",()=>{
  const s=section(cube,{...center,through:[1,3,4]})!;
  expect(s.ring).toHaveLength(3);
  expect(s.area).toBeCloseTo(2*Math.sqrt(3));
  expect(s.fraction).toBeCloseTo(1/6);
  expect(section(cube,{...center,through:[0,0,1]})).toBeNull();
  expect(section(cube,{...center,through:[1,2,400]})).toBeNull();
});
test("distinguish touching a face, edge and point",()=>{
  expect(section(cube,{...center,position:0})!.ring).toHaveLength(4);
  expect(section(cube,{...center,position:0,azimuth:45})!.ring).toHaveLength(2);
  const point=section(cube,{position:1,tilt:45,azimuth:45})!;
  expect(point.ring).toHaveLength(1);
  expect(point.above).toBe(0);
});
const kinds:Kind[]=["cone","pyramid","box","prism","cylinder","frustum"];
test.each(kinds)("oblique section of %s is monotone and can halve volume",kind=>{
  const model=buildSolid({...initial,kind,n:5,dx:1.3,dy:2.7})!;
  let last=0;
  for(let i=0;i<=12;i++){
    const s=section(model,{tilt:66,azimuth:22,position:i/12})!;
    expect(s.fraction).toBeGreaterThanOrEqual(last-1e-10);
    expect(s.below+s.above).toBeCloseTo(model.volume);
    const polygonArea=s.edges.reduce((a,b)=>a+b.triangle,0);
    if(model.round)expect(Math.abs(polygonArea-s.area)).toBeLessThan(.001*Math.max(1,s.area));
    else expect(polygonArea).toBeCloseTo(s.area);
    for(const p of s.ring)expect(p.x*s.normal.x+p.y*s.normal.y+p.z*s.normal.z).toBeCloseTo(s.offset,8);
    last=s.fraction;
  }
  expect(last).toBe(1);
  expect(section(model,{tilt:66,azimuth:22,position:bisectSection(model,66,22)})!.fraction).toBeCloseTo(.5,8);
});
test("a horizontal cut of an offset pyramid matches similarity",()=>{
  const pyramid=buildSolid({...initial,dx:8,dy:-9})!;
  const s=section(pyramid,{...center,tilt:0})!;
  expect(s.area).toBeCloseTo(6);
  expect(s.above).toBeCloseTo(5);
});
const pts=[{name:"A",x:48,y:48},{name:"B",x:144,y:48},{name:"C",x:144,y:144},{name:"D",x:48,y:144}];
const click=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
test("locks survive tool switches, movement undo/redo and reopening a saved board",()=>{
  setLang("en");clearPlaneDraft();
  vi.spyOn(HTMLCanvasElement.prototype,"getContext").mockReturnValue(null);
  writePlaneDraft({points:pts,scale:24,axes:true,snap:true,origin:{x:0,y:0},measurement:null,segs:[],circles:[],outlines:[["A","B","C","D"]],links:[]});
  const board=render(<PlaneShop/>);
  click("Drag");click("Lock length");
  fireEvent.click(screen.getByText(/Angles and directions/));
  click("Separate segments");click("Apply direction");
  expect(readPlaneDraft()?.rule?.degrees).toBe(180);
  expect(readPlaneDraft()?.points[3]!.x).toBeCloseTo(48);
  click("Rotate B +15°");click("Undo");click("Redo");
  click("Select");click("Drag");
  expect(readPlaneDraft()?.lock?.radius).toBe(96);
  expect(readPlaneDraft()?.rule?.d).toBe("D");
  board.unmount();
  render(<PlaneShop/>);
  expect(screen.getByRole("button",{name:"Release direction"})).toBeTruthy();
  expect(screen.getByRole("button",{name:"Unlock"})).toBeTruthy();
  const snapshot=readPlaneDraft()!;
  expect(validSnapshot({...snapshot,lock:{a:"A",b:"D",radius:-1}})).toBe(false);
  expect(validSnapshot({...snapshot,rule:{...snapshot.rule,degrees:42}})).toBe(false);
  clearPlaneDraft();
});
test("read a concave polygon proof and move between calculation steps",async()=>{
  const p=[...pts.slice(0,3),{name:"E",x:96,y:96},pts[3]!];
  const view=render(<PolygonProof points={p} scale={24} vi={false}/>);
  fireEvent.click(view.container.querySelector("summary")!);
  await screen.findByText("Partition without overlap");
  click("Next →");click("Next →");click("Next →");
  expect(view.container.textContent).toContain("12 units²");
  click("Next →");
  expect(view.container.textContent).toContain("540°");
});
test("midpoints switch diagonals and circular bounds converge",()=>{
  const view=render(<><MidpointProof points={pts} vi={false}/><CircleProof r={1} vi={false}/></>);
  view.container.querySelectorAll("summary").forEach(s=>fireEvent.click(s));
  click("Along B–D");
  expect(view.container.textContent).toContain("BD/2");
  fireEvent.change(screen.getByRole("slider"),{target:{value:"128"}});
  expect(view.container.textContent).toContain("3.14159");
});
test("a volume proof supports layer refinement",()=>{
  const view=render(<VolumeProof model={cube} vi={false}/>);
  fireEvent.click(view.container.querySelector("summary")!);
  click("Next →");click("Next →");
  fireEvent.change(screen.getByRole("slider"),{target:{value:"48"}});
  expect(view.container.textContent).toContain("8 … 8");
});
test("a cube explains the factor of one third",()=>{
  setLang("en");
  const view=render(<CustomSolid/>);
  fireEvent.click(screen.getByText(/Why divide by three/));
  click("3 / 3");
  expect(view.container.textContent).toContain("3V = a³");
  click("Cone");
  expect(view.container.textContent).toContain("Cavalieri");
});
test("show an invalid vertex selection then recover",()=>{
  setLang("en");render(<CustomSolid/>);
  click("Box");click("Slice solid");click("Free section");click("Through three vertices");
  const first=screen.getByLabelText("Vertex 1");
  fireEvent.change(first,{target:{value:"2"}});
  expect(screen.getByRole("alert")).toBeTruthy();
  fireEvent.change(first,{target:{value:"0"}});
  expect(screen.queryByRole("alert")).toBeNull();
  const panel=first.closest("section")!;
  expect(within(panel).getByText("Perimeter")).toBeTruthy();
});
