import { fireEvent,render,screen,within } from "@testing-library/react";
import { expect,test,vi } from "vitest";
import { fraction,fillTarget } from "./fill.ts";
import { roundValues } from "./roundValues.ts";
import { compareOrders, motions, type Pair } from "./isometries.ts";
import { grade,matches,trail,type ToolId } from "./workshopTrail.ts";
import { WorkshopNav } from "./WorkshopNav.tsx";
import OrderLab from "./OrderLab.tsx";
import { RoundLab } from "./RoundLab.tsx";
import { setLang } from "../lib/store.ts";

test("each transform is invertible, length preserving and has a point-independent order gap",()=>{
  const same=(p:Pair,q:Pair)=>p[0]===q[0]&&p[1]===q[1];
  let count=0;
  for(const k of motions)for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)
    for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
      const a=compareOrders([x,y],[u,v],k);
      const b=compareOrders([x+2,y+1],[u,v],k);
      if(!same(a.undo,[x,y])||a.same!==same(a.end,a.reverse)||
        !same(a.offset,[a.end[0]-a.reverse[0],a.end[1]-a.reverse[1]])||
        !same(a.offset,b.offset)||a.same!==(k==="mirror"?v===0:k==="swap"?u===v:u===0&&v===0)||
        (b.end[0]-a.end[0])**2+(b.end[1]-a.end[1])**2!==5)
        throw Error(JSON.stringify({k,x,y,u,v}));
      count++;
    }
  expect(count).toBe(9604);
  expect(compareOrders([1,1],[3,-1],"quarter")).toMatchObject({end:[2,0],reverse:[0,4]});
});

test("volume graph agrees with physical solids, inverse and best one-percent setting",()=>{
  for(let k=0;k<3;k++)for(let j=0;j<=100;j++){
    const t=j/100;
    const {level,exactLevel}=fillTarget(k,t);
    expect(fraction(k,exactLevel)).toBeCloseTo(t,12);
    const best=Math.abs(fraction(k,level/100)-t);
    for(let i=0;i<=100;i++)if(best>Math.abs(fraction(k,i/100)-t)+1e-13)throw Error("Not nearest");
    for(const r of [.5,3,30])for(const h of [.5,6,30]){
      const {V,below}=roundValues(k,r,h,t);
      expect(below/V).toBeCloseTo(fraction(k,t),12);
    }
  }
  expect(fillTarget(1,.5).level).toBe(21);
  expect(fraction(1,.5)).toBe(.875);
  for(const x of [NaN,-1,1.01,Infinity])expect(()=>fillTarget(1,x)).toThrow();
  expect(()=>fraction(3,0)).toThrow();
});

test("both languages have complete checks and exact numeric grading",()=>{
  const ids=Object.keys(trail) as ToolId[];
  expect(ids).toHaveLength(33);
  for(const id of ids){
    const q=trail[id];
    for(const entry of [...q.prompt,...q.hint,...q.solution])expect(entry.trim().length).toBeGreaterThan(5);
    expect(grade(id,String(q.answer).replace(".",","))).toBe("correct");
    expect(grade(id,"0")).toBe("wrong");
    for(const s of ["", "1e2","1,2,3","NaN","12 cm","0x10"])expect(grade(id,s)).toBe("invalid");
  }
  expect(grade("quy-tich","+007,000")).toBe("correct");
  expect(grade("quy-tich","7.00000000000000001")).toBe("wrong");
  expect(matches("quy-tich","","PhAn Xa")).toBe(true);
  expect(matches("tron-xoay","","muc nuoc")).toBe(true);
});

test("filter, keyboard selection, wrong and correct answers, saved progress and blocked storage",()=>{
  const select=vi.fn(),key="bt.workshop.practice.v1";
  const tools=(Object.keys(trail) as ToolId[]).map(id=>({id,icon:"",group:["",""] as const,label:[id,id] as const}));
  localStorage.setItem(key,'["bogus","constructor","constructor"]');
  const nav=<WorkshopNav tools={tools} id="tron-xoay" select={select} lang="vi"/>;
  const view=render(nav);
  const search=screen.getByRole("searchbox");
  fireEvent.change(search,{target:{value:"tiep tuyen"}});
  expect(within(screen.getByRole("group")).getAllByRole("button").map(b=>b.textContent)).toEqual(["quy-tich","goc-duong-tron"]);
  fireEvent.change(search,{target:{value:"phan xa"}});
  expect(within(screen.getByRole("group")).getAllByRole("button")).toHaveLength(1);
  fireEvent.keyDown(search,{key:"Enter"});
  expect(select).toHaveBeenCalledWith("quy-tich");
  fireEvent.click(screen.getByText(/Tự kiểm · 0\/33/));
  const check=()=>fireEvent.click(screen.getByText("Chấm bài"));
  check();
  expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid","true");
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"50"}});check();
  expect(screen.getByText(/Chưa đúng/)).toBeVisible();
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"87,5"}});check();
  expect(screen.getByText(/Đúng!/)).toBeVisible();
  view.unmount();
  const second=render(nav);
  fireEvent.click(screen.getByText(/Tự kiểm · 1\/33/));
  vi.spyOn(Storage.prototype,"setItem").mockImplementation(()=>{throw Error()});
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"87.5"}});check();
  expect(screen.getByText(/chặn lưu/)).toBeVisible();
  second.unmount();
  localStorage.removeItem(key);
});

test("order comparison keeps values through a language switch",()=>{
  const ui=render(<OrderLab lang="vi"/>);
  fireEvent.click(screen.getByText("Thử hai đích trùng"));
  expect(screen.getByText(/Trùng nhau/)).toBeVisible();
  ui.rerender(<OrderLab lang="en"/>);
  expect(screen.getByText(/Coincide/)).toBeVisible();
  fireEvent.change(screen.getByLabelText("vᵧ"),{target:{value:"1"}});
  expect(screen.getByText(/Differ/)).toBeVisible();
  fireEvent.click(screen.getByText("Step 1"));
  expect(screen.getByRole("img")).toHaveAccessibleName(/① \(1, -1\) · ② \(3, 2\)/);
});

test("target updates the solid itself and disappears while unfolded",()=>{
  setLang("en");
  render(<RoundLab/>);
  fireEvent.click(screen.getByText("Cone"));
  fireEvent.click(screen.getByText("Set slice to 21%"));
  expect(screen.getByRole("slider",{name:/Slice height/})).toHaveValue("21");
  fireEvent.change(screen.getByLabelText(/Unfold/),{target:{value:"42"}});
  expect(screen.queryByText(/Half the height/)).toBeNull();
});
