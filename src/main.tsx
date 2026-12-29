import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { initDisplayPrefs } from "./lib/displayPrefs.ts";
import { capturePrerenderPreview } from "./lib/prerenderPreview.ts";
import "./styles.css";
import "./designSystem.css";

initDisplayPrefs();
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
    const start = () => {
      void import("virtual:pwa-register").then(({ registerSW }) => {
        // The registration itself can fail even when the module was cached.
        registerSW({ immediate: true, onRegisterError: retryWhenOnline });
      }).catch(retryWhenOnline);
    };
    const host = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    if (host.requestIdleCallback) host.requestIdleCallback(start, { timeout: 2500 });
    else window.setTimeout(start, 1500);
  });
}
