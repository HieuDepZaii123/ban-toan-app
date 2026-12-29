/** Quản lý một luồng Python duy nhất cho cả trang. Chưa bấm Chạy thì không tải gì. */
export type RunPhase = "python" | "packages" | "running";
export type RunResult =
  | { ok: true; stdout: string; clipped: boolean; error: string | null; figures: string[] }
  | { ok: false; error: string };

type Message =
  | { id: number; phase: RunPhase }
  | { id: number; phase: "done"; stdout: string; clipped: boolean; error: string | null; figures: string[] }
  | { id: number; phase: "failed"; error: string };

let worker: Worker | null = null;
let counter = 0;
const pending = new Map<number, { onPhase: (phase: RunPhase) => void; resolve: (result: RunResult) => void }>();

function spawn() {
  const next = new Worker(new URL("./pyWorker.ts", import.meta.url), { type: "module" });
  next.onmessage = (event: MessageEvent<Message>) => {
    const data = event.data;
    const job = pending.get(data.id);
    if (!job) return;
    if (data.phase === "done") {
      pending.delete(data.id);
      job.resolve({ ok: true, stdout: data.stdout, clipped: data.clipped, error: data.error, figures: data.figures });
    } else if (data.phase === "failed") {
      pending.delete(data.id);
      job.resolve({ ok: false, error: data.error });
    } else job.onPhase(data.phase);
  };
  next.onerror = () => stopPython("load");
  return next;
}

/** Packages đã nạp trong luồng hiện tại; dùng để biết lần chạy tới có phải tải thêm không. */
export const warmPackages = new Set<string>();
let pythonWarm = false;
export function isPythonWarm() {
  return pythonWarm;
}
export function isWarm(packages: readonly string[]) {
  return pythonWarm && packages.every(name => warmPackages.has(name));
}

export function runPython(code: string, packages: readonly string[], onPhase: (phase: RunPhase) => void): Promise<RunResult> {
  worker ??= spawn();
  const id = ++counter;
  return new Promise(resolve => {
    pending.set(id, {
      onPhase,
      resolve: result => {
        if (result.ok) {
          pythonWarm = true;
          packages.forEach(name => warmPackages.add(name));
        }
        resolve(result);
      },
    });
    worker!.postMessage({ id, code, packages });
  });
}

/** Dừng hẳn luồng Python (vòng lặp vô tận, đổi ý). Lần chạy sau sẽ khởi động lại. */
export function stopPython(reason: "stop" | "load" = "stop") {
  worker?.terminate();
  worker = null;
  pythonWarm = false;
  warmPackages.clear();
  for (const [id, job] of pending) {
    pending.delete(id);
    job.resolve({ ok: false, error: reason });
  }
}
