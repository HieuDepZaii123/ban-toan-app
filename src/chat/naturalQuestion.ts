import { tutorMath } from "../../server/chat/tutorMath.ts";
import { schoolTutor, singleDraw, triangleArea } from "./schoolTutor.ts";

type Mode = "solve" | "hint" | "check";
type Group = "nam" | "nữ";
type Linear = {topic:"linear"; data:{a:number;b:number;c:number}; target:"x"};
type Draw = {topic:"probability"; data:{nam:number;nữ:number}; target:Group; assumption:"uniform_selection"};
type Triangle = {topic:"triangle"; data:{base:number;height:number;unit:string}; target:"area"};
type Problem = Linear | Draw | Triangle;
type Missing = {intent:"clarify"; prompt:string; hint?:boolean; partial?:
  | {topic:"triangle"; base?:number; height?:number; unit:string}
  | {topic:"probability"; target:Group; nam?:number; nữ?:number; total?:number}};
type Question = {intent:Mode; problem:Problem} | Missing;
type Turn = {role:string; content:string};

const digits=["không","một","hai","ba","bốn","năm","sáu","bảy","tám","chín"];
function integer(phrase:string):number|undefined {
  if(/^-?\d{1,4}$/.test(phrase))return Number(phrase);
  const sign=phrase.startsWith("âm ")?-1:1;
  const words=phrase.replace(/^âm /,"").split(" ");
  let n=0;
  if(words[0]==="mười"){ n=10; words.shift(); }
  else if(words[1]==="mươi"){
    const tens=digits.indexOf(words[0]!);
    if(tens<2)return;
    n=tens*10;
    words.splice(0,2);
  }
  if(!words.length)return sign*n;
  if(words.length!==1)return;
  const unit=words[0]!;
  const d=n>=20&&unit==="mốt"?1:n>=10&&unit==="lăm"?5:n>=20&&unit==="tư"?4:digits.indexOf(unit);
  if(d<0||(n&&d===0))return;
  return sign*(n+d);
}

function clean(s:string){
  return s.normalize("NFC").toLowerCase().replace(/[−–]/g,"-").replace(/\s+/g," ").trim()
    .replace(/^(?:thầy|cô|bạn) ơi[,! ]+|^hãy /,"")
    .replace(/[.!?]+$/,"").replace(/(?:,? (?:nhé|ạ|với|giúp em|giúp mình))+$/,"").trim();
}
function linear(input:string):Linear|undefined {
  const s=input.replace(/^(?:giải(?: giúp em)?(?: phương trình)?|tìm x biết|tìm x sao cho)[:,]? /,"")
    .replace(/[.,]? (?:tìm số đó|hỏi số đó là bao nhiêu|số đó là bao nhiêu|tìm x)$/,"")
    .replace(/^(?:một số|x) (?:được )?nhân đôi/,"2 lần x")
    .replace(/^(?:một số|x) nhân (?:với )?(.+?) rồi /,"$1 lần x ")
    .replace(/^gấp đôi (?:một số|x)/,"2 lần x")
    .replace(/^một số /,"x ").replace(/ rồi /g," ").replace(/ cộng thêm /g," cộng ")
    .replace(/ trừ đi /g," trừ ").replace(/ (?:thì )?(?:được|bằng|cho kết quả là) /,"=")
    .replace(/ (?:lần|nhân với|nhân) x/,"x").replace(/ cộng /g,"+").replace(/ trừ /g,"-")
    .replace(/\s*([=+])\s*/g,"$1").replace(/ - /g,"-").replace(/(\d) x/g,"$1x");
  const m=/^([^x=+]*?)x(?:([+-])([^=]+))?=(.+)$/.exec(s);
  if(!m)return;
  const a=m[1]===""?1:m[1]==="-"?-1:integer(m[1]!);
  const k=m[3]?integer(m[3]):0,c=integer(m[4]!);
  if(a===undefined||k===undefined||c===undefined)return;
  return {topic:"linear",data:{a,b:m[2]==="-"?-k:k,c},target:"x"};
}

