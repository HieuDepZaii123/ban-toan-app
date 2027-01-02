import {fireEvent,render,screen} from "@testing-library/react";
import {expect,test,vi} from "vitest";
import {TransformSteps} from "./TransformSteps.tsx";
import {maps,mapPolygon,sameBoundary} from "./mapPolygon.ts";
import {polygon,distance} from "./planarMeasures.ts";
const pts=[{name:"A",x:2,y:3},{name:"B",x:10,y:3},{name:"C",x:6,y:5},{name:"D",x:2,y:9}];
test.each(maps)("concave shape under %s",id=>{
  const original=polygon(pts,2);
  const out=mapPolygon(pts,pts[0]!,id,id==="turn"?90:-2,1,2);
  const copy=polygon(out,2);
  expect(copy.area).toBeCloseTo(original.area!*(id==="dilation"?4:1));
  if(id!=="shear")expect(copy.perimeter).toBeCloseTo(original.perimeter!*(id==="dilation"?2:1));
  if(id==="turn")expect(out[1]!.y).toBeCloseTo(-5);
  if(id==="shift")expect(out[0]).toEqual({x:-2,y:1});
  if(id==="mirror")expect(out[3]!.y).toBe(-3);
  if(id==="shear")expect(distance(out[0]!,out[3]!)).toBeGreaterThan(6);
});
test("cyclically reversed boundary",()=>{
  expect(sameBoundary(pts,[pts[1]!,pts[0]!,pts[3]!,pts[2]!])).toBe(true);
});
test("proof steps, prediction, zero factor and independent copy",()=>{
  const insert=vi.fn();
  const {container}=render(<TransformSteps points={pts} scale={2} vi={false} insert={insert}/>);
  fireEvent.click(screen.getByText(/Transform a polygon/));
  for(const [k,title] of ["Translation","Rotation","Horizontal reflection","Dilation","Horizontal shear"].entries()){
    fireEvent.click(screen.getByText(title));
    for(let i=1;i<=3;i++){
      fireEvent.click(screen.getByText("Reveal next step"));
      expect(container.querySelectorAll("li")).toHaveLength(i);
    }
    expect(container.querySelector("pre")?.textContent).toContain("theorem "+maps[k]+" (");
    fireEvent.click(screen.getByText("Back one step"));
    expect(container.querySelectorAll("li")).toHaveLength(2);
  }
  fireEvent.click(screen.getByText("Dilation"));
  fireEvent.click(screen.getByText("k²"));
  expect(screen.getByRole("status").textContent).toMatch(/Correct/);
  fireEvent.change(screen.getByRole("slider"),{target:{value:"0"}});
  expect(screen.queryByText(/Add independent/)).toBeNull();
  fireEvent.change(screen.getByRole("slider"),{target:{value:"-2"}});
  fireEvent.click(screen.getByText(/Add independent/));
  expect(polygon(insert.mock.calls[0]![0],2).area).toBeCloseTo(4*polygon(pts,2).area!);
});
