import type { ReactNode } from "react";

// Each drawing uses a 360 × 176 sheet. Keep the construction lazy: only the open
// exercise should allocate SVG elements, especially for arrays of objects.
export type Scenes = Record<string, [description: string, draw: () => ReactNode]>;
export const ink = "#183a44", teal = "#096655", rust = "#a23f20", blue = "#27557b";
export const mint = "#c3eadd", gold = "#ffd584", peach = "#ffdfc7", sky = "#d7ebf8";
export const paper = "#fffcf4", guide = "#647d80";

export function repeat(n: number, draw: (i: number) => ReactNode) {
  return Array.from({ length: n }, (_, i) => <g key={i}>{draw(i)}</g>);
}

export function label(x: number, y: number, text: string | number, color = ink, size = 18) {
  return <text x={x} y={y} dy="0.35em" fill={color} fontSize={size} fontWeight={600} textAnchor="middle">{text}</text>;
}

export function box(x: number, y: number, w: number, h: number, fill = mint, stroke = teal, r = 0) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={stroke} strokeWidth={2}/>;
}

export function path(d: string, fill = "none", stroke = teal, width = 2.5) {
  return <path d={d} fill={fill} stroke={stroke} strokeWidth={width}/>;
}

export function dot(x: number, y: number, r = 5, fill = rust, stroke = "none") {
  return <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={2.5}/>;
}

export function line(x: number, y: number, u: number, v: number, color = ink, width = 2.5, dashed = false) {
  return <line x1={x} y1={y} x2={u} y2={v} stroke={color} strokeWidth={width} strokeDasharray={dashed ? "5 5" : undefined}/>;
}

export function arrow(x: number, y: number, u: number, v: number, color = teal, width = 2.5) {
  const angle = Math.atan2(v-y, u-x) * 180 / Math.PI;
  return <>{line(x,y,u,v,color,width)}
    <path d="M-9 -4.5 L0 0 L-9 4.5" transform={"translate("+u+" "+v+") rotate("+angle+")"}
      fill="none" stroke={color} strokeWidth={width}/></>;
}

export function span(x: number, u: number, y: number, text: string, color = teal) {
  return <>{line(x,y,u,y,color,1.8)}{line(x,y-5,x,y+5,color,2)}{line(u,y-5,u,y+5,color,2)}
    {label((x+u)/2,y-16,text,color)}</>;
}

// A single local, transparent storybook atlas (WebP: about a sixth of the PNG it replaced). The windows follow its actual
// gutters, not an assumed 4 × 4 pixel-perfect grid.
const atlas = new URL("./objects.webp", import.meta.url).href;
const objects = ["bus","train","taxi","sub","cat","dog","rabbit","robot",
  "book","pencil","ticket","gift","orange","shirt","parcel","home"] as const;
export type ObjectName = typeof objects[number];

export function picture(name: ObjectName, x: number, y: number, size = 88) {
  const i = objects.indexOf(name), col = i % 4, row = Math.floor(i/4);
  const left = [5,308,631,939][col]!, top = [10,311,640,944][row]!;
  const width = [303,322,308,315][col]!, height = [301,329,304,310][row]!;
  return <svg x={x-size/2} y={y-size/2} width={size} height={size} overflow="hidden"
    viewBox={[left,top,width,height].join(" ")} aria-hidden="true">
    <image width={1254} height={1254} href={atlas}/>
  </svg>;
}

export function badge(x: number, y: number, w: number, text: string | number, warm = false, size = 19) {
  return <>{box(x-w/2,y-19,w,38,warm ? peach : mint,warm ? rust : teal,9)}
    {label(x,y,text,warm ? rust : teal,size)}</>;
}

type Group = [caption: string, amount: string, object?: ObjectName];
export function pair(left: Group, right: Group, sign = "?") {
  return <>{[left,right].map(([caption,amount,object], i) => {
    const x = i ? 264 : 96;
    return <g key={i}>
      {object ? picture(object,x,56,88) : dot(x,60,52,i ? peach : mint)}
      {label(x,object ? 116 : 60,amount,i ? rust : teal,amount.length > 8 ? 17 : 21)}
      {label(x,146,caption,ink,16)}
    </g>;
  })}{label(180,76,sign,ink,26)}</>;
}

