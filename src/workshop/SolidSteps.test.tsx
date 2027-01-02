import {fireEvent,render,screen} from "@testing-library/react";
import {test,expect} from "vitest";
import {SolidSteps} from "./SolidSteps.tsx";
import {buildSolid,initial,type Kind} from "./customSolidMath.ts";
import {faceValues} from "./solidFace.ts";
import {section} from "./planeSection.ts";

const kinds:Kind[]=["box","pyramid","prism","cylinder","cone","frustum"];
test.each(kinds)("construct proofs on %s",kind=>{
  const settings={...initial,kind,dx:9,dy:-4};
  const model=buildSolid(settings)!;
  const {container}=render(<SolidSteps model={model} settings={settings} vi={false}/>);
  fireEvent.click(screen.getByText(/Prove properties/));
  const click=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
  const lessons=model.round?["Generator length","Section ratio",...(kind==="frustum"?["Subtract two cones"]:[])]:["Space distance","Section ratio","Side face area"];
  for(const title of lessons){
    click(title);
    for(const slider of screen.queryAllByRole("slider"))fireEvent.change(slider,{target:{value:"75"}});
    if(title==="Section ratio"){
      click("q²");expect(screen.getByRole("status").textContent).toContain("Correct");
    }
    for(let k=1;k<=3;k++){
      click("Next proof step");
      expect(container.querySelectorAll("li")).toHaveLength(k);
      expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
    }
    const code=container.querySelector("pre")!.textContent!;
    expect(code.split("theorem ")).toHaveLength(2);
    expect(code).not.toMatch(/sorry|admit|#print|undefined/);
    click("Previous proof step");
    expect(container.querySelector("pre")).toBeNull();
  }
});
test.each(kinds)("check section areas and lateral faces for %s",kind=>{
  for(const b of [2,6,10])for(const n of [3,4,7,12]){
    const m=buildSolid({...initial,kind,b,n,dx:14,dy:-9})!;
    if(!m.round){
      const sum=Array.from({length:m.m},(_,i)=>faceValues(m,i).area).reduce((a,b)=>a+b,0);
      expect(sum).toBeCloseTo(m.lateral,8);
    }
    for(const t of [0,.2,.5,.9,1]){
      const q=1-t+t*(m.pointed?0:kind==="frustum"?b/initial.a:1);
      const cut=section(m,{tilt:0,azimuth:0,position:t})!;
      expect(cut.area).toBeCloseTo(m.area*q*q,8);
    }
  }
});
test.each([6,6.00001,10])("frustum with top radius %d",b=>{
  const settings={...initial,kind:"frustum" as const,b};
  const model=buildSolid(settings)!;
  const view=render(<SolidSteps settings={settings} model={model} vi={false}/>);
  fireEvent.click(screen.getByText("Subtract two cones"));
  for(let k=0;k<3;k++)fireEvent.click(screen.getByText("Next proof step"));
  expect(view.container.innerHTML).not.toMatch(/NaN|Infinity/);
  expect(view.container.textContent).toContain(b===6?"Equal radii":b<7?"outside the frame":"common apex");
});
