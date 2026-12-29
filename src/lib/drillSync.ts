/** Whether shared-drill picks are backed up to the server. On unless the learner turned it off on this device. */
const KEY = "bt-drill-sync";
// A failed preference write must never allow another upload in this tab.
let blockedForTab = false;

export function drillSyncOn(): boolean {
  if (blockedForTab) return false;
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    // Without readable storage we cannot verify that backup was permitted.
    return false;
  }
}

export function setDrillSync(on: boolean): boolean {
  try {
    if (on) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, "off");
    blockedForTab = false;
    return true;
  } catch {
    blockedForTab = true;
    return false;
  }
}
