/** Whether shared-drill picks are backed up to the server. On unless the learner turned it off on this device. */
const KEY = "bt-drill-sync";

export function drillSyncOn(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    // Without readable storage we cannot verify that backup was permitted.
    return false;
  }
}

export function setDrillSync(on: boolean): void {
  try {
    if (on) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, "off");
  } catch {
    /* storage blocked: nothing to remember */
  }
}
