import { expect,test } from "vitest";
import { fireEvent,render,screen,within } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { Composite } from "./Composite.tsx";
import { composite,distance } from "./composite.ts";
import { unit } from "./buildSteps.ts";
import { fromMedians } from "./MedianBuild.tsx";

const bounds=(axis:"x"|"y")=>axis==="x"?616:456;
test("recover all three medians and the centroid in either orientation",()=>{
  for(const [a,b,c] of [[3,4,5],[5,3,4],[4,4,4],[3.25,2,3]] as const) for(const flip of [false,true]){
    const result=fromMedians(a,b,c,flip,bounds);
    if(typeof result==="string") throw Error(result);
    const figure=composite(result.tri);
    if(!figure.ok) throw Error("degenerate");
    const {tri}=result;
    expect(tri.c.y>tri.a.y).toBe(flip);
    [tri.a,tri.b,tri.c].forEach((p,i)=>{
      const m=figure.midpoints[i]!;
      expect(distance(p,m)/unit).toBeCloseTo([a,b,c][i]!,9);
      expect(distance(p,figure.centroid)).toBeCloseTo(2*distance(figure.centroid,m),9);
    });
    if(a===3) expect(result.area).toBeCloseTo(8,9);
  }
});
test("reject invalid lengths, straight and oversized triangles",()=>{
  for(const v of [0,-1,NaN,Infinity]) expect(fromMedians(3,4,v,false,bounds)).toBe("length");
  for(const v of [1,7,8]) expect(fromMedians(3,4,v,false,bounds)).toBe("inequality");
  expect(fromMedians(.1,.2,.3,false,bounds)).toBe("flat");
  expect(fromMedians(14,14,14,false,bounds)).toBe("size");
});
test("highlight, validate and restore both drawing and layer with one undo",()=>{
  setLang("en");
  const {container}=render(<Composite/>);
  const click=(s:string)=>fireEvent.click(screen.getByText(s));
  const layer=()=>screen.getByRole("button",{name:"Medians · centroid G"}).getAttribute("aria-pressed");
  const x=()=>container.querySelector<HTMLInputElement>('[aria-label="A x"]')!.value;
  const before=x();
  click("Keep only ABC layer");
  expect(layer()).toBe("false");
  click("Build from three medians");
  const panel=within(container.querySelector<HTMLElement>(".angleBuild")!);
  fireEvent.click(panel.getByRole("button",{name:"CP"}));
  expect(panel.getByText(/CG ≈/)).toBeTruthy();
  const input=panel.getByLabelText("CP");
  fireEvent.change(input,{target:{value:"7"}});
  expect(container.querySelector("[data-median-preview]")).toBeNull();
  expect((panel.getByText("Place triangle ABC") as HTMLButtonElement).disabled).toBe(true);
  fireEvent.change(input,{target:{value:"5"}});
  expect(container.querySelector("[data-median-preview]")).toBeTruthy();
  expect(x()).toBe(before);
  click("Place triangle ABC");
  expect(layer()).toBe("true");
  expect(x()).not.toBe(before);
  click("Undo");
  expect(x()).toBe(before);
  expect(layer()).toBe("false");
});
