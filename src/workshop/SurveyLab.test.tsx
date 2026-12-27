import { render, screen, fireEvent, within, cleanup } from "@testing-library/react";
import { test, expect, afterEach, vi } from "vitest";
import { aim, asCsv, compareStations, controls, fields, inDomain, isReading, missionAnswer, missions,
  parseValue, readBook, record, score, starts, survey, tolerances, fromEntry, relatedValue, type Entry, type Reading } from "./survey.ts";
import SurveyLab from "./SurveyLab.tsx";
import { worksheet } from "./surveySheet.ts";
import { StudyDesk, StudySurface } from "./FigureStudy.tsx";
import { setLang } from "../lib/store.ts";
import { RouteContext } from "../lib/routeContext.ts";
import { grade, matches } from "./workshopTrail.ts";

afterEach(()=>{
  cleanup();
  vi.restoreAllMocks();
  localStorage.removeItem("bt.survey.book.v1");
  localStorage.removeItem("bt.survey.practice.v1");
});

test("survey model agrees with sine rule, Pythagoras, reverse sighting and independent angle corners",()=>{
  const sin=(v:number)=>Math.sin(v*Math.PI/180);
  const cos=(v:number)=>Math.cos(v*Math.PI/180);
  const check=(r:Reading)=>{
    const {h,x}=survey(r,0);
    const truth=(a:number,b:number)=>r.kind==="river"?
      r.d*sin(a)*sin(b)/sin(180-a-b):
      r.eye+Math.sqrt((r.d/cos(a))**2-r.d**2);
    const beta=r.kind==="river"?r.beta:0;
    if(Math.abs(h-truth(r.alpha,beta))>1e-9)throw Error(JSON.stringify(r));
    const aimed=aim(r,x,h-(r.kind==="tree"?r.eye:0));
    if(aimed.alpha!==r.alpha||(aimed.kind==="river"&&aimed.beta!==beta))throw Error("Inverse mismatch");
    if(r.kind==="river" && Math.abs(x-r.d*sin(beta)*cos(r.alpha)/sin(180-r.alpha-beta))>1e-9)throw Error("Foot");
    for(const e of tolerances) {
      const {low,high}=survey(r,e);
      const corners=[-e,e].flatMap(i=>[-e,e].map(j=>truth(r.alpha+i,beta+j)));
      if(!(low<=h&&h<=high)||Math.abs(Math.min(...corners)-low)>1e-9||Math.abs(Math.max(...corners)-high)>1e-9)
        throw Error("Corner mismatch");
    }
  };
  let count=0;
  for(const d of [5,26.3,100])for(let alpha=10;alpha<=75;alpha++){
    for(let beta=10;beta<=75;beta++) {check({kind:"river",d,alpha,beta});count++;}
    for(const eye of [0,1.59,2.5]) {check({kind:"tree",d,alpha,eye});count++;}
  }
  expect(count).toBe(13662);
});

test("all allowed steps and input limits including comma decimals and invalid records",()=>{
  for(const [key] of [...controls(starts.tree),...controls(starts.river)]) {
    const {step,min,max}=fields[key];
    for(let i=min/step;i<=max/step;i++) {
      const n=i/(1/step);
      if(!inDomain(key,n)||parseValue(key,String(n).replace(".",","))!==n)throw Error("Bad step "+n);
    }
    for(const v of [NaN,-Infinity,Infinity,min-step,max+step,min+step/2]) expect(inDomain(key,v)).toBe(false);
    for(const v of ["-1","","1e1","10m","3.5.2","20,35","10.000000000000001"]) expect(parseValue(key,v)).toBeNull();
  }
  for(const raw of [null,{},[],"", {...starts.tree,alpha:90},{...starts.river,beta:0},{kind:"tree",alpha:30,d:30}]) {
    expect(isReading(raw)).toBe(false);
    expect(()=>survey(raw as Reading,1)).toThrow();
  }
  for(const error of [NaN,Infinity,-1,3]) expect(()=>survey(starts.river,error)).toThrow();
  expect(aim(starts.tree,8,0).alpha).toBe(10);
  expect(aim(starts.river,-10,80)).toMatchObject({alpha:75});
  expect(aim(starts.river,60,100)).toMatchObject({beta:75});
  expect(aim(starts.river,60,NaN)).toEqual(starts.river);
  expect(aim(starts.river,20,20)).toMatchObject({alpha:45,beta:45});
  expect(aim(starts.tree,5,15)).toMatchObject({alpha:45});
  expect(parseValue("eye"," 1,570 ")).toBe(1.57);
  expect(matches("tram-do","","chieu cao cay")).toBe(true);
  expect(grade("tram-do","20")).toBe("correct");
});

