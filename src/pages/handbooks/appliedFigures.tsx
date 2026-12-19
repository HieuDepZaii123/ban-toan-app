import { dot, fmt, green, ink, label, line, mint, path, pi, plot, rust, sand, type Diagram, type Point } from "./plotTools.tsx";

export const appliedFigures: Record<string, Diagram> = {
  height: {
    label: ["Góc ngẩng (độ)", "Angle of elevation (degrees)"], min: 10, max: 50, step: 1, start: 45,
    description: ["Mắt cao 1,6 m so với nền ngang. Giữ khoảng cách ngang 12 m và đổi góc ngẩng.", "The eye is 1.6 m above level ground. Keep the horizontal distance at 12 m and vary the angle."],
    draw(a,lang) {
      const k=7.5, h=1.6+12*Math.tan(pi*a/180), y=136-k*h;
      return {art:<>
        {line([40,136],[269,136])}{path([[110,124],[200,124],[200,y]],green,mint)}
        {line([110,124],[110,136],rust,false,3)}
        {line([200,y],[200,136],ink,false,3)}
        {dot([110,124])}{dot([200,y],green)}
        {label([103,128],fmt(1.6,lang)+" m",rust,"end")}
        {label([155,151],"12 m")}{label([212,0.5*(136+y)+4],"H",ink,"start")}
        {label([120,102],a+"°",green)}
      </>,result:"H = "+fmt(1.6,lang)+" + 12 tan("+a+"°) ≈ "+fmt(h,lang)+" m"};
    },
  },
  motion: {
    label: ["Thời gian (giây)", "Time (seconds)"], min: 0, max: 4, step: 0.25, start: 4,
    description: ["Cabin xuất phát từ nghỉ với gia tốc 1,5 m/s². Diện tích dưới đồ thị vận tốc cho độ dời.", "The lift starts at rest and accelerates at 1.5 m/s². The shaded area under the velocity graph is displacement."],
    draw(t,lang) {
      const {axes,pt,curve,X,Y}=plot(0,4.5,0,7,"t","v");
      return {art:<>
        {path([pt(0,0),pt(t,0),pt(t,1.5*t)],"none",mint)}
        {axes}{curve(u=>1.5*u,0,4)}{line(pt(t,0),pt(t,1.5*t),rust,true)}
        {dot(pt(t,1.5*t))}
        {label([X(4),148],4)}{label([12,Y(6)+3],6)}
        {line(pt(0,6),pt(4,6),ink,true,1)}
      </>,result:"v = "+fmt(1.5*t,lang,3)+" m/s   ·   Δx = "+fmt(0.75*t*t,lang,6)+" m"};
    },
  },
  scatter: {
    label: ["Tung độ điểm giữa", "Middle ordinate"], min: -1, max: 3, step: 0.1, start: 0,
    description: ["Hai điểm ngoài luôn cao bằng nhau. Độ lệch theo x của chúng đối dấu nên hai tích triệt tiêu.", "The two outer points have equal heights and opposite x deviations, so their contributions cancel."],
    draw(y,lang) {
      const {axes,pt,X,Y}=plot(-1.4,1.4,-1.3,3.35);
      const mean=(2+y)/3;
      return {art:<>{axes}
        {line(pt(-1.3,mean),pt(1.3,mean),green,true)}
        {dot(pt(-1,1),green,4.5)}{dot(pt(1,1),green,4.5)}{dot(pt(0,y),rust,4.5)}
        {label([X(-1),Y(0)+15],"−1")}{label([X(1),Y(0)+15],1)}
        {label([X(0)+12,Y(1)+3],1)}
      </>,result:(y===1 ? (lang==="vi"?"r không xác định":"r undefined") : "r = 0")+"   ·   ȳ ≈ "+fmt(mean,lang,3)};
    },
  },
  descent: {
    label: ["Bước học η", "Learning rate η"], min: 0, max: 0.5, step: 0.025, start: 0.125,
    description: ["Với L(w) = (2w − 6)², bắt đầu ở w = 1. Bước quá lớn có thể vượt xa điểm tối ưu w = 3.", "Start at w = 1 for L(w) = (2w − 6)². A large step can overshoot the optimum w = 3."],
    draw(eta,lang) {
      const {axes,pt,curve,X}=plot(0,9.5,0,175,"w","L");
      const w=1+16*eta, f=(x:number)=>(2*x-6)**2;
      return {art:<>{axes}{curve(f)}
        {line(pt(1,16),pt(w,f(w)),rust,true,1.5)}{dot(pt(1,16),green,4,true)}
        {line(pt(w,0),pt(w,f(w)),rust,true,1)}
        {dot(pt(w,f(w)))}{label([X(3),148],3)}{label([X(1),148],1)}
      </>,result:"w = "+fmt(w,lang,3)+"   ·   L(w) = "+fmt(f(w),lang,4)};
    },
  },
  compound: {
    label: ["Số năm", "Years"], min: 1, max: 12, step: 1, start: 5,
    description: ["Vốn 10 triệu đồng, lãi 8%/năm. Đường liền biểu diễn lãi kép, đường đứt biểu diễn lãi đơn. Đọc số dư theo triệu đồng.", "Start with 10 million VND at 8% per year. The solid line shows compound interest and the dashed line simple interest. Balances in millions."],
    draw(n,lang) {
      const {axes,pt,curve,X,Y}=plot(0,12,0,27,"n","A");
      const simple=(x:number)=>10*(1+0.08*x), compound=(x:number)=>10*1.08**x;
      return {art:<>{axes}{curve(compound)}{curve(simple,0,12,rust,true)}
        {line(pt(n,0),pt(n,compound(n)),ink,true,1)}
        {dot(pt(n,simple(n)),rust)}{dot(pt(n,compound(n)),green)}
        {label([11,Y(10)+4],10)}{label([X(n),148],n)}
      </>,result:lang==="vi"?"Đơn ≈ "+fmt(simple(n),lang)+"   ·   Kép ≈ "+fmt(compound(n),lang):
        "Simple ≈ "+fmt(simple(n),lang)+"   ·   Compound ≈ "+fmt(compound(n),lang)};
    },
  },
  breakEven: {
    label: ["Số cuốn bán được", "Books sold"], min: 0, max: 250, step: 1, start: 150,
    description: ["Doanh thu nét liền và chi phí nét đứt gặp nhau tại 150 cuốn. Các số tiền tính bằng nghìn đồng.", "Revenue (solid) meets cost (dashed) at 150 books. Amounts in thousands of VND."],
    draw(q,lang) {
      const {axes,pt,curve,X}=plot(0,250,0,13000,"q","₫");
      const revenue=(n:number)=>50*n,cost=(n:number)=>3000+30*n;
      const p:Point=pt(q,revenue(q)), c:Point=pt(q,cost(q));
      return {art:<>
        {path([pt(0,0),pt(0,3000),pt(150,7500)],"none",sand)}
        {path([pt(150,7500),pt(250,12500),pt(250,10500)],"none",mint)}
        {axes}{curve(revenue)}{curve(cost,0,250,rust,true)}
        {line(pt(150,0),pt(150,7500),ink,true,1)}{label([X(150),148],150)}
        {line(p,c,ink,false,2)}{dot(c,rust)}{dot(p,green)}
      </>,result:(lang==="vi"?"Lợi nhuận":"Profit")+" = "+revenue(q)+" − "+cost(q)+" = "+(revenue(q)-cost(q))};
    },
  },
};