function draw(input:string):Draw|Missing|string|undefined {
  const s=input.replace(/học sinh/g,"bạn").replace(/(?:bốc|lấy|gọi) /g,"chọn ")
    .replace(/(?:khả năng|xác suất) /g,"xác suất ").replace(/chọn (?:trúng|được) /g,"chọn ")
    .replace(/(?:một|1) bạn (nam|nữ)(?= (?:là|bằng)|$)/,"bạn $1");
  const clauses=/^(?:một )?lớp(?: em| mình| \d{1,2}[a-z]\d?)? có (.+?)[.,;] (?:cô giáo |thầy giáo |cô |thầy |ta )?chọn (?:ngẫu nhiên (?:một|1) bạn|(?:một|1) bạn ngẫu nhiên)(?: lên bảng)?[.,;] (.+)$/.exec(s);
  if(!clauses)return;
  const request=/^(?:tính |hỏi )?xác suất (?:để )?(?:chọn |(?:bạn )?được chọn là )?(?:bạn )?(nam|nữ)(?: (?:là|bằng) bao nhiêu)?$/.exec(clauses[2]!);
  if(!request)return;
  const facts=clauses[1]!.split(/,? và |, (?:trong đó (?:có )?)?/);
  if(facts.length>2)return;
  const counts:Partial<Record<Group|"total",number>>={};
  for(const fact of facts){
    const parts=/^(.+?) (?:bạn )?(nam|nữ)$/.exec(fact);
    const key=parts?parts[2] as Group:"total";
    if(!parts&&!fact.endsWith(" bạn"))return;
    const n=integer(parts?parts[1]!:fact.slice(0,-4));
    if(n===undefined||n<0||counts[key]!==undefined)return;
    counts[key]=n;
  }
  if(counts.total!==undefined){
    if(counts.nam!==undefined)counts.nữ=counts.total-counts.nam;
    else if(counts.nữ!==undefined)counts.nam=counts.total-counts.nữ;
  }
  const {nam,nữ}=counts;
  if(nam===undefined||nữ===undefined){
    const target=request[1] as Group;
    return {intent:"clarify",partial:{topic:"probability",target,...counts},
      prompt:counts.total===undefined?"Lớp có tất cả bao nhiêu học sinh?":"Lớp có bao nhiêu bạn "+target+"?"};
  }
  if(nam<0||nữ<0||nam+nữ===0)return "Hãy kiểm tra sĩ số lớp. Sĩ số phải dương và không nhỏ hơn số bạn trong từng nhóm.";
  return {topic:"probability",data:{nam,nữ},target:request[1] as Group,assumption:"uniform_selection"};
}

function triangle(input:string):Triangle|Missing|string|undefined {
  const s=input.replace(/^(?:một |cho |cho một )?tam giác(?: [a-z]{3})? có /,"")
    .replace(/^(?:tính|tìm) diện tích (?:của )?tam giác(?: [a-z]{3})? (?:có|biết) /,"")
    .replace(/[.,] (?:hãy )?(?:(?:tính|tìm) )?diện tích(?: của)?(?: tam giác(?: đó| này| [a-z]{3})?)?(?: là bao nhiêu)?$/,"");
  if(!input.includes("tam giác")||!input.includes("diện tích"))return;
  const data:Partial<Triangle["data"]>={};
  for(const field of s.split(/,? và |, /)){
    const m=/^(?:độ dài )?(đáy|chiều cao)(?: tương ứng)?(?: là| bằng| dài)? (.+?)(?: ?(mm|cm|dm|km|m))?$/.exec(field);
    if(!m)return;
    const key=m[1]==="đáy"?"base":"height";
    const n=integer(m[2]!);
    if(n===undefined||data[key]!==undefined)return;
    if(n<=0)return "Đáy và chiều cao của tam giác phải dương.";
    if(data.unit!==undefined&&data.unit!==(m[3]??""))return "Hãy đổi đáy và chiều cao về cùng đơn vị trước khi tính.";
    data[key]=n;
    data.unit=m[3]??"";
  }
  if(data.base===undefined||data.height===undefined)return {
    intent:"clarify",partial:{...data,topic:"triangle",unit:data.unit??""},
    prompt:data.base===undefined?"Độ dài đáy tương ứng với chiều cao đã cho là bao nhiêu?":"Chiều cao ứng với đáy đã cho là bao nhiêu?"
  };
  return {topic:"triangle",target:"area",data:{base:data.base,height:data.height,unit:data.unit??""}};
}

export function parseQuestion(text:string,mode:Mode="solve"):Question|undefined {
  if(text.length>600)return;
  const s=clean(text);
  const prefix=/^(?:chỉ )?(?:gợi ý|hướng dẫn)(?: cho em| cho mình)?(?: bài này)?[:,]? /.exec(s);
  const suffix=/[.,;!?]? (?:chỉ gợi ý(?: thôi)?|gợi ý thôi|đừng cho đáp án)$/.exec(s);
  const body=s.slice(prefix?.[0].length??0,suffix?.index).replace(/[.!?]$/,"");
  const wantsHint=!!prefix||!!suffix;
  const problem=draw(body)??triangle(body)??linear(body);
  if(!problem)return;
  if(typeof problem==="string")return {intent:"clarify",prompt:problem};
  if("intent" in problem)return {...problem,hint:wantsHint||mode==="hint"};
  return {intent:wantsHint?"hint":mode,problem};
}

