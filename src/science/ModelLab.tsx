import { useEffect, useRef, useState, type ReactNode } from "react";
import "./modelLab.css";

const controls = {
  matrix: ["Ngưỡng (%)","Threshold (%)",0,100,5,50],
  ridge: ["Hệ số phạt λ","Penalty λ",0,30,1,5],
  svm: ["Ngưỡng t","Threshold t",3.25,6.75,.25,5],
  cnn: ["Vị trí cửa sổ","Window position",1,9,1,1],
  linear: ["Hệ số góc w", "Slope w", 0, 5, .1, 2],
  logistic: ["Ngưỡng phân loại", "Decision threshold", .1, .9, .05, .5],
  means: ["Vòng cập nhật", "Update round", 0, 4, 1, 0],
  knn: ["Số láng giềng k", "Neighbours k", 1, 7, 2, 3],
  tree: ["Ngưỡng chia", "Split threshold", 1.5, 7.5, 1, 4.5],
  forest: ["Đầu vào x", "Input x", 0, 10, .5, 5],
  boost: ["Số cây đã thêm", "Trees added", 0, 8, 1, 2],
  neural: ["Đầu vào x", "Input x", -2, 4, .1, 1],
  bayes: ["Tỉ lệ thư rác (%)", "Spam prior (%)", 1, 99, 1, 20],
  attention: ["Truy vấn q", "Query q", -4, 4, .1, 1],
  tune: ["Số bước học", "Training steps", 0, 16, 1, 3],
  rag: ["Số đoạn truy xuất k", "Retrieved passages k", 1, 6, 1, 3],
  pca: ["Góc trục (°)", "Axis angle (°)", 0, 180, 1, 15],
} as const;
type Lab = import("./modelLessons.ts").ModelLesson["lab"];
type Point = [number, number];
const sum = (a: number[]) => a.reduce((s,x) => s+x,0);
const seq = (n:number) => Array.from({length:n},(_,i)=>i);
const sq = (x:number) => x*x;
const ink = "var(--ml-blue)", hot = "var(--ml-orange)";
const grid = "var(--ml-grid)";
const legends: Partial<Record<Lab, [string,string,string,string]>> = {
  linear:["Dự đoán","Prediction","Quan sát","Observed"],
  logistic:["Dưới ngưỡng","Below threshold","Đạt ngưỡng","At or above"],
  means:["Cụm A","Cluster A","Cụm B","Cluster B"],
  tree:["Lớp A","Class A","Lớp B","Class B"],
  knn:["Lớp A","Class A","Lớp B","Class B"],
  forest:["Vùng bỏ phiếu 1","Vote 1 region","Giá trị x","Input x"],
  matrix:["Đúng","Correct","Nhầm","Incorrect"],
  pca:["Hình chiếu","Projection","Điểm gốc","Original"],
  boost:["Dự đoán","Prediction","Mục tiêu","Target"],
  tune:["Huấn luyện","Training","Xác thực","Validation"],
  ridge:["Ridge","Ridge","Dữ liệu gốc","Original data"],
};
const line = ([x,y]:Point,[a,b]:Point,color=ink,dash=false) =>
  <line x1={x} y1={y} x2={a} y2={b} stroke={color} strokeWidth={dash?1.4:2} strokeDasharray={dash?"4 3":undefined}/>;
const dot = ([x,y]:Point,color=hot,r=4) => <circle cx={x} cy={y} r={r} fill={color} stroke="var(--ml-paper)" strokeWidth="1.2"/>;
const label = (x:number,y:number,text:string,color="var(--ml-text)") =>
  <text x={x} y={y} textAnchor="middle" fontSize="12.5" fontWeight="600" fill={color}>{text}</text>;
const curve = (points:Point[],color=ink,dashed=false) =>
  <polyline strokeDasharray={dashed?"6 3":undefined} points={points.map(p=>p.join(",")).join(" ")} fill="none" stroke={color} strokeWidth="2.5"/>;

