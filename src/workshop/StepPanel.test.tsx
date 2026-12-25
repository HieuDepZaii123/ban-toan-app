import {fireEvent,render,screen} from "@testing-library/react";
import {expect,test} from "vitest";
import {evaluateSteps,unpack,validSteps} from "./buildSteps.ts";
import {Composite} from "./Composite.tsx";
import {setLang} from "../lib/store.ts";

test("dependent points, distances and intersections follow moving inputs",()=>{
  const base=[{x:0,y:0},{x:4,y:0},{x:2,y:4},{x:2,y:-1},...Array(5).fill(undefined)];
  const rows=[[0,0,1],[1,9,2],[2,9,1],[3,2,0,1],[4,0,9],[5,0,1,2,3]];
  expect(unpack(rows.flat())).toEqual(rows);
  const shapes=evaluateSteps(base,rows);
  expect(shapes[1]?.lines?.[0]?.[0]).toEqual({x:2,y:0});
  expect(shapes[2]?.radius).toBe(2);
  expect(shapes[3]?.point).toEqual({x:2,y:0});
  expect(shapes[4]?.point).toEqual(base[1]);
  expect(shapes[5]?.point).toEqual({x:2,y:0});
  base[1]={x:8,y:0};
  expect(evaluateSteps(base,rows)[2]?.radius).toBe(4);
});

test("invalid steps cannot introduce cycles or nonfinite geometry",()=>{
  expect(validSteps([[0,9,0]])).toBe(false);
  expect(unpack([1,0,1,2,9,1])).toBeNull();
  expect(unpack([3,0,1])).toBeNull();
  expect(unpack(Array(17).fill([0,0,1]).flat())).toBeNull();
  const pts=[{x:0,y:0},{x:1,y:0},{x:0,y:1},{x:1,y:1},...Array(5).fill(undefined)];
  expect(evaluateSteps(pts,[[5,0,1,2,3],[0,9,1],[2,0,0],[3,1,0,0]])).toEqual([null,null,null,null]);
});

test("a draft restores all steps after undo and reload",()=>{
  setLang("en");
  sessionStorage.clear();
  const ui=render(<Composite/>);
  fireEvent.click(screen.getByText("Median example"));
  expect(ui.container.querySelectorAll("[data-step]")).toHaveLength(3);
  fireEvent.click(screen.getByText("Undo"));
  ui.unmount();
  const restored=render(<Composite/>);
  expect(restored.container.querySelectorAll("[data-step]")).toHaveLength(2);
  expect(screen.getByText("P1",{selector:"svg text"})).toBeTruthy();
});
