import { afterEach, describe, expect, it } from "vitest";
import { setUsageOff, setUsageSinkForTest, track, trackVisit, USAGE_OFF_KEY } from "./usage.ts";

describe("usage counts", () => {
  afterEach(() => {
    setUsageSinkForTest(null);
    localStorage.clear();
  });

  it("sends only the first path segment and a tab id", () => {
    const got: Record<string, unknown>[] = [];
    setUsageSinkForTest((events) => got.push(...events));
    trackVisit("/t/ham-so-bac-hai?lesson=3#cau-2");
    expect(got).toHaveLength(1);
    expect(got[0]).toMatchObject({ event: "visit", path: "/t" });
    expect(Object.keys(got[0]!).sort()).toEqual(["event", "lang", "path", "session"]);
  });

  it("sends nothing once turned off on this device", () => {
    const got: unknown[] = [];
    setUsageSinkForTest((events) => got.push(...events));
    setUsageOff(true);
    expect(localStorage.getItem(USAGE_OFF_KEY)).toBe("1");
    track({ event: "wtp", amount: 50000 });
    expect(got).toHaveLength(0);
    setUsageOff(false);
    track({ event: "wtp", amount: 50000 });
    expect(got).toHaveLength(1);
  });

  it("sends nothing with Do Not Track on", () => {
    const got: unknown[] = [];
    setUsageSinkForTest((events) => got.push(...events));
    Object.defineProperty(navigator, "doNotTrack", { value: "1", configurable: true });
    track({ event: "plan_view", tier: "free" });
    Object.defineProperty(navigator, "doNotTrack", { value: null, configurable: true });
    expect(got).toHaveLength(0);
  });
});