function simulate(lab:Lab,v:number,en:boolean,variant:number) {
  const t = (vi:string,eng:string)=>en?eng:vi;
  const f = (x:number)=>Number(x.toFixed(3)).toLocaleString(en?"en":"vi");
  const pct = (x:number)=>f(100*x)+"%";
  const bars = (names:string[],values:number[]) => <>
    {[0,50,100].map(n=><g key={n}>
      {label(78+n*1.6,lab==="rag"?61:32,n+"%")}
      {line([78+n*1.6,lab==="rag"?67:39],[78+n*1.6,lab==="rag"?137:161],grid,true)}
    </g>)}
    {values.map((x,i)=>{
    const y=100+(i-(values.length-1)/2)*Math.min(39,166/values.length);
    return <g key={i}>{label(36,y+4,names[i]!)}
      <rect x="78" y={y-9} width="160" height="18" rx="4" fill="var(--ml-tint)"/>
      <rect x="78" y={y-9} width={160*x} height="18" rx="4" fill={lab==="bayes"&&i===1?hot:ink}/>
      {label(279,y+4,pct(x))}</g>;
  })}</>;
  function result(title:string,graphic:ReactNode,metric:string,note:string) {
    return {title,graphic,metric,note};
  }
  switch(lab) {
    case "matrix": {
      // Scores are integer percentages so threshold ties are exact.
      const positive=[95,85,65,55,25], negative=[75,45,35,15,5];
      const tp=positive.filter(x=>x>=v).length, fp=negative.filter(x=>x>=v).length;
      const cells=[tp,5-tp,fp,5-fp];
      return result(t("Hàng thật · Cột dự đoán","Actual rows · Predicted columns"),<>
        {label(145,23,"+ ")}{label(244,23,"−")}
        {label(66,64,"+")}{label(66,122,"−")}
        {cells.map((n,i)=>{
          const x=98+i%2*99,y=34+Math.floor(i/2)*58;
          return <g key={i}><rect x={x} y={y} width="94" height="53" rx="6" fill={i===0||i===3?ink:hot} stroke={i===0||i===3?ink:hot} strokeOpacity=".55" fillOpacity={.06+.045*n}/>
            {label(x+47,y+31,["TP","FN","FP","TN"][i]+" = "+n)}</g>;
        })}
        {label(160,169,"+   "+positive.join("   "))}
        {label(160,188,"−   "+negative.join("   "))}
      </>,"Precision "+(tp+fp?pct(tp/(tp+fp)):"—")+" · Recall "+pct(tp/5)+" · F1 "+pct(2*tp/(5+tp+fp)),
      t("Hai dòng cuối là điểm (%) theo lớp thật. Chặn khi điểm ≥ ngưỡng. F1 = 2TP/(2TP + FP + FN). Ở 100% không thư nào bị chặn, nên precision không xác định.","Bottom rows show scores (%) by actual class. Block scores at or above threshold. F1 = 2TP/(2TP + FP + FN). At 100% nothing is blocked, so precision is undefined."));
    }
    case "ridge": {
      const w=20/(10+v);
      const xy=(x:number,y:number):Point=>[160+60*x,100-18*y];
      return result(t("Đường gốc nét đứt · Ridge nét liền","Dashed baseline · Solid ridge fit"),<>
        {line([15,100],[305,100],grid)}{line([160,10],[160,190],grid)}
        {line(xy(-2,-4),xy(2,4),hot,true)}
        {line(xy(-2,-2*w),xy(2,2*w))}
        {[-2,-1,1,2].map(x=><g key={x}>{dot(xy(x,2*x))}{label(160+60*x,116,String(x))}</g>)}
      </>,"w ≈ "+f(w)+" · SSE ≈ "+f(10*sq(2-w))+" · λw² ≈ "+f(v*w*w),
      t("Bốn điểm có y = 2x và Σx² = 10. So sánh λ = 0 với 10. Khi hệ số giảm một nửa, tổng bình phương sai số trên tập học tăng lên bao nhiêu?","Four points have y = 2x and Σx² = 10. Compare λ = 0 and 10. When the slope halves, how much does the training sum of squared errors rise?"));
    }
    case "svm": {
      const margin=Math.min(v-3,7-v);
      const x=(n:number)=>30+26*n;
      return result(t("Khe phân cách một chiều","One-dimensional separation"),<>
        <rect x={x(v-margin)} y="40" width={52*margin} height="102" fill="var(--ml-tint)"/>
        {line([20,100],[300,100],grid)}
        {line([x(v),30],[x(v),150],ink)}
        {[1,2,3,7,8,9].map(n=><g key={n}>{dot([x(n),100],n<5?ink:hot,9)}{label(x(n),104,n<5?"−":"+","var(--ml-paper)")}</g>)}
        {[3,7].map(n=><circle key={n} cx={x(n)} cy="100" r="13" fill="none" stroke={hot}/>)}
        {seq(11).map(n=><g key={n}>{label(x(n),171,String(n))}</g>)}
      </>, "min("+f(v-3)+(en?", ":" ; ")+f(7-v)+") = "+f(margin),
      t("Mọi vị trí cho phép đều tách đúng. Tìm dải tô rộng nhất. Ở ngưỡng 5, hai điểm khoanh tròn cùng cách đường chia 2 đơn vị.","All allowed positions separate correctly. Find the widest shaded band. At threshold 5 the circled points are both two units from the separator."));
    }
    case "cnn": {
      const pixels=["00011","00011","00111","00111","01111"];
      const left=(v-1)%3,top=Math.floor((v-1)/3);
      const col=(row:number,x:number)=>sum(seq(3).map(i=>Number(pixels[row+i]!.charAt(x))));
      const a=col(top,left+2),b=col(top,left);
      return result(t("Ảnh nhị phân → Bản đồ đặc trưng","Binary image → Feature map"),<>
        {label(82,17,t("Ảnh","Input"))}{label(250,30,t("Đầu ra","Output"))}
        {seq(25).map(i=>{
          const r=Math.floor(i/5),c=i%5,n=pixels[r]!.charAt(c);
          return <g key={i}><rect x={13+c*28} y={27+r*28} width="27" height="27" fill={n==="1"?"#eef7fc":"#134b70"}/>
            {label(26+c*28,45+r*28,n,n==="1"?"#134b70":"white")}</g>;
        })}
        <rect x={12+28*left} y={26+28*top} width="85" height="85" rx="4" fill="none" stroke="var(--ml-paper)" strokeWidth="6"/>
        <rect x={12+28*left} y={26+28*top} width="85" height="85" rx="4" fill="none" stroke={hot} strokeWidth="3"/>
        <path d="M162 98h26m-7-7 7 7-7 7" stroke={hot} strokeWidth="2.5" fill="none"/>
        {label(82,187,t("Phải − trái","Right − left"))}{label(250,187,a+" − "+b+" = "+(a-b),hot)}
        {seq(9).map(i=>{
          const r=Math.floor(i/3),c=i%3,n=col(r,c+2)-col(r,c);
          return <g key={i}><rect x={199+c*35} y={45+r*35} width="32" height="32" rx="4" fill={i===v-1?hot:"var(--ml-tint)"}/>
            {label(215+c*35,65+r*35,i<v?String(n):"·",i===v-1?"var(--ml-paper)":ink)}</g>;
        })}
      </>,"("+(top+1)+", "+(left+1)+") → "+a+" − "+b+" = "+(a-b),
      t("Khung cam đi từ trái sang phải, rồi xuống hàng. Mỗi hàng của bộ lọc là [−1, 0, 1]. Ô cam bên phải ghi tổng cột phải trừ tổng cột trái của khung.","The orange window moves across then down. Each filter row is [−1, 0, 1]. The orange output is the right column sum minus the left column sum."));
    }

    case "linear": {
      const ys=[7,11,12,16,19];
      const point=(x:number,y:number):Point=>[25+53*x,175-5*y];
      const pred=(x:number)=>4+v*x;
      return result(t("Quãng đường (km) và thời gian (phút)","Distance (km) and time (minutes)"),<>
        {[10,20,30].map(y=><g key={y}>{line(point(0,y),point(5,y),grid,true)}</g>)}
        {label(52,16,t("phút","min"))}{label(307,191,"km")}
        {line([25,10],[25,175])}{line([25,175],[306,175])}
        {line(point(0,4),point(5,pred(5)))}
        {ys.map((y,i)=><g key={i}>{line(point(i+1,y),point(i+1,pred(i+1)),hot,true)}
          {dot(point(i+1,y))}{label(78+53*i,191,String(i+1))}</g>)}
        {[0,10,20,30].map(y=><g key={y}>{label(12,179-5*y,String(y))}</g>)}
      </>, "ŷ = 4 + "+f(v)+"x · MSE = "+f(sum(ys.map((y,i)=>sq(y-pred(i+1))))/5)+" "+t("phút²","min²"),
      t("Giữ cố định 4 phút chờ. Tìm w để trung bình bình phương các đoạn sai lệch dọc nhỏ nhất. Sai lệch lớn bị phạt mạnh hơn.","Keep waiting time fixed at 4 minutes. Minimise the mean squared vertical residual. Large misses cost more."));
    }
    case "logistic": {
      const p=(x:number)=>1/(1+Math.exp(-x));
      const xy=(x:number,y:number):Point=>[160+34*x,172-145*y];
      const boundary=Math.log(v/(1-v));
      return result(t("Xác suất theo điểm z","Probability by score z"),<>
        <rect x={xy(boundary,0)[0]} y="27" width={296-xy(boundary,0)[0]} height="145" fill={hot} opacity=".08"/>
        {line(xy(-4,0),xy(4,0),grid)}{line(xy(-4,0),xy(-4,1),grid)}
        {curve(seq(81).map(i=>xy(i/10-4,p(i/10-4))))}
        {line(xy(-4,v),xy(4,v),hot,true)}{line(xy(boundary,0),xy(boundary,v),hot)}
        {label(12,31,"1")}{label(12,175,"0")}
        {[-3,-2,-1,0,1,2,3].map(x=><g key={x}>{dot(xy(x,p(x)),p(x)>=v?hot:ink,p(x)>=v?6:3)}{label(160+34*x,190,String(x))}</g>)}
      </>, "P ≥ "+pct(v)+" · z₀ ≈ "+f(boundary),
      t("Chấm lớn được xếp lớp 1. Hạ ngưỡng thu thêm ca dương tính dự đoán, có thể tăng báo động giả. Đường xác suất vẫn giữ nguyên.","Large dots predict class 1. Lowering the threshold adds predicted positives and may raise false alarms. The probability curve stays fixed."));
    }
    case "means": {
      const data:Point[]=[[30,80],[48,119],[81,76],[99,120],[145,95],[194,70],[224,116],[268,80],[290,125]];
      let centers:Point[]=[[20,90],[60,90]];
      const dist=([x,y]:Point,[a,b]:Point)=>sq(x-a)+sq(y-b);
      const group=(p:Point)=>dist(p,centers[0]!)<=dist(p,centers[1]!)?0:1;
      for(let i=0;i<v;i++) centers=centers.map((c,j)=>{
        const members=data.filter(p=>group(p)===j);
        const mean=(axis:0|1)=>sum(members.map(p=>p[axis]))/members.length;
        return members.length?[mean(0),mean(1)]:c;
      });
      return result(t("Hai cụm và tâm hình vuông","Two clusters with square centres"),<>
        {centers.map(([x,y],i)=><g key={i}>
          {line([x,y],[x,46+i*110],grid,true)}
          {label(Math.max(25,x),40+i*130,(i?"B":"A")+" · "+data.filter(p=>group(p)===i).length,i?hot:ink)}
        </g>)}
        {data.map((p,i)=><g key={i}>{line(p,centers[group(p)]!,group(p)?hot:ink,true)}{dot(p,group(p)?hot:ink,5)}</g>)}
        {centers.map(([x,y],i)=><rect key={i} x={x-6} y={y-6} width="12" height="12" stroke={i?hot:ink} fill="var(--ml-paper)" strokeWidth="3"/>)}
      </>, "SSE ≈ "+f(sum(data.map(p=>dist(p,centers[group(p)]!)))),
      t("Mỗi vòng đưa tâm về trung bình cụm rồi gán lại điểm gần nhất. Tổng bình phương khoảng cách không tăng. Tâm đứng yên vẫn có thể chỉ là tối ưu cục bộ.","Move centres to cluster means and reassign to the nearest centre. Squared distance sum cannot increase. Stable centres may still be locally optimal."));
    }
    case "knn": {
      const points:Point[]=[[179,88],[130,102],[184,130],[110,76],[225,96],[140,174],[69,121]];
      const classes="ABBAABA";
      const a=classes.slice(0,v).split("A").length-1;
      const [x,y]=points[v-1]!;
      return result(t("Các láng giềng quanh dấu +","Neighbours around +"),<>
        <circle cx="160" cy="100" r={Math.hypot(x-160,y-100)} fill="var(--ml-tint)" stroke={ink} strokeDasharray="4 3"/>
        {label(160,104,"+")}{label(38,25,"k = "+v)}
        {points.slice(0,v).map(([a,b],i)=><circle key={i} cx={a} cy={b} r="11.5" fill="none" stroke={classes[i]==="A"?ink:hot} strokeWidth="1.4"/>)}
        {points.map(([a,b],i)=><g key={i}>{dot([a,b],classes.charAt(i)==="A"?ink:hot,9)}{label(a,b+4,classes.charAt(i),"var(--ml-paper)")}</g>)}
      </>, "A × "+a+" · B × "+(v-a)+" → "+(2*a>v?"A":"B"),
      t("Vòng tròn đi qua hàng xóm thứ k. Tăng k làm giảm ảnh hưởng của một mẫu đơn lẻ nhưng có thể xóa ranh giới nhỏ.","The circle reaches neighbour k. Larger k reduces individual influence but can erase small local boundaries."));
    }
    case "tree": {
      const data="AAABABBB";
      const n=Math.floor(v);
      const gini=(s:string)=>{const p=(s.split("A").length-1)/s.length;return 2*p*(1-p)};
      const parts=[data.slice(0,n),data.slice(n)];
      const score=sum(parts.map(s=>gini(s)*s.length))/8;
      return result(t("Chia 8 mẫu thành hai lá","Split 8 samples into two leaves"),<>
        {data.split("").map((s,i)=><g key={i}>{label(34+36*i,22,String(i+1))}{dot([34+36*i,43],s==="A"?ink:hot,12)}{label(34+36*i,47,s,"var(--ml-paper)")}</g>)}
        {line([16+36*n,10],[16+36*n,64],hot,true)}
        <rect x="115" y="68" width="90" height="28" rx="14" fill="var(--ml-tint)"/>
        {label(160,87,"x ≤ "+f(v)+" ?")}
        {parts.map((s,i)=><g key={i}>{line([160,95],[80+i*160,134])}<rect x={7+i*160} y="129" width="146" height="57" rx="9" fill="var(--ml-tint)"/>
          {label(80+i*160,150,(i?"> ":"≤ ")+f(v)+" · "+s)}{label(80+i*160,172,"Gini "+f(gini(s)))}</g>)}
      </>, "Δ Gini ≈ "+f(.5)+" − "+f(score)+" ≈ "+f(.5-score),
      t("Chọn ngưỡng làm giảm Gini nhiều nhất. Cần tính theo số mẫu mỗi lá, vì một lá thuần chỉ chứa một mẫu có thể gây hiểu lầm.","Maximise Gini reduction. Weight leaves by sample count because a pure one-sample leaf can be misleading."));
    }
    case "forest": {
      const thresholds=[2,6,4,8,3];
      const yes=thresholds.filter(x=>v>=x).length;
      return result(t("Bỏ phiếu của 5 cây một tầng","Voting by 5 decision stumps"),<>
        {thresholds.map((x,i)=>{
          const y=28+i*36;
          return <g key={i}>{label(42,y+4,"x ≥ "+x)}
            {line([83,y],[263,y],grid)}{line([83+x*18,y],[263,y],ink)}
            {dot([83+18*v,y],hot,6)}{label(289,y+4,v>=x?"1":"0")}</g>;
        })}
      </>, yes+"/5 → "+t("Lớp ","Class ")+(yes>=3?1:0),
      t("Chấm cam là x, đoạn xanh cho phiếu 1. Đây là bước dự đoán với năm ngưỡng cho sẵn. Lấy mẫu lại và chọn ngẫu nhiên đặc trưng khi huấn luyện giúp các cây ít mắc cùng lỗi.","Orange marks x. Blue segments vote 1. This simulates inference with preset splits. Bootstrap sampling and random feature subsets during training help decorrelate errors."));
    }
    case "boost": {
      // Two equally sized leaves with targets 2 and 10, starting at the global mean.
      const rate=[.1,.4,.8][variant]!;
      const pred=(i:number,sign:number)=>6+sign*4*(1-(1-rate)**i);
      return result(t("Dự đoán cho hai nhóm có đích 2 và 10","Predictions for groups with targets 2 and 10"),<>
        {[-1,1].map(s=><g key={s}>
          {line([30,96-64*s],[300,96-64*s],hot,true)}{label(15,100-64*s,String(6+s*4))}
          {curve(seq(v+1).map(i=>[32+33*i,192-16*pred(i,s)]))}
          {dot([32+33*v,192-16*pred(v,s)])}
        </g>)}
        {seq(9).map(i=><g key={i}>{label(32+33*i,187,String(i))}</g>)}
      </>, "ŷ ≈ "+f(pred(v,-1))+" | "+f(pred(v,1))+" · MSE ≈ "+f(sq(10-pred(v,1))),
      t("Hai nhóm bằng cỡ, bắt đầu từ trung bình 6. Mỗi cây tách đúng hai nhóm, bù " + pct(rate) + " phần dư từng nhóm. Giảm lỗi huấn luyện chưa đảm bảo giảm lỗi trên dữ liệu mới.","Equal groups start at mean 6. Each stump separates the groups and corrects " + pct(rate) + " of each residual. Lower training error does not guarantee lower test error."));
    }
    case "neural": {
      const h:Point=[Math.max(0,v-1),Math.max(0,1-v)];
      return result(t("Hai nơ-ron ReLU tạo hàm |x − 1|","Two ReLU neurons form |x − 1|"),<>
        {h.map((a,i)=>{
          const y=49+i*102,c=a>0?hot:ink;
          return <g key={i}>{line([48,98],[148,y],c,!a)}{line([148,y],[271,98],c,!a)}
            {dot([148,y],c,22)}{label(148,y+4,f(a),"var(--ml-paper)")}{label(148,y+(i?38:-30),i?"ReLU(1 − x)":"ReLU(x − 1)")}</g>;
        })}
        {label(48,142,t("Đầu vào","Input"))}{label(271,142,t("Đầu ra","Output"))}
        {dot([48,98],ink,24)}{label(48,102,f(v),"var(--ml-paper)")}{dot([271,98],ink,24)}{label(271,102,f(sum(h)),"var(--ml-paper)")}
      </>, "y = "+f(h[0])+" + "+f(h[1])+" = "+f(sum(h)),
      t("Nét đứt chỉ nhánh có đầu ra 0. Qua x = 1, nhánh hoạt động đổi chỗ. Nếu bỏ cả hai ReLU, hai biểu thức cộng lại luôn bằng 0.","Dashed paths output zero. The active path switches at x = 1. Without both ReLUs the two terms would always cancel."));
    }
    case "bayes": {
      const a=.8*v,b=.1*(100-v);
      return result(t("Xác suất thư rác trước và sau khi thấy từ khóa","Spam probability before and after a keyword"),
        bars([t("Trước","Prior"),t("Sau","Posterior")],[v/100,a/(a+b)]),
        f(a)+" / ("+f(a)+" + "+f(b)+") ≈ "+pct(a/(a+b)),
        t("Trong 100 thư, dự kiến có 80% số thư rác và 10% số thư thường chứa từ khóa. Thử giảm tỉ lệ thư rác xuống 1% để thấy tác động của xác suất ban đầu.","In 100 messages expect the keyword in 80% of spam and 10% of ordinary mail. Try a 1% spam rate to see the base-rate effect."));
    }
    case "attention": {
      const z=v/[.5,1,2][variant]!;
      const ex=[Math.exp(-z),1,Math.exp(z)];
      const w=ex.map(x=>x/sum(ex));
      return result(t("Trọng số chú ý của một truy vấn","Attention weights for one query"),
        bars(["K = −1","K = 0","K = 1"],w),
        "V = (2, 4, 9) · "+t("Đầu ra","Output")+" ≈ "+f(sum(w.map((weight,i)=>weight*[2,4,9][i]!))),
        t("Một đầu chú ý, khóa một chiều. Softmax biến các điểm qK/T thành trọng số có tổng 1. Đặt q = 0 để lấy trung bình ba giá trị V.","One attention head with scalar keys. Softmax converts qK/T scores to weights summing to 1. Set q = 0 to average the three values."));
    }
    case "tune": {
      const rate=[.05,.2,.5][variant]!;
      const weight=(i:number)=>3-3*(1-rate)**i;
      const loss=(i:number,target:number)=>sq(weight(i)-target)/2;
      return result(t("Lỗi huấn luyện (xanh) và xác thực (cam)","Training (blue) and validation (orange) losses"),<>
        {[0,1,2,3,4].map(y=><g key={y}>{label(12,170-y*32,String(y))}{line([30,166-y*32],[300,166-y*32],grid,true)}</g>)}
        {[3,2].map((a,j)=>{
          const path=seq(v+1).map((i):Point=>[30+i*16,166-loss(i,a)*32]);
          return <g key={a}>{curve(path,j?hot:ink,j===1)}{dot(path[v]!,j?hot:ink)}</g>;
        })}
        {[0,4,8,12,16].map(i=><g key={i}>{label(30+i*16,188,String(i))}</g>)}
      </>, "w ≈ "+f(weight(v))+" · "+t("Xác thực","Validation")+" ≈ "+f(loss(v,2)),
      t("Mô hình thu nhỏ chỉ tinh chỉnh w từ 0, giữ nguyên các tham số khác. Lỗi (w − đích)²/2, đích học 3, xác thực 2. Mỗi bước cộng "+f(rate)+"(3 − w). Tìm bước dừng trước khi lỗi cam tăng.","Tune just w from 0 with other parameters frozen. Loss is (w − target)²/2 with training target 3 and validation target 2. Add "+f(rate)+"(3 − w) per step. Stop before orange rises."));
    }
    case "rag": {
      const hits=["111000","101001","000111"][variant]!.split("").map(x=>x==="1");
      const count=hits.slice(0,v).filter(Boolean).length;
      return result(t("Truy xuất theo thứ hạng · ✓ liên quan","Ranked retrieval · ✓ relevant"),<>
        {hits.map((hit,i)=><g key={i}>
          <rect x={14+i*50} y="22" width="42" height="63" rx="5" fill={i<v?ink:"var(--ml-tint)"}/>
          {label(35+i*50,45,"#"+(i+1),i<v?"var(--ml-paper)":ink)}
          {label(35+i*50,69,hit?"✓":"×",i<v?"var(--ml-paper)":ink)}
        </g>)}
        <g transform="translate(0 45)">{bars(["Precision","Recall"],[count/v,count/3])}</g>
      </>, "Precision = "+count+"/"+v+" · Recall = "+count+"/3",
      t("Ô xanh được chuyển vào ngữ cảnh. Ghim B ở k = 3 rồi chọn A hoặc C. Thứ tự nguồn thay đổi dù số nguồn liên quan vẫn là ba. Đây là bước truy xuất. Cần kiểm tra riêng từng phát biểu sinh ra với nguồn.","Blue passages enter the context. Pin B at k = 3 and try A or C. All rankings contain three relevant sources. This models retrieval. Check generated claims separately against sources."));
    }
    case "pca": {
      const u=Math.cos(v*Math.PI/180),w=Math.sin(v*Math.PI/180);
      const data:Point[]=[[55,55],[-55,-55],[38,38],[-38,-38],[20,-20],[-20,20]];
      const project=([x,y]:Point)=>x*u+y*w;
      const axis=(s:number):Point=>[160+s*u,100-s*w];
      const ratio=sum(data.map(p=>sq(project(p))))/sum(data.map(([x,y])=>x*x+y*y));
      return result(t("Chiếu dữ liệu đã căn giữa lên một trục","Project centred data onto an axis"),<>
        {line([33,100],[287,100],grid)}{line([160,8],[160,192],grid)}
        {label(294,104,"x")}{label(174,16,"y")}
        {line(axis(-94),axis(94))}
        {data.map(([x,y],i)=>{
          const p:Point=[160+x,100-y],q=axis(project([x,y]));
          return <g key={i}>{line(p,q,hot,true)}{dot(p,hot,6)}{dot(q,ink,3)}</g>;
        })}
      </>,t("Phương sai giữ lại","Retained variance")+" ≈ "+pct(ratio),
      t("Xoay trục để các hình chiếu xanh phân tán nhất. Khi đó tổng bình phương các đoạn vuông góc nét đứt nhỏ nhất, theo định lý Pythagore.","Rotate to maximise the spread of blue projections. By Pythagoras this minimises the sum of squared perpendicular residuals."));
    }
  }
}

