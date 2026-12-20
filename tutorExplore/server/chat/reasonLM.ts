import model from "./reason-model.json" with {type:"json"};
import {frac,fPlain,fadd,fsub,fmul,fdiv} from "./symbolicCore.ts";

function project(x:number[],m:number[][]){
 const out=Array<number>(m[0]!.length).fill(0);
 for(let i=0;i<x.length;i++)for(let j=0;j<out.length;j++)
  out[j]=out[j]!+x[i]!*m[i]![j]!;
 return out;
}
export function generatePlan(tokens:string[],length=4){
 let h=Array<number>(model.R.length).fill(0);
 function feed(i:number){
  h=project(h,model.R).map((v,j)=>Math.tanh(v+model.E[i]![j]!));
 }
 for(const token of tokens){
  const i=model.vocab.indexOf(token);
  if(i<0)return "";
  feed(i);
 }
 const output=[];
 for(let j=0;j<length;j++){
  const logits=project(h,model.W);
  const i=logits.indexOf(Math.max(...logits));
  output.push(model.vocab[i]);feed(i);
 }
 return output.join(" ");
}
const verbs=[
 ["cộng thêm","tăng thêm","cộng với","cộng"],
 ["trừ đi","giảm đi","bớt đi","trừ"],
 ["nhân với","nhân cho","nhân","nhân tiếp với"],
 ["chia cho","chia","chia tiếp cho","chia đều cho"]
];
export function localPlan(s:string){
 if(!/^(bắt đầu với|lấy số|cho số) /.test(s))return null;
 const text=s.replace(/, /g," ").replace(/ (?:hỏi kết quả|được bao nhiêu)$/,"");
 const m=text.match(/^(bắt đầu với|lấy số|cho số) (-?\d{1,4}) ([\p{L} ]{2,24}) (-?\d{1,4}) (rồi|sau đó|tiếp theo) ([\p{L} ]{2,24}) (-?\d{1,4})(?: rồi ([\p{L} ]{2,24}) (-?\d{1,4}))?$/u);
 if(!m)return null;
 const plan=generatePlan([...text.replace(/-?\d+/g,"#").split(" "),":"],m[8]?6:4);
 const names=["cộng","trừ","nhân","chia"];
 const ids=[m[3]!,m[6]!,...(m[8]?[m[8]]:[])].map(v=>verbs.findIndex(group=>group.includes(v)));
 if(ids.includes(-1)||plan!==ids.map(i=>names[i]).join(" rồi ")+" .")return null;
 const hint="Thực hiện theo thứ tự đã nêu, "+plan.slice(0,-2)+".";
 let v=frac(Number(m[2]));
 const lines=[hint];
 for(const [j,i] of ids.entries()){
  const b=frac(Number(m[[4,7,9][j]!]));
  if(i===3&&!b.n)return {hint:"Kiểm tra số chia trước khi tính.",full:"Bước "+(j+1)+" chia cho 0 nên biểu thức không xác định."};
  const r=[fadd,fsub,fmul,fdiv][i]!(v,b);
  lines.push("Bước "+(j+1)+". ("+fPlain(v)+") "+["+", "−","×","÷"][i]+" ("+b.n+") = "+fPlain(r));
  v=r;
 }
 return {hint,full:lines.join("\n")};
}

