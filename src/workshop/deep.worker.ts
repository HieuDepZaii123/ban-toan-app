import {bridgePlans,type FirstMove} from "./bridgeSearch.ts";
import type {Relation} from "./symbolic.ts";
import type {Named,FigureLink} from "./linkedFigures.ts";

type Request={kind:Relation;path:Named[];links:FigureLink[];depth:number;move:FirstMove};
let plans:ReturnType<typeof bridgePlans>|undefined;
let running=false;
let timer:ReturnType<typeof setTimeout>|undefined;
let until=0;
function batch(){
  if(!plans||!running)return;
  const start=performance.now();
  let next=plans.next();
  while(!next.done && performance.now()-start<60)next=plans.next();
  if(next.done){
    self.postMessage({phase:next.value?"found":"empty",proof:next.value});
    running=false;
    return;
  }
  running=performance.now()<until;
  self.postMessage({phase:running?"running":"paused",...next.value});
  if(running)timer=setTimeout(batch,0);
}
self.onmessage=(event:MessageEvent<Request|"resume"|"pause">)=>{
  clearTimeout(timer);
  const data=event.data;
  if(data==="pause"){running=false;self.postMessage({phase:"paused"});return;}
  if(data!=="resume")plans=bridgePlans(data.kind,data.path,data.links,data.depth,data.move);
  running=true;
  until=performance.now()+10000;
  batch();
};
