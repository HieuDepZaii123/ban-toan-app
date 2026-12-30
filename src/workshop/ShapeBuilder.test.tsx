import { fireEvent,render,screen,within } from "@testing-library/react";
import { expect,test,vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { buildCustomShape, type ShapeSpec } from "./customShapeBuilder.ts";
import { customProperties } from "./customProperties.ts";
import { PlaneShop } from "./PlaneShop.tsx";
import { clearPlaneDraft,readPlaneDraft } from "./planeDraft.ts";

function built(spec:ShapeSpec){
  const result=buildCustomShape(spec);
  if(!result.shape) throw Error("Unexpected issue: "+result.issue);
  return result.shape;
}
function facts(spec:ShapeSpec){
  const shape=built(spec);
  const result=customProperties(shape.points,1,false);
  if(result.issue) throw Error("Unexpected outline issue: "+result.issue);
  return { shape, facts: result };
}
const edgeLengths=(points:{x:number;y:number}[])=>points.map((p,i)=>Math.hypot(points[(i+1)%points.length]!.x-p.x,points[(i+1)%points.length]!.y-p.y));

test("regular shape builder matches area, side length, circumcircle and axes",()=>{
  for(const sides of [3,4,5,6,8,12]){
    const {shape,facts:shapeFacts}=facts({kind:"regular",sides,side:2,rotation:0});
    expect(shape.points).toHaveLength(sides);
    expect(shape.perimeter).toBeCloseTo(2*sides);
    expect(shape.area).toBeCloseTo(sides*4/(4*Math.tan(Math.PI/sides)));
    for(const length of edgeLengths(shape.points)) expect(length).toBeCloseTo(2);
    expect(shapeFacts.title).toBe(sides===3?"Equilateral triangle":sides===4?"Square":"Regular polygon");
    expect(shapeFacts.circumcircle?.radius).toBeCloseTo(1/Math.sin(Math.PI/sides));
    expect(shapeFacts.symmetryAxes).toHaveLength(sides);
  }
});
test("quadrilateral families keep exact measurements and diagonal properties",()=>{
  const rectangle=facts({kind:"rectangle",a:6,b:4,rotation:0});
  expect(rectangle.shape.area).toBeCloseTo(24);
  expect(rectangle.shape.perimeter).toBeCloseTo(20);
  expect(rectangle.facts.title).toBe("Rectangle");
  expect(rectangle.facts.circumcircle?.radius).toBeCloseTo(Math.sqrt(13));
  expect(rectangle.facts.symmetryAxes).toHaveLength(2);
  expect(rectangle.facts.diagonalRelations).toEqual({equal:true,perpendicular:false,bisect:true});

  const rhombus=facts({kind:"rhombus",a:5,angle:60,rotation:0});
  expect(rhombus.shape.area).toBeCloseTo(25*Math.sin(Math.PI/3));
  expect(rhombus.shape.perimeter).toBeCloseTo(20);
  expect(rhombus.facts.title).toBe("Rhombus");
  for(const length of edgeLengths(rhombus.shape.points)) expect(length).toBeCloseTo(5);
  expect(rhombus.facts.circumcircle).toBeNull();
  expect(rhombus.facts.symmetryAxes).toHaveLength(2);
  expect(rhombus.facts.diagonalRelations).toEqual({equal:false,perpendicular:true,bisect:true});

  const parallelogram=facts({kind:"parallelogram",a:6,b:4,angle:60,rotation:0});
  expect(parallelogram.shape.area).toBeCloseTo(24*Math.sin(Math.PI/3));
  expect(parallelogram.shape.perimeter).toBeCloseTo(20);
  expect(parallelogram.facts.title).toBe("Parallelogram");
  expect(parallelogram.facts.circumcircle).toBeNull();
  expect(parallelogram.facts.symmetryAxes).toHaveLength(0);
  expect(parallelogram.facts.diagonalRelations).toEqual({equal:false,perpendicular:false,bisect:true});

  const trapezoid=facts({kind:"trapezoid",a:8,b:4,h:3,rotation:0});
  expect(trapezoid.shape.area).toBeCloseTo(18);
  expect(trapezoid.shape.perimeter).toBeCloseTo(12+2*Math.sqrt(13));
  expect(trapezoid.facts.title).toBe("Isosceles trapezoid");
  expect(trapezoid.facts.symmetryAxes).toHaveLength(1);
  expect(trapezoid.facts.circumcircle).not.toBeNull();
  expect(trapezoid.facts.diagonalRelations).toEqual({equal:true,perpendicular:false,bisect:false});
});
test("rotation preserves lengths and swaps bounding spans",()=>{
  const flat=built({kind:"rectangle",a:6,b:4,rotation:0}).points;
  const turned=built({kind:"rectangle",a:6,b:4,rotation:90}).points;
  const span=(points:{x:number;y:number}[])=>({
    x:Math.max(...points.map(p=>p.x))-Math.min(...points.map(p=>p.x)),
    y:Math.max(...points.map(p=>p.y))-Math.min(...points.map(p=>p.y)),
  });
  expect(span(flat)).toEqual({x:expect.closeTo(6),y:expect.closeTo(4)});
  expect(span(turned)).toEqual({x:expect.closeTo(4),y:expect.closeTo(6)});
  expect(edgeLengths(flat)).toEqual(edgeLengths(turned).map(length=>expect.closeTo(length)));
  const tilted=facts({kind:"rectangle",a:6,b:4,rotation:37});
  expect(tilted.facts.symmetryAxes).toHaveLength(2);
  expect(tilted.facts.circumcircle?.radius).toBeCloseTo(Math.sqrt(13));
  expect(tilted.facts.diagonalRelations).toEqual({equal:true,perpendicular:false,bisect:true});
});
test("invalid dimensions return clear issue codes",()=>{
  const issue=(spec:ShapeSpec)=>{
    const result=buildCustomShape(spec);
    expect(result.shape).toBeNull();
    return result.issue;
  };
  expect(issue({kind:"regular",sides:2,side:3,rotation:0})).toBe("sides");
  expect(issue({kind:"regular",sides:4.5,side:3,rotation:0})).toBe("sides");
  expect(issue({kind:"regular",sides:13,side:3,rotation:0})).toBe("sides");
  expect(issue({kind:"regular",sides:4,side:0.05,rotation:0})).toBe("size");
  expect(issue({kind:"regular",sides:4,side:Number.NaN,rotation:0})).toBe("numbers");
  expect(issue({kind:"rectangle",a:100.1,b:2,rotation:0})).toBe("size");
  expect(issue({kind:"rectangle",a:6,b:2,rotation:Number.NaN})).toBe("numbers");
  expect(issue({kind:"rhombus",a:5,angle:0,rotation:0})).toBe("angle");
  expect(issue({kind:"rhombus",a:5,angle:180,rotation:0})).toBe("angle");
  expect(issue({kind:"parallelogram",a:6,b:4,angle:Number.NaN,rotation:0})).toBe("angle");
  expect(issue({kind:"trapezoid",a:4,b:4,h:3,rotation:0})).toBe("trapezoid");
  expect(issue({kind:"trapezoid",a:6,b:8,h:3,rotation:0})).toBe("trapezoid");
  expect(issue({kind:"trapezoid",a:6,b:3,h:0,rotation:0})).toBe("size");
});

test("shape builder inserts an exact rectangle with new names, facts and undo",()=>{
  clearPlaneDraft();
  vi.spyOn(HTMLCanvasElement.prototype,"getContext").mockReturnValue(null);
  setLang("en");
  render(<PlaneShop/>);
  fireEvent.click(screen.getByRole("button",{name:"Custom shape"}));
  const builder=screen.getByRole("region",{name:"Shape builder"});
  fireEvent.click(within(builder).getByRole("button",{name:"Rectangle"}));
  fireEvent.change(within(builder).getByRole("spinbutton",{name:"Length a"}),{target:{value:"8"}});
  fireEvent.change(within(builder).getByRole("spinbutton",{name:"Width b"}),{target:{value:"3"}});
  expect(builder).toHaveTextContent("Rectangle");
  expect(builder).toHaveTextContent("Area ≈ 24 u²");
  expect(builder).toHaveTextContent("Perimeter ≈ 22 u");
  fireEvent.click(within(builder).getByRole("button",{name:"Place on board"}));
  const draft=readPlaneDraft()!;
  expect(draft.points).toHaveLength(4);
  expect(draft.points.map(p=>p.name)).toEqual(["A","B","C","D"]);
  expect(draft.segs).toHaveLength(4);
  expect(draft.outlines).toEqual([["A","B","C","D"]]);
  const xs=draft.points.map(p=>p.x),ys=draft.points.map(p=>p.y);
  expect(Math.max(...xs)-Math.min(...xs)).toBeCloseTo(8*24);
  expect(Math.max(...ys)-Math.min(...ys)).toBeCloseTo(3*24);
  const report=screen.getByRole("region",{name:"Custom shape properties"});
  expect(report).toHaveTextContent("Rectangle");
  expect(report).toHaveTextContent("Circumcircle · R ≈ 4.272");
  expect(report).toHaveTextContent("Symmetry axes · 2");
  expect(report).toHaveTextContent("Diagonals have equal length");
  expect(report).toHaveTextContent("Diagonals bisect each other");
  expect(report).not.toHaveTextContent("Diagonals are perpendicular");
  fireEvent.click(screen.getByRole("button",{name:"Undo"}));
  expect(readPlaneDraft()!.points).toHaveLength(0);
});
test("presets and validation work before placing a hexagon",()=>{
  clearPlaneDraft();
  vi.spyOn(HTMLCanvasElement.prototype,"getContext").mockReturnValue(null);
  setLang("en");
  render(<PlaneShop/>);
  fireEvent.click(screen.getByRole("button",{name:"Custom shape"}));
  const builder=screen.getByRole("region",{name:"Shape builder"});
  fireEvent.change(within(builder).getByRole("spinbutton",{name:"Side a"}),{target:{value:"0.05"}});
  expect(within(builder).getByRole("alert")).toHaveTextContent("Lengths must be between 0.1 and 100 grid units.");
  expect(within(builder).getByRole("button",{name:"Place on board"})).toBeDisabled();
  fireEvent.click(within(builder).getByRole("button",{name:"Regular hexagon"}));
  fireEvent.change(within(builder).getByRole("spinbutton",{name:"Side a"}),{target:{value:"3"}});
  expect(within(builder).getByRole("button",{name:"Place on board"})).toBeEnabled();
  fireEvent.click(within(builder).getByRole("button",{name:"Place on board"}));
  const draft=readPlaneDraft()!;
  expect(draft.points.map(p=>p.name)).toEqual(["A","B","C","D","E","F"]);
  const report=screen.getByRole("region",{name:"Custom shape properties"});
  expect(report).toHaveTextContent("Regular polygon · 6 vertices");
  expect(report).toHaveTextContent("Symmetry axes · 6");
  expect(report).toHaveTextContent("Circumcircle · R ≈ 3 units");
  expect(report).toHaveTextContent("9 diagonals");
});
