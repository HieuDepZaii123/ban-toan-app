import { beforeEach, expect, test, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { setLang } from "../lib/store.ts";
import { PlaneShop } from "./PlaneShop.tsx";
import { clearPlaneDraft, planeBoardSvg, readPlaneDraft } from "./planeDraft.ts";
import { splitPolygon, missingDiagonals } from "./splitPolygon.ts";
import { diff, dot, polygon } from "./planarMeasures.ts";

const vertices = (coords:number[][]) => coords.map(([x,y],i)=>({x:x!,y:y!,name:String.fromCharCode(65+i)}));
const elbow = vertices([[0,0],[8,0],[8,3],[3,3],[3,7],[0,7]]);
test("cuts only internal diagonals in either orientation and keeps every foot on its base",()=>{
  const shapes = [
    elbow,
    vertices([[0,0],[6,0],[6,6],[3,3],[0,6]]),
    vertices([[0,0],[9,0],[9,7],[6,7],[6,2],[3,2],[3,7],[0,7]]),
    vertices([[0,0],[6,0],[3,2]]),
    vertices([[0,0],[5,0],[5,5],[0,5]]),
  ];
  for (const shape of shapes) for (const order of [shape,shape.slice().reverse()]) {
    for(let i=0;i<shape.length;i++) {
      const ring = order.slice(i).concat(order.slice(0,i));
      const split = splitPolygon(ring,2)!;
      expect(split.parts).toHaveLength(ring.length-2);
      expect(split.diagonals).toHaveLength(ring.length-3);
      expect(split.area).toBeCloseTo(polygon(shape,2).area!,9);
      for(const {a,b,c,h,base,height,area} of split.parts) {
        expect(area).toBeGreaterThan(0);
        expect(base*height/2).toBeCloseTo(area,9);
        expect(dot(diff(h,a),diff(h,b))).toBeLessThanOrEqual(1e-9);
        expect(dot(diff(h,c),diff(a,b))).toBeCloseTo(0,9);
      }
    }
  }
  const split = splitPolygon(elbow,1)!;
  expect(split.area).toBe(36);
  for(const [p,q] of split.diagonals) {
    expect((p.x+q.x)/2<=3 || (p.y+q.y)/2<=3).toBe(true);
  }
  const edges = missingDiagonals(split,elbow,[]);
  expect(edges).toHaveLength(3);
  expect(missingDiagonals(split,elbow,edges.map(({a,b})=>({a:b,b:a})))).toEqual([]);
});

test("never displays a breakdown for invalid boundaries or scales",()=>{
  for (const v of [[],elbow.slice(0,2),elbow.concat(elbow[0]!),
    vertices([[0,0],[2,2],[2,0],[0,2]]),vertices([[0,0],[1,0],[2,0]]),
    vertices([[NaN,1],[0,1],[1,1]])]) expect(splitPolygon(v,1)).toBeNull();
  expect(splitPolygon(elbow,0)).toBeNull();
});

beforeEach(()=>{
  clearPlaneDraft();
  vi.spyOn(HTMLCanvasElement.prototype,"getContext").mockReturnValue(null);
  setLang("en");
});
const click = (name:string) => fireEvent.click(screen.getByRole("button",{name}));
test("Vietnamese L example, preview, keep, undo, redo, export and restore",()=>{
  setLang("vi");
  const board=render(<PlaneShop/>);
  click("Chia tam giác");
  click("Thử hình chữ L");
  expect(board.container.querySelectorAll(".splitLayer polygon")).toHaveLength(4);
  expect(board.container.querySelector(".splitTotal")).toHaveTextContent("36 ô vuông");
  const parts = board.container.querySelectorAll(".splitParts button");
  fireEvent.click(parts[1]!);
  expect(parts[1]).toHaveAttribute("aria-pressed","true");
  expect(board.container.querySelector(".splitFormula")).toHaveTextContent("S2");
  expect(readPlaneDraft()!.segs).toHaveLength(6);
  click("Giữ đường chéo (3)");
  expect(readPlaneDraft()!.segs).toHaveLength(9);
  expect(screen.getByRole("button",{name:"Đã có các đường chéo"})).toBeDisabled();
  click("Hoàn tác");
  expect(readPlaneDraft()!.segs).toHaveLength(6);
  click("Làm lại");
  click("Chia tam giác");
  expect(board.container.querySelector(".splitLayer")).toBeNull();
  board.unmount();
  render(<PlaneShop/>);
  const d = readPlaneDraft()!;
  expect(d.segs).toHaveLength(9);
  expect(d.outlines).toHaveLength(1);
  const svg=planeBoardSvg(d,{view:{x:0,y:0,zoom:1},width:320,height:420,origin:d.origin,scale:d.scale,axes:false,gridInterval:1});
  expect(svg.match(/<line /g)).toHaveLength(9);
});

test("switches outlines, follows a dragged vertex and hides an invalid split until undo",()=>{
  const {container} = render(<PlaneShop/>);
  const canvas=container.querySelector("canvas")!;
  const tap=(clientX:number,clientY:number)=>fireEvent.pointerDown(canvas,{clientX,clientY});
  click("Custom shape");
  tap(48,48);tap(192,48);tap(192,192);tap(120,120);tap(48,192);click("Close polygon");
  tap(48,48);tap(192,48);tap(120,24);click("Close polygon");
  click("Split into triangles");
  expect(container.querySelector(".splitTotal")).toHaveTextContent("3 square units");
  fireEvent.change(screen.getByRole("combobox",{name:"Choose polygon"}),{target:{value:"1"}});
  expect(container.querySelector(".splitTotal")).toHaveTextContent("27 square units");
  click("Drag");
  function drag(y:number,to:number){
    tap(120,y);fireEvent.pointerMove(canvas,{clientX:120,clientY:to});fireEvent.pointerUp(canvas);
  }
  drag(120,144);
  expect(container.querySelector(".splitTotal")).toHaveTextContent("30 square units");
  drag(144,192);
  expect(container.querySelector(".splitLayer")).toBeNull();
  expect(screen.getByText(/Cannot split this shape/)).toBeVisible();
  click("Undo");
  expect(container.querySelector(".splitTotal")).toHaveTextContent("30 square units");
});