test("station comparison keeps the target fixed and bounds finite even near instrument limits",()=>{
  for(const d of [5,100])for(const alpha of [10,45,75])for(const beta of [10,60,75]){
    for(const r of [{...starts.river,d,alpha,beta},{...starts.tree,d,alpha}]){
      const {h}=survey(r,2);
      for(const row of compareStations(r,2)) {
        expect(row.h).toBeCloseTo(h,10);
        expect(row.low).toBeLessThan(h);
        expect(row.high).toBeGreaterThan(h);
        expect(row.span).toBeCloseTo(row.high-row.low,11);
        expect(row.sight.d).toBe(r.d*row.factor);
      }
      expect(compareStations(r,0).every(v=>v.span===0)).toBe(true);
    }
  }
});

test("readings survive a round trip and CSV contains only measured data",()=>{
  let book:Entry[]=[];
  for(let i=5;i<=20;i++) book=record(book,{reading:{...starts.river,d:i},error:1});
  expect(book).toHaveLength(12);
  expect(book.at(-1)?.reading.d).toBe(9);
  book=record(book,book[2]!);
  expect(book[0]?.reading.d).toBe(18);
  expect(book[1]?.reading.d).toBe(20);
  expect(record([],book[0]!)).toHaveLength(1);
  expect(readBook(JSON.stringify(book))).toEqual(book);
  expect(readBook(JSON.stringify([...Array(15).fill(book[0]),...book]))).toEqual(book);
  expect(readBook("{")).toEqual([]);
  const mixed=readBook(JSON.stringify([null,{}, {reading:starts.tree,error:9},
    {reading:{...starts.tree,extra:"not a reading"},error:0.5},{reading:starts.river,error:1}]));
  expect(mixed).toEqual([{reading:starts.tree,error:0.5},{reading:starts.river,error:1}]);
  for(const vi of [true,false]){
    const csv=asCsv(mixed,vi).trim().split("\r\n");
    expect(csv.map(line=>line.split(",").length)).toEqual([9,9,9]);
    expect(csv[1]).toContain(",15,35,,1.5,0.5,");
    expect(csv[2]).toContain(",40,45,60,,1,");
    expect(Number(csv[2]?.split(",")[6])).toBeCloseTo(40*Math.sqrt(3)/(Math.sqrt(3)+1),5);
  }
});

test("six problems cover direct, inverse and line of sight, with consistent marking",()=>{
  const exact=[20,13.6,9*Math.sqrt(3),40/Math.sqrt(3),32,17.5];
  expect(missions).toHaveLength(exact.length);
  missions.forEach((task,i)=>{
    const truth=exact[i]!;
    expect(missionAnswer(task)).toBeCloseTo(truth,11);
    expect(score(task,truth.toFixed(2).replace(".",","))).toBe("correct");
    expect(score(task,"1")).toBe("wrong");
    expect(score(task,"")).toBe("invalid");
    expect(score(task,"1e1")).toBe("invalid");
  });
});

