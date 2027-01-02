import {fireEvent,render,screen} from "@testing-library/react";
import {expect,test} from "vitest";
import {BoardSteps} from "./BoardSteps.tsx";

const points=[{name:"A",x:0,y:0},{name:"B",x:4,y:0},{name:"C",x:4,y:3},{name:"D",x:0,y:3}];
test.each([
  [3,"Midsegment","midline"],[3,"Three medians","centroid"],
  [3,"Perpendicular bisector","bisector"],[4,"Midpoint parallelogram","varignon"],[4,"Shared midpoint","bimedians"]
] as const)("step construction %i %s",(n,title,id)=>{
  const {container}=render(<BoardSteps points={points.slice(0,n)} scale={1} vi={false}/>);
  fireEvent.click(screen.getByText(/Construct step by step/));
  fireEvent.click(screen.getByText(title));
  for(let j=1;j<=3;j++){
    fireEvent.click(screen.getByText("Construct next step"));
    expect(container.querySelectorAll("li")).toHaveLength(j);
  }
  expect(container.querySelector("pre")?.textContent).toContain("theorem "+id+" (");
  expect(container.querySelector("pre")?.textContent).toContain("ring1");
  expect(container.querySelector("pre")?.textContent?.split("theorem ")).toHaveLength(2);
  expect(container.querySelector("pre")?.textContent).not.toContain("#print");
  if(id==="bisector"){
    fireEvent.change(screen.getByRole("slider"),{target:{value:"0"}});
    expect(container.textContent).toContain("PA ≈ 2 · PB ≈ 2");
  }
  fireEvent.click(screen.getByText("Previous step"));
  expect(container.querySelector("pre")).toBeNull();
  fireEvent.change(screen.getByRole("combobox"),{target:{value:"1"}});
  expect(container.querySelectorAll("li")).toHaveLength(0);
});
