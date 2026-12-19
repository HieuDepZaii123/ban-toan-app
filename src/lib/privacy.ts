/** Clear only browser storage for this site; server records and cookies are managed separately. */
export function clearDeviceData(): void {
  let failed = false;
  for (const getStorage of [
    () => window.localStorage,
    () => window.sessionStorage,
  ]) {
    try {
      getStorage().clear();
    } catch {
      failed = true;
    }
  }
  if (failed) throw new Error("Could not clear all browser storage");
}
