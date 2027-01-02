import {circleFrame,reverseChord} from "./circleFrame.ts";
import {useState} from "react";
import source from "../../lean/CircleSteps.lean?raw";
import "./visualProof.css";

type Point=[number,number];
const length=(a:Point,b:Point)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const ids=["thales","chord","tangent","crossed","secant","altitude","projection","product","contact","locus","reverseChord"] as const;

export function CircleSteps({radius,center,vi}:{radius:number;center:string;vi:boolean}){
  const t=(a:string,b:string)=>vi?a:b;
  const [lesson,setLesson]=useState(0),[step,setStep]=useState(0);
  const [turn,rotate]=useState(45),[offset,move]=useState(50),[answer,predict]=useState(-1);
  const id=ids[lesson]!;
  const reverse=id==="reverseChord";
  const names=[t("Góc nội tiếp","Inscribed angle"),t("Trung điểm dây","Chord midpoint"),t("Hai tiếp tuyến","Two tangents"),t("Hai dây cắt nhau","Intersecting chords"),t("Tiếp tuyến và cát tuyến","Tangent and secant"),
    t("Đường cao ứng với cạnh huyền","Altitude to hypotenuse"),t("Hình chiếu của cạnh góc vuông","Leg projection"),
    t("Hai cách tính diện tích","Two area formulas"),t("Dây nối hai tiếp điểm","Chord of contact"),t("Quỹ tích trung điểm dây","Midpoint locus"),t("Dựng dây từ trung điểm","Recover the chord")];
  const outside=id==="tangent"||id==="secant"||id==="contact";
  const rightTriangle=id==="altitude"||id==="projection"||id==="product";
  const d=outside?1+offset/50:offset/100;
  const O:Point=[0,0],P:Point=[d,0],T:Point=[1/d,-Math.sqrt(Math.max(0,1-1/d**2))];
  const dots:{label:string;p:Point;at:number}[]=[{label:"O",p:O,at:0}];
  const lines:{a:Point;b:Point;at:number;guide:boolean}[]=[];
  const dot=(label:string,p:Point,at=0)=>dots.push({label,p,at});
  const line=(a:Point,b:Point,at:number,guide=false)=>lines.push({a,b,at,guide});
  const f=(x:number)=>x.toLocaleString(vi?"vi":"en",{maximumSignificantDigits:5});
  const unit=t("ô","units");
  const pair=(a:string,x:number,b:string,y:number,square=false)=>a+" ≈ "+f(x*(square?radius**2:radius))+" · "+b+" ≈ "+f(y*(square?radius**2:radius))+" "+unit+(square?"²":"");
  let question:string,reason:string[],result:string,check:string,options:string[],correct:number;
  const angle=turn*Math.PI/180;
  const C:Point=[Math.cos(angle),Math.sin(angle)];
  if(id==="thales"){
    const A:Point=[-1,0],B:Point=[1,0];
    dot("A",A);dot("B",B);line(A,B,0);dot("C",C,1);line(A,C,1);line(B,C,1);line(O,C,2,true);
    question=t("Khi C chạy trên nửa đường tròn, góc ACB bằng bao nhiêu?","As C moves on the semicircle, what is angle ACB?");
    options=["45°","90°","120°"];correct=1;
    reason=[t("Dựng đường kính AB. Chọn C trên đường tròn, khác A và B, rồi nối CA và CB.","Draw diameter AB. Choose C on the circle away from A and B, then join CA and CB."),
      t("Đặt O làm gốc. A(−r, 0), B(r, 0), C(x, y). Vì OC = r nên x² + y² = r².","Set O as origin. A(−r, 0), B(r, 0), C(x, y). Since OC = r, x² + y² = r²."),
      t("Tích vô hướng của hai vectơ CA và CB bằng (−r−x)(r−x) + y² = 0. Hai vectơ khác 0 nên vuông góc.","The dot product of CA and CB is (−r−x)(r−x) + y² = 0. Both vectors are nonzero, so they are perpendicular.")];
    result="∠ACB = 90°";
    check=pair("AC² + BC²",length(A,C)**2+length(B,C)**2,"AB²",4,true);
  }else if(id==="chord"){
    const A:Point=[1,0],M:Point=[(1+C[0])/2,C[1]/2];
    dot("A",A);dot("B",C);line(A,C,0);dot("M",M,1);line(O,A,2,true);line(O,C,2,true);line(O,M,3);
    question=t("AB không phải đường kính. OM tạo với dây AB góc nào?","AB is not a diameter. What angle does OM make with AB?");
    options=["30°","60°","90°"];correct=2;
    reason=[t("Lấy M là trung điểm dây AB. Khi đó vectơ OM bằng nửa tổng hai vectơ OA và OB.","Mark midpoint M of chord AB. Vector OM is half the sum of OA and OB."),
      t("Nối OA và OB. Hai bán kính có cùng bình phương độ dài r².","Join OA and OB. Their squared lengths both equal r²."),
      t("Nhân vô hướng OM với AB = OB − OA, ta được (OB² − OA²)/2 = 0. Vì M khác O, suy ra OM vuông góc AB.","Dot OM with AB = OB − OA. This gives (OB² − OA²)/2 = 0. Since M differs from O, OM is perpendicular to AB.")];
    result="OM ⟂ AB";check=pair("AM",length(A,M),"MB",length(M,C));
  }else if(id==="tangent"){
    const U:Point=[T[0],-T[1]];
    dot("P",P);line(O,P,0,true);dot("T",T,1);dot("U",U,1);line(P,T,1);line(P,U,1);line(O,T,2);line(O,U,2);
    question=t("Từ P ngoài đường tròn, tiếp tuyến nào dài hơn?","Which tangent segment from exterior point P is longer?");
    options=["PT","PU",t("Bằng nhau","Equal")];correct=2;
    reason=[t("Dựng đường tròn đường kính OP. Hai giao điểm với đường tròn ban đầu là T và U.","Draw a circle with diameter OP. Its intersections with the given circle are T and U."),
      t("Góc OTP và OUP đều vuông vì cùng chắn đường kính OP. Do đó PT và PU là các tiếp tuyến.","Angles OTP and OUP are right angles over diameter OP. Thus PT and PU are tangent segments."),
      t("Theo Pythagore, PT² = OP² − OT² và PU² = OP² − OU². Thay OT = OU = r rồi lấy căn không âm.","By Pythagoras, PT² = OP² − OT² and PU² = OP² − OU². Use OT = OU = r and take nonnegative roots.")];
    result="PT = PU = √(OP² − r²)";check=pair("PT",length(P,T),"PU",length(P,U));
  }else if(id==="altitude"||id==="projection"||id==="product"){
    const A:Point=[-1,0],B:Point=[1,0],H:Point=[C[0],0];
    dot("A",A);dot("B",B);dot("C",C);
    line(A,B,0);line(A,C,1);line(B,C,1);
    dot("H",H,2);line(C,H,2);
    if(id==="product"){line(A,C,3);line(B,C,3)}
    else{line(A,H,3);if(id==="altitude")line(H,B,3);else line(A,C,3)}
    const start=t("Nối C với hai đầu đường kính AB. Vì C khác A và B nên góc ACB bằng 90° theo định lý Thales.","Join C to the endpoints of diameter AB. Since C differs from A and B, Thales’ theorem gives ∠ACB = 90°.");
    const drop=t("Hạ CH vuông góc AB. Lấy O làm gốc, C(x, y) với y > 0. Ta có AH = r + x, HB = r − x và x² + y² = r².","Drop CH perpendicular to AB. With origin O and C(x, y) above AB, AH = r + x, HB = r − x and x² + y² = r².");
    if(id==="altitude"){
      question=t("Tích nào luôn bằng CH² khi C di chuyển?","Which product always equals CH² as C moves?");
      options=["AB × AH","AH × HB","AB × HB"];correct=1;
      reason=[start,drop,t("Nhân hai đoạn trên đường kính. Hai số hạng chứa rx triệt tiêu, còn r² − x² = y². Mà y chính là CH.","Multiply the segments on the diameter. The rx terms cancel, leaving r² − x² = y². Here y is CH.")];
      result="CH² = AH × HB";check=pair("CH²",length(C,H)**2,"AH × HB",length(A,H)*length(H,B),true);
    }else if(id==="projection"){
      question=t("Công thức nào luôn đúng cho cạnh AC?","Which identity always holds for AC?");
      options=["AC² = AB × HB","AC² = AH × HB","AC² = AB × AH"];correct=2;
      reason=[start,drop,t("Trong tam giác vuông AHC, AC² = (r + x)² + y² = 2r² + 2rx. Đặt 2r làm nhân tử chung. Ta được AB nhân với hình chiếu AH của AC.","In right triangle AHC, AC² = (r + x)² + y² = 2r² + 2rx. Factor out 2r to get AB times AH, the projection of AC.")];
      result="AC² = AB × AH";check=pair("AC²",length(A,C)**2,"AB × AH",2*length(A,H),true);
    }else{
      question=t("Tính hai lần diện tích bằng đáy AB. Tích nào bằng AC × BC?","Use base AB to find twice the area. Which product equals AC × BC?");
      options=["AB × CH","AH × HB","AB × AC"];correct=0;
      reason=[start,t("Dùng AB làm đáy và hạ đường cao CH. Khi đó hai lần diện tích bằng AB × CH.","Take AB as base and drop altitude CH. Twice the area equals AB × CH."),
        t("Đổi đáy sang AC. Vì BC vuông góc AC nên BC chính là chiều cao mới. Cùng một tam giác nên hai tích phải bằng nhau.","Switch to base AC. Since BC is perpendicular to AC, BC is the new height. Both products give twice the same area.")];
      result="AC × BC = AB × CH = 2S";check=pair("AC × BC",length(A,C)*length(B,C),"AB × CH",2*length(C,H),true);
    }
  }else if(id==="contact"){
    const U:Point=[T[0],-T[1]],H:Point=[T[0],0];
    dot("P",P);line(O,P,0,true);dot("T",T,1);dot("U",U,1);
    line(P,T,1);line(P,U,1);line(O,T,2);line(O,U,2);line(T,U,2);dot("H",H,2);line(O,H,3);
    question=t("Kéo P ra xa. Tích nào luôn bằng r²?","Move P farther away. Which product always equals r²?");
    options=["PT × PU","OP × OH","OP × PT"];correct=1;
    reason=[t("Từ P ngoài đường tròn, kẻ tiếp tuyến PT và PU. Nối T và U.","Draw tangents PT and PU from exterior P. Join the contact points."),
      t("OT = OU và PT = PU nên O và P cùng thuộc trung trực của TU. Gọi H là giao điểm của OP và TU. Khi đó TH vuông góc OP.","OT = OU and PT = PU put O and P on the perpendicular bisector of TU. Write H for its intersection with TU. Thus TH is perpendicular to OP."),
      t("Tam giác OTP vuông tại T vì OT là bán kính đến tiếp điểm. Áp dụng hệ thức hình chiếu cho OT được OT² = OP × OH. Vì thế OP tăng gấp đôi thì OH giảm một nửa.","Triangle OTP is right at T since OT meets the tangent at T. The projection formula gives OT² = OP × OH. Doubling OP therefore halves OH.")];
    result="OH = r² / OP";check=pair("OP × OH",d*length(O,H),"r²",1,true);
  }else if(reverse){
    const {A,B,M}=reverseChord(d,turn);
    const atP=turn===0||turn===360,atO=turn===180;
    dot("P",P);dot("I",[d/2,0]);dot("M",M);line(O,P,0,true);line([d/2,0],M,1);
    if(!atO)line(O,M,1,true);
    line(A,B,2,true);dot("A",A,2);dot("B",B,2);
    line(A,M,3);line(M,B,3);
    question=t("Chọn M trên đường tròn đường kính OP. Có bao nhiêu dây qua P nhận M làm trung điểm?","Pick M on the circle with diameter OP. How many chords through P have midpoint M?");
    options=[t("Không có","None"),t("Đúng một dây","Exactly one"),t("Vô số dây","Infinitely many")];correct=1;
    reason=[
      t("Giữ P bên trong đường tròn lớn, P khác O. Chọn M trên đường tròn nhỏ tâm I. Vì OM ≤ OI + IM = OP < r nên M nằm trong đường tròn lớn.","Fix interior P distinct from O. Pick M on the small circle centered at I. Since OM ≤ OI + IM = OP < r, M is inside the large circle."),
      atP?t("M trùng P nên không thể dùng hai điểm này để kẻ đường thẳng. Qua P, kẻ đường vuông góc OP. Nó cắt đường tròn lớn tại A và B.","M equals P, so the two points cannot define a line. Draw the perpendicular to OP at P. It meets the large circle at A and B."):
      atO?t("M trùng O. Đường thẳng duy nhất qua O và P cắt đường tròn lớn theo đường kính AB.","M equals O. The unique line through O and P cuts out a diameter AB."):
      t("Vì M nhìn đường kính OP dưới góc vuông nên OM vuông góc MP. Kéo dài MP về hai phía để lấy A và B trên đường tròn lớn.","By Thales’ theorem OM is perpendicular to MP. Extend MP in both directions to meet the large circle at A and B."),
      atO?t("MA và MB đều là bán kính. Mọi dây cần tìm phải đi qua cả O và P nên chỉ có một dây.","MA and MB are radii. The required chord must pass through both O and P, so it is unique."):
      t("Hai tam giác vuông OMA và OMB có chung OM và cạnh huyền bằng nhau. Do đó MA = MB. Ngược lại, mọi dây có trung điểm M phải vuông góc OM tại M, nên chỉ có một dây.","Right triangles OMA and OMB share OM and have equal hypotenuses, so MA = MB. Every chord bisected at M must be perpendicular to OM there, giving uniqueness.")];
    result="MA = MB = √(r² − OM²)";check=pair("MA",length(M,A),"MB",length(M,B));
  }else if(id==="locus"){
    const {A,B,M}=circleFrame(d,turn),I:Point=[d/2,0];
    dot("P",P);dot("A",A);dot("B",B);line(A,B,0);dot("M",M,1);line(O,M,2);line(O,P,2,true);dot("I",I,3);line(I,M,3);
    question=t("Giữ P trong hình tròn, khác O. Xoay dây AB qua P. Trung điểm M vạch đường nào?","Fix interior P distinct from O. Rotate chord AB through P. What path does its midpoint M trace?");
    options=[t("Đường thẳng OP","Line OP"),t("Đường tròn tâm O","Circle centered at O"),t("Đường tròn đường kính OP","Circle with diameter OP")];correct=2;
    reason=[t("Đánh dấu trung điểm M của dây AB. Thử xoay dây nửa vòng và quan sát vị trí của M.","Mark the midpoint M of AB. Rotate the chord through half a turn and track M."),
      t("Nếu M khác O và P, OM vuông góc dây nên ∠OMP = 90°. Theo đảo định lý Thales, M thuộc đường tròn đường kính OP. Hai đầu O, P cũng thuộc đường tròn này.","For M distinct from O and P, OM is perpendicular to the chord, so ∠OMP = 90°. By the converse of Thales’ theorem M lies on the circle with diameter OP. Its endpoints belong too."),
      t("Chiều ngược lại, chọn M trên đường tròn nhỏ, khác O và P. Dây qua P và M vuông góc OM nên có trung điểm M. Dây qua O cho M = O, dây qua P vuông góc OP cho M = P. Vậy không thiếu điểm nào.","Conversely, take M on the smaller circle away from O and P. The chord through P and M is perpendicular to OM, so M bisects it. The diameter through P gives M = O. The chord perpendicular to OP at P gives M = P. This covers every point.")];
    result=t("I là trung điểm OP · IM = OP/2","I is the midpoint of OP · IM = OP/2");check=pair("IM",length(I,M),"OP/2",d/2);
  }else{
    const sec=id==="secant";
    const {A,B,M}=circleFrame(d,sec?turn/100*Math.asin(1/d)*180/Math.PI:turn);
    dot("P",P);dot("A",A,1);dot("B",B,1);line(sec?P:A,B,1);
    dot("M",M,2);line(O,M,2,true);line(O,B,2,true);line(O,P,2,true);
    if(sec){dot("T",T,3);line(P,T,3);line(O,T,3,true)}
    else{const D:Point=[1,0],E:Point=[-1,0];dot("D",D,3);dot("E",E,3);line(D,E,3)}
    question=t("Giữ P cố định và xoay đường thẳng. Đại lượng nào không đổi?","Keep P fixed and rotate the line. What stays constant?");
    options=["PA + PB","PA × PB","AB"];correct=1;
    reason=[sec?t("Từ P ở ngoài, kẻ cát tuyến gặp đường tròn lần lượt tại A và B.","From exterior P draw a secant meeting the circle at A then B."):t("Qua P bên trong, kẻ dây AB. P nằm giữa A và B.","Draw chord AB through interior P. P lies between A and B."),
      t("Lấy trung điểm M của AB. Vì OM ⟂ AB nên MB² + OM² = r² và PM² + OM² = OP².","Mark the midpoint M of AB. Since OM ⟂ AB, MB² + OM² = r² and PM² + OM² = OP²."),
      sec?t("PA = PM − MB, PB = PM + MB. Nhân hai vế tương ứng, được PM² − MB² = OP² − r². Đây cũng là PT² theo tam giác vuông OTP.","PA = PM − MB and PB = PM + MB. Multiply to get PM² − MB² = OP² − r², also PT² by right triangle OTP."):
      t("PA = MB − PM, PB = MB + PM. Tích bằng MB² − PM² = r² − OP². Dây qua tâm DE cũng cho (r − OP)(r + OP).","PA = MB − PM and PB = MB + PM. Their product is MB² − PM² = r² − OP². Diameter DE gives (r − OP)(r + OP) too.")];
    result=sec?"PA × PB = PT² = OP² − r²":"PA × PB = PD × PE = r² − OP²";
    check=pair("PA × PB",length(P,A)*length(P,B),sec?"PT²":"PD × PE",sec?length(P,T)**2:(1-d)*(1+d),true);
  }
  const zoom=Math.min(100,274/(1+Math.max(1,d)),id==="tangent"?200/d:100);
  const X=(x:number)=>160+(x-(outside?(d-1)/2:0))*zoom,Y=(y:number)=>125-y*zoom;
  const visible=dots.filter(o=>o.at<=step||(step===0&&o.at===1));
  const labels:Point[]=[];
  const theorem=source.replace(/\r/g,"").split("theorem "+id+" ")[1]?.split("\n\n")[0];
  function restart(){setStep(0);predict(-1)}
  return <details className="proofPanel">
    <summary>{t("Dựng và chứng minh đường tròn · Lean","Circle constructions and proofs · Lean")}</summary>
    <div className="proofSteps">
      <div className="proofNav">{names.map((name,i)=><button type="button" key={i} aria-pressed={i===lesson} onClick={()=>{setLesson(i);restart();rotate(45);move(50)}}>{name}</button>)}</div>
      <small>{t("Trong hình phụ, O là tâm ","In this diagram O denotes center ")}{center} · r ≈ {f(radius)} {unit}</small>
      <strong>{question}</strong>
      <svg className="proofDiagram" viewBox="0 0 320 250" role="img" aria-label={names[lesson]+" · "+(reason[step-1]??question)}>
        <circle cx={X(0)} cy={125} r={zoom} stroke="currentColor" fill="var(--accent)" fillOpacity=".06" strokeWidth="1.6"/>
        {rightTriangle&&step>=2&&<polyline points={[[0,9],[9,9],[9,0]].map(([x,y])=>(X(C[0])+(C[0]>0?-1:1)*x!)+","+(125-y!)).join(" ")} fill="none" stroke="currentColor" strokeWidth="1.6"/>}
        {id==="locus"&&step>=1&&<polyline points={Array.from({length:Math.ceil(turn)+1},(_,a)=>{
          const {M}=circleFrame(d,Math.min(a,turn));
          return X(M[0])+","+Y(M[1]);
        }).join(" ")} stroke="#d4781c" strokeWidth="3" fill="none"/>}
        {(reverse||(id==="tangent"&&step>0)||(id==="locus"&&step===3))&&<circle cx={X(d/2)} cy={125} r={zoom*d/2} stroke="currentColor" strokeDasharray="4 4" fill="none"/>}
        {lines.map(({a,b,at,guide},i)=>(at<=step||(step===0&&at===1))&&<line opacity={at>step ? .45 : 1} key={i} x1={X(a[0])} y1={Y(a[1])} x2={X(b[0])} y2={Y(b[1])} stroke={at===step?"#d4781c":"var(--accent)"} strokeWidth={guide?1.6:2.6} strokeDasharray={guide?"5 3":undefined}/>)}
        {visible.map(({label,p,at})=>{
          const x=X(p[0]),y=Y(p[1]);
          const pos=[16,24,32].flatMap(r=>Array.from({length:12},(_,j):Point=>[x+r*Math.sin(j*Math.PI/6),y-r*Math.cos(j*Math.PI/6)]))
            .find(q=>q[0]>9&&q[0]<311&&q[1]>10&&q[1]<240&&labels.every(o=>length(q,o)>16)&&visible.every(o=>length(q,[X(o.p[0]),Y(o.p[1])])>10))??[x,y-12];
          labels.push(pos);
          return <g key={label}><circle cx={x} cy={y} r="3.6" fill={at===step?"#d4781c":"currentColor"}/>
            <text x={pos[0]} y={pos[1]+5} fontSize="14" fontWeight="700" textAnchor="middle" fill="currentColor" stroke="var(--plot-bg)" strokeWidth="3" paintOrder="stroke">{label}</text></g>;
        })}
      </svg>
      {(outside||reverse||id==="locus"||id==="crossed")&&<label>OP ≈ {f(d*radius)} {unit}<input type="range" aria-label="OP" min="15" max="80" value={offset} onChange={e=>move(+e.target.value)}/></label>}
      {id!=="tangent"&&id!=="contact"&&<label>{id==="secant"?t("Độ nghiêng so với hướng tiếp tuyến","Fraction of tangent angle"):reverse?t("Góc từ IP đến IM","Angle from IP to IM"):t("Góc xoay","Rotation")} · {turn}{id==="secant"?"%":"°"}
        <input type="range" step={id==="locus"?0.5:1} min={reverse||id==="locus"?0:15} max={reverse?360:id==="locus"?180:lesson<2||rightTriangle?165:lesson===3?80:95} value={turn} onChange={e=>rotate(+e.target.value)}/></label>}
      {reverse&&<div className="proofNav">{[0,90,180,270].map(a=><button type="button" key={a} aria-pressed={turn%360===a} onClick={()=>rotate(a)}>{a===0?"M = P":a===180?"M = O":a+"°"}</button>)}</div>}
      {(reverse||id==="locus")&&<button type="button" onClick={()=>{
        setLesson(ids.indexOf(reverse?"locus":"reverseChord"));
        rotate(reverse?((180-turn+360)%360)/2:(180-2*turn+360)%360);
        restart();
      }}>{reverse?t("Trở về dây qua P","Return to the chord"):t("Giữ M và dựng ngược","Keep M and reconstruct")}</button>}
      {id==="locus"&&step>0&&<small>{t("Vệt cam ghi lại đường đi từ 0° đến góc đang chọn. Ở 0° và 180°, M trùng O. Ở 90°, M trùng P.","The orange trace starts at 0°. M coincides with O at 0° and 180°, and with P at 90°.")}</small>}
      {step===0&&<div className="proofNav">{options.map((o,i)=><button type="button" key={o} aria-pressed={answer===i} onClick={()=>predict(i)}>{o}</button>)}</div>}
      {answer>=0&&step===0&&<span role="status">{answer===correct?t("Đúng! Hãy dựng để giải thích vì sao.","Correct! Construct the proof to see why."):t("Thử đổi vị trí rồi kiểm tra từng bước.","Try another position and check each step.")}</span>}
      <div className="proofNav">
        <button type="button" disabled={!step} onClick={()=>setStep(step-1)}>{t("Bước trước","Back one step")}</button>
        <strong>{step} / 3</strong>
        <button type="button" onClick={()=>step===3?restart():setStep(step+1)}>{step===3?t("Thử lại","Try again"):t("Dựng tiếp","Draw next")}</button>
      </div>
      <div aria-live="polite">
        {step>0&&<ol>{reason.slice(0,step).map((v,i)=><li key={i}>{v}</li>)}</ol>}
        {step===3&&<><div className="proofFormula">{result}</div>
          <p>{t("Đối chiếu số đo","Compare measurements")} · {check}</p>
          <details><summary>{t("Xem đẳng thức Lean đã kiểm chứng","Inspect Lean-verified identity")}</summary>
            <p>{t("Lean kiểm tra đẳng thức tổng quát trên số thực khi biên soạn. Số đo trên hình là gần đúng.","Lean verified the general real-number identity at authoring time. Displayed measurements are rounded.")}</p>
            {rightTriangle&&<p>A(−r, 0) · B(r, 0) · C(x, y) · H(x, 0)</p>}
            {id==="product"&&<p>{t("Lean kiểm tra bình phương hai tích. Các độ dài không âm nên hai tích bằng nhau.","Lean checks equality of the squared products. Lengths are nonnegative so the products agree.")}</p>}
            {reverse&&<p>{t("Đặt P(d, 0), M(x, y). Chọn hướng (u, v) từ M đến P, hoặc (0, 1) khi M = P. Lấy k = √((r² − OM²)/(u² + v²)). Lean dùng điều kiện độ dài này để kiểm tra A và B trên đường tròn, có trung điểm M và P nằm giữa hai đầu dây. Tính duy nhất được giải thích ở bước 3.","Set P(d, 0), M(x, y). Use direction (u, v) from M to P or (0, 1) if M = P. Take k = √((r² − OM²)/(u² + v²)). Given this length condition Lean verifies circle membership, midpoint M and P between the endpoints. Step 3 explains uniqueness.")}</p>}
            {id==="locus"&&<p>{t("P(d, 0), M(x, y). Lean kiểm tra chiều thuận từ tích vô hướng bằng 0. Chọn “Giữ M và dựng ngược” để xem chiều đảo.","P(d, 0), M(x, y). Lean checks the forward implication from a zero dot product. Choose “Keep M and reconstruct” for the converse.")}</p>}
            {id==="contact"&&<p>P(d, 0) · T(x, y) · H(x, 0)</p>}
            {(id==="crossed"||id==="secant")&&<p>h = MB · m = PM · k = OM · d = OP</p>}
            {lesson===2&&<p>P(d, 0) · T(x, y)</p>}
            {lesson===1&&<p>A(x, y) · B(u, v)</p>}
            <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",fontSize:".9em"}}>{"theorem "+id+" "+theorem}</pre>
          </details></>}
      </div>
    </div>
  </details>;
}
