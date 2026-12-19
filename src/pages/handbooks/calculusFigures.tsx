import { dot, fmt, green, ink, label, line, mint, path, pi, plot, rust, samples, sand, type Diagram, type Point } from "./plotTools.tsx";

export const calculusFigures: Record<string, Diagram> = {
  circle: {
    label: ["Góc quay (độ)", "Angle (degrees)"], min: 0, max: 360, step: 5, start: 135,
    description: ["Chiếu điểm P lên hai trục để đọc cosin và sin. Chú ý dấu ở từng góc phần tư.", "Project P onto both axes to read the cosine and sine. Watch their signs."],
    draw(a,lang) {
      const t=a*pi/180, c=Math.cos(t), s=Math.sin(t);
      const xy=(u:number,r=58):Point=>[159+r*Math.cos(u),78-r*Math.sin(u)];
      const p=xy(t);
      return { art: <>
        <circle cx="159" cy="78" r="58" fill="none" stroke={green} strokeWidth="2"/>
        {line([76,78],[242,78],ink,false,1)}{line([159,9],[159,148],ink,false,1)}
        {path(samples(0,t,u=>xy(u,18)),rust,"none",1.8)}
        {line([159,78],p)}{line(p,[p[0],78],rust,true)}{line(p,[159,p[1]],rust,true)}
        {line([159,78],[p[0],78],green,false,3)}{line([159,78],[159,p[1]],rust,false,3)}
        {dot(p)}{label([p[0]+(c<0?-12:12),p[1]+(s>0?-5:10)],"P",rust)}
        {label([252,82],"x")}{label([135,13],"y")}{label([151,92],"O")}
      </>, result: "cos "+a+"° ≈ "+fmt(c,lang,3)+"   ·   sin "+a+"° ≈ "+fmt(s,lang,3) };
    },
  },
  hole: {
    label: ["Hoành độ x", "Input x"], min: 1, max: 5, step: 0.1, start: 3,
    description: ["Đồ thị (x² − 9)/(x − 3) có một lỗ tại x = 3. Cả hai phía đều tiến đến 6.", "The graph of (x² − 9)/(x − 3) has a hole at x = 3. Both sides approach 6."],
    draw(x,lang) {
      const {axes,curve,pt,X,Y}=plot(0,5.5,0,9);
      return { art: <>{axes}{curve(t=>t+3)}
        {line(pt(3,0),pt(3,6),ink,true,1)}{line(pt(0,6),pt(3,6),ink,true,1)}
        {label([X(3),149],3)}{label([10,Y(6)+4],6)}
        {dot(pt(3,6),green,5,true)}
        {x!==3 && <>{line(pt(x,0),pt(x,x+3),rust,true)}{dot(pt(x,x+3))}</>}
        {label([X(3)+5,Y(6)-13],"(3, 6)")}</>,
        result: x===3 ? (lang==="vi"?"f(3) không xác định   ·   giới hạn bằng 6":"f(3) is undefined   ·   the limit is 6") : "f("+fmt(x,lang)+") = "+fmt(x+3,lang) };
    },
  },
  secant: {
    label: ["Số gia h", "Increment h"], min: -1.5, max: 1.5, step: 0.1, start: 1,
    description: ["Trên y = x², cát tuyến qua x = 2 và x = 2 + h tiến tới tiếp tuyến nét đứt.", "On y = x², the secant through x = 2 and x = 2 + h approaches the dashed tangent."],
    draw(h,lang) {
      const {axes,pt,curve}=plot(0,3.8,-2,15);
      const slope=4+h, floor=2-6/slope, ceiling=Math.min(3.8,2+11/slope);
      return { art: <>{axes}{curve(x=>x*x)}{curve(x=>4*x-4,0.5,3.8,ink,true)}
        {h!==0 && <>{line(pt(floor,-2),pt(ceiling,4+slope*(ceiling-2)),rust,false,2.1)}
          {dot(pt(2+h,(2+h)**2))}</>}
        {dot(pt(2,4),green)}
        {label([132,73],"(2, 4)")}
      </>, result: h===0 ? (lang==="vi"?"h = 0   ·   thương chưa xác định, độ dốc giới hạn là 4":"h = 0   ·   quotient undefined, limiting slope 4") :
        (lang==="vi"?"Độ dốc":"Slope")+" = 4 + h = "+fmt(slope,lang) };
    },
  },
  cubic: {
    label: ["Mức ngang m", "Level m"], min: -3, max: 3, step: 0.25, start: 0,
    description: ["Đường ngang y = m cắt đồ thị y = x³ − 3x. Hai mức cực trị là 2 và −2.", "The line y = m intersects y = x³ − 3x. The turning levels are 2 and −2."],
    draw(m,lang) {
      const {axes,pt,curve,X,Y}=plot(-2.2,2.2,-4.2,4.2);
      const n=Math.abs(m)===2?2:Math.abs(m)>2?1:3;
      return { art: <>{axes}{curve(x=>x**3-3*x)}
        {dot(pt(-1,2),green)}{dot(pt(1,-2),green)}
        {label([X(-1),Y(2)-11],"(-1, 2)")}{label([X(1),Y(-2)+18],"(1, −2)")}
        {line(pt(-2.2,m),pt(2.2,m),rust,true,2.1)}
      </>, result: "m = "+fmt(m,lang)+"   ·   "+n+(lang==="vi"?" nghiệm phân biệt":n===1?" distinct root":" distinct roots") };
    },
  },
  riemann: {
    label: ["Số hình chữ nhật n", "Rectangles n"], min: 1, max: 40, step: 1, start: 6,
    description: ["Tổng phải của x² trên [0, 1] cho diện tích lớn hơn 1/3. Tăng n để giảm phần thừa.", "Right endpoint rectangles overestimate the integral of x² on [0, 1]. Raise n to shrink the excess."],
    draw(n,lang) {
      const {axes,pt,curve,X,Y}=plot(0,1,0,1.05);
      const s=(n+1)*(2*n+1)/(6*n*n);
      return { art: <>{Array.from({length:n},(_,i)=>{
        const a=i/n,b=(i+1)/n;
        return <rect key={i} x={X(a)} y={Y(b*b)} width={X(b)-X(a)} height={Y(0)-Y(b*b)} fill={sand} stroke={rust} strokeWidth={0.8}/>;
      })}
        {path([pt(0,0),...samples(0,1,x=>pt(x,x*x)),pt(1,0)],"none",mint)}
        {axes}{curve(x=>x*x)}{label([X(1),148],1)}{label([10,Y(1)+4],1)}
      </>, result: "S ≈ "+fmt(s,lang,5)+"   ·   S − 1/3 ≈ "+fmt(s-1/3,lang,5) };
    },
  },
  area: {
    label: ["Thời điểm cuối (giây)", "End time (s)"], min: 0, max: 2, step: 0.1, start: 2,
    description: ["Vận tốc v = t − 1. Phần dưới trục có dấu âm khi tính độ dời và dấu dương khi tính quãng đường.", "For v = t − 1, the region below the axis counts negatively for displacement and positively for distance."],
    draw(t,lang) {
      const {axes,pt,curve,X,Y}=plot(0,2,-1.15,1.15,"t","v");
      const s=t*t/2-t, d=t<1?-s:1+s, a=Math.min(1,t);
      return { art: <>
        {path([pt(0,0),pt(0,-1),pt(a,a-1),pt(a,0)],"none",sand)}
        {t>1 && path([pt(1,0),pt(t,t-1),pt(t,0)],"none",mint)}
        {axes}{curve(x=>x-1)}{line(pt(t,0),pt(t,t-1),rust,true)}{dot(pt(t,t-1))}
        {label([X(1),Y(0)+16],1)}{label([X(2),Y(0)+16],2)}
        {label([36,Y(-1)+6],"−1",rust)}{label([274,Y(1)-8],"1",green)}
      </>, result: "Δs = "+fmt(s,lang,3)+" m   ·   D = "+fmt(d,lang,3)+" m" };
    },
  },
};
