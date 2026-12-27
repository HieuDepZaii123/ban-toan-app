export type Mode = "river" | "tree";
export type Reading =
  | { kind:"river"; d:number; alpha:number; beta:number }
  | { kind:"tree"; d:number; alpha:number; eye:number };
export type Key = "d" | "alpha" | "beta" | "eye";
export const fields = {
  d:     { min:5,  max:100, step:0.1,  unit:"m" },
  alpha: { min:10, max:75,  step:0.1,  unit:"°" },
  beta:  { min:10, max:75,  step:0.1,  unit:"°" },
  eye:   { min:0,  max:2.5, step:0.01, unit:"m" }
} as const;
export const starts = {
  river:{kind:"river",d:40,alpha:45,beta:60},
  tree:{kind:"tree",d:15,alpha:35,eye:1.5}
} as const;
export const tolerances = [0,0.5,1,2] as const;
export type Entry = { reading:Reading; error:number };

const rad = Math.PI/180;
const tan = (a:number) => Math.tan(a*rad);
export function controls(r:Reading):[Key,number][] {
  return [["d",r.d],["alpha",r.alpha],r.kind==="river"?["beta",r.beta]:["eye",r.eye]];
}
export function inDomain(k:Key,n:number) {
  const {min,max,step} = fields[k];
  return Number.isFinite(n) && n>=min && n<=max && n===Math.round(n/step)/(1/step);
}
export function parseValue(k:Key,text:string) {
  const value=text.trim().replace(",",".");
  if(!/^(?:\d+|\d*\.\d+)$/.test(value)) return null;
  const fraction=value.split(".")[1]?.replace(/0+$/,"")??"";
  const n=Number(value);
  return fraction.length<=(k==="eye"?2:1) && inDomain(k,n)?n:null;
}
export function isReading(value:unknown):value is Reading {
  if(typeof value!=="object" || !value) return false;
  const r=value as Partial<Reading>;
  return !!(r.kind==="tree" || r.kind==="river") && controls(r as Reading).every(([k,n])=>inDomain(k,n));
}

// All angles are measured from the horizontal, in degrees.
// A river sight has its perpendicular foot strictly between A and B.
// Tree height includes eye height above the common level ground.
function solve(r:Reading, shift:number) {
  const slope=tan(r.alpha+shift);
  if(r.kind==="tree") return {h:r.eye+r.d*slope,x:r.d};
  const h=r.d/(1/slope+1/tan(r.beta+shift));
  return {h,x:h/slope};
}
function bounds(reading:Reading,error:number) {
  const center=solve(reading,0);
  const low=solve(reading,-error).h, high=solve(reading,error).h;
  return {...center,low,high,span:high-low};
}
export function survey(r:Reading,error:number) {
  if(!isReading(r) || !Number.isFinite(error) || error<0 || error>2) throw RangeError("Invalid survey");
  return bounds(r,error);
}

// Move A and B away from (or toward) the foot by the same factor.
// For a tree, change only the viewing distance. Keep the target fixed.
// Do not round these simulated angles to the resolution of the instrument.
export function compareStations(r:Reading,error:number) {
  survey(r,error);
  return [0.75,1,1.5].map(factor=>{
    const turn=(a:number)=>factor===1?a:Math.atan(tan(a)/factor)/rad;
    const d=r.d*factor, alpha=turn(r.alpha);
    const sight:Reading=r.kind==="river"?{kind:"river",d,alpha,beta:turn(r.beta)}:{...r,d,alpha};
    const inRange=controls(sight).every(([k,v])=>v>=fields[k].min && v<=fields[k].max);
    return {factor,sight,inRange,...bounds(sight,error)};
  });
}

