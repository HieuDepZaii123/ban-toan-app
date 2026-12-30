import { expect,test } from "vitest";
import { fireEvent,render,screen,within } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { Composite } from "./Composite.tsx";
import { composite } from "./composite.ts";
import { unit } from "./buildSteps.ts";
import { fromAltitudes } from "./AltitudeBuild.tsx";

const bounds=(axis:"x"|"y")=>axis==="x"?616:456;
test("recover heights independently from area and sides, including obtuse triangles",()=>{
  for(const [a,b,c] of [[4,4,4],[3,4,2.4],[2,3,4],[3,4,2],[4,2,3]] as const) for(const flip of [true,false]){
    const shape=fromAltitudes(a,b,c,flip,bounds);
    if(typeof shape==="string") throw Error(shape);
    const fig=composite(shape.tri);
    if(!fig.ok) throw Error("degenerate");
    expect(shape.tri.c.y>shape.tri.a.y).toBe(flip);
    fig.sides.forEach((side,i)=>expect(2*fig.area/side/unit).toBeCloseTo([a,b,c][i]!,9));
    expect(fig.area/unit**2).toBeCloseTo(shape.area,9);
    expect(shape.lines.filter(l=>l.outside)).toHaveLength(a===b || c===2.4?0:2);
    if(c===2.4) expect(shape.area).toBeCloseTo(6,9);
  }
});
test("reject impossible reciprocal triples, invalid and out-of-range heights",()=>{
  for(const v of [0,-1,Infinity,NaN]) expect(fromAltitudes(v,3,4,false,bounds)).toBe("length");
  for(const v of [1,2]) expect(fromAltitudes(v,4,4,false,bounds)).toBe("inequality");
  expect(fromAltitudes(20,20,20,false,bounds)).toBe("size");
});
test("select an altitude, change presets, apply and undo the layer with the drawing",()=>{
  setLang("en");
  const {container}=render(<Composite/>);
  const click=(s:string)=>fireEvent.click(screen.getByText(s));
  const layer=()=>screen.getByRole("button",{name:"Altitudes · orthocenter H"}).getAttribute("aria-pressed");
  const before=()=>container.querySelector<HTMLInputElement>('[aria-label="A x"]')!.value;
  const x=before();
  click("Keep only ABC layer");
  click("Build from three altitudes");
  const panel=within(container.querySelector<HTMLElement>(".angleBuild")!);
  expect(container.querySelectorAll("[data-altitude-preview] [data-extension]")).toHaveLength(2);
  fireEvent.click(panel.getByText("AD ⟂ BC"));
  expect(panel.getByText(/S = BC × AD/)).toBeTruthy();
  fireEvent.change(panel.getByLabelText("AD"),{target:{value:"1"}});
  expect(container.querySelector("[data-altitude-preview]")).toBeNull();
  expect((panel.getByText("Place triangle ABC") as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(panel.getByText("3 · 4 · 2.4"));
  expect(layer()).toBe("false");
  click("Place triangle ABC");
  expect(layer()).toBe("true");
  expect(before()).not.toBe(x);
  click("Undo");
  expect(before()).toBe(x);
  expect(layer()).toBe("false");
});
