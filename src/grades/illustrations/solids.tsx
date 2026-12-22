import { dot, gold, guide, ink, label, line, mint, path, repeat, rust, sky, teal } from "./drawing.tsx";

export function wheel(x: number, y: number, r: number) {
  return <>{dot(x,y,r,sky,ink)}{repeat(8,i=>line(x,y,x+r*Math.sin(i*Math.PI/4),y+r*Math.cos(i*Math.PI/4),guide,2))}
    {dot(x,y,r-6,"none",ink)}{dot(x,y,7,gold,ink)}</>;
}

export function cuboid(a: number, b: number, c: number, unit: string, focus: "edge"|"diagonal"|"frame"|"faces" = "faces") {
  // Oblique projection with equal scales on the front face.
  const k = Math.min(203/(a+b*0.55),117/(c+b*0.35));
  const w = a*k, dx = b*k*0.55, h = c*k, dy = b*k*0.35;
  const x = 164-(w+dx)/2, y = 80+(h+dy)/2, cube = a===b && a===c;
  const fill = focus==="frame" ? "none" : mint;
  return <g transform={"translate("+x+" "+y+")"}>
    <rect x={0} y={-h} width={w} height={h} fill={fill} stroke={teal} strokeWidth={2.4}/>
    <polygon points={[[0,-h],[dx,-dy-h],[dx+w,-dy-h],[w,-h]].join(" ")} fill={focus==="frame"?"none":sky} stroke={teal} strokeWidth={2.4}/>
    <polygon points={[[w,0],[w+dx,-dy],[w+dx,-dy-h],[w,-h]].join(" ")} fill={focus==="frame"?"none":"#80cbb7"} stroke={teal} strokeWidth={2.4}/>
    {line(0,0,dx,-dy,guide,1.8,true)}{line(dx,-dy,dx+w,-dy,guide,1.8,true)}{line(dx,-dy,dx,-dy-h,guide,1.8,true)}
    {focus==="edge" ? line(0,0,w,0,rust,6) : label(w/2,19,String(a).replace(".",",")+" "+unit)}
    {focus==="diagonal" && line(0,0,w+dx,-h-dy,rust,3.5)}
    {!cube && focus!=="edge" && <>{label(-29,-h/2,c+" "+unit,ink,16)}{label(w+dx+26,-dy,b+" "+unit,ink,16)}</>}
  </g>;
}

export function pyramid(slant: boolean) {
  // The slant height ends at the midpoint of the front edge, not the centre of the base.
  const apex = slant ? 61 : 16;
  return <>{path("M80 139 L138 93 H282 L224 139Z",sky)}
    {path("M80 139 L181 "+apex+" L282 93 L224 139Z",mint)}
    {path("M181 "+apex+" L224 139 L282 93Z","#83cabb")}
    {line(138,93,181,apex,guide,2,true)}{line(138,93,282,93,guide,1.8,true)}{line(80,139,138,93,guide,1.8,true)}
    {line(181,apex,slant ? 152 : 181,slant ? 139 : 116,rust,3,!slant)}
    {dot(slant?152:181,slant?139:116,4,rust)}
    {label(152,157,slant?"8 m":"6 m")}{label(slant ? 130 : 148,slant ? 112 : 77,"5 m",rust)}
    {slant && <>{line(116,133,116,145)}{line(188,133,188,145)}</>}</>;
}

export function roundSolid(cone: boolean) {
  const r = cone ? 84 : 36, x = 166;
  return <>{cone ? path("M82 142 L166 16 L250 142",mint) :
    <>{path("M130 142 V22 H202 V142",mint)}<ellipse cx={x} cy={22} rx={r} ry={11} fill={sky} stroke={teal} strokeWidth="2.5"/></>}
    <ellipse cx={x} cy={142} rx={r} ry={16} fill={sky} stroke={teal} strokeWidth="2.5"/>
    {line(x,cone?16:22,x,142,rust,2.5,true)}{line(x,142,x+r,142,ink,3)}
    {dot(x,142,4,ink)}{label(cone?286:258,82,cone?"9 cm":"10 cm",rust)}
    {line(x+r+9,cone?16:22,x+r+9,142,rust,1.8)}
    {label(x+r/2,121,cone?"6 cm":"3 cm",ink,16)}</>;
}

export function ramp(w: number, h: number, base: string, height: string, diagonal: string, angle = "") {
  const x = 176-w/2, y = 82+h/2;
  return <g transform={"translate("+x+" "+y+")"}>
    {path("M0 0 h"+w+" v-"+h+"Z",mint)}{path("M"+(w-14)+" 0 v-14 h14","none",teal,2)}
    {line(0,0,w,-h,rust,4)}
    {base && label(w/2,19,base)}
    {height && label(w+32,-h/2,height)}
    {diagonal && label(w/2-23,-h/2-18,diagonal,rust)}
    {angle && label(74,-17,angle,teal,17)}
  </g>;
}
