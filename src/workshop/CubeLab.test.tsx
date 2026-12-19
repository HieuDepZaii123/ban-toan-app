import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { CubeLab } from "./CubeLab.tsx";
import { net, section } from "./cubeGeometry.ts";

test("cuts at vertices deduplicate and the central hexagon has six equal sides", () => {
  expect(section(1,1)).toHaveLength(3);
  expect(section(1,2)).toHaveLength(3);
  const hex = section(1,1.5);
  expect(hex).toHaveLength(6);
  hex.forEach(({u,v},i) => {
    const q = hex[(i+1)%6]!;
    expect(Math.hypot(u-q.u,v-q.v)).toBeCloseTo(Math.SQRT1_2);
  });
  for (const k of [.5,1,1.5,2,2.5,3]) for (let i=1;i<100;i++) {
    const d = (2+k)*i/100;
    const poly = section(k,d);
    expect([3,4,5,6]).toContain(poly.length);
    for (const {p:[x,y,z]} of poly) expect(x+y+k*z).toBeCloseTo(d);
  }
});

test("hinges preserve side lengths and unfold into six distinct flat squares", () => {
  for (const f of [0,.25,.5,.75,1]) {
    const faces = net(f);
    expect(faces[3]!.slice(2)).toEqual(faces[5]!.slice(0,2));
    for (const face of faces) face.forEach(([x,y,z],i) => {
      const [a,b,c] = face[(i+1)%4]!;
      expect(Math.hypot(x-a,y-b,z-c)).toBeCloseTo(1);
      if (f===1) expect(z).toBeCloseTo(0);
    });
  }
  expect(new Set(net(1).map(face=>face.map(p=>p.join()).sort().join("|"))).size).toBe(6);
});

test("explore all four sections, proof and net", () => {
  setLang("vi");
  render(<CubeLab/>);
  ["Tam giác","Tứ giác","Ngũ giác","Lục giác đều"].forEach((name,i)=>{
    fireEvent.click(screen.getByText((i+3)+" cạnh"));
    expect(screen.getByText(name)).toBeVisible();
  });
  fireEvent.click(screen.getByText(/Vì sao mặt cắt/));
  expect(screen.getByText(/Chứng minh với khối/)).toBeVisible();
  fireEvent.click(screen.getByText("Khai triển"));
  fireEvent.click(screen.getByText("Trải phẳng"));
  expect(screen.getByRole("slider")).toHaveValue("100");
});
