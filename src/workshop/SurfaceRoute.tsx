import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { StudyButton } from "./FigureStudy.tsx";
import { axes, panels, routes, viaPoint, walk, type Axis, type Box } from "./surfaceRoute.ts";
import "./workbench.css";
import "./surfaceRoute.css";

const presets: Box[] = [[3,5,6],[4,8,8],[5,5,5]];
const names = ["a","b","c"];
const root = (n:number) => Number.isInteger(Math.sqrt(n)) ? String(Math.sqrt(n)) : "√"+n;

export default function SurfaceRoute({lang}:{lang:"vi"|"en"}) {
  const t = (vi:string,en:string) => lang==="vi"?vi:en;
  const fmt = (n:number) => n.toLocaleString(lang,{maximumFractionDigits:3});
  const [box,size] = useState<Box>(presets[0]!);
  const [axis,choose] = useState<Axis>(1);
  const [opening,unfold] = useState(0);
  const [position,place] = useState(0.72);
  const [reveal,show] = useState(false);
  const [progress,seek] = useState(0);
  const [started,play] = useState(false);
  const playing = started && progress < 1;
  const [walking,track] = useState(false);
  const pattern = useId();
  const dragging = useRef<number|null>(null);
  const variants = routes(box);
  const route = variants[axis]!;
  const best = variants.filter(v=>v.shortest);
  const minimum = best[0]!;
  const {left,right,width,height,target} = route;
  const {rise,first,second,total} = viaPoint(route,position);
  const view = panels(route,opening);
  const {x,top,bottom,xL,xR,yL,yR,backX,backY,at} = view;
  const yA = yL+bottom-top, yP = at(position);
  const {leg,part,distance} = walk(first,second,progress);
  const [startX,startY,dx,dy] = leg==="AP" ? [xL,yA,x-xL,yP-yA] : [x,yP,xR-x,yR-yP];
  const angle = Math.atan2(dy,dx);
  const speed = 2; // cm per second
  useEffect(()=>{
    if (!playing) return;
    let frame = 0;
    let last = performance.now();
    function advance(now:number) {
      const dt = Math.max(0,now-last);
      last = Math.max(now,last);
      seek(value=>Math.min(1,value+dt*speed/(total*1000)));
      frame=requestAnimationFrame(advance);
    }
    frame=requestAnimationFrame(advance);
    const pauseHidden = () => { if (document.hidden) play(false); };
    document.addEventListener("visibilitychange", pauseHidden);
    return ()=>{
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", pauseHidden);
    };
  },[playing,total]);
  const straight = Math.abs(position-target)<1e-12;
  const common = names[axis]!;
  const answer = best.map(v=>names[v.axis]).join(", ");
  const title = t("Đường ngắn nhất trên mặt hộp","Shortest path on a box");
  const state = straight
    ? route.shortest ? t("Đã tìm được đường ngắn nhất!","You found a shortest path!")
      : t("Đã thẳng trên hai mặt này. Thử một cạnh chung khác.","Straight on these faces. Try another seam.")
    : opening===100 ? t("Kéo P để A, P, G thẳng hàng.","Drag P until A, P and G line up.")
      : t("Mở phẳng rồi kéo P sao cho A, P, G thẳng hàng.","Unfold and drag P until A, P and G line up.");
  const desc = t("Hai mặt có chung cạnh","Two faces sharing edge")+" "+common+
    ". AP ≈ "+fmt(first)+" cm, PG ≈ "+fmt(second)+" cm. "+state;

  function stopWalk() {
    play(false);
    seek(0);
  }
  function moveP(next:number) {
    stopWalk();
    place(next);
  }
  function changeBox(next:Box) {
    stopWalk();
    size(next);
    show(false);
  }
  function reset(next:Box) {
    changeBox(next);
    choose(1);
    place(0.72);
    unfold(0);
  }
  function drag(e:PointerEvent<SVGLineElement>) {
    const matrix = e.currentTarget.ownerSVGElement?.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const fraction = view.fractionAt(point.y);
    // A very short projected edge still needs reachable endpoints.
    const snap = Math.min(0.04, target/3, (1-target)/3, 7/(bottom-top));
    moveP(Math.abs(fraction-target) <= snap ? target : fraction);
  }
  return <section className="wbLab srLab" aria-label={title}>
    <h2>{title}</h2>
    <p>{t("Một chú kiến đi từ A tới đỉnh đối diện G. Chỉ được bò trên mặt hộp. Chọn cạnh chung rồi kéo P để rút ngắn đường đi.",
      "An ant must reach the opposite corner G from A without leaving the surface. Choose a common edge and drag P to shorten its trip.")}</p>
    <div className="wbSplit">
      <div className="srDrawing">
        <div className="srHeader">
          <span>{opening===100?t("Hai mặt trải phẳng","Unfolded faces"):opening===0?t("Hộp chữ nhật","Rectangular box"):t("Đang mở hai mặt","Opening the faces")}</span>
          <b>AP + PG ≈ {fmt(total)} cm</b>
        </div>
        <svg viewBox="0 0 600 375" role="img" aria-label={desc}>
          <defs>
            <pattern id={pattern} width="20" height="20" patternUnits="userSpaceOnUse">
              <circle r="1.15" cx="10" cy="10" fill="#9dc8c6" opacity=".25"/>
            </pattern>
          </defs>
          <rect width="600" height="375" fill={`url(#${pattern})`}/>
          <g stroke="#9edbd5" strokeWidth="2" strokeLinejoin="round">
            {opening===0 && <>
              <polygon points={`${xL},${yL} ${backX},${backY} ${xR},${yR} ${x},${top}`} fill="#43807d"/>
              <path d={`M${backX} ${backY}v${bottom-top}L${xL} ${yA}M${backX} ${backY+bottom-top}L${xR} ${yR+bottom-top}`} opacity=".7" strokeDasharray="6 7" fill="none"/>
            </>}
            <polygon points={`${xL},${yL} ${x},${top} ${x},${bottom} ${xL},${yA}`} fill="#16776f" fillOpacity=".86"/>
            <polygon points={`${x},${top} ${xR},${yR} ${xR},${yR+bottom-top} ${x},${bottom}`} fill="#285777" fillOpacity=".88"/>
          </g>
          <path stroke="#f0fffa" strokeWidth="3" strokeDasharray="7 6" d={`M${x} ${top}V${bottom}`}/>
          {reveal && !straight && <path fill="none" stroke="#b6ffef" strokeDasharray="10 7" strokeWidth="3.5"
            d={`M${xL} ${yA}L${x} ${at(target)}L${xR} ${yR}`}/>}
          <path fill="none" stroke="#ffbc70" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"
            d={`M${xL} ${yA}L${x} ${yP}L${xR} ${yR}`}/>
          <g fill="#ffce8b" stroke="#102f38" strokeWidth="3">
            <circle cx={xL} cy={yA} r="8"/><circle cx={xR} cy={yR} r="8"/>
            <circle cx={x} cy={yP} r="21" fillOpacity=".22" stroke="#ffce8b" strokeWidth="1.5"/>
            <circle cx={x} cy={yP} r="10"/>
          </g>
          <g textAnchor="middle" className="srLabels">
            <text x={xL-22} y={yA+8}>A</text><text x={xR+22} y={yR+8}>G</text>
            <text x={x} y={yP+(position>.5?42:-28)} fill="#ffd08a">P</text>
            <text x={(x+xL)/2} y={(bottom+yA)/2+31}>{left}</text>
            <text x={(x+xR)/2} y={(bottom+yR+bottom-top)/2+31}>{right}</text>
            <text x={xR+25} y={yR+Math.max(41,(bottom-top)/2+9)}>{height}</text>
          </g>
          {walking && <g pointerEvents="none" transform={`translate(${startX+part*dx} ${startY+part*dy}) rotate(${angle*180/Math.PI})`}>
            <circle r="20" fill="#fff2bd" stroke="#102f38" strokeWidth="2"/>
            <g stroke="#172e34" fill="#172e34" strokeWidth="2.3" strokeLinecap="round">
              {[-1,1].map(sign=><path key={sign} transform={`scale(1 ${sign})`} fill="none"
                d={`M-3 0l-4 6 -3 ${4+Math.sin(distance*14)*2} M0 0v10 M3 0l4 6 3 ${4-Math.sin(distance*14)*2} M10 1l5 4`}/>)}
              <ellipse cx="-8" rx="5" ry="3.7"/><ellipse rx="3" ry="2.6"/><circle cx="8" r="3.7"/>
            </g>
          </g>}
          <line x1={x} y1={top} x2={x} y2={bottom} stroke="transparent" strokeWidth="50" strokeLinecap="round"
            vectorEffect="non-scaling-stroke" className="srTouch"
            onPointerDown={e=>{if(e.button!==0 || dragging.current!==null)return;
              e.currentTarget.setPointerCapture(e.pointerId);dragging.current=e.pointerId;drag(e)}}
            onPointerMove={e=>{if(dragging.current===e.pointerId)drag(e)}}
            onLostPointerCapture={()=>{dragging.current=null}}/>
        </svg>
        <div className="srReadout"><span>AP ≈ {fmt(first)} cm</span><span>PG ≈ {fmt(second)} cm</span>
          <span>{t("Cạnh chung","Seam")} {common} = {height} cm</span></div>
        <div className="srFold">
          <label>{t("Mở phẳng","Unfold")} · {opening}%
            <input type="range" min={0} max={100} value={opening} onChange={e=>unfold(+e.target.value)}/>
          </label>
          <button type="button" onClick={()=>unfold(opening===100?0:100)}>{opening===100?t("Gấp lại","Fold back"):t("Trải phẳng","Lay flat")}</button>
        </div>
        <div className="srWalk">
          <button type="button" aria-expanded={walking} onClick={()=>{stopWalk();track(!walking)}}>
            {walking?t("Ẩn chú kiến","Hide ant"):t("Theo dấu kiến","Track the ant")}</button>
          {walking ? <>
            <button type="button" onClick={()=>{if(progress===1)seek(0);play(!playing)}}>
              {playing?t("Tạm dừng","Pause"):progress===1?t("Đi lại","Replay"):progress===0?t("Bắt đầu","Walk"):t("Đi tiếp","Resume")}</button>
            <button type="button" onClick={()=>{play(false);seek(first/total)}}>{t("Tới P","Go to P")}</button>
            <label>{t("Quãng đường","Distance")} ≈ {fmt(distance)} cm · {fmt(distance/speed)} s · <span>2 cm/s</span>
              <input type="range" min={0} max={1000} value={Math.round(progress*1000)}
                aria-valuetext={fmt(distance)+" cm"} onChange={e=>{play(false);seek(+e.target.value/1000)}}/>
            </label>
          </> : <span>{t("Tốc độ giả định","Assumed speed")} · 2 cm/s</span>}
        </div>
      </div>
      <div className="srControls">
        <div className="wbButtons">
          {presets.map((preset,i)=><button type="button" key={i} onClick={()=>reset(preset)} aria-pressed={preset.every((v,j)=>v===box[j])}>{preset.join(" × ")}</button>)}
        </div>
        <div className="srEdges">{axes.map(i=><label key={i}>{names[i]} = {box[i]} cm
          <input type="range" min={2} max={12} value={box[i]} onChange={e=>{
            const next:[number,number,number]=[...box];next[i]=+e.target.value;changeBox(next);
          }}/></label>)}</div>
        <strong>{t("Chọn cạnh chung của hai mặt","Choose the edge shared by both faces")}</strong>
        <div className="srOptions">
          {variants.map(v=><button type="button" key={v.axis} aria-pressed={v.axis===axis} onClick={()=>{stopWalk();choose(v.axis)}}>
            <b>{names[v.axis]}</b>
            <span>({v.left} + {v.right}) × {v.height}</span>
            {reveal && <strong>{v.shortest?"★ ":""}{root(v.square)} cm</strong>}
          </button>)}
        </div>
        <label>{t("Độ cao của P từ chân cạnh","Height of P from the bottom")} ≈ {fmt(rise)} cm
          <input type="range" min={0} max={1000} value={Math.round(position*1000)} aria-valuetext={fmt(rise)+" cm"}
            onChange={e=>moveP(+e.target.value/1000)}/>
        </label>
        <div className="wbButtons">
          <button type="button" onClick={()=>{moveP(target);unfold(100)}}>{t("Căn thẳng A, P, G","Align A, P, G")}</button>
          <button type="button" aria-expanded={reveal} onClick={()=>show(!reveal)}>{reveal?t("Ẩn so sánh","Hide comparison"):t("So sánh 3 cách","Compare all 3")}</button>
        </div>
        <div className="srFeedback" role="status">{state}</div>
      </div>
    </div>
    {reveal && <div className="srProof">
      <strong>★ {t("Cạnh chung tối ưu","Best seam")} {answer} · {root(minimum.square)} cm</strong>
      <p>{t("Với cạnh chung","For seam")} {common}, {t("đường chéo của hình chữ nhật đã trải có độ dài","the diagonal of the net has length")} √({width}² + {height}²) = {root(route.square)} cm.
      {" "}{t("Theo tam giác đồng dạng, độ cao tối ưu của P là","By similar triangles, the optimal height of P is")} {height} × {left}/{width} ≈ {fmt(target*height)} cm.
      {!straight && t(" Đường đứt nét màu bạc hà đánh dấu lộ trình này."," The dashed mint line marks this route.")}</p>
      <p>{t("Cả ba cách đều có bình phương độ dài tối thiểu bằng a² + b² + c² cộng hai lần tích hai cạnh được ghép. Ghép hai cạnh nhỏ nhất sẽ cho tích nhỏ nhất.",
        "Each squared minimum equals a² + b² + c² plus twice the product of the two joined lengths. Joining the two smallest lengths minimises that product.")}</p>
      <div className="wbButtons"><button type="button" onClick={()=>{choose(minimum.axis);moveP(minimum.target);unfold(100)}}>
        {t("Xem đường ngắn nhất","Show a shortest path")}</button></div>
    </div>}
    <details>
      <summary>{t("Vì sao đi qua nhiều mặt hơn cũng không ngắn hơn?","Why can’t more faces give a shorter route?")}</summary>
      <p>{t("Ba mặt chứa A và ba mặt chứa G phủ kín mặt hộp. Mọi đường từ A đến G đều phải qua một cạnh ranh giới giữa hai nhóm tại một điểm P, có thể là đầu mút.",
        "The three faces touching A and the three touching G cover the box. Every surface path from A to G must cross a boundary edge between these groups at some point P, possibly an endpoint.")}</p>
      <p>{t("Đoạn AP nằm trên một mặt chứa A và đoạn PG trên một mặt chứa G. Mỗi đoạn thẳng không dài hơn phần đường mà nó thay thế. Trải hai mặt ra, AP + PG nhỏ nhất khi P nằm trên đường chéo nối A và G.",
        "Segment AP lies on a face containing A, and PG on one containing G. Neither segment is longer than the part it replaces. Unfolding both faces, AP + PG is minimised where P lies on the diagonal from A to G.")}</p>
      <p>{t("Sáu cạnh ranh giới ghép thành ba cặp song song. Trong mỗi cặp, đổi thứ tự hai mặt chỉ đổi bên trái và phải. Vì thế ba kích thước hình trải là đủ. Đường chéo xuyên qua lòng hộp không phải đường trên bề mặt.",
        "The six boundary edges form three parallel pairs. Within a pair the two panels only exchange sides, so three net sizes suffice. The space diagonal passes through the interior and is not a surface path.")}</p>
    </details>
    <StudyButton data={{title,given:"a × b × c = "+box.join(" × ")+" cm",
      tasks:[[t("Bình phương đường ngắn nhất (cm²)","Shortest distance squared (cm²)"),minimum.square,
      t("Ghép hai cạnh nhỏ nhất rồi dùng định lý Pythagore.","Join the two shortest edges and apply Pythagoras.")],
      [t("Thể tích (cm³)","Volume (cm³)"),box[0]*box[1]*box[2],"V = abc"]]}}/>
  </section>;
}
