import {BoardStudy} from "./BoardStudy.tsx";
import {segmentProof} from "./FigureProof.tsx";

import { test,expect } from "vitest";
import {render,screen,fireEvent} from "@testing-library/react";
import {setLang} from "../lib/store.ts";
import {polygonStudy,diskStudy,StudyDesk,StudyButton,StudySurface} from "./FigureStudy.tsx";
import {solidStudy} from "./solidStudy.ts";
import {construct,proofs,type Shape} from "./construction.ts";
import {SOLID_LABEL,type SolidKind} from "./solids.ts";

for(const kind of Object.keys(SOLID_LABEL) as SolidKind[])test("practice dimensions "+kind,()=>{
  const study=solidStudy(kind,{a:3,b:4,h:6},true)!;
  expect(study.tasks).toHaveLength(2);
  expect(study.tasks.every(([,value,formula])=>value>0 && !formula.includes("undefined"))).toBe(true);
  expect(solidStudy(kind,{a:0,b:4,h:6},true)).toBeNull();
});
for(const kind of Object.keys(proofs) as Shape[])test("practice outline "+kind,()=>{
  const d=construct(kind,{x:0,y:0},{x:6,y:0},{x:7,y:4})!;
  const poly=polygonStudy(kind,Array.from(d.outline,key=>d.points[key]!),true);
  expect(poly?.base?.area).toBeGreaterThan(0);
});
const points=[{x:0,y:0},{x:4,y:0},{x:4,y:4},{x:2,y:2},{x:0,y:4}];
test("concave boundary, reversal, bow tie and flat cases",()=>{
  expect(polygonStudy("P",points,true)?.base?.area).toBe(12);
  expect(polygonStudy("P",[...points].reverse(),false)?.base?.area).toBe(12);
  expect(polygonStudy("P",[points[0]!,points[2]!,points[1]!,points[4]!],true)).toBeNull();
  expect(polygonStudy("P",[points[0]!,points[0]!,points[1]!],true)).toBeNull();
  expect(diskStudy("O",0)).toBeNull();
});
test("snapshot turns a polygon into a prism, grades and resets after changing height",()=>{
  setLang("en");
  render(<StudyDesk><StudyButton data={polygonStudy("P",points,false)}/></StudyDesk>);
  fireEvent.click(screen.getByText(/Pin for practice/));
  fireEvent.click(screen.getByText(/right prism/));
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"36,00"}});
  fireEvent.click(screen.getByText("Check"));
  expect(screen.getByRole("status")).toHaveTextContent("Correct!");
  fireEvent.change(screen.getByRole("slider"),{target:{value:"4"}});
  expect(screen.getByRole("textbox")).toHaveValue("");
  fireEvent.click(screen.getByText("Close snapshot"));
  expect(screen.queryByRole("textbox")).toBeNull();
});

test("live pin keeps the chosen volume and height but resets stale grading",()=>{
  setLang("en");
  const view=(r:number,hidden=false)=><StudyDesk>
    <StudySurface id="disk" visible={!hidden}><StudyButton data={diskStudy("A",r)}/></StudySurface>
    <StudyButton data={diskStudy("B",99)}/>
  </StudyDesk>;
  const {rerender}=render(view(1));
  fireEvent.click(screen.getByText(/Pin for practice.*A/));
  fireEvent.click(screen.getByText(/V · cone/));
  fireEvent.change(screen.getByRole("slider"),{target:{value:"6"}});
  fireEvent.change(screen.getByRole("textbox"),{target:{value:"6.28"}});
  fireEvent.click(screen.getByText("Check"));
  expect(screen.getByRole("status")).toHaveTextContent("Correct!");
  rerender(view(2));
  expect(screen.getByRole("slider")).toHaveValue("6");
  expect(screen.getByRole("textbox")).toHaveValue("");
  expect(screen.getByText("V · cone ≈ 25.13")).toBeTruthy();
  fireEvent.click(screen.getByText("Freeze values"));
  rerender(view(3));
  expect(screen.getByText("r = 2")).toBeTruthy();
  fireEvent.click(screen.getByText("Resume updates"));
  expect(screen.getByText("r = 3")).toBeTruthy();
  rerender(view(4,true));
  expect(screen.getByText("r = 4")).toBeTruthy();
  expect(screen.getByText(/Pin for practice.*A/)).not.toBeVisible();
  fireEvent.click(screen.getByText("Freeze values"));
  rerender(view(6,true));
  expect(screen.getByText("r = 4")).toBeTruthy();
  fireEvent.click(screen.getByText("Resume updates"));
  expect(screen.getByText("r = 6")).toBeTruthy();
  rerender(view(4));
  expect(screen.getByText("r = 4")).toBeTruthy();
  rerender(view(0));
  expect(screen.queryByRole("textbox")).toBeNull();
  rerender(view(5));
  expect(screen.getByText("r = 5")).toBeTruthy();
});
test("exact decimal comparisons distinguish coincident, parallel and nearly perpendicular",()=>{
  expect(segmentProof(points,[1,2,2,3],true).join(" ")).toContain("⟂");
  expect(segmentProof(points,[1,2,2,1],true).join(" ")).toContain("trùng nhau");
  expect(segmentProof(points,[1,2,5,3],true).join(" ")).toContain("∥");
  expect(segmentProof([...points,{x:4.000000000001,y:4}],[1,2,2,6],true).join(" ")).toContain("không vuông góc");
  expect(segmentProof(points,[1,1,2,3],true)).toEqual([]);
  expect(segmentProof(points,[1,2,3,6],true)).toEqual([]);
});

test("pin distinguishes midpoint proof from accidental equality across tools",async()=>{
  setLang("en");
  const view=(linked:boolean,visible:boolean,x=2)=><StudyDesk>
    <StudySurface id="plane" visible={visible}>
      <BoardStudy points={[{name:"A",x:0,y:0},{name:"B",x:4,y:0},{name:"M",x,y:0}]}
        links={linked?[{shape:"mid",anchors:["A","B"],outputs:{M:"M"},sides:0}]:[]}
        segments={[{a:0,b:1}]} circles={[]} outlines={[]} scale={1} origin={{x:0,y:0}}/>
    </StudySurface>
  </StudyDesk>;
  const {rerender}=render(view(true,true));
  fireEvent.click(screen.getByText(/Pin for practice/));
  fireEvent.click(await screen.findByText("Reason from board constructions",{}, {timeout:5000}));
  fireEvent.change(await screen.findByLabelText("Relation to check"),{target:{value:"midpoint"}});
  expect(screen.getByText("Proved from the construction")).toBeTruthy();
  rerender(view(false,false));
  expect(screen.getByText("Numerical match only, no general proof")).toBeTruthy();
  rerender(view(false,false,3));
  expect(screen.getByText("Current measurements disagree")).toBeTruthy();
},10000);