const press=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
const enter=(name:RegExp,value:string)=>fireEvent.change(screen.getByRole("textbox",{name}),{target:{value}});
test("field input, uncertainty, bilingual notebook and restore",()=>{
  const ui=render(<SurveyLab lang="vi"/>);
  expect(screen.getByText("CH ≈ 25,36 m")).toBeVisible();
  press("Nhập số đo"); enter(/ngang/,""); enter(/β/,"90"); press("Áp dụng số đo");
  expect(screen.getByRole("alert")).toHaveTextContent("Kiểm tra");
  expect(screen.getByRole("textbox",{name:/ngang/})).toHaveFocus();
  expect(screen.getByText("CH ≈ 25,36 m")).toBeVisible();
  enter(/ngang/,"40,4");enter(/β/,"45");press("Áp dụng số đo");
  expect(screen.getByText("CH ≈ 20,2 m")).toBeVisible();
  press("±2°");press("Ghi vào sổ");press("Ghi vào sổ");
  expect(screen.getByText(/Sổ thực địa · 1/)).toBeInTheDocument();
  press("Chiều cao cây");press("0°");press("Ghi vào sổ");
  ui.rerender(<SurveyLab lang="en"/>);
  expect(screen.getByText(/Exact angles/)).toBeVisible();
  fireEvent.click(screen.getByText(/Field notebook/));
  expect(screen.getByRole("link",{name:/CSV/})).toHaveAttribute("download","Ban-Toan-so-do.csv");
  const file=screen.getByRole("link",{name:/printable/}).getAttribute("href")!;
  expect(decodeURIComponent(file.split(",")[1]!)).toContain("40.4 m");
  press("Restore #2");
  expect(screen.getByText("CH ≈ 20.2 m")).toBeVisible();
  expect(screen.getByRole("button",{name:"±2°"})).toHaveAttribute("aria-pressed","true");
  expect(screen.getByRole("slider",{name:/angle β/})).toHaveValue("45");
  press("Reset");
  expect(screen.getByText("CH ≈ 25.36 m")).toBeVisible();
  ui.unmount();
  render(<SurveyLab lang="en"/>);
  expect(screen.getByText(/Field notebook · 2/)).toBeInTheDocument();
});

test("viewing answers doesn't earn progress and each accepted challenge persists",()=>{
  const ui=render(<SurveyLab lang="en"/>);
  press("6 challenges");
  press("Check");
  expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid","true");
  press("Show solution");
  expect(screen.getByText(/Solved · 0/)).toBeVisible();
  enter(/Answer/,"2");press("Check");
  expect(screen.getByRole("status")).toHaveTextContent("Try again");
  missions.forEach((m,i)=>{
    press("Challenge "+(i+1));
    enter(/Answer/,missionAnswer(m).toFixed(2));press("Check");
  });
  expect(screen.getByText(/All six/)).toBeVisible();
  ui.rerender(<SurveyLab lang="vi"/>);
  expect(screen.getByText(/Đã giải · 6/)).toBeVisible();
  ui.unmount();
  render(<SurveyLab lang="vi"/>);press("6 thử thách");
  expect(screen.getByText(/Đã giải · 6/)).toBeVisible();
});

test("notebook derives the same questions as the worksheet, both with and without error",()=>{
  for(const reading of [starts.tree,starts.river,{...starts.tree,alpha:75,eye:0,d:100},{...starts.river,alpha:10,beta:75,d:5}]) {
    for(const error of tolerances) {
      const tasks=fromEntry({reading,error});
      expect(tasks.map(t=>t.question)).toEqual(["measure",reading.kind==="tree"?"slope":"foot",...(error?["low","high"]:[])]);
      const theta=(a:number)=>a*Math.PI/180;
      const calculate=(delta:number)=>reading.kind==="tree"?
        reading.eye+reading.d*Math.tan(theta(reading.alpha+delta)):
        reading.d*Math.sin(theta(reading.alpha+delta))*Math.sin(theta(reading.beta+delta))/Math.sin(theta(reading.alpha+reading.beta+2*delta));
      const second=reading.kind==="tree"?Math.hypot(reading.d,calculate(0)-reading.eye):
        reading.d*Math.cos(theta(reading.alpha))*Math.sin(theta(reading.beta))/Math.sin(theta(reading.alpha+reading.beta));
      const ref=[calculate(0),second,calculate(-error),calculate(error)];
      tasks.forEach((task,i)=>{
        expect(missionAnswer(task)).toBeCloseTo(ref[i]!,9);
        expect(score(task,ref[i]!.toFixed(2))).toBe("correct");
        expect(relatedValue(task,ref[i]!.toFixed(2))).toBeNull();
      });
    }
  }
  expect(compareStations({...starts.tree,d:100},2).at(-1)?.inRange).toBe(false);
  expect(compareStations({...starts.river,alpha:75},2)[0]?.inRange).toBe(false);
});

