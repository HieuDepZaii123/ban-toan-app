import {cards,type CardId} from "../content/cards.ts";
import {exact,type Exact} from "../chat/exactNumber.ts";
import type {Lang} from "../lib/math.ts";
import {t} from "../lib/text.ts";

export const subjects=["quadratic","derivative","triangle","probability"] as const satisfies readonly CardId[];
export type Subject=typeof subjects[number];
export type Mark="first"|"corrected"|"shown"|"missed";
export type Sheet={day:string;order:Subject[];marks:Partial<Record<Subject,Mark>>;index:number;round:number;credited:Subject[]};
export const sheetKey="ban-toan-warmup-v1";

function prioritize(wrong:Record<string,number>) {
  const weights=new Map<string,number>();
  for(const key of Object.keys(wrong)){
    const stream=cards.find(c=>key.startsWith(c.id+":"))?.stream;
    if(stream)weights.set(stream,(weights.get(stream)??0)+1);
  }
  const weight=(id:Subject)=>weights.get(cards.find(c=>c.id===id)!.stream)??0;
  return [...subjects].sort((a,b)=>weight(b)-weight(a));
}
export function loadSheet(day:string,wrong:Record<string,number>):Sheet{
  try{
    const item=JSON.parse(localStorage.getItem(sheetKey)??"null") as Sheet|null;
    if(item?.day===day && Array.isArray(item.order) && item.order.length===4 && subjects.every(id=>item.order.includes(id))
        && Number.isInteger(item.round) && item.round>=0 && item.round<100000 && Number.isInteger(item.index)
        && item.index>=0 && item.index<=4 && Array.isArray(item.credited) && item.credited.every(id=>subjects.includes(id))
        && item.marks && typeof item.marks==="object" && !Array.isArray(item.marks)
        && Object.keys(item.marks).every(key=>subjects.includes(key as Subject))
        && item.order.every((id,i)=>{
          const value=item.marks[id];
          if(i>item.index)return value===undefined;
          if(i===item.index && (value===undefined||value==="missed"))return true;
          return value==="first"||value==="corrected"||value==="shown";
        }))return item;
  }catch{/* Private browsing, blocked storage or an old format. */}
  return {day,order:prioritize(wrong),index:0,round:0,marks:{},credited:[]};
}
export function reroll(sheet:Sheet):Sheet{
  const priority=(id:Subject)=>sheet.marks[id]==="shown"?0:sheet.marks[id]==="corrected"?1:2;
  const order=[...sheet.order].sort((a,b)=>priority(a)-priority(b));
  return {...sheet,order,index:0,round:sheet.round+1,marks:{}};
}

export type Diagram=
  |{kind:"plot";b:number;c:number;at:number;tangent:boolean}
  |{kind:"triangle";u:number;v:number;w:number}
  |{kind:"dice";face:number;target:number};
type Item={prompt:string;hint:string;work:string;answer:Exact;diagram:Diagram};
export function warmup(id:Subject,day:string,round:number,lang:Lang):Item{
  const n=Number(day.replaceAll("-",""))+round*7;
  const tr=(vi:string,en:string)=>t(lang,vi,en);
  if(id==="triangle"){
    const [a,b,h]=([[3,4,5],[5,12,13],[8,15,17]] as const)[n%3]!;
    const scale=1+Math.floor(n/3)%4;
    const u=a*scale,v=b*scale,w=h*scale;
    return {
      prompt:tr(`Tam giác ABC vuông tại A, AB = ${u}, AC = ${v}. Tính BC.`,`Triangle ABC is right-angled at A. AB = ${u} and AC = ${v}. Find BC.`),
      hint:tr("Cạnh huyền đối diện góc vuông. Dùng định lý Pythagore.","The hypotenuse is opposite the right angle. Use the Pythagorean theorem."),
      work:`BC² = ${u}² + ${v}² = ${w*w}. `+tr(`Vì BC > 0 nên BC = ${w}.`,`Since BC > 0, BC = ${w}.`),
      answer:exact(BigInt(w)),diagram:{kind:"triangle",u,v,w},
    };
  }
  if(id==="probability"){
    const face=n%6+1, k=2+(n%5), target=face+k;
    // Ordered pairs, equally likely before restriction. Count the overlap (face,face) once.
    let valid=0,hits=0;
    for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i===face||j===face){valid++;if(i+j>=target)hits++;}
    return {
      prompt:tr(`Gieo độc lập hai xúc xắc cân đối. Biết ít nhất một con ra ${face}, xác suất tổng từ ${target} trở lên là bao nhiêu?`,`Roll two fair dice independently. Given that at least one shows ${face}, what is the probability of a total of at least ${target}?`),
      hint:tr(`Chỉ đếm hàng ${face} và cột ${face}. Ô giao nhau tính một lần.`,`Count row ${face} and column ${face} only. Count the shared cell once.`),
      work:tr(`Có 6 + 6 − 1 = ${valid} cặp có thứ tự đồng khả năng sau khi biết điều kiện. Trong đó ${hits} cặp có tổng ≥ ${target}. Vậy P = ${hits}/${valid}.`,
        `There are 6 + 6 − 1 = ${valid} equally likely ordered pairs after conditioning. Of those, ${hits} total at least ${target}. So P = ${hits}/${valid}.`),
      answer:exact(BigInt(hits),BigInt(valid)),diagram:{kind:"dice",face,target},
    };
  }
  const tangent=id==="derivative";
  const a=n+(tangent?13:0);
  const b=[-4,-2,2,4][a%4]!, c=a%5+1, at=[-2,-1,1,2][Math.floor(a/4)%4]!;
  const sign=b>0?" + ":" − ";
  const f=`x²${sign}${Math.abs(b)}x + ${c}`;
  const y=at*at+b*at+c,m=2*at+b;
  return {
    prompt:`f(x) = ${f}. `+tr("Tính ","Find ")+(tangent?"f′":"f")+`(${at}).`,
    hint:tangent?tr("Đạo hàm của x² là 2x. Hằng số có đạo hàm bằng 0.","The derivative of x² is 2x. A constant has derivative zero."):
      tr("Thay x vào từng hạng tử. Đặt số âm trong ngoặc trước khi bình phương.","Substitute into each term. Put a negative number in brackets before squaring."),
    work:tangent?`f′(x) = 2x${sign}${Math.abs(b)}. f′(${at}) = 2·(${at})${sign}${Math.abs(b)} = ${m}.`:
      `f(${at}) = (${at})²${sign}${Math.abs(b)}·(${at}) + ${c} = ${y}.`,
    answer:exact(BigInt(tangent?m:y)),diagram:{kind:"plot",b,c,at,tangent},
  };
}
