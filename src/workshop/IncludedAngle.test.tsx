import { expect, test } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { Composite } from "./Composite.tsx";
import { fromIncludedAngle } from "./SideBuild.tsx";
import { distance } from "./composite.ts";
import { unit } from "./buildSteps.ts";

const bounds=(axis:"x"|"y")=>axis==="x"?616:456;
test("preserves adjacent sides, cosine rule and area in both orientations",()=>{
  for(const degrees of [1,30,55.5,90,120,179]){
    for(const flip of [true,false]){
      const result=fromIncludedAngle(4,3,degrees,flip,bounds);
      if(typeof result==="string") throw Error(result);
      const {a,b,c}=result.tri;
      const theta=degrees*Math.PI/180;
      expect(distance(a,b)/unit).toBeCloseTo(4,10);
      expect(distance(a,c)/unit).toBeCloseTo(3,10);
      expect(distance(b,c)/unit).toBeCloseTo(Math.sqrt(25-24*Math.cos(theta)),10);
      expect(result.bc).toBeCloseTo(distance(b,c)/unit,10);
      expect(result.area).toBeCloseTo(6*Math.sin(theta),10);
      expect(c.y>a.y).toBe(flip);
    }
  }
});

test("rejects invalid, degenerate and out-of-frame cases",()=>{
  for(const angle of [-1,0,180,200,NaN]) expect(fromIncludedAngle(4,3,angle,false,bounds)).toBe("angle");
  for(const side of [0,-1,NaN,Infinity]) expect(fromIncludedAngle(4,side,90,false,bounds)).toBe("pair");
  expect(fromIncludedAngle(4,3,1e-10,false,bounds)).toBe("flat");
  expect(fromIncludedAngle(12,10,120,false,bounds)).toBe("size");
});

test("slider, invalid input, independent drafts and undo",()=>{
  setLang("en");
  const {container}=render(<Composite/>);
  const click=(s:string)=>fireEvent.click(screen.getByText(s));
  const coord=()=>container.querySelector<HTMLInputElement>('[aria-label="A x"]')!.value;
  const before=coord();
  click("Two sides and included angle");
  const panel=()=>within(container.querySelector<HTMLElement>(".angleBuild")!);
  expect(panel().getByText(/BC ≈ 5 · Perimeter ≈ 12 · Area ≈ 6/)).toBeTruthy();
  fireEvent.change(panel().getByLabelText("Adjust angle A"),{target:{value:"120"}});
  expect(container.querySelector('[data-included-angle="120"]')).toBeTruthy();
  click("Build from three sides");
  expect((panel().getByLabelText("BC") as HTMLInputElement).value).toBe("4");
  click("Two sides and included angle");
  expect(container.querySelector('[data-included-angle="120"]')).toBeTruthy();
  fireEvent.change(panel().getByLabelText("∠A (°)"),{target:{value:"180"}});
  expect((panel().getByText("Place triangle ABC") as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(panel().getByText("90°"));
  click("Flip side");
  expect(coord()).toBe(before);
  click("Place triangle ABC");
  expect(coord()).toBe("240");
  click("Undo");
  expect(coord()).toBe(before);
});
