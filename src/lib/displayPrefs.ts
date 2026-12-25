import { useEffect, useState, useSyncExternalStore } from "react";

/** Reading preferences saved on this device, independent of the synced study snapshot. */
export type TextSize = "normal" | "large" | "xlarge";
export type MotionPreference = "system" | "reduce";

export const TEXT_SIZE_KEY = "bt-text-size";
export const MOTION_PREF_KEY = "bt-motion";
export const DISPLAY_EVENT = "bt-display-prefs";

const SIZES: readonly TextSize[] = ["normal", "large", "xlarge"];
let temporaryTextSize: TextSize | undefined;
let temporaryMotion: MotionPreference | undefined;

function storage(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

export function readTextSize(): TextSize {
  if (temporaryTextSize !== undefined) return temporaryTextSize;
  try {
    const value = storage()?.getItem(TEXT_SIZE_KEY);
    return value === "large" || value === "xlarge" ? value : "normal";
  } catch {
    return "normal";
  }
}

export function readMotionPreference(): MotionPreference {
  if (temporaryMotion !== undefined) return temporaryMotion;
  try {
    return storage()?.getItem(MOTION_PREF_KEY) === "reduce" ? "reduce" : "system";
  } catch {
    return "system";
  }
}

/** Write the CSS hooks before first paint and whenever a preference changes. */
export function applyDisplayPrefs(): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const size = readTextSize();
  if (size === "normal") delete root.dataset.textSize;
  else root.dataset.textSize = size;
  if (readMotionPreference() === "reduce") root.dataset.motion = "reduce";
  else delete root.dataset.motion;
}

export function setTextSize(next: TextSize): void {
  try {
    const store = storage();
    if (!store) throw new Error("storage unavailable");
    if (next === "normal") store.removeItem(TEXT_SIZE_KEY);
    else store.setItem(TEXT_SIZE_KEY, next);
    temporaryTextSize = undefined;
  } catch {
    /* storage blocked: keep the choice for this visit so reading stays comfortable */
    temporaryTextSize = next;
  }
  applyDisplayPrefs();
  if (typeof window !== "undefined") window.dispatchEvent(new Event(DISPLAY_EVENT));
}

export function setMotionPreference(next: MotionPreference): void {
  try {
    const store = storage();
    if (!store) throw new Error("storage unavailable");
    if (next === "reduce") store.setItem(MOTION_PREF_KEY, next);
    else store.removeItem(MOTION_PREF_KEY);
    temporaryMotion = undefined;
  } catch {
    temporaryMotion = next;
  }
  applyDisplayPrefs();
  if (typeof window !== "undefined") window.dispatchEvent(new Event(DISPLAY_EVENT));
}

export function systemPrefersReducedMotion(): boolean {
  try {
    return typeof window !== "undefined"
      && typeof window.matchMedia === "function"
      && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/** CSS honours the system setting; JavaScript animations must call this too. */
export function prefersCalmMotion(): boolean {
  return readMotionPreference() === "reduce" || systemPrefersReducedMotion();
}

let installed = false;

/** Apply saved preferences early and keep other tabs in sync. Safe to call from tests. */
export function initDisplayPrefs(): void {
  applyDisplayPrefs();
  if (installed || typeof window === "undefined") return;
  installed = true;
  window.addEventListener("storage", (event) => {
    if (event.key !== null && event.key !== TEXT_SIZE_KEY && event.key !== MOTION_PREF_KEY) return;
    if (event.key === null || event.key === TEXT_SIZE_KEY) temporaryTextSize = undefined;
    if (event.key === null || event.key === MOTION_PREF_KEY) temporaryMotion = undefined;
    applyDisplayPrefs();
    window.dispatchEvent(new Event(DISPLAY_EVENT));
  });
}

/** Test hook: forget temporary fallbacks and remove the CSS hooks from the document. */
export function resetDisplayPrefsForTests(): void {
  temporaryTextSize = undefined;
  temporaryMotion = undefined;
  if (typeof document === "undefined") return;
  delete document.documentElement.dataset.textSize;
  delete document.documentElement.dataset.motion;
}

function subscribeDisplay(update: () => void): () => void {
  window.addEventListener(DISPLAY_EVENT, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(DISPLAY_EVENT, update);
    window.removeEventListener("storage", update);
  };
}

function snapshot(): string {
  return `${readTextSize()}|${readMotionPreference()}`;
}

export function useDisplayPrefs(): { textSize: TextSize; motion: MotionPreference } {
  const raw = useSyncExternalStore(subscribeDisplay, snapshot, () => "normal|system");
  const [size, motion] = raw.split("|") as [TextSize, MotionPreference];
  return {
    textSize: SIZES.includes(size) ? size : "normal",
    motion: motion === "reduce" ? "reduce" : "system",
  };
}

/** Combined system + in-app reduced motion flag for React components. */
export function useCalmMotion(): boolean {
  const { motion } = useDisplayPrefs();
  const [system, setSystem] = useState(systemPrefersReducedMotion);
  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setSystem(query.matches);
    query.addEventListener?.("change", onChange);
    window.addEventListener(DISPLAY_EVENT, onChange);
    return () => {
      query.removeEventListener?.("change", onChange);
      window.removeEventListener(DISPLAY_EVENT, onChange);
    };
  }, []);
  return motion === "reduce" || system;
}