const variants = {
  boost: ["Tốc độ học","Learning rate",["0.1","0.4","0.8"]],
  tune: ["Tốc độ học","Learning rate",["0.05","0.2","0.5"]],
  attention: ["Nhiệt độ T","Temperature T",["0.5","1","2"]],
  rag: ["Xếp hạng","Ranking",["A","B","C"]],
} as const;
type Trial = {value:number; variant:number};

export function ModelLab({lab,lang}:{lab:Lab;lang:"vi"|"en"}) {
  const [vi,english,min,max,step,start]=controls[lab];
  const en=lang==="en";
  const variantSpec=Object.hasOwn(variants,lab)?variants[lab as keyof typeof variants]:null;
  const [value,setValue]=useState<number>(start);
  const [variant,setVariant]=useState(1);
  const [saved,save]=useState<Trial|null>(null);
  const [playing,play]=useState(false);
  const zoom=useRef<HTMLDialogElement>(null);
  const [expanded,expand]=useState(false);
  const legend=legends[lab];
  const root=useRef<HTMLDivElement>(null);
  const move=(x:number)=>Number(Math.min(max,Math.max(min,x)).toFixed(4));
  const change=(x:number)=>{play(false);setValue(move(x));};
  useEffect(()=>{
    if(!playing)return;
    const panel=root.current?.closest("details");
    const timer=window.setTimeout(()=>{
      if(panel?.open===false||value>=max)play(false);
      else setValue(Number(Math.min(max,value+step).toFixed(4)));
    },Math.max(110,Math.min(850,10000*step/(max-min))));
    return ()=>window.clearTimeout(timer);
  },[playing,value,max,min,step]);
  const current=simulate(lab,value,en,variant);
  const name=en?english:vi;
  const options=variantSpec?.[2];
  function chart(trial:Trial,data:ReturnType<typeof simulate>,pinned:boolean){
    const caption=(pinned?(en?"Pinned":"Đã ghim"):(en?"Current":"Hiện tại"))+" · "+name+" = "+trial.value.toLocaleString(lang)
      +(options?" · "+variantSpec?.[en?1:0]+" = "+options[trial.variant]:"");
    return <figure className={pinned?"ml-pinned":"ml-current"}>
      {saved&&<figcaption>{caption}</figcaption>}
      <svg viewBox="0 0 320 200" role="img" aria-label={data.title+" · "+caption+" · "+data.metric}>{data.graphic}</svg>
      {pinned?<span>{data.metric}</span>:<output>{data.metric}</output>}
    </figure>;
  }
  const visuals=<>
    {legend&&<div className="ml-key"><span>{legend[en?1:0]}</span><span>{legend[en?3:2]}</span></div>}
    <div className="ml-charts">
      {saved&&chart(saved,simulate(lab,saved.value,en,saved.variant),true)}
      {chart({value,variant},current,false)}
    </div>
  </>;
  const slider=<label>{name} <b>{value.toLocaleString(lang)}</b>
    <input type="range" aria-label={name} min={min} max={max} step={step} value={value} onChange={e=>change(e.target.valueAsNumber)}/>
  </label>;
  return <div className="model-lab" ref={root}>
    <div className="ml-heading"><strong>{current.title}</strong>
      <button type="button" aria-haspopup="dialog" onClick={()=>{play(false);expand(true);zoom.current?.showModal();}}>
        <span aria-hidden="true">⤢ </span>{en?"Enlarge":"Phóng to"}
      </button>
    </div>
    <dialog ref={zoom} aria-label={current.title} onClose={()=>expand(false)}>
      {expanded&&<>
        <div className="ml-heading"><strong>{current.title}</strong>
          <button type="button" onClick={()=>zoom.current?.close()}>{en?"Close":"Đóng"}</button>
        </div>
        {visuals}{slider}
      </>}
    </dialog>
    {!expanded&&visuals}
    {options&&<label>{variantSpec?.[en?1:0]} <select value={variant} onChange={e=>{play(false);setVariant(Number(e.target.value));}}>
      {options.map((x,i)=><option key={x} value={i}>{x}</option>)}
    </select></label>}
    {!expanded&&slider}
    <div className="ml-actions">
      <button type="button" disabled={value<=min} aria-label={en?"Previous step":"Lùi một bước"} onClick={()=>change(value-step)}>−</button>
      <button type="button" onClick={()=>{if(!playing&&value>=max)setValue(min);play(!playing);}}>
        {playing?(en?"Pause":"Tạm dừng"):(en?"Play":"Chạy")}
      </button>
      <button type="button" disabled={value>=max} aria-label={en?"Advance one step":"Tiến một bước"} onClick={()=>change(value+step)}>+</button>
      <button type="button" onClick={()=>save(saved?null:{value,variant})}>
        {saved?(en?"Unpin":"Bỏ ghim"):(en?"Pin to compare":"Ghim so sánh")}
      </button>
      <button type="button" onClick={()=>{change(start);setVariant(1);save(null);}}>{en?"Reset":"Đặt lại"}</button>
    </div>
    <p>{current.note}</p>
  </div>;
}
