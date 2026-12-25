import {existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync} from "node:fs"
import {spawnSync} from "node:child_process"
import {tmpdir} from "node:os"
import {join,resolve} from "node:path"
import {polyTutor,polynomialInput} from "../src/chat/polyTutor.ts"

const local=resolve("../lean-4.24.0-windows/bin/lean.exe")
const lean=process.env.LEAN_BIN || (existsSync(local)?local:"lean")
const header=readFileSync("lean/Workshop.lean","utf8")
const ring="{R : Type} [CommRing R]"
const scale=360360n

// Read the rendered answer, including reduced fractions. Never run raw input as Lean.
function answer(raw:string,unit:bigint) {
  const term=/([+-]?)(?:\\frac\{(\d+)\}\{(\d+)\}|(\d+))?(x(?:\^\{([1-9]|1[0-3])\})?)?/y
  let out="",i=0
  while(i<raw.length){
    term.lastIndex=i
    const m=term.exec(raw)
    if(!m||(!m[2]&&!m[4]&&!m[5])||(i&&!m[1]))throw Error("Không đọc được hệ số")
    const denominator=BigInt(m[3]??1)
    if(!denominator||unit%denominator)throw Error("Mẫu số không hợp lệ")
    const a=BigInt(m[2]??m[4]??1)*(unit/denominator)
    out+=m[1]+String(a)+(m[5]?"*x^"+(m[6]??1):"")
    i=term.lastIndex
  }
  if(!out)throw Error("Không có đáp án")
  return out
}
function certificate(q:string,reply=polyTutor(q,false,"solve")){
  const input=polynomialInput(q)
  if(!input||!reply)throw Error("Chưa hỗ trợ đề này")
  const {task,expressions}=input
  if(expressions.some(s=>!/^[0-9x()+*^-]+$/.test(s)||s.includes("--")))throw Error("Ký hiệu không hợp lệ")
  const [p,b]=expressions.map(s=>s.replaceAll("x","_x"))
  if(task===2){
    const witness=reply.match(/sai tại \$x=(\d+)\$ vì \$(-?\d+)\\ne (-?\d+)\$/u)
    if(witness){
      const [,x,l,r]=witness
      return "example : (let _x : Int := "+x+"; ("+p+" : Int) = ("+l+") ∧ ("+b+" : Int) = ("+r+") ∧ ("+p+" : Int) ≠ ("+b+")) := by decide +kernel"
    }
    if(!reply.includes("đúng với mọi số thực"))throw Error("Thiếu kết luận")
    return "example "+ring+" (_x : R) : ("+p+" : R) = ("+b+") := by grind"
  }
  const raw=reply.match(task===0?/\$f'\(x\)=([^$]+)\$/:/\$F\(x\)=([^$]+)\+C\$/)?.[1]
  if(!raw)throw Error("Thiếu công thức")
  const a=answer(raw,task===0?1n:scale).replaceAll("x","_x")
  const [f,d]=task===0?[p,a]:[a,scale+"*("+p+")"]
  return "example "+ring+" : FirstOrder (fun _x : R => "+f+") (fun _x => "+d+") := by\n  intro x h hh\n  dsimp\n  grind"
}
function run(body:string){
  const dir=mkdtempSync(join(tmpdir(),"bt-lean-"))
  try{
    const file=join(dir,"Check.lean")
    writeFileSync(file,header+"\n"+body+"\n")
    const r=spawnSync(lean,["-DwarningAsError=true",file],{encoding:"utf8",timeout:90000,windowsHide:true})
    if(r.error)throw r.error
    return {ok:r.status===0,log:r.stdout+r.stderr}
  }finally{rmSync(join(dir,"Check.lean"),{force:true});rmSync(dir,{recursive:true,force:true})}
}
const q=process.argv.slice(2).join(" ")
const tests=["Tính đạo hàm của (x-2)^3","Đạo hàm -x²+4x-3","Differentiate 5","Integrate x^12",
  "Tìm nguyên hàm của x²-3x+2","Chứng minh (x+2)^2=x^2+4x+4","Chứng minh x(x-1)(x-2)=0",
  "Prove (x-1)^2=x^2-2x+1","Lấy nguyên hàm của 11x^3-x+1"]
const result=run((q?[q]:tests).map(s=>certificate(s)).join("\n\n"))
if(!result.ok)throw Error("Lean chưa xác nhận.\n"+result.log.slice(0,1200))
if(q)console.log(polyTutor(q,false,"solve"),"\nLean xác nhận mệnh đề đại số.")
else {
  const bad=run(certificate("Differentiate x^2","$f'(x)=3x$"))
  if(bad.ok||!bad.log.includes("grind"))throw Error("Không xác nhận được phép thử âm: "+bad.log.slice(0,300))
  console.log(tests.length+" kết quả, "+(header.match(/^theorem /gm)??[]).length+" mệnh đề hình học đạt. Lean từ chối đạo hàm sai.")
}
