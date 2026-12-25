import userEvent from "@testing-library/user-event";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, expect, test, vi } from "vitest";
import { RouteProvider } from "../../lib/route.tsx";
import { flushSave, getData, load, resetStore, setLang, writeParams } from "../../lib/store.ts";
import SimulationDesk from "../SimulationDesk.tsx";

beforeEach(() => {
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
  window.history.replaceState(null, "", "/t/triangle?tab=mo-phong");
});
function lesson() {
  return render(
    <RouteProvider>
      <SimulationDesk id="triangle" />
    </RouteProvider>,
  );
}

test("3D problems allow a retry, keep the score across a reload and isolate the older sliders", async () => {
  writeParams("sim:triangle", { angle: 43 });
  writeParams("triangle", { base: 9 });
  const page = lesson();
  fireEvent.click(screen.getByRole("link", { name: /3D/ }));
  expect(window.location.search).toBe("?tab=mo-phong&view=3d");
  const q = within(await screen.findByRole("form", { name: "Bài 1" }));
  const button = q.getByRole("button", { name: "Kiểm tra" });
  fireEvent.click(button);
  expect(q.getByRole("status")).toHaveTextContent("Hãy nhập");
  fireEvent.change(q.getByRole("textbox"), { target: { value: "12" } });
  fireEvent.click(button);
  expect(q.getByRole("status")).toHaveTextContent("Thử lại");
  expect(q.getByText("Lời giải")).toBeInTheDocument();
  fireEvent.change(q.getByRole("textbox"), { target: { value: "48,0" } });
  fireEvent.click(button);
  expect(q.getByRole("status")).toHaveTextContent("Chính xác");
  expect(screen.getByText("Đã giải 1/2")).toBeVisible();
  flushSave();
  page.unmount();
  resetStore(load(localStorage.getItem("ban-toan")));
  lesson();
  expect(await screen.findByText("Đã giải 1/2")).toBeVisible();
  expect(screen.getByRole("button", { name: "Đã giải" })).toBeDisabled();
  fireEvent.change(screen.getByRole("slider", { name: "Cạnh đáy (m)" }), { target: { value: "9" } });
  expect(screen.getByText("Đã giải 0/2")).toBeVisible();
  expect(getData().params["sim3d:triangle"]).toEqual({ a: 9, b: 4, done: 0 });
  expect(getData().params["sim:triangle"]).toEqual({ angle: 43 });
  expect(getData().params.triangle).toEqual({ base: 9 });
  fireEvent.click(screen.getByRole("link", { name: "Mô phỏng 2D" }));
  expect(document.querySelector("[data-experiment=triangle]")).toBeTruthy();
  expect(window.location.search).toBe("?tab=mo-phong");
});

test("English navigation keeps 3D mode and the source grade route", async () => {
  setLang("en");
  window.history.replaceState(null, "", "/en/kien-thuc/9/goc-noi-tiep?tab=mo-phong&view=3d");
  render(
    <RouteProvider>
      <SimulationDesk id="triangle" lesson="/kien-thuc/9/goc-noi-tiep" />
    </RouteProvider>,
  );
  expect(await screen.findByText("Pyramid tent", { selector: "h2" })).toBeVisible();
  expect(screen.getByRole("link", { name: "Back to lesson" })).toHaveAttribute(
    "href",
    "/en/kien-thuc/9/goc-noi-tiep",
  );
  expect(screen.queryByRole("button", { name: "Spin" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Next simulation" }));
  expect(location.pathname + location.search).toBe("/en/t/combo?tab=mo-phong&view=3d");
});

test("the demo changes the scene without discarding a draft or persisting temporary values", async () => {
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  window.history.replaceState(null, "", "/t/triangle?tab=mo-phong&view=3d");
  lesson();
  const field = within(await screen.findByRole("form", { name: "Bài 1" })).getByRole("textbox");
  fireEvent.change(field, { target: { value: "48" } });
  fireEvent.click(screen.getByRole("button", { name: "Chạy thử" }));
  expect(screen.getByRole("slider", { name: "Chiều cao (m)" })).toBeDisabled();
  expect(field).not.toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Dừng thử" }));
  expect(field).toHaveValue("48");
  expect(screen.getByRole("slider", { name: "Chiều cao (m)" })).toHaveValue("4");
  expect(getData().params["sim3d:triangle"]).toBeUndefined();
});

test("the mobile sign button focuses the answer and typing continues after the minus", async () => {
  const user = userEvent.setup();
  window.history.replaceState(null, "", "/t/derivative?tab=mo-phong&view=3d");
  render(<RouteProvider><SimulationDesk id="derivative" /></RouteProvider>);
  await screen.findByRole("form", { name: "Bài 2" });
  fireEvent.change(screen.getByRole("slider", { name: "Cạnh cắt (cm)" }), { target: { value: "5" } });
  const current = within(screen.getByRole("form", { name: "Bài 2" }));
  await user.click(current.getByRole("button", { name: "Đổi dấu" }));
  expect(current.getByRole("textbox")).toHaveFocus();
  await user.keyboard("96");
  expect(current.getByRole("textbox")).toHaveValue("-96");
  await user.keyboard("{Enter}");
  expect(current.getByRole("status")).toHaveTextContent("Chính xác");
});
