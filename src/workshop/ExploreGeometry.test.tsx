import {expect,test,vi} from "vitest";
import {fireEvent,render,screen} from "@testing-library/react";
import {setLang} from "../lib/store.ts";
import {align} from "./direction.ts";
import {buildSolid,initial,type Kind} from "./customSolidMath.ts";
import {cutAt,halfHeight} from "./solidSlice.ts";
import {ProofBoard as PlaneShop} from "./ProofBoard.tsx";
import {clearPlaneDraft,PLANE_DRAFT_KEY} from "./planeDraft.ts";
import CustomSolid from "./CustomSolid.tsx";

const points=[{name:"A",x:0,y:0},{name:"B",x:10,y:0},{name:"C",x:1,y:5},{name:"D",x:4,y:9}];
const rule={a:"A",b:"B",c:"C",d:"D",degrees:90,length:null};
test.each([0,30,-45,60,90,120,180])("directed angle %s follows rotation",degrees=>{
  const out=align(points,[],{...rule,degrees},{name:"B",target:{x:0,y:5}})!;
  expect(out[3]!.x).toBeCloseTo(1+5*Math.sin(degrees*Math.PI/180));
  expect(out[3]!.y).toBeCloseTo(5+5*Math.cos(degrees*Math.PI/180));
  expect(points[3]!.x).toBe(4);
});
test("reject collapsed references or backward rays and project a drag",()=>{
  expect(align(points,[],rule,{name:"B",target:{x:0,y:0}})).toBeNull();
  expect(align(points,[],rule,{name:"D",target:{x:3,y:6}})).toBeNull();
  const next=align(points,[],rule,{name:"D",target:{x:15,y:-6}})!;
  expect(next[3]!.x).toBeCloseTo(1);
  expect(next[3]!.y).toBeCloseTo(-6);
});
test("fixed angle and length update linked midpoint in one step",()=>{
  const out=align([...points,{name:"M",x:0,y:0}],[{shape:"mid",anchors:["B","D"],outputs:{M:"M"},sides:0}],
    {...rule,c:"A",length:7},{name:"A",target:{x:1,y:0}})!;
  expect(out[4]!.x).toBeCloseTo(5.5);
  expect(out[4]!.y).toBeCloseTo(-3.5);
});
const kinds:Kind[]=["cone","pyramid","box","cylinder","prism","frustum"];
test.each(kinds)("section endpoints, conservation and halving for %s",kind=>{
  const model=buildSolid({...initial,kind,dx:5,dy:2})!;
  for(const t of [0,.1,.5,.9,1]){
    const slice=cutAt(model,t);
    expect(slice.below+slice.above).toBeCloseTo(model.volume,9);
    expect(slice.ring.every(p=>p.z===t*model.h)).toBe(true);
  }
  expect(cutAt(model,0).below).toBe(0);
  expect(cutAt(model,1).above).toBe(0);
  expect(cutAt(model,halfHeight(model)).below).toBeCloseTo(model.volume/2,9);
  if(model.pointed)expect(halfHeight(model)).toBeCloseTo(1-Math.cbrt(.5));
  expect(()=>cutAt(model,-.1)).toThrow();
});
test("flared frustum uses circular area, not mesh area",()=>{
  const model=buildSolid({...initial,kind:"frustum",a:2,b:6,h:8})!;
  expect(cutAt(model,.5).area).toBeCloseTo(16*Math.PI);
  expect(cutAt(model,.5).perimeter).toBeCloseTo(8*Math.PI);
  expect(cutAt(model,.5).below).toBeCloseTo(112*Math.PI/3);
});
test("oblique pyramid with a hand drawn base",()=>{
  const model=buildSolid({...initial,outline:[{x:0,y:0},{x:3,y:0},{x:0,y:4}],dx:6})!;
  const half=cutAt(model,.5);
  expect(half.area).toBeCloseTo(1.5);
  expect(half.perimeter).toBeCloseTo(6);
  expect(half.above).toBeCloseTo(1.25);
  expect(half.ring[0]!.x).toBeCloseTo(2.5);
});
const click=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
test("orbit tracks midpoint and combines distance with a right angle",()=>{
  vi.spyOn(HTMLCanvasElement.prototype,"getContext").mockReturnValue(null);
  clearPlaneDraft();setLang("en");render(<PlaneShop/>);
  click("Try midpoint orbit");click("Rotate B +15°");
  expect(screen.getByText("2/600 samples")).toBeTruthy();
  click("Clear trail");
  expect(screen.getByText("1/600 samples")).toBeTruthy();
  fireEvent.click(screen.getByText(/Angles and directions/));
  click("Perpendicular · 90°");
  fireEvent.click(screen.getByLabelText("Fix length AC"));
  click("Apply direction");click("Rotate B -15°");
  const read=JSON.parse(localStorage.getItem(PLANE_DRAFT_KEY)!).points;
  expect(read[1].y).toBeCloseTo(48);
  expect(read[2].x).toBeCloseTo(-48);
  expect(read[3].x).toBeCloseTo(48);
  click("Release direction");click("Unlock");
  clearPlaneDraft();
});
test("hide the solution until a guess, reset and play another round",()=>{
  setLang("en");render(<CustomSolid/>);
  click("Slice solid");click("Predict and test");
  expect(screen.queryByText("Section area")).toBeNull();
  click("88%");
  expect(screen.getByRole("status").textContent).toContain("Correct!");
  click("Next round");
  expect(screen.queryByText("Section area")).toBeNull();
  click("Reset solid");
  expect(document.querySelector(".geoSlice")).toBeNull();
});
