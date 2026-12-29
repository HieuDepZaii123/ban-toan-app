import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { DRILL_SYNC_KEY, drillSyncOn, setDrillSync, syncDrill } from "./drillSync.ts";

const { mirrorDrill } = vi.hoisted(() => ({ mirrorDrill: vi.fn() }));
vi.mock("./supabase.ts", () => ({ mirrorDrill }));

const settle = () => new Promise((resolve) => setTimeout(resolve, 20));

function setGpc(value: boolean | undefined) {
  Object.defineProperty(navigator, "globalPrivacyControl", { value, configurable: true });
}

beforeEach(() => { localStorage.clear(); mirrorDrill.mockClear(); });
afterEach(() => setGpc(undefined));

test("nothing leaves the device until the learner turns the copy on, and it stops when turned off", async () => {
  expect(drillSyncOn()).toBe(false);
  syncDrill({ a: 1 }, 0);
  await settle();
  expect(mirrorDrill).not.toHaveBeenCalled();

  setDrillSync(true);
  syncDrill({ a: 1 }, 3);
  await vi.waitFor(() => expect(mirrorDrill).toHaveBeenCalledExactlyOnceWith({ a: 1 }, 3));

  setDrillSync(false);
  expect(localStorage.getItem(DRILL_SYNC_KEY)).toBeNull();
  syncDrill({ a: 2 }, 4);
  await settle();
  expect(mirrorDrill).toHaveBeenCalledTimes(1);
});

test("Global Privacy Control wins over the switch", async () => {
  setDrillSync(true);
  setGpc(true);
  expect(drillSyncOn()).toBe(false);
  syncDrill({ a: 1 }, 0);
  await settle();
  expect(mirrorDrill).not.toHaveBeenCalled();
});
