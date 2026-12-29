import { afterEach, describe, expect, it } from "vitest";
import { connectionIsCostly, OFFLINE_KEY, offlineAllowed, readOfflineChoice, writeOfflineChoice } from "./offlineDownload.ts";

afterEach(() => localStorage.clear());

describe("offline download choice", () => {
  it("treats Save-Data, cellular and 2G as costly", () => {
    expect(connectionIsCostly({ saveData: true })).toBe(true);
    expect(connectionIsCostly({ type: "cellular", effectiveType: "4g" })).toBe(true);
    expect(connectionIsCostly({ effectiveType: "2g" })).toBe(true);
    expect(connectionIsCostly({ effectiveType: "slow-2g" })).toBe(true);
    expect(connectionIsCostly({ type: "wifi", effectiveType: "4g" })).toBe(false);
    // Safari and Firefox expose no connection info: download as before.
    expect(connectionIsCostly(undefined)).toBe(false);
  });

  it("waits on mobile data unless the learner chose otherwise", () => {
    const cellular = { type: "cellular", effectiveType: "4g" };
    expect(offlineAllowed("auto", cellular, false)).toBe(false);
    expect(offlineAllowed("auto", { type: "wifi" }, false)).toBe(true);
    expect(offlineAllowed("on", cellular, false)).toBe(true);
    expect(offlineAllowed("off", { type: "wifi" }, false)).toBe(false);
  });

  it("keeps updating a copy that is already on the device", () => {
    expect(offlineAllowed("auto", { saveData: true }, true)).toBe(true);
    expect(offlineAllowed("off", { type: "wifi" }, true)).toBe(false);
  });

  it("stores only a non-default choice and announces changes", () => {
    let heard = "";
    const listener = (event: Event) => { heard = String((event as CustomEvent).detail); };
    window.addEventListener("bt-offline-choice", listener);
    writeOfflineChoice("off");
    expect(localStorage.getItem(OFFLINE_KEY)).toBe("off");
    expect(readOfflineChoice()).toBe("off");
    expect(heard).toBe("off");
    writeOfflineChoice("auto");
    expect(localStorage.getItem(OFFLINE_KEY)).toBeNull();
    expect(readOfflineChoice()).toBe("auto");
    window.removeEventListener("bt-offline-choice", listener);
  });
});
