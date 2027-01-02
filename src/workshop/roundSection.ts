import type {Model,Vertex} from "./customSolidMath.ts";

// The normal is (sin t,0,cos t) in a rotated frame. Each horizontal
// disk contributes a circular segment, bounded by x=(offset-z cos t)/sin t.
export function roundSection(m:Model,normal:Vertex,position:number){
  const {h,volume}=m;
  const a=Math.sqrt(m.area/Math.PI), b=m.pointed?0:Math.hypot(m.vertices[m.m]!.x,m.vertices[m.m]!.y);
  const s=Math.hypot(normal.x,normal.y), c=Math.abs(normal.z)<1e-14?0:normal.z;
  const ux=s?normal.x/s:1,uy=s?normal.y/s:0;
  const lo=Math.min(-a*s,h*c-b*s),hi=Math.max(a*s,h*c+b*s);
  const offset=lo+(hi-lo)*position;
  const r=(z:number)=>a+(b-a)*z/h;
  const full=(z:number)=>Math.PI*z*(a*a+a*r(z)+r(z)**2)/3;
  const samples:{p:Vertex;x:number;y:number}[]=[];
  function add(x:number,y:number,z:number){
    samples.push({p:{x:x*ux-y*uy,y:x*uy+y*ux,z},x:y,y:z*s-x*c});
  }
  let area=0,perimeter=0,below=0;
  if(s<1e-12){
    const z=h*position,R=r(z);
    area=Math.PI*R*R;perimeter=2*Math.PI*R;below=full(z);
    for(let i=0;i<(R?256:1);i++)add(R*Math.cos(i*Math.PI/128),R*Math.sin(i*Math.PI/128),z);
  }else{
    const x=(z:number)=>(offset-c*z)/s;
    let L=0,H=h;
    // Clip the height interval by both linear inequalities r ± x >= 0.
    for(const sign of [-1,1]){
      const u=a+sign*x(0),v=b+sign*x(h);
      if(u<0&&v>=0)L=Math.max(L,h*u/(u-v));
      if(v<0&&u>=0)H=Math.min(H,h*u/(u-v));
    }
    if(position===0||position===1){
      const sign=position?1:-1;
      const delta=h*c+sign*(b-a)*s;
      if(Math.abs(delta)>1e-12*Math.max(h,a,b))L=H=sign*delta>0?h:0;
      add(sign*r(L),0,L);
      if(H>L)add(sign*r(H),0,H);
      below=position*volume;
    }else{
      const width=(z:number)=>Math.sqrt(Math.max(0,(r(z)-x(z))*(r(z)+x(z))));
      if(x(0)>a)below+=full(L);
      if(x(h)>b)below+=volume-full(H);
      perimeter=2*(width(L)+width(H));
      // Cosine substitution removes square-root endpoint singularities.
      const zAt=(t:number)=>L+(H-L)*Math.sin(t/2)**2;
      const steps=128;
      for(let i=0;i<=steps;i++){
        const z=zAt(Math.PI*i/steps);
        add(x(z),width(z),z);
      }
      for(let i=steps;i>=0;i--){
        const z=zAt(Math.PI*i/steps);
        if(width(z)>0)add(x(z),-width(z),z);
      }
      // Two-point Gauss quadrature on each subinterval.
      for(let i=0;i<steps;i++)for(const sign of [-1,1]){
        const t=Math.PI*(i+.5+sign/Math.sqrt(12))/steps;
        const z=zAt(t),dz=(H-L)*Math.sin(t)*Math.PI/(4*steps);
        const R=r(z),X=x(z),w=width(z);
        if(w===0)continue; // A rounded endpoint contributes zero measure.
        area+=2*w*dz/s;
        perimeter+=2*dz*Math.hypot(1/s,(R*(b-a)/h+X*c/s)/w);
        below+=dz*(R*R*Math.acos(Math.max(-1,Math.min(1,-X/R)))+X*w);
      }
    }
  }
  const mid=samples.reduce((v,q)=>v+q.y/samples.length,0);
  const flat=samples.map(q=>({...q,y:q.y-mid}));
  const edges=flat.map((q,i)=>{
    const p=flat[(i+1)%flat.length]!;
    return {length:Math.hypot(p.x-q.x,p.y-q.y),triangle:Math.abs(q.x*p.y-q.y*p.x)/2};
  });
  below=Math.max(0,Math.min(volume,below));
  return {normal,offset,flat,edges,area,perimeter,ring:flat.map(q=>q.p),fraction:below/volume,below,above:volume-below};
}
