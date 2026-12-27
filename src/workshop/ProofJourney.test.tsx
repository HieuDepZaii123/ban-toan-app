import {expect,test,vi,afterEach} from "vitest";
import {fireEvent,screen,render} from "@testing-library/react";
import {setLang} from "../lib/store.ts";
import {LeanFigureCheck} from "./LeanFigureCheck.tsx";
import {WrittenProof} from "./WrittenProof.tsx";
import {examples,prepareExample,type Example} from "./theoremExamples.ts";
import {makeBoardRequest} from "./boardRequest.ts";
import {compareCertificate} from "./offlineLean.ts";
import {gradeWritten} from "./writtenProof.ts";
import type {FigureLink} from "./linkedFigures.ts";

const points=[{name:"A",x:0,y:0},{name:"B",x:8,y:0},{name:"C",x:2,y:4},{name:"M",x:4,y:0},{name:"N",x:1,y:2}];
const links:FigureLink[]=[{shape:"midline",anchors:["A","B","C"],outputs:{M:"M",N:"N"},sides:0}];
const goal={kind:"parallel" as const,names:[..."MNBC"]};
const grade=(s:string)=>gradeWritten(s,goal,points,links,true);
const intro="Theo cách dựng, M là trung điểm của AB. N là trung điểm AC vì cách dựng";
afterEach(()=>vi.unstubAllGlobals());

test("all examples match the exact statements previously checked by Lean",()=>{
  for(const id of Object.keys(examples) as Example[]){
    const {board,order}=prepareExample(id,{points:[],segs:[],links:[],circles:[]})!;
    const request=makeBoardRequest(examples[id][2],order.map(n=>board.points.find(p=>p.name===n)!),board.links,board.points);
    expect(compareCertificate(request).matched,id).toBe(true);
  }
});

test("offline comparisons reject free coincidences, wrong goals and altered points",()=>{
  const path=goal.names.map(n=>points.find(p=>p.name===n)!);
  const request=makeBoardRequest("parallel",path,links,points);
  expect(compareCertificate(request).matched).toBe(true);
  expect(compareCertificate({...request,links:[]}).matched).toBe(false);
  expect(compareCertificate({...request,kind:"equal"}).matched).toBe(false);
  expect(()=>compareCertificate({...request,path:path.map((p,i)=>i?p:{...p,x:4.0001})})).toThrow();
});

test("offline mode does not POST and invalidates the result after a move",async()=>{
  setLang("en");
  const fetch=vi.fn();
  vi.stubGlobal("fetch",fetch);
  const path=goal.names.map(n=>points.find(p=>p.name===n)!);
  const {rerender}=render(<LeanFigureCheck kind="parallel" path={path} links={links} points={points}/>);
  fireEvent.click(screen.getByText("Compare offline"));
  expect(await screen.findByText(/Matches a previously checked/)).toBeTruthy();
  expect(screen.getByRole("link")).toHaveAttribute("download","BanToan-parallel.lean");
  expect(fetch).not.toHaveBeenCalled();
  rerender(<LeanFigureCheck kind="parallel" path={path} links={[]}/>);
  expect(screen.queryByText(/Matches a previously checked/)).toBeNull();
});

test("paragraphs in Vietnamese or English, multiple separators and references",()=>{
  for(const s of [
    "Bước 1. "+intro+"; Vậy MN // BC theo định lý đường trung bình.",
    "Theo cách dựng, M, N lần lượt là trung điểm của AB, AC. Do đó, MN ∥ BC bởi vì định lí đường trung bình.",
    "M và N lần lượt là trung điểm của AB và AC theo cách dựng. Vì vậy MN // BC (đường trung bình).",
    "By construction, M and N are the midpoints of AB and AC, respectively. Thus MN is parallel to BC by the midpoint theorem.",
    "1) By construction, M is the midpoint of AB. 2. N is the midpoint of AC (construction) ⇒ Thus MN is parallel to BC by the midsegment theorem.",
    "M là trung điểm của BA vì phép dựng\nN là trung điểm AC do cách dựng. MN ∥ CB (đường trung bình)"
  ]){
    const r=grade(s);
    expect(r.lines).toHaveLength(3);
    expect(r.complete,s).toBe(true);
    expect(r.lines[2]?.from).toEqual([1,2]);
  }
});

