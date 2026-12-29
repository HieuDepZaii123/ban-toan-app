import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeAll } from "vitest";
import { resetDisplayPrefsForTests } from "../lib/displayPrefs.ts";
import { resetStore } from "../lib/store.ts";
import { resetLearnForTest } from "../learn/mastery.ts";

// jsdom has no layout, so scrolling is a no-op here; the app calls it after sending and navigating.
window.scrollTo = () => undefined;
Element.prototype.scrollTo = () => undefined;

// Science tools load per area in the app; tests read them synchronously, so load them all first.
beforeAll(async () => {
  await import("../science/ScienceStudy.tsx");
  await (await import("../science/toolPreload.ts")).preloadScienceTools();
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  resetStore();
  resetLearnForTest();
  resetDisplayPrefsForTests();
  window.history.replaceState(null, "", "/");
});
