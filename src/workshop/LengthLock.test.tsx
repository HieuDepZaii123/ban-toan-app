import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import {ProofBoard as PlaneShop} from "./ProofBoard.tsx";
import { projectRadius } from "./lockedDistance.ts";
import { clearPlaneDraft, PLANE_DRAFT_KEY } from "./planeDraft.ts";

test("radial projection handles the center, invalid radius and oblique rays", () => {
  const center = {x: 1, y: 2};
  expect(projectRadius(center, center, 5)).toBeNull();
  expect(projectRadius(center, {x: 0, y: 0}, 0)).toBeNull();
  expect(projectRadius(center, {x: -5, y: 10}, 5)).toEqual({x: -2, y: 6});
});

test("lock either endpoint, preserve other points and retain the lock on undo", () => {
  clearPlaneDraft();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
  setLang("en");
  const {container} = render(<PlaneShop/>);
  const canvas = container.querySelector("canvas")!;
  const tap = (x:number, y:number) => fireEvent.pointerDown(canvas,{clientX:x,clientY:y});
  const move = (x:number, y:number) => {
    fireEvent.pointerMove(canvas,{clientX:x,clientY:y});
    fireEvent.pointerUp(canvas);
  };
  const read = () => JSON.parse(localStorage.getItem(PLANE_DRAFT_KEY)!).points;
  const button = (name:string) => screen.getByRole("button",{name});
  tap(48,48); tap(96,48); tap(192,48);
  fireEvent.click(button("Drag"));
  fireEvent.change(screen.getByLabelText("Second endpoint"),{target:{value:"C"}});
  fireEvent.click(button("Lock length"));
  tap(192,48); move(48,48);
  expect(read()[2].x).toBe(192);
  tap(192,48); move(48,100);
  expect(read()[2]).toMatchObject({x:48,y:192});
  tap(48,48); move(160,192);
  expect(read()[0]).toMatchObject({x:192,y:192});
  expect(read()[1]).toMatchObject({x:96,y:48});
  fireEvent.click(button("Undo"));
  expect(read()[0]).toMatchObject({x:48,y:48});
  expect(button("Unlock")).toBeEnabled();
  fireEvent.click(button("Select"));
  fireEvent.click(button("Drag"));
  fireEvent.click(button("Unlock"));
  tap(48,192); move(96,144);
  expect(read()[2]).toMatchObject({x:96,y:144});
});
