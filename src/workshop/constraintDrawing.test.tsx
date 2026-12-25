import {test,expect} from "vitest";
import {render,screen,fireEvent,within} from "@testing-library/react";
import {K12Library} from "./K12Library.tsx";
import {altitudeExample,constructText,drawingExamples,drawingLabels} from "./constraintDrawing.ts";
import {autoGeo,geoExamples} from "./autoGeo.ts";

test("altitudes, common point and both circles survive moving A",()=>{
  for(let t=20;t<=80;t++){
    const d=constructText(altitudeExample,t),p=d.points;
    expect(d.circles).toHaveLength(2);
    for(const [v,f] of [["A","D"],["B","E"],["C","F"]] as const){
      const u=p[v]!,q=p[f]!,h=p.H!;
      expect((q.x-u.x)*(h.y-u.y)-(q.y-u.y)*(h.x-u.x)).toBeCloseTo(0,9);
    }
    for(const {center,radius,auxiliary} of d.circles){
      for(const k of auxiliary?"BCEF":"ABC"){
        expect(Math.hypot(p[k]!.x-center.x,p[k]!.y-center.y)).toBeCloseTo(radius,9);
      }
    }
  }
  expect(autoGeo(altitudeExample).proved).toBe(true);
  expect(constructText(altitudeExample.replace("BCEF","BCDE")).proof).toBeUndefined();
  expect(constructText(altitudeExample.replace("nhọn","")).proof).toBeUndefined();
});
test("resolves out of order and draws the default midline",()=>{
  const d=constructText("Cho tam giác ABC. I là giao điểm AM và BN. N là trung điểm AC. M là trung điểm BC. G là trọng tâm ABC.");
  expect(d.points.I!.x).toBeCloseTo(d.points.G!.x);
  expect(d.points.I!.y).toBeCloseTo(d.points.G!.y);
  expect(constructText(geoExamples[0]!).segments).toContain("MN");
  expect(constructText(drawingExamples[1]!).fixed).toBe(true);
  expect(constructText(drawingExamples[2]!).points.P).toBeDefined();
});
test.each(["AB=1. AC=2. BC=3","M là trung điểm AN. N là trung điểm AM","M là trung điểm AX","A là trung điểm BC","AB=7","I là giao điểm AB và BA","Không hiểu"])("rejects %s",s=>{
  expect(()=>constructText("Cho tam giác ABC. "+s)).toThrow();
});
test("draws bisectors, medians, incenters and reflections with checked invariants",()=>{
  expect(drawingLabels).toHaveLength(drawingExamples.length);
  const tri=(s:string)=>constructText(s);
  // Phân giác: D chia BC theo AB/AC; A, I, D thẳng hàng và I cách đều ba cạnh.
  const bis=tri(drawingExamples[3]!);
  const {A,B,C,D,I}=bis.points as Record<string,{x:number;y:number}>;
  expect(Math.hypot(B!.x-D!.x,B!.y-D!.y)/Math.hypot(D!.x-C!.x,D!.y-C!.y))
    .toBeCloseTo(Math.hypot(A!.x-B!.x,A!.y-B!.y)/Math.hypot(A!.x-C!.x,A!.y-C!.y),9);
  expect((I!.x-A!.x)*(D!.y-A!.y)-(I!.y-A!.y)*(D!.x-A!.x)).toBeCloseTo(0,9);
  const line=[[A!,B!],[B!,C!],[C!,A!]].map(([u,v])=>Math.abs((v!.x-u!.x)*(I!.y-u!.y)-(v!.y-u!.y)*(I!.x-u!.x))/Math.hypot(v!.x-u!.x,v!.y-u!.y));
  expect(Math.max(...line)-Math.min(...line)).toBeCloseTo(0,9);
  expect(bis.circles.some(c=>!c.auxiliary&&Math.abs(Math.hypot(c.center.x-I!.x,c.center.y-I!.y))<1e-9)).toBe(true);
  // Đối xứng qua cạnh: trung điểm AD thuộc BC và AD vuông góc BC.
  const mir=tri(drawingExamples[4]!);
  const m={x:(mir.points.A!.x+mir.points.D!.x)/2,y:(mir.points.A!.y+mir.points.D!.y)/2};
  expect(Math.abs((mir.points.C!.x-mir.points.B!.x)*(m.y-mir.points.B!.y)-(mir.points.C!.y-mir.points.B!.y)*(m.x-mir.points.B!.x))).toBeCloseTo(0,9);
  expect((mir.points.D!.x-mir.points.A!.x)*(mir.points.C!.x-mir.points.B!.x)+(mir.points.D!.y-mir.points.A!.y)*(mir.points.C!.y-mir.points.B!.y)).toBeCloseTo(0,9);
  expect(mir.points.H).toBeDefined();
  // Ba trung tuyến đồng quy tại trọng tâm.
  const med=tri(drawingExamples[5]!);
  expect(med.segments).toEqual(expect.arrayContaining(["AM","BN","BC","AC","AG","BG"]));
  expect(med.circles.some(c=>["A","B","C"].every(k=>Math.hypot(med.points[k]!.x-c.center.x,med.points[k]!.y-c.center.y)-c.radius<1e-9))).toBe(true);
  const g={x:(med.points.A!.x+med.points.B!.x+med.points.C!.x)/3,y:(med.points.A!.y+med.points.B!.y+med.points.C!.y)/3};
  expect(med.points.G!.x).toBeCloseTo(g.x,9);
  expect(med.points.G!.y).toBeCloseTo(g.y,9);
  expect(Math.hypot(med.points.M!.x-(med.points.B!.x+med.points.C!.x)/2,med.points.M!.y-(med.points.B!.y+med.points.C!.y)/2)).toBeCloseTo(0,9);
  // Đối xứng qua trung điểm và trung tuyến đơn lẻ.
  const pm=tri("Cho tam giác ABC. M là trung điểm BC. D là điểm đối xứng của A qua M.");
  const am=tri("Cho tam giác ABC. BM là đường trung tuyến.");
  expect(Math.hypot(am.points.M!.x-(am.points.A!.x+am.points.C!.x)/2,am.points.M!.y-(am.points.A!.y+am.points.C!.y)/2)).toBeCloseTo(0,9);
  expect(pm.points.D!.x).toBeCloseTo(pm.points.B!.x+pm.points.C!.x-pm.points.A!.x,9);
  expect(pm.points.D!.y).toBeCloseTo(pm.points.B!.y+pm.points.C!.y-pm.points.A!.y,9);
  // Đề có số đo: trung tuyến và phân giác vẫn được kiểm chứng theo tỉ lệ.
  const num=tri("Cho tam giác ABC. AB = 5. AC = 6. BC = 7. D là chân đường phân giác từ A. Các đường trung tuyến AM, BN cắt nhau tại G.");
  expect(num.fixed).toBe(true);
  expect(Math.hypot(num.points.B!.x-num.points.D!.x,num.points.B!.y-num.points.D!.y)*num.base).toBeCloseTo(7*5/11,9);
});
test.each(["D là chân đường phân giác từ X","D là điểm đối xứng của A qua PQ","D là điểm đối xứng của A qua X",
  "M là trung điểm BC. AM là đường trung tuyến","Các đường trung tuyến AM cắt nhau tại G","M là trung điểm BC. AD là đường cao. AM là đường trung tuyến"])("rejects %s",s=>{
  expect(()=>constructText("Cho tam giác ABC. "+s)).toThrow();
});
test("draw, change geometry, prove and clear stale results",()=>{
  render(<K12Library/>);
  fireEvent.click(screen.getByText(/K–12/));
  fireEvent.click(screen.getByText("Ba đường cao"));
  const svg=screen.getByRole("img");
  expect(svg.querySelectorAll("path")).toHaveLength(3);
  const shape=svg.querySelector("polygon")!.getAttribute("points");
  fireEvent.change(screen.getByRole("slider"),{target:{value:"65"}});
  expect(svg.querySelector("polygon")!.getAttribute("points")).not.toBe(shape);
  fireEvent.click(screen.getByText("Tìm chứng minh"));
  expect(within(screen.getByTestId("proof")).getAllByText(/Thales đảo/).length).toBeGreaterThan(0);
  fireEvent.change(screen.getByLabelText("Đề hình học"),{target:{value:"Cho tam giác ABC. AB=1. BC=1. AC=3."}});
  expect(screen.queryByRole("img")).toBeNull();
  fireEvent.click(screen.getByText("Dựng hình từ đề"));
  expect(screen.getByRole("alert")).toHaveTextContent("không tạo thành");
});
