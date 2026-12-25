import { arrow, dot, guide, ink, label, line, mint, paper, path, repeat, rust, teal } from "./drawing.tsx";

type Curve = (x: number) => number;
type Graph = {
  x: [number,number]; y: [number,number]; f: Curve; second?: Curve;
  axes?: [string,string]; notes: [string,string,string?];
  marks?: [number,string][]; fill?: [number,number];
  tangent?: [number,number,number,number]; // x, derivative at x, left and right extent
  asymptote?: number;
};

// Sample only the stated domain. Coordinates use the same mapping for the
// curve, shading, tangent, and guides, including axes crossing within the plot.
export function plot({x:[x0,x1],y:[y0,y1],f,second,axes=["x","y"],notes,marks,fill,tangent,asymptote}: Graph) {
  const X = (x:number)=>36+(x-x0)/(x1-x0)*180;
  const Y = (y:number)=>139-(y-y0)/(y1-y0)*109;
  const samples = (fn:Curve,a=x0,b=x1) => Array.from({length:101},(_,i)=>{
    const x=a+(b-a)*i/100;
    return X(x).toFixed(2)+" "+Y(fn(x)).toFixed(2);
  }).join(" L");
  const u = X(Math.max(0,x0)), v = Y(Math.max(0,y0));
  return <>
    {repeat(7,i=>line(36+30*i,29,36+30*i,140,"#dce5df",1))}
    {repeat(5,i=>line(35,30+27.25*i,217,30+27.25*i,"#dce5df",1))}
    {fill && path("M"+samples(f,...fill)+" L"+samples(second??(()=>0),fill[1],fill[0])+"Z",mint,"none")}
    {arrow(26,v,230,v,ink,1.8)}{arrow(u,147,u,16,ink,1.8)}
    {label(239,v,axes[0],ink,16)}{label(u-16,17,axes[1],ink,16)}
    {asymptote!==undefined && line(34,Y(asymptote),221,Y(asymptote),rust,2.4,true)}
    {path("M"+samples(f),"none",teal,3.5)}
    {second && path("M"+samples(second),"none",rust,2.7)}
    {tangent && line(X(tangent[2]),Y(f(tangent[0])+tangent[1]*(tangent[2]-tangent[0])),
      X(tangent[3]),Y(f(tangent[0])+tangent[1]*(tangent[3]-tangent[0])),rust,2.6)}
    {marks?.map(([x,text])=><g key={x}>{line(X(x),v,X(x),Y(f(x)),guide,1.8,true)}
      {dot(X(x),Y(f(x)),4.5,paper,rust)}{label(X(x),v+19,text,ink,16)}</g>)}
    {notes.map((note,i)=><g key={i}>{label(296,notes.length===3 ? 45+41*i : 62+47*i,note!,[teal,rust,ink][i],note!.length>10 ? 15 : 17)}</g>)}
  </>;
}

export function grouped(a: number,b: number,width: number) {
  const scale = 94/Math.max(a,b);
  return <>{arrow(49,132,321,132,ink)}
    {repeat(2,i=>{
      const h = (i?b:a)*scale;
      return <><rect x={64+i*115} y={132-h} width="115" height={h} stroke={i?rust:teal}
        strokeWidth="2.5" fill={i?"#ffd584":mint}/>{label(121+i*115,115-h,i?b:a)}</>;
    })}
    {repeat(3,i=>label(64+i*115,152,width*i))}</>;
}

export function venn(a: string,b: string,both: string,caption: string) {
  return <>{dot(133,81,59,mint,teal)}<g fillOpacity={0.68}>{dot(227,81,59,"#ffd584",rust)}</g>
    {label(117,81,a,teal)}{label(243,81,b,rust)}{label(180,81,both,ink,16)}{label(180,156,caption,ink,16)}</>;
}
