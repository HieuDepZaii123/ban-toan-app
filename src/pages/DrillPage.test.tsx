import { fireEvent, screen } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import { setLang } from "../lib/store.ts";
import { renderAt } from "../test/render.tsx";
import { DrillPage } from "./DrillPage.tsx";

const { mirrorDrill } = vi.hoisted(() => ({ mirrorDrill: vi.fn() }));
vi.mock("../lib/supabase.ts", () => ({ mirrorDrill }));

test("answering and restarting a drill sends nothing by default", async () => {
  setLang("vi");
  localStorage.clear();
  renderAt("/luyen", <DrillPage />);
  fireEvent.click(screen.getByRole("group", { name: "Các lựa chọn" }).querySelector("button")!);
  expect(localStorage.getItem("ban-toan-shared-drill")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Làm lại" }));
  await new Promise((resolve) => setTimeout(resolve, 20));
  expect(mirrorDrill).not.toHaveBeenCalled();
});
