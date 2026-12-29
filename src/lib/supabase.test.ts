import { expect, test, vi } from "vitest";
import { drillSyncOn, setDrillSync } from "./drillSync.ts";
import { mirrorDrill } from "./supabase.ts";

const { upsert, device } = vi.hoisted(() => ({ upsert: vi.fn(), device: vi.fn() }));
vi.mock("./device.ts", () => ({ deviceId: device }));
vi.mock("@supabase/supabase-js", () => ({ createClient: () => ({ from: () => ({ upsert }) }) }));

test("without a browser ID the drill stays local, never writing to a shared fallback row", async () => {
  device.mockReturnValue("");
  mirrorDrill({ example: 2 }, 1);
  await new Promise(resolve => setTimeout(resolve, 0));
  expect(upsert).not.toHaveBeenCalled();
  device.mockReturnValue("browser-123");
  mirrorDrill({ example: 1 }, 2);
  await vi.waitFor(() => expect(upsert).toHaveBeenCalledTimes(1));
  expect(upsert).toHaveBeenCalledWith(expect.objectContaining({ device_id: "browser-123", picks: { example: 1 }, at: 2 }));
});

test("with drill backup turned off on this device, nothing is written", async () => {
  upsert.mockClear();
  device.mockReturnValue("browser-123");
  localStorage.setItem("bt-drill-sync", "off");
  try {
    mirrorDrill({ example: 3 }, 4);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(upsert).not.toHaveBeenCalled();
  } finally {
    localStorage.removeItem("bt-drill-sync");
  }
});

test("turning off backup before the queued write prevents it", async () => {
  upsert.mockClear();
  device.mockReturnValue("browser-123");
  localStorage.removeItem("bt-drill-sync");
  try {
    mirrorDrill({ example: 3 }, 4);
    localStorage.setItem("bt-drill-sync", "off");
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(upsert).not.toHaveBeenCalled();
  } finally {
    localStorage.removeItem("bt-drill-sync");
  }
});

test("a failed opt-out storage write blocks uploads for the current tab", async () => {
  upsert.mockClear();
  device.mockReturnValue("browser-123");
  setDrillSync(true);
  const fail = vi.spyOn(Object.getPrototypeOf(localStorage), "setItem").mockImplementation(() => { throw new Error("quota"); });
  try {
    mirrorDrill({ example: 3 }, 4);
    expect(setDrillSync(false)).toBe(false);
    expect(drillSyncOn()).toBe(false);
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(upsert).not.toHaveBeenCalled();
  } finally {
    fail.mockRestore();
    setDrillSync(true);
  }
});
