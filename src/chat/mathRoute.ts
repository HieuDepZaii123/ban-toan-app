import { tokens } from "./features.ts"
import mixture from "./mathMoe.json"
import base from "./localWeights.json"
import {ratEval} from "../../server/chat/schoolMath.ts"

export const tips = [...base.tips,
 ["Dùng uₙ = u₁ + (n−1)d. Kiểm tra hiệu hai số hạng liên tiếp.","Use uₙ = u₁ + (n−1)d and check consecutive differences."],
 ["Dùng uₙ = u₁qⁿ⁻¹ với n ≥ 2. Kiểm tra bằng phép nhân liên tiếp.","For n ≥ 2 use uₙ = u₁qⁿ⁻¹ and check by repeated multiplication."],
 ["Viết tọa độ theo cùng thứ tự trục. Với tích vô hướng, cộng các tích tương ứng.","Align axes. For a dot product sum the coordinate products."],
 ["Khi dùng logarit, kiểm tra cơ số dương khác 1 và đối số dương.","For logarithms check a positive base other than 1 and a positive argument."],
 ["Xác định mẫu và tần số. Phân biệt phương sai với độ lệch chuẩn.","Identify frequencies and distinguish variance from standard deviation."]]

export function route(s:string){
 const x=tokens(s)
 function probabilities(table:Record<string,number[]|undefined>,n:number){
   const v=Array<number>(n).fill(0)
   for(const k of x)if(Object.hasOwn(table,k))table[k]!.forEach((w,i)=>v[i]=v[i]!+w)
   const max=Math.max(...v), e=v.map(a=>Math.exp(a-max)),z=e.reduce((a,b)=>a+b)
   return e.map(a=>a/z)
 }
 const gate=probabilities(mixture.gate,mixture.groups.length)
 const scores=Array<number>(tips.length).fill(0)
 mixture.groups.forEach((group,j)=>{
   const p=probabilities(mixture.experts[j]!,group.length)
   group.forEach((id,i)=>scores[id]=gate[j]!*p[i]!)
 })
 const best=Math.max(...scores)
 return {topic:best>=0.65?scores.indexOf(best):-1,gate,scores}
}

export function operators(s:string){
 return s.toLowerCase().match(/\\(?:frac|dfrac|times|cdot|div|sqrt|int|sum|lim|log)|[+\-−*/÷×·^%=√∫∑<>≤≥²³]|đạo hàm|nguyên hàm|tích phân|tích vô hướng|cộng|trừ|nhân|chia|log|sin|cos|tan/g)??[]
}

export function budget(s:string,mode:string){
 if(mode==="hint")return 96
 const complexity=operators(s).length+(s.match(/\d+/g)?.length??0)+Math.floor(s.length/60)
 return complexity<5?192:complexity<13?384:640
}

// Parse a closed arithmetic grammar only. Preserve division of fractions.
export function inspectChain(raw:string){
 const line=raw.trim().replace(/\$/g,"").replace(/\\(?:times|cdot)|×|·/g,"*").replace(/\\div/g,"÷").replace(/−/g,"-")
 if(line.length>120||!line.includes("=")||!/^[\d +*/÷().=-]+$/.test(line)||/\d\s+\d|\d\s*\(|\.\.|\d\.\d*\.|(?:\*|÷|\/){2}/.test(line))return
 const parts=line.split("=").map(x=>x.trim())
 if(parts.some(x=>!x||!/\d/.test(x)))return
 const values=parts.map(ratEval)
 if(values.some(x=>!x))return
 for(let i=1;i<values.length;i++){
   const a=values[i-1]!,b=values[i]!
   if(a.cmp(b)!==0)return {ok:false,pair:parts[i-1]+" = "+parts[i],value:a.decimal()??a.n+"/"+a.d}
 }
 return {ok:true,pair:line,value:parts.at(-1)!}
}

export function sequence(text:string,topic:number){
 if(topic!==8&&topic!==9)return
 const m=/^(?:cho )?cấp số (cộng|nhân) (?:có |với )?u_?1\s*=\s*(-?\d{1,5})\s*[,; ]+\s*(?:và )?(?:công sai |công bội )?([dq])\s*=\s*(-?\d{1,4})[.,; ]+\s*(?:tính|tìm) (?:số hạng )?u_?(\d{1,2})[.?!]?$/i.exec(text.trim().replaceAll("$",""))
 if(!m)return
 const add=topic===8,a=BigInt(m[2]!),d=BigInt(m[4]!),n=Number(m[5])
 if(n<1||add!==(m[1]!.toLowerCase()==="cộng")||m[3]!.toLowerCase()!==(add?"d":"q"))return
 const result=add?a+BigInt(n-1)*d:a*d**BigInt(n-1)
 let check=a
 for(let i=1;i<n;i++)check=add?check+d:check*d
 if(check!==result)return
 if(n===1)return "Theo giả thiết, $u_1="+a+"$."
 const expr=add?a+"+("+n+"-1)\\cdot("+d+")":a+"\\cdot("+d+")^{"+(n-1)+"}"
 return tips[topic]![0]!.split(".")[0]+".\nThay số được $u_{"+n+"}="+expr+"="+result+"$.\nKiểm tra bằng cách "+(add?"cộng":"nhân với")+" ("+d+") liên tiếp "+(n-1)+" lần từ "+a+", cũng được "+check+"."
}
