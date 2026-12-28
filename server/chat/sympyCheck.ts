import { execFile } from "node:child_process";
import { Worker } from "node:worker_threads";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { Certificate } from "./verifiedEquation.ts";

let active = 0;
type Status = "match" | "mismatch" | "unavailable";

const idle = new Set<Worker>();
function wasm(payload: string): Promise<string> {
  return new Promise(resolveResult => {
    const cached = idle.values().next().value;
    const worker = cached ?? new Worker(resolve("server/chat/sympyWorker.mjs"), {execArgv:[]});
    idle.delete(worker);
    worker.ref();
    const timer = setTimeout(fail,cached ? 8000 : 45000);
    function fail() {
      clearTimeout(timer);
      resolveResult("unavailable");
      void worker.terminate();
    }
    if (!cached) {
      worker.on("error",()=>idle.delete(worker));
      worker.on("exit",()=>idle.delete(worker));
    }
    worker.once("error",fail);
    worker.once("exit",fail);
    worker.once("message",value=>{
      clearTimeout(timer);
      worker.off("error",fail);
      worker.off("exit",fail);
      idle.add(worker);
      worker.unref();
      resolveResult(value);
    });
    worker.postMessage(payload);
  });
}

type Task = {expression:string; proof:boolean; en:boolean};
async function run(data: Certificate | Task): Promise<string> {
  if (active >= 2 || process.env.TUTOR_SYMPY === "off") return "unavailable";
  const exe = process.platform === "win32" ? "python" : "python3";
  const file = fileURLToPath(new URL("./sympy_check.py", import.meta.url));
  active++;
  try {
    const payload = JSON.stringify(data, (_,v) => typeof v === "bigint" ? String(v) : v);
    if (process.env.VERCEL || process.env.TUTOR_SYMPY === "wasm") return await wasm(payload);
    return await new Promise<string>((resolve) => {
      const child = execFile(exe, ["-B",file], {timeout:15000,maxBuffer:16384,windowsHide:true},
        (error,out) => {
          const answer = out.trim();
          resolve(!error && answer ? answer : "unavailable");
        });
      child.stdin?.on("error", () => resolve("unavailable"));
      child.stdin?.end(payload);
    });
  } catch {
    return "unavailable";
  } finally {
    active--;
  }
}

export async function checkWithSympy(data: Certificate): Promise<Status> {
  const answer = await run(data);
  return answer === "match" || answer === "mismatch" ? answer : "unavailable";
}

export async function advancedAnswer(text:string, english:boolean, hint:boolean) {
  if (text.length>250 || /\d\s+\d/.test(text)) return;
  const raw = text.trim().toLowerCase();
  const proof = /^(?:hãy\s+)?(?:chứng minh|cmr|prove)\s*[: ]/.test(raw);
  const en = /^(solve|prove)\b/.test(raw) || (english && !/giải|chứng minh/.test(raw));
  const expression = raw.replace(/^(?:hãy\s+)?(?:chứng minh(?:\s+rằng)?|cmr|prove(?: that)?|giải(?:\s+(?:hệ(?: phương trình)?|phương trình|pt))?|solve(?: the system)?)\s*:?\s*/, "")
    .replace(/[.?]$/,"").replace(/^\$(.*)\$$/s,"$1").replace(/\s*[\r\n,;]+\s*/g,";")
    .replace(/\s/g,"").replace(/−/g,"-").replace(/²/g,"^2").replace(/³/g,"^3")
    .replace(/≥/g,">=").replace(/≤/g,"<=").replace(/\^\{([1-8])\}/g,"^$1");
  if (!/^[xy0-9+*^()=;<>-]+$/.test(expression) || !/[xy]/.test(expression)) return;
  const system = expression.includes(";");
  if (system && (proof || !expression.includes("y"))) return;
  if (!proof && !system && !/\^[3-8]/.test(expression)) return;
  if (!expression.split(";").every(s=>/^[^=<>]+(?:[<>]=?|=)[^=<>]+$/.test(s))) return;
  if (hint) {
    if (proof) return en ? "Subtract the right side, then expand and factor the difference." : "Chuyển vế, khai triển rồi phân tích hiệu thành nhân tử.";
    if (system) return en ? "Eliminate one variable, then check each pair in both equations." : "Thử khử một ẩn rồi kiểm tra từng cặp nghiệm trong cả hai phương trình.";
    return en ? "Move all terms to one side and look for factors." : "Chuyển hết về một vế rồi tìm nhân tử của đa thức.";
  }
  const answer = await run({expression,proof,en});
  if (answer.startsWith('"')) return JSON.parse(answer) as string;
}
