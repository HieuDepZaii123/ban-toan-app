import { dot, fmt, green, ink, label, line, mint, path, pi, plot, rust, samples, type Diagram, type Point } from "./plotTools.tsx";

export const universityFigures: Record<string, Diagram> = {
  eigen: {
    label: ["Số lần nhân ma trận k", "Number of matrix applications k"], min: 0, max: 3, step: 1, start: 1,
    description: ["Với A có hai hàng (2, 1), (1, 2), hướng u = (1, 1) được nhân 3, còn v = (1, −1) giữ nguyên.", "For A with rows (2, 1) and (1, 2), u = (1, 1) triples while v = (1, −1) is unchanged."],
    draw(k) {
      const n=3**k;
      const xy=(x:number,y:number):Point=>[128+3.8*x,126-3.8*y];
      return {art:<>
        {line([68,126],[258,126],ink,false,1)}{line([128,144],[128,10],ink,false,1)}
        {label([265,130],"x")}{label([115,19],"y")}{label([115,140],"O")}
        {line(xy(0,0),xy(27,27),green,true,1)}
        {line(xy(-4,4),xy(5,-5),rust,true,1)}
        {line(xy(0,0),xy(n,n),green,false,3)}
        {line(xy(0,0),xy(1,-1),rust,false,3)}
        {dot(xy(n,n),green,2.8)}{dot(xy(1,-1),rust,2.8)}
        {label([xy(n,n)[0]+9,xy(n,n)[1]-4],"Aᵏu",green,"start")}
        {label([160,145],"Aᵏv",rust,"start")}
      </>,result:"Aᵏu = ("+n+", "+n+")   ·   Aᵏv = (1, −1)"};
    },
  },
  taylor: {
    label: ["Bậc đa thức n", "Degree n"], min: 0, max: 6, step: 1, start: 2,
    description: ["Đường liền là eˣ. Nét đứt là đa thức Taylor tại 0. So sánh chúng ở x = 1.", "The solid curve is exp(x). Compare it with the dashed Taylor polynomial about 0 at x = 1."],
    draw(n,lang) {
      const T=(x:number)=>{
        let sum=1, term=1;
        for (let i=1;i<=n;i++) {term*=x/i;sum+=term;}
        return sum;
      };
      const {axes,curve,pt,X,Y}=plot(-1.5,1.5,-0.6,4.8);
      return {art:<>
        {axes}{curve(Math.exp)}{curve(T,-1.5,1.5,rust,true)}
        {line(pt(1,0),pt(1,Math.E),ink,true,1)}
        {dot(pt(1,Math.E),green,2.7)}{dot(pt(1,T(1)),rust,2.7)}
        {label([X(1),Y(0)+15],1)}{label([X(0)-10,Y(1)-4],1)}{label([X(1.42)-9,Y(4.2)-6],"eˣ",green)}
      </>,result:"T("+1+") ≈ "+fmt(T(1),lang,6)+"   ·   |e − T(1)| ≈ "+fmt(Math.E-T(1),lang,6)};
    },
  },
  gradient: {
    label: ["Góc của hướng u (độ)", "Direction angle of u (degrees)"], min: 0, max: 360, step: 1, start: 63,
    description: ["Tại (1, 1), hướng u màu cam càng gần hướng gradient (2, 4) màu xanh thì tốc độ tăng của x² + 2y² càng lớn.", "At (1, 1), x² + 2y² increases fastest along the green gradient (2, 4). The orange unit direction is u."],
    draw(a,lang) {
      const t=a*pi/180, c=Math.cos(t), s=Math.sin(t);
      const xy=(x:number,y:number):Point=>[125+30*x,94-30*y];
      const p=xy(1,1), end=xy(1+c,1+s), d=xy(1+1.5/Math.sqrt(5),1+3/Math.sqrt(5));
      return {art:<>
        {line([52,94],[244,94],ink,false,1)}{line([125,152],[125,16],ink,false,1)}
        {label([253,98],"x")}{label([114,16],"y")}
        <ellipse cx="125" cy="94" rx={Math.sqrt(3)*30} ry={Math.sqrt(1.5)*30} fill="none" stroke={ink} strokeDasharray="4 3"/>
        {line(p,d,green,false,2.6)}{dot(d,green,3)}{line(p,end,rust,false,2.6)}{dot(end)}
        {dot(p,ink,2.8)}{label([198,19],"∇f",green)}
        {label([end[0]+(c<0?-9:9),end[1]+(s<0?12:-6)],"u",rust)}
      </>,result:"∇f · u ≈ "+fmt(2*c+4*s,lang,4)+"   ·   max = 2√5"};
    },
  },
  polar: {
    label: ["Bán kính trong r", "Inner radius r"], min: 0, max: 4, step: 0.25, start: 2,
    description: ["Một ô hình quạt rộng 1 đơn vị theo bán kính, góc π/4. Dời ô ra xa tâm làm diện tích tăng.", "An annular sector has radial width 1 and angle π/4. Its area grows with the radius."],
    draw(r,lang) {
      const pt=(a:number,k:number):Point=>[85+28*k*Math.cos(a),130-28*k*Math.sin(a)];
      const arc=(k:number,rev=false)=>samples(rev?pi/4:0,rev?0:pi/4,a=>pt(a,k),32);
      return {art:<>
        {path([...arc(r),...arc(r+1,true)],green,mint)}
        {line(pt(0,0),pt(0,5.5))}{line(pt(0,0),pt(pi/4,5.5))}
        {label([73,137],"O")}{label([252,134],"x")}
        {label([pt(0,r)[0],147],"r")}{label([pt(0,r+1)[0],147],"r+1")}
        {path(arc(0.8),rust,"none",1.4)}
        {label([42,101],"π/4",rust)}{line([56,100],[99,123],rust,true,1)}
      </>,result:"S = π(2r + 1) / 8 ≈ "+fmt(pi*(2*r+1)/8,lang,4)};
    },
  },
};
