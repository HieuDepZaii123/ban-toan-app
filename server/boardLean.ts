import {execFile} from "node:child_process";
import {promisify} from "node:util";
import {existsSync} from "node:fs";
import {mkdtemp,writeFile,unlink,rmdir} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve,delimiter} from "node:path";
import type {Plugin} from "vite";
import {offsets,type Shape} from "../src/workshop/construction.ts";
import {integers} from "../src/workshop/quadrilateral.ts";

type XY=[string,string];
type Link={shape:string;anchors:string[];outputs:Record<string,string>};
type Request={kind:string;path:{name:string;x:number;y:number}[];links:Link[]};
const pair=(fn:(i:0|1)=>string):XY=>[fn(0),fn(1)];
const sub=(a:XY,b:XY)=>pair(i=>"("+a[i]+" - "+b[i]+")");
const dot=(a:XY,b:XY)=>"("+a[0]+"*"+b[0]+" + "+a[1]+"*"+b[1]+")";
const det=(a:XY,b:XY)=>"("+a[0]+"*"+b[1]+" - "+a[1]+"*"+b[0]+")";
function equation(kind:string,coords:XY[]){
  const [a,b,c]=coords as [XY,XY,XY], d=coords[3];
  const u=sub(b,a),v=sub(c,a),w=d?sub(d,c):v;
  switch(kind){
    case "parallel":return det(u,w)+" = 0";
    case "collinear":return det(u,v)+" = 0";
    case "perpendicular":return dot(u,w)+" = 0";
    case "midpoint":return u[0]+" = 2*"+v[0]+" ∧ "+u[1]+" = 2*"+v[1];
    case "equal":case "half":case "circle":return (kind==="half"?"4*":"")+dot(u,u)+" = "+dot(w,w);
    case "cyclic":{
      const z=sub(coords[3]!,a);
      return dot(u,u)+"*"+det(v,z)+" - "+dot(v,v)+"*"+det(u,z)+" + "+dot(z,z)+"*"+det(u,v)+" = 0";
    }
    default:throw Error("unsupported");
  }
}
const id=(n:unknown)=>typeof n==="string"&&/^[A-Za-z][A-Za-z0-9′']{0,12}$/.test(n);
// Labels are lookup keys only. Lean receives generated variables and numeric constants.
export function boardSource({kind,path,links}:Request){
  if(!Array.isArray(path)||!Array.isArray(links)||links.length>20||
    path.length!==(["collinear","midpoint","circle"].includes(kind)?3:4)||
    path.some(p=>!id(p.name)||![p.x,p.y].every(z=>Number.isFinite(z)&&Math.abs(z)<=1e50&&(z===0||Math.abs(z)>=1e-50))))throw Error("invalid");
  const defs=new Map<string,[Link,string]>();
  for(const link of links){
    if(!Array.isArray(link.anchors)||link.anchors.length>5||!link.anchors.every(id)||typeof link.shape!=="string")throw Error("invalid");
    for(const [key,n] of Object.entries(link.outputs)){
      if(!id(n)||defs.has(n))throw Error("invalid");
      defs.set(n,[link,key]);
    }
  }
  const inputs=new Map<string,XY>();
  let remaining=40;
  function get(n:string,depth=0):XY{
    if(!n||depth>6||--remaining<0)throw Error("snapshot");
    const def=defs.get(n);
    if(!def){
      if(!inputs.has(n))inputs.set(n,["x"+inputs.size,"y"+inputs.size]);
      return inputs.get(n)!;
    }
    const [{shape,anchors},key]=def;
    const [a,b,c]=anchors.map(p=>get(p,depth+1));
    if(!a||!b)throw Error("snapshot");
    const mid=(p:XY,q:XY)=>pair(i=>"(("+p[i]+" + "+q[i]+") / 2)");
    if((shape==="mid"||shape==="midline")&&key==="M")return mid(a,b);
    if(shape==="midline"&&key==="N"&&c)return mid(a,c);
    if(shape==="halfTurn"&&key==="Q")return pair(i=>"(2*"+a[i]+" - "+b[i]+")");
    if(shape==="parallel"&&key==="O"&&c)return mid(a,c);
    if(shape==="parallel"&&key==="D"&&c)return pair(i=>"("+a[i]+" + "+c[i]+" - "+b[i]+")");
    if(shape==="parallelLine"&&key==="D"&&c)return pair(i=>"("+c[i]+" + "+b[i]+" - "+a[i]+")");
    const table=Object.hasOwn(offsets,shape)?offsets[shape as Shape]:undefined;
    const row=table?.[key];
    if(!row)throw Error("snapshot");
    const [u,v,d]=row,delta=sub(b,a);
    const result=pair(i=>"("+a[i]+" + ("+u+"*"+delta[i]+(i?" - ":" + ")+v+"*"+delta[i?0:1]+") / "+d+")");
    if(result.some(s=>s.length>900))throw Error("snapshot");
    return result;
  }
  let coords:XY[]|undefined;
  if(path.some(p=>defs.has(p.name))){
    try{coords=path.map(p=>get(p.name))}catch{coords=undefined}
  }
  if(coords&&inputs.size){
    const goal=equation(kind,coords);
    if(goal.length<=6000)return {scope:"construction",source:"import Mathlib.Data.Real.Basic\nimport Mathlib.Tactic.Ring.Basic\nexample ("+[...inputs.values()].flat().join(" ")+" : ℝ) : "+goal+" := by\n  "+(kind==="midpoint"?"constructor <;> ":"")+"ring1\n"};
  }
  const nums=integers(path.flatMap(p=>[p.x,p.y]));
  const goal=equation(kind,path.map((_,j)=>pair(i=>"("+nums[2*j+i]+" : Int)")));
  return {scope:"snapshot",source:"example : "+goal+" := by decide +kernel\n"};
}

export async function verifyBoard(data:Request){
  const {scope,source}=boardSource(data);
  const cwd=resolve("lean"),local=resolve("../lean-4.24.0-windows/bin");
  const bin=process.env.LEAN_BIN_DIR||(existsSync(join(local,"lake.exe"))?local:"");
  const env={...process.env};
  if(bin)env.PATH=bin+delimiter+process.env.PATH;
  const dir=await mkdtemp(join(tmpdir(),"bt-board-"));
  const file=join(dir,"Goal.lean");
  try{
    await writeFile(file,source);
    const tool=scope==="construction"?"lake":"lean";
    const exe=bin?join(bin,tool+(process.platform==="win32"?".exe":"")):tool;
    await promisify(execFile)(exe,[...(tool==="lake"?["env","lean"]:[]),file],{cwd,env,timeout:90000,windowsHide:true,maxBuffer:65536});
    return {scope,verified:true};
  }catch{return {scope,verified:false}}
  finally{await unlink(file).catch(()=>{});await rmdir(dir).catch(()=>{})}
}
export function boardLean():Plugin{
  let busy=false;
  return {name:"local-board-lean",apply:"serve",configureServer(server){
    server.middlewares.use("/api/board-lean",async(req,res)=>{
      const host=req.headers.host??"";
      if(req.method!=="POST"||!["127.0.0.1","::1","::ffff:127.0.0.1"].includes(req.socket.remoteAddress??"")||
        !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)||req.headers.origin!=="http://"+host||
        req.headers["content-type"]!=="application/json"){res.writeHead(403).end();return}
      if(busy){res.writeHead(429).end();return}
      busy=true;
      try{
        let raw="";
        req.setEncoding("utf8");
        for await(const chunk of req){raw+=chunk;if(raw.length>12000){res.writeHead(413).end();return}}
        const result=await verifyBoard(JSON.parse(raw));
        res.writeHead(200,{"Content-Type":"application/json","Cache-Control":"no-store"}).end(JSON.stringify(result));
      }catch{res.writeHead(400).end()}finally{busy=false}
    });
  }};
}
