import {expect,test,vi} from "vitest";
import {render,fireEvent,screen} from "@testing-library/react";
import {buildSolid,initial} from "./customSolidMath.ts";
import {section} from "./planeSection.ts";
import {solveBars} from "./lockNetwork.ts";
import {TriangleProof} from "./TriangleProof.tsx";
import {ProofBoard as PlaneShop} from "./ProofBoard.tsx";
import {setLang} from "../lib/store.ts";
import {writePlaneDraft,readPlaneDraft,clearPlaneDraft} from "./planeDraft.ts";
const cylinder=buildSolid({...initial,kind:"cylinder",a:2,h:10})!;
const points=[{name:"A",x:0,y:0},{name:"B",x:96,y:0},{name:"C",x:96,y:72}];
const bars=[{a:"A",b:"B",radius:96},{a:"B",b:"C",radius:72},{a:"A",b:"C",radius:120}];
test.each([0,13,71,183])("circular cylinder independent of azimuth %d",azimuth=>{
  const cut=(tilt:number,position=.5)=>section(cylinder,{tilt,position,azimuth})!;
  expect(cut(0).perimeter).toBeCloseTo(4*Math.PI,10);
  expect(cut(45).area).toBeCloseTo(4*Math.PI*Math.SQRT2,8);
  expect(cut(45).fraction).toBeCloseTo(.5,9);
  expect(cut(90,.75).area).toBeCloseTo(20*Math.sqrt(3),8);
  expect(cut(90,.75).fraction).toBeCloseTo(2/3+Math.sqrt(3)/(4*Math.PI),9);
  expect(cut(90,0).ring).toHaveLength(2);
});
test("axial cone cut and apex",()=>{
  const cone=buildSolid({...initial,kind:"cone",a:3,h:4})!;
  const s=section(cone,{tilt:90,azimuth:15,position:.5})!;
  expect(s.area).toBeCloseTo(12,8);
  expect(s.perimeter).toBeCloseTo(16,8);
  expect(section(cone,{tilt:0,azimuth:0,position:1})!.ring).toHaveLength(1);
});
test("closed triangle keeps three distances",()=>{
  const q=solveBars(points,bars,"B",{x:92,y:25})!;
  for(const e of bars){
    const a=q.find(p=>p.name===e.a)!,b=q.find(p=>p.name===e.b)!;
    expect(Math.hypot(a.x-b.x,a.y-b.y)).toBeCloseTo(e.radius,6);
  }
  expect(solveBars(points,bars,"B",points[0]!)).toBeNull();
});
test("live median on a 3-4-5 triangle",()=>{
  render(<TriangleProof points={points} scale={24} vi={false}/>);
  fireEvent.click(screen.getByText("Median"));
  fireEvent.click(screen.getByText("Base CA"));
  expect(screen.getByText("BM ≈ 2.5")).toBeTruthy();
});
test("add another bar, rotate, save and undo",()=>{
  setLang("en");clearPlaneDraft();
  vi.spyOn(HTMLCanvasElement.prototype,"getContext").mockReturnValue(null);
  writePlaneDraft({points,scale:24,axes:true,snap:true,origin:{x:0,y:0},measurement:null,segs:[],circles:[],outlines:[["A","B","C"]],links:[]});
  render(<PlaneShop/>);
  const click=(s:string)=>fireEvent.click(screen.getByRole("button",{name:s}));
  click("Drag");click("Lock length");
  fireEvent.click(screen.getByText(/Lock more segments/));
  click("Lock length");click("Rotate B +15°");
  expect(readPlaneDraft()?.extra).toEqual([bars[1]]);
  click("Undo");expect(readPlaneDraft()?.extra).toHaveLength(1);
  click("Undo");expect(readPlaneDraft()?.extra).toHaveLength(0);
  clearPlaneDraft();
});
