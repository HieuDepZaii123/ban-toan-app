import { expect, test, vi } from "vitest";
import { canReloadPage, clearChunkRetryOnNavigation, isChunkError, shouldRetryChunk } from "./chunkReload.ts";

test("offline recovery recognizes missing assets independently of reload permission", () => {
  vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
  const failure = new Error("Failed to fetch dynamically imported module: /assets/lesson.js");
  expect(isChunkError(failure)).toBe(true);
  expect(shouldRetryChunk(failure)).toBe(false);
  expect(isChunkError(new TypeError("Failed to fetch"))).toBe(false);
  expect(isChunkError(new Error("Invalid exercise"))).toBe(false);
});

test("offline mode preserves the page and the retry allowance", () => {
  vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
  expect(shouldRetryChunk(new Error("Failed to fetch dynamically imported module"))).toBe(false);
  expect(sessionStorage.length).toBe(0);
});

test("a server outage or a network error does not replace the app with a browser error", async () => {
  const request = vi.fn().mockResolvedValueOnce({ ok: false }).mockRejectedValueOnce(new TypeError("offline"))
    .mockResolvedValueOnce({ ok: true });
  vi.stubGlobal("fetch", request);
  window.history.replaceState(null, "", "/t/integral");
  const { signal } = new AbortController();
  expect(await canReloadPage(signal)).toBe(false);
  expect(await canReloadPage(signal)).toBe(false);
  expect(await canReloadPage(signal)).toBe(true);
  expect(request).toHaveBeenCalledWith("/t/integral", expect.objectContaining({ method: "HEAD", cache: "no-store" }));
});

test("a completed check cannot reload another page or an unmounted view", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
  const request = new AbortController();
  const first = canReloadPage(request.signal);
  window.history.replaceState(null, "", "/t/limit");
  expect(await first).toBe(false);
  const next = canReloadPage(request.signal);
  request.abort();
  expect(await next).toBe(false);
});

test.each([
  "Unable to preload CSS for http://localhost/assets/lesson.css",
  "Failed to fetch dynamically imported module: /assets/lesson.js",
  "Importing a module script failed.",
  "ChunkLoadError: Loading chunk 4 failed",
])("retries missing assets only once per visit, even for slow nested modules (%s)", (message) => {
  const error = new Error(message);
  window.history.replaceState(null, "", "/t/limit");
  expect(shouldRetryChunk(error)).toBe(true);
  clearChunkRetryOnNavigation();
  expect(shouldRetryChunk(error)).toBe(false);
  window.history.replaceState(null, "", "/");
  clearChunkRetryOnNavigation();
  window.history.replaceState(null, "", "/t/limit");
  expect(shouldRetryChunk(error)).toBe(true);
});

test("does not reload for unrelated errors or blocked session storage", () => {
  expect(shouldRetryChunk(new Error("Cannot read properties of undefined"))).toBe(false);
  expect(sessionStorage.length).toBe(0);
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("disabled"); });
  expect(shouldRetryChunk(new Error("Unable to preload CSS for /lesson.css"))).toBe(false);
  expect(() => clearChunkRetryOnNavigation()).not.toThrow();
});

test("does not mistake the temporary storage shim for a persistent retry guard", () => {
  vi.stubGlobal("sessionStorage", { getItem: () => null, setItem: vi.fn() });
  expect(shouldRetryChunk(new Error("Unable to preload CSS for /lesson.css"))).toBe(false);
  expect(sessionStorage.setItem).not.toHaveBeenCalled();
  vi.unstubAllGlobals();
});
