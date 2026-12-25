import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { triangleData, BoardContext, TriangleLesson } from "./TriangleBridge.tsx";

const triangle = (x:number,y:number) => triangleData([
  {name:"A",x:48,y:48},{name:"B",x:120,y:48},{name:"C",x,y}
],24);
test("triangle classification uses the longest side and excludes degenerate input",()=>{
  expect(triangle(48,144)?.delta).toBe(0);
  expect(triangle(48,144)?.area).toBe(6);
  expect(triangle(24,144)?.delta).toBeGreaterThan(0);
  expect(triangle(72,144)?.delta).toBeLessThan(0);
  expect(triangle(72,48)).toBeNull();
  expect(triangle(48,48)).toBeNull();
});
test("practice accepts decimal commas and resets when a vertex moves",()=>{
  setLang("vi");
  const lesson=(x:number)=><BoardContext.Provider value={{triangle:triangle(x,144),publish:()=>{}}}><TriangleLesson/></BoardContext.Provider>;
  const {rerender}=render(lesson(48));
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"5,00"}});
  fireEvent.click(screen.getByText("Kiểm tra"));
  expect(screen.getByRole("status")).toHaveTextContent("Chính xác!");
  rerender(lesson(72));
  expect(screen.getByRole("textbox")).toHaveValue("");
});