// A three-stage input / operation / output diagram.
export function flow(a: string, b: string, c: string, captions: [string,string,string]) {
  return <>{[a,b,c].map((value,i) => {
    const x = [56,180,304][i]!;
    return <g key={i}>
      {label(x,48,captions[i]!,ink,16)}
      {box(x-(i===1 ? 58 : 46),74,i===1 ? 116 : 92,56,i===1 ? mint : i ? peach : sky,i===1 ? teal : i ? rust : blue, i===1 ? 8 : 26)}
      {label(x,102,value,i===1 ? teal : i ? rust : blue,value.length > 7 ? 16 : 19)}
    </g>;
  })}{arrow(106,102,118,102)}{arrow(242,102,254,102)}</>;
}

export function tiles(values: (string | number)[], note: string, accent = -1) {
  const step = Math.min(78,322/values.length);
  return <>{values.map((v,i) => {
    const x = 180 + (i-(values.length-1)/2)*step;
    return <g key={i}>{box(x-step/2+5,34,step-10,68,i===accent ? gold : sky,i===accent ? rust : blue,8)}
      {label(x,68,v,ink,24)}</g>;
  })}{label(180,135,note,teal)}</>;
}

export function strip(parts: number, filled: number, top: string, bottom: string, sub = 1) {
  return <>{span(30,330,53,top)}
    {repeat(parts,i => box(30+i*300/parts,67,300/parts,43,i<filled ? mint : paper,teal))}
    {repeat(parts*(sub-1),i => {
      const x = 30+(Math.floor(i/(sub-1))+(i%(sub-1)+1)/sub)*300/parts;
      return line(x,67,x,110,guide,1,true);
    })}{label(180,141,bottom,rust)}</>;
}

export function portion(value: number, total: number, name: string, part: string, rest = "?") {
  const width = 300*value/total;
  return <>{span(30,330,49,name)}{box(30,64,300,42,peach,rust,5)}
    {box(30,64,width,42,mint,teal,4)}
    {line(30+width/2,107,104,127,teal,1.8)}{label(104,143,part,teal)}
    {line(180+width/2,107,262,127,rust,1.8)}{label(262,143,rest,rust)}</>;
}

export function columns(data: number[], names: string[], segmented = false) {
  const step = 294/data.length, max = Math.max(...data);
  return <>{repeat(data.length,i=>{
    const x = 33 + step*(i+0.5), value = data[i]!, h = 88*value/max;
    return <>{box(x-26,123-h,52,h,i%2 ? gold : mint,i%2 ? rust : teal,2)}
      {segmented ? repeat(value-1,k=>line(x-26,123-(k+1)*h/value,x+26,123-(k+1)*h/value,ink,1.4)) : label(x,107-h,value)}
      {label(x,146,names[i]!,ink,16)}</>;
  })}{line(24,124,336,124)}</>;
}

export function pie(values: number[], captions: string[]) {
  const colors = [blue,teal,rust], fills = ["#93c9ed",mint,gold];
  return <>{repeat(values.length,i=>{
    const from = values.slice(0,i).reduce((a,b)=>a+b,0), value = values[i]!;
    const point = (v: number) => [102+68*Math.sin(v*Math.PI/50),88-68*Math.cos(v*Math.PI/50)].join(" ");
    const y = 88 + (i-(values.length-1)/2)*42;
    return <>{path("M102 88 L"+point(from)+" A68 68 0 "+(value>50 ? 1 : 0)+" 1 "+point(from+value)+"Z",fills[i],ink,2)}
      {box(200,y-10,20,20,fills[i],colors[i],3)}{label(285,y,captions[i]!,ink,17)}</>;
  })}</>;
}

export function axis(lo: number, hi: number, marks: number[], focus?: number, robot = false) {
  const at = (v: number) => 31+294*(v-lo)/(hi-lo);
  return <>{arrow(19,96,343,96,ink)}
    {repeat(hi-lo+1,i=>line(at(lo+i),90,at(lo+i),103,guide,1.5))}
    {marks.map(v=><g key={v}>{dot(at(v),96,7,v===focus ? rust : teal)}
      {label(at(v),124,v,v===focus ? rust : ink,20)}
      {v===focus && robot ? picture("robot",at(v),52,66) : null}</g>)}</>;
}
