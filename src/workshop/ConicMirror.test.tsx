import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { LocusBoard } from "./LocusBoard.tsx";
import { optics, aimAtReceiver } from "./conicOptics.ts";
import { settings } from "./locus.ts";

const curves = ["ellipse","hyperbola","parabola"] as const;
test("rays obey focal, reflection and double-angle laws on the full slider grid", () => {
  let count = 0;
  for (const curve of curves) {
    const {min,max} = settings[curve];
    for (let c=min;c<=max;c++) for (const left of curve==="hyperbola" ? [false,true] : [false]) {
      for (let j=0;j<=1000;j++) {
        const aligned = optics(curve,c,j/1000,left,0);
        const [x,y] = aligned.m;
        const virtual = curve==="hyperbola";
        const focus = curve==="parabola" ? c : virtual && !left ? -c : c;
        const d = Math.hypot(focus-x,y);
        const direction = Math.atan2(-y,focus-x)+(virtual ? Math.PI : 0);
        for (let tilt=-15;tilt<=15;tilt++) {
          const a = optics(curve,c,j/1000,left,tilt);
          const turn = tilt*Math.PI/90;
          const error = Math.max(
            Math.abs(a.incidence-a.reflection),
            Math.abs(a.outgoing[0]-Math.cos(direction+turn)),
            Math.abs(a.outgoing[1]-Math.sin(direction+turn)),
            Math.abs(a.miss-d*Math.abs(Math.sin(turn))),
            Math.abs(a.distance-(virtual ? -1 : 1)*d*Math.cos(turn)),
          );
          if (!(error<1e-9)) throw Error([curve,c,left,j,tilt,error].join(", "));
          count++;
        }
      }
    }
  }
  expect(count).toBe(403403);
  for (const tilt of [NaN,16,-16,Infinity])
    expect(()=>optics("ellipse",3,0,false,tilt)).toThrow(RangeError);
  expect(()=>optics("parabola",0,.5,false,0)).toThrow(RangeError);
},15000);

test("each receiver is stationary, on the board and reachable by exactly one forward angle", () => {
  for (const curve of curves) {
    const shots = Array.from({length:31},(_,i)=>{
      const light = optics(curve,settings[curve].initial,curve==="ellipse" ? .36 : .84,false,i-15);
      const a = aimAtReceiver(curve,light);
      expect(Math.hypot(a.receiver[0]-light.m[0],a.receiver[1]-light.m[1])).toBeCloseTo(4,10);
      expect(Math.abs(a.receiver[0])).toBeLessThan(8.3);
      expect(Math.abs(a.receiver[1])).toBeLessThan(5.8);
      expect(a.miss).toBeCloseTo(4*Math.abs(Math.sin((a.turn-2*light.tilt)*Math.PI/180)),10);
      return {...a,tilt:light.tilt};
    });
    expect(shots.every(a=>a.receiver.join()===shots[0]!.receiver.join())).toBe(true);
    expect(shots.filter(a=>a.hit).map(a=>a.tilt)).toEqual([{ellipse:7,hyperbola:-9,parabola:11}[curve]]);
  }
});

test("experiment switching preserves the probe, mirror and three challenges separately", () => {
  const {rerender}=render(<LocusBoard lang="vi"/>);
  const click=(name:string)=>fireEvent.click(screen.getByRole("button",{name}));
  click("Thử điểm"); click("Bẫy làm tròn"); click("Gương và tia sáng"); click("+5°");
  expect(screen.getByText("Lệch hướng 10°")).toBeVisible();
  click("Ngắm đích");
  expect(screen.getAllByRole("slider")).toHaveLength(1);
  for (const value of [7,-9,11]) {
    expect(screen.getByRole("slider")).toHaveValue("0");
    fireEvent.change(screen.getByRole("slider"),{target:{value:String(value)}});
    expect(screen.getByRole("status")).toHaveTextContent("Trúng tâm B!");
    if (value !== 11) fireEvent.click(screen.getByRole("button",{name:/Thử tiếp/}));
  }
  expect(screen.getByText("Đã trúng tâm · 3/3")).toBeVisible();
  expect(screen.getByText("Chơi lại cả ba bài")).toBeVisible();
  click("Elip");
  expect(screen.getByRole("slider")).toHaveValue("7");
  click("Làm lại"); click("+1°");
  expect(screen.getByRole("status")).toHaveTextContent("Cách tâm B");
  click("Vẽ và thử điểm");
  expect(screen.getByRole("status")).toHaveTextContent("40001 ≠ 40000");
  click("Gương và tia sáng");
  rerender(<LocusBoard lang="en"/>);
  expect(screen.getByText("Deflection 10°")).toBeVisible();
  click("Align mirror"); click("Hyperbola"); click("Left branch");
  expect(screen.getByText("Extension through focus")).toBeVisible();
  click("Parabola");
  expect(screen.getByText("Ray through focus")).toBeVisible();
  click("Aim at B");
  expect(screen.getByRole("status")).toHaveTextContent("On target B!");
});
