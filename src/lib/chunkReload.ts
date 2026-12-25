const CHUNK_RELOAD = "ban-toan-chunk-reload";

export function isChunkError(error: unknown): boolean {
  const text = error instanceof Error ? `${error.name} ${error.message}` : String(error);
  return /dynamically imported module|Importing a module script failed|ChunkLoadError|Unable to preload CSS for /i.test(text);
}

/** A missing asset may belong to a previous build. Never reload repeatedly if it stays unavailable. */
export function shouldRetryChunk(error: unknown): boolean {
  if (navigator.onLine === false || !isChunkError(error)) return false;
  try {
    if (!(sessionStorage instanceof Storage) || sessionStorage.getItem(CHUNK_RELOAD) === location.pathname) return false;
    sessionStorage.setItem(CHUNK_RELOAD, location.pathname);
    return true;
  } catch {
    // No storage means no reliable way to guard against a reload loop.
    return false;
  }
}

/** A missing script can also mean the server is down. Keep the recovery controls in that case. */
export async function canReloadPage(signal: AbortSignal): Promise<boolean> {
  const path = location.pathname;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4000);
  const cancel = () => controller.abort();
  signal.addEventListener("abort", cancel);
  try {
    if (signal.aborted || navigator.onLine === false) return false;
    const result = await fetch(path, { method: "HEAD", cache: "no-store", signal: controller.signal });
    return result.ok && !controller.signal.aborted && path === location.pathname;
  } catch {
    return false;
  } finally {
    signal.removeEventListener("abort", cancel);
    window.clearTimeout(timer);
  }
}

export function clearChunkRetryOnNavigation(): void {
  try {
    const failedPath = sessionStorage.getItem(CHUNK_RELOAD);
    if (failedPath && failedPath !== location.pathname) sessionStorage.removeItem(CHUNK_RELOAD);
  } catch { /* Storage can be disabled. */ }
}
