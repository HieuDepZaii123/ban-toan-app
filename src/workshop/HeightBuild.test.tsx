import { expect,test } from "vitest";
import { fireEvent,render,screen,within } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { Composite } from "./Composite.tsx";
import { composite } from "./composite.ts";
import { unit } from "./buildSteps.ts";
import { fromHeight } from "./HeightBuild.tsx";

const bounds=(axis:"x"|"y")=>axis==="x"?616:456;
test("equal areas with interior, endpoint and exterior projections in either orientation",()=>{
  for(const flip of [true,false]) for(const shift of [-7.4,-4,-2,0,4,6,7.4]){
    const shape=fromHeight(8,16,"area",shift,flip,bounds);
    expect(shape).toEqual(fromHeight(8,4,"height",shift,flip,bounds));
    if(typeof shape==="string") throw Error(shape);
    const fig=composite(shape.tri);
    if(!fig.ok) throw Error("degenerate");
    expect(fig.area/unit**2).toBeCloseTo(16,10);
    expect(fig.perimeter/unit).toBeCloseTo(shape.perimeter,10);
    expect(shape.tri.c.y>shape.tri.a.y).toBe(flip);
    expect(shape.tri.c.x).toBeCloseTo(320+shift*unit);
  }
});
test("reject nonpositive measurements and out-of-board inputs",()=>{
  for(const v of [0,-1,Infinity,NaN]){
    expect(fromHeight(v,2,"area",0,false,bounds)).toBe("positive");
    expect(fromHeight(3,v,"height",0,false,bounds)).toBe("positive");
  }
  expect(fromHeight(1,6,"area",0,false,bounds)).toBe("size");
  expect(fromHeight(15,4,"height",0,false,bounds)).toBe("size");
  expect(fromHeight(8,4,"height",8,false,bounds)).toBe("size");
});
test("changing inputs, sliding, flipping, applying and undoing",()=>{
  setLang("en");
  const {container}=render(<Composite/>);
  const cy=()=>container.querySelector<HTMLInputElement>('[aria-label="C y"]')!.value;
  const before=cy();
  fireEvent.click(screen.getByText("Base with height or area"));
  const panel=within(container.querySelector<HTMLElement>(".angleBuild")!);
  const click=(text:string)=>fireEvent.click(panel.getByText(text));
  click("Area");
  const field=panel.getByLabelText("S") as HTMLInputElement;
  expect(field.value).toBe("16");
  fireEvent.change(field,{target:{value:"0"}});
  expect(container.querySelector("[data-height-preview]")).toBeNull();
  expect((panel.getByText("Place triangle ABC") as HTMLButtonElement).disabled).toBe(true);
  fireEvent.change(field,{target:{value:"12"}});
  fireEvent.change(panel.getByLabelText("Slide vertex C"),{target:{value:"6"}});
  expect(panel.getByText(/extension of AB/)).toBeTruthy();
  expect(panel.getByText(/h ≈ 3 · S ≈ 12/)).toBeTruthy();
  click("Flip side");
  expect(cy()).toBe(before);
  click("Place triangle ABC");
  expect(cy()).toBe("300");
  fireEvent.click(screen.getByText("Undo"));
  expect(cy()).toBe(before);
});