test("bad, missing and future premises cannot be used, even on a fitting drawing",()=>{
  for(const s of [
    "MN ∥ BC theo đường trung bình. "+intro,
    "Theo cách dựng, N, M lần lượt là trung điểm của AB, AC. MN ∥ BC theo đường trung bình.",
    "M là trung điểm của AB vì nhìn hình. N là trung điểm AC vì cách dựng. MN // BC theo đường trung bình",
    intro+". MN ∥ BC vì bắc cầu",intro+". MN ∥ BC. Không rõ",
  ]) expect(grade(s).complete).toBe(false);
  expect(gradeWritten(intro+". MN ∥ BC theo đường trung bình",goal,points,[],true).complete).toBe(false);
  expect(gradeWritten(intro,goal,points.map(p=>p.name==="A"?{...p,x:0.01}:p),links,true).lines[0]?.valid).toBe(false);
});

test("moving an anchor invalidates feedback without erasing the proof",()=>{
  setLang("vi");
  const {rerender}=render(<WrittenProof points={points} links={links} goal={goal}/>);
  const text=intro+". MN ∥ BC theo đường trung bình.";
  fireEvent.change(screen.getByLabelText("Lời giải viết"),{target:{value:text}});
  fireEvent.click(screen.getByText("Chấm lời giải"));
  expect(screen.getByRole("status")).toHaveTextContent("hợp lệ");
  rerender(<WrittenProof points={points.map(p=>({...p,x:p.x+1}))} links={links} goal={goal}/>);
  expect(screen.getByLabelText("Lời giải viết")).toHaveValue(text);
  expect(screen.getByRole("status")).toHaveTextContent("chấm lại");
});

test("a true consequence is not a given, even when the solver can prove it",()=>{
  for (const text of ["MN ∥ BC vì giả thiết","Theo cách dựng, MN // BC","MN is parallel to BC by construction",
    "AM = MB by construction. "+intro+". MN ∥ BC theo đường trung bình"]) {
    const result=grade(text);
    expect(result.complete,text).toBe(false);
    expect(result.comments[0]).toContain("cần suy ra");
  }
  expect(grade(intro+". AM = MB theo định nghĩa trung điểm. MN ∥ BC theo đường trung bình").complete).toBe(true);
});

test("long supported work, visible limits, no partial grade on overflow",()=>{
  const lines=Array(65).fill("Theo cách dựng, M là trung điểm của đoạn thẳng AB").join("; ");
  expect(grade(lines+". "+intro+". MN ∥ BC theo đường trung bình").complete).toBe(true);
  expect(grade("a;".repeat(81)).lines).toHaveLength(0);
  setLang("vi");
  render(<WrittenProof points={points} links={links} goal={goal}/>);
  fireEvent.change(screen.getByLabelText("Lời giải viết"),{target:{value:"a".repeat(12001)}});
  fireEvent.click(screen.getByText("Chấm lời giải"));
  expect(screen.getByRole("status")).toHaveTextContent("12.000");
});

test("right angle to Pythagoras requires both correct legs",()=>{
  const tri=[points[0]!,points[1]!,{name:"C",x:8,y:-8}];
  const square:FigureLink[]=[{shape:"square",anchors:["A","B"],outputs:{C:"C"},sides:0}];
  const work="Góc ABC = 90° theo cách dựng. ";
  const check=(expr:string)=>gradeWritten(work+expr+" theo Pythagore",{kind:"pythagoras",names:[..."BAC"]},tri,square,true);
  expect(check("AB² + BC² = AC²").complete).toBe(true);
  expect(check("AB² + BC² = AB²").complete).toBe(false);
});

test("the written grader identifies the first missing side in the learner's language",()=>{
  setLang("vi");
  const board=[{name:"A",x:0,y:0},{name:"B",x:4,y:0},{name:"C",x:4,y:-4},{name:"D",x:0,y:-4}];
  const square:FigureLink[]=[{shape:"square",anchors:["A","B"],outputs:{C:"C",D:"D"},sides:0}];
  render(<WrittenProof points={board} links={square} goal={{kind:"congruent",names:[..."ABCCDA"]}}/>);
  fireEvent.change(screen.getByLabelText("Lời giải viết"),{target:{value:"AB = CD vì cách dựng\n△ABC ≅ △CDA theo CCC"}});
  fireEvent.click(screen.getByText("Chấm lời giải"));
  expect(screen.getByText(/Để dùng CCC.*BC = DA/)).toBeTruthy();
  expect(screen.getByRole("status")).toHaveTextContent("Chưa hoàn thành");
});
