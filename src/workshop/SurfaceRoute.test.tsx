import { render, fireEvent, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { routes, viaPoint, panels, walk } from "./surfaceRoute.ts";
import { grade, matches } from "./workshopTrail.ts";
import SurfaceRoute from "./SurfaceRoute.tsx";
import { StudyDesk, StudySurface } from "./FigureStudy.tsx";
import { setLang } from "../lib/store.ts";

test("all box dimensions, ties, edge crossings and shortest routes", () => {
  let count=0;
  for(let a=2;a<=12;a++) for(let b=2;b<=12;b++) for(let c=2;c<=12;c++) {
    for(const r of routes([a,b,c])) {
      const expected = a*a+b*b+c*c+2*Math.min(a*b,b*c,c*a);
      if (r.shortest !== (r.height===Math.max(a,b,c)) ||
          (r.shortest && r.square!==expected) ||
          Math.abs(viaPoint(r,r.target).total-r.length)>1e-11) throw Error(JSON.stringify(r));
      for(let i=0;i<=100;i++) {
        const p = viaPoint(r,i/100);
        if (p.total<r.length-1e-11) throw Error("Path shorter than the diagonal");
      }
      for(const opening of [0,25,50,75,100]) {
        const v=panels(r,opening);
        if(v.xL<0 || v.xR>600 || v.top>=v.bottom || v.backY<0 || v.bottom>375 ||
           Math.abs(v.fractionAt(v.at(r.target))-r.target)>1e-12) throw Error("Invalid projection");
        if(opening===100 && Math.abs((v.xR-v.xL)/(v.bottom-v.top)-r.width/r.height)>1e-10)
          throw Error("The net is not to scale");
      }
      count++;
    }
  }
  expect(count).toBe(3993);
  expect(routes([4,8,8]).filter(r=>r.shortest)).toHaveLength(2);
  expect(routes([5,5,5]).every(r=>r.shortest)).toBe(true);
  expect(routes([3,5,6])[2]).toMatchObject({length:10,target:3/8,shortest:true});
  expect(grade("duong-di","10,00")).toBe("correct");
  expect(matches("duong-di","","duong ngan nhat")).toBe(true);
});

test("invalid dimensions, non-finite inputs and the ends of the common edge",()=>{
  for (const x of [0,1,-1,2.5,NaN,Infinity,13]) expect(()=>routes([3,x,6])).toThrow();
  const r=routes([3,5,6])[2]!;
  expect(viaPoint(r,0).first).toBe(3);
  expect(viaPoint(r,1).second).toBe(5);
  for (const x of [-1,101,NaN,Infinity]) {
    expect(()=>viaPoint(r,x)).toThrow();
    expect(()=>panels(r,x)).toThrow();
  }
});

test("find a straight but non-optimal route, reveal, switch languages, and adjust the box",()=>{
  setLang("vi");
  const view=render(<SurfaceRoute lang="vi"/>);
  fireEvent.click(screen.getByText("Căn thẳng A, P, G"));
  expect(screen.getByRole("status")).toHaveTextContent(/Thử một cạnh chung khác/);
  fireEvent.click(screen.getByText("So sánh 3 cách"));
  fireEvent.click(screen.getByText("Xem đường ngắn nhất"));
  expect(screen.getByRole("status")).toHaveTextContent("Đã tìm được");
  expect(screen.getByRole("slider",{name:/Độ cao/})).toHaveValue("375");
  view.rerender(<SurfaceRoute lang="en"/>);
  expect(screen.getByRole("slider",{name:/Height of P/})).toHaveAttribute("aria-valuetext","2.25 cm");
  fireEvent.click(screen.getByText("Fold back"));
  expect(screen.getByRole("status")).toHaveTextContent(/You found/);
  fireEvent.change(screen.getByRole("slider",{name:/Height of P/}),{target:{value:"0"}});
  expect(screen.getByRole("status")).toHaveTextContent(/Unfold and drag/);
  fireEvent.change(screen.getByRole("slider",{name:/a = /}),{target:{value:"9"}});
  expect(screen.queryByText(/Best seam/)).toBeNull();
  fireEvent.click(screen.getByText("5 × 5 × 5"));
  fireEvent.click(screen.getByText("Compare all 3"));
  expect(screen.getByText(/Best seam/)).toHaveTextContent("a, b, c");
});

test("the pinned exercise follows the box and freezes independently",()=>{
  setLang("en");
  render(<StudyDesk><StudySurface id="duong-di" visible><SurfaceRoute lang="en"/></StudySurface></StudyDesk>);
  fireEvent.click(screen.getByRole("button",{name:/Pin for practice/}));
  fireEvent.click(screen.getByText("4 × 8 × 8"));
  expect(screen.getByText(/a × b × c = 4 × 8 × 8/)).toBeVisible();
  fireEvent.click(screen.getByText("Freeze values"));
  fireEvent.click(screen.getByText("5 × 5 × 5"));
  expect(screen.getByText(/a × b × c = 4 × 8 × 8/)).toBeVisible();
});

test("the ant walks in centimetres rather than screen pixels",()=>{
  expect(walk(3,7,0)).toMatchObject({leg:"AP",part:0});
  expect(walk(3,7,.3)).toMatchObject({leg:"AP",part:1});
  expect(walk(3,7,.65)).toMatchObject({leg:"PG",part:.5});
  expect(walk(3,7,1)).toMatchObject({leg:"PG",part:1});
  render(<SurfaceRoute lang="en"/>);
  for(const label of ["Compare all 3","Show a shortest path","Track the ant","Go to P"])
    fireEvent.click(screen.getByText(label));
  expect(screen.getByText(/Distance ≈ 3.75 cm/)).toHaveTextContent("1.875 s");
  fireEvent.click(screen.getByText("Fold back"));
  const slider=screen.getByRole("slider",{name:/Distance/});
  expect(slider).toHaveValue("375");
  fireEvent.change(slider,{target:{value:"1000"}});
  expect(screen.getByText(/Distance ≈ 10 cm/)).toHaveTextContent("5 s");
  fireEvent.click(screen.getByText("Replay"));
  fireEvent.click(screen.getByText("Pause"));
  fireEvent.click(screen.getByText("4 × 8 × 8"));
  expect(slider).toHaveValue("0");
});
