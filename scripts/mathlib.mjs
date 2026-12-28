import {existsSync} from "node:fs"
import {spawnSync} from "node:child_process"
import {resolve,delimiter} from "node:path"
import {fileURLToPath} from "node:url"

const cwd=fileURLToPath(new URL("../lean/",import.meta.url))
const local=resolve(cwd,"../../lean-4.24.0-windows/bin")
const bin=process.env.LEAN_BIN_DIR || (existsSync(resolve(local,"lake.exe"))?local:null)
const env={...process.env,MATHLIB_NO_CACHE_ON_UPDATE:"1"}
if(bin)env.PATH=bin+delimiter+process.env.PATH

function lake(...args){
  const result=spawnSync(bin?resolve(bin,process.platform==="win32"?"lake.exe":"lake"):"lake",args,
    {cwd,env,stdio:"inherit",windowsHide:true})
  if(result.error)throw result.error
  if(result.status!==0)process.exit(result.status??1)
}
if(process.argv[2]==="setup"){
  lake("exe","cache","get","Mathlib.Data.Real.Basic","Mathlib.Tactic.Ring.Basic")
}
lake("env","lean","-DwarningAsError=true","RealWorkshop.lean")
console.log("Mathlib: RealWorkshop.lean OK")

