import { fireEvent, render, screen } from "@testing-library/react";
import { test, expect } from "vitest";
import { setLang } from "../lib/store.ts";
import { Composite } from "./Composite.tsx";
import { apex } from "./AngleBuild.tsx";
import { distance } from "./composite.ts";

test("rotated base, both orientations and invalid angles",()=>{
  const p={x:1,y:2}, q={x:4,y:6};
  for(const flip of [false,true]){
    const r=apex(p,q,30,60,flip)!;
    expect(distance(p,r)).toBeCloseTo(5*Math.sqrt(3)/2,10);
    expect(distance(q,r)).toBeCloseTo(2.5,10);
    expect(3*(r.y-2)-4*(r.x-1)>0).toBe(flip);
  }
  for(const a of [0,-1,120,130,NaN]) expect(apex(p,q,a,60,false)).toBeNull();
});

test("preview does not edit the drawing, rejects off-board placement and supports undo",()=>{
  setLang("en");
  const {container}=render(<Composite/>);
  const click=(name:string)=>fireEvent.click(screen.getByText(name));
  const coord=()=> (container.querySelector('[aria-label="C y"]') as HTMLInputElement).value;
  const before=coord();
  click("Build from two angles");
  click("Equilateral · 60°");
  expect(coord()).toBe(before);
  expect(container.querySelector("[data-editor] polygon")).toBeTruthy();
  click("Flip side");
  expect((screen.getByText("Place vertex C") as HTMLButtonElement).disabled).toBe(true);
  click("Flip side");
  click("Place vertex C");
  expect(coord()).toBe("45");
  click("Undo");
  expect(coord()).toBe(before);
});
