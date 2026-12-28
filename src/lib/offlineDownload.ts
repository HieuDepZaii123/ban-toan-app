/**
 * Whether the app may download its offline copy (the service-worker precache, about 23 MB before
 * compression) on this device. Many learners use prepaid mobile data, so on "auto" the copy waits for
 * a connection that is not cellular, not 2G and not in Save-Data mode. The learner can choose otherwise.
 */
export type OfflineChoice = "auto" | "on" | "off";

export const OFFLINE_KEY = "bt-offline";
export const OFFLINE_EVENT = "bt-offline-choice";

type NetworkInfo = { saveData?: boolean; type?: string; effectiveType?: string };

export function readOfflineChoice(): OfflineChoice {
  try {
    const value = localStorage.getItem(OFFLINE_KEY);
    return value === "on" || value === "off" ? value : "auto";
  } catch {
    return "auto";
  }
}

export function writeOfflineChoice(next: OfflineChoice): void {
  try {
    if (next === "auto") localStorage.removeItem(OFFLINE_KEY);
    else localStorage.setItem(OFFLINE_KEY, next);
  } catch {
    /* private mode: the choice holds for this visit through the event below */
  }
  if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(OFFLINE_EVENT, { detail: next }));
}

/** True when the connection looks metered or slow: Save-Data, a cellular link, or 2G speeds. */
export function connectionIsCostly(info: NetworkInfo | undefined): boolean {
  if (!info) return false;
  if (info.saveData) return true;
  if (info.type === "cellular") return true;
  return info.effectiveType === "slow-2g" || info.effectiveType === "2g";
}

export function networkInfo(): NetworkInfo | undefined {
  if (typeof navigator === "undefined") return undefined;
  return (navigator as Navigator & { connection?: NetworkInfo }).connection;
}

/**
 * Decide whether to register the service worker now. A device that already has the offline copy keeps
 * getting updates on "auto", so a returning learner is never left on an old version.
 */
export function offlineAllowed(
  choice: OfflineChoice = readOfflineChoice(),
  info: NetworkInfo | undefined = networkInfo(),
  hasCopy = typeof navigator !== "undefined" && Boolean(navigator.serviceWorker?.controller),
): boolean {
  if (choice === "on") return true;
  if (choice === "off") return false;
  return hasCopy || !connectionIsCostly(info);
}

const APP_CACHES = /^(?:workbox-precache|on-demand-js$|katex-fonts$|pdf-fonts$)/;

/** Remove the offline copy after the learner turns it off, freeing the space it used on the phone. */
export async function removeOfflineCopy(): Promise<void> {
  try {
    const registrations = await navigator.serviceWorker?.getRegistrations?.() ?? [];
    await Promise.all(registrations.map((registration) => registration.unregister()));
  } catch {
    /* nothing registered, or the browser blocks it */
  }
  try {
    if (typeof caches === "undefined") return;
    const names = await caches.keys();
    await Promise.all(names.filter((name) => APP_CACHES.test(name)).map((name) => caches.delete(name)));
  } catch {
    /* storage blocked */
  }
}
