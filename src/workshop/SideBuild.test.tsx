import { fireEvent, render, screen, within } from "@testing-library/react";
import { test, expect } from "vitest";
import { setLang } from "../lib/store.ts";
import { Composite } from "./Composite.tsx";
import { fromSides } from "./SideBuild.tsx";
import { distance } from "./composite.ts";
import { unit } from "./buildSteps.ts";

const bounds=(axis:"x"|"y")=>axis==="x"?616:456;
test("side lengths survive centering and reflection, including obtuse bases",()=>{
  for(const [ab,ac,bc] of [[5,3,4],[3,4,6],[3,6,4],[6,6,6],[2.5,1.5,2]] as const){
    for(const flip of [false,true]){
      const result=fromSides(ab,ac,bc,flip,bounds);
      if(typeof result==="string") throw Error(result);
      const {a,b,c}=result.tri;
      expect(distance(a,b)/unit).toBeCloseTo(ab,10);
      expect(distance(a,c)/unit).toBeCloseTo(ac,10);
      expect(distance(b,c)/unit).toBeCloseTo(bc,10);
      expect(c.y>a.y).toBe(flip);
      if(ab===5) expect(result.area).toBeCloseTo(6);
    }
  }
});
test("reject impossible, degenerate and oversized triangles",()=>{
  for(const v of [0,-1,NaN,Infinity]) expect(fromSides(v,3,4,false,bounds)).toBe("length");
  for(const v of [1,7,8]) expect(fromSides(v,3,4,false,bounds)).toBe("inequality");
  expect(fromSides(0.1,0.2,0.3,false,bounds)).toBe("flat");
  expect(fromSides(14,14,14,false,bounds)).toBe("size");
});
test("preview, input validation, switch tools, apply and undo",()=>{
  setLang("vi");
  const {container}=render(<Composite/>);
  const click=(s:string)=>fireEvent.click(screen.getByText(s));
  const x=()=>container.querySelector<HTMLInputElement>('[aria-label="A x"]')!.value;
  const before=x();
  click("Dựng theo ba cạnh");
  const panel=within(container.querySelector<HTMLElement>(".angleBuild")!);
  expect(container.querySelectorAll("[data-side-preview] path")).toHaveLength(2);
  fireEvent.change(panel.getByLabelText("AB"),{target:{value:"7"}});
  expect(container.querySelector("[data-side-preview]")).toBeNull();
  expect((panel.getByText("Đặt tam giác ABC") as HTMLButtonElement).disabled).toBe(true);
  click("5 · 3 · 4");
  click("Đổi phía");
  click("Dựng theo hai góc");
  expect(container.querySelector("[data-side-preview]")).toBeNull();
  click("Dựng theo ba cạnh");
  expect(x()).toBe(before);
  click("Đặt tam giác ABC");
  expect(x()).toBe("220");
  click("Hoàn tác");
  expect(x()).toBe(before);
});