function formula({a,b,c}:Linear["data"]){
  return `${a}x${b===0?"":b>0?"+"+b:b}=${c}`;
}
function answer(p:Problem,hint:boolean){
  if(p.topic==="linear"){
    const eq=formula(p.data);
    if(p.data.a===0&&p.data.b!==0){
      if(hint)return "Hệ số của x bằng 0. So sánh hai hằng số ở hai vế.";
      return "Vế trái luôn bằng "+p.data.b+". "+(p.data.b===p.data.c?"Mọi số thực đều là nghiệm.":"Phương trình vô nghiệm.");
    }
    const solution=p.data.a===0?schoolTutor(eq,hint):
      tutorMath([{role:"user",content:eq}],"vi",hint?"hint":"solve","ask")?.fallback;
    if(solution)return "Gọi số cần tìm là x. Ta có $"+eq+"$.\n"+solution;
    return;
  }
  if(p.topic==="triangle"){
    const {base,height,unit}=p.data;
    return triangleArea(base,height,unit,hint);
  }
  const {nam,nữ}=p.data;
  const total=nam+nữ;
  if(!total)return;
  const result=singleDraw(total,p.data[p.target],p.target,hint);
  if(!result||hint)return result;
  const percent=p.data[p.target]*100;
  return result+(percent%total===0?` Tương đương ${percent/total}%.`:"");
}

export function naturalReply(turns:readonly Turn[],mode:Mode){
  const text=turns.at(-1)?.content??"";
  const s=clean(text);
  const follow=/^(?:gợi ý(?: cho em| cho mình)?(?: bài này)?|giải(?: luôn| chi tiết| bài này)|cho (?:em )?đáp án)$/.test(s);
  const guess=/^(?:em |mình )?(?:nghĩ |đoán )?x *(?:=|bằng|là) *(.+?)(?:,? (?:có )?đúng không)$/;
  const proposal=guess.exec(s);
  const change=/^(?:thế |vậy )?còn (?:bạn )?(nam|nữ)(?: thì sao)?$/.exec(s);
  const supplement=/^(?:(đáy|chiều cao)(?: là| bằng)? |(?:lớp (?:em )?có |có ))?([^.,!?]+?)(?: ?(mm|cm|dm|km|m)| (?:bạn|học sinh)(?: (nam|nữ))?)?$/.exec(s);
  if(supplement&&integer(supplement[2]!)!==undefined){
    const prior=turns.slice(0,-1).reverse().find(t=>t.role==="user");
    const previous=prior&&parseQuestion(prior.content);
    if(previous?.intent==="clarify"&&previous.partial&&mode!=="check"){
      const p=previous.partial,n=integer(supplement[2]!)!,hint=previous.hint||mode==="hint";
      if(p.topic==="triangle"){
        const missing=p.base===undefined?"đáy":"chiều cao";
        if(/bạn|học sinh/.test(s)||(supplement[1]&&supplement[1]!==missing))return previous.prompt;
        if((supplement[3]??"")!==p.unit)return "Hãy đổi đáy và chiều cao về cùng đơn vị trước khi tính.";
        return triangleArea(p.base??n,p.height??n,p.unit,hint);
      }
      if(supplement[1]||supplement[3])return previous.prompt;
      const group=supplement[4] as Group|undefined;
      if(group&&p[group]!==undefined)return previous.prompt;
      const total=p.total??(group?n+(p.nam??p.nữ??0):n);
      const known=group??(p.total!==undefined?p.target:p.nam!==undefined?"nam":"nữ");
      const count=p[known]??n;
      if(total<=0||count<0||count>total)return "Sĩ số phải dương và không nhỏ hơn số bạn trong từng nhóm.";
      return answer({topic:"probability",assumption:"uniform_selection",target:p.target,
        data:{nam:known==="nam"?count:total-count,nữ:known==="nữ"?count:total-count}},hint);
    }
  }
  if(follow||proposal||change){
    // Stop at the most recent exercise, even if it is outside our grammar.
    for(let i=turns.length-2;i>=0;i--){
      const prior=turns[i]!;
      if(prior.role!=="user")continue;
      const old=clean(prior.content);
      if(guess.test(old))continue;
      if(/^(?:gợi ý(?: cho em| cho mình)?(?: bài này)?|giải luôn|giải chi tiết|cho đáp án)$/.test(old))continue;
      const q=parseQuestion(prior.content);
      if(!q||q.intent==="clarify")return;
      const p=q.problem;
      if(change&&p.topic==="probability")return answer({...p,target:change[1] as Group},mode==="hint");
      if(proposal&&p.topic==="linear"){
        const x=integer(proposal[1]!);
        if(x===undefined)return;
        const {a,b,c}=p.data;
        const value=a*x+b;
        return `Thay x = ${x} vào vế trái được ${value}, vế phải bằng ${c}. `+
          (value!==c?"Hai vế khác nhau. Em kiểm tra lại phép chuyển vế nhé.":a?"Đúng, giá trị này thỏa phương trình.":"Đúng, nhưng mọi số thực đều thỏa mãn.");
      }
      if(follow&&mode!=="check")return answer(p,mode==="hint"||s.startsWith("gợi ý"));
      return;
    }
    return;
  }
  // Leave symbolic equations to the original solver, including guided retries.
  if(!/[à-ỹ]/i.test(text)||(/=/.test(text)&&!/gợi ý|hướng dẫn|đừng cho đáp án/.test(s)))return;
  const q=parseQuestion(text,mode);
  if(!q||q.intent==="check")return;
  if(q.intent==="clarify")return q.prompt;
  return answer(q.problem,q.intent==="hint");
}
