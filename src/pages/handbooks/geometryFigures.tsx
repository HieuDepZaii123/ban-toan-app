import { dot, fmt, green, ink, label, line, mint, path, pi, rust, samples, sand, type Diagram, type Point } from "./plotTools.tsx";

export const geometryFigures: Record<string, Diagram> = {
  vector: {
    label: ["Độ dài BC", "Length BC"], min: 1, max: 5, step: 1, start: 4,
    description: ["Từ A đi ngang 3 đơn vị rồi đi lên. So sánh đường gấp khúc qua B với đoạn thẳng AC.", "Go 3 units to the right from A and then up. Compare the route through B with the segment AC."],
    draw(y,lang) {
      const a:Point=[127,130], b:Point=[193,130], c:Point=[193,130-22*y];
      return { art:<>
        {path([a,b,c],green,mint)}
        {line(a,c,rust,false,2.5)}
        {path([[183,130],[183,120],[193,120]],ink,"none",1)}
        {dot(a,ink)}{dot(b,ink)}{dot(c,ink)}
        {label([115,136],"A")}{label([205,136],"B")}{label([206,c[1]+4],"C")}
        {label([160,148],3)}{label([211,(c[1]+130)/2+3],y,green)}
      </>,result:"AB + BC = "+(3+y)+"   ·   AC ≈ "+fmt(Math.hypot(3,y),lang) };
    },
  },
  projection: {
    label: ["Tung độ của u", "Second coordinate of u"], min: -2, max: 4, step: 0.25, start: 1,
    description: ["Chiếu u = (3, y) lên đường thẳng y = x. Đoạn nét đứt luôn vuông góc với đường thẳng đó khi có độ dài dương.", "Project u = (3, y) onto y = x. A nonzero dashed residual is perpendicular to this line."],
    draw(y,lang) {
      const h=(3+y)/2;
      const xy=(x:number,v:number):Point=>[113+19*x,96-19*v];
      const p=xy(3,y), q=xy(h,h);
      return {art:<>
        {line(xy(-2.5,0),xy(7,0),ink,false,1)}{line(xy(0,-2.5),xy(0,4.55),ink,false,1)}
        {label([257,100],"x")}{label([103,16],"y")}{label([103,108],"O")}
        {line(xy(-2.4,-2.4),xy(4.55,4.55),green)}
        {line(xy(0,0),p,ink,false,2)}{line(xy(0,0),q,green,false,3)}
        {line(q,p,rust,true,2)}
        {dot(p,ink)}{dot(q,green)}
        {label([p[0]+14,p[1]+4],"u")}{label([q[0]-9,q[1]-6],"H",green)}
      </>,result:"H = ("+fmt(h,lang,3)+" ; "+fmt(h,lang,3)+")   ·   |u − H| ≈ "+fmt(Math.abs(3-y)/Math.SQRT2,lang)};
    },
  },
  det: {
    label: ["Tung độ của v", "Second coordinate of v"], min: -2, max: 3, step: 0.25, start: 2,
    description: ["Giữ u = (3, 1), thay đổi v = (1, y). Diện tích là giá trị tuyệt đối của định thức.", "Keep u = (3, 1) and vary v = (1, y). Area is the absolute determinant."],
    draw(y,lang) {
      const xy=(x:number,v:number):Point=>[120+20*x,96-20*v];
      const a=xy(0,0), b=xy(3,1), c=xy(3+1,1+y), d=xy(1,y), value=3*y-1;
      return {art:<>
        {path([a,b,c,d],ink,value<0?sand:mint,1.3)}
        {line(a,b,green,false,3)}{line(a,d,rust,false,3)}
        {dot(a,ink,2)}{dot(b,green,2)}{dot(d,rust,2)}
        {label([109,100],"O")}{label([b[0]+12,b[1]+6],"u",green)}
        {label([d[0]-9,d[1]+(y<0?12:-8)],"v",rust)}
      </>,result:"D = "+fmt(value,lang)+"   ·   S = |D| = "+fmt(Math.abs(value),lang)};
    },
  },
  foot: {
    label: ["Hoành độ của P", "First coordinate of P"], min: -1, max: 4, step: 0.5, start: 3,
    description: ["Điểm P = (x, 1) và ảnh đối xứng P′ qua đường x + y = 2 có cùng khoảng cách tới chân H.", "P = (x, 1) and its reflection P′ in x + y = 2 are equally far from H."],
    draw(x,lang) {
      const xy=(a:number,b:number):Point=>[133+a*19,96-b*19];
      const p=xy(x,1), h=xy((1+x)/2,(3-x)/2), q=xy(1,2-x);
      return {art:<>
        {line(xy(-1.8,3.8),xy(4.5,-2.5),green,false,2.6)}
        {label([84,19],"x + y = 2",green)}
        {line(p,q,rust,true,1.9)}{dot(p)}{dot(q)}{dot(h,green,2.8)}
        {x===1 ? label([152,57],"P = P′ = H") : <>
          {label([p[0]+(x>1?13:-13),p[1]+4],"P",rust)}
          {label([q[0],q[1]+(x>1?16:-9)],"P′",rust)}
          {label([h[0]+(x>1?13:-13),h[1]+(x>1?15:-7)],"H",green)}
        </>}
      </>,result:"d(P, ℓ) = |x − 1| / √2 ≈ "+fmt(Math.abs(x-1)/Math.SQRT2,lang)};
    },
  },
  spherecut: {
    label: ["Khoảng cách d", "Offset d"], min: 0, max: 5, step: 0.25, start: 3,
    description: ["Mặt cắt qua tâm của cầu bán kính 5. Lát tròn thu về một điểm khi d bằng 5.", "A cross-section through the centre of a sphere of radius 5. The slice shrinks to a point at d = 5."],
    draw(d,lang) {
      const r=Math.sqrt(25-d*d), x=12*r, y=78-12*d;
      return {art:<>
        <circle cx="160" cy="78" r="60" fill="none" stroke={green} strokeWidth="2"/>
        {path([[160,78],[160,y],[160+x,y]],ink,mint,1.5)}
        {line([160-x,y],[160+x,y],rust,false,2.6)}
        {dot([160,78],ink,2.5)}{dot([160+x,y],rust,2.5)}
        {label([147,91],"I")}{d>0.8 && label([150,(y+78)/2+4],"d")}
        {r>0.6 && label([160+x/2,y-6],"r",rust)}
        {label([240,83],"R = 5",green,"start")}
      </>,result:"r² = 25 − "+fmt(d*d,lang,4)+"   ·   r ≈ "+fmt(r,lang,3)};
    },
  },
  coslaw: {
    label: ["Góc C (độ)", "Angle C (degrees)"], min: 20, max: 160, step: 5, start: 120,
    description: ["Hai cạnh dài 3 và 4. Cạnh còn lại bằng 5 khi góc xen giữa bằng 90°.", "Two sides are 3 and 4. The third side is 5 for a right angle between them."],
    draw(a,lang) {
      const t=a*pi/180;
      const c:Point=[151,126], b:Point=[226,126], xy=(u:number,r:number):Point=>[151+r*Math.cos(u),126-r*Math.sin(u)];
      const p=xy(t,100), m:Point=[(p[0]+226)/2,(p[1]+126)/2];
      return {art:<>
        {path([p,c,b],green,mint)}{line(p,b,rust,false,2.5)}
        {path(samples(0,t,u=>xy(u,19)),ink,"none",1.3)}
        {label([p[0],p[1]-9],"A")}{label([239,130],"B")}{label([141,141],"C")}
        {label([188,142],3)}{label([(p[0]+151)/2-11,(p[1]+126)/2+2],4)}
        {label([m[0]+8,m[1]-4],"c",rust)}
      </>,result:"C = "+a+"°   ·   c ≈ "+fmt(Math.sqrt(25-24*Math.cos(t)),lang,3)};
    },
  },
  pyramid: {
    label: ["Phần chiều cao tính từ đỉnh (%)", "Height from the apex (%)"], min: 0, max: 100, step: 5, start: 50,
    description: ["Mặt cắt song song đáy. Khi các chiều dài nhân với t, diện tích nhân t² và thể tích chóp nhỏ nhân t³.", "With a parallel cut at scale t, the area scales by t² and the smaller pyramid volume by t³."],
    draw(percent,lang) {
      const t=percent/100, v:Point=[151,12], base:Point[]=[[59,127],[194,142],[260,121],[125,106]];
      const cut:Point[]=base.map(([x,y])=>[v[0]+t*(x-v[0]),v[1]+t*(y-v[1])]);
      return {art:<>
        {path(base,green,mint,1.5)}
        {base.map((p,i)=><g key={i}>{line(v,p,ink,i===3)}</g>)}
        {path(cut,rust,sand,2)}{dot(v,ink,2.3)}{label([167,16],"V")}
      </>,result:"t² = "+fmt(t*t,lang,4)+"   ·   t³ = "+fmt(t**3,lang,6)};
    },
  },
};
