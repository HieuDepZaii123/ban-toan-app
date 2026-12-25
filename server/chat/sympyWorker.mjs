import { parentPort } from "node:worker_threads";
import { readFile } from "node:fs/promises";
import { resolve, sep } from "node:path";
import { loadPyodide } from "pyodide";

const dir = resolve("node_modules/pyodide")+sep;
const py = await loadPyodide({indexURL:dir,packageCacheDir:dir});
await py.loadPackage(["mpmath","sympy"],{messageCallback:()=>{}});
const code = await readFile(resolve("server/chat/sympy_check.py"),"utf8");
py.globals.set("payload","");
py.runPython(code);
parentPort.on("message",data=>{
  py.globals.set("payload",data);
  try { parentPort.postMessage(py.runPython("run(json.loads(payload))")); }
  finally { py.globals.set("payload",""); }
});
