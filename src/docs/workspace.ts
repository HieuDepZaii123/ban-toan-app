import { DOC_DRAFT_KEY } from "./draft.ts";

export type Copy = {title:string; text:string; tex?:boolean};
export type Snapshot = Copy & {time:number};
export type Workspace = Copy & {saved:Snapshot[]};

export function loadWorkspace():{data:Workspace; raw:string|null; failed:boolean}{
  const empty={title:"",text:"",saved:[]};
  try{
    const raw=localStorage.getItem(DOC_DRAFT_KEY);
    if(raw===null)return {data:empty,raw,failed:false};
    const parsed=JSON.parse(raw);
    const {title="",text,saved=[]}=parsed;
    if(typeof title!=="string"||typeof text!=="string"||!Array.isArray(saved)||
      !saved.every(x=>x&&typeof x.title==="string"&&typeof x.text==="string"&&Number.isFinite(x.time)))throw Error();
    return {data:{title,text,saved,tex:parsed.tex===true},raw,failed:false};
  }catch{return {data:empty,raw:null,failed:true};}
}

export function archive({title,text,saved,tex=false}:Workspace):Snapshot[]{
  if(!text.trim() || saved.some(s=>s.title===title&&s.text===text&&!!s.tex===tex))return saved;
  return [{title,text,tex,time:Date.now()},...saved];
}

export function fileBase({title,text}:Copy){
  const source=title.trim()||/^# (.+)$/m.exec(text)?.[1]||/\\(?:title|section\*?)\{([^{}\n]+)\}/.exec(text)?.[1]||"";
  const safe=Array.from(source.normalize("NFC").replace(/[\\/:*?"<>|]/g," ")
    .replace(/\p{Cc}/gu," ").replace(/\s+/g," ").trim()
    .replace(/(?:\.(?:pdf|docx|txt|tex))+$/i,"")).slice(0,80).join("").replace(/[. ]+$/,"");
  return /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(safe)?"_"+safe:safe||"ban-toan";
}

export function insertMath(text:string,start:number,end:number,template:string,operator=false){
  // Keep the existing delimiters when selecting a whole formula or part of one.
  let marker="$";
  for(const match of text.matchAll(/\\\[[\s\S]*?\\\]|\\\(.*?\\\)|\\begin\{(align\*?|equation\*?|gather\*?)\}[\s\S]*?\\end\{\1\}|\$\$[\s\S]+?\$\$|\$[^$\n]+\$/g)){
    const left=match.index;
    if(left>start)break;
    const right=left+match[0].length;
    const width=match[1]?match[1].length+8:match[0].startsWith("$$")||match[0].startsWith("\\")?2:1;
    const tail=match[1]?width-2:width;
    if(start===left&&end===right){
      start+=width;
      end-=tail;
    }
    if(start>=left+width&&end<=right-tail){
      marker="";
      break;
    }
  }
  const selected=text.slice(start,end);
  if(operator){
    const pair=!!marker||!!selected;
    const left=pair?(selected||"x"):"";
    const prefix=marker+left+" "+template+" ";
    const from=start+prefix.length;
    return {text:text.slice(0,start)+prefix+(pair?"y":"")+marker+text.slice(end),from,to:from+(pair?1:0)};
  }
  const index=template.indexOf("◊");
  const body=template.replace("◊",()=>selected||"x");
  const value=marker+body+marker;
  const from=start+marker.length+index;
  return {text:text.slice(0,start)+value+text.slice(end),from,to:from+(selected.length||1)};
}
