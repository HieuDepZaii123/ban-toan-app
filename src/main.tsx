import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { initDisplayPrefs } from "./lib/displayPrefs.ts";
import { capturePrerenderPreview } from "./lib/prerenderPreview.ts";
import { listenForInstall } from "./lib/installApp.ts";
import { networkInfo, OFFLINE_EVENT, offlineAllowed, readOfflineChoice, removeOfflineCopy } from "./lib/offlineDownload.ts";
import { startOutcomes } from "./learn/outcomes.ts";
import { startPageViews } from "./lib/pageViews.ts";
import { rememberSource } from "./lib/source.ts";
import "./styles.css";
import "./designSystem.css";

initDisplayPrefs();
listenForInstall();
startOutcomes();
startPageViews();
rememberSource(window.location.search);
const root = document.getElementById("root");
if (!root) throw new Error("root");
capturePrerenderPreview(root);

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if (import.meta.env.PROD) {
  window.addEventListener("load", () => {
    const retryWhenOnline = () => window.addEventListener("online", start, { once: true });
    let started = false;
    const start = () => {
      // The offline copy is large; on mobile data or Save-Data it waits for the learner's choice.
      if (started || !offlineAllowed()) return;
      started = true;
      void import("virtual:pwa-register").then(({ registerSW }) => {
        // The registration itself can fail even when the module was cached.
        registerSW({ immediate: true, onRegisterError: () => { started = false; retryWhenOnline(); } });
      }).catch(() => { started = false; retryWhenOnline(); });
    };
    window.addEventListener(OFFLINE_EVENT, () => {
      if (readOfflineChoice() === "off") {
        started = false;
        void removeOfflineCopy();
      } else start();
    });
    // On "auto", a phone that moves from mobile data to Wi-Fi gets its offline copy then.
    (networkInfo() as unknown as EventTarget | undefined)?.addEventListener?.("change", start);
    const host = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (host.requestIdleCallback) host.requestIdleCallback(start, { timeout: 2500 });
    else window.setTimeout(start, 1500);
  });
}
