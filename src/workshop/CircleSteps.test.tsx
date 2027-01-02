import {circleFrame,reverseChord} from "./circleFrame.ts";
import {render,fireEvent,screen} from "@testing-library/react";
import {expect,test} from "vitest";
import {CircleSteps} from "./CircleSteps.tsx";

test.each([
  ["Altitude to hypotenuse","altitude","AH × HB"],["Leg projection","projection","AC² = AB × AH"],
  ["Two area formulas","product","AB × CH"],["Chord of contact","contact","OP × OH"],
  ["Recover the chord","reverseChord","Exactly one"],
  ["Midpoint locus","locus","Circle with diameter OP"],
  ["Inscribed angle","thales","90°"],["Chord midpoint","chord","90°"],
  ["Two tangents","tangent","Equal"],["Intersecting chords","crossed","PA × PB"],
  ["Tangent and secant","secant","PA × PB"]
])("construct %s with proof and quiz",(label,id,choice)=>{
  const {container}=render(<CircleSteps center="Z" radius={3} vi={false}/>);
  const click=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
  fireEvent.click(screen.getByText(/Circle constructions/));
  click(label!);click(choice!);
  expect(screen.getByRole("status").textContent).toMatch(/Correct/);
  for(const slider of screen.getAllByRole("slider")){
    for(const end of ["min","max"])fireEvent.change(slider,{target:{value:slider.getAttribute(end)}});
  }
  for(let i=1;i<=3;i++){
    click("Draw next");
    expect(container.querySelectorAll("li")).toHaveLength(i);
    expect(container.innerHTML).not.toMatch(/NaN|Infinity/);
  }
  const proof=container.querySelector("pre")!.textContent!;
  expect(proof).toContain("theorem "+id+" ");
  expect(proof.split("theorem ")).toHaveLength(2);
  expect(proof).not.toMatch(/sorry|admit|#print/);
  click("Back one step");
  expect(container.querySelector("pre")).toBeNull();
  click("Draw next");click("Try again");
  expect(container.querySelectorAll("li")).toHaveLength(0);
});

test("inverse construction through P over a full revolution",()=>{
  for(const d of [.15,.5,.8])for(let a=0;a<=360;a++){
    const {A,B,M}=reverseChord(d,a);
    const F=circleFrame(d,((180-a+360)%360)/2);
    expect(M[0]).toBeCloseTo(F.M[0],11);
    expect(M[1]).toBeCloseTo(F.M[1],11);
    expect(Math.hypot(...A)).toBeCloseTo(1,10);
    expect(Math.hypot(...B)).toBeCloseTo(1,10);
    expect((A[0]+B[0])/2).toBeCloseTo(M[0],11);
    expect((A[1]+B[1])/2).toBeCloseTo(M[1],11);
    expect(Math.hypot(A[0]-d,A[1])+Math.hypot(B[0]-d,B[1])).toBeCloseTo(Math.hypot(A[0]-B[0],A[1]-B[1]),10);
  }
  for(const d of [0,1,-1,2])expect(()=>reverseChord(d,30)).toThrow();
});

test("switch directions at the endpoints",()=>{
  render(<CircleSteps center="Z" radius={3} vi={false}/>);
  const click=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
  fireEvent.click(screen.getByText(/Circle constructions/));
  click("Recover the chord");
  click("Return to the chord");
  expect((screen.getAllByRole("slider")[1] as HTMLInputElement).value).toBe("67.5");
  click("Keep M and reconstruct");
  for(const [choice,angle] of [["M = O","0"],["M = P","90"],["90°","45"]] as const){
    click(choice);click("Return to the chord");
    expect((screen.getAllByRole("slider")[1] as HTMLInputElement).value).toBe(angle);
    click("Keep M and reconstruct");
    expect(screen.getByRole("button",{name:choice}).getAttribute("aria-pressed")).toBe("true");
  }
});

test("midpoint path including O and P",()=>{
  for(const d of [.15,.5,.8]){
    for(let a=0;a<=180;a++){
      const {M}=circleFrame(d,a);
      expect(Math.hypot(M[0]-d/2,M[1])).toBeCloseTo(d/2,12);
      if(a%90===0)expect(M[0]).toBeCloseTo(a===90?d:0,12);
    }
  }
});

test("chord intersections, midpoint, power and orthogonality",()=>{
  for(let i=15;i<=80;i++)for(const d of [i/100,1+i/50])for(const t of [15,45,80]){
    const {A,B,M}=circleFrame(d,d<1?t:t/100*Math.asin(1/d)*180/Math.PI);
    expect(Math.hypot(...A)).toBeCloseTo(1,10);
    expect(Math.hypot(...B)).toBeCloseTo(1,10);
    expect((A[0]+B[0])/2).toBeCloseTo(M[0],10);
    expect((A[1]+B[1])/2).toBeCloseTo(M[1],10);
    expect(M[0]*(B[0]-A[0])+M[1]*(B[1]-A[1])).toBeCloseTo(0,10);
    expect(Math.hypot(A[0]-d,A[1])*Math.hypot(B[0]-d,B[1])).toBeCloseTo(Math.abs(d*d-1),10);
  }
});
