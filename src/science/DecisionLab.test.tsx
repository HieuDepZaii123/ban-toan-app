import { fireEvent, screen, within } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { sciences } from "./catalog.ts";
import { scienceLessons } from "./lessons.ts";
import { ScienceStudy } from "./ScienceStudy.tsx";
import { cashGap, cases, loan, ovens, projects, production, unitTax } from "./decisionMath.ts";
import { decisionDrills } from "./decisionDrills.ts";

test("cash balances preserve transaction order and ignore temporary funding at close", () => {
  expect(cashGap(5,10)).toMatchObject({gap:2,closing:8});
  expect(cashGap(5,9).gap).toBe(0);
  expect(cashGap(6,25).gap).toBe(3);
  expect(cashGap(5,15).ledger.map(x=>x.balance)).toEqual([1,-2,10,8]);
});

test("loan schedules amortise fully, including one period and zero interest", () => {
  expect(loan(120,0,8).payment).toBe(15);
  expect(loan(120,.01,6).equalPrincipalInterest).toBeCloseTo(4.2);
  expect(()=>loan(100,.01,0)).toThrow();
  for(const n of [1,6,12,36]) for(const r of [0,.001,.01,.02]){
    const x=loan(120,r,n);
    let balance=120;
    for(let i=0;i<n;i++) balance=balance*(1+r)-x.payment;
    expect(balance).toBeCloseTo(0,9);
    expect(x.interest+1e-9).toBeGreaterThanOrEqual(x.equalPrincipalInterest);
    expect(x.first+x.last).toBeCloseTo(2*(120+x.equalPrincipalInterest)/n);
  }
});

test("now and later cash flows change rank at the analytical crossover", () => {
  for (const amount of [108,120,132,144,168]) {
    const r=projects(0,amount).crossover;
    const {early,late}=projects(r,amount);
    expect(early).toBeCloseTo(late,10);
    expect(projects(r+.01,amount).late).toBeLessThan(projects(r+.01,amount).early);
  }
  expect(()=>projects(-1,121)).toThrow();
  expect(projects(.1,121).late).toBeCloseTo(0);
  expect(projects(.3,108).early).toBeLessThan(0);
});

test("the bread frontier is attainable for every integer cake order", () => {
  for(let cakes=0;cakes<=38;cakes++){
    const possible=[];
    for(let a=Math.max(0,cakes-18);a<=Math.min(20,cakes);a++) possible.push(ovens(cakes,a).loaves);
    expect(ovens(cakes,Math.max(0,cakes-18)).best).toBe(Math.max(...possible));
  }
  expect(ovens(30,16)).toEqual({loaves:20,best:24,minA:12});
  expect(()=>ovens(39,20)).toThrow();
});

test("surplus plus tax receipts plus deadweight loss is conserved, even as trade stops", () => {
  for(let tax=0;tax<=105;tax++){
    const x=unitTax(tax);
    expect(.75*x.q**2+x.loss+x.revenue).toBeCloseTo(2700);
    if(tax<90) expect(x.paid!-x.received!).toBeCloseTo(tax);
    else expect(x).toMatchObject({q:0,paid:null,received:null,revenue:0,loss:2700});
  }
});

test("integer output optimum matches exhaustive search, including ties and losses", () => {
  for(let c=0;c<=110;c++){
    const profits=Array.from({length:46},(_,q)=>(100-q)*q-c*q-600);
    const result=production(0,c);
    expect(result.maximum).toBe(Math.max(...profits));
    expect(result.tie).toBe(profits.indexOf(result.maximum)!==profits.lastIndexOf(result.maximum));
    expect(profits[result.best]).toBe(result.maximum);
  }
  expect(production(45,31)).toMatchObject({profit:480,tie:true,maximum:590});
  expect(production(45,6).maximum).toBe(1605);
  expect(production(0,105)).toMatchObject({maximum:-600,best:0});
});

for(const field of ["tai-chinh","kinh-te"] as const) for(const lang of ["vi","en"] as const){
  test(field+" "+lang+" · three interactive levels and six independent exercises",()=>{
    const vi=lang==="vi";
    setLang(lang);
    expect(sciences.find(s=>s.id===field)?.titleEn).toBeTruthy();
    const {container}=renderAt("/khoa-hoc/"+field,<ScienceStudy id={field}/>);
    const tabs=within(screen.getByRole("tablist",{name:vi?"Mức bài":"Lesson level"})).getAllByRole("tab");
    (["basic","exam","adv"] as const).forEach((level,k)=>{
      fireEvent.click(tabs[k]!);
      const entry=cases[field][level];
      const lab=within(screen.getByRole("region",{name:entry.title[vi?0:1]}));
      expect(lab.getByText(entry.example[vi?0:1])).toBeInTheDocument();
      expect(container.querySelector(".decision-lab .katex-error")).toBeNull();
      const slider=lab.getAllByRole("slider")[0]!;
      const start=slider.getAttribute("value");
      const initial=lab.getByRole("status").textContent;
      fireEvent.change(slider,{target:{value:"0"}});
      expect(lab.getByRole("status").textContent).not.toBe(initial);
      fireEvent.click(lab.getByText(vi?"Đặt lại số liệu":"Reset data"));
      expect(slider).toHaveAttribute("value",start);
      fireEvent.click(lab.getByText(vi?/Làm 2 bài/:/Try the two/));
      expect(screen.getByText(vi?"Vận dụng mô phỏng":"Apply the simulation")).toHaveFocus();
      const layer=scienceLessons[field][level];
      const extras=layer.extraDrills!;
      expect(extras.slice(-2).map(d=>d.q)).toEqual(decisionDrills[field][level].map(d=>d.q));
      expect(screen.getByRole("group",{name:vi?"Bài luyện 1":"Practice 1"})).toBeInTheDocument();
      for(const item of extras.slice(-2)){
        const group=screen.getByText(vi?item.q:item.qEn!).closest('[role="group"]') as HTMLElement;
        const steps=vi?item.steps:item.stepsEn!;
        const click=(name:string)=>fireEvent.click(within(group).getByRole("button",{name}));
        expect(group.querySelector("ol")).toBeNull();
        click(vi?"Gợi ý":"Hint");
        expect(group).toHaveTextContent(steps[0]!);
        expect(group).not.toHaveTextContent(steps[1]!);
        click(vi?"Bước tiếp":"Next step");
        expect(group).toHaveTextContent(steps[1]!);
        click(vi?"Lời giải":"Solution");
        expect(group).toHaveTextContent(vi?item.answer:item.answerEn!);
        click(vi?"Ẩn lời giải":"Hide solution");
        expect(group.querySelector("ol")).toBeNull();
        expect(group.querySelectorAll("p")).toHaveLength(1);
      }
    });
  },30000);
}
