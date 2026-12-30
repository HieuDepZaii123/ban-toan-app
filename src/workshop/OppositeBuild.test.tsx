import { expect,test } from "vitest";
import { fireEvent,render,screen,within } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { Composite } from "./Composite.tsx";
import { oppositeBases } from "./OppositeBuild.tsx";

test("acute angle: miss, tangent, two intersections and excluded origin",()=>{
  expect(oppositeBases(6,2,30)).toEqual([]);
  expect(oppositeBases(6,3,30)).toHaveLength(1);
  expect(oppositeBases(6,4,30)).toHaveLength(2);
  expect(oppositeBases(6,6,30)).toHaveLength(1);
  expect(oppositeBases(6,7,30)).toHaveLength(1);
  expect(oppositeBases(0,1,45)).toBe("length");
  expect(oppositeBases(3,2,180)).toBe("angle");
});
test("only positive ray intersections satisfy the cosine rule",()=>{
  for(const angle of [15,30,60,89,90,100,145,179]){
    for(const bc of [1,3,4,5,6,7]){
      const roots=oppositeBases(6,bc,angle);
      if(typeof roots==="string") throw Error(roots);
      if(angle>=90) expect(roots.length).toBe(bc>6?1:0);
      for(const ab of roots){
        expect(ab).toBeGreaterThan(0);
        expect(ab*ab+36-12*ab*Math.cos(angle*Math.PI/180)).toBeCloseTo(bc*bc,10);
      }
    }
  }
});
test("compare both solutions on one ray, apply, undo and try tangent and impossible presets",()=>{
  setLang("vi");
  const {container}=render(<Composite/>);
  const open=()=>fireEvent.click(screen.getByText("Hai cạnh và góc không xen giữa"));
  const panel=()=>within(container.querySelector<HTMLElement>(".angleBuild")!);
  const x=()=>container.querySelector<HTMLInputElement>('[aria-label="B x"]')!.value;
  const preview=()=>container.querySelector("[data-opposite-preview] polygon")!.getAttribute("points")!.split(" ");
  const before=x();
  open();
  const first=preview();
  fireEvent.click(panel().getByText(/AB₂/));
  const second=preview();
  expect(second[0]).toBe(first[0]);
  expect(second[2]).toBe(first[2]);
  expect(second[1]).not.toBe(first[1]);
  expect(x()).toBe(before);
  fireEvent.click(panel().getByText("Đặt tam giác ABC"));
  expect(+x()).toBe(Math.round(Number(second[1]!.split(",")[0])));
  fireEvent.click(screen.getByText("Hoàn tác"));
  expect(x()).toBe(before);
  open();
  fireEvent.click(panel().getByText("6 · 3 · 30°"));
  expect(panel().getByText("1 tam giác")).toBeTruthy();
  fireEvent.click(panel().getByText("6 · 2 · 30°"));
  expect(container.querySelector("[data-opposite-preview]")).toBeNull();
  expect((panel().getByText("Đặt tam giác ABC") as HTMLButtonElement).disabled).toBe(true);
});
