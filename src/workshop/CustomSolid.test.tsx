import { expect,test } from "vitest";
import { fireEvent,render,screen } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { buildSolid,initial,type Settings } from "./customSolidMath.ts";
import { clearPlaneDraft,writePlaneDraft } from "./planeDraft.ts";
import CustomSolid from "./CustomSolid.tsx";

function build(params:Partial<Settings>){
  const model=buildSolid({...initial,...params});
  if(!model) throw Error("invalid model");
  return model;
}
test("inclining prism and pyramid preserves volume but changes area",()=>{
  const box=build({kind:"box"});
  expect(box.volume).toBe(120);
  expect(box.surface).toBe(148);
  const tilted=build({kind:"box",dx:3});
  expect(tilted.volume).toBe(120);
  expect(tilted.lateral).toBeCloseTo(60+8*Math.sqrt(34));
  expect(build({dx:4,dy:2}).volume).toBe(40);
  expect(build({dx:4,dy:2}).surface).toBeGreaterThan(build({}).surface);
  expect(build({kind:"prism",n:6,a:2}).area).toBeCloseTo(6*Math.sqrt(3));
});
test("round solid metrics use exact formulas independently of rendered mesh",()=>{
  const cone=build({kind:"cone",a:3,h:4});
  expect(cone.slant).toBe(5);
  expect(cone.volume).toBeCloseTo(12*Math.PI);
  expect(cone.surface).toBeCloseTo(24*Math.PI);
  expect(build({kind:"cylinder",a:3,h:4}).volume).toBeCloseTo(36*Math.PI);
  expect(build({kind:"frustum",a:3,b:2,h:6}).volume).toBeCloseTo(38*Math.PI);
});
test("reject invalid settings and nonconvex imports",()=>{
  for(const patch of [{h:0},{n:4.5},{a:-1},{dx:Infinity},{b:NaN}])
    expect(buildSolid({...initial,...patch})).toBeNull();
  expect(buildSolid({...initial,outline:[{x:0,y:0},{x:4,y:0},{x:1,y:1},{x:0,y:4}]})).toBeNull();
});
test("load 2D base, switch solids, change radius and recover invalid input",()=>{
  setLang("en");
  clearPlaneDraft();
  render(<CustomSolid/>);
  fireEvent.click(screen.getByRole("button",{name:"Load base from 2D board"}));
  expect(screen.getByRole("status")).toBeTruthy();
  writePlaneDraft({scale:24,origin:{x:0,y:0},axes:false,snap:true,measurement:null,links:[],circles:[],
    points:[{name:"A",x:0,y:0},{name:"B",x:72,y:0},{name:"C",x:0,y:96}],
    segs:[{a:0,b:1},{a:1,b:2},{a:0,b:2}],outlines:[["A","B","C"]]});
  const click=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
  click("Load base from 2D board");
  expect(screen.getByText("≈ 10 cm³")).toBeTruthy();
  click("Prism");
  expect(screen.getByText("≈ 30 cm³")).toBeTruthy();
  click("Cone");
  fireEvent.change(screen.getByLabelText("Base radius"),{target:{value:"0"}});
  expect(screen.getByRole("alert")).toBeTruthy();
  click("Reset solid");
  expect(screen.getByRole("img",{name:"Custom solid model"})).toBeTruthy();
  click("Top");
  click("Box");
  expect(screen.getByText("≈ 120 cm³")).toBeTruthy();
  clearPlaneDraft();
});
