import {weights} from "./routerWeights.ts";
export function classify(text:string){
 const s=text.toLowerCase().slice(0,350);
 let best=0.35,label="";
 for(const [topic,v] of Object.entries(weights)){
 let score=0;
 for(let i=0;i<s.length-2;i++)score+=v[s.slice(i,i+3)]??0;
 if(score>best){best=score;label=topic}
 }
 return label;
}
