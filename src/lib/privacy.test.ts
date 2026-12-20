import { afterEach, expect, test, vi } from "vitest";
import { clearDeviceData } from "./privacy.ts";

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  sessionStorage.clear();
});

test("clears saved data from this browser's local and session storage", () => {
  localStorage.setItem("ban-toan-progress", "saved");
  sessionStorage.setItem("ban-toan-chat", "saved");

  clearDeviceData();

  expect(localStorage.length).toBe(0);
  expect(sessionStorage.length).toBe(0);
});

test("reports a storage failure instead of claiming all data was removed", () => {
  localStorage.setItem("ban-toan-progress", "saved");
  const clear = vi.spyOn(Storage.prototype, "clear").mockImplementation(() => {
    throw new Error("storage unavailable");
  });

  expect(() => clearDeviceData()).toThrow("Could not clear all browser storage");
  expect(clear).toHaveBeenCalledTimes(2);
});