test("recognises omitted eye level, horizontal vs sight distance and wrong bounds without marking good answers wrong",()=>{
  expect(relatedValue(missions[1]!,"12")).toBe("rise");
  expect(relatedValue(missions[1]!,"13,60")).toBeNull();
  expect(relatedValue(missions[3]!,"20")).toBe("horizontal");
  expect(relatedValue(missions[5]!,"19")).toBe("eye");
  const tasks=fromEntry({reading:starts.river,error:1});
  expect(relatedValue(tasks[1]!,"14,64")).toBe("otherFoot");
  expect(relatedValue(tasks[2]!,"25.36")).toBe("nominal");
  expect(relatedValue(tasks[3]!,"24.44")).toBe("otherBound");
  expect(relatedValue(tasks[3]!,"90°")).toBeNull();
});

test("custom rounds preserve answers on mode and language changes and never award standard progress",()=>{
  const ui=render(<SurveyLab lang="vi"/>);
  press("Ghi vào sổ");press("Luyện ngay");
  expect(screen.getByText("Đã giải · 0/4")).toBeVisible();
  expect(screen.getByRole("button",{name:"Luyện từ sổ"})).toHaveAttribute("aria-pressed","true");
  press("Xem lời giải");
  expect(screen.getByText("Đã giải · 0/4")).toBeVisible();
  enter(/Đáp số/,"25,36");press("Kiểm tra");press("Bài 2");
  enter(/Đáp số/,"14,64");press("Kiểm tra");
  expect(screen.getByRole("status")).toHaveTextContent(/BH/);
  press("6 thử thách");
  expect(screen.getByText("Đã giải · 0/6")).toBeVisible();
  enter(/Đáp số/,"20");press("Kiểm tra");
  ui.rerender(<SurveyLab lang="en"/>);
  press("Notebook practice");
  expect(screen.getByRole("textbox")).toHaveValue("14,64");
  enter(/Answer/,"25.36");press("Check");press("Challenge 3");
  enter(/Answer/,"25.36");press("Check");
  expect(screen.getByRole("status")).toHaveTextContent("before allowing for angle error");
  enter(/Answer/,"24,44");press("Check");press("Challenge 4");
  enter(/Answer/,"26.32");press("Check");
  expect(screen.getByRole("status")).toHaveTextContent("All tasks for this reading solved");
  expect(screen.getByText("Solved · 4/4")).toBeVisible();
  expect(localStorage.getItem("bt.survey.practice.v1")).toBe("[0]");
  press("Tree height");press("0°");press("Record");
  fireEvent.click(screen.getByText(/Field notebook/));press("Practice reading #1");
  expect(screen.getByText("Solved · 0/2")).toBeVisible();
  expect(document.querySelector("details.svBook")).not.toHaveAttribute("open");
  expect(screen.getByRole("textbox")).toHaveValue("");
  press("6 challenges");
  expect(screen.getByRole("textbox")).toHaveValue("20");
  expect(screen.getByText("Solved · 1/6")).toBeVisible();
});

test("printable sheets have corresponding numbered diagrams and separate solutions without network dependencies",()=>{
  const rows=[{reading:starts.tree,error:0},{reading:starts.river,error:1},{reading:starts.river,error:0},{reading:starts.tree,error:2}];
  for(const vi of [true,false]) {
    const page=new DOMParser().parseFromString(worksheet(rows,vi),"text/html");
    expect(page.documentElement.lang).toBe(vi?"vi":"en");
    expect(page.querySelectorAll("script,link,[src],[href],details[open]")).toHaveLength(0);
    expect(page.querySelectorAll('svg[role="img"]')).toHaveLength(4);
    const tasks=Array.from(page.querySelectorAll("main > article"));
    const answers=Array.from(page.querySelectorAll("details > article"));
    expect(answers).toHaveLength(4);
    expect(tasks).toHaveLength(4);
    tasks.forEach((task,i)=>{
      expect(task.querySelector("h2")?.textContent).toBe(answers[i]?.querySelector("h2")?.textContent);
      expect(task.textContent).not.toContain("≈");
    });
    expect(answers[0]?.textContent).toContain("AC = d / cos α");
    expect(answers[1]?.textContent).toContain(vi?"24,44–26,32 m":"24.44–26.32 m");
    expect(answers[2]?.textContent).toContain("AH = CH / tan α");
    expect(answers[1]?.textContent).toContain("AH = CH / tan α");
    expect(answers[3]?.textContent).toContain("AC = d / cos α");
  }
});

