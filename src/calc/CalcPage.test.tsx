import { expect, test, vi } from "vitest";
import { fireEvent } from "@testing-library/react";
import { renderAt } from "../test/render.tsx";
import { CalcPage } from "./CalcPage.tsx";

vi.mock("../labs/Graph.tsx", () => ({Graph: () => null}));

test("keypad selection, wrapping, reuse and sample guard", () => {
  const view = renderAt("/may-tinh", <CalcPage />);
  const input = view.container.querySelector<HTMLInputElement>("#may-tinh input")!;
  const output = view.container.querySelector(".calc-result")!;
  const group = view.container.querySelector("#may-tinh select")!;
  const type = (value: string) => fireEvent.change(input, {target:{value}});
  const run = () => fireEvent.keyDown(input, {key:"Enter"});
  fireEvent.change(group, {target:{value:"2"}});
  type("5,2");
  input.select();
  fireEvent.click(view.getByText("nCr"));
  expect(input.value).toBe("ncr(5,2)");
  run();
  expect(output.textContent).toBe("10");
  type("Ans*15%");
  run();
  expect(output.textContent).toBe("1.5");
  fireEvent.change(group, {target:{value:"3"}});
  type("stdev(7)");
  run();
  expect(output.classList.contains("is-error")).toBe(true);
  type("1,2,3");
  input.select();
  fireEvent.click(view.getByText("mean"));
  run();
  expect(output.textContent).toBe("2");
});

test("store, plot, reload, trace and clear a register", () => {
  localStorage.clear();
  let view = renderAt("/may-tinh", <CalcPage />);
  const input = () => view.container.querySelector<HTMLInputElement>("#may-tinh input")!;
  function run(value: string) {
    fireEvent.change(input(), {target:{value}});
    fireEvent.keyDown(input(), {key:"Enter"});
  }
  run("-3");
  fireEvent.click(view.getByText("Lưu Ans"));
  run("M^2");
  expect(view.container.querySelector(".calc-result")?.textContent).toBe("9");
  const f = () => view.container.querySelector<HTMLInputElement>("#calc-plot input")!;
  fireEvent.change(f(), {target:{value:"M*x"}});
  view.unmount();
  view = renderAt("/may-tinh", <CalcPage />);
  expect(f().value).toBe("M*x");
  expect(view.container.querySelectorAll("#calc-plot tbody tr")).toHaveLength(11);
  const row = view.container.querySelectorAll("#calc-plot tbody tr")[7]!;
  expect(row.children[1]?.textContent).toBe("-6");
  fireEvent.click(row.querySelector("button")!);
  fireEvent.click(view.getByText("B"));
  fireEvent.click(view.getByText("f(x) → B"));
  run("B+M");
  expect(view.container.querySelector(".calc-result")?.textContent).toBe("-9");
  fireEvent.click(view.getByText("Xóa ô B"));
  run("B");
  expect(view.container.querySelector(".calc-result")?.textContent).toContain("trống");
});

for (const en of [false, true]) {
  test("calculator guide examples " + (en ? "EN" : "VI"), () => {
    localStorage.clear();
    const view = renderAt(en ? "/en/may-tinh" : "/may-tinh", <CalcPage />);
    const guide = view.getByText(en ? "Scientific calculator guide" : "Hướng dẫn sử dụng máy tính khoa học").parentElement!;
    expect(guide.querySelectorAll("details")).toHaveLength(8);
    const input = view.container.querySelector<HTMLInputElement>("#may-tinh input")!;
    for (const mode of ["DEG", "RAD"]) {
      fireEvent.click(view.getByText(mode));
      const examples = guide.querySelectorAll("button");
      expect(examples).toHaveLength(17);
      expect(guide.textContent).toContain(mode === "DEG" ? "sin(30) = 0.5" : "sin(pi/6) = 0.5");
      for (const example of examples) {
        const [expr, expected] = example.textContent!.split(" = ");
        fireEvent.click(guide.querySelector("summary")!);
        example.closest("details")!.open = true;
        fireEvent.click(example);
        expect(guide.hasAttribute("open")).toBe(false);
        expect(document.activeElement).toBe(input);
        expect(input.value).toBe(expr);
        fireEvent.keyDown(input, {key:"Enter"});
        expect(view.container.querySelector(".calc-result")?.textContent).toBe(expected!.replace("−","-"));
      }
    }
  });
}

test("advanced calculator solves a quadratic and keeps the basic keypad separate", () => {
  localStorage.clear();
  const view = renderAt("/may-tinh", <CalcPage />);
  fireEvent.click(view.getByRole("button", {name: "Phương trình, thống kê và giải tích"}));
  expect(view.container.querySelector("#may-tinh-nang-cao")).toBeTruthy();
  fireEvent.click(view.getByRole("tab", {name: "Phương trình"}));
  const out = view.container.querySelector(".calc-out")!;
  expect(out.textContent).toMatch(/2/);
  expect(out.textContent).toMatch(/3/);
  fireEvent.click(view.getByRole("button", {name: "Máy tính và đồ thị"}));
  expect(view.container.querySelector("#may-tinh-nang-cao")).toBeNull();
  expect(view.container.querySelector("#may-tinh input")).toBeTruthy();
});
