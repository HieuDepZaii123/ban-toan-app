type Point=[number,number];
// Unit circle in a local frame. Measurements use the radius on the learner's board.
export function circleFrame(d:number,angle:number){
  const a=angle*Math.PI/180,co=Math.cos(a),si=Math.sin(a);
  const m=d*co,k=d*si,h=Math.sqrt(Math.max(0,1-k*k));
  const along=(s:number):Point=>[d-s*co,s*si];
  return {m,k,h,A:along(m-h),B:along(m+h),M:along(m)};
}

// M is prescribed on the circle with diameter OP. The outer radius is one.
export function reverseChord(d:number,degrees:number){
  if(!(d>0&&d<1&&Number.isFinite(degrees)))throw new RangeError("0 < OP < 1, finite angle required");
  const angle=((degrees%360)+360)%360;
  const a=angle*Math.PI/180;
  const M:Point=angle===180?[0,0]:[d*(1+Math.cos(a))/2,d*Math.sin(a)/2];
  const [x,y]=M;
  const [u,v]=angle===0?[0,1] as const:[d-x,-y] as const;
  const k=Math.sqrt((1-x*x-y*y)/(u*u+v*v));
  const A:Point=[x+k*u,y+k*v],B:Point=[x-k*u,y-k*v];
  return {A,B,M};
}
