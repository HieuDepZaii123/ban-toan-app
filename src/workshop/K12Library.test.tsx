import {test,expect} from "vitest";
import {render,screen,fireEvent} from "@testing-library/react";
import {K12Library} from "./K12Library.tsx";
import {proofsK12} from "./k12Proofs.ts";

test("all entries have a statement and two steps",()=>{
  expect(new Set(proofsK12.map(p=>p[1])).size).toBe(100);
  expect(new Set(proofsK12.map(p=>p[0])).size).toBe(8);
  for(const p of proofsK12){
    expect(p).toHaveLength(5);
    for(const s of p.slice(2))expect(s.length).toBeGreaterThan(20);
  }
});
test("find and expand a proof without accents",()=>{
  render(<K12Library/>);
  fireEvent.click(screen.getByText(/K–12/));
  fireEvent.change(screen.getByRole("searchbox"),{target:{value:"duong tron chin diem"}});
  fireEvent.click(screen.getByText(/64\. Đường tròn/));
  expect(screen.getByText(/Ảnh vị tự của điểm này/)).toBeVisible();
});
