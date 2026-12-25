import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { GradeDesk } from "../grades/GradeDesk.tsx";
import { RouteProvider } from "../lib/route.tsx";
import { flushSave, getData, load, resetStore, setLang, writeParams } from "../lib/store.ts";
import { studiesFor } from "../research/index.ts";
import { KnowledgeRead } from "../topic/KnowledgeRead.tsx";
import { Research } from "../topic/Research.tsx";
import { TopicDesk } from "../topic/TopicDesk.tsx";
import { simulations } from "./catalog.ts";
import { Experiment, SimulationShelf } from "./Experiment.tsx";
import ResearchDiagram from "./ResearchDiagram.tsx";

function motion(reduce: boolean) {
  vi.stubGlobal("matchMedia", () => ({ matches: reduce, addEventListener() {}, removeEventListener() {} }));
}

beforeEach(() => {
  motion(false);
  vi.stubGlobal("ResizeObserver", class { observe() {} disconnect() {} unobserve() {} });
  vi.stubGlobal("IntersectionObserver", class { observe() {} disconnect() {} unobserve() {} });
});

function field(name: string, value: number) {
  fireEvent.change(screen.getByRole("slider", { name }), { target: { value: String(value) } });
}

test("a pin compares results, restores the full state and resets independently of research", () => {
  writeParams("derivative", { x: -1 });
  render(<Experiment id="derivative"/>);
  fireEvent.click(screen.getByRole("button", { name: "Ghim kết quả" }));
  field("Cạnh giấy L", 24);
  field("Cạnh cắt x", 4);
  expect(screen.getByText("1024 cm³")).toBeVisible();
  expect(screen.getByText("Đã ghim · 337,5 cm³")).toBeVisible();
  expect(screen.getByText("Đã đạt mục tiêu")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Dùng lại" }));
  expect(screen.getByRole("slider", { name: "Cạnh giấy L" })).toHaveValue("18");
  fireEvent.click(screen.getByRole("button", { name: "Mất đáy" }));
  expect(screen.getByText("0 cm³")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Đặt lại" }));
  expect(screen.queryByText("Dùng lại")).toBeNull();
  expect(getData().params["sim:derivative"]).toEqual({ side: 18, x: 1.5 });
  expect(getData().params.derivative).toEqual({ x: -1 });
});

test("a ten-frame never exceeds 10, even with stale storage, and single stepping respects reduced motion", () => {
  motion(true);
  writeParams("sim:add", { a: 500, b: 42 });
  render(<Experiment id="add"/>);
  const b = screen.getByRole("slider", { name: "Hình vuông" });
  expect(b).toBeDisabled();
  expect(b).toHaveValue("0");
  expect(screen.queryByRole("button", { name: "Chạy" })).toBeNull();
  const step = screen.getByRole("button", { name: "Tiến một bước" });
  expect(step).toBeDisabled();
  field("Chấm tròn", 8);
  expect(b).toHaveAttribute("max", "2");
  fireEvent.click(step);
  expect(b).toHaveValue("1");
  field("Hình vuông", 2);
  field("Chấm tròn", 9);
  expect(b).toHaveValue("1");
  expect(screen.getByRole("img")).toHaveAccessibleName(/9 chấm và 1 hình vuông/);
});

test("play, pause, resume and unmount cancel pending animation frames", () => {
  let serial = 0;
  const queue = new Map<number, FrameRequestCallback>();
  vi.stubGlobal("requestAnimationFrame", (f: FrameRequestCallback) => { queue.set(++serial, f); return serial; });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => queue.delete(id));
  const tick = (time: number) => act(() => {
    const callbacks = Array.from(queue.values());
    queue.clear();
    callbacks.forEach(cb => cb(time));
  });
  const page = render(<Experiment id="mean"/>);
  const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
  click("Chạy");
  tick(100);
  tick(2850);
  expect(screen.getByRole("slider")).toHaveValue("4");
  click("Tạm dừng");
  expect(queue.size).toBe(0);
  expect(getData().params["sim:mean"]?.shift).toBe(4);
  click("Tiếp tục");
  tick(3000);
  tick(6000);
  expect(screen.getByRole("slider")).toHaveValue("8");
  expect(getData().params["sim:mean"]?.shift).toBe(8);
  expect(queue.size).toBe(0);
  click("Chạy");
  expect(queue.size).toBe(1);
  page.unmount();
  expect(queue.size).toBe(0);
});

test("sample streams can be replayed, resampled and restored from a saved snapshot", () => {
  setLang("en");
  const first = render(<Experiment id="probability"/>);
  fireEvent.click(screen.getByRole("button", { name: "At least one six" }));
  field("Rolls", 500);
  expect(screen.getByText(/P = 1\/11/)).toBeVisible();
  const saved = screen.getByRole("img").innerHTML;
  fireEvent.click(screen.getByRole("button", { name: "Pin results" }));
  fireEvent.click(screen.getByRole("button", { name: "Resample" }));
  expect(screen.getByRole("img").innerHTML).not.toBe(saved);
  fireEvent.click(screen.getByRole("button", { name: "Restore" }));
  expect(screen.getByRole("img").innerHTML).toBe(saved);
  flushSave();
  const state = load(localStorage.getItem("ban-toan"));
  first.unmount();
  resetStore(state);
  render(<Experiment id="probability"/>);
  expect(screen.getByRole("img").innerHTML).toBe(saved);
  expect(screen.getByRole("slider", { name: "Rolls" })).toHaveValue("500");
  expect(screen.getByRole("button", { name: "At least one six" })).toHaveAttribute("aria-pressed", "true");
});

test("switching panels clears the pin, preserves settings and wraps at both ends of the catalog", () => {
  const change = vi.fn();
  const page = render(<SimulationShelf id="add" onSelect={change}/>);
  expect(screen.getAllByRole("option")).toHaveLength(simulations.length);
  fireEvent.click(screen.getByRole("button", { name: "Mô phỏng trước" }));
  expect(change).toHaveBeenLastCalledWith(simulations.at(-1)?.id);
  fireEvent.click(screen.getByRole("button", { name: "Ghim kết quả" }));
  field("Chấm tròn", 4);
  page.rerender(<SimulationShelf id={simulations.at(-1)!.id} onSelect={change}/>);
  expect(screen.queryByRole("button", { name: "Dùng lại" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Mô phỏng tiếp theo" }));
  expect(change).toHaveBeenLastCalledWith("add");
  page.rerender(<SimulationShelf id="add" onSelect={change}/>);
  expect(screen.getByRole("slider", { name: "Chấm tròn" })).toHaveValue("4");
});

test("the English grade route opens a matching simulation and returns to the lesson", async () => {
  window.history.replaceState(null, "", "/en/kien-thuc/8/binh-phuong-tong");
  render(<RouteProvider><GradeDesk/></RouteProvider>);
  const link = await screen.findByRole("link", { name: /Simulate.*square of a sum/i }, { timeout: 5000 });
  expect(link).toHaveAttribute("href", "/en/kien-thuc/8/binh-phuong-tong?tab=mo-phong");
  fireEvent.click(link);
  expect(await screen.findByRole("combobox", { name: "Choose a simulation" })).toHaveValue("quadratic");
  fireEvent.click(screen.getByRole("link", { name: "Back to lesson" }));
  expect(window.location.search).toBe("");
  expect(window.location.pathname).toBe("/en/kien-thuc/8/binh-phuong-tong");
  expect(screen.getByRole("link", { name: /Simulate.*square of a sum/i })).toBeVisible();
});

test("a university sheet embeds the experiment and links to the full tab without losing the English route", async () => {
  window.history.replaceState(null, "", "/en/t/linear-algebra");
  render(<RouteProvider><TopicDesk id="linear-algebra"/></RouteProvider>);
  // Wait for the lazy panel without recomputing every heading in the lesson on each mutation.
  const title = "Transform a square with a matrix";
  const heading = await screen.findByText(title, { selector: ".sim-embedded h2" }, { timeout: 10000 });
  expect(heading).toHaveRole("heading");
  expect(heading).toHaveAccessibleName(title);
  expect(heading).toBeVisible();
  const link = screen.getByRole("link", { name: "Simulate" });
  expect(link).toHaveAttribute("href", "/en/t/linear-algebra?tab=mo-phong");
  fireEvent.click(link);
  expect(await screen.findByRole("combobox")).toHaveValue("linear-algebra");
  expect(link).toHaveAttribute("aria-current", "page");
  expect(screen.queryByText("No interactive figure yet")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Focus" }));
  expect(screen.getByRole("combobox")).toHaveValue("linear-algebra");
  expect(window.location.search).toBe("?tab=mo-phong");
});

test("the conditional probability section contains the dice link", async () => {
  render(<RouteProvider><KnowledgeRead topicId="probability"/></RouteProvider>);
  const summary = await screen.findByText(/Xác suất có điều kiện và quy tắc nhân/);
  fireEvent.click(summary);
  const link = within(summary.closest("details")!).getByRole("link", { name: /Mô phỏng.*xúc xắc/ });
  expect(link).toHaveAttribute("href", "/t/probability?tab=mo-phong");
});

test("all ten guided diagrams follow the current control without writing to the notebook", () => {
  const ids = ["linear-algebra", "calculus-advanced", "probability-advanced", "thong-ke", "distributions"];
  const studies = ids.flatMap(studiesFor);
  expect(studies).toHaveLength(10);
  for (const study of studies) {
    const page = render(<ResearchDiagram studyId={study.id} values={study.preset}/>);
    const chart = screen.getByRole("img");
    const before = chart.getAttribute("aria-label");
    expect(before).toBeTruthy();
    const key = study.controls![0]!;
    page.rerender(<ResearchDiagram studyId={study.id} values={{ ...study.preset, [key]: study.preset[key]! + (key === "p" || key === "r" ? .1 : 1) }}/>);
    expect(screen.getByRole("img").getAttribute("aria-label")).not.toEqual(before);
    page.unmount();
  }
  expect(getData().params).toEqual({});
});

test("the statistics investigation draws the same transformed sample that it records", async () => {
  window.history.replaceState(null, "", "/t/thong-ke?tab=nc&n=thong-ke-r-scale");
  render(<RouteProvider><Research topicId="thong-ke" Lab={() => <p>Free-form lab</p>}/></RouteProvider>);
  const diagram = await screen.findByRole("img", { name: /Dãy mới 1 · 2 · 3 · 4 · 5/ });
  expect(screen.queryByText("Free-form lab")).toBeNull();
  field("s", -2);
  expect(diagram).toHaveAccessibleName(/−2 · −4 · −6 · −8 · −10.*trung bình −6.*Phương sai 8/);
  fireEvent.click(screen.getByRole("button", { name: /^Ghi/ }));
  expect(Object.values(getData().studies)[0]?.rows[0]).toMatchObject({ s: -2, mean: -6, variance: 8 });
});

test("the partial sum on the diagram stays distinct from the recorded series limit", async () => {
  window.history.replaceState(null, "", "/t/calculus-advanced?tab=nc&n=ca-r-geom");
  render(<RouteProvider><Research topicId="calculus-advanced" Lab={null}/></RouteProvider>);
  const diagram = await screen.findByRole("img", { name: /20 số hạng đầu/ });
  field("r", 0.9);
  expect(diagram).toHaveAccessibleName(/8,7842.*giới hạn 10/);
  fireEvent.click(screen.getByRole("button", { name: /^Ghi/ }));
  expect(Object.values(getData().studies)[0]?.rows[0]?.sum).toBeCloseTo(10, 10);
});

test("the English distribution diagram separates zero successes from at least one", () => {
  setLang("en");
  const chart = render(<ResearchDiagram studyId="pa-r-at-least-one" values={{ p: 0.5 }}/>);
  expect(screen.getByRole("img")).toHaveAccessibleName(/three failures 0\.125.*other three bars sum to 0\.875/);
  chart.rerender(<ResearchDiagram studyId="pa-r-at-least-one" values={{ p: 1 }}/>);
  expect(screen.getByRole("img")).toHaveAccessibleName(/three failures 0\..*other three bars sum to 1\./);
});

test("a research slider updates the same diagram and values used for recording", async () => {
  window.history.replaceState(null, "", "/t/linear-algebra?tab=nc&n=la-r-det");
  render(<RouteProvider><Research topicId="linear-algebra" Lab={null}/></RouteProvider>);
  const diagram = await screen.findByRole("img", { name: /hình chữ nhật/i });
  const slider = screen.getByRole("slider");
  fireEvent.change(slider, { target: { value: "2.5" } });
  expect(diagram).toHaveAccessibleName(/Diện tích bằng 2,5/);
  fireEvent.click(screen.getByRole("button", { name: /^Ghi/ }));
  expect(Object.values(getData().studies)[0]?.rows[0]).toMatchObject({ k: 2.5, area: 2.5, det: 2.5 });
});
