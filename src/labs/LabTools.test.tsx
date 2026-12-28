import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { allLabSpecs } from "../content/labSpecs.ts";
import { getData, resetStore, writeParams } from "../lib/store.ts";
import { LabTools } from "./LabTools.tsx";

test("undo, redo and reset follow the lab settings, and a setup can be saved and reopened", () => {
  vi.useFakeTimers();
  resetStore();
  localStorage.clear();
  const spec = allLabSpecs.quadratic!;
  const key = Object.keys(spec.init).find((k) => k !== "scene")!;
  const [min, max] = spec.range[key]!;
  const other = spec.init[key] === max ? min : max;
  let presets = 0;
  render(
    <LabTools
      id="quadratic"
      onPreset={() => {
        presets += 1;
      }}
    />,
  );
  expect(screen.getByRole("button", { name: "Hoàn tác" })).toBeDisabled();

  act(() => writeParams("quadratic", { ...spec.init, [key]: other }));
  // Hoàn tác dùng được ngay, chưa cần chờ lần ghi lịch sử.
  fireEvent.click(screen.getByRole("button", { name: "Hoàn tác" }));
  expect(getData().params.quadratic?.[key]).toBe(spec.init[key]);
  fireEvent.click(screen.getByRole("button", { name: "Làm lại" }));
  expect(getData().params.quadratic?.[key]).toBe(other);
  fireEvent.click(screen.getByRole("button", { name: "Đặt lại" }));
  expect(getData().params.quadratic?.[key]).toBe(spec.init[key]);
  expect(presets).toBe(3);

  act(() => writeParams("quadratic", { ...spec.init, [key]: other }));
  fireEvent.change(screen.getByRole("textbox", { name: "Tên cấu hình" }), {
    target: { value: "Bề lõm xuống" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Lưu cấu hình" }));
  fireEvent.click(screen.getByRole("button", { name: "Đặt lại" }));
  fireEvent.click(screen.getByRole("button", { name: "Mở" }));
  expect(getData().params.quadratic?.[key]).toBe(other);
  expect(screen.getByRole("status")).toHaveTextContent('Đã mở "Bề lõm xuống".');
  vi.useRealTimers();
});

test("a saved setup that was tampered with is dropped instead of applied", () => {
  resetStore();
  localStorage.clear();
  localStorage.setItem(
    "ban-toan:lab-saved:quadratic",
    JSON.stringify([{ name: "Hỏng", params: { nope: 1 }, at: 1 }]),
  );
  render(<LabTools id="quadratic" onPreset={() => {}} />);
  fireEvent.click(screen.getByRole("button", { name: "Mở" }));
  expect(screen.queryByRole("button", { name: "Mở" })).toBeNull();
  expect(screen.getByRole("status")).toHaveTextContent("bị hỏng");
});
