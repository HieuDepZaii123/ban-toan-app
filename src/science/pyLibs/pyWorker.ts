/**
 * Chạy Python thật (Pyodide) trong một luồng riêng để trang không bị đứng.
 * Chỉ được tạo khi người học bấm Chạy; Pyodide và các gói tải từ CDN rồi trình duyệt lưu lại.
 */
import { COLLECT_FIGURES, MATPLOTLIB_SETUP, OUTPUT_LIMIT, PYODIDE_INDEX } from "./runtime.ts";

type Request = { id: number; code: string; packages: readonly string[] };
type Py = {
  loadPackage(names: string[], options?: { messageCallback?: (message: string) => void }): Promise<unknown>;
  setStdout(options: { batched: (text: string) => void }): void;
  setStderr(options: { batched: (text: string) => void }): void;
  runPythonAsync(code: string, options?: { globals?: unknown }): Promise<unknown>;
  globals: { get(name: string): unknown };
  toPy(value: unknown): unknown;
};

let ready: Promise<Py> | null = null;
const loaded = new Set<string>();
let output = "";
let clipped = false;

function write(text: string) {
  if (clipped) return;
  output += text + "\n";
  if (output.length > OUTPUT_LIMIT) {
    output = output.slice(0, OUTPUT_LIMIT);
    clipped = true;
  }
}

type Loader = (options: { indexURL: string }) => Promise<Py>;

async function loader(): Promise<Loader> {
  // Bản dựng có thể tạo luồng kiểu cũ (importScripts) hoặc kiểu module (import). Thử cả hai.
  const scope = self as unknown as { importScripts?: (url: string) => void; loadPyodide?: Loader };
  try {
    scope.importScripts?.(PYODIDE_INDEX + "pyodide.js");
    if (scope.loadPyodide) return scope.loadPyodide;
  } catch {
    // Luồng module không có importScripts.
  }
  const module = await import(/* @vite-ignore */ PYODIDE_INDEX + "pyodide.mjs") as { loadPyodide: Loader };
  return module.loadPyodide;
}

async function start(): Promise<Py> {
  const py = await (await loader())({ indexURL: PYODIDE_INDEX });
  py.setStdout({ batched: write });
  py.setStderr({ batched: write });
  return py;
}

self.onmessage = async (event: MessageEvent<Request>) => {
  const { id, code, packages } = event.data;
  try {
    if (!ready) {
      self.postMessage({ id, phase: "python" });
      ready = start();
    }
    const py = await ready;
    const missing = packages.filter(name => !loaded.has(name));
    if (missing.length) {
      self.postMessage({ id, phase: "packages" });
      await py.loadPackage(missing, { messageCallback: () => {} });
      for (const name of missing) {
        loaded.add(name);
        if (name === "matplotlib") await py.runPythonAsync(MATPLOTLIB_SETUP);
      }
    }
    self.postMessage({ id, phase: "running" });
    output = "";
    clipped = false;
    const scope = py.toPy({ __name__: "__main__" });
    let error: string | null = null;
    try {
      await py.runPythonAsync(code, { globals: scope });
    } catch (problem) {
      // Chỉ giữ phần cuối của lỗi Python: dòng gây lỗi và thông báo.
      const lines = String((problem as Error)?.message ?? problem).trim().split("\n");
      const start = lines.findIndex(line => line.includes('File "<exec>"'));
      error = (start >= 0 ? lines.slice(start) : lines.slice(-3)).join("\n");
    }
    const figures = JSON.parse(String(await py.runPythonAsync(COLLECT_FIGURES))) as string[];
    self.postMessage({ id, phase: "done", stdout: output.replace(/\n$/, ""), clipped, error, figures });
  } catch (problem) {
    ready = null;
    loaded.clear();
    self.postMessage({ id, phase: "failed", error: String((problem as Error)?.message ?? problem).slice(0, 300) });
  }
};
