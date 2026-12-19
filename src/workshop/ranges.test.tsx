import { fireEvent, render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { setLang } from "../lib/store.ts";
import { coneOpening, roundValues } from "./roundValues.ts";
import { cubeOffset, section } from "./cubeGeometry.ts";
import { composite, distance } from "./composite.ts";
import { angleAt, foot } from "./plane.ts";
import { RoundLab } from "./RoundLab.tsx";
import { CubeLab } from "./CubeLab.tsx";
import { Composite } from "./Composite.tsx";
import { Studio } from "./Studio.tsx";
import { Theorems } from "./Theorems.tsx";
import { solidFormula } from "./solids.ts";
import { validDimension } from "./dimensions.ts";

test.each([[3, 6], [30, .5], [.5, 30], [30, 30]])("cone %s × %s keeps slant and arc length", (r, h) => {
  for (let i = 0; i <= 100; i++) {
    const { b, z, angle } = coneOpening(r, h, i / 100);
    expect(Math.hypot(b, z)).toBeCloseTo(Math.hypot(r, h), 9);
    expect(b * angle).toBeCloseTo(2 * Math.PI * r, 9);
  }
  expect(coneOpening(r, h, 0).angle).toBeCloseTo(2 * Math.PI);
  const flat = coneOpening(r, h, 1);
  expect(flat.z).toBeCloseTo(0);
  expect(flat.angle).toBeCloseTo(2 * Math.PI * r / Math.hypot(r, h));
  const { S } = roundValues(1, r, h, 1);
  expect(S).toBeCloseTo(Math.PI * r * r + flat.angle * flat.b ** 2 / 2);
});

test("draws the projected sector rather than a disk, restores decimal dimensions", () => {
  setLang("en");
  const { container } = render(<RoundLab />);
  const button = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  const slide = (name: RegExp, value: number) => fireEvent.change(screen.getByRole("slider", { name }), { target: { value } });
  button("Cone");
  slide(/Unfold/, 100);
  const points = container.querySelector("polygon")!.getAttribute("points")!.split(" ").map(pair => {
    const [x, y] = pair.split(",").map(Number);
    return { x: x!, y: y! };
  });
  expect(angleAt(points[1]!, points[0]!, points.at(-1)!)).toBeCloseTo(360 / Math.sqrt(5), 8);
  slide(/Radius/, .5);
  slide(/Height/, 30);
  button("Save round solid");
  slide(/Radius/, 13);
  button("Load round solid");
  expect(screen.getByRole("slider", { name: /Radius/ })).toHaveValue("0.5");
  expect(screen.getByRole("slider", { name: /Height/ })).toHaveValue("30");
  expect([0, .1, .51, 30.5, Infinity, NaN].some(validDimension)).toBe(false);
});

test("saved polyhedra accept the new bounds", () => {
  setLang("en");
  render(<Studio />);
  const edge = screen.getByRole("slider", { name: /Base edge/ });
  fireEvent.change(edge, { target: { value: .5 } });
  fireEvent.click(screen.getByText("Save solid"));
  fireEvent.change(edge, { target: { value: 30 } });
  expect(edge).toHaveValue("30");
  fireEvent.click(screen.getByText("Load solid"));
  expect(edge).toHaveValue("0.5");
});

test("negative slopes, parallel edges, tangent planes and central sections", () => {
  for (const k of [-10, -1, -.25, 0, .25, 1, 10]) {
    for (const f of [0, 1, 25, 50, 99, 100]) {
      const d = cubeOffset(k, f), points = section(k, d);
      if (f === 0 || f === 100) expect(points).toHaveLength(k === 0 ? 2 : 1);
      else expect(points.length).toBeGreaterThanOrEqual(3);
      for (const {p: [x, y, z], u, v} of points) {
        expect(x + y + k * z).toBeCloseTo(d);
        expect(Number.isFinite(u + v)).toBe(true);
      }
    }
  }
  expect(section(-1, cubeOffset(-1, 50))).toHaveLength(6);
  expect(section(0, 3)).toHaveLength(0);
});

test("updates the actual cube equation and labels zero-area cases", () => {
  setLang("en");
  render(<CubeLab />);
  const k = screen.getByLabelText(/Coefficient k/);
  fireEvent.change(k, {target:{value:-3}});
  expect(screen.getByText(/x \+ y − 3z = -0.5/)).toBeVisible();
  fireEvent.change(screen.getByLabelText(/Slice position/), {target:{value:0}});
  expect(screen.getByText("One vertex")).toBeVisible();
  fireEvent.change(k, {target:{value:0}});
  expect(screen.getByText("One edge")).toBeVisible();
  expect(screen.getByText(/x \+ y = 0/)).toBeVisible();
});

test("angle bisectors, medial triangle and Gergonne point for acute, right and obtuse triangles", () => {
  for (const x of [-2, 0, 4]) {
    const tri = {a:{x:0,y:0}, b:{x:10,y:0}, c:{x,y:7}};
    const fig = composite(tri);
    if (!fig.ok) throw Error();
    const vertices = [tri.a, tri.b, tri.c];
    for (let i = 0; i < 3; i++) {
      const v = vertices[i]!;
      expect(distance(foot(v, fig.angleFeet[i]!, fig.incenter), fig.incenter)).toBeLessThan(1e-7);
      expect(distance(foot(v, fig.touch[i]!, fig.gergonne), fig.gergonne)).toBeLessThan(1e-7);
      expect(distance(fig.midpoints[(i + 1) % 3]!, fig.midpoints[(i + 2) % 3]!)).toBeCloseTo(fig.sides[i]! / 2);
    }
  }
});

test("vertex keyboard controls, six coincident labels, degenerate triangles and local restore", () => {
  setLang("en");
  const {container} = render(<Composite />);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", {name}));
  click("Equilateral");
  click("Gergonne point T");
  click("Angle bisectors · incenter I");
  click("Medial triangle");
  expect(screen.getByText(/There is no unique Euler line/)).toBeVisible();
  const labels = [...container.querySelectorAll("svg text")].filter(el => !["A","B","C"].includes(el.textContent!));
  expect(new Set(labels.map(el => el.getAttribute("x") + "," + el.getAttribute("y"))).size).toBe(6);
  click("Save figure");
  const vertex = screen.getByRole("group",{name:/Vertex A/});
  fireEvent.keyDown(vertex, {key:"ArrowRight", shiftKey:true});
  expect(vertex).toHaveAttribute("aria-label", expect.stringContaining("130.000"));
  fireEvent.click(screen.getByText("Coordinates of A, B, C"));
  fireEvent.change(screen.getByLabelText("C y"), {target:{value:400}});
  expect(screen.getByText(/collinear/)).toBeVisible();
  expect(screen.queryByText("Cevians to the touchpoints")).toBeNull();
  click("Load figure");
  expect(screen.getByText("Cevians to the touchpoints")).toBeInTheDocument();
  expect(screen.getByText(/There is no unique Euler line/)).toBeVisible();
});

test("three perpendiculars can switch between perpendicular and oblique lines", () => {
  setLang("en");
  render(<Theorems />);
  fireEvent.change(screen.getByLabelText("Theorem"), {target:{value:6}});
  expect(screen.getByRole("status")).toHaveTextContent("u ⟂ AH");
  fireEvent.change(screen.getByLabelText(/Angle between/), {target:{value:180}});
  expect(screen.getByRole("status")).toHaveTextContent("= -4");
  fireEvent.change(screen.getByLabelText(/HS/), {target:{value:9}});
  expect(screen.getByRole("status")).toHaveTextContent("= -4");
  fireEvent.click(screen.getByText("Set perpendicular"));
  expect(screen.getByRole("status")).toHaveTextContent("u ⟂ AS");
});

test("half-unit dimensions preserve exact small volumes and mark recurring decimals", () => {
  const dims = {a: .5, b: .5, h: .5};
  expect(solidFormula("lap", dims)).toContain("=0{,}125");
  expect(solidFormula("lang", dims)).toContain("=0{,}0625");
  expect(solidFormula("chop", dims)).toContain("\\approx 0{,}0417");
});

test("cube reports approximate and exact offsets separately",()=>{
  setLang("en");
  render(<CubeLab/>);
  fireEvent.change(screen.getByLabelText(/Coefficient k/), {target:{value:1.25}});
  fireEvent.change(screen.getByLabelText(/Slice position/), {target:{value:41}});
  expect(screen.getByText(/1.25z ≈ 1.33/)).toBeVisible();
  expect(screen.getByText(/d = 1.3325/)).toBeVisible();
});

test("vertex keyboard slider exposes both coordinates and six native ranges",()=>{
  setLang("vi");
  render(<Composite/>);
  const vertex = screen.getByRole("slider",{name:"Đỉnh A"});
  fireEvent.keyDown(vertex,{key:"Home"});
  expect(vertex).toHaveAttribute("aria-valuenow","24");
  fireEvent.keyDown(vertex,{key:"ArrowUp",shiftKey:true});
  expect(vertex).toHaveAttribute("aria-valuetext","x 24.000, y 390.000");
  fireEvent.click(screen.getByText("Tọa độ A, B, C"));
  expect(screen.getAllByRole("slider",{name:/^[ABC] [xy]$/})).toHaveLength(6);
});

test("round-solid links omit unrelated parameters, drafts survive remounts and shared values take priority",()=>{
  setLang("en");
  history.replaceState(null,"","/xuong-hinh?khu=khoi&cong-cu=non&view=wide");
  const first = render(<RoundLab/>);
  expect(screen.getByText("Cone")).toHaveAttribute("aria-pressed","true");
  const radius = ()=>screen.getByRole("slider",{name:/Radius/});
  fireEvent.change(radius(),{target:{value:12}});
  const link = (screen.getByLabelText("Link to this figure") as HTMLInputElement).value;
  expect(link).not.toContain("view=");
  fireEvent.change(radius(),{target:{value:17}});
  first.unmount();
  history.replaceState(null,"","/xuong-hinh");
  const draft = render(<RoundLab/>);
  expect(radius()).toHaveValue("17");
  draft.unmount();
  history.replaceState(null,"",link);
  render(<RoundLab/>);
  expect(radius()).toHaveValue("12");
});

test("composite share restores layers and coordinates and rejects invalid data",()=>{
  setLang("en");
  const first = render(<Composite/>);
  fireEvent.click(screen.getByText("Equilateral"));
  fireEvent.click(screen.getByRole("button",{name:"Gergonne point T"}));
  const link = (screen.getByLabelText("Link to this figure") as HTMLInputElement).value;
  first.unmount();
  sessionStorage.clear();
  history.replaceState(null,"",link);
  const second = render(<Composite/>);
  expect(screen.getByText("Equilateral")).toHaveAttribute("aria-pressed","true");
  expect(screen.getByRole("button",{name:"Gergonne point T"})).toHaveAttribute("aria-pressed","true");
  second.unmount();
  history.replaceState(null,"",link.replace("hinh=120","hinh=9000"));
  render(<Composite/>);
  expect(screen.getByText("Acute")).toHaveAttribute("aria-pressed","true");
});

test("theorems use independent parameters with meaningful signs and endpoints",()=>{
  setLang("en");
  render(<Theorems/>);
  const select = (value:number)=>fireEvent.change(screen.getByLabelText("Theorem"),{target:{value}});
  select(3);
  fireEvent.change(screen.getByLabelText(/Angle A/),{target:{value:90}});
  expect(screen.getByText(/a ≈ 5/)).toBeVisible();
  select(8);
  fireEvent.change(screen.getByLabelText(/Height z/),{target:{value:-1}});
  expect(screen.getByText(/S ≈ 0/)).toBeVisible();
  select(9);
  fireEvent.change(screen.getByLabelText(/Height of B/),{target:{value:-4}});
  expect(screen.getByText(/d = 4/)).toBeVisible();
  select(3);
  expect(screen.getByLabelText(/Angle A/)).toHaveValue("90");
});
