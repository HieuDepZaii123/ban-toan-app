import { useSyncExternalStore } from "react";

/**
 * Chrome on Android (and desktop Chrome or Edge) fires beforeinstallprompt when the app can be added to
 * the home screen. We keep the event and offer it from Settings, so the learner chooses when, instead of
 * a banner on the first visit. iPhone Safari never fires it, so the button simply does not show there.
 */
type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

let pending: InstallPrompt | null = null;
const listeners = new Set<() => void>();
const notify = () => { for (const listener of listeners) listener(); };

export function listenForInstall(): void {
  if (typeof window === "undefined") return;
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    pending = event as InstallPrompt;
    notify();
  });
  window.addEventListener("appinstalled", () => {
    pending = null;
    notify();
  });
}

export function canInstall(): boolean {
  return pending !== null;
}

export async function installApp(): Promise<boolean> {
  const event = pending;
  if (!event) return false;
  pending = null;
  notify();
  try {
    await event.prompt();
    const choice = await event.userChoice;
    return choice.outcome === "accepted";
  } catch {
    return false;
  }
}

export function useCanInstall(): boolean {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
    canInstall,
    () => false,
  );
}