// Ratios are independent of scale. Clamp the two sight lines separately.
export function aim(r:Reading,x:number,rise:number):Reading {
  if(!Number.isFinite(x) || !Number.isFinite(rise)) return r;
  const angle=(run:number)=>Math.min(75,Math.max(10,Math.round(Math.atan2(Math.max(0,rise),Math.max(0,run))/rad*10)/10));
  if(r.kind==="tree") return {...r,alpha:angle(r.d)};
  return {...r,alpha:angle(x),beta:angle(r.d-x)};
}
const entryKey=({reading:r,error}:Entry)=>[r.kind,...controls(r).map(([,n])=>n),error].join("/");
export function readBook(text:string):Entry[] {
  const book:Entry[]=[];
  try {
    const parsed:unknown=JSON.parse(text);
    if(!Array.isArray(parsed))return book;
    const seen=new Set<string>();
    for(const row of parsed){
      if(!row||!isReading(row.reading)||!tolerances.some(e=>row.error===e))continue;
      const r:Reading=row.reading;
      const entry:Entry={reading:r.kind==="river"?
        {kind:r.kind,d:r.d,alpha:r.alpha,beta:r.beta}:{kind:r.kind,d:r.d,alpha:r.alpha,eye:r.eye},error:row.error};
      const id=entryKey(entry);
      if(seen.has(id))continue;
      seen.add(id);
      book.push(entry);
      if(book.length===12)break;
    }
  } catch { /* Damaged local data should not prevent a new session. */ }
  return book;
}
export function record(book:Entry[],entry:Entry) {
  const id=entryKey(entry);
  return [entry,...book.filter(row=>entryKey(row)!==id)].slice(0,12);
}
export function asCsv(book:Entry[],vi:boolean) {
  const header=vi?["Đối tượng","d (m)","α (°)","β (°)","Tầm mắt (m)","Sai số góc (±°)","Kết quả (m)","Cận dưới (m)","Cận trên (m)"]:
    ["Target","d (m)","α (°)","β (°)","Eye height (m)","Angle error (±°)","Estimate (m)","Lower (m)","Upper (m)"];
  const lines=book.map(({reading:r,error})=>{
    const {h,low,high}=survey(r,error);
    return [r.kind==="river"?(vi?"Sông":"River"):(vi?"Cây":"Tree"),r.d,r.alpha,
      r.kind==="river"?r.beta:"",r.kind==="tree"?r.eye:"",error,h.toFixed(6),low.toFixed(6),high.toFixed(6)];
  });
  return "\uFEFF"+[header,...lines].map(row=>row.join(",")).join("\r\n")+"\r\n";
}

export type Mission =
  | {reading:Reading; question:"measure"|"distance"}
  | {reading:Extract<Reading,{kind:"tree"}>; question:"slope"}
  | {reading:Extract<Reading,{kind:"river"}>; question:"foot"}
  | {reading:Reading; question:"low"|"high"; error:number};
export const missions:Mission[]=[
  {reading:{kind:"river",d:40,alpha:45,beta:45},question:"measure"},
  {reading:{kind:"tree",d:12,alpha:45,eye:1.6},question:"measure"},
  {reading:{kind:"river",d:36,alpha:30,beta:60},question:"measure"},
  {reading:{kind:"tree",d:20,alpha:30,eye:1.5},question:"slope"},
  {reading:{kind:"river",d:32,alpha:45,beta:45},question:"distance"},
  {reading:{kind:"tree",d:17.5,alpha:45,eye:1.5},question:"distance"}
];
export function fromEntry({reading,error}:Entry):Mission[] {
  const tasks:Mission[]=[
    {reading,question:"measure"},
    reading.kind==="river"?{reading,question:"foot"}:{reading,question:"slope"}
  ];
  if(error>0)tasks.push({reading,question:"low",error},{reading,question:"high",error});
  return tasks;
}
export function missionAnswer(task:Mission) {
  const {reading:r,question}=task;
  if("error" in task)return survey(r,task.error)[task.question];
  const {h,x}=survey(r,0);
  if(question==="foot") return x;
  if(question==="distance") return r.d;
  if(question==="slope") return r.d/Math.cos(r.alpha*rad);
  return h;
}
const matchesCm=(n:number,expected:number)=>Math.abs(n-expected)<=0.005+1e-11;
export function score(mission:Mission,text:string) {
  const n=text.trim().replace(",",".");
  if(!/^(?:\d+|\d*\.\d+)$/.test(n) || !Number.isFinite(+n))return "invalid";
  return matchesCm(+n,missionAnswer(mission))?"correct":"wrong";
}

// Offer a more specific hint only if the submitted number matches a related
// quantity to the requested centimetre precision. Never infer intent.
export function relatedValue(task:Mission,text:string) {
  if(score(task,text)!=="wrong")return null;
  const value=Number(text.trim().replace(",","."));
  const {reading:r,question}=task;
  const {h,x}=survey(r,0);
  if("error" in task) {
    if(matchesCm(value,h))return "nominal";
    const {high,low}=survey(r,task.error);
    if(matchesCm(value,question==="high"?low:high))return "otherBound";
  }else if(question==="measure" && r.kind==="tree" && matchesCm(value,h-r.eye))return "rise";
  else if(question==="slope" && matchesCm(value,r.d))return "horizontal";
  else if(question==="foot" && matchesCm(value,r.d-x))return "otherFoot";
  else if(question==="distance" && r.kind==="tree" && matchesCm(value,h/tan(r.alpha)))return "eye";
  return null;
}