test("another tab's measurements and unsaved local readings survive the next record",()=>{
  const key="bt.survey.book.v1";
  const first={reading:starts.tree,error:1};
  render(<SurveyLab lang="en"/>);
  // A write in a second tab just before this tab's storage event.
  localStorage.setItem(key,JSON.stringify([first]));
  press("Record");
  expect(screen.getByText("Field notebook · 2/12")).toBeInTheDocument();
  const write=vi.spyOn(Storage.prototype,"setItem").mockImplementationOnce(()=>{throw Error("Full")});
  press("±2°");press("Record");
  expect(screen.getByText("Field notebook · 3/12")).toBeInTheDocument();
  write.mockRestore();
  const external=record(readBook(localStorage.getItem(key)!),{...first,error:0.5});
  localStorage.setItem(key,JSON.stringify(external));
  fireEvent(window,new StorageEvent("storage",{key,newValue:JSON.stringify(external)}));
  expect(screen.getByText("Field notebook · 4/12")).toBeInTheDocument();
  press("0°");press("Record");
  expect(readBook(localStorage.getItem(key)!)).toEqual([
    {reading:starts.river,error:0},{reading:starts.river,error:2},...external
  ]);
  expect(screen.queryByText(/Some readings are only/)).toBeNull();
});

test("live and frozen readings keep the selected task and response when switching languages",()=>{
  setLang("vi");
  const page=(lang:"vi"|"en")=><RouteContext.Provider value={{
    path:lang==="vi"?"/xuong-hinh":"/en/xuong-hinh",search:"",go:vi.fn(),replaceEdition:vi.fn()
  }}><StudyDesk><StudySurface id="tram-do" visible><SurveyLab lang={lang}/></StudySurface></StudyDesk></RouteContext.Provider>;
  const ui=render(page("vi"));
  press("Ghim hình để luyện · Bề rộng sông");
  press("AH (m)");
  enter(/Tính AH/,"25,36");
  press("Chấm bài");
  const pinned=within(document.querySelector<HTMLElement>(".figureStudy")!);
  expect(pinned.getByRole("status")).toHaveTextContent("Chính xác");
  ui.rerender(page("en"));
  expect(pinned.getByRole("textbox",{name:/Find AH/})).toHaveValue("25,36");
  expect(pinned.getByRole("status")).toHaveTextContent("Correct!");
  expect(pinned.getByText("AH (m) ≈ 25.36")).toBeInTheDocument();
  press("Freeze values");
  fireEvent.change(screen.getByRole("slider",{name:/Horizontal/}),{target:{value:"70"}});
  ui.rerender(page("vi"));
  expect(pinned.getByText("Bản ghim Bề rộng sông")).toBeVisible();
  expect(pinned.getByText(/d = 40 m/)).toBeVisible();
  expect(pinned.getByText("AH (m) ≈ 25,36")).toBeInTheDocument();
  expect(pinned.getByRole("textbox",{name:/Tính AH/})).toHaveValue("25,36");
  press("Tiếp tục cập nhật");
  expect(pinned.getByText(/d = 70 m/)).toBeVisible();
  expect(pinned.getByRole("textbox")).toHaveValue("");
  expect(pinned.queryByRole("status")).toBeNull();
});

test("storage denial keeps notebook usable and pin follows changes until frozen",()=>{
  setLang("en");
  vi.spyOn(Storage.prototype,"setItem").mockImplementation(()=>{throw Error("Unavailable")});
  render(<StudyDesk><StudySurface id="tram-do" visible><SurveyLab lang="en"/></StudySurface></StudyDesk>);
  press("Record");
  expect(screen.getByText("Saved for this session only.")).toBeVisible();
  press("Pin for practice · River width");
  const pinned=within(document.querySelector<HTMLElement>(".figureStudy")!);
  expect(pinned.getByText(/d = 40 m/)).toBeVisible();
  const slider=screen.getByRole("slider",{name:/Horizontal/});
  fireEvent.change(slider,{target:{value:"51"}});
  expect(pinned.getByText(/d = 51 m/)).toBeVisible();
  press("Freeze values");
  fireEvent.change(slider,{target:{value:"19"}});
  expect(pinned.getByText(/d = 51 m/)).toBeVisible();
  press("Close snapshot");
  press("6 challenges");enter(/Answer/,"20");press("Check");
  expect(screen.getByText(/New progress/)).toBeVisible();
});
