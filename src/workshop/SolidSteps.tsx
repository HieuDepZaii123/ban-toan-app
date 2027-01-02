import {faceValues} from "./solidFace.ts";
import {useState} from "react";
import type {Settings,Model,Vertex} from "./customSolidMath.ts";
import source from "../../lean/SolidSteps.lean?raw";
import "./visualProof.css";

type P=Vertex;
export function SolidSteps({model,settings,vi}:{model:Model;settings:Settings;vi:boolean}){
  const {kind}=settings;
  const t=(a:string,b:string)=>vi?a:b;
  const [lesson,pick]=useState(0),[step,go]=useState(0),[index,select]=useState(0);
  const [pct,setPct]=useState(50),[rotation,rotate]=useState(32);
  const [guess,answer]=useState(-1);
  const {m,h,round,pointed,vertices}=model;
  const lessons=round?["slant","parallelSlice",...(kind==="frustum"?["coneDifference"]:[])]:["spaceDistance","parallelSlice","faceArea"];
  const id=lessons[lesson]??lessons[0]!;
  const titles:Record<string,string>={
    spaceDistance:t("Khoảng cách 3D","Space distance"),parallelSlice:t("Tỉ lệ lát cắt","Section ratio"),
    faceArea:t("Diện tích mặt bên","Side face area"),slant:t("Đường sinh","Generator length"),coneDifference:t("Hiệu hai khối nón","Subtract two cones")
  };
  const i=index%m,j=(i+1)%m;
  const base=vertices.slice(0,m),top=vertices.slice(m);
  const high=(k:number)=>top[pointed?0:k]!;
  const a=base[i]!,b=base[j]!,c=high(i),d=high(j);
  const f=(v:number)=>v.toLocaleString(vi?"vi":"en",{maximumSignificantDigits:5});
  const r=settings.a,s=pointed?0:kind==="frustum"?settings.b:r;
  const axial=id==="slant"||id==="coneDifference";
  const angle=rotation*Math.PI/180;
  const project=(p:P)=>axial?{x:p.x,y:-p.z}:{
    x:p.x*Math.cos(angle)-p.y*Math.sin(angle),
    y:.45*(p.y*Math.cos(angle)+p.x*Math.sin(angle))-.893*p.z
  };
  const paths:{pts:P[];at:number;fill:boolean;dash:boolean}[]=[];
  const marks:{p:P;name:string;at:number}[]=[];
  const draw=(pts:P[],at:number,fill=false,dash=false)=>paths.push({pts,at,fill,dash});
  const mark=(p:P,name:string,at=0)=>marks.push({p,name,at});
  const closed=(ps:P[])=>[...ps,ps[0]!];
  const axialPoint=(x:number,z:number)=>({x,y:0,z});
  const R=axialPoint(r,0),S=axialPoint(s,h);
  if(axial){
    draw([R,axialPoint(-r,0),axialPoint(-s,h),S,R],0);
    draw([axialPoint(0,0),axialPoint(0,h)],0,false,true);
  }else{
    draw(closed(base),0);if(!pointed)draw(closed(top),0);
    base.forEach((v,k)=>{if(!round||k%12===0)draw([v,high(k)],0)});
  }
  let prompt:string,choices:string[],right:number,steps:string[],formula:string,value:string;
  if(id==="spaceDistance"){
    const l=pointed?c:high((i+Math.floor(m/2))%m);
    const foot={...l,z:0},x=l.x-a.x,y=l.y-a.y,p=Math.hypot(x,y);
    const elbow={x:l.x,y:a.y,z:0};
    mark(a,"A");mark(l,"T");mark(foot,"H",1);
    draw([a,l],0,false,true);draw([l,foot],1);draw([a,elbow,foot],2,false,true);draw([a,foot],2);draw([a,foot,l],3,true);
    prompt=t("Độ dài AT có thể nhỏ hơn chiều cao h không?","Can AT be shorter than height h?");
    choices=[t("Có","Yes"),t("Không","No")];right=1;
    steps=[t("Hạ TH vuông góc với đáy. H có thể nằm ngoài đáy, nhưng TH vẫn bằng h.","Drop TH perpendicular to the base plane. H may lie outside the base, but TH still equals h."),
      t("Trong mặt đáy, gọi x và y là hai độ lệch tọa độ từ A tới H. Theo Pythagore, AH² = x² + y².","Let x and y be the coordinate changes from A to H. Pythagoras gives AH² = x² + y²."),
      t("TH vuông góc với AH nên AT² = AH² + h². Nếu H trùng A thì AT = h. Mọi trường hợp khác đều cho AT > h.","TH is normal to AH, so AT² = AH² + h². If H equals A then AT = h. Otherwise AT > h.")];
    formula="AT² = x² + y² + h²";
    value="x ≈ "+f(x)+" · y ≈ "+f(y)+" · h ≈ "+f(h)+" · AT ≈ "+f(Math.hypot(p,h))+" cm";
  }else if(id==="parallelSlice"){
    const u=pct/100,k=round?s/r:pointed?0:1,ratio=1-u+u*k;
    const ring=base.map((v,k)=>({x:v.x*(1-u)+high(k).x*u,y:v.y*(1-u)+high(k).y*u,z:h*u}));
    draw(closed(base),1,true);draw(closed(ring),2,true);draw([ring[0]!,ring[round?m/2:1]!],3);
    draw([base[0]!,base[round?m/2:1]!],1);
    prompt=t("Nếu mọi độ dài trên lát cắt gấp q lần ở đáy, diện tích gấp bao nhiêu lần?","If lengths scale by q from the base, how does area scale?");
    choices=["q","q²","q³"];right=1;
    steps=[t("Đặt t = độ cao lát cắt / h. Gọi k là tỉ số độ dài đáy trên so với đáy dưới. Với đỉnh nhọn, k = 0.","Let t be the slice height divided by h. Let k be the top-to-bottom length ratio. At an apex k = 0."),
      t("Mỗi điểm đi được phần t dọc cạnh bên hoặc đường sinh. Trừ tọa độ hai điểm cùng mức, phần dịch ngang chung triệt tiêu. Mỗi hiệu tọa độ còn gấp q = 1 − t + tk lần ban đầu.","Move fraction t along each generator. Subtract coordinates at that level to cancel the common offset. Each difference scales by q = 1 − t + tk."),
      t("Đáy và chiều cao mỗi tam giác nhỏ cùng nhân q, nên diện tích nhân q². Với hình tròn, bán kính nhân q cũng cho cùng kết quả.","Both base and height of each small triangle scale by q, giving q² for area. A circle gives the same result by scaling its radius.")];
    formula="S = B(1 − t + tk)²";
    value="k ≈ "+f(k)+" · q ≈ "+f(ratio)+" · S ≈ "+f(model.area*ratio**2)+" cm²";
  }else if(id==="faceArea"){
    const face=faceValues(model,i);
    const poly=pointed?[a,b,c]:[a,b,d,c];
    mark(a,"A");mark(b,"B");mark(c,"T");mark(face.foot,"H",2);
    draw(poly,1,true);draw([a,face.foot],2,false,true);draw([c,face.foot],2);draw([a,b],3);
    prompt=t("Chiều cao mặt bên TH có luôn bằng chiều cao khối h?","Must face altitude TH equal solid height h?");
    choices=[t("Luôn bằng","Always"),t("Không nhất thiết","Not necessarily")];right=1;
    steps=[t("Đặt các vectơ AB = (x, y, 0), AT = (u, v, h). Gọi L là độ dài AB.","Write vectors AB = (x, y, 0) and AT = (u, v, h). Let L be the length of AB."),
      t("Chiếu T lên đường thẳng AB tại H. Độ dài AH = |xu + yv|/L. Theo Pythagore, TH² = AT² − AH².","Project T onto line AB at H. AH = |xu + yv|/L. Pythagoras gives TH² = AT² − AH²."),
      t("Nhân với L² rồi khai triển được L²TH² = L²h² + (xv − yu)². Vì L > 0, TH ≥ h. Nhân đáy với TH, chia đôi nếu là tam giác.","Expand to get L²TH² = L²h² + (xv − yu)². Since L > 0, TH ≥ h. Multiply base by TH and halve for a triangle.")];
    formula=pointed?"S = L × TH / 2":"S = L × TH";
    value="L ≈ "+f(face.base)+" cm · TH ≈ "+f(face.height)+" cm · S ≈ "+f(face.area)+" cm²";
  }else if(id==="slant"){
    const H=axialPoint(s,0);
    mark(R,"A");mark(S,"T");mark(H,"H",2);
    draw([R,S],1);draw([S,H,R],2,false,true);draw([S,H,R],3,true);
    prompt=t("Nếu hai bán kính bằng nhau thì đường sinh dài bao nhiêu?","For equal radii, how long is the generator?");
    choices=["h","2h","h/2"];right=0;
    steps=[t("Cắt qua trục. Nối A và T ở cùng phía của trục. Đoạn AT là đường sinh. Với hình nón, bán kính trên bằng 0.","Cut through the axis. Join A and T on the same side. AT is a generator. For a cone the upper radius is zero."),
      t("Chiếu T xuống đường đáy tại H. TH = h và AH = |R − r|, kể cả khi đáy trên lớn hơn.","Project T to the base line at H. TH = h and AH = |R − r|, even if the upper base is wider."),
      t("Dùng Pythagore rồi lấy căn không âm. Khi R = r, H trùng A nên đường sinh bằng h.","Apply Pythagoras and take the nonnegative root. If R = r then H equals A and the generator is h.")];
    formula="AT = √(h² + (R − r)²)";
    value="R ≈ "+f(r)+" · r ≈ "+f(s)+" · h ≈ "+f(h)+" · AT ≈ "+f(model.slant)+" cm";
  }else{
    const equal=r===s;
    const big=Math.max(r,s),small=Math.min(r,s);
    const apex=r>s?h*big/(big-small):-h*big/(big-small);
    const extend=!equal&&Math.abs(apex)<4*h;
    if(extend){
      const peak=axialPoint(0,apex);
      const z=r>s?h:0;
      mark(peak,"T",1);draw([axialPoint(-small,z),peak,axialPoint(small,z)],1,false,true);
      draw([axialPoint(-small,z),peak,axialPoint(small,z)],2,true);
    }
    draw([R,axialPoint(-r,0),axialPoint(-s,h),S],3,true);
    prompt=t("Đổi chỗ hai đáy và giữ h thì thể tích thế nào?","Swap the bases and keep h. What happens to volume?");
    choices=[t("Thay đổi","Changes"),t("Giữ nguyên","Unchanged")];right=1;
    steps=[t("Gọi a ≥ b là hai bán kính. Khi a > b, kéo dài hai đường sinh đến đỉnh chung. Gọi A, B là chiều cao nón lớn và nhỏ.","Let a ≥ b be the radii. For a > b extend the generators to a common apex. Let A and B be the large and small cone heights.")+
      (extend?"":equal?t(" Hai đáy hiện bằng nhau nên xét riêng hình trụ."," Equal radii give a cylinder instead."):t(" Đỉnh chung nằm xa, ngoài khung hình."," The apex is outside the frame.")),
      t("Hai tam giác qua trục đồng dạng nên aB = bA. Hai chiều cao chênh nhau A − B = h.","Similar axial triangles give aB = bA. The height difference is A − B = h."),
      t("Lấy πa²A/3 trừ πb²B/3. Dùng aB = bA để đặt A − B làm nhân tử chung. Khi a = b, công thức cũng cho đúng πa²h của hình trụ.","Subtract πb²B/3 from πa²A/3. Use aB = bA to factor out A − B. For a = b the formula gives the cylinder volume πa²h.")];
    formula="V = πh(a² + ab + b²)/3";
    value="a ≈ "+f(big)+" cm · b ≈ "+f(small)+" cm · V ≈ "+f(model.volume)+" cm³";
  }
  const all=paths.flatMap(path=>path.pts.map(project));
  const xs=all.map(o=>o.x),ys=all.map(o=>o.y);
  const left=Math.min(...xs),topY=Math.min(...ys);
  const w=Math.max(...xs)-left,height=Math.max(...ys)-topY;
  const zoom=Math.min(252/(w||1),166/(height||1));
  const pos=(p:P)=>{
    const v=project(p);
    return {x:160+(v.x-left-w/2)*zoom,y:110+(v.y-topY-height/2)*zoom};
  };
  const theorem=source.replace(/\r/g,"").split("theorem "+id+" ")[1]?.split("\n\n")[0];
  const marked=marks.filter(o=>step>=o.at);
  const labels:{x:number;y:number}[]=[];
  function reset(){go(0);answer(-1)}
  return <details className="proofPanel">
    <summary>{t("Chứng minh trên khối đang dựng · Lean","Prove properties of this solid · Lean")}</summary>
    <div className="proofSteps">
      <div className="proofNav">{lessons.map((name,k)=><button type="button" key={name} aria-pressed={lesson===k} onClick={()=>{pick(k);reset()}}>{titles[name]}</button>)}</div>
      <strong>{prompt}</strong>
      <svg className="proofDiagram" viewBox="0 0 320 220" role="img" aria-label={titles[id]+" · "+(steps[step-1]??prompt)}>
        {paths.map(({pts,at,fill,dash},k)=>{
          if(at>step&&!(id==="parallelSlice"&&at===2))return null;
          const color=at===0?"currentColor":at===step?"#d4781c":"var(--accent)";
          const pixels=(fill?closed(pts):pts).map(pt=>{const v=pos(pt);return v.x+","+v.y}).join(" ");
          return <polyline key={k} points={pixels} fill={fill?color:"none"} fillOpacity=".18" stroke={color} strokeWidth={at?2.6:1.35} strokeOpacity={at>step ? .5 : at?1:.62} strokeDasharray={dash?"5 4":undefined}/>;
        })}
        {marked.map(({p,name})=>{
          const {x,y}=pos(p);
          const at=[-14,16,-23,24].flatMap(dy=>[0,-15,15].map(dx=>({x:x+dx,y:y+dy}))).find(q=>
            labels.every(v=>Math.hypot(v.x-q.x,v.y-q.y)>15)&&marked.every(o=>Math.hypot(pos(o.p).x-q.x,pos(o.p).y-q.y)>9))??{x,y:y-13};
          labels.push(at);
          return <g key={name}><circle cx={x} cy={y} r="3" fill="currentColor"/><text x={at.x} y={at.y+4} fill="currentColor" stroke="var(--plot-bg)" strokeWidth="3" paintOrder="stroke" textAnchor="middle" fontSize="14" fontWeight="700">{name}</text></g>;
        })}
      </svg>
      {!axial&&<label>{t("Xoay hình phụ","Rotate diagram")} · {rotation}°<input type="range" min="0" max="360" value={rotation} onChange={e=>rotate(+e.target.value)}/></label>}
      {id==="parallelSlice"?<label>{t("Độ cao lát cắt","Section height")} · {pct}%<input type="range" min="0" max="100" value={pct} onChange={e=>setPct(+e.target.value)}/></label>:
        !round&&<label>{t("Chọn đỉnh A trên đáy ","Choose base vertex A ")}<select value={i} onChange={e=>select(+e.target.value)}>{base.map((v,k)=><option key={k} value={k}>{v.name??k+1}</option>)}</select></label>}
      {step===0&&<div className="proofNav">{choices.map((label,k)=><button type="button" key={label} aria-pressed={guess===k} onClick={()=>answer(k)}>{label}</button>)}</div>}
      {step===0&&guess>=0&&<span role="status">{guess===right?t("Đúng. Cùng giải thích vì sao.","Correct. Find out why."):t("Thử kiểm tra dự đoán bằng các bước dưới đây.","Check your prediction with the construction.")}</span>}
      <div className="proofNav">
        <button type="button" disabled={!step} onClick={()=>go(step-1)}>{t("Lùi một bước","Previous proof step")}</button>
        <strong>{step} / 3</strong>
        <button type="button" onClick={()=>step===3?reset():go(step+1)}>{step===3?t("Dựng lại","Restart proof"):t("Dựng bước tiếp","Next proof step")}</button>
      </div>
      <div aria-live="polite">
        {step>0&&<ol>{steps.slice(0,step).map((message,n)=><li key={n}>{message}</li>)}</ol>}
        {step===3&&<>
          <div className="proofFormula">{formula}</div>
          <p>{value}</p>
          <details><summary>{t("Đẳng thức đã kiểm chứng bằng Lean","Lean-checked identity")}</summary>
            <p>{t("Lean kiểm tra phần đại số tổng quát trên số thực. Hình vẽ và số đo làm tròn dùng để đối chiếu.","Lean checked the algebraic identity over the reals. The drawing and rounded measurements illustrate the result.")}</p>
            <p>{({spaceDistance:"p = AH · d = AT",coneDifference:"p = π",slant:"a = R · b = r · s = AT",parallelSlice:t("a, b là tọa độ hai điểm đáy, u là độ dịch theo cùng trục.","a and b are base coordinates, u is the shift along that axis."),faceArea:"AB = (x, y, 0) · AT = (u, v, h)"} as Record<string,string>)[id]}</p>
            <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontSize:".9em"}}>{"theorem "+id+" "+theorem}</pre>
          </details>
        </>}
      </div>
    </div>
  </details>;
}
