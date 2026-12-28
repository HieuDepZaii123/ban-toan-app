import { readFile, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
const base = new URL("../node_modules/pyodide/", import.meta.url);
const metadata = async name => JSON.parse(await readFile(new URL(name,base),"utf8"));
const { version } = await metadata("package.json");
const { packages } = await metadata("pyodide-lock.json");
for (const name of ["mpmath","sympy"]) {
  const {file_name,sha256} = packages[name];
  const dest = new URL(file_name,base);
  const valid = bytes => createHash("sha256").update(bytes).digest("hex") === sha256;
  if (await readFile(dest).then(valid,()=>false)) continue;
  const response = await fetch("https://cdn.jsdelivr.net/pyodide/v"+version+"/full/"+file_name);
  if (!response.ok) throw Error(file_name+" HTTP "+response.status);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (!valid(bytes)) throw Error("Unexpected wheel digest: "+file_name);
  await writeFile(dest,bytes);
}
